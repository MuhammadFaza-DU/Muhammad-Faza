globalThis.checkConstrainedStack = async page => {
  const results = [], errors = [];
  page.on("pageerror", error => errors.push(error.message));
  const settle = () => page.evaluate(() => new Promise(resolve =>
    requestAnimationFrame(() => requestAnimationFrame(resolve))));
  const report = (caseId, passed, actual) => results.push({caseId, passed, actual});

  async function scrollBy(pixels) {
    await page.evaluate(delta => window.scrollBy({top: delta, behavior: "instant"}), pixels);
    await settle();
  }
  async function inspect(label, index) {
    await page.evaluate(() => window.scrollTo(0, 0));
    await settle();
    const slots = page.locator(".stack-slot");
    const first = slots.nth(index), next = slots.nth(index + 1);
    await scrollBy(await first.evaluate(el => {
      const top = parseFloat(window.getComputedStyle(el).top);
      const pin = Number.isFinite(top) ? top : document.querySelector(".site-header").getBoundingClientRect().bottom;
      return el.getBoundingClientRect().top - pin + 4;
    }));
    const before = await first.boundingBox();
    const buttonReachable = await first.locator("a").evaluate(link => {
      const b = link.getBoundingClientRect();
      return link.contains(document.elementFromPoint(b.x + b.width / 2, b.y + b.height / 2));
    });
    report(`${label}/card-${index}/action-reachable`, buttonReachable, before);
    if (index === await slots.count() - 1) return;
    const headerBottom = await page.locator(".site-header").evaluate(el => el.getBoundingClientRect().bottom);
    const bottom = Math.min(before.y + before.height, await page.evaluate(() => window.innerHeight));
    const middle = (bottom + Math.max(before.y, headerBottom)) / 2;
    await scrollBy(await next.evaluate(el => el.getBoundingClientRect().top) - middle);
    const after = await first.boundingBox(), incoming = await next.boundingBox();
    const overlap = Math.min(after.y + after.height, incoming.y + incoming.height) - Math.max(after.y, incoming.y, headerBottom);
    const depth = await first.locator("article").evaluate(el => el.style.transform);
    report(`${label}/card-${index}/covered-by-next`,
      Math.abs(after.y - before.y) < 2 && overlap > 12 && depth.includes("scale"),
      {before, after, incoming, overlap, depth});
  }

  for (const locale of ["id", "en"]) {
    for (const [width, height] of [[844,390], [667,320], [230,900], [200,550]]) {
      await page.setViewportSize({width, height});
      await page.goto(`http://127.0.0.1:4321/${locale}/`, {waitUntil:"networkidle"});
      await page.waitForFunction(() => document.documentElement.dataset.opening === "complete"
        && document.querySelector(".featured-stack").style.getPropertyValue("--stack-pin"));
      const total = await page.locator(".stack-slot").count();
      for (let index = 0; index < total; index++) await inspect(`${locale}/${width}x${height}`, index);
    }
    await page.setViewportSize({width:390, height:844});
    await page.locator(".featured-stack").evaluate(el => el.scrollIntoView());
    await settle();
    await page.setViewportSize({width:844, height:390});
    await settle();
    await inspect(`${locale}/after-rotation`, 0);
    await page.emulateMedia({reducedMotion:"reduce"});
    await settle();
    report(`${locale}/reduced-motion`, await page.locator(".stack-slot").first()
      .evaluate(el => window.getComputedStyle(el).position !== "sticky"));
    await page.emulateMedia({reducedMotion:"no-preference"});
  }
  return {results, errors, passed:results.every(row => row.passed) && !errors.length};
}
