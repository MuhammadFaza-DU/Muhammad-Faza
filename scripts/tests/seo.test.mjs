import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import test from "node:test";
import sharp from "sharp";
import { loadModule } from "./load-module.mjs";
import { projects } from "../../src/data/projects.ts";

const origin="https://mfazaa.my.id";
const read=path=>readFileSync(new URL(`../../${path}`,import.meta.url),"utf8");
const load=()=>loadModule("lib/seo.ts");

const previews = [
  ["esp32-laser-door-alarm", "ESP32 Laser Door Alarm", /laser beam/i],
  ["tazk", "Tazk", /offline/i],
  ["mariokan", "MarioKan", /FPGA/],
];

for (const [slug, name, subject] of previews) {
  test(`English ${slug} preview links to its own detail and matching JPEG`, async () => {
    const path = `/en/project/${slug}/`;
    const head = read(`dist${path}index.html`).split("</head>")[0];
    const tags = [...head.matchAll(/<meta property="(og:[^"]+)" content="([^"]*)"/g)];
    const meta = new Map(tags.map(([,key,value]) => [key,value]));
    assert.equal(meta.size, tags.length, "duplicate Open Graph tags");
    assert.equal(meta.get("og:url"), origin + path);
    assert.equal(meta.get("og:type"), "website");
    assert.ok(meta.get("og:title").startsWith(name) && meta.get("og:title").length >= 15);
    assert.match(meta.get("og:description"), subject);
    assert.ok(meta.get("og:description").length >= 100);
    assert.ok(meta.get("og:image:alt").trim());
    assert.equal(meta.get("og:image"), `${origin}/media/share/${slug}.jpg`);
    const file = `dist/media/share/${slug}.jpg`;
    const {format,width,height} = await sharp(file).metadata();
    assert.equal(format, "jpeg");
    assert.equal(meta.get("og:image:type"), "image/jpeg");
    assert.equal(meta.get("og:image:width"), String(width));
    assert.equal(meta.get("og:image:height"), String(height));
    const app = slug === "tazk";
    if (app) {
      assert.deepEqual([width,height],[1200,627]);
      assert.match(meta.get("og:description"), /expenses|spending/);
      assert.match(meta.get("og:image:alt"), /money/i);
    }
    const source = app ? sharp("public/media/projects/tazk/featured-catalog-wide.webp")
      .resize(1200,627,{fit:"contain",background:"#f4f1ea"}) : sharp(`public/media/catalog/${slug}-960.webp`);
    const expected = await source.removeAlpha().raw().toBuffer();
    const actual = await sharp(file).raw().toBuffer();
    assert.equal(actual.length,expected.length);
    const error = actual.reduce((sum,v,i) => sum + Math.abs(v-expected[i]),0);
    assert.ok(error / actual.length < 3, "preview does not match the catalog photo");
  });
}

test("the three English project previews stay off other pages", async () => {
  const {indexablePaths} = await load();
  for (const path of indexablePaths()) {
    if (previews.some(([slug]) => path === `/en/project/${slug}/`)) continue;
    assert.doesNotMatch(read(`dist${path}index.html`), /property="og:image" content="[^"]*\/media\/share\//, path);
  }
});

test("SEO route inventory covers localized content but never compatibility or private paths",async()=>{
  const {indexablePaths}=await load();
  const paths=indexablePaths();
  assert.equal(paths.length,2*(3+projects.length));
  assert.equal(new Set(paths).size,paths.length);
  for(const path of ["/id/","/en/","/id/project/","/en/contact/","/id/project/portfolio-v1/","/en/project/portfolio/","/id/project/codecraft-optimizer/","/en/project/mini-notepad-cpp/"])
    assert.ok(paths.includes(path),path);
  for(const path of ["/","/404/","/project/","/contact/","/resume/","/skill/","/.env","/archive/"])
    assert.equal(paths.includes(path),false,path);
});

test("canonical and reciprocal language links stay on the matching route",async()=>{
  const {seoForPath}=await load();
  for(const [path,canonical,indexable,pair] of [
    ["/","/en/",true,{id:"/id/",en:"/en/","x-default":"/"}],
    ["/en/","/en/",true,{id:"/id/",en:"/en/","x-default":"/"}],
    ["/id/project/tazk/","/id/project/tazk/",true,{id:"/id/project/tazk/",en:"/en/project/tazk/","x-default":"/en/project/tazk/"}],
    ["/en/contact/","/en/contact/",true,{id:"/id/contact/",en:"/en/contact/","x-default":"/en/contact/"}],
    ["/404/","/404/",false,{}],
    ["/resume/","/resume/",false,{}],
    ["/en/project/not-a-project/","/en/project/not-a-project/",false,{}],
    ["//evil.example","/404/",false,{}],
  ]){
    const result=seoForPath(path);
    assert.equal(result.canonicalPath,canonical,path);
    assert.equal(result.indexable,indexable,path);
    assert.deepEqual(result.alternates,pair,path);
  }
});

test("identity graph associates the actual owner aliases and approved public profiles",async()=>{
  const {identityGraph}=await load();
  const graph=identityGraph(origin);
  assert.equal(graph["@context"],"https://schema.org");
  const person=graph["@graph"].find(node=>node["@type"]==="Person");
  assert.equal(person.name,"Muhammad Faza");
  assert.deepEqual(person.alternateName,["Faza","mfazaa"]);
  assert.equal(person.url,"https://mfazaa.my.id/");
  assert.ok(person.sameAs.includes("https://github.com/MuhammadFaza-DU"));
  assert.ok(person.sameAs.includes("https://www.linkedin.com/in/mfazaadu"));
  assert.equal(person.sameAs.some(url=>url.startsWith("mailto:")),false);
  assert.equal("aggregateRating" in person,false);
});

test("inline JSON-LD cannot terminate its script element",async()=>{
  const {jsonLd}=await load();
  const payload={name:"</script><script>alert('x')</script>",note:"A & B"};
  const serialized=jsonLd(payload);
  assert.equal(serialized.includes("<"),false);
  assert.deepEqual(JSON.parse(serialized),payload);
});

test("built sitemap advertises exactly the canonical localized HTML pages",()=>{
  assert.ok(existsSync(new URL("../../dist/sitemap.xml",import.meta.url)),"Missing built sitemap");
  const xml=read("dist/sitemap.xml");
  assert.match(xml,/xmlns="http:\/\/www\.sitemaps\.org\/schemas\/sitemap\/0\.9"/);
  const urls=[...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1]);
  assert.equal(urls.length,2*(3+projects.length));
  assert.equal(new Set(urls).size,urls.length);
  for(const url of urls){
    const parsed=new URL(url);
    assert.equal(parsed.origin,origin);
    assert.match(parsed.pathname,/^\/(?:id|en)\//);
    const html=read(`dist${parsed.pathname}index.html`);
    assert.ok(html.includes(`rel="canonical" href="${url}"`),url);
    assert.doesNotMatch(html,/<meta name="robots" content="[^"]*noindex/);
  }
});

test("built robots permits normal assets and announces the canonical sitemap",()=>{
  assert.ok(existsSync(new URL("../../dist/robots.txt",import.meta.url)),"Missing built robots");
  const robots=read("dist/robots.txt");
  assert.match(robots,/User-agent: \*/);
  assert.match(robots,/Allow: \//);
  assert.match(robots,/Sitemap: https:\/\/mfazaa\.my\.id\/sitemap\.xml/);
  assert.doesNotMatch(robots,/Disallow: \/(?:$|\r?$|_astro|media)/m);
});

test("built locale metadata is reciprocal, parseable, and bounded away from error/alias pages",async()=>{
  const {indexablePaths}=await load();
  for(const path of indexablePaths()){
    const html=read(`dist${path}index.html`);
    const counterpart=path.startsWith("/id/")?path.replace("/id/","/en/"):path.replace("/en/","/id/");
    const language=path.startsWith("/id/")?"en":"id";
    const alternate=new RegExp(`<link[^>]*rel="alternate"[^>]*hreflang="${language}"[^>]*href="${origin}${counterpart}"`);
    assert.match(html,alternate,path);
    const other=read(`dist${counterpart}index.html`);
    assert.ok(other.includes(`href="${origin}${path}"`),counterpart);
  }
  for(const file of ["404.html","contact/index.html","project/index.html","resume/index.html","skill/index.html"])
    assert.match(read(`dist/${file}`),/<meta name="robots" content="noindex, follow"/,file);
  for(const path of ["","id/","en/"]){
    const html=read(`dist/${path}index.html`);
    const blocks=[...html.matchAll(/<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)];
    assert.equal(blocks.length,1,path||"/");
    assert.equal(JSON.parse(blocks[0][1])["@context"],"https://schema.org");
  }
});
