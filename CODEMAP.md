---
mode: maintenance
commit: 8b44f6cf
ignore: |
  built-in: .git/, .zread/, node_modules/, build/, dist/, __pycache__/, *.pyc,
  .vscode/, .idea/, *.swp, *.swo, .DS_Store, Thumbs.db, 图片与二进制资源 (*.jpg)
  .gitignore: node_modules/, build/, dist/, __pycache__/, *.pyc, .vscode/, .idea/,
  *.swp, *.swo, .DS_Store, Thumbs.db
generated_at: 2026-12-06
stats:
  total_files: 19
  total_lines: 2975
  total_size: 0.19 MB
---

# CODEMAP · Trip 中国十大旅行景点攻略（根）

纯静态旅行攻略站：`index.html` 渲染景点卡片网格，`spots/` 的 10 个详情页共用 `css/style.css` 与 `js/main.js`，景点数据来自 `data/spots.json`（脚本里还有一份同结构的 `FALLBACK_SPOTS` 兜底副本）。

## Task Guide

| Task | Domain | Target | Also Check |
|---|---|---|---|
| 新增一个景点 | Spot Pages | `spots/CODEMAP.md`, `spots/great-wall.html` | `data/spots.json` L2-17, `js/main.js` L2-13, `assets/images/CODEMAP.md`, `ATTRIBUTION.md` |
| 改卡片渲染 / 搜索 / 分类筛选 | Runtime | `js/main.js` L51-118 | `index.html` L39-49, `css/style.css` L91-153 |
| 改景点票价、标签、简介等数据 | Spot Data | `data/CODEMAP.md`, `data/spots.json` | `js/main.js` L2-13（`FALLBACK_SPOTS` 必须同步） |
| 改主色 / 圆角 / 玻璃拟态变量 | Design System | `css/style.css` L1-16 | `css/CODEMAP.md` |
| 改响应式断点或移动端汉堡菜单 | Design System | `css/style.css` L274-293 | `js/main.js` L120-141 |
| 改详情页攻略区块内容 | Spot Pages | `spots/<id>.html` L45-141 | `css/style.css` L218-266, `js/main.js` L177-197 |
| 改图片轮播行为或样式 | Spot Pages | `spots/<id>.html` L34-44 | `js/main.js` L155-175, `css/style.css` L189-216 |
| 重新抓取或替换景点图片 | Image Pipeline | `_fetch_images.py` | `assets/images/CODEMAP.md`, `ATTRIBUTION.md` |
| 查原始需求 / 验收标准 | Docs & Specs | `旅行攻略网站需求.md` §四 页面结构、§五 功能需求、§十 验收标准 | `README.md` § 功能特性 |
| 本地起服务预览站点 | Docs & Specs | `README.md` § Getting Started | — |

## Subdirectories

| Dir | Domain | Depends On | Purpose |
|---|---|---|---|
| `css/` | Design System | 被 `index.html`、`spots/*.html` 引用 | 全站唯一样式表（深色玻璃拟态） |
| `js/` | Runtime | `data/spots.json`, `assets/images/`, `spots/*.html` | 全站行为脚本（渲染 / 搜索 / 轮播 / 导航） |
| `data/` | Spot Data | 被 `js/main.js` fetch | 首页卡片数据源 |
| `spots/` | Spot Pages | `css/`, `js/`, `assets/images/` | 10 个景点详情页 |
| `assets/` | Image Pipeline | 被 `index.html`、`spots/*.html` 引用 | 图片资源容器（仅子目录） |
| `.zread/` | Generated Docs | 外部 `zread` CLI 生成 | 仓库 wiki（Generated, do not edit manually） |

## Files

| File | Domain | Function |
|---|---|---|
| `index.html` | Home Shell | 首页骨架：导航栏 / Hero / 搜索筛选 / `#grid` 容器 / 页脚，引入 css 与 js |
| `_fetch_images.py` | Image Pipeline | 一次性抓图脚本：Commons 检索 → 下载 → 压缩 ≤200 KB → 写 `assets/images/` 与 `_manifest.json` |
| `README.md` | Docs & Specs | 项目简介、本地预览方式、功能清单、景点列表、目录结构 |
| `ATTRIBUTION.md` | Docs & Specs | 30 张图片的版权与作者致谢，按景点分 10 节 |
| `旅行攻略网站需求.md` | Docs & Specs | 原始需求文档：页面结构、功能需求、内容模板、设计规范、技术要求、验收标准 |

## Key Exports

`index.html` 提供给 `js/` 的 DOM 契约（改名会让脚本静默失效）：

| Symbol | Source | Line |
|---|---|---|
| `#grid` | index.html | L:49 |
| `#search` | index.html | L:39 |
| `.filter-btn[data-filter]` | index.html | L:42 |
| `.nav-dropdown-menu` | index.html | L:23 |
| `#backTop` | index.html | L:57 |
| `.nav-toggle` / `.nav-links` | index.html | L:16 / L:19 |
