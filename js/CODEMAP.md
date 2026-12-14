---
mode: maintenance
commit: 8b44f6cf
generated_at: 2026-12-06
---

# CODEMAP · js（全站行为脚本）

`main.js` 是唯一的脚本文件，无模块系统：所有函数都是顶层全局，由 `DOMContentLoaded`（L199）统一启动，并靠“页面里是否存在某个 DOM 节点”来区分首页与详情页，节点缺失时各 `init*` 直接 return。

## Task Guide

| Task | Domain | Target | Also Check |
|---|---|---|---|
| 改首页数据加载 / `file://` 兜底 | Runtime | `main.js` L18-26 (`loadSpots`) | `main.js` L2-13 (`FALLBACK_SPOTS`), `data/spots.json` |
| 保持兜底数据与 JSON 一致 | Spot Data | `main.js` L2-13 | `data/spots.json`（14 字段同名） |
| 改卡片 HTML 结构（新增字段展示） | Cards | `main.js` L51-74 (`renderCards`) | `css/style.css` L124-153, 图标 `main.js` L29-49 |
| 改卡片图片路径规则 | Images | `main.js` L56（`assets/images/${s.id}-1.jpg`） | `assets/images/CODEMAP.md` |
| 改景点跳转链接 | Routing | `main.js` L54（`spots/${s.id}.html`） | `spots/CODEMAP.md`（`id` 必须与文件名一致） |
| 改搜索匹配字段 / 200 ms 防抖 | Search | `main.js` L79-106 (`filterSpots`, `initSearch`) | `index.html` L39 |
| 改分类筛选按钮行为 | Filter | `main.js` L108-118 (`initFilter`) | `index.html` L41-45（`data-filter` 取值需等于 `category`） |
| 改导航栏 / 下拉菜单交互 | Navigation | `main.js` L120-141 (`initNav`) | `index.html` L16-27, `css/style.css` L43-77 |
| 改返回顶部显隐阈值 | Interaction | `main.js` L143-153 (`initBackTop`) | `css/style.css` L161-173 |
| 改轮播切换 / 圆点 / 循环逻辑 | Carousel | `main.js` L155-175 (`initCarousel`) | `spots/<id>.html` L34-44, `css/style.css` L189-216 |
| 改区块锚点跳转与滚动高亮 | Detail | `main.js` L177-197 (`initSectionNav`) | `spots/<id>.html` L46-55（8 个 `#id` 必须与 section 对应） |
| 改 SVG 图标 | Icons | `main.js` L29-49 (`ICONS`) | 内联 SVG 也散落在 HTML 中，非单一来源 |
| 加新的初始化步骤 | Runtime | `main.js` L199-219 | 注意 `#grid` 判定只在首页成立 |

## Key Exports

以下顶层符号不被 HTML 按名调用，而是被 L199 的启动钩子自动执行；改动函数名不会报错，但会失去调用点。

| Symbol | Source | Line |
|---|---|---|
| `FALLBACK_SPOTS` | main.js | L:2 |
| `loadSpots()` | main.js | L:18 |
| `ICONS` | main.js | L:29 |
| `renderCards()` | main.js | L:51 |
| `filterSpots()` | main.js | L:79 |
| `initSearch()` | main.js | L:95 |
| `initFilter()` | main.js | L:108 |
| `initNav()` | main.js | L:120 |
| `initBackTop()` | main.js | L:143 |
| `initCarousel()` | main.js | L:155 |
| `initSectionNav()` | main.js | L:177 |
| boot `DOMContentLoaded` | main.js | L:199 |

## Files

| File | Domain | Deps | Function |
|---|---|---|---|
| `main.js` | Runtime | ← `data/spots.json` (L:21) · → 11 files (foundational); `rg "js/main.js" --glob "*.html" -l` | 首页数据加载 / 渲染 / 搜索筛选 / 导航，详情页轮播 / 区块高亮 / 返回顶部 |
