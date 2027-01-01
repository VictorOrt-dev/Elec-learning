// Les trois écrans d'accueil : « La ville » (le chemin), « Ce soir » (les jeux du jour), « Mes lumières » (ce que je sais, mes réglages).
// La ville est un seul paysage de nuit qui monte de la rue à l'horizon : une guirlande la traverse, une ampoule par leçon.
const PICTO = { // 24 x 24, au trait
  lampe: 'M3 9.5h9l5-3v11l-5-3H3ZM20 8l1.5-1M20.5 12H22M20 16l1.5 1', oiseau: 'M2 19h20M7 16c-2-5 1-9 5-9 1-3 5-3 6 0l3 1-3 1c0 5-4 7-8 7L5 18M11 16v3M14 15.5V19', ascenseur: 'M5 3h14v18H5ZM12 3v18M7.2 13l1.3-2 1.3 2M14.2 11l1.3 2 1.3-2', corps: 'M12 6.500a2 2 0 1 0-.1 0M12 9v6M7 11l5-1.500 5 1.500M9 21l3-6 3 6', guirlande: 'M2 6q10 6 20 0M6 8v3M12 9v3M18 8v3M6 15a2 2 0 1 0-.1 0M12 16a2 2 0 1 0-.1 0M18 15a2 2 0 1 0-.1 0',
  piles: 'M4 8h6v12H4ZM6 8V5.500h2V8M14 8h6v12h-6ZM16 8V5.500h2V8M7 12v4M5 14h4M15 14h4', compteur: 'M12 3q7 8 7 12a7 7 0 0 1-14 0q0-4 7-12ZM9 15.500a3 3 0 0 0 3 3', grillepain: 'M4 11h15v9H4ZM7 11V6q0-2 2-2h5q2 0 2 2v5M19 14h2.500M8 16h7', multiprise: 'M2 8h20v8H2ZM6.500 12h.1M12 12h.1M17.500 12h.1M12 16v5', gardien: 'M2 12q10-11 20 0-10 11-20 0ZM12 15a3 3 0 1 0-.1 0',
  court: 'M13 2L5 14h6l-1 8 9-12h-7Z', disjoncteur: 'M3 18h4M7 18L17 7M17 18h4M14 6l3.500.500L18 10', terre: 'M12 3v9M4 12h16M7 16h10M10 20h4', personne: 'M12 2l8 3v7q0 7-8 10-8-3-8-10V5ZM12 8v4M12 15.500v.1', enquete: 'M15 15l6 6M10 17a7 7 0 1 0-.1 0',
  aimant: 'M5 3v9a7 7 0 0 0 14 0V3h-4.500v9a2.500 2.500 0 0 1-5 0V3ZM5 7h4.500M14.500 7H19', moteur: 'M12 13.500a1.500 1.500 0 1 0-.1 0M12 10.500q-4-7 1-8 4 1 0 8M13.300 13q8 1 6.500 5.500-3.500 2.500-7.500-4M10.700 13q-4 7-7.500 4-1-4.500 6.500-5.500', dynamo: 'M12 21a9 9 0 1 0-.1 0M12 3v18M3 12h18M12 13.500a1.500 1.500 0 1 0-.1 0', chargeur: 'M6 2.500h12v19H6ZM12.500 7L9.500 12.500h5L11.500 18', trottinette: 'M6 20a2 2 0 1 0-.1 0M19 20a2 2 0 1 0-.1 0M8 18h7.500q0-3 2-4L15 4h-3.500',
  volet: 'M4 3h16v18H4ZM4 7h16M4 11h16M4 15h16', garage: 'M3 21V9l9-6 9 6v12M7 21v-9h10v9M7 15h10M7 18h10', escalator: 'M3 20h4L17 9h4M3 14h3L15 4h4', portail: 'M3 21V6M21 21V6M3 10h7v9H3M21 10h-7v9h7M6.500 10v9M17.500 10v9', cabine: 'M6 8h12v13H6ZM12 8v13M9 5l3-3 3 3', tapis: 'M8 6h8v7H8ZM2 14h20M6 20a3 3 0 1 0-.1 0M18 20a3 3 0 1 0-.1 0M6 20h12', rouge: 'M4 15h16v6H4ZM7 15q0-7 5-7t5 7M12 2v2M5 5l1.500 1.500M19 5l-1.500 1.500',
  rideau: 'M4 3v18M20 3v18M7 7h2M11 7h2M15 7h2M7 12h2M11 12h2M15 12h2M7 17h2M11 17h2M15 17h2', cadenas: 'M5 11h14v10H5ZM8 11V8a4 4 0 0 1 8 0v3M12 15v2', arretee: 'M3 3h18v13H3ZM8 21h8M12 16v5M9 7l6 5M15 7l-6 5',
  barrage: 'M3 7q2.500-2 5 0M3 12q2.500-2 5 0M10 3h4l5 18h-9ZM3 17q2.500-2 5 0', pylone: 'M7 21L11 5l1-3 1 3 4 16M8.500 15l6-6M15.500 15l-6-6M5 9h14M7.500 5h9', transfo: 'M8 4v16M16 4v16M5 7h6M5 12h6M5 17h6M13 9h6M13 15h6M8 4h8M8 20h8', equilibre: 'M3 18a9 9 0 0 1 18 0M12 18V11M12 5V4M5 9l-1-1M19 9l1-1', tempete: 'M12 3l5 7h-3l4 6H6l4-6H7ZM12 16v5M3 21h6M15 21h6',
  contrepoids: 'M12 7.500a2.500 2.500 0 1 0-.1 0M9.500 5v8M14.500 5v3M5 13h8v8H5ZM13.500 8h5v9h-5ZM13.500 11h5M13.500 14h5', treuil: 'M12 16a4 4 0 1 0-.1 0M7 5a9 9 0 0 0 0 14M17 5a9 9 0 0 1 0 14M12 12v.1', parachute: 'M5 2v20M19 2v20M8 6h8v9H8ZM2.500 17v4M7.500 17v4M16.500 17v4M21.500 17v4', palier: 'M3 3v14h8V3M13 17h8M13 17v4M3 21h8M7 9v4M5.500 11.500L7 13l1.500-1.500', appel: 'M6 3h3l2 5-2.500 1.500a11 11 0 0 0 6 6L16 13l5 2v3a3 3 0 0 1-3 3A15 15 0 0 1 3 6a3 3 0 0 1 3-3ZM15 3a6 6 0 0 1 6 6' };
const picto = id => ico(`<path d="${PICTO[id]}"/>`);

const HB = 452; // hauteur d'un quartier
const XA = [46, 113, 180, 247, 314], YA = [370, 379, 382, 379, 370];
const idsDe = k => k ? QUARTIERS[k].lecons : ordreRue();
const attache = (k, i) => [XA[k % 2 ? 4 - i : i], YA[i]];
// Le câble d'un quartier : il arrive d'en bas, passe par les cinq ampoules, et repart vers le haut de l'autre côté. n : ampoules atteintes, 6 pour tout.
function cable(k, n = 6) {
  const a = k % 2 ? 350 : 10, b = 360 - a, [x1, y1] = attache(k, 0); let d = `M${a} ${k ? HB : 418}V392Q${a} 358 ${x1} ${y1}`, x0 = x1, y0 = y1;
  for (const [x, y] of [1, 2, 3, 4].slice(0, n - 1).map(i => attache(k, i))) { d += `Q${(x0 + x) / 2} ${Math.max(y0, y) + 7} ${x} ${y}`; x0 = x; y0 = y; }
  return n > 5 ? d + `Q${b} 370 ${b} 338V0` : d;
}
/* Un quartier est une photo de la ville en relief, une par lumière allumée (node outils/ilots.mjs) : le téléphone affiche une image, sans rien calculer.
   Seuls glissent, grossissent ou s'estompent des calques entiers : rien n'est redessiné quand on fait défiler. */
// shortcut: la photo suit le nombre de leçons finies, dans l'ordre du chemin. Qui les joue dans le désordre voit le bon nombre de lumières, pas toujours à la bonne place ; une photo par lumière si un testeur s'en étonne.
const ECHELLE = [1, 1, 1, 1, .9, 1, 1, .8, .94]; // les tours prennent un peu de recul
const photo = (k, ids) => `ilots/${k}-${ids.length}${k === 0 && ids.length === 2 && ids.includes('ascenseur') ? '-ascenseur' : ''}.webp`, faitesDe = k => QUARTIERS[k].lecons ? idsDe(k).filter(id => etat.faites.includes(id)) : [];
const ilot = k => `<div class="ilot" aria-hidden="true" style="--e:${ECHELLE[k]};--x:${k === 8 ? 0 : k % 2 ? 5 : -5}%;--r:${-k * 1.7}s"><i class="halo" style="opacity:${faitesDe(k).length / 5}"></i><div class="porte"><img src="${photo(k, faitesDe(k))}" alt="" width="400" height="560" decoding="async" draggable="false"></div></div>`;
const nuage = (k, i) => `<i class="nuage" style="top:${[12, 58][i]}%;--d:${[70, 96][i]}s;--r:${-(k * 23 + i * 41)}s;--t:${[1, .7][i]}"></i>`;
const PILE = '<g transform="translate(10 432)"><rect x="-4" y="-17" width="8" height="5" fill="#C6CCDA"/><rect x="-8" y="-13" width="16" height="30" rx="3" fill="#E9ECF3"/><rect x="-8" y="-13" width="16" height="10" rx="3" fill="#FFB020"/></g>';
// Au loin, la grande ville : chaque leçon finie y allume des fenêtres. Un seul dessin fixe par quartier.
function horizon(k) {
  const hasard = i => (Math.sin((k * 7 + i) * 12.9898) * 43758.5453 % 1 + 1) % 1, part = surChemin().length / TOTAL * .6; let tours = '', fenetres = '';
  for (let i = 0, x = -6; x < 370; i++) {
    const l = 16 + hasard(i) * 26, h = 46 + hasard(i + 40) * 120; tours += `M${x.toFixed(1)} 210v${-h.toFixed(1)}h${l.toFixed(1)}v${h.toFixed(1)}Z`;
    for (let y = 219 - h; y < 196; y += 13) for (let c = x + 5; c < x + l - 6; c += 9) if (hasard(i * 31 + y + c) < part) fenetres += `M${c.toFixed(1)} ${y.toFixed(1)}h3.5v5h-3.5Z`;
    x += l + 1;
  }
  return `<svg class="horizon" viewBox="0 0 360 210" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><path d="${tours}"/><path class="fen" d="${fenetres}"/></svg>`;
}
const FUMEE = '<span class="fumee"><i></i><i></i><i></i></span>'; // la cheminée de la maison
const decor = k => `<i class="teinte"></i>${horizon(k)}${k === 1 ? FUMEE : ''}${nuage(k, 0)}${nuage(k, 1)}${ilot(k)}<svg class="terrain" viewBox="0 0 360 ${HB}" aria-hidden="true"><path class="cable" d="${cable(k)}"/><path class="cable vif"/>${k ? '' : PILE}</svg><svg class="terrain passage" viewBox="0 0 360 ${HB}" aria-hidden="true"><path class="flux passe"/></svg>`; // le courant a son calque : lui seul se redessine
const LOINTAIN = k => `<i class="soleil"></i>${nuage(k, 0)}${ilot(k)}<svg class="terrain" viewBox="0 0 360 400" aria-hidden="true"><path class="cable" d="M10 400V350Q10 318 60 306"/></svg>`;
const CIEL = `<div class="voute"><i class="etoiles"></i></div><i class="aube"></i>`;
function profondeur(main) { // les îlots et les étoiles ne défilent pas à la même vitesse ; hors de l'écran, plus rien ne bouge
  const etoiles = $('.etoiles', main), blocs = [...main.querySelectorAll('.bloc')].map(b => [b, $('.ilot', b)]), vus = new IntersectionObserver(e => e.forEach(x => x.target.classList.toggle('vu', x.isIntersecting)), { rootMargin: '-50px 0px -150px' }); blocs.forEach(([b]) => vus.observe(b));
  blocs.forEach(([, i]) => { i.onclick = () => { son('clic'); if (!REDUIT) $('.porte', i).animate([{ transform: 'none' }, { transform: 'scale(1.05,.93)' }, { transform: 'scale(.97,1.05) translateY(-3%)' }, { transform: 'scale(1.01,.99)' }, { transform: 'none' }], { duration: 520, easing: 'ease-out' }); }; });
  if (REDUIT) return;
  let prevu = false; const placer = () => {
    prevu = false; if (!main.isConnected) return removeEventListener('scroll', demander);
    const H = innerHeight, ou = blocs.map(([b]) => b.getBoundingClientRect()); // tout lire, puis tout écrire
    blocs.forEach(([, i], n) => { const { top, bottom, height } = ou[n]; if (bottom > -200 && top < H + 200) i.style.transform = `translate3d(0,${(-34 * Math.max(-1, Math.min(1, (top + height / 2) / H - .42))).toFixed(1)}px,0)`; });
    etoiles.style.transform = `translate3d(0,${(scrollY * .55 % 290).toFixed(1)}px,0)`;
  }, demander = () => { if (!prevu) { prevu = true; requestAnimationFrame(placer); } };
  addEventListener('scroll', demander, { passive: true }); placer();
}
function poserFilou() { // il attend sur la prochaine ampoule, entre les deux s'il y a le choix ; tout est allumé : il est sur le dernier îlot
  const ici = [...app.querySelectorAll('.ampoule.ici')], b = ici[0]?.closest('.bloc') ?? $('.loin-la'), x = ici.length ? ici.reduce((a, e) => a + parseFloat(e.style.left), 0) / ici.length : 26;
  b.classList.toggle('a-droite', x < 45); // le nom du quartier se met de l'autre côté
  b.insertAdjacentHTML('beforeend', `<i class="luciole" style="left:${x}%;top:${ici.length ? ici[0].style.top : '64%'}" aria-hidden="true">${flamme().etat === 'braise' ? '<img src="filou/dort.webp" alt="">' : '<i><img src="ilots/filou.webp" alt=""></i>'}</i>`);
}
function eclore(k, id) { // la lumière gagnée : la photo d'avant s'efface sur la nouvelle
  const porte = $(`.bloc[data-k="${k}"] .porte`), avant = new Image(400, 560); avant.src = photo(k, faitesDe(k).filter(x => x !== id)); porte.append(avant);
  avant.animate([{ opacity: 1 }, { opacity: 1, offset: .35 }, { opacity: 0 }], { duration: 1500, fill: 'forwards' }).onfinish = () => avant.remove(); porte.animate([{ transform: 'none' }, { transform: 'scale(1.05)', offset: .5 }, { transform: 'none' }], { duration: 1500, easing: 'ease-in-out' });
}

let onglet = 'ville';
const ONGLETS = { ville: ['La ville', 'M3 21V11l5-4 5 4v10M13 21V5h8v16M6.500 21v-4h3v4M16.500 9h1M16.500 13h1M16.500 17h1M2 21h20'], soir: ['Ce soir', 'M20 14.500A8.500 8.500 0 1 1 9.500 4a7 7 0 0 0 10.500 10.500ZM17 3v4M15 5h4'], moi: ['Mes lumières', 'M9 18h6M10 21h4M12 3a6 6 0 0 0-3.500 11q.8.700 1 2h5q.2-1.300 1-2A6 6 0 0 0 12 3Z'] };
const barreOnglets = () => `<nav class="onglets" aria-label="Écrans">${Object.entries(ONGLETS).map(([k, [t, d]]) => `<button data-onglet="${k}" ${k === onglet ? 'aria-current="page"' : ''}>${ico(`<path d="${d}"/>`)}${t}</button>`).join('')}</nav>`;
const allumees = n => n ? `${n} lumière${n > 1 ? 's' : ''} sur ${TOTAL}` : 'La ville est dans le noir';

function accueil(o = onglet, neuve = null) { // neuve : la leçon qu'on vient de finir, le courant repart d'elle
  noterJour(); onglet = o;
  if (etat.depart === null && !etat.faites.length && !etat.reprise) return bienvenue();
  app.className = 'a-onglets'; ({ ville, soir: ceSoir, moi: mesLumieres })[onglet](neuve);
  app.querySelectorAll('[data-onglet]').forEach(b => { b.onclick = () => { if (b.dataset.onglet === onglet && onglet !== 'ville') return scrollTo(0, 0); son('clic'); accueil(b.dataset.onglet); viser($('h1')); }; });
  if ($('#bascule')) $('#bascule').onclick = () => { son('clic'); etat.chemin = !etat.chemin; garder(); accueil('ville'); viser($('h1')); };
  if ($('#feu')) $('#feu').onclick = () => { son('clic'); accueil('soir'); viser($('.motflamme')); };
}

/* ---------- 1. La ville ---------- */
const statut = (id, p) => etat.faites.includes(id) ? 'fait' : id === p || p === null && ['oiseau', 'ascenseur'].includes(id) ? 'ici' : dispensee(id) ? 'saut' : 'ferme';
const DITS = { fait: 'allumée', ici: 'à allumer maintenant', saut: 'tu peux la sauter, ou la jouer quand tu veux', ferme: 'pas encore ouverte' };
// Après un jour sans jouer, la ville tourne au ralenti, sombre mais entière. Rien n'est perdu, et la première leçon la relance.
const veille = () => flamme().etat === 'braise'; let enVeille = false;
function ville(neuve) {
  if (enRelief()) return relief(neuve);
  lasse = FILOU.moteur?.souffre && !etat.chemin ? 'La 3D allait trop lentement sur ce téléphone. Voici la ville en 2D.' : ''; if (lasse) { etat.chemin = true; garder(); }
  const n = surChemin().length, p = prochaine(), clos = p === 'fini', K = clos ? QUARTIERS.length : Math.max(0, qDe(p ?? 'oiseau'));
  app.innerHTML = nb(`${enTete(allumees(n), bascule())}<div class="quai"><section class="fiche" id="fiche" aria-live="polite"></section>${barreOnglets()}</div><main class="ville ${veille() || enVeille && neuve && !REDUIT ? 'veille' : ''}" id="accueil">${QUARTIERS.map((q, k) => {
    if (!q.lecons) return `<section class="bloc loin-la"><h2 class="plaque"><span>${q.nom}</span><i>En chantier</i></h2></section>`;
    return `<section class="bloc" data-k="${k}" data-q="${k}"><h2 class="plaque"><span>${q.nom}</span><i>${finies(k)} sur 5</i></h2>${idsDe(k).map((id, i) => { const [x, y] = attache(k, i), s = statut(id, p); return `<button class="ampoule ${s}" data-id="${id}" style="left:${x / 3.6}%;top:${y / HB * 100}%" aria-label="${LECONS[id].titre}, ${DITS[s]}">${picto(id)}</button>`; }).join('')}</section>`; }).join('')}</main>`);
  $('.loin-la').insertAdjacentHTML('afterbegin', LOINTAIN(QUARTIERS.length - 1)); $('.ville').insertAdjacentHTML('afterbegin', CIEL); // les dessins après nb() : ses espaces insécables casseraient les tracés
  app.querySelectorAll('.bloc[data-k]').forEach(b => {
    b.insertAdjacentHTML('afterbegin', decor(+b.dataset.k));
    const k = +b.dataset.k, ids = idsDe(k), i = k < K ? 6 : k > K ? 0 : ids.indexOf(p ?? 'oiseau') + 1;
    if (i) { $('.vif', b).setAttribute('d', cable(k, i)); $('.passe', b).setAttribute('d', cable(k, i)); }
  });
  $('.aube').style.opacity = n / TOTAL; $('.soleil').style.transform = `translateY(${(1 - n / TOTAL) * 260}px)`; // le soleil se lève quand tout est allumé
  if (!veille()) setTimeout(() => $('.ville')?.classList.remove('veille'), 500); enVeille = veille(); // la première leçon après une absence : la ville se rallume sous les yeux
  poserFilou(); profondeur($('.ville'));
  app.querySelectorAll('.ampoule').forEach(b => { b.onclick = () => { son('clic'); fiche(b.dataset.id); viser($('#fiche h2')); }; }); // au clavier, la fiche est de l'autre côté des 40 ampoules
  fiche(p); const cible = $('.ampoule.ici') ?? $('.loin-la .plaque'), de = neuve && $(`.ampoule[data-id=${neuve}]`);
  montrerAmpoule(de && !REDUIT ? de : cible);
  if (de && !REDUIT) { // la lumière qu'on vient d'allumer, puis le courant qui file jusqu'à la suivante
    de.classList.add('neuve'); eclore(qDe(neuve), neuve); setTimeout(() => cible.isConnected && montrerAmpoule(cible, true), cible.closest('.bloc') === de.closest('.bloc') ? 700 : 1600); // un quartier fini : le temps de le voir s'illuminer
    const b = cible.closest('[data-k]'), k = +b?.dataset.k, i = b ? idsDe(k).indexOf(cible.dataset.id) + 1 : 0, vif = b && $('.vif', b);
    if (vif) { const L = vif.getTotalLength(), a = $('.passe', b); a.setAttribute('d', cable(k, Math.max(1, i - 1))); const L0 = i > 1 ? a.getTotalLength() : 0; a.setAttribute('d', cable(k, i)); vif.style.strokeDasharray = L; for (const x of [vif, a]) x.animate(x === vif ? [{ strokeDashoffset: L - L0 }, { strokeDashoffset: 0 }] : [{ opacity: 0 }, { opacity: 0 }, { opacity: 1 }], { duration: 1300, delay: 300, fill: 'backwards', easing: 'ease-in-out' }); }
  }
}
function montrerAmpoule(el, doux) {
  const haut = $('.haut').offsetHeight, bas = $('.quai').offsetHeight, r = el.getBoundingClientRect();
  scrollTo({ top: scrollY + r.bottom - haut - (innerHeight - haut - bas) * .94, behavior: doux && !REDUIT ? 'smooth' : 'instant' });
}
// La fiche, en bas : la leçon qu'on vient de toucher, ou la prochaine.
let surFiche = null, lasse = ''; // lasse : pourquoi on vient de quitter la 3D
function fiche(id) {
  surFiche = id;
  const f = $('#fiche'), p = prochaine(), n = surChemin().length, s = LECONS[id] && statut(id, p), l = LECONS[id], q = qDe(id), Q = QUARTIERS[q];
  app.querySelectorAll('.ampoule').forEach(b => b.setAttribute('aria-pressed', b.dataset.id === id));
  const dejaCeJour = etat.journal.some(x => jour(new Date(x.fin)) === jour()), seuil = q > 0 && !finies(q) && finies(q - 1) === 5;
  const quand = presenter() || lasse || (seuil ? `${QUARTIERS[q - 1].fini} ${Q.arrivee}` : n && dejaCeJour ? 'C’est tout pour aujourd’hui. La suite t’attend demain, ou maintenant si tu en as envie.' : SURETE.includes(id) && q < etat.depart ? 'Une leçon de sécurité : personne ne la saute.' : veille() ? 'La ville a tourné au ralenti. Tout est là : une leçon, et elle repart.' : n ? 'Ta prochaine lumière' : 'Ta première lumière, environ 4 minutes');
  const entamee = etat.reprise?.id === p && etat.reprise.i, mise = !entamee && parie(p);
  const retour = `<button class="lien" id="revenir">${p === 'fini' ? 'Fermer' : 'Ma prochaine leçon'}</button>`;
  f.innerHTML = nb(id === 'fini' ? `${presenter() && `<p class="quand">${presenter()}</p>`}<h2>Tout est allumé.</h2><p>Tu sais raconter le chemin du courant, du barrage à ta lampe, et la journée d’une ascensoriste. Raconter, pas y toucher : ça, c’est un métier. La suite, un métier à la fois, est en chantier. On t’a fait essayer l’app ? Envoie ton bilan.</p><button class="btn" id="bilan-haut">Copier mon bilan</button>`
    : id === null || s === 'ici' && p === null ? `<h2>Que veux-tu comprendre ensuite ?</h2><div class="choix">${choixHtml()}</div>`
      : s === 'ici' ? `<p class="quand">${quand}</p><h2>${l.titre}</h2><p>${mise ? `Tu as parié : « ${mise} ».` : l.objet}</p><button class="btn" id="go">${entamee ? 'Reprendre la leçon' : mise ? 'Vérifier mon pari' : seuil ? Q.entrer : n ? 'Commencer la leçon' : 'Allumer la première lumière'}</button>`
        : s === 'fait' ? `<p class="quand">Tu sais déjà ça</p><h2>${l.sais}</h2><div class="deux-boutons"><button class="btn clair" data-revoir="${id}">Refaire la leçon</button>${retour}</div>`
          : s === 'saut' || etat.ouvert ? `<p class="quand">${s === 'saut' ? 'Tu peux la sauter' : 'Ouverte pour tester'}</p><h2>${l.titre}</h2><p>${l.objet}</p><div class="deux-boutons"><button class="btn clair" data-revoir="${id}">La jouer</button>${retour}</div>`
            : `<p class="quand">Pas encore allumée</p><h2>${l.titre}</h2><p>Cette lumière t’attend : tu en allumes une par leçon.</p><button class="btn clair" id="revenir">Ma prochaine leçon</button>`);
  if ($('#go')) $('#go').onclick = () => { son('clic'); jouer(p); };
  if ($('#revenir')) $('#revenir').onclick = () => { son('clic'); fiche(p); viser($('#fiche h2')); if ($('.relief')) tourner(Math.max(0, p === 'fini' ? C.devant : qDe(p ?? 'oiseau'))); else montrerAmpoule($('.ampoule.ici') ?? $('.loin-la .plaque'), true); };
  if ($('#bilan-haut')) $('#bilan-haut').onclick = e => copier(e.target, bilan(), 'Bilan copié');
  f.querySelectorAll('[data-revoir]').forEach(b => { b.onclick = () => jouer(id, etat.faites.includes(id)); });
  f.querySelectorAll('[data-choix]').forEach(b => { b.onclick = () => { choisir(b.dataset.choix); jouer(b.dataset.choix); }; });
}

/* ---------- 2. Ce soir ---------- */
function ceSoir() {
  const n = etat.faites.length, s = etat.soirs[jour()] ?? {}, l = n > 1 ? aRevoir() : [], idee = n > 1 && (s.eleve?.[0] ?? ideeDuSoir());
  app.innerHTML = nb(`${enTete('Ce soir')}<div class="quai">${barreOnglets()}</div><main class="soiree-ecran"><div class="firmament"></div>${joursJoues() ? `<p class="motflamme">${motFlamme()}</p>` : ''}<p class="cielmot">${n ? motCiel() : 'Allume ta première lumière, dans la ville. Ici, chaque jour où tu joues ajoute une étoile à ton ciel.'}</p>${n ? `
<button class="affiche" id="t-panne"><b>La panne du soir</b><span>${s.panne ? `Trouvée en ${pl(s.panne.length, 'essai')}. Revoir mon résultat.` : 'Un fil est coupé dans la rue. Trouve où. Deux minutes, la même pour tout le monde.'}</span></button>
${idee ? `<button class="affiche" id="t-eleve"><b>Apprends-lui</b><span>${s.eleve ? 'Filou a compris, grâce à toi.' : `${seTrompe(idee)} Explique-lui, une minute.`}</span><span class="reve"><span class="bulle">« ${s.eleve ? IDEES[idee][1][1] : IDEES[idee][0]} »</span><img src="filou/${s.eleve ? 'fier' : IDEES[idee].slice(1).some(r => r[2]) ? 'serieux' : 'pense'}.webp" alt=""></span></button>` : n > 1 ? '<p class="cielmot">Filou n’a pas de question ce soir. Allume une lumière, il en aura une autre.</p>' : ''}
${n > 1 ? `<button class="affiche" id="t-ronde"><b>Vrai ou mythe ?</b><span>${s.ronde ? `${s.ronde[0]} sur ${s.ronde[1]}. La suite demain.` : l.length ? `${pl(l.length, 'carte')} à retourner, une minute.` : 'Rien à revoir ce soir.'}</span></button>` : ''}
${n > 4 || etat.depart ? `<button class="affiche" id="essai"><b>${LECONS.clim.accroche}</b><span>Une leçon d’essai, hors électricité. ${etat.faites.includes('clim') ? 'La refaire.' : 'Dis-nous si ça te plaît.'}</span></button>` : ''}` : '<button class="btn" data-onglet="ville">Aller dans la ville</button>'}</main>`);
  $('.firmament').append(cadre('ciel', { n: Math.max(1, joursJoues()) })); if (!joursJoues()) $('.firmament .dessin').innerHTML = '';
  $('.firmament svg').insertAdjacentHTML('beforeend', Array.from({ length: TOTAL }, (_, i) => `<rect x="${(5 + i * 354 / TOTAL).toFixed(1)}" y="${225 + i * 7 % 3 * 7}" width="5" height="6" fill="${i < n ? '#FFD277' : '#12151F'}"/>`).join('')); // une fenêtre par leçon finie
  if (joursJoues()) FILOU.placer($('.firmament'), flamme().etat === 'braise' ? 'dort' : 'calme');
  const image = (id, nom, pose) => $(id)?.prepend(cadre(nom, pose));
  image('#t-panne', 'poteaux', { p: { n: 8, k: 5 }, etats: { 1: true, 5: true, 6: false }, coupe: !!s.panne }); image('#t-ronde', ...(VIGNETTES[CARTES[l[0]]?.[0]] ?? VIGNETTES.lampe)); image('#essai', 'cycle', {});
  brancherTuiles(); if ($('#essai')) $('#essai').onclick = () => { son('clic'); jouer('clim', etat.faites.includes('clim')); };
  scrollTo(0, 0);
}

/* ---------- 3. Mes lumières ---------- */
const OUVRIR = () => etat.ouvert ? 'Refermer les leçons à venir' : 'Pour les essais : ouvrir toutes les leçons';
function mesLumieres() {
  const n = surChemin().length;
  app.innerHTML = nb(`${enTete('Mes lumières')}<div class="quai">${barreOnglets()}</div><main class="corps moi"><p class="grand">${n ? `<b>${n}</b> ${n > 1 ? 'choses que tu sais expliquer' : 'chose que tu sais expliquer'}` : 'Chaque leçon finie laisse ici ce que tu sais expliquer.'}</p><section class="souvenir" id="souvenir" aria-live="polite"></section>
${mesWattheures()}${QUARTIERS.map((q, k) => q.lecons && (k === 0 || finies(k) || k <= etat.depart || k === qDe(prochaine())) ? `<section><h2 class="titre2">${q.nom}</h2><p class="petit">${q.sous}</p><div class="mur-photos">${idsDe(k).map(id => etat.faites.includes(id) ? `<button class="photo" data-souvenir="${id}" aria-label="${LECONS[id].titre}"></button>` : `<span class="photo vide" role="img" aria-label="${LECONS[id].titre}, pas encore allumée">${picto(id)}</span>`).join('')}</div></section>` : '').join('')}
<section class="reglages"><button class="lien" id="tester">${etat.depart ? 'Refaire le test de départ' : 'Tu connais déjà ? Fais le test de départ'}</button></section>
${bilanHtml(prochaine() === 'fini')}${DONNEES}<section class="reglages"><button class="lien" id="ouvrir">${OUVRIR()}</button></section><p class="petit">Prototype de ${TOTAL} leçons, et une à l’essai. On y apprend à comprendre, jamais à intervenir sur une installation. Les textes ont été relus par des IA, pas encore par un professionnel.</p></main>`);
  app.querySelectorAll('[data-souvenir]').forEach(b => {
    const id = b.dataset.souvenir, [nom, pose] = VIGNETTES[id]; b.append(cadre(nom, pose));
    b.onclick = () => {
      son('clic'); app.querySelectorAll('[data-souvenir]').forEach(x => x.setAttribute('aria-pressed', x === b));
      $('#souvenir').innerHTML = nb(`<p class="quand">${LECONS[id].titre}</p><h2>${LECONS[id].sais}</h2><p>${LECONS[id].soir}</p><button class="btn clair" data-revoir="${id}">Refaire la leçon</button>`);
      $('[data-revoir]').onclick = () => jouer(id, true); $('#souvenir').scrollIntoView({ block: 'nearest', behavior: REDUIT ? 'instant' : 'smooth' });
    };
  });
  $('#tester').onclick = () => { son('clic'); tester(); };
  $('#ouvrir').onclick = () => { etat.ouvert = !etat.ouvert; garder(); son('clic'); annoncer(etat.ouvert ? 'Toutes les leçons sont ouvertes, dans la ville.' : 'Leçons à venir refermées.'); $('#ouvrir').textContent = OUVRIR(); };
  brancherBilan(app); scrollTo(0, 0);
}
