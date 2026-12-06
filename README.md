# 叶脉拓扑台

背照图像分析者用强弱阈值提取暗脉，细化区域并重建连通图。剪除连接到汇点的短末梢，保留环和干线。

## 在 Linux 启动

需要 Node.js 20 或更新版本和支持 ES 模块的现代浏览器。项目不依赖第三方 npm 包。

```sh
npm run build
npm run check
npm start
```

运行后在浏览器打开 `http://127.0.0.1:4122`。默认仅监听本机，可通过 `HOST` 和 `PORT` 调整。

## 输入与输出

导入 P2/P5 单帧 PGM，宽高 8–384 px，最大灰度不超过 255。JSON 包含 `image` 内的 `width`、`height`、`pixels`，以及 `settings` 内的 `lower`、`upper`、`spur`、`mm`。

在灰度、区域、中心线与拓扑图层间切换，点击查看像素和节点，下载 SVG 或网络 JSON。

`GET /api/vein-atlas/demo` 返回可直接导入的示例 JSON。`POST /api/vein-atlas/run` 接收同格式 JSON，返回计算结果。

量尺设定为每像素固定毫米数，剪枝阈值使用像素路径长。

`npm run build` 检查生产源码和工具的语法。`npm run check` 运行示例支持的十四项生产流程校验。正式测试套件留待后续维护。

## 沿脉测距

在浏览器的「沿脉测距」载入分析例，或带入当前叶片与细化设置。请求在原有 `image` 和 `settings` 上增加 `routes`。每条路线包含 `[x, y]` 起点 `from`、终点 `to`、以像素计的吸附半径 `radius`，以及可选的保留图脉段 ID 列表 `exclude`。

端点先吸附到剪枝后中心线上的最近像素，允许落在脉段中间。排除只影响路由，因此封闭某条脉段后，端点仍维持原吸附位置。图中有环时按实际像素步长选择最短可用路线。结果区分吸附失败和连通失败；成功时返回逐像素路线、脉段 ID、毫米长度及叠图。

`GET /api/vein-atlas/analysis-example` 返回完整分析示例。`POST /api/vein-atlas/analysis` 接收同格式 JSON。
