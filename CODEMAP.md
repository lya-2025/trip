---
mode: maintenance
commit: baa596a
ignore: |
  built-in: .git/, .zread/, node_modules/, build/, dist/, __pycache__/, *.pyc,
  .vscode/, .idea/, *.swp, *.swo, .DS_Store, Thumbs.db, 图片与二进制资源 (*.jpg)
  .gitignore: node_modules/, build/, dist/, __pycache__/, *.pyc, .vscode/, .idea/,
  *.swp, *.swo, .DS_Store, Thumbs.db, .zread/, .verify/*（例外：!.verify/check.cjs）
generated_at: 2026-12-14
stats:
  total_files: 29
  total_lines: 4046
  total_size: 0.27 MB
---

# CODEMAP · Trip 中国十大旅行景点攻略（根）

纯静态旅行攻略站（无后端、无构建）：`index.html` + `js/main.js` 渲染 `data/spots.json` 的 10 个景点卡片（含真实缩略图与「推荐路线」区域），`spots/` 的 10 个详情页共用 `css/style.css` 与 `js/main.js`，图片位于 `assets/images/`。脚本内另有一份同构 `FALLBACK_SPOTS` 供 `file://` 兜底。验收由 `.verify/check.cjs`（Playwright + 系统 Edge，37 项断言）自动执行，产物不入库。

## Task Guide

| Task | Domain | Target | Also Check |
|---|---|---|---|
| 新增一个景点 | Spot Pages | `spots/CODEMAP.md`, `spots/great-wall.html` | `data/spots.json` L2-18, `js/main.js` L2-13, `assets/images/CODEMAP.md`, `ATTRIBUTION.md` |
| 改卡片渲染 / 搜索 / 分类筛选 | Runtime | `js/main.js` L57-141 | `index.html` L40-50, `css/style.css` L126-160 |
| 改首页「推荐路线」区域 | Home Shell | `index.html` L53-107（3 张静态 `.route-card`） | `css/style.css` L162-196 |
| 改图片加载失败兜底 | Runtime | `js/main.js` L243-248 (`initImageFallback`) | `css/style.css` L145-148, L242-245, `ATTRIBUTION.md` |
| 改景点票价、标签、简介等数据 | Spot Data | `data/CODEMAP.md`, `data/spots.json` | `js/main.js` L2-13（`FALLBACK_SPOTS` 必须同步）、`spots/<id>.html` 信息卡 |
| 改主色 / 圆角 / 玻璃拟态变量 | Design System | `css/style.css` L1-16 | `css/CODEMAP.md` |
| 改响应式断点（375/768/1024/1440）或汉堡菜单 | Design System | `css/style.css` L321-376 | `js/main.js` L142-183, `.verify/check.cjs` 列数断言 |
| 改详情页攻略区块内容 | Spot Pages | `spots/CODEMAP.md`（Files 表 `sections` 列） | `css/style.css` L265-313, `js/main.js` L220-239 |
| 改图片轮播行为或样式 | Spot Pages | `spots/<id>.html` 的 `.carousel` 区块 | `js/main.js` L198-217, `css/style.css` L231-263 |
| 改导航栏 / 景点下拉（全站 11 页共用） | Navigation | `js/main.js` L88-95, L142-183 | `index.html` L12-30, `css/style.css` L43-79 |
| 重新抓取或替换景点图片 | Image Pipeline | `_fetch_images.py` | `assets/images/CODEMAP.md`, `ATTRIBUTION.md` |
| 跑验收 / 增改自动化断言 | Verification | `.verify/check.cjs`（`node .verify/check.cjs`，需先起 `python -m http.server 8123`） | `README.md` § 验收自检 L61-83, `旅行攻略网站需求.md` § 十 |
| 查实现与需求偏离的理由与口径 | Docs & Specs | `旅行攻略网站需求.md` § 十一 L186-229 | `README.md` § 验收自检 |
| 查原始需求 / 验收标准 | Docs & Specs | `旅行攻略网站需求.md` §四 页面结构、§五 功能需求、§十 验收标准 | `README.md` § 功能特性 |
| 本地起服务预览站点 | Docs & Specs | `README.md` § Getting Started L5-16 | — |

## Subdirectories

| Dir | Domain | Depends On | Purpose |
|---|---|---|---|
| `css/` | Design System | 被 `index.html`、`spots/*.html` 引用 | 全站唯一样式表（深色玻璃拟态 + 四档响应式） |
| `js/` | Runtime | `data/spots.json`, `assets/images/`, `spots/*.html` | 全站行为脚本（渲染 / 搜索 / 下拉 / 轮播 / 兜底） |
| `data/` | Spot Data | 被 `js/main.js` fetch（详情页经 `inSpotSubdir()` 解析相对路径） | 首页卡片数据源（10 × 15 字段） |
| `spots/` | Spot Pages | `css/`, `js/`, `assets/images/`, `data/` | 10 个景点详情页 |
| `assets/` | Image Pipeline | 被 `index.html`、`spots/*.html` 引用 | 图片资源容器（仅子目录） |
| `.verify/` | Verification | 读取全站页面 + `data/spots.json` | Playwright 验收脚本与本地临时产物（仅 `check.cjs` 入库） |
| `.zread/` | Generated Docs | 外部 `zread` CLI 生成 | 仓库 wiki（Generated, do not edit manually） |

## Files

| File | Domain | Function |
|---|---|---|
| `index.html` | Home Shell | 首页骨架（120 行）：导航栏 / Hero / 搜索筛选 / `#grid` / 推荐路线 / 页脚，`<head>` 内联 SVG favicon |
| `CODEMAP.md` | Navigation | 本文件：根层导航索引与任务路由 |
| `AGENTS.md` | Navigation | 协作协议：CODEMAP 导航约束 + 依赖门控 + 更新规则 |
| `_fetch_images.py` | Image Pipeline | 一次性抓图脚本：Commons 检索 → 下载 → 压缩 ≤200 KB → 写 `assets/images/` 与 `_manifest.json` |
| `README.md` | Docs & Specs | 项目简介、本地预览、功能清单、景点列表、目录结构、验收自检、代码导航 |
| `ATTRIBUTION.md` | Docs & Specs | 30 张图片的版权与作者致谢，按景点分 10 节 |
| `旅行攻略网站需求.md` | Docs & Specs | 原始需求（229 行）：页面结构、功能、内容模板、设计规范、技术要求、验收标准、§十一 实现与需求的偏离说明 |
| `.gitignore` | Config | 忽略 `.zread/`、`.verify/*`（保留 `!.verify/check.cjs`）及依赖/编辑器/系统文件 |

## Key Exports

`index.html` 提供给 `js/main.js` 的 DOM 契约（改名或删节点会让脚本静默失效，10 个详情页另有同名契约见 `spots/CODEMAP.md`）：

| Symbol | Source | Line |
|---|---|---|
| `<link rel="icon">` | index.html | L:7 |
| `#grid` | index.html | L:50 |
| `#search` | index.html | L:40 |
| `.filter-btn[data-filter]` | index.html | L:43-45 |
| `.nav-toggle` / `#navLinks` | index.html | L:17 / L:20 |
| `.nav-dropdown` / `#navSpotMenu` | index.html | L:22 / L:24 |
| `.routes-grid`（静态 3 张 `.route-card`） | index.html | L:59（卡片 L60 / L75 / L90） |
| `#backTop` | index.html | L:114 |
| `<script src="js/main.js">` | index.html | L:118 |
