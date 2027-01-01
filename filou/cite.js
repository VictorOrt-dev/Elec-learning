// La ville en relief : une île qui tourne, un quartier par quartier de leçons, et un chantier. Modelée en code, sans fichier à télécharger.
// Chaque leçon allume un morceau de son quartier. Tout l'immobile tient en quelques dessins : c'est ce qui la garde légère sur un téléphone.
import * as T from './three.module.min.js';
import { RoundedBoxGeometry } from './RoundedBoxGeometry.js';
import { lisse } from './modele.js';

const N = 9, PAS = Math.PI * 2 / N, R = 5.35, ENTRE = .105, LECONS = 40, VEILLE = 40, PHARE = 41, LAMPE = 42, LOTS = LAMPE + LECONS; // lots : ce qui s'allume ensemble. 0 à 39 une leçon, puis les veilleuses, le phare, et les 40 ampoules de la guirlande
const CHAUD = 0xFFC765, AMBRE = 0xFFB020, NUIT = 0x2B3355, GRIS = 0x8C95AB, CLAIR = 0xDDE3EF, VERTS = [0x3FA08A, 0x4FB59A, 0x2F8576];
const HAUTEURS = [2.3, 2.1, 2.1, 1.7, 3.1, 2.4, 2.2, 3.7, 3]; // jusqu'où le regard doit monter, quartier par quartier

const teinte = new T.Color(), v = new T.Vector3(), n3 = new T.Matrix3();
const sac = () => ({ position: [], normal: [], color: [], lot: [], lustre: [] });
const METAL = [.34, .35], LUSTRES = { 0xC6CCDA: METAL, 0x8C95AB: METAL, 0xC9CEDA: [.22, .6], 0xAEB8CC: [.34, .6], 0xE9ECF3: [.25, .1], 0x3E8BD0: [.06, .35], 0xBFE0FF: [.08, .2], 0x141A36: [.12, .3], 0x1A2040: [.12, .3], 0xE5484D: [.28, 0], 0xFF6F5C: [.25, .1], 0x5CA6FF: [.25, .1], 0xFFC93C: [.3, .1], 0x2C3350: [.5, .1], 0xE0705A: [.55, 0], 0x3F7F78: [.95, 0], 0x4A8A6C: [.95, 0], 0x3E8A6E: [.95, 0], 0x3FA08A: [.9, 0], 0x4FB59A: [.9, 0], 0x2F8576: [.9, 0] }; // ce qui brille : métal, eau, vitres, carrosseries ; le reste est mat
function verser(s, geo, hex, lot, m, ombre) { // ajoute une pièce à un dessin commun ; ombre : plus sombre au ras du sol, comme une vraie maquette
  const g = geo.index ? geo.toNonIndexed() : geo, p = g.attributes.position, n = g.attributes.normal; teinte.setHex(hex); n3.getNormalMatrix(m);
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i).applyMatrix4(m); const f = ombre ? .5 + .5 * lisse(-.1, .9, v.y) : 1; s.position.push(v.x, v.y, v.z); s.color.push(teinte.r * f, teinte.g * f, teinte.b * f); s.lot.push(lot); s.lustre.push(...(LUSTRES[hex] ?? [.72, 0]));
    v.fromBufferAttribute(n, i).applyMatrix3(n3).normalize(); s.normal.push(v.x, v.y, v.z);
  }
}
const geometrie = s => { const b = new T.BufferGeometry(); for (const k in s) b.setAttribute(k, new T.Float32BufferAttribute(s[k], { lot: 1, phase: 1, taille: 1, lustre: 2 }[k] ?? 3)); return b; };

export function creerCite() {
  const ile = new T.Group(), U = { u: { value: new Float32Array(LOTS) }, q: { value: new Float32Array(N + 1) }, t: { value: 0 }, px: { value: 400 }, fin: { value: 0 }, relief: { value: null }, ile: { value: new T.Matrix4() }, aube: { value: 0 }, creuse: { value: true } }, mobiles = [];
  /* Trois matières. La pierre : un quartier éteint est bleu et sombre, il prend ses couleurs à mesure. Le lumineux : une fenêtre ou une lampe. Les lueurs : autour des lampes, et la vapeur. */
  const pierre = new T.MeshStandardMaterial({ vertexColors: true, roughness: .72 });
  pierre.onBeforeCompile = s => {
    Object.assign(s.uniforms, { q: U.q, relief: U.relief, ile: U.ile, aube: U.aube, creuse: U.creuse });
    s.vertexShader = 'attribute float lot; attribute vec2 lustre; uniform float q[10]; uniform mat4 ile; varying float vQ; varying vec2 vL; varying vec3 vP, vN;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n vQ = q[int(lot + .5)]; vL = lustre; mat4 m = ile * modelMatrix; vP = (m * vec4(position, 1.)).xyz; vN = mat3(m) * normal;');
    s.fragmentShader = `varying float vQ; varying vec2 vL; varying vec3 vP, vN; uniform sampler2D relief; uniform float aube; uniform bool creuse;
float creux() { // préparé une fois : rouge, le ciel que voit ce point ; vert, sa hauteur. Ici, une seule lecture
  vec3 n = normalize(vN); float mur = 1. - abs(n.y); vec2 c = textureLod(relief, vec2(vP.x + n.x * .15, -vP.z - n.z * .15) / 12.4 + .5, mur * 3.).rg; float dessus = vP.y - c.g * 4.5;
  return mix(mix(c.r, 1., mur * smoothstep(-.02, .5, dessus)) * (1. - mur * .22 * exp(-max(0., dessus) * 7.)), .62, smoothstep(.04, .16, -dessus));
}
` + s.fragmentShader
      .replace('#include <color_fragment>', '#include <color_fragment>\n diffuseColor.rgb = diffuseColor.rgb * mix(vec3(.2, .26, .46), vec3(.74, .68, .74), vQ) + vec3(.003, .006, .018) * (1. - vQ); if (creuse) diffuseColor.rgb *= mix(vec3(.3, .28, .4), vec3(1.), creux());')
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = vL.x;').replace('#include <metalnessmap_fragment>', 'float metalnessFactor = vL.y;')
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n totalEmissiveRadiance += diffuseColor.rgb * vec3(1., .74, .42) * vQ * .16;')
      .replace('#include <tonemapping_fragment>', `{ vec3 k = gl_FragColor.rgb; float l = dot(k, vec3(.2126, .7152, .0722)); // nuit froide, aube chaude ; les ombres tirent vers le bleu, puis vers le prune
  k *= mix(mix(vec3(.86, .95, 1.1), vec3(1.16, .98, 1.02), aube), mix(vec3(1., 1.02, 1.04), vec3(1.42, 1.16, .88), aube), smoothstep(.01, .35, l)); gl_FragColor.rgb = max(vec3(0.), mix(vec3(l), k, .96)); }\n#include <tonemapping_fragment>`);
  };
  const lumineux = new T.ShaderMaterial({ uniforms: U, side: T.DoubleSide, vertexShader: `attribute vec3 color; attribute float lot; uniform float u[${LOTS}]; varying vec3 c; void main() { c = mix(vec3(.02, .028, .075) + color * .02, color, u[int(lot + .5)]) * (.74 + .26 * abs(normalize(normalMatrix * normal).z)); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`, fragmentShader: 'varying vec3 c; void main() { gl_FragColor = vec4(c, 1.);\n#include <colorspace_fragment>\n}' });
  const lueur = new T.ShaderMaterial({ uniforms: U, transparent: true, depthWrite: false, blending: T.AdditiveBlending, premultipliedAlpha: true, vertexShader: `attribute vec3 color; attribute vec3 va; attribute float lot; attribute float phase; attribute float taille; uniform float u[${LOTS}]; uniform float t; uniform float px; varying vec3 c;
void main() { float bouge = step(.001, dot(va, va)), f = fract(t * .22 + phase); c = color * u[int(lot + .5)] * mix(1., sin(f * 3.1416), bouge); gl_Position = projectionMatrix * modelViewMatrix * vec4(position + va * f * bouge, 1.); gl_PointSize = taille * (1. + f * bouge) * px / gl_Position.w; }`, fragmentShader: 'varying vec3 c; void main() { float d = max(0., 1. - length(gl_PointCoord - .5) * 2.); gl_FragColor = vec4(c * d * d, 0.); }' });
  const flaque = new T.ShaderMaterial({ uniforms: U, transparent: true, depthWrite: false, blending: T.AdditiveBlending, premultipliedAlpha: true, vertexShader: `attribute vec3 color; attribute float lot; uniform float u[${LOTS}]; varying vec3 c; varying vec2 p; void main() { c = color * u[int(lot + .5)]; p = normal.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`, fragmentShader: 'varying vec3 c; varying vec2 p; void main() { float d = max(0., 1. - length(p)); gl_FragColor = vec4(c * d * d, 0.); }' });

  const fixe = sac(), lum = sac(), lueurs = { position: [], color: [], va: [], lot: [], phase: [], taille: [] }, flaques = sac();
  let base = new T.Matrix4(), k = N, dur = fixe, clair = lum; // où l'on pose : repère du quartier, son numéro, et les deux dessins en cours
  const ici = (x, y, z, { rx = 0, ry = 0, rz = 0 } = {}) => base.clone().multiply(new T.Matrix4().makeRotationFromEuler(new T.Euler(rx, ry, rz, 'YXZ')).setPosition(x, y, z));
  const g = (geo, c, x, y, z, o = {}) => verser(dur, geo, c, k, ici(x, y, z, o), !o.plat);
  const b = (l, h, p, c, x, y, z, o = {}) => g(new RoundedBoxGeometry(l, h, p, o.n ?? 1, Math.min(o.r ?? .035, l / 2.1, h / 2.1, p / 2.1)), c, x, y + h / 2, z, o);
  const c = (r1, r2, h, col, x, y, z, o = {}) => g(new T.CylinderGeometry(r1, r2, h, o.n ?? 20), col, x, y + (o.rx || o.rz ? 0 : h / 2), z, o);
  const toit = (l, p, h, col, x, y, z, o = {}) => { const f = new T.Shape([[-l / 2, 0], [0, h], [l / 2, 0]].map(a => new T.Vector2(...a))); g(new T.ExtrudeGeometry(f, { depth: p, bevelEnabled: true, bevelSize: .025, bevelThickness: .025, bevelSegments: 1 }).translate(0, 0, -p / 2), col, x, y, z, { ...o, plat: 1 }); };
  const lot = i => i < 0 ? VEILLE : k * 5 + i;
  const f = (i, l, h, x, y, z, o = {}) => verser(clair, new T.PlaneGeometry(l, h), o.c ?? CHAUD, lot(i), ici(x, y, z, o));
  const s = (i, r, x, y, z, col = CHAUD) => verser(clair, new T.SphereGeometry(r, 14, 10), col, lot(i), ici(x, y, z));
  const h = (i, taille, x, y, z, col = AMBRE, force = .55, va = [0, 0, 0], phase = 0) => { v.set(x, y, z).applyMatrix4(base); teinte.setHex(col).multiplyScalar(force); lueurs.position.push(v.x, v.y, v.z); lueurs.color.push(teinte.r, teinte.g, teinte.b); v.set(...va).transformDirection(base).multiplyScalar(Math.hypot(...va)); lueurs.va.push(v.x || 0, v.y || 0, v.z || 0); lueurs.lot.push(lot(i)); lueurs.phase.push(phase); lueurs.taille.push(taille); };
  const pool = (i, r, x, z, col = AMBRE, force = .5) => { const m = ici(x, .018, z, { rx: -Math.PI / 2 }), coins = [[-1, -1], [1, -1], [1, 1], [-1, -1], [1, 1], [-1, 1]]; teinte.setHex(col).multiplyScalar(force); for (const [a, d] of coins) { v.set(a * r, d * r, 0).applyMatrix4(m); flaques.position.push(v.x, v.y, v.z); flaques.normal.push(a, d, 0); flaques.color.push(teinte.r, teinte.g, teinte.b); flaques.lot.push(lot(i)); } };
  const mobile = (x, y, z, dessin, anime, o) => { // une pièce qui bouge : son dessin à elle, autour de son propre point
    const avant = [base, dur, clair], dehors = new T.Group(), dedans = new T.Group(); dehors.applyMatrix4(ici(x, y, z, o)); dehors.add(dedans); ile.add(dehors); base = new T.Matrix4(); dur = sac(); clair = sac(); dessin();
    if (dur.lot.length) dedans.add(new T.Mesh(geometrie(dur), pierre)); if (clair.lot.length) dedans.add(new T.Mesh(geometrie(clair), lumineux)); [base, dur, clair] = avant; const K = k; mobiles.push((t, dt) => anime(dedans, U.q.value[K], t, dt));
  };
  const arbre = (x, z, e = 1, i = 0) => { c(.03 * e, .045 * e, .2 * e, 0x7A5548, x, 0, z, { n: 8 }); g(i % 2 ? new T.ConeGeometry(.2 * e, .55 * e, 12) : new T.IcosahedronGeometry(.2 * e, 1), VERTS[i % 3], x, (i % 2 ? .44 : .36) * e, z, { plat: 1 }); };
  const reverbere = (i, x, z, sens = 1) => { c(.018, .028, .82, NUIT, x, 0, z, { n: 8 }); b(.2, .022, .022, NUIT, x + sens * .09, .81, z); s(i, .05, x + sens * .18, .78, z); h(i, 1.1, x + sens * .18, .76, z); pool(i, .62, x + sens * .18, z); };
  const fenetres = (i, cols, ligs, l, ht, x, y, z, dx, dy, o = {}) => { for (let a = 0; a < cols; a++) for (let d = 0; d < ligs; d++) { const q = (a - (cols - 1) / 2) * dx, r = o.ry ?? 0; f(i, l, ht, x + q * Math.cos(r), y + d * dy, z - q * Math.sin(r), o); } };

  /* ---------- L'île ---------- */
  c(6, 5.75, .34, 0x46548A, 0, -.36, 0, { n: 72, plat: 1 }); g(new T.CylinderGeometry(5.7, 2.3, 2.3, 13), 0x2F3A66, 0, -1.5, 0, { plat: 1 }); g(new T.CylinderGeometry(2.5, .7, 1.4, 9), 0x283158, .4, -3.2, .2, { plat: 1 });
  for (k = 0; k < N; k++) { g(new T.RingGeometry(1.5, 4.32, 14, 1, -Math.PI / 2 + k * PAS - PAS / 2, PAS), [0x3F7F78, 0x4A8A6C, 0x47648F, 0x53688C, 0x3F7F78, 0x4D5C86, 0x3E8A6E, 0x47648F, 0x6B6152][k], 0, 0, 0, { rx: -Math.PI / 2, plat: 1 }); g(new T.RingGeometry(4.32, 4.98, 14, 1, -Math.PI / 2 + k * PAS - PAS / 2, PAS), 0x2C3350, 0, .002, 0, { rx: -Math.PI / 2, plat: 1 }); g(new T.RingGeometry(4.98, 5.98, 14, 1, -Math.PI / 2 + k * PAS - PAS / 2, PAS), 0x5A6797, 0, .004, 0, { rx: -Math.PI / 2, plat: 1 }); for (let i = 0; i < 4; i++) { const a = (k + (i - 1.5) / 4) * PAS; g(new T.PlaneGeometry(.26, .035), 0xC9CFEA, Math.sin(a) * 4.65, .008, Math.cos(a) * 4.65, { rx: -Math.PI / 2, ry: a, plat: 1 }); } }

  const quartier = (n, dessin) => { k = n; base = new T.Matrix4().makeRotationY(n * PAS).multiply(new T.Matrix4().makeTranslation(0, 0, 3.3)); dessin(); };
  /* ---------- 0. La rue : lampe, oiseau, ascenseur, corps, guirlande ---------- */
  quartier(0, () => {
    b(.82, .72, .72, 0xF0D9B5, -.78, 0, .1); toit(.96, .84, .42, 0xE0705A, -.78, .72, .1); b(.13, .36, .13, 0x8A5560, -.5, .84, -.05); b(.2, .36, .04, 0x8A4A50, -1, 0, .46); f(3, .3, .3, -.62, .3, .465); f(3, .16, .16, -.78, .9, .55); f(3, .22, .24, -1, .55, .465);
    b(.92, 1.9, .8, 0x7C8AD6, .12, 0, -.12); b(1, .08, .88, NUIT, .12, 1.9, -.12); b(.42, .26, .4, 0x5E6FB8, .12, 1.98, -.2); fenetres(2, 2, 4, .17, .22, .0, .52, .285, .24, .38); b(.2, 1.72, .05, 0x1A2040, .42, .06, .28); f(2, .13, .22, .42, 1.42, .312, { c: 0xFFE3A8 }); b(.5, .05, .2, 0xE0705A, .0, .36, .36);
    b(.7, .58, .66, 0xA9D3C6, 1.02, 0, .12); toit(.84, .78, .36, 0x5C7FC4, 1.02, .58, .12); f(4, .22, .24, .87, .32, .455); f(4, .22, .24, 1.17, .32, .455);
    for (const x of [-1.34, 1.42]) { c(.025, .035, 2.1, 0x7A5548, x, 0, .62, { n: 8 }); b(.03, .03, .34, 0x7A5548, x, 1.94, .62); for (const z of [-.1, .1]) c(.016, .016, .05, 0x8FD6C1, x, 1.97, .62 + z, { n: 6 }); }
    for (const z of [-.1, .1]) g(new T.TubeGeometry(new T.QuadraticBezierCurve3(new T.Vector3(-1.34, 2.02, .62 + z), new T.Vector3(.04, 1.86, .62 + z), new T.Vector3(1.42, 2.02, .62 + z)), 18, .008, 4), 0x11152A, 0, 0, 0, { plat: 1 });
    g(new T.SphereGeometry(.075, 12, 9).scale(1.25, 1, .9), 0xFF7F5C, -.66, 2.04, .52, { plat: 1 }); /* posé sur un seul des deux fils, et on le voit */ g(new T.ConeGeometry(.02, .06, 8), AMBRE, -.54, 2.06, .52, { rz: -Math.PI / 2, plat: 1 }); s(1, .05, -1.34, 1.24, .7); h(1, 1.3, -1.34, 1.22, .72); pool(1, .7, -1.3, .8); s(1, .05, 1.42, 1.24, .7); h(1, 1.3, 1.42, 1.22, .72); pool(1, .7, 1.4, .8);
    g(new T.TubeGeometry(new T.QuadraticBezierCurve3(new T.Vector3(-.42, 1.0, .5), new T.Vector3(.22, .66, .5), new T.Vector3(.86, 1.0, .5)), 16, .007, 4), 0x11152A, 0, 0, 0, { plat: 1 });
    for (let i = 0; i < 9; i++) { const x = -.36 + i * .145, y = .96 - Math.sin(i / 8 * Math.PI) * .16; s(4, .032, x, y, .5, [0xFFC765, 0xFF8A6B, 0x8FD6C1, 0x7FB6FF][i % 4]); } h(4, 1.5, .2, .84, .55, AMBRE, .35);
    reverbere(0, -.34, .84); reverbere(0, .8, .84, -1);
  });
  /* ---------- 1. La maison : piles, compteur, grille-pain, multiprise, gardien ---------- */
  quartier(1, () => {
    b(1.7, .98, 1, 0xF3BFA6, -.12, 0, -.1, { n: 2 }); toit(1.94, 1.16, .74, 0xC75C55, -.12, .98, -.1); b(.18, .5, .18, 0x8A5560, .36, 1.34, -.3); b(1.78, .05, 1.06, 0xFFF1DC, -.12, .5, -.1);
    b(.24, .42, .05, 0x3E5FA8, -.12, 0, .41); b(.4, .05, .16, 0xFFF1DC, -.12, .46, .46);
    for (const [i, x, y] of [[0, -.66, .26], [1, .42, .26], [2, -.66, .76], [3, .42, .76]]) { b(.4, .34, .03, 0xFFF1DC, x, y - .17, .395); f(i, .33, .27, x, y, .414); b(.02, .27, .012, 0xFFF1DC, x, y - .135, .414); h(i, 1.1, x, y, .5, AMBRE, .3); pool(i, .5, x, .72, AMBRE, .3); }
    g(new T.CylinderGeometry(.17, .17, .04, 20), 0xFFF1DC, -.12, 1.26, .49, { rx: Math.PI / 2, plat: 1 }); verser(clair, new T.CircleGeometry(.13, 18), CHAUD, lot(4), ici(-.12, 1.26, .516)); h(4, 1, -.12, 1.26, .6, AMBRE, .4);
    b(.62, .5, .7, 0xE3A58F, 1.02, 0, .0); b(.72, .07, .8, 0x8A4A50, 1.02, .5, .0); b(.46, .36, .03, 0xFFF1DC, 1.02, .02, .36); for (let i = 1; i < 4; i++) b(.44, .012, .012, 0xC9B7A0, 1.02, .02 + i * .09, .378);
    for (let i = 0; i < 9; i++) if (i !== 4) b(.04, .2, .03, 0xFFF1DC, -1.28 + i * .29, 0, .94, { r: .01 }); b(1.02, .03, .02, 0xFFF1DC, -.77, .11, .94); b(1.02, .03, .02, 0xFFF1DC, .54, .11, .94); arbre(-1.2, .5, 1.15, 0); arbre(-1.12, -.55, 1.5, 1); arbre(1.3, .72, .7, 2);
    mobile(.36, 1.84, -.3, () => {}, () => {}); for (let i = 0; i < 4; i++) h(4, .32, .36, 1.9, -.3, 0xAEC4FF, .2, [.18, .7, 0], i / 4);
  });
  /* ---------- 2. Le tableau électrique, grand comme un immeuble : chaque leçon remonte une manette ---------- */
  quartier(2, () => {
    b(2.5, .14, 1.1, 0x5C6A98, 0, 0, 0); b(2.3, 1.66, .56, 0xDDE3EF, 0, .14, -.1, { n: 2, r: .07 }); b(2.06, .98, .04, 0x39456F, 0, .46, .19); b(.9, .14, .03, 0xAEB8CC, 0, 1.58, .19); b(.5, .05, .02, 0x39456F, 0, 1.625, .2); for (const x of [-.8, .8]) { c(.07, .07, .5, 0x8C95AB, x, 1.78, -.1); c(.1, .1, .05, 0x5C667E, x, 1.78, -.1); }
    for (let i = 0; i < 5; i++) { const x = (i - 2) * .38; b(.33, .76, .12, 0xF4F6FB, x, .57, .24); b(.16, .34, .03, 0x232B4A, x, .8, .3); f(i, .2, .07, x, .68, .304); h(i, .7, x, .68, .36, AMBRE, .4); h(i, 1, x, .95, .4, AMBRE, .22); mobile(x, .97, .31, () => b(.12, .15, .13, 0xFF9F3A, 0, -.075, .05), m => { const e = Math.min(1, U.u.value[2 * 5 + i]); m.rotation.x = .62 - 1.24 * e; m.position.y = -.07 + .14 * e; }); pool(i, .5, x, .72, AMBRE, .3); }
    b(.22, .36, .04, 0x8A95B5, -.95, .14, .2); arbre(-1.42, .5, .9, 0); arbre(1.42, .55, 1, 1); reverbere(-1, 1.3, .86, -1);
  });
  /* ---------- 3. L'atelier : aimant, moteur, dynamo, chargeur, trottinette ---------- */
  quartier(3, () => {
    b(2.1, .78, 1.2, 0xC98B6B, 0, 0, -.12, { n: 2 }); for (let i = 0; i < 3; i++) { const t = new T.Shape([[-.35, 0], [.35, 0], [.35, .4]].map(a => new T.Vector2(...a))), x = (i - 1) * .7; g(new T.ExtrudeGeometry(t, { depth: 1.2, bevelEnabled: false }), 0x6E4B5E, x, .78, -.72, { plat: 1 }); f(i, 1.02, .3, x + .358, .97, -.12, { ry: Math.PI / 2, c: 0xFFD98A }); }
    b(.56, .56, .04, 0x8A4A50, 0, 0, .5); for (let i = 1; i < 4; i++) b(.52, .015, .015, 0x5E3340, 0, i * .14, .522); f(3, .34, .26, -.72, .38, .49); f(4, .34, .26, .72, .38, .49); h(3, 1.1, -.72, .38, .56); h(4, 1.1, .72, .38, .56); pool(3, .6, -.72, .8); pool(4, .6, .72, .8); pool(1, .6, 0, .85);
    g(new T.TorusGeometry(.2, .075, 10, 20, Math.PI), 0xE5484D, -.72, 1.48, .3, { plat: 1 }); for (const x of [-.92, -.52]) { c(.075, .075, .2, 0xE5484D, x, 1.28, .3, { n: 12, plat: 1 }); c(.078, .078, .1, 0xE9ECF3, x, 1.19, .3, { n: 12, plat: 1 }); } b(.5, .05, .2, 0x5E3340, -.72, 1.14, .3); h(0, 1, -.72, 1.25, .45, 0xFF8A6B, .5);
    c(.03, .045, 1.25, 0xC6CCDA, 1.24, 0, .3, { n: 10 }); mobile(1.24, 1.3, .36, () => { g(new T.SphereGeometry(.06, 12, 9), AMBRE, 0, 0, 0, { plat: 1 }); for (let i = 0; i < 3; i++) g(new T.BoxGeometry(.07, .42, .02).translate(0, .25, 0), 0xF4F6FB, 0, 0, 0, { rz: i * Math.PI * 2 / 3, plat: 1 }); }, (m, q, t, dt) => { m.rotation.z -= dt * 3.4 * U.u.value[3 * 5 + 2]; });
    mobile(.0, .98, .56, () => { g(new T.CylinderGeometry(.17, .17, .06, 24), AMBRE, 0, 0, 0, { rx: Math.PI / 2, plat: 1 }); for (let i = 0; i < 8; i++) g(new T.BoxGeometry(.07, .46, .05), AMBRE, 0, 0, 0, { rz: i * Math.PI / 8, plat: 1 }); g(new T.CylinderGeometry(.06, .06, .08, 14), 0x5E3340, 0, 0, 0, { rx: Math.PI / 2, plat: 1 }); }, (m, q, t, dt) => { m.rotation.z += dt * 1.8 * U.u.value[3 * 5 + 1]; });
    b(.34, .03, .1, 0x3E8BFF, .98, .07, .86); c(.012, .012, .34, CLAIR, .83, .09, .86, { n: 6 }); b(.02, .02, .16, NUIT, .83, .42, .86); for (const x of [.84, 1.12]) c(.045, .045, .03, NUIT, x, .05, .86, { rx: Math.PI / 2, n: 12 }); arbre(-1.35, .5, 1, 0); arbre(-1.3, -.5, 1.3, 1);
  });
  /* ---------- 4. L'immeuble : un étage par leçon, et sa cabine dehors ---------- */
  quartier(4, () => {
    b(1.5, 2.72, .95, 0x6F82C8, -.18, 0, -.1, { n: 2 }); b(1.6, .1, 1.05, NUIT, -.18, 2.72, -.1); c(.19, .19, .3, 0xB77B55, -.5, 2.82, -.15); g(new T.ConeGeometry(.23, .16, 18), 0x8A5560, -.5, 3.2, -.15, { plat: 1 }); c(.012, .018, .6, GRIS, .2, 2.82, -.2, { n: 6 }); s(-1, .03, .2, 3.43, -.2, 0xFF6B61);
    for (let i = 0; i < 5; i++) { const y = .3 + i * .52; if (i) { fenetres(i, 3, 1, .27, .3, -.18, y, .382, .45, 0); b(1.42, .035, .16, 0xAEB9E6, -.18, y - .24, .44); b(1.42, .1, .014, 0x8E9BD6, -.18, y - .21, .515, { r: .006 }); } else { b(.6, .46, .03, 0xC6CCDA, -.56, .02, .38); for (let j = 1; j < 4; j++) b(.58, .014, .012, 0x8C95AB, -.56, .02 + j * .11, .398); f(0, .3, .36, .1, .24, .382); f(0, .6, .05, -.56, .53, .4); } h(i, 1.3, -.18, y, .6, AMBRE, .28); }
    pool(0, .8, -.1, .8); b(.34, 2.9, .34, 0x252E55, .82, 0, .1); for (const x of [.67, .97]) b(.03, 2.9, .03, 0xAEB9E6, x, 0, .285); b(.42, .12, .42, NUIT, .82, 2.9, .1);
    mobile(.82, .1, .29, () => { b(.22, .34, .08, 0xFFE3A8, 0, 0, 0); f(4, .18, .28, 0, .17, .043, { c: 0xFFF0C8 }); }, (m, q, t) => { m.position.y = lisse(.15, .85, Math.sin(t * .45) * .5 + .5) * 2.4 * lisse(.9, 1, q); });
    for (const x of [1.16, 1.42]) b(.05, .4, .05, 0xAEB9E6, x, 0, .62); b(.22, .24, .02, GRIS, 1.29, .06, .62); arbre(-1.3, .5, 1.2, 0); arbre(-1.28, -.4, 1.5, 1); reverbere(0, 1.3, .86, -1);
  });
  /* ---------- 5. L'usine : tri, bouton rouge, rideau, cadenas, arrêt ---------- */
  quartier(5, () => {
    b(1.9, .92, 1.1, 0x7E8BB0, -.1, 0, -.15, { n: 2 }); b(2, .09, 1.2, NUIT, -.1, .92, -.15); b(.7, .5, .8, 0x6A769C, -.62, 1, -.2); fenetres(3, 2, 1, .2, .2, -.62, 1.28, .205, .3, 0); fenetres(0, 4, 1, .28, .2, -.1, .68, .405, .42, 0); h(0, 1.8, -.1, .68, .5, AMBRE, .28); h(3, 1, -.62, 1.28, .3, AMBRE, .3);
    for (const [x, z] of [[.34, -.3], [.72, -.3]]) { c(.1, .14, 1.35, 0xE3D3C4, x, .92, z); for (const y of [1.75, 2.05]) c(.113 - (y - 1.75) * .02, .117 - (y - 1.75) * .02, .1, 0xE5484D, x, y, z); for (let i = 0; i < 5; i++) h(4, .5, x, 2.35, z, 0xAEC4FF, .2, [.35, .95, -.1], i / 5 + x); }
    b(.54, .5, .03, 0x3A4573, .5, 0, .41); for (let i = 1; i < 5; i++) b(.5, .012, .012, 0x232B4A, .5, i * .09, .43); f(2, .5, .05, .5, .55, .415, { c: 0x8FF0C0 }); h(2, .9, .5, .5, .5, 0x3BE08A, .3); pool(2, .55, .5, .72, 0x3BE08A, .3);
    b(1.1, .1, .22, 0x232B4A, -.5, .12, .72); for (const x of [-.96, -.5, -.04]) b(.04, .13, .18, GRIS, x, 0, .72); for (let i = 0; i < 3; i++) mobile(-1, .22, .72, () => b(.15, .14, .15, [0xFFB020, 0x8FD6C1, 0xFF8A6B][i], 0, 0, 0), (m, q, t) => { const a = (t * .16 * lisse(.9, 1, q) + i / 3) % 1; m.position.x = a * .95; m.scale.setScalar(lisse(0, .08, a) * (1 - lisse(.92, 1, a)) || .001); });
    b(.26, .3, .16, 0xFFC93C, 1.12, .36, .5); b(.05, .36, .05, GRIS, 1.12, 0, .5); verser(clair, new T.SphereGeometry(.09, 16, 10), 0xFF4A42, VEILLE, ici(1.12, .53, .59)); h(1, .8, 1.12, .53, .7, 0xFF4A42, .5); c(.2, .2, .6, 0xAEB8CC, 1.22, 0, -.4); g(new T.SphereGeometry(.2, 16, 8), 0xAEB8CC, 1.22, .6, -.4, { plat: 1 }); s(4, .05, -.62, 1.56, .1, 0x6FF0AE); h(4, .9, -.62, 1.56, .15, 0x3BE08A, .5); arbre(-1.36, .55, .9, 1); reverbere(-1, -1.3, .9);
  });
  /* ---------- 6. Le grand réseau : barrage, pylône, boîte, équilibre, tempête ---------- */
  quartier(6, () => {
    g(new T.IcosahedronGeometry(.72, 0), 0x5F6C93, -1.2, .1, -.62); g(new T.IcosahedronGeometry(.8, 0), 0x56628A, .95, .1, -.75); g(new T.IcosahedronGeometry(.5, 0), 0x6A78A2, -1.42, .05, -.05); const arc = (r0, r1, ht) => { const a = -Math.PI / 2; return new T.ExtrudeGeometry(new T.Shape().absarc(0, 0, r1, a - .66, a + .66, false).absarc(0, 0, r0, a + .66, a - .66, true), { depth: ht, bevelEnabled: false, curveSegments: 20 }).rotateX(-Math.PI / 2); };
    g(arc(1.36, 1.52, 1.1), 0xC6CCD9, -.1, 0, -1.5); g(arc(1.32, 1.56, .08), 0x8F9BC0, -.1, 1.1, -1.5, { plat: 1 }); c(1.38, 1.44, .96, 0x4F7F74, -.1, 0, -1.5, { n: 36, plat: 1 }); c(1.3, 1.3, .98, 0x3E8BD0, -.1, 0, -1.5, { n: 36, plat: 1 });
    for (const x of [-.5, .0]) { b(.17, .86, .05, 0x39456F, x, .1, .03); for (let i = 0; i < 6; i++) h(0, .2, x, .9, .1, 0x9CCBFF, .8, [0, -.8, .12], i / 6 + x); } h(0, .8, -.25, .12, .3, 0x9CCBFF, .4); g(new T.CircleGeometry(.5, 24), 0x3E8BD0, -.25, .012, .3, { rx: -Math.PI / 2, plat: 1 }); mobile(-.33, .24, .2, () => { g(new T.TorusGeometry(.13, .018, 6, 20), 0xE0A060, 0, 0, 0, { plat: 1 }); for (let i = 0; i < 4; i++) g(new T.BoxGeometry(.36, .03, .09), 0xE0A060, 0, 0, 0, { rz: i * Math.PI / 4, plat: 1 }); }, (m, q, t, dt) => { m.rotation.z += dt * 2.4 * Math.min(1, U.u.value[6 * 5]); }); b(.5, .3, .3, 0xE3D3C4, -1, 0, .34); toit(.58, .36, .16, 0xC75C55, -1, .3, .34); fenetres(0, 2, 1, .12, .13, -1, .16, .495, .2, 0);
    const HAUTS = [.9, 1.12, 1.34], pylone = (x, z, e, i) => { for (const a of [-1, 1]) for (const d of [-1, 1]) g(new T.CylinderGeometry(.014, .018, 1.5 * e, 6), 0xC6CCDA, x + a * .09 * e, .75 * e, z + d * .09 * e, { rz: a * .11, rx: -d * .11 }); for (const y of HAUTS) { b(.72 * e, .026, .026, 0xC6CCDA, x, y * e, z); for (const a of [-.33, .33]) { c(.02, .02, .08, 0x8FD6C1, x + a * e, y * e - .08, z, { n: 6 }); } } for (const y of [.35, .7]) b(.24 * e, .018, .018, 0xC6CCDA, x, y * e, z); s(i, .035, x, 1.54 * e, z, 0xFF6B61); h(i, .8, x, 1.54 * e, z, 0xFF6B61, .6); };
    pylone(.62, .1, 1.1, 1); pylone(1.32, .5, .95, 4); for (const a of [-.33, .33]) for (const y of HAUTS) g(new T.TubeGeometry(new T.QuadraticBezierCurve3(new T.Vector3(.62 + a * 1.1, y * 1.1 - .08, .1), new T.Vector3(1 + a, y * .9, .3), new T.Vector3(1.32 + a * .95, y * .95 - .08, .5)), 10, .007, 4), 0x11152A, 0, 0, 0, { plat: 1 }); pool(1, .6, .62, .4, CHAUD, .4); pool(4, .5, 1.32, .8, CHAUD, .4);
    b(.34, .5, .28, 0x6F9E8C, .2, 0, .6); b(.4, .05, .34, 0x4A6E62, .2, .5, .6); verser(clair, new T.CircleGeometry(.1, 3), 0xFFC93C, VEILLE, ici(.2, .28, .745, { rz: Math.PI / 2 })); g(new T.ShapeGeometry(new T.Shape([[.012, .05], [-.028, -.008], [.002, -.008], [-.012, -.05], [.028, .008], [-.002, .008]].map(a => new T.Vector2(...a)))), 0x0D1020, .2, .27, .75, { plat: 1 }); s(2, .035, .2, .44, .77); h(2, .7, .2, .44, .8); pool(2, .45, .2, .95); // la boîte au coin de la rue
    b(.44, .34, .3, 0xDDE3EF, -.62, 0, .62); b(.5, .05, .36, NUIT, -.62, .34, .62); f(3, .32, .14, -.62, .2, .775, { c: 0x8FE3FF }); h(3, .8, -.62, .2, .82, 0x5CB8FF, .45); pool(3, .45, -.5, 1, 0x5CB8FF, .35); arbre(-1.3, .8, .7, 1);
  });
  /* ---------- 7. La tour de l'ascensoriste : la cabine monte, le contrepoids descend ---------- */
  quartier(7, () => {
    b(1.9, .16, 1.3, 0x5C6A98, 0, 0, -.05); b(1.3, 3, .95, 0x5F78C4, 0, .16, -.15, { n: 2 }); b(1.4, .1, 1.05, NUIT, 0, 3.16, -.15); b(.78, .34, .6, 0x8796D8, 0, 3.26, -.15); b(.86, .06, .68, NUIT, 0, 3.6, -.15); b(.6, 2.94, .05, 0x141A36, 0, .18, .33); for (const x of [-.3, .3]) b(.03, 2.94, .06, 0xAEB9E6, x, .18, .35);
    for (let i = 0; i < 5; i++) { const y = .5 + i * .58; for (const x of [-.48, .48]) for (const d of [-.12, .12]) f(i, .18, .15, x, y + d, .332); b(.58, .02, .03, 0x5364A6, 0, y + .28, .36); f(i, .05, .05, .24, y + .2, .362, { c: 0x6FF0AE }); h(i, 1.4, 0, y, .55, AMBRE, .26); } pool(0, .9, 0, .8);
    const course = (t, q) => lisse(.15, .85, Math.sin(t * .4) * .5 + .5) * lisse(.9, 1, q);
    mobile(-.06, .2, .4, () => { b(.26, .42, .1, 0xFFE3A8, 0, 0, 0); f(4, .22, .34, 0, .21, .053, { c: 0xFFF0C8 }); }, (m, q, t) => { m.position.y = course(t, q) * 2.3; }); mobile(.19, .2, .39, () => b(.1, .36, .07, 0xFF9F3A, 0, 0, 0), (m, q, t) => { m.position.y = 2.36 - course(t, q) * 2.3; });
    for (const [x, haut, sens] of [[-.06, 2.5, -1], [.19, .2, 1]]) mobile(x, 3.12, .37, () => { for (const e of [-.02, .02]) c(.006, .006, 1, GRIS, e, -1, 0, { n: 4 }); }, (m, q, t) => { m.scale.y = haut + sens * course(t, q) * 2.3; }); // les câbles : ce que l'un prend, l'autre le rend
    mobile(0, 3.43, .18, () => { g(new T.TorusGeometry(.13, .03, 8, 22), AMBRE, 0, 0, 0, { plat: 1 }); b(.24, .03, .03, AMBRE, 0, -.015, 0); b(.03, .24, .03, AMBRE, 0, -.12, 0); }, (m, q, t) => { m.rotation.z = -course(t, q) * 2.3 / .13; });
    b(.52, .26, .24, 0xFFC93C, 1.14, .06, .68); b(.16, .16, .22, 0x232B4A, 1.33, .15, .68); for (const x of [.98, 1.3]) c(.055, .055, .26, NUIT, x, .06, .68, { rx: Math.PI / 2, n: 12 }); b(.44, .025, .1, 0xC6CCDA, 1.1, .34, .68); arbre(-1.25, -.4, 1.4, 1); reverbere(-1, -1.02, .86);
  });
  /* ---------- 8. Un autre métier : en chantier ---------- */
  quartier(8, () => {
    for (let e = 0; e < 3; e++) { b(1.3, .06, .9, 0xB9A88E, -.35, e * .5, -.1); if (e < 2) for (const x of [-.9, -.35, .2]) for (const z of [-.45, .25]) b(.07, .46, .07, 0xA8977E, x, .06 + e * .5, z); } for (const x of [-.9, -.35, .2]) for (const z of [-.45, .25]) c(.01, .01, .28, 0xC75C55, x, 1.06, z, { n: 5 });
    b(.11, 2.5, .11, AMBRE, .82, 0, -.35); b(.3, .1, .3, 0x6B6152, .82, 0, -.35); mobile(.82, 2.5, -.35, () => { b(2, .07, .07, AMBRE, -.55, 0, 0); b(.26, .2, .2, 0x6B6152, .5, -.06, 0); b(.16, .2, .14, CLAIR, 0, .0, .1); b(.01, .7, .01, GRIS, -1.2, -.7, 0); b(.3, .05, .1, 0xC75C55, -1.2, -.74, 0); s(-1, .04, -1.52, .1, 0, 0xFF6B61); }, (m, q, t) => { m.rotation.y = Math.sin(t * .12) * .7 - .2; });
    for (let i = 0; i < 6; i++) { b(.34, .2, .03, i % 2 ? 0xF4F6FB : 0xE5484D, -1.05 + i * .42, .08, .84); b(.03, .12, .03, GRIS, -1.2 + i * .42, 0, .84); } for (const x of [-1.1, .1, 1.2]) { s(-1, .035, x, .33, .84, 0xFF9F3A); h(-1, .6, x, .33, .84, 0xFF9F3A, .45); } g(new T.ConeGeometry(.3, .3, 9), 0xA08C6C, .6, .15, .45); reverbere(-1, 1.25, .6, -1);
  });

  /* ---------- Le phare : au milieu, une ampoule géante qui grandit en lumière avec toi ---------- */
  k = N; base = new T.Matrix4(); g(new T.ConeGeometry(1.9, .7, 24), 0x3E8A6E, 0, .2, 0, { plat: 1 }); c(.2, .32, 1.5, 0x8796D8, 0, .3, 0, { n: 24 }); for (const y of [.8, 1.25]) c(.345 - y * .08, .355 - y * .08, .15, 0xFF7F5C, 0, y, 0, { n: 24 }); c(.42, .3, .14, NUIT, 0, 1.8, 0, { n: 24 }); for (let i = 0; i < 3; i++) g(new T.TorusGeometry(.27, .04, 8, 22), 0xC9CEDA, 0, 2.02 + i * .1, 0, { rx: Math.PI / 2, plat: 1 });
  const galbe = new T.SplineCurve([[.001, 1.12], [.24, 1.08], [.48, .88], [.6, .55], [.52, .26], [.34, .02], [.27, -.1]].map(a => new T.Vector2(...a))).getPoints(18); verser(lum, new T.LatheGeometry(galbe.map(p => new T.Vector2(Math.max(.001, p.x), p.y)), 24), 0xFFE9B0, PHARE, ici(0, 2.3, 0)); { const l = lueurs; l.position.push(0, 2.85, 0); teinte.setHex(AMBRE).multiplyScalar(.8); l.color.push(teinte.r, teinte.g, teinte.b); l.va.push(0, 0, 0); l.lot.push(PHARE); l.phase.push(0); l.taille.push(5.5); }
  for (let i = 0; i < 14; i++) { const a = i * 2.399, d = 1.1 + i % 3 * .3; arbre(Math.sin(a) * d, Math.cos(a) * d, .8 + i % 4 * .12, i); }
  /* Les voitures, une file dans chaque sens */
  for (const sens of [1, -1]) mobile(0, 0, 0, () => { for (let i = 0; i < 4; i++) { const a = i * 1.9 + sens, d = 4.65 + sens * .16; base = new T.Matrix4().makeRotationY(a).multiply(new T.Matrix4().makeTranslation(0, 0, d)); b(.34, .1, .17, [0xFF6F5C, 0x5CA6FF, 0xFFC93C, 0x8FD6C1][i], 0, .04, 0); b(.18, .09, .15, 0xBFE0FF, -.02 * sens, .13, 0); for (const z of [-.05, .05]) { verser(clair, new T.SphereGeometry(.018, 8, 6), 0xFFF3D0, VEILLE, ici(.17 * sens, .09, z)); verser(clair, new T.SphereGeometry(.014, 8, 6), 0xFF4A42, VEILLE, ici(-.17 * sens, .09, z)); } } base = new T.Matrix4(); }, (m, q, t) => { m.rotation.y = t * .07 * sens; });

  /* ---------- La guirlande : 40 ampoules, et le courant qui avance d'une à chaque leçon ---------- */
  const autour = (a, y, r = R) => new T.Vector3(Math.sin(a) * r, y, Math.cos(a) * r), lampes = [], fil = [], rang = [];
  for (let q = 0; q < 8; q++) { for (let i = 0; i < 5; i++) { const a = q * PAS + (i - 2) * ENTRE; fil.push(autour(a - ENTRE / 2, .86)); rang.push(fil.length); fil.push(autour(a, .76)); lampes.push(autour(a, .62)); } fil.push(autour(q * PAS + 2.5 * ENTRE, .86)); if (q < 7) fil.push(autour((q + .5) * PAS, .76)); }
  k = N; for (const p of fil) if (p.y > .8) { base = new T.Matrix4().makeTranslation(p.x, 0, p.z); c(.014, .024, .97, 0xC6CCDA, 0, 0, 0, { n: 7 }); } base = new T.Matrix4();
  lampes.forEach((p, i) => { c(.03, .03, .07, GRIS, p.x, p.y + .06, p.z, { n: 8 }); verser(lum, new T.SphereGeometry(.085, 14, 10), CHAUD, LAMPE + i, new T.Matrix4().makeTranslation(p.x, p.y, p.z)); lueurs.position.push(p.x, p.y, p.z); teinte.setHex(AMBRE).multiplyScalar(.5); lueurs.color.push(teinte.r, teinte.g, teinte.b); lueurs.va.push(0, 0, 0); lueurs.lot.push(LAMPE + i); lueurs.phase.push(0); lueurs.taille.push(.95); });
  const courbe = new T.CatmullRomCurve3(fil); courbe.arcLengthDivisions = 1600; const L = courbe.getLengths(1600), part = rang.map(i => L[Math.round(i / (fil.length - 1) * 1600)] / L[1600]);
  verser(fixe, new T.TubeGeometry(courbe, 420, .018, 5), 0x0D1124, N, new T.Matrix4()); // le fil éteint, dans la pierre ; le courant, par-dessus
  verser(fixe, new T.TubeGeometry(new T.CatmullRomCurve3(fil.map(p => new T.Vector3(p.x * .99, .56 + p.y * .45, p.z * .99))), 300, .014, 4), 0x0D1124, N, new T.Matrix4()); // et le fil du retour : le courant ne s'arrête jamais au bout d'un fil
  const courant = new T.ShaderMaterial({ uniforms: U, vertexShader: 'varying float x; void main() { x = uv.x; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }', fragmentShader: 'uniform float fin; uniform float t; varying float x; void main() { if (x > fin) discard; float p = fract(x * 130. - t * .9); gl_FragColor = vec4(mix(vec3(1., .46, .03), vec3(1., .93, .72), smoothstep(.0, .1, p) * smoothstep(.32, .2, p)), 1.);\n#include <colorspace_fragment>\n}' });

  const socle = new T.Mesh(geometrie(fixe), pierre); ile.add(socle, new T.Mesh(geometrie(lum), lumineux), new T.Mesh(new T.TubeGeometry(courbe, 420, .027, 5), courant), new T.Mesh(geometrie(flaques), flaque), new T.Points(geometrie(lueurs), lueur));
  ile.traverse(o => { o.frustumCulled = false; o.receiveShadow = o.material === pierre; }); socle.castShadow = true; // les voitures et les cabines n'en font pas : l'ombre n'est recalculée que si la ville tourne, la leur resterait sur place
  // tout est dessiné d'un bloc

  /* ---------- Ce que la ville sait faire ---------- */
  const vise = new Float32Array(LOTS), eclat = new Float32Array(LOTS); let angle = 0, but = 0, tenue = false, survol = false, large = 1, fin = 0, lenteur = 9, pres = null, loin = null, taille = [1, 1]; vise[VEILLE] = 1;
  const FOV = 32, tan = Math.tan(FOV * Math.PI / 360), devant = () => ((Math.round(-angle / PAS) % N) + N) % N;
  // Où placer l'œil pour que tous ces points tiennent à l'écran, au plus près. mx, haut, bas : la part de l'écran qu'ils peuvent occuper.
  function cadrer(points, incline, mx, haut, bas, max = 99, milieu = 0) {
    const s = Math.sin(incline), co = Math.cos(incline), p = points.map(([x, y, z]) => [Math.abs(x), y * co - z * s, y * s + z * co]), ratio = taille[0] / taille[1];
    const bornes = D => [Math.max(...p.map(([, y, z]) => y - (D - z) * tan * haut)), Math.min(...p.map(([, y, z]) => y + (D - z) * tan * bas))]; let a = Math.max(...p.map(q => q[2])) + .2, d = 90;
    for (let i = 0; i < 40; i++) { const D = (a + d) / 2, [lo, hi] = bornes(D); if (lo <= hi && p.every(([x, , z]) => x <= (D - z) * tan * ratio * mx)) d = D; else a = D; }
    const D = Math.min(d, max), [lo, hi] = bornes(D), m = lo <= hi ? hi + (lo - hi) * milieu : hi; return { x: 0, y: m * co + D * s, z: -m * s + D * co, e: incline };
  }
  const cadrages = [];
  return {
    pierre, creuser(oui) { U.creuse.value = oui; }, get aube() { return U.aube.value; },
    preparer(r) { // vue du dessus, dessinée une fois : d'abord les hauteurs, sans les fils trop fins ; puis, pour chaque point, ce qui dépasse autour de lui
      const cible = () => new T.WebGLRenderTarget(1024, 1024, { generateMipmaps: true, minFilter: T.LinearMipmapLinearFilter }), vue = new T.OrthographicCamera(-6.2, 6.2, 6.2, -6.2, 0, 12), plat = 'varying vec2 p; void main() { p = uv; gl_Position = vec4(position.xy, 0., 1.); }', ton = r.toneMapping;
      const passe = (geo, vertexShader, fragmentShader, source) => { const but = cible(), scene = new T.Scene(), m = new T.Mesh(geo, new T.ShaderMaterial({ uniforms: { a: { value: source?.texture } }, vertexShader, fragmentShader })); m.frustumCulled = false; scene.add(m); r.setRenderTarget(but); r.render(scene, vue); m.material.dispose(); return but; };
      vue.position.y = 8; vue.up.set(0, 0, -1); vue.lookAt(0, 0, 0); r.toneMapping = T.NoToneMapping;
      const brut = passe(socle.geometry, 'varying float y; void main() { y = position.y; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }', 'varying float y; void main() { gl_FragColor = vec4(vec3(y / 4.5), 1.); }'), carre = new T.PlaneGeometry(2, 2);
      const net = passe(carre, plat, 'varying vec2 p; uniform sampler2D a; void main() { float h = 1.; for (int x = -2; x < 3; x++) for (int y = -2; y < 3; y++) h = min(h, textureLod(a, p + vec2(x, y) * 1.3 / 1024., 0.).r); gl_FragColor = vec4(vec3(h), 1.); }', brut);
      U.relief.value = passe(carre, plat, `varying vec2 p; uniform sampler2D a; void main() { float y = textureLod(a, p, 0.).r * 4.5, o = 0.; for (int i = 0; i < 48; i++) { float k = float(i), g = k * 2.39996, d = .05 + .62 * sqrt(k / 48.), t = max(0., textureLod(a, p + vec2(cos(g), sin(g)) * d / 12.4, log2(d * 14.) ).r * 4.5 - y - .015) / d; o += t * t / (1. + t * t); }
        gl_FragColor = vec4(1. - min(.9, o / 48. * 1.5), y / 4.5, 0., 1.); }`, net).texture;
      r.setRenderTarget(null); r.toneMapping = ton; brut.dispose(); net.dispose();
    },
    ile, PAS, N, get angle() { return angle; }, get devant() { return devant(); }, get large() { return large; }, allumee: i => U.u.value[i], courantA: () => U.fin.value,
    get pose() { return !tenue && Math.abs(angle - but) < .02 && large < .06; },
    // faites : 40 booléens dans l'ordre des leçons ; lampes : 40 dans l'ordre de la guirlande ; jusque : la dernière ampoule que le courant atteint, ou -1
    etat(faites, guirlande, jusque, net) { for (let i = 0; i < LECONS; i++) { vise[i] = +faites[i]; vise[LAMPE + i] = +guirlande[i]; } const n = faites.filter(Boolean).length; vise[PHARE] = n ? .12 + .88 * n / LECONS : 0; fin = jusque < 0 ? 0 : part[jusque]; if (net) { U.u.value.set(vise); U.fin.value = fin; } },
    eclater(i, lampe) { eclat[i] = 1.5; eclat[LAMPE + lampe] = 2; },
    survoler(oui) { survol = oui; }, // voir toute la ville, et y rester
    aller(q, net) { const tour = N * PAS; but = -q * PAS; but += Math.round((angle - but) / tour) * tour; if (net) { angle = but; large = net === 'loin' ? 1 : 0; } lenteur = 4.2; },
    tirer(rad) { tenue = true; angle += rad; but = angle; }, lacher(elan) { tenue = false; but = Math.round((angle + Math.max(-.6, Math.min(.6, elan / PAS)) * PAS) / PAS) * PAS; /* un geste vif : un quartier de plus, jamais deux */ lenteur = 7; return ((Math.round(-but / PAS) % N) + N) % N; },
    cadrer(l, h, finesse) { taille = [l, h]; U.px.value = h * finesse / tan / 2; const x = Math.sin(2 * ENTRE) * R, z = Math.cos(2 * ENTRE) * R, serre = (h / 2 / tan) * ENTRE * R / 55; for (let q = 0; q < N; q++) cadrages[q] = cadrer([[x, .62, z], [0, .36, R], [.5, HAUTEURS[q], 3.4]], .36, 1 - 74 / l, 1 - 84 / h, 1 - 60 / h, z + serre); loin = cadrer([[5.6, 0, 1.5], [0, -.3, 6], [1, 3.4, 0], [2, 3.6, -3.4]], .5, .98, 1 - 110 / h, 1 - 36 / h, 99, .5); pres = null; },
    maj(dt, t, cam) {
      U.t.value = t; for (let i = 0; i < LOTS; i++) { eclat[i] *= Math.exp(-dt * 2.6); U.u.value[i] += (vise[i] - U.u.value[i]) * Math.min(1, dt * 5); } const u = U.u.value, sans = eclat.some(e => e > .01);
      if (sans) for (let i = 0; i < LOTS; i++) if (eclat[i] > .01) u[i] = Math.max(u[i], vise[i]) + eclat[i] * dt * 5;
      let total = 0; for (let q = 0; q < 8; q++) { let n = 0; for (let i = 0; i < 5; i++) n += Math.min(1, u[q * 5 + i]); U.q.value[q] = n / 5; total += n; } U.q.value[8] = .35; U.q.value[N] = .25 + .75 * total / LECONS; U.fin.value += (fin - U.fin.value) * Math.min(1, dt * 2.6);
      if (!tenue) angle += (but - angle) * Math.min(1, dt * lenteur); const veut = tenue || survol || Math.abs(but - angle) > PAS * .6 ? 1 : 0; large += (veut - large) * Math.min(1, dt * (veut ? 4.5 : 3.2)); if (!veut && large < .002) large = 0;
      U.aube.value = total / LECONS; ile.rotation.y = angle; U.ile.value.makeRotationY(-angle); mobiles.forEach(m => m(t, dt));
      const c0 = cadrages[devant()]; pres ??= { ...c0 }; for (const x in c0) pres[x] += (c0[x] - pres[x]) * Math.min(1, dt * 5); const e = lisse(0, 1, large), m = (a, b) => a + (b - a) * e; cam.fov = FOV; cam.position.set(0, m(pres.y, loin.y), m(pres.z, loin.z)); cam.rotation.set(-m(pres.e, loin.e), 0, 0); cam.updateProjectionMatrix(); cam.updateMatrixWorld();
    },
    // Où se trouvent, à l'écran, les cinq ampoules du quartier de devant
    points(cam) { const q = devant(); if (q > 7) return []; ile.updateMatrixWorld(); return [0, 1, 2, 3, 4].map(i => { const p = lampes[q * 5 + i].clone().applyMatrix4(ile.matrixWorld).project(cam); return [(p.x + 1) / 2 * taille[0], (1 - p.y) / 2 * taille[1]]; }); },
    // Quel quartier est sous le doigt ? Le plus proche à l'écran, en visant le milieu de ses bâtiments.
    toucher(x, y, cam) { ile.updateMatrixWorld(); let best = -1, d0 = 90; for (let q = 0; q < N; q++) { const p = autour(q * PAS, .8, 3.5).applyMatrix4(ile.matrixWorld).project(cam), d = Math.hypot((p.x + 1) / 2 * taille[0] - x, (1 - p.y) / 2 * taille[1] - y); if (d < d0) { d0 = d; best = q; } } return best; }
  };
}
