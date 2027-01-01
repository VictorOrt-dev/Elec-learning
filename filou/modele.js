// Filou, la luciole : modelée et animée en code (three.js). Son ventre est une ampoule, avec une flamme dedans.
import * as T from './three.module.min.js';

export const lisse = (a, b, x) => { x = Math.min(1, Math.max(0, (x - a) / (b - a))); return x * x * (3 - 2 * x); };
export const vinyle = (color, o = {}) => new T.MeshPhysicalMaterial({ color, roughness: .42, clearcoat: .55, clearcoatRoughness: .28, ...o });

let texHalo;
export function halo(couleur, taille, force = 1) {   // lueur additive : pas de post-traitement, donc rapide sur un téléphone
  if (!texHalo) {
    const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'), d = g.createRadialGradient(64, 64, 0, 64, 64, 64);
    d.addColorStop(0, 'rgba(255,255,255,1)'); d.addColorStop(.25, 'rgba(255,255,255,.42)'); d.addColorStop(.55, 'rgba(255,255,255,.11)'); d.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = d; g.fillRect(0, 0, 128, 128); texHalo = new T.CanvasTexture(c);
  }
  const s = new T.Sprite(new T.SpriteMaterial({ map: texHalo, color: couleur, blending: T.AdditiveBlending, transparent: true, depthWrite: false, opacity: force, fog: false }));
  s.scale.setScalar(taille); return s;
}

/* ---------- La flamme ---------- */
const PALIERS = [[1, 0xFF6A2B, 0xFFB020, 0xFFF0B8], [7, 0xFF8A1E, 0xFFD04A, 0xFFFFFF], [30, 0x2F7BFF, 0x7FD0FF, 0xFFFFFF], [100, 0x8A4DFF, 0xE59BFF, 0xFFFFFF]];
export const palier = jours => PALIERS.filter(p => jours >= p[0]).length;
export function creerFlamme() {
  const u = { t: { value: 0 }, force: { value: .6 }, c1: { value: new T.Color() }, c2: { value: new T.Color() }, c3: { value: new T.Color() } };
  const m = new T.Mesh(new T.PlaneGeometry(1, 1.35), new T.ShaderMaterial({ uniforms: u, transparent: true, depthWrite: false, toneMapped: false,
    vertexShader: 'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: `varying vec2 v;uniform float t,force;uniform vec3 c1,c2,c3;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float forme(vec2 p,float haut,float larg){float y=(p.y+1.)*.5/haut;if(y<0.||y>1.)return -1.;
 float b=(n(vec2(p.x*1.3+4.,p.y*2.1-t*2.4))-.5)*.62*y+sin(t*2.6+p.y*4.)*.07*y;
 return larg*pow(1.-y,.72)*sqrt(clamp(y*(2.-y*1.1)*2.1,0.,1.))-abs(p.x+b);}
void main(){vec2 p=v*2.-1.;float k=mix(.5,1.,force);
 float a=forme(p,k,.78),b=forme(p+vec2(0.,.05),k*.72,.56),c=forme(p+vec2(0.,.08),k*.46,.36);
 vec3 col=mix(c1,c2,smoothstep(0.,.07,b));col=mix(col,c3,smoothstep(0.,.07,c));
 float al=smoothstep(0.,.055,a);if(al<.01)discard;gl_FragColor=linearToOutputTexel(vec4(col*1.12,al));}` }));
  m.renderOrder = 3;
  return { mesh: m, u, regler(jours) { const p = PALIERS[Math.max(0, palier(jours) - 1)]; u.c1.value.set(p[1]); u.c2.value.set(p[2]); u.c3.value.set(p[3]); u.force.value = .35 + .65 * Math.min(1, Math.log(1 + jours) / Math.log(31)); return p; } };
}

/* ---------- Les humeurs ---------- */
const BASE = { lidH: 0, lidB: 0, rire: 0, sourcilY: 0, sourcilR: 0, sourire: .5, ouvre: .05, large: .26, bgz: .35, bgx: 0, bdz: .35, bdx: 0, penche: 0, hoche: 0, tourne: 0, rx: 0, ry: 0, eclat: 1, vol: 1, bat: 1 };
export const HUMEURS = {
  calme: {},
  joie: { rire: 1, sourire: .85, ouvre: .3, large: .34, bgz: 2.6, bdz: 2.6, sourcilY: .08, eclat: 1.7, vol: 1.5, bat: 1.8, hoche: -.12 },
  fier: { lidB: .3, sourire: .95, ouvre: .1, large: .34, bgz: 1.05, bgx: -.75, bdz: 1.05, bdx: -.75, sourcilY: .05, hoche: -.16, eclat: 1.35 },
  pense: { rx: .75, ry: .85, sourire: .06, ouvre: .045, large: .15, bdz: 1.9, bdx: -1.5, bgz: .5, bgx: -.5, penche: .2, sourcilR: -.12, sourcilY: .07, vol: .7 },
  oups: { lidH: .16, sourire: -.45, ouvre: .055, large: .2, sourcilR: .42, sourcilY: .03, bgz: .15, bdz: .15, penche: -.14, hoche: .14, ry: -.35, eclat: .55, vol: .6, bat: .7 },
  danger: { sourire: -.3, ouvre: .02, large: .19, sourcilY: -.01, sourcilR: -.45, lidH: .28, bgz: .9, bgx: -2, bdz: .9, bdx: -2, eclat: .5, vol: .15, bat: .5 }, // bouche fermée, sourcils froncés, mains en « stop », antennes rouges
  serieux: { sourire: -.1, ouvre: .02, large: .16, sourcilY: -.05, sourcilR: -.2, lidH: .08, eclat: .8, vol: .5, bat: .7 }, // un sujet grave est à l'écran : il écoute, il ne sourit pas
  explique: { sourire: .55, ouvre: .16, large: .26, bdz: 2.1, bdx: -.7, sourcilY: .05, penche: -.08 },
  dort: { lidH: .98, sourire: .3, ouvre: .04, large: .14, bgz: .12, bdz: .12, penche: .2, hoche: .26, eclat: .28, vol: .35, bat: .12 }
};

export function creerFilou() {
  const racine = new T.Group(), corps = new T.Group(), tete = new T.Group(); racine.add(corps); corps.add(tete);
  const bleu = 0x4A60F0, bleuNuit = 0x26308F, creme = 0xFFE9CC, ombre = o => { o.traverse(x => { if (x.isMesh && !x.material.transparent) x.castShadow = x.receiveShadow = true; }); return o; };
  const boule = (mat, sx, sy, sz, n = 40) => { const m = new T.Mesh(new T.SphereGeometry(1, n, Math.round(n * .7)), mat); m.scale.set(sx, sy, sz); return m; };

  /* Tête : le visage crème et les joues sont peints dans les sommets */
  const [A, B, D] = [1.08, .95, .96], surf = (x, y) => D * Math.sqrt(Math.max(.02, 1 - (x / A) ** 2 - (y / B) ** 2));
  const matTete = vinyle(0xffffff), hex = h => { const q = new T.Color(h); return `vec3(${q.r.toFixed(4)},${q.g.toFixed(4)},${q.b.toFixed(4)})`; };
  matTete.onBeforeCompile = sh => {
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vP;').replace('#include <begin_vertex>', `#include <begin_vertex>\nvP=position*vec3(${A},${B},1.);`);
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vP;').replace('#include <color_fragment>', `
float ax=abs(vP.x);float d=min(length(vec2((ax-.37)/.48,(vP.y-.1)/.52)),length(vec2(vP.x/.76,(vP.y+.3)/.43)));float w=fwidth(d)*1.2+.004;
vec3 k=mix(${hex(bleu)},${hex(0x3243D6)},smoothstep(.2,-.9,vP.y));if(vP.z>0.){k=mix(k,${hex(creme)},1.-smoothstep(1.-w,1.+w,d));k=mix(k,${hex(0xFF7F6E)},.7*(1.-smoothstep(.04,.2,length(vec2(ax-.66,(vP.y+.24)*1.25)))));}
diffuseColor.rgb*=k;`);
  };
  const crane = new T.Mesh(new T.SphereGeometry(1, 72, 52), matTete); crane.scale.set(A, B, D); tete.add(crane); tete.position.y = .98;

  /* Yeux */
  const yeux = [-1, 1].map(s => {
    const o = new T.Group(); o.position.set(s * .375, .12, surf(.375, .12) - .045); o.rotation.set(-.08, s * .3, 0);
    const blanc = boule(vinyle(0xffffff, { roughness: .2 }), .3, .37, .13), pup = new T.Group();
    const noir = boule(vinyle(0x151836, { roughness: .12, clearcoat: 1, clearcoatRoughness: .05 }), .185, .235, .045), eclat = (x, y, r) => { const m = new T.Mesh(new T.CircleGeometry(r, 24), new T.MeshBasicMaterial({ color: 0xffffff })); m.position.set(x, y, .06); return m; };
    pup.add(noir, eclat(.06, .1, .062), eclat(-.065, -.085, .03));
    const paupiere = (couleur, bas) => { const w = new T.Group(), m = new T.Mesh(new T.SphereGeometry(1, 40, 20, 0, Math.PI * 2, 0, Math.PI / 2), vinyle(couleur, { side: T.DoubleSide })); w.scale.set(.325, .395, .175); w.add(m); w.rotation.z = bas ? Math.PI : 0; o.add(w); return m; };
    const arc = new T.Mesh(new T.TorusGeometry(.2, .042, 14, 40, Math.PI), vinyle(0x151836)); arc.position.set(0, -.07, .1); arc.visible = false;
    const oeil = new T.Group(); oeil.add(blanc, pup); o.add(oeil, arc); tete.add(o);
    const sourcil = new T.Mesh(new T.CapsuleGeometry(.055, .22, 6, 14), vinyle(bleuNuit)); sourcil.rotation.z = Math.PI / 2; const sg = new T.Group(); sg.add(sourcil); sg.position.set(s * .36, .57, surf(.36, .57) + .015); sg.rotation.x = -.5; tete.add(sg);
    return { s, o, oeil, pup, arc, haut: paupiere(0xF7DDBE), bas: paupiere(0xF7DDBE, true), sourcil: sg };
  });

  /* Bouche : une forme plaquée sur le visage, recalculée à chaque image */
  const N = 28, R = 7, mesh = (couleur, z) => { const q = new T.BufferGeometry(), idx = []; for (let i = 0; i < N; i++) for (let j = 0; j < R; j++) { const a = i * (R + 1) + j, b = a + R + 1; idx.push(a, a + 1, b, a + 1, b + 1, b); } q.setIndex(idx); q.setAttribute('position', new T.BufferAttribute(new Float32Array((N + 1) * (R + 1) * 3), 3)); const m = new T.Mesh(q, new T.MeshBasicMaterial({ color: couleur, side: T.DoubleSide })); m.frustumCulled = false; m.userData.z = z; tete.add(m); return m; };
  const bouche = mesh(0x4A1030, .014), langue = mesh(0xFF6F72, .02);
  const tracer = (m, w, f) => { const a = m.geometry.attributes.position; for (let i = 0; i <= N; i++) { const k = i / N * 2 - 1, x = k * w, [h, b] = f(k); for (let j = 0; j <= R; j++) { const y = h + (b - h) * j / R; a.setXYZ(i * (R + 1) + j, x, y, surf(x, y) + m.userData.z); } } a.needsUpdate = true; };
  const dessinerBouche = p => {
    const y0 = -.36, haut = k => y0 + p.sourire * .17 * (k * k - .5), prof = k => Math.max(.034, p.ouvre) * Math.sqrt(Math.max(0, 1 - k * k)) + .004;
    tracer(bouche, p.large, k => [haut(k) + .016 * Math.sqrt(Math.max(0, 1 - k * k)), haut(k) - prof(k)]);
    langue.visible = p.ouvre > .12;
    if (langue.visible) tracer(langue, p.large * .62, k => { const b = haut(k * .62) - prof(k * .62) + .012; return [b + p.ouvre * .42 * Math.sqrt(Math.max(0, 1 - k * k)), b]; });
  };

  /* Antennes à ampoules */
  const antennes = [-1, 1].map(s => {
    const o = new T.Group(); o.position.set(s * .3, .84, .1);
    o.add(new T.Mesh(new T.TubeGeometry(new T.QuadraticBezierCurve3(new T.Vector3(), new T.Vector3(s * .06, .34, .02), new T.Vector3(s * .3, .52, .12)), 24, .035, 10), vinyle(bleuNuit)));
    const b = boule(new T.MeshStandardMaterial({ color: 0xFFD98A, emissive: 0xFFB020, emissiveIntensity: 1.4 }), .105, .105, .105, 24); b.position.set(s * .3, .54, .12); const h = halo(0xFFB84A, .75, .7); h.position.copy(b.position); o.add(b, h); tete.add(o);
    return { s, o, b, h, a: 0, v: 0 };
  });

  /* Buste, culot, ampoule du ventre */
  const buste = boule(vinyle(bleu), .44, .3, .4); buste.position.y = .02;
  const echarpe = new T.Mesh(new T.TorusGeometry(.36, .1, 16, 48), vinyle(0xFF7F5C, { roughness: .8, clearcoat: 0 })); echarpe.rotation.x = Math.PI / 2; echarpe.position.y = .16; echarpe.scale.set(1, 1, .9);
  const pan = new T.Group(); pan.position.set(.24, .12, .3); { const p = new T.Mesh(new T.CapsuleGeometry(.085, .24, 6, 14), echarpe.material); p.scale.z = .5; p.position.y = -.17; pan.add(p); }
  corps.add(buste, echarpe, pan);
  const laiton = new T.MeshStandardMaterial({ color: 0xF0B95A, metalness: .85, roughness: .3 });
  for (let i = 0; i < 3; i++) { const t = new T.Mesh(new T.TorusGeometry(.335 + i * .025, .05, 14, 48), laiton); t.rotation.x = Math.PI / 2; t.position.y = -.2 - i * .085; corps.add(t); }
  const culot = new T.Mesh(new T.CylinderGeometry(.33, .38, .26, 40), laiton); culot.position.y = -.27; corps.add(culot);
  const pts = []; for (let i = 0; i <= 30; i++) { const a = i / 30 * Math.PI * .86; pts.push(new T.Vector2(Math.max(.001, Math.sin(a) * .66), -Math.cos(a) * .66)); }
  const verre = new T.Mesh(new T.LatheGeometry(pts, 64), new T.MeshPhysicalMaterial({ color: 0xDDEBFF, transparent: true, opacity: .1, roughness: .04, clearcoat: 1, clearcoatRoughness: .03, depthWrite: false }));
  verre.position.y = -.93; verre.renderOrder = 4; corps.add(verre);
  const bordVerre = new T.Mesh(verre.geometry, new T.ShaderMaterial({ transparent: true, depthWrite: false, toneMapped: false, vertexShader: 'varying vec3 n,e;void main(){vec4 q=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);e=normalize(-q.xyz);gl_Position=projectionMatrix*q;}',
    fragmentShader: 'varying vec3 n,e;void main(){float f=pow(1.-abs(dot(normalize(n),normalize(e))),2.6);vec3 m=normalize(n);float r=smoothstep(.09,.05,abs(length(m.xy-vec2(.05,-.02))-.72))*smoothstep(-.35,-.75,m.x)*smoothstep(-.25,.35,m.y);gl_FragColor=vec4(mix(vec3(.72,.85,1.),vec3(1.),r),clamp(f*.8+r*.85,0.,1.));}' })); bordVerre.position.copy(verre.position); bordVerre.renderOrder = 5; corps.add(bordVerre);
  const flamme = creerFlamme(); flamme.mesh.position.set(0, -.9, 0); corps.add(flamme.mesh);
  const lueur = halo(0xFFA030, 3.4, .55); lueur.position.set(0, -.92, -.3); corps.add(lueur);
  const lampe = new T.PointLight(0xFFA53A, 5, 7, 1.7); lampe.position.set(0, -.75, .55); corps.add(lampe);
  const braises = new T.Group(); braises.position.y = -1.36; [[-.17, 0, .06, .13], [.15, .01, .1, .15], [0, .06, -.08, .16], [.02, -.02, .22, .11]].forEach(([x, y, z, r]) => { const b = boule(new T.MeshStandardMaterial({ color: 0x3A1410, emissive: 0xFF4A1C, emissiveIntensity: 1, roughness: 1 }), r, r * .8, r, 14); b.position.set(x, y, z); braises.add(b); }); braises.visible = false; corps.add(braises);

  /* Bras */
  const bras = [-1, 1].map(s => {
    const o = new T.Group(); o.position.set(s * .4, .06, .06); const b = new T.Mesh(new T.CapsuleGeometry(.082, .3, 8, 18), vinyle(bleu)); b.position.y = -.2; const main = boule(vinyle(creme), .14, .145, .13, 24); main.position.y = -.46; const pouce = boule(main.material, .055, .08, .055, 14); pouce.position.set(-s * .1, -.42, .07); pouce.rotation.z = -s * .7; o.add(b, main, pouce); corps.add(o); return { s, o };
  });

  /* Ailes irisées */
  const matAile = new T.MeshPhysicalMaterial({ color: 0xBFE3FF, transparent: true, opacity: .62, roughness: .1, iridescence: 1, iridescenceIOR: 1.9, iridescenceThicknessRange: [180, 420], clearcoat: 1, emissive: 0x4A7BFF, emissiveIntensity: .22, side: T.DoubleSide, depthWrite: false });
  const ailes = [-1, 1].flatMap(s => [[1.42, .56, .62, 0], [.9, .4, -.3, 1]].map(([l, w, a, k]) => { const o = new T.Group(), m = boule(matAile, l * .5, w * .5, .015, 32); m.position.x = s * l * .5; o.add(m); o.position.set(s * .16, .08, -.36); o.rotation.z = s * a; corps.add(o); return { s, o, a, k }; }));

  /* Casque : la tenue change avec le quartier */
  const casque = new T.Group(); { const j = vinyle(0xFFC02E, { roughness: .3, clearcoat: .9 }), d = new T.Mesh(new T.SphereGeometry(1, 56, 28, 0, Math.PI * 2, 0, Math.PI * .43), j); d.scale.set(1.13, 1.02, 1.03);
    const bord = new T.Mesh(new T.TorusGeometry(1.09, .055, 14, 72), j); bord.rotation.x = Math.PI / 2; bord.position.y = .2; bord.scale.set(1, .95, 1);
    const vis = new T.Mesh(new T.CylinderGeometry(.74, .74, .07, 48, 1, false, -Math.PI / 2, Math.PI), j); vis.rotation.y = Math.PI / 2 - Math.PI / 2; vis.scale.set(1, 1, .72); vis.position.set(0, .22, .86); const cr = new T.Mesh(new T.TorusGeometry(1.04, .075, 12, 48, Math.PI * .8), j); cr.rotation.set(0, Math.PI / 2, 0); cr.rotation.z = 0; cr.position.y = .02; cr.scale.set(.98, 1, 1); cr.rotateZ(Math.PI * .1);
    casque.add(d, bord, vis, cr); casque.position.y = .14; casque.rotation.x = -.13; casque.visible = false; tete.add(casque); }

  ombre(racine); racine.traverse(o => { if (o.isSprite) o.castShadow = false; });

  /* ---------- Animation : chaque réglage suit un ressort, donc tout s'enchaîne sans coupure ---------- */
  const p = { ...BASE }, v = Object.fromEntries(Object.keys(BASE).map(k => [k, 0])); let but = { ...BASE }, humeur = 'calme', clin = 2, tClin = 0, saut = 0, vSaut = 0, tour = 0, vTour = 0, retour = null, parle = 0, tps = 0;
  const regard = new T.Vector2(); let braise = 0, jours = 12, secousse = 0; flamme.regler(jours);
  let teinte; const colorer = c => antennes.forEach(a => { a.b.material.emissive.set(c); a.h.material.color.set(c); });
  const api = {
    racine, corps, tete, casque, flamme, get humeur() { return humeur; },
    humeurVers(h, duree = 0, pirouette = false) { humeur = h; colorer(h === 'danger' ? 0xFF3B30 : teinte); but = { ...BASE, ...HUMEURS[h] }; clearTimeout(retour); if (h === 'joie') vSaut = 3.3; if (pirouette) { vSaut = 3.6; vTour = 1; } if (h === 'danger') secousse = 1; if (duree) retour = setTimeout(() => api.humeurVers('calme'), duree); },
    regarder(x, y) { regard.set(x, y); }, parler(s) { parle = s; }, chatouille() { vSaut = 2.2; vTour = Math.random() < .5 ? 1 : 0; },
    jours(n) { jours = n; const q = flamme.regler(n); lueur.material.color.set(q[2]); lampe.color.set(q[1]); teinte = q[2]; if (humeur !== 'danger') colorer(teinte); }, braise(b) { braise = b ? 1 : 0; }, get tiede() { return br; },
    maj(dt, camera, fige) {
      tps += dt; const k = 120, am = 17;
      for (const q in p) { if (fige) { p[q] = but[q]; continue; } v[q] += ((but[q] - p[q]) * k - v[q] * am) * dt; p[q] += v[q] * dt; }
      br += (braise - br) * Math.min(1, dt * 3);
      if (saut > 0 || vSaut > 0) { vSaut -= 9.5 * dt; saut = Math.max(0, saut + vSaut * dt); if (!saut && vSaut < 0) vSaut = 0; }
      if (vTour) { tour += dt * 9; if (tour > Math.PI * 2) tour = vTour = 0; }
      secousse *= Math.exp(-dt * 5);
      const vol = fige ? 0 : Math.sin(tps * 2.1) * .07 * p.vol, etire = 1 + saut * .1;
      corps.position.set(Math.sin(tps * 55) * .06 * secousse, vol + saut, 0); corps.rotation.set(Math.sin(tps * 1.3) * .02, tour + p.tourne + regard.x * .22, Math.sin(tps * 1.05) * .03 * p.vol); corps.scale.set(1 / Math.sqrt(etire), etire, 1 / Math.sqrt(etire));
      tete.rotation.set(p.hoche - regard.y * .13 + Math.sin(tps * 2.1 + .8) * .015, regard.x * .24, p.penche + Math.sin(tps * .8) * .025);
      clin -= dt; if (clin < 0) { clin = 1.6 + Math.random() * 3.4; tClin = .16; } tClin = Math.max(0, tClin - dt); const ferme = fige ? 0 : Math.sin(tClin / .16 * Math.PI), rit = p.rire > .5, som = p.lidH > .9;
      for (const y of yeux) {
        y.oeil.visible = y.haut.parent.visible = y.bas.parent.visible = !rit && !som; y.arc.visible = rit || som; y.arc.rotation.z = som ? Math.PI : 0; y.arc.position.y = som ? .06 : -.07;
        const h = Math.max(p.lidH, ferme); y.haut.rotation.x = -Math.PI / 2 + h * Math.PI * .96; y.bas.rotation.x = -Math.PI / 2 + Math.max(p.lidB, ferme * .1) * Math.PI * .6; y.haut.visible = h > .02; y.bas.visible = p.lidB > .02 || ferme > .3;
        const lx = Math.max(-1, Math.min(1, regard.x + p.rx)) * .1, ly = Math.max(-1, Math.min(1, regard.y + p.ry)) * .115; y.pup.position.set(lx - y.s * .03, ly, .115 * Math.sqrt(Math.max(.1, 1 - (lx / .3) ** 2 - (ly / .37) ** 2)) - .005);
        y.sourcil.position.y = .57 + p.sourcilY; y.sourcil.position.z = surf(.36, .57 + p.sourcilY) + .02; y.sourcil.rotation.z = y.s * -p.sourcilR;
      }
      if (parle > 0) { parle -= dt; dessinerBouche({ ...p, ouvre: .07 + .15 * Math.abs(Math.sin(tps * 13) * Math.sin(tps * 7.3)), large: p.large * (.9 + .12 * Math.sin(tps * 9)) }); } else dessinerBouche(p);
      for (const a of antennes) { const cible = a.s * .06 + corps.rotation.z * -2 - vSaut * .08 * a.s; a.v += ((cible - a.a) * 90 - a.v * 7) * dt; a.a += a.v * dt; a.o.rotation.set(Math.sin(tps * 1.7 + a.s) * .05, 0, -a.a); a.b.material.emissiveIntensity = 1.5 * p.eclat * (1 - br * .8); a.h.material.opacity = .6 * p.eclat * (1 - br * .85); }
      for (const b of bras) { const z = b.s < 0 ? p.bgz : p.bdz, x = b.s < 0 ? p.bgx : p.bdx, onde = humeur === 'joie' ? Math.sin(tps * 14) * .22 : Math.sin(tps * 2.1 + b.s) * .05; b.o.rotation.set(x, 0, b.s * (z + onde)); }
      for (const a of ailes) a.o.rotation.y = a.s * (.35 + (fige ? .2 : Math.sin(tps * (humeur === 'dort' ? 6 : 34) + a.k) * .42 * Math.min(1.4, p.bat)));
      pan.rotation.set(.1 + Math.sin(tps * 2.4) * .12 - vSaut * .1, 0, .15 + Math.sin(tps * 1.9) * .1);
      const f = 1 - br, vac = .92 + .08 * Math.sin(tps * 9) * Math.sin(tps * 5.3); flamme.u.t.value = tps; flamme.mesh.scale.setScalar(.9 * (.04 + .96 * f) * (.9 + .1 * p.eclat)); flamme.mesh.visible = f > .06; flamme.mesh.position.y = -.88 - br * .4;
      if (camera) { corps.updateWorldMatrix(true, false); const q = new T.Quaternion(); corps.getWorldQuaternion(q).invert(); flamme.mesh.quaternion.copy(q.multiply(camera.quaternion)); }
      const fo = .55 + .45 * flamme.u.force.value; lueur.material.opacity = .62 * p.eclat * vac * fo * (1 - br * .72); lampe.intensity = 6 * p.eclat * vac * fo * (1 - br * .7);
      braises.visible = br > .05; braises.scale.setScalar(.2 + .8 * br); braises.children.forEach((b, i) => { b.material.emissiveIntensity = 1.1 + .9 * Math.sin(tps * 1.8 + i * 1.7); });
    }
  };
  let br = 0; return api;
}
