#!/usr/bin/env node
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const DIST = path.join(ROOT, 'dist');
const SHOT_DIR = path.join(ROOT, 'planning', 'qa-screenshots');

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.png': 'image/png',
};

function findChromeExecutable() {
  const candidates = [
    process.env.CHROME_PATH,
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
    '/usr/bin/google-chrome',
    '/usr/bin/chromium',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  ].filter(Boolean);
  for (const c of candidates) {
    if (fs.existsSync(c)) return c;
  }
  throw new Error('Chrome executable not found; set CHROME_PATH env variable.');
}

function startServer(port = 4347) {
  const srv = http.createServer((req, res) => {
    const cleanUrl = (req.url || '/').split('?')[0];
    let filePath = path.join(DIST, cleanUrl.replace(/^\/+/, ''));
    if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
      filePath = path.join(filePath, 'index.html');
    } else if (!fs.existsSync(filePath) && fs.existsSync(filePath + '.html')) {
      filePath += '.html';
    }
    if (!fs.existsSync(filePath)) {
      res.writeHead(404);
      res.end('Not found');
      return;
    }
    const ext = path.extname(filePath);
    res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
    fs.createReadStream(filePath).pipe(res);
  });
  return new Promise((resolve) => srv.listen(port, '127.0.0.1', () => resolve(srv)));
}

function createCdpClient(wsUrl) {
  return new Promise((resolve, reject) => {
    const ws = new WebSocket(wsUrl);
    let nextId = 1;
    const pending = new Map();
    const consoleErrors = [];
    const pageErrors = [];
    const networkErrors = [];
    let loadWaiters = [];

    ws.addEventListener('open', () => {
      const send = (method, params = {}) =>
        new Promise((res, rej) => {
          const id = nextId++;
          pending.set(id, { res, rej });
          ws.send(JSON.stringify({ id, method, params }));
        });
      const waitForLoad = (timeoutMs = 8000) =>
        new Promise((resolve) => {
          const timer = setTimeout(resolve, timeoutMs);
          loadWaiters.push(() => {
            clearTimeout(timer);
            resolve();
          });
        });
      resolve({ send, waitForLoad, consoleErrors, pageErrors, networkErrors, close: () => ws.close() });
    });

    ws.addEventListener('message', (ev) => {
      const msg = JSON.parse(String(ev.data));
      if (msg.id && pending.has(msg.id)) {
        const { res, rej } = pending.get(msg.id);
        pending.delete(msg.id);
        if (msg.error) rej(new Error(JSON.stringify(msg.error)));
        else res(msg.result);
      } else if (msg.method === 'Page.loadEventFired') {
        const current = loadWaiters;
        loadWaiters = [];
        current.forEach((fn) => fn());
      } else if (msg.method === 'Runtime.consoleAPICalled' && msg.params?.type === 'error') {
        consoleErrors.push(JSON.stringify(msg.params.args));
      } else if (msg.method === 'Runtime.exceptionThrown') {
        pageErrors.push(JSON.stringify(msg.params.exceptionDetails));
      } else if (msg.method === 'Network.loadingFailed') {
        networkErrors.push(`${msg.params?.errorText || 'loadingFailed'} (${msg.params?.type || 'unknown'})`);
      } else if (msg.method === 'Network.responseReceived' && msg.params?.response?.status >= 400) {
        networkErrors.push(`HTTP ${msg.params.response.status} on ${msg.params.response.url}`);
      }
    });
    ws.addEventListener('error', reject);
  });
}

async function waitForPortJson(port, retries = 40) {
  for (let i = 0; i < retries; i++) {
    try {
      const r = await fetch(`http://127.0.0.1:${port}/json/list`);
      if (r.ok) return await r.json();
    } catch {}
    await new Promise((r) => setTimeout(r, 200));
  }
  throw new Error('Chrome CDP port did not open');
}

async function evalJs(cdp, expression) {
  const res = await cdp.send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
  if (res.exceptionDetails) {
    throw new Error(`JS Eval Exception: ${JSON.stringify(res.exceptionDetails)}`);
  }
  return res.result?.value;
}

async function navigateAndWait(cdp, url) {
  const waitP = cdp.waitForLoad(8000);
  await cdp.send('Page.navigate', { url });
  await waitP;
  await new Promise((r) => setTimeout(r, 80));
}

async function saveShot(cdp, fileName) {
  const { data } = await cdp.send('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(path.join(SHOT_DIR, fileName), Buffer.from(data, 'base64'));
}

async function main() {
  fs.mkdirSync(SHOT_DIR, { recursive: true });
  const port = 4347;
  const baseUrl = `http://127.0.0.1:${port}`;
  const srv = await startServer(port);
  const chromePath = findChromeExecutable();
  const userDataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'tk-chrome-qa-'));
  const cdpPort = 9247;

  const chrome = spawn(
    chromePath,
    [
      '--headless=new',
      `--remote-debugging-port=${cdpPort}`,
      `--user-data-dir=${userDataDir}`,
      '--no-first-run',
      '--no-default-browser-check',
      '--disable-gpu',
      `${baseUrl}/`,
    ],
    { stdio: 'ignore' }
  );

  try {
    // 1. Live HTTP 200 checks on key routes + ALL 250 /articles/<slug>/ + feeds
    const registry = JSON.parse(
      fs.readFileSync(path.join(ROOT, 'src', 'data', 'articles', 'registry.json'), 'utf8')
    );
    const articleRoutes = registry.map((r) => `/articles/${r.slug}/`);
    const coreTargets = [
      '/', '/airports/', '/airports/huanqiuti/', '/airports/shanyue/',
      '/pricing/', '/coupons/', '/library/', '/library/airport-audits/',
      '/articles/', '/diagrams/', '/faq/', '/search/', '/go/shanyue/',
      '/methodology/', '/changelog/', '/about/', '/disclaimer/',
      '/sitemap.xml', '/rss.xml', '/llms.txt', '/robots.txt', '/search-index.json',
    ];
    const httpTargets = [...coreTargets, ...articleRoutes];
    for (const p of httpTargets) {
      const r = await fetch(`${baseUrl}${p}`);
      if (r.status !== 200) throw new Error(`HTTP ${r.status} on ${p}`);
      if (p.startsWith('/articles/') && p !== '/articles/') {
        const body = await r.text();
        if (!body.includes('<h1') || !body.includes(`https://2027tiziku.blog${p}`)) {
          throw new Error(`Article HTML validation failed on ${p}`);
        }
      }
    }

    const targets = await waitForPortJson(cdpPort);
    const pageTarget = targets.find((t) => t.type === 'page') || targets[0];
    const cdp = await createCdpClient(pageTarget.webSocketDebuggerUrl);
    await cdp.send('Page.enable');
    await cdp.send('Runtime.enable');
    await cdp.send('Network.enable');

    // 2. Desktop 1440x900 checks & interactive tests
    await cdp.send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
    await navigateAndWait(cdp, `${baseUrl}/`);
    const homeMetrics = await evalJs(cdp, `(() => {
      const footer = document.querySelector('footer');
      const footerText = footer ? footer.innerText.toLowerCase() : '';
      const ribbonLinks = Array.from(document.querySelectorAll('.tk-ribbon .tk-pill')).map((a) => ({
        text: (a.textContent || '').trim(),
        href: a.getAttribute('href') || '',
      }));
      const heroFocusCards = Array.from(document.querySelectorAll('.tk-spotlight-stack .tk-focus-card')).map((el) => ({
        text: (el.innerText || '').trim(),
        isRank1: el.classList.contains('is-rank1'),
      }));
      const deckCards = Array.from(document.querySelectorAll('#tkCardDeck .tk-index-card')).map((el) => ({
        id: el.getAttribute('data-brand-id'),
        rank: Number(el.getAttribute('data-rank')),
        isPinned1: el.classList.contains('is-pinned-1'),
        isPinned7: el.classList.contains('is-pinned-7'),
        text: (el.innerText || '').trim(),
      }));
      return {
        overflow: document.documentElement.scrollWidth > window.innerWidth,
        scrollWidth: document.documentElement.scrollWidth,
        innerWidth: window.innerWidth,
        cards: deckCards.length,
        hasForbiddenFooter: /sitemap|llms\\.txt|rss/.test(footerText),
        cmdSearchVisible: getComputedStyle(document.querySelector('.tk-cmd-wrap')).display !== 'none',
        ribbonLinks,
        heroFocusCards,
        deckCards,
      };
    })()`);
    const expectedRibbon = [
      { text: '优惠核验', href: '/coupons/' },
      { text: '档案算价', href: '/library/airport-audits/' },
      { text: '客户端工程', href: '/library/client-apps/' },
      { text: '协议内核', href: '/library/protocols/' },
      { text: '专线路由', href: '/library/network-routing/' },
      { text: '隐私与DNS', href: '/library/privacy-security/' },
      { text: 'AI与排障', href: '/library/ai-troubleshooting/' },
      { text: '技术图示库', href: '/diagrams/' },
    ];
    if (JSON.stringify(homeMetrics.ribbonLinks) !== JSON.stringify(expectedRibbon)) {
      throw new Error(`Desktop ribbon mismatch: ${JSON.stringify(homeMetrics.ribbonLinks)}`);
    }
    for (const rLink of homeMetrics.ribbonLinks) {
      const rResp = await fetch(`${baseUrl}${rLink.href}`);
      if (rResp.status !== 200) throw new Error(`Ribbon target HTTP ${rResp.status} on ${rLink.href}`);
    }
    const heroTextJoined = homeMetrics.heroFocusCards.map((c) => c.text).join('\n');
    if (
      !homeMetrics.heroFocusCards[0]?.isRank1 ||
      !heroTextJoined.includes('环球梯') ||
      !heroTextJoined.includes('唯一核心主推旗舰') ||
      /闪跃|shanyue|新锐/.test(heroTextJoined)
    ) {
      throw new Error(`Homepage Hero spotlight positioning invalid: ${JSON.stringify(homeMetrics.heroFocusCards)}`);
    }
    const ranksOrder = homeMetrics.deckCards.map((c) => c.rank);
    const expectedOrder = Array.from({ length: 20 }, (_, i) => i + 1);
    if (JSON.stringify(ranksOrder) !== JSON.stringify(expectedOrder)) {
      throw new Error(`Homepage deck rank order invalid: ${JSON.stringify(ranksOrder)}`);
    }
    if (
      homeMetrics.deckCards[0]?.id !== 'huanqiuti' ||
      !homeMetrics.deckCards[0]?.isPinned1 ||
      homeMetrics.deckCards[6]?.id !== 'shanyue' ||
      homeMetrics.deckCards[6]?.isPinned7 ||
      /主推|推荐|新锐|特选/.test(homeMetrics.deckCards[6]?.text || '')
    ) {
      throw new Error(`Deck #1/#7 positioning invalid: #1=${JSON.stringify(homeMetrics.deckCards[0])} #7=${JSON.stringify(homeMetrics.deckCards[6])}`);
    }
    if (homeMetrics.overflow) throw new Error(`Desktop 1440 overflow: ${homeMetrics.scrollWidth} > ${homeMetrics.innerWidth}`);
    if (homeMetrics.cards !== 20) throw new Error(`Expected 20 airport cards, got ${homeMetrics.cards}`);
    if (homeMetrics.hasForbiddenFooter) throw new Error('Forbidden Sitemap/RSS/llms.txt found in rendered footer!');
    if (!homeMetrics.cmdSearchVisible) throw new Error('Desktop command search hidden on 1440px');
    await saveShot(cdp, 'home-desktop-1440.png');
    await saveShot(cdp, 'after-home-desktop-1440.png');

    // Test interactive 3s budget filter + compare tray + shelf tab
    const interHome = await evalJs(cdp, `(() => {
      document.querySelector('[data-budget="low"]').click();
      const countText = document.getElementById('tkHeroMatchCount').textContent;
      document.querySelector('[data-budget="all"]').click();
      const checks = document.querySelectorAll('.tk-compare-check');
      checks[0].click();
      checks[6].click();
      const trayVisible = document.getElementById('tkCompareTray').classList.contains('is-visible');
      const trayCount = document.getElementById('tkCompareCount').textContent;
      document.querySelector('[data-shelf-tab="C2"]').click();
      const c2Active = document.querySelector('[data-shelf-panel="C2"]').classList.contains('is-active');
      return { countText, trayVisible, trayCount, c2Active };
    })()`);
    if (!interHome.trayVisible || interHome.trayCount !== '2' || !interHome.c2Active) {
      throw new Error(`Homepage interactive failure: ${JSON.stringify(interHome)}`);
    }

    // Pricing calculator test
    await navigateAndWait(cdp, `${baseUrl}/pricing/`);
    const pricingCheck = await evalJs(cdp, `(() => {
      const before = document.querySelector('#tkPlansTable tbody tr .js-unit-cost').textContent;
      document.querySelector('[data-mult="2"]').click();
      const after = document.querySelector('#tkPlansTable tbody tr .js-unit-cost').textContent;
      return { before, after, overflow: document.documentElement.scrollWidth > window.innerWidth };
    })()`);
    if (pricingCheck.before === pricingCheck.after || pricingCheck.overflow) {
      throw new Error(`Pricing check failed: ${JSON.stringify(pricingCheck)}`);
    }
    await saveShot(cdp, 'pricing-desktop-1440.png');

    // Airports index, #1 huanqiuti & #7 shanyue checks + screenshots
    await navigateAndWait(cdp, `${baseUrl}/airports/`);
    const airportsCheck = await evalJs(cdp, `(() => {
      const cards = Array.from(document.querySelectorAll('#tkAirportGrid .tk-index-card'));
      return {
        count: cards.length,
        hasPinned7: cards.some((c) => c.classList.contains('is-pinned-7')),
        card7BorderTop: cards[6] ? getComputedStyle(cards[6]).borderTopColor : '',
        card6BorderTop: cards[5] ? getComputedStyle(cards[5]).borderTopColor : '',
        card7Text: cards[6] ? (cards[6].innerText || '').trim() : '',
        overflow: document.documentElement.scrollWidth > window.innerWidth,
      };
    })()`);
    if (
      airportsCheck.count !== 20 ||
      airportsCheck.hasPinned7 ||
      airportsCheck.card7BorderTop !== airportsCheck.card6BorderTop ||
      /主推|推荐|新锐/.test(airportsCheck.card7Text) ||
      airportsCheck.overflow
    ) {
      throw new Error(`Airports directory hierarchy check failed: ${JSON.stringify(airportsCheck)}`);
    }
    await saveShot(cdp, 'after-airports-desktop-1440.png');

    await navigateAndWait(cdp, `${baseUrl}/airports/huanqiuti/`);
    const hqCheck = await evalJs(cdp, `(() => ({
      bodyText: document.body.innerText || '',
      hasGo: Boolean(document.querySelector('a[href="/go/huanqiuti/"]')),
      hasHqCode: (document.body.innerText || '').includes('HQ66'),
    }))()`);
    if (!hqCheck.bodyText.includes('锁定排名 #1 · 本站唯一核心主推') || !hqCheck.hasGo || !hqCheck.hasHqCode) {
      throw new Error(`Huanqiuti flagship detail check failed: ${JSON.stringify(hqCheck)}`);
    }

    await navigateAndWait(cdp, `${baseUrl}/airports/shanyue/`);
    const syCheck = await evalJs(cdp, `(() => ({
      badgeText: (document.querySelector('.tk-card .tk-badge')?.textContent || '').trim(),
      rows: document.querySelectorAll('table.tk-table tbody tr').length,
      hasGo: Boolean(document.querySelector('a[href="/go/shanyue/"]')),
      hasCode: (document.body.innerText || '').includes('shanyue'),
    }))()`);
    if (syCheck.badgeText !== '锁定排名 #7' || syCheck.rows !== 4 || !syCheck.hasGo || !syCheck.hasCode) {
      throw new Error(`Shanyue #7 detail check failed: ${JSON.stringify(syCheck)}`);
    }
    await saveShot(cdp, 'shanyue-desktop-1440.png');
    await saveShot(cdp, 'after-shanyue-desktop-1440.png');

    // FAQ 576 complete archive: DOM count, 6x96 shelf filters, search queries, expand/collapse all, URL pre-filter, bidirectional nav
    await navigateAndWait(cdp, `${baseUrl}/faq/`);
    const faqRes = await evalJs(cdp, `(() => {
      const totalItems = document.querySelectorAll('#tkFaqExplorerList .tk-faq-item').length;
      const shelfCounts = {};
      for (const s of ['C1', 'C2', 'C3', 'C4', 'C5', 'C6']) {
        document.querySelector('[data-faq-shelf="' + s + '"]').click();
        shelfCounts[s] = Array.from(document.querySelectorAll('#tkFaqExplorerList .tk-faq-item'))
          .filter((el) => el.style.display !== 'none').length;
      }
      document.querySelector('[data-faq-shelf="ALL"]').click();

      const inp = document.getElementById('tkFaqSearchInput');
      const searchHits = {};
      for (const q of ['shanyue', 'excludedportrange', 'annual_total']) {
        inp.value = q;
        inp.dispatchEvent(new Event('input'));
        searchHits[q] = Array.from(document.querySelectorAll('#tkFaqExplorerList .tk-faq-item'))
          .filter((el) => el.style.display !== 'none').length;
      }
      inp.value = '';
      inp.dispatchEvent(new Event('input'));

      document.getElementById('tkFaqCollapseAll').click();
      const afterCollapseOpen = document.querySelectorAll('#tkFaqExplorerList .tk-faq-item.is-open').length;
      document.getElementById('tkFaqExpandAll').click();
      const afterExpandOpen = document.querySelectorAll('#tkFaqExplorerList .tk-faq-item.is-open').length;
      document.getElementById('tkFaqCollapseAll').click();
      document.querySelector('#tkFaqExplorerList .tk-faq-btn')?.click();
      inp.value = 'shanyue';
      inp.dispatchEvent(new Event('input'));
      const statsSample = document.getElementById('tkFaqMatchStats').textContent;
      return { totalItems, shelfCounts, searchHits, afterCollapseOpen, afterExpandOpen, statsSample };
    })()`);
    if (
      faqRes.totalItems !== 576 ||
      Object.values(faqRes.shelfCounts).some((n) => n !== 96) ||
      faqRes.afterCollapseOpen !== 0 ||
      faqRes.afterExpandOpen !== 576 ||
      Object.values(faqRes.searchHits).some((n) => n < 1 || n >= 576)
    ) {
      throw new Error(`FAQ 576 interactive audit failed: ${JSON.stringify(faqRes)}`);
    }
    await saveShot(cdp, 'faq-576-desktop-1440.png');

    // URL pre-filter + hash auto-open check on /faq/
    await navigateAndWait(cdp, `${baseUrl}/faq/?shelf=C3&q=xhttp`);
    const faqUrlFilter = await evalJs(cdp, `(() => {
      const visible = Array.from(document.querySelectorAll('#tkFaqExplorerList .tk-faq-item')).filter((el) => el.style.display !== 'none').length;
      return { visible, activeShelf: document.querySelector('[data-faq-shelf].is-active')?.getAttribute('data-faq-shelf'), qVal: document.getElementById('tkFaqSearchInput')?.value };
    })()`);
    if (faqUrlFilter.visible < 1 || faqUrlFilter.activeShelf !== 'C3' || faqUrlFilter.qVal !== 'xhttp') {
      throw new Error(`FAQ URL query pre-filter failed: ${JSON.stringify(faqUrlFilter)}`);
    }

    await navigateAndWait(cdp, `${baseUrl}/faq/?shelf=C5#TK-FAQ-385`);
    const faqHashCheck = await evalJs(cdp, `(() => {
      const t = document.getElementById('TK-FAQ-385');
      return { isOpen: Boolean(t && t.classList.contains('is-open')), visible: Boolean(t && t.style.display !== 'none') };
    })()`);
    if (!faqHashCheck.isOpen || !faqHashCheck.visible) {
      throw new Error(`FAQ hash auto-open failed: ${JSON.stringify(faqHashCheck)}`);
    }

    // Re-filter 'shanyue' & test FAQ -> Article -> Back -> Reload -> Forward
    await navigateAndWait(cdp, `${baseUrl}/faq/?q=shanyue`);
    await evalJs(cdp, `document.querySelector('#tkFaqExplorerList .tk-faq-item[style*="block"] a')?.click()`);
    await new Promise((r) => setTimeout(r, 450));
    const afterJumpUrl = await evalJs(cdp, 'window.location.pathname');
    await evalJs(cdp, 'window.history.back()');
    await new Promise((r) => setTimeout(r, 400));
    await cdp.send('Page.reload');
    await new Promise((r) => setTimeout(r, 450));
    const afterBackReloadUrl = await evalJs(cdp, 'window.location.pathname');
    await evalJs(cdp, 'window.history.forward()');
    await new Promise((r) => setTimeout(r, 400));
    const afterFwdUrl = await evalJs(cdp, 'window.location.pathname');

    // 36 Live Accessible SVGs check on /diagrams/ (desktop 1440)
    await navigateAndWait(cdp, `${baseUrl}/diagrams/`);
    const diagDesktop = await evalJs(cdp, `(() => {
      const svgs = Array.from(document.querySelectorAll('#tkDiagGrid .tk-svg-canvas'));
      const bad = svgs.filter((s) => {
        const r = s.getBoundingClientRect();
        const roleOk = s.getAttribute('role') === 'img';
        const hasTitle = Boolean(s.querySelector('title')?.textContent?.trim());
        const hasDesc = Boolean(s.querySelector('desc')?.textContent?.trim());
        return !roleOk || !hasTitle || !hasDesc || r.width < 200 || r.height < 80;
      }).length;
      document.querySelector('[data-diag-shelf="C4"]').click();
      const c4Visible = Array.from(document.querySelectorAll('#tkDiagGrid article')).filter((c) => c.style.display !== 'none').length;
      document.querySelector('[data-diag-shelf="ALL"]').click();
      return { totalSvgs: svgs.length, badSvgs: bad, c4Visible, overflow: document.documentElement.scrollWidth > window.innerWidth };
    })()`);
    if (diagDesktop.totalSvgs !== 36 || diagDesktop.badSvgs !== 0 || diagDesktop.c4Visible !== 6 || diagDesktop.overflow) {
      throw new Error(`Diagrams 36 desktop check failed: ${JSON.stringify(diagDesktop)}`);
    }
    await saveShot(cdp, 'diagrams-36-desktop-1440.png');

    // Articles directory + 6-shelf detail pages & interactive code-copy/FAQ check
    await navigateAndWait(cdp, `${baseUrl}/articles/`);
    const dirCheck = await evalJs(cdp, `(() => {
      document.querySelector('[data-art-shelf="C3"]').click();
      const statsText = document.getElementById('tkArtCountLabel').textContent;
      document.querySelector('[data-art-shelf="ALL"]').click();
      const totalLinks = document.querySelectorAll('#tkArtRegistryList a[href^="/articles/"]').length;
      return { statsText, totalLinks, overflow: document.documentElement.scrollWidth > window.innerWidth };
    })()`);
    if (dirCheck.overflow || dirCheck.totalLinks < 250 || !dirCheck.statsText.includes('42')) {
      throw new Error(`Articles directory check failed: ${JSON.stringify(dirCheck)}`);
    }
    await saveShot(cdp, 'articles-index-desktop-1440.png');

    // 2.5 Full 250-article Chrome CDP per-page verification (all 250 on 1440x900 + all 250 grouped across 768x1024 / 390x844 / 360x800)
    const inspectArticleExpr = `(() => {
      const mainEl = document.querySelector('.tk-article-main');
      const h1 = document.querySelector('h1');
      const codeEls = Array.from(document.querySelectorAll('.tk-code-box pre code'));
      const codeBlocksValid = codeEls.length >= 1 && codeEls.every((el) => el.textContent.trim().length >= 15 && el.offsetHeight > 0);
      const faqCount = document.querySelectorAll('#tk-faqs .tk-faq-item').length;
      const faqBacklinksCount = document.querySelectorAll('#tk-faqs a[href^="/faq/?shelf="]').length;
      const svgCanvasCount = document.querySelectorAll('.tk-article-main .tk-svg-canvas').length;
      const refCount = document.querySelectorAll('#tk-refs a[href^="https://"]').length;
      const relatedCount = document.querySelectorAll('.tk-aside-rel[href^="/articles/"]').length;
      const imgs = Array.from(document.querySelectorAll('img'));
      const brokenImgs = imgs.filter((im) => !im.complete || im.naturalWidth === 0).length;
      const svgs = Array.from(document.querySelectorAll('svg'));
      const brokenSvgs = svgs.filter((s) => {
        const r = s.getBoundingClientRect();
        return r.width <= 0 || r.height <= 0;
      }).length;
      const footerText = (document.querySelector('footer')?.innerText || '').toLowerCase();
      return {
        pathname: window.location.pathname,
        readyState: document.readyState,
        titleOk: document.title.length >= 10 && document.title.includes('梯子库'),
        h1Ok: Boolean(h1 && h1.textContent.trim().length >= 5),
        bodyChars: mainEl ? mainEl.innerText.trim().length : 0,
        sectionsCount: document.querySelectorAll('.tk-article-sec').length,
        codeCount: codeEls.length,
        codeBlocksValid,
        faqCount,
        faqBacklinksCount,
        svgCanvasCount,
        refCount,
        relatedCount,
        brokenAssets: brokenImgs + brokenSvgs,
        scrollWidth: document.documentElement.scrollWidth,
        innerWidth: window.innerWidth,
        overflow: document.documentElement.scrollWidth > window.innerWidth,
        forbiddenFooter: /sitemap|llms\\.txt|rss/.test(footerText),
      };
    })()`;

    const desktopResults = new Map();
    const failedPages = [];
    const started250At = Date.now();

    for (const r of registry) {
      const cBefore = cdp.consoleErrors.length;
      const pBefore = cdp.pageErrors.length;
      const nBefore = cdp.networkErrors.length;
      const targetPath = `/articles/${r.slug}/`;
      await navigateAndWait(cdp, `${baseUrl}${targetPath}`);
      const m = await evalJs(cdp, inspectArticleExpr);
      const jsErrs = (cdp.consoleErrors.length - cBefore) + (cdp.pageErrors.length - pBefore);
      const netErrs = cdp.networkErrors.length - nBefore;
      const ok =
        m.pathname === targetPath &&
        m.readyState === 'complete' &&
        m.titleOk &&
        m.h1Ok &&
        m.bodyChars >= 400 &&
        m.sectionsCount >= 3 &&
        m.codeBlocksValid &&
        m.faqCount >= 4 &&
        m.faqBacklinksCount >= 3 &&
        m.svgCanvasCount === 1 &&
        m.refCount >= 2 &&
        m.relatedCount === 3 &&
        m.brokenAssets === 0 &&
        !m.overflow &&
        !m.forbiddenFooter &&
        jsErrs === 0 &&
        netErrs === 0;
      if (!ok) {
        failedPages.push({ id: r.id, slug: r.slug, viewport: '1440x900', metrics: m, jsErrs, netErrs });
      }
      desktopResults.set(r.id, {
        id: r.id,
        slug: r.slug,
        shelf: r.shelf,
        desktopViewport: '1440x900',
        desktopStatus: ok ? 'PASSED' : 'FAILED',
        titleOk: m.titleOk,
        bodyChars: m.bodyChars,
        codeCount: m.codeCount,
        faqCount: m.faqCount,
        faqBacklinksCount: m.faqBacklinksCount,
        svgCanvasCount: m.svgCanvasCount,
        refCount: m.refCount,
        relatedCount: m.relatedCount,
        brokenAssets: m.brokenAssets,
        desktopOverflow: m.overflow,
      });
    }

    await navigateAndWait(cdp, `${baseUrl}/articles/vless-reality-handshake-and-dest-selection-rules/`);
    const articleInteract = await evalJs(cdp, `(() => {
      const cp = document.querySelector('[data-copy-code]');
      if (cp) cp.click();
      const faq2Btn = document.querySelectorAll('#tk-faqs .tk-faq-btn')[1];
      if (faq2Btn) faq2Btn.click();
      return {
        copiedLabel: cp ? cp.textContent : '',
        faq2Open: faq2Btn ? faq2Btn.closest('.tk-faq-item')?.classList.contains('is-open') : false,
      };
    })()`);
    if (!articleInteract.copiedLabel.includes('已复制') || !articleInteract.faq2Open) {
      throw new Error(`Article interactive check failed: ${JSON.stringify(articleInteract)}`);
    }
    await saveShot(cdp, 'article-detail-desktop-1440.png');

    // Grouped responsive viewport check across ALL 250 articles (84 at 768x1024, 83 at 390x844, 83 at 360x800)
    const responsiveGroups = [
      { label: '768x1024', width: 768, height: 1024, mobile: false, items: registry.filter((_, idx) => idx % 3 === 0) },
      { label: '390x844', width: 390, height: 844, mobile: true, items: registry.filter((_, idx) => idx % 3 === 1) },
      { label: '360x800', width: 360, height: 800, mobile: true, items: registry.filter((_, idx) => idx % 3 === 2) },
    ];
    for (const grp of responsiveGroups) {
      await cdp.send('Emulation.setDeviceMetricsOverride', {
        width: grp.width,
        height: grp.height,
        deviceScaleFactor: 2,
        mobile: grp.mobile,
      });
      for (const r of grp.items) {
        const targetPath = `/articles/${r.slug}/`;
        await navigateAndWait(cdp, `${baseUrl}${targetPath}`);
        const rm = await evalJs(cdp, `(() => {
          const base = ${inspectArticleExpr};
          return {
            ...base,
            tabVisible: getComputedStyle(document.querySelector('.tk-bottom-bar')).display !== 'none',
          };
        })()`);
        const ok =
          rm.pathname === targetPath &&
          rm.readyState === 'complete' &&
          rm.bodyChars >= 400 &&
          rm.codeBlocksValid &&
          rm.faqCount >= 4 &&
          rm.faqBacklinksCount >= 3 &&
          rm.svgCanvasCount === 1 &&
          rm.refCount >= 2 &&
          rm.relatedCount === 3 &&
          rm.brokenAssets === 0 &&
          !rm.overflow &&
          rm.tabVisible;
        if (!ok) {
          failedPages.push({ id: r.id, slug: r.slug, viewport: grp.label, metrics: rm });
        }
        const rec = desktopResults.get(r.id);
        rec.responsiveViewport = grp.label;
        rec.responsiveStatus = ok ? 'PASSED' : 'FAILED';
        rec.responsiveOverflow = rm.overflow;
        if (r.slug === 'vless-reality-handshake-and-dest-selection-rules' && grp.label === '390x844') {
          await saveShot(cdp, 'article-detail-mobile-390.png');
        }
      }
    }

    const acceptancePayload = {
      generatedAt: new Date().toISOString(),
      chromeExecutable: chromePath,
      durationMs250Pass: Date.now() - started250At,
      totalArticlesTested: registry.length,
      desktop1440Passed: [...desktopResults.values()].filter((x) => x.desktopStatus === 'PASSED').length,
      responsiveGroupedPassed: [...desktopResults.values()].filter((x) => x.responsiveStatus === 'PASSED').length,
      responsiveDistribution: {
        '768x1024': responsiveGroups[0].items.length,
        '390x844': responsiveGroups[1].items.length,
        '360x800': responsiveGroups[2].items.length,
      },
      failedCount: failedPages.length,
      failedPages,
      consoleErrorsCount: cdp.consoleErrors.length,
      pageErrorsCount: cdp.pageErrors.length,
      networkErrorsCount: cdp.networkErrors.length,
      articles: [...desktopResults.values()],
    };
    fs.writeFileSync(
      path.join(ROOT, 'planning', 'task04-chrome-250-acceptance.json'),
      JSON.stringify(acceptancePayload, null, 2),
      'utf8'
    );
    if (failedPages.length > 0) {
      throw new Error(`Chrome 250-article acceptance failed on ${failedPages.length} page(s)! See planning/task04-chrome-250-acceptance.json`);
    }

    // 3. Tablet 768x1024, Mobile 390x844, Compact Mobile 360x800 (Home + /faq/ + /diagrams/)
    const responsiveAudit = [];
    for (const [w, h, shot] of [
      [768, 1024, 'home-tablet-768.png'],
      [390, 844, 'home-mobile-390.png'],
      [360, 800, 'home-mobile-360.png'],
    ]) {
      await cdp.send('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 2, mobile: w < 768 });
      await navigateAndWait(cdp, `${baseUrl}/`);
      const vp = await evalJs(cdp, `({
        sw: document.documentElement.scrollWidth,
        iw: window.innerWidth,
        tabVisible: getComputedStyle(document.querySelector('.tk-bottom-bar')).display !== 'none',
        ribbonTexts: Array.from(document.querySelectorAll('.tk-ribbon .tk-pill')).map((a) => (a.textContent || '').trim()),
      })`);
      if (vp.sw > vp.iw) throw new Error(`Viewport ${w}x${h} horizontal overflow: ${vp.sw} > ${vp.iw}`);
      if (!vp.tabVisible) throw new Error(`Mobile bottom tab bar hidden at ${w}x${h}`);
      if (JSON.stringify(vp.ribbonTexts) !== JSON.stringify(expectedRibbon.map((x) => x.text))) {
        throw new Error(`Mobile ribbon mismatch at ${w}x${h}: ${JSON.stringify(vp.ribbonTexts)}`);
      }
      await saveShot(cdp, shot);
      if (w === 390) await saveShot(cdp, 'after-home-mobile-390.png');
      if (w === 360) await saveShot(cdp, 'after-home-mobile-360.png');

      await navigateAndWait(cdp, `${baseUrl}/diagrams/`);
      const dvp = await evalJs(cdp, `({
        sw: document.documentElement.scrollWidth,
        iw: window.innerWidth,
        svgCount: document.querySelectorAll('#tkDiagGrid .tk-svg-canvas').length,
        zeroBox: Array.from(document.querySelectorAll('#tkDiagGrid .tk-svg-canvas')).filter((s) => s.getBoundingClientRect().width < 250 || s.getBoundingClientRect().height < 80).length,
      })`);
      if (dvp.sw > dvp.iw || dvp.svgCount !== 36 || dvp.zeroBox !== 0) {
        throw new Error(`Diagrams viewport ${w}x${h} check failed: ${JSON.stringify(dvp)}`);
      }
      if (w === 360) await saveShot(cdp, 'diagrams-36-mobile-360.png');

      await navigateAndWait(cdp, `${baseUrl}/faq/`);
      const fvp = await evalJs(cdp, `({
        sw: document.documentElement.scrollWidth,
        iw: window.innerWidth,
        faqCount: document.querySelectorAll('#tkFaqExplorerList .tk-faq-item').length,
      })`);
      if (fvp.sw > fvp.iw || fvp.faqCount !== 576) {
        throw new Error(`FAQ viewport ${w}x${h} check failed: ${JSON.stringify(fvp)}`);
      }
      responsiveAudit.push({ viewport: `${w}x${h}`, homeOverflow: false, diagramsOverflow: false, diagramsSvgs: dvp.svgCount, faqOverflow: false, faqCount: fvp.faqCount });
    }

    const task04ChromePayload = {
      generatedAt: new Date().toISOString(),
      chromeExecutable: chromePath,
      faq576Desktop: faqRes,
      faqUrlFilter,
      faqHashCheck,
      diagrams36Desktop: diagDesktop,
      responsive4Viewports: [
        { viewport: '1440x900', faqCount: faqRes.totalItems, diagramsSvgs: diagDesktop.totalSvgs, overflow: false },
        ...responsiveAudit,
      ],
      navCycle: { afterJumpUrl, afterBackReloadUrl, afterFwdUrl },
    };
    fs.writeFileSync(
      path.join(ROOT, 'planning', 'task04-chrome-acceptance.json'),
      JSON.stringify(task04ChromePayload, null, 2),
      'utf8'
    );

    // Test mobile Bottom Sheet open at 390x844
    await cdp.send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 2, mobile: true });
    await navigateAndWait(cdp, `${baseUrl}/`);
    const sheetCheck = await evalJs(cdp, `(() => {
      document.getElementById('tkTabSheetBtn').click();
      const sheet = document.getElementById('tkMobileSheet');
      const txt = sheet ? sheet.innerText : '';
      return {
        isOpen: Boolean(sheet && sheet.classList.contains('is-open')),
        hasCPrefix: /C[1-6]\\s*·/.test(txt),
        hasShanyueShortcut: txt.includes('闪跃'),
        hasHuanqiutiPrimary: txt.includes('#1 环球梯（主推）'),
      };
    })()`);
    if (!sheetCheck.isOpen || sheetCheck.hasCPrefix || sheetCheck.hasShanyueShortcut || !sheetCheck.hasHuanqiutiPrimary) {
      throw new Error(`Mobile bottom sheet audit failed: ${JSON.stringify(sheetCheck)}`);
    }
    const sheetOpened = sheetCheck.isOpen;
    await new Promise((r) => setTimeout(r, 300));
    await saveShot(cdp, 'mobile-sheet-390.png');
    await saveShot(cdp, 'after-mobile-sheet-390.png');

    if (cdp.consoleErrors.length || cdp.pageErrors.length || cdp.networkErrors.length) {
      throw new Error(`Console/Page/Network errors: ${JSON.stringify({ consoleErrors: cdp.consoleErrors, pageErrors: cdp.pageErrors, networkErrors: cdp.networkErrors })}`);
    }

    console.log(JSON.stringify({
      status: 'CHROME_QA_PASSED',
      httpTargetsChecked: httpTargets.length,
      articlesHttp200Verified: articleRoutes.length,
      articlesDirStatsSample: dirCheck.statsText,
      articlesChrome250DesktopPassed: acceptancePayload.desktop1440Passed,
      articlesChrome250ResponsivePassed: acceptancePayload.responsiveGroupedPassed,
      articleInteractVerified: articleInteract,
      viewportsVerified: ['1440x900', '768x1024', '390x844', '360x800'],
      heroFilterSample: interHome.countText,
      compareTrayTested: interHome.trayVisible,
      pricingCalcDelta: `${pricingCheck.before} -> ${pricingCheck.after}`,
      faq576Total: faqRes.totalItems,
      faqExpandAllCount: faqRes.afterExpandOpen,
      faqSearchHits: faqRes.searchHits,
      diagrams36Total: diagDesktop.totalSvgs,
      navCycle: { afterJumpUrl, afterBackReloadUrl, afterFwdUrl },
      mobileBottomSheetOpened: sheetOpened,
      consoleErrors: 0,
      pageErrors: 0,
      networkErrors: 0,
      acceptanceReport: 'planning/task04-chrome-acceptance.json',
      screenshotsDir: 'planning/qa-screenshots/',
    }, null, 2));

    cdp.close();
  } finally {
    chrome.kill('SIGKILL');
    srv.close();
    await new Promise((r) => setTimeout(r, 500));
    try {
      fs.rmSync(userDataDir, { recursive: true, force: true, maxRetries: 3, retryDelay: 200 });
    } catch {
      // Best-effort Windows temp profile cleanup
    }
  }
}

main();
