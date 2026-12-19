# paging-pdf 完整 API 与参数参考

本文档列出 `@tidaltolabs/paging-pdf@0.8.1` 主入口、`./playwright` 与 `./electron` 三个子路径的全部类型与函数签名（底层透传重导出 `@tidaltolabs/paging-engine/pdf`）。

---

## 1. 主入口（`@tidaltolabs/paging-pdf`）

### 1.1 接口定义

- **`PagedPdfSummary`**：`{ pageCount: number }`
- **`PdfPrintSettings`**：`{ background: boolean; scale: number }`
- **`PdfPrintPlan`**：
  - `displayHeaderFooter: false`（强制禁用浏览器自带丑陋页眉页脚，由 Paged.js 页饰全权接管）
  - `pageRanges: string`（`"1-${Math.max(1, pageCount)}"`）
  - `preferCSSPageSize: true`（强制遵循 `@page` 物理尺寸而非浏览器默认 Letter/A4）
  - `printBackground: boolean`
  - `scale: number`
- **`PdfSession<Input, Result extends PagedPdfSummary, Bytes extends Uint8Array>`**：
  - `prepare(signal?: AbortSignal): Promise<void>`
  - `render(input: Input, signal?: AbortSignal): Promise<Result>`
  - `print(plan: PdfPrintPlan, signal?: AbortSignal): Promise<Bytes>`
  - `close?(): Promise<void>`

### 1.2 核心函数

| 函数签名 | 说明 |
|---|---|
| `createPdfPrintPlan(result: PagedPdfSummary, settings: PdfPrintSettings): PdfPrintPlan` | 校验 `pageCount >= 0` 安全整数与 `scale > 0`，生成严格锁定 CSS 页面尺寸的打印计划 |
| `generatePagedPdf<Input, Result, Bytes>(input, settings, session, signal?)` | 自动按序执行 `prepare -> render -> createPdfPrintPlan -> print` 并返回 `{ pdf, result, timings: { navigationMs, documentRenderMs, pdfPrintMs, totalMs } }`；`finally` 中异常安全回收 `session.close?.()` |

---

## 2. Node 服务端适配器（`@tidaltolabs/paging-pdf/playwright`）

- **`PlaywrightPdfPrintOptions extends PdfPrintPlan`**
- **`createPlaywrightPdfSession`** & 选项映射函数：将 `PdfPrintPlan` 映射到 Playwright `page.pdf(...)`（包含边距置零防双重叠加，确保像素与预览完全一致）。

---

## 3. 桌面应用适配器（`@tidaltolabs/paging-pdf/electron`）

- **`ElectronPdfPrintOptions extends PdfPrintPlan`**
- **`createElectronPdfSession`** & **`createElectronPrintOptions`**：映射适配 Electron `webContents.printToPDF()` 的字段命名与页边距归零约束。
