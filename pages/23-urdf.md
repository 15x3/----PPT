---
layout: gr
chrome: true
kicker: '05 / 07 · 核心技能'
meta: 'TASK 02 · URDF / Lf Joint 2'
clicks: 6
---

<GrUrdf :active="$clicks" />

<!--
收到，任务二是编写 URDF 模型，也就是统一机器人描述格式，用来描述机器狗的样子、结构和物理属性。我负责的是左前腿第二自由度关节。name 定义为 lf_joint2，type 是 revolute 转动关节；origin 给出零位时相对父部件的平移与旋转；parent 和 child 写明连接方向；axis 指定绕自身 X 轴转动；limit 把角度限制在负二到二，约正负一百一十五度。effort 和 velocity 分别引用文件开头统一定义的两个参数，八个关节共用一份。左前腿第二自由度关节编写完成。
-->
