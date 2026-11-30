---
layout: gr
chrome: true
kicker: '03 / 07 · 方案架构'
meta: 'LAYER 01 / SIMULATION'
clicks: 3
---

<GrLayerSim :active="$clicks" />

<!--
先看第一层。我们用 URDF 与 MJCF 建立 PuppyPi 四足机器狗的数字模型，在 MuJoCo 中搭建和真实厂区一致的数字场景。底层用阻尼最小二乘逆运动学把足端目标翻译成关节弧度，上层用 PPO 强化学习自主优化步态、攻克障碍跨越。让机器狗先在虚拟世界里学会走，是我们整个方案的成本底线。
-->
