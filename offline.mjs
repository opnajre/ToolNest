import { build } from "vite";
import { writeFile } from "node:fs/promises";
const result = await build({
  logLevel: "error",
  build: {
    write: false,
    rolldownOptions: { output: { codeSplitting: false } },
  },
});
const js = result.output.find((x) => x.type === "chunk").code;
const css = result.output.find((x) => x.fileName.endsWith(".css")).source;
await writeFile(
  "ToolNest.html",
  '<!doctype html><meta charset=utf-8><meta name=viewport content="width=device-width, initial-scale=1"><title>ToolNest</title><style>' +
    css +
    "</style><div id=root></div><script type=module>" +
    js.replaceAll(/<\/script/gi, "<\\/script") +
    "</script>",
);
