import { After, Before, setDefaultTimeout } from '@cucumber/cucumber';
import { mkdir } from 'node:fs/promises';
import path from 'node:path';
import { chromium } from 'playwright';

setDefaultTimeout(60_000);

Before(async function () {
  this.browser = await chromium.launch({ headless: process.env.HEADLESS !== 'false' });
  this.context = await this.browser.newContext({
    recordVideo: { dir: path.resolve('videos/.raw'), size: { width: 1280, height: 720 } },
  });
  this.page = await this.context.newPage();
});

After(async function (scenario) {
  const video = this.page.video();
  await this.context.close();
  if (video) {
    const safeName = scenario.pickle.name.replace(/[^a-z0-9-]+/gi, '-').replace(/^-|-$/g, '');
    await mkdir(path.resolve('videos'), { recursive: true });
    await video.saveAs(path.resolve(`videos/${safeName}.webm`));
  }
  await this.browser.close();
});
