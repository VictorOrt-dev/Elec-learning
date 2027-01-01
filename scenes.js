// Dessins des leçons. Chaque scène = { vue, svg, poser(racineSvg, pose) } : le dessin reste en place, la pose change son état.
// Polyligne aux coins arrondis.
function ligne(points, r = 14) {
  const p = points.map(([x, y]) => ({ x, y }));
  let d = `M${p[0].x} ${p[0].y}`;
  for (let i = 1; i < p.length - 1; i++) {
    const vers = (a, b) => { const l = Math.hypot(b.x - a.x, b.y - a.y), k = Math.min(r, l / 2) / l; return `${a.x + (b.x - a.x) * k} ${a.y + (b.y - a.y) * k}`; };
    d += `L${vers(p[i], p[i - 1])}Q${p[i].x} ${p[i].y} ${vers(p[i], p[i + 1])}`;
  }
  return d + `L${p.at(-1).x} ${p.at(-1).y}`;
}
const DEFS = `<defs>
<radialGradient id="g-halo"><stop offset="0" stop-color="#FFC24D" stop-opacity=".75"/><stop offset=".45" stop-color="#FFB020" stop-opacity=".22"/><stop offset="1" stop-color="#FFB020" stop-opacity="0"/></radialGradient>
<linearGradient id="g-faisceau"><stop offset="0" stop-color="#FFE3A8" stop-opacity=".85"/><stop offset="1" stop-color="#FFB020" stop-opacity=".12"/></linearGradient>
<linearGradient id="g-pile"><stop offset="0" stop-color="#B9C0CF"/><stop offset=".3" stop-color="#F4F4F2"/><stop offset="1" stop-color="#8790A5"/></linearGradient>
<linearGradient id="g-metal" x2="0" y2="1"><stop offset="0" stop-color="#C6CCDA"/><stop offset=".5" stop-color="#8C95AB"/><stop offset="1" stop-color="#5C667E"/></linearGradient>
<radialGradient id="g-lampe" gradientUnits="userSpaceOnUse" cx="150" cy="70" r="330"><stop offset="0" stop-color="#FFE9C4" stop-opacity=".26"/><stop offset=".45" stop-color="#FFD9A0" stop-opacity=".06"/><stop offset="1" stop-color="#05070F" stop-opacity=".5"/></radialGradient>
<linearGradient id="g-ciel" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="-60" y2="250"><stop offset="0" stop-color="#12151F"/><stop offset="1" stop-color="#2B344D"/></linearGradient>
<linearGradient id="g-cone" x2="0" y2="1"><stop offset="0" stop-color="#FFC24D" stop-opacity=".7"/><stop offset="1" stop-color="#FFB020" stop-opacity="0"/></linearGradient>
</defs>`;
const svg = (contenu, h = 300) => `<svg viewBox="0 0 360 ${h}" aria-hidden="true">${contenu}</svg>`;
const $$ = (r, s) => r.querySelectorAll(s);
const mettre = (r, sel, classe, oui) => $$(r, sel).forEach(e => e.classList.toggle(classe, !!oui));

// Ampoule à vis. Origine : centre du verre. Contacts : dessous (0,100), côté (-18,75).
const ampoule = (x, y, id = '', k = 1) => `<g class="amp" ${id && `id="${id}"`} transform="translate(${x} ${y}) scale(${k})">
<circle class="halo" r="130" fill="url(#g-halo)"/>
<path class="verre" d="M-18 58C-18 46-25 42-29 25A38 38 0 1 1 29 25C25 42 18 46 18 58Z"/>
<path class="fila" d="M-7 58L-13 12q3-9 6.5 0t6.5 0t6.5 0t6.5 0L7 58"/>
<rect x="-18" y="57" width="36" height="33" rx="4" fill="url(#g-metal)"/><path d="M-18 66l36 5M-18 75l36 5" stroke="#5C667E" stroke-width="2.5"/>
<path d="M-11 90H11L6 100H-6Z" fill="#C6CCDA"/></g>`;
// Pile debout : haut (90,78), bas (90,238).
const pile = `<g><rect x="78" y="78" width="24" height="14" rx="4" fill="url(#g-metal)"/><rect x="58" y="90" width="64" height="142" rx="9" fill="url(#g-pile)"/>
<rect x="58" y="90" width="64" height="38" rx="9" fill="#FFB020"/><rect x="58" y="114" width="64" height="14" fill="#FFB020"/>
<path d="M90 100v18M81 109h18M81 214h18" stroke="#14171F" stroke-width="4.5" stroke-linecap="round"/><rect x="72" y="231" width="36" height="7" rx="2" fill="#8C95AB"/></g>`;

const FILS = { // trajets possibles entre deux points du montage pile + ampoule
  'dessous-haut': [[90, 78], [90, 34], [336, 34], [336, 226], [255, 226], [255, 196]],
  'bas-cote': [[237, 171], [188, 171], [188, 266], [90, 266], [90, 238]],
  'cote-haut': [[90, 78], [90, 54], [180, 54], [180, 171], [237, 171]],
  'bas-dessous': [[255, 196], [255, 266], [90, 266], [90, 238]],
  'bas-haut': [[90, 78], [90, 54], [26, 54], [26, 266], [90, 266], [90, 238]],
  'cote-dessous': [[255, 196], [255, 226], [210, 226], [210, 171], [237, 171]]
};
const POINTS_PILE = [['haut', 90, 78, 'Haut de la pile'], ['bas', 90, 240, 'Bas de la pile'], ['dessous', 255, 200, 'Dessous de l’ampoule'], ['cote', 234, 171, 'Côté de l’ampoule']];
const COUPES = { avant: [214, 34], apres: [188, 222], dedans: [255, 108] };
const boucle = () => ligne([...FILS['dessous-haut'], [255, 190]]) + 'L248 154L242 108q3-9 6.5 0t6.5 0t6.5 0t6.5 0L255 171L237 171' +
  ligne(FILS['bas-cote']).replace('M', 'L') + 'L90 78';

// Fil abîmé, bras… : le trajet dangereux est toujours rouge.
const rouge = (d, cl) => `<path class="flux r ${cl}" d="${d}"/>`;

// Bonhomme en traits épais. Coordonnées absolues : tête, épaule, main g., main d., hanche, pied g., pied d.
const bonhomme = ({ tete, cou, hanche, mg, cg, md, cd, pg, pd }, c = '#D5DAE6', v = '#7D8BB0', j = '#4B587A') => `<g fill="none" stroke-linecap="round" stroke-linejoin="round">
<path d="M${hanche}L${pg}M${hanche}L${pd}" stroke="${j}" stroke-width="17"/>
<path d="M${cou}L${cg} ${mg}${md ? `M${cou}L${cd} ${md}` : ''}" stroke="${v}" stroke-width="13"/><path d="M${cou}L${hanche}" stroke="${v}" stroke-width="30"/>
<circle cx="${mg[0]}" cy="${mg[1]}" r="7.5" fill="${c}"/>${md ? `<circle cx="${md[0]}" cy="${md[1]}" r="7.5" fill="${c}"/>` : ''}<circle cx="${tete[0]}" cy="${tete[1]}" r="19" fill="${c}"/></g>`;

const oiseau = `<path d="M-13 3C-13-9-4-14 4-13C6-20 15-21 18-14L25-12L18-9C18 2 9 9-2 9L-20 16L-15 6Z" fill="#E9ECF3"/><circle cx="12" cy="-13" r="1.8" fill="#14171F"/><path d="M-1 8v9M5 7v10" stroke="#E9ECF3" stroke-width="2.5" stroke-linecap="round"/>`;
const sol = (y, c = '#1B2030') => `<rect x="-900" y="${y}" width="2160" height="900" fill="${c}"/>`;
const etoiles = [[34, 30], [92, 62], [150, 22], [206, 54], [262, 26], [318, 66], [-60, 44], [410, 40], [-120, 80], [470, 74]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${i % 3 ? 1.3 : 2}" fill="#C6CCDA"/>`).join('');

// Rue : cinq lumières, une par leçon.
const fenetres = (x, y, cols, rangs, l, h, px, py, allumees) => Array.from({ length: cols * rangs }, (_, i) => {
  const X = x + (i % cols) * px, Y = y + Math.floor(i / cols) * py;
  return `<rect x="${X}" y="${Y}" width="${l}" height="${h}" rx="2" fill="#12151F"/>${allumees.includes(i) ? `<rect class="lum" x="${X}" y="${Y}" width="${l}" height="${h}" rx="2" fill="#FFC24D"/>` : `<rect class="lum tout" x="${X}" y="${Y}" width="${l}" height="${h}" rx="2" fill="#FFD98F"/>`}`;
}).join('');
const BULBES = [[24, 137], [43, 145], [63, 149], [84, 150], [105, 148], [125, 143]];
const rue = svg(`<rect x="-900" y="-400" width="2160" height="700" fill="url(#g-ciel)"/>${etoiles}
<path d="M-900 210V150h700v30h60v-50h50v40h70v-24h44v40h60v-70h34v50h40v-22h50v44h60v-60h40v90h60v-60h700v120Z" fill="#1E2538"/>
${sol(214, '#171B28')}
<g id="l-ascenseur"><rect x="232" y="42" width="112" height="172" fill="#39445F"/><rect x="232" y="42" width="10" height="172" fill="#465372"/><rect x="226" y="36" width="124" height="8" rx="2" fill="#4B587A"/>
${fenetres(247, 56, 1, 4, 18, 22, 0, 38, [1])}${fenetres(316, 56, 1, 4, 18, 22, 0, 38, [0, 2])}
<rect x="275" y="50" width="30" height="164" fill="#12151F"/><circle class="halo" cx="290" cy="122" r="80" fill="url(#g-halo)"/><rect class="lum" x="275" y="50" width="30" height="164" fill="#FFB020" opacity=".3"/>
<path d="M290 50V108" stroke="#8C95AB" stroke-width="2"/><g class="cabine"><rect x="278" y="108" width="24" height="32" rx="2" fill="#5C667E"/><rect class="lum" x="278" y="108" width="24" height="32" rx="2" fill="#FFE3A8"/><path d="M290 108v32" stroke="#14171F" stroke-width="1.5"/></g></g>
<g id="l-corps"><rect x="18" y="150" width="114" height="64" fill="#46506B"/><rect x="104" y="172" width="20" height="42" rx="2" fill="#232A3D"/><circle cx="109" cy="194" r="1.6" fill="#C6CCDA"/>
<circle class="halo" cx="58" cy="180" r="62" fill="url(#g-halo)"/><rect x="36" y="164" width="46" height="32" rx="2" fill="#12151F"/><rect class="lum" x="36" y="164" width="46" height="32" rx="2" fill="#FFD277"/><path d="M59 164v32M36 180h46" stroke="#46506B" stroke-width="2.5"/></g>
<path d="M6 152L40 104H112L144 152Z" fill="#2C354E"/><path d="M96 104V84h12v20" fill="#2C354E"/>
<g id="l-guirlande"><path d="M10 134Q74 166 140 134" fill="none" stroke="#5C667E" stroke-width="2"/>${BULBES.map(([x, y]) => `<circle cx="${x}" cy="${y + 4}" r="4.5" fill="#39445F"/>`).join('')}<g class="lum">${BULBES.map(([x, y], i) => `<circle cx="${x}" cy="${y + 4}" r="13" fill="url(#g-halo)"/><circle cx="${x}" cy="${y + 4}" r="4.5" fill="${['#FFC24D', '#FF8F6B', '#8FD6C1'][i % 3]}"/>`).join('')}</g></g>
<g id="l-oiseau"><path d="M-900 74Q-300 92 184 84Q420 96 1200 70M-900 86Q-300 104 184 96" fill="none" stroke="#5C667E" stroke-width="2"/><path d="M184 72V214" stroke="#5C667E" stroke-width="6" stroke-linecap="round"/><path d="M168 84h32" stroke="#5C667E" stroke-width="5" stroke-linecap="round"/>
<path d="M184 118H206q8 0 8 8" fill="none" stroke="#5C667E" stroke-width="4"/><path class="lum" d="M206 128H222L246 216H176Z" fill="url(#g-cone)"/><path d="M204 128h20l-4-8h-12Z" fill="#8C95AB"/><circle class="halo" cx="214" cy="130" r="36" fill="url(#g-halo)"/>
<g transform="translate(150 74) scale(.62)">${oiseau}</g></g>
<g id="l-lampe"><path class="lum" d="M92 231L300 216V262L92 243Z" fill="url(#g-faisceau)"/><rect x="44" y="230" width="36" height="13" rx="3" fill="#8C95AB"/><path d="M78 230l14-4v21l-14-4Z" fill="#C6CCDA"/><rect x="56" y="227" width="9" height="4" rx="1" fill="#FFB020"/></g>`, 250);

// Guirlande et maison : cinq petites ampoules, prise en bas à gauche.
const BX = [62, 121, 180, 239, 298], SAG = [104, 118, 123, 118, 104];
const TEINTES = ['#FFC24D', '#FF8F6B', '#8FD6C1', '#FFC24D', '#FF8F6B'];
const CABLE_SERIE = `M36 238V104${BX.map((x, i) => `L${x} ${SAG[i]}`).join('')}L338 104V54H22V238`;
const petite = (x, y, i, blanc) => `<g class="petite b${i}" transform="translate(${x} ${y})"><circle class="halo" cy="26" r="46" fill="url(#g-halo)"/>
<g class="globe"><path d="M-6 6C-7 12-17 16-17 28A17 17 0 0 0 17 28C17 16 7 12 6 6Z" fill="#39445F" stroke="#8C95AB" stroke-width="2"/><path class="lum" d="M-6 6C-7 12-17 16-17 28A17 17 0 0 0 17 28C17 16 7 12 6 6Z" fill="${blanc ? '#FFD277' : TEINTES[i]}"/>
<path class="entier" d="M-4 8L-7 26l4-5 3 7 3-7 4 5L4 8" fill="none" stroke="#E9ECF3" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/><g class="rompu"><path d="M-14 30A14 14 0 0 0 14 30Q0 22-14 30Z" fill="#0E0F13" opacity=".7"/><path d="M-4 8L-8 24l3-3M4 8L8 27l-3 5" fill="none" stroke="#E9ECF3" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/></g></g>
<rect x="-9" y="-9" width="18" height="17" rx="4" fill="#5C667E" stroke="#C6CCDA" stroke-width="1.5"/></g>`;
const PRISE = `<rect x="8" y="248" width="42" height="34" rx="7" fill="#E9ECF3"/><circle cx="29" cy="265" r="11" fill="#C6CCDA"/><g class="fiche bouge"><path d="M24 250v8M34 250v8" stroke="#8C95AB" stroke-width="4"/><rect x="14" y="230" width="30" height="21" rx="6" fill="#5C667E" stroke="#C6CCDA" stroke-width="1.5"/></g>`;

const SCENES = {
  rue: { h: 250, svg: rue, poser(r, { fait = [], neuve }) {
    for (const id of ['lampe', 'oiseau', 'ascenseur', 'corps', 'guirlande']) r.querySelector('#l-' + id).classList.toggle('on', fait.includes(id) && id !== neuve);
    r.classList.toggle('tout-on', fait.length === 5 && !neuve);
    if (neuve) setTimeout(() => { r.querySelector('#l-' + neuve).classList.add('on'); r.classList.toggle('tout-on', fait.length === 5); }, 550);
  } },

  // Lampe de poche : fermée, puis ouverte (zoom), rouillée, puis faisceau qui montre la suite.
  torche: { svg: svg(`${sol(232)}
<g class="faisceau lum"><path d="M208 150L1200 -230V560L208 190Z" fill="url(#g-faisceau)"/></g>
<g class="suite lum"><path d="M196 196Q290 204 1200 176" fill="none" stroke="#14171F" stroke-width="3.5"/><g transform="translate(296 174) scale(1.6)"><g style="filter:brightness(.12)">${oiseau}</g></g></g>
<g class="lampe bouge"><path d="M8-22H150L192-34V34L150 22H8Q0 22 0 14V-14Q0-22 8-22Z" fill="#2A3247" stroke="#8C95AB" stroke-width="2"/>
<g class="dedans"><path d="M6 0l3-9 3 18 3-18 3 18 2-9" fill="none" stroke="#C6CCDA" stroke-width="2.2" stroke-linejoin="round"/>
${[22, 72].map(x => `<rect x="${x}" y="-13" width="46" height="26" rx="4" fill="#F4F4F2"/><rect x="${x + 32}" y="-13" width="14" height="26" rx="4" fill="#FFB020"/><rect x="${x + 46}" y="-4" width="4" height="8" fill="#8C95AB"/><path d="M${x + 39}-4v8M${x + 35} 0h8M${x + 6} 0h7" stroke="#14171F" stroke-width="2" stroke-linecap="round"/>`).join('')}
<path d="M6 0V-17H62M84-17H134V-9" fill="none" stroke="#C6CCDA" stroke-width="2.5"/><path class="pont" d="M62-17H84" stroke="#C6CCDA" stroke-width="2.5"/>
<path d="M126-6h14v14h-14Z" fill="url(#g-metal)"/><circle cx="154" cy="1" r="14" class="verre"/><path class="fila" d="M140-3h8l2-4 3 9 3-9 3 9 2-4M140 5h8" />
<path class="flux" style="stroke-width:4;stroke-dasharray:0 11" d="M122 1H148L156-4L140-6L134-9V-17H6V0H122"/>
<g class="rouille"><circle cx="8" cy="0" r="8" fill="#B5562B"/><circle cx="4" cy="-7" r="4" fill="#8E3F1E"/><circle cx="12" cy="7" r="3.5" fill="#D0703E"/></g></g>
<rect class="bouton bouge" x="62" y="-31" width="22" height="10" rx="3" fill="#FFB020"/><path d="M188-33Q196 0 188 33" fill="none" stroke="#C6CCDA" stroke-width="5" stroke-linecap="round"/></g>`),
  poser(r, { on, coupe, rouille, suite }) {
    r.classList.toggle('on', !!on);
    const g = r.querySelector('.lampe');
    g.style.transform = coupe ? 'translate(16px,150px) scale(1.68)' : 'translate(18px,170px)';
    r.querySelector('.dedans').style.opacity = coupe || suite ? 1 : 0;
    r.querySelector('.dedans').style.transition = 'opacity .5s .2s';
    r.querySelector('.rouille').style.display = rouille ? '' : 'none';
    r.querySelector('.bouton').style.transform = on ? 'translate(5px,2px)' : '';
    r.querySelector('.faisceau').style.display = coupe ? 'none' : '';
    r.querySelector('.suite').style.display = suite ? '' : 'none';
  } },

  // Pile et ampoule : fils posés, coupures, raccourci.
  pile: { svg: svg(`<defs><mask id="m-coupe"><rect x="-50" y="-50" width="460" height="400" fill="#fff"/>${Object.entries(COUPES).map(([k, [x, y]]) => `<circle class="cache trou-${k}" cx="${x}" cy="${y}" r="13" fill="#000"/>`).join('')}</mask></defs>
<path class="decor" d="M-900 276H1260" stroke="#283046" stroke-width="3"/>
<g class="coupable" mask="url(#m-coupe)">${Object.entries(FILS).map(([k, p]) => `<path class="fil cache f-${k}" d="${ligne(p)}"/>`).join('')}</g>
<path class="fil tire cache" style="stroke:#FFB020;stroke-dasharray:2 10" d=""/>
<rect class="chaud" x="46" y="74" width="88" height="170" rx="20" fill="#FF6B61" opacity=".5"/>${pile}${ampoule(255, 96, 'ampoule')}
<g class="cache filcasse"><circle cx="255" cy="108" r="9" fill="#2A3247"/></g>
<g mask="url(#m-coupe)"><path class="flux tour" d="${boucle()}"/></g>
${rouge(ligne([...FILS['dessous-haut'].slice(0, -2), [255, 226]]) + ligne(FILS['bas-dessous']).replace('M', 'L') + 'L90 78', 'cc-bas-dessous')}${rouge(ligne(FILS['bas-haut']) + 'L90 78', 'cc-bas-haut')}
${Object.entries(COUPES).slice(0, 2).map(([k, [x, y]]) => `<g class="cache bout-${k}" transform="translate(${x} ${y}) rotate(${k === 'avant' ? 0 : 90})"><path class="fil" d="M-13 0L-20 0M13 0L4-15"/><circle cx="-13" cy="0" r="4" fill="#FFB020"/><circle cx="4" cy="-15" r="4" fill="#FFB020"/></g>`).join('')}`),
  poser(r, { fils = ['dessous-haut'], ouverts = [] }) {
    for (const k in FILS) mettre(r, '.f-' + k, 'cache', !fils.includes(k));
    const tour = fils.includes('dessous-haut') && fils.includes('bas-cote') && !fils.includes('bas-dessous') && !fils.includes('bas-haut') && !ouverts.length;
    r.classList.toggle('on', tour);
    let court = false;
    for (const k of ['bas-dessous', 'bas-haut']) { const c = fils.includes(k); court ||= c; r.querySelector('.cc-' + k).style.opacity = c ? 1 : 0; }
    r.querySelector('.chaud').style.opacity = court ? .55 : 0;
    for (const k in COUPES) { mettre(r, '.trou-' + k, 'cache', !ouverts.includes(k)); mettre(r, '.bout-' + k, 'cache', !ouverts.includes(k)); }
    mettre(r, '.filcasse', 'cache', !ouverts.includes('dedans'));
  } },

  // Ligne électrique, poteau en métal, oiseau.
  ligne: { svg: svg(`<rect x="-900" y="-300" width="2160" height="700" fill="url(#g-ciel)"/>${etoiles}<path d="M-900 262V214Q-300 170 40 220T420 214T1260 200V262Z" fill="#1E2538"/>${sol(256)}
<path d="M292 40L276 258M292 40L308 258M286 110L302 160M298 110L282 160M282 160L305 214M302 160L278 214" stroke="#5C667E" stroke-width="4" stroke-linecap="round" fill="none"/>
<path d="M244 74H336M244 134H336" stroke="#5C667E" stroke-width="6" stroke-linecap="round"/>
${[[252, 77], [252, 137]].map(([x, y]) => `<path d="M${x} ${y}v14" stroke="#C6CCDA" stroke-width="3"/><path d="M${x - 7} ${y + 5}h14M${x - 7} ${y + 10}h14" stroke="#8FD6C1" stroke-width="4" stroke-linecap="round"/>`).join('')}
<path d="M-900 60Q-100 122 252 94Q620 116 1260 70M252 154Q620 176 1260 130" fill="none" stroke="#FFB020" stroke-width="4"/><path class="debout" d="M-900 120Q-100 182 252 154" fill="none" stroke="#FFB020" stroke-width="4"/><path class="cache tombe" d="M252 154Q236 236 196 262T120 268Q96 262 78 272L58 266" fill="none" stroke="#FFB020" stroke-width="4" stroke-linecap="round"/>
${rouge('M-60 101Q100 106 226 97L244 80L290 80L292 256L-60 290', 'c-poteau')}${rouge('M-60 101Q90 107 148 102L150 160Q90 164 -60 160', 'c-deux')}
<g class="oie bouge"><path class="cache a-poteau" d="M4-8L26-22L22-4Z" fill="#C6CCDA"/><path class="cache a-deux" d="M-10-2Q-20 20-6 46Q2 24 8 4Z" fill="#C6CCDA"/>${oiseau}</g>`),
  poser(r, { ou = 'loin', tombee }) {
    mettre(r, '.debout', 'cache', tombee); mettre(r, '.tombe', 'cache', !tombee);
    const o = { loin: [40, 40, 1], fil: [96, 86, 1], poteau: [226, 80, 1.15], deux: [150, 84, 1.5] }[ou];
    r.querySelector('.oie').style.transform = `translate(${o[0]}px,${o[1]}px) scale(${o[2]})`;
    for (const k of ['poteau', 'deux']) { mettre(r, '.a-' + k, 'cache', ou !== k); const c = r.querySelector('.c-' + k); c.style.opacity = ou === k ? 1 : 0; c.style.transitionDelay = ou === k ? '.6s' : '0s'; }
  } },

  // Pêcheur sous la ligne : la canne tourne autour de la main.
  peche: { svg: svg(`<rect x="-900" y="-300" width="2160" height="700" fill="url(#g-ciel)"/>${etoiles}<path d="M-900 226Q-200 190 80 226T1260 216V262H-900Z" fill="#1E2538"/><rect x="196" y="256" width="1100" height="400" fill="#27405C"/><path d="M-900 252H176Q200 254 212 276L230 700H-900Z" fill="#1B2030"/>
<path d="M220 276h60M250 290h80" stroke="#3E5F82" stroke-width="3" stroke-linecap="round"/>
<path d="M-900 30Q-100 74 200 58Q560 74 1260 24" fill="none" stroke="#FFB020" stroke-width="4"/>
${bonhomme({ tete: [106, 128], cou: [106, 162], hanche: [106, 200], cg: [120, 186], mg: [140, 182], cd: [126, 194], md: [148, 176], pg: [98, 248], pd: [118, 248] })}
<g class="canne"><path d="M-14 0H150" stroke="#C6CCDA" stroke-width="3.5" stroke-linecap="round"/><path d="M-14 0H22" stroke="#FFB020" stroke-width="6" stroke-linecap="round"/><path class="flux r eau" d="M150 0H0"/></g>
<path class="arc cache" d="" fill="none" stroke="#fff" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>${rouge('M144 180L122 188L106 164L106 200L112 250L60 300', 'c-corps')}`),
  poser(r, { leve = 0 }) {
    const a = -8 - leve * .52, arc = leve >= 68;            // degrés ; l'arc part avant le contact
    r.querySelector('.canne').setAttribute('transform', `translate(144 179) rotate(${a})`);
    const x = 144 + 150 * Math.cos(a * Math.PI / 180), y = 179 + 150 * Math.sin(a * Math.PI / 180);
    const e = r.querySelector('.arc'); e.classList.toggle('cache', !arc);
    e.setAttribute('d', `M${x} ${y}l-5 ${(59 - y) * .4}l8 ${(59 - y) * .1}L${x + 1} 58`);
    r.querySelector('.eau').style.opacity = r.querySelector('.c-corps').style.opacity = arc ? 1 : 0;
  } },

  // Ascenseur en coupe : portes d'étage battantes, chaîne de contacts, moteur.
  ascenseur: { y0: -14, svg: svg(`<rect x="-900" y="-300" width="2160" height="560" fill="url(#g-ciel)"/><rect x="60" y="-2" width="270" height="258" fill="#232A3D"/><rect x="54" y="-8" width="282" height="8" rx="2" fill="#465372"/><clipPath id="c-cab"><rect x="80" y="18" width="94" height="240"/></clipPath>${sol(256)}
<rect x="84" y="-1" width="86" height="257" fill="#12151F"/>
${[0, 1, 2].map(i => { const y = 256 - i * 74; return `<rect x="170" y="${y - 74}" width="160" height="74" fill="${i % 2 ? '#2F3951' : '#364160'}"/><rect x="170" y="${y - 5}" width="160" height="5" fill="#465372"/><rect x="304" y="${y - 50}" width="16" height="24" rx="2" fill="#1B2030"/><text class="t" x="312" y="${y - 33}" text-anchor="middle">${i}</text>`; }).join('')}
<g clip-path="url(#c-cab)"><g class="cab"><path d="M127-400V0" stroke="#8C95AB" stroke-width="3"/><rect x="92" y="0" width="70" height="66" rx="4" fill="#5C667E" stroke="#C6CCDA" stroke-width="2.5"/><rect x="100" y="8" width="54" height="50" rx="2" fill="#39445F"/><rect class="lum" x="100" y="8" width="54" height="50" rx="2" fill="#FFD277"/></g></g>
<g><rect x="96" y="6" width="62" height="24" rx="5" fill="#5C667E"/><g class="roue"><circle cx="127" cy="18" r="15" fill="#8C95AB" stroke="#C6CCDA" stroke-width="3"/><path d="M127 6v24M115 18h24" stroke="#283046" stroke-width="3"/></g></g>
<path class="fil" style="stroke-width:4" d="M188 270V34H158"/><path class="fil" style="stroke-width:4" d="M96 24H72V270H188"/>

${[0, 1, 2].map(i => { const y = 256 - i * 74; return `<g class="porte p${i}"><path class="battant bouge" d="M171 ${y - 68}L199 ${y - 62}V${y - 1}L171 ${y - 5}Z" fill="#E9ECF3" stroke="#8C95AB" stroke-width="1.5" style="transform-origin:171px 0"/></g>`; }).join('')}
${[0, 1, 2].map(i => `<rect class="tem t${i}" x="178" y="${256 - i * 74 - 64}" width="20" height="13" rx="4" fill="#4BD584" stroke="#14171F" stroke-width="2.5"/>`).join('')}
<g><rect x="108" y="258" width="38" height="24" rx="5" fill="#E9ECF3"/><path d="M129 260l-9 12h6l-2 8 9-12h-6Z" fill="#14171F"/></g>
<g class="cache coupure"><circle cx="188" cy="160" r="15" fill="#2F3951" stroke="#FFB020" stroke-width="2" stroke-dasharray="4 4"/><path class="fil" style="stroke-width:4" d="M188 178v-9l-8-3M188 142v9l8 3"/></g>
<path class="flux chaine" style="stroke-width:5" d="M188 270V34H96V24H72V270H188"/>
<g class="recul bouge"><g transform="translate(212 175) scale(.3)">${bonhomme({ tete: [168, 70], cou: [168, 108], hanche: [168, 176], cg: [138, 134], mg: [136, 172], cd: [198, 138], md: [200, 172], pg: [156, 244], pd: [180, 244] })}</g></g>
<g class="appel"><rect x="216" y="214" width="16" height="24" rx="3" fill="#1B2030"/><circle cx="224" cy="226" r="5" fill="#8C95AB"/><circle class="lum" cx="224" cy="226" r="5" fill="#FFB020"/></g>
<g class="cache valise"><rect x="190" y="82" width="30" height="21" rx="3" fill="#B5562B"/><path d="M199 82v-6h12v6M190 92h30" fill="none" stroke="#8E3F1E" stroke-width="3"/></g>`),
  poser(r, { porte = 'mal', etage = 2, appel, coupe, marche, vide, recule }) {
    r.querySelector('.recul').style.transform = recule ? 'translateX(34px)' : '';
    const ouverte = porte === 'mal';
    r.querySelector('.p2 .battant').style.transform = `scaleX(${ouverte ? .95 : .24})`; r.querySelector('.p1 .battant').style.transform = 'scaleX(.24)';
    r.querySelector('.p0 .battant').style.transform = `scaleX(${vide ? 1.5 : .24})`;
    r.querySelector('.t2').style.fill = ouverte ? '#283046' : ''; r.querySelector('.t0').style.fill = vide ? '#283046' : '';
    mettre(r, '.valise', 'cache', !ouverte); mettre(r, '.coupure', 'cache', !coupe); r.querySelectorAll('.tem').forEach(t => { t.style.display = coupe ? 'none' : ''; });
    r.querySelector('.appel').classList.toggle('on', !!appel);
    const plein = !ouverte && !coupe && !vide;
    r.querySelector('.chaine').style.opacity = plein ? 1 : 0;
    r.querySelector('.cab').classList.toggle('on', plein);
    const c = r.querySelector('.cab'); c.style.transition = marche ? 'transform 2.6s cubic-bezier(.45,0,.4,1)' : ''; c.style.transform = `translateY(${184 - etage * 74}px)`;
    const w = r.querySelector('.roue'); w.style.transformOrigin = '127px 18px'; w.style.transition = marche ? 'transform 2.6s cubic-bezier(.45,0,.4,1)' : ''; w.style.transform = marche ? 'rotate(-900deg)' : '';
  } },

  // Cuisine : une main sur le fil abîmé, l'autre bras change selon la sortie cherchée.
  corps: { svg: svg(`<rect class="mur" x="-900" y="-300" width="2160" height="556"/><rect x="-900" y="-300" width="2160" height="556" fill="url(#g-lampe)"/>${sol(252, '#39445F')}<path d="M-900 252H1260" stroke="#465372" stroke-width="4"/>
<rect x="216" y="-300" width="34" height="552" fill="#39445F"/><rect x="216" y="-300" width="5" height="552" fill="#465372"/>
<g><path d="M26 185V252M98 185V252" stroke="#54483C" stroke-width="7"/><rect x="16" y="176" width="92" height="9" rx="3" fill="#7A6855"/>
<path d="M34 176h26M47 176V140" stroke="#8C95AB" stroke-width="5" stroke-linecap="round"/><path d="M24 142L34 104H60L70 142Z" fill="#8C95AB"/><path d="M24 142L34 104H42L35 142Z" fill="#C6CCDA"/>
<path d="M58 173Q80 156 106 162Q136 172 128 206T104 252" fill="none" stroke="#E9ECF3" stroke-width="6" stroke-linecap="round"/><path d="M99 160.5Q107 161.5 115 166" stroke="#D0703E" stroke-width="6.5" fill="none"/><path class="pique" d="M97 153l-3-6M107 153l1-7M117 157l5-5" stroke="#FFB020" stroke-width="2.5" stroke-linecap="round"/></g>
<g><path d="M222 190V244M233 190V244M244 190V244" stroke="#C6CCDA" stroke-width="8" stroke-linecap="round"/><path d="M218 200H248M218 234H248" stroke="#8C95AB" stroke-width="3"/><path d="M233 246V256" stroke="#8C95AB" stroke-width="5"/></g>
<g><path d="M276 158H338V252H276Z" fill="#8C95AB"/><path d="M282 170H304V244H282ZM310 170H332V244H310Z" fill="#A5ADC0"/><rect x="268" y="150" width="76" height="10" rx="3" fill="#C6CCDA"/><path d="M302 150V126q0-11-11-11t-11 11v5" fill="none" stroke="#E9ECF3" stroke-width="7" stroke-linecap="round"/><path d="M296 113h13" stroke="#E9ECF3" stroke-width="5" stroke-linecap="round"/></g>
<g class="touche">${bonhomme({ tete: [168, 70], cou: [168, 108], hanche: [168, 176], cg: [138, 134], mg: [110, 158], pg: [156, 244], pd: [180, 244] })}</g><g class="lache">${bonhomme({ tete: [168, 70], cou: [168, 108], hanche: [168, 176], cg: [136, 140], mg: [138, 174], pg: [156, 244], pd: [180, 244] })}</g>
${Object.entries({ pieds: 'M168 108L198 138 200 170', mur: 'M168 108L194 122 214 104', radiateur: 'M168 108L198 144 214 188', robinet: 'M168 108L214 132 276 122' }).map(([k, d]) => { const [x, y] = d.split(' ').slice(-2); return `<g class="bras b-${k}"><path d="${d}" fill="none" stroke="#7D8BB0" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/><circle cx="${x}" cy="${y}" r="7.5" fill="#D5DAE6"/></g>`; }).join('')}
${rouge('M110 160L138 134L168 110V176L180 244L190 300', 'c-pieds')}${rouge('M110 160L138 134L168 110L194 122L216 104L233 112V300', 'c-mur')}${rouge('M110 160L138 134L168 110L198 144L214 188L233 200V300', 'c-radiateur')}${rouge('M110 160L138 134L168 110L214 132L280 122Q302 100 302 130V300', 'c-robinet')}`),
  poser(r, { ici, coupe }) { for (const k of ['pique', 'touche']) r.querySelector('.' + k).style.display = coupe ? 'none' : ''; r.querySelector('.lache').style.display = coupe ? '' : 'none'; for (const k of ['pieds', 'mur', 'robinet', 'radiateur']) { r.querySelector('.c-' + k).style.opacity = ici === k ? 1 : 0; mettre(r, '.b-' + k, 'cache', k !== (ici ?? 'pieds')); } } },

  serie: { svg: svg(`<rect x="-900" y="-300" width="2160" height="556" fill="url(#g-ciel)"/>${sol(256, '#283046')}
<path d="M168 236h24v24h-24Z" fill="#54483C"/><path d="M180 2L228 76H206L254 150H230L286 240H74L130 150H106L154 76H132Z" fill="#1F3D3A"/><path d="M180 2L228 76H206L254 150H230L286 240H180Z" fill="#1A3431"/>
<path class="fil" style="stroke:#8C95AB;stroke-width:4" d="${CABLE_SERIE}"/><path class="flux" style="stroke-width:5" d="${CABLE_SERIE}"/>${PRISE}${BX.map((x, i) => petite(x, SAG[i], i)).join('')}`),
  poser(r, { otees = [], grillee = -1, branchee = true }) {
    r.classList.toggle('on', branchee && !otees.length && grillee < 0);
    r.querySelector('.fiche').style.transform = branchee ? '' : 'translateY(-17px)';
    BX.forEach((_, i) => { mettre(r, `.b${i}`, 'ote', otees.includes(i)); mettre(r, `.b${i}`, 'grille', grillee === i); });
  } },

  derivation: { svg: svg(`<rect x="-900" y="-300" width="2160" height="560" fill="url(#g-ciel)"/>${sol(256, '#1B2030')}<path d="M-6 40L180 -34L366 40Z" fill="#39445F"/><rect x="6" y="40" width="348" height="216" fill="#2A3247"/>
${[91.5, 150.5, 209.5, 268.5].map(x => `<path d="M${x} 66V188" stroke="#465372" stroke-width="3"/>`).join('')}
${['Salon', 'Cuisine', 'Bureau', 'Bain', 'Entrée'].map((n, i) => `<text class="t" x="${BX[i]}" y="224" text-anchor="middle" style="font-size:12.5px">${n}</text>`).join('')}
<path class="fil" style="stroke:#8C95AB;stroke-width:4" d="M22 238V60q0-6 6-6H${BX[4]}M36 238V206q0-6 6-6H${BX[4] + 20}${BX.map(x => `M${x} 54V96M${x + 8} 104H${x + 14}q6 0 6 6V200`).join('')}"/>
${BX.map((x, i) => `<path class="flux v${i}" style="stroke-width:5" d="M22 238V54H${x}V104H${x + 20}V200H36V238"/>`).join('')}<rect x="6" y="230" width="46" height="46" rx="6" fill="#E9ECF3"/><rect x="12" y="243" width="34" height="20" rx="2" fill="#8C95AB"/><path d="M19 247v8M29 247v8M39 247v8" stroke="#14171F" stroke-width="5"/><text class="t" x="60" y="272" style="font-size:12.5px">Tableau électrique</text>${BX.map((x, i) => petite(x, 104, i, true)).join('')}`),
  poser(r, { otees = [], grillee = -1 }) {
    BX.forEach((_, i) => { const o = otees.includes(i) || grillee === i; mettre(r, `.b${i}`, 'ote', otees.includes(i)); mettre(r, `.b${i}`, 'grille', grillee === i); mettre(r, `.b${i}`, 'on', !o); r.querySelector('.v' + i).style.opacity = o ? 0 : 1; });
  } }
};
