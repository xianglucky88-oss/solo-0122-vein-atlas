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

`npm run build` 检查生产源码和工具的语法。`npm run check` 运行示例支持的十项生产流程校验。正式测试套件留待后续维护。
