# 部署说明

上游仓库：<https://github.com/15x3/----PPT>（侦火驰援 · 基于多模态的厂区火灾防控与救灾平台，Slidev v53 + slidev-theme-tahta）。

当前版本：本地定制版（基于上游 `305e548`，39 页）。

本轮改动（按 47 页版页码）：
- P26 双层限幅页“遗留问题”字号放大到原来 200%，页脚改为上下两行避免挤压
- P27 标题改为「PPO奖励机制代码编写与训练」，代码块末尾追加统计计数器四行
- P27 之后新增一页「摔倒判定 · 任务终止 · 时间截断」（GrPpoEnd，含 dt、计数器、fell/terminated/truncated/罚分）
- P28 YOLO 页改为 4 步逐次点击（clicks: 3），“跑训练”和“RDK 开发板”分开高亮，四个节点加入矢量小图标
- P29 训练看板整体重绘为矢量版：顶部四项读数、左侧 8 路仿真画面（矢量机器狗+门槛）、右侧四条 SVG 曲线，按讲稿顺序自动高亮
- P30 训练曲线页、P32 四向步态页删除
- P31 MuJoCo 页“为什么先仿真”改为 conda 终端代码块
- P33 看板页删除实拍图，改为软件工程流程图 + 三项验收机制
- P34 标题改为「Sim to Real 实机测试与修正」
- P38 场景页删除“四人就位”分工栏，照片改为通栏

## 常用命令

```bash
./deploy.sh status     # 查看运行状态
./deploy.sh start      # 构建并启动（默认端口 5000）
./deploy.sh stop       # 停止
PORT=8080 ./deploy.sh restart   # 换端口
./deploy.sh dev        # 开发模式（热更新，固定 3031 本机端口，内存占用约 1 GB）
```

## 访问方式

服务监听 `0.0.0.0:5000`，公网地址：<http://118.25.79.207:5000/>。

端口扫描结果：安全组实际放行了 `80 / 2233 / 5000 / 6099 / 8001 / 8888 / 7860`，`3031` 与 `3032 / 3033 / 8002 / 8080` 等仍被拦截，因此改用 **5000**（8888 同样可用，`PORT=8888 ./deploy.sh restart` 可切换）。

## 导出 PDF / PPTX

项目自带导出脚本依赖 Playwright 自带 Chromium，本机未下载，改用系统 Chrome：

```bash
npx slidev export graphic.md --executable-path /usr/bin/google-chrome --output exports/local.pdf
```

`exports/` 目录中已包含仓库提供的 PDF 与 PPTX 成品，可直接使用。

## 说明

- 机器内存 3.6 GB 且 swap 已满，静态服务比 `slidev dev`（约 900 MB RSS）更稳定；需要编辑时再用 `./deploy.sh dev`。
- 新增 `.npmrc` 指定 `registry=https://registry.npmmirror.com`，安装 701 个包约 26 秒。
- `PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD=1` 避免安装时下载 Chromium（沙箱内 `~/.cache` 不可写）。

## 追加改动（演讲文稿 + P23/P25/P30）

- 演讲者文稿：更新封面、项目定位、行业数据、痛点+走访、政策语境、三层架构、边缘感知、核心技能开场、看板页共 9 页
- P23 训练看板：机器狗改为按 MuJoCo 截图比例重绘的侧视矢量模型（躯干 / 颈 / 头 / 两段式四腿 / 尾 / 关节与眼部），四腿按对角步态摆动、躯干上下起伏
- P25 看板页：按实际 PuppyPi 数据面板架构重制——顶栏状态与 rosbridge 告警、电源 / 姿态 / 关节 / GPS / 雷达 / 摄像头 / RDK 摄像头七个矢量面板，左侧保留部署四步与三项验收
- P30 场景页：在实拍照片上叠加 ASCII 字符火焰动画（逐帧重绘、宽度随高度收窄、带闪烁与摆动）
- P30 火焰扩展为 6 处火源（不同字号/透明度/入场延迟），覆盖画面左中右，ASCII 列宽收窄为 24 字符，形成独立火苗而非整幕光栅
- P30 火源统一放入 `.fire-box`（`aspect-ratio: 1536/864`，与 `s37-2cde30d9bc.png` 同尺寸坐标系），6 处火源以图片百分比坐标定位，随图片 cover 缩放/裁切同步
