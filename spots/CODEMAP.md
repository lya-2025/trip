---
mode: maintenance
commit: 8b44f6cf
generated_at: 2026-12-06
---

# CODEMAP · spots（10 个景点详情页）

10 个手写静态页共用同一副骨架：导航栏 → 详情页头部 → 3 图轮播 → 区块导航 → 6 张信息卡 → 8 个 `.detail-section` 攻略区块 → `spot-nav` 环形导航 → 页脚 + 返回顶部；正文硬编码在 HTML 里，**不读** `data/spots.json`，但每页的 badge 文案与首页卡片的 `category`（`历史人文` / `自然风光`）逐字一致。

## Task Guide

| Task | Domain | Target | Also Check |
|---|---|---|---|
| 改某个景点的攻略正文（交通/门票/路线/季节/美食/住宿/注意） | Heritage Pages / Nature Pages | `spots/<id>.html` 的 8 区块区间（见 Files 表 `sections` 列） | `js/main.js` L177-197（靠 `#id` 高亮） |
| 增删或重命名区块锚点 | Heritage Pages / Nature Pages | `spots/<id>.html` 的 `.section-nav`（8 个 `<a href="#...">`）+ 对应 `<section class="detail-section" id="...">` | `css/style.css` L218-239, `js/main.js` L177-197 |
| 改页面头部（标题 / badge / 城市 meta） | Heritage Pages / Nature Pages | `spots/<id>.html` 的 `.detail-header` 区块 | `css/style.css` L175-187, `data/spots.json` 同景点记录 |
| 换轮播图或改图片路径 | Heritage Pages / Nature Pages | `spots/<id>.html` 的 `.carousel` 区块（3 个 `.carousel-slide` 的 `background-image`） | `assets/images/CODEMAP.md`, `ATTRIBUTION.md`, `js/main.js` L155-175 |
| 改 6 张信息卡数值 | Heritage Pages / Nature Pages | `spots/<id>.html` 的 `.info-cards` 区块 | `data/spots.json` 的 `duration,price,bestSeason,elevation,audience,budget`（两处需一致）, `css/style.css` L241-252 |
| 修订古迹类页面的开放时间/预约/门票规则 | Heritage Pages | `great-wall.html`, `forbidden-city.html`, `terracotta-army.html`, `west-lake.html`, `potala-palace.html`, `lijiang.html` 的 `#tickets` / `#transport` | `data/spots.json` `price`, `旅行攻略网站需求.md` §六 内容模板 |
| 修订山岳/水域类页面的海拔、最佳季节、徒步路线 | Nature Pages | `zhangjiajie.html`, `jiuzhaigou.html`, `huangshan.html`, `guilin.html` 的 `#season` / `#routes` / `#tips` | `data/spots.json` `bestSeason,elevation`, `ATTRIBUTION.md` |
| 重排景点访问顺序（环形导航） | Heritage Pages / Nature Pages | 每页 2 处：导航栏 L18-19 的 `上一个/下一个`，以及 `.spot-nav` 的两条 `<a>`（行号见 Files 表） | `data/spots.json` 数组顺序, `js/main.js` L51-74 |
| 新增第 11 个景点页 | Heritage Pages / Nature Pages | 复制 `great-wall.html` 整页作为模板（结构最完整，152 L） | `data/CODEMAP.md`（新增记录）, `assets/images/CODEMAP.md`（同名图片）, `ATTRIBUTION.md`, `js/main.js` L54 |
| 改页脚 / 返回顶部按钮 | Heritage Pages / Nature Pages | `spots/<id>.html` 末尾 4 行（`footer` / `#backTop` / `script`） | `css/style.css` L155-159, L161-173, `js/main.js` L143-153 |

## Key Exports

每页向 `js/main.js` 暴露的 DOM 契约（缺节点则对应 `init*` 静默 return）；下列行号以 `great-wall.html` 为基准，其余页面见 Files 表。

| Symbol | Source | Line |
|---|---|---|
| `.carousel` / `.carousel-track` / `.carousel-slide` / `.carousel-dots` | great-wall.html | L:34 |
| `.carousel-btn.prev` / `.carousel-btn.next` | great-wall.html | L:40 / L:41 |
| `.section-nav a[href^="#"]` | great-wall.html | L:46 |
| `section.detail-section[id=intro,transport,tickets,routes,season,food,stay,tips]` | great-wall.html | L:66 起 |
| `.info-cards` | great-wall.html | L:57 |
| `.spot-nav` | great-wall.html | L:142 |
| `#backTop` | great-wall.html | L:149 |
| `../js/main.js`（唯一脚本引入） | great-wall.html | L:150 |

## Files

所有页面的跨目录依赖形态一致：`← ../css/style.css`（`<link>`）、`← ../js/main.js`（页尾 `<script>`）、`← ../assets/images/<id>-{1,2,3}.jpg`（轮播内联背景）；`→` 无静态引用，首页入口由 `../js/main.js` L54 用 `id` 拼接。

| File | Domain | Deps | Function |
|---|---|---|---|
| `great-wall.html` | Heritage Pages | ← css, js, images · → main.js L54 | 八达岭长城（152 L）：轮播 L34-43，section-nav L46，info-cards L57，8 区块 L66-141（`tips` L132），spot-nav L142-147；环链 lijiang ↔ forbidden-city |
| `forbidden-city.html` | Heritage Pages | ← css, js, images · → main.js L54 | 故宫博物院（141 L）：轮播 L34-43，section-nav L46，info-cards L50，8 区块 L59-130（`tips` L121），spot-nav L131-136；环链 great-wall ↔ terracotta-army |
| `terracotta-army.html` | Heritage Pages | ← css, js, images · → main.js L54 | 秦始皇兵马俑（145 L）：轮播 L34-43，section-nav L46，info-cards L50，8 区块 L59-134（`tips` L125），spot-nav L135-140；环链 forbidden-city ↔ zhangjiajie |
| `zhangjiajie.html` | Nature Pages | ← css, js, images · → main.js L54 | 张家界国家森林公园（143 L）：轮播 L34-43，section-nav L46，info-cards L50，8 区块 L59-132（`tips` L123），spot-nav L133-138；环链 terracotta-army ↔ jiuzhaigou |
| `jiuzhaigou.html` | Nature Pages | ← css, js, images · → main.js L54 | 九寨沟（126 L）：轮播 L32-41，section-nav L43，info-cards L44，8 区块 L52-116（`tips` L108），spot-nav L117-121；环链 zhangjiajie ↔ huangshan |
| `huangshan.html` | Nature Pages | ← css, js, images · → main.js L54 | 黄山（127 L）：轮播 L32-41，section-nav L43，info-cards L44，8 区块 L52-117（`tips` L109），spot-nav L118-122；环链 jiuzhaigou ↔ west-lake |
| `west-lake.html` | Heritage Pages | ← css, js, images · → main.js L54 | 西湖（129 L）：轮播 L32-41，section-nav L43，info-cards L44，8 区块 L52-119（`tips` L111），spot-nav L120-124；环链 huangshan ↔ guilin |
| `guilin.html` | Nature Pages | ← css, js, images · → main.js L54 | 桂林山水（126 L）：轮播 L32-41，section-nav L43，info-cards L44，8 区块 L52-116（`tips` L108），spot-nav L117-121；环链 west-lake ↔ potala-palace |
| `potala-palace.html` | Heritage Pages | ← css, js, images · → main.js L54 | 布达拉宫（129 L）：轮播 L32-41，section-nav L43，info-cards L44，8 区块 L52-119（`tips` L111），spot-nav L120-124；环链 guilin ↔ lijiang |
| `lijiang.html` | Heritage Pages | ← css, js, images · → main.js L54 | 丽江古城（131 L）：轮播 L32-41，section-nav L43，info-cards L44，8 区块 L52-121（`tips` L112），spot-nav L122-126；环链 potala-palace ↔ great-wall |
