// Quartier 8, « L'ascensoriste » : un premier métier. En relecture : aucun professionnel ne l'a encore relu.
// Une journée avec Nadia : elle fait les gestes, l'apprenant comprend. Ordre : le contrepoids, le frein, le parachute, l'arrêt au palier, puis l'appel.
const ASCENSORISTE = ['contrepoids', 'treuil', 'parachute', 'palier', 'appel'];
const virgule = (x, n = 1) => x.toFixed(n).replace('.', ',');
const montre = (r, sel, oui) => r.querySelectorAll(sel).forEach(e => { e.style.display = oui ? '' : 'none'; });
const NADIA = '#FFB020';
const rayons = r => [0, 60, 120].map(a => `<path d="M${-r} 0H${r}" stroke="#1B2030" stroke-width="5" transform="rotate(${a})"/>`).join('');

SCENES.tour = { h: 250, svg: svg(`${FOND}${etoiles}${sol(222, '#1B2030')}<path d="M-900 222H1260" stroke="#465069" stroke-width="4"/>
<rect x="84" y="50" width="180" height="172" fill="#39445F"/><path d="M120 8H232V50H120Z" fill="#465372"/><path d="M78 50H270M114 8H238" stroke="#5C667E" stroke-width="7" stroke-linecap="round"/><rect x="138" y="50" width="84" height="172" fill="#12151F"/>${[92, 134].map(y => `<path d="M84 ${y}H138M222 ${y}H264" stroke="#5C667E" stroke-width="4"/><rect x="98" y="${y - 28}" width="18" height="16" rx="2" fill="#12151F"/><rect x="236" y="${y - 28}" width="18" height="16" rx="2" fill="#12151F"/>`).join('')}<path d="M84 178H138M222 178H264" stroke="#5C667E" stroke-width="4"/><rect x="236" y="150" width="18" height="16" rx="2" fill="#12151F"/><rect x="236" y="192" width="18" height="16" rx="2" fill="#12151F"/>
<path d="M168 30V136M200 30V84" stroke="#8C95AB" stroke-width="3"/>
<g id="m-treuil"><circle class="halo" cx="184" cy="30" r="56" fill="url(#g-halo)"/><g transform="translate(184 30)"><g class="rr" style="transform-box:fill-box;transform-origin:center"><circle r="15" fill="#5C667E" stroke="#8C95AB" stroke-width="4"/>${rayons(12)}</g></g><g class="lum"><path d="M171 16A19 19 0 0 0 171 44M197 16A19 19 0 0 1 197 44" fill="none" stroke="#FF8F6B" stroke-width="7" stroke-linecap="round"/></g></g>
<g id="m-contrepoids"><circle class="halo" cx="202" cy="108" r="46" fill="url(#g-halo)"/><rect x="192" y="84" width="20" height="46" rx="2" fill="#5C667E"/><path d="M192 93H212M192 102H212M192 111H212M192 120H212" stroke="#39445F" stroke-width="2"/><g class="lum"><rect x="192" y="84" width="20" height="46" rx="2" fill="#FFD277"/><path d="M192 93H212M192 102H212M192 111H212M192 120H212" stroke="#8A5A00" stroke-width="2"/></g></g>
<rect x="150" y="136" width="36" height="42" rx="2" fill="#8C95AB"/><rect x="154" y="141" width="28" height="35" fill="#FFE3A8"/>${gens(168, 176, '#5FA8D3', .72)}
<g id="m-parachute"><circle class="halo" cx="168" cy="166" r="50" fill="url(#g-halo)"/><path d="M145 50V222M191 134V222" stroke="#5C667E" stroke-width="3"/><g class="lum"><path d="M145 50V222M191 134V222" stroke="#FFE3A8" stroke-width="3"/><path d="M141 172h8v12h-8ZM187 172h8v12h-8Z" fill="#FF6B61"/></g></g>
<g id="m-palier"><circle class="halo" cx="110" cy="158" r="46" fill="url(#g-halo)"/><path d="M84 138H138V176H84Z" fill="#2B344D"/><path class="lum" d="M84 138H138V176H84Z" fill="#FFD277"/>${gens(110, 176, '#8FD6C1', .76)}</g>
<g id="m-appel"><circle class="halo" cx="312" cy="196" r="60" fill="url(#g-halo)"/><path d="M276 212V178Q276 172 282 172H318Q322 172 326 178L336 192L346 196V212Z" fill="#8C95AB"/><path d="M314 178H320L329 192H314Z" fill="#12151F"/><circle cx="292" cy="213" r="8" fill="#12151F" stroke="#5C667E" stroke-width="3"/><circle cx="332" cy="213" r="8" fill="#12151F" stroke="#5C667E" stroke-width="3"/><g class="lum"><path d="M276 212V178Q276 172 282 172H318Q322 172 326 178L336 192L346 196V212Z" fill="#FFB020"/><path d="M314 178H320L329 192H314Z" fill="#FFF3D6"/><circle cx="292" cy="213" r="8" fill="#12151F" stroke="#C6CCDA" stroke-width="3"/><circle cx="332" cy="213" r="8" fill="#12151F" stroke="#C6CCDA" stroke-width="3"/><path d="M344 203L378 212H346Z" fill="#FFE3A8" opacity=".7"/><path d="M291 182v18M286 187l5-6 5 6M286 195l5 6 5-6" fill="none" stroke="#14171F" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></g></g>`, 250), poser: heros(ASCENSORISTE) };

/* ---------- 1. Le contrepoids ---------- */
// Un bloc = 100 kilos. La cabine vide en pèse 8 ; une personne, 75 kilos. Le moteur ne tire que la différence, et 3 blocs au plus.
const VIDE = 8, FORCE = 3, VOYAGES = [0, 4, 8], coteCabine = n => VIDE + n * .75, ecartPoids = (n, c) => coteCabine(n) - c;
const voyageRate = c => VOYAGES.findIndex(n => Math.abs(ecartPoids(n, c)) > FORCE); // -1 : les trois trajets passent
SCENES.gaine = { svg: svg(`${MUR}<rect x="98" y="-300" width="168" height="1200" fill="#12151F"/><path d="M98-300V900M266-300V900" stroke="#465372" stroke-width="7"/>
<path class="cg" stroke="#C6CCDA" stroke-width="5"/><path class="cd" stroke="#C6CCDA" stroke-width="5"/><g transform="translate(182 44)"><g class="rot"><circle r="34" fill="#5C667E" stroke="#8C95AB" stroke-width="6"/>${rayons(28)}</g><circle r="10" fill="#FFB020"/></g>
<g class="cab"><rect x="106" width="84" height="76" rx="4" fill="#8C95AB"/><rect x="112" y="6" width="72" height="66" fill="#FFE3A8"/>${[[121, 72], [139, 72], [157, 72], [175, 72], [130, 66], [148, 66], [166, 66], [180, 64]].reverse().map(([x, y], i) => `<g class="g${7 - i}">${gens(x, y, ['#5FA8D3', '#FF8F6B', '#8FD6C1', '#8F7FB5'][i % 4], .86)}</g>`).join('')}</g>
<g class="cp"><path d="M216-10V2" stroke="#C6CCDA" stroke-width="5"/><path d="M196 0H236" stroke="#C6CCDA" stroke-width="5" stroke-linecap="round"/>${Array.from({ length: 16 }, (_, i) => `<rect class="b${i}" x="198" y="${3 + i * 7}" width="36" height="6" rx="1" fill="#FFB020"/>`).join('')}</g>
<g class="voile2"><rect x="194" y="84" width="68" height="190" rx="8" fill="#2B344D"/><text x="228" y="196" text-anchor="middle" style="font:700 48px Space Grotesk,sans-serif;fill:#FFB020">?</text></g>
<g class="mes"><text class="t" x="48" y="44" text-anchor="middle">Le moteur</text><text class="t" x="48" y="60" text-anchor="middle">tire</text><rect x="30" y="72" width="36" height="164" rx="8" fill="#12151F"/><rect class="eff" x="30" width="36" rx="8"/><path d="M24 175H72" stroke="#fff" stroke-width="3"/><text class="t" x="82" y="180" text-anchor="middle">3</text><text class="t nef" x="48" y="256" text-anchor="middle"></text>
<text class="t" x="314" y="96" text-anchor="middle">Côté cabine</text><text class="n1" x="314" y="122" text-anchor="middle" style="font:700 22px Space Grotesk,sans-serif;fill:#FFE3A8"></text><text class="t" x="314" y="176" text-anchor="middle">Contrepoids</text><text class="n2" x="314" y="202" text-anchor="middle" style="font:700 22px Space Grotesk,sans-serif;fill:#FFB020"></text></g>`),
  poser(r, { n = 0, c = 11, p = 0, e = null, voile, muet }) { // p : 0 en bas, 1 en haut ; e : blocs que le moteur tire
    const y = 190 - p * 60, yc = 98 + p * 60; r.querySelector('.cab').style.transform = `translateY(${y}px)`; r.querySelector('.cp').style.transform = `translateY(${yc}px)`; r.querySelector('.cg').setAttribute('d', `M148 44V${y}`); r.querySelector('.cd').setAttribute('d', `M216 44V${yc - 8}`); r.querySelector('.rot').style.transform = `rotate(${p * 100}deg)`;
    for (let i = 0; i < 8; i++) montre(r, '.g' + i, i < n); for (let i = 0; i < 16; i++) montre(r, '.b' + i, i < c); montre(r, '.voile2', voile); montre(r, '.mes', !muet && !voile); montre(r, '.cp,.cd', c > 0 && !voile);
    const k = Math.min(8, Math.abs(e ?? 0)), f = r.querySelector('.eff'); f.setAttribute('height', k * 20.500); f.setAttribute('y', 236 - k * 20.500); f.style.fill = k > FORCE ? '#FF6B61' : '#34C76F'; r.querySelector('.nef').textContent = e === null ? '' : pl(Math.abs(e), 'bloc');
    r.querySelector('.n1').textContent = coteCabine(n); r.querySelector('.n2').textContent = c;
  } };
JEUX.peser = c => {
  let poids = 0, rates = 0; const QUI = ['Cabine vide', 'Quatre personnes', 'Cabine pleine'];
  const regler = () => {
    c.titrer('Choisis le contrepoids.', `Un bloc pèse 100 kilos. La cabine vide en pèse 8. Ce moteur ne tire que 3 blocs.${rates > 1 ? ' Indice : pleine, elle en pèse 14.' : ''}`); c.dire();
    c.corps2(`<label class="regle" for="blocs">Contrepoids : <span id="nbl"></span></label><input type="range" id="blocs" min="0" max="16" step="1" value="${poids}"><button class="btn clair" id="lancer">Essayer vide, à moitié, pleine</button>`);
    const e = $('#blocs'), maj = () => { poids = +e.value; e.setAttribute('aria-valuetext', pl(poids, 'bloc')); $('#nbl').textContent = pl(poids, 'bloc'); c.poser({ c: poids }); }; e.oninput = maj; maj(); $('#lancer').onclick = () => { son('clic'); rouler(0); };
  };
  const rouler = i => {
    c.corps2(''); c.dire(); const n = VOYAGES[i], e = ecartPoids(n, poids), cale = Math.abs(e) > FORCE, bas = i % 2; let t = 0; c.titrer(`${QUI[i]}.`, `Côté cabine, ${coteCabine(n)} blocs. En face, ${poids}.`); if (!cale) son('moteur');
    const stop = boucler(dt => {
      t = Math.min(1, t + dt * (REDUIT ? 9 : .62)); const x = cale ? .06 * Math.sin(t * 30) * (1 - t) + .06 : t * t * (3 - 2 * t); c.poser({ n, c: poids, p: bas ? 1 - x : x, e }); if (t < 1) return; stop();
      if (cale) { rates++; son('faux'); return c.dire('non', 'C’est trop pour ce moteur.', e > 0 ? `${QUI[i]}, le côté cabine est plus lourd de ${e} blocs. Il ne peut en tirer, ou en retenir, que ${FORCE}.` : `${QUI[i]}, c’est le contrepoids qui est plus lourd, de ${-e} blocs. Il ne peut en tirer, ou en retenir, que ${FORCE}.`, ['Changer le contrepoids', () => { son('clic'); regler(); }], true); }
      if (i < 2) return rouler(i + 1);
      lueur(); son('fete'); c.titrer('Les trois trajets passent.', 'Vide, à moitié pleine, pleine.'); c.fini('juste', 'Onze blocs, pile au milieu.', 'Huit pour la cabine, et trois pour la moitié des passagers. Vide ou pleine, le moteur ne tire jamais plus de trois blocs.');
    });
  };
  regler();
};

/* ---------- 2. Le frein ---------- */
// A : le courant serre les mâchoires. B : un ressort les serre, et le courant les ouvre. La cabine est vide : sans frein, le contrepoids la tire vers le haut.
const departTreuil = f => ({ f, p: 0, v: 0, ang: 0, courant: 1 });
function pasTreuil(e, dt) { // rend 'arrive' (avec du courant), 'tient' ou 'choc'
  if (e.courant) e.v = Math.min(.17, e.v + dt * .25); else if (e.f === 'B') e.v = Math.max(0, e.v - dt * .7); else e.v += dt * .34;
  e.p = Math.min(1, e.p + e.v * dt); e.ang += e.v * dt * 900;
  return e.p >= 1 ? (e.courant ? 'arrive' : 'choc') : !e.courant && e.v === 0 ? 'tient' : null;
}
const ressort = x => `<path d="M${x} 150l4-10 6 20 6-20 6 20 6-20 4 10" fill="none" stroke="#8FD6C1" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>`, bobinette = x => [0, 1, 2, 3].map(i => `<path d="M${x + i * 8} 134q7 16 0 32" fill="none" stroke="#D79A6A" stroke-width="5" stroke-linecap="round"/>`).join('');
SCENES.treuil = { svg: svg(`${MUR}<path d="M268 52L150 98M284 52L146 212" stroke="#465372" stroke-width="2.5" stroke-dasharray="5 6"/>
<path d="M8 118V182M216 118V182" stroke="#8C95AB" stroke-width="7" stroke-linecap="round"/><g class="rot"><circle cx="112" cy="150" r="52" fill="#5C667E" stroke="#8C95AB" stroke-width="7"/><g transform="translate(112 150)">${rayons(46)}</g></g><circle cx="112" cy="150" r="13" fill="#FFB020"/>
<g class="mg bouge2"><path d="M67 105A63 63 0 0 0 67 195" fill="none" stroke="#FF8F6B" stroke-width="15" stroke-linecap="round"/><path d="M46 150H40" stroke="#FF8F6B" stroke-width="12"/></g><g class="md bouge2"><path d="M157 105A63 63 0 0 1 157 195" fill="none" stroke="#FF8F6B" stroke-width="15" stroke-linecap="round"/><path d="M178 150H184" stroke="#FF8F6B" stroke-width="12"/></g>
<g class="moB">${ressort(9)}${ressort(183)}<path d="M92 78H132" stroke="#D79A6A" stroke-width="20" stroke-linecap="round"/><path d="M92 70v16M102 70v16M112 70v16M122 70v16M132 70v16" stroke="#7A4A22" stroke-width="2.5"/><path class="fil" d="M84 78H64V54"/><path class="flux" d="M84 78H64V54"/></g>
<g class="moA">${bobinette(10)}${bobinette(188)}<path class="fil" d="M22 128V96H64V54M200 128V96H64"/><path class="flux" d="M22 128V96H64V54M200 128V96H64"/></g>
<g class="lampe2"><rect x="8" y="16" width="196" height="38" rx="10" fill="#12151F"/><circle class="tem" cx="28" cy="35" r="8"/><text class="t dit2" x="44" y="40"></text></g><text class="t nomf" x="112" y="246" text-anchor="middle"></text><text class="t nomg" x="112" y="264" text-anchor="middle" style="fill:#C6CCDA"></text>
<g class="voile2"><circle cx="112" cy="150" r="84" fill="#2B344D"/><text x="112" y="168" text-anchor="middle" style="font:700 52px Space Grotesk,sans-serif;fill:#FFB020">?</text></g>
<rect x="238" y="16" width="108" height="270" rx="4" fill="#12151F" stroke="#465372" stroke-width="6"/>${[1, 2, 3, 4, 5].map(i => `<path d="M238 ${286 - i * 45}h12" stroke="#5C667E" stroke-width="4"/>`).join('')}<path class="cg" stroke="#C6CCDA" stroke-width="3"/><path class="cd" stroke="#C6CCDA" stroke-width="3"/><circle cx="293" cy="38" r="19" fill="#5C667E" stroke="#8C95AB" stroke-width="4"/><g class="cab"><rect x="254" width="40" height="42" rx="3" fill="#8C95AB"/><rect x="258" y="4" width="32" height="35" fill="#FFE3A8"/></g><rect class="cp" x="302" width="20" height="54" rx="2" fill="#FFB020"/>
<g class="choc2"><path d="M246 66l-10-8M262 58l-4-12M300 62l10-10" stroke="#FF6B61" stroke-width="5" stroke-linecap="round"/></g>`),
  poser(r, { f = 'B', courant = 1, serre, ang = 0, p = 0, choc, voile, nu }) { // serre : les mâchoires touchent la roue ; nu : sans dire ce qui les serre
    montre(r, '.moA', f === 'A' && !voile && !nu); montre(r, '.moB', f === 'B' && !voile && !nu); montre(r, '.voile2', voile); montre(r, '.choc2', choc); montre(r, '.nomf,.nomg', !voile && !nu); r.querySelectorAll('.moA .flux,.moB .flux').forEach(x => { x.style.opacity = f === 'A' ? +(courant && serre) : +(courant && !serre); });
    r.querySelector('.mg').style.transform = `translateX(${serre ? 0 : -9}px)`; r.querySelector('.md').style.transform = `translateX(${serre ? 0 : 9}px)`; r.querySelector('.rot').style.transform = `rotate(${ang}deg)`; r.querySelector('.rot').style.transformOrigin = '112px 150px';
    r.querySelector('.tem').style.fill = courant ? '#34C76F' : '#FF6B61'; r.querySelector('.dit2').textContent = courant ? 'Il y a du courant' : 'Courant coupé'; r.querySelector('.nomf').textContent = `Frein ${f}`; r.querySelector('.nomg').textContent = serre ? 'Serré' : 'Ouvert';
    const y = 238 - p * 176, yc = 72 + p * 150; r.querySelector('.cab').style.transform = `translateY(${y}px)`; r.querySelector('.cp').setAttribute('y', yc); r.querySelector('.cg').setAttribute('d', `M274 38V${y}`); r.querySelector('.cd').setAttribute('d', `M312 38V${yc}`);
  } };
JEUX.freiner = c => {
  const vus = new Set(); let f = null, stop = null;
  const choisir2 = () => {
    c.titrer('Quel frein poses-tu ?', 'Essai à vide : personne dans la cabine.'); c.dire(); c.poser({ f: 'B', courant: 1, serre: 0, voile: 1 });
    c.corps2('<div class="deux nuit"><button class="rep" data-f="A">A : le courant le serre</button><button class="rep" data-f="B">B : un ressort le serre, le courant l’ouvre</button></div>');
    c.panneau.querySelectorAll('[data-f]').forEach(b => { b.onclick = () => { f = b.dataset.f; son('clic'); pret(); }; });
  };
  const pret = plus => { c.titrer(`Essaie le frein ${f}.`, plus ?? 'Fais monter la cabine vide, puis coupe le courant en route.'); c.dire(); c.poser({ f, serre: 1 }); c.corps2('<button class="btn clair" id="lancer">Faire monter la cabine</button>'); $('#lancer').onclick = () => { son('moteur'); monter(); }; };
  const monter = () => {
    const e = departTreuil(f); c.corps2('<button class="btn clair" id="coupure">Couper le courant</button>'); $('#coupure').onclick = () => { if (e.p < .06) return; e.courant = 0; son('coupe'); c.corps2(''); }; $('#coupure').focus({ preventScroll: true });
    stop?.(); stop = boucler(dt => {
      const x = pasTreuil(e, dt); c.poser({ ...e, serre: !e.courant && f === 'B', choc: x === 'choc' }); if (!x) return; stop();
      if (x === 'arrive') return pret('Avec du courant, tout va bien. Coupe-le pendant qu’elle monte.');
      vus.add(f); const bon = x === 'tient'; if (bon) son('juste'); else { son('danger'); vibrer([60, 40, 120]); }
      const t = bon ? ['juste', 'Elle s’arrête net.', 'Sans courant, plus rien n’ouvre le frein. Le ressort le serre, tout seul.'] : ['montre', 'Elle s’échappe vers le haut !', 'Le contrepoids l’emporte. Et sans courant, plus rien ne serre ce frein.'];
      if (vus.size < 2) return c.dire(...t, [bon ? 'Et avec l’autre frein ?' : 'Essayer l’autre frein', () => { son('clic'); f = bon ? 'A' : 'B'; pret(); }], true);
      lueur(); son('fete'); c.fini('juste', 'Le frein B, sans hésiter.', bon ? 'Sans courant, le ressort le serre, tout seul. Une panne de courant ne peut plus lui faire lâcher la cabine.' : 'Avec le A, une simple coupure, et la cabine s’échappe. Avec le B, le ressort serre dès que le courant manque.');
    });
  };
  choisir2();
};
// Plus de courant : ces objets tombent-ils du bon côté ?
SCENES.secours = { svg: svg(`${FOND}${etoiles}<g class="q-barriere">${sol(230, '#39445F')}<path d="M-900 262H1260" stroke="#E9ECF3" stroke-width="5" stroke-dasharray="34 26"/><path d="M70 230V120" stroke="#8C95AB" stroke-width="12"/><circle cx="70" cy="108" r="15" fill="#12151F"/><circle cx="70" cy="108" r="9" fill="#FF6B61"/><path d="M44 180H330" stroke="#E9ECF3" stroke-width="13" stroke-linecap="round"/><path d="M100 180H330" stroke="#E0342F" stroke-width="13" stroke-dasharray="26 26"/><rect x="38" y="164" width="34" height="32" rx="5" fill="#5C667E"/></g>
<g class="q-porte"><rect x="-900" y="-300" width="2160" height="1200" fill="#4B4458"/>${sol(256, '#39445F')}<rect x="110" y="46" width="140" height="210" fill="#12151F"/><path d="M180 240q-34-34-8-70 4 18 14 20 2-34 24-52-4 26 14 46t-10 56Z" fill="#FF8F6B"/><path d="M190 240q-14-16 2-34 12 14 10 34Z" fill="#FFD277"/><path class="gros" d="M110 46L196 74V280L110 256Z" fill="#8C95AB" stroke="#C6CCDA" stroke-width="4"/><circle cx="182" cy="176" r="6" fill="#12151F"/><path d="M250 46H110V256H250Z" fill="none" stroke="#C6CCDA" stroke-width="8"/></g>
<g class="q-sortie"><rect x="-900" y="-300" width="2160" height="1200" fill="#12151F"/><circle cx="180" cy="150" r="160" fill="#34C76F" opacity=".16"/><rect x="70" y="96" width="220" height="108" rx="10" fill="#1F9A54"/><path d="M196 126H262M262 126l-18-15M262 126l-18 15" transform="translate(0 24)" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/><g fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"><circle cx="138" cy="118" r="5" fill="#fff"/><path d="M134 136L126 160L142 172L136 190M126 160L112 180M134 138L152 150M134 138L116 146"/></g></g>
<g class="q-drone">${sol(250, '#2C5A4A')}<g transform="translate(180 120)"><rect x="-26" y="-12" width="52" height="26" rx="10" fill="#8C95AB"/><path d="M-26-4L-70-14M26-4L70-14M-26 6L-60 18M26 6L60 18" stroke="#8C95AB" stroke-width="7"/><path d="M-96-20H-44M44-20H96" stroke="#E9ECF3" stroke-width="5" stroke-linecap="round"/><circle cx="0" cy="8" r="6" fill="#FF6B61"/></g><path d="M150 158V188M180 164V204M210 158V188" stroke="#C6CCDA" stroke-width="4" stroke-linecap="round" stroke-dasharray="8 9"/></g>`),
  poser(r, { quoi }) { for (const q of ['barriere', 'porte', 'sortie', 'drone']) montre(r, '.q-' + q, q === quoi); } };
JEUX.bonCote = c => paquet(c, { non: 'Mauvais côté', oui: 'Bon côté', vu() {}, cartes: [
  { texte: 'La barrière du passage à niveau descend toute seule.', oui: true, pourquoi: 'Son propre poids la fait descendre. Les voitures s’arrêtent : c’est ce qu’on veut.', vignette: ['secours', { quoi: 'barriere' }] },
  { texte: 'La grue à aimant lâche la voiture.', oui: false, pourquoi: 'Sans courant, plus d’aimant. C’est pour ça que personne ne passe jamais dessous.', vignette: ['grue', { x: 292, tient: 1, on: 1 }] },
  { texte: 'La porte coupe-feu, retenue par un aimant, se referme.', oui: true, pourquoi: 'Un ressort la pousse. La fumée et le feu restent derrière.', vignette: ['secours', { quoi: 'porte' }] },
  { texte: 'Le panneau vert « sortie » reste allumé.', oui: true, pourquoi: 'Il garde une petite batterie, qui prend le relais.', vignette: ['secours', { quoi: 'sortie' }] },
  { texte: 'Le drone, batterie vide, tombe.', oui: false, pourquoi: 'Rien ne le retient en l’air. On ne le fait jamais voler au-dessus des gens.', vignette: ['secours', { quoi: 'drone' }] }],
verdict: (bon, k) => [bon ? 'juste' : 'non', k.oui ? 'Ça tombe du bon côté.' : 'Ça tombe du mauvais côté.'], fin: (g, v, t) => c.fini(g, v, t) });
// La cabine arrêtée entre deux étages, vue de côté. ouverte : le palier descend, on voit le passage, et le vide sous la cabine. cles : au palier, avec la fente.
SCENES.coince = { svg: svg(`${MUR}<rect x="112" y="-300" width="1200" height="1200" fill="#12151F"/><path d="M344-300V900" stroke="#465372" stroke-width="9"/><g class="paliers"><path d="M-900 178H118V196H-900ZM-900 46H118V64H-900ZM-900 292H118V310H-900ZM-900-86H118V-68H-900Z" fill="#8C95AB"/><path d="M106-68H118V-38H106ZM106 64H118V94H106ZM106 196H118V222H106Z" fill="#5C667E"/><path d="M106-38H116V46H106ZM106 222H116V292H106Z" fill="#C6CCDA"/><rect class="pfermee" x="106" y="94" width="10" height="84" fill="#C6CCDA"/><g class="dehors2">${gens(56, 178, '#8FD6C1', 1.75)}</g></g>
<path d="M176-300V96M186-300V96M196-300V96" stroke="#C6CCDA" stroke-width="4"/><path d="M296-300V140" stroke="#C6CCDA" stroke-width="4"/><g><rect x="276" y="136" width="40" height="112" rx="3" fill="#FFB020"/>${[0, 1, 2, 3, 4, 5].map(i => `<path d="M276 ${152 + i * 16}H316" stroke="#8A5A00" stroke-width="2.5"/>`).join('')}</g>
<rect x="126" y="92" width="122" height="142" rx="4" fill="#8C95AB"/><rect x="126" y="102" width="114" height="124" fill="#FFE3A8"/><path class="sombre2" d="M126 102H240V226H126Z" fill="#2B344D" opacity=".62"/><g class="trappe2"><rect x="168" y="88" width="38" height="16" fill="#12151F"/><path d="M168 92L142 70" stroke="#FFB020" stroke-width="7" stroke-linecap="round"/></g>
<g class="passager">${gens(188, 226, '#5FA8D3', 1.95)}</g><g class="autre">${gens(222, 226, '#FF8F6B', 1.85)}</g><g class="ami"><path d="M212 186L200 112" stroke="#FF8F6B" stroke-width="8" stroke-linecap="round"/></g><g class="cloche"><circle cx="232" cy="152" r="9" fill="#FFB020" stroke="#14171F" stroke-width="2"/><path d="M254 142q8 10 0 20M264 134q13 18 0 36" fill="none" stroke="#FFB020" stroke-width="4" stroke-linecap="round"/></g>
<g class="bulle2"><path d="M20 72H96Q104 72 104 80V96Q104 104 96 104H76L66 116L62 104H20Q12 104 12 96V80Q12 72 20 72Z" fill="#E9ECF3"/><path d="M28 84H88M28 93H68" stroke="#14171F" stroke-width="4" stroke-linecap="round"/></g>
<g class="cles"><path d="M122 178V208" stroke="#FFB020" stroke-width="2" stroke-dasharray="3 5"/><circle cx="122" cy="218" r="7" fill="none" stroke="#FFB020" stroke-width="4"/><path d="M122 225V246M122 238H129M122 245H128" fill="none" stroke="#FFB020" stroke-width="4" stroke-linecap="round"/></g>
<g class="nadia"><rect x="14" y="8" width="84" height="32" rx="10" fill="#12151F" stroke="#FFB020" stroke-width="3"/><path d="M28 18q-2 12 12 16l4-5-6-4-3 2q-3-3-3-6l3-2-3-5Z" fill="#FFB020"/><text class="t" x="50" y="29">Nadia</text></g>`),
  poser(r, { ouverte, trappe, alarme, dehors, parle, sombre, nadia, cles, deux }) { montre(r, '.pfermee', !ouverte && !cles); montre(r, '.cles', cles); montre(r, '.passager', !cles); r.querySelector('.paliers').style.transform = `translateY(${ouverte ? 92 : cles ? 48 : 0}px)`; montre(r, '.trappe2,.ami', trappe); montre(r, '.autre', trappe || ouverte || deux); montre(r, '.cloche', alarme); montre(r, '.dehors2', dehors); montre(r, '.bulle2', parle); montre(r, '.sombre2', sombre); montre(r, '.nadia', nadia); } };

/* ---------- 3. Le parachute ---------- */
SCENES.otis = { svg: svg(`${FOND}<path d="M-900 262Q-200 200 180 230T1260 210V900H-900Z" fill="#1B2030"/><path d="M96 300V34H264V300" fill="none" stroke="#7A5530" stroke-width="13" stroke-linejoin="round"/>${[96, 264].map(x => Array.from({ length: 17 }, (_, i) => `<path d="M${x + (x < 180 ? 7 : -7)} ${52 + i * 14}l${x < 180 ? 8 : -8} 5l${x < 180 ? -8 : 8} 5Z" fill="#8C95AB"/>`).join('')).join('')}
<g class="hache"><path d="M206 18L238-8" stroke="#D0A878" stroke-width="6" stroke-linecap="round"/><path d="M196 12Q190 24 200 32L212 20Z" fill="#E9ECF3"/></g>${gens(246, 28, '#C4566A', .62)}
<path class="corde" stroke="#D0A878" stroke-width="7"/><path class="bout2" d="M180 92q-14 8-2 18" fill="none" stroke="#D0A878" stroke-width="7" stroke-linecap="round"/>
<g class="plateforme"><path d="M112 190L180 108L248 190" fill="none" stroke="#C6CCDA" stroke-width="6"/><path class="lame3" d="M150 112Q180 96 210 112" fill="none" stroke="#FFB020" stroke-width="7" stroke-linecap="round"/><rect x="106" y="188" width="148" height="15" rx="3" fill="#D0A878"/><g class="crocs"><path d="M112 184L104 176M248 184L256 176" stroke="#FF6B61" stroke-width="10" stroke-linecap="round"/></g>${gens(180, 188, '#14171F', 1.7)}<path d="M180 122m-14 0h28M170 122V104H190V122Z" fill="#14171F" stroke="#14171F" stroke-width="5" stroke-linejoin="round"/><rect x="214" y="158" width="24" height="30" rx="5" fill="#8A5A4A"/><path d="M214 166H238M214 180H238" stroke="#54483C" stroke-width="3"/></g>
${[[18, 1.5], [52, 1.7], [88, 1.5], [128, 1.6], [168, 1.5], [206, 1.7], [246, 1.5], [288, 1.6], [326, 1.5], [352, 1.7]].map(([x, k], i) => gens(x, 316, ['#2B344D', '#39445F'][i % 2], k)).join('')}`),
  poser(r, { coupe }) { r.querySelector('.plateforme').style.transform = `translateY(${coupe ? 14 : 0}px)`; montre(r, '.crocs', coupe); r.querySelector('.corde').setAttribute('d', coupe ? 'M180 34V52' : 'M180 34V108'); montre(r, '.bout2', coupe); r.querySelector('.lame3').setAttribute('d', coupe ? 'M136 122H224' : 'M150 112Q180 96 210 112'); } };
// Vitesse normale : 1 mètre par seconde. Le limiteur ne doit serrer ni pour rien (au plus tôt 15 % au-dessus), ni trop tard (1,5 m/s).
const NORMALE = 1, verdictLimiteur = s => s < 1.15 ? 'tot' : s > 1.5 ? 'tard' : 'bon';
SCENES.chute = { svg: svg(`${MUR}<rect x="64" y="-300" width="280" height="1200" fill="#12151F"/><path d="M64-300V900M344-300V900" stroke="#465372" stroke-width="7"/><g class="reperes">${Array.from({ length: 14 }, (_, i) => `<path d="M100 ${-240 + i * 60}H232" stroke="#232A3D" stroke-width="16"/>`).join('')}</g>
<path d="M92-300V900M240-300V900" stroke="#C6CCDA" stroke-width="8"/>${[0, 1, 2, 3, 4].map(i => `<path class="k${i}" d="M${134 + i * 16}-300V98" stroke="#E9ECF3" stroke-width="5"/><path class="r${i}" d="M${134 + i * 16} 98v-9q-6-7 2-15" fill="none" stroke="#E9ECF3" stroke-width="5" stroke-linecap="round"/>`).join('')}
<path d="M276 44V256M312 44V256" stroke="#8FD6C1" stroke-width="4"/><circle cx="294" cy="258" r="18" fill="#39445F" stroke="#8FD6C1" stroke-width="4"/><g transform="translate(294 44)"><circle class="gouv" r="24" fill="#39445F" stroke="#8FD6C1" stroke-width="5"/><g class="gir">${rayons(17).replaceAll('#1B2030', '#8FD6C1')}</g></g><path class="bloque" d="M322 28l12-9M326 44h14M322 60l12 9" stroke="#FF6B61" stroke-width="5" stroke-linecap="round"/>
<g class="cab"><path d="M224 172H276" stroke="#8FD6C1" stroke-width="7" stroke-linecap="round"/><rect x="104" y="98" width="124" height="98" rx="5" fill="#8C95AB"/><rect x="112" y="106" width="108" height="84" fill="#FFE3A8"/><path d="M166 106V190" stroke="#D0A878" stroke-width="3"/><g class="mach">${[92, 240].map(x => `<rect class="mi" x="${x - 21}" y="184" width="16" height="26" rx="3" fill="#FF6B61"/><rect class="me" x="${x + 5}" y="184" width="16" height="26" rx="3" fill="#FF6B61"/>`).join('')}</g><g class="etinc"><path d="M80 178l-8-8M104 178l6-10M228 178l-6-10M252 178l8-8" stroke="#FFD277" stroke-width="4" stroke-linecap="round"/></g></g>
<g class="mes"><text class="t" x="31" y="96" text-anchor="middle">Vitesse</text><text class="vit" x="31" y="122" text-anchor="middle" style="font:700 22px Space Grotesk,sans-serif;fill:#FFE3A8"></text><text class="t" x="31" y="140" text-anchor="middle">m/s</text></g><g class="seu"><text class="t" x="31" y="190" text-anchor="middle">Serre à</text><text class="vse" x="31" y="216" text-anchor="middle" style="font:700 22px Space Grotesk,sans-serif;fill:#FF8F6B"></text><text class="t" x="31" y="234" text-anchor="middle">m/s</text></g>`),
  poser(r, { cables = 5, y = 0, mord, v = 0, seuil, defile = 0, muet }) { // defile : la gaine glisse derrière la cabine
    for (let i = 0; i < 5; i++) { const la = i >= 5 - cables; montre(r, '.k' + i, la); montre(r, '.r' + i, !la); } r.querySelector('.cab').style.transform = `translateY(${y}px)`; r.querySelector('.reperes').style.transform = `translateY(${-(defile % 60)}px)`; r.querySelector('.gir').style.transform = `rotate(${defile * 3}deg)`;
    r.querySelectorAll('.mi').forEach(e => { e.style.transform = `translateX(${mord ? 1 : -5}px)`; }); r.querySelectorAll('.me').forEach(e => { e.style.transform = `translateX(${mord ? -1 : 5}px)`; }); montre(r, '.etinc,.bloque', mord); r.querySelector('.gouv').style.stroke = mord ? '#FF6B61' : '#8FD6C1';
    montre(r, '.mes', !muet); r.querySelector('.vit').textContent = virgule(v); montre(r, '.seu', seuil); r.querySelector('.vse').textContent = seuil ? virgule(seuil) : '';
  } };
const chuter = (c, base, seuil, fini) => { // la vraie chute gagne 10 m/s par seconde ; ici, elle est ralentie dix fois pour qu'on la voie
  let v = base.v ?? 0, d = base.defile ?? 0; const stop = boucler(dt => { v = Math.min(seuil, v + dt * 1.1); d += v * dt * 90; const pris = v >= seuil; c.poser({ ...base, cables: 0, v: pris ? 0 : v, defile: d, mord: pris }); if (pris) { stop(); son('grille'); vibrer([60, 40, 60]); fini(); } }); };
JEUX.couperCables = c => {
  let n = 5; c.poser({ cables: 5 }); c.corps2('<button class="btn clair fixe" id="couper">Couper un câble</button>');
  $('#couper').onclick = () => {
    n--; son('coupe'); c.poser({ cables: n }); if (n) return c.dire('', n === 4 ? 'Rien ne bouge.' : n > 1 ? 'Toujours rien.' : 'Un seul câble, et elle tient.', n === 4 ? 'Il en reste quatre, et chacun est bien plus solide que nécessaire.' : n > 1 ? `Il en reste ${['', '', 'deux', 'trois'][n]}.` : 'Ils sont calculés pour ça. Coupe le dernier.');
    c.corps2(''); c.dire(); c.titrer('Plus aucun câble !', 'Donc plus de contrepoids : cette fois, elle tombe. Regarde de chaque côté.');
    chuter(c, {}, 1.4, () => { lueur(); c.fini('juste', 'Elle s’est arrêtée.', 'Au ralenti, ici. En vrai, elle parcourt quelques dizaines de centimètres. Quelque chose a mordu les rails, de chaque côté.'); });
  };
};
JEUX.limiter = c => {
  let s = 2.5;
  const regler = () => {
    c.titrer('Règle la petite roue.', 'La cabine descend d’habitude à 1 mètre par seconde. À partir de quelle vitesse faut-il serrer ?'); c.dire();
    c.corps2(`<label class="regle" for="seuil">Serrer à : <span id="ns"></span></label><input type="range" id="seuil" min="0.5" max="3" step="0.1" value="${s}"><button class="btn clair" id="lancer">Faire les deux essais</button>`);
    const e = $('#seuil'), maj = () => { s = +(+e.value).toFixed(1); const t = `${virgule(s)} mètres par seconde`; e.setAttribute('aria-valuetext', t); $('#ns').textContent = t; c.poser({ seuil: s }); }; e.oninput = maj; maj(); $('#lancer').onclick = () => { son('moteur'); normal(); };
  };
  const refaire = ['Changer le réglage', () => { son('clic'); regler(); }];
  const normal = () => {
    c.corps2(''); c.dire(); c.titrer('Premier essai : une descente normale.', 'Rien ne doit se passer.'); let t = 0, d = 0; const tot = verdictLimiteur(s) === 'tot', v1 = Math.min(s, NORMALE);
    const stop = boucler(dt => {
      t += dt; const v = Math.min(NORMALE, t * 1.4); d += v * dt * 90; const pris = tot && (v >= v1 && t > .9); c.poser({ v: pris ? 0 : v, defile: d, seuil: s, mord: pris });
      if (pris) { stop(); son('grille'); return c.dire('non', 'Elle a serré pour rien.', s > NORMALE ? 'Trop juste : une petite secousse a suffi. Les passagers attendent le dépannage.' : 'La cabine descendait normalement. Les passagers attendent le dépannage.', refaire, true); }
      if (t < 2.200) return; stop(); c.titrer('Deuxième essai : plus aucun câble.', 'La cabine est vide.'); son('coupe');
      chuter(c, { v: NORMALE, defile: d, seuil: s }, s, () => {
        if (verdictLimiteur(s) === 'tard') { son('faux'); return c.dire('non', 'Trop tard.', 'Elle a eu le temps de prendre de la vitesse. L’arrêt est brutal, et quelqu’un dedans pourrait être blessé.', refaire, true); }
        lueur(); son('fete'); c.fini('juste', 'Juste ce qu’il faut.', 'Un peu au-dessus de la vitesse normale : jamais pour rien, et jamais trop tard.');
      });
    });
  };
  regler();
};

/* ---------- 4. Au centimètre près ---------- */
// La cabine part de 9 mètres sous le palier. m : hauteur de son plancher par rapport au palier, en mètres (négatif : en dessous).
const LOIN_BAS = -9, RALENTIT = .5, TOLERE = 2; // mètres ; mètres par seconde, chaque seconde ; centimètres
const pasCabine = (e, manette, dt) => { const but = manette / 100, d = RALENTIT * dt; e.v = Math.abs(but - e.v) <= d ? but : e.v + Math.sign(but - e.v) * d; e.m += e.v * dt; e.t += dt; };
const manetteAuto = m => m >= -.002 ? 0 : 100 * Math.min(1, Math.sqrt(2 * RALENTIT * .8 * -m)); // filer, ralentir, se poser
const ecartCm = m => Math.round(m * 100), enMots = cm => Math.abs(cm) < 1 ? 'pile en face' : `${Math.abs(cm)} cm trop ${cm > 0 ? 'haut' : 'bas'}`;
SCENES.palier = { svg: svg(`${MUR}<rect x="16" y="14" width="46" height="272" rx="4" fill="#12151F" stroke="#465372" stroke-width="5"/>${[0, 1, 2, 3].map(i => `<path d="M16 ${264 - i * 72}H62" stroke="#5C667E" stroke-width="3"/>`).join('')}<path class="tic" d="M62 48H72" stroke="#FFB020" stroke-width="7"/><rect class="mini" x="23" width="32" height="26" rx="2" fill="#FFE3A8"/>
<g transform="translate(0 -42)"><clipPath id="c-pal"><rect x="84" y="-300" width="150" height="1200"/></clipPath><rect x="84" y="-300" width="150" height="1200" fill="#12151F"/><g clip-path="url(#c-pal)"><g class="cab"><rect x="84" y="-640" width="146" height="640" fill="#FFE3A8"/><path d="M84 0H230V20H84Z" fill="#8C95AB"/><path d="M84-640H230V-664H84Z" fill="#8C95AB"/><g class="dedans2">${[[104, -1], [124, -4], [146, -1], [168, -3], [190, -1], [114, 0], [158, 0], [208, -2]].map(([x, y], i) => `<g class="d${i}">${gens(x, y, ['#5FA8D3', '#FF8F6B', '#8F7FB5', '#8FD6C1'][i % 4], 1.9)}</g>`).join('')}</g></g></g>
<path d="M240 206H1260V900H240Z" fill="#8C95AB"/><path d="M240 206H1260" stroke="#E9ECF3" stroke-width="5"/><rect x="240" y="-300" width="1020" height="503" fill="#4B4458"/><path d="M237-300V203" stroke="#C6CCDA" stroke-width="5" stroke-dasharray="2 12"/>
<g class="fauteuil"><circle cx="300" cy="180" r="22" fill="none" stroke="#14171F" stroke-width="6"/><circle cx="266" cy="194" r="8" fill="none" stroke="#14171F" stroke-width="5"/><path d="M322 128V164H284L272 188" fill="none" stroke="#14171F" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/><path d="M306 160V130Q306 118 296 118T286 130V160Z" fill="#8FD6C1"/><path d="M294 160H272V184" fill="none" stroke="#8FD6C1" stroke-width="11" stroke-linejoin="round" stroke-linecap="round"/><circle cx="296" cy="102" r="13" fill="#D5DAE6"/></g><g class="debout">${gens(302, 204, '#C4566A', 2.1)}</g>
<g class="fleches"><path d="M212 206H252" stroke="#E0342F" stroke-width="4" stroke-dasharray="6 5"/></g></g><g class="mes"><rect x="78" y="8" width="162" height="34" rx="9" fill="#12151F"/><text class="t dist" x="159" y="30" text-anchor="middle" style="font-size:15px"></text></g>`),
  poser(r, { m = 0, texte, n = 0, z = 3, qui = 'fauteuil', repere, bas }) { // z : pixels par centimètre
    r.querySelector('.cab').style.transform = `translateY(${206 - Math.max(-900, Math.min(400, m * 100 * z))}px)`; r.querySelector('.mini').setAttribute('y', 22 - (bas ? LOIN_BAS : Math.min(.8, m)) * 24); r.querySelector('.tic').style.transform = `translateY(${bas ? 216 : 0}px)`; for (let i = 0; i < 8; i++) montre(r, '.d' + i, i < n);
    montre(r, '.fauteuil', qui === 'fauteuil'); montre(r, '.debout', qui === 'debout'); montre(r, '.mes', texte); r.querySelector('.dist').textContent = texte ?? ''; montre(r, '.fleches', repere);
  } };
const distance = m => { const cm = ecartCm(m); return cm < -99 ? `Encore ${virgule(-m)} m` : cm < 0 ? `Encore ${-cm} cm` : cm ? `${cm} cm trop haut` : 'Pile en face'; };
JEUX.conduire = c => {
  let rates = 0; const loin = () => rates ? LOIN_BAS / 2 : LOIN_BAS; // après un échec, on repart de plus près
  const pret = () => { c.titrer('Pose-la pile au palier.', 'Manette à fond, elle file. À zéro, elle s’arrête, mais pas tout de suite.'); c.dire(); c.poser({ m: loin(), texte: distance(loin()) }); c.corps2('<button class="btn clair fixe" id="lancer">Prendre la manette</button>'); $('#lancer').onclick = () => { son('clic'); rouler(); }; };
  const rouler = auto => {
    const e = { m: loin(), v: 0, t: 0 }; let u = 0; c.dire(); c.corps2(auto ? '' : '<label class="regle fixe" for="manette">Manette : <span id="nm">0</span></label><input type="range" id="manette" min="0" max="100" step="1" value="0"><button class="btn clair" id="ouvrir2">Ouvrir les portes</button>');
    const d = $('#manette'); if (d) { d.oninput = () => { u = +d.value; $('#nm').textContent = u; if ($('.pied').textContent) c.dire(); }; d.focus({ preventScroll: true }); }
    const stop = boucler(dt => {
      pasCabine(e, auto ? manetteAuto(e.m) : u, auto ? dt * 1.5 : dt); c.poser({ m: e.m, texte: distance(e.m), repere: e.m > -.6 });
      if (auto && e.v === 0 && e.m > -.02) { stop(); lueur(); son('fete'); return c.fini('juste', 'La machine l’a posée.', 'Elle file, elle ralentit, puis elle se pose. Elle refait ça des centaines de fois par jour, sans se lasser.'); }
      if (e.m > .6) { stop(); rate('Trop loin !', 'Elle a dépassé le palier. À pleine vitesse, il lui faut un mètre pour s’arrêter : ralentis bien avant.'); }
      else if (!auto && e.v === 0 && ecartCm(e.m) > TOLERE) { stop(); rate(`${ecartCm(e.m)} cm trop haut.`, 'Le fauteuil buterait contre la marche. Arrive plus doucement.'); }
    });
    const rate = (v, t) => { rates++; son('faux'); c.corps2(rates > 1 ? '<button class="btn clair" id="auto">Regarder la machine le faire</button>' : ''); if ($('#auto')) $('#auto').onclick = () => { son('clic'); rouler(true); }; c.dire('non', v, t, ['Recommencer', () => { son('clic'); pret(); }], true); };
    if (d) $('#ouvrir2').onclick = () => {
      const cm = ecartCm(e.m); if (e.v > 0 || u > 0) return c.dire('', 'Pas encore.', 'Elle bouge encore. Ramène la manette à zéro.');
      if (cm < -99) return c.dire('', 'Pas encore.', 'Le palier est plus haut.'); if (cm < -TOLERE) return c.dire('', `${-cm} cm trop bas.`, 'Les petites roues tomberaient dans la marche. Avance encore, tout doucement.');
      stop(); c.corps2(''); lueur(); son('fete'); c.fini('juste', cm ? `À ${Math.abs(cm)} cm près !` : 'Pile en face !', `En ${Math.round(e.t)} secondes, et le fauteuil passe. Autrefois, c’était un métier : le liftier. Aujourd’hui, la machine le fait seule, à chaque arrêt.`);
    };
  };
  pret();
};
const ETIRE = 1.5; // millimètres de plus à chaque personne, câbles déroulés jusqu'en bas
JEUX.charger = c => {
  let n = 0; const dit = k => k ? `${Math.floor(k)} mm plus bas` : 'Pile en face', pose = (k, t = dit(k)) => c.poser({ m: -k / 1000, n, z: 15, qui: 'debout', texte: t, repere: 1, bas: 1 }); pose(0); c.corps2('<button class="btn clair fixe" id="entrer">Faire entrer deux personnes</button>');
  $('#entrer').onclick = () => {
    n += 2; son('tic'); pose(n * ETIRE); if (n < 8) return c.dire('', n < 3 ? 'Elle descend un peu.' : 'Elle descend encore.', `${n} personnes, et le plancher baisse de ${n * ETIRE} millimètres.`);
    c.corps2(''); c.dire(); c.titrer('Un centimètre de trop.', 'Regarde bien : personne ne touche à rien.'); let k = 8 * ETIRE, t = 0; son('moteur');
    const stop = boucler(dt => { t += dt; if (t < .7) return; k = Math.max(0, k - dt * (REDUIT ? 99 : 9)); pose(k); if (k) return; stop(); lueur(); c.fini('juste', 'Elle s’est remise à niveau.', 'Un câble en acier s’étire, comme un élastique très dur. Un capteur l’a vu, et le moteur a rattrapé, très doucement. Portes ouvertes, seul ce petit rattrapage est permis.'); });
  };
};

/* ---------- 5. L'appel de 17 h 42 ---------- */
// Trois pannes, trois essais. Un frein fatigué laisse glisser dans le sens de la marche ; un repère déplacé trompe toujours au même étage ; un contact de porte coupe tout au passage.
const ESSAIS = [['Vide, du bas au 3e', 0, 3], ['Pleine, du 5e au 3e', 5, 3], ['Vide, du bas au 4e', 0, 4]], GLISSE = 6;
function essaiAsc(panne, k) { // rend l'étage atteint, et l'écart en centimètres
  const [, de, a] = ESSAIS[k];
  if (panne === 'porte' && Math.min(de, a) < 2 && Math.max(de, a) > 2) return { arret: 2.4, net: 1 };
  return { arret: a, cm: panne === 'frein' ? (k === 1 ? -GLISSE : GLISSE) : panne === 'repere' && a === 3 ? GLISSE : 0 };
}
const enBref = r => r.net ? 'arrêt net' : r.cm ? `${Math.abs(r.cm)} cm trop ${r.cm > 0 ? 'haut' : 'bas'}` : 'pile';
const CARNET = [
  { panne: 'porte', titre: '17 h 58. Nadia l’a fait sortir, machine coupée.', texte: 'Pourquoi ce blocage ? Fais les essais, avec des poids à bord.', verdict: 'Oui, la porte du 2e.', pourquoi: 'Au passage, la cabine la fait trembler. Son contact s’ouvre un instant, et la chaîne de sécurité coupe tout. Nadia règle le contact.' },
  { panne: 'frein', titre: '18 h 30. « Il y a une marche en sortant ! »', texte: 'Un vieux modèle, sans variateur. Refais les essais.', verdict: 'Oui, le frein.', pourquoi: 'Sans variateur, lui seul arrête la cabine. Usé, il la laisse glisser trop loin, en montant comme en descendant. Tant qu’il n’est pas refait, l’ascenseur reste arrêté.' },
  { panne: 'repere', titre: '19 h 05. Une voisine a trébuché.', texte: 'Refais les essais, puis trouve la panne.', verdict: 'Oui, le repère du 3e.', pourquoi: 'Toujours le 3e, toujours le même écart, et le 4e va bien. Dans la gaine, ce repère a bougé de 6 centimètres.' }];
const SUSPECTS = [['frein', 'Le frein', 'Un frein usé glisse à tous les étages : trop haut en montant, trop bas en descendant.'], ['repere', 'Le repère du 3e', 'Un repère déplacé trompe au même étage seulement, et toujours du même côté.'], ['porte', 'La porte du 2e', 'Elle couperait tout, net, au passage. Est-ce ce que tu vois ?']];
SCENES.diag = { svg: svg(`${MUR}<rect x="34" y="-300" width="150" height="1200" fill="#12151F"/><path d="M34-300V900M184-300V900" stroke="#465372" stroke-width="7"/>${[0, 1, 2, 3, 4, 5].map(i => `<path d="M34 ${208 - i * 31}H184" stroke="${i === 2 || i === 3 ? '#8C95AB' : '#39445F'}" stroke-width="3" stroke-dasharray="${i ? '4 6' : ''}"/><text class="t" x="16" y="${213 - i * 31}" text-anchor="middle">${i || 'R'}</text>`).join('')}
<path class="cg" stroke="#C6CCDA" stroke-width="4"/><circle cx="100" cy="13" r="10" fill="#5C667E" stroke="#8C95AB" stroke-width="4"/><path d="M85 4A18 18 0 0 0 85 22M115 4A18 18 0 0 1 115 22" fill="none" stroke="#FF8F6B" stroke-width="5" stroke-linecap="round"/><rect x="178" y="123" width="10" height="23" rx="2" fill="#8FD6C1"/><text class="t" x="153" y="110" text-anchor="middle">repère</text><text class="t" x="155" y="140" text-anchor="middle">porte</text><path d="M160 115H178" stroke="#FFB020" stroke-width="7" stroke-linecap="round"/>
<g class="cab"><rect x="74" y="-27" width="52" height="27" rx="3" fill="#8C95AB"/><rect x="78" y="-23" width="44" height="20" fill="#FFE3A8"/><path class="plein" d="M81-11h12v8h-12ZM94-11h12v8h-12ZM107-11h12v8h-12ZM87-20h12v8h-12ZM101-20h12v8h-12Z" fill="#5C667E"/></g><path class="net2" d="M62 118l-10-6M62 130H50M68 103l-6-9M118 103l6-9" stroke="#FF6B61" stroke-width="5" stroke-linecap="round"/>
<rect x="194" y="10" width="162" height="202" rx="8" fill="#FFF3D6"/><path d="M194 42H356" stroke="#D0A878" stroke-width="3"/><text x="275" y="31" text-anchor="middle" style="font:700 15px Space Grotesk,sans-serif;fill:#14171F">Carnet de Nadia</text>${ESSAIS.map(([t], i) => `<text x="203" y="${64 + i * 52}" style="font:600 15px Inter,sans-serif;fill:#4A3B32">${t}</text><text class="l${i}" x="203" y="${85 + i * 52}" style="font:700 19px Space Grotesk,sans-serif"></text>`).join('')}`),
  poser(r, { e = 0, cm = 0, plein, net, notes = [] }) { // e : étage ; cm : écart, grossi pour se voir
    const y = 208 - e * 31 - cm * 1.2; r.querySelector('.cab').style.transform = `translateY(${y}px)`; r.querySelector('.cg').setAttribute('d', `M100 13V${y - 27}`); montre(r, '.plein', plein); montre(r, '.net2', net);
    for (let i = 0; i < 3; i++) { const t = r.querySelector('.l' + i), x = notes[i]; t.textContent = x ? enBref(x) : '…'; t.style.fill = !x ? '#6B5A48' : x.net || x.cm ? '#A32020' : '#1F6B3E'; }
  } };
JEUX.diagnostiquer = c => {
  let i = 0;
  const cas = () => {
    const q = CARNET[i], notes = []; let stop = null, occupe = false; c.titrer(q.titre, q.texte); c.dire(); c.poser({ notes });
    c.corps2(`<div class="deux trois nuit serre fixe">${ESSAIS.map(([t], k) => `<button class="puce" data-e="${k}"><b>${t}</b></button>`).join('')}</div><p class="regle">Qui est en cause ?</p><div class="deux trois nuit serre suspects">${SUSPECTS.map(([k, t]) => `<button class="rep" data-k="${k}">${t}</button>`).join('')}</div>`);
    c.panneau.querySelectorAll('[data-e]').forEach(b => { b.onclick = () => {
      if (occupe) return; const k = +b.dataset.e, [, de] = ESSAIS[k], x = essaiAsc(q.panne, k), plein = k === 1; let t = 0; occupe = true; son('moteur'); c.dire(); b.setAttribute('aria-pressed', 'true');
      stop = boucler(dt => {
        t = Math.min(1, t + dt * (REDUIT ? 9 : .75)); const u = x.net ? t : t * (2 - t); c.poser({ e: de + (x.arret - de) * u, cm: t === 1 ? x.cm : 0, plein, net: t === 1 && x.net, notes }); if (t < 1) return; stop(); occupe = false;
        notes[k] = x; son(x.net || x.cm ? 'faux' : 'juste'); c.poser({ e: x.arret, cm: x.cm, plein, net: x.net, notes }); c.dire('', x.net ? 'Arrêt net, entre deux étages.' : x.cm ? `${enMots(x.cm)[0].toUpperCase()}${enMots(x.cm).slice(1)}.` : 'Pile en face.', notes.filter(Boolean).length < 2 ? 'Un seul essai ne dit pas tout.' : 'Compare avec tes autres essais.');
      });
    }; });
    c.panneau.querySelectorAll('[data-k]').forEach(b => { b.onclick = () => {
      if (occupe) return; if (notes.filter(Boolean).length < 2) { son('clic'); return c.dire('', 'Pas si vite.', 'Fais au moins deux essais. On n’accuse pas sans comparer.'); }
      if (b.dataset.k !== q.panne) { son('faux'); b.disabled = true; b.classList.add('ecarte'); return c.dire('non', b.dataset.k === 'porte' ? 'Pas elle.' : 'Pas lui.', SUSPECTS.find(s => s[0] === b.dataset.k)[2]); }
      son('juste'); c.corps2(''); i++; if (i < CARNET.length) return c.dire('juste', q.verdict, q.pourquoi, ['Appel suivant', () => { son('clic'); cas(); }], true);
      lueur(); son('fete'); c.fini('juste', q.verdict, q.pourquoi);
    }; });
  };
  cas();
};

/* ---------- Textes ---------- */
Object.assign(LECONS, {
  contrepoids: {
    titre: 'Le passager qui ne sort jamais', objet: 'Choisis le poids caché qui aide le moteur.',
    accroche: 'Huit personnes montent dans l’ascenseur, et le moteur force à peine. Qui l’aide ?',
    sais: 'Un contrepoids descend quand la cabine monte. Le moteur ne tire que la différence.',
    soir: 'Un ascenseur vide, sans moteur et sans frein : il monte, ou il descend ?',
    rappel: { q: 'Tu te souviens ? Les câbles tiennent, mais le moteur et le frein lâchent. Où va la cabine vide ?', regle: 'Le plus lourd descend, et l’autre monte.', choix: [
      ['Vers le bas', 'non', 'Non.', 'De l’autre côté du câble, le contrepoids est plus lourd qu’une cabine vide.'],
      ['Vers le haut', 'ok', 'C’est ça.', 'Le contrepoids est plus lourd : il descend, et elle monte.']] },
    ecrans: [
      { scene: 'gaine', pose: { n: 8, voile: 1 }, apres: { n: 8, c: 11, muet: 1 }, titre: '9 heures, avec Nadia, ascensoriste. Huit personnes montent, et le moteur force à peine. Qui l’aide ?', choix: [
        ['Personne : c’est un énorme moteur', 'non', '', 'Le moteur est même plutôt petit. Reste à trouver le bon poids.'],
        ['Un poids, à l’autre bout du câble', 'ok', 'Bien vu.', 'Il descend quand la cabine monte, comme sur une balançoire. Reste à trouver le bon.'],
        ['Des ressorts, sous la cabine', 'non', '', 'Sous la cabine, rien ne la pousse. Reste à trouver le bon poids.'],
        ['Je ne sais pas', '', 'Regarde l’autre bout du câble.', 'Un poids descend quand la cabine monte.']], bouton: 'Trouver le bon poids' },
      { scene: 'gaine', pose: { c: 0 }, titre: 'Choisis le contrepoids.', texte: 'Un bloc pèse 100 kilos. La cabine vide en pèse 8. Ce moteur ne tire que 3 blocs.', jeu: 'peser' },
      { scene: 'gaine', pose: { n: 4, c: 11, p: .5, e: 0 }, titre: 'C’est le contrepoids.', texte: 'Il pèse autant que la cabine, plus <b>environ la moitié</b> des passagers qu’elle peut porter. Le moteur ne tire que la différence. Certains petits ascenseurs n’en ont pas : de l’huile les pousse par-dessous.', bouton: 'Et sans frein ?' },
      { scene: 'gaine', pose: { n: 0, c: 11, p: .5, muet: 1 }, apres: { n: 0, c: 11, p: 1, muet: 1 }, suite: 'Et si mes clés tombent dedans ?', titre: 'Les câbles tiennent, mais le moteur et le frein lâchent. Où va la cabine vide ?', regle: 'Le plus lourd descend, et l’autre monte.', choix: [
        ['Elle descend', 'non', 'Beaucoup le croient.', 'Compare : 8 blocs d’un côté, 11 de l’autre. Qui gagne ?'],
        ['Elle reste où elle est', 'non', 'Non.', 'Compare : 8 blocs d’un côté, 11 de l’autre. Qui gagne ?'],
        ['Elle monte', 'ok', 'Le plus lourd descend, elle monte.', 'Le contrepoids est le plus lourd : c’est lui qui gagne. Il faut donc un très bon frein. C’est la prochaine leçon.']] },
      { scene: 'coince', pose: { dehors: 1, cles: 1 }, apres: { dehors: 1, cles: 1, nadia: 1 }, effet: { geste: ['cadenas', 187, 164, 'Elle bloque'] }, titre: 'Tes clés sont tombées dans la fente, entre le palier et la cabine. Que fais-tu ?', regle: 'Derrière une porte d’ascenseur, il y a le vide, et une cabine qui peut revenir.', choix: [
        ['Je force la porte, une fois l’ascenseur parti', 'danger', 'Danger : derrière, c’est le vide.', 'Et la cabine peut revenir à tout moment.'],
        ['Je préviens le gardien, ou le numéro affiché', 'ok', 'Un coup de fil, et Nadia arrive.', 'Ça arrive souvent. Nadia coupe l’ascenseur, pose son cadenas, vérifie qu’il ne part plus, et seulement après elle descend.'],
        ['Je descends les chercher tout en bas', 'danger', 'Danger : en bas, on se fait écraser.', 'La cabine et le contrepoids y descendent sans bruit.']] }]
  },
  treuil: {
    titre: 'Il serre quand tout lâche', objet: 'Choisis le frein qui tient même sans courant.',
    accroche: 'Panne de courant. La cabine est tout en haut, moteur éteint. Qu’est-ce qui la retient ?',
    sais: 'Le courant ouvre le frein. Dès qu’il manque, un ressort le serre.',
    soir: 'Dans un ascenseur, le courant sert-il à freiner, ou à arrêter de freiner ?',
    rappel: { q: 'Tu te souviens ? Le courant est coupé. Que fait le frein de l’ascenseur ?', choix: [
      ['Il se serre', 'ok', 'C’est ça.', 'Un ressort le serre. Le courant ne sert qu’à l’ouvrir.'],
      ['Il se relâche', 'non', 'Non, et heureusement.', 'Une simple coupure, et la cabine s’échapperait.']] },
    ecrans: [
      { scene: 'treuil', pose: { p: .9, courant: 0, serre: 1, voile: 1 }, apres: { p: .9, courant: 0, serre: 1, nu: 1 }, titre: 'Panne de courant. La cabine est tout en haut, moteur éteint. Qu’est-ce qui la retient ?', choix: [
        ['Le moteur, il est dur à faire tourner', 'non', '', 'Le moteur seul ne suffirait pas à la retenir. Regarde : des mâchoires serrent la roue.'],
        ['Un frein', 'ok', 'Bien vu.', 'Des mâchoires serrent la roue. Mais qui les serre, sans courant ?'],
        ['Rien, elle va bouger', 'non', '', 'Heureusement, elle ne bouge pas. Regarde : des mâchoires serrent la roue.'],
        ['Je ne sais pas', '', 'On va chercher.', 'Regarde : des mâchoires serrent la roue.']], bouton: 'Choisir un frein' },
      { scene: 'treuil', pose: { voile: 1 }, titre: 'Quel frein poses-tu ?', texte: 'Essai à vide : personne dans la cabine.', jeu: 'freiner' },
      { scene: 'treuil', pose: { p: .5, courant: 0, serre: 1 }, titre: 'Le danger, c’est quand le courant manque.', texte: 'Alors on fait l’inverse de ce qu’on croit : le courant sert à <b>ouvrir</b> le frein. À chaque arrêt, on coupe son courant, et le ressort serre. Les freins d’un train suivent la même idée, avec de l’air : si le tuyau d’air se vide, le train s’arrête.', bouton: 'M’entraîner' },
      { titre: 'Courant coupé : de quel côté ça tombe ?', texte: 'Du bon côté, c’est quand la panne ne met personne en danger.', jeu: 'bonCote' },
      { scene: 'coince', pose: { ouverte: 1, sombre: 1 }, apres: { ouverte: 1, sombre: 1, alarme: 1 }, effet: { loin: [[112, 250, 32, 24]] }, titre: 'Bloqué entre deux étages. La porte s’est entrouverte, et tu vois le palier. Que fais-tu ?', regle: 'Une cabine bloquée peut repartir à tout moment. Le danger est dehors, pas dedans.', choix: [
        ['Je me glisse dehors, ça passe', 'danger', 'Danger : elle peut repartir.', 'Pendant que tu passes. Et sous la cabine, regarde : c’est le vide.'],
        ['Je fais d’abord sortir les autres', 'danger', 'Danger : même risque pour eux.', 'Être écrasés, ou tomber sous la cabine.'],
        ['Je reste dedans, et j’appuie sur l’alarme', 'ok', 'Dedans, tu es à l’abri.', 'Loin de la porte, et le doigt sur l’alarme. L’air passe, et une lumière de secours prend le relais. Personne ne répond, ou un malaise ? 18 ou 112.']] }]
  },
  parachute: {
    titre: 'Et si les câbles cassaient ?', objet: 'À l’écran, coupe tous les câbles, et regarde.',
    accroche: 'Dans les films, le câble casse, et la cabine s’écrase. Et en vrai ?',
    sais: 'Si la cabine descend trop vite, des mâchoires mordent les rails et l’arrêtent.',
    soir: 'Tous les câbles d’un ascenseur cassent d’un coup. Que se passe-t-il ?',
    rappel: { q: 'Tu te souviens ? La cabine descend trop vite. Qui l’arrête ?', choix: [
      ['Un ordinateur coupe le moteur', 'non', 'Ça ne suffirait pas.', 'Sans câble, le moteur ne retient plus rien.'],
      ['Des mâchoires, qui mordent les rails', 'ok', 'C’est ça.', 'Une petite roue sent la vitesse, et les fait serrer.']] },
    ecrans: [
      { scene: 'otis', pose: {}, apres: { coupe: 1 }, titre: 'New York, 1854. Elisha Otis monte sur une plateforme, et fait couper la corde devant la foule. Que se passe-t-il ?', choix: [
        ['Il tombe', 'non', '', 'La foule a cru qu’il tomberait, elle aussi. Mais deux crochets se sont pris dans les dents des montants.'],
        ['La plateforme s’arrête presque aussitôt', 'ok', 'Oui !', 'Sans corde, un ressort se détend, et deux crochets se prennent dans les dents des montants. C’est grâce à lui qu’on a osé construire si haut.'],
        ['Il saute au dernier moment', 'non', '', 'Sauter ne sert à rien : on tombe aussi vite que la plateforme. Ce qui l’a sauvé, ce sont deux crochets, pris dans les dents des montants.'],
        ['Je ne sais pas', '', 'La foule non plus.', 'La plateforme s’est arrêtée presque aussitôt. Deux crochets se sont pris dans les dents des montants.']], bouton: 'Et aujourd’hui ?' },
      { scene: 'chute', pose: {}, titre: 'Coupe les câbles, un par un.', texte: 'À l’écran seulement. La cabine est vide.', jeu: 'couperCables' },
      { scene: 'chute', pose: { cables: 0, mord: 1, y: 0, seuil: 0 }, titre: 'C’est le parachute.', texte: 'Pas de toile : des mâchoires. En haut, une petite roue tourne avec la cabine. Trop vite, elle se bloque, son câble tire le levier, et les mâchoires mordent les rails. <b>Même sans courant.</b>', bouton: 'Régler la petite roue' },
      { scene: 'chute', pose: { seuil: 2.5 }, titre: 'Règle la petite roue.', texte: 'La cabine descend d’habitude à 1 mètre par seconde. À partir de quelle vitesse faut-il serrer ?', jeu: 'limiter' },
      { scene: 'depart', pose: { n: 7, no: '2' }, effet: { mot: [180, 112, 'Bloquée'] }, suite: 'Et par la trappe ?', titre: 'Vous êtes sept. « Et si on sautait tous ensemble ? » Que risque-t-il d’arriver ?', regle: 'Pour la petite roue, une forte secousse peut ressembler à une chute.', choix: [
        ['Les câbles cassent', 'non', 'Non, ils portent bien plus lourd.', 'Pense plutôt à la petite roue. Que va-t-elle croire ?'],
        ['La cabine se bloque, et on attend Nadia', 'ok', 'Une secousse, et tout le monde attend.', 'La machine se met en sécurité, et Nadia doit venir. Vous voilà coincés tous les sept, pour rien.'],
        ['Rien du tout', 'non', 'Pas sûr.', 'Pense à la petite roue. Que va-t-elle croire ?']] },
      { scene: 'coince', pose: { trappe: 1 }, apres: { alarme: 1, deux: 1 }, titre: 'Bloqués. Un copain pousse la trappe du plafond, « comme dans les films ». Que fais-tu ?', regle: 'Le danger n’est presque jamais le câble : c’est de sortir d’une cabine bloquée.', choix: [
        ['Je l’arrête, et on attend dedans', 'ok', 'Trappe fermée, tout le monde dedans.', 'Le vrai danger n’est presque jamais le câble : c’est de sortir de la cabine. On appuie sur l’alarme, et on attend.'],
        ['Je monte voir avec lui', 'danger', 'Danger : là-haut, pas de barrière.', 'Le contrepoids passe tout près, et la cabine peut repartir.'],
        ['Je lui fais la courte échelle', 'danger', 'Danger : il serait seul dans la gaine.', 'Dans le noir, quand la cabine repartira.']] }]
  },
  palier: {
    titre: 'Au centimètre près', objet: 'Conduis la cabine à la main, et pose-la en face du palier.',
    accroche: 'L’ascenseur s’arrête presque toujours pile en face du palier. Essaie d’en faire autant.',
    sais: 'La cabine file, ralentit, puis se pose. Des repères lui disent où elle est.',
    soir: 'Huit personnes entrent dans l’ascenseur, et il descend d’un centimètre. Pourquoi ?',
    rappel: { q: 'Tu te souviens ? Huit personnes entrent, et la cabine descend un peu. Pourquoi ?', regle: 'L’acier s’étire un peu quand on tire dessus.', choix: [
      ['Les câbles s’étirent un peu', 'ok', 'C’est ça.', 'Comme un élastique très dur. Puis la machine se remet à niveau toute seule.'],
      ['Un câble est en train de casser', 'non', 'Non.', 'L’acier s’étire un peu : un centimètre au plus, c’est normal. Plus, on prévient.']] },
    ecrans: [
      { scene: 'palier', pose: { m: 0 }, titre: 'L’ascenseur s’arrête en face du palier. Quel écart reste-t-il, d’habitude ?', choix: [
        ['Une main', 'non', '', 'Avec une main d’écart, personne ne sortirait en fauteuil. Essaie d’en faire autant.'],
        ['Un centimètre au plus', 'ok', 'Bien vu.', 'Et la cabine pleine pèse plus d’une tonne. Essaie d’en faire autant.'],
        ['Aucun, c’est toujours parfait', 'non', '', 'Zéro, c’est presque ça. Essaie d’en faire autant.'],
        ['Je ne sais pas', '', 'Un centimètre au plus, d’habitude.', 'Essaie d’en faire autant.']], bouton: 'Prendre les commandes' },
      { scene: 'palier', pose: { m: -9 }, titre: 'Pose-la pile au palier.', texte: 'Manette à fond, elle file. À zéro, elle s’arrête, mais pas tout de suite.', jeu: 'conduire' },
      { scene: 'palier', pose: { m: 0 }, titre: 'Filer, ralentir, se poser.', texte: 'Dans la gaine, des <b>repères</b> disent à la machine où elle est. Un <b>variateur</b> règle la vitesse du moteur : il démarre en douceur, et il ralentit juste avant l’étage. C’est lui qui t’évite les secousses.', bouton: 'Faire entrer du monde' },
      { scene: 'palier', pose: { m: 0, z: 15, qui: 'debout', bas: 1 }, titre: 'Fais entrer huit personnes.', texte: 'Un grand immeuble, cabine tout en bas : ses câbles sont très longs. Vu de très près.', jeu: 'charger' },
      { scene: 'palier', pose: { m: -.05, n: 1, qui: '', texte: '5 cm trop bas', repere: 1 }, effet: { vois: [[234, 166, 28, 18]], geste: ['appel', 300, 92] }, titre: 'La cabine s’est arrêtée 5 centimètres trop bas. Que fais-tu ?', regle: 'La marche peut faire tomber quelqu’un. Et on ne cale rien : la cabine peut bouger.', choix: [
        ['Je sors, ça ne vaut pas la peine d’en parler', 'danger', 'Danger : la prochaine personne peut tomber.', 'Elle aura peut-être une canne ou un fauteuil. Et une marche qui apparaît, c’est souvent une pièce qui s’use.'],
        ['Je regarde mes pieds, je sors, et je préviens', 'ok', 'Regarde tes pieds, sors, et préviens.', 'Le gardien, ou le numéro affiché. Une marche plus grande, ou la porte à moitié ouverte ? On reste dedans, et on appuie sur l’alarme.'],
        ['Je glisse une planche pour faire une rampe', 'danger', 'Danger : la cabine peut bouger.', 'Se remettre à niveau, ou repartir, avec ta planche coincée dedans.']] }]
  },
  appel: {
    titre: 'L’appel de 17 h 42', objet: 'Trouve trois pannes, avec les essais de Nadia.',
    accroche: 'Quelqu’un est bloqué entre deux étages. Nadia décroche. Que fait-elle en premier ?',
    sais: 'Nadia essaie, compare, et n’accuse qu’ensuite.',
    soir: 'Une IA peut dire « porte du 2e étage ». Que sait faire Nadia, et pas elle ?',
    rappel: { q: 'Tu te souviens ? Nadia a fait un seul essai. Sait-elle d’où vient la panne ?', choix: [
      ['Oui, un essai suffit', 'non', 'Rarement.', 'Deux pannes différentes peuvent donner le même résultat.'],
      ['Pas encore : elle compare plusieurs essais', 'ok', 'C’est ça.', 'C’est en comparant qu’on trouve, sans accuser au hasard.']] },
    ecrans: [
      { grave: 1, scene: 'coince', pose: { sombre: 1, alarme: 1 }, apres: { alarme: 1, nadia: 1 }, titre: '17 h 42. Quelqu’un est bloqué entre deux étages, et appuie sur l’alarme. Nadia répond. Que fait-elle en premier ?', choix: [
        ['Elle prend sa caisse à outils', 'non', '', 'Les outils viendront après. D’abord, une voix : « Je vous entends. Restez dedans, j’arrive. »'],
        ['Elle parle à la personne', 'ok', 'Une voix, avant tout.', '« Je vous entends. Restez dedans, j’arrive. » Sur place, elle prend la main sur la machine, et seulement après elle ouvre.'],
        ['Elle relance la machine à distance', 'non', '', 'On ne relance pas sans savoir pourquoi elle s’est arrêtée. D’abord, une voix : « Je vous entends. Restez dedans, j’arrive. »'],
        ['Je ne sais pas', '', 'Elle lui parle.', '« Je vous entends. Restez dedans, j’arrive. »']], bouton: 'Mener l’enquête' },
      { scene: 'diag', pose: {}, titre: '17 h 58. Nadia l’a fait sortir, machine coupée.', texte: 'Pourquoi ce blocage ? Fais les essais, avec des poids à bord.', jeu: 'diagnostiquer' },
      { scene: 'diag', pose: { e: 3, notes: [{ net: 1 }, { cm: 0 }, { net: 1 }] }, titre: 'Et l’IA, là-dedans ?', texte: 'Un ascenseur connecté sait parfois dire « porte du 2e ». Mais quelqu’un doit y aller, couper la machine, écouter, sentir une pièce qui a du jeu, régler. Et rassurer la personne coincée. <b>Ça, c’est Nadia.</b>', bouton: 'Et moi, sur le palier ?' },
      { scene: 'coince', pose: { alarme: 1, dehors: 1, parle: 1 }, apres: { alarme: 1, dehors: 1, parle: 1, nadia: 1 }, suite: 'Et si c’était mon métier ?', titre: 'Un voisin est bloqué, et il panique. Tu es sur le palier. Que fais-tu ?', regle: 'Dans une cabine bloquée, on est à l’abri. C’est en voulant en sortir qu’on se blesse.', choix: [
        ['Je force la porte pour le sortir', 'danger', 'Danger : pour lui comme pour toi.', 'La cabine peut repartir, et dessous, c’est le vide.'],
        ['Je coupe le courant de l’immeuble', 'danger', 'Danger : ça ne le ferait pas sortir.', 'Et il serait peut-être sans lumière, ni alarme.'],
        ['Je lui parle, et j’appelle le numéro affiché', 'ok', 'Ta voix, et Nadia en route.', '« Je suis là. Reste dedans, on arrive. » Ta voix compte beaucoup. Un malaise, ou personne ne répond ? 18 ou 112.']] },
      { scene: 'tour', pose: { fait: ASCENSORISTE }, titre: 'Et si c’était ton métier ?', texte: '<b>Ici, tu as appris à comprendre, pas à réparer.</b>', calme: 1, etapes: ['Tu entretiens, tu dépannes, et tu parles aux gens.', 'Le plus dur : la hauteur, et parfois un appel la nuit.', 'Souvent un bac pro, électricité ou maintenance, puis un an en alternance.'], apres: 'Le diplôme : technicien ascensoriste. Les détails sont sur le site de l’Onisep.' }]
  }
});
