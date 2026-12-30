// The coat of a bee. Her fur and her bands are told apart by their saturation in the one picture of the model, then dyed on the graphics card: every coat is the same shader, with other uniforms.
import { Color, MeshStandardNodeMaterial, Vector4, type MeshStandardMaterial } from 'three/webgpu';
import { abs, dot, length, materialColor, mix, positionGeometry, smoothstep, uniform, vec2, vec3, vec4 } from 'three/tsl';
import { MOTIFS, type Coat } from '../../../commun/towns.ts';

const FUR = 0.8, INK = 0.016; // what the painter gave to the most of each, linear: the red of the fur, the green of the bands

/** Her skin, in place of the material of the model. `dye`: puts a coat on, or back the painted one without it. */
export function createSkin({ map, roughness, metalness }: MeshStandardMaterial): { material: MeshStandardNodeMaterial; dye(coat?: Coat): void } {
  const fur = uniform(new Color()), bands = uniform(new Color()), mark = uniform(new Color()), motif = uniform(new Vector4()), dyed = uniform(0);
  const painted = materialColor.rgb, { x, y, z } = positionGeometry, side = abs(x); // in the rest pose, one metre tall
  const furry = smoothstep(0.1, 0.5, painted.r.sub(painted.b)); // a texel on an edge, or on a seam of the picture, has some of both
  // Her eyes and her mouth are as dark as her bands: nothing dark is dyed in front of her head.
  const face = smoothstep(0.165, 0.175, z).mul(smoothstep(0.6, 0.61, y)).mul(smoothstep(0.17, 0.16, side)).mul(smoothstep(0.84, 0.83, y));
  const marks = vec4(
    smoothstep(0.165, 0.16, length(positionGeometry.sub(vec3(0, 0.097, -0.2607)))), // the tip of her abdomen
    smoothstep(1, 0.96, length(vec2(x.div(0.15), y.sub(0.7).div(0.13)))).mul(smoothstep(0.1, 0.11, z)), // a mask on her face
    smoothstep(0.135, 0.13, y).mul(smoothstep(-0.03, -0.02, z)).max(smoothstep(0.085, 0.09, dot(vec3(side, y, z).sub(vec3(0.2027, 0.4034, 0.0371)), vec3(0.479, -0.785, 0.393))).mul(smoothstep(0.17, 0.18, side))), // socks, and gloves: along her forearm
    smoothstep(0.58, 0.585, y).mul(furry.oneMinus()), // a hood, up to her antennae
  );
  const on = dot(marks, motif), shade = painted.g.div(INK).pow(0.35).mul(0.9).max(0.6);
  const coat = mix(mix(mix(bands, mark, on).mul(shade), painted, face), mix(fur, mark, on).mul(painted.r.div(FUR).max(0.8)), furry);
  const material = Object.assign(new MeshStandardNodeMaterial({ map, roughness, metalness }), { colorNode: mix(painted, coat, dyed) });
  return {
    material,
    dye(coat) {
      dyed.value = Number(!!coat);
      if (!coat) return;
      fur.value.set(coat.fur); bands.value.set(coat.bands); mark.value.set(coat.mark ?? coat.fur);
      motif.value.fromArray(MOTIFS.map(name => Number(name === coat.motif)));
    },
  };
}
