globalThis.checkNavLateFrame = async (page, { stall = true } = {}) => {
  await page.goto("http://127.0.0.1:4321/en/project/", { waitUntil: "networkidle" });
  await page.waitForSelector(".gooey-nav[data-enhanced]");
  await page.evaluate(() => document.fonts.ready.then(() => true));
  await page.clock.install({ time: new Date("2030-01-01T00:00:00Z") });
  await page.clock.pauseAt(new Date("2030-01-01T00:00:02Z"));
  const sample = () => page.evaluate(() => {
    const nav = document.querySelector(".gooey-nav");
    const canvas = nav.querySelector("canvas");
    const gl = canvas.getContext("webgl2");
    const program = gl?.getParameter(gl.CURRENT_PROGRAM);
    if (!program) throw new Error("This test requires the WebGL navbar.");
    const uniform = name => gl.getUniform(program, gl.getUniformLocation(program, name));
    const pills = Array.from({ length: 4 }, (_, i) => Array.from(uniform(`uPills[${i}]`)))
      .filter(box => box[2] > 0);
    return { current: nav.querySelector("a[aria-current]")?.textContent, pills, drops: uniform("uCount") };
  });
  const project = await sample();
  await page.locator(".gooey-nav a[href='/en/']").evaluate(link => link.click());
  let departure;
  for (let frame = 0; frame < 180; frame++) {
    await page.clock.runFor(16);
    departure = await sample();
    if (departure.current === "Home" && departure.drops > 0) break;
  }
  if (!departure?.drops || project.current !== "Projects") throw new Error("Transfer was not observed.");
  if (stall) await page.clock.fastForward(900);
  await page.clock.runFor(2200);
  const end = await sample();
  const passed = end.current === "Home" && end.drops === 0 && end.pills.length === 1 &&
    end.pills[0][0] < project.pills[0][0];
  return { passed, project, departure, end };
}
