# 存档清单 · 侦火驰援

- 存档日期：2026-12-29（Asia/Hong_Kong）
- 最终演示页数：**46 页**（Slidev 源码 + 46 页 PDF）
- 最终内容提交：`9139d99`（此后仅追加存档文件）
- 仓库分支：`deck-49`；最终 PR：[#14](https://github.com/15x3/----PPT/pull/14)

## 交付物

| 文件 | 说明 | 大小 | SHA-256 |
|---|---|---:|---|
| `exports/侦火驰援-graphic.pdf` | **最终演示 PDF（46 页）** | 26 MB | `8e01dbe3d825bea7…` |
| `exports/侦火驰援-editable-47.pptx` | 可编辑版（47 页，2026-11-30 的早期版本，仅作历史保留） | 8.4 MB | `1c7089392d262213…` |
| `exports/侦火驰援-图片版-47.pptx` | 图片版（47 页，早期版本，仅作历史保留） | 12 MB | `4866487b459924e5…` |
| `exports/侦火驰援-wallpaper.png` | 壁纸 | 540 KB | `53fbb0a441540c19…` |

> 说明：46 页最终版以 Slidev 源码与 46 页 PDF 为准；`exports/` 中两个 PPTX 为 47 页阶段的历史导出。

## 项目源代码与素材

最终内容提交共 **320** 个受版本控制文件、约 **232 MB**：

| 目录 / 文件 | 内容 |
|---|---|
| `graphic.md` | Slidev 入口文件（由 `pages/` 组装） |
| `pages/` | 76 个页面源文件（其中 46 页编入最终版；其余为已停用脚本） |
| `components/` | 82 个自定义 Vue 组件 |
| `styles/`、`layouts/` | 主题样式与布局 |
| `notes/` | 讲稿备注 |
| `scripts/` | 构建与导出脚本（`build_graphic_md.py`、`mkpdf.mjs`、`serve.py` 等） |
| `public/` | 素材 80 个文件、约 183 MB（含 `media/` 视频与图片、`team/` 头像、`urdf-demo/` 三维演示） |
| `exports/` | 交付物（见上表） |
| `docs/` | `调整方案.md`（逐轮修改记录）、`待补清单.md` 等 |

## 对话记录（`archive/conversation/`）

| 文件 | 说明 | 大小 |
|---|---|---:|
| `transcript.md` | 可读版对话记录：用户消息、助手回复、工具调用摘要、压缩摘要 | 2.9 MB |
| `session.v4.jsonl.zstd` | 原始事件流（完整上下文，已脱敏），zstd 压缩 | 6.6 MB |
| `context-summary.md` | 打包时刻模型上下文中的压缩摘要 | 12 KB |
| `compaction-summaries.md` | 历次压缩摘要合集 | 104 KB |
| `attachments-index.md` | 用户上传附件清单（122 个去重附件；另含全部 683 个附件统计） | 10 KB |
| `attachments-index.json` | 同上，机器可读 | 258 KB |
| `session-meta.json` | 会话元数据与统计 | 419 B |

会话统计（截至打包时刻）：起于 **2026-11-30 19:42:05**，止于 **2026-12-29 10:55:21**（Asia/Hong_Kong）；共 **29,584** 个事件，**501** 条用户消息、**227** 条助手文本回复、**3,752** 次工具调用、**11** 次上下文压缩。

## 完整项目

本分支（`deck-49`）包含全部项目文件；GitHub 分支快照下载：

<https://github.com/15x3/----PPT/archive/refs/heads/deck-49.zip>

## 未包含的内容

- `node_modules/`、`dist/`、`preview/`（可由源码重新生成；`preview/final2/` 为 46 张逐页静帧，最终 PDF 已包含）。
- 对话中用户上传的大体积原始图片/视频与工具生成截图（原文件仍在本机 DSH 附件库；清单见 `conversation/attachments-index.md`）。最终使用的素材已包含在 `public/media/`。
- `.git/` 历史（仓库本身保留完整历史）。
