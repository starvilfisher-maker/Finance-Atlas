# 阅读与交互规范

浅色采用米白纸张、深绿正文与铜色注记，夜间以低亮青绿为底。色值集中在 src/theme.css。标题优先宋体，正文优先系统黑体，数值使用等宽数字。正文栏最大 700 px。首屏保留阅读入口和知识图谱，课程页让出空间给连续段落，短注与实验用面板分区。

首图为原创矢量图。编辑 tools/landscape.mjs 后在仓库根执行 node tools/landscape.mjs。GSAP 时间线串联路径、节点与远处帆船，动画在五秒内自然停止。系统减弱动效、书房开关与路由离开时均应停止不必要的动效。移动端资金流按左上、右上、右下、左下顺序读。

所有图表配标题、单位和文字等价信息。方向由箭头和标签共同表达。交互支持键盘，拖动和缩放有按钮与关系列表替代。输入使用原生控件，读数实时更新。用 320、390、768、1440 像素宽检查长术语、暗色模式与对话框。移动端不依靠悬停，桌面不隐藏关键操作。

## 本版实现依据

- [GSAP Core](https://github.com/greensock/gsap-skills/tree/main/skills/gsap-core) 用于缓动、变换、减少动效和销毁。
- [GSAP Timeline](https://github.com/greensock/gsap-skills/tree/main/skills/gsap-timeline) 用于首图与转账光点的时序。
- [Web Design Guidelines](https://github.com/vercel-labs/agent-skills/tree/main/skills/web-design-guidelines) 用于检查焦点、表单、跨屏排版与动效偏好。
- [Webapp Testing](https://github.com/anthropics/skills/tree/main/skills/webapp-testing) 用于 Python Playwright 浏览器回归。技能仅参与制作，不随网站分发。
