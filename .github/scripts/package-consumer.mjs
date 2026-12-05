import assert from "node:assert/strict";
import { generatePagedPdf } from "@tidaltolabs/paging-pdf";
import { createPlaywrightPdfSession } from "@tidaltolabs/paging-pdf/playwright";
import { createElectronPrintOptions } from "@tidaltolabs/paging-pdf/electron";
assert.equal(typeof createPlaywrightPdfSession, "function");
const pdf = new Uint8Array([1, 2, 3]);
const result = await generatePagedPdf(null, { background: true, scale: 1 }, {
  async prepare() {}, async render() { return { pageCount: 2 }; },
  async print(plan) { assert.equal(plan.pageRanges, "1-2"); return pdf; }
});
assert.equal(result.pdf, pdf);
assert.equal(createElectronPrintOptions(result.result, { background: true, scale: 1 }).margins.top, 0);
