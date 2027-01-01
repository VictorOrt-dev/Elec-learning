// Quartier 6, « L'usine » : dessins, jeux et textes. En relecture : aucun professionnel ne l'a encore relu.
// Ordre : l'automate (lire, décider, agir), l'arrêt d'urgence (la panne arrête aussi), le rideau (freiner prend du temps), les cadenas, puis l'enquête.
const USINE = ['tapis', 'rouge', 'rideau', 'cadenas', 'arretee'];
const EQUIPE = { I: ['Inès', '#FF8F6B'], M: ['Marc', '#5FA8D3'], S: ['Sam', '#8FD6C1'] };
const serrure = (x, y, k, s = 1) => `<g class="cad cad-${k}" transform="translate(${x} ${y}) scale(${s})"><path d="M-7-8V-16A7 7 0 0 1 7-16V-8" fill="none" stroke="#C6CCDA" stroke-width="4"/><rect x="-12" y="-9" width="24" height="21" rx="4" fill="${EQUIPE[k][1]}"/><text x="0" y="7" text-anchor="middle" style="font:700 14px Space Grotesk,sans-serif;fill:#14171F">${k}</text></g>`;
const boiteCarton = (g, k = 1) => `<g transform="scale(${k})"><rect x="-20" y="${g ? -74 : -34}" width="40" height="${g ? 74 : 34}" rx="3" fill="${g ? '#D0A878' : '#E3C49A'}"/><path d="M-20 ${g ? -56 : -22}H20" stroke="#A9834F" stroke-width="5"/></g>`;
SCENES.usine = { h: 250, svg: svg(`${FOND}${etoiles}${sol(222, '#1B2030')}<path d="M-900 222H1260" stroke="#465069" stroke-width="4"/>
<path d="M296 60V4H322V60" fill="#39445F"/><path d="M12 222V64L68 34V64L124 34V64L180 34V64L236 34V64L292 34V64H348V222Z" fill="#343C58"/><path d="M22 214V74H338V214Z" fill="#1B2030"/>
<g id="m-cadenas"><circle class="halo" cx="60" cy="118" r="52" fill="url(#g-halo)"/><rect x="36" y="82" width="48" height="42" rx="5" fill="#8C95AB"/><circle cx="60" cy="103" r="13" fill="#39445F"/><path d="M60 92V114" stroke="#FF6B61" stroke-width="7" stroke-linecap="round"/><g class="va" style="--va:translateY(0)">${['I', 'M', 'S'].map((k, i) => `<g opacity=".32">${serrure(42 + i * 18, 144, k, .68)}</g>`).join('')}</g><g class="lum">${['I', 'M', 'S'].map((k, i) => serrure(42 + i * 18, 144, k, .68)).join('')}</g></g>
<g id="m-rouge"><circle class="halo" cx="148" cy="112" r="52" fill="url(#g-halo)"/><rect x="126" y="90" width="44" height="44" rx="6" fill="#7A6855"/><rect class="lum" x="126" y="90" width="44" height="44" rx="6" fill="#FFB020"/><circle cx="148" cy="112" r="15" fill="#5A2B30"/><circle class="lum" cx="148" cy="112" r="15" fill="#FF6B61"/><path d="M148 134V214" stroke="#465069" stroke-width="5"/></g>
<g id="m-arretee"><circle class="halo" cx="272" cy="106" r="62" fill="url(#g-halo)"/><rect x="214" y="82" width="108" height="52" rx="6" fill="#465069"/><rect x="220" y="88" width="96" height="40" rx="3" fill="#0E1118"/><g class="lum">${[0, 1, 2, 3].map(i => `<circle cx="${234 + i * 22}" cy="100" r="6.5" fill="${i === 2 ? '#FF6B61' : '#34C76F'}"/>`).join('')}<path d="M228 118H262M270 118H290M298 118H308" stroke="#8FD6C1" stroke-width="4" stroke-linecap="round"/></g></g>
<g id="m-tapis"><circle class="halo" cx="100" cy="180" r="60" fill="url(#g-halo)"/><path d="M40 200V214M188 200V214" stroke="#5C667E" stroke-width="7"/><rect x="28" y="190" width="172" height="13" rx="6.5" fill="#5C667E"/><path class="tapis" d="M34 196H194" stroke="#1B2030" stroke-width="3" stroke-dasharray="5 5"/><g opacity=".45"><g transform="translate(58 190)">${boiteCarton(0, .62)}</g><g transform="translate(152 190)">${boiteCarton(0, .62)}</g></g><g class="lum"><g transform="translate(58 190)">${boiteCarton(0, .62)}</g><g transform="translate(104 190)">${boiteCarton(1, .56)}</g><g transform="translate(152 190)">${boiteCarton(0, .62)}</g></g></g>
<g id="m-rideau"><circle class="halo" cx="272" cy="182" r="56" fill="url(#g-halo)"/><path d="M224 214V150H272V162H238V214Z" fill="#8C95AB"/><g class="va" style="--va:translateY(12px)"><rect x="244" y="160" width="26" height="16" rx="2" fill="#C6CCDA"/><path d="M257 146V162" stroke="#C6CCDA" stroke-width="7"/></g><rect x="240" y="200" width="36" height="14" fill="#5C667E"/><path d="M308 146V214" stroke="#E9ECF3" stroke-width="7" stroke-linecap="round"/><g class="lum">${[154, 166, 178, 190, 202].map(y => `<circle cx="308" cy="${y}" r="3.6" fill="#FF6B61"/>`).join('')}</g></g>`, 250), poser: heros(USINE) };

/* ---------- 1. Le tri ---------- */
const OEIL = 118, BRAS = 250, VITESSE = 132; // l'œil est 1 seconde avant le bras
SCENES.tri = { svg: svg(`${MUR}${sol(262, '#39445F')}<path d="M-900 262H1260" stroke="#5C667E" stroke-width="4"/><path d="M${BRAS - 34} 214L${BRAS - 26} 296H${BRAS + 26}L${BRAS + 34} 214Z" fill="#4E8F78"/><text class="t" x="${BRAS}" y="288" text-anchor="middle">Grandes</text>
<rect x="-900" y="196" width="2160" height="18" fill="#5C667E"/><path class="tapis roule" d="M-900 205H1260" stroke="#283046" stroke-width="5" stroke-dasharray="7 7" style="animation-duration:.5s;animation-direction:reverse"/><g class="bras"><rect x="${BRAS - 12}" y="6" width="24" height="60" rx="4" fill="#FFB020"/><g class="tige"><rect x="${BRAS - 5}" y="20" width="10" height="76" fill="#C6CCDA"/><rect x="${BRAS - 22}" y="92" width="44" height="14" rx="4" fill="#E9ECF3"/></g></g>
${[0, 1, 2, 3, 4].map(i => `<g class="bo${i}"><g class="petite-b">${boiteCarton(0)}</g><g class="grande-b">${boiteCarton(1)}</g></g>`).join('')}
<g class="balance"><rect x="${BRAS - 34}" y="192" width="68" height="7" rx="3" fill="#FFB020"/></g><path d="M${OEIL - 34} 262V104" stroke="#8C95AB" stroke-width="7"/><g class="yeux">${[['haut', 134], ['bas', 180]].map(([k, y]) => `<g class="oeil-${k}"><path d="M${OEIL - 34} ${y}H${OEIL}" stroke="#8C95AB" stroke-width="6"/><circle cx="${OEIL}" cy="${y}" r="11" fill="#12151F" stroke="#E9ECF3" stroke-width="3"/><circle class="iris" cx="${OEIL}" cy="${y}" r="5" fill="#5C667E"/></g>`).join('')}</g><g class="legende"><text class="t" x="${OEIL - 42}" y="138" text-anchor="end">Œil du haut</text><text class="t" x="${OEIL - 42}" y="184" text-anchor="end">Œil du bas</text></g>`),
  poser(r, { boites = [], bas, haut, pousse = 0, yeux = 1, balance, arret }) {
    r.querySelector('.balance').style.display = balance ? '' : 'none'; r.querySelector('.tapis').classList.toggle('roule', !arret);
    for (let i = 0; i < 5; i++) { const g = r.querySelector('.bo' + i), b = boites[i]; g.style.display = b ? '' : 'none'; if (!b) continue;
      g.setAttribute('transform', `translate(${b.x} ${196 + (b.p ?? 0) * 96})`); g.style.opacity = 1 - Math.max(0, (b.p ?? 0) - .55) * 2.2; g.querySelector('.petite-b').style.display = b.g ? 'none' : ''; g.querySelector('.grande-b').style.display = b.g ? '' : 'none'; }
    r.querySelector('.yeux').style.display = yeux ? '' : 'none'; r.querySelector('.legende').style.display = yeux && boites.every(b => b.x > 96) ? '' : 'none'; r.querySelector('.tige').style.transform = `translateY(${pousse * 46}px)`;
    r.querySelector('.oeil-bas .iris').style.fill = bas ? '#FFB020' : ''; r.querySelector('.oeil-haut .iris').style.fill = haut ? '#FFB020' : '';
  } };
// Ce que fait la chaîne pendant dt secondes. Rend null, ou : 'petite' (poussée à tort), 'tot', 'tard' (poussé dans le vide), 'fini'.
const departTri = (suite, ecart = 172, x0 = 40) => ({ t: 0, boites: suite.map((g, i) => ({ g, x: x0 - i * ecart, p: 0 })), ordres: [], pousse: 0 });
const devant = b => !b.p && Math.abs(b.x - OEIL) < 20;
function pasTri(e, { oeil, delai }, dt) {
  e.t += dt; let f = null;
  for (const b of e.boites) { const avant = b.x; b.x += b.p ? 0 : VITESSE * dt; if (b.p) b.p = Math.min(1, b.p + dt * 2.6); if (avant < OEIL && b.x >= OEIL && (oeil === 'bas' || b.g)) e.ordres.push(e.t + delai); }
  e.bas = e.boites.some(devant); e.haut = e.boites.some(b => b.g && devant(b)); e.pousse = Math.max(0, e.pousse - dt * 3);
  while (e.ordres.length && e.ordres[0] <= e.t) {
    e.ordres.shift(); e.pousse = 1; const b = e.boites.find(b => !b.p && Math.abs(b.x - BRAS) < 24);
    if (!b) f ??= delai ? 'tard' : 'tot'; else { b.p = .01; if (!b.g) f ??= 'petite'; }
  }
  return f ?? (e.boites.every(b => b.p === 1 || b.x > 400) ? 'fini' : null);
}
JEUX.trierMain = c => {
  const SUITE = [0, 1, 0, 1, 1, 0, 1, 0, 0, 1, 1, 0]; let e = null, k = 0, bien = 0, vus = 0, stop = null;
  const compter = ok => { vus++; if (ok) bien++; c.texte(`Bien rangées : ${bien} sur ${vus}.`); };
  const pousser = () => {
    if (!stop) return; e.pousse = 1; const b = e.boites.find(b => !b.p && Math.abs(b.x - BRAS) < 30);
    if (!b) return son('coupe'); b.p = .01; son(b.g ? 'juste' : 'faux'); compter(!!b.g); c.dire('', b.g ? 'Oui.' : 'Oups, une petite.', b.g ? '' : 'Elle devait passer.');
  };
  c.corps2('<button class="btn clair fixe" id="lancer">Lancer le tapis</button>'); c.poser({ yeux: 0, boites: [{ g: 0, x: 60 }, { g: 1, x: 150 }] });
  $('#lancer').onclick = () => {
    son('clic'); c.corps2('<button class="btn clair fixe" id="pousse">Pousser</button>'); $('#pousse').onclick = pousser; $('#pousse').focus({ preventScroll: true });
    e = { boites: [], pousse: 0 }; let attente = 0;
    stop = boucler(dt => {
      const vite = 105 + k * 21; attente -= vite * dt; e.pousse = Math.max(0, e.pousse - dt * 4);
      if (attente <= 0 && k < SUITE.length) { e.boites.push({ g: SUITE[k], x: -30, p: 0 }); k++; attente = 118; }
      for (const b of e.boites) { if (b.p) b.p = Math.min(1, b.p + dt * 3); else { b.x += vite * dt; if (b.x > BRAS + 34 && !b.passe) { b.passe = 1; compter(!b.g); if (b.g) c.dire('', 'Une grande est passée.', ''); } } }
      e.boites = e.boites.filter(b => b.p < 1 && b.x < 400).slice(-5); c.poser({ ...e, yeux: 0 });
      if (k === SUITE.length && !e.boites.length) { stop(); stop = null; c.corps2(''); son('juste'); c.fini('juste', `${bien} sur ${SUITE.length}.`, bien === SUITE.length ? 'Sans une faute ! Mais une vraie chaîne en trie des milliers par heure, toute la nuit, et sans cligner des yeux.' : 'Et ça accélérait. Une vraie chaîne en trie des milliers par heure, toute la nuit.', 'Le faire faire à une machine'); }
    });
  };
};
JEUX.programmerTri = c => {
  let oeil = null, delai = null, stop = null;
  const phrase = () => `Si l’œil du ${oeil ?? '…'} voit une boîte, pousse ${delai === null ? '…' : delai ? `${delai} seconde${delai > 1 ? 's' : ''} après` : 'tout de suite'}${delai === null ? '' : '.'}`;
  const RATES = { petite: ['Une petite est tombée avec les grandes.', 'L’œil du bas voit toutes les boîtes. Lequel ne voit que les grandes ?'], tot: ['Trop tôt : il pousse dans le vide.', 'L’œil est avant le bras. La boîte n’est pas encore arrivée.'], tard: ['Trop tard : elle est déjà passée.', 'La boîte met une seconde pour aller de l’œil au bras.'] };
  const ecrire = () => {
    c.titrer('Écris le programme du bras.', 'Seules les grandes boîtes doivent tomber dans le bac.'); c.dire(); c.poser({ boites: [{ g: 1, x: OEIL }], bas: 1, haut: 1 }); c.panneau.style.display = '';
    c.corps2('<p class="regle" id="phrase"></p><div class="deux nuit serre"><button class="puce" data-o="haut"><b>Œil du haut</b></button><button class="puce" data-o="bas"><b>Œil du bas</b></button></div><div class="puces"><button class="puce" data-d="0"><b>Tout de suite</b></button><button class="puce" data-d="1"><b>1 seconde après</b></button><button class="puce" data-d="2"><b>2 secondes après</b></button></div><button class="btn clair" id="lancer" disabled>Lancer le tri</button>');
    const maj = () => { c.panneau.querySelectorAll('.puce').forEach(b => b.setAttribute('aria-pressed', b.dataset.o ? b.dataset.o === oeil : +b.dataset.d === delai && delai !== null)); $('#lancer').disabled = !oeil || delai === null; $('#phrase').textContent = nb(phrase()); };
    c.panneau.querySelectorAll('.puce').forEach(b => { b.onclick = () => { son('clic'); if (b.dataset.o) oeil = b.dataset.o; else delai = +b.dataset.d; maj(); }; }); $('#lancer').onclick = lancer; maj();
  };
  const lancer = () => {
    son('clic'); c.panneau.style.display = 'none'; c.dire(); c.titrer('Regarde-le faire.', phrase()); const e = departTri([0, 1, 0, 1]);
    stop = boucler(dt => {
      const avant = e.pousse, f = pasTri(e, { oeil, delai }, dt); if (e.pousse > avant) son('coupe'); c.poser(e); if (!f) return;
      if (f === 'fini') { stop(); lueur(); son('fete'); return c.fini('juste', 'Le bras trie tout seul.', 'L’œil du haut ne voit que les grandes, et le bras attend qu’elles arrivent. <b>Lire, décider, agir au bon moment.</b>'); }
      stop(); son('faux'); c.dire('non', ...RATES[f], ['Changer le programme', () => { son('clic'); ecrire(); }], true);
    });
  };
  ecrire();
};

/* ---------- 2. Le gros bouton rouge ---------- */
// A : appuyer ferme le circuit, et envoie l'ordre d'arrêt. B : appuyer ouvre le circuit, et le courant qui manque arrête la machine.
const tourneEncore = (mode, appuie, arrache) => mode === 'A' ? !(appuie && !arrache) : !appuie && !arrache;
const passeRouge = (mode, appuie, arrache) => !arrache && (mode === 'A' ? !!appuie : !appuie);
SCENES.rouge = { svg: svg(`${MUR}${sol(262, '#39445F')}<path d="M-900 262H1260" stroke="#5C667E" stroke-width="4"/>
<path class="fil" d="M118 50H296V104M296 176V226H232M196 226H140V72"/><path class="fil bout" d="M232 226l-10 13M196 226l8 15"/><path class="fil entier" d="M232 226H196"/><path class="flux" d="M118 50H296V226H140V72"/>
<rect x="28" y="28" width="124" height="46" rx="8" fill="#8C95AB"/><rect x="34" y="34" width="112" height="34" rx="4" fill="#12151F"/><circle class="tem" cx="52" cy="51" r="8"/><text class="t dit" x="68" y="56"></text>
<path d="M38 262V238H118V262Z" fill="#5C667E"/><path d="M30 150H126L112 238H44Z" fill="#C6CCDA"/><path d="M30 150H126" stroke="#E9ECF3" stroke-width="8" stroke-linecap="round"/><path d="M78 92V150" stroke="#8C95AB" stroke-width="12"/><rect x="56" y="80" width="44" height="26" rx="6" fill="#8C95AB"/><g transform="translate(78 194)"><g class="pales2"><path d="M0-30V30M-30 0H30" stroke="#5C667E" stroke-width="9" stroke-linecap="round"/><circle r="8" fill="#39445F"/></g></g>
<rect x="258" y="102" width="76" height="76" rx="10" fill="#FFB020"/><circle cx="296" cy="140" r="30" fill="#7E1E1E"/><g class="champi"><circle cx="296" cy="140" r="26" fill="#E0342F"/><path d="M280 128a20 20 0 0 1 22-7" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" opacity=".6"/></g>
<g class="chariot"><path d="M0-10V-52H34L46-26H58V-10Z" fill="#FF8F6B"/><path d="M8-46H29L38-28H8Z" fill="#12151F"/><path d="M-6-60V-8H-34" stroke="#C6CCDA" stroke-width="6" fill="none"/><circle cx="10" cy="-8" r="9" fill="#14171F" stroke="#8C95AB" stroke-width="3"/><circle cx="46" cy="-8" r="9" fill="#14171F" stroke="#8C95AB" stroke-width="3"/></g>`),
  poser(r, { mode = 'B', appuie, arrache, chariot = 420, muet }) {
    const marche = tourneEncore(mode, appuie, arrache), passe = passeRouge(mode, appuie, arrache);
    r.querySelector('.flux').style.opacity = passe && !muet ? 1 : 0; r.querySelector('.bout').style.display = arrache ? '' : 'none'; r.querySelector('.entier').style.display = arrache ? 'none' : ''; r.querySelector('.champi').style.transform = appuie ? 'translateY(5px)' : ''; r.querySelector('.champi').style.opacity = appuie ? .75 : 1;
    r.querySelector('.pales2').classList.toggle('tourne', marche); r.querySelector('.tem').style.fill = marche ? '#34C76F' : '#FF6B61'; r.querySelector('.dit').textContent = marche ? 'Marche' : 'Arrêt'; r.querySelector('.chariot').setAttribute('transform', `translate(${chariot} 262)`);
  } };
JEUX.cabler = c => {
  const vus = new Set(); let mode = null;
  const NOM = { A: 'Appuyer fait passer le courant', B: 'Appuyer coupe le courant' };
  const choisir = () => {
    c.titrer('Comment brancher le bouton rouge ?', vus.size ? 'Essaie l’autre branchement.' : 'À l’écran, on peut tout essayer. Choisis un branchement.'); c.dire(); c.poser({ mode: vus.has('B') ? 'A' : 'B', muet: !vus.size });
    c.corps2(`<div class="choix">${['A', 'B'].map(m => `<button class="rep" data-m="${m}" ${vus.has(m) ? 'disabled' : ''}><span>${NOM[m]}, et la machine s’arrête.</span></button>`).join('')}</div>`);
    c.panneau.querySelectorAll('.rep').forEach(b => { b.onclick = () => { son('clic'); mode = b.dataset.m; essayer(); }; });
  };
  const bouton = (t, f) => { c.corps2(`<button class="btn clair" id="agir">${t}</button>`); $('#agir').onclick = f; $('#agir').focus({ preventScroll: true }); };
  const essayer = () => {
    c.titrer(NOM[mode] + '.', 'La machine tourne. Essaie ton bouton.'); c.dire(); c.poser({ mode });
    bouton('Appuyer sur le bouton rouge', () => { son('coupe'); c.corps2(''); c.poser({ mode, appuie: 1 }); c.dire('juste', 'Arrêtée.', mode === 'A' ? 'Le courant passe, et l’ordre d’arrêt arrive à la machine.' : 'Le courant ne passe plus, et la machine s’arrête.', ['Et si un chariot arrache le fil ?', passage], true); });
  };
  const passage = () => {
    son('clic'); c.dire(); c.titrer('Un chariot passe trop près.', 'Personne n’appuie sur le bouton.'); c.poser({ mode }); let x = 380;
    const stop = boucler(dt => {
      x -= dt * 150; const arrache = x < 200; c.poser({ mode, arrache, chariot: x }); if (x > 96 && !(arrache && REDUIT)) return; stop();
      if (mode === 'B') { son('juste'); vus.add('B'); return conclure('juste', 'Arrêtée toute seule.', 'Un fil arraché fait comme si on appuyait. C’est agaçant, mais personne n’est en danger, et tout le monde voit qu’il y a un problème.'); }
      c.dire('', 'La machine tourne toujours.', 'Le fil est arraché, et rien ne le montre. Deux jours plus tard, quelqu’un est en danger.'); bouton('Appuyer sur le bouton rouge', () => { son('danger'); vibrer([60, 40, 120]); c.corps2(''); c.poser({ mode, arrache: 1, appuie: 1, chariot: 420 }); vus.add('A'); conclure('montre', 'La machine ne s’arrête pas !', 'Le bouton ne marchait plus depuis deux jours, et personne ne le savait.'); });
    });
  };
  const conclure = (g, v, t) => vus.size < 2 ? c.dire(g, v, t, ['Essayer l’autre branchement', () => { son('clic'); choisir(); }], true) : c.fini(g, v, t + (mode === 'A' ? ' <b>L’autre branchement, lui, aurait arrêté la machine tout de suite.</b>' : ' <b>C’est ce branchement qu’on choisit.</b>'));
  choisir();
};

/* ---------- 3. Le rideau de lumière ---------- */
const FREINE = .15, MAIN = 200, CM = 2.2, BORD = 146, LENT = 6; // la presse met 0,15 s à s'arrêter ; une main avance de 200 cm par seconde ; l'écran va 6 fois plus lentement
const verdictRideau = cm => cm / MAIN < FREINE ? 'pres' : cm > 45 ? 'loin' : 'bon';
SCENES.presse = { svg: svg(`${MUR}${sol(262, '#39445F')}<path d="M-900 262H1260" stroke="#5C667E" stroke-width="4"/><path d="M18 262V24H${BORD}V66H58V262Z" fill="#8C95AB"/><path d="M30 262V36H${BORD - 8}" fill="none" stroke="#C6CCDA" stroke-width="3" opacity=".6"/><rect x="58" y="214" width="${BORD - 58}" height="48" fill="#5C667E"/><g class="plateau"><rect x="92" y="60" width="20" height="60" fill="#C6CCDA"/><rect x="66" y="116" width="${BORD - 72}" height="26" rx="4" fill="#E9ECF3"/><path d="M72 142H${BORD - 12}" stroke="#FF6B61" stroke-width="4"/></g>
<g class="outil" transform="translate(64 205) rotate(-8)"><path d="M6 0H30" stroke="#FFD277" stroke-width="6" stroke-linecap="round"/><path d="M4-7a8 8 0 1 0 0 14" fill="none" stroke="#FFD277" stroke-width="5" stroke-linecap="round"/></g><g class="cale"><rect x="96" y="148" width="26" height="66" rx="3" fill="#FFB020"/><path d="M98 168L120 154M98 188L120 174M98 208L120 194" stroke="#12151F" stroke-width="5"/></g><g class="gant"><path d="M44 0H420" stroke="#A9834F" stroke-width="10" stroke-linecap="round"/><path d="M50-17H18Q14-17 14-13H4a6 6 0 0 0 0 9H0a6 6 0 0 0 0 9H3a6 6 0 0 0 2 9H12Q14 17 20 17H50Z" fill="#8FD6C1" stroke="#3B7A64" stroke-width="2"/><path d="M20-17l-7-12a6 6 0 0 1 10-5l12 17Z" fill="#8FD6C1" stroke="#3B7A64" stroke-width="2"/><path d="M50-19V19" stroke="#E9ECF3" stroke-width="9"/></g><g class="choc" stroke="#FF6B61" stroke-width="5" stroke-linecap="round"><path d="M${BORD + 14} 176l14-10M${BORD + 18} 196h18M${BORD + 14} 214l14 10"/></g>
<g class="rid"><path d="M0 78V262" stroke="#E9ECF3" stroke-width="10" stroke-linecap="round"/>${Array.from({ length: 9 }, (_, i) => `<circle class="ray" cx="0" cy="${90 + i * 19}" r="4.5"/>`).join('')}</g>
<g class="cote"><path class="regle2" stroke="#FFC24D" stroke-width="3" fill="none"/><rect class="etiq" y="272" width="60" height="22" rx="6" fill="#12151F"/><text class="t cm" y="288" text-anchor="middle"></text></g>`),
  poser(r, { cm = 10, x = 330, plat = 0, vu, ecrase, cale, outil, gant = 1, mesure = 1, rideau = 1 }) {
    r.querySelector('.cale').style.display = cale ? '' : 'none'; r.querySelector('.outil').style.display = outil ? '' : 'none';
    const X = BORD + cm * CM; r.querySelector('.rid').setAttribute('transform', `translate(${X} 0)`); r.querySelector('.rid').style.display = rideau ? '' : 'none'; r.querySelector('.plateau').style.transform = `translateY(${plat * (ecrase ? 52 : 70)}px)`; r.querySelectorAll('.ray').forEach(e => { e.style.fill = vu ? '#5C667E' : '#FF6B61'; });
    r.querySelector('.gant').style.display = gant ? '' : 'none'; r.querySelector('.gant').setAttribute('transform', `translate(${x} 196)${ecrase ? ' scale(1.1 .45)' : ''}`); r.querySelector('.choc').style.display = ecrase ? '' : 'none';
    r.querySelector('.cote').style.display = mesure && rideau ? '' : 'none'; r.querySelector('.regle2').setAttribute('d', `M${BORD} 262V270H${X}V262`); const m = Math.max((BORD + X) / 2, BORD + 8); r.querySelector('.etiq').setAttribute('x', m - 30); r.querySelector('.cm').setAttribute('x', m); r.querySelector('.cm').textContent = `${cm} cm`;
  } };
// Une descente du gant, vue 6 fois plus lentement. Rend l'état de la presse quand le gant arrive : écrasé ou sauvé.
const departGant = cm => ({ t: 0, x: 330, cm, vuA: null, phase: 0 });
function pasGant(e, dt) {
  const v = MAIN * CM / LENT, pres = verdictRideau(e.cm) === 'pres'; e.t += dt; e.x = Math.max(e.x - v * dt, pres ? 0 : BORD + 2); if (e.vuA === null && e.x <= BORD + e.cm * CM) e.vuA = e.t;
  const arretee = !pres && e.vuA !== null && e.t >= e.vuA + FREINE * LENT; if (!arretee) e.phase += dt * 5; e.plat = .5 - .5 * Math.cos(e.phase); e.vu = e.vuA !== null;
  return pres ? (e.x <= BORD - 12 ? 'ecrase' : null) : arretee && e.x === BORD + 2 ? 'sauve' : null;
}
JEUX.placerRideau = c => {
  let cm = 10;
  const regler = () => {
    c.titrer('À quelle distance placer le rideau ?', 'On essaie avec un gant bourré de mousse. Au ralenti.'); c.dire(); c.poser({ cm }); c.panneau.style.display = '';
    c.corps2(`<label class="regle" for="dist">Distance du rideau à la presse</label><input type="range" id="dist" min="5" max="80" step="5" value="${cm}"><button class="btn clair" id="lancer">Envoyer le gant</button>`);
    const d = $('#dist'), maj = () => { cm = +d.value; d.setAttribute('aria-valuetext', `${cm} centimètres`); c.poser({ cm }); }; d.oninput = maj; maj(); $('#lancer').onclick = lancer;
  };
  const lancer = () => {
    son('clic'); c.panneau.style.display = 'none'; c.dire(); const e = departGant(cm); let bip = 0;
    const stop = boucler(dt => {
      const f = pasGant(e, dt); if (e.vu && !bip) { bip = 1; son('tic'); } c.poser(f === 'ecrase' ? { ...e, plat: 1, ecrase: 1, x: BORD - 22 } : e); if (!f) return; stop();
      if (f === 'ecrase') { son('danger'); vibrer([60, 40, 120]); return c.dire('non', 'Trop près.', 'Le rideau a bien vu le gant. Mais la presse met un instant à s’arrêter, et le gant est arrivé avant.', ['Changer la distance', () => { son('clic'); regler(); }], true); }
      if (verdictRideau(cm) === 'loin') { son('faux'); return c.dire('non', 'Trop loin.', 'Le gant est sauvé. Mais quelqu’un tiendrait debout entre le rideau et la presse, et là, plus rien ne le verrait.', ['Changer la distance', () => { son('clic'); regler(); }], true); }
      lueur(); son('fete'); c.fini('juste', 'Sauvé.', `La presse met 15 centièmes de seconde à s’arrêter : un clignement d’œil. Pendant ce temps, une main avance de 30 centimètres. <b>${cm === 30 ? 'Tout juste, sans aucune marge : en vrai, on en ajoute.' : 'Et tu as gardé un peu de marge.'}</b>`);
    });
  };
  regler();
};

/* ---------- 4. Les cadenas ---------- */
SCENES.consigne = { svg: svg(`${MUR}${sol(258, '#39445F')}<path d="M-900 258H1260" stroke="#5C667E" stroke-width="4"/><path d="M76 40V-400" stroke="#2B344D" stroke-width="12"/><rect x="24" y="40" width="104" height="104" rx="10" fill="#FFB020"/><circle cx="76" cy="92" r="36" fill="#14171F"/><g class="poignee"><rect x="66" y="50" width="20" height="84" rx="8" fill="#E0342F"/><path d="M76 58V72" stroke="#fff" stroke-width="5" stroke-linecap="round"/></g><rect class="fond-mot" x="34" y="152" width="84" height="26" rx="6" fill="#12151F"/><text class="t mot2" x="76" y="170" text-anchor="middle"></text><g class="trois">${['I', 'M', 'S'].map((k, i) => serrure(44 + i * 32, 212, k, 1.1)).join('')}</g>
<rect x="156" y="52" width="190" height="206" rx="12" fill="#8C95AB"/><rect class="dedans" x="170" y="92" width="162" height="152" rx="6" fill="#1B2030"/><rect class="porte" x="170" y="92" width="162" height="152" rx="6" fill="#5C667E"/><rect x="176" y="60" width="150" height="24" rx="5" fill="#465069"/><circle class="tem" cx="190" cy="72" r="7"/><text class="t dit" x="204" y="77"></text><g transform="translate(251 134)"><g class="pales2"><path d="M0-34V34M-34 0H34" stroke="#C6CCDA" stroke-width="10" stroke-linecap="round"/><circle r="10" fill="#8C95AB"/></g></g>
${Object.entries(EQUIPE).map(([k, [, t]], i) => `<g class="in-${k}">${gens(204 + i * 47, 244, t, 1.5)}</g><g class="out-${k}">${gens(180 + i * 60, 296, t, 1.9)}<text x="${180 + i * 60}" y="290" text-anchor="middle" style="font:700 15px Space Grotesk,sans-serif;fill:#14171F">${k}</text></g>`).join('')}`),
  poser(r, { coupe, cad = [], dedans = [], dehors = [], tourne, ferme }) {
    r.querySelector('.poignee').style.transform = coupe ? 'rotate(90deg)' : ''; r.querySelector('.poignee').style.transformOrigin = '76px 92px'; r.querySelector('.mot2').textContent = coupe ? 'Coupé' : 'Marche';
    r.querySelector('.pales2').classList.toggle('tourne', !!tourne); r.querySelector('.pales2').style.display = ferme ? 'none' : ''; r.querySelector('.porte').style.display = ferme ? '' : 'none'; r.querySelector('.tem').style.fill = tourne ? '#34C76F' : '#FF6B61'; r.querySelector('.dit').textContent = tourne ? 'Elle tourne' : 'Arrêtée';
    for (const k in EQUIPE) { r.querySelector('.cad-' + k).style.display = cad.includes(k) ? '' : 'none'; r.querySelector('.in-' + k).style.display = dedans.includes(k) && !ferme ? '' : 'none'; r.querySelector('.out-' + k).style.display = dehors.includes(k) ? '' : 'none'; }
  } };
const TOUS3 = ['I', 'M', 'S'];
// Que se passe-t-il quand on tente ce geste ? Rend [genre, verdict, texte] et met l'état à jour. L'ordre sûr : couper, cadenas, essayer, entrer.
function gesteUsine(e, g) {
  if (g === 'couper') { if (e.coupe) return ['', 'C’est déjà coupé.', '']; e.coupe = 1; return ['juste', 'Coupée.', 'Elle s’arrête. Mais n’importe qui peut encore tourner la poignée.']; }
  if (g === 'cadenas') { if (!e.coupe) return ['non', 'Pas encore.', 'Le cadenas sert à garder la poignée sur « Coupé ». Et là, elle est sur « Marche ».']; if (e.cad) return ['', 'Les cadenas sont déjà posés.', '']; e.cad = 1; return ['juste', 'Verrouillée.', 'Chacun a posé le sien, et garde sa clé sur lui. Est-on sûr d’avoir coupé la bonne machine ?']; }
  if (g === 'essayer') { if (!e.coupe) return ['non', 'Elle tourne.', 'Rien n’est coupé pour l’instant.']; if (!e.cad) return ['', 'Elle ne démarre pas.', 'Mais n’importe qui peut encore remettre le courant, pendant que l’équipe est dedans.']; e.essai = 1; return ['juste', 'Elle ne démarre pas.', 'C’est bon signe, mais pas une preuve : une porte ouverte l’en empêcherait aussi. En vrai, on mesure ensuite.']; }
  if (!e.coupe) return ['danger', 'Stop ! Elle tourne encore.', 'Personne n’entre dans une machine en marche.'];
  if (!e.cad) { e.coupe = 0; return ['danger', 'Elle vient de redémarrer !', 'Un collègue a remis le courant et l’a relancée : il ne savait pas. Par chance, personne n’était encore entré.']; }
  if (!e.essai) return ['danger', 'Attends.', 'Et si on avait coupé la mauvaise machine ? On essaie de la démarrer avant d’entrer, jamais après.'];
  e.dedans = 1; return ['juste', 'C’est le bon ordre.', 'Couper, verrouiller, essayer, et entrer en dernier. En vrai, il y a encore des étapes avant d’entrer.'];
}
JEUX.consigner = c => {
  const e = {}, GESTES = [['entrer', 'Faire entrer l’équipe'], ['cadenas', 'Poser les 3 cadenas'], ['couper', 'Couper la machine'], ['essayer', 'Essayer de démarrer']];
  const maj = () => c.poser({ coupe: e.coupe, cad: e.cad ? TOUS3 : [], tourne: !e.coupe, dedans: e.dedans ? TOUS3 : [], dehors: e.dedans ? [] : TOUS3 });
  c.corps2(`<div class="deux nuit fixe">${GESTES.map(([g, t]) => `<button class="rep" data-g="${g}">${t}</button>`).join('')}</div>`); maj();
  c.panneau.querySelectorAll('.rep').forEach(b => { b.onclick = () => {
    const [g, v, t] = gesteUsine(e, b.dataset.g); maj(); son(g === 'juste' ? 'juste' : g === 'danger' ? 'danger' : g ? 'faux' : 'clic'); if (g === 'danger') vibrer([60, 40, 120]);
    if (!e.dedans) return c.dire(g, v, t); c.corps2(''); lueur(); c.fini(g, v, t);
  }; });
};

/* ---------- 5. Qui a arrêté la machine ? ---------- */
const VOYANTS = ['Porte', 'Bouton', 'Rideau', 'Bac'];
const CROYANCES = [['Fermée', 'Ouverte'], ['Libre', 'Appuyé'], ['Libre', 'Coupé'], ['Vide', 'Plein']];
SCENES.chaine = { svg: svg(`${MUR}${sol(176, '#39445F')}<path d="M-900 176H1260" stroke="#5C667E" stroke-width="4"/>
<path d="M14 176V44H86V176" fill="none" stroke="#FFB020" stroke-width="7"/><g class="porte-f"><rect x="18" y="48" width="64" height="126" fill="#FFB020" opacity=".16"/><path d="M34 48V174M50 48V174M66 48V174M18 90H82M18 132H82" stroke="#FFB020" stroke-width="3"/></g><g class="porte-o"><rect x="18" y="48" width="64" height="126" fill="#12151F"/><path d="M18 48L-14 66V186L18 174Z" fill="#FFB020" opacity=".35" stroke="#FFB020" stroke-width="4"/></g>
<path d="M112 176V112" stroke="#8C95AB" stroke-width="7"/><rect x="96" y="82" width="32" height="32" rx="6" fill="#FFB020"/><circle cx="112" cy="98" r="11" fill="#E0342F"/>
<path d="M144 72V176" stroke="#E9ECF3" stroke-width="8" stroke-linecap="round"/>${[84, 100, 116, 132, 148, 164].map(y => `<circle cx="144" cy="${y}" r="3.6" fill="#FF6B61"/>`).join('')}
<rect x="164" y="122" width="124" height="14" rx="7" fill="#5C667E"/><path class="tapis bande" d="M170 129H282" stroke="#1B2030" stroke-width="3" stroke-dasharray="5 5"/><path d="M180 136V176M272 136V176" stroke="#5C667E" stroke-width="6"/>${[186, 212, 238, 264].map(x => `<ellipse cx="${x}" cy="116" rx="10" ry="6" fill="#D0A878"/><path d="M${x - 5} 115h.1M${x} 113h.1M${x + 5} 116h.1" stroke="#7A5530" stroke-width="3" stroke-linecap="round"/>`).join('')}
<rect x="204" y="142" width="44" height="30" rx="6" fill="#8C95AB"/><path d="M212 149v16M220 149v16M228 149v16" stroke="#5C667E" stroke-width="3"/><circle class="axe" cx="248" cy="157" r="6" fill="#E9ECF3"/>
<path d="M300 136L306 174H346L352 136" fill="none" stroke="#C6CCDA" stroke-width="6" stroke-linejoin="round"/><path d="M326 40V74" stroke="#8C95AB" stroke-width="6"/><circle cx="326" cy="84" r="12" fill="#12151F" stroke="#E9ECF3" stroke-width="3"/><circle class="oeilbac" cx="326" cy="84" r="5"/><g class="miette"><ellipse cx="327" cy="86" rx="11" ry="8" fill="#D0A878"/><path d="M322 84h.1M328 88h.1M331 83h.1" stroke="#7A5530" stroke-width="3" stroke-linecap="round"/></g>
<rect x="8" y="192" width="344" height="102" rx="12" fill="#12151F" stroke="#5C667E" stroke-width="3"/><text class="t" x="22" y="212" style="fill:#C6CCDA">Ce que la machine croit</text>
${VOYANTS.map((n, i) => `<g class="v${i}"><circle cx="${44 + i * 62}" cy="232" r="13"/><path class="coche2" d="M${37 + i * 62} 232l5 6 9-11" fill="none" stroke="#14171F" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path class="croix2" d="M${38 + i * 62} 226l12 12m0-12l-12 12" stroke="#14171F" stroke-width="4" stroke-linecap="round"/><text class="t" x="${44 + i * 62}" y="263" text-anchor="middle">${n}</text><text class="t etat2" x="${44 + i * 62}" y="282" text-anchor="middle"></text></g>`).join('')}
<path d="M262 220V284" stroke="#465069" stroke-width="3"/><text class="t" x="306" y="236" text-anchor="middle">Son ordre</text><rect class="fond-ordre" x="272" y="246" width="68" height="28" rx="6"/><text class="t ordre" x="306" y="265" text-anchor="middle" style="fill:#14171F"></text>`),
  poser(r, { porte, miette, croit = [1, 1, 1, 1], roule }) {
    r.querySelector('.porte-o').style.display = porte ? '' : 'none'; r.querySelector('.porte-f').style.display = porte ? 'none' : ''; r.querySelector('.miette').style.display = miette ? '' : 'none'; r.querySelector('.oeilbac').style.fill = croit[3] ? '#34C76F' : '#FF6B61'; r.querySelector('.bande').classList.toggle('roule', !!roule);
    croit.forEach((ok, i) => { const g = r.querySelector('.v' + i); g.querySelector('circle').style.fill = ok ? '#34C76F' : '#FF6B61'; g.querySelector('.coche2').style.display = ok ? '' : 'none'; g.querySelector('.croix2').style.display = ok ? 'none' : ''; const t = g.querySelector('.etat2'); t.textContent = CROYANCES[i][ok ? 0 : 1]; t.style.fill = ok ? '#8FE0AE' : '#FFA29B'; });
    const go = croit.every(Boolean); r.querySelector('.ordre').textContent = go ? 'Marche' : 'Stop'; r.querySelector('.fond-ordre').style.fill = go ? '#34C76F' : '#FF6B61';
  } };
const ARRETS = [
  { pose: { porte: 1, croit: [0, 1, 1, 1] }, rep: 'raison', verdict: 'Oui, elle a raison.', pourquoi: 'La porte est ouverte, et elle le sait. Elle n’est pas en panne : elle fait son travail. Avant de refermer, on vérifie que personne n’est dedans.', aide: 'Compare la porte et son voyant.' },
  { pose: { miette: 1, croit: [1, 1, 1, 0] }, rep: 'trompe', verdict: 'Oui, elle se trompe.', pourquoi: 'Elle croit le bac plein, et il est vide. Une miette cache l’œil du capteur. Toute l’usine attend à cause d’un biscuit.', aide: 'Compare le bac et son voyant.' },
  { pose: {}, rep: 'suit', verdict: 'Oui, rien ne suit.', pourquoi: 'Elle a donné l’ordre, et le tapis ne bouge pas : il peut partir d’un coup. La panne est après elle : un disjoncteur, un relais, le moteur. C’est le travail de la maintenance.', aide: 'Regarde son ordre, puis le tapis.' }];
const REGARDER = { porte: ['La porte', p => p.porte ? 'Elle est grande ouverte.' : 'Elle est bien fermée.'], bouton: ['Le bouton rouge', () => 'Personne n’a appuyé.'], rideau: ['Le rideau', () => 'Rien ne le coupe.'], moteur: ['Le moteur', p => p.croit ? 'Il ne tourne pas. Il attend l’ordre.' : 'Il ne tourne pas. Pourtant, l’ordre est « Marche ».'], bac: ['Le bac', p => p.miette ? 'Il est vide. Mais une miette de biscuit, collée juste au-dessus, cache l’œil.' : 'Il est vide, il y a de la place.'] };
JEUX.enqueterUsine = c => {
  let i = 0;
  const cas = () => {
    const q = ARRETS[i]; c.titrer(`Arrêt n° ${i + 1}. Où est le problème ?`, 'Compare ce qu’elle croit et ce qui est vrai.'); c.dire(); c.poser(q.pose);
    c.points([['porte', 50, 110, 'La porte'], ['bouton', 108, 98, 'Le bouton rouge'], ['rideau', 160, 66, 'Le rideau'], ['moteur', 226, 157, 'Le moteur'], ['bac', 326, 112, 'Le bac']], (id, b) => { b.classList.add('vu'); son('clic'); c.dire('', REGARDER[id][0], REGARDER[id][1](q.pose)); });
    c.corps2(`<div class="deux trois nuit fixe">${[['raison', 'Elle a raison de s’arrêter'], ['trompe', 'Un capteur la trompe'], ['suit', 'Rien ne suit son ordre']].map(([k, t]) => `<button class="rep" data-k="${k}">${t}</button>`).join('')}</div>`);
    c.panneau.querySelectorAll('.rep').forEach(b => { b.onclick = () => {
      if (b.dataset.k !== q.rep) { son('faux'); b.disabled = true; b.classList.add('ecarte'); return c.dire('non', 'Pas cette fois.', q.aide); }
      son('juste'); c.points([]); c.corps2(''); i++;
      if (i < ARRETS.length) return c.dire('juste', q.verdict, q.pourquoi, ['Arrêt suivant', () => { son('clic'); cas(); }], true);
      lueur(); c.fini('juste', q.verdict, q.pourquoi);
    }; });
  };
  cas();
};

/* ---------- Textes ---------- */
Object.assign(LECONS, {
  tapis: {
    titre: 'Plus vite que toi', objet: 'Trie des boîtes à la main, puis écris le programme qui le fait.',
    accroche: 'Dans l’usine, un bras trie des milliers de boîtes par heure, sans se tromper. Qui lui dit quand pousser ?',
    sais: 'Un automate lit ses capteurs, décide, agit, et recommence sans arrêt.',
    soir: 'À la caisse du supermarché, le tapis s’arrête tout seul quand l’article arrive au bout. Qui l’a prévenu ?',
    rappel: { q: 'Tu te souviens ? Que fait un automate, toute la journée ?', choix: [
      ['Il lit ses capteurs, décide, agit, et recommence', 'ok', 'C’est ça.', 'Des dizaines de fois par seconde, sans se lasser.'],
      ['Il réfléchit à ce qui serait le mieux', 'non', 'Non.', 'Il suit sa règle, rien de plus. Ce qu’aucun capteur ne lui dit, il ne le sait pas.']] },
    ecrans: [
      { scene: 'tri', pose: { boites: [{ g: 0, x: 60 }, { g: 1, x: 150 }, { g: 0, x: 326 }], yeux: 0 }, titre: 'Des milliers de boîtes par heure, et ce bras ne pousse que les grandes. Comment fait-il ?', texte: 'Ici, Filou est en visite : en vrai, on regarde, on ne touche pas.', choix: [
        ['Quelqu’un appuie sur un bouton', 'non', '', 'À la main, personne ne tiendrait ce rythme. À l’écran, essaie d’abord toi-même.'],
        ['Des capteurs voient la taille', 'ok', 'Bien vu.', 'Mais voir ne suffit pas : il faut pousser au bon moment. À l’écran, essaie d’abord toi-même.'],
        ['Il a appris tout seul', 'non', '', 'Une règle toute simple suffit. À l’écran, essaie d’abord toi-même.'],
        ['Je ne sais pas', '', 'On va le construire.', 'À l’écran, essaie d’abord toi-même.']], bouton: 'Prendre la place du bras' },
      { scene: 'tri', pose: { yeux: 0 }, titre: 'Pousse seulement les grandes boîtes.', texte: 'Appuie quand une grande passe juste sous le bras jaune. Le tapis accélère.', jeu: 'trierMain' },
      { scene: 'tri', pose: {}, titre: 'Écris le programme du bras.', texte: 'Seules les grandes boîtes doivent tomber dans le bac.', jeu: 'programmerTri' },
      { scene: 'tri', pose: { boites: [{ g: 1, x: 118 }, { g: 0, x: 300 }], bas: 1, haut: 1 }, titre: 'C’est un automate.', texte: 'Un petit ordinateur très solide, dans une armoire électrique. Il <b>lit</b> ses capteurs, il <b>décide</b> avec sa règle, il <b>agit</b>. Puis il recommence, des dizaines de fois par seconde. L’ascenseur a le sien, fait pour lui.', bouton: 'Et s’il se trompe ?' },
      { scene: 'tri', pose: { boites: [{ g: 1, x: 250 }], yeux: 1 }, apres: { boites: [{ g: 1, x: 250 }], yeux: 1, balance: 1 }, effet: { mot: [144, 242, 'Balance : 0 kg'] }, suite: 'Et si une boîte se coince ?', titre: 'Certaines grandes boîtes partent vides, et il ne le remarque pas. Que faut-il lui ajouter ?', regle: 'Une machine ne sait que ce que ses capteurs lui disent.', choix: [
        ['Un programme plus intelligent', 'non', 'Ça ne suffira pas.', 'Aucun de ses capteurs ne pèse les boîtes. Le plus malin des programmes ne devine pas ce qu’on ne lui dit pas.'],
        ['Une balance sous le tapis', 'ok', 'Une balance, et il sait.', 'Il lui manque une information, pas de l’intelligence. <b>Une machine ne sait que ce que ses capteurs lui disent.</b>'],
        ['Un bras plus rapide', 'non', 'Il pousserait plus vite, sans en savoir plus.', 'Il lui manque une information.']] },
      { scene: 'tri', pose: { boites: [{ g: 1, x: 236 }, { g: 0, x: 196 }], yeux: 1 }, apres: { boites: [{ g: 1, x: 236 }, { g: 0, x: 196 }], yeux: 1, arret: 1 }, effet: { geste: ['arret', 314, 110] }, titre: 'Une boîte se coince, et le tapis tourne encore. Que fais-tu ?', regle: 'Une machine qui tourne attrape plus vite qu’on ne lâche.', choix: [
        ['Je tire dessus d’un coup sec', 'danger', 'Danger : il attrape plus vite que toi.', 'Une manche suffit. Et il ne sait pas que tu es là.'],
        ['Je la pousse avec un bâton', 'danger', 'Danger : ta main suit le bâton.', 'S’il est happé, tu n’as pas le temps de lâcher.'],
        ['J’appuie sur le bouton rouge d’arrêt, et j’appelle la personne formée', 'ok', 'On arrête, et on appelle.', 'Ce bouton, tout le monde peut y toucher. La machine, non : même arrêtée, elle peut repartir. La personne formée la coupe et la bloque, puis elle retire la boîte.']] }]
  },
  rouge: {
    titre: 'Le gros bouton rouge', objet: 'À l’écran, branche un arrêt d’urgence qui marche même quand son fil casse.',
    accroche: 'Un chariot arrache le fil du bouton d’arrêt d’urgence. Personne ne le voit. Que se passe-t-il le jour où il faut appuyer ?',
    sais: 'Un bon arrêt d’urgence arrête la machine même si son fil casse.',
    soir: 'Pourquoi le courant passe-t-il tout le temps dans un bouton d’arrêt d’urgence, même quand personne n’y touche ?',
    rappel: { q: 'Tu te souviens ? Le fil d’un bon bouton d’arrêt d’urgence est arraché. Que fait la machine ?', choix: [
      ['Elle s’arrête', 'ok', 'C’est ça.', 'Sans courant dans ce fil, elle s’arrête, comme si on avait appuyé.'],
      ['Elle continue, il faut réparer le bouton', 'danger', 'Danger : le bouton serait mort.', 'Et personne ne le saurait.']] },
    ecrans: [
      { scene: 'rouge', pose: { muet: 1 }, titre: 'Tu appuies sur le gros bouton rouge, et la machine s’arrête. Que fait le bouton ?', choix: [
        ['Il envoie du courant pour dire « stop »', 'non', '', 'Envoyer du courant marcherait… presque toujours. Tu vas voir ce qui se passe le jour où un fil lâche.'],
        ['Il coupe un courant', 'ok', 'Bien vu.', 'Mais pourquoi ce choix ? Essaie les deux.'],
        ['Il prévient un surveillant', 'non', '', 'Prévenir quelqu’un, ce serait bien trop long. Il agit tout seul. Reste à voir comment.'],
        ['Je ne sais pas', '', 'On va essayer.', 'Il y a deux façons de le brancher.']], bouton: 'Essayer les deux' },
      { scene: 'rouge', pose: { muet: 1 }, titre: 'Comment brancher le bouton rouge ?', texte: 'À l’écran, on peut tout essayer. Choisis un branchement.', jeu: 'cabler' },
      { scene: 'rouge', pose: { mode: 'B', arrache: 1 }, titre: 'La panne aussi doit arrêter la machine.', texte: 'Le courant passe <b>tout le temps</b> dans le bouton. S’il manque, même à cause d’un fil arraché, la machine s’arrête. Souvent, on double ce circuit, et un appareil compare les deux. <b>Mais arrêtée ne veut pas dire coupée : la machine a toujours du courant.</b>', bouton: 'Et les gens, dans tout ça ?' },
      { scene: 'rouge', pose: { mode: 'B' }, apres: { mode: 'B', appuie: 1 }, suite: 'Et si un capteur est scotché ?', titre: 'Quelque chose te paraît bizarre, mais tu n’es pas sûr. Tu appuies ?', regle: 'Une machine arrêtée pour rien, ça se rattrape. Un accident, non.', choix: [
        ['Non, j’attends d’être sûr', 'danger', 'Danger : il sera peut-être trop tard.', 'Un accident prend moins d’une seconde.'],
        ['Oui, tout de suite', 'ok', 'Arrêtée pour rien ? Tant mieux.', 'Une machine arrêtée pour rien, ça se rattrape. Une main, non. Tout le monde a le droit d’appuyer.'],
        ['Non, c’est au chef de décider', 'danger', 'Danger : le chef est peut-être loin.', 'Ce bouton est à tout le monde.']] },
      { scene: 'chaine', pose: { porte: 1, croit: [1, 1, 1, 1], roule: 1 }, apres: { porte: 1, croit: [1, 0, 1, 1] }, effet: { geste: ['arret', 236, 52] }, titre: 'Quelqu’un a scotché le capteur de la porte : la machine tourne porte ouverte. Que fais-tu ?', regle: 'Une sécurité qu’on a trompée ne protège plus personne.', choix: [
        ['Rien, on travaille plus vite comme ça', 'danger', 'Danger : un jour, un bras passe.', 'Le capteur croit la porte fermée. Ce jour-là, rien ne s’arrête.'],
        ['Je fais juste attention', 'danger', 'Danger : faire attention ne suffit pas.', 'Toi, tu le sais. La personne qui arrive demain matin, non.'],
        ['J’appuie sur l’arrêt, et je préviens le responsable', 'ok', 'Stop, et on prévient le responsable.', 'Une sécurité qu’on a trompée, c’est une machine sans sécurité. On ne la relance pas avant qu’elle soit réparée.']] }]
  },
  rideau: {
    titre: 'Le rideau de lumière', objet: 'Place un rideau de lumière assez loin pour sauver un gant.',
    accroche: 'Une presse, qui écrase du métal, s’arrête dès qu’une main s’approche. Pourtant, il n’y a ni porte ni grille. Qui l’a vue ?',
    sais: 'Une machine ne s’arrête jamais d’un coup. La distance lui donne le temps.',
    soir: 'Une main avance de 2 mètres par seconde. Une machine met deux dixièmes de seconde à s’arrêter. À quelle distance faut-il la prévenir ? (Réponse : 40 centimètres.)',
    rappel: { q: 'Tu te souviens ? Pourquoi le rideau de lumière est-il placé loin de la presse ?', choix: [
      ['Pour lui laisser le temps de s’arrêter', 'ok', 'C’est ça.', 'Pendant qu’elle freine, la main avance encore.'],
      ['Pour qu’il ne s’use pas', 'non', 'Non.', 'Il est loin parce que la machine ne s’arrête pas d’un coup.']] },
    ecrans: [
      { scene: 'presse', pose: { cm: 30, x: 196, mesure: 0, vu: 1, plat: .2 }, titre: 'Ni porte, ni grille. Pourtant, la presse s’est arrêtée avant l’arrivée du gant. Qui l’a vu ?', choix: [
        ['Un rideau de rayons', 'ok', 'Bien vu.', 'Comme le portail, mais avec beaucoup de rayons, serrés les uns contre les autres.'],
        ['Une caméra', 'non', '', 'Des caméras, il en existe, mais pas ici. Regarde la barre blanche : chaque point est un rayon.'],
        ['La presse sent la chaleur', 'non', '', 'La presse ne sent rien du tout. Regarde la barre blanche : chaque point est un rayon.'],
        ['Je ne sais pas', '', 'C’est la barre blanche.', 'Un rideau de rayons : chaque point en est un, invisible en vrai.']], bouton: 'Où le placer ?' },
      { scene: 'presse', pose: { cm: 10 }, titre: 'À quelle distance placer le rideau ?', texte: 'On essaie avec un gant bourré de mousse. Au ralenti.', jeu: 'placerRideau' },
      { scene: 'presse', pose: { cm: 30, x: 212, vu: 1, plat: .2 }, titre: 'La distance, c’est du temps.', texte: 'Rien ne s’arrête d’un coup : ni une voiture, ni une presse. Plus la machine est lente à s’arrêter, plus il faut la prévenir de loin. Des spécialistes le <b>calculent et le mesurent</b> pour chaque machine, et le vérifient ensuite.', bouton: 'Une question' },
      { scene: 'presse', pose: { cm: 30, gant: 0, plat: 0 }, effet: { mot: [284, 60, 'Elle attend'] }, suite: 'Et pour ramasser un outil ?', titre: 'Le gant est retiré. Plus rien ne coupe le rideau. Que doit faire la presse ?', regle: 'Un rideau dégagé ne prouve pas que tout le monde est à l’abri.', choix: [
        ['Repartir tout de suite', 'danger', 'Danger : quelqu’un est peut-être juste à côté.', 'Penché pour reprendre son gant, par exemple.'],
        ['Attendre qu’on la relance', 'ok', 'Elle attend qu’on la relance.', 'Le bouton pour la relancer est placé là d’où l’on voit toute la machine, jamais à l’intérieur.'],
        ['Repartir au bout de 10 secondes', 'danger', 'Danger : un délai ne voit personne.', 'Il ne dit pas si quelqu’un est encore là.']] },
      { scene: 'presse', pose: { cm: 30, gant: 0, plat: .1, outil: 1 }, apres: { cm: 30, gant: 0, plat: .1, vu: 1, cale: 1, outil: 1 }, effet: { geste: ['cadenas', 286, 120, 'Coupée, bloquée'] }, titre: 'Un outil est tombé sous la presse. Le rideau l’a arrêtée. Tu le ramasses ?', regle: 'Même arrêtée, une presse peut repartir, ou sa partie lourde peut tomber.', choix: [
        ['Oui, elle est arrêtée', 'danger', 'Danger : arrêtée ne veut pas dire coupée.', 'Elle a toujours du courant, et sa partie lourde est toujours en l’air.'],
        ['Oui, si un collègue surveille', 'danger', 'Danger : ton collègue ne pourrait rien faire.', 'Personne n’est plus rapide qu’une presse.'],
        ['Non : on la coupe et on la bloque d’abord', 'ok', 'Coupée, bloquée, par quelqu’un de formé.', 'Arrêtée ne suffit pas : sa partie lourde doit être calée. Comment fait-on ? C’est la prochaine leçon.']] }]
  },
  cadenas: {
    titre: 'Un cadenas chacun', objet: 'Prépare une réparation pour que personne ne puisse relancer la machine.',
    accroche: 'Trois personnes réparent une machine, de l’intérieur. Dehors, quelqu’un veut la relancer. Qu’est-ce qui l’en empêche ?',
    sais: 'Couper ne suffit pas : il faut empêcher qu’on remette le courant.',
    soir: 'Trois personnes réparent une machine. Pourquoi faut-il trois cadenas, et pas un seul ?',
    rappel: { q: 'Tu te souviens ? Dans une usine, il reste un cadenas sur l’interrupteur. Qu’est-ce que ça veut dire ?', regle: 'Chacun pose son cadenas avant d’entrer, et ne l’enlève qu’une fois sorti.', choix: [
      ['Quelqu’un est peut-être encore dedans', 'ok', 'C’est ça.', 'Un cadenas, c’est une personne. On ne l’enlève pas à sa place.'],
      ['Quelqu’un l’a oublié, on peut le casser', 'danger', 'Danger : quelqu’un est peut-être dedans.', 'Dans le doute, on n’y touche pas.']] },
    ecrans: [
      { grave: 1, scene: 'consigne', pose: { coupe: 1, dedans: ['I', 'M', 'S'] }, titre: 'Trois personnes sont dans la machine, et elle est coupée. Quel est le plus grand danger ?', choix: [
        ['Que quelqu’un la remette en marche', 'ok', 'Bien vu.', 'Dehors, un collègue voit une machine arrêtée, et il ne sait pas pourquoi.'],
        ['Qu’il fasse trop sombre', 'non', '', 'Le noir, c’est gênant, mais il y a pire. Imagine un collègue qui passe devant l’interrupteur.'],
        ['Aucun, elle est coupée', 'danger', 'Danger : quelqu’un peut la remettre en marche.', 'Une poignée, ça se tourne dans les deux sens.'],
        ['Je ne sais pas', '', 'Pense à l’interrupteur.', 'Une poignée, ça se tourne dans les deux sens.']], bouton: 'Préparer la réparation' },
      { grave: 1, scene: 'consigne', pose: { tourne: 1, dehors: ['I', 'M', 'S'] }, titre: 'L’équipe doit entrer dans la machine.', texte: 'Quatre gestes. Lequel en premier ?', jeu: 'consigner' },
      { grave: 1, scene: 'consigne', pose: { coupe: 1, cad: ['I', 'M', 'S'], dedans: ['I', 'M', 'S'] }, titre: 'Un cadenas, c’est quelqu’un.', texte: 'Chacun pose le sien, et garde sa clé sur lui. La poignée reste bloquée tant qu’il en reste un. Et ce n’est pas tout : on vide ce qui peut encore bouger (un ressort, de l’air comprimé, une pièce en hauteur), et on mesure qu’il n’y a plus de courant. <b>Ces gestes sont réservés à des personnes formées et désignées pour ça.</b>', bouton: 'La réparation est finie' },
      { scene: 'consigne', pose: { coupe: 1, cad: ['I', 'S'], dehors: ['M'], ferme: 1 }, effet: { vois: [[41, 208, 24, 28], [105, 208, 24, 28]] }, suite: 'Et si Sam ne répond pas ?', titre: 'La machine est refermée. Qui est peut-être encore dedans ?', regle: 'Chacun son cadenas : tant qu’il est posé, la personne est peut-être dedans.', choix: [
        ['Marc', 'non', 'Non, il est devant toi.', 'Et son cadenas bleu n’est plus là.'],
        ['Inès et Sam', 'ok', 'Leurs cadenas parlent pour eux.', 'Ils sont encore là, donc Inès et Sam aussi, peut-être. Et même sans cadenas, on regarde dedans avant de relancer.'],
        ['Personne, puisqu’elle est refermée', 'danger', 'Danger : fermée ne veut pas dire vide.', 'Une porte ne dit pas qui est derrière. Regarde les cadenas.']] },
      { scene: 'consigne', pose: { coupe: 1, cad: ['S'], dehors: ['I', 'M'], ferme: 1 }, effet: { vois: [[105, 208, 24, 28]], mot: [252, 160, 'Elle attend Sam'] }, suite: 'Et chez moi ?', titre: 'Il reste le cadenas de Sam. Sam ne répond pas au téléphone. Le chef est pressé. Que fait-on ?', regle: 'Un cadenas n’est jamais « un oubli » tant qu’on n’a pas vu la personne.', choix: [
        ['On casse le cadenas, c’est un oubli', 'danger', 'Danger : et si ce n’était pas un oubli ?', 'Sam est peut-être dedans, et blessé. C’est peut-être pour ça que le téléphone sonne dans le vide.'],
        ['On cherche Sam, et la machine attend', 'ok', 'Sam d’abord, la machine après.', 'Tant qu’on ne sait pas où est Sam, rien ne bouge. L’usine a une règle écrite pour ce cas, et on ne décide jamais seul.'],
        ['On relance tout doucement', 'danger', 'Danger : une machine ne sait pas être douce.', 'Même au ralenti, elle peut écraser quelqu’un.']] },
      { scene: 'tableau', pose: { mot: 1, fait: ['court', 'disjoncteur', 'personne', 'enquete'] }, effet: { vois: [[180, 158, 80, 46]], mot: [180, 231, 'Allô, Paul ?'] }, titre: 'Chez toi, une manette est baissée, avec un mot : « Ne pas toucher, Paul ». Paul est sorti. Tu veux de la lumière.', regle: 'Une manette baissée protège peut-être quelqu’un qui travaille plus loin.', choix: [
        ['Je la relève, juste une minute', 'danger', 'Danger : Paul a peut-être les mains sur les fils.', 'Rien ne te dit que Paul n’est pas revenu.'],
        ['Je n’y touche pas, et j’appelle Paul', 'ok', 'Un mot, ça se respecte.', 'Son mot n’empêche personne d’agir : il compte sur toi. Et même sans mot, on demande qui a baissé une manette avant de la relever.'],
        ['Je la relève si je ne vois personne', 'danger', 'Danger : tu ne vois pas tout.', 'Depuis le tableau, on ne voit pas toute la maison.']] }]
  },
  arretee: {
    titre: 'Qui a arrêté la machine ?', objet: 'Trois arrêts, trois coupables. Trouve-les sans rien démonter.',
    accroche: 'Deux heures du matin. Toute l’usine est à l’arrêt, et rien n’est cassé. Qui a dit stop ?',
    sais: 'Pour trouver la panne, compare ce que la machine croit et ce qui est vrai.',
    soir: 'Une usine entière s’arrête à cause d’une miette de biscuit. Comment est-ce possible ?',
    rappel: { q: 'Tu te souviens ? Une machine dit « bac plein », et le bac est vide. Où cherche-t-on ?', choix: [
      ['Du côté du capteur', 'ok', 'C’est ça.', 'Ce que la machine croit est faux. C’est lui qui l’a trompée.'],
      ['Du côté du moteur', 'non', 'Non.', 'Le moteur attend l’ordre. La machine ne le donne pas, parce qu’elle croit le bac plein.']] },
    ecrans: [
      { scene: 'chaine', pose: { miette: 1, croit: [1, 1, 1, 0] }, titre: 'Deux heures du matin, tout est arrêté, et rien n’est cassé. Par où commencer ?', choix: [
        ['Changer le moteur', 'non', '', 'Changer le moteur serait long, et sûrement pour rien. Il attend peut-être juste un ordre.'],
        ['Tout éteindre et rallumer', 'danger', 'Danger : quelqu’un est peut-être dedans.', 'On ne relance jamais sans savoir pourquoi elle s’est arrêtée. Et on aurait perdu l’indice.'],
        ['Regarder ce que la machine croit', 'ok', 'Bien vu.', 'Ses voyants racontent ce que ses capteurs lui disent.'],
        ['Je ne sais pas', '', 'Regarde le panneau, en bas.', 'Il montre ce que ses capteurs lui disent.']], bouton: 'Mener l’enquête' },
      { scene: 'chaine', pose: { porte: 1, croit: [0, 1, 1, 1] }, titre: 'Arrêt n° 1. Où est le problème ?', texte: 'Compare ce qu’elle croit et ce qui est vrai.', jeu: 'enqueterUsine' },
      { scene: 'chaine', pose: { roule: 1 }, titre: 'Trois endroits où chercher.', etapes: ['Ce qu’elle croit est vrai : quelque chose l’arrête, et elle a raison.', 'Ce qu’elle croit est faux : c’est du côté du capteur.', 'Elle donne l’ordre, et rien ne suit : c’est entre l’ordre et le moteur.'], apres: 'C’est la méthode des dépanneurs, dans une usine comme dans un ascenseur. <b>Tu sais où chercher. Ouvrir et réparer, c’est leur métier.</b>', bouton: 'Un dernier piège' },
      { scene: 'chaine', pose: { miette: 1, croit: [1, 1, 1, 0] }, effet: { loin: [[190, 100, 205, 74]], geste: ['appel', 222, 50, 'On appelle'] }, titre: 'Tu vois la miette, juste là, sur le capteur. Tu l’enlèves du bout du doigt ?', regle: 'Une machine arrêtée attend peut-être juste un signal pour repartir.', choix: [
        ['Oui, c’est une seconde', 'danger', 'Danger : elle peut repartir aussitôt.', 'Ce n’était pas une sécurité, juste une attente. Et ta main serait dedans.'],
        ['Oui, mais avec un chiffon', 'danger', 'Danger : le chiffon n’y change rien.', 'Elle peut repartir dès que l’œil revoit.'],
        ['Non : j’appelle la personne formée', 'ok', 'Sans la miette, elle peut repartir.', 'La personne formée coupe, bloque, et seulement après, elle enlève la miette. <b>Une machine arrêtée attend peut-être juste que tu l’aides à repartir.</b>']] }]
  }
});
