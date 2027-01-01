// Quartier 7, « Le grand réseau » : dessins, jeux et textes. En relecture : aucun professionnel ne l'a encore relu.
// Ordre : fabriquer (une roue et un aimant), transporter (pousser fort), changer la poussée (deux bobines), équilibrer à chaque seconde, puis contourner une panne.
const RESEAU = ['barrage', 'pylone', 'transfo', 'equilibre', 'tempete'];
const pylone = (x, y, s = 1, c = '#8C95AB') => `<g transform="translate(${x} ${y}) scale(${s})" fill="none" stroke="${c}" stroke-width="3.4" stroke-linejoin="round"><path d="M-17 0L-5-92L0-104L5-92L17 0M-14-24L9-62M14-24L-9-62M-14-24H14M-27-66H27M-20-84H20"/><path d="M-26-66v9M26-66v9M-19-84v9M19-84v9" stroke="#8FD6C1" stroke-width="4"/></g>`;
const maison = (x, y, t = '#7A6855', s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-19-22L0-40L19-22Z" fill="#54483C"/><rect x="-15" y="-23" width="30" height="23" fill="${t}"/><rect x="-10" y="-17" width="8" height="9" fill="#12151F"/><rect x="3" y="-17" width="8" height="9" fill="#12151F"/><g class="lum"><rect x="-10" y="-17" width="8" height="9" fill="#FFD277"/><rect x="3" y="-17" width="8" height="9" fill="#FFD277"/></g></g>`;
const aimantRond = (r, cl = 'mag2') => `<g class="${cl}"><path d="M0 ${-r * .3}H${r * .84}V${r * .3}H0Z" fill="${NORD}"/><path d="M0 ${-r * .3}H${-r * .84}V${r * .3}H0Z" fill="${SUD}"/><circle r="${r * .14}" fill="#E9ECF3"/></g>`;
const bobineRonde = r => [-1, 1].map(s => [-1, 0, 1].map(i => `<path d="M${s * (r + 3)} ${i * 9 - 6}q${s * 9} 6 ${s * 2} 13" fill="none" stroke="#D79A6A" stroke-width="5" stroke-linecap="round"/>`).join('')).join('');
const roueAubes = (r, cl = 'roue2') => `<g class="${cl}">${[0, 45, 90, 135].map(a => `<path d="M${-r} 0H${r}" stroke="#C6CCDA" stroke-width="${r * .26}" stroke-linecap="round" transform="rotate(${a})"/>`).join('')}<circle r="${r * .34}" fill="#8C95AB"/></g>`;

SCENES.reseau = { h: 250, svg: svg(`${FOND}${etoiles}${sol(222, '#1B2030')}<path d="M-900 222H1260" stroke="#465069" stroke-width="4"/><path d="M0 222V96L30 58L58 84L84 62L128 222Z" fill="#343C58"/><path d="M96 222L150 176L212 206L262 170L330 200L360 182V222Z" fill="#262D42"/>
<g id="m-barrage"><circle class="halo" cx="78" cy="176" r="62" fill="url(#g-halo)"/><path d="M0 118H62V222H0Z" fill="#33597A"/><path class="lum" d="M0 118H62V222H0Z" fill="#5FA8D3"/><path d="M54 104H76L96 222H54Z" fill="#8C95AB"/><path d="M60 104V222" stroke="#C6CCDA" stroke-width="3" opacity=".6"/><path class="lum" d="M86 200Q104 200 108 220" stroke="#8CCBEE" stroke-width="9" fill="none"/><g transform="translate(116 204)"><g class="rr" style="transform-box:fill-box;transform-origin:center">${roueAubes(15, '')}</g></g></g>
<g id="m-pylone"><circle class="halo" cx="172" cy="96" r="58" fill="url(#g-halo)"/><path d="M66 106Q120 118 153 94M191 94Q236 124 292 112M66 116Q112 134 144 116M200 116Q240 142 292 124" fill="none" stroke="#5C667E" stroke-width="2.4"/><path class="lum" d="M66 106Q120 118 153 94M191 94Q236 124 292 112M66 116Q112 134 144 116M200 116Q240 142 292 124" fill="none" stroke="#FFB020" stroke-width="2.8"/>${pylone(172, 212, 1.3)}<circle class="lum" cx="172" cy="74" r="5" fill="#FF6B61"/></g>
<g id="m-transfo"><circle class="halo" cx="226" cy="198" r="40" fill="url(#g-halo)"/><rect x="206" y="182" width="40" height="38" rx="4" fill="#4E8F78"/><path d="M202 182H250" stroke="#8FD6C1" stroke-width="6" stroke-linecap="round"/><path d="M226 188l-7 13h7l-3 12 11-16h-7l3-9Z" fill="#12151F"/><path class="lum" d="M226 188l-7 13h7l-3 12 11-16h-7l3-9Z" fill="#FFD277"/></g>
<g id="m-equilibre"><circle class="halo" cx="312" cy="106" r="58" fill="url(#g-halo)"/><path d="M280 222V84H344V222Z" fill="#465069"/><rect x="286" y="90" width="52" height="38" rx="4" fill="#0E1118"/><path d="M294 122A18 18 0 0 1 330 122" fill="none" stroke="#5C667E" stroke-width="5"/><g class="lum"><path d="M305 105A18 18 0 0 1 319 105" fill="none" stroke="#34C76F" stroke-width="6"/><path d="M312 122V106" stroke="#fff" stroke-width="3" stroke-linecap="round"/></g></g>
<g id="m-tempete" class="petite"><circle class="halo" cx="312" cy="190" r="54" fill="url(#g-halo)"/>${maison(274, 220, '#7A6855', 1.05)}${maison(312, 220, '#8A5A4A', 1.2)}${maison(348, 220, '#6B7A90', 1.05)}</g>`, 250), poser: heros(RESEAU) };

/* ---------- 1. Le barrage ---------- */
SCENES.barrage = { svg: svg(`${FOND}${etoiles}<path d="M-900 200L-60 90L20 40L90 120L210 176L300 120L420 190H1260V300H-900Z" fill="#1E2538"/>${sol(250, '#2C5A4A')}
<path d="M-900 74H84V250H-900Z" fill="#3F7FA8"/><path d="M-900 74H80" stroke="#8CCBEE" stroke-width="4"/><path d="M72 58H100L126 250H72Z" fill="#8C95AB"/><path d="M80 58V250" stroke="#C6CCDA" stroke-width="4" opacity=".6"/><path d="M66 58H108" stroke="#C6CCDA" stroke-width="7" stroke-linecap="round"/>
<path d="M74 196H148V232H74Z" fill="#12151F"/><path d="M74 196H108V232H74Z" fill="#3F7FA8"/><path d="M118 250H1260V272H118Z" fill="#234A66"/><path class="jet" d="M106 214H142Q160 214 164 226" fill="none" stroke="#8CCBEE" stroke-linecap="round"/><path class="aval" d="M150 258H1260" stroke="#5FA8D3" stroke-width="7" stroke-dasharray="26 18"/>
<g class="vanne2"><path d="M110 60V198" stroke="#C98500" stroke-width="5"/><rect x="104" y="194" width="12" height="40" rx="3" fill="#FFB020"/><rect x="98" y="40" width="24" height="24" rx="6" fill="#FFB020"/><path d="M104 48H116M104 56H116" stroke="#7A4A00" stroke-width="3"/></g>
<path d="M186 214V130" stroke="#C6CCDA" stroke-width="8"/><g transform="translate(186 224)">${roueAubes(25)}</g><g transform="translate(186 118)"><circle r="36" fill="#1B2030" stroke="#465372" stroke-width="3"/>${bobineRonde(30)}${aimantRond(30)}</g>
<path class="fil" d="M226 118H270V198"/><path d="M236 212L270 197L304 212L338 197" fill="none" stroke="#8C95AB" stroke-width="3"/><path class="flux va-vient" d="M226 118H270V198"/>${[0, 1, 2, 3].map(i => `<g class="mais m${i}">${maison(236 + i * 34, i % 2 ? 236 : 250, ['#7A6855', '#8A5A4A', '#6B7A90', '#7A6855'][i], 1.06)}</g>`).join('')}`),
  poser(r, { v = 0, ang = 0, l = 0 }) { // v : ouverture, l : vitesse de la roue, donc lumière ; de 0 à 1
    r.querySelector('.vanne2').style.transform = `translateY(${-v * 34}px)`; r.querySelector('.jet').style.strokeWidth = v * 24; r.querySelector('.jet').style.display = v > .02 ? '' : 'none'; r.querySelector('.aval').style.opacity = v * .8; r.querySelector('.aval').style.strokeDashoffset = -ang * 14;
    r.querySelector('.roue2').style.transform = r.querySelector('.mag2').style.transform = `rotate(${ang}rad)`; r.querySelector('.flux').style.opacity = l; const n = allumeesVillage(l); for (let i = 0; i < 4; i++) r.querySelector(`.m${i} g`).classList.toggle('on', i < n);
  } };
const allumeesVillage = l => Math.floor(l * 4 + .1); // quatre maisons : la dernière s'allume quand la roue est presque à fond
JEUX.vanne = c => {
  let v = 0, l = 0, ang = 0, n = 0;
  c.corps2('<label class="regle" for="vanne">Ouvre la vanne</label><input type="range" id="vanne" min="0" max="100" step="5" value="0">');
  const d = $('#vanne'), maj = () => { v = d.value / 100; d.setAttribute('aria-valuetext', `Ouverte à ${d.value} %`); }; d.oninput = maj; maj();
  c.glisser((x, y) => { d.value = (232 - y) / 34 * 100; maj(); });
  const stop = boucler(dt => {
    l += (v - l) * Math.min(1, dt * 1.7); ang += l * dt * 8; c.poser({ v, ang, l }); const m = allumeesVillage(l); if (m === n) return;
    if (m > n) note(m); n = m; if (n < 4) return c.dire('', n ? `${pl(n, 'maison')} sur 4.` : 'Tout s’éteint.', n ? 'L’eau pousse la roue, et la roue fait tourner l’aimant. Ouvre encore.' : 'La roue ne tourne plus assez.');
    stop(); c.arreter(); c.corps2(''); lueur(); son('fete'); c.poser({ v: 1, ang, l: 1 }); c.fini('juste', 'Tout le village est allumé.', 'Tu as déjà vu ce rond qui tourne : c’est ta dynamo, en géant.');
  });
};

// Ce qui fait tourner l'aimant, ou pas. quoi : vent | vapeur | soleil ; chauffe (pour la vapeur) : atome | feu
SCENES.centrales = { svg: svg(`${FOND}${etoiles}${sol(250, '#2C5A4A')}
<g class="q-vent"><path d="M172 250L177 104H183L188 250Z" fill="#E9ECF3"/><rect x="164" y="92" width="48" height="20" rx="8" fill="#C6CCDA"/><g transform="translate(166 102)"><g class="helice">${[0, 120, 240].map(a => `<path d="M0 0Q12-44 0-90Q-10-40 0 0Z" fill="#E9ECF3" stroke="#8C95AB" stroke-width="1.5" transform="rotate(${a})"/>`).join('')}<circle r="8" fill="#8C95AB"/></g></g><path d="M20 70H88M10 96H70M28 124H84" stroke="#8CCBEE" stroke-width="5" stroke-linecap="round" opacity=".7"/><g transform="translate(284 104)"><circle r="42" fill="#1B2030" stroke="#465372" stroke-width="3"/>${bobineRonde(34)}${aimantRond(34)}</g><path d="M214 102H240" stroke="#5C667E" stroke-width="3" stroke-dasharray="4 5"/></g>
<g class="q-vapeur"><rect x="34" y="110" width="104" height="104" rx="16" fill="#5C667E"/><path d="M44 150Q56 143 68 150T92 150T116 150T128 150V198Q128 206 120 206H52Q44 206 44 198Z" fill="#3F7FA8"/><circle cx="64" cy="176" r="5" fill="#8CCBEE"/><circle cx="88" cy="166" r="4" fill="#8CCBEE"/><circle cx="106" cy="184" r="5" fill="#8CCBEE"/><path d="M86 110V84H190V108" fill="none" stroke="#8C95AB" stroke-width="16" stroke-linejoin="round"/><path d="M190 104L176 128M190 104V130M190 104L204 128" stroke="#E9ECF3" stroke-width="6" stroke-linecap="round" opacity=".85"/><g transform="translate(200 160)">${roueAubes(30)}</g><path d="M232 160H252" stroke="#C6CCDA" stroke-width="9"/><g transform="translate(292 160)"><circle r="42" fill="#1B2030" stroke="#465372" stroke-width="3"/>${bobineRonde(34)}${aimantRond(34)}</g>
<g class="c-feu"><path d="M48 250q-6-20 8-32q2 12 9 14q-2-16 10-22q0 12 12 18q0-12 8-16q2 14 12 20q8 8 2 18Z" fill="#FF8F6B"/><path d="M62 250q0-12 8-16q4 8 10 6q2-8 8-10q0 8 6 12v8Z" fill="#FFD277"/></g><g class="c-atome">${[56, 72, 88, 104, 120].map(x => `<path d="M${x} 222V246" stroke="#8FD6C1" stroke-width="8" stroke-linecap="round"/>`).join('')}<path d="M40 248H132" stroke="#C6CCDA" stroke-width="5"/></g></g>
<g class="q-soleil"><circle cx="66" cy="64" r="60" fill="url(#g-halo)"/><circle cx="66" cy="64" r="24" fill="#FFD277"/><path d="M96 82L132 104M88 96L116 122M100 66L142 78" stroke="#FFD277" stroke-width="5" stroke-linecap="round"/><path d="M118 214L164 116H266L236 214Z" fill="#2A4F86" stroke="#C6CCDA" stroke-width="5" stroke-linejoin="round"/><path d="M149 214L193 116M178 214L217 116M207 214L241 116M134 180H246M149 148H256" stroke="#6E93C9" stroke-width="3"/><path d="M186 214V250" stroke="#8C95AB" stroke-width="8"/><path class="fil" d="M240 196H284V182"/>${ampoule(284, 104, '', .72)}</g>`),
  poser(r, { quoi = 'vent', chauffe = 'feu' }) { for (const k of ['vent', 'vapeur', 'soleil']) r.querySelector('.q-' + k).style.display = k === quoi ? '' : 'none'; for (const k of ['feu', 'atome']) r.querySelector('.c-' + k).style.display = k === chauffe ? '' : 'none'; r.querySelectorAll('.mag2,.roue2,.helice').forEach(e => e.classList.add('tourne')); r.querySelector('.amp').classList.add('on'); } };
JEUX.trierCentrales = c => paquet(c, { non: 'Rien ne tourne', oui: 'Ça tourne', vu() {}, cartes: [
  { texte: 'Une éolienne', oui: true, pourquoi: 'Le vent pousse les pales, et l’aimant tourne là-haut, derrière elles.', vignette: ['centrales', { quoi: 'vent' }] },
  { texte: 'Une centrale nucléaire', oui: true, pourquoi: 'L’atome ne sert qu’à chauffer de l’eau. La vapeur pousse la roue, comme un geyser.', vignette: ['centrales', { quoi: 'vapeur', chauffe: 'atome' }] },
  { texte: 'Des panneaux solaires', oui: false, pourquoi: 'Aucune pièce ne bouge : la lumière pousse directement les billes. C’est la grande exception.', vignette: ['centrales', { quoi: 'soleil' }] },
  { texte: 'Une usine qui brûle des poubelles', oui: true, pourquoi: 'Du feu, de l’eau, de la vapeur, une roue. Avec du bois ou du charbon, c’est la même histoire.', vignette: ['centrales', { quoi: 'vapeur' }] }],
verdict: bon => [bon ? 'juste' : 'non', bon ? 'Exact.' : 'Eh non.'], fin: (g, v, t) => c.fini(g, v, t) });

/* ---------- 2. La haute tension ---------- */
// Une petite ville (20 mégawatts) au bout de 100 km de ligne triphasée, 10 ohms par fil. Rend la part perdue en chaleur dans les fils.
const POUSSEES = [20, 63, 225];                     // en milliers de volts
const courantLigne = kv => 20e6 / (Math.sqrt(3) * kv * 1000), perdu = kv => 3 * 10 * courantLigne(kv) ** 2 / 20e6;
const COLONNES = 5;
SCENES.transport = { svg: svg(`${FOND}${etoiles}<path d="M-900 214L20 150L120 196L230 140L330 188L1260 150V300H-900Z" fill="#1E2538"/>${sol(244, '#2C5A4A')}
${pylone(104, 248, 1.12)}${pylone(180, 248, 1.12)}${pylone(256, 248, 1.12)}<g class="lignes" fill="none" stroke-width="5" stroke-linecap="round"><path d="M34 192Q56 198 75 184Q113 208 151 184Q189 208 227 184Q262 206 286 194"/><path d="M34 182Q90 188 125 164Q163 188 201 164Q239 188 277 164L286 169"/></g><path class="flux va-vient" d="M34 192Q56 198 75 184Q113 208 151 184Q189 208 227 184Q262 206 286 194"/>
<g class="vagues" fill="none" stroke="#FF6B61" stroke-width="4" stroke-linecap="round">${[112, 188].map(x => `<path d="M${x} 142q-7-9 0-18t0-18M${x + 16} 142q-7-9 0-18t0-18"/>`).join('')}</g>
<g transform="translate(2 0)"><path d="M-900 180H50V250H-900Z" fill="#465069"/><circle cx="22" cy="212" r="22" fill="#1B2030" stroke="#8C95AB" stroke-width="3"/><g transform="translate(22 212)">${roueAubes(16)}</g></g>
<rect x="284" y="92" width="900" height="158" fill="#465069"/>${Array.from({ length: 20 }, (_, i) => { const x = 292 + i % COLONNES * 13, y = 102 + Math.floor(i / COLONNES) * 34; return `<rect x="${x}" y="${y}" width="9" height="20" rx="1.5" fill="#12151F"/><rect class="vitre" x="${x}" y="${y}" width="9" height="20" rx="1.5" fill="#FFD277"/>`; }).join('')}
<rect x="272" y="176" width="40" height="74" rx="4" fill="#4E8F78"/><path d="M268 176H316" stroke="#8FD6C1" stroke-width="6" stroke-linecap="round"/><path d="M293 190l-9 19h9l-4 17 14-22h-9l4-14Z" fill="#12151F"/>
<rect class="cartel" x="112" y="262" width="136" height="28" rx="8" fill="#12151F"/><text class="t kv" x="180" y="281" text-anchor="middle"></text>`),
  poser(r, { kv, l = 0, chaud = 0 }) { // l : part des lumières allumées en ville ; chaud : chaleur dans les fils, de 0 à 1
    r.querySelector('.lignes').style.stroke = `color-mix(in srgb,#FF4A3D ${chaud * 100}%,#8C95AB)`; r.querySelector('.vagues').style.opacity = chaud > .1 ? Math.min(1, chaud * 1.4) : 0; r.querySelector('.roue2').classList.toggle('tourne', !!kv);
    const f = r.querySelector('.flux'); f.style.opacity = kv ? 1 : 0; if (kv) f.style.strokeDasharray = `0 ${(17 * courantLigne(20) / courantLigne(kv)).toFixed(1)}`; // moins de courant, billes plus rares
    r.querySelector('.cartel').style.display = kv ? '' : 'none'; r.querySelector('.kv').textContent = kv ? `${kv} 000 volts` : ''; r.querySelectorAll('.vitre').forEach((e, i) => { e.style.display = i < Math.round(l * 20) ? '' : 'none'; });
  } };
JEUX.transporter = c => {
  const vus = new Set(); let stop = null;
  const DITS = { 20: ['non', 'La moitié est perdue en route.', 'Pousser doucement demande beaucoup de billes. Elles frottent, les fils chauffent, et la chaleur part dans le vent.'], 63: ['', 'Déjà bien mieux : 95 lumières sur 100.', 'On pousse 3 fois plus fort, il faut 3 fois moins de billes. Et les fils chauffent 10 fois moins.'] };
  c.corps2(`<div class="puces">${POUSSEES.map(k => `<button class="puce" data-kv="${k}" aria-pressed="false"><b>${k} 000</b><span>volts</span></button>`).join('')}</div>`); c.poser({});
  c.panneau.querySelectorAll('.puce').forEach(b => { b.onclick = () => {
    stop?.(); son('clic'); c.dire(); const kv = +b.dataset.kv, vise = 1 - perdu(kv), brule = Math.min(1, perdu(kv) * 2); let t = 0; vus.add(kv); c.panneau.querySelectorAll('.puce').forEach(x => x.setAttribute('aria-pressed', x === b));
    stop = boucler(dt => {
      t = REDUIT ? 1 : Math.min(1, t + dt * 1.1); c.poser({ kv, l: vise * t, chaud: brule * t }); if (t < 1) return; stop(); stop = null;
      if (kv < 225) { son(kv === 20 ? 'faux' : 'juste'); return c.dire(...DITS[kv]); }
      if (vus.size < 2) { son('juste'); return c.dire('', 'Presque tout arrive.', 'Compare : envoie la même chose avec 20 000 volts.'); }
      lueur(); son('fete'); c.corps2(''); c.fini('juste', 'Presque tout arrive.', 'Plus de 99 lumières sur 100. On pousse très fort, avec peu de billes, et les fils restent presque froids.');
    });
  }; });
};

/* ---------- 3. Le transformateur ---------- */
const TOURS_G = 6, VOLTS_G = 12;                    // la bobine de gauche ne change pas : 6 tours, 12 volts
const voltsSortie = tours => tours * VOLTS_G / TOURS_G, verdictBobine = (v, veut) => v === veut ? 'bon' : v < veut ? 'peu' : v < veut * 1.5 ? 'fort' : 'grille';
const enroule = (x, n) => { const pas = Math.min(13, 92 / n); return Array.from({ length: n }, (_, i) => { const y = 150 + (i - (n - 1) / 2) * pas; return `M${x - 25} ${(y + 2).toFixed(1)}L${x + 25} ${(y - 2).toFixed(1)}`; }).join(''); };
SCENES.bobines = { svg: svg(`${MUR}<path d="M118 78H242V222H118Z" fill="none" stroke="#5C667E" stroke-width="34" stroke-linejoin="round"/><path class="champ" d="M118 78H242V222H118Z" fill="none" stroke="#8FD6C1" stroke-width="5" stroke-linecap="round" stroke-dasharray="14 17"/>
<path class="fil" d="M93 112H40V122M93 188H40V178"/><path class="flux va-vient fg" d="M93 112H40V188H93"/><path class="fil" d="M267 112H282V214H306V190M267 188V240H330V160H320"/><path class="flux va-vient fd" d="M267 112H282V214H306V190"/>
<g class="s-prise"><circle cx="40" cy="150" r="28" fill="#E9ECF3"/><path d="M24 150q8-17 16 0t16 0" fill="none" stroke="#14171F" stroke-width="5" stroke-linecap="round"/></g><g class="s-pile"><rect x="22" y="122" width="36" height="60" rx="7" fill="url(#g-pile)"/><rect x="22" y="122" width="36" height="20" rx="7" fill="#FFB020"/><rect x="32" y="114" width="16" height="9" rx="2" fill="#C6CCDA"/><path d="M40 126v12M34 132h12M34 170h12" stroke="#14171F" stroke-width="3.5" stroke-linecap="round"/></g>
<path class="bg" stroke="#D79A6A" stroke-width="5.5" stroke-linecap="round"/><path class="bd" stroke="#D79A6A" stroke-width="5.5" stroke-linecap="round"/>${ampoule(306, 104, '', .86)}
<g class="ng"><text class="t" x="118" y="268" text-anchor="middle">6 tours</text><text class="t" x="118" y="286" text-anchor="middle">12 volts</text></g><text class="t nd" x="242" y="268" text-anchor="middle"></text><text class="t vd" x="242" y="286" text-anchor="middle"></text><g class="etiq2"><rect x="256" y="20" width="100" height="26" rx="8" fill="#12151F"/><text class="t veut" x="306" y="38" text-anchor="middle"></text></g>`),
  poser(r, { d = 3, veut, on, pile, volts = 1 }) { // on : branché ; pile : source à un seul sens, donc rien ne passe
    const v = voltsSortie(d), passe = on && !pile, k = veut ? verdictBobine(v, veut) : 'bon', a = r.querySelector('.amp');
    r.querySelector('.bg').setAttribute('d', enroule(118, TOURS_G)); r.querySelector('.bd').setAttribute('d', enroule(242, d)); r.querySelector('.ng').style.display = volts ? '' : 'none'; r.querySelector('.nd').textContent = volts ? pl(d, 'tour') : ''; r.querySelector('.vd').textContent = passe && volts ? `${v} volts` : '';
    r.querySelector('.s-prise').style.display = pile ? 'none' : ''; r.querySelector('.s-pile').style.display = pile ? '' : 'none'; r.querySelector('.etiq2').style.display = veut ? '' : 'none'; r.querySelector('.veut').textContent = veut ? `Il faut ${veut} volts` : '';
    r.querySelector('.fg').style.opacity = passe ? 1 : 0; r.querySelector('.fd').style.opacity = passe && k !== 'grille' ? 1 : 0; r.querySelector('.champ').style.opacity = on ? 1 : 0; r.querySelector('.champ').classList.toggle('bat', !!passe);
    a.classList.toggle('on', !!passe && (k === 'bon' || k === 'fort')); a.querySelector('.fila').style.stroke = passe && k === 'peu' ? '#FFB020' : passe && k === 'grille' ? '#12151F' : ''; a.querySelector('.verre').style.fill = passe && k === 'grille' ? '#4A505C' : passe && k === 'peu' ? '#5A4A33' : ''; a.querySelector('.halo').style.transform = passe && k === 'fort' ? 'scale(1.5)' : '';
  } };
// Le poste au coin de la rue, sa grille, et un ballon tombé dedans.
SCENES.poste = { svg: svg(`${FOND}${etoiles}${sol(250, '#39445F')}<path d="M-900 250H1260" stroke="#5C667E" stroke-width="4"/><rect x="96" y="112" width="150" height="126" rx="8" fill="#4E8F78"/><path d="M112 128V224M130 128V224M148 128V224M194 128V224M212 128V224M230 128V224" stroke="#3B7A64" stroke-width="7" stroke-linecap="round"/><path d="M106 238V250M236 238V250" stroke="#5C667E" stroke-width="12"/>${[122, 171, 220].map(x => `<path d="M${x} 112V74" stroke="#C6CCDA" stroke-width="7"/><path d="M${x - 11} 104H${x + 11}M${x - 9} 94H${x + 9}M${x - 7} 84H${x + 7}" stroke="#8FD6C1" stroke-width="6" stroke-linecap="round"/><path d="M${x} 74Q${x + 30} 40 ${x + 200} 22" fill="none" stroke="#8C95AB" stroke-width="3"/>`).join('')}
<circle cx="288" cy="232" r="18" fill="#E9ECF3"/><path d="M288 222l9 7-3 11h-12l-3-11Z" fill="#14171F"/><path d="M288 222V214M297 229l8-3M294 240l5 7M282 240l-5 7M279 229l-8-3" stroke="#14171F" stroke-width="2.5"/>
<g stroke="#8C95AB" stroke-width="2.500" opacity=".8">${Array.from({ length: 24 }, (_, i) => `<path d="M${-10 + i * 17} 150V262"/>`).join('')}</g><path d="M-900 150H1260M-900 206H1260M-900 262H1260" stroke="#8C95AB" stroke-width="5"/><path d="M24 142V268M336 142V268" stroke="#C6CCDA" stroke-width="8" stroke-linecap="round"/>
<path d="M58 164L96 230H20Z" fill="#FFB020" stroke="#14171F" stroke-width="5" stroke-linejoin="round"/><path d="M61 178l-12 24h10l-5 18 16-25h-10l6-17Z" fill="#14171F"/>`), poser() {} };
// Un cerf-volant pris dans une ligne, et sa ficelle qui descend jusqu'au sol.
SCENES.cerfvolant = { svg: svg(`${FOND}${etoiles}<path d="M-900 226Q-200 196 120 222T1260 210V262H-900Z" fill="#1E2538"/>${sol(252, '#2C5A4A')}<path d="M-900 84Q-500 130-100 102Q96 134 292 102Q480 134 700 102H1260M-900 120Q-500 166-114 138Q82 170 278 138Q480 170 686 138H1260" fill="none" stroke="#FFB020" stroke-width="3.5"/>${pylone(330, 252, 2)}${pylone(-62, 252, 2)}
<path class="ficelle" fill="none" stroke="#E9ECF3" stroke-width="2.5"/><g transform="translate(196 116) rotate(24)"><path d="M0-34L22 0L0 38L-22 0Z" fill="#FF8F6B"/><path d="M0-34V38M-22 0H22" stroke="#C4566A" stroke-width="3"/><path d="M0 38q12 10 2 20t4 18" fill="none" stroke="#8FD6C1" stroke-width="4"/></g><g class="gars bouge">${gens(92, 254, '#5FA8D3', 1.9)}</g>`), poser(r, { lache }) { r.querySelector('.ficelle').setAttribute('d', `M184 150Q182 196 ${lache ? '172 210T168 238' : '146 206T104 214'}`); r.querySelector('.gars').style.transform = lache ? 'translate(-60px,38px)' : ''; } };
// Un groupe électrogène qu'on veut brancher sur une prise, la boîte de la rue, et quelqu'un sur la ligne.
SCENES.groupe = { svg: svg(`${FOND}${etoiles}${sol(250, '#39445F')}<path d="M-900 250H1260" stroke="#5C667E" stroke-width="4"/><path d="M-10 146L47 96L104 146Z" fill="#54483C"/><rect x="0" y="146" width="94" height="104" fill="#7A6855"/><rect class="vitre" x="12" y="164" width="28" height="28" rx="2" fill="#FFD277"/><rect x="62" y="196" width="26" height="54" fill="#54483C"/>
<path class="fil" d="M60 232H46V214"/><rect x="38" y="204" width="16" height="16" rx="3" fill="#E9ECF3"/><g transform="translate(174 250)"><rect x="-18" y="-40" width="60" height="32" rx="6" fill="#E0342F"/><rect x="-24" y="-46" width="72" height="8" rx="4" fill="#8C95AB"/><circle cx="-8" cy="-6" r="7" fill="#14171F" stroke="#C6CCDA" stroke-width="3"/><circle cx="32" cy="-6" r="7" fill="#14171F" stroke="#C6CCDA" stroke-width="3"/></g><path class="fil dedans" d="M156 232H54"/><g class="baladeuse" transform="translate(24 0)"><circle cx="160" cy="168" r="54" fill="url(#g-halo)"/><path d="M160 204V178" stroke="#C6CCDA" stroke-width="5"/><circle cx="160" cy="168" r="11" fill="#FFD277"/></g>
<g transform="translate(26 0)"><rect x="212" y="196" width="46" height="54" rx="5" fill="#4E8F78"/><path d="M206 196H264" stroke="#8FD6C1" stroke-width="7" stroke-linecap="round"/><path d="M236 206l-9 17h9l-4 15 14-20h-9l4-12Z" fill="#12151F"/></g><path d="M320 250V60M298 76H342" stroke="#7A5530" stroke-width="9" stroke-linecap="round"/><path class="fil" d="M94 160Q170 190 250 192"/><path class="fil" d="M274 192Q292 150 304 74H420"/>${gens(338, 136, '#FFB020', 1.6)}<path d="M320 130h18" stroke="#C6CCDA" stroke-width="4"/>`),
  poser(r, { hors }) { r.querySelector('.dedans').style.display = hors ? 'none' : ''; r.querySelector('.baladeuse').style.display = hors ? '' : 'none'; r.querySelector('.vitre').style.fill = hors ? '#39445F' : ''; } };
const AMPOULES = [6, 24];
JEUX.bobiner = c => {
  let i = 0, d = TOURS_G;
  const regler = () => {
    const veut = AMPOULES[i]; c.titrer(i ? 'Celle-ci veut 24 volts.' : 'Cette ampoule veut 6 volts.', i ? 'Deux fois plus que ce que tu envoies. Est-ce possible ?' : 'Tu envoies 12 volts à gauche. Combien de tours faut-il à droite ?'); c.dire(); c.poser({ d, veut });
    c.corps2(`<label class="regle" for="tours">Tours de fil à droite : <span id="nt"></span></label><input type="range" id="tours" min="1" max="14" step="1" value="${d}"><button class="btn clair" id="lancer">Brancher</button>`);
    const e = $('#tours'), maj = () => { d = +e.value; e.setAttribute('aria-valuetext', pl(d, 'tour')); $('#nt').textContent = d; c.poser({ d, veut }); c.dire(); }; e.oninput = maj; maj(); $('#lancer').onclick = brancher;
  };
  const brancher = () => {
    const veut = AMPOULES[i], v = voltsSortie(d), k = verdictBobine(v, veut); c.poser({ d, veut, on: 1 });
    if (k !== 'bon') { son(k === 'grille' ? 'grille' : 'faux'); c.corps2(''); return c.dire('non', k === 'peu' ? 'Pas assez fort.' : k === 'fort' ? 'Trop fort.' : 'Grillée.', `Avec ${pl(d, 'tour')} à droite, il sort ${v} volts. ${k === 'peu' ? `Elle en veut ${veut}.` : k === 'fort' ? 'Elle brille trop, et elle grillera plus vite.' : 'Heureusement, on en a d’autres.'}`, ['Changer le nombre de tours', () => { son('clic'); regler(); }], true); }
    c.corps2(''); i++; if (i < AMPOULES.length) { son('juste'); return c.dire('juste', 'Pile 6 volts.', 'Moitié moins de tours, moitié moins de volts.', ['Une autre ampoule', () => { son('clic'); regler(); }], true); }
    lueur(); son('fete'); c.fini('juste', '24 volts !', 'Deux fois plus de tours, deux fois plus de volts. <b>À l’écran seulement : sur une prise, ces bobines prendraient feu.</b>');
  };
  regler();
};

/* ---------- 4. L'équilibre ---------- */
// La soirée : [seconde du jeu, demande visée, heure affichée, ce qui se passe]. La demande glisse vers sa cible en 3 secondes.
const SOIREE = [[0, 40, '18 h 00', 'La soirée commence.'], [4, 56, '18 h 30', 'On rentre, on allume.'], [11, 86, '19 h 00', 'Toutes les plaques en même temps.'], [19, 68, '20 h 00', 'On passe à table.'], [26, 90, '21 h 45', 'Mi-temps du match : un million de bouilloires.'], [33, 44, '1 h 00', 'Tout le monde dort.']], FIN_SOIREE = 40;
const etapeSoiree = t => SOIREE.findLastIndex(e => t >= e[0]);
const demande = t => { const i = etapeSoiree(t), [t0, a] = SOIREE[i], de = i ? SOIREE[i - 1][1] : a, k = Math.min(1, (t - t0) / 3); return de + (a - de) * k * k * (3 - 2 * k); };
// Plus on a raté, plus l'aiguille est douce. Jamais sous .75 : sinon, on gagnerait sans rien toucher.
const douceur = rates => Math.max(.75, 1 - rates * .125);
const departReseau = (doux = 1) => ({ t: 0, f: 50, p: 40, doux, vert: 0 });
// vanne : ce que le joueur demande au barrage, de 0 à 100. L'aiguille suit l'écart entre ce qu'on fabrique et ce qu'on consomme. Rend null, 'bas', 'haut' ou 'fini'.
function pasReseau(e, vanne, dt) {
  e.t += dt; e.conso = demande(e.t); e.p += (vanne - e.p) * Math.min(1, dt * 2.4); e.f += (50 + (e.p - e.conso) * .032 * e.doux - e.f) * Math.min(1, dt * 1.1); if (Math.abs(e.f - 50) <= .2) e.vert += dt;
  return e.f < 49 ? 'bas' : e.f > 51 ? 'haut' : e.t >= FIN_SOIREE ? 'fini' : null;
}
const angleHz = f => Math.max(-78, Math.min(78, (f - 50) * 66)), pointHz = (f, r) => { const a = (angleHz(f) - 90) * Math.PI / 180; return `${(180 + r * Math.cos(a)).toFixed(1)} ${(138 + r * Math.sin(a)).toFixed(1)}`; };
const arcHz = (a, b, r = 88) => `M${pointHz(a, r)}A${r} ${r} 0 0 1 ${pointHz(b, r)}`;
SCENES.pupitre = { svg: svg(`${MUR}<rect x="14" y="14" width="332" height="146" rx="16" fill="#12151F" stroke="#465069" stroke-width="3"/><g fill="none" stroke-width="15"><path d="${arcHz(48.9, 51.1)}" stroke="#A32020"/><path d="${arcHz(49.2, 50.8)}" stroke="#C98500"/><path d="${arcHz(49.8, 50.2)}" stroke="#34C76F"/></g>
<text class="t" x="180" y="37" text-anchor="middle" style="font-size:17px">50</text><text class="t" x="112" y="132" text-anchor="middle">49</text><text class="t" x="248" y="132" text-anchor="middle">51</text><g class="aig2"><path d="M180 138V62" stroke="#fff" stroke-width="5" stroke-linecap="round"/></g><circle cx="180" cy="138" r="9" fill="#E9ECF3"/><text class="t heure" x="28" y="38"></text>
<text class="t" x="16" y="186">On fabrique</text><rect x="120" y="172" width="226" height="18" rx="9" fill="#12151F"/><rect class="b-p" x="120" y="172" height="18" rx="9" fill="#5FA8D3"/><text class="t" x="16" y="214">On consomme</text><rect x="120" y="200" width="226" height="18" rx="9" fill="#12151F"/><rect class="b-c" x="120" y="200" height="18" rx="9" fill="#FFB020"/>
<path d="M-900 300V252H20V236H72V258H96V230H150V250H172V238H226V256H250V232H300V248H322V238H1260V300Z" fill="#343C58"/>${Array.from({ length: 24 }, (_, i) => `<rect class="vitre" x="${26 + i % 12 * 27}" y="${264 + (i > 11 ? 18 : 0)}" width="11" height="10" rx="1.5" fill="#FFD277"/>`).join('')}`),
  poser(r, { f = 50, p = 40, conso = 40, t = 0, noir, heure }) {
    r.querySelector('.aig2').style.transform = `rotate(${angleHz(f)}deg)`; r.querySelector('.aig2').style.transformOrigin = '180px 138px'; r.querySelector('.b-p').setAttribute('width', 2.26 * p); r.querySelector('.b-c').setAttribute('width', 2.26 * conso); r.querySelector('.heure').textContent = heure ?? SOIREE[etapeSoiree(t)][2];
    r.querySelectorAll('.vitre').forEach((e, i) => { e.style.display = !(noir && (noir > 1 || i % 12 > 7)) && (i * 7) % 24 < conso * .25 ? '' : 'none'; });
  } };
let ratesSoiree = 0; // gardé si on quitte puis revient : l'aide reste
JEUX.equilibrer = c => {
  let vanne = 40;
  const FINS = { bas: ['L’aiguille est sous 49.', 'Il manquait du courant : on a coupé un quartier pour sauver les autres. Dès que la barre jaune s’allonge, ouvre la vanne.'], haut: ['L’aiguille est au-dessus de 51.', 'Trop de courant : les centrales se débranchent pour ne pas casser. Dès que la barre jaune raccourcit, ferme la vanne.'] };
  const pret = () => { c.titrer('Garde l’aiguille dans le vert.', 'Avec la vanne, garde la barre bleue aussi longue que la jaune.'); c.dire(); vanne = 40; c.poser({}); c.corps2('<button class="btn clair fixe" id="lancer">Commencer la soirée</button>'); $('#lancer').onclick = () => { son('clic'); jouerSoiree(); }; };
  const jouerSoiree = auto => {
    c.dire(); c.corps2(auto ? '' : `<label class="regle fixe" for="vanne">Vanne du barrage</label><input type="range" id="vanne" min="0" max="100" step="2" value="${vanne}">`);
    const d = $('#vanne'), e = departReseau(auto ? 1 : douceur(ratesSoiree)); let dit = -1; if (d) { d.oninput = () => { vanne = +d.value; }; d.setAttribute('aria-label', 'Vanne du barrage'); d.focus({ preventScroll: true }); }
    const stop = boucler(dt => {
      const x = auto ? pasReseau(e, demande(e.t + .4), dt * 2) : pasReseau(e, vanne, dt), i = etapeSoiree(e.t); c.poser({ ...e, noir: x === 'bas' }); if (i !== dit) { dit = i; son('tic'); c.texte(`${SOIREE[i][2]}. ${SOIREE[i][3]}`); }
      if (!x) return; stop(); c.corps2('');
      if (x === 'fini') { lueur(); son('fete'); const v = Math.round(e.vert / FIN_SOIREE * 100); return c.fini('juste', auto ? 'L’automate a tenu.' : 'Le réseau a tenu toute la soirée.', auto ? 'C’est ce qui se passe en vrai : des automates corrigent en quelques secondes, et des équipes préparent chaque soirée à l’avance.' : `L’aiguille est restée dans le vert ${v} % du temps. En vrai, elle bouge bien moins : des automates corrigent en quelques secondes, et des équipes préparent chaque soirée à l’avance.`); }
      ratesSoiree++; son('coupe'); vibrer([60, 40, 120]); if (ratesSoiree > 1) { c.corps2('<button class="btn clair" id="auto">Regarder un automate le faire</button>'); $('#auto').onclick = () => { son('clic'); jouerSoiree(true); }; }
      c.dire('non', ...FINS[x], ['Recommencer la soirée', () => { son('clic'); pret(); }], true);
    });
  };
  pret();
};

/* ---------- 5. La nuit de la tempête ---------- */
// Une boucle : le poste, puis 5 interrupteurs (0 à 4) et 4 villages (0 à 3), chacun entre deux interrupteurs. Le courant part du poste des deux côtés.
const VILLAGES = [['La gare', 44, 110], ['Le bourg', 84, 250], ['Le port', 276, 250], ['Le moulin', 316, 110]];
const INTERS = [[122, 56], [44, 180], [180, 250], [316, 180], [238, 56]];
// Rend les villages allumés, et l'interrupteur du poste qui saute si le courant arrive sur l'arbre (0 d'un côté, 4 de l'autre).
function boucleReseau(inter, arbre) {
  const lit = [0, 0, 0, 0], saute = [];
  for (let k = 0; k < 4 && inter[k]; k++) { if (k === arbre) { saute.push(0); break; } lit[k] = 1; }
  for (let k = 3; k >= 0 && inter[k + 1]; k--) { if (k === arbre) { saute.push(4); break; } lit[k] = 1; }
  return { lit, saute };
}
// Toucher un interrupteur : on l'ouvre ou on le ferme, puis le poste réagit. Rend ce qui a sauté.
function manoeuvre(inter, i, arbre) { inter[i] = inter[i] ? 0 : 1; const { saute } = boucleReseau(inter, arbre); for (const s of saute) inter[s] = 0; return saute; }
const sauves = (inter, arbre) => { const { lit, saute } = boucleReseau(inter, arbre); return !saute.length && lit.every((l, k) => k === arbre || l); };
const TRONCONS = ['M108 56H44V166', 'M44 194V250H166', 'M194 250H316V194', 'M316 166V56H252'];
const ARBRES = [[72, 56, -1], [128, 250, 1], [232, 250, -1], [288, 56, 1]];
SCENES.tempete = { svg: svg(`${FOND}${etoiles}${sol(82, '#1B2030')}<path d="M-900 78Q-100 62 180 76T1260 72V92H-900Z" fill="#1E2538"/><g stroke="#8CCBEE" stroke-width="2.5" stroke-linecap="round" opacity=".4">${Array.from({ length: 26 }, (_, i) => `<path d="M${(i * 53) % 380 - 6} ${(i * 37) % 290}l-7 15"/>`).join('')}</g>
${TRONCONS.map((d, k) => `<path class="fil z${k}" d="${d}"/>`).join('')}<path class="fil vif2" d="M136 56H224" style="stroke:#FFB020"/>
<rect x="150" y="32" width="60" height="50" rx="8" fill="#465069" stroke="#FFB020" stroke-width="3"/><path d="M182 38l-9 17h9l-4 15 14-20h-9l4-12Z" fill="#FFD277"/><text class="t" x="180" y="104" text-anchor="middle">Le poste</text>
${VILLAGES.map(([n, x, y], k) => `<g class="vi v${k}"><circle class="halo" cx="${x}" cy="${y - 6}" r="50" fill="url(#g-halo)"/>${maison(x - 14, y + 12, '#7A6855', .82).replace('class="lum"', 'class="lum l2"')}${maison(x + 14, y + 12, '#8A5A4A', .9).replace('class="lum"', 'class="lum l2"')}<text class="t" x="${x < 180 ? Math.max(x, 44) : Math.min(x, 316)}" y="${y + 30}" text-anchor="middle">${n}</text></g>`).join('')}
${INTERS.map(([x, y], i) => `<g class="in2 i${i}" transform="translate(${x} ${y}) rotate(${i % 4 === 0 || i === 2 ? 0 : 90})"><circle r="21" fill="#12151F" stroke="#C6CCDA" stroke-width="2.5"/><circle cx="-13" r="4.5" fill="#E9ECF3"/><circle cx="13" r="4.5" fill="#E9ECF3"/><path class="lame2" d="M-13 0H13" stroke-width="6" stroke-linecap="round"/></g>`).join('')}
<g class="arbre2"><path d="M-7 24L9-22" stroke="#7A5530" stroke-width="7" stroke-linecap="round"/><path d="M9-46Q30-40 24-20Q12-6-2-14Q-20-22-10-36Q-2-48 9-46Z" fill="#4E8F78"/><path class="eclat" d="M0-6l9 6-9 6 9 7" fill="none" stroke="#FFD277" stroke-width="4" stroke-linejoin="round"/></g>`),
  poser(r, { inter = [1, 1, 1, 0, 1], arbre = -1, eclat, aide }) {
    const { lit } = boucleReseau(inter, arbre); // un village éteint est gris : la couleur ne suffit pas, ses fenêtres sont noires aussi
    lit.forEach((l, k) => { r.querySelector('.v' + k).classList.toggle('on', !!l); r.querySelectorAll(`.v${k} .l2`).forEach(e => { e.style.opacity = l ? 1 : 0; }); r.querySelector('.z' + k).style.stroke = l ? '#FFB020' : '#5C667E'; });
    inter.forEach((f, i) => { const l = r.querySelector(`.i${i} .lame2`); l.style.transform = f ? '' : 'rotate(-38deg)'; l.style.transformOrigin = '-13px 0'; l.style.stroke = f && (i % 4 === 0 || lit[i - 1] || lit[i]) ? '#FFB020' : '#8C95AB'; const rond = r.querySelector(`.i${i} circle`), vise = aide && (i === arbre || i === arbre + 1); rond.setAttribute('stroke', vise ? '#8FD6C1' : '#C6CCDA'); rond.setAttribute('stroke-width', vise ? 6 : 2.5); }); // orange : le courant est là, et seulement là
    const a = r.querySelector('.arbre2'); a.style.display = arbre < 0 ? 'none' : ''; if (arbre >= 0) a.setAttribute('transform', `translate(${ARBRES[arbre][0]} ${ARBRES[arbre][1]}) scale(${ARBRES[arbre][2]} 1)`); r.querySelector('.eclat').style.display = eclat ? '' : 'none';
  } };
const NUITS = [{ arbre: 0, titre: 'Un arbre est tombé près de la gare.' }, { arbre: 1, titre: 'Un autre arbre, près du bourg.' }];
JEUX.reboucler = c => {
  let n = 0, inter, coups, sauts;
  const nomInter = i => (i === 0 ? 'entre le poste et la gare' : i === 4 ? 'entre le poste et le moulin' : `entre ${VILLAGES[i - 1][0].toLowerCase()} et ${VILLAGES[i][0].toLowerCase()}`);
  const compte = () => boucleReseau(inter, NUITS[n].arbre).lit.filter(Boolean).length;
  const nommer = tous => tous.forEach((b, i) => b.setAttribute('aria-label', `Interrupteur ${nomInter(i)}, ${inter[i] ? 'fermé' : 'ouvert'}`));
  const nuit = () => {
    const { arbre, titre } = NUITS[n]; inter = [0, 1, 1, 0, 1]; coups = 0; sauts = 0; c.titrer(titre, 'Allume trois villages sur quatre. Interrupteur ouvert : le courant s’arrête. Fermé : il passe.'); c.dire('', '1 village sur 4.', 'Touche un interrupteur pour le changer. Le courant peut arriver par les deux côtés, mais jamais dans l’arbre.'); c.poser({ inter, arbre }); c.corps2('<i class="fixe"></i>');
    c.points(INTERS.map(([x, y], i) => [String(i), x, y, nomInter(i)]), (id, b, tous) => {
      const i = +id, avant = compte(), saute = manoeuvre(inter, i, arbre), l = compte(); coups++; if (saute.length) sauts++; const aide = sauts > 2; c.poser({ inter, arbre, eclat: saute.length, aide }); nommer(tous);
      if (saute.length) { son('danger'); vibrer([60, 40, 120]); if (!REDUIT) c.plusTard(() => c.poser({ inter, arbre, aide }), 900); return c.dire('danger', 'Ça saute !', `Tu as envoyé du courant dans l’arbre. Le poste a coupé tout ce côté. ${aide ? 'Ouvre d’abord les deux interrupteurs entourés de vert.' : 'Ouvre d’abord les interrupteurs de chaque côté de l’arbre.'}`); }
      if (!sauves(inter, arbre)) { son(l > avant ? 'juste' : inter[i] ? 'clic' : 'coupe'); return c.dire('', `${pl(l, 'village')} sur 4.`, inter[i] ? l > avant ? 'Le courant passe.' : 'Fermé, mais aucun courant n’arrive jusqu’ici.' : 'Ouvert : le courant ne passe plus par là.'); }
      c.points([]); c.corps2(''); n++; const fait = `Trois villages sur quatre, en ${pl(coups, 'geste')}.`, mais = sauts && `${fait} Mais tu as envoyé ${sauts} fois du courant dans l’arbre. En vrai, quelqu’un pouvait être à côté.`;
      if (n < NUITS.length) { son('juste'); return c.dire('juste', 'Rallumés par l’autre côté.', mais || `${fait} L’arbre est resté sans courant, entre deux interrupteurs ouverts.`, ['Un autre arbre', () => { son('clic'); nuit(); }], true); }
      lueur(); son('fete'); c.fini('juste', 'Seul le bourg attend.', mais || `${fait} L’arbre n’a pas bougé, et presque tout le monde a du courant.`);
    }, { nu: true, quoi: 'un interrupteur' }); nommer([...document.querySelectorAll('.scene .pt')]);
  };
  nuit();
};

/* ---------- Textes ---------- */
Object.assign(LECONS, {
  barrage: {
    titre: 'La grande roue', objet: 'Ouvre la vanne d’un barrage, et allume un village.',
    accroche: 'De l’eau tombe d’un barrage, et une lampe s’allume à 300 kilomètres. Comment l’eau devient-elle de la lumière ?',
    sais: 'Presque tout notre courant vient d’un aimant qui tourne.',
    soir: 'Une éolienne, un barrage et une centrale nucléaire font la même chose. Laquelle ? (Réponse : tourner un aimant.)',
    rappel: { q: 'Tu te souviens ? Que fait une centrale nucléaire avec sa chaleur ?', choix: [
      ['De la vapeur, qui fait tourner un aimant', 'ok', 'C’est ça.', 'L’eau, le vent ou la vapeur poussent. Au bout, c’est toujours un aimant qui tourne.'],
      ['Elle la change directement en courant', 'non', 'Non.', 'Elle chauffe de l’eau. La vapeur pousse une roue, et la roue fait tourner un aimant.']] },
    ecrans: [
      { scene: 'barrage', pose: {}, titre: 'L’eau d’un barrage tombe, et le village s’allume. Que fait l’eau ?', choix: [
        ['Elle fait tourner quelque chose', 'ok', 'Bien vu.', 'Regarde le rond, au-dessus de la roue.'],
        ['Elle est pleine de courant', 'non', '', 'C’est de l’eau ordinaire. Regarde le rond, au-dessus de la roue.'],
        ['Elle refroidit les fils', 'non', '', 'Regarde le rond, au-dessus de la roue.'],
        ['Je ne sais pas', '', 'Essaie.', 'Regarde le rond, au-dessus de la roue.']], bouton: 'Ouvrir la vanne' },
      { scene: 'barrage', pose: {}, titre: 'Allume les quatre maisons.', texte: 'Lève la vanne orange avec le doigt, ou avec la réglette.', jeu: 'vanne' },
      { scene: 'barrage', pose: { v: 1, l: 1, ang: .6 }, titre: 'C’est une dynamo géante.', texte: 'L’eau pousse une roue : la <b>turbine</b>. La roue fait tourner un aimant, au milieu de fils de cuivre enroulés : l’<b>alternateur</b>. Le courant va et vient, comme dans tes prises.', bouton: 'Et les autres centrales ?' },
      { titre: 'Est-ce que quelque chose tourne ?', texte: 'Glisse la carte, ou touche un bouton.', jeu: 'trierCentrales' },
      { scene: 'barrage', pose: { v: .15, l: 0 }, apres: { v: 1, l: 1, ang: 6 }, effet: { loin: [[236, 260, 142, 32]] }, titre: 'Une rivière, sous un barrage, en été. L’eau est basse et calme. Un panneau jaune dit « Danger ». Tu t’y baignes ?', regle: 'Sous un barrage, l’eau peut monter très vite, sans bruit, même par beau temps.', choix: [
        ['Oui, il fait beau et l’eau est basse', 'danger', 'Danger : l’eau peut monter très vite.', 'Loin de là, une ville a besoin de courant, et la vanne s’ouvre. Même par grand soleil.'],
        ['Oui, si je reste près du bord', 'danger', 'Danger : le bord aussi peut disparaître.', 'L’eau le recouvre en quelques minutes, sans un bruit.'],
        ['Non, je quitte la rive et je m’en vais', 'ok', 'L’eau peut arriver à tout moment.', 'Le barrage la lâche sans prévenir, et tu ne la verras pas venir. Ce panneau est là pour ça.']] }]
  },
  pylone: {
    titre: 'Pousser fort pour aller loin', objet: 'Envoie le courant à 100 kilomètres sans le perdre en route.',
    accroche: 'Ta prise pousse à 230 volts. Les plus grandes lignes, à 400 000. Pourquoi si fort ?',
    sais: 'Pour la même énergie, plus on pousse fort, moins il faut de courant, et moins les fils chauffent.',
    soir: 'Pourquoi les grandes lignes sont-elles à 400 000 volts, alors que ta prise en a 230 ?',
    rappel: { q: 'Tu te souviens ? Pourquoi pousse-t-on si fort dans les grandes lignes ?', regle: 'Pour la même énergie, plus on pousse fort, moins les fils chauffent.', choix: [
      ['Pour que le courant aille plus vite', 'non', 'Non.', 'Ta lampe s’allume aussitôt, à 20 000 comme à 400 000 volts. C’est la chaleur qu’on évite.'],
      ['Pour que les fils chauffent moins', 'ok', 'C’est ça.', 'On pousse fort, il faut moins de billes, et elles frottent moins.']] },
    ecrans: [
      { scene: 'transport', pose: {}, titre: 'La ville est à 100 kilomètres de la centrale. Quel est le problème avec un fil aussi long ?', choix: [
        ['Le courant met trop longtemps à arriver', 'non', '', 'Le courant, lui, arrive aussitôt. Pense au grille-pain : un fil qui freine le courant chauffe.'],
        ['Le fil chauffe, et on perd de l’énergie', 'ok', 'Bien vu.', 'Comme le fil du grille-pain, mais sur 100 kilomètres.'],
        ['Le fil est trop lourd', 'non', '', 'Il est lourd, et les pylônes sont faits pour. Pense au grille-pain : un fil qui freine le courant chauffe.'],
        ['Je ne sais pas', '', 'On va essayer.', 'Regarde bien la couleur des fils.']], bouton: 'Envoyer du courant' },
      { scene: 'transport', pose: {}, titre: 'Avec quelle poussée allumer toute la ville ?', texte: 'La centrale fabrique toujours la même chose. Essaie, et regarde les fils.', jeu: 'transporter' },
      { scene: 'transport', pose: { kv: 225, l: 1, chaud: 0 }, titre: 'C’est la haute tension.', texte: 'La poussée, en volts, s’appelle la <b>tension</b>. On pousse 10 fois plus fort : il faut 10 fois moins de billes, et les fils perdent <b>100 fois moins</b> de chaleur. En France, les plus grandes lignes sont à 400 000 volts.', bouton: 'Alors, pourquoi pas chez moi ?' },
      { scene: 'transport', pose: { kv: 225, l: 1, chaud: 0 }, apres: { kv: 400, l: 1, chaud: 0 }, effet: { vois: [[126, 160, 15, 19], [202, 160, 15, 19]] }, suite: 'Et mon cerf-volant ?', titre: 'Pourquoi ne pas amener 400 000 volts jusqu’à ta prise ?', regle: 'Plus on pousse fort, plus le courant peut sauter loin dans l’air.', choix: [
        ['Tes appareils iraient trop vite', 'non', 'Ils grilleraient tout de suite.', 'Mais il y a pire. À cette poussée, que peut faire le courant dans l’air ?'],
        ['Le courant sauterait dans l’air jusqu’à toi', 'ok', 'Plus ça pousse, plus il saute loin.', 'C’est pour ça que les fils sont si hauts, et pendus à de longues chaînes de verre. Tout près de chez toi, il faut donc baisser la poussée.'],
        ['Ça coûterait trop cher en courant', 'non', 'Non, tu consommerais pareil.', 'À cette poussée, que peut faire le courant dans l’air ?']] },
      { scene: 'cerfvolant', pose: {}, apres: { lache: 1 }, effet: { loin: [[190, 150, 190, 92]], geste: ['appel', 58, 50, '18 ou 112'] }, titre: 'Ton cerf-volant s’est pris dans une ligne. La ficelle pend jusqu’à toi. Que fais-tu ?', regle: 'Tout ce qui touche une ligne, ou s’en approche, peut amener le courant jusqu’à toi.', choix: [
        ['Je tire doucement dessus', 'danger', 'Danger : la ficelle peut te relier au fil.', 'Même si elle paraît sèche, elle peut laisser passer le courant, et tu as les pieds par terre.'],
        ['Je le décroche avec une grande perche', 'danger', 'Danger : le courant peut sauter.', 'Dans l’air, avant même que tu touches le fil.'],
        ['Je lâche tout, je m’éloigne et j’appelle', 'ok', 'Tant pis pour le cerf-volant.', 'Le 18 ou le 112, et personne n’approche. Cerf-volant, drone, canne à pêche, échelle : jamais près d’une ligne.']] }]
  },
  transfo: {
    titre: 'La boîte qui bourdonne', objet: 'Enroule du fil pour régler la poussée, et allume deux ampoules.',
    accroche: 'Au bout de ta rue, une grosse boîte bourdonne jour et nuit. Dedans, rien ne tourne. Que fait-elle ?',
    sais: 'Deux bobines autour du même fer : le nombre de tours règle la poussée.',
    soir: 'La grosse boîte au bout de la rue bourdonne, et rien ne tourne dedans. Que fait-elle ?',
    rappel: { q: 'Tu te souviens ? À droite, la bobine a deux fois moins de tours. Que devient la poussée ?', choix: [
      ['Deux fois moins forte', 'ok', 'C’est ça.', 'Moins de tours, moins de volts. Plus de tours, plus de volts.'],
      ['Deux fois plus forte', 'non', 'C’est l’inverse.', 'Moins de tours, moins de volts.']] },
    ecrans: [
      { scene: 'bobines', pose: { d: 3, volts: 0 }, apres: { d: 3, volts: 0, on: 1 }, titre: 'Deux bobines de fil autour d’un cadre en fer. Aucun fil ne les relie. On branche celle de gauche. L’ampoule de droite s’allume ?', choix: [
        ['Oui, elle s’allume', 'ok', 'Oui !', 'Et pourtant, aucun fil ne les relie. Les tirets verts : le fer est devenu un aimant, et il change de sens sans arrêt.'],
        ['Non, le chemin est coupé', 'non', '', 'Aucun fil ne les relie, et pourtant. Les tirets verts : le fer est devenu un aimant, et il change de sens sans arrêt. Un aimant qui bouge pousse les billes, comme dans ta dynamo.'],
        ['Je ne sais pas', '', 'Elle s’allume.', 'Les tirets verts : le fer est devenu un aimant, et il change de sens sans arrêt. Un aimant qui bouge pousse les billes, comme dans ta dynamo.']], bouton: 'Régler la poussée' },
      { scene: 'bobines', pose: { d: 6, veut: 6 }, titre: 'Cette ampoule veut 6 volts.', texte: 'Tu envoies 12 volts à gauche. Combien de tours faut-il à droite ?', jeu: 'bobiner' },
      { scene: 'bobines', pose: { d: 3, on: 1 }, titre: 'C’est un transformateur.', texte: 'La grosse boîte de ta rue en contient un : elle fait passer de 20 000 à 230 volts, avec des milliers de tours d’un côté, et quelques dizaines de l’autre. L’aimant change de sens 100 fois par seconde, et le fer tremble avec lui : <b>c’est le bourdonnement</b>.', bouton: 'Et avec une pile ?' },
      { scene: 'bobines', pose: { d: 3, volts: 0, on: 1 }, apres: { d: 3, volts: 0, pile: 1 }, suite: 'Et si j’y perds mon ballon ?', titre: 'À gauche, on remplace la prise par une pile. L’ampoule reste-t-elle allumée ?', regle: 'Seul un aimant qui change sans arrêt pousse les billes de l’autre côté.', choix: [
        ['Oui, pareil', 'non', 'Non.', 'Le courant d’une pile ne change jamais de sens. Que fait alors l’aimant ?'],
        ['Non, elle s’éteint', 'ok', 'L’aimant ne change plus : rien ne pousse.', 'Le courant d’une pile va toujours dans le même sens. À droite, rien ne pousse les billes. <b>C’est une grande raison du va-et-vient dans tes prises.</b>'],
        ['Oui, et plus fort', 'non', 'Non.', 'Le courant d’une pile ne change jamais de sens. Que fait alors l’aimant ?']] },
      { scene: 'poste', pose: {}, effet: { loin: [[176, 176, 168, 104]] }, titre: 'Un ballon est tombé derrière la grille d’un poste électrique. Que fais-tu ?', regle: 'Derrière cette grille, le courant peut sauter jusqu’à toi sans que tu touches rien.', choix: [
        ['J’escalade, il y en a pour dix secondes', 'danger', 'Danger : le courant peut sauter jusqu’à toi.', 'Là-dedans, pas besoin de toucher quoi que ce soit.'],
        ['Je l’attrape avec un long bâton', 'danger', 'Danger : le bâton peut toucher.', 'Ou s’approcher assez pour que le courant saute.'],
        ['Je le laisse, et j’éloigne les autres', 'ok', 'Un ballon, ça se remplace.', 'Toi, non. Et si tu trouves une de ces portes ouverte, n’entre pas : reste loin, et appelle le 18 ou le 112.']] }]
  },
  equilibre: {
    titre: 'Garde l’aiguille sur 50', objet: 'Prends les commandes du réseau, un soir d’hiver.',
    accroche: 'À 19 heures, des millions de gens allument leur plaque en même temps. Pourquoi les lampes ne baissent-elles pas ?',
    sais: 'À chaque seconde, on fabrique juste ce que tout le monde consomme.',
    soir: 'À 19 heures, des millions de gens allument leur plaque. Pourquoi les lampes ne baissent-elles pas ?',
    rappel: { q: 'Tu te souviens ? Beaucoup de gens allument en même temps. Que doit faire la centrale ?', choix: [
      ['Fabriquer plus, tout de suite', 'ok', 'C’est ça.', 'Sinon, les alternateurs ralentissent, et l’aiguille descend sous 50.'],
      ['Rien, il y a une réserve dans les fils', 'non', 'Non.', 'Les fils ne gardent rien. On fabrique au moment où on consomme.']] },
    ecrans: [
      { scene: 'pupitre', pose: { conso: 86, p: 86, t: 12 }, titre: 'Où est rangé le courant que tu utiliseras ce soir, à 19 heures ?', choix: [
        ['Dans les fils', 'non', '', 'Les fils ne gardent rien. Ton courant de ce soir n’existe pas encore.'],
        ['Dans de grosses batteries', 'non', '', 'Dans des batteries, il y en a un tout petit peu, et de plus en plus. Presque tout le reste sera fabriqué au moment même où tu l’utilises.'],
        ['Nulle part, il sera fabriqué à 19 heures', 'ok', 'Bien vu.', 'Au moment même où tu l’utilises, ou presque. Quelqu’un doit donc viser juste.'],
        ['Je ne sais pas', '', 'La réponse étonne tout le monde.', 'Presque nulle part : il sera fabriqué à 19 heures, au moment même où tu l’utilises.']], bouton: 'Prendre les commandes' },
      { scene: 'pupitre', pose: {}, titre: 'Garde l’aiguille dans le vert.', texte: 'Avec la vanne, garde la barre bleue aussi longue que la jaune.', jeu: 'equilibrer' },
      { scene: 'pupitre', pose: { t: 12, conso: 86, p: 86 }, titre: '50, ce sont les allers-retours.', texte: 'Le courant de tes prises fait 50 allers-retours par seconde, donc 100 changements de sens : <b>50 hertz</b>. Quand on tire trop, tous les alternateurs ralentissent, et l’aiguille baisse. Du Portugal à la Pologne, ils tournent tous au même pas.', bouton: 'Et moi, là-dedans ?' },
      { scene: 'pupitre', pose: { t: 12, conso: 92, p: 78, f: 49.55 }, apres: { t: 12, conso: 80, p: 78, f: 49.9 }, suite: 'Et si on coupe mon quartier ?', titre: 'Il gèle, il est 19 heures, et le courant manque. Qu’est-ce qui aide le plus ?', regle: 'Ce qui compte, c’est ce que tout le monde consomme au même moment.', choix: [
        ['Éteindre la petite lumière de la télé', 'non', 'Elle consomme très peu.', 'Pense à ce qui chauffe : ces appareils-là demandent mille fois plus.'],
        ['Lancer le lave-vaisselle à 21 heures', 'ok', 'À des millions, l’aiguille remonte.', 'Tu consommes autant, mais pas en même temps que tout le monde. À 19 heures, c’est ce qui compte.'],
        ['Rien, je suis seul', 'non', 'Vous êtes des millions.', 'C’est même pour ça que l’aiguille bouge. Pense à ce qui chauffe, et à l’heure.']] },
      { scene: 'pupitre', pose: { t: 12, conso: 60, p: 60, noir: 2 }, apres: { heure: '21 h 00', conso: 60, p: 60 }, effet: { mot: [180, 231, 'Plaque sur zéro'] }, titre: 'Ton quartier est coupé pour deux heures. Une plaque était allumée. Que fais-tu ?', regle: 'Après une coupure, le courant revient sans prévenir. Et un barbecue reste toujours dehors.', choix: [
        ['Rien, elle est éteinte maintenant', 'danger', 'Danger : le courant revient sans prévenir.', 'Et la plaque aussi, peut-être quand tu seras sorti.'],
        ['Je tourne son bouton sur zéro', 'ok', 'Le courant revient, la plaque reste éteinte.', 'Et débranche le fer à repasser et le radiateur d’appoint. Plaque à touches ? Enlève ce qui est dessus. Garde une lampe allumée, pour savoir quand ça revient.'],
        ['Je finis de cuire au barbecue, dans la cuisine', 'danger', 'Danger : son gaz peut tuer.', 'Le monoxyde de carbone n’a ni odeur ni couleur. Un barbecue reste toujours dehors.']] }]
  },
  tempete: {
    titre: 'La nuit de la tempête', objet: 'Un arbre a coupé la ligne. Rallume les villages par l’autre côté.',
    accroche: 'Un arbre tombe sur une ligne : trois villages dans le noir. Dix minutes après, deux sont rallumés, et l’arbre est toujours là. Comment ?',
    sais: 'Souvent, le réseau fait une boucle : on coupe autour de la panne, et le courant passe par l’autre côté.',
    soir: 'Un arbre coupe la ligne, et le courant revient avant que l’arbre soit enlevé. Par où passe-t-il ?',
    rappel: { q: 'Tu te souviens ? Tout est éteint, et un fil pend dans la rue. Est-il dangereux ?', regle: 'Éteint ne veut pas dire sans danger.', choix: [
      ['Oui, même si tout est éteint', 'ok', 'C’est ça.', 'Le courant peut y être encore, ou revenir à tout moment. On reste loin, et on appelle le 18 ou le 112.'],
      ['Non : sans lumière, plus de courant', 'danger', 'Danger : il peut encore tuer.', 'Éteint ne veut pas dire coupé. Le courant peut y être encore, ou revenir à tout moment.']] },
    ecrans: [
      { scene: 'tempete', pose: { inter: [0, 1, 1, 0, 1], arbre: 0 }, titre: 'Trois villages dans le noir. Dix minutes après, deux sont rallumés, et l’arbre est toujours là. Comment ?', choix: [
        ['Quelqu’un a réparé le fil', 'non', '', 'En dix minutes, en pleine tempête, personne ne répare un fil. Regarde : la ligne fait une boucle.'],
        ['Le courant est passé par l’autre côté', 'ok', 'Bien vu.', 'Regarde : la ligne fait une boucle.'],
        ['Chaque village a ses batteries', 'non', '', 'Presque aucun village n’a de batteries. Regarde : la ligne fait une boucle.'],
        ['Je ne sais pas', '', 'Regarde bien le dessin.', 'La ligne fait une boucle.']], bouton: 'Prendre les commandes' },
      { scene: 'tempete', pose: { inter: [0, 1, 1, 0, 1], arbre: 0 }, titre: 'Un arbre est tombé près de la gare.', texte: 'Allume trois villages sur quatre. Interrupteur ouvert : le courant s’arrête. Fermé : il passe.', jeu: 'reboucler' },
      { scene: 'tempete', pose: { inter: [1, 0, 0, 1, 1], arbre: 1 }, titre: 'Couper autour de la panne, puis contourner.', texte: 'Ici, chaque village a deux chemins. On ouvre de chaque côté de l’arbre, puis on renvoie le courant par l’autre bout. En vrai, une équipe le fait de loin, ou des automates. <b>Ensuite seulement</b>, des personnes formées coupent, verrouillent, mesurent, relient les fils à la terre, puis vont à l’arbre.', bouton: 'Et si je suis juste à côté ?' },
      { scene: 'ligne', pose: { ou: 'loin', tombee: 1 }, effet: { loin: [[170, 262, 210, 46]], geste: ['appel', 90, 170, '18 ou 112'] }, suite: 'Et avec un groupe électrogène ?', titre: 'Tout ton quartier est dans le noir. Un fil est tombé dans la rue. Il est sans danger ?', regle: 'Éteint ne veut pas dire sans danger.', choix: [
        ['Oui, il n’y a plus de courant', 'danger', 'Danger : noir ne veut pas dire coupé.', 'Dans le jeu, un seul geste renvoyait le courant dans l’arbre. Au loin, quelqu’un essaie peut-être de rallumer.'],
        ['Oui, si je ne fais que l’enjamber', 'danger', 'Danger : le courant y est peut-être encore.', 'Et la terre autour du fil peut suffire à te tuer.'],
        ['Non, il peut encore tuer', 'ok', 'Éteint partout, et il peut encore tuer.', 'Le courant peut y être encore, ou revenir à tout moment. Reste loin, éloigne les autres, et appelle le 18 ou le 112.']] },
      { scene: 'groupe', pose: {}, apres: { hors: 1 }, effet: { mot: [180, 40, 'Dehors, loin de la maison'] }, titre: 'Le groupe électrogène : un moteur qui fait du courant. On le branche sur une prise de la maison ?', regle: 'Branché sur une prise, un groupe envoie du courant là où personne ne l’attend.', choix: [
        ['Oui, toute la maison en profitera', 'danger', 'Danger : tu peux tuer quelqu’un.', 'Son courant repart dans la rue, et y remonte à 20 000 volts. Quelqu’un répare peut-être la ligne.'],
        ['Oui, si on baisse le disjoncteur général', 'danger', 'Danger : baisser la manette ne suffit pas.', 'Groupe en marche, le métal de sa fiche débranchée peut te tuer. Et un seul oubli met la rue à 20 000 volts.'],
        ['Jamais : on branche la lampe sur le groupe', 'ok', 'La lampe sur le groupe, la maison à part.', 'Et le groupe reste dehors, loin des portes et des fenêtres, jamais au garage : il dégage un gaz mortel et sans odeur, comme le barbecue. Pour toute la maison, on appelle un électricien.']] }]
  }
});
