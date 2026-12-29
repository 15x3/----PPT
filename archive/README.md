# 侦火驰援 · 最终存档

> **项目**：基于多模态的厂区火灾防控与救灾机械狗（Slidev 演示）
> **存档日期**：2026-12-29（Asia/Hong_Kong）
> **最终版本**：46 页
> **仓库**：<https://github.com/15x3/----PPT>
> **分支**：`deck-49`
> **最终 PR**：[#14](https://github.com/15x3/----PPT/pull/14)
> **最终内容提交**：`9139d99`
> **最终 PDF**：[`../exports/侦火驰援-graphic.pdf`](../exports/侦火驰援-graphic.pdf)（46 页）

## 快速入口

| 内容 | 位置 |
|---|---|
| 最终演示 PDF（46 页） | [`../exports/侦火驰援-graphic.pdf`](../exports/侦火驰援-graphic.pdf) |
| 演示源码（Slidev） | [`../graphic.md`](../graphic.md) + [`../pages/`](../pages) + [`../components/`](../components) + [`../styles/`](../styles) + [`../layouts/`](../layouts) |
| 逐轮修改记录 | [`../docs/调整方案.md`](../docs/调整方案.md) |
| 完整对话（可读版） | [`conversation/transcript.md`](conversation/transcript.md) |
| 完整对话（原始事件） | [`conversation/session.v4.jsonl.zstd`](conversation/session.v4.jsonl.zstd) |
| 存档清单 | [`MANIFEST.md`](MANIFEST.md) |
| 校验和 | [`CHECKSUMS.sha256`](CHECKSUMS.sha256) |

## 存档范围

**包含：**

- Slidev 项目全部受版本控制的文件（46 页）：`pages/`、`components/`、`styles/`、`layouts/`、`notes/`、`scripts/`、`public/` 素材、`exports/` 交付物、`docs/` 文档。
- 对话全过程：从 2026-11-30 搭建环境，到 2026-12-29 最终存档；包含用户消息、助手回复、工具调用、历次上下文压缩摘要，以及原始完整事件记录（含工具输出与思考过程）。

**未重复包含（均可重建或不在仓库内）：**

- `node_modules/`（依赖）、`dist/`（构建产物）、`preview/`（逐页截图，共 46 张）；最终页面已在 PDF 中。
- 对话中用户上传的原始大体积图片/视频，以及工具生成的截图。清单与哈希见 [`conversation/attachments-index.md`](conversation/attachments-index.md)；最终采用的素材均在 `public/media/`。

## 完整项目

本分支（`deck-49`）即为完整项目：源码、素材、交付物与对话记录均在仓库中，无需再下载额外的分卷包。GitHub 上的完整分支快照可直接下载：

<https://github.com/15x3/----PPT/archive/refs/heads/deck-49.zip>

## 复现

```bash
npm install
python3 scripts/build_graphic_md.py
npm run build
node scripts/mkpdf.mjs
```

## 对话记录说明

深度对话记录位于 `conversation/`，其中 `transcript.md` 为可读版，`session.v4.jsonl.zstd` 为完整原始事件。原始记录中的 GitHub token 等凭据已替换为 `[REDACTED_…]`。原始文件解压方式：

```bash
zstd -d conversation/session.v4.jsonl.zstd
```
