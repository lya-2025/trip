---
mode: maintenance
commit: baa596a
generated_at: 2026-12-14
---

# CODEMAP · css（全站样式表）

`style.css`（376 行）是全站唯一样式文件，深色玻璃拟态设计系统，按 `/* ===== 分区 ===== */` 注释分节，被 11 个 HTML 直接引用。响应式为**追加式四档断点**（≥1440 / ≤1023 / ≤768 / ≤375），与首页栅格列数（4·2·1）配套。

## Task Guide

| Task | Domain | Target | Also Check |
|---|---|---|---|
| 改配色 / 圆角 / 模糊卡片 / 导航高度等令牌 | Design System | `style.css` L1-16 (`:root`) | 全站引用，改前确认 `--bg-1/2/3`、`--accent`、`--card*`、`--nav-h`、`--focus-ring` |
| 改字体、重置、全局链接与图片规则 | Base | `style.css` L18-41 | — |
| 改背景漂移动画 | Motion | `style.css` L33-36 (`@keyframes drift`) | `style.css` L29（body 引用） |
| 改导航栏 / 品牌 / 链接 | Navigation | `style.css` L44-60（navbar L44、brand L53、links L58） | `index.html` L12-20, `js/main.js` L142-183 |
| 改「景点」下拉菜单样式（全站共用） | Navigation | `style.css` L61-77（`.nav-dropdown` L61、menu L63-70、`.open` L71-72、菜单项 L74-77） | `js/main.js` L88-95, L142-183, 11 个 HTML 的下拉节点 |
| 改汉堡按钮显隐 | Navigation | `style.css` L78-79 + L338-339（仅 ≤768px 显示） | `js/main.js` L142-183 |
| 改 Hero 标题与副标题 | Home Shell | `style.css` L81-91 | `index.html` L31-34 |
| 改搜索框 / 分类按钮外观与焦点环 | Controls | `style.css` L93-124（controls L94、search-box L98-112、filter-btn L114-124） | `js/main.js` L101-141, `index.html` L37-46 |
| 改首页卡片网格列数、卡片悬停与入场动画 | Cards | `style.css` L126-140（grid L127-131、card L133） | `js/main.js` L61-85（`animation-delay`） |
| 改卡片缩略图（`<img>` + 渐变兜底） | Cards | `style.css` L141-148（`.card-img` L141-144、`.card-img img` L145-148） | `js/main.js` L57-59, L243-248 |
| 改卡片正文 / 标签 / meta 行 / 空结果提示 | Cards | `style.css` L149-160 | `js/main.js` L61-85 |
| 改推荐路线区域（标题、三列网格、路线卡） | Routes | `style.css` L162-196（routes L163、head L164-167、grid L168-170、route-card L171-178、days L179-183、stops L184-189、arrow L190-194、note L195） | `index.html` L53-107 |
| 改页脚 | Layout | `style.css` L197-201 | `index.html` L109, `spots/*.html` 末尾 |
| 改返回顶部按钮显隐样式 | Interaction | `style.css` L203-215（`.visible` L212） | `js/main.js` L186-195 |
| 改详情页头部 / badge / meta 行 | Detail | `style.css` L217-229 | `spots/<id>.html` 头部区块 |
| 改轮播（容器、轨道过渡、`<img>`、按钮、圆点） | Carousel | `style.css` L231-263（carousel L232、track L236 `0.3s`、slide L237-241、slide img L242-245、btn L246-257、dots L258-263） | `js/main.js` L198-217, `spots/<id>.html` 轮播区块 |
| 改区块导航与攻略区块排版 | Detail | `style.css` L265-287（detail-content L266、section-nav L267-277、detail-section L278-287） | `js/main.js` L220-239 |
| 改 6 张实用信息卡片网格 | Detail | `style.css` L289-299（`auto-fit minmax(120px,1fr)` L290） | `spots/<id>.html` 的 `.info-cards` |
| 改上一个 / 下一个景点条 | Detail | `style.css` L301-313 | `spots/<id>.html` 的 `.spot-nav` |
| 改卡片上浮动画 | Motion | `style.css` L315-319 (`@keyframes rise` L316) | `style.css` L133（`.card` 引用） |
| 改大屏（≥1440px）容器与间距 | Responsive | `style.css` L325-330 | 需求 §8.3 |
| 改平板（768–1023px）两列栅格 | Responsive | `style.css` L332-335（grid L333、routes-grid L334） | `style.css` L127-131, L168-170 |
| 改手机（≤768px）单列与汉堡菜单 | Responsive | `style.css` L337-354（1 列 L351-352） | `js/main.js` L142-183 |
| 改小屏（≤375px）留白与尺寸 | Responsive | `style.css` L357-369 | 需求 §8.3 验收 |
| 适配 `prefers-reduced-motion` | Accessibility | `style.css` L371-376 | 需求 §8.3 |

> 列数覆盖链（同一属性、源码顺序决定优先级）：基础 4 列 L130 → ≤1023px 2 列 L333 → ≤768px 1 列 L351。实测 375 / 768 / 900 / 1024 / 1440 依次为 1 / 1 / 2 / 4 / 4 列。

## Files

| File | Domain | Deps | Function |
|---|---|---|---|
| `style.css` | Design System | → 11 files (foundational); `rg "css/style.css" --glob "*.html" -l` | 全站样式：令牌 + 导航（含景点下拉） + 首页卡片与推荐路线 + 详情页轮播与信息区 + 动画 + 四档响应式 + reduced-motion，单文件无 import |
