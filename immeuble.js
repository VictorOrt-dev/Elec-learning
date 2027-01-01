// Quartier 5, « L'immeuble » : dessins, jeux et textes. En relecture : aucun professionnel ne l'a encore relu.
// Ordre : sentir (capteur), commander plus fort que soi (relais), se souvenir (relais qui se tient), décider (si… et… alors), puis tout ensemble.
const IMMEUBLE = ['volet', 'garage', 'escalator', 'portail', 'cabine'];
const gens = (x, y, c, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})"><circle cy="-33" r="8" fill="#D5DAE6"/><path d="M-10 0V-13Q-10-23 0-23Q10-23 10-13V0Z" fill="${c}"/></g>`;
SCENES.immeuble = { h: 250, svg: svg(`${FOND}${etoiles}${sol(222, '#1B2030')}<path d="M-900 222H1260" stroke="#465069" stroke-width="4"/>
<rect x="56" y="22" width="228" height="200" fill="#343C58"/><path d="M48 22H292" stroke="#5C667E" stroke-width="8"/>${[36, 88].map(y => [214, 250].map(x => `<rect x="${x}" y="${y}" width="24" height="34" rx="2" fill="#1B2030"/>`).join('')).join('')}
<g id="m-volet"><circle class="halo" cx="104" cy="64" r="62" fill="url(#g-halo)"/><rect x="72" y="36" width="64" height="54" fill="#1B2030"/><rect class="lum" x="72" y="36" width="64" height="54" fill="#FFD277"/><path d="M104 36V90" stroke="#343C58" stroke-width="4"/><clipPath id="hv"><rect x="70" y="34" width="68" height="58"/></clipPath><g clip-path="url(#hv)"><g class="va" style="--va:translateY(-44px)"><rect x="70" y="34" width="68" height="58" fill="#8C95AB"/><path d="M70 43H138M70 52H138M70 61H138M70 70H138M70 79H138" stroke="#5C667E" stroke-width="2"/></g></g></g>
<g id="m-garage"><circle class="halo" cx="104" cy="190" r="56" fill="url(#g-halo)"/><rect x="70" y="150" width="70" height="72" fill="#14171F"/><rect class="lum" x="70" y="150" width="70" height="72" fill="#8A6530"/><g transform="translate(105 222) scale(.7)">${voiture}</g><clipPath id="hg"><rect x="70" y="150" width="70" height="72"/></clipPath><g clip-path="url(#hg)"><g class="va" style="--va:translateY(-58px)"><rect x="70" y="150" width="70" height="72" fill="#C6CCDA"/><path d="M70 168H140M70 186H140M70 204H140" stroke="#8C95AB" stroke-width="3"/></g></g></g>
<g id="m-cabine"><rect x="156" y="28" width="40" height="194" fill="#1B2030" stroke="#5C667E" stroke-width="2.5"/><circle class="halo" cx="176" cy="70" r="48" fill="url(#g-halo)"/><path d="M176 28V222" stroke="#5C667E" stroke-width="2"/><g class="va" style="--va:translateY(-134px)"><rect x="160" y="180" width="32" height="40" rx="3" fill="#8C95AB"/><rect x="164" y="184" width="24" height="32" fill="#283046"/></g></g>
<g id="m-escalator"><circle class="halo" cx="242" cy="180" r="54" fill="url(#g-halo)"/><rect x="206" y="138" width="70" height="84" fill="#1B2030"/><rect class="lum" x="206" y="138" width="70" height="84" fill="#FFD27740"/><path d="M212 216H226L262 172H274" fill="none" stroke="#8C95AB" stroke-width="9" stroke-linejoin="round"/><path class="tapis" d="M226 216L262 172" stroke="#14171F" stroke-width="5" stroke-dasharray="3 5"/><path d="M212 196H224L260 152H274" fill="none" stroke="#FFB020" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/></g>
<g id="m-portail"><circle class="halo" cx="324" cy="200" r="46" fill="url(#g-halo)"/><g class="va" style="--va:translateX(44px)"><path d="M300 184H350M300 216H350M304 184V216M315 184V216M326 184V216M337 184V216M348 184V216" stroke="#8C95AB" stroke-width="4" stroke-linecap="round"/></g><path d="M294 176V222M356 176V222" stroke="#7A6855" stroke-width="9"/><circle class="lum" cx="294" cy="170" r="6" fill="#FFB020"/></g>`, 250), poser: heros(IMMEUBLE) };

/* ---------- 1. Le volet ---------- */
const CAPS = { haut: [0, 62], milieu: [50, 155], bas: [100, 248] }; // place du volet (0 ouvert, 100 fermé), puis hauteur sur le dessin
SCENES.volet = { svg: svg(`<rect x="-900" y="-300" width="2160" height="1200" fill="#4B4458"/><rect x="60" y="54" width="200" height="204" rx="6" fill="#8C95AB"/><rect x="70" y="60" width="180" height="192" fill="#FFD277"/><path d="M160 60V252M70 156H250" stroke="#8C95AB" stroke-width="6"/><path d="M100 252v-26M100 232q-18-2-18-20 18 0 18 20M100 226q16-2 16-20-16 0-16 20" stroke="#3B7A64" stroke-width="3" fill="#4E8F78"/><path d="M88 252l3-14h18l3 14Z" fill="#FF8F6B"/>
<clipPath id="cv"><rect x="64" y="58" width="192" height="196"/></clipPath><g clip-path="url(#cv)"><g class="lattes"><rect x="64" y="58" width="192" height="196" fill="#C6CCDA"/><path d="M64 ${Array.from({ length: 11 }, (_, i) => `${74 + i * 16}H256M64 `).join('')}250H256" stroke="#8C95AB" stroke-width="3"/><rect x="64" y="243" width="192" height="11" fill="#5C667E"/></g></g>
<path d="M50 254H270V266H50Z" fill="#E9ECF3"/><rect x="50" y="12" width="220" height="46" rx="8" fill="#283046" stroke="#8C95AB" stroke-width="3"/><path class="raies" d="M66 35H190" stroke="#8C95AB" stroke-width="20" stroke-dasharray="5 9"/><rect class="mot" x="192" y="22" width="64" height="26" rx="6" fill="#5C667E"/><text class="t" x="224" y="40" text-anchor="middle">Moteur</text>
<path d="M280 40V268" stroke="#8C95AB" stroke-width="4"/>${Object.entries(CAPS).map(([k, [, y]]) => `<g class="cap-${k}"><rect class="boite" x="292" y="${y - 13}" width="30" height="26" rx="5" fill="#E9ECF3" stroke="#14171F" stroke-width="2"/><path d="M292 ${y}h-9" stroke="#E9ECF3" stroke-width="5" stroke-linecap="round"/></g>`).join('')}<g class="chaise" fill="none" stroke="#E9ECF3" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"><path d="M178 172L186 214H224L230 250M186 214L180 250"/><path d="M190 180H176" stroke-width="5"/></g><path class="taquet" d="M256 248H279" stroke="#FFB020" stroke-width="8" stroke-linecap="round"/>`),
  poser(r, { v = 0, caps = [], places, appuie, chaud = 0, chaise }) {
    r.querySelector('.chaise').style.display = chaise ? '' : 'none';
    const y = `translateY(${-1.86 * (100 - v)}px)`; r.querySelector('.lattes').style.transform = r.querySelector('.taquet').style.transform = y; r.querySelector('.raies').style.strokeDashoffset = v * 2;
    for (const k in CAPS) { const g = r.querySelector('.cap-' + k); g.style.opacity = caps.includes(k) ? 1 : places ? .3 : 0; g.querySelector('.boite').style.fill = appuie === k ? '#8FD6C1' : ''; }
    r.querySelector('.mot').style.fill = chaud ? TEINTE(Math.min(.55, chaud)) : '';
  } };
JEUX.derouler = c => {
  const caps = new Set(), bon = new Set(); let v = 0, sens = 0, chaud = 0, phase = 1, appuie = null;
  const maj = () => c.poser({ v, caps: [...caps], places: phase === 2, appuie, chaud });
  const boutons = () => {
    c.corps2(`<div class="deux trois nuit fixe">${[[-1, 'Monter'], [0, 'Stop'], [1, 'Descendre']].map(([s, t]) => `<button class="rep" data-s="${s}">${t}</button>`).join('')}</div>`);
    c.panneau.querySelectorAll('.rep').forEach(b => { b.onclick = () => presser(+b.dataset.s); });
  };
  const presser = s => {
    son('clic'); const bout = s > 0 ? 'bas' : 'haut';
    if (!s) { if (phase === 1 && (v > 92 || chaud)) return manuel(chaud < .4); sens = 0; return c.dire('', 'Arrêté.', v < 100 && phase === 1 ? 'Il n’est pas encore en bas.' : ''); }
    if (v === CAPS[bout][0] && (caps.has(bout) || s < 0 && phase === 1)) return c.dire('', `Il est déjà en ${bout}.`, '');
    sens = s; appuie = null; chaud = 0; c.dire();
  };
  const manuel = ok => {
    sens = 0; c.corps2(''); son(ok ? 'juste' : 'danger');
    c.dire(ok ? 'juste' : 'non', ok ? 'Bien visé.' : 'Trop tard : il force.', ok ? 'Mais il faudrait viser comme ça tous les soirs.' : 'Il est en bas, mais le moteur pousse encore, et il chauffe.', ['Le faire s’arrêter tout seul', () => {
      phase = 2; v = 30; chaud = 0; son('clic'); c.titrer('Fais-le s’arrêter tout seul, en haut et en bas.', 'Touche un rond pour poser un petit interrupteur. Puis fais monter et descendre.'); c.dire(); boutons(); maj();
      c.points([['haut', 306, 62, 'En haut du rail'], ['milieu', 306, 155, 'Au milieu du rail'], ['bas', 306, 248, 'En bas du rail']], (id, b) => {
        if (caps.delete(id)) bon.delete(id); else caps.add(id); b.classList.toggle('vu', caps.has(id)); appuie = null; son('clic'); maj(); c.dire('', caps.has(id) ? 'Interrupteur posé.' : 'Interrupteur retiré.', caps.size ? 'Essaie dans les deux sens.' : '');
      });
    }], true);
  };
  const touche = k => {
    sens = 0; appuie = k; son('clic');
    if (k === 'milieu') return c.dire('non', 'Il s’arrête à mi-chemin.', 'Cet interrupteur est mal placé. Retire-le.');
    bon.add(k); son('juste');
    if (bon.size < 2) return c.dire('juste', 'Clic. Arrêté tout seul.', `Et en ${k === 'bas' ? 'haut' : 'bas'} ?`);
    if (caps.has('milieu')) return c.dire('', 'Presque.', 'Retire celui du milieu : il l’arrête pour rien.');
    c.points([]); c.corps2(''); lueur(); c.fini('juste', 'Il s’arrête tout seul.', 'Le volet pousse lui-même l’interrupteur, et l’interrupteur coupe le moteur. Plus personne n’a besoin de viser.');
  };
  boucler(dt => {
    if (!sens) { if (chaud && phase === 2) { chaud = Math.max(0, chaud - dt); maj(); } return; }
    const a = v; v += sens * dt * 36;
    const k = [...caps].find(k => sens > 0 ? a < CAPS[k][0] && v >= CAPS[k][0] : a > CAPS[k][0] && v <= CAPS[k][0]);
    if (k) { v = CAPS[k][0]; touche(k); } else if (v > 100 || v < 0) {
      v = v < 0 ? 0 : 100; chaud += dt * .7;
      if (chaud >= 1) { sens = 0; if (phase === 1) manuel(false); else { son('danger'); c.dire('non', `Rien ne l’arrête en ${v ? 'bas' : 'haut'}.`, 'Il force, et le moteur chauffe. Pose un interrupteur à cet endroit.'); } }
    }
    maj();
  });
  boutons(); maj();
};
const SENTENT = { frigo: 'Un petit interrupteur dans le cadre : porte ouverte, lumière.', micro: 'Porte ouverte, il refuse de chauffer.', vaisselle: 'Il surveille l’eau : dès qu’il y en a assez, il ferme l’arrivée.', bouilloire: 'Elle sent la vapeur, et elle coupe toute seule.' };
JEUX.chercherCapteurs = c => {
  const vus = new Set();
  c.points([['frigo', 44, 150, 'Le frigo'], ['hotte', 197, 66, 'La hotte'], ['micro', 302, 70, 'Le micro-ondes'], ['vaisselle', 137, 230, 'Le lave-vaisselle'], ['bouilloire', 126, 162, 'La bouilloire'], ['grillepain', 326, 160, 'Le grille-pain']], (id, b) => {
    b.classList.add('vu'); const nom = b.getAttribute('aria-label');
    if (!SENTENT[id]) { son('faux'); return c.dire('non', 'Pas ici.', id === 'hotte' ? 'Celle-ci ne surveille rien : elle tourne jusqu’à ce que tu l’arrêtes.' : 'Le plus souvent, il compte juste le temps. Il ne regarde pas ton pain, et ça se voit parfois.'); }
    vus.add(id); note(vus.size); c.texte(`Capteurs trouvés : ${vus.size} sur 4.`);
    vus.size === 4 ? c.fini('juste', nom + ' : le quatrième.', SENTENT[id] + ' <b>Quand une machine s’arrête toute seule au bon moment, cherche ce qui l’a prévenue.</b>') : c.dire('juste', nom + '.', SENTENT[id]);
  });
};

/* ---------- 2. Le garage ---------- */
SCENES.garage = { svg: svg(`${FOND}${etoiles}${sol(262, '#39445F')}<path d="M-900 262H1260" stroke="#5C667E" stroke-width="4"/><path d="M18 262V72L140 26L262 72V262Z" fill="#4B4458"/><path d="M4 78L140 26L276 78" fill="none" stroke="#7A6855" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>
<rect x="42" y="104" width="196" height="158" fill="#14171F"/><g transform="translate(140 255) scale(1.7)">${voiture}</g><clipPath id="cg"><rect x="42" y="104" width="196" height="158"/></clipPath><g clip-path="url(#cg)"><g class="porte bouge"><rect x="42" y="104" width="196" height="158" fill="#C6CCDA"/><path d="M42 143H238M42 183H238M42 222H238" stroke="#8C95AB" stroke-width="4"/><path d="M42 256H238" stroke="#5C667E" stroke-width="12"/></g></g>
<path d="M48 92H232" stroke="#5C667E" stroke-width="4"/><path class="ress" d="M62 92${Array.from({ length: 15 }, () => 'q2.6-15 5.2 0t5.2 0').join('')}" fill="none" stroke="#E9ECF3" stroke-width="3"/>
<g class="ondes" fill="none" stroke="#FFB020" stroke-width="4" stroke-linecap="round"><path d="M288 176q-8 14 0 28M276 168q-13 22 0 44M264 160q-18 30 0 60"/></g><g transform="translate(320 196)"><rect x="-21" y="-38" width="42" height="76" rx="14" fill="#E9ECF3"/><circle cy="-14" r="10" fill="#FF8F6B"/><circle cy="14" r="7" fill="#C6CCDA"/></g><text class="t" x="320" y="254" text-anchor="middle">3 volts</text>`),
  poser(r, { v = 0, onde }) { r.querySelector('.porte').style.transform = `translateY(${-1.5 * v}px)`; r.querySelector('.ondes').style.opacity = onde ? 1 : 0; } };
const CHARGES = [['Moteur du garage', '2 ampères'], ['Moteur d’ascenseur', '20 ampères'], ['Grue de chantier', '100 ampères']];
SCENES.relais = { svg: svg(`${MUR}<path class="gros" fill="none" stroke="#D79A6A" stroke-width="9" stroke-linejoin="round" stroke-linecap="round" d="M340 220V32H112V106M224 112H262M292 148V190H306V220"/><path class="flux gf" style="stroke-width:8" d="M306 220V190H292V148M262 112H112V32H340V220"/>
<g class="lame"><path d="M112 106H220" stroke="#C6CCDA" stroke-width="8" stroke-linecap="round"/><rect x="142" y="106" width="42" height="9" rx="2" fill="#8C95AB"/></g><circle cx="112" cy="106" r="7" fill="#E9ECF3"/><circle cx="224" cy="113" r="7" fill="#E9ECF3"/>
<circle cx="292" cy="116" r="32" fill="#1B2030" stroke="#8C95AB" stroke-width="3"/><g class="ch c0">${roue(292, 116, 21, 'rot')}</g><g class="ch c1"><rect x="276" y="94" width="32" height="44" rx="3" fill="#8C95AB"/><path d="M292 94V138M284 118v-10l-4 4M300 108v10l4-4" stroke="#14171F" stroke-width="2.5" fill="none"/></g><g class="ch c2"><path d="M282 140V94M272 100H316M282 94l-10 6M282 94l26 6M308 100v16M303 116h10v8h-10Z" fill="none" stroke="#FFB020" stroke-width="4" stroke-linejoin="round"/></g>
<text class="t nom" x="228" y="60" text-anchor="middle"></text><text class="t amp2" x="228" y="78" text-anchor="middle" style="fill:#FFC24D"></text><g class="surprise">${prisePetite(323, 242)}<text class="t" x="321" y="284" text-anchor="middle">230 volts</text></g><g class="surligne"><path d="M306 220V900M340 220V900" stroke="#D79A6A" stroke-width="9"/><text class="t" x="292" y="262" text-anchor="end">Sa propre ligne</text></g>
<g transform="translate(2.2 135.2) scale(.42)">${pile}</g><text class="t" x="60" y="204">3 volts</text><path class="fil pf"/><path class="flux pfx"/><path d="M70 142V148M100 142V148" stroke="#E9ECF3" stroke-width="7" stroke-linecap="round"/><g class="doigt"><path d="M66 126H104" stroke="#E9ECF3" stroke-width="6" stroke-linecap="round"/><rect x="74" y="106" width="22" height="18" rx="6" fill="#FF8F6B"/></g>
<g class="aim"><circle class="lueura" cx="163" cy="158" r="52" fill="url(#g-halo)"/><rect x="153" y="120" width="20" height="80" rx="3" fill="url(#g-metal)"/>${Array.from({ length: 6 }, (_, i) => `<path d="M149 ${134 + i * 10}q14 9 28 2" fill="none" stroke="#D79A6A" stroke-width="6" stroke-linecap="round"/>`).join('')}<text class="t mots" x="186" y="172">Aimant</text></g><g class="mots"><text class="t" x="166" y="74" text-anchor="middle">Lame</text><text class="t" x="292" y="74" text-anchor="middle">Moteur</text></g>`),
  // p : aimant proche de la lame (0 à 1) ; on : bouton enfoncé ; ch : ce que commande le gros circuit
  poser(r, { p = 1, on, ch = 0, dit, muet }) {
    const dy = 46 * (1 - p), colle = on && p > .8, d = `M40 168V146H70M100 146H130V${134 + dy}H150M150 ${186 + dy}H130V274H40V236`;
    r.querySelector('.pf').setAttribute('d', d); r.querySelector('.pfx').setAttribute('d', d); r.querySelector('.pfx').style.opacity = on ? 1 : 0; r.querySelector('.doigt').style.transform = on ? 'translateY(14px)' : '';
    r.querySelector('.aim').style.transform = `translateY(${dy}px)`; r.querySelector('.lueura').style.opacity = on ? 1 : 0;
    r.querySelector('.lame').style.cssText = `transform-origin:112px 106px;transition:transform .12s;transform:rotate(${colle ? 2 : -13}deg)`; r.querySelector('.gf').style.opacity = colle ? 1 : 0;
    [0, 1, 2].forEach(i => { r.querySelector('.c' + i).style.display = i === ch ? '' : 'none'; }); r.querySelector('.rot').classList.toggle('tourne', !!colle);
    r.querySelectorAll('.mots').forEach(e => { e.style.display = dit || muet && e.closest('.aim') ? 'none' : ''; }); r.querySelector('.surprise').style.display = ch ? 'none' : ''; r.querySelector('.surligne').style.display = ch ? '' : 'none';
    r.querySelector('.nom').textContent = dit ? CHARGES[ch][0] : ''; r.querySelector('.amp2').textContent = dit ? CHARGES[ch][1] : '';
  } };
JEUX.relayer = c => {
  let p = 0, on = 0, vu = false, fini = false;
  c.corps2('<label class="regle">Approche l’aimant de la lame<input id="pres" type="range" min="0" max="100" value="0"></label><button class="btn clair" id="appui" aria-pressed="false">Appuyer sur le bouton</button>');
  const b = $('#appui'), r = $('#pres'), maj = () => c.poser({ p, on }), clac = () => { if (vu) return; vu = true; son('grille'); son('moteur'); lueur(); vibrer(40); c.dire('juste', 'Clac ! Le moteur tourne.', 'La lame a rétabli le chemin du gros courant. Relâche, pour voir.'); };
  r.oninput = () => { p = r.value / 100; r.setAttribute('aria-valuetext', p > .8 ? 'Tout près de la lame' : 'Loin de la lame'); maj(); if (on && p > .8) clac(); };
  b.onclick = () => {
    if (fini) return; on = on ? 0 : 1; b.textContent = on ? 'Relâcher' : 'Appuyer sur le bouton'; b.setAttribute('aria-pressed', !!on); son('clic'); maj();
    if (on) return p > .8 ? clac() : c.dire('', 'L’aimant marche, mais il est trop loin.', 'Fais glisser le curseur pour l’approcher de la lame.');
    if (!vu) return c.dire('', 'Plus de courant, plus d’aimant.', '');
    fini = true; son('coupe'); c.corps2(''); c.fini('juste', 'La lame remonte, le moteur s’arrête.', 'Ton doigt commande l’aimant, l’aimant commande la lame, et la lame commande le moteur. En vrai, l’aimant est déjà tout près : seule la lame bouge.');
  };
  maj();
};
JEUX.plusGros = c => {
  let ch = 0; const maj = () => c.poser({ p: 1, on: 1, ch, dit: 1 }); maj();
  c.corps2('<button class="btn clair" id="gros">Commander plus gros</button>');
  $('#gros').onclick = () => {
    ch++; maj(); note(ch); son('grille'); vibrer(30);
    if (ch < 2) return c.dire('', CHARGES[ch][1] + '.', 'Trop pour une prise : il a sa propre ligne. Mais ton bouton, lui, n’a pas changé.');
    c.corps2(''); lueur(); c.fini('juste', '100 ampères, du bout du doigt.', 'Une grosse lame demande un gros aimant. Alors un petit relais en commande un moyen, qui en commande un gros. Ton bouton, lui, ne change pas.');
  };
};

/* ---------- 3. L'escalier roulant ---------- */
const PONTS = { A: 'M126 92V138H152M200 138H226V92', B: 'M126 92V20H226V92', C: 'M44 92V20H112V92' };
SCENES.memoire = { svg: svg(`${MUR}<path class="fil" d="M28 164V92H58M98 92H156M196 92H246V128M246 198V270H28V208"/>${Object.entries(PONTS).map(([k, d]) => `<path class="pont p${k}" d="${d}" fill="none" stroke="#FFB020" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`).join('')}<path class="flux mf"/>
${prisePetite(28, 186)}<g transform="translate(0 22)"><path d="M60 70V66M96 70V66" stroke="#E9ECF3" stroke-width="7" stroke-linecap="round"/><g class="bs"><path d="M56 74H100" stroke="#E9ECF3" stroke-width="5" stroke-linecap="round"/><path d="M78 74V56" stroke="#E9ECF3" stroke-width="4"/><rect x="66" y="42" width="24" height="15" rx="6" fill="#FF6B61"/></g>
<path d="M158 70V74M194 70V74" stroke="#E9ECF3" stroke-width="7" stroke-linecap="round"/><g class="bm"><path d="M154 60H198" stroke="#E9ECF3" stroke-width="5" stroke-linecap="round"/><rect x="164" y="42" width="24" height="16" rx="6" fill="#34C76F"/></g></g><text class="t" x="78" y="54" text-anchor="middle">Arrêt</text><text class="t" x="176" y="54" text-anchor="middle">Marche</text>
<g class="l2"><path d="M152 138H202" stroke="#C6CCDA" stroke-width="7" stroke-linecap="round"/></g><path class="lien2" d="M178 146V163H232" fill="none" stroke="#C6CCDA" stroke-width="2.5" stroke-dasharray="3 6"/>
<circle class="lueura" cx="246" cy="163" r="48" fill="url(#g-halo)"/><rect x="237" y="126" width="18" height="74" rx="3" fill="url(#g-metal)"/>${Array.from({ length: 6 }, (_, i) => `<path d="M232 ${136 + i * 10}q14 9 28 2" fill="none" stroke="#D79A6A" stroke-width="5" stroke-linecap="round"/>`).join('')}<text class="t" x="222" y="190" text-anchor="end">Relais</text>
<path d="M300-300V126M300 178V204M340 212V-300" stroke="#D79A6A" stroke-width="9" stroke-linecap="round"/><g class="l1"><path d="M300 126V180" stroke="#C6CCDA" stroke-width="8" stroke-linecap="round"/><rect x="289" y="146" width="11" height="26" rx="2" fill="#8C95AB"/></g><path d="M272 262H284L326 222H342" fill="none" stroke="#8C95AB" stroke-width="17" stroke-linejoin="round" stroke-linecap="round"/><path class="tapis" d="M284 262L326 222" stroke="#14171F" stroke-width="9" stroke-dasharray="4 6"/><text class="t" x="308" y="288" text-anchor="middle">Escalier</text>`),
  poser(r, { w = null, m, s, on, choisir, noir }) { // w : fil ajouté ; m, s : boutons enfoncés ; on : relais collé ; noir : courant coupé
    for (const k in PONTS) { const e = r.querySelector('.p' + k); e.style.opacity = w === k ? 1 : choisir ? .6 : 0; e.style.strokeDasharray = w === k ? '' : '2 9'; }
    r.querySelector('.bm').style.transform = m ? 'translateY(9px)' : ''; r.querySelector('.bs').style.transform = s ? 'translateY(10px)' : '';
    r.querySelector('.l2').style.cssText = `transform-origin:152px 138px;transition:transform .12s;transform:rotate(${on ? 0 : -20}deg)`; r.querySelector('.l2').style.opacity = r.querySelector('.lien2').style.opacity = w === 'A' || choisir ? 1 : 0;
    r.querySelector('.l1').style.cssText = `transform-origin:300px 126px;transition:transform .12s;transform:rotate(${on ? 0 : -18}deg)`; r.querySelector('.lueura').style.opacity = on ? 1 : 0;
    r.querySelector('.tapis').classList.toggle('roule', !!on); r.style.filter = noir ? 'brightness(.45)' : '';
    const f = r.querySelector('.mf'); f.style.opacity = on ? 1 : 0; if (on) f.setAttribute('d', `M28 164V92H126${m ? 'H226' : w === 'A' ? 'V138H226V92' : 'V20H226V92'}H246V270H28V208`);
  } };
const relaisColle = (on, { w, m, s, alim = 1 }) => alim && (!s || w === 'C') && (m || w === 'B' || (w === 'A' && on)) ? 1 : 0;
JEUX.tenir = c => {
  let w = null, on = 0, m = 0, s = 0, alim = 1, etape = 1, pris = false;
  const maj = () => { const av = on; on = relaisColle(on, { w, m, s, alim }); if (on !== av) { son(on ? 'grille' : 'coupe'); if (on) son('moteur'); } c.poser({ w, m, s, on, choisir: etape === 2, noir: !alim }); };
  const appui = (quoi, apres) => { if (pris) return; pris = true; son('clic'); quoi === 'm' ? m = 1 : s = 1; maj(); c.dire(); c.plusTard(() => { m = s = 0; maj(); pris = false; apres(); }, 900); };
  const pause = (...a) => { const [bouton, f] = a.pop(); pris = true; c.panneau.style.display = 'none'; c.dire(...a, [bouton, () => { pris = false; c.panneau.style.display = ''; son('clic'); c.dire(); f(); }], true); };
  const marche = () => appui('m', () => {
    if (etape === 1) return pause('non', 'Tu relâches, il s’arrête.', 'Il faudrait tenir le bouton toute la journée.', ['Ajouter un fil', () => { etape = 2; c.titrer('Ajoute un fil pour qu’il continue.', 'À l’écran seulement. Touche un des trois ronds jaunes, puis « Marche ».'); maj(); ronds(); }]);
    if (etape === 2) {
      if (w === 'A') return pause('juste', 'Il continue !', 'Le relais tire cette lame. Et par cette lame, le courant continue de nourrir le relais. Plus besoin de ton doigt.', ['Et pour l’arrêter ?', () => { etape = 3; c.titrer('Il roule sans toi.', 'Appuie sur « Arrêt ».'); maj(); ronds(); }]);
      return w === 'B' ? seul() : c.dire(w ? 'non' : '', 'Il s’arrête encore.', w ? 'Ce fil contourne le mauvais bouton. Essaie un autre rond.' : 'Touche un des trois ronds jaunes pour ajouter un fil.');
    }
    if (etape === 4) c.dire('', 'Il roule.', 'Maintenant, la panne de courant.');
  });
  const seul = () => { son('danger'); c.dire('danger', 'Il démarre tout seul !', 'Ce fil contourne « Marche » : c’est comme un doigt posé dessus en permanence. Essaie un autre rond.'); };
  const arreter = () => { const av = on; appui('s', () => {
    if (etape < 3) return w === 'B' ? (son('danger'), c.dire('danger', 'Il repart dès que tu lâches l’arrêt !', 'Ce fil est dangereux. Essaie un autre rond.')) : c.dire('', 'Il est arrêté.', av ? '' : 'Il l’était déjà.');
    if (etape === 3) { etape = 4; c.titrer('Et s’il y a une panne de courant ?', 'Relance l’escalier, puis coupe tout.'); boutons(['x', 'Panne de courant', couper], ['m', 'Marche', marche]); return c.dire('juste', 'Arrêté, et il le reste.', 'La lame s’est ouverte : plus rien ne nourrit le relais.'); }
    c.dire('', 'Il est arrêté.', 'Relance-le avec « Marche ».');
  }); };
  const couper = () => {
    if (pris) return; if (!on) return c.dire('', 'Relance-le d’abord.', 'Appuie sur « Marche ».');
    pris = true; alim = 0; c.points([]); maj(); c.corps2(''); c.dire('', 'Plus de courant.', 'Ni pour l’escalier, ni pour le relais. Il va revenir. À ton avis, l’escalier repart ?');
    c.plusTard(() => { alim = 1; maj(); son('allume'); c.fini('juste', 'Le courant est revenu. L’escalier, lui, attend.', 'Sans courant, plus d’aimant : la lame s’est ouverte, et la machine a tout oublié. Il faut que quelqu’un la relance. <b>C’est voulu.</b>'); }, 2900);
  };
  const boutons = (...l) => { c.corps2(`<div class="deux nuit fixe">${l.map(([k, t]) => `<button class="rep" data-b="${k}">${t}</button>`).join('')}</div>`); l.forEach(([k, , f]) => { $(`[data-b="${k}"]`, c.panneau).onclick = f; }); };
  // Les boutons du dessin marchent aussi ; les ronds jaunes ne servent qu'à poser le fil.
  const ronds = () => c.points([['s', 78, 74, 'Bouton Arrêt du dessin'], ['m', 176, 74, 'Bouton Marche du dessin'], ...etape === 2 ? [['C', 78, 20, 'Un fil qui contourne le bouton Arrêt'], ['B', 176, 20, 'Un fil qui contourne le bouton Marche'], ['A', 176, 140, 'Un fil par la deuxième lame du relais']] : []], id => {
    if (id === 'm') return marche(); if (id === 's') return arreter();
    if (pris) return; w = id; on = 0; son('clic'); maj();
    if (id === 'B') return seul();
    if (id === 'C') { son('danger'); return c.dire('danger', 'Ce fil contourne l’arrêt.', 'Le bouton rouge ne servirait plus à rien. Essaie un autre rond.'); }
    c.dire('', 'Fil posé.', 'Il passe par une lame : elle laisse passer tant que le relais tire, et coupe dès qu’il lâche. Appuie sur « Marche ».');
  }, { nu: true, sauf: ['A', 'B', 'C'], quoi: etape === 2 ? 'un rond jaune ou un bouton' : 'un bouton' });
  boutons(['s', 'Arrêt', arreter], ['m', 'Marche', marche]); maj(); ronds(); // même ordre que sur le dessin
};
SCENES.escalator = { svg: svg(`${MUR}${sol(246, '#39445F')}<path d="M-900 246H1260" stroke="#5C667E" stroke-width="4"/><path d="M286 96H1260V900H286Z" fill="#39445F"/><path d="M284 96H1260" stroke="#5C667E" stroke-width="4"/><path d="M40 246H96L306 104V96H284L262 96L74 224H40Z" fill="#283046"/>
<clipPath id="ce"><path d="M70 246V190L272 52H292V104L92 246Z"/></clipPath><g clip-path="url(#ce)"><g class="marches"><path d="M34 ${258}${Array.from({ length: 13 }, () => 'h24v-16.2').join('')}V400H34Z" fill="#8C95AB"/><path d="M34 258${Array.from({ length: 13 }, () => 'h24m0-16.2').join('')}" stroke="#FFC24D" stroke-width="3"/></g></g>
<path d="M44 190H70L276 50H322" fill="none" stroke="#14171F" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/><path d="M44 190H70L276 50H322" fill="none" stroke="#C6CCDA" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="14 10"/><path d="M46 246V198M318 96V58" stroke="#8C95AB" stroke-width="9"/>
${[[46, 216], [318, 76]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="11" fill="#E9ECF3"/><circle cx="${x}" cy="${y}" r="8" fill="#C42B2B"/>`).join('')}<g class="chute"><g transform="translate(196 158) rotate(64)">${gens(0, 0, '#FF8F6B', 1.15)}</g><path d="M206 122l5-13M222 126l11-8" stroke="#FFB020" stroke-width="4" stroke-linecap="round"/></g><g class="debout">${gens(178, 160, '#FF8F6B', 1.15)}</g>${gens(124, 195, '#5FA8D3', 1.15)}`),
  poser(r, { marche = 1, tombe }) { r.querySelector('.marches').classList.toggle('roule', !!marche); r.querySelector('.chute').style.display = tombe ? '' : 'none'; r.querySelector('.debout').style.display = tombe ? 'none' : ''; } };
JEUX.urgence = c => c.points([['bas', 46, 216, 'Le bouton rouge, en bas'], ['haut', 318, 76, 'Le bouton rouge, en haut'], ['rampe', 226, 84, 'La rampe'], ['gens', 206, 144, 'La personne tombée']], id => {
  if (id === 'rampe') { son('faux'); return c.dire('non', 'La rampe avance aussi.', 'On la tient pour ne pas tomber. Mais ça n’arrête rien.'); }
  if (id === 'gens') { son('danger'); return c.dire('danger', 'Tu tomberais aussi.', 'D’abord, on arrête la machine.'); }
  c.points([]); c.poser({ marche: 0, tombe: 1 }); son('coupe'); vibrer(60);
  c.fini('juste', 'Arrêté.', 'Il y en a un en bas et un en haut, parfois aussi au milieu. On crie « Tenez-vous ! », et on appuie. <b>S’il y a un danger, tout le monde a le droit de le faire.</b>');
});

/* ---------- 4. Le portail ---------- */
// Vu du dessus. Le visiteur monte ; le rayon est en y = 164, le portail en y = 140 et ferme de droite à gauche.
SCENES.portail = { svg: svg(`<rect x="-900" y="-300" width="2160" height="440" fill="#2C5A4A"/><rect x="-900" y="140" width="2160" height="900" fill="#39445F"/><path d="M110-300H250V900H110Z" fill="#465372"/><path d="M180-300V900" stroke="#5C667E" stroke-width="3" stroke-dasharray="14 14"/>${[[40, 60], [66, 24], [312, 40], [330, 96]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="17" fill="#3B7A64"/><circle cx="${x - 4}" cy="${y - 4}" r="9" fill="#4E8F78"/>`).join('')}
<g class="vantail"><rect x="264" y="134" width="172" height="12" rx="3" fill="#E9ECF3"/><path d="M276 140H430" stroke="#8C95AB" stroke-width="4" stroke-dasharray="8 8"/></g><path d="M-900 128H98V152H-900ZM262 128H1260V152H262Z" fill="#7A6855"/><path d="M-900 140H98M262 140H1260" stroke="#8C7A66" stroke-width="4" stroke-dasharray="22 5"/>
<path class="rayon" d="M254 164H106" stroke="#FF6B61" stroke-width="4" stroke-dasharray="7 6"/><g class="auto2"><rect x="-23" y="-42" width="46" height="84" rx="13" fill="#5FA8D3"/><path d="M-17-16Q0-24 17-16L14-4H-14ZM-14 20H14L17 32H-17Z" fill="#12151F"/><path d="M-17-39h8M9-39h8" stroke="#FFE3A8" stroke-width="5" stroke-linecap="round"/></g>
<g class="petit2"><ellipse rx="15" ry="8" fill="#FF8F6B"/><circle r="8" fill="#D5DAE6"/><circle cx="17" cy="-13" r="6" fill="#FFC24D"/></g>${[98, 262].map(x => `<rect x="${x - 9}" y="154" width="18" height="20" rx="4" fill="#14171F" stroke="#E9ECF3" stroke-width="2"/><circle class="oeil" cx="${x}" cy="164" r="4.5" fill="#FF6B61"/>`).join('')}<path class="boue" transform="translate(-58.8 -98.4) scale(1.6)" d="M86 158q8-10 18-3q12 2 5 12q-2 12-14 8q-14 0-9-17Z" fill="#7A5A3C"/>
<path class="choc" d="M208 116l5 12 12-6-5 13 14 4-14 5 6 12-13-5-5 13-5-13-13 5 6-12-13-5 13-4-6-13 13 6Z" fill="#FFB020"/><g class="compteur"><rect x="256" y="196" width="98" height="54" rx="10" fill="#14171F" stroke="#465372" stroke-width="2"/><text class="t tps" x="305" y="219" text-anchor="middle" style="font:700 17px Space Grotesk,sans-serif"></text><text class="t ray" x="305" y="239" text-anchor="middle"></text></g>`),
  poser(r, { g = 0, qui, y = 400, coupe, choc, s = 0, boue, pari }) {
    r.querySelector('.vantail').style.transform = `translateX(${-166 * g}px)`; r.querySelector('.auto2').style.transform = `translate(180px,${qui === 'auto' ? y : 900}px)`; r.querySelector('.petit2').style.transform = `translate(142px,${qui === 'enfant' ? y : 900}px)`;
    const noir = coupe || boue; r.querySelector('.rayon').setAttribute('d', `M254 164H${coupe ? qui === 'auto' ? 204 : 160 : boue ? 126 : 106}`); r.querySelector('.oeil').style.fill = noir ? '#5C667E' : ''; r.querySelector('.compteur').style.display = pari ? 'none' : ''; r.querySelector('.boue').style.display = boue ? '' : 'none'; r.querySelector('.choc').style.display = choc ? '' : 'none';
    r.querySelector('.tps').textContent = `${Math.min(99, Math.floor(s))} s`; r.querySelector('.ray').textContent = noir ? 'Rayon coupé' : 'Rayon libre'; r.querySelector('.ray').style.fill = noir ? '#FF9F97' : '';
  } };
// Une règle : { lien: null | 'et' | 'ou', passe: true | false }. Trois passages : 0 une voiture entre, 1 elle cale au milieu, 2 un enfant arrive pendant la fermeture.
const VITE = 8; // une seconde du calcul vaut 8 secondes de l'histoire ; à l'écran, tout va 1,3 fois plus vite
const seFerme = ({ lien, passe }, s, coupe) => { const temps = s >= 20, rayon = coupe !== passe; return !lien ? temps : lien === 'et' ? temps && rayon : temps || rayon; };
const departPortail = () => ({ t: 0, g: 0, qui: null, y: 400, te: null });
function pasPortail(e, k, regle, dt) { // renvoie 'choc' | 'ouvert' | 'fermé' | null
  e.t += dt;
  if (k < 2) { e.qui = 'auto'; const pause = k ? Math.max(0, Math.min(e.t - 1.1, 4)) : 0; e.y = 340 - 170 * (e.t - pause); } else { if (e.te === null && e.g > .25) e.te = e.t; if (e.te !== null) { e.qui = 'enfant'; e.y = 236 - 120 * (e.t - e.te); } }
  const demi = e.qui === 'auto' ? 42 : 13; e.coupe = !!e.qui && Math.abs(e.y - 164) < demi; e.s = e.t * VITE;
  e.g = Math.max(0, Math.min(1, e.g + (seFerme(regle, e.s, e.coupe) ? .42 : -.9) * dt));
  if (e.qui && Math.abs(e.y - 140) < demi + 5 && 264 - 166 * e.g < (e.qui === 'auto' ? 203 : 157)) return 'choc';
  return e.g === 1 && (k < 2 || e.te !== null) ? 'fermé' : e.t > (k ? 11 : 6) ? 'ouvert' : null;
}
const PASSAGES = ['Une voiture entre.', 'Une voiture cale au milieu.', 'Un enfant arrive pendant la fermeture.'];
JEUX.reglerPortail = c => {
  let lien = null, passe = null, stop = null, depart = 0; // après un échec, on ne rejoue pas la voiture qui entre
  const phrase = () => `Je me ferme si 20 secondes ont passé${lien ? ` ${lien.toUpperCase()} si le rayon ${passe ? 'est libre' : 'est coupé'}` : ''}.`;
  const rate = e => { // toute règle fausse finit sur la voiture (tests/immeuble.mjs, partie 6)
    son('danger'); vibrer([60, 40, 120]); c.poser({ ...e, choc: 1 }); depart = 1;
    c.dire(lien ? 'non' : '', 'Boum.', !lien ? 'Les 20 secondes étaient passées. Mais la voiture était encore là, et personne ne le lui a dit.' : lien === 'et' ? 'Il attendait que quelque chose coupe le rayon pour se fermer. La voiture l’a coupé. C’est l’inverse qu’il faut.' : passe ? 'Avec OU, une seule raison suffit. Les 20 secondes étaient passées : il s’est fermé, sans écouter le rayon.' : 'Avec OU, une seule raison suffit. La voiture coupait le rayon : il s’est fermé sur elle.', [lien ? 'Changer la règle' : 'Compléter la règle', ecrire], true);
  };
  const lancer = () => {
    son('clic'); c.panneau.style.display = 'none'; c.dire(); let k = depart, e = departPortail(); c.titrer(PASSAGES[k], phrase());
    stop = boucler(dt => {
      const f = pasPortail(e, k, { lien, passe }, dt * 1.3); c.poser(e); if (!f) return;
      if (f !== 'fermé') { stop(); return rate(e); }
      son('juste'); if (++k < 3) { e = departPortail(); c.titrer(PASSAGES[k], phrase()); return; }
      stop(); lueur(); son('fete'); c.fini('juste', 'Personne n’est coincé.', 'Il lui faut <b>les deux</b> : 20 secondes passées, et le rayon libre. L’enfant l’a coupé, et le portail s’est rouvert. <b>N’essaie jamais : il ne voit qu’une ligne.</b>');
    });
  };
  const ecrire = () => {
    son('clic'); c.titrer('Complète sa règle.', '« Je me ferme si 20 secondes ont passé… »'); c.dire(); c.poser(departPortail()); c.panneau.style.display = '';
    c.corps2('<div class="deux nuit serre"><button class="puce" data-l="et"><b>… ET si</b><span>il faut les deux</span></button><button class="puce" data-l="ou"><b>… OU si</b><span>une seule suffit</span></button><button class="puce" data-r="1"><b>le rayon est libre</b></button><button class="puce" data-r="0"><b>le rayon est coupé</b></button></div><button class="btn clair" id="lancer" disabled>Essayer cette règle</button>');
    const maj = () => { c.panneau.querySelectorAll('.puce').forEach(b => b.setAttribute('aria-pressed', b.dataset.l ? b.dataset.l === lien : passe !== null && !!+b.dataset.r === passe)); $('#lancer').disabled = !lien || passe === null; if (lien && passe !== null) c.texte(`« ${phrase()} »`); };
    c.panneau.querySelectorAll('.puce').forEach(b => { b.onclick = () => { son('clic'); if (b.dataset.l) lien = b.dataset.l; else passe = !!+b.dataset.r; maj(); }; }); $('#lancer').onclick = lancer; maj();
  };
  c.poser(departPortail()); c.corps2('<button class="btn clair" id="lancer">Lancer la journée</button>'); $('#lancer').onclick = lancer;
};
JEUX.etOu = c => paquet(c, { non: 'OU', oui: 'ET', neutre: true, cartes: [
  { texte: 'Le micro-ondes chauffe si la porte est fermée … si tu appuies sur « Marche ».', oui: true, pourquoi: 'Il faut les deux. Porte ouverte, il refuse.', vignette: ['cuisine2', {}] },
  { texte: 'L’escalier roulant s’arrête si on appuie sur le bouton du haut … si on appuie sur celui du bas.', oui: false, pourquoi: 'Un seul suffit. Pour arrêter, une raison doit toujours suffire.', vignette: ['escalator', {}] },
  { texte: 'L’alarme du bureau sonne s’il y a de la fumée au 1er étage … s’il y en a au 2e.', oui: false, pourquoi: 'Heureusement, elle n’attend pas que ça brûle partout.', dessin: '<circle cx="14" cy="9" r="6"/><circle cx="14" cy="9" r="1.5"/><path d="M8 25q-3-4 0-6t0-3M14 25q-3-4 0-6M20 25q-3-4 0-6t0-3"/>' },
  { texte: 'L’ascenseur part si les portes sont fermées … si un étage est demandé.', oui: true, pourquoi: 'Une seule porte ouverte, et il ne part pas.', vignette: ['ascenseur', {}] }],
verdict: (bon, k) => [bon ? 'juste' : 'non', bon ? 'Exact.' : k.oui ? 'Non : il faut les deux.' : 'Non : une seule raison suffit.'],
fin: (g, v, t) => c.fini(g, v, t) });

/* ---------- 5. L'ascenseur ---------- */
const ETAGE = i => 288 - i * 47, NOMDE = i => i ? `${i}${i > 1 ? 'e' : 'er'} étage` : 'rez-de-chaussée';
const CLIENTS = { lea: { nom: 'Léa', de: 4, vers: 0, c: '#5FA8D3' }, sam: { nom: 'Sam', de: 1, vers: 5, c: '#8FD6C1' }, nour: { nom: 'Nour', de: 3, vers: 5, c: '#FF8F6B' } }; // dans l'ordre des appels
SCENES.cabine = { svg: svg(`${MUR}<rect x="0" y="-300" width="360" height="1200" fill="#2B344D"/>${[0, 1, 2, 3, 4, 5].map(i => `<path d="M0 ${ETAGE(i)}H156M204 ${ETAGE(i)}H360" stroke="#5C667E" stroke-width="4"/><text class="t" x="16" y="${ETAGE(i) - 14}" style="font:700 17px Space Grotesk,sans-serif">${i || 'RC'}</text>`).join('')}<rect x="156" y="-300" width="48" height="1200" fill="#12151F"/><path d="M180-300V900" stroke="#465372" stroke-width="2"/>
<g class="cab"><path d="M180-900V-44" stroke="#C6CCDA" stroke-width="3"/><rect x="159" y="-44" width="42" height="43" rx="4" fill="#8C95AB"/><rect x="164" y="-39" width="32" height="34" rx="2" fill="#E9ECF3"/></g>
${Object.entries(CLIENTS).map(([k, p]) => `<g class="cl-${k}">${gens(0, 0, p.c, .8)}<g class="bulle"><rect x="14" y="-34" width="32" height="22" rx="7" fill="#E9ECF3"/><text x="30" y="-18" text-anchor="middle" style="font:700 14px Space Grotesk,sans-serif;fill:#14171F">${p.vers > p.de ? '↑' : '↓'}${p.vers || 'RC'}</text></g></g>`).join('')}`),
  poser(r, { e = 0, d = 0, lieu = {} }) { // e : étage de la cabine ; d : étages parcourus par ce trajet ; lieu : attend | dans | sorti
    const tr = `transform ${d * .24}s ease-in-out`, c = r.querySelector('.cab'); c.style.transition = tr; c.style.transform = `translateY(${ETAGE(e)}px)`;
    let n = 0; for (const [k, p] of Object.entries(CLIENTS)) { const l = lieu[k] ?? 'attend', g = r.querySelector('.cl-' + k); g.style.transition = l === 'dans' ? tr : 'transform .3s'; g.style.transform = l === 'attend' ? `translate(96px,${ETAGE(p.de) - 2}px)` : l === 'dans' ? `translate(${171 + 9 * n++}px,${ETAGE(e) - 5}px) scale(.8)` : `translate(268px,${ETAGE(p.vers) - 2}px)`; g.querySelector('.bulle').style.display = l === 'attend' ? '' : 'none'; }
  } };
const MIEUX = 10, DANS_LORDRE = 17; // étages parcourus : le minimum, puis en suivant l'ordre des appels
const arriver = (f, lieu) => { const r = { ...lieu }, dit = []; for (const [k, p] of Object.entries(CLIENTS)) if (r[k] === 'dans' && p.vers === f) { r[k] = 'sorti'; dit.push(`${p.nom} est au bon étage.`); } else if (r[k] === 'attend' && p.de === f) { r[k] = 'dans'; dit.push(`${p.nom} entre, et va au ${NOMDE(p.vers)}.`); } return [r, dit]; };
JEUX.desservir = c => {
  let e, n, lieu, pris = false, essais = 0;
  const partir = () => { e = 0; n = 0; pris = false; lieu = { lea: 'attend', sam: 'attend', nour: 'attend' }; c.poser({ e, lieu }); c.texte('Trois personnes attendent. Fais le moins d’étages possible.'); c.panneau.style.display = ''; c.dire(); };
  c.corps2(`<div class="puces">${[3, 4, 5, 0, 1, 2].map(f => `<button class="puce" data-f="${f}" aria-label="${f ? NOMDE(f) : 'Rez-de-chaussée'}"><b>${f || 'RC'}</b></button>`).join('')}</div>`);
  const aller = f => {
    const d = Math.abs(f - e); if (pris) return; if (!d) return c.dire('', 'Il est déjà à cet étage.', '');
    pris = true; n += d; e = f; son('clic'); c.dire(); c.poser({ e, d, lieu });
    c.plusTard(() => {
      const [l, dit] = arriver(f, lieu); pris = false; lieu = l; c.poser({ e, lieu }); c.texte(`${pl(n, 'étage')} parcouru${n > 1 ? 's' : ''}.`); son(dit.length ? 'juste' : 'faux');
      if (Object.values(lieu).some(x => x !== 'sorti')) return c.dire('', dit.length ? dit.join(' ') : 'Personne ici.', dit.length ? '' : 'Un trajet pour rien.');
      pris = true; // tout le monde est arrivé : le dessin ne répond plus
      if (n > MIEUX && ++essais < 3) { c.panneau.style.display = 'none'; return c.dire('', `Tout le monde est arrivé, en ${n} étages.`, essais > 1 ? 'On peut le faire en 10. Essaie 1, 3, 5, puis redescends en passant par le 4.' : 'On peut le faire en 10. Un conseil : monte d’abord, et prends au passage ceux qui montent.', ['Recommencer', partir], true); }
      c.corps2(''); lueur(); c.fini('juste', n === MIEUX ? '10 étages : on ne peut pas faire mieux.' : `Tout le monde est arrivé, en ${n} étages.`, `Dans l’ordre des appels, il en aurait fallu ${DANS_LORDRE}. ${n === MIEUX ? '' : 'Le mieux, c’est 10. '}Léa a appelé la première, et pourtant, ce n’est pas elle qu’on va chercher d’abord.`);
    }, REDUIT ? 80 : d * 240 + 160);
  };
  c.panneau.querySelectorAll('.puce').forEach(b => { b.onclick = () => aller(+b.dataset.f); });
  $('.scene').onclick = ev => { const r = $('.scene .cadre').getBoundingClientRect(), f = Math.floor((ETAGE(0) - (ev.clientY - r.top) / r.height * 300) / 47); if (f >= 0 && f < 6) aller(f); }; // toucher un étage du dessin marche aussi
  partir();
};
SCENES.depart = { svg: svg(`${MUR}${sol(270, '#39445F')}<rect x="74" y="34" width="212" height="238" rx="8" fill="#8C95AB"/><rect x="88" y="66" width="184" height="204" fill="#FFE3A8"/><rect x="146" y="38" width="68" height="24" rx="6" fill="#12151F"/><text class="ecran2" x="180" y="56" text-anchor="middle" style="font:700 17px Space Grotesk,sans-serif;fill:#FFB020"></text>
${[[118, 262], [238, 262], [158, 250], [200, 247], [138, 268], [220, 268], [104, 246], [254, 250], [179, 268], [156, 274]].map(([x, y], i) => `<g class="ge${i}" stroke="#2B344D" stroke-width="1.2">${gens(x, y, ['#5FA8D3', '#FF8F6B', '#8FD6C1', '#8F7FB5', '#D0A878'][i % 5], 1.9 + (i % 3) * .15)}</g>`).join('')}<g class="tel"><rect x="172" y="206" width="16" height="26" rx="3" fill="#14171F"/><rect x="175" y="209" width="10" height="18" fill="#8FD6C1"/></g>
<g class="pgau bouge"><rect x="88" y="66" width="92" height="204" fill="#C6CCDA" opacity=".38" stroke="#5C667E" stroke-width="4"/></g><g class="pdro bouge"><rect x="180" y="66" width="92" height="204" fill="#C6CCDA" opacity=".38" stroke="#5C667E" stroke-width="4"/></g><path d="M-900-300H88V270H-900ZM272-300H1260V270H272Z" class="mur"/><path d="M80 34V270M280 34V270" stroke="#8C95AB" stroke-width="16"/><g class="sac"><path d="M164 262V232h34v30Z" fill="#C42B2B"/><path d="M172 232q0-14 9-14t9 14" fill="none" stroke="#C42B2B" stroke-width="4"/></g>
${['Portes', 'Poids', 'Demande'].map((t, i) => `<g class="vy v${i}"><circle cx="322" cy="${92 + i * 52}" r="10"/><text class="t" x="322" y="${118 + i * 52}" text-anchor="middle">${t}</text></g>`).join('')}`),
  poser(r, { n = 2, ouvre = 0, sac, tel, no = '', voyants }) { // voyants : [portes, poids, demande], 1 vert, 0 rouge ; absents avant la réponse
    for (let i = 0; i < 10; i++) r.querySelector('.ge' + i).style.display = (n === 1 ? i === 8 : i < n) ? '' : 'none';
    r.querySelector('.pgau').style.transform = `translateX(${-ouvre}px)`; r.querySelector('.pdro').style.transform = `translateX(${ouvre}px)`; r.querySelector('.sac').style.display = sac ? '' : 'none'; r.querySelector('.tel').style.display = tel ? '' : 'none'; r.querySelector('.ecran2').textContent = no;
    r.querySelectorAll('.vy circle').forEach((e, i) => { e.style.fill = !voyants ? '#465372' : voyants[i] ? '#34C76F' : '#FF6B61'; });
  } };
const REFUS = [
  { dit: 'Deux personnes. Le 3 est demandé. Un sac dépasse entre les portes.', pose: { ouvre: 16, sac: 1, no: '3' }, non: 0, pourquoi: 'Un capteur sur chaque porte dit si elle est fermée. Comme la valise de l’ascenseur, au tout début.' },
  { dit: 'Les portes sont fermées. Le 2 est demandé. Mais dix personnes se serrent, et ça bipe.', pose: { n: 10, no: '2' }, non: 1, pourquoi: 'Un capteur pèse tout le monde. Trop lourd : il refuse de partir, et il rouvre ses portes.' },
  { dit: 'Les portes sont fermées. Une personne regarde son téléphone. Aucun étage n’est demandé.', pose: { n: 1, tel: 1, no: '–' }, non: 2, pourquoi: 'Personne ne lui a dit où aller. Ça arrive à tout le monde.' },
  { dit: 'Deux personnes, portes fermées. Le 4 est demandé.', pose: { no: '4' }, non: 3, pourquoi: 'Pour toi, tout est bon. Mais un capteur se trompe peut-être, ou un relais, ou le moteur. C’est au réparateur. Bouton d’alarme, on attend, et on ne force jamais la porte.' }];
JEUX.conditions = c => {
  let i = 0;
  const cas = () => {
    const q = REFUS[i]; c.titrer('Il ne part pas. Qui dit non ?', q.dit); c.poser(q.pose); c.dire();
    c.corps2(`<p class="regle">Il part si les portes sont fermées ET si le poids est bon ET si un étage est demandé.</p><div class="puces">${['Les portes', 'Le poids', 'La demande'].map((t, k) => `<button class="puce" data-k="${k}"><b>${t}</b></button>`).join('')}</div><button class="btn clair" data-k="3">Personne : tout est bon</button>`);
    c.panneau.querySelectorAll('[data-k]').forEach(b => { b.onclick = () => {
      const bon = +b.dataset.k === q.non; son(bon ? 'juste' : 'faux');
      if (!bon) { b.disabled = true; b.classList.add('ecarte'); return c.dire('non', 'Pas cette fois.', q.non === 3 ? 'Relis la phrase : tout y est.' : 'Compare la phrase et la règle, un morceau à la fois.'); }
      c.corps2(''); c.poser({ ...q.pose, voyants: [0, 1, 2].map(k => +(k !== q.non)) }); i++;
      if (i < REFUS.length) return c.dire('juste', ['Les portes.', 'Le poids.', 'La demande.'][q.non], q.pourquoi, ['Cas suivant', () => { son('clic'); cas(); }], true);
      lueur(); c.fini('juste', 'Personne. Tout est bon.', q.pourquoi + ' <b>Lui aussi commence par vérifier les conditions, une par une. La suite, c’est son métier.</b>');
    }; });
  };
  cas();
};

/* ---------- Textes ---------- */
Object.assign(LECONS, {
  volet: {
    titre: 'Le volet qui sait s’arrêter', objet: 'Arrête un volet à la main, puis apprends-lui à le faire seul.',
    accroche: 'Tu appuies sur « Descendre », et le volet s’arrête pile en bas. Comment sait-il qu’il est arrivé ?',
    sais: 'Un capteur dit à la machine ce qu’elle ne peut pas voir.',
    soir: 'La lumière du frigo s’éteint-elle vraiment quand on ferme la porte ? Comment le vérifier sans s’enfermer dedans ?',
    rappel: { q: 'Tu te souviens ? Comment le volet sait-il qu’il est arrivé en bas ?', choix: [
      ['Le moteur n’a plus de force', 'non', 'Non.', 'Il en a encore : sans rien pour l’arrêter, il forcerait.'],
      ['Il pousse un petit interrupteur', 'ok', 'C’est ça.', 'C’est un capteur : il dit à la machine ce qu’elle ne peut pas voir.']] },
    ecrans: [
      { scene: 'volet', pose: { v: 100 }, titre: 'Le volet descend, et s’arrête pile en bas. Comment sait-il qu’il est arrivé ?', choix: [
        ['Il voit le rebord de la fenêtre', 'non', '', 'Il ne voit rien du tout. Essaie de faire son travail, tu vas comprendre.'],
        ['Quelque chose le prévient', 'ok', 'Bien vu.', 'Reste à trouver quoi. Essaie d’abord de faire son travail.'],
        ['Le moteur n’a plus de force', 'non', '', 'Le moteur a encore de la force. Essaie de faire son travail, tu vas voir.'],
        ['Je ne sais pas', '', 'On va le voir.', 'Essaie d’abord de faire son travail.']], bouton: 'Prendre les commandes' },
      { scene: 'volet', pose: {}, titre: 'Descends le volet, et arrête-le pile en bas.', texte: 'Appuie sur « Descendre », puis sur « Stop » au bon moment.', jeu: 'derouler' },
      { scene: 'volet', pose: { v: 100, caps: ['haut', 'bas'], appuie: 'bas' }, titre: 'C’est un capteur.', texte: 'Un petit interrupteur, mais c’est la machine qui appuie dessus. Dans un vrai volet, il est souvent caché en haut, avec le moteur. <b>Une machine ne sait que ce que ses capteurs lui disent.</b>', bouton: 'Et chez moi ?' },
      { scene: 'cuisine2', pose: {}, titre: 'Trouve les capteurs de la cuisine.', texte: 'Quatre capteurs sont cachés.', jeu: 'chercherCapteurs' },
      { scene: 'volet', pose: { v: 52, chaise: 1, caps: ['haut', 'bas'] }, apres: { v: 57, chaise: 1, chaud: .4, caps: ['haut', 'bas'] }, effet: { vois: [[306, 247, 26]] }, suite: 'Et s’il gèle ?', titre: 'Le volet descend sur une chaise de jardin. Son capteur du bas va-t-il l’arrêter ?', regle: 'Un capteur ne dit qu’une chose : celle pour laquelle on l’a posé.', choix: [
        ['Oui, il sentira la chaise', 'non', 'Pas celui-là.', 'Il ne connaît qu’une chose : le bas.'],
        ['Non, il n’est pas encore en bas', 'ok', 'Lui ne connaît que le bas.', 'Certains volets ont un autre capteur, qui sent qu’ils forcent. Pas tous. <b>On ne laisse jamais rien ni personne dessous.</b>'],
        ['Oui, s’il est neuf', 'non', 'Neuf ou vieux, c’est pareil.', 'Celui du bas ne connaît qu’une chose : le bas.']] },
      { scene: 'volet', pose: { v: 70, chaud: .5, caps: ['haut', 'bas'] }, apres: { v: 70, caps: ['haut', 'bas'] }, effet: { mot: [150, 120, 'Moteur au repos'] }, titre: 'Il a gelé cette nuit. Le moteur ronronne, mais le volet ne bouge pas. Que fais-tu ?', regle: 'Un moteur bloqué chauffe, et tout peut se libérer d’un coup.', choix: [
        ['J’insiste, il finira par céder', 'danger', 'Danger : un moteur bloqué chauffe très vite.', 'Et les lattes peuvent casser.'],
        ['Je tire sur les lattes', 'danger', 'Danger : il peut tomber sur tes doigts.', 'S’il se libère, c’est d’un coup.'],
        ['Je lâche le bouton, et j’attends le dégel', 'ok', 'On lâche, et le moteur refroidit.', 'S’il est programmé, je coupe la programmation. Toujours bloqué ensuite ? On n’ouvre pas le coffre : on appelle un professionnel.']] }]
  },
  garage: {
    titre: 'Une pile contre 100 kilos', objet: 'Commande un gros moteur sans jamais toucher son courant.',
    accroche: 'Une pile de 3 volts, dans ta poche, ouvre une porte de garage de 100 kilos. Comment ?',
    sais: 'Un petit courant peut en commander un gros, sans le toucher.',
    soir: 'Une petite pile de 3 volts ouvre une porte de garage de 100 kilos. Qui fait vraiment le travail ?',
    rappel: { q: 'Tu te souviens ? Que fait un relais ?', choix: [
      ['Il rend le petit courant plus fort', 'non', 'Non.', 'Le petit reste petit. Il fait juste bouger une lame, et la lame rétablit un autre chemin.'],
      ['Un petit courant y commande un gros', 'ok', 'C’est ça.', 'Un aimant tire une lame, et la lame rétablit le chemin du gros courant.']] },
    ecrans: [
      { scene: 'garage', pose: { onde: 1 }, apres: { onde: 1, v: 92 }, titre: 'Une pile de 3 volts ouvre une porte de 100 kilos. Comment ?', choix: [
        ['La pile est très puissante', 'non', '', 'Une pile ne ferait même pas chauffer un grille-pain. Quelqu’un d’autre fait le travail.'],
        ['Elle donne juste un ordre', 'ok', 'Bien vu.', 'Un message part par radio. Mais un ordre, ce n’est pas de la force. Qui prend le relais ?'],
        ['La porte ne pèse presque rien', 'non', '', 'La porte est bien lourde. Quelqu’un d’autre fait le travail.'],
        ['Je ne sais pas', '', 'On va le construire.', 'Avec une pile, un aimant et une lame.']], bouton: 'Voir comment' },
      { scene: 'relais', pose: { p: 0 }, titre: 'Fais tourner le gros moteur, avec le petit bouton.', texte: 'Au garage, le message radio fait ce geste. À l’écran seulement.', jeu: 'relayer' },
      { scene: 'relais', pose: { p: 1, on: 1 }, effet: { vois: [[161, 158, 22, 50]] }, suite: 'Ça a un nom ?', titre: 'Combien de fils vont du petit circuit au gros ?', regle: 'Le petit circuit commande le gros sans le toucher.', choix: [
        ['Deux', 'non', 'Suis-les du doigt.', 'Chaque circuit fait son propre tour, et aucun fil ne passe de l’un à l’autre.'],
        ['Un seul', 'non', 'Même pas.', 'Suis-les du doigt : chaque circuit fait son propre tour.'],
        ['Aucun', 'ok', 'Zéro fil : juste un aimant.', 'Seul l’aimant fait le lien. Mais dans un vrai boîtier, les 230 volts sont tout près, et parfois des deux côtés : <b>on ne l’ouvre pas.</b>']] },
      { scene: 'relais', pose: { p: 1, on: 1 }, titre: 'C’est un relais.', texte: 'Un petit courant fait un aimant, l’aimant tire une lame, la lame rétablit le chemin du gros courant. Au garage, le petit courant vient d’un boîtier branché au mur, pas de ta télécommande. Le <b>clac</b> avant que la porte bouge, c’est souvent lui.', bouton: 'Jusqu’où ça va ?' },
      { scene: 'relais', pose: { p: 1, on: 1, dit: 1 }, titre: 'Et avec quelque chose de plus gros ?', texte: 'Le circuit de ton bouton ne change pas : environ 0,1 ampère.', jeu: 'plusGros' },
      { scene: 'garage', pose: {}, effet: { loin: [[140, 92, 96, 22]], geste: ['appel', 306, 58, 'Réparateur'] }, titre: 'Panne de courant, garage coincé. Au-dessus de la porte, un gros ressort. Que fais-tu ?', regle: 'Un ressort tendu reste dangereux, même sans courant.', choix: [
        ['Sans courant, je peux démonter le ressort', 'danger', 'Danger : ce ressort peut tuer.', 'C’est lui qui porte la porte : le moteur ne fait que la pousser. Il reste tendu à bloc, courant ou pas.'],
        ['Je glisse mes doigts entre les panneaux', 'danger', 'Danger : ça se referme comme une pince.', 'Les panneaux se rapprochent dès que la porte bouge.'],
        ['J’attends le courant, ou le réparateur', 'ok', 'On attend, et on garde ses doigts.', 'Beaucoup de portes ont une poignée de secours : on lit la notice avant, et on ne la tire jamais porte ouverte : elle peut tomber. <b>Couper le courant ne rend pas tout sans danger.</b>']] }]
  },
  escalator: {
    titre: 'Une machine qui se souvient', objet: 'Fais rouler un escalier sans garder le doigt sur le bouton.',
    accroche: 'Le matin, on donne l’ordre une seule seconde. L’escalier roule toute la journée. Qui s’en souvient ?',
    sais: 'Un relais peut se tenir tout seul. C’est la mémoire de la machine.',
    soir: 'Le courant saute dans un magasin, puis revient. La lumière se rallume, mais l’escalier roulant reste arrêté. Pourquoi est-ce voulu ?',
    rappel: { q: 'Tu te souviens ? Le courant est coupé, puis revient. Que fait l’escalier roulant ?', regle: 'Sans courant, son relais se relâche : l’escalier oublie l’ordre du matin.', choix: [
      ['Il repart tout seul', 'danger', 'Danger : quelqu’un est peut-être encore dessus.', 'Assis sur une marche, ou en train de le réparer.'],
      ['Il attend qu’on le relance', 'ok', 'C’est ça.', 'Sans courant, le relais a tout oublié. C’est voulu.']] },
    ecrans: [
      { scene: 'escalator', pose: {}, titre: 'Le matin, quelqu’un donne l’ordre une seule seconde. L’escalier roule toute la journée. Qui s’en souvient ?', choix: [
        ['Personne : lancé, il ne s’arrête plus', 'non', '', 'Lancé ou pas, sans courant, il s’arrêterait tout de suite. Essaie de le faire rouler.'],
        ['Quelqu’un tient le bouton', 'non', '', 'Personne ne tiendrait un bouton toute la journée. Essaie, tu vas voir.'],
        ['La machine elle-même', 'ok', 'Bien vu.', 'Reste à comprendre comment.'],
        ['Je ne sais pas', '', 'On va le construire.', 'Tu connais déjà la pièce qu’il faut.']], bouton: 'Le faire rouler' },
      { scene: 'memoire', pose: {}, titre: 'Fais rouler l’escalier.', texte: 'Quand le relais est nourri, son aimant tire la grosse lame, et l’escalier roule.', jeu: 'tenir' },
      { scene: 'memoire', pose: { w: 'A', on: 1 }, titre: 'Le relais se tient tout seul.', texte: 'Il ferme la lame qui le nourrit : tant qu’il a du courant, il s’en souvient. C’est une <b>mémoire</b>, faite d’un aimant et d’un fil. Certains escaliers dorment, et se réveillent quand tu approches : l’ordre du matin tient toujours.', bouton: 'Il y a un problème !' },
      { grave: 1, scene: 'escalator', pose: { tombe: 1 }, titre: 'Quelqu’un tombe sur l’escalier. Arrête-le !', texte: 'Touche le bon endroit.', jeu: 'urgence' },
      { scene: 'escalator', pose: { marche: 0, tombe: 1 }, effet: { mot: [96, 56, 'Toujours arrêté'] }, suite: 'Et si un lacet se coince ?', titre: 'Tu relâches le bouton rouge. Que doit faire l’escalier ?', regle: 'Une machine ne sait pas si la personne s’est relevée.', choix: [
        ['Repartir', 'danger', 'Danger : la personne est encore par terre.', 'Et lui, il ne la voit pas.'],
        ['Rester arrêté', 'ok', 'Arrêté, jusqu’au tour de clé.', 'Il a oublié l’ordre du matin. Quelqu’un du bâtiment vérifie, puis le relance avec une clé. Un blessé ? 15 ou 112. <b>Relâcher un arrêt ne doit jamais relancer une machine.</b>'],
        ['Repartir doucement', 'danger', 'Danger : même doucement, il l’entraînerait.', 'La personne est encore par terre.']] },
      { scene: 'escalator', pose: {}, apres: { marche: 0 }, effet: { geste: ['arret', 84, 66] }, titre: 'Ton lacet est pris dans l’escalier roulant. Que fais-tu ?', regle: 'On ne met jamais la main près d’une machine qui tourne : on la fait arrêter.', choix: [
        ['Je me baisse et je tire dessus', 'danger', 'Danger : tes doigts seraient les prochains.', 'Ils seraient tout près de ce qui a attrapé le lacet.'],
        ['Je crie pour qu’on appuie sur le bouton rouge', 'ok', 'Quelqu’un appuie, et tout s’arrête.', 'Ou j’appuie moi-même, s’il est à ma portée. Et je retire mon pied de la chaussure si je peux. Pour l’éviter : lacets noués, pieds loin des bords.'],
        ['J’attends d’arriver au bout', 'danger', 'Danger : c’est au bout que ça tire le plus.', 'Là où les marches rentrent.']] }]
  },
  portail: {
    titre: 'Écris la règle du portail', objet: 'Avec « si », « et », « ou », évite l’accident.',
    accroche: 'Le portail se referme. Un enfant arrive en courant, et le portail se rouvre. Qu’a-t-il vu ?',
    sais: 'Une machine suit une règle : si… et si…, alors.',
    soir: 'Quelle est la règle de la porte du supermarché ? Essaie de la dire avec « si… alors ».',
    rappel: { q: 'Tu te souviens ? « Si les portes sont fermées ET si un étage est demandé. » Que veut dire ce ET ?', regle: 'Avec ET, une seule raison ne suffit pas.', choix: [
      ['Une des deux raisons suffit', 'non', 'Non, ça, c’est OU.', 'Avec ET, il faut les deux.'],
      ['Il faut les deux raisons', 'ok', 'C’est ça.', 'S’il en manque une, la machine ne bouge pas.']] },
    ecrans: [
      { scene: 'portail', pose: { g: .4, qui: 'enfant', y: 166, coupe: 1, pari: 1 }, titre: 'Vu du dessus : le portail se refermait, un enfant arrive, et il se rouvre. Qu’a-t-il vu ?', choix: [
        ['Un visage, avec une caméra', 'non', '', 'Rien d’aussi compliqué qu’une caméra. Regarde la ligne rouge, entre les deux boîtiers.'],
        ['Un rayon coupé', 'ok', 'Bien vu.', 'Un boîtier envoie une lumière invisible, l’autre la reçoit. C’est un capteur.'],
        ['Le poids de l’enfant', 'non', '', 'Il n’y a rien dans le sol. Regarde la ligne rouge, entre les deux boîtiers.'],
        ['Je ne sais pas', '', 'Regarde la ligne rouge.', 'C’est une lumière, invisible en vrai.']], bouton: 'Voir sa règle' },
      { scene: 'portail', pose: {}, titre: 'Voici sa règle. Est-elle bonne ?', texte: '« Je me ferme si 20 secondes ont passé. » Vu du dessus, en accéléré.', jeu: 'reglerPortail' },
      { scene: 'portail', pose: { g: 1, s: 30 }, titre: 'Si… et si…, alors.', texte: 'C’est comme ça que pense une machine. <b>ET</b> : il faut toutes les raisons. <b>OU</b> : une seule suffit. Elle relit sa règle sans arrêt, et ne fait rien de plus.', bouton: 'M’entraîner' },
      { titre: 'ET, ou bien OU ?', texte: 'Quel mot manque ? Glisse la carte, ou touche un bouton.', jeu: 'etOu' },
      { scene: 'portail', pose: { boue: 1, s: 24 }, apres: { boue: 1, s: 40 }, effet: { mot: [180, 40, 'Il reste ouvert'] }, suite: 'Et si je suis en retard ?', titre: 'De la boue couvre un des boîtiers : le rayon n’arrive plus. Que doit faire le portail ?', regle: 'Dans le doute, une bonne machine choisit le moins dangereux.', choix: [
        ['Se fermer quand même', 'danger', 'Danger : c’est peut-être un enfant.', 'De la boue ou quelqu’un, pour lui c’est pareil : le rayon est coupé.'],
        ['Rester ouvert', 'ok', 'Dans le doute, il reste ouvert.', 'Il choisit le moins dangereux. Comme l’ascenseur : un trou dans le chemin, et il ne part pas. <b>Une bonne machine tombe en panne du bon côté.</b>'],
        ['Se fermer très lentement', 'danger', 'Danger : même lentement, il est très lourd.', 'Et il ne sait pas si quelqu’un est là.']] },
      { scene: 'portail', pose: { g: .5, s: 23 }, apres: { g: 0, s: 0 }, effet: { mot: [180, 40, 'Rouvert'] }, titre: 'Il se referme, et tu es en retard. Tu passes ?', regle: 'Le rayon ne voit qu’une ligne, et le portail est bien plus fort que toi.', choix: [
        ['Oui, le rayon me verra', 'danger', 'Danger : il ne voit qu’une ligne.', 'Un peu trop haut, trop bas ou trop tard, et il te rate.'],
        ['Oui, en le retenant avec la main', 'danger', 'Danger : tu ne le retiendras pas.', 'Il peut peser plusieurs centaines de kilos.'],
        ['Non, j’attends et je le rouvre', 'ok', 'Quelques secondes perdues, et c’est tout.', 'Et on ne laisse jamais des enfants jouer avec. Un portail qui ne se rouvre plus devant quelqu’un ? On ne s’en sert plus, et on le fait réparer.']] }]
  },
  cabine: {
    titre: 'Dans la tête de l’ascenseur', objet: 'Prends sa place, et n’oublie personne.',
    accroche: 'L’ascenseur passe devant ton étage, et ne s’arrête pas. Il t’a oublié ?',
    sais: 'Une machine sent, décide, puis agit. Pour la comprendre, cherche qui dit non.',
    soir: 'L’ascenseur passe devant ton étage sans s’arrêter. Trouve deux bonnes raisons.',
    rappel: { q: 'Tu te souviens ? Un ascenseur ne part pas. Que cherche-t-on d’abord ?', choix: [
      ['La condition qui dit non', 'ok', 'C’est ça.', 'Portes, poids, demande : on les vérifie une par une.'],
      ['Un moteur plus puissant', 'non', 'Non.', 'Le plus souvent, c’est une condition qui manque.']] },
    ecrans: [
      { scene: 'cabine', pose: { e: 2, lieu: { sam: 'dans', nour: 'sorti' } }, apres: { e: 5, d: 3, lieu: { sam: 'dans', nour: 'sorti' } }, titre: 'Tu attends au 4e. L’ascenseur arrive, passe devant toi, et continue. Pourquoi ?', choix: [
        ['Il est en panne', 'non', '', 'Il marche très bien. Prends sa place, tu vas comprendre.'],
        ['Il finit d’abord ce qu’il a commencé', 'ok', 'Bien vu.', 'Prends sa place, tu vas voir que c’est malin.'],
        ['Il ne t’a pas vu', 'non', '', 'Il sait que tu as appelé. Prends sa place, tu vas comprendre.'],
        ['Je ne sais pas', '', 'Prends sa place.', 'Tu vas comprendre.']], bouton: 'Prendre sa place' },
      { scene: 'cabine', pose: {}, titre: 'Emmène tout le monde.', texte: 'Trois personnes attendent. Fais le moins d’étages possible.', jeu: 'desservir' },
      { scene: 'cabine', pose: { e: 5, lieu: { sam: 'sorti', nour: 'sorti' } }, titre: 'Il finit son sens, puis il revient.', texte: 'Il prend au passage ceux qui vont dans le même sens que lui. <b>Il te passe devant ? Il va dans l’autre sens, ou il est plein.</b> Dans un petit immeuble, il fait souvent plus simple.', bouton: 'Et les deux flèches ?' },
      { scene: 'cabine', pose: { e: 0, lieu: { sam: 'sorti', nour: 'sorti' } }, apres: { e: 4, d: 4, lieu: { sam: 'sorti', nour: 'sorti' } }, suite: 'Et s’il refuse de partir ?', titre: 'Tu es au 4e, tu veux descendre. L’ascenseur est tout en bas. Sur quoi appuies-tu ?', regle: 'On ne dit pas à l’ascenseur où aller : on lui dit où on va, nous.', choix: [
        ['La flèche du haut, pour qu’il monte', 'non', 'Il va te croire en route vers le haut.', 'Ne lui dis pas où aller : dis-lui où <b>tu</b> vas.'],
        ['La flèche du bas', 'ok', 'Il monte te chercher, pour descendre.', 'Tu ne lui dis pas où aller : tu lui dis où <b>tu</b> vas. Il se débrouille pour venir.'],
        ['Les deux, ça ira plus vite', 'non', 'Pas pour toi.', 'Il peut s’arrêter plus tôt, mais dans le mauvais sens. Et tout le monde attend.']] },
      { scene: 'depart', pose: { no: '3' }, titre: 'Il ne part pas. Qui dit non ?', texte: 'Compare avec sa règle.', jeu: 'conditions' },
      { scene: 'depart', pose: { no: '4', ouvre: 84, n: 0 }, apres: { no: '4', n: 0 }, effet: { loin: [[180, 166, 92, 92]], geste: ['marches', 54, 150] }, titre: 'À l’hôtel, au 4e étage, l’alarme incendie sonne. Par où sors-tu ?', regle: 'Pendant un incendie, un ascenseur peut devenir un piège, et la fumée va très vite.', choix: [
        ['Par l’ascenseur, c’est plus rapide', 'danger', 'Danger : il peut se bloquer.', 'Entre deux étages, dans la fumée.'],
        ['Par l’escalier', 'ok', 'À pied, et la porte fermée derrière toi.', '<b>De la fumée dans l’escalier, même un peu ? On n’y va pas :</b> on rentre, on ferme, on bouche le bas de la porte avec un linge mouillé, on se montre à la fenêtre, 18 ou 112.'],
        ['J’attends de voir des flammes', 'danger', 'Danger : la fumée arrive avant.', 'Et c’est elle qui tue le plus, pas les flammes.']] }]
  }
});
