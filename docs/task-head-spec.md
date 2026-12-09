# 任务页标题统一规范（2026-12 第二轮）

所有「核心技能」章节下的任务页，标题必须完全一致，评委翻页时才能对上号。

## 1. 结构

```html
<h2 class="gr-XX-title"><span class="gr-task-no">任务四</span> · PPO 奖励塑形<span class="gr-task-dot">.</span></h2>
```

- `任务四` 与句末的点都是橙色
- 中间用 `·`（中文间隔号）分隔，不要用 `/`、不要用 `-`、不要加英文
- 任务号必须与逐字稿一致：一 交换机、二 URDF、三 IK、四 PPO（两页：奖励塑形 / 摔倒判定）、五 数据集与训练、六 强化学习训练、七 MuJoCo、八 看板、九 实机、十 推流、十一 看板全链路

## 2. 样式（写进各自 `<style scoped>`）

```css
.gr-XX-title {
  margin: 0;
  font: 700 1.72rem/1.06 var(--font-display);
  letter-spacing: -0.03em;
}
.gr-task-no,
.gr-task-dot { color: var(--accent); }
```

## 3. 位置

- 左对齐，距页面左 56px，与现有页头同一基线（body 顶部再往下 18–24px）
- 右侧原有的一行小字说明可以保留，但不得把标题挤成两行；标题最多 12 个汉字，超了就压缩描述
- 不要新增英文眉标（`.gr-eyebrow` 全局已隐藏）
