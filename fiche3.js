/* Fiche 3 · Durée du travail (même format que fiche1.js) */
window.FICHES = window.FICHES || {};
window.FICHES.f3 = {
  title: "Durée du travail",
  levels: [
    { n: 1, name: "Fondations", desc: "Les seuils à connaître par cœur" },
    { n: 2, name: "Règles du jeu", desc: "Maxima, contingent, nuit, repos" },
    { n: 3, name: "Calculs et preuves", desc: "Temps partiel, aménagement, forfaits, preuve" },
    { n: 4, name: "Cas pratiques", desc: "Kevin, Nadia, Rémi, Yannick, décembre" }
  ],
  questions: [

    /* ───────────── NIVEAU 1 · FONDATIONS ───────────── */
    {
      id: "etages", level: 1, type: "match",
      q: "Associe chaque « étage » de règles à son contenu.",
      pairs: [
        ["Ordre public", "Personne n’y déroge (48 h par semaine, 11 h de repos, 6 jours max, pause de 20 min dès 6 h)"],
        ["Champ de la négociation", "Un accord fixe, dans les bornes de la loi (taux des HS ≥ 10 %, contingent, aménagement, prévenance)"],
        ["Supplétif", "À défaut d’accord (+25 % puis +50 %, contingent de 220 h, 1/10 d’heures complémentaires)"]
      ],
      exp: "Toujours dans cet ordre : on repère l’ordre public, puis ce qu’un accord peut fixer, puis la règle supplétive. L’accord d’entreprise prime sur la branche dans le champ négocié (L. 2253-3), même moins favorable, jamais sous l’ordre public."
    },
    {
      id: "legale-35", level: 1, type: "single",
      q: "Quelle est la durée légale du travail ?",
      opts: ["32 heures par semaine", "35 heures par semaine", "39 heures par semaine", "40 heures par semaine"], correct: 1,
      exp: "35 h par semaine (L. 3121-27). Toute heure au-delà est une heure supplémentaire (L. 3121-28)."
    },
    {
      id: "decompte-semaine", level: 1, type: "single",
      q: "Sur quelle période décompte-t-on les heures supplémentaires, sauf aménagement du temps de travail ?",
      opts: [
        "Par semaine, de lundi 0 h à dimanche 24 h",
        "Par mois civil",
        "Par jour",
        "Sur l’année, toujours"
      ], correct: 0,
      exp: "Par semaine. Une semaine creuse n’efface pas une semaine chargée, sauf aménagement."
    },
    {
      id: "mensuel", level: 1, type: "single",
      q: "Combien d’heures par mois pour un salarié à temps plein (mensualisation) ?",
      opts: ["140 h", "151,67 h", "160 h", "169 h"], correct: 1,
      exp: "151,67 h par mois (35 × 52 ÷ 12). Annuellement : 1 607 h. Être à temps plein ≠ faire exactement 35 h chaque semaine."
    },
    {
      id: "annuel", level: 1, type: "single",
      q: "Quel est le seuil annuel de la durée légale (utile en cas d’aménagement) ?",
      opts: ["1 507 h", "1 607 h", "1 707 h", "1 807 h"], correct: 1,
      exp: "1 607 heures sur un an."
    },
    {
      id: "semaine-creuse", level: 1, type: "single", fixed: true,
      q: "Une semaine à 30 h efface les 5 heures en trop de la semaine précédente.",
      opts: ["Vrai", "Faux"], correct: 1,
      exp: "Faux, sauf aménagement du temps de travail. Le décompte se fait semaine par semaine."
    },
    {
      id: "majorations", level: 1, type: "single",
      q: "À défaut d’accord, quelles majorations pour les heures supplémentaires ?",
      opts: [
        "+25 % de la 36e à la 43e heure, +50 % ensuite",
        "+10 % de la 36e à la 43e heure, +25 % ensuite",
        "+50 % dès la 36e heure",
        "+100 % dès la 36e heure"
      ], correct: 0,
      exp: "+25 % de la 36e à la 43e heure, +50 % au-delà. L’accord de 1999 de l’ameublement ne fixe pas de taux propre. Un accord peut fixer un autre taux, jamais sous 10 %."
    },
    {
      id: "repos-11", level: 1, type: "single",
      q: "Quel repos quotidien minimal entre deux journées de travail ?",
      opts: ["8 heures", "9 heures", "11 heures consécutives", "13 heures"], correct: 2,
      exp: "11 h consécutives (12 h pour les moins de 18 ans)."
    },
    {
      id: "repos-35", level: 1, type: "single",
      q: "Quel repos hebdomadaire minimal ?",
      opts: ["24 heures", "35 heures consécutives", "48 heures", "11 heures"], correct: 1,
      why: { 0: "24 h, c’est le repos hebdomadaire seul : on y ajoute les 11 h de repos quotidien." },
      exp: "24 h + 11 h = 35 heures consécutives, avec 6 jours de travail au maximum, le dimanche en principe."
    },
    {
      id: "pause-20", level: 1, type: "single",
      q: "À partir de quelle durée de travail une pause de 20 minutes consécutives est-elle due ?",
      opts: ["4 heures", "6 heures", "8 heures", "10 heures"], correct: 1,
      exp: "20 min consécutives dès 6 h de travail."
    },
    {
      id: "amplitude", level: 1, type: "single",
      q: "Quelle est l’amplitude maximale d’une journée (de la prise de poste à la fin du dernier service, coupures comprises) ?",
      opts: ["10 heures", "11 heures", "13 heures", "24 heures"], correct: 2,
      exp: "24 − 11 = 13 heures : ce que laisse le repos quotidien de 11 h."
    },
    {
      id: "six-jours", level: 1, type: "single",
      q: "Combien de jours de travail consécutifs au maximum par semaine ?",
      opts: ["5 jours", "6 jours", "7 jours", "Aucune limite"], correct: 1,
      exp: "6 jours maximum : il faut un repos hebdomadaire de 35 h consécutives."
    },
    {
      id: "hs-max", level: 1, type: "single", fixed: true,
      q: "Une heure supplémentaire, même payée, permet de dépasser un maximum de durée.",
      opts: ["Vrai", "Faux"], correct: 1,
      exp: "Faux : une HS, même payée, ne permet jamais de dépasser un maximum."
    },
    {
      id: "criteres-effectif", level: 1, type: "multi",
      q: "Quels sont les critères cumulatifs du temps de travail effectif (L. 3121-1) ? (plusieurs réponses)",
      opts: [
        "Être à la disposition de l’employeur",
        "Se conformer à ses directives",
        "Ne pas pouvoir vaquer librement à des occupations personnelles",
        "Être dans les locaux de l’entreprise",
        "Être rémunéré"
      ], correct: [0, 1, 2],
      why: { 3: "On peut être en travail effectif hors des locaux (chantier). Et être dans les locaux ne suffit pas.", 4: "La rémunération n’est pas un critère du temps de travail effectif." },
      exp: "Trois critères cumulatifs : à la disposition de l’employeur, se conforme à ses directives, ne peut vaquer librement."
    },
    {
      id: "taux-plancher", level: 1, type: "single",
      q: "Un accord peut modifier le taux de majoration des heures supplémentaires, mais jamais en dessous de…",
      opts: ["5 %", "10 %", "20 %", "25 %"], correct: 1,
      exp: "10 %. C’est le champ de la négociation dans la limite de l’ordre public. Le manager ne promet pas un taux avant d’avoir identifié l’accord applicable."
    },

    /* ───────────── NIVEAU 2 · RÈGLES DU JEU ───────────── */
    {
      id: "situations-effectif", level: 2, type: "match",
      q: "Ces temps sont-ils du travail effectif ? Associe chaque situation à sa qualification.",
      pairs: [
        ["Point sécurité imposé avant la prise de poste", "Travail effectif"],
        ["Pause libre", "Pas du travail effectif"],
        ["Repas d’un régleur qui doit rester près de la ligne", "Travail effectif"],
        ["Habillage imposé sur place", "Pas du travail effectif, mais contrepartie (L. 3121-3)"],
        ["Trajet domicile-usine", "Pas du travail effectif"],
        ["Trajet plus long que d’habitude vers un chantier", "Pas du travail effectif, mais contrepartie (L. 3121-4)"]
      ],
      exp: "On teste les trois critères. Le régleur qui ne peut pas quitter la ligne n’est pas libre : son repas compte. L’habillage imposé et le trajet inhabituel sont hors travail effectif mais ouvrent droit à une contrepartie."
    },
    {
      id: "contingent-valeurs", level: 2, type: "match",
      q: "Associe chaque situation au contingent annuel d’heures supplémentaires.",
      pairs: [
        ["Contingent par défaut", "220 h"],
        ["Ameublement (Orléans)", "150 h"],
        ["Ameublement, en cas d’annualisation", "130 h"]
      ],
      exp: "220 h par défaut, 150 h dans l’ameublement, 130 h en cas d’annualisation."
    },
    {
      id: "contingent-regime", level: 2, type: "single",
      q: "Que se passe-t-il quand on dépasse le contingent d’heures supplémentaires ?",
      opts: [
        "Avis du CSE, et contrepartie obligatoire en repos (au moins 100 % des heures au-delà, entreprise de plus de 20 salariés)",
        "Rien de particulier",
        "Une autorisation du préfet est toujours nécessaire",
        "Les heures ne sont plus payées"
      ], correct: 0,
      exp: "Dans le contingent : simple information du CSE. Au-delà : avis du CSE et contrepartie obligatoire en repos."
    },
    {
      id: "rc-imputation", level: 2, type: "single", fixed: true,
      q: "Les heures supplémentaires payées en repos compensateur s’imputent sur le contingent.",
      opts: ["Vrai", "Faux"], correct: 1,
      exp: "Faux : elles ne s’imputent pas sur le contingent."
    },
    {
      id: "rc-equivalent", level: 2, type: "single",
      q: "Quel repos compensateur équivalent pour une heure supplémentaire majorée de 25 % ?",
      opts: ["1 h", "1 h 15", "1 h 30", "2 h"], correct: 1,
      why: { 2: "1 h 30, c’est pour une heure à 50 %." },
      exp: "1 h 15 pour une heure à 25 %, 1 h 30 pour une heure à 50 %. Mis en place par l’employeur, sans délégué syndical, si le CSE ne s’y oppose pas."
    },
    {
      id: "max-valeurs", level: 2, type: "match",
      q: "Associe chaque durée maximale à sa valeur.",
      pairs: [
        ["Par jour (loi)", "10 h"],
        ["Par semaine", "48 h"],
        ["Moyenne sur 12 semaines (loi)", "44 h"],
        ["Moyenne sur 12 semaines (ameublement, Orléans)", "42 h"]
      ],
      exp: "Les trois maxima se contrôlent tous. Réflexe : toujours appliquer le plafond le plus strict, loi ou convention."
    },
    {
      id: "plafond-strict", level: 2, type: "single",
      q: "À Orléans, quelle moyenne sur 12 semaines faut-il respecter ?",
      opts: ["44 h, la moyenne légale", "42 h, la moyenne conventionnelle de l’ameublement", "46 h", "48 h"], correct: 1,
      why: { 0: "La loi autorise 44 h, mais la convention est plus protectrice : c’est elle qui s’applique." },
      exp: "La règle conventionnelle de 42 h est plus protectrice que la loi : on applique le plafond le plus strict."
    },
    {
      id: "journee-12h", level: 2, type: "single",
      q: "L’exception de 12 h par jour (foires, chantiers, maintenance, après-vente) s’applique-t-elle à un monteur d’atelier à Orléans ?",
      opts: ["Non : sa journée est limitée à 10 h", "Oui, dès qu’il fait des heures supplémentaires", "Oui, avec son accord écrit", "Oui, en décembre"], correct: 0,
      exp: "L’exception vise les foires, chantiers, maintenance et après-vente, pas le travail en atelier."
    },
    {
      id: "moins-18", level: 2, type: "single",
      q: "Quels maxima pour un salarié de moins de 18 ans ?",
      opts: ["8 h par jour, 35 h par semaine", "10 h par jour, 48 h par semaine", "9 h par jour, 39 h par semaine", "Les mêmes que les adultes"], correct: 0,
      exp: "8 h par jour et 35 h par semaine ; repos quotidien de 12 h."
    },
    {
      id: "derogation-repos", level: 2, type: "single",
      q: "Quand peut-on déroger au repos quotidien de 11 h ?",
      opts: [
        "Seulement par accord, ou en cas de surcroît exceptionnel dans les conditions fixées par décret",
        "Dès que l’employeur le décide",
        "Dès que le salarié est d’accord",
        "Pour toute intervention programmée"
      ], correct: 0,
      why: { 3: "Une intervention programmée n’est pas une urgence." },
      exp: "Dérogation strictement encadrée : accord, ou surcroît exceptionnel."
    },
    {
      id: "nuit-definition", level: 2, type: "single",
      q: "Dans l’ameublement, qui est « travailleur de nuit » ?",
      opts: [
        "Celui qui travaille au moins 3 h entre 21 h et 6 h au moins 2 fois par semaine, ou 270 h sur 12 mois",
        "Celui qui travaille une seule nuit par mois",
        "Celui qui finit après 20 h",
        "Celui qui travaille au moins 8 h de nuit par semaine"
      ], correct: 0,
      exp: "Au moins 3 h entre 21 h et 6 h, au moins 2 fois par semaine, ou 270 h sur 12 mois."
    },
    {
      id: "nuit-prime", level: 2, type: "single",
      q: "Quelle prime pour le travailleur de nuit (ameublement, agents de production) ?",
      opts: ["5 % par heure", "10 % par heure de 21 h à 6 h", "15 % par heure entre 22 h et 5 h", "50 % par heure"], correct: 2,
      exp: "Prime de 15 % par heure entre 22 h et 5 h, plus un repos ou une réduction d’horaire d’au moins 5 % des heures de nuit."
    },
    {
      id: "exceptionnel-100", level: 2, type: "single",
      q: "Un travail urgent, imprévisible ou impératif de nuit (22 h-5 h) ou le dimanche est majoré de…",
      opts: ["25 %", "50 %", "100 %", "200 %"], correct: 2,
      exp: "+100 % dans l’ameublement pour les agents de production, en travail exceptionnel."
    },
    {
      id: "pas-cumul", level: 2, type: "single", fixed: true,
      q: "Les majorations de nuit, de dimanche et d’heures supplémentaires se cumulent entre elles.",
      opts: ["Vrai", "Faux"], correct: 1,
      exp: "Faux : pas de cumul, chaque heure reçoit la plus élevée. Ces heures restent des HS pour le contingent."
    },
    {
      id: "branche-main", level: 2, type: "multi",
      q: "Sur quels sujets la branche garde-t-elle la main sur l’accord d’entreprise ? (plusieurs réponses)",
      opts: [
        "Les équivalences",
        "L’aménagement du temps de travail sur plus d’un an",
        "La durée minimale du temps partiel",
        "Le taux des heures complémentaires",
        "Le taux des heures supplémentaires",
        "Le contingent d’heures supplémentaires"
      ], correct: [0, 1, 2, 3],
      why: { 4: "Sur le taux des HS et le contingent, l’accord d’entreprise prime sur la branche.", 5: "Idem : le contingent relève de l’accord d’entreprise en priorité." },
      exp: "Branche : équivalences, aménagement au-delà d’un an, durée minimale du temps partiel, taux des heures complémentaires. Ailleurs, accord d’entreprise d’abord (L. 2253-3)."
    },

    /* ───────────── NIVEAU 3 · CALCULS ET PREUVES ───────────── */
    {
      id: "kevin-max", level: 3, type: "single",
      q: "Kevin a fait 462 h sur les 11 dernières semaines. Quel est le maximum possible cette semaine avec la moyenne de 42 h sur 12 semaines ?",
      opts: ["42 h", "44 h", "46 h", "48 h"], correct: 0,
      why: { 2: "46 h donne (462 + 46) ÷ 12 = 42,33 h, au-dessus de 42 h." },
      exp: "Maximum = 12 × 42 − 462 = 42 h. Avec 46 h : 508 ÷ 12 = 42,33 h, trop."
    },
    {
      id: "reparation", level: 3, type: "single",
      q: "Un salarié dépasse le maximum hebdomadaire. Doit-il prouver un préjudice pour obtenir réparation ?",
      opts: [
        "Non : le seul dépassement ouvre droit à réparation (Cass. soc. 26 janv. 2022)",
        "Oui, toujours",
        "Oui, sauf s’il a donné son accord",
        "Non, mais seulement si l’employeur est de mauvaise foi"
      ], correct: 0,
      exp: "Le seul dépassement du maximum hebdomadaire ouvre droit à réparation, sans prouver de préjudice."
    },
    {
      id: "repos-reprise", level: 3, type: "single",
      q: "Un salarié termine à 1 h du matin. À quelle heure peut-il reprendre au plus tôt ?",
      opts: ["8 h", "11 h", "12 h", "13 h"], correct: 2,
      exp: "1 h + 11 h de repos = 12 h. (Rémi, qui reprenait à 8 h, n’avait que 7 h de repos.)"
    },
    {
      id: "yannick-reprise", level: 3, type: "single",
      q: "Yannick termine le samedi à 19 h. Après son repos hebdomadaire (24 h + 11 h), il reprend au plus tôt…",
      opts: ["Dimanche 19 h", "Lundi 6 h", "Lundi 19 h", "Lundi 8 h"], correct: 1,
      exp: "Samedi 19 h + 24 h = dimanche 19 h ; + 11 h = lundi 6 h."
    },
    {
      id: "remi-calc", level: 3, type: "single",
      q: "Rémi (13,80 € de l’heure) travaille de 21 h à 1 h. La première heure est une HS à 25 %, les trois suivantes (22 h-1 h) du travail exceptionnel à 100 %. Total ?",
      opts: ["55,20 €", "82,80 €", "100,05 €", "110,40 €"], correct: 2,
      why: { 3: "110,40 € suppose les 4 heures à 100 % : la première heure (21 h-22 h) n’est qu’une HS à 25 %." },
      exp: "21 h-22 h à 25 % : 13,80 × 1,25 = 17,25 €. 22 h-1 h à 100 % : 3 × 27,60 = 82,80 €. Total : 100,05 €."
    },
    {
      id: "tp-minimum", level: 3, type: "single",
      q: "Quelle est la durée minimale hebdomadaire d’un temps partiel, à défaut d’accord de branche étendu ?",
      opts: ["16 heures", "20 heures", "24 heures", "28 heures"], correct: 2,
      exp: "24 h par semaine. Dérogations sur demande écrite et motivée du salarié, étudiant de moins de 26 ans, certains contrats courts."
    },
    {
      id: "hc-limite", level: 3, type: "single",
      q: "Quelle est la limite des heures complémentaires d’un salarié à temps partiel ?",
      opts: [
        "Le dixième de la durée du contrat (le tiers seulement par accord d’entreprise ou de branche étendu)",
        "Le tiers, toujours",
        "La moitié",
        "Aucune limite"
      ], correct: 0,
      exp: "1/10 du contrat. Elles ne portent jamais la durée au niveau légal (35 h)."
    },
    {
      id: "hc-majo", level: 3, type: "single",
      q: "Quelles majorations pour les heures complémentaires ?",
      opts: [
        "+10 % dans le dixième, +25 % au-delà",
        "+25 % puis +50 %",
        "+25 % puis +100 %",
        "Aucune majoration"
      ], correct: 0,
      why: { 1: "Ce sont les taux des heures supplémentaires, pas des heures complémentaires." },
      exp: "10 % dans la limite du dixième, 25 % au-delà."
    },
    {
      id: "nadia-calc", level: 3, type: "single",
      q: "Nadia (24 h par semaine, 12,50 € de l’heure) fait le maximum d’heures complémentaires dans le dixième. Combien lui est-il dû pour ces heures ?",
      opts: ["30,00 €", "33,00 €", "37,50 €", "41,25 €"], correct: 1,
      exp: "24 × 1/10 = 2 h 24 = 2,4 h, payées 2,4 × 13,75 € (12,50 € + 10 %) = 33,00 €."
    },
    {
      id: "art25", level: 3, type: "single",
      q: "L’article 25 de l’accord de 1999 (heures complémentaires jusqu’au tiers, 32 h maximum) s’applique-t-il à Orléans ?",
      opts: [
        "Non : il n’est pas étendu, donc inapplicable ; la limite est le dixième",
        "Oui, c’est un accord de branche",
        "Oui, si le CSE l’accepte",
        "Oui, mais seulement à 32 h"
      ], correct: 0,
      exp: "Un accord de branche étendu oblige tout le champ ; un article non étendu n’oblige que les adhérents d’une organisation signataire. Aucune adhésion patronale à Orléans : on applique les dispositions étendues, puis le Code."
    },
    {
      id: "coupure", level: 3, type: "single",
      q: "Quelle coupure est admise dans la journée d’un salarié à temps partiel ?",
      opts: ["Une seule interruption, de 2 h au plus", "Deux interruptions de 2 h", "Une interruption de 4 h", "Aucune coupure"], correct: 0,
      exp: "Une seule coupure, de 2 h au plus. Nadia, avec une coupure de 3 h, dépassait la limite."
    },
    {
      id: "prevenance-tp", level: 3, type: "single",
      q: "Quel délai de prévenance pour modifier la répartition de l’horaire d’un salarié à temps partiel (sans accord) ?",
      opts: ["24 h", "3 jours", "7 jours ouvrés", "1 mois"], correct: 2,
      exp: "7 jours ouvrés (3 au minimum par accord). Nadia avait été prévenue 3 jours avant."
    },
    {
      id: "tp-ecrit", level: 3, type: "single",
      q: "Un contrat à temps partiel ne précise pas la répartition de la durée entre les jours. Conséquence ?",
      opts: [
        "Le salarié est présumé à temps complet (preuve contraire possible)",
        "Le contrat est nul",
        "Il est présumé à 24 h",
        "Aucune conséquence"
      ], correct: 0,
      exp: "Contrat écrit : durée, répartition, cas de modification, communication des horaires, limites des heures complémentaires. Sans répartition écrite, présomption de temps complet."
    },
    {
      id: "refus-hc", level: 3, type: "single",
      q: "Quand un salarié à temps partiel peut-il refuser des heures complémentaires sans commettre de faute ?",
      opts: [
        "Au-delà des limites, ou s’il est prévenu moins de 3 jours avant",
        "Jamais",
        "Toujours",
        "Seulement le week-end"
      ], correct: 0,
      exp: "Refus sans faute au-delà des limites, ou si le salarié est prévenu moins de 3 jours avant."
    },
    {
      id: "enregistrement", level: 3, type: "single",
      q: "Pour des horaires non collectifs, que doit faire l’employeur (D. 3171-8) ?",
      opts: [
        "Enregistrer chaque jour les heures de début et de fin, avec un récapitulatif hebdomadaire",
        "Garder le planning prévisionnel",
        "Faire signer une feuille par mois",
        "Rien : le salarié compte ses heures"
      ], correct: 0,
      exp: "Enregistrement quotidien des heures de début et de fin, et récapitulatif hebdomadaire. En cas de litige, l’employeur fournit les éléments (L. 3171-4). La CJUE (14 mai 2019) exige un système objectif, fiable et accessible de mesure du temps."
    },
    {
      id: "preuve-partagee", level: 3, type: "single",
      q: "Qui supporte la preuve du respect des seuils et plafonds de durée du travail ?",
      opts: [
        "L’employeur seul (Cass. 20 févr. 2013)",
        "Le salarié seul",
        "Les deux, à parts égales",
        "Le CSE"
      ], correct: 0,
      why: { 2: "Preuve partagée, c’est pour les heures non payées (Cass. 18 mars 2020), pas pour les seuils et plafonds." },
      exp: "Pour les heures non payées, la preuve est partagée (le salarié apporte des éléments précis, l’employeur ses propres éléments). Mais pour les seuils et plafonds, la preuve du respect pèse sur l’employeur seul."
    },
    {
      id: "cout-erreur", level: 3, type: "multi",
      q: "Quel est le coût d’une erreur de gestion du temps de travail ? (plusieurs réponses)",
      opts: [
        "Un rappel de salaire sur 3 ans",
        "Du travail dissimulé si des heures sont omises intentionnellement (6 mois de salaire à la rupture)",
        "Des dommages-intérêts pour dépassement sans preuve de préjudice",
        "Aucun, si le salarié a signé son planning",
        "Une simple amende fiscale"
      ], correct: [0, 1, 2],
      why: { 3: "La signature du salarié ne rend pas licite un dépassement de plafond." },
      exp: "Rappel de salaire sur 3 ans, travail dissimulé en cas d’omission intentionnelle, dommages-intérêts pour dépassement."
    },
    {
      id: "amenagement-voies", level: 3, type: "match",
      q: "Associe chaque voie d’aménagement du temps de travail à ses conditions.",
      pairs: [
        ["Accord d’entreprise (L. 3121-44)", "Prime sur la branche ; période jusqu’à 1 an (3 ans si la branche l’autorise) ; sans DS, élus du CSE"],
        ["Régime de branche (accord de 1999)", "Consultation du CSE au moins 15 jours avant ; 12 mois ; 46 h max par semaine ; contingent de 130 h"],
        ["Décision de l’employeur (L. 3121-45)", "Faute d’accord : 4 semaines max (≥ 50 salariés), programme indicatif au CSE, prévenance de 7 jours ouvrés"]
      ],
      exp: "Pour un temps complet, l’aménagement par accord n’est pas une modification du contrat. Pour un temps partiel, il faut une clause ou un avenant."
    },
    {
      id: "amenagement-calc", level: 3, type: "single",
      q: "10 semaines à 42 h, 10 semaines à 30 h, le reste de l’année à 35 h. Combien d’heures supplémentaires sans aménagement, puis avec un aménagement annuel ?",
      opts: ["70 puis 20", "70 puis 70", "20 puis 70", "0 puis 0"], correct: 0,
      exp: "Sans aménagement : 10 × 7 = 70 HS, semaine par semaine. Avec aménagement annuel : 70 − 50 (les 10 semaines à 30 h) = 20 HS au-delà de 1 607 h. L’aménagement n’efface pas les plafonds hebdomadaires."
    },
    {
      id: "forfait-jours", level: 3, type: "multi",
      q: "Que faut-il pour un forfait annuel en jours valide ? (plusieurs réponses)",
      opts: [
        "Un accord collectif (218 jours max, suivi de la charge, déconnexion)",
        "Un salarié cadre autonome",
        "Une convention individuelle écrite",
        "Un simple article de l’accord de 1999 (art. 17)",
        "Un horaire collectif affiché"
      ], correct: [0, 1, 2],
      why: { 3: "L’article 17 de l’accord de 1999 ne suffit pas." },
      exp: "Accord collectif, cadre autonome, convention écrite. Si le forfait est privé d’effet, les HS sont dues sur les 3 dernières années (L. 3245-1)."
    },

    /* ───────────── NIVEAU 4 · CAS PRATIQUES ───────────── */
    {
      id: "kevin-cas", level: 4, type: "single",
      q: "Kevin, monteur (13,20 € de l’heure), est planifié à 46 h par semaine, avec 3 journées de 11 h. Quelle correction ?",
      opts: [
        "Journées de 10 h, semaine à 42 h : 7 HS payées 7 × 16,50 € = 115,50 €",
        "Rien : 46 h reste sous les 48 h",
        "Garder les journées de 11 h, la loi permet 12 h avec accord",
        "Passer à 48 h pour lisser"
      ], correct: 0,
      why: { 1: "48 h respectées ne suffisent pas : il faut aussi 10 h par jour et 42 h de moyenne.", 2: "L’exception de 12 h vise foires, chantiers, maintenance et après-vente, pas l’atelier." },
      exp: "Trois problèmes : journées de 11 h (> 10 h), moyenne de 42,33 h (> 42 h), exception de 12 h non applicable. Correction : journées de 10 h, semaine à 42 h, 7 HS × (13,20 × 1,25) = 115,50 €."
    },
    {
      id: "nadia-cas", level: 4, type: "single",
      q: "Nadia (24 h par semaine) est convoquée jeudi 8 h pour des heures en plus, avec une coupure de 3 h, prévenue 3 jours avant. Quelle analyse ?",
      opts: [
        "Limite de 2 h 24 dépassée, coupure de 3 h supérieure à 2 h, prévenance de 3 jours inférieure à 7 jours ouvrés : on ramène à 2 h 24 sur ses jours habituels (33 €)",
        "Tout est correct, elle a 24 h",
        "Seule la prévenance pose problème",
        "Il suffit de payer les heures à +25 %"
      ], correct: 0,
      exp: "Trois irrégularités : limite du dixième (2 h 24), coupure de 3 h (maximum 2 h), prévenance de 3 jours (7 jours ouvrés). Correction : 2 h 24 sur ses jours habituels, payées 33 €."
    },
    {
      id: "remi-cas", level: 4, type: "single",
      q: "Rémi travaille jusqu’à 1 h et le planning le fait reprendre à 8 h. Aucune urgence n’est démontrée. Que faire ?",
      opts: [
        "Corriger : 7 h de repos au lieu de 11 h. Déplacer la maintenance au vendredi 16 h-20 h (69 €) ou faire reprendre à 12 h",
        "Rien : il est volontaire",
        "Lui payer 7 h de plus",
        "Le faire reprendre à 8 h avec une prime"
      ], correct: 0,
      why: { 3: "Une prime ne remplace pas le repos : l’ordre public ne se rachète pas." },
      exp: "Repos de 7 h au lieu de 11 h, amplitude de 17 h, pas d’urgence : une intervention programmée n’est pas une urgence. Maintenance vendredi 16 h-20 h (4 × 17,25 € = 69 €) ou reprise à 12 h."
    },
    {
      id: "yannick-cas", level: 4, type: "single",
      q: "Yannick est planifié 7 jours consécutifs sur un chantier à Paris (53 h, dimanche travaillé, trajet de 3 h 20). Quelle correction ?",
      opts: [
        "Repos le lundi, atelier du mardi au vendredi, chantier le samedi (38 h), dimanche confié à une autre équipe ; trajet excédentaire = contrepartie",
        "Rien : le chantier est urgent",
        "Lui payer 53 h et c’est réglé",
        "Remplacer le dimanche par un autre jour de travail"
      ], correct: 0,
      exp: "Problèmes : 7 jours, pas de repos de 35 h, dimanche travaillé, 53 h. Le trajet de 3 h 20 au-delà de l’habituel n’est pas du travail effectif mais ouvre droit à une contrepartie."
    },
    {
      id: "pic-decembre", level: 4, type: "single",
      q: "Pic de décembre (105 h) : HS, CDD ou intérim ? Les trois sont licites. Quelle option est la moins chère (chiffres de la fiche) ?",
      opts: [
        "Le CDD (2 347,88 €)",
        "Les heures supplémentaires (2 425,50 €)",
        "L’intérim (2 910,60 € HT)",
        "Elles coûtent toutes pareil"
      ], correct: 0,
      exp: "CDD 2 347,88 € < HS 2 425,50 € < intérim 2 910,60 € HT. Mais le coût n’est qu’un critère : ensuite Climat et Capacité. Recommandation : HS dès la semaine 50 dans les plafonds (Kevin exclu), puis renfort temporaire pour les semaines 51-52."
    },
    {
      id: "herve", level: 4, type: "single",
      q: "Hervé propose « d’annualiser tout le monde » pour décembre. Que lui répondre ?",
      opts: [
        "Cela n’efface pas les HS, ne peut pas être prêt pour décembre ; pour 2027, négocier un accord d’entreprise avec les élus du CSE plutôt que le régime de 1999, daté",
        "Bonne idée : l’annualisation supprime toutes les heures supplémentaires",
        "Impossible, l’annualisation est interdite",
        "C’est possible dès lundi par simple note de service"
      ], correct: 0,
      exp: "L’aménagement décompte les HS sur la période (au-delà de 1 607 h) mais n’efface ni les HS ni les plafonds hebdomadaires."
    },
    {
      id: "orleans-sources", level: 4, type: "single",
      q: "Orléans : 63 salariés, un CSE, pas de délégué syndical, pas d’accord d’entreprise, CCN ameublement (IDCC 1411), aucune adhésion patronale. Quelles règles appliquer ?",
      opts: [
        "Les dispositions étendues de la convention, puis le Code du travail",
        "Toute la convention, étendue ou non",
        "Seulement le Code du travail",
        "Ce que décide le CSE"
      ], correct: 0,
      exp: "Sans adhésion, un article non étendu n’oblige pas l’employeur. On applique les dispositions étendues, puis le Code."
    },
    {
      id: "plafond-48", level: 4, type: "single",
      q: "Peut-on dépasser le plafond de 48 h par semaine ?",
      opts: [
        "Seule une autorisation administrative le permet",
        "Oui, par accord d’entreprise",
        "Oui, avec l’accord du salarié",
        "Oui, en payant les heures à 50 %"
      ], correct: 0,
      exp: "Plafond de 48 h : seule une autorisation administrative permet de le dépasser. Une moyenne de 46 h sur 12 semaines suppose un accord d’entreprise ou de branche (L. 3121-23), et un accord n’a d’effet qu’une fois conclu et valable."
    },
    {
      id: "hs-implicite", level: 4, type: "single",
      q: "Des heures supplémentaires sont-elles dues si l’employeur ne les a pas demandées expressément ?",
      opts: [
        "Oui, si elles ont été accomplies avec son accord au moins implicite, ou rendues nécessaires par les tâches (Cass. 14 nov. 2018)",
        "Non, jamais",
        "Oui, toujours",
        "Non, si le planning les prévoit à zéro"
      ], correct: 0,
      exp: "Un planning théorique ne prouve rien sans décompte réel des heures."
    },
    {
      id: "forfait-garanties", level: 4, type: "single",
      q: "Un accord collectif crée un forfait jours sans garantir le respect des durées maximales et des repos. Conséquence ?",
      opts: [
        "La convention de forfait est privée d’effet ou nulle (Cass. 29 juin 2011, 24 avr. 2013) : HS réclamables",
        "Aucune : le salarié a signé",
        "Le forfait devient un forfait en heures",
        "Le forfait est valable pour un an"
      ], correct: 0,
      exp: "L’accord doit garantir le respect des durées maximales et repos. Sinon la convention est privée d’effet, et les heures supplémentaires sont réclamables."
    },
    {
      id: "travail-dissimule", level: 4, type: "single",
      q: "Un bulletin de paie mentionne moins d’heures que celles réalisées, de façon intentionnelle. Quelle conséquence spécifique ?",
      opts: [
        "Travail dissimulé (L. 8221-5) : indemnité de 6 mois de salaire (L. 8223-1)",
        "Une simple régularisation",
        "Un blâme",
        "Rien si le salarié ne dit rien"
      ], correct: 0,
      exp: "L’intention est déterminante. L’indemnité est de 6 mois de salaire à la rupture."
    },
    {
      id: "controle-planning", level: 4, type: "order",
      q: "Dernière question. Remets dans l’ordre les contrôles à faire avant d’afficher un planning.",
      items: [
        "Contrat : temps plein ou partiel ? Avenant si la durée change",
        "Durées maximales : 10 h, 48 h, 42 h de moyenne",
        "Repos : pause, 11 h, 35 h, 6 jours",
        "Amplitude et coupures : 13 h ; une coupure de 2 h max en temps partiel",
        "Coût : HS, heures complémentaires, contingent, nuit, dimanche",
        "Information et trace : prévenance, CSE, relevés quotidiens"
      ],
      exp: "Qualifier un temps, le compter, le comparer à une limite, puis en déduire une conséquence : interdiction, majoration, repos, information du CSE."
    }
  ]
};
