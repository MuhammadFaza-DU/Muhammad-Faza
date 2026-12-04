import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

for (const locale of ["id", "en"]) {
  for (const route of ["contact", "project"]) {
    test(`${locale}/${route}: only the public Email links opt out of edge rewriting`, () => {
      const html = readFileSync(new URL(`../../dist/${locale}/${route}/index.html`, import.meta.url), "utf8");
      const sections = Array.from(html.matchAll(/<!--email_off-->([\s\S]*?)<!--\/email_off-->/g), match => match[1].trim());
      assert.equal(sections.length, route === "contact" ? 2 : 1);
      for (const section of sections) {
        assert.match(section, /^<a\b[^>]*\bhref="mailto:lexfaza@gmail\.com"[^>]*>/);
        assert.equal(section.match(/<\/a>/g)?.length, 1);
        assert.ok(section.endsWith("</a>"));
      }
      assert.ok(sections.some(section => section.includes('aria-label="Email"')));
      if (route === "contact") assert.ok(sections.some(section => section.includes('class="social-handle">lexfaza@gmail.com</span>')));
    });
  }
}
