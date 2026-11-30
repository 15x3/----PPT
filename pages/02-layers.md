---
layout: gr
chrome: true
kicker: '03 / 07 · 方案架构'
meta: 'SYSTEM ONLINE'
clicks: 2
---

<GrLayers :active="$clicks" />

<!--
系统分为仿真训练、边缘感知、数据汇聚三层。最上面的决策层用 URDF 和 MJCF 建模，在 MuJoCo 里搭场景，底层阻尼最小二乘逆运动学配上层 PPO 强化学习。中间的感知层把厂区摄像头和机器狗视频流通过 ROS2 送进边缘算力，跑我们自训练的 YOLOv26 火焰检测模型。最下面的汇聚层用交换机组局域网，看板把视频、检测结果、SLAM 建图和巡检状态一屏总览。三层各司其职：上层学会走，中层看得见，下层汇得拢。
-->
