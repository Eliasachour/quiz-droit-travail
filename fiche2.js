/* Fiche 2 · Recrutement : statut, contrats, coût (même format que fiche1.js) */
window.FICHES = window.FICHES || {};
window.FICHES.f2 = {
  title: "Recrutement : statut, contrats, coût",
  levels: [
    { n: 1, name: "Fondations", desc: "Quel contrat pour quel besoin" },
    { n: 2, name: "Règles du jeu", desc: "Essai, CDD, intérim, apprentissage" },
    { n: 3, name: "Approfondissement", desc: "Requalification, preuve, discrimination" },
    { n: 4, name: "Cas pratiques", desc: "Coûts, Horizon, Orléans, Tours" }
  ],
  questions: [

    /* ───────────── NIVEAU 1 · FONDATIONS ───────────── */
    {
      id: "besoin-piste", level: 1, type: "match",
      q: "Associe chaque besoin à la piste de recrutement qui lui correspond.",
      pairs: [
        ["Emploi durable", "CDI"],
        ["Tâche précise et temporaire", "CDD ou intérim (motif légal)"],
        ["Projet de qualification", "Apprentissage ou professionnalisation"],
        ["Résultat confié à un tiers autonome", "Prestation de service"]
      ],
      exp: "On qualifie d’abord le besoin réel (durable, temporaire, formation, résultat), on vérifie la licéité ensuite, on compare les coûts entre options licites seulement."
    },
    {
      id: "cdi-forme-normale", level: 1, type: "single",
      q: "Quelle est la forme normale et générale de la relation de travail ?",
      opts: ["Le CDI", "Le CDD", "L’intérim", "La prestation de service"], correct: 0,
      exp: "Le CDI (L. 1221-2). Le CDD est un contrat d’exception, réservé à une tâche précise et temporaire."
    },
    {
      id: "incertitude", level: 1, type: "single", fixed: true,
      q: "Une incertitude commerciale suffit à justifier un CDD.",
      opts: ["Vrai", "Faux"], correct: 1,
      exp: "Faux. Une incertitude commerciale ne justifie pas un CDD. Il faut une tâche précise et temporaire, dans l’un des cas prévus par la loi."
    },
    {
      id: "trois-elements", level: 1, type: "multi",
      q: "Quels sont les éléments constitutifs d’un contrat de travail ? (plusieurs réponses)",
      opts: ["Un travail pour autrui", "Une rémunération", "Un lien de subordination", "Un écrit signé", "Une clause d’exclusivité"],
      correct: [0, 1, 2],
      why: {
        3: "L’écrit est souvent obligatoire (CDD), mais il ne crée pas à lui seul le contrat de travail.",
        4: "L’exclusivité n’est pas un critère du contrat de travail."
      },
      exp: "Travail pour autrui + rémunération + lien de subordination (ordres, contrôle, sanction). Le juge regarde les conditions réelles, pas le titre donné au contrat (Cass. soc. 13 nov. 1996, Société générale)."
    },
    {
      id: "subordination-def", level: 1, type: "single",
      q: "Quelles manifestations caractérisent le lien de subordination ?",
      opts: ["Des ordres, un contrôle et un pouvoir de sanction", "Une facture mensuelle", "Un numéro SIRET", "Un devis signé"], correct: 0,
      why: { 2: "Un indépendant immatriculé est présumé non salarié : le SIRET ne dit rien de la subordination réelle." },
      exp: "Ordres, contrôle, sanction : c’est le faisceau d’indices de la subordination, apprécié sur les conditions réelles de travail."
    },
    {
      id: "dpae", level: 1, type: "single",
      q: "Quand faut-il effectuer la DPAE (déclaration préalable à l’embauche) ?",
      opts: ["Avant l’entrée du salarié", "Le jour de la première paie", "Dans les 3 mois suivant l’embauche", "À la fin de la période d’essai"], correct: 0,
      exp: "Avant l’entrée. Autres formalités : registre du personnel, informations écrites au salarié, visite d’information et de prévention."
    },
    {
      id: "essai-durees", level: 1, type: "match",
      q: "Associe chaque catégorie à la durée maximale de l’essai en CDI.",
      pairs: [
        ["Ouvriers et employés", "2 mois"],
        ["Agents de maîtrise et techniciens", "3 mois"],
        ["Cadres", "4 mois"]
      ],
      exp: "2, 3 et 4 mois."
    },
    {
      id: "essai-expres", level: 1, type: "single", fixed: true,
      q: "La période d’essai se présume : même sans mention écrite, elle s’applique au nouveau salarié.",
      opts: ["Vrai", "Faux"], correct: 1,
      exp: "Faux. L’essai ne se présume pas : il est prévu expressément."
    },
    {
      id: "cdd-exception", level: 1, type: "single",
      q: "Pour quoi un CDD peut-il être conclu ?",
      opts: [
        "Pour une tâche précise et temporaire, dans les cas prévus par la loi",
        "Pour pourvoir durablement un emploi lié à l’activité normale de l’entreprise",
        "Pour tester un salarié plus longtemps qu’une période d’essai",
        "Dès que l’employeur préfère un contrat court"
      ], correct: 0,
      why: { 1: "C’est exactement ce que L. 1242-1 interdit." },
      exp: "Le CDD est un contrat d’exception : il ne peut pas pourvoir durablement un emploi lié à l’activité normale et permanente (L. 1242-1)."
    },
    {
      id: "cdd-sans-ecrit", level: 1, type: "single",
      q: "Un CDD conclu sans écrit, ou sans motif précis, est réputé…",
      opts: ["Un CDI", "Nul, sans conséquence pour l’employeur", "Un contrat d’intérim", "Un contrat d’essai"], correct: 0,
      exp: "Réputé CDI (L. 1242-12). Le contrat doit être écrit et signé, avec motif précis, nom et qualification du salarié remplacé le cas échéant."
    },
    {
      id: "cdd-un-remplace", level: 1, type: "single",
      q: "Depuis le 13 avril 2025, un CDD de remplacement peut viser…",
      opts: ["Un seul salarié absent", "Plusieurs salariés absents à la suite", "Tout le service", "Le salarié absent et son successeur"], correct: 0,
      exp: "Un CDD = un seul salarié remplacé (Cass. 18 janv. 2012) ; le multi-remplacements a pris fin le 13 avril 2025."
    },
    {
      id: "ifc-10", level: 1, type: "single",
      q: "Quel est le taux de l’indemnité de fin de contrat (IFC) d’un CDD ?",
      opts: ["5 %", "10 %", "15 %", "20 %"], correct: 1,
      exp: "10 % de la rémunération totale brute, sauf cas d’exclusion (CDI qui suit, saisonnier ou usage, refus d’un CDI, rupture par le salarié, faute grave, force majeure)."
    },
    {
      id: "interim-deux", level: 1, type: "single",
      q: "En intérim, combien de contrats y a-t-il, et entre qui ?",
      opts: [
        "Deux : mise à disposition (agence et utilisatrice) et mission (agence et intérimaire)",
        "Un seul, entre l’intérimaire et l’entreprise utilisatrice",
        "Deux : l’un avec l’utilisatrice, l’autre avec l’État",
        "Trois, dont un avec le CSE"
      ], correct: 0,
      exp: "Relation à trois, deux contrats. Mêmes règles de fond que le CDD (L. 1251-5 et 1251-6)."
    },
    {
      id: "apprenti-age", level: 1, type: "single",
      q: "Quel est l’âge d’accès à l’apprentissage ?",
      opts: ["14 à 18 ans", "16 à 29 ans révolus", "18 à 25 ans", "Sans limite d’âge"], correct: 1,
      exp: "16 à 29 ans révolus. L’apprentissage est un contrat de travail de formation : le temps au CFA compte comme temps de travail."
    },
    {
      id: "greviste", level: 1, type: "single", fixed: true,
      q: "On peut recruter un intérimaire ou un CDD pour remplacer un salarié gréviste.",
      opts: ["Vrai", "Faux"], correct: 1,
      exp: "Faux : interdit, pour le CDD (L. 1242-6) comme pour l’intérim (L. 1251-10). On réorganise avec les salariés présents, sans sanction ni mesure discriminatoire (L. 2511-1)."
    },

    /* ───────────── NIVEAU 2 · RÈGLES DU JEU ───────────── */
    {
      id: "independant", level: 2, type: "single",
      q: "Un travailleur indépendant immatriculé travaille pour toi. Quelle est sa situation juridique de départ ?",
      opts: [
        "Présumé non salarié (L. 8221-6), présomption renversée si la subordination est prouvée",
        "Salarié d’office, quoi qu’il arrive",
        "Prestataire, sans aucune possibilité de requalification",
        "Intérimaire"
      ], correct: 0,
      exp: "Présomption simple de non-salariat. Elle tombe si la subordination est prouvée dans les conditions réelles (par exemple Uber, 4 mars 2020)."
    },
    {
      id: "fausse-prestation", level: 2, type: "multi",
      q: "Quels sont les risques d’une fausse prestation de service ? (plusieurs réponses)",
      opts: [
        "La requalification en contrat de travail",
        "Le prêt de main-d’œuvre illicite (but lucratif, L. 8241-1)",
        "Le marchandage (L. 8231-1)",
        "Le travail dissimulé (intention requise)",
        "Aucun, si le contrat est intitulé « prestation »",
        "La nullité de la facture du prestataire seulement"
      ], correct: [0, 1, 2, 3],
      why: { 4: "Le titre ne compte pas : le juge regarde les conditions réelles de travail." },
      exp: "Requalification, prêt de main-d’œuvre illicite, marchandage, travail dissimulé. Pour ce dernier, l’intention est requise et l’indemnité est de 6 mois de salaire à la rupture (L. 8223-1)."
    },
    {
      id: "questions-candidat", level: 2, type: "single",
      q: "Quelles questions peut-on poser à un candidat en entretien ?",
      opts: [
        "Celles qui ont un lien direct et nécessaire avec l’emploi (L. 1221-6)",
        "Toutes, tant que le candidat accepte de répondre",
        "Celles relatives à sa situation familiale, pour mieux organiser le planning",
        "Seulement des questions sur son diplôme"
      ], correct: 0,
      exp: "Lien direct et nécessaire avec l’emploi proposé ou avec l’évaluation des aptitudes. Aucune discrimination (L. 1132-1)."
    },
    {
      id: "essai-prevenance", level: 2, type: "match",
      q: "Rupture de l’essai par l’employeur : associe la présence du salarié au délai de prévenance.",
      pairs: [
        ["Moins de 8 jours de présence", "24 heures"],
        ["De 8 jours à 1 mois", "48 heures"],
        ["Après 1 mois", "2 semaines"],
        ["Après 3 mois", "1 mois"]
      ],
      exp: "24 h, 48 h, 2 semaines, 1 mois. La rupture ne doit jamais être discriminatoire ni étrangère à l’appréciation des compétences."
    },
    {
      id: "essai-renouvellement", level: 2, type: "multi",
      q: "Quelles conditions pour renouveler l’essai (une seule fois) ? (plusieurs réponses)",
      opts: [
        "Un accord de branche étendu qui le prévoit",
        "Une clause au contrat",
        "L’accord exprès du salarié",
        "La seule décision de l’employeur",
        "Un avis favorable du CSE"
      ], correct: [0, 1, 2],
      why: { 3: "Le renouvellement n’est jamais unilatéral." },
      exp: "Il faut les trois : accord de branche étendu, clause au contrat, accord exprès du salarié. Renouvellement une seule fois."
    },
    {
      id: "cas-cdd", level: 2, type: "multi",
      q: "Quels sont des cas légaux de CDD (L. 1242-2) ? (plusieurs réponses)",
      opts: [
        "Le remplacement d’un salarié absent",
        "L’accroissement temporaire d’activité",
        "Le travail saisonnier ou d’usage",
        "Le CDD à objet défini (ingénieurs et cadres, si accord)",
        "Le recrutement durable sur un poste permanent",
        "La volonté de limiter les charges"
      ], correct: [0, 1, 2, 3],
      why: { 4: "Interdit : un CDD ne pourvoit pas durablement un emploi permanent.", 5: "Le coût n’est pas un motif légal." },
      exp: "Remplacement, accroissement temporaire, saisonnier ou usage, objet défini. Le motif doit être précis dans l’écrit."
    },
    {
      id: "cdd-durees", level: 2, type: "match",
      q: "Associe chaque situation au plafond de durée du CDD (renouvellements compris).",
      pairs: [
        ["Cas général (accroissement, remplacement)", "18 mois"],
        ["Attente d’un CDI recruté ; travaux urgents de sécurité", "9 mois"],
        ["Départ définitif avant suppression du poste ; export ; étranger", "24 mois"]
      ],
      exp: "18, 9 et 24 mois. Renouvelable 2 fois (à défaut de règle de branche)."
    },
    {
      id: "carence-principe", level: 2, type: "single",
      q: "Quel est le délai de carence entre deux CDD sur le même poste (durée du contrat expiré de 14 jours ou plus) ?",
      opts: ["Un tiers de la durée du contrat expiré", "La moitié de la durée", "Aucun délai", "Toujours 1 mois"], correct: 0,
      why: { 1: "La moitié, c’est en dessous de 14 jours." },
      exp: "1/3 de la durée si le contrat dure 14 jours ou plus, 1/2 en dessous, en jours d’ouverture (L. 1244-3-1). Pas de carence en cas de nouvelle absence du salarié remplacé."
    },
    {
      id: "carence-securise", level: 2, type: "single", fixed: true,
      q: "Respecter la carence sécurise une succession de CDD sur un emploi durable.",
      opts: ["Vrai", "Faux"], correct: 1,
      exp: "Faux. Respecter la carence ne suffit pas : une succession de CDD sur un emploi durable reste interdite."
    },
    {
      id: "cdd-interdits", level: 2, type: "multi",
      q: "Quels sont des cas où le CDD est interdit ? (plusieurs réponses)",
      opts: [
        "Remplacer un salarié gréviste",
        "Les travaux dangereux listés par la réglementation",
        "Un accroissement d’activité dans les 6 mois après un licenciement économique sur le poste",
        "Remplacer un salarié en arrêt maladie",
        "Un emploi saisonnier"
      ], correct: [0, 1, 2],
      why: { 3: "C’est un cas légal de remplacement.", 4: "Un emploi saisonnier est un cas légal." },
      exp: "Gréviste, travaux dangereux listés, accroissement dans les 6 mois d’un licenciement économique sur le poste."
    },
    {
      id: "icp-cdd", level: 2, type: "single",
      q: "Quelle indemnité de congés payés minimale pour un salarié en CDD ?",
      opts: ["Au moins 10 % (base incluant l’IFC)", "5 % du salaire de base", "Aucune, la fin du contrat la remplace", "10 % de l’IFC uniquement"], correct: 0,
      exp: "Indemnité de congés payés d’au moins 10 %, calculée sur une base qui inclut l’IFC. Égalité de rémunération avec le CDI."
    },
    {
      id: "interim-motif", level: 2, type: "single",
      q: "Qui reste responsable du motif de recours en intérim, et que risque-t-il ?",
      opts: [
        "L’entreprise utilisatrice, exposée aux droits d’un CDI si le motif est illicite (L. 1251-40)",
        "L’agence d’intérim seule, sans recours possible",
        "L’intérimaire",
        "Personne : le motif n’est pas contrôlé"
      ], correct: 0,
      exp: "L’utilisatrice garde la responsabilité du motif. Indemnité de fin de mission : 10 %."
    },
    {
      id: "quatre-c", level: 2, type: "multi",
      q: "Que désignent les « 4C » de la règle d’arbitrage ? (plusieurs réponses)",
      opts: ["Conformité", "Coûts", "Climat", "Capacité", "Contrat", "Compétence"],
      correct: [0, 1, 2, 3],
      exp: "Conformité (filtre : une option non conforme est écartée), Coûts, Climat, Capacité. Les trois derniers départagent seulement les options licites."
    },

    /* ───────────── NIVEAU 3 · APPROFONDISSEMENT ───────────── */
    {
      id: "requalification", level: 3, type: "single",
      q: "Un CDD est requalifié en CDI. Quelle indemnité minimale (L. 1245-2) ?",
      opts: ["Au moins 1 mois de salaire", "Au moins 3 mois de salaire", "6 mois de salaire", "Aucune indemnité automatique"], correct: 0,
      exp: "Requalification (L. 1245-1) : indemnité d’au moins un mois de salaire (L. 1245-2), puis, si le contrat est rompu, les indemnités de rupture d’un CDI."
    },
    {
      id: "transmission-tardive", level: 3, type: "single",
      q: "Le CDD signé a été transmis au salarié après le délai de 2 jours ouvrables, sans autre irrégularité. Conséquence ?",
      opts: [
        "Pas de requalification : une indemnité d’au plus un mois de salaire",
        "Requalification automatique en CDI",
        "Nullité du contrat",
        "Aucune conséquence"
      ], correct: 0,
      exp: "La transmission tardive seule n’entraîne pas la requalification : elle ouvre droit à une indemnité d’au plus un mois de salaire."
    },
    {
      id: "cdd-non-signe", level: 3, type: "single",
      q: "Un CDD non signé par le salarié est réputé CDI. Y a-t-il une exception ?",
      opts: [
        "Oui : le refus de mauvaise foi du salarié de signer",
        "Non, jamais",
        "Oui : si l’employeur l’a signé",
        "Oui : si le contrat dure moins de 3 mois"
      ], correct: 0,
      exp: "Non signé = CDI, sauf refus de mauvaise foi du salarié."
    },
    {
      id: "preuve-motif", level: 3, type: "single",
      q: "En cas de litige sur un CDD, qui prouve la réalité du motif ?",
      opts: ["L’employeur (Cass. 15 sept. 2010)", "Le salarié", "Le juge, d’office", "L’agence d’intérim"], correct: 0,
      exp: "L’employeur. Il garde donc la commande, le plan de charge, le justificatif d’absence."
    },
    {
      id: "ifc-exclusions", level: 3, type: "multi",
      q: "Dans quels cas l’IFC n’est-elle pas due ? (plusieurs réponses)",
      opts: [
        "Un CDI suit le CDD",
        "Contrat saisonnier ou d’usage",
        "Le salarié refuse un CDI proposé",
        "Faute grave du salarié",
        "Fin normale d’un CDD d’accroissement d’activité",
        "Rupture à l’initiative de l’employeur sans faute"
      ], correct: [0, 1, 2, 3],
      why: { 4: "Fin normale d’un CDD de droit commun : l’IFC est due.", 5: "Sans faute du salarié, l’IFC reste due." },
      exp: "Pas d’IFC si un CDI suit, pour le saisonnier ou l’usage, si le salarié refuse un CDI, rompt lui-même, ou en cas de faute grave ou de force majeure."
    },
    {
      id: "rupture-anticipee", level: 3, type: "single",
      q: "L’employeur rompt un CDD avant son terme, sans faute grave ni autre cause admise. Que doit-il ?",
      opts: [
        "Des dommages-intérêts au moins égaux aux salaires restants jusqu’au terme",
        "Rien : il peut rompre librement",
        "Un préavis de 1 mois",
        "Uniquement l’IFC"
      ], correct: 0,
      exp: "Cas de rupture anticipée admis : accord, faute grave, force majeure, inaptitude, ou salarié embauché en CDI. Sinon dommages-intérêts d’au moins les salaires restants."
    },
    {
      id: "maitre-apprentissage", level: 3, type: "single",
      q: "Qui peut être maître d’apprentissage ?",
      opts: [
        "Un salarié volontaire, majeur, compétent (diplôme + 1 an d’expérience, ou 2 ans), avec du temps dégagé",
        "Tout salarié de l’entreprise, par décision de l’employeur",
        "Le dirigeant uniquement",
        "Toute personne qui a un titre dans l’entreprise"
      ], correct: 0,
      why: { 3: "Un titre ne suffit pas : compétence, volontariat et temps dégagé sont requis." },
      exp: "Volontaire, majeur, compétent, et avec du temps pour accompagner l’apprenti."
    },
    {
      id: "alternant-renfort", level: 3, type: "single", fixed: true,
      q: "Un alternant est un renfort à temps plein, disponible tout de suite.",
      opts: ["Vrai", "Faux"], correct: 1,
      exp: "Faux. Le temps au CFA est du temps de travail, les tâches doivent être en lien avec la formation, et il faut un maître d’apprentissage disponible."
    },
    {
      id: "offre-promesse", level: 3, type: "single",
      q: "Cass. soc. 21 sept. 2017 : quelle différence entre une offre et une promesse unilatérale de contrat ?",
      opts: [
        "L’offre peut être rétractée (responsabilité extracontractuelle) ; révoquer une promesse pendant le délai d’option n’empêche pas le contrat, et la rupture vaut licenciement sans cause réelle et sérieuse",
        "Aucune, les deux engagent de la même façon",
        "L’offre engage définitivement, la promesse se rétracte librement",
        "Les deux se rétractent librement tant que le contrat n’est pas signé"
      ], correct: 0,
      exp: "Offre : rétractable, avec responsabilité extracontractuelle. Promesse unilatérale : sa révocation pendant le délai d’option n’empêche pas le contrat."
    },
    {
      id: "confirmer-proposer", level: 3, type: "single", fixed: true,
      q: "Écrire « nous vous confirmons votre embauche » revient au même que « nous vous proposons ».",
      opts: ["Vrai", "Faux"], correct: 1,
      exp: "Faux. « Nous vous confirmons » ressemble à un engagement ferme ; « nous vous proposons » reste une offre. Les mots choisis changent la nature juridique du message."
    },
    {
      id: "essai-grossesse", level: 3, type: "single",
      q: "Une candidate annonce sa grossesse pendant l’essai. Que dit le droit ?",
      opts: [
        "La protection contre le licenciement ne joue pas pendant l’essai, mais l’interdiction de discriminer si",
        "L’employeur ne peut plus jamais rompre l’essai",
        "La rupture de l’essai est libre, même discriminatoire",
        "Le CDI est automatique"
      ], correct: 0,
      exp: "La protection spéciale contre le licenciement ne s’applique pas pendant l’essai, mais une rupture fondée sur la grossesse reste une discrimination."
    },
    {
      id: "discrimination-preuve", level: 3, type: "single",
      q: "Discrimination à l’embauche (L. 1134-1) : comment se répartit la preuve ?",
      opts: [
        "Le candidat présente des éléments laissant supposer une discrimination ; l’employeur prouve des éléments objectifs",
        "Le candidat prouve seul, de bout en bout",
        "L’employeur prouve seul, sans élément préalable",
        "Il n’y a pas de preuve à apporter"
      ], correct: 0,
      exp: "Preuve aménagée. La discrimination est aussi une infraction pénale."
    },
    {
      id: "preuve-deloyale", level: 3, type: "single",
      q: "Une preuve obtenue de façon déloyale est-elle écartée automatiquement (Ass. plén. 22 déc. 2023) ?",
      opts: [
        "Non : le juge vérifie qu’elle est indispensable et que l’atteinte est proportionnée",
        "Oui, toujours",
        "Oui, sauf si elle vient de l’employeur",
        "Non, elle est toujours recevable"
      ], correct: 0,
      exp: "Plus d’exclusion automatique : contrôle de nécessité et de proportionnalité."
    },
    {
      id: "cdd-risque", level: 3, type: "single",
      q: "Comparer le coût d’un CDD, ce n’est pas seulement :",
      opts: [
        "Comparer le coût visible (IFC, congés) au coût de risque (requalification, indemnités de rupture)",
        "Regarder le salaire brut",
        "Regarder le taux horaire du CDI",
        "Ignorer les charges patronales"
      ], correct: 0,
      exp: "Un motif fragile rend le CDD cher : au coût visible s’ajoute le coût du risque de requalification."
    },

    /* ───────────── NIVEAU 4 · CAS PRATIQUES ───────────── */
    {
      id: "cout-cdd", level: 4, type: "single",
      q: "Pic de 105 h à 18 € de l’heure. Quel est le coût complet d’un CDD (IFC de 10 %, congés de 10 % sur salaire + IFC, charges patronales pédagogiques de 40 %) ?",
      opts: ["1 890,00 €", "2 286,90 €", "3 201,66 €", "3 402,00 €"], correct: 2,
      why: {
        0: "C’est le salaire brut seul : il manque IFC, congés et charges.",
        3: "C’est le prix de l’intérim tout compris (105 × 32,40 € HT)."
      },
      exp: "Salaire 105 × 18 = 1 890 € ; IFC 189 € ; congés 10 % × (1 890 + 189) = 207,90 € ; sommes cotisables 2 286,90 € ; charges 40 % = 914,76 € ; total 3 201,66 €."
    },
    {
      id: "icp-calc", level: 4, type: "single",
      q: "Dans ce calcul, quel est le montant de l’indemnité de congés payés (salaire brut de 1 890 € et IFC de 189 €) ?",
      opts: ["189,00 €", "207,90 €", "188,00 €", "227,00 €"], correct: 1,
      why: { 0: "189 € est l’IFC, pas l’indemnité de congés." },
      exp: "La base inclut l’IFC : 10 % × (1 890 + 189) = 207,90 €. On ne compte pas deux fois ce qui est déjà dans une autre ligne."
    },
    {
      id: "moins-cher", level: 4, type: "single",
      q: "Une option est moins chère, mais sa conformité est incertaine. Que fais-tu ?",
      opts: [
        "J’instruis la conformité avant de comparer : une option non conforme est écartée",
        "Je la choisis, le coût prime",
        "Je compare quand même les 4C et je tranche",
        "Je choisis l’option la plus chère, par prudence"
      ], correct: 0,
      exp: "La conformité est un filtre : une option non conforme est écartée ; une conformité incertaine appelle une instruction. Coûts, Climat et Capacité départagent seulement les options licites."
    },
    {
      id: "horaires-3-besoins", level: 4, type: "single",
      q: "Horizon (étude de 400 postes), l’absence de Julie et le poste de Nicolas : combien de contrats distincts faut-il ?",
      opts: ["1", "2", "3", "4"], correct: 2,
      exp: "Trois besoins distincts, donc trois contrats : accroissement d’activité, remplacement de Julie, remplacement de Nicolas. Le collègue malade et Nicolas occupent un seul poste : on ne les compte pas deux fois."
    },
    {
      id: "un-cdd-deux", level: 4, type: "single", fixed: true,
      q: "Un même CDD peut remplacer Julie, puis Nicolas.",
      opts: ["Vrai", "Faux"], correct: 1,
      exp: "Faux : un CDD = un seul salarié remplacé."
    },
    {
      id: "greve-karim", level: 4, type: "single",
      q: "Karim fait grève le 5 novembre. Que fais-tu pour assurer la production ?",
      opts: [
        "Je réorganise avec les salariés présents, sans sanction ni mesure discriminatoire (L. 2511-1)",
        "Je recrute un intérimaire pour la journée",
        "Je signe un CDD de remplacement",
        "Je sanctionne Karim"
      ], correct: 0,
      why: { 1: "Interdit (L. 1251-10).", 2: "Interdit (L. 1242-6)." },
      exp: "Ni CDD ni intérim pour remplacer un gréviste. On réorganise avec les salariés présents."
    },
    {
      id: "orleans-lundi", level: 4, type: "single",
      q: "À Orléans, un manager veut refaire un CDD « lundi » : même personne, même poste, commandes permanentes. Que fais-tu ?",
      opts: [
        "Je m’arrête : ce sont des indices d’emploi durable. Je vérifie contrats passés, carence et réalité du surcroît ; piste : un CDI",
        "Je signe, la carence est respectée",
        "Je signe un intérim à la place du CDD",
        "Je signe, un surcroît est toujours un motif valable"
      ], correct: 0,
      exp: "Pas de nouveau CDD sur cette seule base. Vérifier les contrats passés, la carence (CCN ameublement IDCC 1411 puis L. 1244-3-1) et la réalité du surcroît. Risque : requalification, au moins un mois de salaire."
    },
    {
      id: "apprenti-horizon", level: 4, type: "single",
      q: "Un apprenti de 21 ans (BTS CPI) peut-il régler l’urgence Horizon ?",
      opts: [
        "Possible sous conditions (maître qualifié et disponible, parcours, budget), mais pas la solution à l’urgence",
        "Oui, il est disponible à temps plein dès lundi",
        "Non, il est trop âgé",
        "Oui, comme renfort sur l’étude"
      ], correct: 0,
      why: { 2: "21 ans est dans la tranche d’âge 16 à 29 ans." },
      exp: "Un alternant n’est pas un renfort à temps plein disponible tout de suite."
    },
    {
      id: "essai-calc", level: 4, type: "single",
      q: "L’employeur rompt l’essai d’un salarié présent depuis 2 mois. Quel délai de prévenance ?",
      opts: ["24 heures", "48 heures", "2 semaines", "1 mois"], correct: 2,
      exp: "Après 1 mois de présence : 2 semaines. Il faudrait 3 mois de présence pour atteindre 1 mois."
    },
    {
      id: "carence-calc", level: 4, type: "single",
      q: "Un CDD de 30 jours (renouvellements inclus) vient de se terminer. Quelle carence avant un nouveau CDD sur le même poste ?",
      opts: ["5 jours", "10 jours", "15 jours", "30 jours"], correct: 1,
      why: { 2: "La moitié ne s’applique qu’en dessous de 14 jours." },
      exp: "30 jours est supérieur à 14 : carence du tiers, soit 10 jours (en jours d’ouverture de l’entreprise)."
    },
    {
      id: "rapport-final", level: 4, type: "order",
      q: "Dernière question. Remets dans l’ordre la démarche de recrutement.",
      items: [
        "Qualifier le besoin réel (durable, temporaire, formation, résultat)",
        "Vérifier la licéité de chaque option",
        "Comparer les coûts entre options licites seulement",
        "Arbitrer avec Climat et Capacité, puis décider et garder la trace"
      ],
      exp: "Une option illicite ne devient pas acceptable parce qu’elle est moins chère. Le scénario de sortie (rupture, requalification) fait partie du coût."
    }
  ]
};
