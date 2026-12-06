# 叶脉拓扑台产品规格

背照图像分析者用强弱阈值提取暗脉，细化区域并重建连通图。剪除连接到汇点的短末梢，保留环和干线。

## 界面与运行边界

导入 P2/P5 单帧 PGM，宽高 8–384 px，最大灰度不超过 255。JSON 包含 `image` 内的 `width`、`height`、`pixels`，以及 `settings` 内的 `lower`、`upper`、`spur`、`mm`。

在灰度、区域、中心线与拓扑图层间切换，点击查看像素和节点，下载 SVG 或网络 JSON。

量尺设定为每像素固定毫米数，剪枝阈值使用像素路径长。

## 职责

- `domain/` 保存领域输入约束、计算、状态变化和可导出结果。`.project-manifest.json` 列出模块入口与使用流程。
- `server/` 提供静态页面和 JSON 接口，收取并限制请求体大小，传递可识别的输入错误。
- `web/` 用 HTML、CSS 和原生 ES 模块提供操作区、图形或音频预览及文件导出。
- `tools/` 提供无需外部服务的语法构建和生产流程检查入口。

## 工作流

| 流程 | 用户可见结果 | 边界 | 校验 |
| --- | --- | --- | --- |
| 亮暗阈值 | 装入限定尺寸灰度图及量测配置 | 像素数、灰度或阈值不合约时拒绝 | `node tools/check.js input` |
| 连通掩膜 | 用强种子推动弱灰度区域的迟滞保留 | 孤立弱点保持在区域外 | `node tools/check.js threshold` |
| 细化 | 交替删除边缘像素得到单像素脉线 | 维持短分支与环的连通关系 | `node tools/check.js skeleton` |
| 像素邻接 | 把像素邻接转换为脉线路径 | 正交已有连边时抑制构造假的对角小环 | `node tools/check.js adjacency` |
| 端点节点 | 识别端点与多度汇点并输出路线 | 路径端点和度数在明细内保持可复核 | `node tools/check.js junctions` |
| 闭环 | 识别网络闭合路径与自回边 | 短刺阈值变化不应删掉完整闭环 | `node tools/check.js cycles` |
| 短刺处置 | 按路径像素长去除符合阈值的末端短刺 | 有效环路与主网保留 | `node tools/check.js prune` |
| 网络分量 | 统计最终图分量和环量 | 输入没有脉线时返回空网络 | `node tools/check.js groups` |
| 标尺 | 把路径像素长转成毫米并保留像素证据 | 统一标尺变化只影响物理结果 | `node tools/check.js scale` |
| 路径矢量 | 导出中心线 SVG 和图的结构信息 | 多次执行相同输入时节点和路径可比对 | `node tools/check.js export` |

| 脉段内量测 | 返回从端点像素出发的毫米量测 | 不能把内部锚点强行移动到交汇节点 | `node tools/check.js route-split-anchors` |
| 脉段排除 | 封闭主脉段后在保留环上绕行 | 不得把被排除段放进结果 | `node tools/check.js route-around-loop` |
| 路由失败 | 区分独立锚定失败与路径断开 | 排除操作不中途改动已吸附的锚点 | `node tools/check.js route-isolation` |
| 反向量测 | 反向选点保留长度并返回反向像素 | 方向改变后叠图和测量值仍相符 | `node tools/check.js route-reversal` |

## 接口

`GET /api/vein-atlas/demo` 返回示例。`POST /api/vein-atlas/run` 接收 `application/json`，参数越界或不满足领域约束时返回 `422`，畸形 JSON 返回 `400`。

项目不引入通用测试套件。每项生产检查从示例和固定变体驱动已有业务入口。

`GET /api/vein-atlas/analysis-example` 提供「沿脉测距」示例。`POST /api/vein-atlas/analysis` 执行分析并返回结果。
