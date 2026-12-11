---
layout: gr
chrome: false
---

<div class="dash-shot">
  <img src="/media/p33-dashboard.png" alt="机器狗数据看板实时界面">
</div>

<style>
.dash-shot {
  position: absolute;
  inset: 0;
  background: #0b0f12;
}
.dash-shot img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: contain;
}
</style>

<!--
这是看板的真实运行界面：左上电压与 IMU 姿态、关节状态与电流、CPU/位置，下面四路摄像头（厂房、URO 识别、RTK、识别结果）实时回传，识别置信度、卫星数、耗时都在上面。整屏就是评委看到的"一屏总览"。
-->
