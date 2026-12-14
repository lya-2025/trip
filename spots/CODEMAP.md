---
mode: maintenance
commit: baa596a
generated_at: 2026-12-14
---

# CODEMAP · spots（10 个景点详情页）

10 个手写静态页共用同一副骨架（11 行结构一致）：`<head>` 内联 SVG favicon（L7）→ 导航栏（L11，含景点下拉 L19-22 与上一个/下一个 L23-24）→ `.detail-header`（L28）→ 3 图真实 `<img>` 轮播 → `.section-nav` → `.info-cards` → 8 个 `.detail-section`（intro/transport/tickets/routes/season/food/stay/tips）→ `.spot-nav` → 页脚 + 返回顶部。正文硬编码在 HTML，**不读** `data/spots.json`，但 badge 文案与 6 张信息卡数值与 `data/` 保持一致；票价口径统一为「以景区当日公示为准」。

## Task Guide

| Task | Domain | Target | Also Check |
|---|---|---|---|
| 改某个景点的攻略正文（交通/门票/路线/季节/美食/住宿/注意） | Heritage / Nature Pages | `spots/<id>.html` 的 8 区块起始行（见 Files 表 `sections` 列） | `js/main.js` L220-239（靠 `#id` 高亮） |
| 增删或重命名区块锚点 | Heritage / Nature Pages | 每页 `.section-nav`（8 个 `<a href="#...">`，行号见 Files 表）+ 对应 `<section class="detail-section" id="...">` | `css/style.css` L265-287, `js/main.js` L220-239 |
| 改页面头部（标题 / badge / 城市 meta） | Heritage / Nature Pages | 每页 `.detail-header`（L28 起） | `css/style.css` L217-229, `data/spots.json` 同景点记录 |
| 换轮播图或改图片路径 | Heritage / Nature Pages | 每页 `.carousel` 区块（3 个 `.carousel-slide > img`，路径为 `../assets/images/<id>-{1,2,3}.jpg`） | `assets/images/CODEMAP.md`, `ATTRIBUTION.md`, `js/main.js` L198-217, L243-248 |
| 改轮播切换行为 | Runtime | `js/main.js` L198-217 | `css/style.css` L231-263 |
| 改 6 张信息卡数值 | Heritage / Nature Pages | 每页 `.info-cards`（行号见 Files 表） | `data/spots.json` 的 `duration,price,bestSeason,elevation,audience,budget`（两处需一致）, `css/style.css` L289-299 |
| 修订古迹类页面的开放时间/预约/门票规则 | Heritage Pages | `great-wall`, `forbidden-city`, `terracotta-army`, `west-lake`, `potala-palace`, `lijiang` 的 `#tickets` / `#transport` | `data/spots.json` `price`, 需求 §六 内容模板 |
| 修订山岳/水域类的海拔、最佳季节、徒步路线 | Nature Pages | `zhangjiajie`, `jiuzhaigou`, `huangshan`, `guilin` 的 `#season` / `#routes` / `#tips` | `data/spots.json` `bestSeason,elevation`, `ATTRIBUTION.md` |
| 重排景点访问顺序（环形导航） | Heritage / Nature Pages | 每页 2 处：导航栏 L23-24 的上一个/下一个，以及 `.spot-nav` 的两条 `<a>` | `data/spots.json` 数组顺序, `js/main.js` L61-85 |
| 改「景点」下拉内容（全站 11 页同步） | Navigation | `js/main.js` L88-95（运行时注入，HTML 里只有空容器 L21） | `index.html` L22-24, `css/style.css` L61-77 |
| 新增第 11 个景点页 | Heritage / Nature Pages | 复制 `great-wall.html` 整页作为模板（结构最完整，161 L） | `data/CODEMAP.md`（新增记录）, `assets/images/CODEMAP.md`（同名图片）, `ATTRIBUTION.md`, `js/main.js` L69 |
| 改页脚 / 返回顶部 / favicon | Heritage / Nature Pages | 每页末尾 3 行（footer = `backTop`−1，`#backTop`、`<script>` 见 Files 表）；favicon 在 `<head>` L7（内联 data URI） | `css/style.css` L197-215, `.verify/check.cjs` |

## Key Exports

每页向 `js/main.js` 暴露的 DOM 契约（缺节点则对应 `init*` 静默 return）；下列以 `great-wall.html` 为基准，其余页面行号见 Files 表。

| Symbol | Source | Line |
|---|---|---|
| `<link rel="icon">`（内联 SVG，避免 `/favicon.ico` 404） | great-wall.html | L:7 |
| `.navbar` / `.nav-toggle` / `#navLinks` | great-wall.html | L:11 / L:16 / L:17 |
| `.nav-dropdown` / `#navSpotMenu` | great-wall.html | L:19 / L:21 |
| 导航内上一个 / 下一个 `<a>` | great-wall.html | L:23 / L:24 |
| `.detail-header` | great-wall.html | L:28 |
| `.carousel` / `-track` / `-slide`(含 `<img>`) / `-dots` | great-wall.html | L:39 / L:40 / L:41-43 / L:47 |
| `.carousel-btn.prev` / `.next` | great-wall.html | L:45 / L:46 |
| `.section-nav a[href^="#"]` | great-wall.html | L:51 |
| `section.detail-section[id=intro,transport,tickets,routes,season,food,stay,tips]` | great-wall.html | L:71 起 |
| `.info-cards` | great-wall.html | L:62 |
| `.spot-nav` | great-wall.html | L:151 |
| `#backTop` / `../js/main.js` | great-wall.html | L:158 / L:159 |

## Files

跨目录依赖形态一致：`← ../css/style.css`、`← ../js/main.js`（页尾）、`← ../assets/images/<id>-{1,2,3}.jpg`（轮播 `<img>`）、`← ../data/spots.json`（运行时由 `js/main.js` L25 经 `inSpotSubdir()` 解析）；首页入口由 `../js/main.js` L69 用 `id` 拼接。每页均为 3 张 `<img>` + 8 个区块 + 6 张信息卡。

| File | Domain | Deps | Function（total / carousel / dots / section-nav / info-cards / spot-nav / backTop / script） |
|---|---|---|---|
| `great-wall.html` | Heritage Pages | ← css, js, images, data | 八达岭长城 161 L：轮播 39-48，dots 47，section-nav 51，info 62，8 区块 71,78,88,101,110,120,130,140，spot-nav 151，backTop 158，script 159；环链 lijiang ↔ forbidden-city |
| `forbidden-city.html` | Heritage Pages | 同上 | 故宫博物院 153 L：轮播 39-48，dots 47，section-nav 51，info 55，8 区块 64,71,80,93,102,112,121,131，spot-nav 143，backTop 150，script 151；环链 great-wall ↔ terracotta-army |
| `terracotta-army.html` | Heritage Pages | 同上 | 秦始皇兵马俑 158 L：轮播 39-48，dots 47，section-nav 51，info 55，8 区块 64,71,81,94,104,114,125,136，spot-nav 148，backTop 155，script 156；环链 forbidden-city ↔ zhangjiajie |
| `zhangjiajie.html` | Nature Pages | 同上 | 张家界国家森林公园 154 L：轮播 39-48，dots 47，section-nav 51，info 55，8 区块 64,71,80,93,102,112,123,133，spot-nav 144，backTop 151，script 152；环链 terracotta-army ↔ jiuzhaigou |
| `jiuzhaigou.html` | Nature Pages | 同上 | 九寨沟 137 L：轮播 37-46，dots 45，section-nav 48，info 49，8 区块 57,63,71,83,91,100,110,118，spot-nav 128，backTop 134，script 135；环链 zhangjiajie ↔ huangshan |
| `huangshan.html` | Nature Pages | 同上 | 黄山 138 L：轮播 37-46，dots 45，section-nav 48，info 49，8 区块 57,63,71,83,91,100,110,119，spot-nav 129，backTop 135，script 136；环链 jiuzhaigou ↔ west-lake |
| `west-lake.html` | Heritage Pages | 同上 | 西湖 142 L：轮播 37-46，dots 45，section-nav 48，info 49，8 区块 57,63,72,84,93,102,112,122，spot-nav 133，backTop 139，script 140；环链 huangshan ↔ guilin |
| `guilin.html` | Nature Pages | 同上 | 桂林山水 138 L：轮播 37-46，dots 45，section-nav 48，info 49，8 区块 57,63,71,83,91,100,110,119，spot-nav 129，backTop 135，script 136；环链 west-lake ↔ potala-palace |
| `potala-palace.html` | Heritage Pages | 同上 | 布达拉宫 140 L：轮播 37-46，dots 45，section-nav 48，info 49，8 区块 57,63,72,84,93,102,112,121，spot-nav 131，backTop 137，script 138；环链 guilin ↔ lijiang |
| `lijiang.html` | Heritage Pages | 同上 | 丽江古城 141 L：轮播 37-46，dots 45，section-nav 48，info 49，8 区块 57,63,72,84,93,102,112,121，spot-nav 132，backTop 138，script 139；环链 potala-palace ↔ great-wall |

> `sections` 8 个数字依次是 `intro,transport,tickets,routes,season,food,stay,tips` 的 `<section>` 起始行；区块结束行 = 下一个区块起始行 − 1，`tips` 区块至 `.spot-nav` − 1。导航栏（L11-26）与 `<head>`（含 favicon L7）在 10 页中除景点名/链接外完全同构。
