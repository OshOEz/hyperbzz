// Metallic-roughness workflow without any new texture: the painted colour says which finish each pixel gets (palette lookup).
// The same file serves e6-atelier/site/ and e6-squelette/site/js/, two pages published apart.
import * as THREE from 'three/webgpu';
import { abs, color, float, min, mix, positionGeometry, smoothstep, step, texture, vec2, vec3 } from 'three/tsl';

const rgb = (hex) => { const c = new THREE.Color(hex); return vec3(...[c.r, c.g, c.b].map(Math.sqrt)); }; // square root: cheap stand-in for sRGB
/**
 * `finitions`: name -> { couleurs: painted colours that mean this finish, teinte: real colour of the metal, force: how much it replaces the paint,
 * metal, rugosite, vernis: clearcoat, lumiere: emissive }; null is ignored. `zones`: lit or glass outlines of the rest pose, see zone().
 */
export function finish(material, finitions, zones = []) {
  const all = Object.values(finitions).filter(Boolean), paint = texture(material.map).rgb.toVar(), seen = paint.sqrt().toVar();
  const near = all.map(({ couleurs }) => couleurs.map((c) => { const d = seen.sub(rgb(c)); return d.dot(d); }).reduce((a, b) => min(a, b)));
  const share = near.map((d) => { const w = d.add(0.0004).reciprocal().toVar(); return w.mul(w).mul(w).toVar(); }), total = share.reduce((a, b) => a.add(b)).toVar();
  const blend = (value) => all.map((f, i) => share[i].mul(value(f))).reduce((a, b) => a.add(b)).div(total);
  const coat = all.some((f) => f.vernis), lit = new (coat ? THREE.MeshPhysicalNodeMaterial : THREE.MeshStandardNodeMaterial)({ side: material.side });
  lit.map = material.map; // read by the pages when they dispose of a model
  let tint = blend((f) => mix(paint, color(f.teinte ?? '#fff'), f.teinte ? f.force ?? 0.7 : 0)), metal = blend((f) => float(f.metal));
  let rough = blend((f) => float(f.rugosite)), varnish = blend((f) => float(f.vernis ?? 0)), glow = null;
  if (all.some((f) => f.lumiere)) {
    const light = blend((f) => float(f.lumiere ?? 0)).toVar();
    tint = tint.mul(light.min(1).oneMinus());
    glow = mix(color('#ff6a00'), color('#ffc860'), smoothstep(0.02, 0.5, paint.g)).mul(light); // orange rim, pale heart: the painted green channel tells them apart
  }
  for (const [z, { inside, shade }] of zones.map((z) => [z, zone(z)])) {
    const { verre = 0, intensity } = z, light = shade.mul(intensity).mul(inside);
    tint = mix(tint, shade.mul(verre), inside); // no sunlight on a bare light, it would wash its colour out; glass keeps its own colour
    metal = metal.mul(inside.oneMinus());
    rough = mix(rough, verre ? 0.12 : 1, inside);
    varnish = mix(varnish, verre ? 1 : 0, inside);
    glow = glow ? glow.add(light) : light;
  }
  Object.assign(lit, { colorNode: tint, metalnessNode: metal, roughnessNode: rough, emissiveNode: glow });
  if (coat) Object.assign(lit, { clearcoatNode: varnish, clearcoatRoughness: 0.08 });
  return lit;
}

/** A convex outline in (|x|, y), lit from `rim` to `core`, over `fade` from its edge; `verre` (0 to 1) makes it glass: that share of the colour also takes the light around. */
function zone({ shape, back, rim, core, verre, fade = 0.013 }) {
  const p = vec2(abs(positionGeometry.x), positionGeometry.y); // the attribute itself: skinning moves positionLocal, not this
  const depth = shape.map(([x, y], i) => {
    const [nx, ny] = shape[(i + 1) % shape.length], long = Math.hypot(nx - x, ny - y);
    return p.sub(vec2(x, y)).dot(vec2((y - ny) / long, (nx - x) / long)); // distance to the edge, positive inside
  }).reduce((a, b) => min(a, b)).toVar();
  const [[left, right], [low, high]] = [0, 1].map((k) => shape.map((q) => q[k])).map((v) => [Math.min(...v), Math.max(...v)]);
  const away = p.sub(vec2((left + right) / 2, (low + high) / 2)).div(vec2((right - left) / 2, (high - low) / 2)).length(); // 0 at the middle, 1 on the ellipse
  const heart = verre ? smoothstep(1, 0.15, away) : smoothstep(0.003, fade, depth); // round in glass: the distance to the edge would draw a crease
  return { inside: smoothstep(0, 0.003, depth).mul(step(back, positionGeometry.z)).toVar(), shade: mix(color(rim), color(core), heart).toVar() };
}
