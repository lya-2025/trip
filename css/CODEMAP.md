---
mode: maintenance
commit: 8b44f6cf
generated_at: 2026-12-06
---

# CODEMAP · css（全站样式表）

`style.css` 是全站唯一样式文件，采用深色玻璃拟态设计系统，按 `/* ===== 分区 ===== */` 注释分节，被 11 个 HTML 直接引用。

## Task Guide

| Task | Domain | Target | Also Check |
|---|---|---|---|
| 改配色 / 圆角 / 模糊卡片 / 导航高度等令牌 | Design System | `style.css` L1-16 (`:root`) | 全站引用，改前确认 `--bg-1/2/3`、`--accent`、`--card*`、`--nav-h` |
| 改字体、重置、全局链接与图片规则 | Base | `style.css` L18-41 | — |
| 改背景漂移动画 | Motion | `style.css` L33-36 (`@keyframes drift`) | `style.css` L29（body 引用） |
| 改导航栏 / 下拉菜单 / 汉堡按钮 | Navigation | `style.css` L43-77 | `js/main.js` L120-141, `index.html` L10-27 |
| 改 Hero 标题与副标题 | Home Shell | `style.css` L79-89 | `index.html` L31-34 |
| 改搜索框 / 分类按钮外观与焦点环 | Controls | `style.css` L91-122 | `js/main.js` L95-118, `index.html` L36-47 |
| 改卡片网格列数、卡片悬停与入场动画 | Cards | `style.css` L124-153 | `js/main.js` L51-74（`animation-delay`） |
| 改页脚 | Layout | `style.css` L155-159 | `index.html` L52, `spots/*.html` 倒数几行 |
| 改返回顶部按钮显隐样式 | Interaction | `style.css` L161-173 | `js/main.js` L143-153（`.visible` 切换） |
| 改详情页头部 / badge / meta 行 | Detail | `style.css` L175-187 | `spots/<id>.html` L23-32 |
| 改轮播（容器、按钮、圆点） | Carousel | `style.css` L189-216 | `js/main.js` L155-175, `spots/<id>.html` L34-44 |
| 改区块导航与攻略区块排版 | Detail | `style.css` L218-239 | `js/main.js` L177-197 |
| 改 6 张实用信息卡片网格 | Detail | `style.css` L241-252 | `spots/<id>.html` L57-65 |
| 改上一个 / 下一个景点条 | Detail | `style.css` L254-266 | `spots/<id>.html` L142-147 |
| 改卡片上浮动画 | Motion | `style.css` L268-272 (`@keyframes rise`) | `style.css` L130（`.card` 引用） |
| 改平板 / 手机布局 | Responsive | `style.css` L274-288 (`@media max-width:768px`) | `js/main.js` L120-141 |
| 适配 `prefers-reduced-motion` | Accessibility | `style.css` L290-293 | — |

## Files

| File | Domain | Deps | Function |
|---|---|---|---|
| `style.css` | Design System | → 11 files (foundational); `rg "css/style.css" --glob "*.html" -l` | 全站样式：令牌 + 首页 + 详情页 + 动画 + 响应式，单文件无 import |
