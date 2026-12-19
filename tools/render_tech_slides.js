#!/usr/bin/env node
// docs/tech/slides.html의 슬라이드 초안(section.slide)을 docs/tech/img/5-N.png로 찍는다.
// 이미 설치된 Playwright가 있을 때만 (npm 설치 안 함). 사용: node tools/render_tech_slides.js [docs/tech/다른.html]
"use strict";
const path = require("path");
const { chromium } = require("playwright");
(async () => {
  const root = path.resolve(__dirname, "..");
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1320, height: 800 }, deviceScaleFactor: 2 });
  await page.goto("file://" + path.resolve(root, process.argv[2] || "docs/tech/slides.html"));
  await page.evaluate(() => document.fonts.ready);
  const slides = await page.$$("section.slide");
  for (let i = 0; i < slides.length; i++) {
    const name = (await slides[i].getAttribute("data-out")) || "5-" + i + ".png";
    const out = path.join(root, "docs/tech/img", name);
    await slides[i].screenshot({ path: out });
    console.log(out);
  }
  await browser.close();
})();
