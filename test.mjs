import { chromium } from "playwright";
import { preview } from "vite";
import assert from "node:assert/strict";
import { PDFDocument } from "pdf-lib";
const server = await preview({ preview: { host: "127.0.0.1" } });
const browser = await chromium.launch({
  executablePath: process.env.CHROME || "/usr/bin/chromium",
  args: ["--no-sandbox"],
});
try {
  const p = await browser.newPage();
  p.setDefaultTimeout(3500);
  await p.goto(server.resolvedUrls.local[0]);
  await p.waitForSelector(".card");
  await p.screenshot({ path: "preview.png", fullPage: true });
  const png = await p.locator("b").screenshot();
  let pdf;
  for (const i of [0, 1, 4, 2, 3, 5, 6, 7, 8, 9, 10, 11]) {
    console.log(i);
    await p.locator(".card").nth(i).click();
    if (await p.locator("textarea").count())
      await p.fill("textarea", "Hello World");
    if (await p.locator("input[type=file]").count()) {
      const file = { name: "test.png", mimeType: "image/png", buffer: png };
      const doc = {
        name: "test.pdf",
        mimeType: "application/pdf",
        buffer: pdf,
      };
      await p.setInputFiles("input[type=file]", i === 2 ? [doc, doc] : file);
    }
    if (i === 9) await p.locator(".f0").fill("Example");
    else if (i === 6 || i === 8)
      await p
        .getByText(i === 6 ? /2 words/ : "Hello World")
        .last()
        .waitFor();
    else {
      await p.click("dialog .active");
      if ([0, 1, 2, 4, 10, 11].includes(i)) {
        const href = await p.getAttribute("dialog a", "href");
        assert(href.startsWith("data:"));
        if (i === 4 || i === 2) {
          pdf = Buffer.from(href.split(",")[1], "base64");
          assert.equal(
            (await PDFDocument.load(pdf)).getPageCount(),
            i === 4 ? 1 : 2,
          );
        }
      } else if (i === 3 || i === 5)
        assert.match(
          await p.textContent("output"),
          i === 3 ? /^.{20}$/ : /8791.59/,
        );
    }
    await p.click("[aria-label=Close]");
  }
  await p.setViewportSize({ width: 360, height: 740 });
  await p.click("nav button");
  await p.getByText("चित्र छोटा करें").waitFor();
  assert(await p.evaluate(() => document.body.scrollWidth <= 360));
} finally {
  await browser.close();
  await server.close();
}
