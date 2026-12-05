import assert from "node:assert/strict";
import { test } from "node:test";
import { chromium } from "playwright";
import { generatePagedPdf } from "../packages/paging-pdf/dist/index.js";
import { createPlaywrightPdfSession } from "../packages/paging-pdf/dist/playwright.js";

test("真实 Chromium 将确定的两页可搜索正文交给独立打印包", async () => {
  const browser = await chromium.launch();
  try {
    const context = await browser.newContext();
    const session = createPlaywrightPdfSession({
      createPage: () => context.newPage(),
      preparePage: async page => { await page.emulateMedia({ media: "print" }); },
      renderPage: async (page, source) => {
        await page.setContent(source);
        await page.evaluate(() => document.fonts.ready);
        return { pageCount: 2 };
      },
      close: () => context.close()
    });
    const document = "<style>@page{size:A5} section+section{break-before:page}</style>" +
      "<section><h1>Portable PDF</h1></section><section><p>Second page</p></section>";
    const { pdf, result } = await generatePagedPdf(document, { background: true, scale: 1 }, session);
    assert.equal(result.pageCount, 2);
    assert.ok(pdf.subarray(0, 5).equals(Buffer.from("%PDF-")));
    assert.equal(pdf.toString("latin1").match(/\/Type \/Page\b/gu)?.length, 2);
    assert.match(pdf.toString("latin1"), /\/ToUnicode\b/u);
  } finally {
    await browser.close();
  }
});
