---
mode: maintenance
commit: baa596a
generated_at: 2026-12-14
---

# CODEMAP · js（全站行为脚本）

`main.js`（268 行）是唯一脚本文件，无模块系统：所有符号都是顶层全局，由 `DOMContentLoaded`（L251）统一启动，靠「页面里是否存在某个 DOM 节点」区分首页与详情页，节点缺失时对应 `init*` 直接 return。首页与 10 个详情页共用同一份脚本，因此路径由 `inSpotSubdir()`（L19-21）按目录层级动态加 `../`。

## Task Guide

| Task | Domain | Target | Also Check |
|---|---|---|---|
| 改首页数据加载 / `file://` 兜底 / 子目录相对路径 | Runtime | `main.js` L19-31（`inSpotSubdir` L19-21、`loadSpots` L23-31，`fetch` L25） | `data/spots.json`, `spots/CODEMAP.md` |
| 保持兜底数据与 JSON 一致 | Spot Data | `main.js` L2-13 (`FALLBACK_SPOTS`) | `data/spots.json`（15 字段同名，含 `image`） |
| 改卡片 HTML 结构（新增字段展示） | Cards | `main.js` L61-85 (`renderCards`) | `css/style.css` L126-160, 图标 `main.js` L34-53 |
| 改卡片缩略图路径规则 | Images | `main.js` L57-59 (`cardImage`，L58 取 `s.image \|\| assets/images/<id>-1.jpg`) | `data/spots.json` `image`, `assets/images/CODEMAP.md` |
| 改景点跳转链接 | Routing | `main.js` L69（`spots/${s.id}.html`） | `spots/CODEMAP.md`（`id` 必须与文件名一致） |
| 改导航「景点」下拉的 10 条链接（首页 + 详情页共用） | Navigation | `main.js` L88-95 (`renderSpotMenu`，`prefix` L91) | `index.html` L22-24, `spots/*.html` L19-21, `css/style.css` L61-77 |
| 改搜索匹配字段 / 200 ms 防抖 | Search | `main.js` L101-128 (`filterSpots` L101-115、`initSearch` L117-128) | `index.html` L40 |
| 改分类筛选按钮行为 | Filter | `main.js` L130-139 (`initFilter`) | `index.html` L43-45（`data-filter` 取值需等于 `category`） |
| 改汉堡菜单 / 下拉展开、`aria-expanded` 与 Escape 关闭 | Navigation | `main.js` L142-183 (`initNav`) | `css/style.css` L43-79, L338-346 |
| 改返回顶部显隐阈值 | Interaction | `main.js` L186-195 (`initBackTop`) | `css/style.css` L203-215 |
| 改轮播切换 / 圆点 / 循环逻辑 | Carousel | `main.js` L198-217 (`initCarousel`) | `spots/<id>.html` 轮播区块, `css/style.css` L231-263 |
| 改区块锚点跳转与滚动高亮 | Detail | `main.js` L220-239 (`initSectionNav`) | `spots/<id>.html` 的 `.section-nav`（8 个 `#id` 必须与 section 一一对应） |
| 改图片加载失败兜底（隐藏 `<img>`、保留渐变） | Images | `main.js` L243-248 (`initImageFallback`) | `css/style.css` L145-148, L242-245 |
| 改 SVG 图标 | Icons | `main.js` L34-53 (`ICONS`) | 内联 SVG 也散落在 HTML 中，非单一来源 |
| 加新的初始化步骤 | Runtime | `main.js` L251-268（boot） | 注意 `#grid` 判定只在首页成立 |

## Key Exports

以下顶层符号不被 HTML 按名调用，而是被 L251 的启动钩子自动执行；改名不会报错，但会失去调用点。

| Symbol | Source | Line |
|---|---|---|
| `FALLBACK_SPOTS` | main.js | L:2 |
| `inSpotSubdir()` | main.js | L:19 |
| `loadSpots()` | main.js | L:23 |
| `ICONS` | main.js | L:34 |
| `cardImage()` | main.js | L:57 |
| `renderCards()` | main.js | L:61 |
| `renderSpotMenu()` | main.js | L:88 |
| `filterSpots()` | main.js | L:101 |
| `initSearch()` | main.js | L:117 |
| `initFilter()` | main.js | L:130 |
| `initNav()` | main.js | L:142 |
| `initBackTop()` | main.js | L:186 |
| `initCarousel()` | main.js | L:198 |
| `initSectionNav()` | main.js | L:220 |
| `initImageFallback()` | main.js | L:243 |
| boot `DOMContentLoaded` | main.js | L:251 |

## Files

| File | Domain | Deps | Function |
|---|---|---|---|
| `main.js` | Runtime | ← `data/spots.json`（L:25 `fetch`，详情页经 `inSpotSubdir()` 解析为 `../data/…`） · → 11 files (foundational); `rg "js/main.js" --glob "*.html" -l` | 数据加载 / 卡片渲染 / 搜索筛选 / 导航与下拉 / 返回顶部 / 轮播 / 区块高亮 / 图片兜底 |
