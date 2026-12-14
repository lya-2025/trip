---
mode: maintenance
commit: 8b44f6cf
generated_at: 2026-12-06
---

# CODEMAP · assets（静态资源容器）

本目录没有源码文件，只承载站点的全部图片资源；图片由根目录的 `_fetch_images.py` 生成，按 `<spot-id>-N.jpg` 命名并被首页卡片与详情页轮播直接引用。

## Task Guide

| Task | Domain | Target | Also Check |
|---|---|---|---|
| 找某个景点用哪几张图 / 图在哪 | Image Assets | `images/CODEMAP.md` | `spots/CODEMAP.md`（`.carousel` 行号） |
| 替换或新增图片 | Image Assets | `images/CODEMAP.md`（命名与体积约束） | `../_fetch_images.py`, `../ATTRIBUTION.md` |
| 查图片来源、作者、许可证 | Image Assets | `images/_manifest.json`（Generated, do not edit manually） | `../ATTRIBUTION.md` |
| 图片不显示（路径 404） | Image Assets | `images/CODEMAP.md` | `../js/main.js` L56、`spots/<id>.html` 轮播内联背景 |

## Subdirectories

| Dir | Domain | Depends On | Purpose |
|---|---|---|---|
| `images/` | Image Assets | ← `../_fetch_images.py`（生成）· → `../index.html`、`../spots/*.html`（按文件名拼接引用） | 30 张景点 JPG（每景点 3 张，均 ≤200 KB）与 `_manifest.json` 元数据清单 |
