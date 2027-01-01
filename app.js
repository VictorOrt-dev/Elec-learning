// Prototype : progression, sons, lecteur de leçon, écran de fin, bilan de l'essai. Les écrans d'accueil sont dans ville.js.
const CLE = 'prototype-cinq-lumieres:v1';           // clé propre : la V1 utilise elec-learning:v1
const NOMS = { lampe: 'Lampe de poche', oiseau: 'Oiseau', ascenseur: 'Ascenseur', corps: 'Le chemin par toi', guirlande: 'Guirlande', court: 'Court-circuit', disjoncteur: 'Disjoncteur', terre: 'La terre', personne: 'Les gardiens', enquete: 'L’enquête', aimant: 'L’aimant', moteur: 'Le moteur', dynamo: 'La dynamo', trottinette: 'La trottinette', clim: 'La clim', piles: 'Piles', compteur: 'Le courant', grillepain: 'Grille-pain', multiprise: 'Multiprise', gardien: 'Le gardien', chargeur: 'Le chargeur', volet: 'Le volet', garage: 'Le garage', escalator: 'L’escalier roulant', portail: 'Le portail', cabine: 'La cabine', tapis: 'Le tri', rouge: 'Le bouton rouge', rideau: 'Le rideau', cadenas: 'Les cadenas', arretee: 'L’arrêt', barrage: 'Le barrage', pylone: 'La haute tension', transfo: 'La boîte', equilibre: 'L’équilibre', tempete: 'La tempête', contrepoids: 'Le contrepoids', treuil: 'Le frein', parachute: 'Le parachute', palier: 'Le palier', appel: 'L’appel' };
// Le chemin, du plus simple au plus riche : chaque quartier se sert du précédent.
const QUARTIERS = [
  { nom: 'La rue', sous: 'Le chemin du courant, et toi', lecons: ['lampe', 'oiseau', 'ascenseur', 'corps', 'guirlande'], scene: 'rue', plus: 'Une lumière de plus.', fini: 'Toute la rue est allumée.' },
  { nom: 'La maison', sous: 'Pousser, couler, freiner, additionner, comparer', lecons: PIECES, scene: 'logis', plus: 'Une pièce de plus.', fini: 'Toute la maison est allumée.', arrivee: 'Et maintenant, on entre dans la maison.', entrer: 'Entrer dans la maison' },
  { nom: 'Le tableau électrique', sous: 'Court-circuit, disjoncteur, terre : ce qui te protège, et ses limites', lecons: TABLEAU, scene: 'tableau', plus: 'Une manette de plus.', fini: 'Tout le tableau est remonté.', arrivee: 'Et maintenant, on passe au tableau électrique.', entrer: 'Aller au tableau' },
  { nom: 'L’atelier', sous: 'L’aimant, le moteur, la dynamo, le chargeur : du courant qui bouge', lecons: ATELIER, scene: 'atelier', plus: 'Une machine de plus.', fini: 'Tout l’atelier tourne.', arrivee: 'Et maintenant, on descend à l’atelier.', entrer: 'Entrer dans l’atelier' },
  { nom: 'L’immeuble', sous: 'Le volet, le portail, l’escalier roulant : des machines qui obéissent', lecons: IMMEUBLE, scene: 'immeuble', plus: 'Une machine de plus.', fini: 'Tout l’immeuble marche.', arrivee: 'Et maintenant, on entre dans l’immeuble.', entrer: 'Entrer dans l’immeuble' },
  { nom: 'L’usine', sous: 'Capteur, automate, arrêt d’urgence : trouver qui a arrêté la machine', lecons: USINE, scene: 'usine', plus: 'Une machine de plus.', fini: 'Toute l’usine tourne.', arrivee: 'Et maintenant, on entre dans l’usine.', entrer: 'Entrer dans l’usine' },
  { nom: 'Le grand réseau', sous: 'Fabriquer, transporter, équilibrer : du barrage à ta lampe', lecons: RESEAU, scene: 'reseau', plus: 'Un maillon de plus.', fini: 'Du barrage à ta lampe, tout est allumé.', arrivee: 'Et maintenant, on remonte le fil jusqu’au barrage.', entrer: 'Remonter jusqu’au barrage' },
  { nom: 'L’ascensoriste', sous: 'Un premier métier : une journée avec Nadia, qui dépanne les ascenseurs', lecons: ASCENSORISTE, scene: 'tour', plus: 'Une lumière de plus dans la tour.', fini: 'Toute la tour marche.', arrivee: 'Et maintenant, un métier : passe la journée avec Nadia, ascensoriste.', entrer: 'Suivre Nadia' },
  { nom: 'Un autre métier' }];
const TOTAL = QUARTIERS.flatMap(q => q.lecons ?? []).length, REDUIT = matchMedia('(prefers-reduced-motion:reduce)').matches;
const app = document.getElementById('app'), $ = (s, r = document) => r.querySelector(s);
const nb = t => t.replace(/(\d) (\d{3})/g, '$1\u00a0$2').replace(/ ([?!:;»])/g, '\u00a0$1').replace(/« /g, '«\u00a0').replace(/(\d) (volts|ampères?|watts?|étages?|tours?|mètres?|sur|minutes?|leçons?|cartes|Wh|kWh|km|jours?)/g, '$1\u00a0$2').replace(/ sur (\d)/g, ' sur\u00a0$1');
const vide = () => ({ faites: [], choix: null, reprise: null, son: true, jours: [], journal: [], soirs: {}, cartes: {}, depart: null }); // depart : quartier où commencer (depart.js), null tant qu'on n'a pas répondu
const lire = t => { try { return { ...vide(), ...JSON.parse(t ?? '{}') }; } catch { return vide(); } };
let etat = vide();
try { etat = lire(localStorage.getItem(CLE)); } catch { /* mémoire indisponible : l'essai marche quand même */ }
// Dans l'app installée, le téléphone peut vider localStorage quand la place manque : une copie native le double.
// n compte les enregistrements ; au démarrage, la copie la plus avancée des deux gagne.
let copie = null;
const natif = globalThis.Capacitor?.isNativePlatform?.() ? globalThis.Capacitor.Plugins : null;
async function ouvrirCopie() {
  if (!natif) return;
  try {
    const e = lire((await natif.Preferences.get({ key: CLE })).value);
    if ((e.n ?? 0) > (etat.n ?? 0)) etat = e;
    copie = natif.Preferences; // seulement si la lecture a réussi : jamais d'écriture par-dessus une copie qu'on n'a pas lue
  } catch { /* copie indisponible : localStorage suffit pour cette fois */ }
}
const qDe = id => QUARTIERS.findIndex(q => q.lecons?.includes(id)); // -1 : leçon d'essai, hors du chemin
const finies = k => QUARTIERS[k].lecons.filter(x => etat.faites.includes(x)).length;
const surChemin = () => etat.faites.filter(x => qDe(x) >= 0);
const garder = () => {
  etat.n = (etat.n ?? 0) + 1;
  const t = JSON.stringify(etat);
  try { localStorage.setItem(CLE, t); } catch { /* idem */ }
  copie?.set({ key: CLE, value: t }).catch(() => {});
};
const jour = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const noterJour = () => { if (!etat.jours.includes(jour())) { etat.jours.push(jour()); garder(); } };

/* Sons : mêmes motifs que l'app (Web Audio, aucun fichier) */
let audio = null;
const MOTIFS = { contact: [[2300, 0, .02, 'square', .035], [190, .004, .07, 'triangle', .14], [784, .13, .11], [1175, .2, .2]], juste: [[784, 0, .11], [1175, .07, .2]], faux: [[220, 0, .2, 'triangle', .05]], danger: [[196, 0, .18, 'triangle', .1], [147, .16, .3, 'triangle', .1]],
  tic: [[1900, 0, .03, 'sine', .03]], grille: [[1400, 0, .05, 'square', .05], [90, .03, .4, 'sawtooth', .05]], clic: [[1400, 0, .035, 'square', .015]], coupe: [[330, 0, .07, 'triangle', .06], [165, .05, .14, 'triangle', .05]], allume: [[523, 0, .12], [784, .07, .14], [1047, .14, .34, 'sine', .05]],
  moteur: [[98, 0, 2.4, 'triangle', .035], [147, 0, 2.4, 'sine', .02]], fete: [[523, 0, .14], [659, .11, .14], [784, .22, .14], [1047, .33, .5], [1319, .33, .5, 'sine', .035]] };
function son(nom) {
  if (!etat.son) return;
  try {
    audio ??= new (window.AudioContext ?? window.webkitAudioContext)();
    if (navigator.audioSession) navigator.audioSession.type = 'ambient';
    if (audio.state === 'suspended') audio.resume();
    for (const [f, dt, d, type = 'sine', v = .07] of MOTIFS[nom]) {
      const o = audio.createOscillator(), g = audio.createGain(), t = audio.currentTime + .01 + dt;
      o.type = type; o.frequency.value = f; g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(v, t + .012); g.gain.exponentialRampToValueAtTime(.0001, t + d);
      o.connect(g).connect(audio.destination); o.start(t); o.stop(t + d + .03);
    }
  } catch { /* pas de son ici */ }
}
const vibrer = m => { if (etat.son) try { navigator.vibrate?.(m); } catch { /* refusé */ } };
const lueur = () => { const l = $('.lueur'); if (l) { l.classList.remove('va'); void l.offsetWidth; l.classList.add('va'); } };

/* Icônes (trait 2) */
const ico = (d, cl = '') => `<svg class="${cl}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const I = { croix: 'M6 6l12 12M18 6L6 18', coche: 'M5 12.5l4.5 4.5L19 7', alerte: 'M12 4L2.5 20h19ZM12 10v4M12 17v.1', son: 'M4 9.5v5h3.5L12 18.5v-13L7.5 9.5ZM15.5 9q2.5 3 0 6M18.5 6.5q4.5 5.5 0 11', muet: 'M4 9.5v5h3.5L12 18.5v-13L7.5 9.5ZM16 9.5l5 5M21 9.5l-5 5', eclair: 'M13 3L5 13.5h6L10 21l8-10.5h-6Z' };
const icone = (n, cl) => ico(`<path d="${I[n]}"/>`, cl);
const ICO = { juste: 'coche', ok: 'coche', non: 'croix', danger: 'alerte', montre: 'alerte' };
const boutonSon = () => `<button class="rond" id="son" aria-pressed="${etat.son}" aria-label="Sons">${icone(etat.son ? 'son' : 'muet')}</button>`;
app.addEventListener('click', e => {
  const b = e.target.closest('#son'); if (!b) return;
  etat.son = !etat.son; garder(); b.outerHTML = boutonSon(); $('#son').focus(); son('clic');
});

/* Prochaine leçon, dans l'ordre du chemin : d'abord ce que le test de départ n'a pas passé, puis le reste. null : le choix de la 2e leçon reste à faire. */
const autre = id => id === 'oiseau' ? 'ascenseur' : 'oiseau';
function prochaine() {
  const reste = [...ordreRue(), ...QUARTIERS.slice(1).flatMap(q => q.lecons ?? [])].filter(x => !etat.faites.includes(x)), p = reste.find(x => !dispensee(x)) ?? reste[0] ?? 'fini';
  return p === 'oiseau' && !etat.choix && !etat.depart && !etat.faites.includes('ascenseur') ? null : p;
}
const ordreRue = () => ['lampe', etat.choix ?? 'oiseau', autre(etat.choix ?? 'oiseau'), ...ORDRE_FIN];
const note = i => { MOTIFS.note = [[392 * 2 ** ([0, 2, 4, 7, 9][i % 5] / 12 + Math.floor(i / 5)), 0, .16, 'sine', .05]]; son('note'); };

const cadre = (nom, pose) => { const d = document.createElement('div'); d.className = 'cadre entre'; d.innerHTML = SCENES[nom].svg.replace('viewBox="0 0', `viewBox="0 ${SCENES[nom].y0 ?? 0}`); SCENES[nom].poser(d.firstElementChild, pose); return d; };
const viser = el => { if (el) { el.tabIndex = -1; el.focus({ preventScroll: true }); } };

const DONNEES = `<details><summary>Tes données</summary><p>Tout reste sur ton téléphone : pas de compte, pas de publicité, pas de mesure de ce que tu fais. L’app n’envoie rien.</p><p>Si la sauvegarde de ton téléphone est activée, sa copie peut contenir ta progression, pour la retrouver sur un nouvel appareil.</p><p>Pour tout effacer : va dans « Mes lumières », ouvre « Mon bilan de l’essai », puis « Tout effacer et recommencer ».</p></details>`;
const choixHtml = () => ['oiseau', 'ascenseur'].map(id => `<button class="rep" data-choix="${id}">${LECONS[id].accroche}</button>`).join('');
const choisir = id => { etat.choix = id; garder(); son('clic'); };

/* ---------- Bilan de l'essai (aucun envoi : la personne le copie) ---------- */
function bilan() {
  const j = etat.journal.filter(x => !x.refaite);
  return [`Bilan de l’essai, ${new Date().toLocaleDateString('fr-FR')}`, `Jours d’ouverture : ${etat.jours.length} (${etat.jours.map(d => d.slice(8) + '/' + d.slice(5, 7)).join(', ')})`, `Leçons finies : ${surChemin().length} sur ${TOTAL}`, `Soirs joués : ${Object.keys(etat.soirs).length}, étoiles : ${joursJoues()}`, `Points : ${dire(wh())}`,
    ...j.map(x => `- ${LECONS[x.id].titre} : ${Math.floor(x.s / 60)} min ${String(x.s % 60).padStart(2, '0')}, ${x.erreurs} erreur${x.erreurs > 1 ? 's' : ''}, le ${jour(new Date(x.fin)).slice(8)}/${jour(new Date(x.fin)).slice(5, 7)}`),
    `Point de départ : ${etat.depart ? QUARTIERS[etat.depart].nom + ', par le test' : 'La rue'}`, `Premier choix : ${etat.choix ? NOMS[etat.choix] : 'pas encore'}`, `Envie d’autres savoirs : ${etat.avis ?? 'pas encore de réponse'}`].join('\n');
}
const bilanHtml = ouvert => `<details ${ouvert ? 'open' : ''}><summary>Mon bilan de l’essai</summary><pre id="bilan">${bilan()}</pre><button class="btn clair" id="copier">Copier le bilan</button><button class="lien" id="effacer">Tout effacer et recommencer</button></details>`;
function copier(b, texte, dit) {
  const ok = () => { b.textContent = dit; annoncer(dit); }, non = () => { b.textContent = 'Copie refusée : appuie longtemps sur le texte'; };
  try { navigator.clipboard.writeText(texte).then(ok, non); } catch { non(); }
}
function brancherBilan(r) {
  const b = $('#copier', r), e = $('#effacer', r); if (!b) return;
  b.onclick = () => copier(b, bilan(), 'Bilan copié');
  let sur = false;
  e.onclick = () => { if (!sur) { sur = true; e.textContent = 'Toucher encore pour tout effacer'; return; } etat = { ...vide(), n: etat.n }; garder(); accueil('ville'); };
}
const annoncer = t => { $('#annonce').textContent = ''; setTimeout(() => { $('#annonce').textContent = t; }, 60); };

// L'ordre change à chaque affichage : sinon, la place de la bonne réponse se devine. data-k garde le rang d'écriture ; « Je ne sais pas » reste en bas.
// Deux fils, un aller et un retour : chaque réponse est un contact entre les deux, comme un barreau d'échelle.
function contacts(zone, choix, fixe) { // fixe : « Apprends-lui » garde son propre ordre, le même toute la soirée
  const ordre = choix.map((c, k) => [fixe ? 0 : c[0] === JNSP[0] ? 1 : Math.random(), k]).sort((a, b) => a[0] - b[0]);
  zone.className = 'choix contacts';
  zone.innerHTML = '<i class="rail"></i><i class="rail retour"></i>' + nb(ordre.map(([, k]) => `<button class="rep" data-k="${k}"><i class="contact"></i><span>${choix[k][0]}</span></button>`).join(''));
  return [...zone.querySelectorAll('.rep')];
}

/* ---------- Le pari de la nuit : la première question de la prochaine leçon, posée ce soir. La réponse est dans la leçon. ---------- */
// Jamais quand une vie est en jeu : personne ne s'endort sur une idée dangereuse. « Le disjoncteur me protège », ou « l'ampoule a grillé » quand le fil est écrasé, en sont.
// « Je ne sais pas » n'est pas un pari : il suffit de ne rien toucher.
const pariSur = id => { const l = LECONS[id], e = l?.ecrans[0]; return e?.choix && !l.grave && !e.grave && !e.choix.some(c => c[1] === 'danger') && ![...SURETE, 'disjoncteur', 'court'].includes(id) ? { ...e, choix: e.choix.filter(c => c[0] !== JNSP[0]) } : null; };
const parie = id => etat.pari?.id === id ? pariSur(id)?.choix[etat.pari.k]?.[0] : undefined;

/* ---------- Leçon ---------- */
function jouer(id, refaite = false, libre = null) {   // libre : { ecrans, fini, pas } pour les jeux du soir et le test de départ ; pas : [où, sur combien, nom]
  const l = libre ?? LECONS[id], derniere = qDe(id) < 0 ? null : surChemin().at(-1);
  // Une question ratée juste avant la fin revient au début de la leçon suivante, à la place du souvenir.
  const due = !refaite && derniere && LECONS[derniere].ecrans[etat.journal.filter(x => x.id === derniere && !x.refaite).at(-1)?.ratee];
  const rappel = due?.regle ? [{ ...due, grave: due.grave || LECONS[derniere].grave, revoir: 1, suite: null }] : !refaite && derniere && LECONS[derniere].rappel ? [{ grave: LECONS[derniere].rappel.grave, scene: QUARTIERS[qDe(derniere)].scene, pose: { fait: etat.faites }, titre: LECONS[derniere].rappel.q, regle: LECONS[derniere].rappel.regle ?? LECONS[derniere].sais, choix: LECONS[derniere].rappel.choix }] : [];
  const ecrans = [...rappel, ...l.ecrans], enCours = !refaite && etat.reprise?.id === id ? etat.reprise : null;
  // Une question ratée revient une fois, à la fin. On la note aussitôt : elle attend encore si l'app se ferme.
  // Si rien ne la sépare de son retour, elle attend la leçon suivante. L'écran qui ferme une leçon (parfois un conseil qui sauve une vie) reste le dernier.
  const ratees = [], fermeture = l.ecrans.at(-1).choix ? 0 : 1;
  let plusTard = enCours?.tard ?? null;
  const revoir = k => {
    const ou = ecrans.length - fermeture; if (ou === k + 1) { plusTard = refaite || qDe(id) < 0 ? null : k - rappel.length; return; }
    ratees.push(k); ecrans.splice(ou, 0, { ...ecrans[k], revoir: 1, suite: null }); $('.circuit')?.insertAdjacentHTML('beforeend', '<li></li>');
  };
  (enCours?.ratees ?? []).filter(k => ecrans[k]?.regle).forEach(revoir);
  let donneesFin = null;
  let i = enCours ? Math.min(enCours.i, ecrans.length - 1) : 0, erreurs = 0, debut = Date.now(), courante = null, minuteurs = [];
  const avant = enCours?.s ?? 0;
  const secondes = () => avant + Math.round((Date.now() - debut) / 1000);
  const noter = () => { if (!refaite) { etat.reprise = { id, i, s: secondes(), ...(ratees.length ? { ratees } : {}), ...(plusTard === null ? {} : { tard: plusTard }) }; garder(); } };
  const bouton = voulu => !ecrans[i + 1]?.revoir ? voulu ?? (ecrans[i + 1] ? 'Continuer' : 'Finir la leçon') : ecrans[i].revoir ? 'Continuer' : ratees.length > 1 ? 'Revoir mes erreurs' : 'Revoir mon erreur';
  FILOU.casque(['usine', 'tour'].includes(QUARTIERS[qDe(id)]?.scene));
  app.className = 'ecran';
  app.innerHTML = `<div class="lueur"></div><header class="barre"><button class="rond" id="quitter" aria-label="Quitter la leçon">${icone('croix')}</button><ol class="circuit" aria-hidden="true">${(libre ? Array(libre.pas?.[1] ?? 0).fill() : ecrans).map(() => '<li></li>').join('')}</ol><span class="lu" id="ou"></span>${boutonSon()}</header>
<section class="consigne"></section><div class="scene" data-q="${qDe(id)}"></div><main class="panneau"></main><section class="pied" aria-live="polite"></section>`;
  const scene = $('.scene'), consigne = $('.consigne'), panneau = $('.panneau'), pied = $('.pied');
  $('#quitter').onclick = () => { minuteurs.forEach(clearTimeout); noter(); accueil(); };

  // Retour : genre '' | juste | non | danger (un choix de la personne) | montre (un danger que le jeu fait voir, ou qu'on a demandé de trouver). action = [libellé, fonction]. regle : ce qu'il faut avoir lu avant de réessayer.
  function dire(genre = '', verdict = '', texte = '', action = null, focus = false, regle = '') {
    FILOU.reagir(genre, verdict);
    pied.className = `pied ${genre}`; void pied.offsetWidth;
    pied.innerHTML = nb((verdict ? `<h3 class="verdict">${ICO[genre] ? icone(ICO[genre], 'ic') : ''}${verdict}</h3><p>${texte}</p>` : '') + (regle ? `<p class="retenir"><small>${genre === 'danger' ? 'À retenir' : 'La règle'}</small>${regle}</p>` : '') + (action ? `<button class="btn" id="suite">${action[0]}</button>` : ''));
    if (verdict) pied.classList.add('monte');
    if (action) { const ne = performance.now(); $('#suite').onclick = () => performance.now() - ne > 300 && action[1](); if (focus) $('#suite').focus({ preventScroll: true }); }
  }
  const suivant = () => { son('clic'); i++; if (i < ecrans.length) montrer(); else finir(); };

  function montrer() {
    const e = ecrans[i];
    minuteurs.forEach(clearTimeout); minuteurs = []; app.classList.remove('reussi', 'rate'); $('.effet', scene)?.remove();
    noter();
    document.querySelectorAll('.circuit li').forEach((li, k) => { const ici = libre?.pas ? libre.pas[0] : i; li.className = k < ici ? 'fait' : k === ici ? 'ici' : ''; });
    $('#ou').textContent = libre?.pas ? `Test de départ, ${libre.pas[2]}` : `Écran ${i + 1} sur ${ecrans.length}`;
    scene.style.display = e.scene ? '' : 'none';
    if (!e.scene) scene.replaceChildren(); else if (courante !== e.scene || e.revoir) scene.replaceChildren(cadre(e.scene, e.pose)); else { scene.querySelectorAll('.pt').forEach(b => b.remove()); poser(e.pose); }
    courante = e.scene ?? null;
    app.classList.toggle('avec-choix', !!(e.choix || e.etapes || !e.scene));
    consigne.innerHTML = nb(`<h2>${e.revoir ? '<span class="revoir">On revoit ton erreur</span> ' : ''}${e.titre}</h2>${e.texte ? `<p id="texte">${e.texte}</p>` : ''}`); FILOU.sujet(l.grave || !!e.grave || !!e.choix?.some(c => c[1] === 'danger')); FILOU.placer(consigne);
    panneau.innerHTML = nb(`${e.etapes ? `<ol class="etapes${e.calme ? ' calmes' : ''}">${e.etapes.map(t => `<li>${t}</li>`).join('')}</ol><p>${e.apres}</p>` : ''}${e.choix || !e.scene && e.jeu ? '<div id="corps"></div>' : ''}`);
    scene.onclick = scene.onpointermove = scene.onpointerdown = scene.onpointerup = scene.onpointercancel = null; scene.style.touchAction = panneau.style.display = ''; panneau.scrollTop = 0; viser($('h2', consigne)); dire();
    if (e.choix) question(e); else if (e.jeu) manip(e); else dire('', '', '', [bouton(e.bouton), suivant]);
  }
  const poser = pose => SCENES[courante].poser($('.cadre > svg', scene), pose);

  function question(e) {
    const pari = !!e.bouton, grave = l.grave || e.grave || e.choix.some(c => c[1] === 'danger'), zone = $('#corps', panneau), bonne = e.choix.find(c => c[1] === 'ok');
    contacts(zone, e.choix, e.fixe).forEach(b => {
      b.onclick = () => {
        const [, g, verdict, texte] = e.choix[b.dataset.k], faux = g === 'non' || g === 'danger'; // '' : « Je ne sais pas », qui n'est pas une erreur
        const genre = g === 'ok' ? 'juste' : g, marquer = (x, cl, ic) => { x.classList.add(cl); x.insertAdjacentHTML('beforeend', icone(ic, 'ic')); };
        $('.ici', zone)?.classList.remove('ici'); b.classList.add('ici'); if (genre) marquer(b, genre, ICO[genre]);
        b.disabled = true;
        son(g === 'ok' ? 'contact' : g === 'danger' ? 'danger' : g === 'non' ? 'faux' : 'clic');
        if (g === 'danger') vibrer([60, 40, 120]); else if (g === 'ok') vibrer(18);
        if (faux) { b.classList.add('secoue'); if (!pari && !e.revoir) { erreurs++; if (e.regle && !ratees.includes(i)) { revoir(i); noter(); } } }
        const montree = faux && !pari && e.regle && e.choix.length === 2; // il ne resterait qu'une réponse : on la montre, et la question reviendra
        const fini = pari || g === 'ok' || montree, bloque = !fini && e.regle; e.note?.(g === 'ok', e.choix[b.dataset.k]);
        const libres = [...zone.querySelectorAll('.rep:not([disabled])')];
        if (fini || bloque) libres.forEach(x => { x.disabled = true; });
        app.classList.toggle('rate', g !== 'ok' && !!(fini || bloque)); // petit écran : seules restent la réponse choisie et la bonne, si on la montre
        if ((pari || montree) && g !== 'ok') marquer($(`[data-k="${e.choix.indexOf(bonne)}"]`, zone), 'bonne', ICO.juste);
        if (g === 'ok') { // le contact se ferme, le courant fait le tour, et le dessin montre la suite
          app.classList.toggle('reussi', !pari);
          const z = zone.getBoundingClientRect(), r = b.getBoundingClientRect(); zone.style.setProperty('--haut', `${r.top + r.height / 2 - z.top + 22}px`); zone.classList.add('passe');
        }
        if (fini && (e.apres || e.effet)) minuteurs.push(setTimeout(() => { if (e.apres) poser(e.apres); if (e.effet) montrerEffet($('.cadre > svg', scene), e.effet); }, REDUIT ? 0 : 320));
        // On lit pourquoi, puis la règle, et seulement après on réessaie. L'erreur reste marquée.
        const reessayer = () => { son('clic'); dire(); app.classList.remove('rate'); libres.forEach(x => { x.disabled = false; }); libres[0].focus({ preventScroll: true }); libres[0].scrollIntoView({ block: 'nearest' }); };
        const reponse = verdict ? '' : `<b>La réponse : ${bonne[0][0].toLowerCase()}${bonne[0].slice(1)}.</b> `; // hors du rouge : elle n'est pas fausse, elle
        const apres = !(fini || bloque) ? ' <b>Essaie une autre réponse.</b>' : fini && !pari && !e.revoir && plusTard === i - rappel.length ? ' <b>On la reverra la prochaine fois.</b>' : '';
        dire(genre, verdict || (grave ? 'Non.' : 'Pari perdu.'), reponse + texte + apres, montree ? ['J’ai compris', suivant] : fini ? [bouton(e.bouton ?? e.suite), suivant] : bloque ? ['J’ai compris, je réessaie', reessayer] : null, !!(fini || bloque), bloque || montree ? e.regle : '');
        // Petit écran : après une erreur, la prochaine réponse possible reste visible au-dessus du message.
        const reste = [...zone.querySelectorAll('.rep:not([disabled])')], suite = reste.find(x => b.compareDocumentPosition(x) & 4) ?? reste[0];
        setTimeout(() => { b.scrollIntoView({ block: 'nearest' }); suite?.scrollIntoView({ block: 'nearest' }); }, 60);
      };
    });
    if (!refaite && e === l.ecrans[0] && parie(id)) { // ce qu'on a parié se ferme tout seul, et la leçon vérifie
      const j = ecartJours(etat.pari.le, jour()); consigne.insertAdjacentHTML('afterbegin', nb(`<p class="mise">Ton pari${j === 1 ? ' d’hier' : j > 1 ? ' de l’autre jour' : ''} : on vérifie.</p>`));
      minuteurs.push(setTimeout(() => $(`[data-k="${etat.pari.k}"]`, zone)?.click(), REDUIT ? 0 : 900));
    } else if (e === rappel[0] && parie(id)) consigne.insertAdjacentHTML('afterbegin', nb('<p class="mise">D’abord un souvenir, puis ton pari.</p>'));
  }

  function manip(e) {
    const c = {
      poser, dire, panneau, corps: $('#corps', panneau),
      titrer: (t, s) => { $('h2', consigne).textContent = nb(t); $('#texte').textContent = nb(s); annoncer(t); },
      texte: t => { $('#texte').textContent = nb(t); },
      plusTard: (f, ms) => { minuteurs.push(setTimeout(f, ms)); },
      fini: (g, v, t, mot, donnees = null) => { donneesFin = donnees; dire(g, v, t, [bouton(mot), suivant], true); },
      refocaliser: k => $(`.pt[data-id="${k}"]`, scene)?.focus({ preventScroll: true }),
      corps2: h => { panneau.innerHTML = nb(h); },
      // Suivre le doigt (ou la souris) en coordonnées du dessin ; au doigt, un peu au-dessus pour ne pas cacher la vue.
      glisser(f, fin) {
        const cad = $('.cadre', scene), h = SCENES[courante].h ?? 300, y0 = SCENES[courante].y0 ?? 0; scene.style.touchAction = 'none';
        scene.onpointermove = scene.onpointerdown = ev => { const r = cad.getBoundingClientRect(); f((ev.clientX - r.left) / r.width * 360, (ev.clientY - r.top - (ev.pointerType === 'touch' ? 34 : 0)) / r.height * h + y0); };
        scene.onpointerup = scene.onpointercancel = () => fin?.();
      },
      arreter: () => { scene.onpointermove = scene.onpointerdown = scene.onpointerup = scene.onpointercancel = null; scene.style.touchAction = ''; scene.querySelectorAll('.pt').forEach(b => b.remove()); scene.onclick = null; },
      points(liste, quoi, { glisser, nu, sauf = [], quoi: cible = 'une ampoule', silence } = {}) {
        const cad = $('.cadre', scene); cad.querySelectorAll('.pt').forEach(b => b.remove());
        const h = SCENES[courante].h ?? 300, y0 = SCENES[courante].y0 ?? 0;
        const tous = liste.map(([id, x, y, nom]) => { const b = document.createElement('button'); b.className = 'pt' + (nu && !sauf.includes(id) ? ' nu' : ''); b.setAttribute('aria-label', nom); b.style.left = x / 3.6 + '%'; b.style.top = (y - y0) / h * 100 + '%'; b.dataset.id = id; cad.append(b); return b; });
        const de = b => liste[tous.indexOf(b)][0];
        let glisse = 0;
        const vise = () => { if (tous.length && !silence && !$('#suite')) dire('', 'Rien à brancher ici.', nu ? `Touche ${cible}.` : 'Vise un rond.'); };
        scene.onclick = ev => { if (!ev.target.closest('.pt') && performance.now() - glisse > 300) vise(); };
        tous.forEach(b => { b.onclick = () => quoi(de(b), b, tous); });
        if (!glisser) return;
        // Glisser d'un rond à l'autre : le toucher simple reste géré par onclick.
        const trait = $('.tire', cad);
        tous.forEach(b => {
          b.onpointerdown = ev => {
            const r = cad.getBoundingClientRect(), [, x0, y0] = liste[tous.indexOf(b)]; let bouge = false;
            b.releasePointerCapture?.(ev.pointerId);
            const va = m => { const x = (m.clientX - r.left) / r.width * 360, y = (m.clientY - r.top) / r.height * h; if (Math.hypot(x - x0, y - y0) > 24) bouge = true; if (bouge) { trait.classList.remove('cache'); trait.setAttribute('d', `M${x0} ${y0}L${x} ${y}`); } };
            const fin = m => {
              removeEventListener('pointermove', va); removeEventListener('pointerup', fin); removeEventListener('pointercancel', fin); trait.classList.add('cache');
              if (bouge) glisse = performance.now();
              const cible = bouge && document.elementFromPoint(m.clientX, m.clientY)?.closest('.pt');
              if (cible && cible !== b) { if (!b.classList.contains('pris')) quoi(de(b), b, tous); quoi(de(cible), cible, tous); } else if (bouge && !cible) vise();
            };
            addEventListener('pointermove', va); addEventListener('pointerup', fin); addEventListener('pointercancel', fin);
          };
        });
      }
    };
    JEUX[e.jeu](c, e);
  }

  function finir() {
    if (libre) return libre.fini(donneesFin);
    const nouvelle = !etat.faites.includes(id), avant = releve();
    etat.feu = 1; etat.journal.push({ id, s: secondes(), erreurs, fin: Date.now(), ...(nouvelle ? {} : { refaite: true }), ...(plusTard === null ? {} : { ratee: plusTard }) });
    if (nouvelle) etat.faites.push(id);
    if (!refaite) etat.reprise = null;
    const mise = !refaite && parie(id) && (pariSur(id).choix[etat.pari.k][1] === 'ok' ? 'Pari gagné.' : 'Pari perdu, leçon gagnée.'); if (etat.pari?.id === id) etat.pari = null;
    garder(); const voir = vu => fin(id, nouvelle, vu, avant, mise); // la progression est enregistrée avant la fête : on peut fermer l'app pendant
    if (nouvelle && qDe(id) >= 0 && FILOU.moteur) moment(id, voir); else voir();
  }
  montrer();
}

/* ---------- Le moment : Filou ferme le chemin, l'ampoule s'allume, et sa lumière file prendre sa place dans le quartier (4 secondes au plus, qu'on peut passer) ---------- */
function moment(id, voir) {
  const k = qDe(id), Q = QUARTIERS[k], n = finies(k), plein = n === 5, avant = etat.faites.filter(x => x !== id), M = FILOU.moteur, grave = LECONS[id].grave, vite = n === 1 || plein ? 1 : .65; // la même fête 40 fois lasserait : entière au début et à la fin d'un quartier, courte sinon
  app.className = 'moment';
  app.innerHTML = nb(`<div class="lueur"></div><header><h1>Leçon finie</h1><p>${Q.nom}</p></header><div class="estrade"></div><div class="arrivee"></div><button class="btn" id="passer">Passer</button><i class="etincelle"></i>`);
  const hero = cadre(Q.scene, { fait: avant }), svg = hero.firstElementChild, et = $('.etincelle'); $('.arrivee').append(hero);
  $('.estrade').append(FILOU.boite); FILOU.vers('pense'); M.vue('moment');
  const passer = $('#passer'), quitter = () => voir(true);
  const encore = f => () => { if (passer.isConnected) f(); }, puis = (ms, f) => setTimeout(encore(f), ms * vite); // « Passer » ou bouton Retour d'Android : la fête s'arrête là
  passer.onclick = quitter; viser($('h1')); scrollTo(0, 0);
  // Chaque étape lance la suivante : sur un téléphone lent, préparer la 3D bloque l'écran un moment, et des étapes comptées depuis le début partiraient toutes ensemble.
  puis(450, contact);
  function contact() { M.fermer(); son('tic'); puis(250, lumiere); } // d'abord le contact, ensuite la lumière
  function lumiere() { M.allumer(); FILOU.nourrir(); son('juste'); if (grave) FILOU.vers('fier'); else { M.confettis(); FILOU.vers('joie', 0, '', true); } puis(1000, etincelle); }
  function etincelle() { // d'où part l'étincelle : l'ampoule ; où elle va : la lumière qui s'ajoute dans le dessin
    const o = app.getBoundingClientRect(), a = $('.estrade').getBoundingClientRect(), g = $(`#l-${id}, #m-${id}`, svg), b = [g, ...g.querySelectorAll('*')].map(x => x.getBoundingClientRect()).find(r => r.width && r.width < o.width); // l'oiseau et l'aimant dépassent du cadre : on vise leur premier morceau visible
    const u = Math.min(a.width / 4.4, a.height / 4.35), x0 = a.left + a.width / 2 + u * .95 - o.left, y0 = a.top + a.height / 2 + u * .42 - o.top, x1 = b.left + b.width / 2 - o.left, y1 = b.top + b.height / 2 - o.top;
    et.animate([{ transform: `translate(${x0}px,${y0}px) scale(.6)`, opacity: 1 }, { transform: `translate(${(x0 + x1) / 2 + 40}px,${(y0 + y1) / 2 - 50}px) scale(1.5)`, opacity: 1, offset: .5 }, { transform: `translate(${x1}px,${y1}px) scale(1)`, opacity: 1 }], { duration: 540 * vite, easing: 'ease-in-out' }).finished.then(encore(arrivee));
  }
  function arrivee() { SCENES[Q.scene].poser(svg, { fait: etat.faites }); $('header p').textContent = nb(`${Q.nom} : ${n} sur 5`); son(plein ? 'fete' : 'allume'); lueur(); FILOU.vers('fier'); if (plein) $('h1').textContent = nb(Q.fini); if (plein && !grave) { M.confettis(); FILOU.vers('joie', 0, '', true); } puis(plein ? 2760 : 1760, quitter); }
}

/* ---------- Fin : la rue s'éclaire ---------- */
function fin(id, nouvelle, vu, avant, mise) { // vu : le moment vient d'allumer la lumière ; avant : ce qu'on avait juste avant de finir ; mise : le pari, gagné ou perdu
  const l = LECONS[id], p = prochaine(), k = qDe(id), Q = QUARTIERS[k], plein = Q && finies(k) === 5;
  app.className = '';
  app.innerHTML = nb(`<div class="lueur"></div><header class="ciel"><div class="tete"><span class="logo">${icone('eclair')}</span>${NOMS[id]}${boutonSon()}</div><h1>${!Q ? 'La chaleur est dehors.' : !nouvelle ? 'Toujours allumée.' : plein ? Q.fini : Q.plus}</h1></header>${l.grave ? '' : gain(avant)}<main class="corps">
<section class="suite"><p class="quand">${mise || 'Maintenant, tu sais ça'}</p><h2>${l.sais}</h2></section>${l.grave ? gain(avant) : ''}
${Q ? '' : avisHtml()}<section class="suite" id="apres"></section>
<section class="soir"><h3>À raconter ce soir</h3><p>${l.soir}</p><button class="lien" id="soir">Copier la question</button></section></main>`);
  const hero = Q ? cadre(Q.scene, { fait: etat.faites, neuve: nouvelle && !vu ? id : null }) : cadre('clim', { v: 1, dans: 24, sorties: 9 }); constellation(hero); $('.ciel').append(hero); FILOU.placer($('.ciel h1'), 'fier');
  if (nouvelle && !vu) setTimeout(() => { son(plein ? 'fete' : 'allume'); lueur(); }, 550);
  brancherAvis(app);
  $('#soir').onclick = e => copier(e.target, nb(l.soir), 'Question copiée');
  const apres = $('#apres');
  const boutons = (q) => {
    apres.innerHTML = nb(`${q ? `<p class="quand">Demain</p><h2>${LECONS[q].accroche}</h2><p></p>` : ''}${q ? '<button class="btn" id="encore">Continuer maintenant</button>' : ''}<button class="btn ${q ? 'clair' : ''}" id="stop">${q ? 'On coupe pour aujourd’hui' : 'Retour'}</button>`);
    const e = q && pariSur(q);
    if (e) {
      const bas = [...apres.querySelectorAll('.btn')];
      apres.innerHTML = nb(`<p class="quand">Le pari de la nuit</p><h2>${e.titre}</h2><div class="pari" data-q="${qDe(q)}"><div></div></div><p id="mise">Qu’en penses-tu ? La réponse est dans la prochaine leçon.</p>`); apres.append(...bas);
      const tous = contacts($('.pari > div'), e.choix); $('.pari').prepend(cadre(e.scene, e.pose));
      tous.forEach(b => { b.onclick = () => { // on peut changer d'avis tant qu'on est là
        son('clic'); etat.pari = { id: q, k: +b.dataset.k, le: jour() }; garder(); tous.forEach(x => { x.classList.toggle('choisie', x === b); x.setAttribute('aria-pressed', x === b); });
        $('#mise').textContent = 'C’est parié.'; $('#encore').textContent = 'La réponse maintenant'; $('#stop').textContent = 'On coupe, réponse demain'; annoncer('C’est parié. La réponse maintenant, ou demain.');
      }; });
    }
    $('#stop').onclick = () => { son('clic'); nouvelle && Q ? accueil('ville', id) : accueil(); };
    if (q) $('#encore').onclick = () => { son('clic'); jouer(q); };
  };
  if (!Q) boutons(null); else if (p === null) {
    apres.innerHTML = nb(`<h2>Que veux-tu comprendre la prochaine fois ?</h2><div class="choix">${choixHtml()}</div>`);
    apres.querySelectorAll('[data-choix]').forEach(b => { b.onclick = () => { choisir(b.dataset.choix); boutons(b.dataset.choix); $('#encore').focus(); }; });
  } else boutons(nouvelle && p !== 'fini' ? p : null);
  scrollTo(0, 0); viser($('h1'));
}
natif?.App.addListener('backButton', () => { // Retour d'Android : quitte la leçon en gardant la place, ou met l'app de côté
  if ($('#accueil')) natif.App.minimizeApp(); else if ($('#quitter')) $('#quitter').click(); else accueil('ville');
});
document.body.insertAdjacentHTML('afterbegin', `<svg class="defs" width="0" height="0" aria-hidden="true">${DEFS}</svg>`); // une seule fois : tous les dessins s'en servent
ouvrirCopie().then(() => accueil());
