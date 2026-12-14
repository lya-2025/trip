---
mode: maintenance
commit: 8b44f6cf
generated_at: 2026-12-06
---

# CODEMAP · assets/images（景点图片资源）

30 张 JPG（每个景点 3 张，单张 63–199 KB，全部 ≤200 KB）加一份由脚本生成的元数据清单 `_manifest.json`；命名规则 `<spot-id>-N.jpg` 中的 `<spot-id>` 必须同时等于 `data/spots.json` 的 `id` 和 `spots/<id>.html` 的文件名，否则首页卡片（`js/main.js` L56）与详情页轮播的内联背景会一起 404。

## Task Guide

| Task | Domain | Target | Also Check |
|---|---|---|---|
| 替换某个景点的一张配图 | Heritage Images / Nature Images | `<id>-N.jpg`（同名覆盖，保持 `1` 为封面图） | `_manifest.json` 对应片段, `../../ATTRIBUTION.md`, `../spots/CODEMAP.md` |
| 给新景点补配图 | Heritage Images / Nature Images | 按 `<new-id>-1.jpg`～`-3.jpg` 新增 3 个文件 | `../../_fetch_images.py`（`PER_SPOT=3`、`MAX_BYTES=200 KB`）, `../../ATTRIBUTION.md` |
| 查某张图的标题 / 作者 / 许可证 / 尺寸 | Image Manifest | `_manifest.json` 的对应片段（行号见 Files 表） | `../../ATTRIBUTION.md`（人类可读版致谢） |
| 图片缺失或尺寸超标 | Image Manifest | `_manifest.json` 的 `bytes,quality,dims` 字段 | `../../_fetch_images.py` 的 `compress()` |
| 重新批量抓取全部图片 | Image Manifest | —（不在本目录改，见根目录脚本） | `../../_fetch_images.py`, `CODEMAP.md` § Task Guide「重新抓取或替换景点图片」 |

## Files

所有图片均为二进制资源：不参与行数统计，只能按文件名定位；`←` 无（图片不引用其他文件），`→` 为拼接出其路径的页面。

| File | Domain | Deps | Function |
|---|---|---|---|
| `great-wall-{1,2,3}.jpg` | Heritage Images | → `../index.html`, `../spots/great-wall.html` | 八达岭长城 3 张封面/轮播图；元数据 `_manifest.json` L2-42，致谢 `../../ATTRIBUTION.md` L9 |
| `forbidden-city-{1,2,3}.jpg` | Heritage Images | → `../index.html`, `../spots/forbidden-city.html` | 故宫博物院 3 图；元数据 L43-83，致谢 L17 |
| `terracotta-army-{1,2,3}.jpg` | Heritage Images | → `../index.html`, `../spots/terracotta-army.html` | 秦始皇兵马俑 3 图；元数据 L84-124，致谢 L25 |
| `zhangjiajie-{1,2,3}.jpg` | Nature Images | → `../index.html`, `../spots/zhangjiajie.html` | 张家界国家森林公园 3 图；元数据 L125-165，致谢 L33 |
| `jiuzhaigou-{1,2,3}.jpg` | Nature Images | → `../index.html`, `../spots/jiuzhaigou.html` | 九寨沟 3 图；元数据 L166-206，致谢 L41 |
| `huangshan-{1,2,3}.jpg` | Nature Images | → `../index.html`, `../spots/huangshan.html` | 黄山 3 图；元数据 L207-247，致谢 L49 |
| `west-lake-{1,2,3}.jpg` | Heritage Images | → `../index.html`, `../spots/west-lake.html` | 西湖 3 图；元数据 L248-288，致谢 L57 |
| `guilin-{1,2,3}.jpg` | Nature Images | → `../index.html`, `../spots/guilin.html` | 桂林山水 3 图；元数据 L289-329，致谢 L65 |
| `potala-palace-{1,2,3}.jpg` | Heritage Images | → `../index.html`, `../spots/potala-palace.html` | 布达拉宫 3 图；元数据 L330-370，致谢 L73 |
| `lijiang-{1,2,3}.jpg` | Heritage Images | → `../index.html`, `../spots/lijiang.html` | 丽江古城 3 图；元数据 L371-411，致谢 L81 |
| `_manifest.json` | Image Manifest | ← `../../_fetch_images.py`（脚本写出） | 412 L，Generated, do not edit manually：按 10 个 `spot-id` 分组的 30 条记录，字段 `file,title,license,artist,desc,bytes,quality,dims` |
