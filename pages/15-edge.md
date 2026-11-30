---
layout: gr
chrome: true
kicker: '03 / 07 · 方案架构'
meta: 'LAYER 02 / PERCEPTION'
clicks: 2
---

<GrLayerEdge :active="$clicks" />

<!--
第二层的关键是让画面就地变成结论。厂区摄像头和机器狗摄像头经 ROS2 输出视频流，多个边缘计算端并行运行火焰检测模型，输出的检测框与置信度随视频流一起回传。固定摄像头负责常态防控，机器狗负责移动视角，两者互补无死角，而且画面不出厂区就能得到判断。
-->
