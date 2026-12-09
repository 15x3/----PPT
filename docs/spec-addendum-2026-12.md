# 新增页面规范（2026-12 专家反馈轮）

在 `graphic-spec.md` 之上追加，冲突时以本文件为准。

## 1. 只能创建这些文件

- `components/Gr<Name>.vue`
- `pages/<file>.md`

**禁止修改**：`graphic.md`、`scripts/build_graphic_md.py`、`styles/`、`layouts/`、`package.json`、任何已有组件或已有页面。
不要启动 dev server，不要执行 build，不要安装依赖。

## 2. 字号（硬规则，验收会查）

画布 980×551、根字号 19px、按 1.633 倍放大到屏幕，因此：

- 中文正文 **≥ 0.78rem**（屏幕 ≥24px）
- 英文/等宽标签 **≥ 0.65rem**（屏幕 ≥20px）
- 页面标题 1.5–2.2rem；大数字 ≥4rem
- 不允许用 0.58rem 这类小字做中文说明，宁可删字

## 3. 内容纪律

- 数字、企业名、日期、政策名称一律不得编造
- 缺数据写 `［待补］`，缺素材用 `<GrSlot>` 占位
- 禁止 emoji、圆角、柔和阴影；橙色 `#ff5a1f` 每页 ≤5%
- 中文文案简短、口语化，不用排比口号堆砌

## 4. `<GrSlot>` 占位组件（已提供）

```vue
<GrSlot
  label="照片位 · 进厂走访"
  note="手机拍摄即可，日期与企业名赛前补"
  kicker="PHOTO SLOT"
  ratio="4 / 3"
  caption=""
/>
```

- `ratio` 传 CSS 比例字符串，如 `'16 / 9'`、`'4 / 3'`、`'3 / 2'`
- 之后只要传 `src="/media/xxx.jpg"` 就会自动变真图，占位框消失
- 不要把 `<GrSlot>` 塞进高度不足的容器，父级要有确定高度或用 flex 撑开

## 5. 页面 md 模板

```md
---
layout: gr
chrome: true
kicker: '02 / 07 · 情景导入'
---

<GrSurvey />

<!--
演讲备注：两到三句，口语，和页面上出现的数字一致。
-->
```

## 6. 动画

用 `useIsSlideActive()` + `.is-active` 驱动的 CSS 动画，200–500ms，`cubic-bezier(.2,.8,.2,1)`；`@media (prefers-reduced-motion: reduce)` 与 `@media print` 下显示完成态。

## 7. 交付报告

在最终回复里写清：创建的文件、每页信息层级、用到的占位（哪些待补）、以及任何你不确定需要主控拍板的地方。
