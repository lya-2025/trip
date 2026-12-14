/*
 * 验收自检脚本（对应 旅行攻略网站需求.md §十 验收标准）
 * 依赖：全局 playwright + 系统 Edge（channel: 'msedge'），无需下载浏览器
 * 用法：
 *   1) python -m http.server 8123
 *   2) node .verify/check.cjs [baseUrl]
 * 产物：控制台报告 + .verify/shots/*.png（截图不入库）
 */
const path = require('path');
const fs = require('fs');
const { execSync } = require('child_process');

const globalRoot = execSync('npm.cmd root -g').toString().trim();
const { chromium } = require(path.join(globalRoot, 'playwright'));

const BASE = (process.argv[2] || 'http://127.0.0.1:8123').replace(/\/$/, '');
const SPOTS = ['great-wall', 'forbidden-city', 'terracotta-army', 'zhangjiajie', 'jiuzhaigou',
  'huangshan', 'west-lake', 'guilin', 'potala-palace', 'lijiang'];
const SHOTS = path.join(__dirname, 'shots');

const results = [];
function ok(id, name, pass, detail = '') {
  results.push({ id, name, pass, detail });
  console.log(`${pass ? 'PASS' : 'FAIL'}  ${id}  ${name}${detail ? '  :: ' + detail : ''}`);
}

function watch(page, bag) {
  page.__bag = bag;
  page.on('console', (m) => {
    if (m.type() !== 'error') return;
    // 资源 404 由 response 事件带 URL 记录，此处只保留 JS/CSS 类报错
    if (/Failed to load resource/i.test(m.text())) return;
    bag.console.push(m.text());
  });
  page.on('pageerror', (e) => bag.pageerror.push(String(e)));
  page.on('requestfailed', (r) => bag.failed.push(`${r.url()} :: ${r.failure() && r.failure().errorText}`));
  page.on('response', (r) => { if (r.status() >= 400) bag.http4xx.push(`${r.status()} ${r.url()}`); });
  page.on('response', (r) => { if (/data\/spots\.json$/.test(r.url())) bag.dataStatus = r.status(); });
  return page;
}
const newBag = () => ({ console: [], pageerror: [], failed: [], http4xx: [], dataStatus: 0 });
const realIssues = (b) => [...b.console, ...b.pageerror, ...b.failed, ...b.http4xx]
  .filter((s) => !/favicon\.ico/i.test(s));
const summary = (b) => [...b.console, ...b.pageerror, ...b.failed, ...b.http4xx]
  .filter((s) => !/favicon\.ico/i.test(s)).slice(0, 3).join(' | ');

const cols = (page, sel) => page.evaluate((s) => {
  const el = document.querySelector(s);
  if (!el) return -1;
  return getComputedStyle(el).gridTemplateColumns.split(' ').filter(Boolean).length;
}, sel);

async function main() {
  fs.mkdirSync(SHOTS, { recursive: true });
  const browser = await chromium.launch({ channel: 'msedge' });

  /* ---------- 首页 ---------- */
  for (const [w, h, expect, label] of [
    [375, 667, 1, '手机'], [768, 1024, 1, '手机/平板边界'],
    [900, 1000, 2, '平板'], [1024, 800, 4, '小桌面'], [1440, 900, 4, '桌面'],
  ]) {
    const ctx = await browser.newContext({ viewport: { width: w, height: h } });
    const page = watch(await ctx.newPage(), newBag());
    await page.goto(`${BASE}/index.html`, { waitUntil: 'networkidle' });
    const n = await cols(page, '#grid');
    ok('AC3', `首页栅格 @${w}px（${label}）列数`, n === expect, `期望 ${expect}，实测 ${n}`);
    const over = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    ok('AC3', `首页无横向溢出 @${w}px`, over <= 1, `scrollWidth-innerWidth=${over}`);
    const iss = realIssues(page.__bag);
    ok('AC6', `首页无 console/网络错误 @${w}px`, iss.length === 0, summary(page.__bag));
    await page.screenshot({ path: path.join(SHOTS, `index-${w}.png`), fullPage: w <= 1440 });
    await ctx.close();
  }

  {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const page = watch(await ctx.newPage(), newBag());
    await page.goto(`${BASE}/index.html`, { waitUntil: 'networkidle' });

    const cards = await page.locator('#grid .card').count();
    ok('AC1', '首页展示 10 个景点卡片', cards === 10, `实测 ${cards}`);

    const imgs = await page.evaluate(() => Array.from(document.querySelectorAll('#grid .card-img img'))
      .map((i) => ({ alt: (i.getAttribute('alt') || '').trim(), lazy: i.getAttribute('loading') })));
    ok('AC7', '卡片图片均有 alt 且懒加载', imgs.length === 10 && imgs.every((i) => i.alt && i.lazy === 'lazy'),
      `img=${imgs.length}, alt缺=${imgs.filter((i) => !i.alt).length}, 非lazy=${imgs.filter((i) => i.lazy !== 'lazy').length}`);

    await page.fill('#search', '西安');
    await page.waitForTimeout(400);
    const s = await page.locator('#grid .card').count();
    ok('AC1', '搜索按城市过滤', s === 1 && s > 0, `“西安”命中 ${s} 个`);
    await page.fill('#search', '');
    await page.waitForTimeout(400);
    ok('AC1', '清空搜索恢复 10 个', (await page.locator('#grid .card').count()) === 10);

    await page.click('[data-filter="自然风光"]');
    await page.waitForTimeout(150);
    const nat = await page.locator('#grid .card').count();
    await page.click('[data-filter="历史人文"]');
    await page.waitForTimeout(150);
    const his = await page.locator('#grid .card').count();
    await page.click('[data-filter="all"]');
    await page.waitForTimeout(150);
    ok('AC1', '分类筛选（自然风光/历史人文）', nat === 4 && his === 6, `自然 ${nat}、人文 ${his}`);

    await page.click('.nav-dropdown-trigger');
    await page.waitForTimeout(150);
    const menuLinks = await page.locator('#navSpotMenu a').count();
    const expanded = await page.getAttribute('.nav-dropdown-trigger', 'aria-expanded');
    ok('AC4', '景点下拉菜单展开且含 10 个入口', menuLinks === 10 && expanded === 'true', `链接 ${menuLinks}、aria-expanded=${expanded}`);
    await page.keyboard.press('Escape');
    await page.waitForTimeout(150);
    ok('AC4', 'Escape 关闭下拉并同步 aria', (await page.getAttribute('.nav-dropdown-trigger', 'aria-expanded')) === 'false');

    const routes = await page.locator('.routes .route-card').count();
    ok('AC7', '首页推荐路线区域存在 3 条路线', routes === 3, `实测 ${routes}`);

    const navDoc = await page.evaluate(() => Array.from(document.querySelectorAll('.nav-links a'))
      .some((a) => /README\.md$/.test(a.getAttribute('href') || '')));
    ok('AC7', '导航不再直链需求文档（改指 README）', navDoc);

    await page.screenshot({ path: path.join(SHOTS, 'index-1440-top.png') });
    await ctx.close();
  }

  /* ---------- 移动端汉堡菜单（.nav-toggle 仅在窄屏可见） ---------- */
  {
    const ctx = await browser.newContext({ viewport: { width: 375, height: 667 } });
    const page = watch(await ctx.newPage(), newBag());
    await page.goto(`${BASE}/index.html`, { waitUntil: 'networkidle' });
    const hidden = await page.evaluate(() => getComputedStyle(document.querySelector('.nav-toggle')).display);
    ok('AC4', '窄屏下汉堡菜单可见', hidden !== 'none', `display=${hidden}`);
    await page.click('.nav-toggle');
    await page.waitForTimeout(200);
    const exp = await page.getAttribute('.nav-toggle', 'aria-expanded');
    const open = await page.evaluate(() => document.querySelector('.nav-links').classList.contains('open'));
    ok('AC4', '汉堡菜单可切换并同步 aria-expanded', exp === 'true' && open, `aria=${exp} open=${open}`);
    await page.screenshot({ path: path.join(SHOTS, 'index-375-menu.png') });
    await ctx.close();
  }

  /* ---------- 详情页 ---------- */
  let secOk = 0, carOk = 0, menuOk = 0, imgOk = 0, topOk = 0, navOk = 0, anchorOk = 0, overflowOk = 0, dataOk = 0;
  const bad = [];
  for (const id of SPOTS) {
    const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
    const page = watch(await ctx.newPage(), newBag());
    await page.goto(`${BASE}/spots/${id}.html`, { waitUntil: 'networkidle' });
    const b = page.__bag;

    const secs = await page.locator('.detail-section').count();
    if (secs === 8) secOk++; else bad.push(`${id}: 区块 ${secs}`);

    const slides = await page.evaluate(() => Array.from(document.querySelectorAll('.carousel-slide img'))
      .map((i) => ({ alt: (i.getAttribute('alt') || '').trim(), lazy: i.getAttribute('loading'), nat: i.naturalWidth })));
    if (slides.length === 3 && slides.every((i) => i.alt && i.lazy === 'lazy')) imgOk++;
    else bad.push(`${id}: 轮播图片标记 ${JSON.stringify(slides)}`);

    const t0 = await page.evaluate(() => document.querySelector('.carousel-track').style.transform);
    await page.click('.carousel-btn.next');
    await page.waitForTimeout(400);
    const t1 = await page.evaluate(() => document.querySelector('.carousel-track').style.transform);
    const dot = await page.evaluate(() => Array.from(document.querySelectorAll('.carousel-dots button'))
      .findIndex((d) => d.classList.contains('active')));
    if (t0 !== t1 && dot === 1) carOk++; else bad.push(`${id}: 轮播 ${t0}->${t1} dot=${dot}`);

    await page.click('.nav-dropdown-trigger');
    await page.waitForTimeout(150);
    const ml = await page.locator('#navSpotMenu a').count();
    const exp = await page.getAttribute('.nav-dropdown-trigger', 'aria-expanded');
    if (ml === 10 && exp === 'true') menuOk++; else bad.push(`${id}: 下拉 ${ml}/${exp}`);

    const links = await page.evaluate(() => {
      const p = location.pathname;
      return Array.from(document.querySelectorAll('.section-nav a')).map((a) => a.getAttribute('href'));
    });
    const anchors = await page.evaluate(() => Array.from(document.querySelectorAll('.detail-section')).map((s) => '#' + s.id));
    if (links.length === anchors.length && anchors.every((a) => links.includes(a))) anchorOk++;
    else bad.push(`${id}: 锚点 ${JSON.stringify(links)} vs ${JSON.stringify(anchors)}`);

    await page.evaluate(() => window.scrollTo(0, 800));
    await page.waitForTimeout(300);
    const vis = await page.evaluate(() => document.getElementById('backTop').classList.contains('visible'));
    if (vis) topOk++; else bad.push(`${id}: 返回顶部未显示`);

    const prevnext = await page.evaluate(() => Array.from(document.querySelectorAll('.spot-nav a, .prev-next a, a[rel="prev"], a[rel="next"]'))
      .map((a) => a.getAttribute('href')).filter((h) => h && h.endsWith('.html')));
    if (prevnext.length >= 2) navOk++; else bad.push(`${id}: 上下景点入口 ${JSON.stringify(prevnext)}`);
    if (b.dataStatus === 200) dataOk++; else bad.push(`${id}: data/spots.json HTTP ${b.dataStatus}`);

    await ctx.close();

    const ctx2 = await browser.newContext({ viewport: { width: 375, height: 667 } });
    const p2 = await ctx2.newPage();
    await p2.goto(`${BASE}/spots/${id}.html`, { waitUntil: 'networkidle' });
    const over = await p2.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    if (over <= 1) overflowOk++; else bad.push(`${id}: 375px 溢出 ${over}px`);
    if (id === 'lijiang') await p2.screenshot({ path: path.join(SHOTS, 'detail-375-lijiang.png'), fullPage: false });
    await ctx2.close();

    const iss = realIssues(b);
    if (iss.length) bad.push(`${id}: 错误 ${summary(b)}`);
  }
  ok('AC2', '10 个详情页均含 8 个攻略区块', secOk === 10, `${secOk}/10`);
  ok('AC5', '10 个详情页轮播图片标记合规（3 张 + alt + lazy）', imgOk === 10, `${imgOk}/10`);
  ok('AC5', '10 个详情页轮播可切换', carOk === 10, `${carOk}/10`);
  ok('AC4', '10 个详情页景点下拉导航可用', menuOk === 10, `${menuOk}/10`);
  ok('AC4', '10 个详情页锚点导航与区块一一对应', anchorOk === 10, `${anchorOk}/10`);
  ok('AC5', '10 个详情页返回顶部滚动后出现', topOk === 10, `${topOk}/10`);
  ok('AC4', '10 个详情页均有上下景点入口', navOk === 10, `${navOk}/10`);
  ok('AC3', '10 个详情页 375px 无横向溢出', overflowOk === 10, `${overflowOk}/10`);
  ok('AC1', '10 个详情页均成功加载 data/spots.json（HTTP 200）', dataOk === 10, `${dataOk}/10`);

  /* ---------- 图片兜底（§8.3） ---------- */
  {
    const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
    const page = watch(await ctx.newPage(), newBag());
    await page.goto(`${BASE}/spots/lijiang.html`, { waitUntil: 'networkidle' });
    await page.click('.nav-dropdown-trigger');
    await page.waitForTimeout(150);
    const href = await page.locator('#navSpotMenu a').nth(0).getAttribute('href');
    await page.locator('#navSpotMenu a').nth(0).click();
    await page.waitForLoadState('networkidle');
    const url = page.url();
    const secs = await page.locator('.detail-section').count();
    const iss = realIssues(page.__bag);
    ok('AC4', '详情页之间通过下拉可跳转且目标页正常',
      /\/spots\/great-wall\.html$/.test(url) && secs === 8 && iss.length === 0,
      `href=${href} -> ${url}，区块 ${secs}，错误 ${iss.length}`);
    await ctx.close();
  }

  /* ---------- 图片兜底（§8.3） ---------- */
  {
    const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
    const page = await ctx.newPage();
    await page.goto(`${BASE}/spots/lijiang.html`, { waitUntil: 'networkidle' });
    const r = await page.evaluate(async () => {
      const img = document.querySelector('.carousel-slide img');
      const slide = img.closest('.carousel-slide');
      const before = { bg: getComputedStyle(slide).backgroundImage.slice(0, 24), disp: getComputedStyle(img).display };
      img.src = '../assets/images/__missing__.jpg';
      await new Promise((res) => setTimeout(res, 400));
      return { before, after: getComputedStyle(img).display, bg: getComputedStyle(slide).backgroundImage };
    });
    ok('AC7', '图片加载失败回落渐变占位符', r.after === 'none' && /gradient/.test(r.bg),
      `display ${r.before.disp} -> ${r.after}`);
    await ctx.close();
  }

  await browser.close();
  const failed = results.filter((x) => !x.pass);
  console.log('\n================ 汇总 ================');
  console.log(`断言 ${results.length} 项：通过 ${results.length - failed.length}，失败 ${failed.length}`);
  if (bad.length) {
    console.log('\n明细问题：');
    bad.slice(0, 30).forEach((x) => console.log(' - ' + x));
  }
  if (failed.length) {
    console.log('\n失败项：');
    failed.forEach((x) => console.log(` - ${x.id} ${x.name} :: ${x.detail}`));
  }
  fs.writeFileSync(path.join(__dirname, 'report.json'), JSON.stringify({ results, bad }, null, 1), 'utf8');
  process.exit(failed.length ? 1 : 0);
}

main().catch((e) => { console.error('SCRIPT ERROR', e); process.exit(2); });
