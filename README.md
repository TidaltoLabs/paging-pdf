# Paging PDF

Paged.js 分页结果的 PDF 导出包。面向 Node.js 服务与 Electron 主进程，复用浏览器中的分页入口，再用宿主选择的 Chromium 打印已就绪的页面。当前仓库为 A1 PDF 包系的初始源码和协作入口。

从 [工程文档](docs/README.md) 查看开发规约、路线图、打印驱动契约和验收。

## 包系设计

- `@tidaltolabs/paging-pdf` 负责导出编排，包括建立打印会话、等待文档和媒体就绪、输出 PDF、清理会话。
- Node.js 宿主可接入 Playwright Chromium。Electron 宿主可注入自己的窗口和 `webContents.printToPDF()` 驱动。
- 浏览器会话加载 `@tidaltolabs/paging-engine` 的公开分页入口。主题和 Markdown 内容由宿主准备，经同一运行时得到预览与导出共用的分页结果。

## 与 MorphDoc 联调

源码联调路径为 `submodules/paging-pdf`。正式构建通过 MorphDoc 的 npm 包清单和锁文件选择发布版本。Chromium 版本、资源访问策略和并发预算由宿主配置。

具体的驱动接口和发布范围随首个实现版本确定。项目采用 [Apache-2.0 许可](LICENSE)。
