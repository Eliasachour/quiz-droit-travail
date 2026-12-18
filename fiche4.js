/* Fiche 4 · Pouvoir disciplinaire (même format que fiche1.js) */
window.FICHES = window.FICHES || {};
window.FICHES.f4 = {
  title: "Pouvoir disciplinaire",
  levels: [
    { n: 1, name: "Fondations", desc: "Qui sanctionne, quoi, les lignes rouges" },
    { n: 2, name: "Règles du jeu", desc: "Qualification, échelle, délais, procédure" },
    { n: 3, name: "Approfondissement", desc: "Calendriers, mise à pied, preuve, juge" },
    { n: 4, name: "Cas pratiques", desc: "Le départ de l’atelier, jours ouvrables" }
  ],
  questions: [

    /* ───────────── NIVEAU 1 · FONDATIONS ───────────── */
    {
      id: "d-qui", level: 1, type: "single",
      q: "À qui appartient le pouvoir disciplinaire ?",
      opts: [
        "À l’employeur ou à son délégataire (délégation écrite et précise)",
        "À tout manager de proximité",
        "Au CSE",
        "Au service RH, quelle que soit la délégation"
      ], correct: 0,
      why: { 1: "Le manager de proximité constate et transmet, il ne sanctionne pas sans délégation.", 3: "Les RH qualifient et contrôlent les délais, mais ne décident pas sans habilitation." },
      exp: "Celui qui convoque, entend et notifie doit être habilité : l’employeur ou son délégataire."
    },
    {
      id: "d-roles", level: 1, type: "match",
      q: "Associe chaque acteur à son rôle dans une procédure disciplinaire.",
      pairs: [
        ["Manager de proximité", "Constate, sécurise les faits, recueille les premières explications, transmet"],
        ["RH ou juriste", "Qualifie et contrôle les délais"],
        ["Employeur habilité", "Choisit, signe, assume"]
      ],
      exp: "Le manager n’annonce ni sanction ni « faute grave » à chaud. La qualification vient après l’analyse des faits."
    },
    {
      id: "d-sanction-def", level: 1, type: "single",
      q: "Qu’est-ce qu’une sanction au sens de L. 1331-1 ?",
      opts: [
        "Toute mesure autre qu’une observation verbale, prise à la suite d’un agissement jugé fautif",
        "Seulement le licenciement",
        "Seulement une mesure qui retire du salaire",
        "Toute mesure inscrite au règlement intérieur"
      ], correct: 0,
      exp: "Qu’elle affecte ou non la présence, la fonction, la carrière ou la rémunération. La nature compte, pas l’étiquette."
    },
    {
      id: "d-mail-reproche", level: 1, type: "single", fixed: true,
      q: "Un courriel de reproche ou une « mise en garde » écrite ne peut jamais être une sanction.",
      opts: ["Vrai", "Faux"], correct: 1,
      exp: "Faux. Un reproche écrit sur un comportement jugé fautif peut être une sanction : la nature compte, pas l’étiquette."
    },
    {
      id: "d-observation", level: 1, type: "single",
      q: "Une observation purement verbale est-elle une sanction ?",
      opts: ["Non", "Oui, toujours", "Oui, si elle est faite devant témoins", "Oui, si elle est répétée"], correct: 0,
      exp: "Une observation ou un recadrage purement verbal n’est pas une sanction."
    },
    {
      id: "d-lignes-rouges", level: 1, type: "multi",
      q: "Quelles sont les trois lignes rouges du pouvoir disciplinaire ? (plusieurs réponses)",
      opts: [
        "Pas de sanction pécuniaire (L. 1331-2)",
        "Pas de double sanction pour un même fait",
        "Proportionnalité (L. 1333-2)",
        "Pas de sanction sans témoin",
        "Pas de sanction écrite"
      ], correct: [0, 1, 2],
      why: { 3: "Aucun texte n’impose un témoin.", 4: "L’avertissement est écrit : c’est une sanction licite." },
      exp: "Pas de sanction pécuniaire, pas de double sanction (non bis in idem), proportionnalité."
    },
    {
      id: "d-pecuniaire", level: 1, type: "single",
      q: "Une amende ou une retenue punitive sur le salaire : que risque l’employeur ?",
      opts: [
        "La clause est réputée non écrite, et c’est une infraction pénale (amende de 3 750 €, L. 1334-1)",
        "Rien si elle est prévue au règlement intérieur",
        "Rien si le salarié est d’accord",
        "Une simple remarque de l’inspection du travail"
      ], correct: 0,
      why: { 1: "Même un règlement intérieur ne peut pas prévoir d’amende." },
      exp: "Amendes et retenues punitives sont interdites (L. 1331-2). Infraction pénale : 3 750 € (L. 1334-1)."
    },
    {
      id: "d-double-sanction", level: 1, type: "single", fixed: true,
      q: "Après un avertissement, l’employeur peut licencier pour les mêmes faits, sans fait nouveau.",
      opts: ["Vrai", "Faux"], correct: 1,
      exp: "Faux. Pas de double sanction pour un même fait (non bis in idem), sauf fait nouveau."
    },
    {
      id: "d-insuffisance", level: 1, type: "single",
      q: "Un salarié n’atteint pas l’objectif car il manque de compétence ou de moyens. De quoi s’agit-il ?",
      opts: ["D’une insuffisance professionnelle, pas d’une faute", "D’une faute simple", "D’une faute grave", "D’une faute lourde"], correct: 0,
      exp: "Insuffisance professionnelle : incapacité à atteindre l’attendu, sans refus délibéré. Elle relève de l’accompagnement ou d’un licenciement non disciplinaire."
    },
    {
      id: "d-sante", level: 1, type: "single", fixed: true,
      q: "Un état de santé peut constituer une faute en soi.",
      opts: ["Vrai", "Faux"], correct: 1,
      exp: "Faux : un état de santé n’est jamais en soi une faute. On ne demande ni diagnostic ni contact avec le médecin."
    },
    {
      id: "d-ri-seuil", level: 1, type: "single",
      q: "À partir de quel effectif le règlement intérieur est-il obligatoire ?",
      opts: ["11 salariés", "20 salariés", "50 salariés", "250 salariés"], correct: 2,
      exp: "50 salariés, dans les 12 mois après le seuil (L. 1311-2). Il fixe la nature et l’échelle des sanctions (L. 1321-1)."
    },
    {
      id: "d-echelle", level: 1, type: "order",
      q: "Remets l’échelle des réponses dans l’ordre, de la plus légère à la plus lourde.",
      items: [
        "Observation ou recadrage verbal",
        "Avertissement ou blâme",
        "Mise à pied disciplinaire",
        "Licenciement"
      ],
      exp: "On choisit la réponse la plus utile et proportionnée, prévue par le règlement intérieur quand il est obligatoire. Mutation et rétrogradation se situent entre la mise à pied et le licenciement, avec l’accord du salarié si le contrat change."
    },
    {
      id: "d-dossier", level: 1, type: "multi",
      q: "Quelles sont les quatre questions pour construire un dossier ? (plusieurs réponses)",
      opts: [
        "Quoi ? (décrire le comportement précis, sans étiquette)",
        "Quand ? (fait, découverte, connaissance par la personne habilitée)",
        "Comment le sait-on ? (document, témoin, badge, messagerie)",
        "Que manque-t-il ? (explications, moyens, consignes, contexte)",
        "Qui veut-on sanctionner ?"
      ], correct: [0, 1, 2, 3],
      why: { 4: "On part des faits, pas de la personne." },
      exp: "Le dossier commence par une chronologie et des preuves, pas par le choix d’une sanction. Un indice déclenche une vérification, il ne suffit pas toujours pour sanctionner."
    },
    {
      id: "d-delai-2", level: 1, type: "single",
      q: "Quel est le délai pour engager des poursuites disciplinaires (L. 1332-4) ?",
      opts: ["15 jours", "2 mois", "6 mois", "3 ans"], correct: 1,
      exp: "2 mois, à partir de la connaissance exacte des faits par l’employeur. Sauf poursuites pénales dans le même délai."
    },

    /* ───────────── NIVEAU 2 · RÈGLES DU JEU ───────────── */
    {
      id: "d-cinq-elements", level: 2, type: "multi",
      q: "Quels éléments contrôler avant de qualifier un comportement de faute ? (plusieurs réponses)",
      opts: [
        "La formation reçue",
        "La clarté de la consigne",
        "Les moyens disponibles",
        "La charge de travail",
        "Les pratiques tolérées jusque-là",
        "L’opinion du collègue le plus ancien"
      ], correct: [0, 1, 2, 3, 4],
      why: { 5: "L’ancienneté d’un collègue n’est pas un critère juridique." },
      exp: "Cinq éléments : formation, clarté de la consigne, moyens, charge, pratiques tolérées. Question réflexe : la personne pouvait-elle respecter l’attente, et a-t-elle choisi de ne pas le faire ?"
    },
    {
      id: "d-faute-def", level: 2, type: "match",
      q: "Associe chaque qualification à sa question centrale.",
      pairs: [
        ["Faute simple", "Le comportement justifie-t-il une sanction, voire un licenciement ?"],
        ["Faute grave", "Le maintien dans l’entreprise est-il impossible, même pendant le préavis ?"],
        ["Faute lourde", "Y a-t-il une intention de nuire à l’employeur ?"]
      ],
      exp: "Faute grave : Cass. 27 sept. 2007. Faute lourde : Cass. 22 oct. 2015."
    },
    {
      id: "d-effets-fautes", level: 2, type: "match",
      q: "Associe chaque faute à son effet en cas de licenciement.",
      pairs: [
        ["Faute simple", "Préavis et indemnité de licenciement dus"],
        ["Faute grave", "Ni préavis ni indemnité de licenciement"],
        ["Faute lourde", "Comme la grave, et responsabilité civile du salarié possible"]
      ],
      exp: "Dans tous les cas, l’indemnité compensatrice de congés payés reste due. La preuve de la faute grave ou lourde incombe à l’employeur."
    },
    {
      id: "d-lourde-piege", level: 2, type: "single",
      q: "Un salarié commet une « faute très grave », sans intention de nuire prouvée. Peut-on parler de faute lourde ?",
      opts: [
        "Non : sans intention de nuire prouvée, pas de faute lourde",
        "Oui, la gravité suffit",
        "Oui, si les conséquences sont importantes",
        "Oui, si le salarié a de l’ancienneté"
      ], correct: 0,
      exp: "Pièges : faute lourde ≠ « faute très grave » ; on ne déduit pas la faute grave des seules conséquences ; on n’annonce pas la qualification avant l’entretien."
    },
    {
      id: "d-conges", level: 2, type: "single", fixed: true,
      q: "En cas de faute grave, l’indemnité compensatrice de congés payés n’est plus due.",
      opts: ["Vrai", "Faux"], correct: 1,
      exp: "Faux : elle est toujours due, même en faute grave ou lourde."
    },
    {
      id: "d-mutation", level: 2, type: "single",
      q: "Une mutation disciplinaire modifie le contrat du salarié (Cass. 16 juin 1998). Que faut-il ?",
      opts: [
        "L’accord du salarié ; en cas de refus, une autre sanction est possible après une nouvelle procédure",
        "Rien, c’est un pouvoir de direction",
        "L’accord du CSE",
        "Un délai de 3 ans"
      ], correct: 0,
      exp: "Mutation ou rétrogradation : si le contrat change, il faut l’accord du salarié."
    },
    {
      id: "d-mise-a-pied-ri", level: 2, type: "single",
      q: "À quelle condition une mise à pied disciplinaire est-elle licite (Cass. 26 oct. 2010) ?",
      opts: [
        "Si le règlement intérieur en fixe la durée maximale",
        "Si elle ne dépasse pas 30 jours",
        "Si le salarié l’accepte",
        "Si le CSE la valide"
      ], correct: 0,
      exp: "Quand le règlement intérieur est obligatoire, une sanction autre que le licenciement n’est valable que si elle y est prévue. À Orléans : avertissement, blâme, mise à pied de 5 jours max, licenciement."
    },
    {
      id: "d-orleans-ri", level: 2, type: "multi",
      q: "À Orléans (63 salariés), quelles sanctions le règlement intérieur prévoit-il ? (plusieurs réponses)",
      opts: ["Avertissement", "Blâme", "Mise à pied de 5 jours maximum", "Licenciement", "Amende", "Rétrogradation"],
      correct: [0, 1, 2, 3],
      why: { 4: "L’amende est interdite (L. 1331-2).", 5: "Elle n’est pas prévue à l’échelle d’Orléans." },
      exp: "Avertissement, blâme, mise à pied de 5 jours maximum, licenciement. Obligation de signaler tout départ du poste, sauf urgence."
    },
    {
      id: "d-delai-point", level: 2, type: "single",
      q: "Le délai de 2 mois court à partir de…",
      opts: [
        "La connaissance exacte des faits par l’employeur ou le supérieur hiérarchique",
        "La date des faits, toujours",
        "La fin de l’enquête interne",
        "L’entretien préalable"
      ], correct: 0,
      why: { 1: "Il court de la connaissance, pas de la date des faits." },
      exp: "À partir de la connaissance exacte des faits, pas de leur date. Une enquête interne ne suspend pas le délai automatiquement."
    },
    {
      id: "d-delai-3", level: 2, type: "single",
      q: "Quel est le rôle du délai de 3 ans (L. 1332-5) ?",
      opts: [
        "Une sanction antérieure de plus de 3 ans ne peut plus appuyer une nouvelle sanction",
        "Les poursuites se prescrivent par 3 ans",
        "Le salarié a 3 ans pour contester",
        "Les avertissements sont supprimés au bout de 3 ans, sauf récidive"
      ], correct: 0,
      exp: "Sanction antérieure de plus de 3 ans à l’engagement des poursuites : écartée."
    },
    {
      id: "d-fait-ancien", level: 2, type: "single",
      q: "Un fait ancien de plus de 2 mois peut-il être invoqué ?",
      opts: [
        "Oui, si le comportement s’est poursuivi ou réitéré dans le délai",
        "Non, jamais",
        "Oui, toujours",
        "Oui, s’il est grave"
      ], correct: 0,
      exp: "Un fait ancien peut être rappelé si le comportement s’est poursuivi ou réitéré dans le délai."
    },
    {
      id: "d-faute-grave-delai", level: 2, type: "single",
      q: "Une faute grave invoquée tardivement, sans vérification nécessaire (Cass. 7 avr. 2004) :",
      opts: [
        "Perd sa crédibilité : il faut réagir dans un délai restreint",
        "Reste invocable pendant 2 mois, sans autre condition",
        "Devient automatiquement une faute lourde",
        "Est prescrite après 15 jours"
      ], correct: 0,
      exp: "Une faute grave exige de réagir vite : tarder suggère que le maintien dans l’entreprise n’était pas impossible."
    },
    {
      id: "d-calendrier-av", level: 2, type: "single",
      q: "Un avertissement exige-t-il un entretien préalable ?",
      opts: [
        "Non : un écrit motivé informant des griefs suffit (L. 1332-1)",
        "Oui, toujours",
        "Oui, avec 5 jours ouvrables",
        "Oui, avec assistance d’un conseiller"
      ], correct: 0,
      exp: "Entretien non imposé pour l’avertissement ou une sanction sans incidence sur présence, fonction, carrière, rémunération."
    },
    {
      id: "d-jours-ouvrables", level: 2, type: "single",
      q: "Que sont les jours ouvrables ?",
      opts: [
        "Tous les jours sauf dimanche et fériés habituellement chômés",
        "Du lundi au vendredi",
        "Tous les jours sauf le dimanche, fériés compris",
        "Tous les jours de la semaine"
      ], correct: 0,
      why: { 1: "Ce sont les jours ouvrés, pas les ouvrables : le samedi compte." },
      exp: "Le jour de présentation de la lettre ne compte pas. Un délai qui expire un samedi, dimanche ou férié est prorogé au premier jour ouvrable suivant (R. 1231-1)."
    },

    /* ───────────── NIVEAU 3 · APPROFONDISSEMENT ───────────── */
    {
      id: "d-calendriers", level: 3, type: "match",
      q: "Associe chaque mesure envisagée à sa procédure.",
      pairs: [
        ["Avertissement", "Écrit motivé informant des griefs, entretien non imposé"],
        ["Mise à pied, mutation, rétrogradation", "Convocation, entretien, notification motivée entre 2 jours ouvrables et 1 mois après"],
        ["Licenciement disciplinaire", "Convocation (LRAR ou main propre), 5 jours ouvrables pleins avant l’entretien, notification par LRAR"]
      ],
      exp: "On choisit la procédure selon la mesure la plus lourde que l’on n’exclut pas, au moment de la convocation."
    },
    {
      id: "d-plus-lourde", level: 3, type: "single",
      q: "Tu hésites entre un blâme et un licenciement. Quelle procédure suis-tu dès la convocation ?",
      opts: [
        "Celle du licenciement, la mesure la plus lourde non exclue",
        "Celle de l’avertissement, plus simple",
        "Celle du blâme, puis on verra",
        "Aucune procédure particulière"
      ], correct: 0,
      exp: "On convoque selon la mesure la plus lourde que l’on n’exclut pas. On peut toujours décider plus léger, jamais plus lourd."
    },
    {
      id: "d-licenciement-etapes", level: 3, type: "order",
      q: "Remets dans l’ordre les 6 étapes d’un licenciement disciplinaire.",
      items: [
        "Établir (faits, preuves, règlement intérieur, délais)",
        "Convoquer",
        "Attendre 5 jours ouvrables pleins",
        "Entendre (motifs envisagés, explications)",
        "Décider (requalifier, proportion, habilitation)",
        "Notifier"
      ],
      exp: "La décision reste révisable jusqu’après l’entretien."
    },
    {
      id: "d-notif-delai", level: 3, type: "single",
      q: "Après l’entretien préalable à un licenciement, dans quel délai envoyer la lettre en LRAR ?",
      opts: [
        "Au moins 2 jours ouvrables et au plus 1 mois après l’entretien",
        "Le jour même",
        "Dans les 8 jours",
        "Sous 2 mois"
      ], correct: 0,
      exp: "Entre 2 jours ouvrables et 1 mois après l’entretien. Le délai de 2 mois, lui, concerne l’engagement des poursuites."
    },
    {
      id: "d-assistance", level: 3, type: "single",
      q: "Qui peut assister le salarié à l’entretien préalable à une sanction ?",
      opts: [
        "Une personne de son choix appartenant au personnel de l’entreprise",
        "Un avocat de son choix",
        "Un conseiller du salarié, toujours",
        "Personne"
      ], correct: 0,
      exp: "Un membre du personnel. En licenciement, s’il n’y a pas d’IRP, un conseiller du salarié est possible (mention obligatoire dans la convocation). À Orléans, un CSE existe : membre du personnel seulement."
    },
    {
      id: "d-map-comparaison", level: 3, type: "match",
      q: "Associe chaque caractéristique à la mise à pied conservatoire ou disciplinaire.",
      pairs: [
        ["Mesure provisoire dans l’attente de la décision", "Conservatoire"],
        ["Sanction définitive", "Disciplinaire"],
        ["Payée si la faute grave n’est finalement pas retenue", "Conservatoire"],
        ["Durée plafonnée par le règlement intérieur", "Disciplinaire"],
        ["Justifiée par un maintien immédiat impossible", "Conservatoire"],
        ["Suppose une faute établie et proportionnée", "Disciplinaire"]
      ],
      exp: "La conservatoire n’est ni automatique ni un moyen de gagner du temps ; elle n’a guère de sens pour un salarié déjà en arrêt."
    },
    {
      id: "d-map-conserv-proc", level: 3, type: "single",
      q: "Après une mise à pied conservatoire, peut-on prononcer une sanction définitive sans respecter la procédure ?",
      opts: [
        "Non : pas de sanction définitive sans la procédure de L. 1332-2 (L. 1332-3)",
        "Oui, la mise à pied vaut procédure",
        "Oui, si le salarié l’accepte",
        "Oui, si elle dure moins de 5 jours"
      ], correct: 0,
      exp: "La mise à pied conservatoire est provisoire : la procédure complète reste obligatoire (L. 1332-3)."
    },
    {
      id: "d-controle-juge", level: 3, type: "multi",
      q: "Que peut faire le conseil de prud’hommes face à une sanction ? (plusieurs réponses)",
      opts: [
        "Apprécier la régularité de la procédure",
        "Apprécier si les faits justifient une sanction (L. 1333-1)",
        "Annuler une sanction irrégulière en la forme, injustifiée ou disproportionnée (L. 1333-2)",
        "Prononcer lui-même une sanction plus lourde",
        "Ignorer les éléments fournis par l’employeur"
      ], correct: [0, 1, 2],
      why: { 3: "Le juge contrôle, il ne sanctionne pas à la place de l’employeur.", 4: "L’employeur doit fournir ses éléments : c’est sur eux que le juge apprécie." },
      exp: "L’employeur fournit ses éléments ; le doute profite au salarié. Pour un licenciement, ce sont les règles propres du licenciement (L. 1333-3)."
    },
    {
      id: "d-doute", level: 3, type: "single", fixed: true,
      q: "En cas de doute, il profite à l’employeur.",
      opts: ["Vrai", "Faux"], correct: 1,
      exp: "Faux : le doute profite au salarié."
    },
    {
      id: "d-bareme", level: 3, type: "single",
      q: "Quand le barème d’indemnités de L. 1235-3 est-il écarté ?",
      opts: [
        "En cas de nullité du licenciement (harcèlement, discrimination, liberté fondamentale)",
        "Quand le salarié a plus de 10 ans d’ancienneté",
        "Quand l’entreprise a moins de 11 salariés",
        "Jamais"
      ], correct: 0,
      exp: "Barème selon ancienneté et effectif, écarté en cas de nullité."
    },
    {
      id: "d-preuve", level: 3, type: "single",
      q: "Preuve déloyale ou illicite (Ass. plén. 22 déc. 2023) : quelle est la règle ?",
      opts: [
        "Plus d’exclusion automatique : le juge vérifie qu’elle est indispensable et que l’atteinte est strictement proportionnée",
        "Elle est toujours écartée",
        "Elle est toujours admise",
        "Elle est admise si l’employeur est de bonne foi"
      ], correct: 0,
      exp: "Les témoignages et chronologies écrites restent les plus sûrs."
    },
    {
      id: "d-video", level: 3, type: "single",
      q: "Pour la vidéosurveillance (Cass. 14 févr. 2024), le juge examine…",
      opts: [
        "La légitimité du contrôle, l’existence de moyens moins intrusifs et la proportionnalité",
        "Uniquement si les caméras sont visibles",
        "Uniquement si le salarié est ancien",
        "Rien : la vidéo prouve toujours"
      ], correct: 0,
      exp: "Légitimité, moyens moins intrusifs, proportionnalité."
    },
    {
      id: "d-explications", level: 3, type: "single", fixed: true,
      q: "L’employeur peut annoncer « faute grave » dès le constat des faits, sans attendre l’entretien.",
      opts: ["Vrai", "Faux"], correct: 1,
      exp: "Faux : on n’annonce pas la qualification avant l’entretien. La décision reste révisable jusqu’après l’entretien."
    },

    /* ───────────── NIVEAU 4 · CAS PRATIQUES ───────────── */
    {
      id: "d-nicolas-qualif", level: 4, type: "single",
      q: "Le 29 octobre 2026, Nicolas Perrin dit « Faites sans moi », dépose son badge vers 11 h, envoie un message à 11 h 08 (« Je pars chez le médecin… Lila reprend l’équipe »). Il est en arrêt dès ce jour, malaise confirmé par un témoin. Quelle qualification ?",
      opts: [
        "Faute grave prématurée ; faute lourde exclue (pas d’intention de nuire)",
        "Faute lourde",
        "Abandon de poste caractérisé",
        "Faute grave certaine"
      ], correct: 0,
      why: { 2: "On n’emploie pas d’étiquette dans la description des faits, et un arrêt de travail contredit un abandon." },
      exp: "Prématurée car les faits sont insuffisamment qualifiés (malaise, arrêt de travail). Faute lourde exclue : aucune intention de nuire."
    },
    {
      id: "d-nicolas-delai", level: 4, type: "single",
      q: "L’employeur a eu connaissance des faits le 29 octobre 2026. Date limite pour engager les poursuites ?",
      opts: ["29 novembre 2026", "29 décembre 2026", "29 janvier 2027", "29 octobre 2029"], correct: 1,
      exp: "2 mois à compter de la connaissance : au plus tard le 29 décembre 2026."
    },
    {
      id: "d-nicolas-passe", level: 4, type: "match",
      q: "Passé disciplinaire de Nicolas : que peut-on invoquer ?",
      pairs: [
        ["Avertissement de mars 2023", "Écarté (plus de 3 ans)"],
        ["Avertissement de septembre 2025", "Invocable avec prudence (fait différent)"],
        ["Rappel oral du 6 octobre", "Pas une sanction"]
      ],
      exp: "On compte 3 ans à l’engagement des poursuites. Le rappel verbal n’est pas une sanction."
    },
    {
      id: "d-nicolas-map", level: 4, type: "single",
      q: "L’employeur envisage une mise à pied conservatoire pour Nicolas. Bonne idée ?",
      opts: [
        "Non : faits insuffisamment qualifiés, et salarié déjà en arrêt",
        "Oui, elle est automatique en cas de faute grave",
        "Oui, elle permet de gagner du temps",
        "Oui, pour 2 mois"
      ], correct: 0,
      exp: "La mise à pied conservatoire n’est ni automatique ni un moyen de gagner du temps."
    },
    {
      id: "d-nicolas-decision", level: 4, type: "single",
      q: "Quelle décision recommander pour Nicolas ?",
      opts: [
        "Écarter licenciement et mise à pied conservatoire ; avertissement limité à la phrase et à l’absence de passation, ou recadrage écrit non disciplinaire si la faute reste incertaine ; traiter la prévention à part",
        "Licenciement pour faute grave",
        "Mise à pied de 5 jours",
        "Ne rien faire du tout, sans rien dire"
      ], correct: 0,
      why: { 1: "Disproportionné, et la faute grave est prématurée.", 3: "Tarder trop expose au délai de 2 mois (29 décembre) sans rien traiter, même la prévention." },
      exp: "Prévention : malaise, relais d’équipe, recadrage en public. La proportion tient compte du contexte et du passé."
    },
    {
      id: "d-convocation", level: 4, type: "multi",
      q: "Quelles corrections apporter à la convocation envoyée à Nicolas ? (plusieurs réponses)",
      opts: [
        "Supprimer toute qualification (« abandon de poste », « faute grave »), la mesure étant seulement « envisagée »",
        "Supprimer la mise à pied conservatoire",
        "Fixer l’entretien au mardi 10 novembre au plus tôt",
        "Mentionner l’assistance d’une personne « appartenant au personnel de l’entreprise »",
        "Annoncer d’emblée un licenciement"
      ], correct: [0, 1, 2, 3],
      why: { 4: "La décision se prend après l’entretien, pas avant." },
      exp: "Convocation corrigée : pas de qualification, pas de MAP conservatoire, entretien le 10 novembre au plus tôt, assistance par un membre du personnel (un CSE existe à Orléans)."
    },
    {
      id: "d-jours-calcul", level: 4, type: "single",
      q: "Lettre de convocation présentée le lundi 2 novembre. À quelle date l’entretien peut-il avoir lieu au plus tôt (5 jours ouvrables pleins, 11 novembre férié) ?",
      opts: ["Samedi 7 novembre", "Lundi 9 novembre", "Mardi 10 novembre", "Mercredi 11 novembre"], correct: 2,
      why: { 0: "Le jour de présentation ne compte pas, et le délai doit être plein.", 1: "Le délai expire un samedi : il est prorogé au lundi 9, et l’entretien ne peut avoir lieu qu’après." },
      exp: "Jours : 3, 4, 5, 6, 7 (samedi). Délai prorogé au lundi 9 (R. 1231-1). Entretien au plus tôt mardi 10. Le 11 novembre est férié."
    },
    {
      id: "d-deux-fautes", level: 4, type: "single",
      q: "Deux fautes : l’une il y a 3 mois, l’autre la semaine dernière. Peut-on sanctionner la plus ancienne ?",
      opts: [
        "Elle ne peut pas être invoquée seule (> 2 mois), mais peut être rappelée si le comportement s’est poursuivi ou réitéré dans le délai",
        "Oui, séparément",
        "Non, elle est définitivement prescrite et ne peut jamais être mentionnée",
        "Oui, dans les 3 ans"
      ], correct: 0,
      why: { 3: "3 ans, c’est pour l’antériorité des sanctions, pas pour les faits." },
      exp: "On distingue prescription des faits (2 mois) et mémoire disciplinaire (3 ans)."
    },
    {
      id: "d-risque", level: 4, type: "single",
      q: "Pour conclure une analyse disciplinaire, comment raisonner en risque (MBA 2) ?",
      opts: [
        "Pour chaque option : qui peut contester, sur quel fondement, avec quelle probabilité, pour quel coût ; conclure par ce que l’on fait, à quelles conditions, qui valide, plan B",
        "Choisir l’option la plus sévère pour marquer le coup",
        "Choisir l’option la moins chère",
        "Éviter toute décision écrite"
      ], correct: 0,
      exp: "Raisonnement en risque et 4C : risque résiduel, coût, climat, capacité d’exécution."
    },
    {
      id: "d-six-questions", level: 4, type: "order",
      q: "Dernière question. Remets dans l’ordre les 6 questions à se poser avant toute sanction.",
      items: [
        "Faits : que puis-je décrire, dater, prouver ?",
        "Faute : pouvait-il respecter l’attente et a-t-il choisi de ne pas le faire ?",
        "Délai : qui a su quoi et quand ? 2 mois et 3 ans respectés ?",
        "Proportion : réponse utile, cohérente avec le passé, prévue par le règlement intérieur ?",
        "Procédure : calendrier, assistance, personne habilitée ?",
        "4C : risque résiduel, coût, climat, capacité d’exécution ?"
      ],
      exp: "Une procédure ne rattrape pas un défaut de fond : on traite le fond d’abord, puis la forme."
    }
  ]
};
