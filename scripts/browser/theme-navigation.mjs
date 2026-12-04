globalThis.checkThemeNavigation = async (page, origin = "http://127.0.0.1:4321") => {
  const results = [];
  await page.goto(`${origin}/en/project/`);
  await page.waitForSelector("[data-theme-toggle]:enabled", { state: "attached" });
  const currentTheme = () => page.evaluate(() => document.documentElement.dataset.theme);
  const initial = await currentTheme();
  const exposePreferences = async () => {
    const closed = await page.evaluate(() => {
      const trigger = document.querySelector("[data-preferences-trigger]");
      return trigger.getClientRects().length > 0 && trigger.getAttribute("aria-expanded") === "false";
    });
    if (closed) await page.click("[data-preferences-trigger]");
  };
  try {
    for (const theme of ["dark", "light"]) {
      if (await currentTheme() !== theme) {
        await exposePreferences();
        await page.click("[data-theme-toggle]");
        await page.waitForFunction(expected => document.documentElement.dataset.theme === expected, theme);
        await page.keyboard.press("Escape");
      }
      for (const [kind, path] of [
        ["link", "/en/contact/"], ["back", "/en/project/"], ["forward", "/en/contact/"],
        ["locale", "/id/contact/"], ["link", "/id/project/"], ["locale", "/en/project/"],
      ]) {
        await page.evaluate(expected => {
          window.themeTrace = null;
          document.addEventListener("astro:after-swap", () => {
            const toggle = document.querySelector("[data-theme-toggle]");
            const thumb = toggle.querySelector(".theme-switch-thumb");
            const dark = expected === "dark";
            const started = window.performance.now();
            let count = 0;
            let firstMismatch = null;
            const sample = () => {
              const transform = window.getComputedStyle(thumb).transform;
              const x = transform === "none" ? 0 : new window.DOMMatrixReadOnly(transform).m41;
              const pressed = toggle.getAttribute("aria-pressed");
              const label = toggle.querySelector("[data-theme-state]").textContent;
              const moon = window.getComputedStyle(toggle.querySelector(".theme-icon--moon")).display !== "none";
              const sun = window.getComputedStyle(toggle.querySelector(".theme-icon--sun")).display !== "none";
              const visible = thumb.getClientRects().length > 0;
              if (document.documentElement.dataset.theme !== expected || (visible && x !== (dark ? 20 : 0)) ||
                  pressed !== String(dark) || label !== toggle.dataset[expected] || moon !== dark || sun === dark) {
                firstMismatch ??= { sample: count, x, pressed, label, moon, sun };
              }
              count++;
              if (window.performance.now() - started < 350) window.requestAnimationFrame(sample);
              else window.themeTrace = { count, firstMismatch };
            };
            sample();
          }, { once: true });
        }, theme);
        if (kind === "locale") {
          await exposePreferences();
          await page.click("[data-language-toggle]");
          await page.click(`[data-language-dropdown] [data-locale="${path.split("/")[1]}"]`);
        } else if (kind === "back" || kind === "forward") {
          await page.evaluate(direction => window.history[direction](), kind);
        } else {
          await page.click(`.gooey-nav a[href="${path}"]`);
        }
        await page.waitForURL(origin + path);
        await page.waitForFunction(() => !!window.themeTrace);
        const trace = await page.evaluate(() => window.themeTrace);
        results.push({ theme, kind, path, passed: !trace.firstMismatch && trace.count > 1, ...trace });
      }
    }
  } finally {
    if (await currentTheme() !== initial) {
      await exposePreferences();
      await page.click("[data-theme-toggle]");
    }
  }
  return { passed: results.every(result => result.passed), results };
}
