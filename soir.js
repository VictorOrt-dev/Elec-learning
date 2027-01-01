// Chaque soir : une panne à trouver (la même pour tout le monde), et quelques cartes « Vrai ou mythe ? » à revoir.
// Rien ne se perd et rien ne s'éteint : chaque jour joué ajoute une étoile, manquer un soir ne coûte rien.

/* ---------- La panne du soir ---------- */
const DEBUT = new Date(2026, 11, 29), numeroDuJour = () => Math.max(1, Math.round((new Date(new Date().toDateString()) - DEBUT) / 864e5));
const hasard = g => () => { g = g + 0x6D2B79F5 | 0; let t = Math.imul(g ^ g >>> 15, 1 | g); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
// n poteaux ; le courant s'arrête après le poteau k (1 à n-1) ; menteur = poteau alimenté dont le voyant est grillé.
function panneDe(graine, jourSemaine) {
  const h = hasard(graine * 7919), n = [12, 8, 8, 12, 12, 16, 12][jourSemaine], menteur = jourSemaine % 6 === 0;
  const k = (menteur ? 4 : 1) + Math.floor(h() * (n - (menteur ? 4 : 1)));
  return { n, k, menteur: menteur ? 2 + Math.floor(h() * (k - 2)) : null, ideal: Math.ceil(Math.log2(n - 1)) + (menteur ? 1 : 0) };
}
const lit = (p, i) => i <= p.k && i !== p.menteur;             // ce que montre le voyant du poteau i (1 à n)
const PX = i => { const r = Math.floor((i - 1) / 4), c = (i - 1) % 4; return [48 + (r % 2 ? 3 - c : c) * 88, r]; };
SCENES.poteaux = { svg: svg(`${FOND}${etoiles}<g class="tout"></g>`),
  poser(r, { p, etats = {}, coupe, voyantGrille }) {
    const rangs = p.n / 4, y = i => 150 + (PX(i)[1] - (rangs - 1) / 2) * (rangs > 3 ? 70 : 80), xy = i => [PX(i)[0], y(i)];
    const chemin = (a, b, dx = 0, dy = 0) => 'M' + Array.from({ length: b - a + 1 }, (_, i) => { const [x, z] = xy(a + i); return `${x + dx} ${z + dy}`; }).join('L');
    const vus = Object.keys(etats).map(Number), sur = Math.max(1, ...vus.filter(i => etats[i])), noir = p.menteur ? Infinity : Math.min(Infinity, ...vus.filter(i => !etats[i]));
    r.querySelector('.tout').innerHTML = `<path class="fil" style="stroke:#5C667E" d="M-900 ${y(1)}H48${chemin(1, p.n).replace('M', 'L')}"/>${noir < Infinity ? `<path d="${chemin(noir, p.n)}" fill="none" stroke="#232B40" stroke-width="5"/>` : ''}<path class="fil" style="stroke:#465069" d="M-900 ${y(1) + 10}H55${chemin(1, p.n, 7, 10).replace('M', 'L')}"/>
<path class="flux" style="opacity:1" d="M-60 ${y(1)}H48${sur > 1 ? chemin(1, sur).replace('M', 'L') : ''}"/><path class="flux inverse" style="opacity:1" d="M-60 ${y(1) + 10}H55${sur > 1 ? chemin(1, sur, 7, 10).replace('M', 'L') : ''}"/>
${coupe ? (([a, b], [c, d]) => `<circle cx="${(a + c) / 2}" cy="${(b + d) / 2}" r="15" fill="#1B2030" stroke="#FF6B61" stroke-width="3"/><path d="M${(a + c) / 2 - 6} ${(b + d) / 2 - 6}l12 12m0-12l-12 12" stroke="#FF6B61" stroke-width="4" stroke-linecap="round"/>`)(xy(p.k), xy(p.k + 1)) : ''}
${Array.from({ length: p.n }, (_, j) => { const i = j + 1, [a, b] = xy(i), e = i === 1 ? true : etats[i]; return `${e ? `<circle cx="${a}" cy="${b}" r="44" fill="url(#g-halo)"/>` : ''}<circle cx="${a}" cy="${b}" r="17" fill="${e ? '#FFC24D' : e === false ? '#0E0F13' : '#39445F'}" stroke="${e ? '#FFE3A8' : e === false ? '#5C667E' : '#8C95AB'}" stroke-width="2.5"/><text class="t" x="${a}" y="${b + 5}" text-anchor="middle" style="font-size:15px;fill:${e ? '#14171F' : e === false ? '#8C95AB' : '#fff'}">${i}</text>${e === false ? `<path d="M${a - 12} ${b + 12}L${a + 12} ${b - 12}" stroke="#8C95AB" stroke-width="2.5"/>` : ''}${voyantGrille === i ? `<circle cx="${a}" cy="${b}" r="23" fill="none" stroke="#FF6B61" stroke-width="3" stroke-dasharray="5 5"/>` : ''}`; }).join('')}`;
  } };

JEUX.panne = (c, { donnees: p }) => {
  const etats = {}, tests = []; let repond = false;
  const n = document.createElement('div'); n.className = 'regle'; n.innerHTML = '<button class="btn clair" id="trouve" disabled></button>'; c.panneau.append(n);
  const b = $('#trouve'), mode = r => { repond = r; b.textContent = nb(r ? 'Tester encore' : 'J’ai trouvé la coupure'); c.titrer(r ? 'Touche le premier poteau privé de courant.' : 'Où le fil est-il coupé ?', r ? 'La coupure est juste avant lui.' : consignePanne(p)); };
  const maj = plus => c.poser({ p, etats, ...plus });
  b.onclick = () => { son('clic'); mode(!repond); c.dire(); };
  const gagne = () => {
    c.points([]); n.remove(); son('coupe'); maj({ coupe: true, voyantGrille: p.menteur });
    for (let i = 1; i <= p.n; i++) c.plusTard(() => { etats[i] = i !== p.menteur; maj({ voyantGrille: p.menteur }); note(i); }, REDUIT ? 0 : 900 + i * 70);
    c.plusTard(() => { lueur(); son('fete');
      const t = tests.length;
      c.fini('juste', t <= p.ideal ? 'Droit au but.' : t <= p.ideal + 2 ? 'Bien cherché.' : 'Trouvée.', `${pl(t, 'essai')}. ${t <= p.ideal ? 'Tester au milieu, puis encore au milieu : c’est la méthode des dépanneurs.' : `Le secret des dépanneurs : commencer <b>au milieu</b>. ${p.menteur ? '' : 'Chaque test élimine la moitié de la rue. '}Ici, ${p.ideal} essais suffisent.`} ${p.menteur ? `Le voyant ${p.menteur} était grillé : <b>éteint ne prouve jamais qu’il n’y a pas de courant.</b>` : '<b>En vrai, un voyant éteint ne prouve rien :</b> il peut être grillé.'}`, p.libre ? 'Continuer' : 'Voir mon étoile', { tests });
    }, REDUIT ? 100 : 1300 + p.n * 70);
  };
  c.points(Array.from({ length: p.n - 1 }, (_, j) => { const i = j + 2, [x, r] = PX(i), rangs = p.n / 4; return [i, x, 150 + (r - (rangs - 1) / 2) * (rangs > 3 ? 70 : 80), `Poteau ${i}`]; }), i => {
    if (repond) {
      if (i === p.k + 1) { tests.length || tests.push('o'); return gagne(); }
      tests.push('x'); son('faux'); mode(false);
      if (i <= p.k && i !== p.menteur) { etats[i] = true; maj(); }
      return c.dire('non', 'Pas ici.', i <= p.k ? (i === p.menteur ? 'Ce poteau a du courant : c’est son voyant qui est grillé.' : 'Le courant arrive jusqu’à ce poteau.') : 'Un poteau avant lui est déjà privé de courant.');
    }
    if (i in etats) return c.dire('', 'Déjà testé.', etats[i] ? 'Le courant arrive jusqu’ici.' : 'Ce voyant est éteint.');
    const oui = lit(p, i); etats[i] = oui; tests.push(oui ? 'o' : 'n'); b.disabled = false; maj(); son(oui ? 'allume' : 'coupe');
    c.dire('', oui ? 'Allumé.' : 'Éteint.', (oui ? (i > p.menteur && etats[p.menteur] === false ? `Le courant arrive jusqu’ici : le voyant ${p.menteur} est donc grillé.` : 'Le courant arrive jusqu’ici.') : !p.menteur ? 'Le courant n’arrive pas ici.' : etats[p.menteur] === false && Object.keys(etats).some(j => +j > p.menteur && etats[j]) ? `Le grillé, c’était le ${p.menteur}. Ici, il n’y a pas de courant.` : 'Pas de courant… ou un voyant grillé.') + ` <span class="lu">${pl(tests.length, 'essai')}</span>`);
  }, { nu: true, quoi: 'un poteau' });
  mode(false);
};
const consignePanne = p => p.menteur ? 'Touche un poteau pour voir si le courant y arrive. Ce soir, un voyant est grillé, mais jamais le dernier avant la coupure. Un poteau éteint ? Teste aussi le suivant.' : 'Un fil amène le courant, l’autre le ramène. Touche un poteau pour voir si le courant y arrive. Ce soir, tous les voyants marchent.';
const pl = (n, mot) => `${n} ${mot}${n > 1 ? 's' : ''}`;

function panneDuSoir(entrainement) {
  const no = numeroDuJour(), fait = etat.soirs[jour()]?.panne;
  if (fait && !entrainement) return finSoir('panne');
  const premiere = !entrainement && new Date().getDay() % 6 === 0 && !Object.values(etat.soirs).some(s => s.panne); // le voyant grillé, jamais pour une première fois
  const p = entrainement ? panneDe(Date.now() % 1e6, 1 + Math.floor(Math.random() * 6)) : panneDe(no, premiere ? 3 : new Date().getDay());
  p.libre = !!entrainement;
  jouer('panne', true, { ecrans: [{ scene: 'poteaux', pose: { p }, titre: 'Où le fil est-il coupé ?', texte: consignePanne(p), jeu: 'panne', donnees: p }], fini: ({ tests }) => {
    const avant = releve(); etat.feu = 1; if (!entrainement) { soir().panne = tests; if (premiere) soir().seul = 1; garder(); }
    finSoir('panne', entrainement && tests, avant);
  } });
}

/* ---------- Vrai ou mythe ? : cartes espacées (1, 3, 7, 16 puis 40 jours) ---------- */
// Le dessin de la carte : celui de sa leçon, sans dévoiler la réponse.
const VIGNETTES = { lampe: ['pile', { fils: ['dessous-haut'] }], oiseau: ['ligne', {}], ascenseur: ['ascenseur', {}], corps: ['corps', {}], guirlande: ['serie', {}], piles: ['piles', { p: [1, 0, 0, 0] }], compteur: ['compte', {}], grillepain: ['cuisine', {}], multiprise: ['multi', {}], gardien: ['gardien', {}],
  court: ['ecrase', { v: 60 }], disjoncteur: ['disj', { m: 1 }], terre: ['carcasse', { terre: 1 }], personne: ['trio', {}], enquete: ['coffret', { diff: 0 }], aimant: ['grue', { x: 292, tient: 1, on: 1 }], moteur: ['moteur', { ang: -.9 }], dynamo: ['dynamo', { ang: .5 }], chargeur: ['bloc', {}], trottinette: ['piste', { x: 118 }], volet: ['volet', { v: 55 }], garage: ['garage', { onde: 1 }], escalator: ['escalator', {}], portail: ['portail', { g: .5, s: 23 }], cabine: ['cabine', { e: 2 }], tapis: ['tri', { boites: [{ g: 1, x: 118 }, { g: 0, x: 250 }], bas: 1, haut: 1 }], rouge: ['rouge', { muet: 1 }], rideau: ['presse', { cm: 35, x: 260, mesure: 0 }], cadenas: ['consigne', { coupe: 1, cad: ['I', 'M', 'S'], dedans: ['I', 'M', 'S'] }], arretee: ['chaine', { croit: [1, 0, 1, 1] }], barrage: ['barrage', { v: .6, l: .6, ang: .6 }], pylone: ['transport', { kv: 63, l: .95, chaud: .1 }], transfo: ['bobines', { d: 4, volts: 0 }], equilibre: ['pupitre', { t: 12, conso: 80, p: 80 }], tempete: ['tempete', { inter: [1, 0, 1, 0, 1], arbre: 0 }], clim: ['cycle', {}],
  contrepoids: ['gaine', { n: 0, c: 11, p: .5, muet: 1 }], treuil: ['treuil', { p: .5, voile: 1 }], parachute: ['chute', { muet: 1 }], palier: ['palier', { m: 0, qui: 'debout' }], appel: ['coince', { alarme: 1, dehors: 1 }] };
const ECARTS = [1, 3, 7, 16, 40];
const CARTES = { // id : [leçon, phrase, vrai ?, pourquoi]
  c1: ['lampe', 'Relier un seul bout de la pile suffit pour allumer une ampoule.', false, 'Il manque le retour. Le chemin doit faire tout le tour.'],
  c2: ['lampe', 'Dans une lampe de poche, une toute petite coupure suffit à tout éteindre.', true, 'Un seul trou, et le courant ne fait plus le tour.'],
  c3: ['oiseau', 'Tant qu’on ne touche pas une ligne électrique, on ne risque rien.', false, 'Près d’une ligne, le courant peut sauter dans l’air.'],
  c4: ['oiseau', 'Un grand oiseau peut mourir en touchant deux fils à la fois.', true, 'Le chemin passe alors par lui, d’un fil à l’autre.'],
  c5: ['ascenseur', 'Une porte mal fermée au 2e étage peut bloquer l’ascenseur au rez-de-chaussée.', true, 'Toutes les portes sont sur le même chemin.'],
  c6: ['ascenseur', 'Coincé dans l’ascenseur, le mieux est de forcer la porte.', false, 'Bouton d’alarme, et on attend. On n’essaie jamais de sortir seul.'],
  c7: ['corps', 'Avec des chaussures, on peut toucher un fil abîmé.', false, 'Tu ne peux jamais compter dessus. Un mur ou un robinet suffit aussi.'],
  c8: ['corps', 'Si quelqu’un est pris par le courant, il faut vite le tirer.', false, 'Le courant passerait aussi par toi. Coupe le disjoncteur général, puis appelle le 15, le 18 ou le 112. <b>Impossible de couper ? Reste loin et appelle.</b>'],
  c9: ['corps', 'Un appareil qui picote est à faire vérifier.', true, 'C’est du courant qui passe par toi. N’y touche plus, coupe le disjoncteur général, débranche l’appareil, puis fais-le réparer.'],
  c10: ['guirlande', 'Interrupteur éteint, on peut changer l’ampoule du plafond tranquille.', false, 'Il peut rester du courant. On coupe le disjoncteur général d’abord.'],
  c11: ['guirlande', 'À la maison, une lampe grillée n’éteint pas le frigo.', true, 'Chacun a sa propre branche.'],
  c12: ['piles', 'Deux piles bout à bout poussent deux fois plus fort qu’une seule.', true, '1,5 volt plus 1,5 volt : 3 volts.'],
  c13: ['piles', 'Une pile à l’envers, ça ne change rien.', false, 'Elle pousse contre les autres. Elle peut même chauffer et couler.'],
  c14: ['piles', 'Une prise pousse environ 150 fois plus fort qu’une pile.', true, '230 volts contre 1,5. Assez pour forcer le passage à travers toi.'],
  c15: ['compteur', 'Une ampoule mange du courant : il en ressort moins.', false, 'Il en ressort autant. Elle prend de l’énergie, pas du courant.'],
  c16: ['compteur', 'Sur une vieille guirlande, la première ampoule brille plus que la dernière.', false, 'Le même courant les traverse toutes. Identiques, elles brillent pareil.'],
  c17: ['grillepain', 'Grille-pain éteint, on peut y glisser un couteau.', false, 'Un fil peut y rester sous tension. On débranche, on laisse refroidir, on le retourne. Jamais de couteau.'],
  c18: ['grillepain', 'Une prise brûlante ou brunie est un signe de danger.', true, 'Un mauvais contact freine le courant et chauffe. Sans la toucher, on coupe le disjoncteur général, puis on appelle un électricien.'],
  c19: ['grillepain', 'Un gros fil chauffe moins qu’un fil fin, pour le même courant.', true, 'Il freine moins.'],
  c20: ['multiprise', 'Une multiprise s’arrête toujours toute seule si elle chauffe.', false, 'Beaucoup n’ont aucune sécurité.'],
  c21: ['multiprise', 'On peut brancher sans risque une multiprise sur une autre.', false, 'Tout passe par le premier cordon, qui chauffe pour deux.'],
  c22: ['multiprise', 'Une bouilloire demande bien plus qu’une télé.', true, 'Environ 2 000 watts contre 100 : ce qui chauffe demande beaucoup.'],
  c23: ['gardien', 'Avec un différentiel, on ne risque plus rien.', false, 'Si tu touches deux fils à la fois, il ne voit rien : tu peux en mourir.'],
  c24: ['gardien', 'Le bouton Test du différentiel est fait pour qu’on appuie dessus.', true, 'Il doit couper net. S’il ne coupe pas : électricien.'],
  c25: ['court', 'Dans un court-circuit, la prise pousse plus fort.', false, 'Elle pousse pareil. C’est le frein qui a disparu : le courant devient énorme.'],
  c26: ['court', 'Faire passer un cordon sous un tapis, c’est risqué.', true, 'Il s’use, il chauffe, et personne ne le voit.'],
  c27: ['disjoncteur', 'Un disjoncteur qui saute souvent, il faut en mettre un plus gros.', false, 'Le fil dans le mur pourrait brûler avant qu’il coupe.'],
  c28: ['disjoncteur', 'Le disjoncteur protège surtout les fils, pas les gens.', true, 'Le courant qui peut te tuer est bien trop petit pour lui.'],
  c29: ['terre', 'Le fil vert et jaune sert à faire marcher la machine.', false, 'Elle tourne aussi bien sans. Il sert le jour où un fil touche le métal.'],
  c30: ['terre', 'Une machine à laver peut tourner parfaitement et être dangereuse.', true, 'Sans terre, son métal peut attendre que tu le touches.'],
  c31: ['personne', 'Une prise peut brûler sans que rien ne coupe.', true, 'Un mauvais contact chauffe, et aucun gardien du tableau ne le voit. Odeur, trace brune : sans la toucher, disjoncteur général, puis électricien.'],
  c32: ['personne', 'La nuit, l’odeur de fumée nous réveille.', false, 'Quand on dort, on ne sent presque rien. Il faut un détecteur de fumée.'],
  c33: ['enquete', 'Un dépanneur trouve la ligne en défaut en les remettant une par une.', true, 'Il coupe tout, puis ne change qu’une chose à la fois. Chez toi, pas d’enquête : c’est le métier de l’électricien.'],
  c34: ['enquete', 'Si le différentiel retombe, il suffit d’insister.', false, 'La fuite est toujours là. Insister, c’est la nourrir.'],
  c35: ['aimant', 'On peut fabriquer un aimant avec du courant et du fil.', true, 'Enroulé, chaque tour s’ajoute aux autres.'],
  c36: ['aimant', 'Un aimant attire tous les métaux.', false, 'L’aluminium et le cuivre ne collent pas. L’acier, si, presque toujours.'],
  c37: ['moteur', 'Dans un frigo, il y a un moteur.', true, 'Il pousse un fluide qui sort la chaleur.'],
  c38: ['moteur', 'Un moteur bloqué ne risque rien : il ne tourne plus.', false, 'Il chauffe très vite et peut prendre feu. On le débranche tout de suite, doigts loin de ce qui tourne.'],
  c39: ['dynamo', 'Dans une prise, le courant change de sens 100 fois par seconde.', true, 'C’est le courant alternatif : il va et il vient.'],
  c40: ['dynamo', 'Une ampoule ne peut pas briller si le courant recule autant qu’il avance.', false, 'Comme une scie, il travaille à l’aller et au retour.'],
  c41: ['chargeur', 'Une pile donne du courant continu.', true, 'Elle pousse toujours du même côté.'],
  c42: ['chargeur', 'Le chargeur ne sert qu’à relier le câble à la prise.', false, 'Il change l’alternatif en continu, et il pousse bien moins fort.'],
  c43: ['trottinette', 'Un moteur peut fabriquer du courant.', true, 'Quand on le fait tourner, il devient une dynamo.'],
  c44: ['trottinette', 'Une batterie gonflée peut encore servir un peu.', false, 'Elle peut s’enflammer d’un coup. On ne la charge plus, on ne la démonte pas, on l’éloigne, puis un réparateur.'],
  c45: ['clim', 'Une clim fabrique du froid.', false, 'Elle prend la chaleur dedans et la met dehors.'],
  c46: ['clim', 'Un frigo ouvert finit par réchauffer la cuisine.', true, 'Il rejette la chaleur derrière lui, et son moteur chauffe.'],
  c47: ['volet', 'Un volet électrique voit la chaise posée dessous.', false, 'Il ne sait que ce que ses capteurs lui disent. Beaucoup ne connaissent que le haut et le bas.'],
  c48: ['volet', 'Dans un frigo, un petit interrupteur sent la porte.', true, 'La porte appuie dessus : la lumière s’éteint. C’est un capteur.'],
  c49: ['garage', 'Une pile de 3 volts peut commander un moteur sur 230 volts.', true, 'Elle envoie juste l’ordre. Un relais rétablit le chemin du gros courant, sans jamais mélanger les deux.'],
  c50: ['garage', 'Courant coupé, on peut démonter sans risque une porte de garage.', false, 'Son ressort reste tendu à bloc. Il peut tuer, courant ou pas. C’est le travail d’un professionnel.'],
  c51: ['escalator', 'Après une coupure de courant, un escalier roulant repart tout seul.', false, 'Il a tout oublié. Quelqu’un doit vérifier, puis le relancer.'],
  c52: ['escalator', 'Tout le monde a le droit d’appuyer sur l’arrêt d’un escalier roulant, s’il y a un danger.', true, 'Quelqu’un tombe ? On crie « Tenez-vous ! », et on appuie.'],
  c53: ['portail', 'Avec « ET », une seule raison suffit.', false, 'Il faut les deux. C’est avec « OU » qu’une seule suffit.'],
  c54: ['portail', 'Le rayon d’un portail te voit partout.', false, 'Il ne voit qu’une ligne. On ne passe jamais quand il se ferme.'],
  c55: ['cabine', 'Si l’ascenseur te passe devant, il est en panne.', false, 'Il finit son sens, ou il est plein. Il reviendra.'],
  c56: ['cabine', 'En cas d’incendie, on ne prend jamais l’ascenseur.', true, 'Il peut s’arrêter dans la fumée. On prend l’escalier, <b>sauf s’il y a de la fumée dedans</b> : alors on reste chez soi, porte fermée, et on appelle le 18 ou le 112.'],
  c57: ['tapis', 'Un automate finit par deviner ce que ses capteurs ne voient pas.', false, 'Ce qu’aucun capteur ne lui dit, il ne le sait pas. Même avec le meilleur programme.'],
  c58: ['tapis', 'Un automate relit ses capteurs des dizaines de fois par seconde.', true, 'Il lit, il décide, il agit, et il recommence. Toute la nuit s’il le faut.'],
  c59: ['rouge', 'Dans un bouton d’arrêt d’urgence, le courant passe même quand personne n’appuie.', true, 'Comme ça, un fil arraché arrête aussi la machine.'],
  c60: ['rouge', 'Avant d’appuyer sur un arrêt d’urgence, il faut être sûr qu’il y a un danger.', false, 'Dans le doute, on appuie. Une machine arrêtée pour rien, ça se rattrape.'],
  c61: ['rideau', 'Dès qu’on coupe un rideau de lumière, la machine s’arrête d’un coup.', false, 'Elle met un instant à freiner. C’est pour ça que le rideau est placé à distance.'],
  c62: ['rideau', 'Une machine arrêtée est une machine sans danger.', false, 'Arrêtée ne veut pas dire coupée. Elle peut repartir, ou laisser tomber ce qu’elle porte.'],
  c63: ['cadenas', 'Pour réparer une machine à trois, un seul cadenas suffit.', false, 'Un cadenas par personne. Sinon, la première qui sort libère la machine pour les deux autres.'],
  c64: ['cadenas', 'Après avoir coupé une machine, on essaie quand même de la démarrer.', true, 'C’est un premier contrôle, avant d’entrer, jamais après. Ensuite, les professionnels mesurent.'],
  c65: ['arretee', 'Une miette sur un capteur peut arrêter une usine.', true, 'La machine croit son bac plein, et elle attend. Rien n’est cassé.'],
  c66: ['arretee', 'Si la machine est arrêtée, on peut nettoyer son capteur du bout du doigt.', false, 'Une fois le capteur propre, elle peut repartir aussitôt. Une personne formée la coupe et la bloque d’abord.'],
  c67: ['barrage', 'Une centrale nucléaire fait bouillir de l’eau.', true, 'La vapeur pousse une roue, et la roue fait tourner un aimant. Comme un barrage, avec de la chaleur en plus.'],
  c68: ['barrage', 'Par beau temps, on peut se baigner sans risque sous un barrage.', false, 'La vanne peut s’ouvrir à tout moment, et l’eau monter en quelques minutes.'],
  c69: ['pylone', 'Les grandes lignes poussent fort pour que le courant aille plus vite.', false, 'Elles poussent fort pour qu’il en faille moins. Les fils chauffent moins, et on perd moins d’énergie.'],
  c70: ['pylone', 'On peut décrocher un cerf-volant d’une ligne avec une perche en bois.', false, 'Le courant peut sauter dans l’air, ou passer par le bois. On lâche tout, on s’éloigne, et on appelle le 18 ou le 112.'],
  c71: ['transfo', 'Le courant peut changer de poussée sans qu’aucun fil relie les deux côtés.', true, 'Un aimant qui change sans arrêt, dans un cadre en fer, suffit à pousser les billes de l’autre côté.'],
  c72: ['transfo', 'Un poste électrique qui bourdonne est en panne.', false, 'Son fer tremble 100 fois par seconde : c’est normal. Mais on n’y entre jamais, même pour un ballon.'],
  c73: ['equilibre', 'Les fils gardent du courant en réserve pour le soir.', false, 'Ils ne gardent rien. On fabrique au moment où on consomme, ou presque.'],
  c74: ['equilibre', 'Pendant une coupure, il faut remettre ses plaques de cuisson sur zéro.', true, 'Le courant revient sans prévenir, et une plaque à boutons se rallume toute seule.'],
  c75: ['tempete', 'Quand tout le quartier est éteint, un fil tombé par terre est sans danger.', false, 'Le courant peut y être encore, ou revenir à tout moment. On reste loin, et on appelle le 18 ou le 112.'],
  c76: ['tempete', 'Pendant une coupure, on peut brancher un groupe électrogène sur une prise de la maison.', false, 'Son courant peut repartir dans la rue, et tuer la personne qui répare la ligne. On branche les appareils sur le groupe, dehors, loin des fenêtres : ses gaz tuent.'],
  c77: ['contrepoids', 'Sans moteur et sans frein, un ascenseur vide descend, même si ses câbles tiennent.', false, 'Il monte ! À l’autre bout du câble, le contrepoids est plus lourd que lui.'],
  c78: ['contrepoids', 'Un moteur d’ascenseur n’a pas besoin de porter tout le poids de la cabine.', true, 'Le contrepoids en porte la plus grande part. Le moteur ne tire que la différence.'],
  c79: ['treuil', 'Dans un ascenseur, le courant sert à ouvrir le frein.', true, 'Un ressort le serre. Dès que le courant manque, il se serre donc tout seul.'],
  c80: ['treuil', 'Bloqué longtemps dans un ascenseur, on finit par manquer d’air.', false, 'La cabine n’est pas fermée comme un bocal : l’air y passe. On reste dedans, et on appuie sur l’alarme.'],
  c81: ['parachute', 'Si tous les câbles cassent, la cabine tombe jusqu’en bas.', false, 'Dès qu’elle va trop vite, des mâchoires mordent les rails et l’arrêtent. Même sans courant.'],
  c82: ['parachute', 'Bloqué dans un ascenseur, le plus sûr est de sortir par la trappe du plafond.', false, 'C’est le plus dangereux : pas de barrière, le contrepoids tout près, et la cabine peut repartir. On reste dedans.'],
  c83: ['palier', 'Un câble en acier s’étire quand on tire dessus.', true, 'De très peu. Dans une tour, quand la cabine se remplit, elle peut descendre d’un centimètre, puis elle se remet à niveau.'],
  c84: ['palier', 'Une petite marche en sortant de l’ascenseur, ça se signale.', true, 'La prochaine personne peut trébucher. Au-delà de quelques centimètres, on ne sort pas : on appuie sur l’alarme.'],
  c85: ['appel', 'Quelqu’un est bloqué dans l’ascenseur : on peut l’aider en forçant la porte.', false, 'La cabine peut repartir, et dessous, c’est le vide. On lui parle, et on appelle le numéro affiché.'],
  c86: ['appel', 'Pour trouver une panne, un seul essai suffit.', false, 'Deux pannes peuvent se ressembler. On fait plusieurs essais, et on compare.']
};
const ecartJours = (a, b) => Math.round((new Date(b + 'T12:00') - new Date(a + 'T12:00')) / 864e5);
function aRevoir() {
  const note = id => { const r = etat.cartes[id]; return !r ? .5 + etat.faites.indexOf(CARTES[id][0]) / 100 : ecartJours(r.le, jour()) - ECARTS[r.b] + (r.b ? 0 : 1); }; // ratées d'abord, puis nouvelles, puis en retard
  return Object.keys(CARTES).filter(id => (etat.faites.includes(CARTES[id][0]) || dispensee(CARTES[id][0])) && (!etat.cartes[id] || ecartJours(etat.cartes[id].le, jour()) >= ECARTS[etat.cartes[id].b])).sort((a, b) => note(b) - note(a)).slice(0, 5);
}
JEUX.mythes = (c, { donnees }) => {
  let bonnes = 0;
  paquet(c, { cartes: donnees.map(id => ({ id, vignette: VIGNETTES[CARTES[id][0]], texte: CARTES[id][1], oui: CARTES[id][2], pourquoi: CARTES[id][3] })), non: 'Mythe', oui: 'Vrai',
    verdict: (bon, k) => bon ? ['juste', k.oui ? 'Oui, c’est vrai.' : 'Bien vu, c’est un mythe.'] : ['non', k.oui ? 'Eh si, c’est vrai.' : 'Eh non, c’est un mythe.'],
    vu: (k, bon) => { const r = etat.cartes[k.id]; if (bon) bonnes++; etat.cartes[k.id] = { b: bon ? Math.min(ECARTS.length - 1, r ? r.b + 1 : 1) : 0, le: jour() }; garder(); },
    fin: (g, v, t) => c.fini(g, v, t, 'Voir mon étoile', { score: [bonnes, donnees.length] }) });
};
function ronde() {
  const l = aRevoir(); if (etat.soirs[jour()]?.ronde || !l.length) return finSoir('ronde');
  const h = hasard(numeroDuJour()); l.sort(() => h() - .5);
  jouer('ronde', true, { ecrans: [{ titre: 'Vrai ou mythe ?', jeu: 'mythes', donnees: l }], fini: ({ score }) => { const avant = releve(); etat.feu = 1; soir().ronde = score; garder(); finSoir('ronde', false, avant); } });
}

/* ---------- Le ciel : une étoile par jour joué, jamais perdue ---------- */
const soir = () => etat.soirs[jour()] ??= {};
const joursDe = () => [...new Set([...etat.journal.map(x => jour(new Date(x.fin))), ...Object.keys(etat.soirs)])], joursJoues = () => joursDe().length;
const FIGURES = [['l’éclair', [[60, 0], [40, 17], [22, 34], [46, 34], [34, 62], [74, 24], [52, 24]]], ['l’ampoule', [[50, 0], [74, 14], [72, 36], [60, 54], [40, 54], [28, 36], [26, 14]]], ['la maison', [[50, 0], [86, 28], [74, 28], [74, 60], [26, 60], [26, 28], [14, 28]]]];
function figure(n) {
  const [, pts] = FIGURES[Math.floor((n - 1) / 7) % 3], k = (n - 1) % 7 + 1;
  return `<path d="M${pts.join('L')}Z" fill="none" stroke="#8C95AB" stroke-width="1.2" stroke-dasharray="3 4" opacity=".6"/><path d="M${pts.slice(0, k).join('L')}${k === 7 ? 'Z' : ''}" fill="${k === 7 ? '#FFC24D22' : 'none'}" stroke="#FFC24D" stroke-width="1.6" opacity=".7"/>` + pts.map(([x, y], i) => i < k ? `<path class="astre ${i === k - 1 ? 'neuf' : ''}" d="M${x} ${y - 6}l1.8 4.2 4.2 1.8-4.2 1.8-1.8 4.2-1.8-4.2-4.2-1.8 4.2-1.8Z" fill="#FFD98F"/>` : `<circle cx="${x}" cy="${y}" r="1.7" fill="#8C95AB"/>`).join('');
}
function constellation(hero) { // en petit, dans le ciel de la rue ou de la maison
  const n = joursJoues(); if (!n) return;
  const g = document.createElementNS('http://www.w3.org/2000/svg', 'g'); g.setAttribute('transform', 'translate(4 12) scale(.74)'); g.innerHTML = figure(n); $('svg', hero).append(g);
}
SCENES.ciel = { h: 250, svg: svg(`<rect x="-900" y="-400" width="2160" height="700" fill="url(#g-ciel)"/>${etoiles}<path d="M-900 250V214h700v-18h90v14h60v-26h54v26h70v-14h60v18h80v-30h46v30h60v-12h90v12h760v36Z" fill="#1B2030"/><g class="dessin" transform="translate(54 20) scale(2.5)"></g>`, 250), poser(r, { n }) { r.querySelector('.dessin').innerHTML = figure(n); } };
function motCiel() { const n = joursJoues(); if (!n) return ''; const k = (n - 1) % 7 + 1, f = FIGURES[Math.floor((n - 1) / 7) % 3][0]; return `Ton ciel : ${pl(n, 'étoile')}, une par jour joué. ${k === 7 ? `Tu as dessiné ${f}.` : `Encore ${7 - k} pour dessiner ${f}. Elles ne s’éteignent jamais.`}`; }

const brancherTuiles = () => { const a = $('#t-panne'), b = $('#t-ronde'), c = $('#t-eleve'); if (c) c.onclick = () => { son('clic'); apprendsLui(); }; if (a) a.onclick = () => { son('clic'); panneDuSoir(); }; if (b) b.onclick = () => { son('clic'); ronde(); }; };

function finSoir(quoi, essais, avant) { // avant : ce qu'on avait juste avant de jouer, seulement si on vient de jouer
  const s = etat.soirs[jour()] ?? {}, t = essais || s.panne, carres = t?.map(x => ({ o: '🟧', n: '⬛', x: '❌' })[x]).join('') ?? '';
  const partage = `La panne du soir n°${numeroDuJour()}\nTrouvée en ${pl(t?.length ?? 0, 'essai')} : ${carres}\nElec learning`;
  const [nom, demain] = { panne: ['La panne du soir', 'Demain, une autre rue, une autre panne.'], ronde: ['Vrai ou mythe ?', 'Demain, d’autres cartes. Celles que tu as ratées reviennent d’abord.'], eleve: ['Apprends-lui', ideeDuSoir() ? 'Demain, il aura une autre idée.' : 'Allume une autre lumière, et il aura une autre idée.'] }[quoi];
  const resultat = quoi === 'panne' ? `Trouvée en ${pl(t.length, 'essai')}.` : quoi === 'eleve' ? 'Filou a compris, grâce à toi.' : s.ronde ? `${s.ronde[0]} sur ${s.ronde[1]} du premier coup.` : 'Rien à revoir ce soir.';
  app.className = '';
  app.innerHTML = nb(`<div class="lueur"></div><header class="ciel"><div class="tete"><span class="logo">${icone('eclair')}</span>${nom}${boutonSon()}</div><h1>${essais ? 'Bien joué.' : joursJoues() === 1 ? 'Ta première étoile.' : 'Ton étoile du jour.'}</h1></header>${gain(avant)}<main class="corps">
<section class="suite"><h2>${resultat}</h2>${quoi === 'eleve' ? `<div class="reve"><p class="bulle">« ${IDEES[s.eleve[0]][1][1]} »</p></div>` : ''}${quoi === 'panne' ? `<p class="carres" aria-hidden="true">${carres}</p>` : ''}<p>${motCiel()} ${demain}</p><button class="btn" id="stop">Retour</button>${quoi === 'panne' ? '<button class="btn clair" id="encore">Une autre, pour t’entraîner</button>' : ''}</section>
${quoi === 'panne' && !essais && !s.seul ? '<section class="soir"><h3>Défie quelqu’un</h3><p>Ce soir, tout le monde a la même panne. Ton résultat ne dévoile pas la réponse.</p><button class="lien" id="partage">Copier mon résultat</button></section>' : ''}${quoi === 'panne' ? '<p class="petit">C’est un jeu, à l’écran seulement. Un vrai fil coupé ou tombé ? Reste loin et appelle le 18 ou le 112.</p>' : ''}</main>`);
  $('.ciel').append(cadre('ciel', { n: Math.max(1, joursJoues()) }));
  if (quoi === 'eleve') FILOU.placer($('.reve'), 'fier');
  $('#stop').onclick = () => { son('clic'); accueil(); };
  if ($('#encore')) $('#encore').onclick = () => { son('clic'); panneDuSoir(true); };
  if ($('#partage')) $('#partage').onclick = e => copier(e.target, partage, 'Résultat copié');
  scrollTo(0, 0); viser($('h1'));
}
