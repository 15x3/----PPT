# 对话记录说明

本目录是 2026-11-30 至 2026-12-29 的完整会话记录，记录了「侦火驰援」Slidev 演示从搭建环境到最终存档的全过程。

| 文件 | 说明 |
|---|---|
| `transcript.md` | 可读版：按时间顺序收录全部用户消息、助手回复正文、工具调用摘要（含命令）与历次上下文压缩摘要 |
| `session.v4.jsonl.zstd` | 原始事件流（完整上下文）：包含全部工具输出、助手思考过程、图片附件引用与系统事件；已脱敏 |
| `context-summary.md` | 打包时刻模型上下文中的最近一次压缩摘要 |
| `compaction-summaries.md` | 历次上下文压缩摘要合集 |
| `attachments-index.md` | 用户上传附件清单（文件名、大小、SHA-256、是否与仓库文件相同） |
| `attachments-index.json` | 同上，机器可读版本（含对话中全部附件统计） |
| `session-meta.json` | 会话元数据与统计 |

## 说明

- 会话 ID：`session-8fe84489-25f6-4dc8-a288-6facf106e435`，工作目录 `/home/ubuntu/技能竞赛`。
- 时区：Asia/Hong_Kong。
- 可读版 `transcript.md` 中，工具结果只保留前 400 字，助手思考过程未展开；**完整内容以 `session.v4.jsonl.zstd` 为准**。
- 原始文件用 zstd 压缩，解压：`zstd -d session.v4.jsonl.zstd`（得到 `session.v4.jsonl`，每行一个 JSON 事件）。
- 记录截止时间见 `session-meta.json` 的 `lastEventAt`；之后的消息仍保留在本机 DSH 会话中。最终交接说明见 PR #14。
- 脱敏：对话中出现的 GitHub token 已替换为 `[REDACTED_GITHUB_TOKEN]`；其他疑似凭据同样处理。
- 用户上传的原始大文件（视频/图片/文档）未复制到仓库；`attachments-index.*` 记录了它们的大小、哈希与仓库内相同文件（若有）。最终使用到的媒体素材都在 `public/media/`。
