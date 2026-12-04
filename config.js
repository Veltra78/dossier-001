/* =====================================================================
   CNDI — FICHIER DE CONFIGURATION
   ---------------------------------------------------------------------
   C'est le SEUL fichier à modifier pour personnaliser le site.
   Ne touchez ni à index.html, ni à script.js, ni à style.css.

   Règles simples :
   • Remplacez les textes entre [CROCHETS_MAJUSCULES]. Tant qu'un
     placeholder n'est pas remplacé, il reste surligné en jaune sur le
     site : impossible d'en oublier un.
   • Les mots-clés entre {accolades} sont remplacés automatiquement :
       {prenom} {nom} {surnom} {numero} {sigle} {agent}
   • Gardez les guillemets "…" et les virgules en fin de ligne.
   • Pour une apostrophe dans un texte, utilisez ’ (typographique)
     ou laissez ' : les deux fonctionnent entre guillemets doubles.
   ===================================================================== */

const CONFIG = {

  /* ---------- L'INSTITUTION ---------- */
  institution: {
    nom: "Centre National de Documentation de l'Individu",
    sigle: "CNDI",
    devise: "Observer. Archiver. S'inquiéter.",
    service: "Direction de la Surveillance des Individus Ordinaires",
    directeur: "La team meltin's",       // signe les documents officiels
    versionPortail: "3.1.4",
  },

  /* ---------- LE SUJET (votre ami) ---------- */
  sujet: {
    prenom: "Jean-Charles",
    nom: "MCHANGAMA",
    surnom: "Le mec drôle(pas si sûr)",
    // Date de « découverte » : alimente le compteur de surveillance.
    // Format obligatoire : AAAA-MM-JJ (ex. "2015-09-01").
    dateDecouverte: "2025-05-05",
    // Jour de l'anniversaire, format MM-JJ (servira à une surprise).
    anniversaire: "11-28",
  },

  /* ---------- LE DOSSIER ---------- */
  dossier: {
    numero: "001",
    reference: "CNDI/DI/001-B",
    classification: "Secret Individu",
    statut: "Classifié",                   // affiché en tampon rouge
    volume: "Volume XIV sur ∞",
    agentReferent: "agent Lilian/Maylis", // apparaît caviardé
  },

  /* ---------- PAGE D'ACCUEIL ---------- */
  accueil: {
    surtitre: "Portail officiel · Accès public restreint",
    presentation:
      "Placé sous l'autorité directe de personne en particulier, le {sigle} a pour mission " +
      "de recenser, analyser et archiver l'intégralité des faits, gestes et déclarations " +
      "d'un individu unique, jugé par une commission indépendante d'un ordinaire préoccupant. " +
      "Le présent portail donne accès, sous conditions, au dossier n°{numero} : " +
      "47 agents mobilisés à temps plein, 3 tonnes de papier, aucune conclusion exploitable.",
    avertissement:
      "La consultation de ce dossier est réservée aux personnes dûment habilitées ou ayant " +
      "scanné un QR code. Une lecture prolongée peut entraîner fou rire, consternation ou " +
      "reprise involontaire des expressions du sujet. Le {sigle} décline toute responsabilité.",
    boutonAcces: "Accéder aux archives",
    mentionBouton: "Habilitation provisoire accordée aux porteurs du QR code.",
  },

  /* ---------- BANDEAU DÉFILANT « AVIS À LA POPULATION » ---------- */
  bandeau: [
    "Avis n°118 : le sujet a été aperçu en train de chausser une pair de crampon. Restez calmes.",
    "La cellule de crise est ouverte du lundi au vendredi, de 14 h à 14 h 15.",
    "Rappel : toute ressemblance avec un individu normal serait purement fortuite.",
    "Le service des réclamations est temporairement remplacé par un répondeur.",
    "Avis n°119 : Nous pensons que le sujet prépare son prochain match.",
  ],

  /* ---------- SÉQUENCE DE DÉMARRAGE ---------- */
  demarrage: {
    aChaqueVisite: false, // true = rejouée à chaque visite (sinon 1 fois par session)
    titre: "CNDI-OS v3.1.4 — Système d'archivage individuel",
    // [texte, statut]. Un statut autre que "OK" s'affiche en ambre.
    lignes: [
      ["Initialisation des tiroirs", "OK"],
      ["Dépoussiérage des disques durs", "OK"],
      ["Connexion au serveur central (Minitel)", "OK"],
      ["Chargement du dossier n°{numero}", "4 812 pièces"],
      ["Évaluation du niveau d'absurdité", "ÉLEVÉ"],
      ["Vérification de l'habilitation", "PROVISOIRE"],
    ],
    bienvenue: "Bienvenue, agent {agent}.",
  },

  /* ---------- INTITULÉS DES RUBRIQUES ---------- */
  rubriques: {
    fiche:        { titre: "Fiche d'identité",         sousTitre: "Signalement administratif du sujet" },
    citations:    { titre: "Archives littéraires",     sousTitre: "Déclarations recueillies et analysées" },
    affaires:     { titre: "Affaires non résolues",    sousTitre: "Registre des enquêtes en cours" },
    audiovisuel:  { titre: "Archives audiovisuelles",  sousTitre: "Photographies, vidéos et pièces visuelles" },
    distinctions: { titre: "Distinctions honorifiques", sousTitre: "Récompenses décernées par la Nation (ou presque)" },
    secret:       { titre: "Accès restreint",          sousTitre: "Archives de niveau Ω" },
  },

  /* =================================================================
    01 – FICHE D'IDENTITÉ
    Astuce valable partout : entourez un passage de ||doubles barres||
    pour le caviarder (barre noire).
     ================================================================= */
  fiche: {
    photo: "assets/img/identite.png",          // ex. "assets/img/identite.jpg"
    fonction: "Enorme acteur et humouriste", // ex. « Inspecteur général des siestes »
    lieuDecouverte: "Zagreb",
    signesParticuliers: "jamais dans le 15eme arrondissement",
    competences: [
      "Maitrise du ballon rond",
      "Acteur",
      "Project manager hors pair",
    ],
    defauts: [
      "Parfait",
      "Pessimiste sur les bords",
    ],
    // niveau de 1 à 5 : 1 Vert · 2 Jaune · 3 Orange · 4 Rouge · 5 Écarlate
    dangerosite: { niveau: 3, commentaire: "Se méfier du sujet, malgré son apparence charmante il peut être dangereux !" },
    etatPsychologique: {
      diagnostic: "Le sujet présente un état psychologique complexe, marqué par des fluctuations d'humeur et des comportements parfois imprévisibles. ",
      observations:
        "Lors des entretiens, le sujet s'est montré d'une aisance déconcertante et a su user de ses talents d'acteur pour manipuler les perceptions des praticiens. " ,
      recommandation: "Une surveillance continue est recommandée, ainsi qu'une évaluation psychologique approfondie pour mieux comprendre les motivations et les comportements du sujet.",
    },
    villeSignature: "Crosne",
  },

  /* =================================================================
     02 – ARCHIVES LITTÉRAIRES (citations)
     Ajoutez autant de blocs { … } que vous voulez.
     gravite : 1 Anodin · 2 Préoccupant · 3 Grave · 4 Critique · 5 Irréparable
     Exemple de ton pour l'analyse :
       « Le Bureau a consacré quatorze mois à l'étude de cette phrase.
         Les experts s'accordent sur un seul point : elle a été prononcée. »
     ================================================================= */
  citations: [
    {
      texte: "ELle a fait des choix",
      contexte: "Goumin",
      date: "2026",
      gravite: 2,
      analyse: "Dans un élan de lucidité, le sujet a reconnu que la personne concernée avait pris des décisions. Le Bureau salue cette prise de conscience.",
    },
    {
      texte: "Si je passe une mauvaise soirée, tout le monde passe une mauvaise soirée",
      contexte: "Piqué dans son égo, le sujet a décidé de punir ses proches pour son propre mal-être.",
      date: "2026",
      gravite: 5,
      analyse: "L'individu semble montrer une certaine apétence et satisfaction liée au malheur de ses proches. Cette tendance psychopatique pourrait amener à des actes potentiellements violents. A SURVEILLER ATTENTIVEMENT !",
    },
  ],

  /* =================================================================
     03 – AFFAIRES NON RÉSOLUES
     statut : "non-resolue" · "en-cours" · "classee" (sans suite) · "resolue"
     description / conclusion : une ligne vide (\n\n) = nouveau paragraphe.
     preuves : liste de photos (peut rester vide : preuves: []).
     ================================================================= */
  affaires: [
    {
      reference: "AF-2017-003",
      titre: "Le miroir dentifricé",
      date: "26/07/2025",
      lieu: "Zagreb, Croatie",
      statut: "en-cours",
      description: "Au cours d'une mission à Zagreb, l'individu aurait été mêlé à une affaire de dégradation de logement.\n\nAccompagné de complices, {surnom} aurait tenté de masquer les faits, oubliant le miroir de la salle de bain et laissant des effets personnels au sein du logement. Les auteurs n'ont pas étés inculpés pour leur délit...",
      preuves: [
        { src: "assets/img/miroir.jpeg", legende: "Miroir de la salle de bain" },
        { src: "assets/img/tshirt.jpeg", legende: "T-shirt abandonné" },
        { src: "assets/img/cles.jpeg", legende: "Clés oubliée" },
      ],
      conclusion: "L'affaire reste en cours d'investigation. Le Bureau recommande une surveillance accrue de l'individu lors de ses déplacements à l'étranger, ainsi qu'une évaluation psychologique approfondie pour déterminer les motivations derrière ces actes de dégradation.",
    },
    {
      reference: "AF-2019-011",
      titre: "Activités suspectes à l'ECE",
      date: "03/02/2026",
      lieu: "Paris, France",
      statut: "classee",
      description: "Le sujet est suspecté d'activités illégales au sein de l'établissement scolaire \"Ecole Centrale d'Electronique\" (ECE). Il aurait lui-même fourni des preuves de sa présence sur les lieux sur les réseaux sociaux.",
      preuves: [
        { src: "assets/img/ecenuit.jpeg", legende: "\"J’suis en pause, vous êtes où les copains ?\"" },
      ],
      conclusion: "L'affaire est classée. Le Bureau recommande de surveiller les activités du sujet sur les réseaux sociaux.",
    },
    {
      reference: "AF-2023-027",
      titre: "Sortie nocturne",
      date: "Toutes les semaines",
      lieu: "Roadmap",
      statut: "en-cours",
      // Document verrouillé : illisible tant que la section Ω n'est pas ouverte.
      verrouille: true,
      messageVerrou: "Ce dossier relève du Secret Défense Individuelle. Même le sujet n'y a pas accès.",
      description: "Le sujet est régulièrement aperçu en train de sortir la nuit, souvent accompagné de personnes non identifiées de types féminines dans les mêmes lieux listés ci-dessous : ",
      preuves: [
        {src: "assets/img/champdemars.png", legende: "Lieu des sorties nocturnes" },
        {src: "assets/img/crepe.png", legende: "Lieu des sorties nocturnes" },
      ],
      conclusion: "L'affaire est en cours d'investigation. Le suspect reste assez discret sur ses fréquentations et ses activités nocturnes. Le Bureau recommande une surveillance accrue et la collecte de preuves supplémentaires pour déterminer la nature exacte de ces sorties.",
    },
  ],

  /* =================================================================
     04 – ARCHIVES AUDIOVISUELLES
     type : "photo" · "video" · "capture"
     Placez les fichiers dans assets/img/ ou assets/video/.
     Vidéos : format .mp4 (H.264), idéalement moins de 10 Mo chacune,
     avec une image d'aperçu (poster) pour un chargement rapide.
     ================================================================= */
  medias: [
    { type: "photo",   src: "assets/img/bogoss.jpg", legende: "La première sortie des deux acolytes", date: "10/01/2026" },
    { type: "photo",   src: "assets/img/megane.png", legende: "La légende", date: "Un jour, on espère..." },
    { type: "photo", src: "assets/img/AlikebabaTeam.jpeg", legende: "L'équipe Alikebaba", date: "13/05/2026" },
  ],

  /* =================================================================
     05 – DISTINCTIONS HONORIFIQUES
     ================================================================= */
  signataireDistinctions: "Juge Meltin's", // signe les distinctions
  distinctions: [
    {
      titre: "Médaille de l'amitié la plus rapide",
      motif: "record établi en un an pour avoir trouvé un ami fidèle et loyal",
      mention: "Mention spéciale pour la découverte de Mozzafiato.",
      date: "2026",
    },
    
    {
      titre: "Record mondial de Roadmap",
      motif: "pour le plus grand nombre de roadmaps réalisés en un temps record",
      mention: "Record homologué par un huissier qui a demandé à rester anonyme.",
      date: "2026",
    },
    {
      titre: "Médaille de la soeur la plus goatesque",
      motif: "pour avoir à te supporter au quotidien, elle mérite bien une médaille",
      mention: "Force à elle... et à toi aussi, on sait que c'est pas facile tous les jours.",
      date: "2026",
    },
  ],

  /* =================================================================
     BUREAU DES STATISTIQUES (bouton en bas de la fiche d'identité)
     {n} = nombre tiré au hasard entre min et max.
     barre: true → affiche une barre (en %). Au-delà de 100 : « HORS ÉCHELLE ».
     ================================================================= */
  statistiques: {
    parEtude: 5, // nombre de statistiques par étude
    modeles: [
      { texte: "{n} % de ses phrases commencent par « Dingue »", min: 61, max: 98, barre: true },
      { texte: "Temps quotidien consacré à Claude : {n} h", min: 4, max: 19 },
      { texte: "Budget mensuel consacré au Meltin's : {n} €", min: 100, max: 3000 },
      { texte: "Niveau de fatigue détecté : {n} %", min: 112, max: 340, barre: true },
      { texte: "Dossiers ouverts à son sujet ce mois-ci : {n}", min: 12, max: 412 },
    ],
  },

  /* =================================================================
     SECTION SECRÈTE Ω
     Rappel : le mot de passe est lisible dans ce fichier (simple blague,
     pas une vraie protection). Majuscules, accents et espaces en trop
     sont ignorés. Plusieurs mots de passe possibles : ["un", "deux"].
     ================================================================= */
  motDePasse: "football",
  secret: {
    indice: "Activité pratiquée par le sujet", // affiché après 2 erreurs
    titre: "Joyeux anniversaire, {prenom}",
    message:
      "On te souhaite encore un joyeux anniversaire, {prenom} ! Une année pleine de succès et de belles rencontres à emmener à la Crême de Paris 🤣\n\n" ,
    signature: "Le meltin's group",
    photo: "assets/img/hb.png", // "" pour ne pas en mettre
      },
  // Raisons tirées au hasard quand on demande à déverrouiller un document
  refusDeclassification: [
    "Formulaire rempli au stylo de la mauvaise couleur.",
    "Le préposé aux tampons est en congé jusqu'à une date indéterminée.",
    "Votre demande a été jugée « trop sincère ».",
    "Le sujet s'y est opposé avec une mauvaise foi remarquable.",
  ],

  /* =================================================================
     NOTIFICATIONS SYSTÈME
     ================================================================= */
  notifications: {
    arrivee: "Votre consultation est enregistrée. Merci de votre coopération.",
    ouvertureMenu: "Ouverture du répertoire. Veuillez manipuler les fiches avec délicatesse.",
    accesArchives: "Habilitation temporaire accordée. Elle expirera à votre départ, ou avant.",
    // Première ouverture de chaque rubrique (une fois par session)
    rubriques: {
      fiche: "Consultation de la fiche consignée. Le sujet en sera (peut-être) informé.",
      citations: "Rappel : toute citation sortie de son contexte reste hilarante.",
      affaires: "Les enquêtes présentées ici sont en cours depuis trop longtemps.",
      audiovisuel: "Les clichés ne sont pas retouchés. Nous en sommes désolés.",
      distinctions: "La Chancellerie vous rappelle que ces distinctions n'ouvrent droit à rien.",
    },
    // Messages affichés après ~40 s sans activité (3 au maximum par visite)
    inactivite: [
      "Votre session expire dans 3 minutes. Ou pas.",
      "Agent, êtes-vous toujours là ? Le sujet, lui, n'a pas bougé.",
      "Inactivité détectée. Elle sera versée à votre propre dossier.",
    ],
    copie: "Copie détectée. L'agent est prié de citer ses sources.",
    retour: "Bon retour, agent. Votre absence a été consignée.",
    certificat: "Certificat délivré. Merci de ne pas l'encadrer.",
    deverrouillage: "Habilitation Ω accordée. Les documents verrouillés sont désormais lisibles.",
    echecMotDePasse: "Code d'habilitation refusé. Tentative consignée.",
  },

  /* =================================================================
     SURPRISES CACHÉES (easter eggs)
     ================================================================= */
  surprises: {
    // Bannière + confettis sur l'accueil le jour de sujet.anniversaire
    messageAnniversaire: "Le sujet célèbre aujourd'hui son anniversaire. Les agents sont autorisés à sourire.",
    // Textes que prennent les tampons quand on clique dessus
    tampons: ["Top secret", "Très secret", "Pas si secret", "Égaré", "À brûler", "Lu et désapprouvé", "Vu"],
    // Message pour les curieux qui ouvrent la console du navigateur
    console: "Agent, vous inspectez le code source. C'est consigné.",
  },

  /* ---------- PIED DE PAGE ---------- */
  piedDePage:
    "Site parodique. Aucune institution réelle n'a été consultée, ni blessée. " +
    "Toute reproduction de ce dossier est vivement déconseillée.",
};
