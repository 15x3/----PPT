# Graphic Realism 重构规范（子智能体执行版）

## 0. 铁律

- **只创建**分配给你的 `pages/<file>.md` 和 `components/Gr<Name>.vue`。
- **禁止修改**：`graphic.md`、`layouts/`、`styles/`、`package.json`、`node_modules`、以及已有的 `GrTeam/GrLayers/GrFormula/GrCode/GrNav/GrSection/GrCover/GrAgenda/GrEnd`。
- **不要**启动/重启 dev server，不要安装依赖。
- 中文文案必须忠实于源 PPT；**不得编造数字、企业名、人名、政策条款**。缺内容就留明显的占位标记。
- 禁用图片：`/media/s22-a99ffc3b3b.png`（AI 接线人物）、`/media/s27-3b5d139116.png`（AI 学生机房）。
- 不用 emoji；不用圆角；不用柔和阴影；渐变只允许出现在等距体块的明暗面上。

## 1. 视觉系统

- 背景 `#07090a`，面板 `#0e1114`，发丝线 `#242a2f`
- 主文字 `#eef1f2`，次级 `#8b959c`
- 安全橙 `#ff5a1f`：当前项、关键数字、强调，**每页 ≤5%**
- 酸绿 `#c8f135`：只做状态/数据信号（如 ASCII 遥测、成功状态）
- 字体：Latin/数字 `Space Mono`；中文 `Noto Sans SC`；正文 `Hanken Grotesk`
- 硬边、1px 网格、角标；标题用 `var(--font-display)`，标签用 `var(--font-mono)` 大写 + 字距

## 2. 页面外壳

```md
---
layout: gr
chrome: true
kicker: '02 / 07 · 痛点分析'
meta: 'INDUSTRY DATA / FIELD REALITY'
clicks: 4
---

<GrData :active="$clicks" />
```

- `kicker` = `NN / 07 · 幕名`（NN 是幕序号）
- `meta` = 英文副标，如 `TASK 04 · REWARD SHAPING`
- 需要分步时加 `clicks: N`，组件接收 `active` prop
- 章节页/封面/结尾已由主控完成，不要重做

## 3. 可复用组件

- `<GrFormula :active title total :terms="[{tex,label}]" />` — KaTeX 公式分步
- `<GrCode :code="[{code,note}]" file="x.py" meta="..." />` — IDE 打字机 + 逐行注释
- `<GrNav :act animate />`、`<GrSection>`、`<GrCover>`、`<GrAgenda>`、`<GrEnd>` — 已接入
- Tahta 组件可全局使用：`<Stat>`、`<Plot>`（ECharts）、`<Icon>`（Lucide）、`<Badge>`、`<Callout>`、`<Figure>`、`<Grid>`、`<Person>`、`<Terminal>`、`<Ghost>`、`<Reveal>`

## 4. 动效规则

- 页面进入动画：在组件里用 `useIsSlideActive()`，把动画 CSS 写在 `.is-active` 下；或 `onSlideEnter()` 触发
- 分步内容：用 `active` prop（来自 `$clicks`）驱动 class/highlight
- 时长 200–500ms，缓动 `cubic-bezier(.2,.8,.2,1)`；机械感，不弹跳
- 打字机必须基于时间轴（参考 `GrCode.vue`），不要用逐字定时器
- 打印/`prefers-reduced-motion` 下必须显示完成态

## 5. 内容来源

- 源页图：`public/ppt/slide-NN.png`（NN = 源 PPT 页码）
- 源文字：`scripts/inventory.txt`，用 `grep -A 80 "===== SLIDE NN"` 查
- 可用图片：
  - `/media/s05-8b4449a6c4.png` 机器狗实拍
  - `/media/s10-3e25e858cb.png` 厂区道路
  - `/media/s16-3618091f87.png` 看板/大屏
  - `/media/s28-291b8ac400.png` 训练看板（真实截图）
  - `/media/s30-3d189e16cd.png` MuJoCo 仿真
  - `/media/s34-c097f80520.png` 推流硬件
  - `/media/s37-2cde30d9bc.png` 夜间厂区
  - `/media/s04-6f41376304.png` 暗调厂区（章节页可用）
  - 背景图 `/media/s08-269d3a993a.png`、`/media/s02-13b02fb2b0.png` 可压暗使用
- 不要直接复用 `s19`/`s20` 的截图版流程图/甘特图——必须重画

## 6. 每页要求

- 一个明确视觉焦点；不要整页等宽卡片网格
- 文字不溢出；标签字号 ≥0.58rem，正文 ≥0.78rem
- 页面级 CSS 写在组件的 `<style scoped>` 里
- 组件命名 `Gr<PageName>.vue`，避免和已有组件重名
- 完成后报告：创建了哪些文件、用了哪些源内容、有哪些假设/缺内容

## 7. 内容准确性

- 数字、指标、任务名、人名、政策名一律照抄源页
- 源页没有的，不要补
- 如果源页有 AI 图而你已经删除，用几何图形/技术示意图/实拍图替代，不要留空
