# Finance-Atlas

## 金融市场研习图册

[打开学习网站](https://starvilfisher-maker.github.io/Finance-Atlas/) · [阅读第一节](https://starvilfisher-maker.github.io/Finance-Atlas/#/read/1) · [下载 Word 手册](https://starvilfisher-maker.github.io/Finance-Atlas/Finance-Atlas.docx) · [查看课程路线](ROADMAP.md)

一家电机厂需要钱扩产。你借给它一万元，和从别人手中买入它发行的债券，企业收到的钱一样多吗？第一册从这笔钱入手，沿着银行、债券、宏观政策、企业经营和交易制度，逐步解释价格与风险。

### 怎样读

| 入口 | 适用场景 |
| --- | --- |
| [课程](https://starvilfisher-maker.github.io/Finance-Atlas/#/library) | 12 章、15 节。精读看推导与反例，复习时切换简版。 |
| [知识图谱](https://starvilfisher-maker.github.io/Finance-Atlas/#/map) | 放大或拖动图谱，选节点看关联章节，沿连线理解影响方向和失效条件。 |
| [实验室](https://starvilfisher-maker.github.io/Finance-Atlas/#/lab) | 18 个实验。先猜变化方向，再试着调整收益率、汇率、销量和持仓参数。 |
| [历史案例](https://starvilfisher-maker.github.io/Finance-Atlas/#/history) | 用 7 个真实事件复盘当时的信息、约束和市场反应。 |
| [词典](https://starvilfisher-maker.github.io/Finance-Atlas/#/dict) | 查阅 72 个词条。正文中也可点词查看，或使用 Ctrl / Cmd + K 搜索。 |
| [我的书房](https://starvilfisher-maker.github.io/Finance-Atlas/#/me) | 继续阅读、收藏、记笔记、备份与恢复。 |

首次联网访问并等缓存完成，以后可离线打开课程和实验。外部资料和可选同步需要网络。版本更新后关闭本站所有标签再打开，让新缓存接管。没有 JavaScript 时仍可读正文与下载 [仓库内的手册](public/Finance-Atlas.docx)。

### 个人学习记录

同一网址可在电脑、手机和平板阅读。阅读进度、位置、笔记和收藏默认仅存于当前浏览器。更换设备前在「我的书房」选择「导出备份」，把 JSON 文件私下传给新设备，再选择「导入备份」。导入将覆盖本机记录。备份是明文，请勿提交到公开仓库。

可选的云端功能使用独立的私人 Supabase 项目。仅在自有新项目中执行 [建表与行级权限脚本](tools/sync.sql)，建立自己的邮箱登录账号。在书房中填入该项目的 HTTPS 地址、公开的 sb_publishable_ 密钥和该账号，选择上传或恢复。上传会覆盖该账号的云端快照，不做自动合并。请勿输入管理密钥。本站没有预设的共享数据库。

### 内容维护与 AI 协作

先看 [AGENTS.md](AGENTS.md) 和 [交接记录](docs/HANDOFF.md)，再读 [教学规范](docs/TEACHING.md)、[来源复核](docs/SOURCES.md)、[视觉与交互规范](docs/DESIGN.md) 和 [版本记录](CHANGELOG.md)。

- 课程、案例、参考资料和 Word 读本共用 [book.json](src/content/book.json)。补充词条和图谱见 [extra.mjs](src/extra.mjs)，计算模型见 [models.mjs](src/models.mjs)。
- 主站采用 Astro、MDX、GSAP、Lucide 与原生浏览器控件。首图由 [landscape.mjs](tools/landscape.mjs) 生成 SVG。站点文件由构建流程生成。
- 教学演算使用示意参数，制度与历史材料保留来源。内容供学习，不能用来预测收益或替代个人投资判断。

### 运行与发布

使用 Node.js 24 和 package.json 指定的 pnpm 版本。

```sh
pnpm install --frozen-lockfile
pnpm dev
```

`pnpm build` 依次运行课程与计算测试、生成静态站点和离线缓存清单。用 `pnpm preview` 预览构建结果。安装 Python Playwright 和浏览器后，用 `python tests/browser.py http://localhost:4321/Finance-Atlas/` 检查实际预览地址。Windows 使用 Edge，其他系统使用 Chromium。

在装有微软雅黑的 Windows 环境中安装 python-docx、Pillow，执行 `python tools/word.py` 重新生成 public/Finance-Atlas.docx。正文变动后请逐页检查版式、计算、索引与超链接，再一起提交。网页构建本身不需要 Word。

[GitHub Actions](.github/workflows/pages.yml) 在拉取请求时构建，main 分支通过测试后自动发布至 GitHub Pages。若迁移仓库，需同步更新 astro.config.mjs 中的网址与路径、清单、页脚和文档中的固定链接。
