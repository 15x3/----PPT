---
layout: gr
chrome: true
kicker: '05 / 07 · 核心技能'
meta: 'TASK 05 · DATASET & YOLO'
clicks: 2
---

<GrYolo :active="$clicks" />

<!--
收到，任务五是数据采集标注与 YOLO 训练。模型要部署到 RDK 开发板和机器狗上实时运行，对厂区与回传画面做火焰检测。第一步按 YOLO 标准建目录，images 和 labels 下面分别再分 train 和 val，验证集用来实时验证效果、防止过拟合。第二步标注，把各场景的火焰框选出来，生成类别文件，唯一类别是火，每张图对应一个记录坐标的 txt 文件。第三步启动训练，产出的模型文件保存备用。
-->
