import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import sharp from "sharp";
import test from "node:test";

test("ESP32 thumbnails keep the light breadboard above the dark board without sidebars",async()=>{
  const sample=async (file,x,y)=>{
    const {channels}=await sharp(`public/media/${file}.webp`).resize(100,100,{fit:"fill"})
      .extract({left:x,top:y,width:10,height:10}).png().toBuffer().then(bytes=>sharp(bytes).stats());
    return channels[1].mean;
  };
  const id="esp32-laser-door-alarm";
  for(const width of [320,640,960]){
    const file=`catalog/${id}-${width}`;
    assert.ok(await sample(file,43,18)>130,`breadboard missing at ${width}`);
    assert.ok(await sample(file,35,72)<95,`ESP32 missing at ${width}`);
    assert.ok(await sample(file,0,42)>75,`left padding at ${width}`);
    assert.ok(await sample(file,90,42)>75,`right padding at ${width}`);
  }
});

test("ESP32 Featured uses one unfiltered landscape photograph across the full frame on desktop and phone",async()=>{
  for(const [variant,width,height] of [["wide",1200,675],["tall",900,675]]){
    const file=new URL(`../../public/media/projects/esp32-laser-door-alarm/featured-catalog-${variant}.webp`,import.meta.url);
    const {data,info}=await sharp(readFileSync(file)).raw().toBuffer({resolveWithObject:true});
    assert.deepEqual([info.width,info.height],[width,height]);
    const source=sharp(readFileSync(new URL("../../assets/masters/project-screens/esp32-prototipe-meja.jpg",import.meta.url))).rotate(-90);
    const expected=await source.resize(width,height,{fit:"cover",position:"centre"}).raw().toBuffer();
    // Allow lossy WebP compression but catch a second photo, blurred fill or borders.
    const error=data.reduce((sum,value,i)=>sum+Math.abs(value-expected[i]),0)/data.length;
    assert.ok(error<5,`${variant} deviates from the original photograph (${error})`);
  }
});

test("featured images declare actual derivative dimensions, not invented preview proportions", () => {
  const manifest = JSON.parse(readFileSync(new URL("../../docs/v2/assets/manifest.json",import.meta.url),"utf8"));
  const html = readFileSync(new URL("../../dist/en/index.html",import.meta.url),"utf8");
  for (const id of ["tazk","gamein","stackcrate","esp32-laser-door-alarm","mariokan"]) {
    const output = manifest.find(asset => asset.id === `featured-${id}`).outputs[0];
    const image = [...html.matchAll(/<img\b[^>]*>/g)].map(match => match[0]).find(tag => tag.includes(`src="/${output.path}"`));
    assert.ok(image,`Missing ${id} image`);
    assert.equal(Number(/width="(\d+)"/.exec(image)?.[1]),output.width,`${id} width`);
    assert.equal(Number(/height="(\d+)"/.exec(image)?.[1]),output.height,`${id} height`);
  }
});

test("featured images use traceable captured screens rather than logo compositions",async()=>{
  const media=JSON.parse(readFileSync(new URL("../../docs/v2/assets/featured-media.json",import.meta.url),"utf8"));
  assert.deepEqual(media.map(item=>item.id),["tazk","gamein","stackcrate","esp32-laser-door-alarm","mariokan"]);
  for(const item of media) {
    assert.equal(item.kind,["mariokan","esp32-laser-door-alarm"].includes(item.id)?"photo":"screenshot");
    const source=readFileSync(new URL(`../../${item.sourcePath}`,import.meta.url));
    assert.equal(item.sourceSha256,createHash("sha256").update(source).digest("hex"));
    if(item.id==="tazk") {
      assert.ok(item.outputs[0].width/item.outputs[0].height>1.7,"Desktop app preview must fill a wide frame, not float a single phone screen");
      assert.equal(item.sources?.length,3);
      for(const screen of item.sources) {
        const bytes=readFileSync(new URL(`../../${screen.path}`,import.meta.url));
        assert.equal(screen.sha256,createHash("sha256").update(bytes).digest("hex"));
      }
    }
    for(const output of item.outputs) {
      const actual=await sharp(readFileSync(new URL(`../../public/${output.path}`,import.meta.url))).metadata();
      assert.equal(output.width,actual.width);
      assert.equal(output.height,actual.height);
      assert.ok(actual.width>=450);
    }
  }
});

test("Selected work preserves the GameIn era view and independent narrow captures", async()=>{
  const media=JSON.parse(readFileSync(new URL("../../docs/v2/assets/featured-media.json",import.meta.url),"utf8"));
  for(const id of ["gamein","stackcrate"]) {
    const item=media.find(item=>item.id===id);
    assert.equal(item.view,id==="gamein"?"decades":"catalog");
    assert.deepEqual(item.outputs.map(output=>[output.width,output.height]),[[1600,900],[600,1100]]);
    assert.notEqual(item.outputs[0].sourcePath,item.outputs[1].sourcePath,"Phone must not be a blind crop of the desktop screenshot");
    for(const output of item.outputs) {
      const source=await sharp(readFileSync(new URL(`../../${output.sourcePath}`,import.meta.url))).metadata();
      assert.equal(source.width,output.width);
      assert.equal(source.height,output.height);
    }
  }
  const gamein=media.find(item=>item.id==="gamein");
  assert.equal(gamein.sourceUrl,"https://gamein-8cq.pages.dev/en/");
});

test("Tazk shows Money alongside two complete screens without overlapping or unequal gaps",async()=>{
  const media=JSON.parse(readFileSync(new URL("../../docs/v2/assets/featured-media.json",import.meta.url),"utf8"));
  const tazk=media.find(item=>item.id==="tazk");
  const frames=tazk.outputs[0].screenFrames;
  assert.equal(frames?.length,3,"All three complete screens must be placed in the desktop preview");
  assert.deepEqual(frames.map(f=>f.path.split("/").at(-1)),["tazk-home.webp","tazk-pomodoro.webp","tazk-money.webp"]);
  assert.ok(Math.abs(frames[0].left-(1600-frames[2].left-frames[2].width))<=1);
  for(let i=1;i<frames.length;i++)assert.equal(frames[i].left-frames[i-1].left-frames[i-1].width,24);
  for(const frame of frames) {
    const source=await sharp(readFileSync(new URL(`../../${frame.path}`,import.meta.url))).metadata();
    assert.ok(Math.abs(frame.width/frame.height-source.width/source.height)<.002,"App screens must not be stretched or cropped");
    assert.ok(frame.left>=0&&frame.top>=0&&frame.left+frame.width<=1600&&frame.top+frame.height<=900,"Each whole screen stays inside its output frame");
  }
});
