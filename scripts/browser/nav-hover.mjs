globalThis.checkNavHover = async (page, origin = "http://127.0.0.1:4321") => {
  const results = [];
  const home = '.gooey-nav a[href="/en/"]';
  const project = `${origin}/en/project/`;
  const sample = () => page.evaluate(() => {
    const nav = document.querySelector(".gooey-nav");
    const gl = nav.querySelector("canvas").getContext("webgl2");
    const program = gl.getParameter(gl.CURRENT_PROGRAM);
    const alpha = gl.getUniform(program, gl.getUniformLocation(program, "uHoverColor"))[3];
    return {
      active: nav.querySelector("a[aria-current]").pathname,
      hovered: nav.querySelector("a:hover")?.pathname ?? null,
      alpha,
    };
  });
  const check = async (id, inside) => {
    const state = await sample();
    results.push({
      id,
      passed: state.active === "/en/project/" && (inside
        ? state.hovered === "/en/" && state.alpha > 0.05
        : state.hovered === null && state.alpha < 0.001),
      ...state,
    });
  };
  await page.goto(project);
  await page.waitForSelector(".gooey-nav[data-enhanced]");
  await page.evaluate(() => document.fonts.ready.then(() => true));
  await page.hover(home);
  await page.waitForTimeout(1000);
  await check("inactive Home under pointer", true);
  // Reproduce the missing list leave observed in production, keeping native hit testing and movement.
  await page.evaluate(() => {
    const list = document.querySelector(".gooey-nav ul");
    const missLeave = event => {
      if (event.target !== list) return;
      event.stopImmediatePropagation();
      list.removeEventListener("pointerleave", missLeave, true);
    };
    list.addEventListener("pointerleave", missLeave, true);
  });
  await page.mouse.move(3, 210);
  await page.waitForTimeout(1300);
  await check("outside without another navbar interaction", false);
  await page.click(home);
  await page.waitForURL(`${origin}/en/`);
  await page.evaluate(() => window.history.back());
  await page.waitForURL(project);
  await page.waitForTimeout(1800);
  await check("Back with pointer still on Home", true);
  await page.mouse.move(3, 210);
  await page.waitForTimeout(1000);
  await check("ordinary leave after Back", false);
  return { passed: results.every(result => result.passed), results };
}
