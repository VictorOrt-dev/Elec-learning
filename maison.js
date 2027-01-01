// Quartier 2, « La maison » : dessins, jeux et textes. En relecture : aucun professionnel ne l'a encore relu.
// Ordre : pousser (tension), couler (courant), freiner (résistance), additionner (puissance), comparer (différentiel).
const FOND = `<rect class="fond-ciel" x="-900" y="-300" width="2160" height="1200"/><rect class="fond-lampe" x="-900" y="-300" width="2160" height="1200" fill="url(#g-lampe)"/>`; // dehors, un ciel ; dans la maison, le mur et sa lampe (style.css)
const TEINTE = t => { // du fil froid au fil chauffé à blanc, t de 0 à 1
  const p = [[140, 149, 171], [181, 86, 43], [255, 107, 61], [255, 210, 119]], k = Math.min(2.999, Math.max(0, t) * 3), i = Math.floor(k);
  return `rgb(${p[i].map((v, j) => Math.round(v + (p[i + 1][j] - v) * (k - i))).join(',')})`;
};
const visage = (x, y, k = 1) => `<g class="visage" transform="translate(${x} ${y}) scale(${k})"><circle cx="-20" r="13" fill="#fff" stroke="#14171F" stroke-width="2.5"/><circle cx="20" r="13" fill="#fff" stroke="#14171F" stroke-width="2.5"/><g class="regard bouge"><circle cx="-20" r="5.5" fill="#14171F"/><circle cx="20" r="5.5" fill="#14171F"/></g></g>`;
const nf = n => n.toLocaleString('fr-FR');

/* ---------- La maison en coupe : cinq pièces, une par leçon ---------- */
const piece = (id, x, y, l, h, meuble) => `<g id="m-${id}"><rect x="${x}" y="${y}" width="${l}" height="${h}" fill="#1B2030"/><rect class="lum" x="${x}" y="${y}" width="${l}" height="${h}" fill="#FFC24D" fill-opacity=".42"/>${meuble}</g>`;
const PIECES = ['piles', 'compteur', 'grillepain', 'multiprise', 'gardien'];
SCENES.logis = { h: 250, svg: svg(`<rect x="-900" y="-400" width="2160" height="700" fill="url(#g-ciel)"/>${etoiles}
<path d="M-900 226V170h700v20h60v-40h50v40h70v-24h44v40h80v-10h400v-26h50v30h60v-60h40v90h60v-60h700v96Z" fill="#1E2538"/>${sol(226, '#171B28')}
<rect x="246" y="34" width="18" height="40" fill="#39445F"/><path d="M20 98L180 26L340 98Z" fill="#39445F"/><rect x="36" y="94" width="288" height="134" fill="#465372"/>
${piece('piles', 42, 98, 134, 58, `<rect x="50" y="134" width="66" height="12" rx="4" fill="#5C667E"/><rect x="50" y="126" width="18" height="10" rx="4" fill="#C6CCDA"/><path d="M52 146v8M114 146v8" stroke="#39445F" stroke-width="4"/><rect x="136" y="138" width="24" height="16" fill="#39445F"/><circle class="halo" cx="148" cy="128" r="44" fill="url(#g-halo)"/><path d="M139 138a9 11 0 0 1 18 0Z" fill="#8C95AB"/><path class="lum" d="M139 138a9 11 0 0 1 18 0Z" fill="#FFE3A8"/>`)}
${piece('compteur', 182, 98, 136, 58, `<path d="M226 134H306M234 134v20M298 134v20" stroke="#8C95AB" stroke-width="4"/><rect x="262" y="112" width="34" height="20" rx="2" fill="#39445F"/><rect class="lum" x="265" y="115" width="28" height="14" fill="#8FD6C1"/><circle class="halo" cx="240" cy="122" r="40" fill="url(#g-halo)"/><path d="M236 133V118l10-8" stroke="#C6CCDA" stroke-width="3" fill="none"/><path d="M240 104l14 4-8 10Z" fill="#8C95AB"/><path class="lum" d="M240 104l14 4-8 10Z" fill="#FFE3A8"/><circle cx="204" cy="140" r="10" fill="none" stroke="#5C667E" stroke-width="3"/>`)}
${piece('grillepain', 42, 162, 94, 62, `<path d="M42 204H112V224H42Z" fill="#5C667E"/><circle class="halo" cx="76" cy="190" r="40" fill="url(#g-halo)"/><g class="lum"><rect x="66" y="176" width="9" height="14" rx="2" fill="#E0A057"/><rect x="78" y="173" width="9" height="16" rx="2" fill="#E0A057"/></g><rect x="60" y="186" width="33" height="18" rx="5" fill="#C6CCDA"/><path class="lum" d="M66 195h21" stroke="#FF6B3D" stroke-width="3"/>`)}
${piece('multiprise', 142, 162, 104, 62, `<rect x="162" y="210" width="60" height="6" fill="#5C667E"/><rect x="164" y="176" width="56" height="32" rx="3" fill="#0E0F13"/><g class="lum"><rect x="167" y="179" width="50" height="26" fill="#5FA8D3"/><path d="M186 185l14 7-14 7Z" fill="#fff"/></g><path d="M234 220V182" stroke="#8C95AB" stroke-width="3"/><circle class="halo" cx="234" cy="180" r="34" fill="url(#g-halo)"/><path d="M226 184l4-12h8l4 12Z" fill="#8C95AB"/><path class="lum" d="M226 184l4-12h8l4 12Z" fill="#FFE3A8"/>`)}
${piece('gardien', 252, 162, 66, 62, `<rect x="290" y="178" width="24" height="46" fill="#39445F"/><circle cx="295" cy="203" r="1.8" fill="#C6CCDA"/><rect x="257" y="174" width="28" height="22" rx="3" fill="#8C95AB"/><g class="lum"><rect x="257" y="174" width="28" height="22" rx="3" fill="#E9ECF3"/><circle cx="266" cy="183" r="3.4" fill="#17703F"/><circle cx="276" cy="183" r="3.4" fill="#17703F"/><path d="M265 190q6 4 12 0" stroke="#17703F" stroke-width="2" fill="none"/></g>`)}`, 250),
  poser(r, { fait = [], neuve }) {
    for (const id of PIECES) r.querySelector('#m-' + id).classList.toggle('on', fait.includes(id) && id !== neuve);
    if (neuve) setTimeout(() => r.querySelector('#m-' + neuve).classList.add('on'), 550);
  } };

/* ---------- 1. Les piles poussent ---------- */
const PLACES = [66, 142, 218, 294];
SCENES.piles = { svg: svg(`${FOND}${sol(276, '#283046')}
<path class="fil" d="${ligne([[162, 171], [16, 171], [16, 237], [40, 237]])}M320 237L344 237Q350 237 350 231V214Q350 208 344 208H186Q180 208 180 202V196"/><path class="fil pont" d="M28 237H332"/>
<path class="flux" d="M28 237H344Q350 237 350 231V214Q350 208 344 208H186Q180 208 180 202V171L167 108q3-9 6.5 0t6.5 0t6.5 0t6.5 0L162 171H30Q16 171 16 185V223Q16 237 28 237"/>
${ampoule(180, 96, 'amp-p')}<g class="cache casse"><circle cx="180" cy="106" r="11" fill="#1B2030"/><circle cx="180" cy="92" r="26" fill="#0E0F13" opacity=".45"/></g>
<text class="t" x="180" y="185" text-anchor="middle" id="culot" style="font-size:12px;fill:#14171F"></text>
${PLACES.map((x, i) => `<rect x="${x - 34}" y="216" width="68" height="42" rx="8" fill="#1B2030" stroke="#465069" stroke-width="2" stroke-dasharray="5 5" class="place l${i}"/><path class="barrette b${i}" d="M${x - 40} 237H${x + 40}" stroke="#D79A6A" stroke-width="9" stroke-linecap="round"/><g transform="translate(${x} 237)"><g class="bouge p${i}"><rect x="-31" y="-17" width="58" height="34" rx="6" fill="url(#g-pile)"/><path d="M7-17H21a6 6 0 0 1 6 6V11a6 6 0 0 1-6 6H7Z" fill="#FFB020"/><rect x="27" y="-7" width="6" height="14" rx="2" fill="#8C95AB"/><path d="M12 0h10M17-5V5M-25 0h9" stroke="#14171F" stroke-width="3" stroke-linecap="round"/></g></g><path class="pousse s${i}" d="M${x - 14} 268h24l-6-5m6 5l-6 5" fill="none" stroke="#FFB020" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" style="transform-box:fill-box;transform-origin:center"/>`).join('')}
<text class="t" x="20" y="44" style="font-size:15px;fill:#C6CCDA">Poussée</text><text class="t" id="volts" x="20" y="78" style="font:700 32px Space Grotesk,sans-serif"></text>`),
  // p : 1 = pile à l'endroit, -1 = à l'envers, 0 = place vide (reliée par une barrette, sauf si `trou`)
  poser(r, { p = [1, 0, 0, 0], pour = 3, grille, trou }) {
    const v = Math.abs(p.reduce((a, b) => a + b, 0)) * 1.5, passe = !grille && !trou && v > 0, t = passe ? v / pour : 0;
    p.forEach((x, i) => { const g = r.querySelector('.p' + i), s = r.querySelector('.s' + i); g.style.transform = `${x ? '' : 'translateY(-60px) '}rotate(${x < 0 ? 180 : 0}deg)`; g.style.opacity = x ? 1 : 0; s.style.opacity = x ? 1 : 0; s.style.transform = x < 0 ? 'scaleX(-1)' : ''; r.querySelector('.l' + i).style.opacity = x ? 0 : trou ? 1 : .8; r.querySelector('.b' + i).style.opacity = x || trou ? 0 : 1; });
    r.querySelector('.flux').classList.toggle('inverse', p.reduce((a, b) => a + b, 0) < 0);
    r.querySelector('.pont').setAttribute('d', trou ? 'M28 237H258' : 'M28 237H332');
    r.querySelector('.flux').style.opacity = passe ? 1 : 0;
    r.querySelector('.halo').style.opacity = t < .6 ? t * .5 : Math.min(1, t);
    r.querySelector('.halo').style.transform = `scale(${t > 1.2 ? 1.45 : 1})`;
    r.querySelector('.verre').style.fill = !passe ? '' : t < .6 ? '#5A4630' : t > 1.2 ? '#FFF6DC' : '#FFD277';
    r.querySelector('.fila').style.stroke = !passe ? '' : t < .6 ? '#FF8F3D' : '#fff';
    mettre(r, '.casse', 'cache', !grille);
    r.querySelector('#volts').textContent = nf(v) + ' V'; r.querySelector('#culot').textContent = nf(pour) + ' V';
  } };

JEUX.empiler = c => {
  let p = [0, 0, 0, 0], neuve = false;
  const n = () => p.filter(Boolean).length;
  const T = { 0: ['Rien ne pousse.', 'Pose une pile.'], 1: ['1,5 volt.', 'Elle rougeoie à peine.'], 2: ['3 volts.', 'Une belle lumière. Et une de plus ?'], 3: ['4,5 volts.', 'Éblouissante. À ce rythme, elle s’use très vite. Et une de plus ?'] };
  const jouer = () => c.points(PLACES.map((x, i) => [i, x, 237, `Place ${i + 1} : ${p[i] ? 'une pile, toucher pour la retirer' : 'vide, toucher pour poser une pile'}`]), i => {
    p[i] = p[i] ? 0 : 1; const k = n(); jouer(); c.poser({ p, grille: k === 4 }); c.refocaliser(i);
    if (k === 4) {
      son('grille'); vibrer([30, 30, 160]); c.points([]);
      return c.dire('', 'Grillée !', 'Six volts pour une ampoule de 3 : trop poussé, son petit fil a fondu.', ['Mettre une ampoule neuve', () => {
        neuve = true; p = [0, 0, 0, 0]; c.poser({ p }); c.titrer('Maintenant, juste ce qu’il faut.', 'Sur le culot de l’ampoule est écrit : 3 V.'); c.dire(); jouer();
      }], true);
    }
    son(['coupe', 'clic', 'allume', 'allume'][k]);
    if (neuve && k === 2) { lueur(); c.points([]); return c.fini('juste', '3 volts : pile ce qu’il faut.', 'Trop peu, elle rougeoie. Trop, elle grille. C’est pour ça qu’un appareil demande un nombre précis de piles.'); }
    c.dire('', ...(neuve && k === 3 ? ['4,5 volts : trop.', 'Retires-en une.'] : T[k]));
  }, { nu: true, quoi: 'une place' });
  c.poser({ p }); jouer();
};

JEUX.retourner = c => {
  const p = [1, -1, 1, 0];
  c.points(PLACES.slice(0, 3).map((x, i) => [i, x, 237, `Retourner la pile ${i + 1}`]), i => {
    p[i] = -p[i]; son('clic'); c.poser({ p, pour: 4.5 });
    if (Math.abs(p[0] + p[1] + p[2]) === 3) { c.points([]); son('allume'); lueur(); return c.fini('juste', 'Toutes poussent dans le même sens.', 'Celle à l’envers poussait contre les autres. En vrai, elle peut chauffer et couler : <b>suis toujours les signes + et −.</b>'); }
    c.dire('non', 'Toujours faible.', 'Regarde les flèches : l’une d’elles pousse contre les autres.');
  }, { nu: true, quoi: 'une pile' });
};

// Ranger du plus doux au plus fort : toucher dans l'ordre. Les barres sont à l'échelle, exprès.
JEUX.ranger = c => {
  const o = [['Une pile', 1.5], ['Une prise USB classique', 5], ['Une batterie de voiture', 12], ['Une prise de la maison', 230], ['Une ligne de campagne', 20000]];
  const melange = [3, 0, 4, 2, 1]; let k = 0;
  c.corps.innerHTML = nb(`<div class="choix">${melange.map(i => `<button class="rep volt" data-i="${i}"><span>${o[i][0]}</span><b></b><i style="width:0"></i></button>`).join('')}</div>`);
  c.corps.querySelectorAll('.volt').forEach(b => { b.onclick = () => {
    const i = +b.dataset.i;
    if (i !== k) { son('faux'); b.classList.remove('secoue'); void b.offsetWidth; b.classList.add('secoue'); return c.dire('non', 'Pas encore.', k ? `Il reste plus doux que ça, après « ${o[k - 1][0].toLowerCase()} ».` : 'Il y a plus doux que ça.'); }
    k++; b.disabled = true; b.classList.add('juste'); b.style.order = k; $('b', b).textContent = nf(o[i][1]) + '\u00a0V'; $('i', b).style.width = Math.max(.4, o[i][1] / 200) + '%'; son('juste');
    k === 5 ? c.fini('juste', 'À l’échelle, on ne voit que la ligne.', 'Pourtant, la prise pousse déjà 150 fois plus fort qu’une pile : <b>assez pour forcer le passage à travers toi.</b> Et même 12 volts brûlent, en cas de raccourci.') : c.dire();
  }; });
};

/* ---------- 2. Le courant revient entier ---------- */
const ICI = [[150, 34], [336, 130], [188, 222], [140, 266]];
SCENES.compte = { svg: svg(`${FOND}<path class="fil" d="${ligne(FILS['dessous-haut'])}${ligne(FILS['bas-cote'])}"/>${pile}${ampoule(255, 96)}<path class="flux" d="${boucle()}"/>
${ICI.map(([x, y], i) => `<g class="cache n${i}" transform="translate(${x} ${y})"><rect x="-24" y="-18" width="48" height="36" rx="10" fill="#E9ECF3" stroke="#FFB020" stroke-width="3"/><text class="t" y="7" text-anchor="middle" style="font:700 20px Space Grotesk,sans-serif;fill:#14171F">0</text></g>`).join('')}`),
  poser(r, { n = [], vide }) { r.classList.toggle('on', !vide); ICI.forEach((_, i) => { mettre(r, '.n' + i, 'cache', n[i] === undefined); r.querySelector(`.n${i} text`).textContent = n[i] ?? ''; }); } };

JEUX.compter = c => {
  const n = [], faits = new Set(); let occupe = false;
  c.points(ICI.map(([x, y], i) => [i, x, y, `Compter ici : ${['juste après la pile', 'juste avant l’ampoule', 'juste après l’ampoule', 'juste avant de revenir à la pile'][i]}`]), (i, b) => {
    if (occupe || faits.has(i)) return; occupe = true; b.classList.add('vu', 'fini');
    for (let k = 0; k <= 12; k++) c.plusTard(() => { n[i] = k; c.poser({ n }); if (k) son('tic'); if (k < 12) return;
      occupe = false; faits.add(i); son('juste');
      if (faits.size === 4) { c.points([]); return c.fini('juste', 'Nulle part !', '12 billes partout, avant comme après l’ampoule. Rien ne se perd en route.'); }
      c.dire('', '12 billes.', ['', 'Et ailleurs ?', 'Pareil. Continue de chercher.', 'Encore 12. Il reste un endroit.'][faits.size]);
    }, REDUIT ? 0 : k * 80);
  });
};

SCENES.velo = { svg: svg(`${FOND}${sol(252, '#1B2030')}<g class="roue tourne inverse" style="transform-origin:262px 168px"><circle cx="262" cy="168" r="78" fill="none" stroke="#5C667E" stroke-width="9"/><path d="M262 94V242M188 168H336M210 116L314 220M314 116L210 220" stroke="#465372" stroke-width="3"/></g>
<circle cx="110" cy="168" r="40" fill="#283046" stroke="#8C95AB" stroke-width="4"/><circle cx="262" cy="168" r="20" fill="#283046" stroke="#8C95AB" stroke-width="4"/><g class="tourne lent inverse" style="transform-origin:110px 168px"><path d="M110 168L138 214M110 168L82 122" stroke="#C6CCDA" stroke-width="7" stroke-linecap="round"/><path d="M126 218h26M68 118h26" stroke="#FFB020" stroke-width="8" stroke-linecap="round"/></g>
<path class="fil" style="stroke-width:7;stroke:#465069" d="M110 128L262 148A20 20 0 0 1 262 188L110 208A40 40 0 0 1 110 128"/><path class="flux inverse" style="opacity:1" d="M110 128L262 148A20 20 0 0 1 262 188L110 208A40 40 0 0 1 110 128"/>`), poser() {} };

SCENES.deux = { svg: svg(`${FOND}<path class="fil" d="M90 78V60Q90 54 96 54H322Q328 54 328 60V260Q328 266 322 266H96Q90 266 90 260V238"/><path class="flux" d="M90 78V60Q90 54 96 54H322Q328 54 328 60V260Q328 266 322 266H96Q90 266 90 260V78"/>${pile}
<g transform="translate(184 58) scale(1.7)">${petite(0, 0, 0, true)}</g><g transform="translate(278 58) scale(1.7)">${petite(0, 0, 1, true)}</g><g class="cache coup"><path d="M196 266h28" stroke="#232B40" stroke-width="12"/><path class="fil" d="M196 266l24-16"/><circle cx="196" cy="266" r="4.5" fill="#FFB020"/><circle cx="224" cy="266" r="4.5" fill="#FFB020"/></g>`),
  poser(r, { on }) { r.classList.toggle('on', !!on); mettre(r, '.petite', 'on', on); mettre(r, '.coup', 'cache', on); } };

/* ---------- 3. Freiner, ça chauffe ---------- */
const TOASTER = 'M172 206V164h16v36h16v-36h16v36h16v-36h16v36h16v-36h16v42', CORDON = 'M56 132V196Q56 214 74 214H160';
const CHAUD = (t, c = 34) => `<circle r="${c}" fill="${TEINTE(t)}" opacity=".9" style="filter:blur(6px)"/>`;
const loupe = (nom, normal, chaleur) => svg(`<clipPath id="lp-${nom}"><circle class="trou" r="52"/></clipPath>${normal}<g clip-path="url(#lp-${nom})"><rect x="-900" y="-300" width="2160" height="1200" fill="#1A1440"/>${chaleur}</g><g class="oeil"><circle r="52" fill="none" stroke="#E9ECF3" stroke-width="6"/><path d="M37 37L58 58" stroke="#E9ECF3" stroke-width="11" stroke-linecap="round"/><path d="M-26-30A40 40 0 0 1 0-40" stroke="#fff" stroke-width="4" stroke-linecap="round" fill="none" opacity=".7"/></g>`);
const placerLoupe = (r, { x = 300, y = 60, sans }) => { if (sans) x = -2000; const t = r.querySelector('.trou'); t.setAttribute('cx', x); t.setAttribute('cy', y); r.querySelector('.oeil').setAttribute('transform', `translate(${x} ${y})`); };
SCENES.cuisine = { svg: loupe('cui', `<rect class="mur" x="-900" y="-300" width="2160" height="560"/><rect x="-900" y="-300" width="2160" height="560" fill="url(#g-lampe)"/>${sol(224, '#39445F')}<path d="M-900 224H1260" stroke="#5C667E" stroke-width="5"/>
<rect x="34" y="88" width="44" height="44" rx="8" fill="#E9ECF3"/><circle cx="56" cy="110" r="14" fill="#C6CCDA"/><path d="M51 110v.1M61 110v.1" stroke="#14171F" stroke-width="5" stroke-linecap="round"/><g class="cordon bouge"><path class="broches" d="M48 110h-11M48 120h-11" stroke="#C6CCDA" stroke-width="4" stroke-linecap="round"/><rect x="46" y="102" width="20" height="26" rx="6" fill="#14171F"/><path d="${CORDON}" fill="none" stroke="#14171F" stroke-width="10" stroke-linecap="round"/></g>
<path d="M196 128V96q0-10 10-10h14q10 0 10 10v32ZM246 128V90q0-10 10-10h14q10 0 10 10v38Z" fill="#E0A057" stroke="#B5762B" stroke-width="3"/><rect x="156" y="122" width="156" height="98" rx="20" fill="#C6CCDA"/><rect x="166" y="150" width="136" height="60" rx="10" fill="#2A1A14"/><path class="resistance" d="${TOASTER}" fill="none" stroke="#FF6B3D" stroke-width="4" stroke-linejoin="round"/><rect x="312" y="152" width="12" height="20" rx="4" fill="#8C95AB"/>`,
  `<rect x="34" y="88" width="44" height="44" rx="8" fill="#2E2470"/><path d="${CORDON}" fill="none" stroke="#5A2E86" stroke-width="12" stroke-linecap="round"/><rect x="156" y="122" width="156" height="98" rx="20" fill="#B5367A"/><path d="M196 128V96h34v32ZM246 128V90h34v38Z" fill="#E8684A"/><rect x="164" y="146" width="142" height="68" rx="14" fill="#F98C4A" style="filter:blur(5px)"/><path d="${TOASTER}" fill="none" stroke="#FFF6DC" stroke-width="9" stroke-linejoin="round"/>`),
  poser(r, p) { placerLoupe(r, p); r.querySelector('.cordon').style.transform = p.hors ? 'translateX(56px)' : ''; r.querySelector('.broches').style.display = p.hors ? '' : 'none'; r.querySelector('.resistance').style.stroke = p.hors ? '#5C667E' : ''; } };
SCENES.salon = { svg: loupe('sal', `<rect class="mur" x="-900" y="-300" width="2160" height="560"/><rect x="-900" y="-300" width="2160" height="560" fill="url(#g-lampe)"/>${sol(252, '#39445F')}
<rect x="24" y="170" width="92" height="82" fill="#54483C"/><rect x="18" y="164" width="104" height="9" rx="3" fill="#7A6855"/><rect x="52" y="122" width="40" height="42" rx="5" fill="#14171F"/><path d="M58 128h28v24H58Z" fill="#5FA8D3"/><rect x="40" y="84" width="30" height="24" rx="6" fill="#E9ECF3"/><path d="M55 108q0 10 14 14" fill="none" stroke="#C6CCDA" stroke-width="4"/>
<rect x="146" y="132" width="78" height="8" rx="3" fill="#7A6855"/><rect x="156" y="102" width="58" height="30" rx="6" fill="#E9ECF3"/><circle cx="168" cy="117" r="3" fill="#1F8A50"/><circle cx="180" cy="117" r="3" fill="#1F8A50"/><path d="M164 102V80M206 102V80" stroke="#E9ECF3" stroke-width="4" stroke-linecap="round"/>
<rect x="268" y="176" width="52" height="52" rx="9" fill="#E9ECF3"/><path d="M302 176h9a9 9 0 0 1 9 9v12q-14-2-18-21Z" fill="#B99B77"/><circle cx="294" cy="202" r="16" fill="#C6CCDA"/><rect x="283" y="193" width="22" height="30" rx="6" fill="#14171F"/><path d="M294 222q0 24 40 26h300" fill="none" stroke="#14171F" stroke-width="7"/>`,
  `<rect x="24" y="164" width="98" height="90" fill="#241C5A"/><g transform="translate(55 96)">${CHAUD(.2, 20)}</g><rect x="52" y="122" width="40" height="42" rx="5" fill="#5A2E86"/><rect x="156" y="102" width="58" height="30" rx="6" fill="#6B2F88"/><rect x="146" y="132" width="78" height="8" fill="#241C5A"/><path d="M294 222q0 24 40 26h300" fill="none" stroke="#B5367A" stroke-width="9"/><g transform="translate(294 202)">${CHAUD(.6, 44)}${CHAUD(1, 20)}<circle r="9" fill="#FFF6DC"/></g>`), poser: placerLoupe };

const camera = (points, textes, fini) => c => {
  const vus = new Set(); let actif = null;
  const voir = (id, x, y) => {
    c.poser({ x, y }); if (actif === id) return; actif = id; vus.add(id);
    document.querySelector(`.pt[data-id="${id}"]`)?.classList.add('vu'); son(textes[id][0] === 'montre' ? 'danger' : 'clic');
    fini(id, vus) ? (c.arreter(), c.fini(...textes[id])) : c.dire(...textes[id]);
  };
  c.points(points.map(p => [...p]), id => { const p = points.find(q => q[0] === id); voir(id, p[1], p[2]); }, { silence: true });
  c.glisser((x, y) => { c.poser({ x, y }); const p = points.find(q => Math.hypot(q[1] - x, q[2] - y) < 30); p ? voir(p[0], x, y) : actif = null; });
};
JEUX.camera = camera([['prise', 56, 108, 'Regarder la prise'], ['cordon', 98, 214, 'Regarder le cordon'], ['fils', 236, 182, 'Regarder les fils du grille-pain']], {
  prise: ['', 'Fraîche.', 'Rien d’anormal ici.'], cordon: ['', 'À peine tiède.', 'Pourtant, tout le courant du grille-pain passe par là.'], fils: ['', 'Brûlants : plus de 500 degrés.', 'Ils en rougissent.']
}, (id, vus) => vus.size === 3);
JEUX.camera2 = camera([['chargeur', 55, 96, 'Regarder le chargeur du téléphone'], ['box', 185, 117, 'Regarder la box internet'], ['prise', 294, 202, 'Regarder la prise du mur']], {
  chargeur: ['', 'Tiède : c’est normal.', 'Un chargeur qui travaille chauffe un peu.'], box: ['', 'Tiède : c’est normal.', 'Elle reste allumée toute la journée.'],
  prise: ['montre', 'Danger : cette prise est brûlante.', 'Dedans, un fil mal serré freine le courant. Prise très chaude, brunie, odeur de brûlé : <b>on n’y touche pas, on coupe le disjoncteur général, on appelle un électricien. Fumée ou flammes : on sort, puis 18 ou 112.</b>']
}, id => id === 'prise');

SCENES.frein = { svg: svg(`${FOND}<circle class="halo" cx="180" cy="150" r="170" fill="url(#g-halo)"/><path d="M-900 116H70L96 142H264L290 116H1260V184H290L264 158H96L70 184H-900Z" fill="#B87A4B"/><path d="M-900 116H70L82 128H-900ZM290 116H1260V128H278Z" fill="#D79A6A"/><path class="fin" d="M92 150H268" stroke-width="18" stroke-linecap="butt"/>
<path class="flux" style="opacity:1;stroke:#fff;stroke-width:4" d="M-60 134H68L100 144.5H260L292 134H420"/><path class="flux" style="opacity:1;stroke:#fff;stroke-width:4" d="M-60 166H68L100 155.5H260L292 166H420"/><path class="flux" style="opacity:1;stroke:#fff;stroke-width:4" d="M-60 150H420"/>
<text class="t" x="24" y="98">Gros fil</text><text class="t" x="180" y="98" text-anchor="middle">Fil fin</text><text class="t" x="336" y="98" text-anchor="end">Gros fil</text>`),
  poser(r, { t = 0 }) { r.querySelector('.fin').style.stroke = TEINTE(t * .7); r.querySelector('.halo').style.opacity = t * .8; } };
JEUX.frotter = c => {
  let t = 0, fini = false, dernier = null;
  const n = document.createElement('div'); n.className = 'regle'; n.innerHTML = nb('<button class="btn clair" id="frotte">Ou touche ici, vite</button>'); c.panneau.append(n);
  const plus = d => { if (fini) return; t = Math.min(1, t + d); c.poser({ t }); if (t < 1) return;
    fini = true; c.arreter(); n.remove(); son('allume'); lueur(); vibrer(60); c.fini('juste', 'Ça rougit !', 'Frotte tes mains l’une contre l’autre : elles chauffent aussi. Ici, c’est le courant qui frotte, là où le fil est fin.'); };
  c.glisser((x, y) => { if (dernier) plus(Math.min(60, Math.hypot(x - dernier[0], y - dernier[1])) / 2600); dernier = [x, y]; }, () => { dernier = null; });
  $('#frotte').onclick = () => { son('tic'); plus(.13); };
  const froid = () => { if (fini) return; if (t > 0 && t < 1) { t = Math.max(0, t - .004); c.poser({ t }); } c.plusTard(froid, 120); }; froid();
};

/* ---------- 4. La multiprise additionne ---------- */
const APPAREILS = { tele: ['Télé', 100, '#5FA8D3'], box: ['Box', 10, '#8FD6C1'], lampe: ['Lampe', 8, '#FFD277'], chargeur: ['Chargeur', 20, '#C6CCDA'], bouilloire: ['Bouilloire', 2000, '#FF8F6B'], radiateur: ['Radiateur', 2000, '#FF6B61'] };
const CORDE = 'M62 120H40Q26 120 26 134V220Q26 234 40 234H104', LIMITE = 3500;
SCENES.multi = { y0: 52, svg: svg(`<rect class="mur" x="-900" y="-300" width="2160" height="560"/><rect x="-900" y="-300" width="2160" height="560" fill="url(#g-lampe)"/>${sol(272, '#39445F')}<path class="aura" d="${CORDE}" fill="none" stroke="#FF6B3D" stroke-width="30" stroke-linecap="round" style="filter:blur(9px)"/><path class="corde" d="${CORDE}" fill="none" stroke-width="13" stroke-linecap="round"/><path class="flux" d="M104 237.5H40Q22.5 237.5 22.5 220V134Q22.5 116.5 40 116.5H62"/><path class="flux" d="M62 123.5H40Q29.5 123.5 29.5 134V220Q29.5 230.5 40 230.5H104"/>
<rect x="60" y="92" width="286" height="56" rx="14" fill="#E9ECF3"/><text class="t" x="64" y="168" style="font-size:12.5px">Écrit dessus : max. 3 500 W</text>
${[0, 1, 2, 3, 4, 5].map(i => `<circle cx="${90 + i * 45}" cy="120" r="16" fill="#C6CCDA"/><circle cx="${85 + i * 45}" cy="120" r="2.6" fill="#14171F"/><circle cx="${95 + i * 45}" cy="120" r="2.6" fill="#14171F"/>`).join('')}
<g>${[[122, 'Prise du mur'], [288, '']].map(([x, t], i) => `<g class="${i ? 'mur2' : ''}"><rect x="${x - 22}" y="210" width="48" height="48" rx="9" fill="#E9ECF3"/><circle cx="${x + 2}" cy="234" r="15" fill="#C6CCDA"/><circle cx="${x - 3}" cy="234" r="2.6" fill="#14171F"/><circle cx="${x + 7}" cy="234" r="2.6" fill="#14171F"/><text class="t" x="${x + 34}" y="239" style="font-size:12.5px">${t}</text></g>`).join('')}</g><rect x="106" y="222" width="28" height="24" rx="7" fill="#14171F"/><g class="cache plein">${[4, 5].map(i => `<path d="M${90 + i * 45} 112V-300" stroke="#8C95AB" stroke-width="6"/><rect x="${77 + i * 45}" y="104" width="26" height="30" rx="7" fill="#8C95AB"/>`).join('')}</g>
${Object.entries(APPAREILS).map(([k, [, , coul]], i) => `<g class="cache f-${k}"><path d="M${90 + i * 45} 112V-300" stroke="${coul}" stroke-width="6"/><rect x="${77 + i * 45}" y="104" width="26" height="30" rx="7" fill="${coul}"/></g><g class="cache w-${k}"><path d="M290 230Q334 206 334 176V152M334 88V-300" fill="none" stroke="${coul}" stroke-width="8"/><rect x="276" y="220" width="28" height="28" rx="7" fill="${coul}"/><text class="t" x="274" y="202" text-anchor="middle" style="font-size:12.5px">Autre prise</text></g>`).join('')}`),
  poser(r, { m = [], mur = null, autre, plein, coupe }) { // coupe : le disjoncteur général est baissé
    mettre(r, '.plein', 'cache', !plein);
    const w = coupe ? 0 : m.reduce((a, k) => a + APPAREILS[k][1], 0), t = w / LIMITE;
    for (const k in APPAREILS) { mettre(r, '.f-' + k, 'cache', !m.includes(k)); mettre(r, '.w-' + k, 'cache', mur !== k); }
    r.querySelector('.mur2').style.display = autre ? '' : 'none';
    r.querySelector('.corde').style.stroke = t > 1 ? '#FF6B3D' : t > .5 ? '#8A5A3A' : '#14171F'; r.querySelector('.aura').style.opacity = t > 1 ? 1 : 0;
    r.querySelectorAll('.flux').forEach(f => { f.style.opacity = w ? 1 : 0; f.style.strokeWidth = w > 1000 ? 6 : 3; });
  } };
JEUX.soiree = c => {
  const BESOINS = [['Un film ce soir.', ['tele', 'box', 'lampe'], 'Branche la télé, la box et la lampe.'], ['Et un thé ?', ['tele', 'box', 'lampe', 'bouilloire'], 'Sans rien éteindre.'], ['Il fait froid.', ['tele', 'box', 'lampe', 'bouilloire', 'radiateur'], 'Le radiateur aussi. Retouche un appareil pour le passer sur l’autre prise du mur.']];
  let e = 0, ou = {};
  const n = document.createElement('div'); n.className = 'soiree';
  n.innerHTML = nb(`<div class="jauge"><i></i><span></span></div><div class="puces">${Object.entries(APPAREILS).map(([k, [nom, w]]) => `<button class="puce" data-k="${k}"><b>${nom}</b><span>${nf(w)} W</span></button>`).join('')}</div>`);
  c.panneau.append(n);
  const sur = o => Object.keys(APPAREILS).filter(k => ou[k] === o), total = () => sur('multi').reduce((a, k) => a + APPAREILS[k][1], 0);
  const maj = () => {
    const w = total(); c.poser({ m: sur('multi'), mur: sur('mur')[0], autre: e === 2 });
    $('.jauge i', n).style.width = Math.min(100, w / 45) + '%'; $('.jauge', n).classList.toggle('trop', w > LIMITE); $('.jauge span', n).textContent = `${nf(w)}\u00a0W sur ${nf(LIMITE)}`;
    n.querySelectorAll('.puce').forEach(b => { const o = ou[b.dataset.k]; b.setAttribute('aria-pressed', !!o); b.classList.toggle('mur', o === 'mur'); $('span', b).textContent = o === 'mur' ? 'Au mur' : `${nf(APPAREILS[b.dataset.k][1])}\u00a0W`; });
  };
  const ARTICLES = { tele: 'la télé', box: 'la box', lampe: 'la lampe', chargeur: 'le chargeur', bouilloire: 'la bouilloire', radiateur: 'le radiateur' };
  const juger = () => {
    maj();
    const w = total(), manque = BESOINS[e][1].filter(x => !ou[x]).map(x => ARTICLES[x]);
    if (w > LIMITE) { son('danger'); vibrer([60, 40, 120]); return c.dire('danger', 'Trop pour ce cordon.', e === 2 ? 'Il chauffe, et rien ne s’arrête tout seul. Retouche un des deux gros appareils pour le mettre au mur.' : 'Il chauffe, et rien ne s’arrête tout seul. Débranche un gros appareil.'); }
    if (manque.length) return Object.keys(ou).length || e ? c.dire('', 'Il manque ' + (manque.length > 1 ? manque.slice(0, -1).join(', ') + ' et ' : '') + manque.at(-1) + '.', '') : c.dire();
    if (e === 2 && ou.radiateur !== 'mur') return c.dire('', 'Ça tient, mais échange-les.', 'Un radiateur tourne des heures : c’est lui qui doit avoir sa prise au mur, pour lui tout seul.');
    if (e < 2) { son('juste'); n.classList.add('fige'); return c.dire('juste', w > 1000 ? 'Ça passe sur celle-ci.' : 'Large.', w > 1000 ? `${nf(w)} watts. Lis toujours la limite de la tienne. Ce qui chauffe est mieux directement au mur.` : `${nf(w)} watts, presque rien.`, ['La suite', () => { e++; n.classList.remove('fige'); etape(); }], true); }
    son('fete'); lueur(); n.remove(); c.fini('juste', 'Soirée réussie.', 'Le radiateur a sa prise à lui. Encore mieux : l’éteindre le temps du thé. Plusieurs prises du mur partagent souvent le même fil, caché dedans, et lui aussi peut chauffer.');
  };
  const etape = () => { c.titrer(BESOINS[e][0], BESOINS[e][2]); c.dire(); juger(); };
  n.querySelectorAll('.puce').forEach(b => { b.onclick = () => {
    const k = b.dataset.k;
    if (!ou[k]) ou[k] = 'multi'; else if (ou[k] === 'multi' && e === 2) { const x = sur('mur')[0]; if (x) ou[x] = 'multi'; ou[k] = 'mur'; } else delete ou[k];
    son(ou[k] ? 'clic' : 'coupe'); juger();
  }; });
  etape();
};

/* ---------- 5. Le gardien compare ---------- */
SCENES.gardien = { svg: svg(`${FOND}${sol(262, '#283046')}
<path class="fil" d="M122 92H298M298 158H122"/><path class="flux va" d="M122 92H298"/><path class="flux re" d="M298 158H122"/>
<g class="cache fiche2"><path d="M272 108h12M272 142h12" stroke="#C6CCDA" stroke-width="5" stroke-linecap="round"/><rect x="254" y="84" width="18" height="82" rx="6" fill="#8C95AB"/></g><rect x="296" y="62" width="58" height="200" rx="8" fill="#C6CCDA"/><circle class="hublot" cx="325" cy="206" r="20" fill="#39445F" stroke="#8C95AB" stroke-width="4"/><text class="t cache mystere" x="325" y="176" text-anchor="middle" style="font:700 40px Space Grotesk,sans-serif;fill:#39445F">?</text><path d="M306 80h20" stroke="#8C95AB" stroke-width="5" stroke-linecap="round"/>
<g class="cache fuit">${`<g transform="translate(184 140) scale(.5)">${bonhomme({ tete: [168, 70], cou: [168, 108], hanche: [168, 176], cg: [140, 136], mg: [138, 170], cd: [196, 126], md: [224, 112], pg: [156, 244], pd: [180, 244] })}</g>`}${rouge('M296 196L282 203L268 194V228L274 262L240 300', 'r-fuit')}</g>
<g class="cache deux"><path d="M210 206L196 262M250 206L264 262M206 224h50M201 243h60" stroke="#8C95AB" stroke-width="5" stroke-linecap="round"/><g transform="translate(146 82) scale(.5)">${bonhomme({ tete: [168, 70], cou: [168, 108], hanche: [168, 176], cg: [120, 80], mg: [116, 22], cd: [204, 128], md: [228, 150], pg: [156, 244], pd: [180, 244] })}</g>${rouge('M204 92L206 122L230 136L248 146L260 158', 'r-deux')}</g>
<rect x="14" y="48" width="110" height="164" rx="16" fill="#E9ECF3"/><rect x="14" y="48" width="110" height="26" rx="13" fill="#C6CCDA"/>${visage(69, 106)}<path class="bouche" d="M56 134q13 9 26 0" fill="none" stroke="#14171F" stroke-width="3.5" stroke-linecap="round"/><rect x="50" y="152" width="38" height="46" rx="8" fill="#8C95AB"/><rect class="manette bouge" x="55" y="156" width="28" height="18" rx="5" fill="#14171F"/><circle cx="106" cy="175" r="10" fill="#FFD277" stroke="#C98500" stroke-width="2"/><text class="t" x="106" y="180" text-anchor="middle" style="font-size:13px;fill:#14171F">T</text>
${[['va', 92, 'Part'], ['re', 158, 'Revient']].map(([k, y, t]) => `<g class="b-${k}" transform="translate(198 ${y})"><rect x="-52" y="-17" width="104" height="34" rx="12" fill="#12151F" stroke="#FFB020" stroke-width="2.5"/><text class="t" x="-42" y="5" style="font-size:12.5px;fill:#C6CCDA">${t}</text><text class="t v-${k}" x="44" y="8" text-anchor="end" style="font:700 22px Space Grotesk,sans-serif"></text></g>`).join('')}`),
  poser(r, { part = 10, revient = 10, fuite, deux, coupe, mystere, debranche }) {
    mettre(r, '.fiche2', 'cache', !debranche); r.querySelector('.fil').setAttribute('d', debranche ? 'M122 92H260M260 158H122' : 'M122 92H298M298 158H122');
    mettre(r, '.mystere', 'cache', !mystere); mettre(r, '.hublot', 'cache', mystere);
    r.querySelector('.v-va').textContent = part; r.querySelector('.v-re').textContent = revient;
    for (const k of ['va', 're']) r.querySelector('.flux.' + k).style.opacity = coupe || !part ? 0 : 1;
    mettre(r, '.fuit', 'cache', !fuite); mettre(r, '.deux', 'cache', !deux);
    r.querySelector('.r-fuit').style.opacity = coupe ? 0 : 1; r.querySelector('.r-deux').style.opacity = 1;
    r.querySelector('.b-va').style.opacity = r.querySelector('.b-re').style.opacity = deux ? 0 : 1;
    r.querySelectorAll('.b-va text,.b-re text').forEach(t => { t.style.opacity = coupe ? .6 : 1; });
    r.querySelector('.manette').style.transform = coupe ? 'translateY(20px)' : '';
    r.querySelector('.regard').style.transform = coupe ? 'translate(0,3px)' : 'translate(6px,0)';
    r.querySelector('.bouche').setAttribute('d', deux ? 'M58 138q11-8 22 0' : coupe ? 'M58 136h22' : 'M56 134q13 9 26 0');
  } };
JEUX.garder = c => {
  // [part, revient, ce que c'était, conséquence si on se trompe]
  const CAS = [[4, 4, 'Une lampe en bon état.'], [87, 87, 'La bouilloire : beaucoup de courant, mais tout revient.'], [50, 47, 'Un lave-linge au fil abîmé. Les 3 manquantes passaient par quelqu’un.'], [12, 12, 'La télé.'], [40, 39, 'Un sèche-cheveux mouillé. Une seule manque, et c’est déjà trop.'], [90, 90, 'Le radiateur.']];
  const reste = CAS.map((_, i) => i), temps = []; let depart;
  c.corps2('<div class="deux nuit"><button class="rep" data-v="0">Laisser passer</button><button class="rep" data-v="1">Couper</button></div>');
  const boutons = [...c.panneau.querySelectorAll('.rep')], montrer = oui => { c.panneau.style.display = oui ? '' : 'none'; };
  const poste = () => { montrer(true); c.dire(); const [p, r] = reste.length ? CAS[reste[0]] : [9, 9]; c.poser({ part: p, revient: r, mystere: 1 }); son('tic'); depart = performance.now(); };
  boutons.forEach(b => { b.onclick = () => {
    const coupe = b.dataset.v === '1', dt = (performance.now() - depart) / 1000; montrer(false);
    if (!reste.length) { // le cas que le gardien ne peut pas voir
      c.poser({ part: 9, revient: 9, deux: 1, mystere: 1 }); son('danger'); vibrer([60, 40, 200]);
      const m = temps.reduce((a, x) => a + x, 0) / temps.length;
      return c.fini('montre', 'Ça, le gardien ne peut pas le voir.', `9 partent, 9 reviennent. Pourtant, quelqu’un touche <b>les deux fils à la fois</b> : le courant passe de l’un à l’autre à travers lui. Il peut en mourir, et rien ne manque. <span class="score">Ton temps : ${nf(Math.round(m * 10) / 10)}\u00a0s. Le vrai : moins de 0,3\u00a0s.</span>`);
    }
    const i = reste.shift(), [p, r, qui] = CAS[i], fuite = p !== r, bon = coupe === fuite;
    c.poser({ part: p, revient: r, fuite, coupe, mystere: 1 }); if (bon) temps.push(dt); else if (fuite) reste.push(i);
    son(bon ? (coupe ? 'coupe' : 'juste') : fuite ? 'danger' : 'faux'); if (!bon && fuite) vibrer([60, 40, 120]);
    c.dire(bon ? 'juste' : fuite ? 'danger' : 'non', bon ? (coupe ? 'Bien coupé.' : 'Rien ne manque.') : fuite ? 'Il en manquait !' : 'Coupé pour rien.', qui, [reste.length ? 'Au suivant' : 'Un dernier', poste], true);
  }; });
  poste();
};

/* ---------- Textes ---------- */
Object.assign(LECONS, {
  piles: {
    titre: 'Une pile, ça pousse', objet: 'À l’écran, fais briller une ampoule, puis fais-la griller.',
    accroche: 'Une télécommande prend deux piles, un gros jouet quatre. Pourquoi pas une seule partout ?',
    sais: 'Une pile pousse. À la suite, les poussées s’additionnent.',
    soir: 'Un jouet prend quatre piles. Tu en mets trois, toutes neuves : il ne marche pas du tout. Pourquoi ?',
    rappel: { q: 'Tu te souviens ? Que font deux piles posées à la suite ?', choix: [
      ['Elles poussent deux fois plus fort', 'ok', 'C’est ça.', '1,5 volt plus 1,5 volt : 3 volts.'],
      ['Elles poussent pareil, plus longtemps', 'non', 'Pas à la suite.', 'Bout à bout, les poussées s’additionnent.']] },
    ecrans: [
      { scene: 'piles', pose: { p: [1, 0, 0, 0] }, apres: { p: [1, 1, 0, 0] }, titre: 'Avec une pile, l’ampoule rougeoie à peine. J’en ajoute une. À ton avis ?', choix: [
        ['Elle brille plus fort', 'ok', 'Bien vu.', 'Deux piles à la suite poussent plus fort.'],
        ['Elle brille pareil, plus longtemps', 'non', '', 'Bout à bout, les deux poussées s’ajoutent.'],
        ['Elle grille', 'non', '', 'Pour la griller, il faudrait pousser encore plus. Tu vas pouvoir essayer.'],
        ['Je ne sais pas', '', 'Regarde : plus fort.', 'Bout à bout, les deux poussées s’ajoutent.']], bouton: 'À moi' },
      { scene: 'piles', pose: { p: [0, 0, 0, 0] }, titre: 'Ajoute des piles, une par une.', texte: 'Touche une place vide. À l’écran seulement, une barrette de métal remplace les piles absentes.', jeu: 'empiler' },
      { scene: 'piles', pose: { p: [1, 1, 0, 0] }, titre: 'Cette poussée s’appelle la tension.', texte: 'Elle se compte en <b>volts</b>. Une pile pousse à 1,5 volt. À la suite, on additionne.', bouton: 'Et si une pile est à l’envers ?' },
      { scene: 'piles', pose: { p: [1, -1, 1, 0], pour: 4.5 }, titre: 'Trois piles neuves, et ça rougeoie à peine. Trouve l’erreur.', texte: 'Touche une pile pour la retourner.', jeu: 'retourner' },
      { titre: 'Du plus doux au plus fort.', texte: 'Touche-les dans l’ordre de leur poussée.', jeu: 'ranger' },
      { scene: 'piles', pose: { p: [1, 1, 1, 0], pour: 6, trou: 1 }, effet: { vois: [[288, 237, 42, 28]], mot: [288, 130, 'Rien ne passe'] }, titre: 'Un jouet prend quatre piles à la suite. Tu en mets trois, toutes neuves. Que fait-il ?', regle: 'À la suite, un seul trou suffit à couper le chemin.', texte: 'Dans un jouet, pas de barrette pour remplacer la quatrième.', choix: [
        ['Il marche, moins fort', 'non', 'On pourrait le croire.', 'Mais regarde la place vide : c’est un trou dans le chemin.'],
        ['Rien du tout', 'ok', 'Rien : il reste un trou.', 'Sans barrette, la place vide coupe le chemin. Trois piles ont beau pousser, rien ne peut faire le tour.'],
        ['Il marche, moins longtemps', 'non', 'Non.', 'Regarde la place vide.']] }]
  },
  compteur: {
    titre: 'L’ampoule mange-t-elle le courant ?', objet: 'Compte les billes avant et après l’ampoule.',
    accroche: 'Une pile finit toujours par se vider. L’ampoule a-t-elle mangé tout le courant ?',
    sais: 'Il revient autant de courant qu’il en part.',
    soir: 'Une ampoule s’allume. Combien de courant ressort de l’autre côté : moins, autant, ou plus rien ?',
    rappel: { q: 'Tu te souviens ? Combien de courant ressort de l’ampoule ?', choix: [
      ['Un peu moins : elle en a mangé', 'non', 'Non.', 'Elle prend de l’énergie. Le courant, lui, revient en entier.'],
      ['Autant qu’il en est entré', 'ok', 'C’est ça.', 'S’il en revenait moins, c’est qu’il serait passé ailleurs.']] },
    ecrans: [
      { scene: 'compte', pose: {}, titre: 'Le courant traverse l’ampoule. Combien en ressort-il ?', texte: 'Les points lumineux sont des billes de courant.', choix: [
        ['Un peu moins', 'non', '', 'Presque tout le monde croit qu’il en manque. Vérifie-le toi-même.'],
        ['Autant qu’il en est entré', 'ok', 'Prouve-le.', 'Tu as quatre endroits pour compter.'],
        ['Plus rien', 'non', '', 'Si rien ne ressortait, comment ferait-il le tour ? Va compter.'],
        ['Je ne sais pas', '', 'Alors, on compte.', 'C’est le plus sûr.']], bouton: 'Compter' },
      { scene: 'compte', pose: {}, titre: 'Trouve l’endroit où il passe moins de courant.', texte: 'Touche un rond : on compte les billes qui passent.', jeu: 'compter' },
      { scene: 'velo', pose: {}, titre: 'Le courant ne s’use pas.', texte: 'Une chaîne de vélo revient toujours entière, et pourtant elle a fait tourner la roue. L’ampoule prend de l’<b>énergie</b>, pas du courant. Lui se compte en <b>ampères</b>.', bouton: 'Je vérifie' },
      { scene: 'deux', pose: {}, apres: { on: 1 }, suite: 'Alors, qui vide la pile ?', titre: 'Deux ampoules identiques, à la suite. Laquelle brillera le plus ?', regle: 'Dans une seule boucle, le courant est le même partout.', choix: [
        ['La première : elle se sert avant', 'non', 'Non.', 'Rien ne s’use en route : la deuxième en reçoit autant.'],
        ['Les deux pareil', 'ok', 'Même courant, même lumière.', 'Le même courant traverse les deux, au même moment.'],
        ['La dernière', 'non', 'Non.', 'Le même courant traverse les deux.']] },
      { scene: 'compte', pose: {}, apres: { vide: 1 }, effet: { mot: [88, 176, 'Pile vide'] }, titre: 'Alors, pourquoi une pile se vide-t-elle ?', regle: 'Le courant revient en entier. Ce que l’ampoule prend, c’est de l’énergie.', choix: [
        ['Elle a perdu ses billes de courant', 'non', 'Elles reviennent toutes.', 'Tu l’as compté : 12 partent, 12 reviennent.'],
        ['Elle n’a plus l’énergie de pousser', 'ok', 'Les billes sont là, pas la force.', 'C’est l’énergie qui est partie, en lumière et en chaleur.'],
        ['L’ampoule en a gardé un peu', 'non', 'Non.', 'Il en ressort autant qu’il en entre.']] },
      { scene: 'gardien', pose: { part: 10, revient: 8 }, titre: 'Tiens. 10 partent, et 8 reviennent.', texte: 'Rien ne se perd. Deux billes ont donc pris <b>un autre chemin</b>. Et si ce chemin, c’était toi ? Dans beaucoup de maisons, un gardien surveille ça. Bientôt, tu prendras son poste.' }]
  },
  grillepain: {
    titre: 'Pourquoi le grille-pain rougit', objet: 'Prends une caméra qui voit la chaleur.',
    accroche: 'Le même courant passe dans le cordon et dans le grille-pain. Pourquoi un seul des deux rougit ?',
    sais: 'Là où le courant est freiné, ça chauffe.',
    soir: 'Le cordon du grille-pain chauffe à peine, ses fils deviennent rouges. C’est pourtant le même courant. Pourquoi ?',
    rappel: { q: 'Tu te souviens ? Où est-ce que ça chauffe le plus ?', choix: [
      ['Là où le courant est le plus freiné', 'ok', 'C’est ça.', 'Un fil fin dans un grille-pain, ou un mauvais contact dans une prise.'],
      ['Là où le courant arrive en premier', 'non', 'L’ordre ne compte pas.', 'C’est le frein qui compte : un fil fin, un mauvais contact.']] },
    ecrans: [
      { scene: 'cuisine', pose: {}, titre: 'Cette loupe voit la chaleur. Promène-la.', texte: 'Glisse le doigt sur le dessin, ou touche les ronds.', jeu: 'camera' },
      { scene: 'cuisine', pose: { x: 236, y: 182 }, titre: 'C’est le même courant partout. Pourquoi seuls ces fils rougissent ?', choix: [
        ['Ils reçoivent plus de courant', 'non', '', 'Tu l’as compté : dans une boucle, c’est le même courant partout. Et freiner, ça chauffe.'],
        ['Ils freinent le courant', 'ok', 'Exact.', 'Et freiner, ça chauffe.'],
        ['Ils sont plus près de la prise', 'non', '', 'L’ordre ne compte pas. Et freiner, ça chauffe.'],
        ['Je ne sais pas', '', 'On va le sentir.', 'Du bout du doigt, mais à l’écran seulement.']], bouton: 'Essayer' },
      { scene: 'frein', pose: {}, titre: 'Frotte le fil fin, vite, avec le doigt.', texte: 'À l’écran seulement : un vrai fil, on n’y touche pas.', jeu: 'frotter' },
      { scene: 'frein', pose: { t: .85 }, titre: 'Ce frein s’appelle la résistance.', texte: 'Un gros fil freine peu : il chauffe à peine, sauf si trop de courant y passe. Un fil fin, d’un métal choisi pour ça, rougit. Elle se compte en <b>ohms</b>.', bouton: 'Et dans une maison ?' },
      { scene: 'salon', pose: { x: 185, y: 40 }, titre: 'Quelque chose chauffe trop, ici. Trouve-le.', texte: 'Promène la loupe.', jeu: 'camera2' },
      { scene: 'cuisine', pose: { sans: 1 }, apres: { sans: 1, hors: 1 }, effet: { geste: ['prise', 140, 50] }, titre: 'Une tranche est coincée dans le grille-pain. Que fais-tu ?', regle: 'Éteint n’est pas débranché : un fil peut encore te tuer.', choix: [
        ['Je la décroche avec un couteau', 'danger', 'Danger : la lame peut toucher un fil.', 'Et même grille-pain éteint, ce fil peut être sous tension.'],
        ['Je l’éteins et j’y vais avec les doigts', 'danger', 'Danger : éteint n’est pas débranché.', 'Un fil peut rester sous tension. Et c’est brûlant.'],
        ['Je débranche et je laisse refroidir', 'ok', 'Débranché d’abord, froid ensuite.', 'Débranché, il n’est plus relié à rien. Une fois froid, retourne-le et secoue doucement.']] }]
  },
  multiprise: {
    titre: 'Six trous, six appareils ?', objet: 'Prépare la soirée sans faire fondre la multiprise.',
    accroche: 'Ta multiprise a six trous. Peut-on y brancher six appareils ?',
    sais: 'Dans une multiprise, tout s’additionne. Sa limite est écrite dessus.',
    soir: 'Une multiprise a six trous. Pourquoi ne peut-on pas y brancher six radiateurs ?',
    rappel: { q: 'Tu te souviens ? Sur une multiprise, qu’est-ce qui compte ?', choix: [
      ['Le nombre d’appareils', 'non', 'Pas vraiment.', 'Six petits chargeurs passent. Deux bouilloires, non.'],
      ['Le total des watts', 'ok', 'C’est ça.', 'Il doit rester sous la limite écrite dessus.']] },
    ecrans: [
      { scene: 'multi', pose: {}, titre: 'Six trous. Peut-on y brancher six appareils ?', choix: [
        ['Oui, puisqu’il y a la place', 'non', '', 'Avoir la place ne suffit pas. Tu vas voir.'],
        ['Ça dépend lesquels', 'ok', 'Bien vu.', 'Voyons lesquels.'],
        ['Non, jamais', 'non', '', 'Parfois, ça passe. Tu vas voir.'],
        ['Je ne sais pas', '', 'Ça dépend lesquels.', 'Tu vas voir.']], bouton: 'Préparer la soirée' },
      { scene: 'multi', pose: {}, titre: 'Un film ce soir.', texte: 'Branche la télé, la box et la lampe.', jeu: 'soiree' },
      { scene: 'multi', pose: { m: ['tele', 'box', 'lampe', 'bouilloire'], mur: 'radiateur', autre: 1 }, titre: 'Dans ce cordon, tout s’additionne.', texte: 'Les <b>watts</b> disent ce que demande chaque appareil. Plus on en branche, plus il passe de courant, et même un gros fil finit par chauffer. La limite est écrite dessus, parfois plus basse que 3 500 W.', bouton: 'Je vérifie' },
      { scene: 'multi', pose: { m: ['bouilloire', 'radiateur'] }, effet: { mot: [255, 200, 'Rien n’a coupé'] }, suite: 'Et s’il me manque une place ?', titre: 'La limite est dépassée. La multiprise s’arrête-t-elle toute seule ?', regle: 'Une multiprise toute simple, ce sont des trous et un cordon : rien n’y surveille le courant.', choix: [
        ['Oui, toujours', 'danger', 'Danger : rien ne dit qu’elle va couper.', 'Beaucoup n’ont aucune sécurité.'],
        ['Oui, si elle a un interrupteur', 'danger', 'Danger : ce bouton ne surveille rien.', 'Il sert à l’éteindre, pas à la protéger.'],
        ['Pas forcément', 'ok', 'Elle chauffe, et elle ne dit rien.', 'Beaucoup n’ont aucune sécurité. Elle peut chauffer en silence, derrière un meuble, jusqu’à prendre feu.']] },
      { scene: 'multi', pose: { m: ['tele', 'box', 'lampe', 'chargeur'], plein: 1 }, apres: { m: ['tele', 'box', 'lampe', 'chargeur'] }, effet: { vois: [[292, 120, 48, 26]] }, suite: 'Et si ça sent le brûlé ?', titre: 'Tout est pris, et il te manque une place. Que fais-tu ?', regle: 'Tout ce qu’on y branche passe par le même cordon.', choix: [
        ['Je branche une multiprise sur l’autre', 'danger', 'Danger : un seul cordon porte tout.', 'Tout passe par le premier : il chauffe pour deux.'],
        ['Je débranche ce qui ne sert pas', 'ok', 'Et voilà, deux places.', 'Ou j’utilise une autre prise du mur. Une multiprise se branche toujours directement au mur.'],
        ['J’ajoute un bloc à trois trous', 'danger', 'Danger : c’est toujours le même cordon.', 'Tout passe par lui, bloc ou multiprise.']] },
      { scene: 'multi', pose: { m: ['bouilloire', 'radiateur'] }, apres: { m: ['bouilloire', 'radiateur'], coupe: 1 }, effet: { geste: ['coupe', 303, 214, 'Général coupé'] }, titre: 'La multiprise est brûlante et sent le brûlé. Que fais-tu ?', regle: 'Odeur de brûlé : on n’y touche pas, on coupe au tableau. Fumée, flammes : on sort.', choix: [
        ['Je la débranche vite, à la main', 'danger', 'Danger : le plastique a fondu.', 'Il ne protège plus tes doigts.'],
        ['Je coupe le disjoncteur général', 'ok', 'Coupé, sans la toucher.', 'Une fois froide, on la débranche avant de remettre le courant, et on la jette. Fondue dans la prise : on laisse coupé, électricien. <b>Fumée, flammes ? Tout le monde sort, on ferme la porte, 18 ou 112. Jamais d’eau.</b>'],
        ['Je verse de l’eau dessus', 'danger', 'Danger : l’eau conduit le courant.', 'Elle peut l’amener jusqu’à toi.']] }]
  },
  gardien: {
    titre: 'Prends le poste du gardien', objet: 'Compare ce qui part et ce qui revient. Coupe à temps.',
    accroche: '10 partent, 8 reviennent. Dans le tableau électrique, un gardien doit réagir. Et si c’était toi ?',
    sais: 'S’il revient moins de courant qu’il n’en part, le gardien coupe.',
    soir: 'Dans le tableau électrique, un gardien compare sans arrêt deux choses, et il coupe si elles sont différentes. Lesquelles ?',
    rappel: { grave: 1, q: 'Tu te souviens ? Quelqu’un touche les deux fils à la fois. Le gardien n’a pas bougé. Pourquoi ?', choix: [
      ['Il était cassé', 'non', 'Pas forcément.', 'Compte ce qui part et ce qui revient.'],
      ['Rien ne manquait au retour', 'ok', 'C’est ça.', 'Le courant passe de l’un à l’autre, à travers la personne. On peut en mourir : même neuf, le gardien ne voit pas tout.']] },
    ecrans: [
      { grave: 1, scene: 'gardien', pose: { part: 10, revient: 8 }, apres: { part: 10, revient: 8, fuite: 1 }, titre: '10 billes partent, 8 reviennent. Où sont passées les deux autres ?', texte: 'Dessin simplifié : dans une maison, le courant va et vient très vite. Tu verras ça à l’atelier.', choix: [
        ['L’appareil les a mangées', 'non', '', 'Le courant ne s’use pas. Regarde par où elles sont passées.'],
        ['Elles ont pris un autre chemin', 'ok', 'Exact.', 'Regarde par où.'],
        ['Elles sont en retard', 'non', '', 'Tout bouge en même temps : aucune ne traîne. Regarde par où elles sont passées.'],
        ['Je ne sais pas', '', 'Elles sont passées ailleurs.', 'Regarde par où.']], bouton: 'Prendre le poste' },
      { grave: 1, scene: 'gardien', pose: { part: 4, revient: 4, mystere: 1 }, titre: 'Tu es le gardien. Coupe s’il en manque.', texte: 'Le plus vite possible.', jeu: 'garder' },
      { grave: 1, scene: 'gardien', pose: { part: 50, revient: 47, coupe: 1 }, titre: 'Son vrai nom : le différentiel.', texte: 'Il compare l’aller et le retour. S’il en manque un tout petit peu trop, il coupe en moins de 0,3 seconde. On peut quand même être gravement blessé : <b>il limite l’accident, il ne l’efface pas.</b>', bouton: 'Et chez moi ?' },
      { scene: 'gardien', pose: {}, apres: { coupe: 1, part: 0, revient: 0 }, effet: { vois: [[106, 175, 17]], mot: [70, 236, 'Il a coupé'] }, suite: 'Et s’il coupe pour de vrai ?', titre: 'Dans le tableau, on le reconnaît à son petit bouton marqué T, ou Test. À quoi sert-il ?', regle: 'Un différentiel peut tomber en panne sans que ça se voie.', choix: [
        ['À couper en cas d’urgence', 'non', 'Pas vraiment.', 'Pour couper, on baisse le disjoncteur général.'],
        ['À vérifier qu’il coupe encore', 'ok', 'Il coupe net : il marche encore.', 'On appuie de temps en temps, comme l’indique sa notice : il doit couper net, puis on remonte la manette. Une partie du logement s’éteint : on prévient avant, et jamais si un appareil médical est branché. S’il ne coupe pas : électricien.'],
        ['À régler sa force', 'non', 'Non.', 'Il ne se règle pas.']] },
      { scene: 'gardien', pose: { part: 50, revient: 47, coupe: 1 }, apres: { part: 0, revient: 0, debranche: 1 }, effet: { mot: [298, 38, 'Débranchée'] }, suite: 'Il me protège de tout ?', titre: 'Le différentiel vient de couper. Personne n’est blessé. Que fais-tu ?', regle: 'S’il coupe, c’est qu’il a vu une fuite : on débranche, et on n’insiste pas.', choix: [
        ['Je le remonte jusqu’à ce qu’il tienne', 'danger', 'Danger : tu nourris la fuite.', 'Il a coupé parce qu’il en a vu une. Insister ne la répare pas.'],
        ['Je débranche les appareils, je le remonte une fois', 'ok', 'Débranche d’abord, remonte une seule fois.', '<b>Fil abîmé, appareil mouillé, eau au sol ? On n’y touche pas, on laisse coupé : électricien.</b> Sinon, mains sèches, rebranche les appareils un par un : celui qui refait tout couper, on ne s’en sert plus. Il recoupe sans rien de branché : électricien.'],
        ['Je bloque sa manette avec du ruban', 'danger', 'Danger : il a coupé pour une raison.', 'On ne force jamais une protection.']] },
      { grave: 1, scene: 'gardien', pose: {}, titre: 'Il ne remplace pas ta prudence.', texte: 'Il ne voit rien si tu touches deux fils à la fois : tu peux en mourir. Et des logements anciens n’en ont pas. <b>Un fil abîmé, on n’y touche jamais.</b>', bouton: 'Allumer la maison' }]
  }
});
LECONS.guirlande.rappel = { q: 'Tu te souviens ? La lampe du salon grille. Et le frigo ?', choix: [
  ['Il s’arrête aussi', 'non', 'Non.', 'À la maison, chaque appareil a son propre chemin.'],
  ['Il continue', 'ok', 'C’est ça.', 'Chacun son chemin. Dans une vieille guirlande, tout s’arrêterait.']] };
