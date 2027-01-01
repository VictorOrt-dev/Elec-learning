// Quartier 4, « L'atelier » : dessins, jeux et textes. En relecture : aucun professionnel ne l'a encore relu.
// Ordre : le courant fait un aimant, l'aimant fait un moteur, le moteur à l'envers fait du courant (alternatif), un seul sens (continu), puis tout ensemble.
const ATELIER = ['aimant', 'moteur', 'dynamo', 'chargeur', 'trottinette'], NORD = '#E8574A', SUD = '#4F8FD0';
const roue = (x, y, r, cl = '') => `<g class="${cl}" style="transform-origin:${x}px ${y}px"><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#C6CCDA" stroke-width="3"/><path d="M${x - r} ${y}h${2 * r}M${x} ${y - r}v${2 * r}" stroke="#5C667E" stroke-width="1.6"/></g>`;
SCENES.atelier = { h: 250, svg: svg(`${MUR}${sol(222, '#4A3B32')}<path d="M-900 222H1260" stroke="#7A6855" stroke-width="4"/>
<path d="M176 96H-60M176 104H-60" stroke="#7A6855" stroke-width="7"/><path d="M150 172H350V182H150Z" fill="#7A6855"/><path d="M162 182V222M338 182V222" stroke="#54483C" stroke-width="8"/>
<g id="m-aimant"><path d="M-900 17H44V24" fill="none" stroke="#8C95AB" stroke-width="3"/><circle class="halo" cx="44" cy="44" r="52" fill="url(#g-halo)"/><path d="M22 40a22 22 0 0 1 44 0v8H22Z" fill="#8C95AB"/><rect class="lum" x="22" y="42" width="44" height="7" fill="#FFB020"/><g class="colle bouge"><circle cx="34" cy="56" r="5" fill="none" stroke="#C6CCDA" stroke-width="3"/><path d="M44 52h12v7H44Z" fill="#C6CCDA"/><path d="M40 64l12-3" stroke="#C6CCDA" stroke-width="4" stroke-linecap="round"/></g></g>
<g id="m-moteur"><circle class="halo" cx="126" cy="64" r="50" fill="url(#g-halo)"/><path d="M126 64V94M112 94h28" stroke="#8C95AB" stroke-width="5" stroke-linecap="round"/><circle cx="126" cy="62" r="25" fill="#1B2030" stroke="#8C95AB" stroke-width="3"/><g class="pales" style="transform-origin:126px 62px"><path d="M126 62q-4-20 8-20q8 10-8 20ZM126 62q19 6 14 17q-13 2-14-17ZM126 62q-15 14-22 4q3-13 22-4Z" fill="#C6CCDA"/></g></g>
<g id="m-dynamo"><circle class="halo" cx="118" cy="160" r="44" fill="url(#g-halo)"/>${roue(36, 194, 27, 'rr')}${roue(108, 194, 27, 'rr')}<path d="M36 194L56 160H96L108 194M56 160L74 194L96 160M74 194H36M96 160L92 146h12M50 152h14" stroke="#8FD6C1" stroke-width="4.5" fill="none" stroke-linejoin="round" stroke-linecap="round"/><path d="M106 152h12v12h-12Z" fill="#8C95AB"/><path class="lum" d="M118 152L176 134V186L118 164Z" fill="url(#g-faisceau)"/></g>
<g id="m-chargeur"><circle class="halo" cx="206" cy="144" r="44" fill="url(#g-halo)"/><rect x="192" y="118" width="30" height="54" rx="6" fill="#14171F" stroke="#8C95AB" stroke-width="2.5"/><g class="lum"><rect x="196" y="124" width="22" height="40" rx="2" fill="#8FD6C1"/><path d="M209 130l-8 14h6l-2 12 9-15h-6Z" fill="#14171F"/></g><path d="M207 172q0 6 20 4t24-60" fill="none" stroke="#C6CCDA" stroke-width="2.5"/><rect x="240" y="96" width="20" height="24" rx="5" fill="#E9ECF3"/></g>
<g id="m-trottinette"><circle class="halo" cx="318" cy="112" r="44" fill="url(#g-halo)"/>${roue(262, 210, 11, 'rr')}${roue(328, 210, 11, 'rr')}<path d="M262 208H312L326 208L314 104M302 104h24" stroke="#C6CCDA" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="320" cy="118" r="5" fill="#8C95AB"/><circle class="lum" cx="320" cy="118" r="5" fill="#FFE3A8"/></g>`, 250), poser: heros(ATELIER) };

/* ---------- 1. Un aimant qui s'éteint ---------- */
const voiture = `<path d="M-42-6V-20Q-42-26-34-27L-22-42H14L28-27Q42-26 42-16V-6Z" fill="#5FA8D3"/><path d="M-18-28L-10-38H-1V-28ZM4-38H12L20-28H4Z" fill="#12151F"/><circle cx="-24" cy="-6" r="9" fill="#14171F" stroke="#8C95AB" stroke-width="3"/><circle cx="24" cy="-6" r="9" fill="#14171F" stroke="#8C95AB" stroke-width="3"/>`;
SCENES.grue = { svg: svg(`${MUR}${sol(238, '#4A3B32')}<path d="M-900 30H1260" stroke="#FFB020" stroke-width="12"/><path d="M-900 30H1260" stroke="#14171F" stroke-width="12" stroke-dasharray="14 14" opacity=".35"/>
${[[164, 238], [182, 238], [200, 238], [173, 214], [191, 214]].map(([x, y], i) => `<rect x="${x - 8}" y="${y - 24}" width="16" height="24" rx="3" fill="${['#8FD6C1', '#FF8F6B', '#C6CCDA'][i % 3]}"/><path d="M${x - 8} ${y - 21}h16M${x - 8} ${y - 3}h16" stroke="#E9ECF3" stroke-width="2"/>`).join('')}
<path d="M246 186H338V200H246Z" fill="#2C5A4A"/><g class="auto bouge">${voiture}</g><path d="M242 196H342L334 262H250Z" fill="#3B7A64"/><path d="M262 206l3 46M292 206v46M322 206l-3 46" stroke="#2C5A4A" stroke-width="5"/>
<g class="chariot bouge"><rect x="-20" y="22" width="40" height="18" rx="5" fill="#8C95AB"/><g class="cable bouge"><path d="M0-300V-14" stroke="#C6CCDA" stroke-width="4"/><path d="M-32 0V-10Q-32-20-18-20H18Q32-20 32-10V0Z" fill="#8C95AB"/><rect class="bobine" x="-32" y="-8" width="64" height="8" rx="2" fill="#5C667E"/><g class="cache champ"><path d="M-24 6v12M-8 6v18M8 6v18M24 6v12" stroke="#FFC24D" stroke-width="3" stroke-linecap="round" stroke-dasharray="4 6"/></g></g></g>`),
  poser(r, { x = 74, bas, on, tient, ou = 'sol' }) {
    const y = bas ? (x === 182 ? 186 : 192) : 104, t = (s, v) => { r.querySelector(s).style.transform = v; };
    t('.chariot', `translate(${x}px,0)`); t('.cable', `translate(0,${y}px)`); t('.auto', tient ? `translate(${x}px,${y + 42}px)` : ou === 'benne' ? 'translate(292px,232px)' : 'translate(74px,238px)');
    r.querySelector('.bobine').style.fill = on ? '#FFB020' : ''; mettre(r, '.champ', 'cache', !on || tient);
  } };
JEUX.gruer = c => {
  let x = 182, on = 0, tient = 0, ou = 'sol', ferme = false;
  const maj = () => c.poser({ x, bas: x !== 292 && !tient, on, tient, ou });
  c.corps2('<button class="btn clair" id="aim" aria-pressed="false">Allumer l’aimant</button>');
  const b = $('#aim'), points = () => c.points([['voiture', 74, 214, 'Au-dessus de la voiture'], ['canettes', 182, 214, 'Au-dessus des canettes'], ['benne', 292, 214, 'Au-dessus de la benne']], id => {
    if (ferme) return; x = { voiture: 74, canettes: 182, benne: 292 }[id]; son('clic'); maj();
    if (on && !tient && x === 74 && ou === 'sol') { ferme = true; return c.plusTard(() => { tient = 1; ferme = false; maj(); son('juste'); c.dire('', 'Collée.', 'Emmène-la au-dessus de la benne.'); }, 720); }
    if (on && x === 182 && !tient) return alu();
    c.dire('', { 74: ou === 'sol' ? 'Au-dessus de la voiture.' : 'Plus rien ici.', 182: 'Des canettes en aluminium.', 292: 'Au-dessus de la benne.' }[x], tient && x === 292 ? 'Lâche-la.' : tient ? 'La benne est à droite.' : x === 74 && ou === 'sol' ? 'Allume l’aimant.' : ou === 'benne' && x === 182 ? 'Allume l’aimant.' : '');
  });
  const alu = () => {
    if (ou !== 'benne') return c.dire('', 'Elles ne bougent pas.', 'Elles sont en aluminium. Prends plutôt la voiture.');
    ferme = true; c.points([]); c.corps2(''); son('faux'); c.fini('juste', 'L’aluminium ne suit pas.', 'L’aimant attire l’acier et le laisse tomber quand on coupe. L’aluminium ne colle pas : c’est comme ça qu’on trie les déchets.');
  };
  b.onclick = () => {
    if (ferme) return; on = on ? 0 : 1; b.textContent = on ? 'Couper l’aimant' : 'Allumer l’aimant'; b.setAttribute('aria-pressed', !!on); son(on ? 'clic' : 'coupe');
    if (on && x === 74 && ou === 'sol') { tient = 1; maj(); son('juste'); return c.dire('', 'Collée.', 'Emmène-la au-dessus de la benne.'); }
    if (on && x === 182) { maj(); return alu(); }
    if (!on && tient) {
      tient = 0; vibrer(60);
      if (x === 292) { ou = 'benne'; maj(); lueur(); c.titrer('Et les canettes ?', 'Elles sont en aluminium. Va au-dessus, puis allume.'); return c.dire('juste', 'Lâchée d’un coup.', 'Plus de courant, plus d’aimant.'); }
      maj(); return c.dire('non', 'Lâchée trop tôt.', 'La benne est à droite.');
    }
    maj(); c.dire('', on ? 'L’aimant est allumé.' : 'L’aimant est éteint.', '');
  };
  maj(); points();
};

const TROMB = [[262, 150], [280, 158], [250, 168], [270, 178], [288, 182], [256, 194], [276, 204], [292, 210]];
SCENES.bobine = { svg: svg(`${MUR}${sol(266, '#4A3B32')}<g transform="translate(52 128) scale(.72)">${pile.replace(/<g>/, '<g transform="translate(-90 -78)">')}</g><path class="bas" fill="none" stroke="#D79A6A" stroke-width="5" stroke-linecap="round" d="M52 128V84Q52 76 60 76H100Q110 76 110 86V104"/><path class="haut" fill="none" stroke="#D79A6A" stroke-width="5" stroke-linecap="round"/>
<path d="M92 114H268L292 121L268 128H92Z" fill="url(#g-metal)"/><rect x="84" y="102" width="12" height="38" rx="4" fill="#8C95AB"/><g class="tours"></g><circle class="halo" cx="276" cy="124" r="70" fill="url(#g-halo)"/>
${TROMB.map((_, i) => `<g class="bouge tb${i}"><path d="M-7-10V8a7 7 0 0 0 14 0V-8a4.5 4.5 0 0 0-9 0V6" fill="none" stroke="#E9ECF3" stroke-width="2.6" stroke-linecap="round"/></g>`).join('')}
<text class="t nt" x="180" y="60" text-anchor="middle" style="font:700 24px Space Grotesk,sans-serif"></text>`),
  poser(r, { n = 0, coupe }) { // n : tours de fil
    const pas = 7, fin = 110 + n * pas; r.querySelector('.tours').innerHTML = Array.from({ length: n }, (_, i) => `<path d="M${112 + i * pas} 105q9 16 2 33" fill="none" stroke="#D79A6A" stroke-width="5" stroke-linecap="round"/>`).join('');
    r.querySelector('.haut').setAttribute('d', n ? `M${fin} 138V236Q${fin} 246 ${fin - 10} 246H62Q52 246 52 243` : 'M110 104V236Q110 246 100 246H62Q52 246 52 243');
    const k = coupe ? 0 : { 0: 0, 5: 1, 10: 3, 15: 5, 20: 8 }[n];
    TROMB.forEach(([x, y], i) => { r.querySelector('.tb' + i).style.transform = i < k ? `translate(${x}px,${y}px)` : `translate(${222 + i * 17}px,258px) rotate(${70 + i * 25}deg)`; });
    r.querySelector('.halo').style.opacity = k / 8; r.querySelector('.nt').textContent = `${n} tour${n > 1 ? 's' : ''}`;
  } };
JEUX.enrouler = c => {
  let n = 0; c.poser({ n });
  const T = { 5: ['Un trombone.', 'C’est déjà un aimant, tout faible.'], 10: ['Trois trombones.', 'Chaque tour s’ajoute aux autres.'], 15: ['Cinq trombones.', 'Encore un effort.'] };
  c.points([['clou', 180, 120, 'Enrouler cinq tours de plus']], () => {
    n += 5; c.poser({ n }); note(n / 5); if (n < 20) return c.dire('', ...T[n]);
    c.points([]); lueur(); c.titrer('Vingt tours, huit trombones.', 'Et si tu coupes le courant ?'); c.dire();
    c.corps2('<button class="btn clair" id="cut">Couper le courant</button>');
    $('#cut').onclick = () => { c.corps2(''); c.poser({ n, coupe: 1 }); son('coupe'); c.fini('juste', 'Tout tombe.', 'Le clou était un aimant grâce au courant. En vrai, fil et pile chauffent très vite dans ce montage : <b>on le regarde, on ne le fait pas.</b>'); };
  });
};
SCENES.boussole = { svg: svg(`${MUR}<path d="M72 104V126H48V213H68M188 104V126H210V213H190" fill="none" stroke="#D79A6A" stroke-width="6" stroke-linejoin="round"/><path d="M58 88H204" stroke="url(#g-metal)" stroke-width="20" stroke-linecap="round"/><path d="M58 88H204" stroke="#8C95AB" stroke-width="18" stroke-linecap="round"/>${Array.from({ length: 16 }, (_, i) => `<path d="M${72 + i * 7.6} 70q9 18 2 36" fill="none" stroke="#D79A6A" stroke-width="5" stroke-linecap="round"/>`).join('')}
<path class="flux" style="opacity:1" d="M192 213H210V126H188V104"/><path class="flux f2" style="opacity:1" d="M72 104V126H48V213H66"/><g class="pil bouge" style="transform-origin:130px 213px"><rect x="66" y="196" width="118" height="34" rx="7" fill="url(#g-pile)"/><path d="M148 196h29a7 7 0 0 1 7 7v20a7 7 0 0 1-7 7h-29Z" fill="#FFB020"/><rect x="184" y="205" width="8" height="16" rx="3" fill="#8C95AB"/><path d="M159 213h14M166 206v14M78 213h12" stroke="#14171F" stroke-width="4" stroke-linecap="round"/></g>
<circle cx="286" cy="96" r="54" fill="#E9ECF3" stroke="#8C95AB" stroke-width="7"/><path d="M286 50v8M286 134v8M240 96h8M324 96h8" stroke="#8C95AB" stroke-width="4" stroke-linecap="round"/><g class="aig bouge" style="transform-origin:286px 96px"><path d="M286 86L246 96L286 106Z" fill="${NORD}"/><path d="M286 86L326 96L286 106Z" fill="${SUD}"/></g><circle cx="286" cy="96" r="5" fill="#14171F"/>`),
  poser(r, { sens = 1 }) { r.querySelector('.pil').style.transform = r.querySelector('.aig').style.transform = sens < 0 ? 'rotate(180deg)' : ''; r.querySelectorAll('.flux').forEach(f => f.classList.toggle('inverse', sens < 0)); } };

/* ---------- 2. Le moteur ---------- */
SCENES.moteur = { svg: svg(`${MUR}<circle cx="180" cy="150" r="104" fill="#1B2030" stroke="#465372" stroke-width="4"/>
${[[8, NORD, 'N'], [298, SUD, 'S']].map(([x, k, l]) => `<rect x="${x}" y="82" width="54" height="136" rx="12" fill="${k}"/><text class="t" x="${x + 27}" y="162" text-anchor="middle" style="font:700 34px Space Grotesk,sans-serif;fill:#fff">${l}</text>`).join('')}
<g class="rotor" style="transform-origin:180px 150px"><rect class="ba" x="180" y="128" width="90" height="44" rx="10"/><rect class="bb" x="90" y="128" width="90" height="44" rx="10"/><rect x="150" y="122" width="60" height="56" rx="6" fill="#B87A4B"/><path d="M158 122v56M168 122v56M178 122v56M188 122v56M198 122v56" stroke="#D79A6A" stroke-width="4"/><g class="la"><text class="t ta" x="245" y="160" text-anchor="middle" style="font:700 28px Space Grotesk,sans-serif;fill:#fff"></text></g><g class="lb"><text class="t tb" x="115" y="160" text-anchor="middle" style="font:700 28px Space Grotesk,sans-serif;fill:#fff"></text></g></g><circle cx="180" cy="150" r="9" fill="#E9ECF3"/>
<text class="t tr" x="180" y="286" text-anchor="middle" style="font:700 20px Space Grotesk,sans-serif"></text>`),
  poser(r, { ang = -2.2, sens = 1, tours }) {
    const d = ang * 180 / Math.PI; r.querySelector('.rotor').style.transform = `rotate(${d}deg)`;
    r.querySelector('.ba').style.fill = sens > 0 ? NORD : SUD; r.querySelector('.bb').style.fill = sens > 0 ? SUD : NORD; r.querySelector('.ta').textContent = sens > 0 ? 'N' : 'S'; r.querySelector('.tb').textContent = sens > 0 ? 'S' : 'N';
    r.querySelector('.ta').setAttribute('transform', `rotate(${-d} 245 150)`); r.querySelector('.tb').setAttribute('transform', `rotate(${-d} 115 150)`);
    r.querySelector('.tr').textContent = tours === undefined ? '' : `${tours === .5 ? '½' : Math.floor(tours) + (tours % 1 ? '½' : '')} tour${tours >= 2 ? 's' : ''} sur 3`;
  } };
// Aimant tournant entre deux aimants fixes : couple = -sin(angle) x sens. L'aligner puis inverser le relance.
const pasMoteur = (m, dt, K = 6, frein = 1.6) => { m.v += (-Math.sin(m.a) * m.s * K - frein * m.v) * dt; m.a += m.v * dt; };
JEUX.tourner = c => {
  const m = { a: -2.2, v: 0, s: 1 }; let auto = 0, demis = 0, depuis = 0, appuis = 0, rates = 0;
  c.corps2('<button class="btn clair" id="inv">Inverser le courant</button>');
  const montrer = () => { if ($('#montre') || !$('#inv')) return; $('#inv').insertAdjacentHTML('afterend', '<button class="lien" id="montre">Montre-moi</button>'); $('#montre').onclick = () => { son('clic'); demis = 6; }; };
  $('#inv').onclick = () => {
    const face = Math.cos(m.a) * m.s > .8; m.s = -m.s; appuis++; depuis = 0; son('clic');
    if (face) m.v = Math.max(m.v, 2.4); else if (++rates > 3) montrer(); // en face : il repart toujours dans le même sens
    c.dire('', face ? 'Bien joué !' : 'Trop tôt.', face ? 'Il est repoussé d’un côté, attiré de l’autre.' : 'Attends qu’il soit juste en face.');
  };
  const arret = boucler(dt => {
    for (let i = 0; i < 4; i++) { if (auto && Math.sin(m.a) * m.s * Math.sign(m.v) > 0) m.s = -m.s; pasMoteur(m, dt / 4, auto ? 24 : 6); }
    depuis += dt; const t = Math.min(6, Math.floor(m.a / Math.PI + .1));
    if (t > demis) { demis = t; note(t); }
    if (m.a < (demis - 2) * Math.PI) m.a += 2 * Math.PI; // reculer ne fait jamais perdre un tour
    c.poser({ ang: m.a, sens: m.s, tours: demis / 2 });
    if (!auto && depuis > 4.5) { depuis = 0; if (++rates > 3) montrer(); c.dire('', 'Il s’est aligné, il ne bouge plus.', 'Inverse le courant : ce qui l’attirait va le repousser.'); }
    if (demis === 6 && !auto) { auto = .001; m.v = Math.max(m.v, 2); c.corps2(''); c.titrer('Maintenant, il inverse tout seul.', 'Dans un moteur, c’est une pièce qui s’en charge.'); c.dire(); son('moteur'); }
    if (auto && (auto += dt) > (REDUIT ? .6 : 2.6)) { arret(); lueur(); c.fini('juste', 'Ça, c’est un moteur.', `Des aimants qui se courent après, et un courant qui s’inverse au bon moment.${appuis ? ` Toi, tu l’as inversé ${appuis} fois.` : ''}`); }
  });
};

const MOTEURS = { frigo: 'Il pousse un fluide dans des tuyaux, pour sortir la chaleur.', hotte: 'Il fait tourner un ventilateur.', micro: 'Il fait tourner l’assiette, et un ventilateur.', mixeur: 'Il fait tourner les lames.', vaisselle: 'Il fait tourner la pompe qui projette l’eau.' };
SCENES.cuisine2 = { svg: svg(`${MUR}${sol(262, '#39445F')}<path d="M-900 262H1260" stroke="#5C667E" stroke-width="4"/>
<rect x="8" y="50" width="76" height="212" rx="8" fill="#E9ECF3"/><path d="M8 118H84" stroke="#8C95AB" stroke-width="4"/><path d="M74 70v32M74 134v46" stroke="#8C95AB" stroke-width="6" stroke-linecap="round"/>
<path d="M92 176H1260V186H92Z" fill="#7A6855"/><path d="M96 186H1260V262H96Z" fill="#54483C"/><rect x="104" y="192" width="66" height="70" rx="4" fill="#C6CCDA"/><path d="M114 202h46" stroke="#8C95AB" stroke-width="6" stroke-linecap="round"/><path d="M104 212h66" stroke="#8C95AB" stroke-width="3"/><path d="M137 222q10 12 0 24q-10-12 0-24Z" fill="#5FA8D3"/>
<path d="M168 28H226V54L246 80H148L168 54Z" fill="#8C95AB"/><path d="M148 80H246V88H148Z" fill="#C6CCDA"/><path d="M176 172h46v4h-46Z" fill="#14171F"/><path d="M182 148h34v24h-34Z" fill="#5C667E"/><path d="M216 154h14" stroke="#5C667E" stroke-width="5" stroke-linecap="round"/>
<path d="M262 96H1260V104H262Z" fill="#7A6855"/><rect x="268" y="46" width="84" height="50" rx="6" fill="#39445F" stroke="#8C95AB" stroke-width="2.5"/><rect x="275" y="53" width="52" height="36" rx="3" fill="#FFE3A8" opacity=".85"/><ellipse cx="301" cy="80" rx="18" ry="4" fill="#8C95AB"/><circle cx="339" cy="62" r="3.5" fill="#C6CCDA"/><circle cx="339" cy="76" r="3.5" fill="#C6CCDA"/>
<path d="M108 176L112 146H140L144 176Z" fill="#FF8F6B"/><path d="M144 152q12 4 4 16" fill="none" stroke="#14171F" stroke-width="5"/><path d="M118 146h16" stroke="#14171F" stroke-width="5" stroke-linecap="round"/>
<path d="M256 176h28v-14h-28Z" fill="#14171F"/><path d="M258 162L254 124H286L282 162Z" fill="#8FD6C1" opacity=".8"/><path d="M262 156l8-7 8 7" stroke="#E9ECF3" stroke-width="3" fill="none"/>
<rect x="302" y="146" width="46" height="30" rx="8" fill="#C6CCDA"/><path d="M310 146v-10h12v10M328 146v-10h12v10" fill="#E0A057"/>`), poser() {} };
JEUX.chercherMoteurs = c => {
  const vus = new Set();
  c.points([['frigo', 44, 150, 'Le frigo'], ['hotte', 197, 66, 'La hotte'], ['micro', 302, 70, 'Le micro-ondes'], ['mixeur', 270, 146, 'Le mixeur'], ['vaisselle', 137, 230, 'Le lave-vaisselle'], ['bouilloire', 126, 162, 'La bouilloire'], ['grillepain', 326, 160, 'Le grille-pain']], (id, b) => {
    b.classList.add('vu'); const nom = b.getAttribute('aria-label');
    if (!MOTEURS[id]) { son('faux'); return c.dire('non', 'Pas ici.', 'Le courant est freiné, ça chauffe, et rien ne tourne.'); }
    vus.add(id); note(vus.size); c.texte(`Cinq moteurs sont cachés : ${vus.size} sur 5.`);
    vus.size === 5 ? c.fini('juste', nom + ' : le cinquième.', MOTEURS[id] + ' <b>Quand ça ronronne ou que ça tourne, il y a presque toujours un moteur.</b>') : c.dire('juste', nom + '.', MOTEURS[id]);
  });
};
SCENES.ventilo = { svg: svg(`${MUR}${sol(262, '#39445F')}<path d="M180 130V250M130 258h100" stroke="#8C95AB" stroke-width="12" stroke-linecap="round"/><circle class="halo" style="opacity:.8" cx="180" cy="124" r="100" fill="url(#g-halo)"/><circle cx="180" cy="124" r="90" fill="#1B2030" stroke="#8C95AB" stroke-width="7"/><g transform="rotate(24 180 124)"><path d="M180 124q-22-72 26-76q28 34-26 76ZM180 124q74 18 56 62q-46 10-56-62ZM180 124q-52 54-82 18q8-48 82-18Z" fill="#5C667E"/></g><circle cx="180" cy="124" r="14" fill="#C6CCDA"/><g class="foulard bouge"><path d="M196 58q38-20 62 8q-10 22 8 40q-6 34-30 30q-34 2-26-30q-22-22-14-48Z" fill="#8F7FB5"/><path d="M212 70q20 24 18 56M236 72q-4 24 12 40" stroke="#5A4A78" stroke-width="4" fill="none"/></g><path class="ronfle" d="M106 60l-14-10M98 90l-18-4M250 176l16 10" stroke="#FFB020" stroke-width="5" stroke-linecap="round"/>`),
  poser(r, { hors }) { r.querySelector('.foulard').style.transform = hors ? 'translate(62px,128px)' : ''; r.querySelector('.ronfle').style.opacity = hors ? 0 : 1; } };

/* ---------- 3. La dynamo ---------- */
const TOUR = 'M149 48Q160 48 160 36Q160 24 172 24H312Q322 24 322 34V200Q322 210 312 210H280V171M262 171H222V250Q222 260 212 260H172Q160 260 160 251Q160 242 149 242M87 242H34Q24 242 24 232V58Q24 48 34 48H87';
SCENES.dynamo = { svg: svg(`${MUR}<path d="${TOUR.replace('H280V171M', 'H280V196M')}" fill="none" stroke="#D79A6A" stroke-width="5" stroke-linejoin="round"/>
${ampoule(280, 96, 'amp-d')}<path class="billes" fill="none" stroke="#FFE3A8" stroke-width="7" stroke-linecap="round" stroke-dasharray="0 17" d="${TOUR}"/>
${[48, 242].map(y => `<g transform="${y > 100 ? `translate(116 ${y}) scale(-1 1)` : `translate(120 ${y})`}">${[0, 1, 2, 3, 4, 5, 6].map(i => `<path d="M${-33 + i * 10}-11q8 11 2 22" fill="none" stroke="#D79A6A" stroke-width="5" stroke-linecap="round"/>`).join('')}</g>`).join('')}
<circle cx="120" cy="145" r="76" fill="#1B2030" stroke="#465372" stroke-width="3" stroke-dasharray="7 9"/><g class="mag" style="transform-origin:120px 145px"><path d="M120 125H182Q190 125 190 133V157Q190 165 182 165H120Z" fill="${NORD}"/><path d="M120 125H58Q50 125 50 133V157Q50 165 58 165H120Z" fill="${SUD}"/><circle cx="172" cy="145" r="7" fill="#fff"/></g><circle cx="120" cy="145" r="7" fill="#E9ECF3"/>
<g transform="translate(284 262)"><path d="M-48 14A48 48 0 0 1 48 14Z" fill="#E9ECF3"/><path d="M-32-6l-6-5M0-20v-8M32-6l6-5" stroke="#8C95AB" stroke-width="3"/><path class="sg" d="M-20 6H-38M-38 6l7-6M-38 6l7 6" fill="none" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/><path class="sd" d="M20 6H38M38 6l-7-6M38 6l-7 6" fill="none" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/><path class="aigu" d="M0 12V-24" stroke="#C42B2B" stroke-width="4" stroke-linecap="round" style="transform-origin:0 12px"/><circle cy="12" r="5" fill="#14171F"/></g>`),
  poser(r, { ang = 0, p = 0, dec = 0, l = 0 }) { // p : poussée, de -1 à 1 ; dec : place des billes ; l : éclat
    r.querySelector('.mag').style.transform = `rotate(${ang}rad)`; r.querySelector('.aigu').style.transform = `rotate(${p * 58}deg)`; r.querySelector('.billes').style.strokeDashoffset = dec; r.querySelector('.billes').style.opacity = .55 + l * .45;
    r.querySelector('.sd').style.stroke = p > .15 ? '#C42B2B' : '#C6CCDA'; r.querySelector('.sg').style.stroke = p < -.15 ? '#C42B2B' : '#C6CCDA';
    r.querySelector('.halo').style.opacity = l; r.querySelector('.verre').style.fill = l > .55 ? '#FFD277' : l > .15 ? '#8A6530' : ''; r.querySelector('.fila').style.stroke = l > .15 ? '#fff' : '';
  } };
JEUX.mouliner = c => {
  let ang = 0, vise = 0, dernier = null, total = 0, p = 0, l = 0, dec = 0, dit = 0, fini = false;
  const n = document.createElement('div'); n.className = 'regle'; n.innerHTML = '<button class="btn clair" id="tourne">Ou touche ici, vite</button>'; c.panneau.append(n);
  $('#tourne').onclick = () => { vise += 1.3; son('tic'); };
  c.glisser((x, y) => { const a = Math.atan2(y - 145, x - 120); if (Math.hypot(x - 120, y - 145) < 18) return; if (dernier !== null) { let d = a - dernier; if (d > Math.PI) d -= 2 * Math.PI; if (d < -Math.PI) d += 2 * Math.PI; vise += d; } dernier = a; }, () => { dernier = null; });
  const arret = boucler(dt => {
    const d = (vise - ang) * Math.min(1, dt * 12); ang += d; total += Math.abs(d); const v = dt ? d / dt : 0;
    p += (Math.max(-1, Math.min(1, v / 7 * Math.sin(ang))) - p) * Math.min(1, dt * 20); l += (Math.min(1, Math.abs(v) / 7) - l) * Math.min(1, dt * 5); dec -= p * dt * 130; c.poser({ ang, p, dec, l });
    const t = Math.floor(total / 6.283);
    if (t > dit) { dit = t; note(t); if (t < 5) c.dire('', ['Ça éclaire !', 'Regarde l’aiguille.', 'Regarde les billes.', 'Encore un tour.'][t - 1], ['Continue de tourner.', 'Elle part à droite, puis à gauche, puis à droite.', 'Elles avancent, puis elles reculent.', ''][t - 1]); }
    if (t < 5 || fini) return; fini = true; arret(); c.arreter(); n.remove(); lueur(); son('allume'); ralenti();
  });
  const ralenti = () => {
    let a = 0, sens = 0; c.titrer('Le même tour, au ralenti.', 'Suis les billes, puis l’aiguille.'); c.dire();
    const stop = boucler(dt => {
      a += dt * 1.5; p = Math.sin(a) * .85; dec -= p * dt * 60; c.poser({ ang: a, p, dec, l: Math.abs(p) });
      const s = p > .15 ? 1 : p < -.15 ? -1 : 0;
      if (s && s !== sens) { sens = s; c.dire('', s > 0 ? 'Elles avancent.' : 'Elles reculent.', s > 0 ? 'Un côté de l’aimant passe devant le fil.' : 'L’autre côté passe : le courant change de sens.'); }
      if (a < 9.2) return; stop(); lueur();
      c.fini('juste', 'Tu viens de faire du courant.', 'Un aimant qui tourne près d’un fil enroulé pousse le courant. C’est ce que fait la dynamo d’un vélo.');
    });
  };
};
SCENES.scie = { svg: svg(`${MUR}${sol(256, '#4A3B32')}<rect x="60" y="150" width="240" height="70" rx="35" fill="#7A6855"/><ellipse cx="282" cy="185" rx="20" ry="35" fill="#D0A878"/><ellipse cx="282" cy="185" rx="11" ry="20" fill="none" stroke="#7A6855" stroke-width="3"/><path d="M96 220L78 262M96 220L118 262M264 220L246 262M264 220L286 262" stroke="#54483C" stroke-width="9" stroke-linecap="round"/><path class="mur" d="M172 150h10v34h-10Z"/>
<g class="vavient"><path d="M56 118H276V${166}l-10-8-10 8-10-8-10 8-10-8-10 8-10-8-10 8-10-8-10 8-10-8-10 8-10-8-10 8-10-8-10 8-10-8-10 8-10-8-10 8-10-8-10 8Z" fill="#C6CCDA"/><path d="M276 106q46-6 50 26q0 40-50 34Z" fill="#B5762B"/><rect class="mur" x="288" y="122" width="22" height="26" rx="9"/></g><path d="M92 78H268M92 78l16-12M92 78l16 12M268 78l-16-12M268 78l-16 12" stroke="#FFB020" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`), poser() {} };

/* ---------- 4. Le chargeur ---------- */
const fleche = (x, y, deux) => `<path d="M${x - 26} ${y}H${x + 26}M${x + 26} ${y}l-11-9M${x + 26} ${y}l-11 9${deux ? `M${x - 26} ${y}l11-9M${x - 26} ${y}l11 9` : ''}" fill="none" stroke="#FFB020" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`;
const telephone = (x, y) => `<g transform="translate(${x} ${y})"><rect x="-26" y="-46" width="52" height="92" rx="9" fill="#14171F" stroke="#C6CCDA" stroke-width="3"/><rect class="ecr" x="-20" y="-37" width="40" height="74" rx="3" fill="#283046"/><path class="ecl" d="M4-20l-15 24h11l-4 18 17-26H2Z" fill="#5C667E"/></g>`;
SCENES.bloc = { svg: svg(`${MUR}${prisePetite(48, 150, 1.4)}<path class="lien" stroke="#C6CCDA" stroke-width="7"/><rect x="126" y="108" width="88" height="84" rx="16" fill="#E9ECF3"/><path d="M148 130h44v40h-44ZM158 140h24v20h-24Z" fill="none" stroke="#8C95AB" stroke-width="4" stroke-linejoin="round"/>${telephone(314, 150)}<g class="sens">${fleche(94, 92, true)}${fleche(250, 92)}</g><text class="t" x="48" y="214" text-anchor="middle">Prise</text><text class="t" x="170" y="214" text-anchor="middle">Chargeur</text><text class="t" x="314" y="222" text-anchor="middle">Téléphone</text>`),
  poser(r, { sens, hors }) { r.querySelector('.lien').setAttribute('d', `M${hors ? 104 : 66} 150H140M204 150H290`); r.querySelector('.sens').style.opacity = sens ? 1 : 0; r.querySelector('.ecr').style.fill = hors ? '#39445F' : '#8FD6C1'; r.querySelector('.ecl').style.fill = hors ? '#8C95AB' : '#14171F'; } };
const PORTES = { hg: [120, 95, -42.5], hd: [240, 95, -137.5], bg: [120, 205, -137.5], bd: [240, 205, -42.5] };
const VOIES = { aller: 'M-60 150H60L180 40V260L300 150H420', retour: 'M420 150H300L180 40V260L60 150H-60', 'cc-hd': 'M-60 150H60L180 40L300 150H420', 'cc-bg': 'M-60 150H60L180 260L300 150H420' };
SCENES.pont = { svg: svg(`${MUR}<path class="fil" d="M-900 150H60L180 40L300 150H1260M60 150L180 260L300 150M180 40V104M180 196V260"/>${telephone(180, 150)}
${Object.entries(VOIES).map(([k, d]) => k.startsWith('cc') ? rouge(d, 'v-' + k) : `<path class="flux v-${k}" d="${d}"/>`).join('')}
${Object.entries(PORTES).map(([k, [x, y, a]]) => `<g class="po-${k}" transform="translate(${x} ${y})"><circle class="rond-p" r="23" fill="#283046" stroke="#8C95AB" stroke-width="3"/><g class="sym"><g class="bouge tr" ><path d="M-13 0H12M12 0L2-9M12 0L2 9" fill="none" stroke="#FFB020" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></g></g><text class="t plus" y="8" text-anchor="middle" style="font:700 24px Space Grotesk,sans-serif">?</text></g>`).join('')}<path class="flux stop"/><text class="t" x="10" y="120">Prise,</text><text class="t" x="10" y="137">trou 1</text><text class="t" x="350" y="120" text-anchor="end">Prise,</text><text class="t" x="350" y="137" text-anchor="end">trou 2</text>`),
  // hd et bg : 0 = pas de porte, 1 = bon sens, -1 = à l'envers. voie : trajet montré.
  poser(r, { hd = 0, bg = 0, voie, bute }) { // bute : les billes attendent devant une porte fermée
    for (const [k, v] of [['hg', 1], ['bd', 1], ['hd', hd], ['bg', bg]]) { const g = r.querySelector('.po-' + k); g.querySelector('.tr').style.transform = `rotate(${PORTES[k][2] + (v < 0 ? 180 : 0)}deg)`; g.querySelector('.sym').style.opacity = v ? 1 : 0; g.querySelector('.plus').style.opacity = v ? 0 : 1; g.querySelector('.rond-p').style.strokeDasharray = v ? '' : '5 6'; }
    for (const k in VOIES) r.querySelector('.v-' + k).style.opacity = voie === k ? 1 : 0;
    const b = r.querySelector('.stop'); b.style.opacity = bute ? 1 : 0; if (bute) b.setAttribute('d', hd > 0 ? 'M420 150H300L180 40V260L138 222' : 'M420 150H300L258 112');
    const ok = voie === 'aller' || voie === 'retour'; r.querySelector('.ecr').style.fill = ok ? '#8FD6C1' : ''; r.querySelector('.ecl').style.fill = ok ? '#14171F' : '';
  } };
const essaiPont = (sens, hd, bg) => sens === 'aller' ? (hd < 0 ? 'cc-hd' : bg < 0 ? 'cc-bg' : 'aller') : hd > 0 && bg > 0 ? 'retour' : null;
JEUX.portes = c => {
  let hd = 0, bg = 0, etape = 1; const vus = new Set(), bons = new Set();
  c.corps2('<div class="deux nuit"><button class="rep" data-s="retour"><span>← À gauche</span></button><button class="rep" data-s="aller"><span>À droite →</span></button></div>');
  const poser = () => c.points([['hd', 240, 95, 'Porte du haut, à droite'], ['bg', 120, 205, 'Porte du bas, à gauche']], id => {
    const neuve = id === 'hd' ? !hd : !bg; if (id === 'hd') hd = hd > 0 ? -1 : 1; else bg = bg === 0 ? -1 : -bg; bons.clear(); son('clic'); c.poser({ hd, bg });
    c.dire('', neuve ? 'Porte posée.' : 'Porte retournée.', hd && bg ? 'Essaie dans les deux sens.' : 'Il en manque encore une.');
  }, { nu: true, quoi: 'un « ? », ou une porte que tu as posée' });
  c.panneau.querySelectorAll('.rep').forEach(b => { b.onclick = () => {
    const s = b.dataset.s, voie = essaiPont(s, hd, bg); c.poser({ hd, bg, voie, bute: !voie });
    if (voie?.startsWith('cc')) { son('danger'); vibrer([60, 40, 120]); return c.dire('danger', 'Raccourci !', 'Le courant évite le téléphone. Une des portes est à l’envers.'); }
    son(voie ? 'allume' : 'coupe'); vus.add(s); voie ? bons.add(s) : bons.delete(s);
    if (etape === 1) {
      if (vus.size < 2) return c.dire('', voie ? 'Ça charge.' : 'Bloqué.', voie ? 'Dans ce sens, les deux portes s’ouvrent. Et vers la gauche ?' : 'Les billes n’ont aucun passage. Et vers la droite ?');
      etape = 2; c.panneau.style.display = 'none'; return c.dire('', 'Une fois sur deux, rien.', 'Vers la gauche, les billes n’ont aucun passage. Il faut deux portes de plus.', ['Les poser', () => { c.panneau.style.display = ''; c.poser({ hd, bg }); c.titrer('Fais charger le téléphone dans les deux sens.', 'Touche un « ? » pour poser une porte, encore pour la retourner. Puis essaie.'); c.dire(); poser(); }], true);
    }
    if (bons.size === 2) { c.points([]); c.corps2(''); lueur(); return c.fini('juste', 'Toujours dans le même sens.', 'Que la prise pousse à droite ou à gauche, le courant traverse le téléphone de haut en bas. Le va-et-vient est devenu un sens unique.'); }
    c.dire(voie ? 'juste' : 'non', voie ? 'Ça charge.' : 'Bloqué.', voie ? `Et vers la ${s === 'aller' ? 'gauche' : 'droite'} ?` : hd && bg ? 'Une porte au moins est dans le mauvais sens.' : 'Il manque une porte.');
  }; });
  c.poser({});
};
JEUX.trierSens = c => paquet(c, { non: 'Va-et-vient', oui: 'Un seul sens', vu() {}, cartes: [
  { texte: 'Une pile', oui: true, pourquoi: 'Elle pousse toujours du même côté.', vignette: ['piles', { p: [1, 0, 0, 0] }] }, { texte: 'La prise du mur', oui: false, pourquoi: 'Elle pousse d’un côté, puis de l’autre. Elle change de sens 100 fois par seconde.', vignette: ['socle', {}] },
  { texte: 'Le petit câble qui entre dans ton téléphone', oui: true, pourquoi: 'Le chargeur a déjà fait le travail.', vignette: ['bloc', {}] }, { texte: 'La dynamo du vélo', oui: false, pourquoi: 'L’aimant tourne : le courant va, puis revient.', vignette: ['dynamo', { ang: .5 }] },
  { texte: 'La batterie de la trottinette', oui: true, pourquoi: 'Une batterie, c’est comme une pile, mais qu’on recharge.', vignette: ['piste', {}] }, { texte: 'La ligne à 20 000 volts', oui: false, pourquoi: 'Presque tout le réseau marche en va-et-vient, des centrales jusqu’à chez toi.', vignette: ['ligne', {}] }],
verdict: (bon, k) => [bon ? 'juste' : 'non', bon ? 'Exact.' : k.oui ? 'Non : un seul sens.' : 'Non : un va-et-vient.'],
fin: (g, v, t) => c.fini(g, v, t) });

/* ---------- 5. La trottinette ---------- */
const PROFIL = [[0, 210], [40, 210], [105, 120], [135, 120], [205, 220], [225, 220], [262, 158], [300, 158], [420, 158]], LONG = 290, ECH = 6;
const hauteur = x => { for (let i = 1; i < PROFIL.length; i++) { const [a, ya] = PROFIL[i - 1], [b, yb] = PROFIL[i]; if (x <= b) return ya + (yb - ya) * (1 - Math.cos(Math.PI * Math.max(0, x - a) / (b - a))) / 2; } return 158; };
const pente = x => (hauteur(x + .5) - hauteur(x - .5)) / ECH;                 // positive en descente (y vers le bas)
// mode : 1 accélérer, 0 rouler, -1 freiner avec le moteur. e : charge, en %. Au-delà de VMAX, les freins ordinaires retiennent, et chauffent.
const VMAX = 8, COUT = .3, RENDU = .7;
const pasTrott = (s, mode, dt) => {
  const pousse = mode > 0 && s.e > 0 && s.v < VMAX - 1 ? 5.4 : 0, retient = mode < 0 ? .55 * s.v : 0;
  const v = s.v + (pousse - retient + pente(s.x) * 8 - .2 - s.v * .025) * dt; s.chauffe = v > VMAX;
  s.e = Math.max(0, Math.min(100, s.e + (retient * RENDU - pousse) * s.v * COUT * dt - (mode > 0 ? .25 * dt : 0)));
  s.v = Math.max(0, Math.min(VMAX, v)); s.x += s.v * dt;
};
const trottinette = `<circle cx="-26" cy="-9" r="9" fill="#14171F" stroke="#C6CCDA" stroke-width="3"/><circle cx="28" cy="-9" r="9" fill="#14171F" stroke="#C6CCDA" stroke-width="3"/><path d="M-26-10H18L28-10L18-62M8-62h16" fill="none" stroke="#C6CCDA" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`;
// Une pièce, la porte de sortie d’un côté, la trottinette : où la recharger ?
SCENES.recharge = { svg: svg(`${MUR}${sol(252, '#39445F')}<path d="M-900 252H1260" stroke="#5C667E" stroke-width="4"/><rect x="22" y="104" width="62" height="148" rx="3" fill="#7A6855"/><circle cx="74" cy="182" r="4" fill="#FFD277"/><rect x="26" y="74" width="54" height="22" rx="5" fill="#1F8A50"/><text class="t" x="53" y="90" text-anchor="middle" style="font-size:13px">Sortie</text>
<rect x="316" y="168" width="28" height="28" rx="6" fill="#E9ECF3"/><circle cx="330" cy="182" r="9" fill="#C6CCDA"/><g class="charge2"><rect x="322" y="172" width="16" height="20" rx="5" fill="#14171F"/><path d="M330 192Q332 236 296 236" fill="none" stroke="#14171F" stroke-width="5"/><g transform="translate(166 130) scale(.5)">${bonhomme({ tete: [68, 70], cou: [68, 108], hanche: [68, 176], cg: [38, 134], mg: [40, 168], cd: [98, 130], md: [122, 108], pg: [56, 244], pd: [80, 244] })}</g></g><g class="trott2 bouge"><g transform="translate(160 250) scale(1.4)">${trottinette}<circle class="voyant" cx="-4" cy="-10" r="4" fill="#4BD584"/></g></g>`),
  poser(r, { charge }) { r.querySelector('.charge2').style.display = r.querySelector('.voyant').style.display = charge ? '' : 'none'; r.querySelector('.trott2').style.transform = charge ? 'translateX(106px)' : ''; } };
SCENES.piste = { svg: svg(`${FOND}${etoiles}<g class="monde"><path d="M${Array.from({ length: 110 }, (_, i) => `${(i - 20) * 4 * ECH} ${hauteur(Math.max(0, (i - 20) * 4)).toFixed(1)}`).join('L')}V900H-480Z" fill="#2C5A4A"/><path d="M${Array.from({ length: 110 }, (_, i) => `${(i - 20) * 4 * ECH} ${hauteur(Math.max(0, (i - 20) * 4)).toFixed(1)}`).join('L')}" fill="none" stroke="#8C95AB" stroke-width="7"/>
<g class="sapins">${[18, 62, 96, 128, 158, 196, 246].map((m, i) => { const x = m * ECH, y = hauteur(m); return `<path d="M${x} ${y + 34}v-26" stroke="#54483C" stroke-width="6"/><path d="M${x} ${y - 28}l17 40h-34Z" fill="${i % 2 ? '#3B7A64' : '#4E8F78'}"/>`; }).join('')}</g>
<g transform="translate(${LONG * ECH + 60} 158)"><rect x="-10" y="-66" width="92" height="66" fill="#465372"/><path d="M-22-62L36-104L94-62Z" fill="#7A6855"/><rect x="6" y="-48" width="24" height="22" fill="#FFD277"/><rect x="50" y="-42" width="20" height="42" fill="#1B2030"/><circle cx="18" cy="-37" r="46" fill="url(#g-halo)"/></g></g>
<g class="pilote">${trottinette}<g class="gars"><g transform="translate(-84 -118) scale(.5)">${bonhomme({ tete: [156, 40], cou: [152, 74], hanche: [146, 134], cg: [176, 98], mg: [202, 112], pg: [138, 204], pd: [162, 204] })}</g><path d="M-16-94a11 11 0 0 1 20-2Z" fill="#FFB020"/></g><path class="jus" d="M-34-26l-12-8M-36-16h-14" stroke="#FFB020" stroke-width="4" stroke-linecap="round"/></g>`),
  poser(r, { x = 118, mode = 0, seule }) { r.querySelectorAll('.gars,.sapins').forEach(e => { e.style.display = seule ? 'none' : ''; }); r.querySelector('.monde').style.transform = `translateX(${130 - x * ECH}px)`; r.querySelector('.pilote').style.transform = `translate(130px,${hauteur(x) - 3}px) rotate(${Math.atan(pente(x)) * 57.3}deg)`; const j = r.querySelector('.jus'); j.style.opacity = mode ? 1 : 0; j.style.stroke = mode < 0 ? '#8FD6C1' : '#FFB020'; } };
const DEPART = { x: 6, v: 0, e: 84 };
JEUX.rouler = c => {
  let s = { ...DEPART }, mode = 0, vif = true, gagne = 0, dernierE = DEPART.e;
  c.corps2(`<div class="jauge verte" role="img" aria-label="Batterie"><i></i><span></span></div><div class="deux trois nuit">${[[-1, 'Freiner'], [0, 'Rouler'], [1, 'Accélérer']].map(([m, t]) => `<button class="rep" data-m="${m}" aria-pressed="${!m}">${t}</button>`).join('')}</div>`);
  const jauge = $('.jauge', c.panneau), bs = [...c.panneau.querySelectorAll('.rep')], mettreMode = m => { mode = m; bs.forEach(b => b.setAttribute('aria-pressed', +b.dataset.m === m)); };
  bs.forEach(b => { b.onclick = () => { mettreMode(+b.dataset.m); son('clic'); }; });
  const partir = () => { s = { ...DEPART }; vif = true; gagne = 0; dernierE = s.e; mettreMode(0); c.panneau.style.display = ''; c.dire(); };
  const arret = boucler(dt => {
    if (!vif) return; pasTrott(s, mode, dt); if (s.e > dernierE) gagne += s.e - dernierE; dernierE = s.e; c.poser({ x: s.x, mode: s.v > .3 || mode > 0 ? mode : 0 });
    $('i', jauge).style.width = s.e + '%'; $('span', jauge).textContent = `Batterie ${Math.round(s.e)}\u00a0%${mode < 0 && s.v > .3 ? ' : le moteur recharge' : s.chauffe ? ' : trop vite, les freins chauffent' : mode > 0 && s.e > 0 ? ' : elle pousse le moteur' : s.v < .05 ? ' : tu es à l’arrêt' : ''}`; jauge.classList.toggle('trop', s.e < 8);
    if (s.x >= LONG) { vif = false; arret(); lueur(); son('fete'); c.corps2(''); return c.fini('juste', 'Arrivé !', `Il te reste ${Math.round(s.e)}\u00a0% de batterie. En freinant, tu en as regagné ${Math.round(gagne)}\u00a0%. En vrai, on en regagne souvent moins.`); }
    if (s.e <= 0 && s.v < .05) { vif = false; son('faux'); c.panneau.style.display = 'none'; c.dire('non', `À plat, à ${Math.round(LONG - s.x)} mètres de la maison.`, gagne > 12 ? 'Tu as regagné de l’énergie, mais pas assez. Dans la descente, freine plus tôt. Ailleurs, évite.' : 'Dans la grande descente, freine : la batterie remonte.', ['Recommencer', partir], true); }
  });
  c.poser({ x: s.x });
};

/* ---------- Textes ---------- */
Object.assign(LECONS, {
  aimant: {
    titre: 'Un aimant qui s’éteint', objet: 'Prends les commandes d’une grue de casse automobile.',
    accroche: 'Une grue soulève une voiture avec un aimant, puis la lâche d’un coup. Comment l’aimant s’éteint-il ?',
    sais: 'Un fil où passe le courant devient un aimant.',
    soir: 'L’aimant du frigo ne s’éteint jamais. Celui de la grue, si. Quelle est la différence ?',
    rappel: { q: 'Tu te souviens ? Comment fait-on un aimant qui s’éteint ?', choix: [
      ['Avec un fil enroulé et du courant', 'ok', 'C’est ça.', 'Pas de courant, pas d’aimant.'],
      ['Avec un aimant ordinaire, plus petit', 'non', 'Non.', 'Lui attire tout le temps, sans courant.']] },
    ecrans: [
      { scene: 'grue', pose: { x: 292, tient: 1, on: 1 }, titre: 'Une grue soulève une voiture, puis la lâche d’un coup. Comment son aimant s’éteint-il ?', choix: [
        ['On l’éloigne de la voiture', 'non', '', 'Si on l’éloignait, il emporterait la voiture avec lui. Prends les commandes, tu vas voir.'],
        ['On coupe le courant', 'ok', 'Bien vu.', 'Prends les commandes.'],
        ['Une lame décolle la voiture', 'non', '', 'Pas besoin de lame. Prends les commandes, tu vas voir.'],
        ['Je ne sais pas', '', 'Essaie.', 'Prends les commandes.']], bouton: 'Prendre les commandes' },
      { scene: 'grue', pose: { x: 182, bas: 1 }, titre: 'Mets la voiture dans la benne.', texte: 'Touche un rond pour déplacer la grue.', jeu: 'gruer' },
      { scene: 'bobine', pose: {}, titre: 'Fabrique un aimant avec du fil.', texte: 'Touche le clou pour enrouler. À l’écran seulement.', jeu: 'enrouler' },
      { scene: 'bobine', pose: { n: 20 }, titre: 'Un fil où passe le courant devient un aimant.', texte: 'Tout droit, il attire à peine. Enroulé, chaque tour s’ajoute aux autres. C’est un <b>électroaimant</b>.', bouton: 'Et si je retourne la pile ?' },
      { scene: 'boussole', pose: { sens: 1 }, apres: { sens: -1 }, suite: 'Et dans le disjoncteur ?', titre: 'Une boussole est posée à côté. Tu retournes la pile. Que fait l’aiguille ?', regle: 'Quand le courant change de sens, l’aimant qu’il fait change de sens aussi.', choix: [
        ['Rien', 'non', 'Elle bouge, au contraire.', 'Le courant va maintenant dans l’autre sens.'],
        ['Elle se retourne', 'ok', 'Courant inversé, aiguille inversée.', 'L’aimant que fait le courant s’est retourné aussi. <b>Garde ça en tête : c’est le secret des moteurs.</b>'],
        ['Elle montre toujours le nord', 'non', 'Pas ici.', 'L’aimant est tout près, et bien plus fort que la Terre.']] },
      { scene: 'disj', pose: { m: 1, coupe: 1, court: 1 }, effet: { vois: [[113, 147, 26, 30]] }, titre: 'Dans le disjoncteur, un aimant coupait tout de suite. D’où venait-il ?', regle: 'Un fil où passe le courant devient un aimant.', choix: [
        ['C’était un aimant ordinaire, collé là', 'non', 'Il tirerait tout le temps.', 'Regarde le fil enroulé.'],
        ['Du courant lui-même', 'ok', 'Le courant fait son propre aimant.', 'Plus il passe de courant, plus il tire fort. À des centaines d’ampères, il ouvre d’un coup.'],
        ['Du bouton Test', 'non', 'Non.', 'Lui est sur le différentiel. Regarde le fil enroulé.']] }]
  },
  moteur: {
    titre: 'Fais tourner un moteur', objet: 'Inverse le courant au bon moment, et ça tourne.',
    accroche: 'Un aimant s’aligne, puis il ne bouge plus. Alors, comment un moteur fait-il pour tourner sans fin ?',
    sais: 'Un moteur, ce sont des aimants qu’on inverse au bon moment.',
    soir: 'Combien y a-t-il de moteurs dans ta cuisine ? Compte tout ce qui ronronne ou qui tourne.',
    rappel: { q: 'Tu te souviens ? Pourquoi un moteur ne s’arrête-t-il pas, une fois aligné ?', choix: [
      ['Il est lancé trop vite', 'non', 'Pas seulement.', 'Sans rien d’autre, il finirait par s’aligner et s’arrêter.'],
      ['Le courant s’inverse au bon moment', 'ok', 'C’est ça.', 'Ce qui l’attirait se met à le repousser.']] },
    ecrans: [
      { scene: 'moteur', pose: { ang: 0 }, titre: 'Au milieu, un aimant qui peut tourner. Il s’aligne, et s’arrête. Comment le faire tourner sans fin ?', texte: 'N et S : les deux bouts d’un aimant. Différents, ils s’attirent. Pareils, ils se repoussent.', choix: [
        ['Avec plus de courant', 'non', '', 'Avec plus de courant, il resterait collé, encore plus fort. Reste à trouver le bon moment.'],
        ['En inversant le courant', 'ok', 'Bien vu.', 'Reste à trouver le bon moment.'],
        ['En le poussant à la main', 'non', '', 'Poussé à la main, ce ne serait plus un moteur : c’est toi qui ferais tout le travail.'],
        ['Je ne sais pas', '', 'Souviens-toi de la boussole.', 'Quand on inverse le courant, l’aimant se retourne.']], bouton: 'Essayer' },
      { scene: 'moteur', pose: {}, titre: 'Inverse au bon moment.', texte: 'Appuie quand il arrive en face. Fais trois tours.', jeu: 'tourner' },
      { scene: 'cuisine2', pose: {}, titre: 'Trouve les moteurs de la cuisine.', texte: 'Cinq moteurs sont cachés.', jeu: 'chercherMoteurs' },
      { scene: 'ventilo', pose: {}, apres: { hors: 1 }, effet: { geste: ['prise', 58, 210] }, titre: 'Un foulard bloque le ventilateur. Il ronronne, mais ne tourne plus. Que fais-tu ?', regle: 'Un moteur bloqué chauffe très vite, et il repart dès qu’on le libère.', choix: [
        ['Je tire sur le foulard', 'danger', 'Danger : il repart d’un coup.', 'Avec tes doigts dedans.'],
        ['J’attends qu’il se débloque', 'danger', 'Danger : il chauffe très vite.', 'Un moteur bloqué peut prendre feu.'],
        ['Je le débranche, puis je retire le foulard', 'ok', 'Débranché d’abord, foulard ensuite.', 'Bloqué, un moteur prend encore plus de courant, et tout part en chaleur. <b>À l’usine, on ne débloque jamais une machine soi-même : on arrête et on prévient.</b>']] }]
  },
  dynamo: {
    titre: 'La dynamo', objet: 'Fais du courant avec le doigt, et regarde bien les billes.',
    accroche: 'Le courant fait tourner un aimant. Et si c’est toi qui tournes l’aimant ?',
    sais: 'Dans une prise, le courant va et vient. C’est l’alternatif.',
    soir: 'Dans une prise, le courant avance puis recule, sans arrêt. Pourtant, la lampe éclaire. Comment est-ce possible ?',
    rappel: { q: 'Tu te souviens ? Que fait le courant dans une prise ?', choix: [
      ['Il tourne toujours dans le même sens', 'non', 'Non.', 'Ça, c’est une pile. Dans une prise, il va et vient.'],
      ['Il va et il vient', 'ok', 'C’est ça.', '100 changements de sens par seconde : le courant alternatif.']] },
    ecrans: [
      { scene: 'dynamo', pose: { ang: .4 }, titre: 'Pas de pile, pas de prise. Tu fais tourner l’aimant. Que se passe-t-il ?', choix: [
        ['Rien', 'non', '', 'Tourne l’aimant, et surveille l’ampoule.'],
        ['Ça fait du courant', 'ok', 'Bien vu.', 'Tourne l’aimant, et regarde de quelle façon il circule.'],
        ['L’aimant s’use', 'non', '', 'Et l’aimant ne s’use pas. Tourne-le, et surveille l’ampoule.'],
        ['Je ne sais pas', '', 'Essaie.', 'Tourne l’aimant, et surveille l’ampoule.']], bouton: 'Tourner' },
      { scene: 'dynamo', pose: { ang: 0 }, titre: 'Fais tourner l’aimant avec le doigt.', texte: 'En rond, comme une manivelle.', jeu: 'mouliner' },
      { scene: 'dynamo', pose: { ang: .4, p: .5, l: .6 }, apres: { ang: 3.5, p: -.5, l: .6 }, suite: 'Alors, pourquoi ça brille ?', titre: 'Comment les billes bougeaient-elles ?', regle: 'À chaque demi-tour de l’aimant, la poussée sur les billes s’inverse.', choix: [
        ['Toujours dans le même sens', 'non', 'Non.', 'Souviens-toi de l’aiguille : à droite, puis à gauche.'],
        ['Elles allaient et venaient', 'ok', 'Un coup à droite, un coup à gauche.', 'L’aimant présente un côté, puis l’autre. Le courant avance, puis recule.'],
        ['Elles ne bougeaient pas', 'non', 'Si.', 'Souviens-toi de l’aiguille : à droite, puis à gauche.']] },
      { scene: 'scie', pose: {}, effet: { mot: [180, 38, 'Aller et retour : ça scie'] }, suite: 'Ça a un nom ?', titre: 'Elles reculent autant qu’elles avancent. Pourquoi l’ampoule brille-t-elle quand même ?', regle: 'Le courant chauffe le fil quand il avance, et aussi quand il recule.', choix: [
        ['Elle garde un peu de lumière en réserve', 'non', 'Ce n’est pas la raison.', 'Regarde la scie : à quel moment coupe-t-elle ?'],
        ['Le va-et-vient suffit, comme une scie', 'ok', 'À l’aller comme au retour, ça travaille.', 'Dans les deux sens, ça frotte dans le fil, et ça chauffe. Le chemin doit rester complet, mais les billes n’ont pas besoin d’en faire le tour.'],
        ['Seul l’aller compte', 'non', 'Le retour travaille aussi.', 'Regarde la scie : à quel moment coupe-t-elle ?']] },
      { scene: 'dynamo', pose: { ang: .4, p: .5, l: 1 }, titre: 'C’est le courant alternatif.', texte: 'Celui de tes prises : il change de sens <b>100 fois par seconde</b>. Dans « La maison », on l’avait simplifié. Presque toutes les centrales font comme toi, en géant : leur aimant tourne dans un <b>alternateur</b>.', bouton: 'Et une pile ?' },
      { scene: 'piles', pose: { p: [1, 1, 0, 0] }, effet: { vois: [[97, 268, 64, 15]] }, titre: 'Et dans une lampe de poche à piles ?', regle: 'Une pile a un + et un −, et ils ne changent jamais de place.', choix: [
        ['Il va et vient aussi', 'non', 'Non.', 'Une pile a un + et un −. Elle pousse toujours du même côté.'],
        ['Il va toujours dans le même sens', 'ok', 'Toujours du même côté.', 'C’est le <b>courant continu</b>. Ton téléphone n’accepte que celui-là. Mais alors, comment le charger sur une prise ?']] }]
  },
  chargeur: {
    titre: 'Le secret du chargeur', objet: 'Transforme un va-et-vient en sens unique.',
    accroche: 'La prise pousse dans un sens, puis dans l’autre. Ton téléphone n’en veut qu’un. Que fait le petit bloc ?',
    sais: 'Le chargeur change l’alternatif en continu, et il pousse bien moins fort.',
    soir: 'Pourquoi ton téléphone a-t-il besoin d’un bloc pour se charger, et pas ta lampe de chevet ?',
    rappel: { q: 'Tu te souviens ? Que fait le chargeur du téléphone ?', choix: [
      ['Il change l’alternatif en continu', 'ok', 'C’est ça.', 'Un seul sens, et une poussée bien plus douce.'],
      ['Il garde du courant en réserve', 'non', 'Non.', 'C’est la batterie qui garde l’énergie.']] },
    ecrans: [
      { scene: 'bloc', pose: {}, apres: { sens: 1 }, titre: 'La prise pousse dans un sens, puis dans l’autre. Le téléphone n’en veut qu’un. Que fait le petit bloc ?', choix: [
        ['Il pousse plus fort que la prise', 'non', '', 'Et il pousse bien moins fort que la prise. On l’ouvre, à l’écran seulement.'],
        ['Il ne garde qu’un seul sens', 'ok', 'Bien vu.', 'On l’ouvre, à l’écran seulement.'],
        ['Rien, il tient juste la prise', 'non', '', 'Il fait un vrai travail. On l’ouvre, à l’écran seulement.'],
        ['Je ne sais pas', '', 'On l’ouvre.', 'À l’écran seulement.']], bouton: 'Regarder dedans' },
      { scene: 'pont', pose: {}, titre: 'Ces portes ne s’ouvrent que dans un sens.', texte: 'Pousse à droite, puis à gauche, comme la prise. À l’écran seulement : branché ainsi, le téléphone recevrait 230 volts.', jeu: 'portes' },
      { scene: 'pont', pose: { hd: 1, bg: 1, voie: 'retour' }, titre: 'De l’alternatif au continu.', texte: 'Va-et-vient : <b>alternatif</b>. Un seul sens : <b>continu</b>. Ces portes s’appellent des diodes. Le bloc fait aussi tomber la poussée, de 230 volts à quelques volts : <b>sans ça, le téléphone brûlerait.</b> Ce n’est pas sur le dessin.', bouton: 'M’entraîner' },
      { titre: 'Un seul sens, ou va-et-vient ?', texte: 'Glisse la carte, ou touche un bouton.', jeu: 'trierSens' },
      { scene: 'bloc', pose: {}, apres: { hors: 1 }, effet: { geste: ['prise', 110, 52] }, titre: 'Un chargeur sans marque, très bon marché, chauffe beaucoup. Que fais-tu ?', regle: 'Un chargeur peut tiédir. S’il chauffe beaucoup, il peut prendre feu.', choix: [
        ['Je le garde : ils chauffent tous', 'danger', 'Danger : très chaud, ce n’est pas normal.', 'Tiède, oui.'],
        ['Je le débranche et je ne m’en sers plus', 'ok', 'Débranché, pour de bon.', '<b>Brûlant, fondu ou qui sent le brûlé ? On coupe le disjoncteur général d’abord.</b> Entre la prise et ton téléphone, il n’y a que lui. Mal fait, il peut laisser passer 230 volts.'],
        ['Je le glisse sous l’oreiller', 'danger', 'Danger : la chaleur ne sort plus.', 'Rien ne charge dans un lit, ni sous un oreiller.']] }]
  },
  trottinette: {
    titre: 'Rentre avant la panne', objet: 'Un moteur, une batterie, une descente. À toi de jouer.',
    accroche: 'Une trottinette électrique freine en descente, et sa batterie remonte. Qui la recharge ?',
    sais: 'Un moteur qu’on fait tourner devient une dynamo.',
    soir: 'Une voiture électrique descend un col et arrive en bas avec plus de batterie qu’en haut. Comment est-ce possible ?',
    rappel: { q: 'Tu te souviens ? Que devient un moteur quand on le fait tourner ?', choix: [
      ['Une dynamo', 'ok', 'C’est ça.', 'Du courant le fait tourner. Le faire tourner donne du courant.'],
      ['Un frein qui chauffe, rien de plus', 'non', 'Il fait mieux que ça.', 'Il fabrique du courant : c’est une dynamo.']] },
    ecrans: [
      { scene: 'piste', pose: { x: 165, mode: -1 }, titre: 'Tu freines en descente, et la batterie remonte. Qui la recharge ?', choix: [
        ['Le vent', 'non', '', 'Le vent te freine un peu, c’est tout. Sers-toi du moteur pour rentrer.'],
        ['Le moteur, devenu dynamo', 'ok', 'Bien vu.', 'Sers-t’en pour rentrer.'],
        ['Les freins qui chauffent', 'non', '', 'La chaleur des freins, elle, est perdue. Sers-toi du moteur pour rentrer.'],
        ['Je ne sais pas', '', 'Pense à la dynamo.', 'La roue tourne, et l’aimant du moteur avec elle.']], bouton: 'Rentrer à la maison' },
      { scene: 'piste', pose: { x: 6 }, titre: 'Rentre avant la panne.', texte: 'Deux montées, une grande descente, et une toute petite batterie.', jeu: 'rouler' },
      { scene: 'piste', pose: { x: 165, mode: -1 }, titre: 'Un moteur à l’envers, c’est une dynamo.', texte: 'Tu lui donnes du courant, il tourne. Tu le fais tourner, il donne du courant. L’énergie vient de la pente : c’est celle que tu as dépensée pour monter. On n’en récupère qu’<b>une partie</b>.', bouton: 'Je vérifie' },
      { scene: 'bloc', pose: {}, apres: { sens: 1 }, suite: 'Et si elle est abîmée ?', titre: 'Au fait, charger une batterie, c’est quoi ?', regle: 'Le courant traverse et ressort. Ce qui reste dans la batterie, c’est l’énergie.', choix: [
        ['La remplir de courant, comme un seau', 'non', 'Le courant ne s’y arrête pas.', 'Tu l’as compté : il en ressort autant qu’il en entre.'],
        ['Pousser à l’envers, pour y ranger de l’énergie', 'ok', 'On pousse à l’envers, et on range.', 'Le courant traverse et ressort. L’énergie, elle, reste rangée dedans. <b>Une pile ordinaire, elle, ne se recharge jamais : elle peut couler ou éclater.</b>'],
        ['Y ajouter des billes neuves', 'non', 'Non.', 'Il en ressort autant qu’il en entre.']] },
      { scene: 'piste', pose: { x: 221 }, apres: { x: 221, seule: 1 }, effet: { mot: [180, 40, 'Seule, dehors, loin de tout'] }, suite: 'Et en bon état, je la charge où ?', titre: 'Après une chute, la batterie de ta trottinette est gonflée. Que fais-tu ?', regle: 'Une batterie abîmée peut s’enflammer d’un coup, même longtemps après.', choix: [
        ['Je la recharge, pour voir', 'danger', 'Danger : elle peut s’enflammer d’un coup.', 'Abîmée, elle brûle fort, et ce feu est très dur à éteindre.'],
        ['Je la perce pour la dégonfler', 'danger', 'Danger : elle prendrait feu dans tes mains.', 'On ne perce jamais une batterie.'],
        ['Je ne m’en sers plus, et j’éloigne toute la trottinette', 'ok', 'Loin de toi, loin de ce qui brûle.', 'Plus jamais dessus, et sans rien démonter ni secouer. Dehors si possible, puis un réparateur. <b>Elle chauffe, siffle ou fume ? On n’y touche plus, on s’éloigne, tout le monde sort, 18 ou 112.</b>']] },
      { scene: 'recharge', pose: {}, apres: { charge: 1 }, effet: { mot: [220, 40, 'Sous tes yeux'] }, titre: 'Et même en bon état, où la charges-tu ?', regle: 'Un feu de batterie va très vite : il faut le voir aussitôt, et pouvoir sortir.', choix: [
        ['Dans le couloir, pendant la nuit', 'danger', 'Danger : la sortie serait bloquée.', 'Et la nuit, personne ne voit le feu.'],
        ['Là où je peux la surveiller, loin de la sortie', 'ok', 'Sous tes yeux, et loin de la porte.', 'Avec son chargeur d’origine, et sans rien dessus. On débranche quand c’est fini.']] }]
  }
});
