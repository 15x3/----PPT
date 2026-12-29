# 侦火驰援

> 基于多模态的厂区火灾防控与救灾机械狗 · Slidev 演示（最终版 46 页）

- **最终演示 PDF**：[`exports/侦火驰援-graphic.pdf`](exports/侦火驰援-graphic.pdf)（46 页）
- **演示源码**：[`graphic.md`](graphic.md) · [`pages/`](pages) · [`components/`](components) · [`styles/`](styles) · [`layouts/`](layouts)
- **修改记录**：[`docs/调整方案.md`](docs/调整方案.md)
- **最终存档**：[`archive/README.md`](archive/README.md)（含完整对话记录）
- **最终 PR**：[#14](https://github.com/15x3/----PPT/pull/14)

## 本地运行

```bash
npm install
python3 scripts/build_graphic_md.py   # 由 pages/ 组装 graphic.md
npm run build
node scripts/mkpdf.mjs                # 由 preview/final2 重新导出 PDF
```

构建产物在 `dist/`，由 `python3 scripts/serve.py` 在 5000 端口提供。

## 说明

- 本仓库为最终存档状态，46 页版本；`exports/` 里两个 47 页 PPTX 为早期版本，仅作历史保留。
- 逐轮修改、对话上下文与存档说明见 [`archive/`](archive/README.md)。
