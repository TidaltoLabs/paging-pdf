# paging-pdf 跨仓对接与集成契约

`@tidaltolabs/paging-pdf` 通过纯抽象 `PdfSession` 与驱动适配器，将浏览器端 Paged.js 分页精确固化为服务端/桌面端 PDF 字节流。

---

## 1. 上下游协作关系

```mermaid
flowchart LR
    Engine["@tidaltolabs/paging-engine (PagedDocumentRuntime)"] -- "render() -> PagingResult{pageCount}" --> Session["PdfSession.render()"]
    Session --> Plan["createPdfPrintPlan(result, settings)"]
    Plan --> PW["/playwright -> Chromium Page.pdf()"]
    Plan --> EL["/electron -> webContents.printToPDF()"]
    PW & EL --> Morph["morphdoc-server / agent-plugins[pdf]"]
```

---

## 2. 核心不变量与集成注意点

1. **禁止额外缩放与二次边距叠加**：
   - 无论 Playwright 还是 Electron，所有纸张长宽、页边距与页眉页脚位置都已经在 `@tidaltolabs/paging-engine` 的 `@page` CSS 中计算完毕。因此 `PdfPrintPlan` 强制设定 `preferCSSPageSize: true` 与 `displayHeaderFooter: false`，宿主切勿再额外覆盖 `margin` 或 `headerTemplate`。
2. **`AbortSignal` 超时穿透**：
   - 上层服务（如 `morphdoc-server` 单任务渲染超时控制）通过将请求级 `AbortSignal` 传给 `generatePagedPdf(..., signal)`，可在客户端断连或超时后第一时间中断 Chromium 渲染并确保 `session.close()` 被执行、释放无头标签页内存。
3. **无状态纯驱动边界**：
   - `paging-pdf` 本身**不拥有浏览器进程池或 Playwright 版本绑定**，Chromium 启动、实例池复用与 SSRF 网络拦截均保留在宿主容器内。
