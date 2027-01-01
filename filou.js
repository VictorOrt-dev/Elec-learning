// Filou, le compagnon : une luciole qui réagit à ce qu'on fait. Décoratif : tout ce qu'il exprime est aussi écrit à l'écran.
// Vivant (3D) si le téléphone suit ; sinon, ou si les mouvements sont réduits, ses portraits fixes (outils/portraits.mjs).
const FILOU = (() => {
  const boite = document.createElement('div'), toile = document.createElement('canvas'), image = new Image(); boite.className = 'filou'; boite.setAttribute('aria-hidden', 'true'); image.alt = ''; boite.append(image, toile);
  let moteur = null, pret = null, gl, perdu = false, humeur = 'calme', suite = 0, casque = false, grave = false;
  const montrer = (h, pirouette) => { humeur = boite.dataset.humeur = h; if (moteur) moteur.humeur(h, pirouette); else image.src = `filou/${h}.webp`; };
  const vivre = oui => boite.classList.toggle('vivant', oui);
  const parLeProcesseur = gl => /swiftshader|llvmpipe|software|basic render/i.test(gl.getParameter(gl.getExtension('WEBGL_debug_renderer_info')?.UNMASKED_RENDERER_WEBGL ?? gl.RENDERER));
  function possible() { // ce téléphone peut-il suivre ? Demandé une seule fois
    if (gl === undefined) { gl = null; if (!matchMedia('(prefers-reduced-motion:reduce)').matches) try { const g = toile.getContext('webgl2', { alpha: true, antialias: true, powerPreference: 'low-power', failIfMajorPerformanceCaveat: true }); if (g && !parLeProcesseur(g)) gl = g; } catch { /* pas de puce graphique : la 3D saccaderait */ } }
    return !!gl && !perdu && !moteur?.souffre;
  }
  const eveiller = () => pret ??= (async () => { // une seule fois, à la première apparition
    if (!possible()) return null;
    try {
      const m = (await import('./filou/moteur.js')).creerMoteur(toile, gl); moteur = m; m.vue('compagnon'); { const f = flamme(); m.flamme(f.n, f.etat === 'braise'); } m.casque(casque); m.humeur(humeur); vivre(true);
      toile.addEventListener('webglcontextlost', () => { perdu = true; moteur = null; vivre(false); montrer(humeur); if (boite.closest('.relief')) accueil('ville'); }); toile.addEventListener('webglcontextrestored', () => { perdu = false; moteur = m; m.eclairer(); vivre(true); montrer(humeur); }); return m;
    } catch { gl = null; return null; /* les portraits suffisent */ }
  })();
  const vers = (h, ms = 0, puis = 'calme', pirouette = false) => { clearTimeout(suite); montrer(h, pirouette); if (ms) suite = setTimeout(montrer, ms, puis); };
  return {
    boite, vers, possible, eveiller, get moteur() { return moteur; },
    placer(ou, h) { ou.prepend(boite); moteur?.vue('compagnon'); this.nourrir(); if (h) vers(h); eveiller(); },
    nourrir() { const f = flamme(); moteur?.flamme(f.n, f.etat === 'braise'); }, // la flamme de son ventre est celle des jours joués
    casque(oui) { casque = oui; moteur?.casque(oui); }, casqueMis: () => moteur?.casqueMis() ?? false, // comme tout visiteur d'une usine ou d'un chantier
    sujet(oui) { grave = oui; }, // une vie est en jeu à l'écran : il ne sourit pas, il ne saute pas de joie
    // Le retour d'une réponse : content d'une bonne, il cherche avec toi après une erreur ou un pari, il garde son air grave tant qu'un danger est à l'écran.
    reagir(genre, verdict) { if (genre === 'juste') grave ? vers('fier') : vers('joie', 1800, 'fier'); else if (genre === 'non') vers('oups', 1500, 'pense'); else if (genre === 'danger' || genre === 'montre') vers('danger'); else vers(grave ? 'serieux' : verdict ? 'pense' : 'calme'); }
  };
})();
