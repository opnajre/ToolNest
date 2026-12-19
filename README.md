# ToolNest

16 everyday utilities built with React, TypeScript and Vite. Switch between Hindi and English, save favorites and choose a dark or light theme.

![ToolNest home screen](preview.png)

## Run locally

Use Node.js 24. Run `npm ci` and `npm run dev`. Run `npm run offline` to generate a self-contained ToolNest.html.

## Test and contribute

Run `npm run build` then `npm test`. Set CHROME to your Chromium executable if it differs from /usr/bin/chromium. Please include both translations and a browser test when adding a tool. Include a mobile screenshot for layout changes.

## Publish

Select GitHub Actions under Settings → Pages and run the Publish ToolNest workflow. Pushes to main also trigger deployment.

## Limits

Files are processed in the browser. Use unlocked PDFs. JPEG export removes transparency and may increase file size. Background removal matches the top-left color throughout the image. Speech voices depend on the device and may use an online speech service. EMI estimates assume a fixed rate and exclude fees.

MIT licensed.
