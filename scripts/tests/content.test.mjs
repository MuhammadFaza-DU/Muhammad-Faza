import assert from "node:assert/strict";
import test from "node:test";
import { loadModule } from "./load-module.mjs";

test("both catalogs describe the released Tazk APK and the GameIn era browser",async()=>{
  const {projects}=await loadModule("data/projects.ts");
  for(const [locale,spending,count] of [["id",/pengeluaran/i,"1.496"],["en",/spending/i,"1,496"]]){
    const app=projects.find(p=>p.id==="tazk").content[locale];
    assert.match(app.status,/2\.7\.1/);
    assert.match(app.summary,spending);
    const game=projects.find(p=>p.id==="gamein").content[locale];
    assert.ok(game.summary.includes(count));
    assert.match(game.summary,/dekade|decades/i);
  }
});

test("catalog keeps the selected works with bilingual content and honest links", async () => {
  const { projects } = await loadModule("data/projects.ts");
  assert.deepEqual(projects.map(p => p.id), ["tazk", "gamein", "stackcrate", "capify", "esp32-laser-door-alarm", "mariokan", "brawl-buddies", "mini-notepad", "czip", "codecraft", "optimizer-ai-web", "portfolio", "portfolio-v1"]);
  assert.equal(new Set(projects.map(p => p.slug)).size, projects.length);
  for (const project of projects) {
    assert.ok(project.evidence.length > 0);
    if (project.firstPublished) assert.equal(new URL(project.firstPublished.sourceUrl).protocol, "https:");
    for (const locale of ["id", "en"]) {
      for (const field of ["title", "summary", "status", "purpose"]) assert.ok(project.content[locale][field]?.length > 0, `${project.id}.${locale}.${field}`);
      assert.equal(project.content[locale].contribution, null, "Do not infer exclusive contribution from repository ownership");
    }
  }
  assert.deepEqual(projects.find(p => p.id === "tazk").links.map(l => l.kind), ["landing", "source"]);
  assert.equal(projects.find(p => p.id === "capify").links.some(l => l.kind === "source"), false);
});

test("skills include the embedded tools and VHDL with explanations in both languages", async () => {
  const { tools, technologies } = await loadModule("data/skills.ts");
  assert.deepEqual(tools.map(s => s.name), ["Arduino", "VS Code", "MATLAB", "MySQL", "OpenCode", "Supabase", "Figma", "Microchip Studio", "Vivado"]);
  assert.ok(technologies.some(skill=>skill.name==="VHDL"));
  assert.equal(new Set([...tools, ...technologies].map(s => s.id)).size, tools.length+technologies.length);
  for (const skill of [...tools, ...technologies]) {
    assert.ok(skill.description.id && skill.description.en);
    assert.equal(skill.group, tools.includes(skill) ? "tool" : "technology");
  }
});

test("localized personal introduction keeps identity, first-person voice and motto", async () => {
  const { id } = await loadModule("i18n/id.ts");
  const { en } = await loadModule("i18n/en.ts");
  assert.equal(id.intro.greeting, "Halo, saya");
  assert.equal(id.intro.name, "Muhammad Faza");
  for(const text of [id.intro,en.intro]){
    assert.ok(text.paragraphs.length>=2);
    assert.ok(text.paragraphs.every(p=>p.trim().length>0));
  }
  assert.ok(id.intro.paragraphs.every(p=>p.startsWith("Saya ")));
  assert.equal(id.intro.motto, "1.0001 is better than 1");
  assert.deepEqual(Object.keys(en).sort(), Object.keys(id).sort());
});
