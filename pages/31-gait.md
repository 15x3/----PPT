---
layout: gr
chrome: true
kicker: '05 / 07 · 核心技能'
meta: 'TASK 07 · GAIT / FOUR DIRECTIONS'
clicks: 3
---

<GrGait :active="$clicks" />

<!--
我们在仿真里做了四个方向的步态验证。前进时四肢小幅摆动，姿态稳定无失衡。左转时左前肢幅度小、右前肢幅度大；右转对称稳定。最后是倒退，因为机器狗是反关节结构，这一向最容易出错，实际测试中步态设置得当、整体姿态稳定。四个方向全部通过，可以判定强化学习训练成功，MuJoCo 测试通过。
-->
