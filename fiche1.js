/* Fiche 1 · Hiérarchie des normes et sources
   Format d’une question :
   - id        identifiant stable (sert à sauvegarder la progression)
   - level     1 à 4
   - type      "single" | "multi" | "order" | "match"
   - q         énoncé
   - opts      (single, multi) liste des réponses ; correct = index ou liste d’index
   - fixed     true : ne pas mélanger les réponses (vrai / faux)
   - items     (order) éléments dans le BON ordre ; l’app les mélange
   - pairs     (match) [[gauche, droite], …] ; l’app mélange les droites
   - why       { index: "pourquoi cette réponse est un piège" }
   - exp       explication de la bonne réponse
   - tip       à retenir (optionnel)
*/
window.FICHES = window.FICHES || {};
window.FICHES.f1 = {
  title: "Hiérarchie des normes et sources",
  levels: [
    { n: 1, name: "Fondations", desc: "Les mots, les sources, la méthode" },
    { n: 2, name: "Règles du jeu", desc: "Pyramide, blocs du Code, accords, juges" },
    { n: 3, name: "Articulation", desc: "Quel texte prime, et pourquoi" },
    { n: 4, name: "Cas pratiques", desc: "Tours, Julie, Karim, Claire, Thomas" }
  ],
  questions: [

    /* ───────────── NIVEAU 1 · FONDATIONS ───────────── */
    {
      id: "sal89", level: 1, type: "single",
      q: "En France, environ quelle part des personnes en emploi est salariée ?",
      opts: ["≈ 50 %", "≈ 70 %", "≈ 89 %", "≈ 99 %"], correct: 2,
      why: { 3: "Il reste les indépendants et les non-salariés : on est loin de 99 %." },
      exp: "27,0 millions de salariés sur 30,4 millions de personnes en emploi (Insee, fin 2024), soit environ 89 %. Le droit du travail organise donc une grande partie des relations professionnelles."
    },
    {
      id: "post50", level: 1, type: "single", fixed: true,
      q: "Près de la moitié des postes salariés (45,6 %) se trouvent dans des établissements de moins de 50 salariés.",
      opts: ["Vrai", "Faux"], correct: 0,
      exp: "C’est vrai (Insee, Flores, fin 2024). Ça compte, parce que beaucoup de règles changent avec la taille : règlement intérieur, négociation sans délégué syndical, etc.",
      tip: "Attention au vocabulaire : établissement ≠ entreprise."
    },
    {
      id: "premiere", level: 1, type: "single",
      q: "Vendredi, un client veut une livraison urgente pour lundi, une collègue demande un congé, un autre refuse de rester plus tard. Ta première réaction de manager ?",
      opts: [
        "Je trouve une organisation pour satisfaire le client",
        "Je demande aux salariés ce qui explique leurs demandes",
        "Je cherche les règles applicables",
        "J’appelle les RH"
      ], correct: 2,
      why: {
        0: "Tentant, mais l’urgence client explique une décision, elle n’autorise pas à déroger à une règle.",
        3: "Les RH conseillent et accompagnent, mais avant de les appeler tu dois savoir quelle règle est en jeu."
      },
      exp: "C’est la question de lancement du cours : quelle règle consultes-tu avant de répondre au salarié ? Le droit n’est pas un accessoire administratif, c’est une méthode de décision."
    },
    {
      id: "quatrecomp", level: 1, type: "multi",
      q: "Quelles sont les quatre compétences visées par la séance ? (plusieurs réponses)",
      opts: ["Situer", "Rechercher", "Raisonner", "Décider", "Négocier", "Sanctionner"],
      correct: [0, 1, 2, 3],
      why: { 4: "Négocier est un sujet du cours, pas une des quatre compétences.", 5: "Le pouvoir disciplinaire, c’est la fiche 4, pas une compétence de cette séance." },
      exp: "Situer (hiérarchiser les sources, repérer celle qui prime), Rechercher (trouver et vérifier la convention applicable), Raisonner (qualifier les faits, articuler les règles), Décider (proposer une décision et savoir qui la valide)."
    },
    {
      id: "etapes", level: 1, type: "order",
      q: "Remets dans l’ordre les quatre étapes du cas pratique.",
      items: [
        "Trier et qualifier les faits",
        "Formuler la question de droit",
        "Chercher puis articuler les règles",
        "Décider"
      ],
      exp: "Faits, question de droit, règles, décision. Chaque cas de la séance suit ces quatre étapes, dans cet ordre.",
      tip: "Version complète de ta fiche : faits (prouvés / supposés / inconnus) → qualification → question de droit → sources → syllogisme → décision + trace."
    },
    {
      id: "majeure", level: 1, type: "single",
      q: "Dans le syllogisme juridique, que contient la « majeure » ?",
      opts: ["La règle et ses conditions", "Les faits qualifiés", "La conséquence", "La décision du manager"],
      correct: 0,
      why: { 1: "Ça, c’est la mineure.", 2: "Ça, c’est la conclusion." },
      exp: "Majeure = la règle et ses conditions. Mineure = les faits qualifiés. Conclusion = la conséquence."
    },
    {
      id: "urgence", level: 1, type: "single", fixed: true,
      q: "L’urgence d’une commande client autorise le manager à écarter une règle impérative.",
      opts: ["Vrai", "Faux"], correct: 1,
      exp: "Faux. Un fait de gestion (l’urgence client) explique une décision, il n’autorise pas à déroger. Une règle d’ordre public ne se contourne pas, même pour sauver une livraison."
    },
    {
      id: "sommet", level: 1, type: "single",
      q: "Quelle source est tout en haut de la hiérarchie des normes ?",
      opts: ["Le bloc de constitutionnalité", "Le droit de l’Union européenne", "La loi", "La convention collective de branche"],
      correct: 0,
      why: { 1: "Il est juste en dessous : le droit international et européen est supérieur à la loi, mais pas à la Constitution." },
      exp: "Le bloc de constitutionnalité (Constitution de 1958, Préambule de 1946) garantit la liberté syndicale, le droit de grève et l’égalité."
    },
    {
      id: "reglement-directive", level: 1, type: "single",
      q: "Quelle différence entre un règlement et une directive de l’Union européenne ?",
      opts: [
        "Le règlement s’applique directement en droit interne ; la directive doit être transposée",
        "La directive s’applique directement ; le règlement doit être transposé",
        "Aucune différence",
        "Le règlement ne vaut que pour les États qui l’acceptent"
      ], correct: 0,
      exp: "Les règlements s’appliquent directement en droit interne. Les directives supposent une transposition.",
      tip: "Règlement = direct ; directive = à transposer."
    },
    {
      id: "dates-orga", level: 1, type: "match",
      q: "Associe chaque organisation à son année de création.",
      pairs: [
        ["Organisation internationale du travail (OIT)", "1919"],
        ["Conseil de l’Europe", "1949"],
        ["Union européenne (traités de Rome)", "1957"]
      ],
      exp: "OIT : 1919, sous l’égide du traité de Versailles (187 États aujourd’hui). Conseil de l’Europe : 1949, avec la Convention européenne des droits de l’homme et la Charte sociale européenne. Union européenne : 1957."
    },
    {
      id: "cph", level: 1, type: "single",
      q: "Quel juge est compétent en première instance pour un litige sur le contrat individuel (salaire, congés, sanction, rupture) ?",
      opts: ["Le conseil de prud’hommes", "Le tribunal judiciaire", "Le tribunal administratif", "Le tribunal correctionnel"],
      correct: 0,
      why: { 1: "Le tribunal judiciaire juge les relations collectives (accords, syndicats, CSE, élections)." },
      exp: "Contrat individuel : conseil de prud’hommes, puis cour d’appel, puis Cour de cassation (chambre sociale)."
    },
    {
      id: "ri50", level: 1, type: "single",
      q: "À partir de quel effectif le règlement intérieur est-il obligatoire ?",
      opts: ["11 salariés", "20 salariés", "50 salariés", "250 salariés"], correct: 2,
      exp: "Il est obligatoire dans les entreprises d’au moins 50 salariés (12 mois après le franchissement du seuil). C’est un document unilatéral de l’employeur."
    },
    {
      id: "cassation", level: 1, type: "single",
      q: "La Cour de cassation, c’est…",
      opts: [
        "Un troisième degré de juridiction qui rejuge les faits",
        "Une juridiction qui juge le droit, pas les faits",
        "Le juge qui vérifie la conformité des lois à la Constitution",
        "Le juge qui interprète le droit de l’Union européenne"
      ], correct: 1,
      why: { 2: "Ça, c’est le Conseil constitutionnel (QPC).", 3: "Ça, c’est la CJUE (renvoi préjudiciel)." },
      exp: "La cassation juge le droit, pas les faits : ce n’est pas un troisième degré. Chambre sociale pour le travail."
    },
    {
      id: "usage", level: 1, type: "single",
      q: "Qu’est-ce qu’un « usage » en droit du travail ?",
      opts: [
        "Une pratique générale, constante et fixe",
        "N’importe quelle habitude d’un salarié",
        "Une clause écrite du contrat de travail",
        "Une règle imposée par la loi"
      ], correct: 0,
      exp: "Un usage est une pratique qui présente trois caractères : généralité, constance, fixité. Il peut créer des avantages pour les salariés."
    },
    {
      id: "plus-favorable", level: 1, type: "single", fixed: true,
      q: "En droit du travail, la règle la plus favorable au salarié l’emporte toujours.",
      opts: ["Vrai", "Faux"], correct: 1,
      exp: "Faux. Il n’existe pas de règle universelle du « plus favorable ». On identifie la matière, puis l’article qui organise l’articulation entre les textes, puis on vérifie les conditions.",
      tip: "Le bon raisonnement commence par l’objet précis de la règle, pas par un classement automatique."
    },

    /* ───────────── NIVEAU 2 · RÈGLES DU JEU ───────────── */
    {
      id: "pyramide", level: 2, type: "order",
      q: "Remets la pyramide des normes dans l’ordre, de la plus haute à la plus basse.",
      items: [
        "Bloc de constitutionnalité",
        "Droit international et européen",
        "Lois et règlements (Code du travail)",
        "Conventions et accords collectifs",
        "Règlement intérieur",
        "Usages et engagements unilatéraux",
        "Contrat de travail"
      ],
      exp: "Chaque norme doit respecter celles qui sont au-dessus. Une seule exception de taille : le contrat de travail peut contenir une clause plus favorable au salarié.",
      tip: "Une phrase pour s’en souvenir : Constitution, international, loi, accords, règlement intérieur, usages, contrat."
    },
    {
      id: "trois-blocs", level: 2, type: "match",
      q: "Associe chaque bloc du Code du travail à sa définition.",
      pairs: [
        ["Ordre public", "Une limite impérative (ex. : un taux négocié d’heures sup. jamais sous 10 %)"],
        ["Champ de la négociation", "La règle à chercher dans l’accord (entreprise ou établissement, à défaut branche)"],
        ["Règle supplétive", "La solution à défaut d’accord (ex. : heures sup. à 25 % puis 50 %)"]
      ],
      exp: "Le Code du travail se lit en trois blocs. Pour chaque règle, le manager repère ce qui est impératif, ce qu’un accord peut fixer, et la règle supplétive à défaut d’accord."
    },
    {
      id: "supletif", level: 2, type: "single", fixed: true,
      q: "« Supplétif » veut dire « facultatif » : l’employeur peut choisir de ne pas appliquer la règle.",
      opts: ["Vrai", "Faux"], correct: 1,
      exp: "Faux. Supplétif ≠ facultatif : la règle s’applique à défaut d’accord sur le même point."
    },
    {
      id: "plancher10", level: 2, type: "single",
      q: "Quel est le taux de majoration minimal que peut fixer un accord pour les heures supplémentaires ?",
      opts: ["Aucun minimum", "5 %", "10 %", "25 %"], correct: 2,
      why: { 3: "25 %, c’est le taux supplétif (à défaut d’accord), pas le plancher de la négociation." },
      exp: "Ordre public : un taux négocié ne peut pas descendre sous 10 %. À défaut d’accord, règle supplétive : 25 % pour les 8 premières heures, puis 50 %.",
      tip: "Le manager ne promet pas un taux avant d’avoir identifié le régime et l’accord applicables."
    },
    {
      id: "conv-principe", level: 2, type: "single",
      q: "Quelle convention collective s’applique en principe à une entreprise ?",
      opts: [
        "Celle du métier du salarié",
        "Celle de l’activité principale réellement exercée par l’employeur (L. 2261-2)",
        "Celle qui est la plus favorable au salarié",
        "Celle que désigne le code APE"
      ], correct: 1,
      why: {
        0: "Piège classique : on regarde l’employeur, pas le poste du salarié.",
        3: "L’APE est un indice de recherche, pas le critère."
      },
      exp: "L. 2261-2 : c’est l’activité principale réellement exercée par l’employeur qui commande. Pour la trouver : décrire ce qui est réellement produit ou vendu, établir l’activité principale, puis confronter les faits au champ du texte."
    },
    {
      id: "indices", level: 2, type: "multi",
      q: "Lesquels de ces éléments ne sont que des indices pour retrouver la convention applicable ? (plusieurs réponses)",
      opts: [
        "Le code APE",
        "Le code IDCC du bulletin de paie",
        "L’activité principale réellement exercée",
        "Le champ professionnel et territorial du texte"
      ], correct: [0, 1],
      why: {
        2: "C’est le critère de fond, pas un simple indice.",
        3: "C’est ce qu’on vérifie une fois le texte trouvé."
      },
      exp: "L’APE indique une activité, l’IDCC identifie une convention : ils orientent la recherche, sans la trancher. Le bulletin peut d’ailleurs se tromper : une discordance est une question à instruire, pas à corriger par un simple changement de code."
    },
    {
      id: "quatre-verifs", level: 2, type: "multi",
      q: "Quelles sont les quatre vérifications à faire avant d’appliquer un texte conventionnel ? (plusieurs réponses)",
      opts: [
        "Le champ professionnel",
        "Le champ territorial",
        "L’extension (ou l’adhésion de l’employeur)",
        "La version en vigueur",
        "L’ancienneté du salarié concerné",
        "Le niveau hiérarchique de l’auteur de la demande"
      ], correct: [0, 1, 2, 3],
      exp: "Champ professionnel, champ territorial, extension (ou adhésion), version en vigueur à la date de la situation. Un texte étendu est obligatoire dans son champ ; sinon, il faut que l’employeur soit lié aux signataires."
    },
    {
      id: "ri-contenu", level: 2, type: "single",
      q: "Que peut contenir un règlement intérieur ?",
      opts: [
        "Santé, sécurité et discipline, avec des restrictions aux libertés justifiées et proportionnées",
        "Toutes les conditions de travail, y compris la rémunération",
        "Uniquement le planning des équipes",
        "Les clauses plus favorables du contrat"
      ], correct: 0,
      exp: "Contenu limité à la santé-sécurité et à la discipline (L. 1321-1 et suivants). Il énumère aussi les règles sur le harcèlement moral, sexuel et les agissements sexistes. Toute restriction aux libertés doit être justifiée et proportionnée."
    },
    {
      id: "accord-50", level: 2, type: "single",
      q: "Un accord d’entreprise est valide, en règle générale, s’il est signé par des syndicats représentatifs ayant recueilli…",
      opts: [
        "Plus de 50 % des suffrages au 1er tour des élections du CSE",
        "Plus de 10 % des suffrages",
        "L’unanimité des syndicats présents dans l’entreprise",
        "Plus de 66 % des salariés"
      ], correct: 0,
      exp: "C’est la règle majoritaire de L. 2232-12. À défaut de stipulation, la durée de l’accord est de 5 ans (L. 2222-4).",
      tip: "À retenir : 50 % des suffrages au 1er tour, 5 ans par défaut."
    },
    {
      id: "usage-denonciation", level: 2, type: "single",
      q: "Comment mettre fin valablement à un usage ?",
      opts: [
        "Il suffit de ne plus l’appliquer",
        "Informer le CSE, informer chaque salarié par écrit et respecter un délai de prévenance",
        "Afficher une note dans l’entreprise",
        "Attendre le départ du dernier salarié concerné"
      ], correct: 1,
      exp: "Dénonciation régulière : information du CSE, information individuelle écrite, délai de prévenance. À défaut, l’usage continue de s’appliquer."
    },
    {
      id: "signature", level: 2, type: "single", fixed: true,
      q: "Un salarié qui signe un contrat contenant une clause contraire à une règle impérative est lié par cette clause.",
      opts: ["Vrai", "Faux"], correct: 1,
      exp: "Faux. Le consentement du salarié ne rend pas valable une clause contraire à une règle impérative. Une clause plus favorable peut s’appliquer, mais la signature ne permet pas d’écarter l’ordre public."
    },
    {
      id: "sam", level: 2, type: "single",
      q: "Sam a travaillé 39 h cette semaine, à la demande de l’employeur, sans aménagement du temps de travail. Dans le syllogisme, cette phrase est…",
      opts: ["La majeure", "La mineure", "La conclusion", "La question de droit"], correct: 1,
      why: { 0: "La majeure serait la règle : « au-delà de 35 h, les heures effectuées sont supplémentaires dans le régime retenu »." },
      exp: "C’est la mineure : les faits qualifiés (39 h, à la demande de l’employeur, même semaine). La conclusion : 4 heures supplémentaires à traiter, puis vérifier leur majoration ou leur repos."
    },
    {
      id: "juges", level: 2, type: "match",
      q: "Associe chaque nature de litige à son juge de première instance.",
      pairs: [
        ["Contrat individuel (salaire, congés, sanction, rupture)", "Conseil de prud’hommes"],
        ["Relations collectives (accords, syndicats, CSE, élections)", "Tribunal judiciaire"],
        ["Sécurité sociale (AT/MP, faute inexcusable, cotisations)", "Tribunal judiciaire, pôle social"],
        ["Infraction pénale (harcèlement, discrimination, entrave)", "Tribunal correctionnel"],
        ["Licenciement d’un salarié protégé, PSE", "Tribunal administratif"]
      ],
      exp: "Un même dossier RH peut relever de plusieurs juges, chacun avec ses voies de recours : cour d’appel puis Cour de cassation pour l’ordre judiciaire, cour administrative d’appel puis Conseil d’État pour l’administratif."
    },
    {
      id: "hors-filieres", level: 2, type: "match",
      q: "Trois contrôles ne sont pas un degré d’appel. Associe chacun à son juge.",
      pairs: [
        ["QPC", "Conseil constitutionnel : conformité de la loi à la Constitution"],
        ["Renvoi préjudiciel", "CJUE : interprétation du droit de l’Union"],
        ["Requête individuelle", "CEDH : après épuisement des recours internes"]
      ],
      exp: "À ne pas confondre : la CJUE (Union européenne) interprète le droit de l’Union sur renvoi d’un juge national ; la CEDH (Conseil de l’Europe) est saisie par requête après épuisement des recours internes."
    },

    /* ───────────── NIVEAU 3 · ARTICULATION ───────────── */
    {
      id: "jp-1997", level: 3, type: "single",
      q: "Cass. soc., 20 mai 1997 : un salarié refuse exceptionnellement des heures supplémentaires parce qu’il a été prévenu trop tard, et il est licencié. Que contrôlent les juges ?",
      opts: [
        "Seulement si le contrat prévoit des heures supplémentaires",
        "Les circonstances du refus et le temps laissé au salarié pour s’organiser",
        "Uniquement le nombre d’heures demandées",
        "Si le syndicat a donné son accord"
      ], correct: 1,
      exp: "Les juges examinent les circonstances du refus et le temps laissé pour s’organiser. Ici, le licenciement n’a pas de cause réelle et sérieuse.",
      tip: "Pour le manager : identifier le critère dégagé (prévenance suffisante ?), puis vérifier si les faits sont comparables. Un arrêt tranche un litige (art. 5 C. civ.) : on le lit avec sa date et ses faits, on ne recopie pas son résultat."
    },
    {
      id: "articles", level: 3, type: "match",
      q: "Associe chaque article du Code du travail à ce qu’il organise.",
      pairs: [
        ["L. 2251-1", "Un accord peut être plus favorable, jamais déroger à l’ordre public"],
        ["L. 2253-1", "Bloc 1 : la branche prime (13 matières), sauf garanties au moins équivalentes"],
        ["L. 2253-2", "Bloc 2 : la branche prime seulement si elle le stipule expressément"],
        ["L. 2253-3", "Bloc 3 : l’accord d’entreprise prime sur toutes les autres matières"],
        ["L. 2254-1", "La clause plus favorable du contrat est conservée"],
        ["L. 2261-2", "La convention suit l’activité principale de l’employeur"]
      ],
      exp: "Voilà ta boîte à outils d’articulation : L. 2251-1 pour la loi et l’accord, L. 2253-1 à 3 pour la branche et l’entreprise, L. 2254-1 pour l’accord et le contrat. L. 2261-2 sert avant tout ça, à trouver la convention."
    },
    {
      id: "bloc1-cas", level: 3, type: "single",
      q: "Un accord d’entreprise fixe des salaires minima inférieurs à ceux de la branche, sans garanties équivalentes. Qui prime ?",
      opts: [
        "L’accord d’entreprise, parce que l’entreprise connaît mieux sa situation",
        "La branche, parce que les salaires minima relèvent du bloc 1",
        "Le contrat de travail, dans tous les cas",
        "Aucun des deux : il faut un référendum"
      ], correct: 1,
      exp: "Bloc 1 (L. 2253-1, 13 matières) : la branche prime, sauf garanties au moins équivalentes dans l’entreprise. Ici, il n’y en a pas : la branche l’emporte."
    },
    {
      id: "bloc3-cas", level: 3, type: "single",
      q: "Sur une matière listée ni au bloc 1 ni au bloc 2, un accord d’entreprise moins favorable que la branche…",
      opts: [
        "Est nul",
        "Prime, qu’il soit antérieur ou postérieur à l’accord de branche (L. 2253-3)",
        "Ne prime que s’il est postérieur",
        "Ne prime que si le salarié l’accepte"
      ], correct: 1,
      why: { 0: "Le caractère « moins favorable » ne suffit pas à le rendre nul : sur le bloc 3, l’accord d’entreprise prime même s’il est moins favorable." },
      exp: "Bloc 3 : l’accord d’entreprise prime, antérieur ou postérieur. À défaut d’accord d’entreprise, on applique la branche."
    },
    {
      id: "bloc2-cas", level: 3, type: "single",
      q: "Sur la prévention des risques professionnels (bloc 2), un accord d’entreprise postérieur moins protecteur peut-il écarter la branche ?",
      opts: [
        "Jamais",
        "Oui si la branche n’a pas verrouillé la matière ; si elle l’a fait expressément, seulement avec des garanties au moins équivalentes",
        "Toujours",
        "Seulement avec l’accord du CSE"
      ], correct: 1,
      exp: "Bloc 2 (L. 2253-2) : la branche ne prime que si elle le stipule expressément (verrouillage). Même verrouillée, un accord d’entreprise postérieur peut s’appliquer avec des garanties au moins équivalentes."
    },
    {
      id: "bloc2-liste", level: 3, type: "multi",
      q: "Quelles matières relèvent du bloc 2 (verrouillage possible par la branche) ? (plusieurs réponses)",
      opts: [
        "Prévention des effets de l’exposition aux risques professionnels",
        "Insertion professionnelle et maintien dans l’emploi des travailleurs handicapés",
        "Effectif à partir duquel les délégués syndicaux sont désignés",
        "Primes pour travaux dangereux ou insalubres",
        "Salaires minima",
        "Classifications"
      ], correct: [0, 1, 2, 3],
      why: { 4: "Salaires minima : bloc 1.", 5: "Classifications : bloc 1." },
      exp: "Le bloc 2 compte quatre matières : risques professionnels, handicap, délégués syndicaux (effectif de désignation), primes pour travaux dangereux ou insalubres."
    },
    {
      id: "bloc1-liste", level: 3, type: "multi",
      q: "Quelles matières relèvent du bloc 1 (la branche prime) ? (plusieurs réponses)",
      opts: [
        "Salaires minima hiérarchiques",
        "Classifications",
        "Égalité professionnelle entre les femmes et les hommes",
        "Conditions et durées de renouvellement de la période d’essai",
        "Prévention des risques professionnels",
        "Dates de prise des congés"
      ], correct: [0, 1, 2, 3],
      why: {
        4: "Bloc 2 (verrouillage possible).",
        5: "Texte spécial (L. 3141-15) : accord d’entreprise, à défaut branche."
      },
      exp: "Le bloc 1 compte 13 matières : minima, classifications, certaines mesures de durée du travail, CDD et intérim, égalité professionnelle, période d’essai renouvelée, etc."
    },
    {
      id: "textes-speciaux", level: 3, type: "single",
      q: "Pour le taux de majoration des heures supplémentaires (texte spécial L. 3121-33), quel niveau a la priorité ?",
      opts: [
        "La branche",
        "L’accord d’entreprise ou d’établissement, à défaut la branche",
        "Le contrat de travail",
        "Le règlement intérieur"
      ], correct: 1,
      exp: "Textes spéciaux : heures supplémentaires (L. 3121-33), forfaits annuels (L. 3121-63), congés (L. 3141-15). Chaque fois : accord d’entreprise, à défaut branche."
    },
    {
      id: "specialite", level: 3, type: "single",
      q: "Le forfait jours écarte les durées maximales horaires (L. 3121-62). Quel principe joue ici ?",
      opts: [
        "Le principe de faveur",
        "La spécialité : le texte spécial déroge au texte général",
        "La hiérarchie des normes, la loi l’emporte toujours",
        "La primauté du droit de l’Union"
      ], correct: 1,
      exp: "Principe de spécialité : le texte spécial déroge au général. Le forfait jours, texte spécial, écarte donc les maxima de durée quotidienne et hebdomadaire exprimés en heures."
    },
    {
      id: "garanties-eq", level: 3, type: "single",
      q: "Comment apprécie-t-on des « garanties au moins équivalentes » ?",
      opts: [
        "Clause par clause, au choix du salarié",
        "Par ensemble de garanties portant sur la même matière",
        "Globalement, sur tout l’accord",
        "Seulement sur la rémunération"
      ], correct: 1,
      exp: "L’appréciation se fait par ensemble de garanties, sur une même matière. On ne pioche pas clause par clause, et on ne mélange pas les matières."
    },
    {
      id: "bad-4ans", level: 3, type: "single",
      q: "La loi du 24 octobre 2025 retient une périodicité de 4 ans au plus pour l’entretien professionnel. Que peut faire la branche (BAD) ?",
      opts: [
        "Retenir 4 ans, ou faire mieux pour le salarié (ex. entretien anticipé dès 2 ans sur demande)",
        "Prévoir 5 ou 6 ans si elle le décide",
        "Rien : la loi interdit toute négociation",
        "Supprimer l’entretien"
      ], correct: 0,
      exp: "La branche ne peut pas dépasser 4 ans, mais elle peut faire mieux pour le salarié : l’avenant 78/2026 retient 4 ans et ajoute un entretien anticipé dès 2 ans. Et la loi ne s’impose pas d’emblée aux accords : elle laisse d’abord la branche renégocier, jusqu’au 1er octobre 2026."
    },
    {
      id: "sans-ds", level: 3, type: "multi",
      q: "Dans une entreprise d’au moins 50 salariés sans délégué syndical, un accord peut être conclu par… (plusieurs réponses)",
      opts: [
        "Des élus du CSE mandatés, avec approbation des salariés",
        "Des élus du CSE non mandatés, selon la majorité des suffrages",
        "Le directeur seul, par décision unilatérale",
        "Le premier manager qui en fait la demande"
      ], correct: [0, 1],
      exp: "L. 2232-24 et 25 : élus du CSE mandatés (avec approbation des salariés) ou non mandatés (majorité des suffrages). Une décision unilatérale n’est pas un accord collectif."
    },
    {
      id: "apc", level: 3, type: "single",
      q: "Accord de performance collective (L. 2254-2) : un salarié refuse que l’accord modifie son contrat. Que se passe-t-il ?",
      opts: [
        "Rien : sa clause contractuelle prime toujours",
        "L’accord s’impose au contrat ; le salarié a 1 mois pour refuser par écrit et peut être licencié dans les 2 mois",
        "Il est licencié immédiatement",
        "L’accord est nul à son égard"
      ], correct: 1,
      why: { 0: "C’est la règle ordinaire (L. 2254-1). L’APC en est justement l’exception." },
      exp: "L’accord de performance collective s’impose au contrat. Le salarié dispose d’un mois pour refuser par écrit ; l’employeur peut le licencier dans les deux mois."
    },
    {
      id: "frise-conges", level: 3, type: "order",
      q: "Congés payés et maladie : remets la frise dans l’ordre chronologique.",
      items: [
        "Directive 2003/88/CE : au moins 4 semaines de congé payé (4 nov. 2003)",
        "Charte des droits fondamentaux : force de traité (1er déc. 2009)",
        "CJUE, Bauer : art. 31 § 2 invocable contre un employeur privé (6 nov. 2018)",
        "Cass. soc. : L. 3141-3 écarté partiellement (13 sept. 2023)",
        "Conseil constitutionnel : loi conforme à la Constitution (8 févr. 2024)",
        "Loi du 22 avril 2024 : L. 3141-5 réécrit (rétroactif au 1er déc. 2009)"
      ],
      exp: "La directive pose la règle, la CJUE la rend invocable contre un employeur privé, le juge écarte la loi contraire, puis le législateur s’adapte. Le droit de l’Union prime : le juge écarte la loi contraire avant que le législateur ne la réécrive."
    },
    {
      id: "bauer", level: 3, type: "single",
      q: "Pourquoi l’arrêt Bauer (CJUE, 2018) change-t-il la donne pour les congés payés ?",
      opts: [
        "Il permet d’invoquer l’art. 31 § 2 de la Charte contre un employeur privé, alors qu’une directive ne le permettait pas (Dominguez, 2012)",
        "Il transpose la directive en droit français",
        "Il annule la loi française",
        "Il crée un droit à six semaines de congés"
      ], correct: 0,
      exp: "Dominguez (2012) : une directive non transposée n’est pas invocable entre particuliers. Bauer (2018) : l’art. 31 § 2 de la Charte l’est contre un employeur privé. Le juge national doit donc laisser inappliquée la réglementation contraire."
    },
    {
      id: "cc-2024", level: 3, type: "single", fixed: true,
      q: "Le 8 février 2024, le Conseil constitutionnel a jugé le texte français sur les congés (QPC) contraire à la Constitution.",
      opts: ["Vrai", "Faux"], correct: 1,
      exp: "Faux. La loi a été jugée conforme à la Constitution : le conflit reste européen. C’est avec le droit de l’Union que le texte français posait problème, et c’est le juge ordinaire qui l’a écarté (Cass. soc., 13 sept. 2023)."
    },
    {
      id: "maladie-2024", level: 3, type: "single",
      q: "Depuis la loi du 22 avril 2024, combien de jours ouvrables de congés un salarié acquiert-il pour un mois d’arrêt non professionnel ?",
      opts: [
        "2,5 jours ouvrables par mois",
        "2 jours ouvrables par mois d’arrêt, 24 jours au plus",
        "1 jour par mois",
        "Aucun : seul le travail effectif compte"
      ], correct: 1,
      why: {
        0: "2,5 jours par mois, c’est la règle du travail effectif.",
        3: "C’était l’ancienne condition de travail effectif, justement écartée par le juge puis par la loi."
      },
      exp: "L. 3141-5-1 : 2 jours ouvrables par mois d’arrêt, 24 jours au plus. L’indemnité est de 80 % de la rémunération (L. 3141-24), avec un report de 15 mois pour les congés non pris du fait de l’arrêt (L. 3141-19-1)."
    },

    /* ───────────── NIVEAU 4 · CAS PRATIQUES ───────────── */
    {
      id: "tours-conv", level: 4, type: "single",
      q: "Tours vend des études (implantation, acoustique, éclairage) comme prestations distinctes ; l’activité principale de l’entreprise est la fabrication à Orléans. Quelle convention appliquer à Tours ?",
      opts: [
        "Celle des études et du conseil, d’office, puisque Tours est un site distinct",
        "Celle de l’activité principale (fabrication), tant que l’exception d’un centre d’activité autonome n’est pas démontrée",
        "Celle que choisit Alain pour son équipe",
        "Celle du métier de chaque salarié de Tours"
      ], correct: 1,
      why: { 0: "Un site distinct ou un CSE d’établissement ne prouve pas, à lui seul, le rattachement conventionnel." },
      exp: "On part de l’activité principale. Le cas de Tours oblige à examiner une éventuelle exception, pas à changer d’emblée de convention : l’exception se démontre, elle ne se présume pas."
    },
    {
      id: "tours-pieces", level: 4, type: "multi",
      q: "Pour démontrer que Tours est un centre d’activité autonome, quelles pièces demander ? (plusieurs réponses)",
      opts: [
        "Offres, factures et contrats clients",
        "Organigramme, affectations et moyens propres du site",
        "Délégation, décisions locales, budget et circuits de validation",
        "Le code APE de l’entreprise",
        "L’existence d’un CSE d’établissement à Tours"
      ], correct: [0, 1, 2],
      why: {
        3: "L’APE est un indice de recherche, il ne prouve pas l’autonomie du site.",
        4: "À ne pas confondre : l’établissement distinct du CSE (L. 2313-4) n’est pas le centre d’activité autonome."
      },
      exp: "Deux conditions à examiner ensemble : une activité nettement différenciée (offres, factures, contrats clients), et une organisation et une autonomie propres (organigramme, moyens, délégation, budget). Si elles sont établies, on examine la convention correspondant à l’activité de Tours."
    },
    {
      id: "conv-trouvee", level: 4, type: "single",
      q: "Tu as trouvé une convention dont l’intitulé ressemble à l’activité. Que reste-t-il à faire ?",
      opts: [
        "Rien, l’intitulé suffit",
        "Vérifier le champ, l’extension (ou l’adhésion), la version, la date d’effet et la cohérence du dossier",
        "Appliquer le code IDCC du bulletin de paie sans autre contrôle",
        "Demander à chaque salarié quelle convention il préfère"
      ], correct: 1,
      exp: "Le résultat attendu est un texte applicable, pas un intitulé ressemblant. Contrôles : champ, lien avec l’employeur (étendu, ou employeur lié aux signataires), date et version, cohérence entre contrat, bulletin et accords. Une discordance est une question à instruire, soumise aux RH."
    },
    {
      id: "julie", level: 4, type: "single",
      q: "Julie demande 5 jours de congés (12 jours disponibles). Horizon attend une étude le 30 octobre. Hypothèse : Tours relève de Syntec. Quelle décision ?",
      opts: [
        "Accord automatique : le solde est suffisant",
        "Refus automatique : l’échéance Horizon prime",
        "Thomas tranche seul, sans en parler",
        "Alain décide après examen avec Sophie : confirmer les dates, ou expliquer un refus étayé et non abusif, en cherchant une autre solution avec Julie"
      ], correct: 3,
      why: {
        0: "Le solde de 12 jours ne donne pas à Julie le libre choix des dates.",
        1: "L’échéance justifie une analyse de la couverture, elle ne prouve pas à elle seule que Julie doit rester toute la semaine."
      },
      exp: "Ni accord ni refus automatique. L’art. 5.4 Syntec organise la fixation des dates après consultation de la salariée et selon les nécessités du service. Un refus doit être étayé et non abusif. Alain décide dans sa délégation ; Sophie conseille et accompagne.",
      tip: "Si les dates avaient déjà été autorisées, leur modification relèverait d’une autre analyse."
    },
    {
      id: "karim-taux", level: 4, type: "single",
      q: "Karim (temps plein) passe de 35 à 41 h par semaine. À défaut de taux collectif différent, quelle majoration pour ces 6 heures ?",
      opts: ["10 %", "25 %", "50 %", "Aucune : c’est de la modulation"], correct: 1,
      why: { 0: "10 %, c’est le plancher d’un taux négocié, pas le taux supplétif." },
      exp: "6 heures supplémentaires (41 − 35). À défaut de taux collectif différent, les 8 premières heures supplémentaires sont majorées de 25 %."
    },
    {
      id: "karim-refus", level: 4, type: "single",
      q: "Imagine que Karim ait été prévenu trop tard et refuse exceptionnellement ces heures. Que dire ?",
      opts: [
        "Son refus est toujours fautif",
        "En principe il doit les effectuer, mais un refus exceptionnel peut être légitime si la prévenance est insuffisante",
        "Un salarié peut toujours refuser des heures supplémentaires",
        "Il faut 7 ou 8 jours de délai, sinon la demande est nulle"
      ], correct: 1,
      why: { 3: "Le délai de sept ou huit jours ne s’applique pas automatiquement à cette demande." },
      exp: "En principe, Karim doit effectuer les heures supplémentaires régulièrement demandées. Un refus exceptionnel peut être légitime si la prévenance est insuffisante (Cass. soc., 20 mai 1997)."
    },
    {
      id: "karim-controles", level: 4, type: "multi",
      q: "Avant de valider les 6 heures de Karim, que faut-il faire ou contrôler ? (plusieurs réponses)",
      opts: [
        "Faire valider la demande par Alain",
        "Contrôler les repos (11 h) et les maxima (10 h par jour, 48 h par semaine, moyenne légale de 44 h sur 12 semaines) et le contingent",
        "Relever les heures effectivement réalisées",
        "Prévenir Karim et examiner toute contrainte précise de sa part",
        "Obtenir sa signature pour chaque heure supplémentaire",
        "Passer par un avenant de forfait jours"
      ], correct: [0, 1, 2, 3],
      why: {
        4: "Aucune signature heure par heure n’est exigée : en revanche, relever les heures réalisées est indispensable.",
        5: "Karim est à temps plein, aux plages habituelles : le forfait jours n’a rien à voir ici."
      },
      exp: "Faire valider par Alain, prévenir Karim, contrôler les repos, les maxima et le contingent, relever les heures effectivement réalisées."
    },
    {
      id: "claire", level: 4, type: "single",
      q: "Claire a un forfait de 218 jours ; l’accord de Tours fixe 210 jours pour sa catégorie. Que retenir ?",
      opts: [
        "Les 218 jours restent valables : elle a signé",
        "210 jours sert de cadre de comparaison : le 218 n’est pas plus favorable, l’écrit est à régulariser avec Alain et Sophie",
        "On passe Claire à 208 jours, comme Thomas",
        "Le forfait est automatiquement nul, quoi qu’il arrive"
      ], correct: 1,
      why: { 0: "Le consentement du salarié ne permet pas d’écarter une protection impérative ni de rendre valable une clause moins favorable que le cadre collectif." },
      exp: "Dans un forfait en jours, moins de jours travaillés est plus favorable. 218 est au-dessus de 210 : la clause du contrat n’est pas plus favorable que le cadre collectif, donc elle ne se conserve pas au titre de L. 2254-1. L’écrit est à régulariser."
    },
    {
      id: "thomas", level: 4, type: "single",
      q: "Thomas a un forfait de 208 jours, l’accord de Tours fixe 210 jours. L’employeur peut-il le relever à 210 ?",
      opts: [
        "Oui, l’accord s’applique à tous de la même façon",
        "Non : la clause contractuelle plus favorable est conservée (L. 2254-1), sans relèvement unilatéral",
        "Oui, avec un simple préavis d’un mois",
        "Oui, par décision d’Alain seul"
      ], correct: 1,
      exp: "208 jours est plus favorable que 210 sur le même objet comparé (le nombre de jours travaillés) : la stipulation est conservée. Pas de relèvement unilatéral à 210."
    },
    {
      id: "forfait-conditions", level: 4, type: "multi",
      q: "Quelles sont les conditions d’un forfait jours valide ? (plusieurs réponses)",
      opts: [
        "Un accord collectif qui l’autorise",
        "L’éligibilité du salarié (cadre autonome)",
        "Une convention individuelle écrite fixant le nombre de jours",
        "Une rémunération adaptée",
        "Un suivi effectif de la charge de travail",
        "Le seul contrat signé"
      ], correct: [0, 1, 2, 3, 4],
      why: { 5: "C’est le piège : le contrat signé ne suffit pas, et le nombre de jours non plus." },
      exp: "Alain et Sophie vérifient l’éligibilité, l’accord écrit, la rémunération et le suivi réel de la charge. Le nombre de jours ne suffit pas à valider le forfait. Pour mémoire, un forfait annuel relève de l’accord d’entreprise, à défaut de la branche (L. 3121-63)."
    },
    {
      id: "renonciation", level: 4, type: "single",
      q: "Un salarié en forfait jours renonce à des jours de repos. Quelle majoration minimale prévoit la loi ?",
      opts: ["Aucune", "5 %", "10 %", "25 %"], correct: 2,
      exp: "La renonciation doit être volontaire, écrite et annuelle, avec une majoration d’au moins 10 % (L. 3121-59). Dans ta fiche, Syntec va plus loin : 20 % jusqu’à 222 jours, 35 % au-delà, avec 230 jours au maximum."
    },
    {
      id: "info-manquante", level: 4, type: "single",
      q: "Tu dois répondre à un salarié, mais il te manque une information (version d’un texte, date d’un avenant). Que fais-tu ?",
      opts: [
        "Je ne réponds pas tant que tout n’est pas vérifié",
        "Je donne une réponse provisoire : ce que les documents permettent de conclure, ce qui reste à vérifier, et qui valide",
        "Je choisis l’hypothèse la plus probable et je l’annonce comme certaine",
        "Je renvoie la question à la jurisprudence"
      ], correct: 1,
      exp: "Une réponse conditionnelle peut être juridiquement solide. Si une information manque, tu précises ce qu’elle changerait et qui doit la vérifier. Un article cité sans application aux faits ne suffit pas."
    },
    {
      id: "note-alain", level: 4, type: "multi",
      q: "Que doit contenir ta note d’une page à Alain ? (plusieurs réponses)",
      opts: [
        "Ce que je sais",
        "La règle retenue",
        "Mon raisonnement",
        "La décision proposée",
        "La réponse à adresser au salarié",
        "La liste complète des articles du Code du travail"
      ], correct: [0, 1, 2, 3, 4],
      why: { 5: "Une note utile est courte : elle cite le texte, l’article, sa version et la raison pour laquelle il s’applique, pas tout le Code." },
      exp: "Dossier de décision : faits triés et qualifiés avec leurs pièces, question de droit, règles articulées et références, application. Mise en œuvre : solution et conditions, point à faire valider, décisionnaire compétent, réponse au salarié et trace gardée."
    },
    {
      id: "reference-utile", level: 4, type: "single",
      q: "Qu’est-ce qu’une référence utile dans ton dossier ?",
      opts: [
        "Le numéro d’article seul",
        "Le texte, l’article, sa version et la raison pour laquelle il s’applique",
        "Le lien Légifrance seul",
        "Le nom de la convention"
      ], correct: 1,
      exp: "Réflexes documentaires : le dossier de l’entreprise pour distinguer norme et preuve, le Code du travail numérique pour comprendre la question et trouver un premier texte, Légifrance pour vérifier la version et conserver la référence exacte."
    },
    {
      id: "norme-preuve", level: 4, type: "multi",
      q: "Lesquels de ces documents renseignent sur des faits (preuve) plutôt qu’ils ne fixent une règle ? (plusieurs réponses)",
      opts: [
        "Un bulletin de paie",
        "Une demande de congés",
        "Un planning",
        "L’accord d’entreprise",
        "Le contrat de travail"
      ], correct: [0, 1, 2],
      why: {
        3: "Un accord fixe des règles collectives.",
        4: "Le contrat contient des engagements individuels : c’est une norme, pas seulement une preuve."
      },
      exp: "Un bulletin, une demande ou un planning renseignent sur des faits. Un accord fixe des règles collectives, le contrat des engagements individuels. Distingue la norme applicable, ce qui prouve les faits et ce qui reste une affirmation à vérifier."
    },
    {
      id: "boss-final", level: 4, type: "order",
      q: "Dernière question. Face à plusieurs textes (loi, branche, accord d’entreprise, contrat), remets dans l’ordre les trois questions d’articulation.",
      items: [
        "Loi et accord collectif : le texte autorise-t-il la négociation, sur quel objet et dans quelles limites ?",
        "Branche et entreprise : quelle matière est en cause, quel niveau la loi fait-elle primer ?",
        "Accord collectif et contrat : le contrat prévoit-il une stipulation plus favorable sur l’avantage comparé ?"
      ],
      exp: "Trois questions successives avant de comparer les avantages. Le niveau qui prime dépend de la matière et de la règle d’articulation : on commence par l’objet précis de la règle, pas par un classement automatique."
    }
  ]
};
