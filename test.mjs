// Checks every effect is a complete fullscreen shader with the shared params, and the loader pins its dependency.
import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
import { EFFECTS } from "./effects.js";
const keys = Object.keys(EFFECTS);
assert.equal(keys.length, 6, `expected 6 effects, got ${keys.length}`);
for (const [k, e] of Object.entries(EFFECTS)) {
  assert.ok(e.name && e.blurb, `${k} needs a name and blurb`);
  assert.match(e.wgsl, /@fragment fn fs_main\(@location\(0\) uv: vec2f\) -> @location\(0\) vec4f/, `${k} needs fs_main`);
  assert.match(e.wgsl, /struct Params \{ res: vec2f, mouse: vec2f, time: f32 \}/, `${k} needs the shared Params`);
  assert.equal((e.wgsl.match(/\{/g) || []).length, (e.wgsl.match(/\}/g) || []).length, `${k} has unbalanced braces`);
}
const hero = readFileSync(new URL("./hero.js", import.meta.url), "utf8");
assert.match(hero, /esm\.sh\/vgpu@\d+\.\d+\.\d+"/, "pin the vgpu version");
for (const k of keys) readFileSync(new URL(`./thumbs/${k}.jpg`, import.meta.url));
for (const f of ["index.html", "hero.js", "effects.js", "README.md"]) assert.ok(!readFileSync(new URL(`./${f}`, import.meta.url), "utf8").includes("—"), `no em dashes in ${f}`);
console.log(`ok: ${keys.length} effects`);
