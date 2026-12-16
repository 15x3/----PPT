---
layout: gr
chrome: true
---

<GrYoloLabel />

<!--
接下来是标注与训练。打开文件夹，先找到火焰图片；新建一个 dataset，里面建 images 和 labels 两个文件夹，各自再建 train 和 val：训练用的图片放 images/train，留一部分测试图片放 images/val。然后打开标注软件，选好保存路径，打开图片所在位置开始标注——按目标检测规范框选火焰和烟雾并分类，生成 YOLO 格式的标签文件。标注完成就开始训练，训练完成后把模型放进 JXG 的 fire-detect 目录，模型就训练完成了。右侧面板实时演示训练过程：损失下降、mAP 上升，跑完 100 个 epoch 后保存 best.pt。
-->
