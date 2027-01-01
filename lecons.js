// Contenu des 5 leçons. En relecture : aucun professionnel ne l'a encore relu.
// Un écran = { scene, pose, titre, texte, puis : choix (pari, question) | jeu (manipulation) | rien, bouton }.
// Un choix = [libellé, 'ok' | 'non' | 'danger' | '' (pari sans faute), verdict, explication].
const LECONS = {
  lampe: {
    titre: 'La lampe de poche', objet: 'Allume une ampoule, puis éteins-la de trois façons.',
    accroche: 'Tu appuies, ça s’allume. Que se passe-t-il entre les deux ?',
    sais: 'Le courant ne passe que si le chemin fait tout le tour.',
    soir: 'Une pile neuve, une ampoule neuve, un fil entre les deux. Rien ne s’allume. Pourquoi ?',
    rappel: { q: 'Tu te souviens ? Quand la lampe de poche s’allume-t-elle ?', choix: [
      ['Quand la pile touche l’ampoule', 'non', 'Pas tout à fait.', 'Un seul contact ne suffit pas : il faut aussi un retour vers la pile.'],
      ['Quand le chemin fait tout le tour', 'ok', 'C’est ça.', 'De la pile à l’ampoule, puis retour à la pile.']] },
    ecrans: [
      { scene: 'torche', pose: {}, titre: 'Il fait noir. Appuie sur le bouton de la lampe.', texte: 'Tout se passe à l’écran. Rien à brancher chez toi.', jeu: 'allumer' },
      { scene: 'pile', pose: {}, titre: 'Une pile, une ampoule, un fil entre les deux. À ton avis ?', choix: [
        ['Elle s’allume', 'non', '', 'Il y a bien une pile et un fil, mais il manque quelque chose. À toi de trouver quoi.'],
        ['Elle s’allume un peu', 'non', '', 'Il y a bien une pile et un fil, mais il manque quelque chose. À toi de trouver quoi.'],
        ['Elle reste éteinte', 'ok', 'Bien vu.', 'Il manque quelque chose.'],
        ['Je ne sais pas', '', 'Elle reste éteinte.', 'On va voir pourquoi.']], bouton: 'Essayer' },
      { scene: 'pile', pose: {}, titre: 'Ajoute un fil pour allumer l’ampoule.', texte: 'Touche un rond, puis un autre. Tu peux aussi glisser de l’un à l’autre.', jeu: 'relier' },
      { scene: 'pile', pose: { fils: ['dessous-haut', 'bas-cote'] }, titre: 'Le courant fait le tour.', texte: 'Il part d’un bout de la pile, traverse l’ampoule et revient par l’autre bout. Ce tour complet s’appelle un <b>circuit</b>.', bouton: 'Et si je le coupe ?' },
      { scene: 'pile', pose: { fils: ['dessous-haut', 'bas-cote'] }, titre: 'Coupe le chemin aux trois endroits.', texte: 'Retouche un rond pour le rétablir.', jeu: 'ouvrir' },
      { scene: 'torche', pose: { coupe: 1, rouille: 1 }, apres: { coupe: 1, on: 1 }, effet: { vois: [[30, 150, 26]] }, suite: 'Et maintenant, j’éclaire quoi ?', titre: 'Les piles sont neuves, mais un contact est rouillé. Pourquoi ça ne s’allume pas ?', regle: 'Le courant ne passe que si le chemin fait tout le tour.', choix: [
        ['La rouille a vidé les piles', 'non', 'Non, elles sont neuves.', 'Mais leur courant ne peut pas faire le tour.'],
        ['La rouille coupe le chemin', 'ok', 'La rouille coupait le chemin.', 'Une petite coupure suffit. Tu sais maintenant quoi regarder quand une lampe de poche ne marche plus : les contacts.'],
        ['Le courant reste dans l’ampoule', 'non', 'Il ne s’arrête pas en route.', 'S’il ne peut pas revenir, il ne part pas.']] },
      { grave: 1, scene: 'torche', pose: { on: 1, suite: 1 }, titre: 'Regarde ce que ta lampe éclaire.', texte: 'Un oiseau, posé sur un fil électrique. Toi, tu pourrais en mourir. Lui, non. Tu sauras bientôt pourquoi.' }]
  },

  oiseau: {
    titre: 'L’oiseau sur le fil', objet: 'Pose l’oiseau à trois endroits et regarde passer le courant.',
    accroche: 'Un oiseau se pose sur un fil électrique et repart. Toi, tu pourrais en mourir. Quelle est la différence ?',
    sais: 'L’oiseau ne touche qu’un fil. Toi, tu touches toujours autre chose.',
    soir: 'Un oiseau se pose sur une ligne de 20 000 volts et repart tranquille. Toi, tu y resterais. Quelle est la différence ?',
    rappel: { q: 'Tu te souviens ? Pourquoi l’oiseau ne risque-t-il rien sur un seul fil ?', choix: [
      ['Ses pattes bloquent le courant', 'non', 'Non.', 'Elles laissent passer le courant. C’est le chemin qui manque.'],
      ['Il ne touche rien d’autre', 'ok', 'C’est ça.', 'S’il touchait aussi le poteau, le chemin pourrait passer par lui.']] },
    ecrans: [
      { scene: 'ligne', pose: { ou: 'fil' }, titre: 'Ce fil est à 20 000 volts. L’oiseau s’y pose et il ne lui arrive rien. Pourquoi ?', choix: [
        ['Ses pattes bloquent le courant', 'non', '', 'Ses pattes, elles, laissent passer le courant. On vérifie le chemin.'],
        ['Il n’y a pas de courant dans ce fil', 'non', '', 'Du courant, il y en a : cette ligne peut alimenter tout un village.'],
        ['Aucun chemin ne passe par lui', 'ok', 'Bien vu.', 'On le vérifie tout de suite.'],
        ['Je ne sais pas', '', 'C’est normal.', 'Tu vas le voir de tes yeux.']], bouton: 'Essayer' },
      { scene: 'ligne', pose: { ou: 'loin' }, titre: 'Pose l’oiseau aux trois endroits.', texte: 'Le rouge montre le courant qui passe par l’oiseau.', jeu: 'percher' },
      { scene: 'ligne', pose: { ou: 'fil' }, titre: 'Un seul fil : pas de tour.', texte: 'L’oiseau est sauvé parce qu’il ne touche <b>rien d’autre</b>. Dès qu’il touche une deuxième chose, le chemin peut passer par lui.', bouton: 'Et moi ?' },
      { grave: 1, scene: 'peche', pose: {}, titre: 'Il pêche, les pieds par terre, sous la ligne.', texte: 'À l’écran seulement : on ne pêche jamais sous une ligne.', jeu: 'lever' },
      { grave: 1, scene: 'peche', pose: { leve: 68 }, titre: 'Toi, tu touches presque toujours le sol.', texte: 'Même perché ou en bottes, un seul fil peut te tuer. Et près d’une ligne, le courant peut <b>sauter dans l’air</b>, sans que tu la touches.', bouton: 'Je vérifie' },
      { scene: 'ligne', pose: { ou: 'loin', tombee: 1 }, effet: { loin: [[170, 262, 210, 46]], geste: ['appel', 90, 170, '18 ou 112'] }, titre: 'Une ligne est tombée dans un champ. Elle ne fait aucun bruit. Que fais-tu ?', regle: 'Une ligne tombée peut tuer sans qu’on la touche.', choix: [
        ['Je la pousse avec un bâton en bois', 'danger', 'Danger : tu serais bien trop près.', 'Et même le bois peut laisser passer le courant.'],
        ['Je reste loin et j’appelle le 18 ou le 112', 'ok', 'De loin, et au téléphone.', 'Éloigne aussi les autres. Même silencieuse, elle peut être « sous tension », et la terre autour aussi : le courant est prêt à te traverser. <b>Déjà trop près ? Repars à tout petits pas, pieds serrés.</b>'],
        ['Je m’approche pour voir si elle est coupée', 'danger', 'Danger : rien ne se voit.', 'Le sol autour du fil peut suffire à te tuer.']] }]
  },

  ascenseur: {
    titre: 'L’ascenseur attend la porte', objet: 'Trouve ce qui empêche la cabine de partir.',
    accroche: 'Tu appelles l’ascenseur, ta porte est bien fermée, et rien ne bouge. Qui le retient ?',
    sais: 'Une seule porte mal fermée coupe le chemin : l’ascenseur ne part pas.',
    soir: 'Tu appelles l’ascenseur. Ta porte est fermée, le bouton s’allume, rien ne bouge. Il n’est pas en panne. Qui le bloque ?',
    rappel: { q: 'Tu te souviens ? Une porte est mal fermée au 2e étage. Que fait l’ascenseur ?', choix: [
      ['Il part quand même, si ta porte est fermée', 'non', 'Non.', 'Toutes les portes sont sur le même chemin. Une seule suffit à le couper.'],
      ['Il ne part pas', 'ok', 'C’est ça.', 'Un seul endroit coupé, et le courant ne fait plus le tour.']] },
    ecrans: [
      { scene: 'ascenseur', pose: { appel: 1 }, titre: 'Tu es au rez-de-chaussée. Tu as appelé, rien ne bouge. À ton avis ?', choix: [
        ['Le moteur est en panne', 'non', '', 'Le moteur, lui, va très bien. À toi de trouver quoi.'],
        ['Quelque chose l’empêche de partir', 'ok', 'Bien vu.', 'À toi de trouver quoi.'],
        ['Il faut appuyer plus fort', 'non', '', 'Ton appel est bien parti : le voyant est allumé. À toi de trouver quoi.'],
        ['Je ne sais pas', '', 'On va chercher.', 'Regarde bien les étages.']], bouton: 'Chercher' },
      { scene: 'ascenseur', pose: {}, titre: 'Fais descendre la cabine.', texte: 'Touche les portes et le bouton d’appel.', jeu: 'appeler' },
      { scene: 'ascenseur', pose: { porte: 'ok', etage: 0 }, titre: 'Toutes les portes sont sur le même fil.', texte: 'Chaque porte bien fermée laisse passer le courant. Une seule mal fermée coupe le chemin, comme dans une lampe de poche : le moteur n’a plus le droit de partir. Les pros appellent ça une <b>chaîne de sécurité</b>.', bouton: 'Je vérifie' },
      { scene: 'ascenseur', pose: { porte: 'ok', etage: 1, coupe: 1 }, effet: { vois: [[186, 172, 24]], mot: [127, 212, 'Arrêté'] }, suite: 'Et si une porte s’ouvre quand même ?', titre: 'Les portes sont fermées, mais ce fil vient de casser. Que fait l’ascenseur ?', regle: 'Un trou dans le chemin des portes, et l’ascenseur ne part pas.', choix: [
        ['Il part, les portes sont fermées', 'non', 'Non.', 'La machine ne voit pas les portes. Elle sait seulement si le courant fait le tour.'],
        ['Il reste arrêté', 'ok', 'Il reste arrêté, et c’est voulu.', 'Un fil cassé ressemble à une porte ouverte. Dans le doute, la machine s’arrête.'],
        ['Il part, mais lentement', 'non', 'Non.', 'Ici, le chemin est complet ou il est coupé.']] },
      { scene: 'ascenseur', pose: { porte: 'ok', etage: 2, vide: 1 }, apres: { porte: 'ok', etage: 2, vide: 1, recule: 1 }, effet: { loin: [[204, 232, 28, 46]], geste: ['appel', 275, 105] }, suite: 'Et si je suis dedans ?', titre: 'Un verrou a lâché : la porte s’ouvre sur le vide. Que fais-tu ?', regle: 'Une porte ouverte sur le vide peut tuer : personne ne doit s’en approcher.', choix: [
        ['Je me penche pour voir où est la cabine', 'danger', 'Danger : tu peux tomber dans le vide.', 'Et la cabine peut arriver.'],
        ['Je recule et je préviens', 'ok', 'Un pas en arrière, et on prévient.', 'Éloigne aussi les autres. Préviens le gardien ou le numéro affiché. S’il n’y a personne, appelle le 18 ou le 112.'],
        ['Je rappuie et j’attends devant', 'danger', 'Danger : tu restes au bord du vide.', 'Devant un vide ouvert, on n’attend pas : on recule.']] },
      { grave: 1, scene: 'ascenseur', pose: { porte: 'ok', etage: 1 }, titre: 'Et si tu es coincé dedans ?', texte: 'Appuie sur le <b>bouton d’alarme</b> jusqu’à ce qu’on te réponde. Personne, ou un malaise ? Appelle le 18 ou le 112. Ne force jamais la porte, n’essaie pas de sortir seul.' }]
  },

  corps: {
    grave: 1, // toute la leçon : Filou reste sérieux, et la fête de fin est sobre
    titre: 'Quand le chemin passe par toi', objet: 'Trouve les quatre sorties du courant dans une cuisine.',
    accroche: 'Un seul doigt sur un fil abîmé. Tu es comme l’oiseau, non ?',
    sais: 'Ton corps peut compléter le chemin. Le sol, un mur, un robinet : tout peut servir de retour.',
    soir: 'Dans ta cuisine, combien de choses pourraient ramener le courant vers le sol, si tu touchais un fil abîmé ?',
    rappel: { grave: 1, q: 'Tu te souviens ? Pourquoi un seul fil abîmé peut-il te tuer ?', choix: [
      ['Parce que je touche presque toujours autre chose', 'ok', 'C’est ça.', 'Le sol, un mur, un robinet : le chemin passe par toi.'],
      ['Parce que je suis plus lourd qu’un oiseau', 'non', 'Le poids ne compte pas.', 'C’est le chemin qui compte. Toi, tu touches presque toujours autre chose.']] },
    ecrans: [
      { scene: 'corps', pose: {}, titre: 'Le fil de cette lampe est abîmé. Un seul doigt dessus : comme l’oiseau ?', choix: [
        ['Oui : un seul fil, aucun risque', 'danger', 'Danger : cette idée tue.', 'L’oiseau ne touchait rien d’autre. Toi, si.'],
        ['Non : je touche aussi autre chose', 'ok', 'Exact.', 'Cherchons quoi.'],
        ['Je ne sais pas', '', 'On va chercher.', 'C’est toute la leçon.']], bouton: 'Chercher' },
      { scene: 'corps', pose: {}, titre: 'Par où le courant peut-il sortir ?', texte: 'Trouve les quatre sorties.', jeu: 'sorties' },
      { scene: 'corps', pose: { ici: 'pieds' }, titre: 'Ton corps laisse passer le courant.', texte: 'Par la terre, il retourne à sa source : le tour est complet. Aucune position n’est sûre, et <b>effleurer suffit</b>.', bouton: 'Faire le tri' },
      { titre: 'Normal, ou pas touche ?', jeu: 'trier' },
      { scene: 'corps', pose: {}, apres: { coupe: 1 }, effet: { geste: ['coupe', 62, 52, 'Général coupé'] }, suite: 'Et si quelqu’un est pris ?', titre: 'C’est ta lampe. Son fil est abîmé. Que fais-tu ?', regle: 'Même lampe éteinte, le courant peut arriver jusqu’au fil abîmé.', choix: [
        ['J’entoure le fil avec du ruban adhésif', 'danger', 'Danger : le fil reste abîmé dessous.', 'Le ruban se décolle, et il cache le problème.'],
        ['Je l’utilise en évitant l’endroit abîmé', 'danger', 'Danger : un geste distrait suffit.', 'Pense aussi aux enfants et aux animaux.'],
        ['Je coupe le disjoncteur général, je débranche, je ne m’en sers plus', 'ok', 'On coupe d’abord, on débranche ensuite.', 'Comme ça, personne ne touche le fil sous tension. Ensuite, on la fait réparer ou on la remplace.']] },
      { titre: 'Quelqu’un est pris par le courant.', texte: 'Trois gestes, dans cet ordre.', etapes: ['Ne le touche pas : le courant passerait aussi par toi.', 'Au tableau électrique, le boîtier à petits interrupteurs, coupe le disjoncteur général : celui qui éteint tout.', 'Appelle le 15, le 18 ou le 112 et suis leurs consignes.'], apres: 'Impossible de couper ? Reste loin et appelle. Courant coupé, il ne respire plus ? Dis-le : ils te guident pour le massage cardiaque. Même s’il va bien ensuite, il doit voir un médecin.' }]
  },

  guirlande: {
    titre: 'La guirlande', objet: 'Trouve l’ampoule grillée et rallume le sapin.',
    accroche: 'Une ampoule grille, et toute la guirlande s’éteint. Pas chez toi : quand la lampe du salon grille, le frigo continue. Pourquoi ?',
    sais: 'Sur un seul chemin, une ampoule grillée éteint tout. Chacune son chemin : les autres continuent.',
    soir: 'Pourquoi une seule ampoule grillée éteint toute une vieille guirlande, mais pas toute ta maison ?',
    rappel: null,
    ecrans: [
      { scene: 'serie', pose: {}, titre: 'Sur cette vieille guirlande, une seule ampoule grille. Et les autres ?', choix: [
        ['Elles restent allumées', 'non', '', 'Beaucoup croient le contraire. Essaie, tu vas voir.'],
        ['Elles s’éteignent toutes', 'ok', 'Bien vu.', 'Vérifie-le toi-même.'],
        ['Elles brillent un peu moins', 'non', '', 'Essaie, tu vas voir.'],
        ['Je ne sais pas', '', 'On essaie.', 'C’est le plus simple.']], bouton: 'Essayer' },
      { scene: 'serie', pose: {}, titre: 'Touche une ampoule pour la retirer.', texte: 'À l’écran seulement : une vraie guirlande se débranche avant d’y toucher.', jeu: 'retirer' },
      { scene: 'derivation', pose: {}, titre: 'Même geste, dans une maison. Retires-en deux.', texte: 'À l’écran seulement, là aussi.', jeu: 'retirer2' },
      { scene: 'derivation', pose: { otees: [1] }, titre: 'À la suite, ou chacun son chemin.', texte: 'Dans ta maison, chaque appareil a son propre chemin : la cuisine est éteinte, le reste marche. Les pros disent <b>en série</b> pour la guirlande, <b>en dérivation</b> pour la maison.', bouton: 'Passer au défi' },
      { scene: 'serie', pose: { grillee: 3 }, titre: 'Le sapin est éteint. Trouve l’ampoule grillée.', texte: 'Regarde les petits fils dans le verre. Touche la prise ou une ampoule.', jeu: 'reparer' },
      { scene: 'derivation', pose: {}, apres: { grillee: 0 }, effet: { vois: [[120.5, 126, 30, 34]] }, titre: 'La lampe du salon grille. Et la lumière de la cuisine ?', regle: 'Quand chacune a son propre chemin, une ampoule grillée n’éteint qu’elle.', choix: [
        ['Elle s’éteint : c’est la même maison', 'non', 'Non.', 'Même maison, mais pas le même chemin.'],
        ['Elle reste allumée : elle a son propre chemin', 'ok', 'Chaque lampe a son propre chemin.', 'Et pour changer une ampoule au plafond, l’interrupteur ne suffit pas : coupe le disjoncteur général, et laisse-la refroidir.'],
        ['Elle brille plus fort', 'non', 'Non.', 'Elle ne reçoit ni plus ni moins : son chemin n’a pas changé.']] },
      { scene: 'serie', pose: {}, titre: 'Tu l’as rallumé.', texte: 'Regarder, couper, chercher où le chemin s’arrête : un électricien raisonne comme ça. Pour une panne dans tes murs, c’est lui qu’on appelle.', bouton: 'Rallumer la rue' }]
  }
};
const ORDRE_FIN = ['corps', 'guirlande'];

// Cartes du tri (leçon 4) : [libellé, touche autorisée ?, explication, dessin]
const TRI = [
  ['Allumer une lampe en bon état', true, 'Oui. Un appareil en bon état est fait pour être utilisé.', '<path d="M8 11l3-7h6l3 7ZM14 11v7M9 20h10M14 18v2"/>'],
  ['Une prise au cache cassé', false, 'Pas touche. L’intérieur est à portée de doigt. Au tableau électrique (le boîtier à petits interrupteurs), on coupe le disjoncteur général, celui qui éteint tout. Puis on la fait réparer.', '<rect x="4" y="4" width="20" height="20" rx="4"/><circle cx="14" cy="14" r="6"/><path d="M4 9l5 2-2 4 6 1"/><path d="M12 13v2M16 13v2"/>'],
  ['Un appareil qui picote quand on le touche', false, 'Pas touche. Ce picotement, c’est du courant qui passe par toi. On coupe le disjoncteur général et on le fait vérifier.', '<rect x="5" y="4" width="18" height="20" rx="3"/><circle cx="14" cy="15" r="5"/><path d="M8 7h3"/><path d="M1 10l2 2-2 2M27 10l-2 2 2 2"/>'],
  ['Brancher un chargeur en bon état', true, 'Oui, mains sèches. Mais jamais près d’une baignoire ou d’une douche, téléphone compris.', '<rect x="9" y="8" width="10" height="11" rx="2"/><path d="M12 4v4M16 4v4M14 19v2q0 3-4 3H6"/>'],
  ['Un fil coupé qui pend du plafond', false, 'Pas touche. Même lampe éteinte, il peut être sous tension. On coupe le disjoncteur général et on appelle un électricien.', '<path d="M3 4h22M14 4q-4 6 0 11M14 15l-3 4M14 15v6M14 15l4 4"/>']
];
