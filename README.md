# Paging PDF

[![License](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](LICENSE)

Paged.js 分页结果的轻量无侵入 PDF 导出编排器（`@tidaltolabs/paging-pdf@0.8.1`，自 `v0.7.0` 起作为 `@tidaltolabs/paging-engine/pdf` 的薄兼容桥接包）。面向 **Node.js（Playwright）** 与 **Electron 主进程（BrowserWindow）** 提供极简 `PdfSession` 生命周期治理：准备页面会话 -> 分页并拿回精确页数 -> 生成锁死 CSS `@page` 尺寸的打印计划 -> 导出 PDF 二进制 -> 异常安全的 `close()` 资源回收。

## 多入口架构

```mermaid
flowchart LR
    Caller["宿主应用 / morphdoc-server"] --> Core["@tidaltolabs/paging-pdf (generatePagedPdf / createPdfPrintPlan)"]
    Node["@tidaltolabs/paging-pdf/playwright"] --> Core
    Elec["@tidaltolabs/paging-pdf/electron"] --> Core
    Core -- "读取 pageCount" --> Plan["PdfPrintPlan (preferCSSPageSize: true, displayHeaderFooter: false)"]
```

- **主入口 `@tidaltolabs/paging-pdf`**：宿主无关打印规划器 `createPdfPrintPlan` 与抽象会话驱动 `generatePagedPdf`。
- **Node 端 `@tidaltolabs/paging-pdf/playwright`**：`createPlaywrightPdfSession` 与 `PlaywrightPdfPrintOptions` 适配 Playwright `Page` 接口。
- **桌面端 `@tidaltolabs/paging-pdf/electron`**：`createElectronPdfSession` 与 `createElectronPrintOptions` 适配 Electron `webContents.printToPDF()`（单位转换与页边距锁定为 0，由 CSS `@page` 控制物理边距）。

## 安装

```bash
pnpm add @tidaltolabs/paging-pdf@^0.8.1
```

## 快速上手（Playwright 示例）

```ts
import { generatePagedPdf } from "@tidaltolabs/paging-pdf";
import { createPlaywrightPdfSession } from "@tidaltolabs/paging-pdf/playwright";

const session = createPlaywrightPdfSession({
  createPage: () => browser.newPage(),
  preparePage: async (page) => { /* ... */ },
  renderPage: async (page, input) => ({ pageCount: 3 }),
});

const result = await generatePagedPdf(
  payload,
  { background: true, scale: 1 },
  session,
  abortController.signal
);
console.log("总页数:", result.result.pageCount, "PDF 字节:", result.pdf.byteLength, "耗时:", result.timings.totalMs);
```

## 文档导航

| 文档 | 内容摘要 | 适用读者 |
|---|---|---|
| [完整 API 与参数参考](docs/api-reference.md) | 三个子路径导出全表、`PdfSession`、`PdfPrintPlan` 及 Playwright/Electron 选项说明 | PDF 导出集成工程师 |
| [跨仓对接契约](docs/integration.md) | 与 `paging-engine`、`markdown-document`、`morphdoc-server` 的协同契约 | 全栈工程团队 |
| [工程文档总目录](docs/README.md) | 既有调研、决策（D1）、打印驱动契约（A1）、里程碑与审计文档 | 仓库维护者 |

## 本地验证

```bash
pnpm install --frozen-lockfile
pnpm run verify
```

## 开源协议

[Apache-2.0](LICENSE)
