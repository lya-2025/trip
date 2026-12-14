---
mode: maintenance
commit: 8b44f6cf
generated_at: 2026-12-06
---

# CODEMAP · data（景点数据）

`spots.json` 是首页卡片的唯一数据源：10 条记录 × 14 字段，数组顺序即首页展示顺序，也与 `spots/` 环形导航顺序一致。详情页不读此文件，正文在 HTML 里硬编码。

## Task Guide

| Task | Domain | Target | Also Check |
|---|---|---|---|
| 改某个景点的卡片数据 | Spot Data | `spots.json` 记录起始行 L2 / L18 / L34 / L50 / L66 / L82 / L98 / L114 / L130 / L146（顺序 great-wall, forbidden-city, terracotta-army, zhangjiajie, jiuzhaigou, huangshan, west-lake, guilin, potala-palace, lijiang；每条 16 行） | 同步 `js/main.js` L2-13 |
| 新增字段 | Spot Data | `spots.json` L2-17 | `js/main.js` L2-13、`js/main.js` L51-74（渲染）、`css/style.css` L142-152 |
| 改 `id` | Routing | `spots.json`（记录首行） | `spots/<id>.html` 文件名、`assets/images/<id>-{1,2,3}.jpg`、`js/main.js` L54、`ATTRIBUTION.md` 小节 |
| 改 `category` | Filter | `spots.json` `category` 字段 | `index.html` L42-44 的 `data-filter` 必须逐字相等 |
| 改 `gradient` | Cards | `spots.json` `gradient` 字段 | `js/main.js` L56（图片缺失时的背景回退） |
| 首页与详情页内容不一致 | Spot Data | `spots.json` | `spots/<id>.html`（详情正文独立硬编码） |

## Key Exports

| Symbol | Source | Line |
|---|---|---|
| `id`（决定页面与图片命名） | spots.json | L:3 |
| `category`（筛选键） | spots.json | L:6 |
| `tags`（搜索命中字段） | spots.json | L:16 |

## Files

| File | Domain | Deps | Function |
|---|---|---|---|
| `spots.json` | Spot Data | ← 无 · → `../js/main.js`（L:21 `fetch('data/spots.json')`） | 10 条景点记录，字段 `id,name,city,category,tagline,summary,gradient,duration,price,bestSeason,elevation,audience,budget,tags` |
