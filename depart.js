// Le point de départ : une question, puis, pour qui a des bases, un petit test qui monte de quartier en quartier.
// Règles : rien n'est compté comme fait ; les leçons passées restent jouables ; les leçons de sécurité ne se passent jamais.
const SURETE = ['oiseau', 'corps', 'multiprise', 'gardien', 'terre', 'personne', 'enquete', 'trottinette']; // les autres dangers (ressort du garage, incendie…) reviennent par les cartes « Vrai ou mythe ? »
const dispensee = id => { const k = qDe(id); return k >= 0 && k < (etat.depart ?? 0) && !SURETE.includes(id) && !etat.faites.includes(id); };
const JNSP = ['Je ne sais pas', '', 'Pas de souci.', 'C’est exactement ce qu’une leçon va te montrer.'];
// Deux questions par quartier. pts : on touche le dessin ; choix : on choisit une phrase. Un seul essai.
const TOURNEE = [
  [{ scene: 'deux', pose: {}, titre: 'Aucune ampoule ne s’allume. Pourquoi ?', texte: 'Touche l’endroit en cause.', pts: [['pile', 90, 172, 'La pile'], ['g', 184, 104, 'L’ampoule de gauche'], ['d', 278, 104, 'L’ampoule de droite'], ['inter', 211, 226, 'L’interrupteur']], bon: ['inter'], oui: ['C’est ça.', 'L’interrupteur est ouvert : le chemin ne fait plus le tour.'], non: 'Le chemin est ouvert en bas, à l’interrupteur. Le courant ne peut pas faire le tour.' },
    { scene: 'ligne', pose: { ou: 'fil' }, titre: 'Un oiseau se pose sur un fil à 20 000 volts. Pourquoi ne risque-t-il rien ?', choix: [
      ['Ses pattes sont isolantes', 'non', 'Non.', 'C’est une histoire de chemin : par lui, le courant ne va nulle part.'],
      ['Par lui, le courant ne va nulle part', 'ok', 'Exact.', 'Il ne touche qu’un seul fil. Toi, tu touches toujours autre chose : un seul fil peut te tuer.'],
      ['Les fils sont dans une gaine épaisse', 'non', 'Le plus souvent, ils sont nus.', 'C’est une histoire de chemin : par lui, le courant ne va nulle part.'], JNSP] }],
  [{ scene: 'multi', pose: { m: ['tele', 'box', 'lampe', 'bouilloire', 'radiateur'] }, titre: 'Cette multiprise est trop chargée. Qu’est-ce qu’on branche ailleurs ?', choix: [
      ['La télé et la box', 'non', 'Elles consomment très peu.', 'Ce sont les appareils qui chauffent, comme la bouilloire et le radiateur, qui pèsent lourd.'],
      ['La bouilloire et le radiateur', 'ok', 'Exact.', 'Ce qui chauffe consomme beaucoup : environ 2 000 watts chacun. Et la multiprise additionne.'],
      ['La lampe et la télé', 'non', 'Elles consomment très peu.', 'Ce sont les appareils qui chauffent, comme la bouilloire et le radiateur, qui pèsent lourd.'], JNSP] },
    { scene: 'compte', pose: {}, titre: 'Le courant traverse l’ampoule, puis revient à la pile. Au retour, il y en a…', choix: [
      ['Moins : l’ampoule en a pris', 'non', 'Beaucoup le croient.', 'Il en revient exactement autant. L’ampoule prend de l’énergie, pas du courant.'],
      ['Autant qu’à l’aller', 'ok', 'Exact.', 'Rien ne se perd en route.'],
      ['Plus : il a pris de la vitesse', 'non', 'Non.', 'Il en revient exactement autant qu’il en est parti.'], JNSP] }],
  [{ scene: 'coffret', pose: { diff: 1 }, titre: 'Quelqu’un touche une machine dont le courant s’échappe. Quelle manette doit tomber ?', texte: 'Touche-la.', pts: [['general', 55, 52, 'Le disjoncteur général'], ['diff', 55, 176, 'Le différentiel'], ['lampes', 148, 80, 'Le disjoncteur des lampes'], ['linge', 230, 210, 'Le disjoncteur du linge']], bon: ['diff'], oui: ['C’est lui.', 'Il compare ce qui part et ce qui revient. S’il en manque, il coupe.'], non: 'C’est le différentiel : lui seul compare ce qui part et ce qui revient.' },
    { scene: 'trio', pose: { muet: 1 }, titre: 'Tu touches les deux fils d’une prise à la fois. Qui te protège ?', choix: [
      ['Le disjoncteur', 'non', 'Non.', 'Pour lui, tu es un petit appareil comme un autre. Personne ne coupe.'],
      ['Le différentiel', 'non', 'Non.', 'Rien ne s’échappe : tout ce qui part revient. Il ne voit rien.'],
      ['Personne', 'ok', 'Exact, hélas.', 'Aucun appareil ne te distingue d’une lampe. Il n’y a que toi.'], JNSP] }],
  [{ scene: 'dynamo', pose: { ang: .5, l: 1, p: .6 }, titre: 'Il n’y a pas de pile, et l’ampoule s’allume quand même. Qui pousse le courant ?', texte: 'Touche-le.', pts: [['aimant', 120, 145, 'L’aimant qui tourne'], ['ampoule', 280, 104, 'L’ampoule'], ['cadran', 283, 256, 'Le cadran']], bon: ['aimant'], oui: ['C’est lui.', 'Un aimant qui tourne près d’un fil enroulé pousse le courant.'], non: 'C’est l’aimant : quand il tourne près d’un fil enroulé, il pousse le courant.' },
    { scene: 'bloc', pose: {}, titre: 'À part baisser la tension, que fait le chargeur de ton téléphone ?', choix: [
      ['Il met du courant en réserve', 'non', 'Non.', 'Il fait passer le courant toujours dans le même sens. La réserve, c’est la batterie.'],
      ['Il accélère le courant', 'non', 'Non.', 'Il fait passer le courant toujours dans le même sens.'],
      ['Il fait passer le courant toujours dans le même sens', 'ok', 'Exact.', 'À la prise, il va et vient. Une batterie veut un sens unique.'], JNSP] }],
  [{ scene: 'relais', pose: { p: 1, muet: 1 }, titre: 'Tu appuies sur le petit bouton. Qu’est-ce qui va tirer la lame, et lancer le gros moteur ?', texte: 'Touche-le.', pts: [['pile', 44, 203, 'La pile'], ['aimant', 163, 157, 'Le fil enroulé'], ['moteur', 291, 116, 'Le moteur'], ['prise', 324, 238, 'La prise']], bon: ['aimant'], oui: ['C’est lui.', 'Le petit courant en fait un aimant, et l’aimant tire la lame.'], non: 'C’est le fil enroulé : le petit courant en fait un aimant, et l’aimant tire la lame.' },
    { scene: 'portail', pose: { g: .5, s: 23 }, titre: '« Je me ferme si 20 secondes ont passé … si le rayon est libre. » Quel mot faut-il, pour ne blesser personne ?', choix: [
      ['OU', 'non', 'Aïe.', 'Avec OU, une seule raison suffit : il se fermerait sur quelqu’un.'],
      ['ET', 'ok', 'Exact.', 'Il faut les deux raisons à la fois. Et le rayon ne voit qu’une ligne : on ne passe jamais quand il se ferme.'],
      ['Les deux mots marchent', 'non', 'Non.', 'Avec OU, il se fermerait sur quelqu’un. Il faut ET.'], JNSP] }]];

JEUX.toucher = (c, e) => {
  const finir = (id) => {
    const ok = e.bon.includes(id); e.note(ok); c.points([]); c.corps2(''); son(ok ? 'juste' : id ? 'faux' : 'clic');
    c.fini(ok ? 'juste' : id ? 'non' : '', ok ? e.oui[0] : id ? 'Pas tout à fait.' : 'Pas de souci.', ok ? e.oui[1] : e.non, e.bouton);
  };
  c.points(e.pts, finir, { silence: true }); c.corps2('<button class="btn clair" id="sais-pas">Je ne sais pas</button>'); $('#sais-pas').onclick = () => finir(null);
};

function bienvenue() {
  app.className = '';
  app.innerHTML = nb(`<header class="ciel nouvelle"><div class="tete"><span class="logo">${icone('eclair')}</span>Elec learning${boutonSon()}</div><h1>L’IA ne réparera pas l’ascenseur.</h1><p>Toi, tu sauras pourquoi il s’est arrêté, en 5 minutes par jour. Filou, la luciole, t’accompagne. Ici, on apprend à comprendre : on n’ouvre rien, on ne répare rien.</p></header>
<main class="corps" id="accueil"><section class="suite"><h2>Où en es-tu avec l’électricité ?</h2><div class="choix"><button class="rep grande" id="zero"><span>Je pars de zéro<small>On commence avec une pile et une ampoule.</small></span></button><button class="rep grande" id="bases"><span>J’ai déjà des bases<small>Un petit test pour trouver où commencer. Il s’arrête à la première erreur, c’est normal.</small></span></button></div></section>${DONNEES}</main>`);
  $('.ciel').append(cadre('rue', {})); FILOU.placer($('.ciel h1'), 'joie'); FILOU.vers('joie', 2500);
  $('#zero').onclick = () => { son('clic'); partirDe(0); }; $('#bases').onclick = () => { son('clic'); tester(); };
  scrollTo(0, 0);
}
// On arrive dans la ville : elle défile dans le noir, de l'horizon jusqu'à la première ampoule.
function partirDe(k) {
  etat.depart = k; garder(); accueil('ville'); const el = $('.ampoule.ici'); viser($('h1'));
  if (REDUIT || !el) return; scrollTo(0, 0); setTimeout(() => $('.ampoule.ici') === el && montrerAmpoule(el, true), 500);
}
function tester() {
  const poserQ = (k, j) => {
    let ok = false; const q = TOURNEE[k][j];
    const e = { ...q, texte: `Question ${k * 2 + j + 1} sur ${TOURNEE.length * 2}. ${q.texte ?? ''}`, bouton: 'Continuer', note: x => { ok = x; if (!x) e.bouton = 'Voir où je commence'; }, ...(q.choix ? {} : { jeu: 'toucher' }) };
    jouer('depart', true, { ecrans: [e], pas: [k, TOURNEE.length, QUARTIERS[k].nom], fini: () => !ok ? resultat(k) : j ? franchi(k) : poserQ(k, 1) });
  };
  const franchi = k => jouer('depart', true, { ecrans: [{ scene: QUARTIERS[k].scene, pose: { fait: QUARTIERS[k].lecons.slice(0, 4), neuve: QUARTIERS[k].lecons[4] }, titre: `${QUARTIERS[k].nom} : tu connais.`, texte: k < TOURNEE.length - 1 ? `On monte d’un cran : ${minuscule(QUARTIERS[k + 1].nom)}.` : 'Tu es arrivé en haut du test.', bouton: k < TOURNEE.length - 1 ? 'Continuer' : 'Voir où je commence' }], pas: [k + 1, TOURNEE.length, QUARTIERS[k].nom], fini: () => k < TOURNEE.length - 1 ? poserQ(k + 1, 0) : resultat(k + 1) });
  poserQ(0, 0);
}
const minuscule = t => t.replace(/^L(?=[’ae])/, 'l');
function resultat(k) {
  const deja = etat.depart ?? 0, garde = k <= deja && (deja || etat.faites.length), K = Math.max(k, deja), Q = QUARTIERS[K]; // refaire le test ne referme jamais rien
  const reste = QUARTIERS.slice(0, K).flatMap(q => q.lecons).filter(id => !etat.faites.includes(id)), surs = reste.filter(id => SURETE.includes(id)).length, libres = reste.length - surs;
  const titre = garde ? 'Tu continues où tu en étais.' : !K ? 'Ta première lumière est dans la rue.' : surs ? `D’abord la sécurité, puis ${minuscule(Q.nom)}.` : `Tu peux commencer par ${minuscule(Q.nom)}.`;
  const texte = garde ? '<p>Rien ne change : tes lumières restent allumées, et ta prochaine leçon t’attend.</p>' : !K ? '<p>Les bases se construisent dans l’ordre, et ça va vite : cinq leçons de quatre minutes.</p>'
    : `${surs ? `<p><b>${surs > 1 ? `${surs} leçons de sécurité t’attendent` : 'Une leçon de sécurité t’attend'} d’abord.</b> Même les professionnels révisent la sécurité : personne ne la saute.</p>` : ''}${libres ? `<p>${libres > 1 ? `Tu peux sauter ${libres} leçons. Elles restent ouvertes : joue-les` : 'Tu peux sauter une leçon. Elle reste ouverte : joue-la'} quand tu veux.</p>` : ''}`;
  app.className = '';
  app.innerHTML = nb(`<div class="lueur"></div><header class="ciel"><div class="tete"><span class="logo">${icone('eclair')}</span>Ton point de départ${boutonSon()}</div><h1>${titre}</h1></header><main class="corps"><section class="suite">${texte}
<button class="btn" id="partir">${garde ? 'Retour à la ville' : !K ? 'Entrer dans la ville' : surs ? 'Commencer par la sécurité' : 'Commencer ici'}</button>${K && !garde ? '<button class="btn clair" id="zero">Je préfère partir du début</button>' : ''}</section></main>`);
  $('.ciel').append(cadre(Q.scene, { fait: etat.faites })); setTimeout(() => { son('allume'); lueur(); }, 350);
  $('#partir').onclick = () => { son('clic'); partirDe(K); }; if ($('#zero')) $('#zero').onclick = () => { son('clic'); partirDe(0); };
  scrollTo(0, 0); viser($('h1'));
}
