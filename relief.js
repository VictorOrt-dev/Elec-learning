// La ville en relief : le même chemin que dans ville.js, sur une île qu'on fait tourner. Le quartier de devant montre ses cinq ampoules.
// Le dessin est dans filou/cite.js. Sans puce graphique, sans mouvement, sur un écran trop bas ou par choix, on voit la ville en 2D (ville.js).
const ASSEZ_HAUT = matchMedia('(min-height:520px)'), enRelief = () => !etat.chemin && ASSEZ_HAUT.matches && FILOU.possible();
ASSEZ_HAUT.addEventListener('change', () => { if ($('#accueil')) accueil('ville'); });
const bascule = () => ASSEZ_HAUT.matches && FILOU.possible() ? `<button class="rond" id="bascule" aria-label="${etat.chemin ? '3D : voir la ville en relief' : '2D : voir la ville en images'}">${etat.chemin ? '3D' : '2D'}</button>` : '';
const enVille = () => QUARTIERS.flatMap(q => q.lecons ?? []), surLeFil = () => QUARTIERS.flatMap((q, k) => q.lecons ? idsDe(k) : []); // ordre des lumières dans la ville, et ordre des ampoules sur la guirlande
let C = null, tourner = () => {};

function relief(neuve) {
  const n = surChemin().length, p = prochaine(), clos = p === 'fini', fil = surLeFil(), rang = clos ? TOTAL - 1 : fil.indexOf(p ?? 'oiseau'), K = Math.floor(rang / 5), de = neuve && fil.includes(neuve) ? neuve : null;
  app.classList.add('en-relief');
  app.innerHTML = nb(`${enTete(allumees(n), bascule())}<div class="quai"><section class="fiche" id="fiche" aria-live="polite"></section>${barreOnglets()}</div><main class="relief ${veille() ? 'veille' : ''}" id="accueil"><div class="nuit-etoilee"><i style="opacity:${n / TOTAL}"></i></div><h2 class="plaque"><span></span><i></i></h2><p class="astuce"></p><button class="rond tour" id="avant">${ico('<path d="M14.500 5L8 12l6.500 7"/>')}</button><div class="lampes"></div><button class="rond tour" id="apres">${ico('<path d="M9.500 5L16 12l-6.500 7"/>')}</button></main>`);
  const main = $('.relief'), lampes = $('.lampes'), vivante = f => () => { if (main.isConnected && FILOU.moteur) f(); };
  let vu = -1, cible = de ? qDe(de) : K, places = '', ensuite = null;
  $('.nuit-etoilee').insertAdjacentHTML('afterbegin', `<svg viewBox="0 0 360 200" preserveAspectRatio="xMidYMin slice" aria-hidden="true">${etoiles}</svg>`);
  const nom = k => QUARTIERS[(k + QUARTIERS.length) % QUARTIERS.length].nom, compte = k => nb(QUARTIERS[k].lecons ? `${finies(k)} sur 5` : 'En chantier');
  let haut = clos && !de; // on regarde toute la ville d'en haut
  const astuce = () => { $('.astuce').textContent = haut ? 'Touche un quartier pour y descendre.' : etat.tourne ? '' : 'Fais tourner la ville du doigt.'; }, appris = () => { if (!etat.tourne) { etat.tourne = 1; garder(); } astuce(); };
  function situer() { // la fiche parle d'une leçon d'un autre quartier que celui qu'on regarde : elle le dit, sans changer de hauteur
    const e = $('#fiche .quand'), q = LECONS[surFiche] ? qDe(surFiche) : -1; if (!e || q < 0 || de && vu === qDe(de)) return; e.dataset.dit ??= e.textContent; e.style.minHeight = `${e.offsetHeight}px`;
    e.textContent = q === vu ? e.dataset.dit : nb(`${statut(surFiche, p) === 'ici' ? 'Ta prochaine lumière' : 'Une autre lumière'} : ${QUARTIERS[q].nom}`);
  }
  function devant(k) { // un autre quartier passe devant : son nom, ses cinq ampoules
    vu = k; const Q = QUARTIERS[k]; $('.plaque span').textContent = Q.nom; $('.plaque i').textContent = compte(k); $('#avant').setAttribute('aria-label', `Quartier précédent : ${nom(k - 1)}`); $('#apres').setAttribute('aria-label', `Quartier suivant : ${nom(k + 1)}`);
    lampes.innerHTML = Q.lecons ? idsDe(k).map(id => { const s = statut(id, p); return `<button class="ampoule ${s}" data-id="${id}" aria-pressed="${id === surFiche}" aria-label="${LECONS[id].titre}, ${DITS[s]}">${picto(id)}</button>`; }).join('') : ''; places = '';
    lampes.querySelectorAll('.ampoule').forEach(b => { b.onclick = () => { son('clic'); fiche(b.dataset.id); viser($('#fiche h2')); }; }); situer();
  }
  devant(cible); fiche(p); astuce(); scrollTo(0, 0);
  const sens = d => () => { son('clic'); tourner((cible + d + QUARTIERS.length) % QUARTIERS.length); annoncer(`${nom(cible)}, ${compte(cible)}`); appris(); };
  $('#avant').onclick = sens(-1); $('#apres').onclick = sens(1);
  const hauteur = oui => { haut = oui; C?.survoler(oui); astuce(); };
  tourner = k => { cible = k; if (!C) return devant(k); hauteur(false); C.aller(k); };
  FILOU.eveiller().then(M => {
    if (!main.isConnected) return; if (!M || !FILOU.moteur) return accueil('ville'); // la 3D n'a pas pu s'ouvrir : la 2D
    main.prepend(FILOU.boite); M.vue('ville'); C = M.cite; hauteur(haut); FILOU.casque(false); FILOU.sujet(false); FILOU.nourrir(); FILOU.vers(flamme().etat === 'braise' ? 'dort' : 'calme');
    const montrer = (faites, jusque, net) => C.etat(enVille().map(x => faites.includes(x)), fil.map(x => faites.includes(x)), jusque, net);
    M.suivre(() => {
      if (!main.isConnected) return; if (C.devant !== vu) devant(C.devant); if (ensuite) { setTimeout(vivante(ensuite), 600); ensuite = null; }
      main.classList.toggle('pose', C.pose); if (!C.pose) return; const ou = M.points(), cle = ou.map(a => a.map(Math.round)).join(); if (cle === places) return; places = cle; // rien ne bouge : on ne touche pas à la page
      lampes.querySelectorAll('.ampoule').forEach((b, i) => { b.style.transform = `translate(${ou[i][0].toFixed(1)}px,${ou[i][1].toFixed(1)}px)`; });
    });
    if (!de) { montrer(etat.faites, rang, true); C.aller(cible, 'loin'); C.aller(cible); return; } // on arrive de haut, puis on descend dans son quartier
    // La lumière qu'on vient d'allumer s'allume dans la ville, puis le courant file jusqu'à la suivante, au besoin dans le quartier d'à côté.
    const avant = etat.faites.filter(x => x !== de), ici = fil.indexOf(de); montrer(avant, Math.min(ici, rang), true); C.aller(cible, 'pres'); lampes.querySelector(`[data-id=${de}]`).classList.replace('fait', 'ferme');
    ensuite = () => { // comptée depuis la première image : préparer la 3D peut bloquer l'écran un moment
      montrer(etat.faites, Math.min(ici, rang)); C.eclater(enVille().indexOf(de), ici); FILOU.vers(LECONS[de].grave ? 'fier' : 'joie', 1800, 'calme'); const b = lampes.querySelector(`[data-id=${de}]`); b?.classList.replace('ferme', 'fait'); b?.classList.add('neuve');
      setTimeout(vivante(() => { montrer(etat.faites, rang); if (clos) hauteur(true); else if (cible === qDe(de) && K !== cible) setTimeout(vivante(() => { if (cible === qDe(de)) tourner(K); }), 800); }), 1100); // un quartier fini : le temps de le voir allumé, puis on passe au suivant
    };
  });
  /* Le doigt : glisser fait tourner ; un appui montre toute la ville, un autre descend dans un quartier */
  let doigt = null, x0 = 0, y0 = 0, x = 0, t = 0, vite = 0, glisse = false;
  main.onpointerdown = e => { if (doigt !== null || e.button) return; doigt = e.pointerId; x0 = x = e.clientX; y0 = e.clientY; t = e.timeStamp; vite = 0; glisse = false; };
  main.onpointermove = e => {
    if (e.pointerId !== doigt || !C) return; if (!glisse) { if (Math.abs(e.clientX - x0) < 8) return; glisse = true; x = e.clientX; main.setPointerCapture(doigt); appris(); }
    const d = (e.clientX - x) * 2.3 / main.clientWidth, dt = Math.max(8, e.timeStamp - t); vite += (d / dt - vite) * .5; x = e.clientX; t = e.timeStamp; C.tirer(d);
  };
  main.onpointerup = main.onpointercancel = e => {
    if (e.pointerId !== doigt) return; doigt = null; if (!C) return;
    if (glisse) { cible = C.lacher(e.timeStamp - t > 80 ? 0 : vite * 160); setTimeout(() => { glisse = false; }); return; }
    if (e.type === 'pointercancel' || e.target.closest('button') || Math.abs(e.clientY - y0) > 10) return; // un balayage vers le haut n'est pas un appui
    if (!haut) { if (e.clientY < (lampes.firstElementChild?.getBoundingClientRect().top ?? Infinity)) { son('clic'); hauteur(true); } return; } // de près : on prend de la hauteur ; entre deux ampoules, l'appui visait une ampoule
    const r = main.getBoundingClientRect(), k = FILOU.moteur?.toucher(e.clientX - r.left, e.clientY - r.top) ?? -1; son('clic'); tourner(k < 0 ? cible : k); // d'en haut : on descend dans ce quartier, ou on revient dans le sien
  };
  main.addEventListener('click', e => { if (glisse) { e.stopPropagation(); e.preventDefault(); } }, true); // on a fait tourner en partant d'une ampoule : ce n'était pas un appui
}
