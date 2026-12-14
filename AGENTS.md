# AGENTS.md · Trip 中国十大旅行景点攻略

纯静态旅行攻略站（无后端、无构建）：`index.html` + `js/main.js` 渲染 `data/spots.json` 中的 10 个景点卡片，详情页位于 `spots/`，全站样式集中在 `css/style.css`，图片位于 `assets/images/`（由 `_fetch_images.py` 一次性抓取生成）。

本地预览：`python -m http.server 8123`（`file://` 直接打开时 `js/main.js` 会退回内置的 `FALLBACK_SPOTS`）。

代码导航请先读根目录 [CODEMAP.md](D:/codex/trip/CODEMAP.md)，并遵守下面的协议。分层索引：`css/`、`js/`、`data/`、`spots/`、`assets/`、`assets/images/` 各自有 `CODEMAP.md`。

## CODEMAP Navigation Protocol

This project uses hierarchical `CODEMAP.md` index files for code navigation. Files over 1000 lines may have companion `.analysis.md` structural maps. For development tasks, these rules are strict navigation constraints.

### Navigation Rules

1. Start from root `CODEMAP.md`. Read Task Guide first.
2. Task Guide match: Target = primary read set. Read `Also Check` only when the task explicitly involves it, target code proves the need, or public contract impact requires it.
3. No Task Guide match → filter Subdirectories by Domain. Non-matching domains are excluded unless already-read code gives a concrete reason.
4. Drill down layer by layer; consult local Task Guide at each level before reading source files.
5. Container directories (no source files): read only Task Guide + Subdirectories.
6. Large files: read `.analysis.md` Feature Index first, match Intent to line ranges. Use Logical Sections as fallback.
7. Batch-read final target files in parallel.
8. No speculative expansion: each additional file requires an explicit reason.

### Dependency Gating

The Deps column in Files tables marks cross-directory dependencies:

- `←` (imports): read only when the imported interface contract is needed to understand the current file.
- `→` (exposed to) ≤ 5 files: read only when changing a public signature, return type, or documented semantics.
- `→` > 5 files (foundational): run the search command provided in CODEMAP, filter by Domain, then read only justified matches.
- No chaining: do not read dependencies-of-dependencies unless a specific contract gap remains.

### Update Rules

After code changes, the agent autonomously evaluates:

- File/directory add, delete, move, rename → regenerate affected directory CODEMAP, update parent Subdirectories and Task Guide paths.
- Public symbol signature/return type change → update Key Exports and related Task Guide entries.
- Internal implementation change only → no update. Exception: update `.analysis.md` when Feature Index mapping becomes invalid.
