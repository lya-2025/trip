---
mode: maintenance
commit: baa596a
generated_at: 2026-12-14
---

# CODEMAP · data（景点数据）

`spots.json`（172 行）是首页卡片的唯一数据源：顶层数组，10 条记录 × 15 字段，数组顺序即首页展示顺序，也与 `spots/` 环形导航顺序一致。详情页正文不读此文件（硬编码在 HTML），但每页 badge 与 6 张信息卡的数值需与本文件保持一致。

## Task Guide

| Task | Domain | Target | Also Check |
|---|---|---|---|
| 改某个景点的卡片数据 | Spot Data | 记录起始行 L2 / L19 / L36 / L53 / L70 / L87 / L104 / L121 / L138 / L155（顺序 great-wall, forbidden-city, terracotta-army, zhangjiajie, jiuzhaigou, huangshan, west-lake, guilin, potala-palace, lijiang；每条 17 行） | 同步 `js/main.js` L2-13 (`FALLBACK_SPOTS`) |
| 新增字段 | Spot Data | `spots.json` L2-18 | `js/main.js` L2-13、L61-85（渲染）、`css/style.css` L149-160 |
| 改 `id` | Routing | `spots.json` 各记录 L3 / L20 / L37 / L54 / L71 / L88 / L105 / L122 / L139 / L156 | `spots/<id>.html` 文件名、`assets/images/<id>-{1,2,3}.jpg`、`js/main.js` L69、`ATTRIBUTION.md` 小节 |
| 改 `category` | Filter | `spots.json` `category` 字段 | `index.html` L43-45 的 `data-filter` 必须逐字相等；`spots/<id>.html` badge 文案 |
| 改 `image`（卡片缩略图） | Cards | `spots.json` 各记录 `image` 字段 | `js/main.js` L57-59（缺字段时回落 `assets/images/<id>-1.jpg`）、`assets/images/CODEMAP.md` |
| 改 `gradient` | Cards | `spots.json` `gradient` 字段 | `js/main.js` L57-59 与图片失败兜底 `L243-248` |
| 改 `price` / `duration` / `bestSeason` / `elevation` / `audience` / `budget` | Spot Data | `spots.json` 对应字段 | 同名详情页 `.info-cards` 与 `#tickets` 区块（两处需一致；票价统一「以景区当日公示为准」口径） |
| 改 `tags` / `tagline` / `summary` | Search | `spots.json` | `js/main.js` L101-115 的匹配字段 |
| 首页与详情页内容不一致 | Spot Data | `spots.json` | `spots/<id>.html`（详情正文独立硬编码） |

## Key Exports

| Symbol | Source | Line |
|---|---|---|
| `id`（决定页面与图片命名） | spots.json | L:3 起，每条 +17 |
| `category`（筛选键，须等于 `data-filter`） | spots.json | L:6 起 |
| `image`（卡片缩略图路径，相对站点根） | spots.json | L:9 起 |
| `tags`（搜索命中字段） | spots.json | L:17 起 |

## Files

| File | Domain | Deps | Function |
|---|---|---|---|
| `spots.json` | Spot Data | ← 无 · → `js/main.js`（L:25 `fetch`，详情页实际请求 `../data/spots.json`） | 10 条景点记录，字段 `id,name,city,category,tagline,summary,gradient,image,duration,price,bestSeason,elevation,audience,budget,tags` |
