// Quartier 3, « Le tableau électrique » : dessins, jeux et textes. En relecture : aucun professionnel ne l'a encore relu.
// Ordre : trop de courant (court-circuit), qui le coupe (disjoncteur), la fuite et son chemin (terre), qui réagit à quoi, puis l'enquête.
const MUR = '<rect class="mur" x="-900" y="-300" width="2160" height="1200"/><rect x="-900" y="-300" width="2160" height="1200" fill="url(#g-lampe)"/>'; // .mur : la couleur du quartier (style.css), et la lumière d'une lampe par-dessus
const TABLEAU = ['court', 'disjoncteur', 'terre', 'personne', 'enquete'];
// Un jeu qui bouge tout seul : s'arrête quand le dessin disparaît ou quand on appelle la fonction rendue.
const boucler = pas => {
  const r = $('.scene .cadre > svg'); let t0 = performance.now(), vif = true;
  const f = t => { if (!vif || !r.isConnected) return; const dt = Math.min(.05, Math.max(0, t - t0) / 1000); t0 = t; pas(dt); requestAnimationFrame(f); };
  requestAnimationFrame(f); return () => { vif = false; };
};
// Dessin d'accueil d'un quartier : une partie s'allume par leçon.
const heros = ids => (r, { fait = [], neuve }) => {
  for (const id of ids) r.querySelector('#m-' + id).classList.toggle('on', fait.includes(id) && id !== neuve);
  if (neuve) setTimeout(() => r.querySelector('#m-' + neuve).classList.add('on'), 550);
};

const PICTOS = { court: 'M2-13L-7 2H0L-3 13L8-3H1Z', disjoncteur: 'M-9 8Q-9-8 9-8M9-8l-6-4M9-8l-4 6M-9 12h4', terre: 'M0-13V-1M-11-1H11M-7 5H7M-3 11H3', personne: 'M0-13L10-9V0Q10 9 0 13Q-10 9-10 0V-9Z', enquete: 'M3 3L11 11M5-3A8 8 0 1 1-11-3A8 8 0 1 1 5-3' };
SCENES.tableau = { h: 250, svg: svg(`${MUR}${sol(226, '#39445F')}<path d="M-900 226H1260" stroke="#5C667E" stroke-width="4"/>
<path d="M60 40V-400M120 40V-400M180 40V-400M240 40V-400M300 40V-400" stroke="#2B344D" stroke-width="12"/><rect x="24" y="34" width="312" height="160" rx="18" fill="#465372"/><rect x="36" y="46" width="288" height="136" rx="10" fill="#1B2030"/><path d="M36 114H324" stroke="#39445F" stroke-width="10"/>
${TABLEAU.map((id, i) => `<g id="m-${id}" transform="translate(${69 + i * 55.5} 114)"><circle class="halo" r="62" fill="url(#g-halo)"/><rect x="-24" y="-56" width="48" height="112" rx="8" fill="#8C95AB"/><rect class="lum" x="-24" y="-56" width="48" height="112" rx="8" fill="#E9ECF3"/><rect x="-13" y="-44" width="26" height="46" rx="6" fill="#39445F"/><rect class="manette bouge" x="-10" y="-20" width="20" height="19" rx="4" fill="#14171F"/><path d="${PICTOS[id]}" transform="translate(0 30)" fill="none" stroke="#14171F" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></g>`).join('')}
<rect x="292" y="206" width="30" height="20" rx="3" fill="#5C667E"/><path d="M307 206q-16-26-6-40M307 206q14-22 14-34M307 206V168" stroke="#4E8F78" stroke-width="5" stroke-linecap="round" fill="none"/><g class="mot-paul cache" transform="rotate(-3 180 146)"><rect x="132" y="122" width="96" height="50" rx="3" fill="#FFE08A"/><text x="180" y="143" text-anchor="middle" style="font:700 12.5px Inter,sans-serif;fill:#14171F">Ne pas toucher</text><text x="180" y="162" text-anchor="middle" style="font:600 13px Inter,sans-serif;fill:#14171F">Paul</text></g>`, 250), poser(r, p) { heros(TABLEAU)(r, p); mettre(r, '.mot-paul', 'cache', !p.mot); } };

/* ---------- 1. Le raccourci ---------- */
const prisePetite = (x, y, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})"><rect x="-24" y="-24" width="48" height="48" rx="9" fill="#E9ECF3"/><circle r="16" fill="#C6CCDA"/></g>`;
SCENES.ecrase = { svg: svg(`${MUR}${sol(222, '#39445F')}<g class="amp" transform="translate(300 84) scale(.8)"><circle class="halo" r="130" fill="url(#g-halo)"/></g>
${ampoule(300, 84, '', .8)}<rect x="8" y="146" width="46" height="84" rx="10" fill="#E9ECF3"/><rect x="38" y="156" width="32" height="64" rx="8" fill="#14171F"/>
<path class="retour" fill="none" stroke="#5FA8D3" stroke-width="8" stroke-linecap="round" d="M60 204H292Q300 204 300 196V164"/><path class="aller" fill="none" stroke="#D79A6A" stroke-width="8" stroke-linecap="round"/><path class="gaine" fill="#0E0F13" fill-opacity=".5" stroke="#8C95AB" stroke-width="2.5"/>
<path class="flux" d="M60 204H292Q300 204 300 196V144L289.6 93.6q2.4-7.2 5.2 0t5.2 0t5.2 0t5.2 0L285.6 144H266Q262 144 262 148V168Q262 172 258 172H214Q170 172 128 172H60"/>${rouge('M60 204H168V198Q150 172 128 172H60', 'cc')}
<g class="pied-meuble"><rect x="126" y="-400" width="88" height="360" fill="#7A6855"/><rect x="146" y="-44" width="48" height="44" rx="4" fill="#54483C"/></g>
<g class="cache eclat" transform="translate(170 200)"><path d="M0-44L9-14L38-26L18-2L44 14L13 13L4 42L-7 14L-38 24L-18 0L-42-18L-11-13Z" fill="#FFE3A8" stroke="#FFB020" stroke-width="3" stroke-linejoin="round"/></g><path class="cache suie" d="M146 190q24-22 48 0q8 22-24 26q-34-4-24-26Z" fill="#0E0F13"/>`),
  poser(r, { v = 0, court, coupe, hors }) { // v : 0, meuble en l'air ; 40, posé ; 100, les deux fils se touchent ; hors : plus de courant, rien n'a brûlé
    const p = Math.max(0, v - 40) / 60, c = (y, m) => `Q170 ${2 * (y + p * m) - y} 210 ${y}`;
    r.querySelector('.aller').setAttribute('d', `M60 172H130${c(172, 26)}H258Q262 172 262 168V148Q262 144 266 144H286`);
    r.querySelector('.gaine').setAttribute('d', `M66 156H130${c(156, 32)}H252V220H66Z`);
    r.querySelector('.pied-meuble').style.transform = `translateY(${v < 40 ? 96 + v * 1.5 : 156 + p * 32}px)`;
    r.classList.toggle('on', !court && !coupe && !hors); r.querySelector('.cc').style.opacity = court && !coupe ? 1 : 0;
    mettre(r, '.eclat', 'cache', !court || coupe); mettre(r, '.suie', 'cache', !coupe);
  } };
JEUX.ecraser = c => {
  const n = document.createElement('label'); n.className = 'regle'; n.innerHTML = nb('Pose l’armoire sur le cordon<input id="poids" type="range" min="0" max="100" value="0">'); c.panneau.append(n);
  const i = n.querySelector('input'); let pince = false; c.poser({ v: 0 });
  i.addEventListener('input', () => {
    const v = +i.value; c.poser({ v }); i.setAttribute('aria-valuetext', v < 40 ? 'Au-dessus du cordon' : 'Le cordon s’écrase');
    if (v >= 46 && !pince) { pince = true; son('clic'); c.dire('', 'Le cordon s’écrase.', 'La lampe marche toujours. De dehors, rien ne se voit.'); }
    if (v < 100) return;
    n.remove(); c.poser({ v, court: 1 }); son('grille'); vibrer([30, 30, 200]);
    c.plusTard(() => { c.poser({ v, coupe: 1 }); son('coupe'); c.fini('montre', 'Clac !', 'Les deux fils se touchent. Le courant revient tout de suite, sans passer par l’ampoule. Elle est intacte, et pourtant tout est éteint.'); }, 900);
  });
};

const gaz = n => { let d = 'L286 234'; const h = 168 / (n * 2 || 1); for (let k = n - 1; k >= 0; k--) d += `L254 ${66 + h * (2 * k + 1.5)}L318 ${66 + h * (2 * k + .5)}`; return d + 'L286 66'; }; // le même, à rebours
const zig = n => { let d = 'M286 66'; if (!n) return d + 'V234'; const h = 168 / (n * 2); for (let k = 0; k < n; k++) d += `L${318} ${66 + h * (2 * k + .5)}L${254} ${66 + h * (2 * k + 1.5)}`; return d + 'L286 234'; };
SCENES.zigzag = { svg: svg(`${MUR}${prisePetite(44, 150)}<rect x="34" y="138" width="20" height="24" rx="5" fill="#14171F"/><path class="aura" d="M44 132V60Q44 40 64 40H266Q286 40 286 60V240Q286 260 266 260H64Q44 260 44 240V168" fill="none" stroke="#FF6B3D" stroke-width="26" style="filter:blur(8px)"/>
<path class="tour fil" d="M44 138V60Q44 40 64 40H266Q286 40 286 60V66M286 234V240Q286 260 266 260H64Q44 260 44 240V162" style="stroke-width:9"/><path class="res" fill="none" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"/><path class="flux" style="opacity:1" d="M44 162V240Q44 260 64 260H266Q286 260 286 240V60Q286 40 266 40H64Q44 40 44 60V138"/>
<text class="t" x="166" y="116" text-anchor="middle" style="font-size:15px;fill:#C6CCDA">Courant</text><text class="t amp-n" x="166" y="162" text-anchor="middle" style="font:700 40px Space Grotesk,sans-serif"></text><text class="t amp-q" x="166" y="190" text-anchor="middle" style="fill:#C6CCDA"></text>`),
  poser(r, { n = 8, coupe }) {
    const [a, t, q] = { 8: ['2 A', .3, 'un petit chauffage'], 4: ['4 A', .42, 'un grille-pain'], 2: ['8 A', .55, 'une bouilloire'], 1: ['16 A', .75, 'tout ce que la ligne supporte'], 0: ['500 A', 1, 'et parfois bien plus'] }[n];
    const z = r.querySelector('.res'); z.setAttribute('d', zig(n)); z.style.stroke = TEINTE(t); z.style.strokeWidth = n ? 7 : 9;
    r.querySelector('.tour').style.stroke = n ? '' : '#FF6B3D'; r.querySelector('.aura').style.opacity = n ? 0 : 1;
    const f = r.querySelector('.flux'); f.setAttribute('d', `M44 162V240Q44 260 64 260H266Q286 260 286 240${gaz(n)}V60Q286 40 266 40H64Q44 40 44 60V138`); f.style.animationDuration = `${{ 8: 1.1, 4: .7, 2: .4, 1: .22, 0: .08 }[n]}s`; f.style.strokeWidth = { 8: 5, 4: 6, 2: 7.5, 1: 9, 0: 12 }[n]; f.style.opacity = coupe ? 0 : 1;
    r.querySelector('.amp-n').textContent = coupe ? '0 A' : a; r.querySelector('.amp-q').textContent = coupe ? '' : q; r.querySelector('.amp-n').style.fontSize = '40px';
  } };
JEUX.defreiner = c => {
  let n = 8; c.poser({ n });
  c.points([['frein', 286, 150, 'Le frein : toucher pour en enlever la moitié']], () => {
    n = n > 1 ? n / 2 : 0; c.poser({ n });
    if (n) { son(n === 1 ? 'faux' : 'clic'); return c.dire('', n === 1 ? '16 ampères.' : 'Deux fois plus de courant.', n === 1 ? 'La ligne est au maximum. Enlève le dernier bout de frein.' : 'Moitié moins de frein, et le courant double.'); }
    c.points([]); son('grille'); vibrer([30, 30, 200]); c.fini('montre', 'Des centaines d’ampères.', 'Plus rien ne freine : le courant devient énorme, d’un coup. Les fils peuvent fondre et mettre le feu en un instant.');
  });
};

// Chasse aux cordons : quatre à risque, deux en bon état.
SCENES.chambre = { y0: 36, h: 264, svg: svg(`${MUR}${sol(214, '#39445F')}<path d="M-900 214H1260" stroke="#5C667E" stroke-width="4"/>
<path d="M8 214V62H70V214Z" fill="#1B2030"/><path d="M8 214V62L58 74V226Z" fill="#7A6855"/><circle cx="49" cy="150" r="4" fill="#E9ECF3"/><path d="M-40 236Q30 240 56 222T112 232" fill="none" stroke="#14171F" stroke-width="7" stroke-linecap="round"/>
<path d="M92 160H142V214H92Z" fill="#54483C"/><path d="M104 160l8-30h14l8 30Z" fill="#FFD277"/><circle class="halo" style="opacity:.8" cx="119" cy="140" r="50" fill="url(#g-halo)"/><path d="M134 158q20 6 20 34" fill="none" stroke="#14171F" stroke-width="5"/>${prisePetite(158, 192, .55)}
<rect x="196" y="54" width="86" height="160" rx="4" fill="#7A6855"/><path d="M239 62V206M230 132h4M244 132h4" stroke="#54483C" stroke-width="4"/><rect x="202" y="210" width="16" height="14" fill="#54483C"/><rect x="260" y="210" width="16" height="14" fill="#54483C"/><path d="M168 236Q196 232 210 224T300 240" fill="none" stroke="#14171F" stroke-width="7" stroke-linecap="round"/>
<ellipse cx="118" cy="270" rx="92" ry="20" fill="#5A4A78"/><ellipse cx="118" cy="270" rx="70" ry="13" fill="none" stroke="#8F7FB5" stroke-width="3"/><path d="M8 262Q20 270 32 270M206 270Q222 272 240 288" fill="none" stroke="#14171F" stroke-width="7" stroke-linecap="round"/><path d="M36 268Q118 256 202 268" fill="none" stroke="#3F3357" stroke-width="5" stroke-dasharray="7 7"/>
<path d="M300 240Q312 250 322 252" fill="none" stroke="#14171F" stroke-width="7" stroke-linecap="round"/><path d="M314 250l8 3" stroke="#D79A6A" stroke-width="4" stroke-linecap="round"/><ellipse cx="348" cy="258" rx="24" ry="18" fill="#C6CCDA"/><circle cx="330" cy="240" r="13" fill="#E9ECF3"/><path d="M319 233l2-12 8 7ZM333 228l8-7 1 12Z" fill="#E9ECF3"/><circle cx="326" cy="239" r="1.8" fill="#14171F"/><circle cx="334" cy="239" r="1.8" fill="#14171F"/><path d="M368 254q16-10 6-28" fill="none" stroke="#C6CCDA" stroke-width="7" stroke-linecap="round"/>
<path d="M300 150h34v5h-34Z" fill="#54483C"/><rect x="304" y="132" width="26" height="18" rx="4" fill="#E9ECF3"/><path d="M330 142q14 0 12 20t2 26" fill="none" stroke="#E9ECF3" stroke-width="3"/>${prisePetite(344, 192, .5)}`, 264), poser() {} };
JEUX.chasser = c => {
  const T = { porte: ['Pincé dans la porte.', 'À chaque passage, la porte l’use un peu plus.'], tapis: ['Caché sous le tapis.', 'On marche dessus, il chauffe sans pouvoir se refroidir, et personne ne voit qu’il s’abîme.'], meuble: ['Écrasé sous l’armoire.', 'Tu connais la suite.'], chat: ['Mordu par le chat.', 'On voit le métal. On n’y touche pas.'] };
  const vus = new Set();
  c.points([['porte', 56, 226, 'Le cordon dans la porte'], ['lampe', 150, 172, 'Le cordon de la lampe de chevet'], ['tapis', 118, 268, 'Le cordon sous le tapis'], ['meuble', 210, 222, 'Le cordon sous l’armoire'], ['chat', 318, 252, 'Le cordon près du chat'], ['box', 317, 140, 'La box sur l’étagère']], (id, b) => {
    b.classList.add('vu');
    if (!T[id]) { son('clic'); return c.dire('', 'Rien à craindre ici.', id === 'box' ? 'Rien ne l’écrase, rien ne la couvre.' : 'Il est libre, en bon état, et on le voit.'); }
    vus.add(id); son('juste'); c.texte(`Quatre cordons s’abîment dans cette chambre : ${vus.size} sur 4.`);
    vus.size === 4 ? c.fini('juste', ...T[id].map((t, i) => i ? t + ' <b>Chez toi, débranche avant de dégager un cordon. Gaine ouverte ? Disjoncteur général d’abord.</b>' : t)) : c.dire('juste', ...T[id]);
  });
};

/* ---------- 2. Le disjoncteur ---------- */
const LIGNE_MUR = 'M128 74H196Q206 74 206 84V126Q206 136 216 136H334';
SCENES.disj = { svg: svg(`${MUR}<rect x="170" y="30" width="1100" height="150" fill="#4B4458"/><path d="${[0, 1, 2, 3, 4].map(j => `M170 ${30 + j * 30}H1260`).join('')}${[0, 1, 2, 3, 4].map(j => Array.from({ length: 6 }, (_, i) => `M${182 + i * 40 + (j % 2) * 20} ${30 + j * 30}v30`).join('')).join('')}" stroke="#332E40" stroke-width="3"/>
<path class="aura" d="${LIGNE_MUR}" fill="none" stroke="#FF6B3D" stroke-width="28" style="filter:blur(8px)"/><path d="${LIGNE_MUR}" fill="none" stroke="#1B2030" stroke-width="20" stroke-linecap="round"/><path class="cable" d="${LIGNE_MUR}" fill="none" stroke-width="8" stroke-linecap="round"/><path class="flux" d="${LIGNE_MUR}"/>
${[222, 278, 334].map((x, i) => `<path d="M${x} 136V204" stroke="#8C95AB" stroke-width="6"/><rect x="${x - 21}" y="200" width="42" height="42" rx="9" fill="#E9ECF3"/><circle cx="${x}" cy="221" r="13" fill="#C6CCDA"/><g class="cache k${i}"><rect x="${x - 11}" y="210" width="22" height="24" rx="6" fill="${['#FF8F6B', '#FF6B61', '#FFD277'][i]}"/><path d="M${x} 234V330" stroke="${['#FF8F6B', '#FF6B61', '#FFD277'][i]}" stroke-width="6"/></g>`).join('')}
<rect x="14" y="26" width="128" height="250" rx="14" fill="#E9ECF3"/><rect x="26" y="70" width="104" height="150" rx="8" fill="#12151F"/><rect x="50" y="34" width="56" height="28" rx="7" fill="#8C95AB"/><rect class="manette bouge" x="78" y="37" width="24" height="22" rx="5" fill="#14171F"/><text class="t cal" x="78" y="258" text-anchor="middle" style="font:700 30px Space Grotesk,sans-serif;fill:#14171F"></text>
<path class="lame" fill="none" stroke-width="9" stroke-linecap="round"/><path class="bras bouge" d="M108 122L74 92" stroke="#D79A6A" stroke-width="8" stroke-linecap="round" style="transform-box:view-box;transform-origin:108px 122px"/><path d="M34 86H72M108 122V136M108 180V214" stroke="#D79A6A" stroke-width="7" stroke-linecap="round" fill="none"/><path class="bob" d="M96 142h24M96 151h24M96 160h24M96 169h24M96 178h24" stroke-width="6" stroke-linecap="round"/><path class="flux f2" d="M50 214V150Q50 100 62 88L74 92L108 122V214"/>
<g class="cache eclat" transform="translate(66 88)"><path d="M0-22L5-7L19-13L9-1L22 7L6 6L2 21L-4 7L-19 12L-9 0L-21-9L-5-6Z" fill="#FFE3A8" stroke="#FFB020" stroke-width="2"/></g>`),
  poser(r, { m = 0, pli = 0, coupe, calibre = 16, chaud = 0, court }) {
    for (let i = 0; i < 3; i++) mettre(r, '.k' + i, 'cache', i >= m);
    const l = r.querySelector('.lame'); l.setAttribute('d', `M50 214Q50 160 ${50 + pli * 30} 108`); l.style.stroke = TEINTE(pli * .7);
    r.querySelector('.bras').style.transform = coupe ? 'rotate(58deg)' : ''; r.querySelector('.manette').style.transform = coupe ? 'translateX(-24px)' : '';
    r.querySelector('.cal').textContent = calibre; r.querySelector('.cable').style.stroke = chaud ? TEINTE(.33 + chaud * .5) : '#B87A4B'; r.querySelector('.aura').style.opacity = chaud;
    r.querySelector('.bob').style.stroke = court ? '#FFB020' : '#8C95AB'; mettre(r, '.eclat', 'cache', !court);
    r.querySelectorAll('.flux').forEach(f => { f.style.opacity = m && !coupe ? 1 : 0; f.style.strokeWidth = 3 + m * 1.6; f.style.animationDuration = `${.9 - m * .2}s`; });
  } };
const GROS = ['Bouilloire', 'Radiateur', 'Sèche-cheveux'];
JEUX.surcharger = c => {
  let m = 0, pli = 0, arret = null, seize = false;
  const n = document.createElement('div'); n.className = 'soiree';
  n.innerHTML = nb(`<div class="jauge"><i></i><span></span></div><div class="puces">${GROS.map((x, i) => `<button class="puce" data-k="${i}"><b>${x}</b><span>9 A</span></button>`).join('')}</div>`); c.panneau.append(n);
  const on = new Set(), maj = () => { m = on.size; $('.jauge i', n).style.width = Math.min(100, m * 9 / 16 * 77.7) + '%'; $('.jauge', n).classList.toggle('trop', m > 1); $('.jauge span', n).textContent = `${m * 9}\u00a0A sur 16`; n.querySelectorAll('.puce').forEach(b => b.setAttribute('aria-pressed', on.has(b.dataset.k))); };
  const etape2 = () => {
    pli = 0; c.poser({}); c.titrer('Et avec un court-circuit ?', 'Le cordon de la bouilloire est écrasé. À l’écran seulement.');
    c.corps2('<button class="btn clair" id="cc">Brancher la bouilloire</button>'); c.dire();
    $('#cc').onclick = () => { c.corps2(''); c.poser({ m: 1, coupe: 1, court: 1 }); son('coupe'); son('grille'); vibrer(120); c.plusTard(() => { c.poser({ m: 1, coupe: 1 }); }, 1400); c.fini('juste', 'Coupé tout de suite.', 'Des centaines d’ampères : un petit aimant ouvre le chemin, sans attendre la lame. <b>En vrai, on ne remonte rien tant que le cordon abîmé est branché.</b>'); };
  };
  arret = boucler(dt => {
    const vise = [0, .1, .45, 1.02][m]; pli += (vise > pli ? Math.min(vise - pli, dt * (m === 3 ? .34 : .5)) : (vise - pli) * dt * 3); c.poser({ m, pli });
    if (pli < 1 || seize) return;
    seize = true; arret(); n.remove(); c.poser({ m, pli: 1, coupe: 1 }); son('coupe'); vibrer(80);
    c.dire('juste', 'Clac !', 'La lame, chauffée par le courant, a plié et libéré le bras : le chemin est ouvert. En vrai, ça peut prendre plusieurs minutes.', ['Et un court-circuit ?', etape2], true);
  });
  n.querySelectorAll('.puce').forEach(b => { b.onclick = () => {
    const k = b.dataset.k; on.has(k) ? on.delete(k) : on.add(k); maj(); son(on.has(k) ? 'clic' : 'coupe');
    c.dire('', ...[['Rien de branché.', ''], ['9 ampères : tranquille.', 'La lame, à l’intérieur, reste presque droite.'], ['18 ampères : un peu trop.', 'La lame chauffe et plie. À ce niveau, il peut tenir très longtemps.'], ['27 ampères : beaucoup trop.', 'Regarde la lame.']][m]);
  }; });
  maj();
};
JEUX.grossir = c => {
  c.poser({ m: 3, coupe: 1, pli: 1 });
  c.points([['disj', 78, 246, 'Remplacer le 16 par un 32']], () => {
    c.points([]); son('clic'); c.poser({ m: 3, calibre: 32 }); c.dire('', 'Tout remarche.', 'Regarde le fil, dans le mur.'); let ch = 0;
    const arret = boucler(dt => { ch = Math.min(1, ch + dt * (REDUIT ? 2 : .5)); c.poser({ m: 3, calibre: 32, pli: .1, chaud: ch }); if (ch < 1) return;
      arret(); son('danger'); vibrer([60, 40, 200]); c.fini('montre', 'Il ne coupe plus. Le fil, lui, chauffe trop.', '27 ampères, dans un fil fait pour 16. Le nouveau en attend 32 : le mur peut prendre feu. <b>Un disjoncteur se choisit pour son fil, et c’est un travail d’électricien.</b>'); });
  }, { nu: true, quoi: 'le 16' });
};

/* ---------- 3. La terre ---------- */
const garde = (x, y, k, cl, signe = '') => `<g class="garde ${cl}" transform="translate(${x} ${y}) scale(${k})"><rect x="-55" y="-70" width="110" height="168" rx="16" fill="#E9ECF3"/><rect x="-55" y="-70" width="110" height="28" rx="13" fill="#C6CCDA"/><text class="t" y="-50" text-anchor="middle" style="font:700 19px Space Grotesk,sans-serif;fill:#14171F">${signe}</text>${visage(0, -10)}<g class="cache dodo"><circle cx="-20" cy="-10" r="14.5" fill="#C6CCDA"/><circle cx="20" cy="-10" r="14.5" fill="#C6CCDA"/><path d="M-30-8q10 8 20 0M10-8q10 8 20 0" fill="none" stroke="#14171F" stroke-width="3" stroke-linecap="round"/></g><path class="bouche" d="M-11 18h22" fill="none" stroke="#14171F" stroke-width="3.5" stroke-linecap="round"/><rect x="-19" y="36" width="38" height="50" rx="8" fill="#8C95AB"/><rect class="manette bouge" x="-14" y="41" width="28" height="19" rx="5" fill="#14171F"/></g>`;
const baisse = (r, cl, oui) => { r.querySelector(cl + ' .manette').style.transform = oui ? 'translateY(21px)' : ''; };
const TERRE = 'M306 232H326Q336 232 336 242V290';
SCENES.carcasse = { svg: svg(`${MUR}${sol(252, '#4A3B32')}<path d="M-900 252H1260" stroke="#7A6855" stroke-width="5"/>
<path d="M62 40H240Q250 40 250 50V96" fill="none" stroke="#D79A6A" stroke-width="6"/><path d="M62 56H226Q236 56 236 66V96" fill="none" stroke="#5FA8D3" stroke-width="6"/><path class="flux tour" d="M62 40H240Q250 40 250 50V100M236 100V66Q236 56 226 56H62"/>
<g class="cache terre-f"><path d="${TERRE}" fill="none" stroke="#1F8A50" stroke-width="9"/><path d="${TERRE}" fill="none" stroke="#FFD277" stroke-width="4" stroke-dasharray="12 12"/><path d="M314 268h44M322 278h28M330 288h12" stroke="#FFD277" stroke-width="4" stroke-linecap="round"/></g>
<rect class="tension" x="194" y="86" width="122" height="170" rx="14" fill="none" stroke="#FF6B61" stroke-width="12" style="filter:blur(5px)"/><rect x="198" y="92" width="112" height="160" rx="10" fill="#C6CCDA"/><rect x="208" y="102" width="92" height="20" rx="5" fill="#8C95AB"/><circle cx="286" cy="112" r="6" fill="#39445F"/><circle cx="254" cy="186" r="38" fill="#8C95AB"/><circle cx="254" cy="186" r="29" fill="#39445F"/><path d="M229 190q12-10 25 0t25 0a29 29 0 0 1-50 0Z" fill="#5FA8D3" opacity=".7"/>
<g class="cache defaut"><path d="M250 92V128Q250 140 238 140H204" fill="none" stroke="#D79A6A" stroke-width="5"/><circle cx="202" cy="140" r="8" fill="#FF6B61"/></g>
<g class="loin">${bonhomme({ tete: [96, 92], cou: [96, 128], hanche: [96, 188], cg: [72, 160], mg: [70, 194], cd: [120, 160], md: [122, 194], pg: [84, 246], pd: [110, 246] })}</g><g class="cache pres">${bonhomme({ tete: [106, 92], cou: [106, 128], hanche: [104, 188], cg: [82, 160], mg: [80, 194], cd: [144, 134], md: [192, 146], pg: [92, 246], pd: [118, 246] })}</g>
${rouge('M202 144L188 146L146 134L108 128L104 188L92 248V400', 'r-toi')}${rouge('M202 140H216V232H326Q336 232 336 242V290', 'r-terre')}${garde(38, 50, .44, 'g1', 'T')}`),
  poser(r, { defaut, terre, touche, coupe }) {
    mettre(r, '.terre-f', 'cache', !terre); mettre(r, '.defaut', 'cache', !defaut); mettre(r, '.pres', 'cache', !touche); mettre(r, '.loin', 'cache', touche);
    r.querySelector('.tour').style.opacity = coupe ? 0 : 1; r.querySelector('.tension').style.opacity = defaut && !coupe && !terre ? 1 : 0;
    r.querySelector('.r-toi').style.opacity = touche && !coupe ? 1 : 0; r.querySelector('.r-terre').style.opacity = defaut && terre && !coupe ? 1 : 0; baisse(r, '.g1', coupe);
  } };
JEUX.relierTerre = c => {
  c.poser({});
  c.points([['machine', 222, 146, 'Toucher la machine']], () => {
    c.points([]); c.poser({ defaut: 1, touche: 1 }); son('danger'); vibrer([60, 40, 200]);
    c.plusTard(() => { c.poser({ defaut: 1, touche: 1, coupe: 1 }); son('coupe'); c.dire('montre', 'Elle semblait normale.', 'Dedans, un fil abîmé touchait le métal. Le gardien a coupé, mais seulement <b>après</b> que tu as pris la décharge.', ['Rejouer avec le fil vert et jaune', relier], true); }, 1100);
  });
  const relier = () => {
    c.poser({ defaut: 1, coupe: 1 }); c.titrer('Relie la machine au sol.', 'À l’écran seulement. En vrai, ce fil passe par le cordon et la prise : on n’en ajoute jamais un soi-même.'); c.dire();
    c.points([['terre', 322, 232, 'Relier la machine à la terre']], () => {
      son('clic'); c.poser({ defaut: 1, terre: 1, coupe: 1 }); c.titrer('Maintenant, remets le courant.', 'À l’écran seulement. Touche la manette du gardien.'); c.dire('juste', 'Le métal a son propre chemin.', 'Le fil abîmé est toujours là.');
      c.points([['gardien', 38, 74, 'Remonter la manette du gardien']], () => {
        c.points([]); c.poser({ defaut: 1, terre: 1 }); son('clic');
        c.plusTard(() => { c.poser({ defaut: 1, terre: 1, coupe: 1 }); son('coupe'); lueur(); c.fini('juste', 'Coupé avant toi.', 'Le courant a filé dans le sol. Le gardien a vu qu’il en manquait, sans que personne touche la machine. <b>En vrai, on ne la rebranche plus : on la fait réparer.</b>'); }, 1000);
      });
    });
  };
};
const socle = (x, tige) => `<rect x="${x}" y="70" width="154" height="154" rx="22" fill="#E9ECF3"/><circle cx="${x + 77}" cy="147" r="60" fill="#C6CCDA"/><circle cx="${x + 77}" cy="147" r="52" fill="#DDE1EA"/><circle cx="${x + 49}" cy="152" r="9" fill="#14171F"/><circle cx="${x + 105}" cy="152" r="9" fill="#14171F"/>${tige ? `<circle cx="${x + 77}" cy="116" r="11" fill="url(#g-metal)" stroke="#5C667E" stroke-width="2"/><circle cx="${x + 74}" cy="113" r="3.5" fill="#fff"/>` : ''}`;
SCENES.socle = { y0: 30, h: 230, svg: svg(`${MUR}${socle(18, true)}${socle(188)}<g class="cache relie"><path d="M95 116V-300" stroke="#1F8A50" stroke-width="9"/><path d="M95 116V-300" stroke="#FFD277" stroke-width="4" stroke-dasharray="12 12"/><circle cx="95" cy="116" r="19" fill="none" stroke="#1F8A50" stroke-width="5"/></g>`, 230), poser(r, { relie }) { mettre(r, '.relie', 'cache', !relie); } };
JEUX.trouverTerre = c => {
  const trou = () => { son('danger'); vibrer([60, 40, 120]); c.dire('danger', 'Jamais rien dans un trou.', 'C’est par là qu’arrive le courant. Cherche une pièce qui dépasse.'); };
  c.points([['t1', 67, 152, 'Trou de gauche'], ['t2', 123, 152, 'Trou de droite'], ['tige', 95, 110, 'La tige de métal'], ['t3', 237, 152, 'Prise de droite, un trou'], ['t4', 293, 152, 'Prise de droite, l’autre trou']], id => {
    if (id !== 'tige') return trou();
    c.points([]); c.poser({ relie: 1 }); son('juste'); c.fini('juste', 'C’est elle.', 'Cette tige est faite pour être reliée au fil vert et jaune. La prise de droite n’en a pas : aucune terre. <b>Et une tige ne prouve pas que le fil est bien relié derrière</b> : seul un électricien peut le mesurer.');
  }, { nu: true, quoi: 'une partie de la prise' });
};

/* ---------- 4. Qui réagit ? ---------- */
SCENES.trio = { y0: 20, h: 240, svg: svg(`${MUR}${sol(236, '#1B2030')}${[62, 180, 298].map((x, i) => `<rect class="cache an${i}" x="${x - 55}" y="38" width="110" height="198" rx="18" fill="#FFB020" fill-opacity=".14" stroke="#FFB020" stroke-width="4"/>`).join('')}${garde(62, 108, .74, 'g-disj', '16 A')}${garde(180, 108, .74, 'g-diff', 'Test')}
<g transform="translate(200 30) scale(.62)">${bonhomme({ tete: [158, 56], cou: [158, 92], hanche: [158, 152], cg: [132, 122], mg: [130, 156], cd: [184, 122], md: [186, 156], pg: [146, 216], pd: [170, 216] })}</g>
${[[62, 'Disjoncteur', 'garde les fils'], [180, 'Différentiel', 'garde les fuites'], [298, 'Toi', 'gardes le reste']].map(([x, a, b]) => `<text class="t" x="${x}" y="204" text-anchor="middle" style="font-size:15px">${a}</text><text x="${x}" y="223" text-anchor="middle" class="t legende2" style="font-size:12.5px;fill:#C6CCDA">${b}</text>`).join('')}<g class="detecteur" transform="translate(239 28)"><path d="M-22-12H22L15 6H-15Z" fill="#E9ECF3"/><circle cy="-3" r="3.500" fill="#E0342F"/><path class="sonne" d="M-10 16q10 9 20 0M-17 25q17 15 34 0" fill="none" stroke="#FFB020" stroke-width="4" stroke-linecap="round"/></g>`, 240),
  poser(r, { qui, muet, fumee }) { // fumee : le détecteur sonne
    r.querySelector('.detecteur').style.display = fumee ? '' : 'none';
    r.querySelectorAll('.legende2').forEach(e => e.classList.toggle('cache', !!muet));
    ['disj', 'diff', 'personne'].forEach((k, i) => mettre(r, '.an' + i, 'cache', qui !== k));
    for (const k of ['disj', 'diff']) { mettre(r, `.g-${k} .dodo`, 'cache', !qui || qui === k); baisse(r, '.g-' + k, qui === k); }
  } };
SCENES.brune = { svg: svg(`${MUR}<circle cx="180" cy="150" r="150" fill="url(#g-halo)"/>${socle(103, true)}<path d="M196 116q42 8 40 44q-10 40-46 30q-22-30 6-74Z" fill="#5B3A22" opacity=".75"/><path d="M150 48q12-14 0-28t0-28M180 42q12-14 0-28t0-28M210 48q12-14 0-28t0-28" fill="none" stroke="#C6CCDA" stroke-width="6" stroke-linecap="round" opacity=".7"/>`), poser() {} };
const ACCIDENTS = [['disj', { m: 3, pli: .6, chaud: .5 }], ['corps', { ici: 'pieds' }], ['ecrase', { v: 100, court: 1 }], ['brune', {}], ['carcasse', { defaut: 1, terre: 1 }], ['multi', { m: ['tele', 'lampe', 'radiateur'] }], ['gardien', { deux: 1 }]];
JEUX.quiReagit = c => {
  const N = { disj: 'le disjoncteur', diff: 'le différentiel', personne: 'personne' };
  const CAS = [['Bouilloire, radiateur et sèche-cheveux, sur trois prises de la même ligne.', 'disj', 'Trop de courant dans le fil : il coupe, parfois après plusieurs minutes.'], ['Quelqu’un touche un fil abîmé, pieds nus.', 'diff', 'Il en manque au retour. Il coupe, mais la personne prend quand même une décharge.'],
    ['Dans un cordon écrasé, les deux fils se touchent.', 'disj', 'Un court-circuit : son aimant coupe tout de suite.'], ['Une prise mal serrée brunit et sent le chaud.', 'personne', 'Le courant est normal, et rien ne manque au retour. Aucun des deux ne voit la chaleur.'],
    ['Un fil touche le métal du lave-linge, bien relié à la terre.', 'diff', 'Le courant file dans le sol : il en manque, il coupe sans attendre que quelqu’un touche.'], ['Une vieille multiprise au cordon trop fin chauffe, avec 14 ampères en tout.', 'personne', 'Pour le disjoncteur, 14 sur 16, tout va bien. Pour ce cordon-là, prévu pour 10, c’est déjà trop.'], ['Quelqu’un touche les deux fils à la fois.', 'personne', 'Le courant passe de l’un à l’autre à travers lui. Rien ne manque : on peut en mourir. Il ne reste que ta prudence.']];
  const reste = [...CAS]; let bons = 0, retours = 0;
  c.corps2(`<div class="accident"></div><div class="deux trois nuit">${[['disj', 'Disjoncteur'], ['diff', 'Différentiel'], ['personne', 'Personne']].map(([k, t]) => `<button class="rep" data-q="${k}">${t}</button>`).join('')}</div>`);
  const montre = oui => { c.panneau.style.display = oui ? '' : 'none'; };
  const suite = () => { montre(true); c.poser({}); const v = cadre(...ACCIDENTS[CAS.indexOf(reste[0])]); v.classList.add('vignette'); v.setAttribute('aria-hidden', 'true'); $('.accident', c.panneau).replaceChildren(v); c.titrer(reste[0][0], `Qui réagit ? Encore ${reste.length}.`); c.dire(); };
  c.panneau.querySelectorAll('.rep').forEach(b => { b.onclick = () => {
    const x = reste.shift(), bon = b.dataset.q === x[1]; montre(false); c.poser({ qui: x[1] }); if (bon) bons++; else if (++retours <= 3) reste.push(x);
    const g = bon ? 'juste' : x[1] === 'personne' ? 'danger' : 'non'; son(bon ? 'juste' : g === 'danger' ? 'danger' : 'faux'); if (g === 'danger') vibrer([60, 40, 120]);
    const v = bon ? 'Exact.' : `Non : ${N[x[1]]}.`;
    reste.length ? c.dire(g, v, x[2], ['Au suivant', suite], true) : c.fini(g, v, x[2]);
  }; });
  suite();
};

/* ---------- 5. L'enquête ---------- */
const LIGNES = [['Lampes', 'Les lampes'], ['Salon', 'Le salon'], ['Bureau', 'Le bureau'], ['Four', 'Le four'], ['Linge', 'Le lave-linge'], ['Ballon', 'Le chauffe-eau']], CASE = i => [112 + (i % 3) * 82, 22 + Math.floor(i / 3) * 130];
SCENES.coffret = { svg: svg(`${MUR}<rect x="4" y="10" width="352" height="280" rx="20" fill="#465372"/><rect x="104" y="14" width="246" height="272" rx="14" fill="#1B2030"/><rect x="12" y="20" width="86" height="72" rx="12" fill="#C6CCDA"/><rect x="34" y="27" width="42" height="42" rx="8" fill="#8C95AB"/><rect class="m-gen bouge" x="39" y="31" width="32" height="17" rx="5" fill="#14171F"/><text class="t" x="55" y="86" text-anchor="middle" style="font-size:12.5px;fill:#14171F">Général</text>
<rect x="12" y="100" width="86" height="180" rx="14" fill="#E9ECF3"/>${visage(55, 126, .74)}<path class="bouche" d="M45 147h20" fill="none" stroke="#14171F" stroke-width="3.5" stroke-linecap="round"/><rect x="34" y="157" width="42" height="74" rx="9" fill="#8C95AB"/><rect class="m-diff bouge" x="39" y="162" width="32" height="28" rx="7" fill="#14171F"/><text class="t" x="55" y="249" text-anchor="middle" style="font-size:12.5px;fill:#14171F">Différentiel</text><circle cx="55" cy="265" r="8" fill="#FFD277" stroke="#C98500" stroke-width="2"/><text class="t" x="55" y="269.5" text-anchor="middle" style="font-size:11px;fill:#14171F">T</text>
${LIGNES.map(([n], i) => { const [x, y] = CASE(i); return `<g class="lg${i}"><rect x="${x}" y="${y}" width="74" height="122" rx="10" fill="#C6CCDA"/><rect class="lum" x="${x}" y="${y}" width="74" height="122" rx="10" fill="#FFE9BF"/><circle cx="${x + 37}" cy="${y + 13}" r="5" fill="#8C95AB"/><circle class="lum" cx="${x + 37}" cy="${y + 13}" r="5" fill="#1F8A50"/><rect x="${x + 21}" y="${y + 25}" width="32" height="64" rx="8" fill="#8C95AB"/><rect class="mg bouge" x="${x + 25}" y="${y + 29}" width="24" height="24" rx="5" fill="#14171F"/><text class="t" x="${x + 37}" y="${y + 110}" text-anchor="middle" style="font-size:14px;fill:#14171F">${n}</text></g>`; }).join('')}<path class="brule" d="M231 30q30 4 28 36t-28 34q-30-2-28-34t28-36ZM216 24q14-10 28 2l-8 20h-14Z" fill="#120C09" opacity=".8" style="filter:blur(5px)"/><path class="brule" d="M231 36q-7-9 0-17t0-15M249 36q-7-9 0-17t0-15" fill="none" stroke="#C6CCDA" stroke-width="4" stroke-linecap="round" opacity=".7"/>`),
  poser(r, { diff, d = [1, 1, 1, 1, 1, 1], coupe, brule }) {
    r.querySelectorAll('.brule').forEach(e => { e.style.display = brule ? '' : 'none'; });
    r.querySelector('.m-gen').style.transform = coupe ? 'translateY(17px)' : '';
    r.querySelector('.m-diff').style.transform = diff ? '' : 'translateY(36px)'; r.querySelector('.bouche').setAttribute('d', diff ? 'M43 145q12 8 24 0' : 'M45 147h20'); r.querySelector('.regard').style.transform = diff ? 'translate(5px,0)' : '';
    d.forEach((x, i) => { r.querySelector('.lg' + i).classList.toggle('on', !!(x && diff)); r.querySelector(`.lg${i} .mg`).style.transform = x ? '' : 'translateY(32px)'; });
  } };
JEUX.enqueter = c => {
  const co = Math.floor(Math.random() * 6), d = [1, 1, 1, 1, 1, 1]; let diff = 0, sauts = 0, trouve = false, occupe = false;
  const maj = () => c.poser({ diff, d }), hautes = () => d.filter(Boolean).length, nom = i => LIGNES[i][1];
  const tombe = apres => { occupe = true; c.plusTard(() => { diff = 0; maj(); son('coupe'); vibrer(80); occupe = false; apres(); }, REDUIT ? 60 : 420); };
  const gagne = () => { if (!diff || d[co] || hautes() < 5) return false; c.points([]); lueur(); son('fete'); c.fini('juste', trouve ? 'Ligne coupable isolée.' : 'Il ne reste qu’elle.', `${nom(co)} reste coupé${co === 0 ? 'es' : ''}, tout le reste remarche. En vrai, le dépanneur irait alors y chercher la fuite, avec ses appareils de mesure.`.replace('lampes reste ', 'lampes restent ')); return true; };
  const jeu = () => c.points([['general', 55, 52, 'Disjoncteur général, en haut'], ['diff', 55, 194, `Différentiel, ${diff ? 'en haut' : 'en bas'}`], ...LIGNES.map((_, i) => { const [x, y] = CASE(i); return [i, x + 37, y + 57, `${nom(i)}, manette ${d[i] ? 'en haut' : 'en bas'}`]; })], id => {
    if (occupe) return;
    if (id === 'general') return c.dire('', 'Le disjoncteur général.', 'Il coupe tout le logement. Souvent, il est à part, près du compteur. Ici, laisse-le en haut.');
    if (id === 'diff') {
      diff = diff ? 0 : 1; maj(); son('clic'); jeu(); c.refocaliser(id);
      if (!diff) return c.dire('', 'Tout est coupé.', '');
      if (d[co]) return tombe(() => { sauts++; jeu(); c.dire(sauts > 1 ? 'danger' : 'non', 'Il recoupe aussitôt.', trouve ? `La coupable est encore en haut. <b>Baisse d’abord sa manette : ${LIGNES[co][0].toLowerCase()}.</b>` : sauts > 1 ? 'Insister ne sert à rien : la fuite est toujours là. <b>Baisse d’abord les six manettes de droite.</b>' : 'La fuite est toujours là. Et si tu baissais d’abord les autres manettes ?'); });
      return gagne() || c.dire('juste', 'Il tient.', trouve ? 'Remonte les autres, sauf la coupable.' : hautes() ? 'La fuite est donc sur une ligne coupée. Remonte-les, une par une.' : 'Tout est coupé derrière lui. Remonte les manettes, une par une.');
    }
    d[id] = d[id] ? 0 : 1; maj(); son(d[id] ? 'clic' : 'coupe'); jeu(); c.refocaliser(id);
    if (d[id] && diff && id === co) return tombe(() => { trouve = true; jeu(); c.dire('juste', `C’est là : ${nom(co).toLowerCase()} !`, 'Dès que tu la remontes, tout recoupe. Baisse-la, puis remonte le différentiel.'); });
    if (gagne()) return;
    if (!diff) return c.dire('', hautes() ? `${hautes()} manette${hautes() > 1 ? 's' : ''} encore en haut.` : 'Tout est en bas.', trouve ? d[co] ? 'Baisse la ligne coupable.' : 'Remonte le différentiel.' : hautes() ? '' : 'Remonte le différentiel.');
    c.dire('', d[id] ? `${nom(id)} : tout va bien.` : `${nom(id)} : coupé.`.replace('lampes : coupé', 'lampes : coupées'), d[id] ? 'Le différentiel tient. À la suivante.' : '');
  }, { nu: true, quoi: 'une manette' });
  maj(); jeu();
};

/* ---------- Textes ---------- */
Object.assign(LECONS, {
  court: {
    titre: 'Le court-circuit', objet: 'À l’écran, écrase un cordon, et regarde le courant s’emballer.',
    accroche: 'Tu pousses l’armoire. Un éclair, un clac, plus de lumière. L’ampoule est intacte. Que s’est-il passé ?',
    sais: 'Sans rien pour le freiner, le courant devient énorme.',
    soir: 'On pousse une armoire, une lampe s’éteint dans un éclair. Pourtant l’ampoule est intacte. Que s’est-il passé ?',
    rappel: { q: 'Tu te souviens ? Pourquoi un court-circuit est-il si violent ?', choix: [
      ['La prise se met à pousser plus fort', 'non', 'Non.', 'Elle pousse toujours pareil. C’est le frein qui a disparu.'],
      ['Plus rien ne freine le courant', 'ok', 'C’est ça.', 'Il revient par le raccourci, et il devient énorme.']] },
    ecrans: [
      { scene: 'ecrase', pose: { v: 100, coupe: 1 }, titre: 'Une armoire posée sur un cordon. Un éclair, un clac, plus de lumière. À ton avis ?', choix: [
        ['L’ampoule a grillé', 'non', '', 'L’ampoule est intacte. Rejoue la scène, et regarde les deux fils.'],
        ['Le courant a pris un raccourci', 'ok', 'Bien vu.', 'Rejoue la scène, au ralenti.'],
        ['Toute la rue est en panne', 'non', '', 'Seule cette pièce est dans le noir. Rejoue la scène, et regarde les deux fils.'],
        ['Je ne sais pas', '', 'On va le voir.', 'Rejoue la scène, au ralenti.']], bouton: 'Rejouer la scène' },
      { scene: 'ecrase', pose: {}, titre: 'Dans le cordon d’une lampe, il y a deux fils.', texte: 'Un pour l’aller, un pour le retour. À l’écran seulement.', jeu: 'ecraser' },
      { scene: 'zigzag', pose: {}, titre: 'L’ampoule freinait. Enlève le frein, petit à petit.', texte: 'Touche le fil en zigzag. À l’écran seulement.', jeu: 'defreiner' },
      { scene: 'ecrase', pose: { v: 100, court: 1 }, titre: 'C’est un court-circuit.', texte: 'Les deux fils se touchent, le courant revient par un raccourci. La prise ne pousse pas plus fort : <b>c’est le frein qui a disparu.</b>', bouton: 'Où ça peut arriver ?' },
      { scene: 'chambre', pose: {}, titre: 'Trouve les cordons à risque.', texte: 'Quatre cordons s’abîment dans cette chambre.', jeu: 'chasser' },
      { scene: 'ecrase', pose: { v: 70 }, apres: { v: 70, hors: 1 }, effet: { geste: ['coupe', 62, 62, 'Général coupé'] }, titre: 'Le cordon de ta lampe est écrasé, sa gaine est ouverte. Elle marche encore. Que fais-tu ?', regle: 'Même lampe éteinte, un fil abîmé peut tuer : on n’en approche pas les doigts.', choix: [
        ['J’entoure la gaine de ruban adhésif', 'danger', 'Danger : tes doigts sont tout près du métal.', 'Et le ruban se décolle, en cachant le problème.'],
        ['Je tire sur le cordon pour le dégager', 'danger', 'Danger : les fils peuvent te toucher.', 'Ou se toucher entre eux.'],
        ['Je coupe le disjoncteur général, puis je la débranche', 'ok', 'Coupé d’abord, débranché ensuite.', 'Sans toucher l’endroit abîmé. Puis on la fait réparer, ou on la jette. <b>Et si ça a déjà fait clac ? Pareil : on ne remonte rien avant.</b>']] }]
  },
  disjoncteur: {
    titre: 'Clac ! Qui a coupé ?', objet: 'À l’écran, fais sauter un disjoncteur, et regarde à l’intérieur.',
    accroche: 'Bouilloire, radiateur, sèche-cheveux. Clac, plus rien. Qui a coupé, et pour protéger quoi ?',
    sais: 'Le disjoncteur coupe quand il y a trop de courant. Il protège les fils.',
    soir: 'Le disjoncteur saute souvent. Un voisin propose d’en mettre un plus gros. Pourquoi est-ce une très mauvaise idée ?',
    rappel: { q: 'Tu te souviens ? Que protège un disjoncteur ?', choix: [
      ['Les gens, contre les décharges', 'danger', 'Danger : il ne protège pas les gens.', 'Le courant qui peut te tuer est bien trop petit pour lui.'],
      ['Les fils, contre trop de courant', 'ok', 'C’est ça.', 'Surtout ceux qu’on ne voit pas, dans les murs.']] },
    ecrans: [
      { scene: 'disj', pose: { m: 3, coupe: 1, pli: 1 }, titre: 'Trois gros appareils sur la même ligne. Clac, plus rien. Que protège ce clac ?', choix: [
        ['Les appareils', 'non', '', 'Les appareils supportaient très bien leur propre courant.'],
        ['Moi', 'non', '', 'Toi, il ne te protège pas. Tu vas voir ce qu’il surveille.'],
        ['Le fil caché dans le mur', 'ok', 'Exact.', 'C’est lui qui porte tout, et personne ne le voit chauffer.'],
        ['Je ne sais pas', '', 'Regarde à l’intérieur.', 'On l’a ouvert, à l’écran seulement.']], bouton: 'Le faire couper' },
      { scene: 'disj', pose: {}, titre: 'Fais-le couper.', texte: 'Le nombre écrit dessus est sa limite : 16 ampères.', jeu: 'surcharger' },
      { scene: 'disj', pose: { m: 1 }, titre: 'C’est un disjoncteur.', texte: 'Le nombre écrit dessus est choisi pour que son fil ne chauffe pas trop. Un peu trop de courant : il attend. Beaucoup trop : il coupe. <b>Énormément trop : il coupe tout de suite.</b>', bouton: 'Et s’il coupe tout le temps ?' },
      { scene: 'disj', pose: { m: 3, coupe: 1, pli: 1 }, titre: '« Mets-en un plus gros », dit le voisin.', texte: 'Essaie son idée, à l’écran seulement : touche le 16.', jeu: 'grossir' },
      { scene: 'disj', pose: { m: 3, coupe: 1, pli: 1 }, apres: { m: 1 }, suite: 'Et moi, il me protège ?', titre: 'Il coupe quand bouilloire, radiateur et sèche-cheveux marchent ensemble. Que fais-tu ?', regle: 'Trop de gros appareils ensemble, c’est trop pour la ligne : il faut lui en demander moins.', choix: [
        ['Je bloque sa manette vers le haut', 'danger', 'Danger : il coupe pour protéger le fil.', 'On ne force jamais une protection.'],
        ['Je n’en allume qu’un à la fois', 'ok', 'Un à la fois, et ça tient.', 'Ou j’en branche un dans une autre pièce. Il coupe encore, ou même tout seul ? Électricien.'],
        ['Je le remonte autant de fois qu’il faut', 'danger', 'Danger : le fil chauffe à chaque fois.', 'Un peu plus que la fois d’avant.']] },
      { scene: 'disj', pose: { m: 1 }, effet: { mot: [255, 36, 'Il ne coupe pas'] }, titre: 'Quelqu’un touche un fil abîmé. Ce disjoncteur le protège-t-il ?', regle: 'Le disjoncteur ne voit que les très gros courants. Pour tuer, il en faut bien moins.', choix: [
        ['Oui, il coupe au moindre problème', 'danger', 'Danger : il ne te protège pas.', 'Quelques centièmes d’ampère peuvent tuer. Lui en attend plus de 16.'],
        ['Non, il ne voit même pas la différence', 'ok', 'Le disjoncteur ne voit rien, et ne coupe pas.', 'C’est le gardien, le différentiel, qui cherche les fuites. Et même lui ne voit pas tout.'],
        ['Oui, s’il est neuf', 'danger', 'Danger : neuf ou vieux, il ne te voit pas.', 'Il ne surveille que le trop-plein de courant.']] }]
  },
  terre: {
    titre: 'Le fil vert et jaune', objet: 'À l’écran, relie une machine au sol, et regarde le gardien réagir avant toi.',
    accroche: 'Un fil vert et jaune part du lave-linge et finit dans le sol. Il ne sert à rien, sauf un jour. Lequel ?',
    sais: 'La terre offre un chemin à la fuite avant toi. Le différentiel coupe.',
    soir: 'Le lave-linge a un fil vert et jaune qui finit dans le sol. Tous les jours, presque rien n’y passe. Alors, à quoi sert-il ?',
    rappel: { q: 'Tu te souviens ? À quoi sert le fil vert et jaune ?', choix: [
      ['À offrir un chemin à la fuite, avant toi', 'ok', 'C’est ça.', 'Et le différentiel coupe aussitôt. Il faut les deux.'],
      ['À donner plus de force à la machine', 'non', 'Non.', 'En temps normal, presque rien n’y passe.']] },
    ecrans: [
      { scene: 'carcasse', pose: { terre: 1 }, titre: 'Un fil vert et jaune part de la machine, passe par la prise et les murs, et finit dans le sol. À quoi sert-il ?', choix: [
        ['À lui donner plus de courant', 'non', '', 'En temps normal, presque rien n’y passe. Enlève-le à l’écran, pour voir. Jamais en vrai.'],
        ['À offrir un autre chemin que toi', 'ok', 'Bien vu.', 'Enlève-le à l’écran, pour comprendre. Jamais en vrai.'],
        ['À vider le courant en trop', 'non', '', 'Il n’y a pas de courant en trop : ce fil sert quand le courant fuit. Enlève-le à l’écran, pour voir. Jamais en vrai.'],
        ['Je ne sais pas', '', 'C’est normal.', 'Enlève-le à l’écran, pour voir. Jamais en vrai.']], bouton: 'L’enlever' },
      { scene: 'carcasse', pose: {}, titre: 'Sans ce fil, touche la machine.', texte: 'À l’écran seulement. De dehors, elle a l’air normale.', jeu: 'relierTerre' },
      { scene: 'carcasse', pose: { terre: 1 }, titre: 'Ce fil s’appelle la terre.', texte: 'Tous les jours, il ne sert à rien. Le jour où un fil touche le métal, il emmène la fuite dans le sol, et le différentiel coupe <b>sans attendre que tu touches</b>. Il faut les deux, en bon état.', bouton: 'Où la voir ?' },
      { scene: 'socle', pose: {}, titre: 'Deux prises. Où est la terre ?', texte: 'Touche-la, à l’écran seulement.', jeu: 'trouverTerre' },
      { scene: 'socle', pose: {}, effet: { vois: [[94, 120, 18]], loin: [[265, 150, 72]] }, suite: 'Et mon chargeur, sans tige ?', titre: 'Ta seule prise libre est celle de droite, sans tige. Tu veux y brancher le lave-linge.', regle: 'Sans la terre, une machine en métal peut tuer, même si elle tourne très bien.', choix: [
        ['S’il tourne, c’est que c’est bon', 'danger', 'Danger : qu’il tourne ne prouve rien.', 'Il tournera très bien. Mais au premier fil abîmé, son métal t’attendra.'],
        ['Avec un adaptateur, ça ira', 'danger', 'Danger : il ne crée pas de terre.', 'Un adaptateur change la forme de la fiche, rien d’autre.'],
        ['Je ne le branche pas là', 'ok', 'Pas de tige, pas de lave-linge.', 'Il lui faut une prise avec la terre. S’il n’y en a pas : électricien.']] },
      { scene: 'bloc', pose: {}, effet: { vois: [[170, 150, 34]] }, titre: 'Ton chargeur de téléphone n’a pas de terre. Est-ce normal ?', regle: 'Un appareil marqué d’un double carré n’a pas besoin de la terre.', choix: [
        ['Non, il faut le jeter', 'non', 'Pas pour ça.', 'Cherche dessus un petit carré dans un carré : c’est le signe de ses deux couches.'],
        ['Oui, il a une autre protection', 'ok', 'Deux carrés, deux couches.', 'Deux couches qui bloquent le courant : si la première lâche, la seconde protège. Le petit carré dans un carré, dessiné dessus, veut dire ça. Un appareil qui a besoin de la terre a une fiche avec un trou pour la tige.']] }]
  },
  personne: {
    titre: 'Qui te protège, là ?', objet: 'Deux gardiens, sept accidents. À toi de dire qui réagit.',
    accroche: 'Un tableau électrique tout neuf surveille ta maison. Quels accidents ne verra-t-il jamais ?',
    sais: 'Le disjoncteur garde les fils, le différentiel garde les fuites. Le reste, c’est toi.',
    soir: 'Une prise chauffe et brunit. Le tableau électrique est tout neuf, et rien ne coupe. Pourquoi ?',
    rappel: { q: 'Tu te souviens ? Une prise mal serrée brunit. Qui coupe ?', choix: [
      ['Le différentiel', 'danger', 'Danger : lui ne voit rien.', 'Il en revient autant qu’il en part.'],
      ['Personne', 'ok', 'C’est ça.', 'Tes yeux et ton nez sont les seuls gardiens. Sans la toucher : disjoncteur général, puis électricien.']] },
    ecrans: [
      { scene: 'trio', pose: {}, titre: 'Un tableau tout neuf, avec ses deux gardiens. Es-tu protégé de tout ?', choix: [
        ['Oui, il est neuf', 'danger', 'Danger : même neuf, il ne voit pas tout.', 'Voyons ce que chacun surveille.'],
        ['Oui, sauf de la foudre', 'non', '', 'Il n’y a pas que la foudre : d’autres dangers sont bien plus près. Voyons ce que chacun surveille.'],
        ['Pas de tout', 'ok', 'Exact.', 'Voyons ce que chacun surveille.'],
        ['Je ne sais pas', '', 'On va voir.', 'Sept accidents, trois réponses.']], bouton: 'Commencer' },
      { grave: 1, scene: 'trio', pose: {}, titre: 'Qui réagit ?', texte: 'Le disjoncteur, le différentiel, ou personne.', jeu: 'quiReagit' },
      { scene: 'trio', pose: { qui: 'personne' }, titre: 'Pour le reste, il n’y a que toi.', texte: 'Une odeur, une chaleur, un grésillement, une trace brune : aucun appareil du tableau ne les sent. <b>Toi, si.</b>', bouton: 'Je vérifie' },
      { scene: 'trio', pose: { qui: 'personne' }, effet: { mot: [121, 38, 'Général coupé'] }, suite: 'Et la nuit, qui veille ?', titre: 'Une prise grésille quand l’aspirateur tourne. Rien n’a coupé. Que fais-tu ?', regle: 'Une prise qui grésille est en train de chauffer, et rien ne coupera à ta place.', choix: [
        ['Rien : le tableau aurait coupé', 'danger', 'Danger : ça chauffe, et personne ne le voit.', 'Un mauvais contact peut brûler sans que rien ne coupe.'],
        ['J’enfonce mieux la fiche', 'danger', 'Danger : tes doigts seraient tout près.', 'Ce contact-là est en train de brûler.'],
        ['J’éteins l’aspirateur et je coupe le disjoncteur général', 'ok', 'Tu éteins, puis tu coupes le général.', 'Puis électricien, avant de se resservir de cette prise. Fumée ou flammes : on sort, 18 ou 112.']] },
      { scene: 'trio', pose: {}, apres: { qui: 'dort', fumee: 1 }, titre: 'Il est 3 heures du matin. Un fil commence à brûler dans le salon. Qui te réveille ?', regle: 'Un feu qui commence ne fait pas de bruit, et quand on dort, on ne sent presque rien.', choix: [
        ['L’odeur', 'danger', 'Danger : l’odeur ne réveille pas.', 'Quand on dort, on ne sent presque rien. La fumée endort encore plus.'],
        ['Le disjoncteur', 'danger', 'Danger : il peut ne rien voir.', 'S’il ne voit pas trop de courant, il ne bouge pas.'],
        ['Le détecteur de fumée', 'ok', 'Il te réveille, s’il marche.', 'En France, il en faut au moins un par logement. On vérifie de temps en temps qu’il sonne, avec son bouton. <b>S’il sonne : tout le monde sort, 18 ou 112.</b>']] }]
  },
  enquete: {
    titre: 'Enquête au tableau', objet: 'Une ligne fait tout couper. Trouve laquelle.',
    accroche: 'Toute la maison s’éteint d’un coup. Dehors, la rue est allumée. Une seule ligne est coupable. Comment un dépanneur la trouve-t-il ?',
    sais: 'Un dépanneur coupe tout, puis remet une ligne à la fois. La coupable se dénonce.',
    soir: 'Une seule ligne, sur six, fait tout couper. Un dépanneur la trouve sans rien démonter, juste avec les manettes. Comment ?',
    rappel: { q: 'Tu te souviens ? Comment un dépanneur trouve-t-il la ligne qui fait tout couper ?', choix: [
      ['Il remonte le différentiel jusqu’à ce qu’il tienne', 'danger', 'Danger : la fuite est toujours là.', 'Insister, c’est la nourrir.'],
      ['Il baisse tout, puis remet une ligne à la fois', 'ok', 'C’est ça.', 'La coupable se dénonce. <b>Chez toi, pas d’enquête</b> : appareils débranchés, on remonte le différentiel une fois. Il retombe ? Électricien.']] },
    ecrans: [
      { scene: 'coffret', pose: { diff: 0 }, titre: 'Toute la maison s’éteint. Dehors, la rue est allumée. Où regardes-tu ?', choix: [
        ['J’attends que ça revienne', 'non', '', 'La rue est allumée : ça vient d’ici.'],
        ['Au tableau électrique', 'ok', 'C’est là qu’on voit qui a coupé.', 'Le différentiel est en bas : il a vu une fuite.'],
        ['Dans chaque prise', 'danger', 'Danger : on ne démonte rien.', 'On regarde seulement les manettes du tableau.'],
        ['Je ne sais pas', '', 'Au tableau.', 'Le différentiel est en bas : il a vu une fuite.']], bouton: 'Mener l’enquête' },
      { scene: 'coffret', pose: { diff: 0 }, titre: 'Tu es le dépanneur. Trouve la ligne qui fuit.', texte: 'Touche les manettes. À l’écran, tu peux te tromper.', jeu: 'enqueter' },
      { scene: 'coffret', pose: { diff: 1 }, titre: 'Isoler, puis remettre une par une.', texte: 'C’est la méthode des dépanneurs, dans une maison ou dans une usine : <b>on coupe le problème en morceaux</b>, et on ne change qu’une chose à la fois. Souvent, il y a plusieurs différentiels : chacun ne coupe qu’une partie du logement.', bouton: 'Et chez moi ?' },
      { grave: 1, titre: 'Chez toi, c’est plus court.', texte: 'L’enquête, c’est le métier de l’électricien. Et on n’ouvre jamais le tableau.', etapes: ['Eau au sol ou près du tableau : on ne touche à rien, électricien.', 'Odeur de brûlé, manette noircie, fil abîmé : on ne remonte rien. Disjoncteur général, électricien.', 'Sinon, mains sèches : on débranche les appareils, et on remonte le différentiel une seule fois.', 'Il retombe ? On le laisse en bas : électricien. Il tient ? L’appareil qui le refait tomber ne se rebranche plus.'], apres: 'Quelqu’un a pris une décharge ? On coupe le disjoncteur général avant de le toucher, puis 15, 18 ou 112. <b>Impossible de couper ? Reste loin et appelle.</b> Fumée ou flammes : tout le monde sort, 18 ou 112.', bouton: 'Dernière question' },
      { scene: 'coffret', pose: { diff: 0, brule: 1, d: [1, 0, 1, 1, 1, 1] }, apres: { diff: 0, coupe: 1, brule: 1, d: [1, 0, 1, 1, 1, 1] }, effet: { vois: [[55, 55, 50, 43]] }, titre: 'Une manette est noircie, et ça sent le brûlé. Que fais-tu ?', regle: 'Une trace de brûlé, ce n’est plus une panne à chercher : c’est un danger à couper.', choix: [
        ['Je la remonte, pour voir', 'danger', 'Danger : ça peut relancer le feu.', 'Quelque chose a déjà brûlé là-dedans.'],
        ['Je coupe le disjoncteur général, électricien', 'ok', 'Coupé, et on n’ouvre rien : électricien.', 'S’il est noirci lui aussi, ou s’il y a de la fumée : on ne touche à rien, tout le monde sort, 18 ou 112.'],
        ['J’essuie le noir avec un chiffon', 'danger', 'Danger : dessous, ça a fondu.', 'Le noir n’est que la trace. Et c’est peut-être encore sous tension.']] }]
  }
});
