// Leçon d'essai, hors électricité : « Ta clim ne fabrique pas de froid ». En relecture : aucun professionnel ne l'a encore relue.
// Même histoire que le courant : quelque chose pousse, quelque chose circule.
const BLEU_ROUGE = t => { const p = [[95, 168, 211], [198, 204, 218], [255, 107, 61]], k = Math.min(1.999, Math.max(0, t) * 2), i = Math.floor(k); return `rgb(${p[i].map((v, j) => Math.round(v + (p[i + 1][j] - v) * (k - i))).join(',')})`; };
const CHALEURS = [[34, 98], [68, 96], [102, 108], [40, 138], [78, 128], [112, 150], [36, 178], [74, 168], [108, 190]];
const thermo = (x, cl) => `<g transform="translate(${x} 34)"><rect x="-38" y="-19" width="76" height="38" rx="12" fill="#12151F" stroke="#C6CCDA" stroke-width="2.5"/><text class="t ${cl}" y="8" text-anchor="middle" style="font:700 22px Space Grotesk,sans-serif"></text></g>`;
SCENES.clim = { svg: svg(`<rect x="-900" y="-300" width="1070" height="1200" fill="#2B344D"/><rect x="170" y="-300" width="1100" height="1200" fill="#5B4A3A"/><circle cx="330" cy="86" r="24" fill="#FFC24D"/><circle cx="330" cy="86" r="60" fill="url(#g-halo)"/>${sol(222, '#39445F')}<rect x="170" y="222" width="1100" height="700" fill="#4A5B3A"/>
<path d="M14 222v-34q0-10 10-10h58q10 0 10 10v34Z" fill="#8F7FB5"/><path d="M8 222v-22q0-8 8-8t8 8v22ZM82 222v-22q0-8 8-8t8 8v22Z" fill="#5A4A78"/><path d="M160-300V222H180V-300Z" fill="#8C95AB"/><text class="t" x="76" y="76" text-anchor="middle" style="fill:#C6CCDA">Dedans</text><text class="t" x="250" y="76" text-anchor="middle">Dehors</text>${thermo(76, 't-in')}${thermo(250, 't-out')}
<g class="chaleurs">${CHALEURS.map((_, i) => `<circle class="bouge ch${i}" r="7" fill="#FF6B3D"/>`).join('')}</g>
<g class="cuve"><rect class="fluide" x="-34" y="-24" height="48" rx="8"/><rect x="-38" y="-28" width="76" height="56" rx="12" fill="none" stroke="#E9ECF3" stroke-width="5"/><path class="piston" d="M0-22V22M0 0H70" stroke="#C6CCDA" stroke-width="8" stroke-linecap="round"/><text class="t t-fl" y="50" text-anchor="middle" style="paint-order:stroke;stroke:#12151F;stroke-width:5px;font:700 19px Space Grotesk,sans-serif"></text></g>`),
  poser(r, { v = 0, dans = 30, portes = 0, sorties = 0 }) { // v : 0 détendu et froid, côté pièce ; 1 comprimé et chaud, côté dehors
    const x = 104 + v * 146, y = 176;
    r.querySelector('.cuve').style.transform = `translate(${x}px,${y}px)`; const f = r.querySelector('.fluide'); f.style.fill = BLEU_ROUGE(v); f.setAttribute('width', 68 - v * 42); r.querySelector('.piston').style.transform = `translateX(${32 - v * 42}px)`;
    r.querySelector('.t-fl').textContent = `Fluide ${Math.round(5 + v * 45)} °C`; r.querySelector('.t-in').textContent = `${dans} °C`; r.querySelector('.t-out').textContent = '35 °C';
    CHALEURS.forEach(([a, b], i) => { const c = r.querySelector('.ch' + i), dehors = i < sorties, porte = !dehors && i < sorties + portes; c.style.transform = dehors ? `translate(${212 + (i % 5) * 32}px,${110 + Math.floor(i / 5) * 22 + (i % 2) * 8}px)` : porte ? `translate(${x - 18 + (i % 3) * 10}px,${y - 6 + (i % 2) * 12}px)` : `translate(${a}px,${b}px)`; c.style.transitionDuration = porte ? '.12s' : ''; });
  } };
JEUX.pomper = c => {
  let dans = 30, portes = 0, sorties = 0;
  const n = document.createElement('label'); n.className = 'regle'; n.innerHTML = nb('<span class="deux-bouts"><span>Relâcher</span><span>Comprimer</span></span><input id="piston" type="range" min="0" max="100" value="50" aria-label="Relâcher ou comprimer le fluide">'); c.panneau.append(n);
  const i = n.querySelector('input'); let dit = false;
  const va = () => {
    const v = i.value / 100; i.setAttribute('aria-valuetext', `Fluide à ${Math.round(5 + v * 45)} degrés`);
    if (v < .06 && !portes && sorties < 9) { portes = 3; dans -= 2; son('clic'); c.dire('', 'Relâché : 5 °C.', dit ? '' : 'Il est plus froid que la pièce : la chaleur entre dedans. Maintenant, comprime.'); }
    if (v > .94 && portes) { portes = 0; sorties += 3; note(sorties / 3); c.dire('', 'Comprimé : 50 °C.', dit ? '' : 'Il est plus chaud que dehors : la chaleur en sort. Et on recommence.'); dit = true; }
    else if (v > .94 && !sorties && !dit) c.dire('', 'Il est chaud, mais il n’a rien pris.', 'Commence par relâcher, à fond à gauche.');
    c.poser({ v, dans, portes, sorties });
    if (sorties < 9) return;
    n.remove(); lueur(); c.fini('juste', '24 °C dans la pièce.', 'Tu n’as pas ajouté de froid. Tu as pris la chaleur dedans, et tu l’as jetée dehors.');
  };
  i.addEventListener('input', va); c.poser({ v: .5, dans });
};
SCENES.cycle = { svg: svg(`<rect x="-900" y="-300" width="1080" height="1200" fill="#2B344D"/><rect x="180" y="-300" width="1100" height="1200" fill="#5B4A3A"/><path d="M174-300V600H186V-300Z" fill="#8C95AB"/><g class="mach" style="transform-origin:180px 150px"><path d="M70 150V80Q70 64 86 64H180" fill="none" stroke="#5FA8D3" stroke-width="12"/><path d="M180 64H274Q290 64 290 80V220Q290 236 274 236H180" fill="none" stroke="#FF6B3D" stroke-width="12"/><path d="M180 236H86Q70 236 70 220V150" fill="none" stroke="#5FA8D3" stroke-width="12"/><path class="flux" style="opacity:1" d="M70 150V80Q70 64 86 64H274Q290 64 290 80V220Q290 236 274 236H86Q70 236 70 220V150"/>
<circle cx="180" cy="64" r="32" fill="#1B2030" stroke="#FFB020" stroke-width="4"/><g class="tourne" style="transform-origin:180px 64px"><path d="M180 64l0-18M180 64l16 9M180 64l-16 9" stroke="#FFB020" stroke-width="6" stroke-linecap="round"/></g><path d="M160 222L200 250V222L160 250Z" fill="#1B2030" stroke="#E9ECF3" stroke-width="3.5" stroke-linejoin="round"/>
<path d="M22 120l26 14M18 152h30M22 184l26-14" stroke="#FF6B3D" stroke-width="5" stroke-linecap="round"/><path d="M314 134l26-14M314 152h30M314 170l26 14" stroke="#FF6B3D" stroke-width="5" stroke-linecap="round"/></g><text class="t t-g" x="126" y="162" text-anchor="middle" style="font:700 21px Space Grotesk,sans-serif"></text><text class="t t-d" x="234" y="162" text-anchor="middle" style="font:700 21px Space Grotesk,sans-serif"></text><text class="t" x="126" y="138" text-anchor="middle">Fluide</text><text class="t" x="234" y="138" text-anchor="middle">Fluide</text><text class="t" x="14" y="22">Dedans</text><text class="t" x="346" y="22" text-anchor="end">Dehors</text><text class="t" x="180" y="22" text-anchor="middle" style="paint-order:stroke;stroke:#12151F;stroke-width:5px">Comprime</text><text class="t" x="180" y="280" text-anchor="middle" style="paint-order:stroke;stroke:#12151F;stroke-width:5px">Relâche</text>`), poser(r, { chauffe }) { r.querySelector('.mach').style.transform = chauffe ? 'scaleX(-1)' : ''; r.querySelector('.t-g').textContent = chauffe ? '50 °C' : '5 °C'; r.querySelector('.t-d').textContent = chauffe ? '−10 °C' : '50 °C'; } };
SCENES.frigo = { svg: svg(`${MUR}${sol(262, '#39445F')}<path d="M-900 262H1260" stroke="#5C667E" stroke-width="4"/><rect x="120" y="26" width="104" height="236" rx="10" fill="#E9ECF3"/><rect x="130" y="36" width="84" height="216" rx="5" fill="#DCEBF5"/><path d="M130 90H214M130 144H214M130 198H214" stroke="#8C95AB" stroke-width="4"/><rect x="140" y="62" width="16" height="26" rx="3" fill="#8FD6C1"/><circle cx="180" cy="80" r="8" fill="#FF8F6B"/><circle cx="196" cy="80" r="8" fill="#FF8F6B"/><rect x="146" y="120" width="40" height="22" rx="4" fill="#FFD277"/><rect x="150" y="170" width="18" height="26" rx="3" fill="#5FA8D3"/>
<path d="M120 26L44 48V282L120 262Z" fill="#C6CCDA"/><path d="M56 128v44" stroke="#8C95AB" stroke-width="6" stroke-linecap="round"/><path d="M224 60h14v150h-14M238 78h8M238 98h8M238 118h8M238 138h8M238 158h8M238 178h8M238 198h8" stroke="#5C667E" stroke-width="5" fill="none"/><g class="cache chaleur-f"><path d="M262 84q12-10 24 0t24 0M262 124q12-10 24 0t24 0t24 0M262 164q12-10 24 0t24 0" stroke="#FF6B3D" stroke-width="6" stroke-linecap="round" fill="none"/></g><path d="M100 90l-22 8M100 140H74M100 190l-22-8" stroke="#5FA8D3" stroke-width="5" stroke-linecap="round"/>`), poser(r, { chaud }) { mettre(r, '.chaleur-f', 'cache', !chaud); } };

LECONS.clim = {
  titre: 'Ta clim ne fabrique pas de froid', objet: 'Vide une pièce de sa chaleur, à la pompe.',
  accroche: 'Ta clim ne fabrique pas de froid. Alors, que fait-elle ?',
  sais: 'Une clim ne fabrique pas de froid. Elle déplace la chaleur.',
  soir: 'Il fait très chaud. Tu laisses le frigo ouvert pour rafraîchir la cuisine. Elle se refroidit, ou elle se réchauffe ?',
  rappel: null,
  ecrans: [
    { scene: 'clim', pose: { v: .5 }, titre: 'Il fait 30 °C dedans, 35 °C dehors. Comment ta clim rafraîchit-elle la pièce ?', choix: [
      ['Elle ajoute du froid', 'non', '', 'Le froid ne s’ajoute pas. Avoir froid, c’est avoir moins de chaleur. Les points orange, c’est elle.'],
      ['Elle souffle fort, comme un ventilateur', 'non', '', 'Un ventilateur rafraîchit ta peau, pas la pièce. Les points orange, c’est la chaleur.'],
      ['Elle met la chaleur dehors', 'ok', 'Bien vu.', 'Même s’il fait déjà plus chaud dehors. Les points orange, c’est la chaleur.'],
      ['Je ne sais pas', '', 'Tu vas le faire toi-même.', 'Les points orange, c’est la chaleur.']], bouton: 'Prendre la pompe' },
    { scene: 'clim', pose: { v: .5 }, titre: 'Fais descendre la pièce à 24 °C.', texte: 'Glisse à fond à gauche, puis à fond à droite.', jeu: 'pomper' },
    { scene: 'cycle', pose: {}, titre: 'Relâcher refroidit, comprimer chauffe.', texte: 'Une bombe de déodorant se refroidit en se vidant. Une pompe à vélo chauffe quand tu gonfles. Dans la clim, un <b>fluide</b> fait les deux, en boucle : relâché, il bout et prend la chaleur ; comprimé, il la rend.', bouton: 'Je vérifie' },
    { scene: 'frigo', pose: {}, apres: { chaud: 1 }, titre: 'Un frigo marche pareil. Il fait très chaud : tu le laisses ouvert. Le soir, la cuisine est…', regle: 'Un frigo déplace la chaleur, et son moteur en ajoute.', choix: [
      ['Plus fraîche', 'non', 'Devant la porte, oui. La cuisine, non.', 'Il prend la chaleur à l’intérieur. Où la met-il ?'],
      ['Plus chaude', 'ok', 'Exact.', 'Ce qu’il prend devant, il le rejette derrière, dans la même cuisine. Et son moteur chauffe en plus.'],
      ['Pareille', 'non', 'Presque, mais non.', 'Son moteur, lui aussi, fait de la chaleur.']] },
    { scene: 'cycle', pose: { chauffe: 1 }, titre: 'Dehors, il fait 0 °C. La même machine peut-elle y prendre de la chaleur pour chauffer la maison ?', regle: 'La chaleur va vers le plus froid : il suffit que le fluide soit plus froid que l’air.', choix: [
      ['Non, dehors il fait froid', 'non', 'On pourrait le croire.', 'Mais si le fluide est à −10 °C, l’air à 0 °C est plus chaud que lui.'],
      ['Oui', 'ok', 'Exact.', 'Il suffit que le fluide soit encore plus froid que l’air. Ça s’appelle une <b>pompe à chaleur</b>.']] },
    { scene: 'cycle', pose: {}, titre: 'La clim ne refroidit plus : il manque du fluide. Que fais-tu ?', regle: 'Ce fluide est sous pression, et il gèle la peau.', choix: [
      ['J’achète une recharge et je la remplis', 'danger', 'Danger : ce fluide est sous pression.', 'Il gèle la peau, et certains prennent feu.'],
      ['J’appelle un professionnel certifié', 'ok', 'C’est son métier.', 'S’il en manque, c’est qu’il fuit : on répare avant de remplir. En France, seul un professionnel certifié a le droit de toucher à ce fluide.'],
      ['J’ouvre les tuyaux pour chercher la fuite', 'danger', 'Danger : le fluide sortirait d’un coup.', 'Il est sous pression : il gèle la peau. Et il abîme le climat.']] }]
};
// L'avis demandé à la fin de la leçon d'essai, gardé dans le bilan que la personne copie.
const MONDES = ['Froid et clim', 'Robots et automates', 'Air comprimé et eau', 'Mécanique', 'Rester sur l’électricité'];
function avisHtml() { return `<section class="suite" id="avis"><h2>${etat.avis ? 'C’est noté.' : 'Cette leçon sort de l’électricité. Tu en voudrais d’autres ?'}</h2>${etat.avis ? `<p>Ton choix : ${etat.avis}. Il est dans ton bilan, sur l’accueil.</p>` : `<div class="choix">${MONDES.map((m, i) => `<button class="rep" data-avis="${i}">${m}</button>`).join('')}</div>`}</section>`; }
function brancherAvis(r) { r.querySelectorAll('[data-avis]').forEach(b => { b.onclick = () => { etat.avis = MONDES[b.dataset.avis]; garder(); son('juste'); $('#avis').outerHTML = nb(avisHtml()); viser($('#avis h2')); }; }); }
