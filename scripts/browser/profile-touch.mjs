globalThis.checkProfileTouch = async (page, { origin, locale = "en", reduced = false }) => {
  await page.goto(`${origin}/${locale}/`);
  await page.waitForSelector(".faza-profile", { state: "attached" });
  await page.waitForFunction(() => document.documentElement.dataset.opening === "complete");
  await page.evaluate(() => document.querySelector(".faza-profile").scrollIntoView({ block: "center", behavior: "instant" }));
  await page.waitForFunction(() => document.querySelector(".faza-profile")?.style.getPropertyValue("--pc-active") !== "");
  const point = (selector, fraction) => page.evaluate(({ selector, fraction }) => {
    const r = document.querySelector(selector).getBoundingClientRect();
    return { x: r.left + r.width * fraction, y: r.top + r.height * .38 };
  }, { selector, fraction });
  const tile = ".faza-profile .profile-card__tile";
  const touch = (type, pos) => page.cdp("Input.dispatchTouchEvent", { type, touchPoints: pos ? [pos] : [] });
  const state = () => page.evaluate(() => {
    const style = document.querySelector(".faza-profile").style;
    const value = key => parseFloat(style.getPropertyValue(key));
    return { light: value("--pc-active"), rotation: value("--pc-rotate-y"), shift: value("--pc-shift-x"), x: value("--pc-pointer-x") };
  });
  const results = [];
  await page.waitForFunction(() => {
    const tile = document.querySelector(".faza-profile .profile-card__tile");
    const r = tile.getBoundingClientRect();
    return tile.contains(document.elementFromPoint(r.x + r.width * .8, r.y + r.height * .38));
  });
  const right = await point(tile, .8);
  await touch("touchStart", right);
  await touch("touchEnd");
  await page.waitForTimeout(100);
  const tap = await state();
  results.push({ id: "short tap lights touched side", passed: tap.light > .1 && tap.x > 50, tap });

  const left = await point(tile, .2);
  await touch("touchStart", left);
  await page.waitForTimeout(450);
  const held = await state();
  results.push({ id: "second press holds on opposite side", passed: held.light > .7 && held.x < 45 &&
    (reduced ? held.rotation === 0 && held.shift === 0 : held.rotation > 1 && held.shift < 0), held });
  await touch("touchEnd");
  await page.waitForFunction(() => Number(document.querySelector(".faza-profile").style.getPropertyValue("--pc-active")) === 0);
  const released = await state();
  results.push({ id: "release settles", passed: released.rotation === 0 && released.shift === 0 && released.x === 50 });

  const before = await page.evaluate(() => window.scrollY);
  await touch("touchStart", right);
  for (const dy of [20, 45, 90, 145]) await touch("touchMove", { x: right.x, y: right.y - dy });
  await touch("touchEnd");
  await page.waitForTimeout(300);
  const after = await page.evaluate(() => window.scrollY);
  results.push({ id: "swipe scrolls page", passed: after > before + 25, delta: after - before });
  await page.waitForFunction(() => Number(document.querySelector(".faza-profile").style.getPropertyValue("--pc-active")) === 0);
  await page.evaluate(() => document.querySelector(".faza-profile a").scrollIntoView({ block: "center", behavior: "instant" }));
  const link = await point(".faza-profile a", .5);
  await touch("touchStart", link);
  await touch("touchEnd");
  await page.waitForURL(`${origin}/${locale}/contact/`);
  results.push({ id: "single tap Contact", passed: true });
  return { passed: results.every(row => row.passed), results };
}
