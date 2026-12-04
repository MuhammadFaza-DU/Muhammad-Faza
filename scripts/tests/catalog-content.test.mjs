import assert from "node:assert/strict";
import test from "node:test";
import { loadModule } from "./load-module.mjs";

test("portfolio versions sort by publication and open their own site and source revision", async () => {
  const { projects } = await loadModule("data/projects.ts");
  assert.deepEqual(projects.map(item => item.id), [
    "tazk", "gamein", "stackcrate", "capify", "esp32-laser-door-alarm", "mariokan", "brawl-buddies",
    "mini-notepad", "czip", "codecraft", "optimizer-ai-web", "portfolio", "portfolio-v1",
  ]);
  const portfolio = projects.find(item => item.id === "portfolio");
  const archive = projects.find(item => item.id === "portfolio-v1");
  assert.ok(portfolio.tags.includes("Astro") && archive.tags.includes("Next.js"));
  const {sortProjects,filterProjects} = await loadModule("lib/catalog.ts");
  assert.deepEqual([portfolio,archive].map(p=>new URL(p.links[0].url).hostname),["mfazaa.my.id","muhammadfaza.vercel.app"]);
  assert.notEqual(portfolio.links[1].url,archive.links[1].url);
  for (const locale of ["id", "en"]) {
    assert.deepEqual(filterProjects(sortProjects(projects),"portfolio","web",locale).map(p=>p.slug),["portfolio","portfolio-v1"]);
  }
  for (const item of projects) {
    if (item.firstPublished) {
      assert.ok(item.firstPublished.sourceUrl);
      assert.ok(Number.isFinite(Date.parse(item.firstPublished.date)));
    }
    assert.ok(item.content.id.summary && item.content.en.summary);
  }
});

test("CZIP acknowledges only the fixture roundtrip actually performed, not unrun or benchmark claims", async () => {
  const { projects } = await loadModule("data/projects.ts");
  const czip=projects.find(item=>item.id==="czip");
  assert.ok(czip.content.en.development.some(text=>text.includes("fixture")&&text.includes("roundtrip")));
  assert.doesNotMatch(czip.content.en.development.join(" "),/has not been rerun/);
  assert.ok(czip.evidence.some(item=>item.kind==="runtime-checked"&&item.checkedAt==="2026-11-15"));
});
