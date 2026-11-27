// Données officielles et profil d'ingénierie de Jenos
export const PROFILE_DATA = {
  identity: {
    name: "Jenos",
    githubUsername: "jenos98",
    title: "Développeur informatique & futur ingénieur en IA",
    subtitle: "Software Engineering · Artificial Intelligence · Intelligent Systems",
    punchline: "« Je transforme les idées en solutions logicielles et systèmes intelligents. »",
    status: "Étudiant en 3ème année de bachelier en Génie Informatique",
    tagline: "Comprendre le fonctionnement des systèmes, concevoir l'architecture et bâtir des solutions robustes.",
    location: "Disponible pour stages, alternances & opportunités d'ingénierie",
    email: "contact@jenos.dev",
    socials: [
      { name: "GitHub", url: "https://github.com/jenos98" },
      { name: "LinkedIn", url: "https://linkedin.com" }
    ]
  },

  about: `Je suis étudiant en troisième année de bachelier en Génie Informatique, avec un intérêt marqué pour l'intelligence artificielle, le développement logiciel et les systèmes intelligents.

Passionné par les technologies émergentes et la résolution méthodique de problèmes complexes, je m'intéresse particulièrement à la conception et à la mise en œuvre de solutions informatiques capables de répondre à des exigences réelles.

Mon approche repose sur une conviction : la technologie ne doit pas simplement exister, elle doit apporter une réelle valeur, simplifier les processus et ouvrir de nouvelles possibilités.

Au fil de mon parcours, j'ai développé une polyvalence concrète couvrant le développement logiciel (Java 21, Python, C++), le développement web moderne (HTML, CSS, JS, Flask), les bases de données (PostgreSQL, MySQL, ChromaDB vectoriel), l'intelligence artificielle (LLM, Whisper, YOLOv8, ChromaDB) et les systèmes connectés (Arduino, ROS 2, PySerial).

J'aime comprendre les architectures sous-jacentes, concevoir des modèles cohérents et transformer des concepts théoriques en applications stables, maintenables et sécurisées.

Mon ambition à long terme est de contribuer activement à l'ingénierie de pointe, particulièrement dans les domaines de l'intelligence artificielle, de la vision par ordinateur et de la robotique autonome.`,

  vision: `Je considère l'informatique comme une discipline d'ingénierie où la rigueur algorithmique, la qualité architecturale et la créativité pratique se complètent.

Je souhaite aller au-delà du développement d'applications classiques pour participer à la conception de systèmes capables de percevoir leur environnement, de raisonner, de mémoriser et d'interagir avec les utilisateurs et le monde réel.

Mon ambition est de progresser dans l'ingénierie de l'intelligence artificielle, de la vision par ordinateur et de la robotique, tout en consolidant une solide expertise en architecture logicielle (Java, Python, C++) et en conception de systèmes fiables.

Je suis convaincu que les grandes innovations commencent par une analyse rigoureuse, une architecture propre et la détermination de donner vie à des solutions performantes.`,

  domains: [
    {
      title: "Développement logiciel",
      desc: "Conception d'applications de bureau robustes (Java 21, JavaFX, Maven) et de services système modulaires."
    },
    {
      title: "Intelligence artificielle & Vision",
      desc: "Assistants vocaux (Whisper, Piper), inférence LLM (Gemini, Ollama), mémoire vectorielle (ChromaDB) et vision par ordinateur (YOLOv8, OpenCV)."
    },
    {
      title: "Développement web & API",
      desc: "Création d'applications web complètes, API REST sécurisées avec Flask, gestion des sessions, authentification et Nginx."
    },
    {
      title: "Bases de données & Persistance",
      desc: "Modélisation relationnelle (PostgreSQL, MySQL), transactions JDBC sécurisées et bases vectorielles (ChromaDB)."
    },
    {
      title: "Systèmes embarqués & Robotique",
      desc: "Communication série (PySerial, Arduino), servomoteurs et concepts de nœuds distribués avec ROS 2."
    }
  ],

  // 7 catégories de compétences structurées selon 3 niveaux stricts vérifiés par les dépôts
  skillsCategories: [
    {
      id: "programming-languages",
      title: "Langages de programmation",
      subtitle: "Fondations algorithmiques et développement multi-paradigmes",
      icon: "Code",
      accentColor: "#38bdf8",
      mastered: [
        { name: "Python", context: "Développement de MONARC (Whisper, Gemini, YOLOv8, Flask) et Backend MonExamen" },
        { name: "Java (21 LTS)", context: "Application complète de gestion scolaire (JavaFX 21, Maven, JDBC, architecture MVC)" },
        { name: "JavaScript (ES6+)", context: "Logique frontend réactive, requêtes AJAX/Fetch, applications Caisse et Carte" }
      ],
      practiced: [
        { name: "C++ / C", context: "Programmation de microcontrôleurs Arduino et commandes série dans MONARC" },
        { name: "SQL", context: "Requêtes relationnelles, jointures, transactions et DDL dans PostgreSQL et MySQL" }
      ],
      learning: [
        { name: "Rust", context: "Sécurité mémoire sans ramasse-miettes et performance pour les moteurs de vision" },
        { name: "Bash & Scripting Linux", context: "Scripts de sauvegarde/restauration de bases de données et run scripts" }
      ]
    },
    {
      id: "frontend-development",
      title: "Développement Frontend",
      subtitle: "Interfaces utilisateur interactives et Single Page Applications",
      icon: "Globe",
      accentColor: "#34d399",
      mastered: [
        { name: "HTML5 & Web sémantique", context: "Structuration propre pour MonExamen, Caisse, Carte et Site-des-chaussures" },
        { name: "CSS3 & Responsive Design", context: "Flexbox, CSS Grid, Glassmorphism et design adaptatif tous écrans" },
        { name: "JavaScript Vanilla & DOM", context: "Manipulation asynchrone, persistance LocalStorage (Caisse), dynamique d'UI" }
      ],
      practiced: [
        { name: "React 18 & Three.js (R3F)", context: "Scène 3D cinématique interactive et interfaces modernes (Portfolio 3D)" },
        { name: "JavaFX 21", context: "Interfaces graphiques riches de bureau avec FXML et styles CSS (Gestion d'école)" }
      ],
      learning: [
        { name: "TypeScript", context: "Typage statique fort pour applications frontend complexes" },
        { name: "Tailwind CSS", context: "Stylisation utilitaire rapide" }
      ]
    },
    {
      id: "backend-development",
      title: "Développement Backend",
      subtitle: "Architecture API REST, logique métier et contrôle d'accès",
      icon: "Workflow",
      accentColor: "#818cf8",
      mastered: [
        { name: "Python (Flask)", context: "API REST sécurisée de MonExamen, routage modulaire et Dashboard MONARC" },
        { name: "Architecture MVC & Services", context: "Couches Controller / Service / Repository dans MonExamen et Gestion d'école" },
        { name: "Authentification & RBAC", context: "Hachage bcrypt, gestion des sessions, contrôle d'accès par rôles (MonExamen)" }
      ],
      practiced: [
        { name: "Java Services (Spring Boot / POJO)", context: "Couche métier transactionnelle, validation de données et audit financier" },
        { name: "Nginx", context: "Reverse-proxy et distribution des requêtes statiques/dynamiques sous Docker" }
      ],
      learning: [
        { name: "FastAPI", context: "API asynchrones ultra-rapides pour l'inférence de modèles IA" },
        { name: "Microservices & gRPC", context: "Communication inter-services à faible latence" }
      ]
    },
    {
      id: "databases",
      title: "Bases de données",
      subtitle: "Persistance relationnelle intègre et bases vectorielles",
      icon: "Layers",
      accentColor: "#f59e0b",
      mastered: [
        { name: "PostgreSQL", context: "Schéma relationnel, migrations V001 et JDBC dans Gestion d'école" },
        { name: "MySQL", context: "Base de données relationnelle de MonExamen avec contraintes de clés étrangères" },
        { name: "Modélisation MCD / MLD", context: "Conception conceptuelle normalisée et intégrité référentielle" }
      ],
      practiced: [
        { name: "ChromaDB (Vector DB)", context: "Stockage et indexation vectorielle de la mémoire conversationnelle dans MONARC" },
        { name: "Supabase", context: "Persistance cloud et gestion de tables distantes" },
        { name: "JDBC (Java)", context: "Requêtes paramétrées sécurisées sans injection SQL" }
      ],
      learning: [
        { name: "Redis", context: "Cache mémoire clé-valeur pour optimiser les requêtes fréquentes" },
        { name: "Optimisation de requêtes SQL", context: "Analyse des plans EXPLAIN et indexation avancée" }
      ]
    },
    {
      id: "artificial-intelligence",
      title: "Intelligence artificielle & Vision",
      subtitle: "Assistants vocaux, inférence LLM, mémoire sémantique et perception",
      icon: "Cpu",
      accentColor: "#a855f7",
      mastered: [
        { name: "Orchestration d'IA & Intention", context: "Classification d'intentions utilisateur et agents conversationnels (MONARC)" },
        { name: "Google Gemini API & SDK", context: "Inférence du modèle gemini-2.5-flash via google-genai pour génération de réponses" },
        { name: "Whisper (OpenAI)", context: "Transcription vocale Speech-to-Text en temps réel dans MONARC" }
      ],
      practiced: [
        { name: "ChromaDB & Sentence Transformers", context: "Mémoire sémantique à long terme et recherche par similarité (embeddings)" },
        { name: "YOLOv8 (Ultralytics) & OpenCV", context: "Détection d'objets en temps réel (yolov8n.pt), suivi de personnes et vision" },
        { name: "Ollama", context: "Fallback d'inférence locale hors-ligne pour la confidentialité" },
        { name: "Piper / pyttsx3", context: "Synthèse vocale Text-to-Speech naturelle" }
      ],
      learning: [
        { name: "RAG Avancé", context: "Connexion de bases documentaires denses avec reranking sémantique" },
        { name: "Fine-tuning léger", context: "Adaptation de petits modèles de langage à des tâches métier spécifiques" }
      ]
    },
    {
      id: "iot-embedded-systems",
      title: "Robotique & Systèmes embarqués",
      subtitle: "Interfaçage matériel, communication série et nœuds robotiques",
      icon: "Radio",
      accentColor: "#10b981",
      mastered: [
        { name: "Communication série (PySerial)", context: "Liaison bidirectionnelle Python-Arduino dans MONARC" },
        { name: "Arduino & Microcontrôleurs", context: "Pilotage de servomoteurs et acquisition de signaux capteurs" }
      ],
      practiced: [
        { name: "ROS 2 (Robot Operating System)", context: "Nœuds robotiques `robot_node.py` et logique de navigation dans MONARC" },
        { name: "Raspberry Pi & Linux Embarqué", context: "Passerelle locale de calcul pour systèmes autonomes" }
      ],
      learning: [
        { name: "FreeRTOS", context: "Système d'exploitation temps réel pour microcontrôleurs ESP32" },
        { name: "SLAM & Navigation autonome", context: "Cartographie et localisation simultanées pour robots mobiles" }
      ]
    },
    {
      id: "dev-tools-environments",
      title: "Outils & Environnements",
      subtitle: "Contrôle de version, conteneurisation et environnement Unix",
      icon: "Terminal",
      accentColor: "#64748b",
      mastered: [
        { name: "Git & GitHub (jenos98)", context: "Gestion de branches, commits atomiques et maintenance de 6 dépôts réels" },
        { name: "Linux (Ubuntu / Debian)", context: "Environnement de travail principal, gestion de processus et scripts shell" },
        { name: "Apache Maven (mvnw)", context: "Gestion des dépendances, compilation et packaging JAR de Gestion d'école" }
      ],
      practiced: [
        { name: "Docker & Docker Compose", context: "Conteneurisation complète de MonExamen (Nginx, Flask, MySQL) et PostgreSQL" },
        { name: "VS Code & Outils de build", context: "Environnement d'ingénierie et extensions de développement" }
      ],
      learning: [
        { name: "CI/CD (GitHub Actions)", context: "Automatisation de tests et pipelines de déploiement continu" },
        { name: "Kubernetes", context: "Orchestration de conteneurs pour architectures distribuées" }
      ]
    }
  ],

  // Rétrocompatibilité
  skills: [
    { domain: "Langages de programmation", mastered: ["Python", "Java", "C++"], learning: ["Rust"] },
    { domain: "Développement web", mastered: ["HTML5", "CSS3", "JavaScript"], learning: ["TypeScript"] },
    { domain: "Backend et API", mastered: ["Flask", "API REST"], learning: ["FastAPI"] },
    { domain: "Bases de données", mastered: ["PostgreSQL", "MySQL", "ChromaDB"], learning: ["Redis"] },
    { domain: "Intelligence artificielle & ML", mastered: ["Gemini API", "Whisper", "YOLOv8"], learning: ["RAG"] },
    { domain: "IoT et robotique", mastered: ["Arduino", "PySerial", "ROS 2"], learning: ["FreeRTOS"] },
    { domain: "Outils de développement", mastered: ["Git", "GitHub", "Docker", "Linux"], learning: ["CI/CD"] }
  ],

  // Parcours académique
  timeline: [
    {
      period: "2024 - Présent",
      title: "Bachelier en Génie Informatique (3ème année)",
      desc: "Spécialisation en développement logiciel (Java 21, Python), intelligence artificielle (MONARC), vision par ordinateur, architectures distribuées et bases de données."
    },
    {
      period: "2023 - 2024",
      title: "Bachelier en Génie Informatique (2ème année)",
      desc: "Approfondissement de l'algorithmique avancée, de la POO en Java et C++, des bases relationnelles SQL (PostgreSQL, MySQL) et des premiers projets logiciels (Gestion d'école, MonExamen)."
    },
    {
      period: "2022 - 2023",
      title: "Bachelier en Génie Informatique (1ère année)",
      desc: "Fondamentaux des mathématiques appliquées, de l'architecture des ordinateurs, de l'algorithmie et du développement web (HTML, CSS, JavaScript, projets Caisse, Carte, Site des chaussures)."
    }
  ]
};

// Les 6 projets réels et vérifiés du profil GitHub de Jenos (https://github.com/jenos98)
// Organisés par étages dans l'Immeuble des Réalisations (Zone 4)
export const PROJECTS_DATA = [
  {
    id: "monarc",
    floor: 5,
    floorLabel: "5ème Étage (Rooftop)",
    floorName: "Labo IA, Vision & Robotique",
    name: "MONARC2026",
    category: "Intelligence Artificielle & Robotique",
    domain: "Assistant Vocal, LLM, Vision YOLOv8 & ROS 2",
    status: "En développement actif (Core IA, STT/TTS, Vision & Dashboard opérationnels)",
    summary: "Système complet d'assistant personnel intelligent à interaction vocale, compréhension NLP, mémoire vectorielle à long terme, vision artificielle et pilotage robotique.",
    problem: "La dépendance totale aux clouds propriétaires limitant la personnalisation, l'absence de mémoire contextuelle persistante et la déconnexion entre modèles d'IA et dispositifs physiques robotiques réels.",
    objectives: "Concevoir un assistant personnel multimodal capable d'écouter (Whisper), raisonner avec Google Gemini (gemini-2.5-flash) ou Ollama en local, voir son environnement (YOLOv8), mémoriser les échanges (ChromaDB) et communiquer avec des actionneurs physiques (Arduino/ROS 2).",
    technologies: [
      "Python 3",
      "Google Gemini API (google-genai)",
      "Ollama (Inférence locale)",
      "OpenAI Whisper (Speech-to-Text)",
      "Piper & pyttsx3 (Text-to-Speech)",
      "ChromaDB & Sentence Transformers",
      "OpenCV & YOLOv8 (Ultralytics)",
      "PySerial (Arduino)",
      "ROS 2 (Robot Node & Navigation)",
      "Flask (Dashboard Web interactif)"
    ],
    architecture: "Architecture modulaire découplée en sous-systèmes : Core (Orchestrator & Scheduler), LLM (Client Gemini & Ollama fallback), Memory (ChromaDB vectoriel & user_profile.json), Speech (Whisper STT & Piper TTS), Vision (YOLOv8n object detection & tracking), Hardware (Arduino serial commands & ROS 2 nodes) et Web UI (Dashboard Flask en glassmorphism).",
    features: [
      "Activation vocale automatique par mot-clé ('Jarvis' ou 'Monarc')",
      "Transcription vocale temps réel avec Whisper et synthèse vocale naturelle",
      "Classification d'intentions utilisateur (Discussion, Vision, Robotique, Commandes système)",
      "Mémoire vectorielle continue ChromaDB pour la rétention du contexte à long terme",
      "Détection et tracking d'objets et de personnes en temps réel via YOLOv8n",
      "Liaison série PySerial vers Arduino pour le contrôle de servomoteurs et actionneurs",
      "Dashboard web local interactif avec double micro (client et robot) et diagnostics temps réel"
    ],
    challenges: "Synchroniser en temps réel les flux audio, l'inférence des modèles de langage et le traitement vidéo sans créer de latence perceptible pour l'utilisateur.",
    devOrganization: "Modularité stricte par packages Python, fichier de configuration centralisé, gestion fine des dépendances et scripts de lancement par mode (vocal, console, dashboard).",
    demoType: "nlp-simulator",
    github: "https://github.com/jenos98/Monarc",
    accentColor: "#a855f7"
  },
  {
    id: "gestion-ecole",
    floor: 4,
    floorLabel: "4ème Étage",
    floorName: "Quatrième Étage",
    name: "Gestion Scolaire",
    category: "Développement Logiciel Desktop",
    domain: "Gestion Administrative, Académique & Caisse",
    status: "Application Opérationnelle (Livrable JAR exécutable Maven)",
    summary: "Application de bureau moderne et complète pour la gestion administrative, académique et financière intégrée d'un établissement scolaire sous Linux.",
    problem: "La lourdeur des processus manuels de scolarité, les risques d'erreurs dans le suivi des frais d'inscription et de scolarité, et l'absence de traçabilité des opérations de caisse.",
    objectives: "Proposer un système d'information de bureau robuste et ergonomique centralisant le dossier des élèves, l'encaissement des paiements, la gestion des dépenses et la génération automatique de reçus PDF.",
    technologies: [
      "Java 21 LTS (OpenJDK 21)",
      "JavaFX 21 (21.0.6)",
      "PostgreSQL 14+ (Driver JDBC 42.7.5)",
      "Apache Maven (script mvnw)",
      "Apache PDFBox (Génération de reçus)",
      "HikariCP (Pool de connexions)",
      "Docker Compose (Bases PostgreSQL)",
      "Bash (Scripts de backup & run)"
    ],
    architecture: "Architecture en couches stricte d'ingénierie Java : AppLauncher (bootstrap sécurisé) → MainApp (Stage & scènes JavaFX) → Service Layer (validation métier transactionnelle, paiements, caisse, audits) → Repository Layer (requêtes JDBC paramétrées anti-injection SQL sans ORM lourd) → Base relationnelle PostgreSQL avec migrations SQL V001 structurées.",
    features: [
      "Gestion complète du cycle de vie des élèves et inscriptions par promotion",
      "Module de caisse scolaire intégré avec journal des encaissements et décaissements",
      "Émission et génération automatique de reçus et rapports comptables au format PDF",
      "Piste d'audit complète garantissant la traçabilité de chaque transaction financière",
      "Scripts automatisés de sauvegarde et restauration de la base PostgreSQL",
      "Packaging Maven produisant un JAR autonome distribuable avec ses bibliothèques"
    ],
    challenges: "Garantir l'intégrité transactionnelle stricte des opérations de caisse sans recourir à un ORM complexe, tout en maintenant une interface JavaFX réactive et fluide.",
    devOrganization: "Projet Maven structuré, documentation technique complète (PDF d'architecture UI et backend), migrations SQL versionnées et conteneurisation Docker.",
    demoType: "school-management",
    github: "https://github.com/jenos98/Gestion_d-ecole",
    accentColor: "#3b82f6"
  },
  {
    id: "monexamen",
    floor: 3,
    floorLabel: "3ème Étage",
    floorName: "Troisième Étage",
    name: "MonExamen",
    category: "Architecture Web & Backend",
    domain: "Plateforme Académique Sécurisée",
    status: "Projet Opérationnel & Déployé (Docker / Nginx)",
    summary: "Plateforme numérique complète conçue pour centraliser, normaliser, archiver et consulter de manière sécurisée les épreuves d'examens et interrogations universitaires.",
    problem: "La dispersion des sujets d'examens entre promotions, le manque de circuit de validation pédagogique et l'absence d'archivage sécurisé accessible aux étudiants.",
    objectives: "Mettre en place une application web moderne avec séparation stricte Frontend/Backend, gestion de rôles hiérarchiques (RBAC), circuit de validation et conteneurisation Docker reproductible.",
    technologies: [
      "Python 3 (Flask & Flask-Cors)",
      "JavaScript (ES6+ Vanilla & Fetch AJAX)",
      "HTML5 & CSS3 (Design responsive)",
      "MySQL (Base relationnelle normalisée)",
      "Nginx (Reverse-proxy web)",
      "Docker & Docker Compose",
      "Bcrypt & JWT (Sécurité des accès)"
    ],
    architecture: "Architecture client-serveur découplée : Frontend Single Page Application (SPA) communiquant via API REST avec un backend Flask modulaire (Controllers, Models, Middleware). Contrôleur `document_controller` avec mapping automatique des départements et promotions. Nginx en reverse proxy et conteneurs Docker indépendants.",
    features: [
      "Organisation hiérarchique par département d'ingénierie, promotion et type d'épreuve",
      "Normalisation automatique des types de documents (ex: 'interro' → 'interrogation')",
      "Gestion d'accès basée sur les rôles (Visiteur, Étudiant, Administrateur, Super Admin)",
      "Circuit complet de soumission par les enseignants et validation par l'administration",
      "Soft-delete sécurisé des comptes utilisateurs avec conservation intégrale des épreuves",
      "Persistance de session via LocalStorage et pré-remplissage intelligent en cas d'erreur"
    ],
    challenges: "Structurer un schéma relationnel intègre capable de gérer la hiérarchie académique complexe et sécuriser le téléchargement des épreuves universitaires.",
    devOrganization: "Découpage MVC rigoureux, variables d'environnement centralisées (`.env.example`), scripts de seed de base de données et orchestration Docker Compose.",
    demoType: "academic-workflow",
    github: "https://github.com/jenos98/MonExamen",
    accentColor: "#38bdf8"
  },
  {
    id: "caisse",
    floor: 2,
    floorLabel: "2ème Étage",
    floorName: "Deuxième Étage",
    name: "Caisse",
    category: "Développement Web & Finance",
    domain: "Gestion Commerciale & Suivi des Flux",
    status: "Application Web Opérationnelle",
    summary: "Solution numérique conçue pour digitaliser et simplifier la tenue de caisse quotidienne, l'enregistrement des mouvements financiers et le suivi de solde.",
    problem: "Les erreurs de calcul manuel, l'absence de vision consolidée du solde disponible et les difficultés de réconciliation entre entrées et sorties de caisse.",
    objectives: "Fournir une interface web légère, rapide et intuitive permettant aux commerçants d'enregistrer chaque mouvement avec motif, d'ajuster le solde en temps réel et de consulter l'historique.",
    technologies: [
      "HTML5",
      "CSS3 modulaire (style.css)",
      "JavaScript (ES6+ & app.js)",
      "LocalStorage (Persistance locale des écritures)"
    ],
    architecture: "Application web modulaire articulée autour d'un routeur de pages statiques dynamisées : `dashboard.html` pour la synthèse financière, `entree.html` pour les encaissements, `sortie.html` pour les dépenses et `historique.html` pour le grand livre des opérations.",
    features: [
      "Tableau de bord financier dynamique calculant le solde courant en temps réel",
      "Formulaire d'enregistrement des entrées de caisse avec catégorisation des motifs",
      "Enregistrement contrôlé des sorties de fonds avec vérification du solde disponible",
      "Historique exhaustif et filtrable des transactions passées",
      "Sauvegarde persistante dans le stockage local du navigateur"
    ],
    challenges: "Concevoir un système de calcul comptable robuste côté client assurant la cohérence du solde à travers les différentes pages de l'application.",
    devOrganization: "Organisation claire des vues HTML, feuille de styles unique bien typée et code JavaScript centré sur les flux financiers.",
    demoType: "caisse-simulator",
    github: "https://github.com/jenos98/Caisse",
    accentColor: "#10b981"
  },
  {
    id: "carte",
    floor: 1,
    floorLabel: "1er Étage",
    floorName: "Premier Étage",
    name: "Carte",
    category: "Développement Web & SIG",
    domain: "Cartographie Numérique & Visualisation",
    status: "Interface Interactive Opérationnelle",
    summary: "Projet numérique d'exploration et de visualisation interactive de données géographiques et cartographiques avec repères visuels.",
    problem: "La difficulté de restituer des informations spatiales et des points d'intérêt de manière ergonomique et accessible aux utilisateurs finaux.",
    objectives: "Créer une interface web interactive fluide permettant la navigation cartographique, l'affichage de points d'intérêt et l'interaction avec des couches d'informations.",
    technologies: [
      "HTML5",
      "CSS3 (Design cartographique)",
      "JavaScript (ES6+ & store.js)",
      "Python (Scripts de traitement et nettoyage de données)",
      "Architecture de pages modulaires"
    ],
    architecture: "Architecture client avec gestion d'état centralisée dans `src/store.js` pour synchroniser les sélections de zones, les filtres d'affichage et les coordonnées des points d'intérêt affichés sur le canevas cartographique.",
    features: [
      "Visualisation cartographique interactive avec repères et marqueurs de position",
      "Gestionnaire d'état réactif pour la consultation de points d'intérêt géographiques",
      "Panneau d'information latéral décrivant les zones sélectionnées",
      "Scripts Python d'automatisation pour le formatage et le prétraitement des données"
    ],
    challenges: "Optimiser le rendu graphique pour préserver la fluidité de navigation et synchroniser l'état des marqueurs avec la vue d'ensemble.",
    devOrganization: "Structure séparant les pages de vue (`pages/`), les composants de données (`src/`) et les utilitaires de traitement de données.",
    demoType: "map-simulator",
    github: "https://github.com/jenos98/Carte",
    accentColor: "#f59e0b"
  },
  {
    id: "site-chaussures",
    floor: 0,
    floorLabel: "RDC",
    floorName: "Rez-de-chaussée",
    name: "Site des Chaussures",
    category: "Développement Frontend",
    domain: "Vitrine E-Commerce & Expérience Utilisateur",
    status: "Site Web Multi-Pages Opérationnel",
    summary: "Interface web commerciale moderne et soignée dédiée à la mise en valeur, à la présentation détaillée et au filtrage de collections de chaussures.",
    problem: "La nécessité pour les marques de disposer d'une vitrine en ligne immersive, valorisant visuellement les produits et offrant une navigation commerciale intuitive.",
    objectives: "Concevoir une interface web responsive et attractive appliquant les bonnes pratiques d'ergonomie e-commerce, de mise en page adaptative et de génération de catalogue.",
    technologies: [
      "HTML5 sémantique",
      "CSS3 (Flexbox, CSS Grid & animations)",
      "JavaScript (ES6+)",
      "Python & Node.js (Scripts de génération de produits)"
    ],
    architecture: "Architecture multi-pages optimisée pour le parcours utilisateur : rayons dédiés (`homme.html`, `femme.html`), présentation de services (`service.html`), fiche d'information (`about.html`) et formulaire de contact (`contact.html`), avec génération automatisée du catalogue via scripts dédiés.",
    features: [
      "Catalogue de produits organisé par catégories (hommes, femmes, collections)",
      "Fiches produits visuelles haute définition avec description et tarification",
      "Mise en page entièrement responsive adaptée aux smartphones, tablettes et ordinateurs",
      "Génération automatisée des données produits via scripts Python et JavaScript",
      "Navigation fluide et expérience utilisateur orientée découverte et conversion"
    ],
    challenges: "Garantir un temps de chargement rapide malgré de nombreux visuels produits et assurer une cohérence graphique parfaite entre toutes les rubriques.",
    devOrganization: "Arborescence organisée en sous-dossiers dédiés (`css/`, `javascript/`, `image/`) et modularisation du code pour faciliter l'évolution du catalogue.",
    demoType: "ecommerce-preview",
    github: "https://github.com/jenos98/Site-des-chaussures",
    accentColor: "#ec4899"
  }
];

// Configuration des 6 zones le long du sentier forestier continu avec détection d'entrée automatique
export const FOREST_ZONES = [
  {
    id: "home",
    index: 0,
    number: "01",
    label: "Accueil",
    title: "Arche d'Entrée & Accueil",
    subtitle: "Développeur informatique & futur ingénieur en IA",
    pathPosition: [0, 0, 0],
    structurePosition: [0, 0, 0],
    entranceTrigger: [0, 0, 0],
    entranceRadius: 3.2,
    interactionRadius: 5.5,
    icon: "Compass",
    accentColor: "#38bdf8",
    description: "Point de départ du parcours forestier. Découvrez mon identité, mon statut et ma vision."
  },
  {
    id: "about",
    index: 1,
    number: "02",
    label: "À propos",
    title: "Pavillon de Réflexion & Vision",
    subtitle: "Parcours académique, philosophie & ambitions",
    pathPosition: [0, 0, 22],
    structurePosition: [4.2, 0, 22],
    entranceTrigger: [3.2, 0, 22],
    entranceRadius: 3.0,
    interactionRadius: 6.0,
    icon: "User",
    accentColor: "#10b981",
    description: "Espace aménagé dédié à mon profil personnel, ma vision de la technologie et mes domaines d'ingénierie."
  },
  {
    id: "skills",
    index: 2,
    number: "03",
    label: "Compétences",
    title: "Clairière des Savoir-Faire",
    subtitle: "7 catégories interactives & technologies réelles",
    pathPosition: [0, 0, 44],
    structurePosition: [-4.2, 0, 44],
    entranceTrigger: [-3.2, 0, 44],
    entranceRadius: 3.0,
    interactionRadius: 6.0,
    icon: "Cpu",
    accentColor: "#8b5cf6",
    description: "Exposition interactive des compétences réelles classées en 7 catégories avec 3 niveaux de maîtrise distincts."
  },
  {
    id: "projects",
    index: 3,
    number: "04",
    label: "Projets",
    title: "Immeuble des Réalisations",
    subtitle: "Les 6 projets réels vérifiés sur GitHub (jenos98)",
    pathPosition: [0, 0, 68],
    structurePosition: [5.0, 0, 68],
    entranceTrigger: [3.4, 0, 68],
    entranceRadius: 3.2,
    interactionRadius: 6.5,
    icon: "Layers",
    accentColor: "#f59e0b",
    description: "Édifice moderne de 6 étages présentant les dossiers d'ingénierie détaillés de mes réalisations avec accès GitHub direct."
  },
  {
    id: "timeline",
    index: 4,
    number: "05",
    label: "Parcours",
    title: "Allée des Jalons Académiques",
    subtitle: "Progression universitaire 2022 - 2026+",
    pathPosition: [0, 0, 90],
    structurePosition: [-4.0, 0, 90],
    entranceTrigger: [-2.8, 0, 90],
    entranceRadius: 3.0,
    interactionRadius: 6.0,
    icon: "GraduationCap",
    accentColor: "#ec4899",
    description: "Frise chronologique visuelle retraçant mon évolution académique en Génie Informatique."
  },
  {
    id: "contact",
    index: 5,
    number: "06",
    label: "Contact",
    title: "Cabine Téléphonique Rouge",
    subtitle: "Échange direct, GitHub (@jenos98) & téléchargement CV",
    pathPosition: [0, 0, 110],
    structurePosition: [0, 0, 110],
    entranceTrigger: [0, 0, 108.5],
    entranceRadius: 2.8,
    interactionRadius: 5.5,
    icon: "PhoneCall",
    accentColor: "#ef4444",
    description: "Terminus du sentier forestier. Cabine téléphonique rouge stylisée pour prise de contact et téléchargement du CV."
  }
];

// Rétrocompatibilité
export const STEPS_CONFIG = FOREST_ZONES;
