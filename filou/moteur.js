// Le rendu 3D (Filou, et la ville en relief) : un seul contexte pour toute l'app, qu'on déplace d'écran en écran. Chargé par ../filou.js, seulement si le téléphone suit.
import * as T from './three.module.min.js';
import { RoomEnvironment } from './RoomEnvironment.js';
import { creerFilou, halo, vinyle } from './modele.js';
import { creerCite } from './cite.js';

const VUES = { compagnon: { x: 0, bas: -1.78, haut: 2.62, large: 3.3 }, moment: { x: 0, bas: -1.85, haut: 2.5, large: 4.4 } }; // de la place au-dessus : il saute

export function creerMoteur(toile, contexte) {
  const r = new T.WebGLRenderer({ canvas: toile, context: contexte, alpha: true, antialias: true });
  r.toneMapping = T.NeutralToneMapping; r.toneMappingExposure = 1.06; r.setClearColor(0, 0);
  const s = new T.Scene(), cam = new T.PerspectiveCamera(30, 1, .1, 60), cle = new T.DirectionalLight(0xFFF1DC, 2.2), contre = new T.DirectionalLight(0x86A8FF, 2.4);
  const eclairer = () => { s.environment = new T.PMREMGenerator(r).fromScene(new RoomEnvironment(), .04).texture; }; eclairer(); s.environmentIntensity = .5;
  cle.position.set(4, 7, 7); contre.position.set(-5, 4, -6);
  const filou = creerFilou(); s.add(cle, contre, filou.racine);
  r.shadowMap.enabled = true; r.shadowMap.type = T.PCFShadowMap; r.shadowMap.autoUpdate = false; filou.racine.traverse(o => { o.castShadow = o.receiveShadow = false; }); // ombres : la ville seulement, et seulement quand elle tourne
  Object.assign(cle.shadow.camera, { left: -6.4, right: 6.4, top: 5.6, bottom: -5.2, near: 1, far: 26 }); cle.shadow.mapSize.set(2048, 2048); cle.shadow.radius = 2.6; cle.shadow.normalBias = .02; cle.shadow.intensity = .85; s.add(cle.target);
  const nuit = () => { const e = new T.Scene(), dome = new T.Mesh(new T.SphereGeometry(10, 32, 16), new T.ShaderMaterial({ side: T.BackSide, vertexShader: 'varying vec3 d; void main() { d = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }', fragmentShader: 'varying vec3 d; void main() { float y = normalize(d).y; gl_FragColor = vec4(mix(vec3(1.3, .8, .55), mix(vec3(.55, .6, .85), vec3(.22, .3, .6), smoothstep(.1, .8, y)), smoothstep(-.1, .28, y)) * (y < -.12 ? .25 : 1.), 1.); }' })); e.add(dome); // le ciel qui se reflète : bleu en haut, chaud à l'horizon
    for (const [x, y, z, l, c] of [[-5, 6, 3, 3, 0xDCE6FF], [4, 5, 5, 1.6, 0xFFF0D8]]) { const m = new T.Mesh(new T.PlaneGeometry(l, l), new T.MeshBasicMaterial({ color: new T.Color(c).multiplyScalar(9), side: T.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); e.add(m); }
    return new T.PMREMGenerator(r).fromScene(e, .02).texture; };

  /* Le moment de fin : une ampoule sur son socle, et des confettis */
  const scene = new T.Group(); scene.visible = false; s.add(scene);
  const galbe = new T.SplineCurve([[.001, .62], [.17, .59], [.36, .47], [.47, .22], [.42, -.02], [.29, -.24], [.22, -.42]].map(a => new T.Vector2(...a))).getPoints(48).map(q => new T.Vector2(Math.max(.001, q.x), q.y));
  const verre = new T.MeshStandardMaterial({ color: 0x59607C, emissive: 0xFFC04A, emissiveIntensity: 0, roughness: .7 }), metal = new T.MeshStandardMaterial({ color: 0xC9CEDA, metalness: .8, roughness: .3 }), aura = halo(0xFFB84A, 2.6, 0), ampoule = new T.Group();
  const pose = (geo, mat, y, rx = 0) => { const m = new T.Mesh(geo, mat); m.position.y = y; m.rotation.x = rx; return m; };
  ampoule.add(pose(new T.LatheGeometry(galbe, 72), verre, 0), pose(new T.CylinderGeometry(.23, .2, .34, 32), metal, -.56), pose(new T.CylinderGeometry(.19, .1, .07, 28), vinyle(0x12141F), -.765), pose(new T.CylinderGeometry(.075, .06, .05, 20), metal, -.825), ...[0, 1, 2].map(i => pose(new T.TorusGeometry(.215, .035, 10, 36), metal, -.47 - i * .1, Math.PI / 2)), aura); ampoule.position.y = -.09; ampoule.scale.setScalar(1.25);
  const anneau = new T.MeshStandardMaterial({ color: 0xFFD98A, emissive: 0xFFB020, emissiveIntensity: .2 }); scene.add(ampoule, pose(new T.CylinderGeometry(1.02, 1.12, .3, 72), vinyle(0x39458A), -1.35), pose(new T.TorusGeometry(1.02, .035, 12, 80), anneau, -1.2, Math.PI / 2)); scene.position.x = .95;
  // La pile et ses deux fils : l'un va au métal du côté, l'autre passe par le levier et arrive sous l'ampoule, sur un contact isolé du premier. L'ampoule ne s'allume qu'une fois le levier fermé.
  const fil = (...pts) => new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(a => new T.Vector3(...a))), 32, .035, 8), vinyle(0xFF9B73)), cuivre = new T.MeshStandardMaterial({ color: 0xFFC27A, metalness: .7, roughness: .35 }), levier = new T.Group(), plot = x => { const m = pose(new T.SphereGeometry(.065, 16, 12), cuivre, -1.14); m.position.x = x; m.position.z = .84; return m; }, pile = new T.Group();
  pile.add(pose(new T.CylinderGeometry(.16, .16, .36, 28), vinyle(0x1C2340), -1.02), pose(new T.CylinderGeometry(.162, .162, .14, 28), cuivre, -.77), pose(new T.CylinderGeometry(.06, .06, .07, 16), metal, -.67), pose(new T.CylinderGeometry(.17, .17, .04, 28), metal, -1.19)); pile.position.set(-.66, 0, .42);
  const barre = new T.Mesh(new T.CapsuleGeometry(.04, .4, 4, 10), cuivre); barre.rotation.z = Math.PI / 2; barre.position.x = .22; levier.add(barre); levier.position.set(-.2, -1.14, .84);
  scene.add(pile, levier, plot(-.2), plot(.24), fil([-.66, -.66, .42], [-.55, -.5, .4], [-.4, -.52, .28], [-.25, -.68, .14]), fil([-.62, -1.17, .56], [-.5, -1.17, .8], [-.34, -1.16, .86], [-.2, -1.14, .84]), fil([.24, -1.14, .84], [.42, -1.16, .78], [.4, -1.17, .4], [.2, -1.16, .12]), pose(new T.CylinderGeometry(.26, .26, .045, 32), cuivre, -1.175));
  const N = 110, papier = new T.InstancedMesh(new T.PlaneGeometry(.1, .15), new T.MeshStandardMaterial({ side: T.DoubleSide, roughness: .6 }), N), vols = Array.from({ length: N }, () => ({ vie: 0 })), m4 = new T.Matrix4(), q4 = new T.Quaternion(), eu = new T.Euler(), v1 = new T.Vector3(), v2 = new T.Vector3();
  papier.frustumCulled = false; for (let i = 0; i < N; i++) papier.setColorAt(i, new T.Color([0xFFB020, 0xFF7F5C, 0x5CA6FF, 0x8FD6C1, 0xFFFFFF][i % 5])); s.add(papier);

  const brume = new T.Fog(0x1A2344, 1, 2); // la nuit voile le fond de la ville : le quartier de devant se détache
  const aubeBrume = new T.Color(0x6B3F5F); let riche = true, tournee = 9, cite = null, apres = null, vue = '', feu = 0, but = 0, eclair = 0, ferme = false, ouvert = 1, tps = 0, avant = 0, tourne = false, visible = false, lent = 0;
  const parer = () => { cite.preparer(r); cite.pierre.envMap = nuit(); cite.pierre.envMapIntensity = .75; tournee = 9; }; // ce que la puce graphique garde en mémoire : les creux, le ciel qui se reflète, l'ombre
  const orienter = () => { const o = riche && vue === 'ville'; cle.castShadow = o; cle.position.set(...(o ? [-8, 8, 7] : [4, 7, 7])); cle.intensity = o ? 4.8 : 2.2; };
  const cadrer = () => {
    const l = toile.clientWidth, h = toile.clientHeight; if (!l || !h) return; if (vue === 'ville') { r.setPixelRatio(Math.min(lent > 30 ? 1 : 2, devicePixelRatio || 1)); r.setSize(l, h, false); cam.aspect = l / h; return cite.cadrer(l, h, r.getPixelRatio()); } const v = VUES[vue]; if (!v) return; const k = 2 * Math.tan(cam.fov * Math.PI / 360);
    r.setPixelRatio(Math.min(lent > 30 ? 1 : 2, devicePixelRatio || 1)); r.setSize(l, h, false); cam.aspect = l / h; cam.position.set(v.x, (v.haut + v.bas) / 2, Math.max((v.haut - v.bas) / k, v.large / (k * cam.aspect)) + .6); cam.lookAt(v.x, (v.haut + v.bas) / 2, 0); cam.updateProjectionMatrix();
  };
  function image(ecoule) {
    for (let d = ecoule; d > 0; d -= .04) pas(Math.min(d, .04)); // téléphone lent : plusieurs petits pas par image, ses humeurs changent aussi vite
    if (vue === 'ville') accompagner(); r.render(s, cam); if (vue === 'ville') apres?.();
  }
  function accompagner() { // dans la ville, Filou vole devant l'œil, en haut à droite, à une taille constante
    const haut = toile.clientHeight, D = 5, parPixel = 2 * D * Math.tan(cam.fov * Math.PI / 360) / haut; filou.racine.quaternion.copy(cam.quaternion); filou.racine.scale.setScalar(Math.min(96, haut * .26) * parPixel / 4.4);
    filou.racine.position.set((toile.clientWidth / 2 - 46) * parPixel, (haut / 2 - 98) * parPixel, -D).applyQuaternion(cam.quaternion).add(cam.position);
  }
  function pas(dt) {
    tps += dt; filou.maj(dt, cam, false); if (vue === 'ville') { cite.maj(dt, tps, cam); const d = cam.position.length(); brume.near = d - 2.5; brume.far = d + 11; brume.color.setHex(0x141D42).lerp(aubeBrume, cite.aube); if (riche && Math.abs(cite.angle - tournee) > .0005) { tournee = cite.angle; r.shadowMap.needsUpdate = true; } }
    if (scene.visible) {
      if (ferme) ouvert = Math.max(0, ouvert - dt / .14);
      feu += (but - feu) * Math.min(1, dt * 7); eclair *= Math.exp(-dt * 3.2); verre.emissiveIntensity = feu * 1.1 + eclair * 2; verre.color.setHex(0x59607C).lerp(new T.Color(0xFFF3D6), feu); aura.material.opacity = feu * .55 + eclair * .9; aura.scale.setScalar(2.6 + eclair * 4); anneau.emissiveIntensity = .2 + feu * 1.3; levier.rotation.z = ouvert * .8;
    }
    papier.visible = vols.some(c => c.vie > 0);
    if (papier.visible) { vols.forEach((c, i) => {
      if (c.vie > 0) { c.vie -= dt; c.vy -= 7 * dt; c.vx *= 1 - dt * 1.1; c.vy *= 1 - dt * .9; c.x += c.vx * dt; c.y += c.vy * dt; c.z += c.vz * dt; m4.compose(v1.set(c.x, c.y, c.z), q4.setFromEuler(eu.set(c.a + tps * c.w, c.b + tps * c.w * .7, 0)), v2.setScalar(Math.max(0, Math.min(1, c.vie * 2)))); } else m4.makeScale(0, 0, 0);
      papier.setMatrixAt(i, m4); }); papier.instanceMatrix.needsUpdate = true; }
  }
  function boucle(t) {
    if (!visible || document.hidden) { tourne = false; return; }
    requestAnimationFrame(boucle); const ecart = t - avant; const calme = vue === 'compagnon' || vue === 'ville' && cite.pose; if (calme && ecart < 30) return; // 30 images par seconde suffisent quand on lit : la batterie dure
    avant = t; image(Math.min(.2, Math.max(.001, ecart / 1000))); if (calme) return; const fin = lent <= 30; lent = ecart > 36 ? lent + 1 : Math.max(0, lent - .25); if (lent > 30 && riche && vue === 'ville') { riche = false; lent = 0; cite.creuser(false); orienter(); } /* d'abord sans ombres ni creux, pour de bon ; si ça ne suffit pas, moins fin */ if (fin !== lent <= 30) cadrer(); // une saccade isolée s'oublie, une lenteur qui dure compte
  }
  const reveiller = () => { if (tourne || !visible || document.hidden) return; tourne = true; avant = performance.now(); requestAnimationFrame(boucle); };
  new IntersectionObserver(e => { visible = e.at(-1).isIntersecting; reveiller(); }).observe(toile);
  new ResizeObserver(() => { cadrer(); if (tourne) image(.001); }).observe(toile); document.addEventListener('visibilitychange', reveiller);
  for (const x of ['pointermove', 'pointerdown']) addEventListener(x, e => { if (!tourne) return; const b = toile.getBoundingClientRect(), borne = v => Math.max(-1, Math.min(1, v / 160)); filou.regarder(borne(e.clientX - b.left - b.width / 2), borne(b.top + b.height / 2 - e.clientY)); }, { passive: true });

  return {
    image, humeur: (h, pirouette) => filou.humeurVers(h, 0, pirouette), flamme(jours, braise) { filou.jours(jours || 1); filou.braise(braise); }, tiede: () => filou.tiede,
    vue(v) { if (v === vue) return; vue = v; if (v === 'ville' && !cite) { cite = creerCite(); s.add(cite.ile); parer(); } s.fog = v === 'ville' ? brume : null; orienter(); if (cite) cite.ile.visible = v === 'ville'; cam.rotation.set(0, 0, 0); cam.fov = 30; filou.racine.quaternion.identity(); scene.visible = v === 'moment'; feu = but = eclair = 0; ferme = false; ouvert = 1; vols.forEach(c => { c.vie = 0; }); filou.racine.position.set(v === 'moment' ? -1.05 : 0, v === 'moment' ? .05 : 0, 0); filou.racine.scale.setScalar(v === 'moment' ? .74 : 1); filou.regarder(0, 0); cadrer(); },
    eclairer() { eclairer(); if (cite) parer(); }, get riche() { return riche; }, get cite() { return cite; }, suivre(f) { apres = f; }, points: () => cite.points(cam), toucher: (x, y) => cite.toucher(x, y, cam), get souffre() { return lent > 150; }, // souffre : même en moins fin, ce téléphone ne suit pas
    casque(oui) { filou.casque.visible = oui; }, casqueMis: () => filou.casque.visible, fermer() { ferme = true; }, allumer() { ferme = true; ouvert = 0; but = eclair = 1; }, contact: () => ouvert === 0,
    confettis() { vols.forEach(c => Object.assign(c, { vie: 2.4 + Math.random(), x: .95, y: .2, z: .4, vx: (Math.random() - .5) * 6, vy: 2.5 + Math.random() * 4, vz: Math.random() * 2 - .4, a: Math.random() * 6, b: Math.random() * 6, w: 3 + Math.random() * 7 })); }
  };
}
