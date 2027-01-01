// Les wattheures et la flamme. Aucun total n'est enregistré : tout se recalcule à partir des leçons finies et des soirs joués,
// donc aucune progression n'est à convertir, et rien ne peut retomber.
const GAINS = { lecon: 20, panne: 10, eleve: 10, carte: 2 };
const OBJETS = [ // [Wh, dessin, « en vrai, c'est… »] : des ordres de grandeur, pertes du chargeur ou de la bouilloire comprises
  [10, 'M12 3a6 6 0 0 0-3.500 11q.8.700 1 2h5q.2-1.300 1-2A6 6 0 0 0 12 3ZM9.500 19h5M10.500 22h3', 'une ampoule LED allumée une heure'],
  [20, 'M7 2.500h10v19H7ZM10.500 18.500h3M12.700 6.500l-2.700 4.500h4l-2.700 4.500', 'un téléphone rechargé'],
  [60, 'M5 5h14v10H5ZM2 19h20l-3-4H5Z', 'un ordinateur portable rechargé'],
  [110, 'M7 9h9l1.500 12H5.500ZM8 9q0-3 3.500-3T15 9M7 11L3 8.500M16 10q5 0 5 4t-4 4M9.500 1.500q1.500 1 0 2.500M13 1.500q1.500 1 0 2.500', 'un litre d’eau porté à ébullition'],
  [250, 'M6 20a2 2 0 1 0-.1 0M19 20a2 2 0 1 0-.1 0M8 18h7.500q0-3 2-4L15 4h-3.500', 'environ 15 km en trottinette électrique'],
  [500, 'M4 3h16v18H4ZM4 7.500h16M7 5.300h2M16.500 5.300h.1M12 19a4.500 4.500 0 1 0-.1 0M8.500 14.500q1.700-1.300 3.500 0t3.500 0', 'une machine de linge en programme éco'],
  [1000, 'M3 5h18v12H3ZM12 17v3.500M8 20.500h8', 'la télé pendant dix heures']
];
const wh = () => GAINS.lecon * etat.faites.length + Object.values(etat.soirs).reduce((t, s) => t + (s.panne ? GAINS.panne : 0) + (s.eleve ? GAINS.eleve : 0) + GAINS.carte * (s.ronde?.[1] ?? 0), 0); // une carte ratée rapporte autant : on a lu pourquoi
const dire = w => w < 1000 ? `${w} Wh` : `${(w / 1000).toLocaleString('fr-FR', { maximumFractionDigits: 2 })} kWh`;
const prochain = s => `À ${dire(s[0])} : ${s[2]}.`, suivant = w => OBJETS.find(o => o[0] > w);
const part = w => { const s = suivant(w)?.[0] ?? w, d = OBJETS.findLast(o => o[0] <= w)?.[0] ?? 0; return s === w ? 100 : (w - d) / (s - d) * 100; };
const niveau = (w, de) => `<span class="niveau" aria-hidden="true"><i style="--de:${Math.max(6, part(de))}%;width:${Math.max(6, part(w))}%"></i></span>`;

/* La flamme : elle compte les jours joués, comme les étoiles. Un soir raté, elle devient braise et garde ses jours. */
const COULEURS_FLAMME = [[100, 'violette'], [30, 'bleue'], [7, 'dorée'], [1, '']];
const teinte = n => COULEURS_FLAMME.find(t => n >= t[0])?.[1] ?? '';
const flamme = () => { const j = joursDe().sort(), n = j.length, e = n ? ecartJours(j.at(-1), jour()) : 0; return { n, etat: e > 1 ? 'braise' : e === 1 ? 'attend' : 'vive' }; };
const dessinFlamme = f => `<svg class="flamme ${f.etat} ${teinte(f.n)}" viewBox="0 0 24 24" aria-hidden="true">${f.etat === 'braise' ? '<path class="cendre" d="M1.500 21q1.500-9 10.500-9t10.500 9Z"/><circle cx="7" cy="17.800" r="2.500"/><circle cx="12.800" cy="15.800" r="3.200"/><circle cx="17.800" cy="18.300" r="2.100"/><path class="coeur" d="M7 16.700a1.100 1.100 0 1 0 .1 0M12.800 14.200a1.600 1.600 0 1 0 .1 0"/>' : '<path d="M12 2q1 4 4 7t3 6a7 7 0 0 1-14 0q0-3 2.500-5 .5 2 2 2.500Q8.500 7 12 2Z"/><path class="coeur" d="M12 12.500q3 2.500 3 5a3 3 0 0 1-6 0q0-2.500 3-5Z"/>'}</svg>`;
const jours = n => pl(n, 'jour');
function motFlamme() {
  const { n, etat: e } = flamme(), t = teinte(n), garde = n > 1 ? `ses ${jours(n)}` : 'son premier jour';
  if (e === 'braise') return `La flamme de Filou est en braise. Elle garde ${garde}. <b>Une leçon ou un jeu, et elle repart.</b>`;
  if (e === 'attend') return `La flamme de Filou a ${jours(n)}. <b>Une leçon ou un jeu ce soir, et elle grandit.</b>`;
  return n === 1 ? 'La flamme de Filou vient de naître. Elle grandit chaque jour où tu joues. Dans une vraie ampoule, il n’y a pas de feu.' : COULEURS_FLAMME.some(x => x[0] === n) ? `La flamme de Filou a ${jours(n)} : elle est devenue ${t}.` : `La flamme de Filou a ${jours(n)}. Elle est nourrie pour aujourd’hui.`;
}

/* En haut de chaque écran : la flamme à la place du logo, et les wattheures sous le titre */
const enTete = (t, plus = '') => { const f = flamme(), w = wh(); return `<header class="tete haut">${f.n ? `<button class="feu ${f.etat}" id="feu" aria-label="${{ vive: 'Flamme nourrie', attend: 'La flamme attend', braise: 'La flamme est en braise' }[f.etat]}, ${jours(f.n)}">${dessinFlamme(f)}<b>${f.n}</b></button>` : `<span class="logo">${icone('eclair')}</span>`}<div class="titre"><h1>${t}</h1>${w ? `<p class="wh">${dire(w)}</p>` : ''}</div>${plus}${boutonSon()}</header>`; };

/* Ce qu'on vient de gagner : avant = releve(), pris juste avant d'enregistrer */
const releve = () => ({ w: wh(), f: flamme() });
function gain(avant) {
  if (!avant) return '';
  const w = wh(), f = flamme(), plus = w - avant.w, objet = OBJETS.findLast(o => o[0] > avant.w && o[0] <= w), s = suivant(w), nourrie = f.n > avant.f.n;
  if (!plus && !nourrie) return '';
  const feu = !nourrie ? '' : f.n === 1 ? 'La flamme de Filou vient de naître.' : avant.f.etat === 'braise' ? 'La braise s’est réveillée.' : teinte(f.n) !== teinte(avant.f.n) ? `La flamme devient ${teinte(f.n)}.` : plus ? '' : 'Une leçon refaite nourrit aussi la flamme.';
  const mot = !plus ? '' : objet ? `${!avant.w ? `${w} wattheures (Wh) : tes premiers points. En vrai, c’est` : objet[0] === 1000 ? '1 000 Wh font 1 kilowattheure (kWh), l’unité de ta facture. En vrai, c’est' : `${w > objet[0] ? `Tu en as ${w}. ` : ''}${dire(objet[0])}, en vrai, c’est`} ${objet[2]}.` : `Tu en as ${w < 1000 ? w : dire(w)}.${s ? ` ${prochain(s)}` : ''}`;
  return `<section class="gain ${objet ? 'atteint' : ''}">${plus ? `<span class="rondelle">${ico(`<path d="${(objet ?? s ?? OBJETS.at(-1))[1]}"/>`)}</span>` : ''}<div>${plus ? `<p class="plus"><b>+${plus} Wh</b>${objet ? '' : niveau(w, avant.w)}</p>` : ''}${[mot, feu].filter(Boolean).map(x => `<p>${x}</p>`).join('')}</div><span class="feu ${nourrie ? 'nourrie' : ''}" role="img" aria-label="Flamme de ${jours(f.n)}">${dessinFlamme(f)}<b>${f.n}</b></span></section>`;
}

// Une seule fois, à qui avait déjà avancé avant la flamme : etat.feu est posé dès qu'on finit une leçon ou un jeu
const presenter = () => flamme().n && !etat.feu ? `Nouveau : la flamme de Filou compte tes jours joués (${flamme().n}). Ce que tu as déjà fait vaut ${wh()} points, en wattheures (Wh).` : '';

/* Dans « Mes lumières » : ce que valent mes wattheures */
function mesWattheures() {
  const w = wh(), s = suivant(w), rond = o => `<span class="rondelle ${o[0] <= w ? 'gagne' : ''}">${ico(`<path d="${o[1]}"/>`)}</span>`; if (!w) return '';
  return `<section class="energie"><p class="grand"><b>${dire(w).split(' ')[0]}</b> ${w < 1000 ? 'wattheures' : w < 2000 ? 'kilowattheure' : 'kilowattheures'}</p><div class="rang" aria-hidden="true">${OBJETS.map(rond).join('')}</div><p>${s ? prochain(s) : 'Tu as atteint 1 kWh, l’unité de ta facture.'}</p>
<details><summary>C’est quoi, un wattheure ?</summary><p>Ici, ce sont tes points : jouer ne fabrique pas d’électricité. Une leçon finie : ${GAINS.lecon} Wh. La panne du soir : ${GAINS.panne} Wh. Une idée expliquée à Filou : ${GAINS.eleve} Wh. Une carte « Vrai ou mythe ? » : ${GAINS.carte} Wh, juste ou fausse. Rien ne se perd.</p><p>En vrai, les wattheures comptent l’énergie qu’un appareil a prise. Les watts disent à quel rythme il la prend. Une bouilloire demande 2 000 watts, mais environ trois minutes : 110 Wh. Une télé demande 100 watts, mais pendant dix heures : 1 000 Wh.</p><p>1 000 Wh, c’est un kilowattheure (kWh) : l’unité de ta facture d’électricité.</p><ol class="objets">${OBJETS.map(o => `<li class="${o[0] <= w ? 'fait' : ''}">${rond(o)}<span><b>${dire(o[0])}</b> ${o[2]}<span class="lu">${o[0] <= w ? ', gagné' : ', pas encore'}</span></span></li>`).join('')}</ol><p>Ce sont des ordres de grandeur : ton téléphone ou ta machine à laver peuvent demander un peu plus, ou un peu moins.</p></details>
<details><summary>La flamme de Filou</summary><p>Elle grandit chaque jour où tu joues : une leçon ou un jeu du soir. Un jour sans jouer, elle devient braise, et elle garde ses jours. À 7 jours elle devient dorée, à 30 bleue, à 100 violette.</p><p>C’est pour jouer. Dans une vraie ampoule, il n’y a pas de feu : un petit fil chauffe jusqu’à briller, ou une LED éclaire. Elle peut quand même te brûler les doigts.</p></details></section>`;
}
