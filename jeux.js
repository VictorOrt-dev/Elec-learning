// Manipulations. ctx = { poser, points, dire, fini, panneau, compter }.
// dire(genre, verdict, texte) affiche un retour ; fini(genre, verdict, texte, bouton) termine la manipulation.
const JEUX = {
  allumer(c) {
    c.points([['bouton', 91, 144, 'Bouton de la lampe de poche']], () => {
      c.points([]); c.poser({ on: 1 }); son('clic'); setTimeout(() => son('allume'), 90); lueur();
      c.titrer('Tu appuies. Ça s’allume.', 'Que s’est-il passé entre les deux ?');
      c.fini('', '', '', 'Ouvrir la lampe');
    });
  },

  relier(c) {
    let premier = null, rates = 0, contacts = false;
    const base = ['dessous-haut'];
    const montre = () => { c.points([]); c.poser({ fils: [...base, 'bas-cote'] }); son('allume'); lueur(); c.fini('juste', 'Voilà, elle s’allume.', 'Du bas de la pile au côté de l’ampoule : le courant a enfin un retour.'); };
    const messages = {
      'cote-haut': ['non', 'Éteinte.', 'Les deux fils partent du même bout de la pile. Il manque un retour vers l’autre bout.'],
      'bas-dessous': ['danger', 'Raccourci !', 'Le courant évite l’ampoule. Avec une vraie pile, ça chauffe et ça peut brûler : n’essaie pas.'],
      'bas-haut': ['danger', 'Raccourci !', 'Ce fil relie les deux bouts de la pile, sans ampoule. En vrai, ça chauffe et ça peut brûler : n’essaie pas.'],
      'cote-dessous': ['non', 'Éteinte.', 'Ce fil ne touche que l’ampoule. Il manque toujours un retour vers la pile.'],
      'dessous-haut': ['', 'Ce fil est déjà là.', 'Essaie deux autres ronds.']
    };
    const essai = (a, b) => {
      const k = [a, b].sort().join('-');
      if (k === 'bas-cote') { c.poser({ fils: [...base, k] }); c.points([]); son('allume'); lueur(); return c.fini('juste', 'Voilà, elle s’allume.', 'Le courant part de la pile, traverse l’ampoule et revient.'); }
      const [g, v, t] = messages[k];
      if (k !== 'dessous-haut') { rates++; c.poser({ fils: [...base, k] }); c.plusTard(() => c.poser({ fils: base }), 2600); }
      son(g === 'danger' ? 'danger' : 'faux');
      c.dire(g, v, t, rates >= 2 ? ['Montre-moi', montre] : null);
    };
    c.points(POINTS_PILE, (id, b, tous) => {
      if (!contacts && (id === 'dessous' || id === 'cote')) { contacts = true; if (!premier) c.dire('', 'Une ampoule a deux contacts.', 'Un dessous, un sur le métal du côté.'); }
      if (!premier) { premier = id; b.classList.add('pris'); b.setAttribute('aria-pressed', 'true'); son('clic'); return; }
      tous.forEach(x => { x.classList.remove('pris'); x.removeAttribute('aria-pressed'); });
      const a = premier; premier = null;
      if (a !== id) essai(a, id);
    }, { glisser: true });
  },

  ouvrir(c) {
    const ouverts = new Set(), vus = new Set(), fils = ['dessous-haut', 'bas-cote'];
    c.points([['avant', ...COUPES.avant, 'Fil avant l’ampoule'], ['apres', ...COUPES.apres, 'Fil après l’ampoule'], ['dedans', ...COUPES.dedans, 'Dans l’ampoule']], (id, b) => {
      if (ouverts.delete(id)) son(ouverts.size ? 'clic' : 'allume'); else { ouverts.add(id); vus.add(id); son('coupe'); }
      b.classList.add('vu'); c.poser({ fils, ouverts: [...ouverts] });
      if (vus.size === 3) return c.fini('juste', 'Pour la lampe, l’endroit ne change rien.', 'Le bouton fait exactement ça : il coupe le chemin, ou il le rétablit. <b>Mais chez toi, l’endroit compte pour ta sécurité</b>, et tu ne peux pas le deviner : on ne touche pas aux fils.');
      c.dire('', ouverts.size ? 'Éteinte.' : 'Rallumée.', ouverts.size ? `Tout s’arrête, partout à la fois. ${vus.size} endroit${vus.size > 1 ? 's' : ''} sur 3.` : 'Le chemin fait de nouveau tout le tour.');
    });
  },

  percher(c) {
    const vus = new Set();
    const T = {
      fil: ['', 'Il ne se passe rien.', 'Il ne touche qu’un fil. Le courant n’a aucun tour à faire par lui.'],
      poteau: ['montre', 'Le courant passe par lui.', 'Le fil, l’oiseau, le poteau en métal, le sol : le chemin est complet. Il ne survivrait pas.'],
      deux: ['montre', 'Le courant passe par lui.', 'D’un fil à l’autre, le chemin est complet. C’est ce qui arrive à de grands oiseaux, comme les cigognes.']
    };
    c.points([['fil', 96, 100, 'Sur un seul fil'], ['poteau', 238, 92, 'Un fil et le poteau'], ['deux', 152, 128, 'Deux fils à la fois']], (id, b) => {
      vus.add(id); b.classList.add('vu'); c.poser({ ou: id }); son('clic');
      const [g, v, t] = T[id];
      if (g) c.plusTard(() => son('danger'), 600);
      vus.size === 3 ? c.fini(g, v, t) : c.dire(g, v, t + ` <span class="lu">${vus.size} sur 3</span>`);
    });
  },

  lever(c) {
    const n = document.createElement('label');
    n.className = 'regle'; n.innerHTML = nb('Lève la canne à pêche<input id="canne" type="range" min="0" max="100" value="0">');
    c.panneau.append(n);
    const i = n.querySelector('input');
    i.addEventListener('input', () => {
      const v = Math.min(68, +i.value); c.poser({ leve: v });
      i.setAttribute('aria-valuetext', v < 40 ? 'Loin de la ligne' : 'De plus en plus près de la ligne');
      if (v < 68) return;
      n.remove(); son('danger'); vibrer([60, 40, 120]);
      c.fini('montre', 'Il n’a même pas touché le fil.', 'Assez près, le courant saute dans l’air. Il passe par la canne, par lui, puis par le sol : il peut en mourir. On ne lève jamais rien de long sous une ligne, ni à côté.');
    });
  },

  appeler(c) {
    let porte = 'mal', appels = 0;
    c.poser({ porte });
    const spots = () => [['p2', 188, 72, 'Porte du 2e étage'], ['p1', 188, 146, 'Porte du 1er étage'], ['p0', 188, 220, 'Porte du rez-de-chaussée'], ['appel', 230, 226, 'Bouton d’appel']];
    c.points(spots(), (id, b) => {
      if (id === 'appel') {
        appels++; son('clic');
        if (porte === 'mal') { c.poser({ porte, appel: 1 }); return c.dire('', 'Rien ne bouge.', appels > 1 ? 'Une valise bloque quelque chose, là-haut.' : 'Ton appel est parti, mais le chemin qui autorise le départ est coupé. Chaque porte a son voyant vert : lequel est éteint ?'); }
        c.points([]); c.poser({ porte, appel: 1, marche: 1, etage: 0 }); son('moteur');
        return c.plusTard(() => { son('juste'); c.fini('juste', 'La cabine descend.', 'Une seule porte mal fermée, deux étages plus haut, arrêtait tout.'); }, 2500);
      }
      if (id === 'p2') {
        if (porte === 'mal') { porte = 'ok'; son('clic'); son('allume'); c.poser({ porte }); b.remove(); return c.dire('juste', 'Porte bien fermée.', 'Suis le fil : plus aucun trou, le chemin est complet. Rappelle la cabine.'); }
      } else { b.classList.add('vu'); son('faux'); c.dire('', 'Verrouillée.', 'Normalement, elle reste fermée tant que la cabine n’est pas là. Regarde quand même toujours avant d’entrer.'); }
    });
  },

  sorties(c) {
    const T = {
      pieds: ['Par les pieds.', 'Des chaussures freinent parfois le courant, mais tu ne peux jamais compter dessus.'],
      mur: ['Par le mur.', 'Il suffit de s’y appuyer, surtout s’il est humide.'],
      radiateur: ['Par le radiateur.', 'Son métal est souvent relié à la terre : la sortie est toute prête.'],
      robinet: ['Par le robinet.', 'D’une main à l’autre, comme de la main aux pieds, le courant traverse la poitrine, là où est le cœur.']
    }, vus = new Set();
    c.points([['pieds', 168, 244, 'Les pieds au sol'], ['mur', 230, 84, 'Le mur'], ['radiateur', 234, 212, 'Le radiateur'], ['robinet', 294, 122, 'Le robinet']], (id, b) => {
      vus.add(id); b.classList.add('vu'); c.poser({ ici: id }); son('danger');
      c.texte(`Trouve les quatre sorties : ${vus.size} sur 4.`);
      vus.size === 4 ? c.fini('montre', T[id][0], T[id][1] + ' <b>Quatre sorties, et il n’a touché qu’un seul fil.</b>') : c.dire('montre', ...T[id]);
    });
  },

  // Une carte mal triée revient à la fin.
  trier(c) {
    paquet(c, { cartes: TRI.map(([texte, oui, pourquoi, dessin]) => ({ texte, oui, pourquoi, dessin })), non: 'Pas touche', oui: 'Normal',
      verdict: (bon, k) => bon ? ['juste', 'Bien trié.'] : k.oui ? ['', 'C’est normal : tu peux l’utiliser.'] : ['danger', 'Danger.'],
      fin: (g, v, t) => c.fini('juste', 'Tout est trié.', t + ' <b>On utilise ce qui est en bon état. On ne touche jamais un fil abîmé ni l’intérieur d’un appareil.</b>') });
  },

  retirer(c) {
    let otees = [], etape = 0;
    c.points(BX.map((x, i) => [i, x, SAG[i] + 26, `Ampoule ${i + 1}`]), id => {
      if (otees.length && !otees.includes(id)) return c.dire('', 'Toujours éteinte.', 'Remets d’abord celle que tu as retirée.');
      otees = otees.length ? [] : [id]; etape++; c.poser({ otees }); son(otees.length ? 'coupe' : 'allume');
      if (otees.length) c.dire('', 'Toutes éteintes.', 'Un seul trou, et le courant ne fait plus le tour. Remets-la.');
      else { lueur(); c.points([]); c.fini('juste', 'Tout revient.', 'Les ampoules sont à la suite, sur un seul chemin.'); }
    }, { nu: true, quoi: 'une ampoule' });
  },

  retirer2(c) {
    const otees = new Set();
    c.points(BX.map((x, i) => [i, x, 130, `Lampe : ${['salon', 'cuisine', 'bureau', 'salle de bains', 'entrée'][i]}`]), id => {
      otees.delete(id) ? son('allume') : (otees.add(id), son('coupe')); c.poser({ otees: [...otees] });
      if (otees.size === 2) { c.points([]); return c.fini('juste', 'Les autres restent allumées.', 'Chacune a sa propre branche entre les deux fils qui viennent du tableau électrique.'); }
      c.dire('', otees.size ? 'Une seule s’éteint.' : 'Rallumée.', otees.size ? 'Retires-en une deuxième.' : 'Retires-en deux.');
    }, { nu: true, quoi: 'une lampe' });
  },

  reparer(c) {
    let branchee = true, grillee = 3;
    const maj = () => c.poser({ grillee, branchee });
    c.points([['prise', 29, 252, 'Prise de la guirlande'], ...BX.map((x, i) => [i, x, SAG[i] + 26, `Ampoule ${i + 1}${i === 3 ? ', son petit fil est rompu' : ', son petit fil est entier'}`])], (id, b) => {
      if (id === 'prise') {
        branchee = !branchee; son('clic'); maj();
        if (branchee && grillee < 0) { son('fete'); lueur(); c.points([]); return c.fini('juste', 'Tout s’allume !', 'Une ampoule neuve, et le courant refait le tour.'); }
        return c.dire('', branchee ? 'Rebranchée.' : 'Débranchée.', branchee ? 'Toujours éteinte : l’ampoule grillée est encore là.' : grillee < 0 ? 'Rebranche pour essayer.' : 'Tu peux toucher aux ampoules.');
      }
      if (branchee) { son('danger'); vibrer([60, 40, 120]); return c.dire('danger', 'Débranche d’abord.', 'Éteinte ne veut pas dire sans danger : la prise l’alimente toujours.'); }
      if (id !== 3) { son('faux'); return c.dire('', 'Celle-ci est bonne.', 'Son petit fil est entier. Cherche celui qui est rompu.'); }
      grillee = -1; son('juste'); maj(); c.dire('juste', 'Ampoule changée.', 'Rebranche la guirlande pour vérifier.');
    }, { nu: true, sauf: ['prise'], quoi: 'une ampoule ou la prise' });
  }
};

// Paquet de cartes à glisser à gauche ou à droite, ou deux boutons. Le verdict reste toujours avec SA carte.
function paquet(c, { cartes, non, oui, verdict, fin, vu, neutre }) { // neutre : aucune des deux réponses n'est « la mauvaise »
  const reste = [...cartes], notes = new Set(); let bloque = false;
  c.corps.innerHTML = nb(`<div class="pile"></div><div class="deux"><button class="rep" data-v="0">${non}</button><button class="rep" data-v="1">${oui}</button></div>`);
  const zone = $('.pile', c.corps), deux = $('.deux', c.corps);
  const dessine = () => {
    zone.innerHTML = nb(reste.slice(0, 2).reverse().map(k => `<div class="carte ${k === reste[0] ? 'dessus' : 'dessous'}" ${k === reste[0] ? 'aria-live="polite"' : 'aria-hidden="true"'}>${k.dessin ? `<svg viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${k.dessin}</svg>` : ''}<span>${k.texte}</span></div>`).join(''));
    const k = $('.dessus', zone); let x0 = null, dx = 0;
    if (reste[0].vignette) { const v = cadre(...reste[0].vignette); v.classList.remove('entre'); v.classList.add('vignette'); v.setAttribute('aria-hidden', 'true'); k.prepend(v); }
    k.onpointerdown = e => { if (bloque) return; x0 = e.clientX; k.setPointerCapture(e.pointerId); };
    k.onpointermove = e => { if (x0 === null) return; dx = e.clientX - x0; k.style.transform = `translateX(${dx}px) rotate(${dx / 22}deg)`; };
    k.onpointerup = k.onpointercancel = () => { if (x0 === null) return; x0 = null; Math.abs(dx) > 80 ? juge(dx > 0) : (k.style.transform = ''); dx = 0; };
  };
  const juge = choix => {
    if (bloque) return; bloque = true;
    const x = reste.shift(), k = $('.dessus', zone), bon = choix === x.oui, [genre, titre] = verdict(bon, x);
    k.style.transform = `translateX(${choix ? 5 : -5}%) rotate(${choix ? 3 : -3}deg)`;
    $('.dessous', zone)?.remove(); deux.style.visibility = 'hidden';
    if (!bon) { reste.push(x); }
    if (vu && !notes.has(x)) { notes.add(x); vu(x, bon); }
    son(bon ? 'juste' : genre === 'danger' ? 'danger' : 'faux'); if (genre === 'danger') vibrer([60, 40, 120]);
    k.classList.add('jugee', neutre ? 'mythe' : x.oui ? 'juste' : vu ? 'mythe' : 'danger'); k.insertAdjacentHTML('beforeend', `<em>${x.oui ? oui : non}</em>`);
    if (reste.length) c.dire(genre, titre, x.pourquoi, [bon ? 'Carte suivante' : 'Compris, je la reverrai', () => { bloque = false; deux.style.visibility = ''; dessine(); c.dire(); }], true);
    else fin(genre, titre, x.pourquoi);
  };
  deux.querySelectorAll('.rep').forEach(b => { b.onclick = () => juge(b.dataset.v === '1'); });
  dessine();
}
