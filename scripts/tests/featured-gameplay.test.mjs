import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import test from "node:test";

test("MarioKan phone composition uses gameplay and the documented physical setup",()=>{
  const media=JSON.parse(readFileSync(new URL("../../docs/v2/assets/featured-media.json",import.meta.url),"utf8"));
  const item=media.find(record=>record.id==="mariokan");
  assert.match(item.sourceUrl,/\/docs\/media\/p3\/level-3\.jpg$/);
  assert.match(item.outputs[1].secondarySource.url,/\/docs\/media\/p3\/basys3-setup\.jpg$/);
});
