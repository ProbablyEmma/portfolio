/* Written by editor.html. You can still edit this file by hand if you prefer.
   Full instructions are in README.md. */

const SITE = {
  name: "Emma BOULESTEIX",
  photo: "images/1771976949591.jpeg",
  tagline: `Double-diplômée de l'Université de Technologie de Compiègne (UTC) avec une spécialisation en robotique et en fusion de capteurs.
  
  - Diplôme d'ingénieur mécanique -- spécialisation mécatronique (IM-MARS)
  - Master 2 ingénierie des systèmes complexes -- mention robotique, automatique et systèmes intelligents (ISC-ARS)

Je suis actuellement en recherche d'emploi, pour un poste centré sur la robotique: fusion de capteurs, estimation d'état, navigation, contrôle...`,
  links: [
    { label: "GitHub", url: "https://github.com/ProbablyEmma" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/emma-boulesteix/" },
    { label: "Email", url: "mailto:emma.boulesteix.pro@gmail.com" },
    { label: "CV (PDF)", url: "files/CV.pdf" }
  ],
  footer: "Dernière mise à jour le 10/12/2026.",
  categoryColors: {
    "Projet personnel": "#fbe5f7",
    "Pro": "#dcf5f9"
  }
};

const PROJECTS = [

  {
    title: "STAGE - Navigation autonome et interaction avec un robot terrestre via la réalité mixte",
    subtitle: "Heudiasyc - CNRS/UTC UMR 7253",
    category: "Pro",
    date: "02/2026 - 08/2026",
    role: "Projet réalisé en solo",
    featured: true,
    summary: "Projet de fin d'études: conception d'un prototype d'interaction homme-machine/homme-robot utilisant la réalité mixte.",
    info: {
      "Superviseur 1": "Jossue Carino Escobar",
      "Superviseur 2": "Indira Thouvenin"
    },
    description: `**NOTE**: article de journal/conférence en cours de réalisation

**Travaux réalisés**
- Conception et implémentation en autonomie d’un estimateur d’état 6DoF par fusion de capteurs (suivi optique, IMU, vitesse) à haute précision; développement et intégration de lois de commande et de la boucle de navigation
- Conception full-stack d’une architecture logicielle modulaire et extensible pour système robotique, facilitant le remplacement de capteurs et de modules
- Développement d’une chaîne perception–contrôle–jumeau numérique : pont robotique-XR bidirectionnel pour la téléopération et le suivi d’un robot via son jumeau numérique
- Démo XR sous Unity (Apple Vision Pro) — suivi des mains et interaction gestuelle pour le contrôle du robot

**Ce que j'ai appris**
- Gérer un projet complexe
- Mener une étude bibliographique pour mieux cerner une problématique finale
- Prendre des décisions rapidement et en autonomie face à un projet dynamique
- Concevoir une architecture modulaire pour assurer sa flexibilité future 
- Répondre aux besoins dynamiques de mes collaborateurs
- Devenir autonome sur un grand nombre de technologies différentes, rapidement
- Communiquer et collaborer dans un environnement de laboratoire de recherche

*Projet confidentiel: code, méthodes précises et résultats obtenus non disponibles*`,
    tags: ["ROS2", "Python", "C++", "C#", "Unity", "VisionOS", "Polyspatial", "Ubuntu", "Git", "VSLAM", "Camera", "LIDAR", "IMU", "Thymio", "Contrôle", "Robotique", "Navigation", "UKF", "Estimation d'état"],
    cover: "images/XR_HMI.jpeg",
    coverCaption: "Mise en relation de la XR avec la robotique via la démo IHM",
    images: [
      "images/XR_HMI.jpeg"
    ]
  },

  {
    title: "STAGE - Développement d’un outil de calcul de prédimensionnement vibratoire",
    subtitle: "LASA Paris",
    category: "Pro",
    date: "02/2024 - 08/2024",
    role: "Stagiaire assistant ingénieur",
    featured: true,
    summary: "Stage niveau bac+3/4 réalisé au sein d'un bureau d'études en acoustique du bâtiment",
    description: `**Mes missions**
- Développement de modules de calcul (VBA/Python) pour un outil de pré-dimensionnement vibro-acoustique interne, appliqué au BTP
- Assistance dans le cadre de travaux de dimensionnement: simulation de façade de bâtiment, de voirie
- Participation à des campagnes de mesure vibro-acoustique sur site

**Ce que j'ai appris**
- La vie au sein d'un bureau d'études
- Me coordonner avec une équipe technique dans la conception de modules de calcul
- Exploiter des documentations existantes pour informer la création de modules de calcul
- La prise de mesures en conditions réelles

**NOTE**: rapport confidentiel`,
    tags: ["Python", "VBA", "BTP", "Acoustique", "Vibration", "Mesures"],
    cover: "images/sketchup.jpeg",
    coverCaption: "Modélisation d'un bâtiment sous Sketchup",
    images: [
      { src: "images/mesures.jpeg", caption: "Prise de mesure de niveau de bruit sur site" }
    ]
  },

  {
    title: "STAGE - Instrumentation et développement d’un système multi-capteurs de perception de l’environnement sur véhicule électrique",
    subtitle: "Laboratoire pédagogique d’instrumentation de l’IUT d’Orsay",
    category: "Pro",
    date: "04/2022-07/2022",
    role: "Projet en solo",
    featured: true,
    summary: "Projet de fin de DUT (3 mois, bac+2) réalisé autour d'une plateforme automobile de l'université (Renault Twizy)",
    info: {
      "Superviseur": "Sergio Rodriguez"
    },
    description: `**Mes missions**
- Réaliser une étude des capteurs existants sur la plateforme automobile en vérifiant les résultats du projet étudiant précurseur à ce projet
- Développer différentes chaînes de perception de l'environnement via la fusion de données multi-capteurs (RGBD/LIDAR) via le framework ROS
- Calibration et validation des modules développés
- Représentation de l'IUT d'Orsay au concours interuniversitaire **UTAC Challenge 2022** contre 9 autres écoles d'ingénieurs: **premier prix remporté** dans la catégorie "libre"

**Ce que j'ai appris**
- Gérer un projet complexe en autonomie
- Exploiter de la documentation et de la littérature existante en fusion de données
- Communiquer face à une audience, même sans préparation
- Examiner et évaluer différentes modalités de fusion de données`,
    tags: ["ROS", "Python", "UTAC", "LIDAR", "RGBD", "RTK", "EV", "Véhicule", "Data fusion", "Sensor fusion", "ML"],
    cover: "images/IMG_20220512_085512.jpg",
    coverCaption: "Renault Twizy utilisée comme banc d'éssai, lors du concours UTAC",
    images: [
      { src: "images/IMG_20220512_182507.jpg", caption: "Premier prix UTAC remporté" }
    ],
    files: [
      { name: "Rapport", path: "files/Rapport-de-Stage-FINAL.pdf" }
    ]
  },

  {
    title: "Contrôle par consensus de formations multi-robots",
    subtitle: "Projet universitaire - UTC - Master 2",
    category: "Projet universitaire",
    date: "2025",
    role: "Groupe de 3 étudiants",
    summary: "Projet réalisé dans le cadre d'un cours portant sur les stratégies de contrôle avancées.",
    description: `**Enjeux principaux**
- Développer une stratégie de contrôle collaborative pour un essaim composé de plusieurs robots
- Simuler le système, vérifier la stabilité des lois de contrôle 
- Évaluer l'influence de différents paramètres propres à la loi de contrôle sur la performance et la stabilité du système (gains, topologie de communication, nombre d'agents...)

**Rôle au sein du groupe**
- Développer un logiciel de simulation (MATLAB) implémentant la loi de contrôle choisie en groupe
- Effectuer les tests souhaités
- Rédiger le rapport complet`,
    tags: ["MATLAB", "Simulink", "Contrôle"],
    cover: "images/sample_interface.png",
    coverCaption: "Interface logicielle développée pour le projet",
    files: [
      { name: "Rapport", path: "files/ARS_1_report.pdf" }
    ]
  },

  {
    title: "Création et réglage de filtres d’estimation d'état (UKF + EKF + grid) sur données automobiles/GPS",
    subtitle: "Projet universitaire - UTC - Master 2",
    category: "Projet universitaire",
    date: "2025",
    role: "Projet solo",
    description: `Projet réalisé dans le cadre de l'UV ARS4 (Estimation d'état pour navigation autonome) dans le cadre de mon master 2.

**Travaux réalisés:**
- Conception sous MATLAB de différents types de systèmes d'estimation d'état (grid filter, UKF, EKF) 
- Application de ces filtres à un ensemble de données réelles sur automobile (GPS + capteurs inertiels) pour estimer la position du véhicule
- Réglage des filtres
- Comparaison des différentes stratégies de filtrage en termes de performances et de robustesse`,
    tags: ["MATLAB", "Python", "UKF", "EKF", "Grid filter", "State estimation", "Linear regression"],
    cover: "images/Figure_4.png",
    coverCaption: "Evolution de l’estimation de position générée par les filtres UKF et EKF par rapport à la trajectoire réelle",
    images: [
      "images/untitled.jpg"
    ]
  },

  {
    title: "Implémentation d'une boucle VSLAM",
    subtitle: "Projet universitaire - UTC - Master 2",
    category: "Projet universitaire",
    date: "2025",
    role: "Projet solo",
    description: `Projet réalisé dans le cadre de l'UV ARS3 (Technologies et algorithmes pour les communications dans les systèmes de systèmes) en Master 2.

Projet consistant à réaliser via Python une boucle VSLAM simple utilisant des marqueurs ORB. Le dataset utilisé provient d'un système de caméras monoculaire. Le fonctionnement de l'algorithme est évalué qualitativement puis les résultats sont comparés au mouvement réel.`,
    tags: ["Python", "ORB", "SIFT", "ML", "OpenCV", "Computer vision", "VSLAM", "SLAM", "RGB"]
  },

  {
    title: "Électronique haute tension - générateur Van de Graaff",
    subtitle: "Projet universitaire - TU/e - Master",
    category: "Projet universitaire",
    date: "2024",
    role: "Projet de groupe, 2 étudiants",
    description: `Projet réalisé dans le cadre de l'UV 5LSH0 (électronique/technologie haute tension) en semestre ERASMUS

**Travaux réalisés**:
- Création d'un générateur Van de Graaff (>10kV)
- Prise de mesures et évaluation de différents capteurs haute tension
- Évaluation des performances du générateur Van de Graaff (tension pic, durée de l'impulsion) en fonction de l'architecture choisie
- Création d'un générateur multi-étages (~30kV atteint)

**Mon rôle**
- Calculer les performances théoriques du générateur
- Construire en groupe le générateur à l'aide des blocs mis à disposition par le laboratoire
- Effectuer avec ma co-équipière les tests sur le générateur final
- Co-rédiger les rapports expérimentaux après exploitation des résultats`,
    tags: ["Haute tension", "Van de Graaff", "Électronique", "Électrique", "EE", "kV"],
    cover: "images/IMG_20241212_153222.jpg",
    coverCaption: "Générateur Van de Graff construit",
    images: [
      { src: "images/IMG_20241202_112929.jpg", caption: "Exemple de mesure effectuée en laboratoire" }
    ]
  },

  {
    title: "Simulation de réseau 5G/Wi-Fi: impact de la vitesse de l’équipement utilisateur sur les débits 5G.",
    subtitle: "Projet universitaire - TU/e - Master",
    category: "Projet universitaire",
    date: "2024",
    role: "Projet de groupe, 3 participants",
    info: {
      "GitHub (ma partie)": "https://github.com/ProbablyEmma/5G-simulation-matlab-wireless"
    },
    description: `Projet réalisé dans le cadre de l'UV 5LPA0 (communication sans fil) dans le cadre de mon semestre ERASMUS+

**Enjeux:**
- Évaluation de l'impact de la vitesse d'un utilisateur sur le débit réel dans un réseau 5G/Wi-Fi
- Évaluation de l'impact de la topologie du réseau ou du type de matériel (TX) sur le débit réel

**Mon rôle**
- Création d'un logiciel de simulation de réseau 5G via les normes existantes (5G NR, 3GPP)
- Simulation d'un réseau 5G sous MATLAB 
- Définition d'un scénario utilisateur (trajectoire au travers du réseau)
- Évaluation des performances du réseau le long de la trajectoire (SNR, PDR, déphasage OFDM, etc.)
- Évaluation des performances obtenues à différentes vitesses et comparaison avec le cas statique

**Résultats**
- Faible impact de la vitesse sur la bande passante finale constaté`,
    tags: ["5GNR", "5G", "3GPP", "OFDM", "MATLAB", "Simulink", "Communication sans fil"],
    cover: "images/glasgowmap.png",
    coverCaption: "Carte SINR du réseau 5G simulé",
    images: [
      { src: "images/constellationdiagram.png", caption: "Constellation OFDM" },
      { src: "images/directivitypattern.png", caption: "Directivité d'antenne 5G" },
      { src: "images/sinr_map_plus_antenna_trajectory.png", caption: "Carte SINR du réseau simulé, avec interface" }
    ],
    files: [
      { name: "Rapport", path: "files/Wireless_Communications_Poster.pdf" }
    ]
  },

  {
    title: "Développement d’un réseau de tags communicants à grande échelle",
    subtitle: "Projet universitaire - TU/e - Master",
    category: "Projet universitaire",
    date: "2024",
    role: "Projet de groupe, 4 personnes",
    info: {
      "GitHub": "https://github.com/Visne/5LIC0"
    },
    description: `Projet réalisé dans le cadre de l'UV 5LIC0 (systèmes embarqués en réseau) à TU/e

**Enjeux**:
- Réaliser un réseau de tags communicants pour grande surface
- Concevoir les tags communicants pour permettre aux clients de scanner des produits et placer des commandes
- Concevoir une architecture réseau fiable, avec une latence minimale et un débit maximal
- Simuler le réseau en période de pointe

**Mon rôle**

- Implémenter un client/serveur CoAP sous ContikiNG
- Intégrer le module CoAP au reste du stack réseau
- Concevoir et effectuer des campagnes de tests
- Co-rédiger le rapport final

**Résultats**
- Conception et simulation du réseau à l'aide du framework Contiki/Cooja, en langage C
- Développement de modules CoAP, 6TiSCH, IEEE802.15, CANBUS 
- Évaluation de la bande passante, de la latence et de la fiabilité du réseau à différentes échelles et niveaux de trafic`,
    tags: ["Cooja", "Contiki", "Contiki NG", "C", "Réseau", "Networking", "Embedded", "6TiSCH", "CoAP", "CANBUS", "IEEE802.15"],
    cover: "images/network-diagram-of-shelf.png",
    coverCaption: "Diagramme réseau simplifié du réseau choisi",
    images: [
      { src: "images/network-diagram_multihop.png", caption: "Diagramme étendu de l'architecture choisie" }
    ],
    files: [
      { name: "Rapport", path: "files/5LIC0_Report_Group_3.pdf" }
    ]
  },

  {
    title: "Filtrage de données 3D - ROS",
    subtitle: "Projet universitaire - TU/e - Master",
    category: "Projet universitaire",
    date: "2024",
    role: "Projet solo",
    info: {
      "GitHub": "https://github.com/ProbablyEmma/ROS_pointcloud_filter"
    },
    description: `Projet universitaire réalisé dans le cadre de l'UV 5LSH0 (machine learning) à TU/e Eindhoven. 

**Enjeux:**
- Filtrage et nettoyage d'un dataset 3D obtenu par caméra 3D

**Résultats**
- Réalisation d'une chaîne de traitement de données 3D utilisant ROS
- Techniques de classification statistique et RANSAC
- Nettoyage du nuage de points final`,
    tags: ["Python", "PyTorch", "ROS", "3D", "OpenCV", "Open3D", "NumPy"],
    cover: "images/canvas.png",
    coverCaption: "Nuage de points partiellement filtré",
    files: [
      { name: "Rapport", path: "files/5LSH0_Assignment_3_Computer_Vision_3D_Point_Cloud_Filtering.pdf" }
    ]
  },

  {
    title: "Apprentissage automatique appliqué avec PyTorch - détection d'images corrompues et reconstruction via autoencodeur",
    subtitle: "Projet universitaire - TU/e - Master",
    category: "Projet universitaire",
    date: "2024",
    role: "Projet solo",
    info: {
      "GitHub": "https://github.com/ProbablyEmma/MNIST-autoencoder"
    },
    description: `Projet universitaire réalisé dans le cadre de l'UV 5LSH0 (machine learning) à TU/e Eindhoven. 

**Enjeux:**
- Réalisation d'un autoencodeur (linéaire et/ou convolutionnel) pour la reconstruction d'éléments MNIST via PyTorch
- Évaluation de l'impact de différentes fonctions de perte sur la performance en reconstruction
- Évaluation de l'impact de l’architecture du réseau (nombre de couches, dimension des couches, CNN vs linéaire) sur les performances de classification
- Évaluation de l'influence du niveau de bruit sur les performances en reconstruction 
- Réglage du seuil permettant de classifier une image comme corrompue

**Résultats**
- Réalisation d'un réseau ML PyTorch modulable
- Réglage du seuil de classification pour maximiser le recall/precision/F1`,
    tags: ["Python", "PyTorch", "ML", "Autoencodeur", "MNIST"],
    cover: "images/MNIST2.png",
    coverCaption: "Processus de reconstruction de chiffres MNIST via un autoencodeur",
    files: [
      { name: "Rapport", path: "files/5LSH0_Assignment_2_Computer_Vision_AutoEncoders.pdf" }
    ]
  },

  {
    title: "Apprentissage automatique appliqué avec PyTorch - classification MNIST",
    subtitle: "Projet universitaire - TU/e - Master",
    category: "Projet universitaire",
    date: "2024",
    role: "Projet solo",
    info: {
      "GitHub": "https://github.com/ProbablyEmma/NN-fundamentals-MNIST-detection"
    },
    description: `Projet universitaire réalisé dans le cadre de l'UV 5LSH0 (machine learning) à TU/e Eindhoven. 

**Enjeux:**
- Réalisation d'un modèle de classification de chiffres manuscrits (dataset MNIST) via NumPy et via PyTorch
- Évaluation de l'impact des paramètres du réseau sur les performances de classification
- Évaluation de l'impact de l’architecture du réseau (nombre de couches, dimension des couches, CNN vs linéaire) sur les performances de classification

**Résultats**
- Réalisation d'un réseau ML PyTorch modulable
- Classification MNIST fiable à 98.6%`,
    tags: ["Python", "PyTorch", "ML", "Classification", "MNIST"],
    cover: "images/training_high_score.png",
    coverCaption: "Classification de chiffre MNIST: performances maximales obtenues",
    files: [
      { name: "Rapport", path: "files/report.pdf" }
    ]
  },

  {
    title: "Contrôle-commande: stabilisation et contrôle de systèmes stables et instables",
    subtitle: "Projet universitaire - TU/e",
    category: "Projet universitaire",
    date: "2024",
    role: "Projet solo",
    description: `Projet réalisé dans le cadre de l'UV 5ESD0 (contrôle/automatisme) durant mon semestre ERASMUS+ à TU/e Eindhoven.

**Travaux réalisés**:
- Conception d'un contrôleur PID pour contrôler un système flexible de deux moteurs (étude des pôles, analyse des lieux d'Evans...) et réglage des gains.
- Conception d'un contrôleur à espace d'état pour un système instable et non-linéaire (boule magnétique en sustentation), avec conception d'un observateur d'état.
- Validation sur banc d’essais en laboratoire

**Résultats**
- Stabilisation et contrôle des deux systèmes 
- Amélioration itérative des performances des systèmes asservis`,
    tags: ["Contrôle", "Automatique", "MATLAB"],
    cover: "images/control.jpeg",
    coverCaption: "Système de moteurs connecté par axe flexible (premier système à controller)",
    images: [
      { src: "images/sisotool-basic-plant-GxH-OL.png", caption: "Diagrammes de stabilité d'un contrôleur PID développé" }
    ]
  },

  {
    title: "Vision par ordinateur et traitement de données RADAR - projets variés",
    subtitle: "Projet universitaire - TU/e",
    category: "Projet universitaire",
    date: "2024",
    role: "Projets solo",
    description: `Projets réalisés dans le cadre de l'UV 5XSJ0 (vision sur automobile et radar) dans le cadre de mon semestre ERASMUS+ à TU/e Eindhoven.

**Missions réalisées**
- Bilan de liaison sur RADAR
- Calcul de fonction d’ambiguïté sur RADAR et création de filtre adapté
- Simulation et conception de systèmes RADAR (type d'antenne, puissance, fréquence, etc.)
- Évaluation et simulation de différentes formes d'onde sur RADAR
- Calcul de profil distance-vitesse sur RADAR
- Simulation et conception de système RADAR en réseau multi-éléments
- Traitement d'image stéréo pour obtenir une carte de profondeur
- Utilisation de YOLO pour classifier les éléments d'une image`,
    tags: ["Python", "OpenCV", "YOLO", "RADAR", "CV", "Vision par ordinateur", "ML", "MATLAB"],
    cover: "images/ambiguity.png",
    coverCaption: "Fonction d’ambiguïté d'un système RADAR simulé"
  },

  {
    title: "Analyse de sentiment en ligne face aux IA génératives - Data science",
    subtitle: "Projet universitaire - UTC",
    category: "Projet universitaire",
    date: "2023",
    role: "Projet de groupe, 4 étudiants",
    description: `Projet réalisé dans le cadre de l'UV IC05 (Analyse critique des données numériques) en 2023.

**Enjeux**
- Quels sont les sentiments du public face aux nouvelles technologies d'IA génératives (ChatGPT, MidJourney)?
- Comment collecter et traiter *éthiquement* des données issues du net de manière fiable et avec le minimum de biais?

**Travaux réalisés**
- Création d'un scraper Web pour Twitter/X
- Collecte d'un grand nombre de posts discutant de l'IA 
- Traitement des données collectées: suppression de faux positifs, extraction de mots-clés
- Étude des mots-clés et sentiments extraits
- Étude des sujets de discussion liés à l'IA

**Mon rôle**
- Concevoir un scraper web sous Python/Selenium
- Obtenir les résultats bruts à l'aide de ce scraper
- Assister dans l'exploitation de ces données`,
    tags: ["R", "Python", "Data science", "Twitter", "X", "IA", "ChatGPT", "MidJourney"],
    cover: "images/wordcloud.jpeg",
    coverCaption: "Nuage de mots obtenu après analyse du contenu en ligne",
    images: [
      { src: "images/graph.jpeg", caption: "Graphe Gephi de l'analyse effectuée, par sujets" }
    ],
    files: [
      { name: "Rapport", path: "files/Rapport-IC05-A23-ChatGPT-IA.pdf" }
    ]
  },

  {
    title: "Projet \"chaud-froid\": détection de balises BLE dissimulées à l'aide d'un smartphone",
    subtitle: "Projet universitaire - UTC",
    category: "Projet universitaire",
    date: "2023",
    role: "Projet de groupe, 2 étudiants",
    description: `Projet réalisé dans le cadre de l'UV MI12 (systèmes embarqués) en 2023.

**Enjeux**:
- Trouver une balise Bluetooth Low Energy (BLE) dissimulée auparavant à l'aide d'un smartphone

**Travaux réalisés**
- Création d'une application iOS
- Utilisation de la loi de Friis pour estimer la distance smartphone-balise
- Utilisation de marqueurs + ML pour positionner l'utilisateur dans une pièce
- Utilisation de la bi/trilatération pour estimer la position de la balise
- Création de diagrammes AADL, analyse WCET

**Mon rôle**
- Concevoir l'approche théorique/algorithmique utilisée par l'application finale
- Effectuer les prises de mesure nécessaires à l'entrainement du modèle ML
- Rédaction du rapport final

**Résultats**
- Détection de la balise BLE dissimulée. Il s'agit du seul projet étudiant ayant abouti pour cette UV (parmi les 5).`,
    tags: ["iOS", "Android", "BLE", "Bluetooth", "IoT", "Swift", "Friis", "Radio", "ML"],
    cover: "images/Screenshot_10-12-2026_152338_.jpeg",
    coverCaption: "Divers balises BLE",
    images: [
      { src: "images/Screenshot_10-12-2026_15233_.jpeg", caption: "Aperçu de l'application finale" }
    ],
    files: [
      { name: "Rapport", path: "files/Rapport-MI12-1.pdf" }
    ]
  },

  {
    title: "Analyse matériaux - étude et sélection de matériaux pour un taxi volant (JO2024)",
    subtitle: "Projet universitaire - UTC",
    category: "Projet universitaire",
    date: "2023",
    role: "Projet universitaire, 5 étudiants",
    description: `Projet universitaire réalisé dans le cadre de l'UV MQ17 (résistance des matériaux) en 2023.

**Enjeux:**
- Projet centré autour du projet de taxi volant VoloCity en conception pour les JO 2024
- Réalisation d'une étude concernant les différents composants critiques du taxi volant (châssis, hélices, etc.)
- Choix motivé de matériaux pour chaque composant en fonction de besoins techniques, commerciaux et environnementaux

**Mon rôle:**
- Analyse des besoins associés à une rotor d'hélicoptère
- Choix motivé de matériaux
- Gestion du projet en tant que cheffe de groupe, coordination avec notre enseignant attitré
- Co-rédaction du rapport final`,
    tags: ["RDM", "Matériaux", "Analyse"],
    cover: "images/volocity.jpeg",
    coverCaption: "Hélicoptère volant VOLOCITY (image promotionelle)"
  },

  {
    title: "Étude bibliographique - capteurs de l'environnement",
    subtitle: "Projet étudiant",
    category: "Projet universitaire",
    date: "2022",
    role: "Projet étudiant, 13 étudiants",
    description: `Projet réalisé dans le cadre du semestre 3 de mon DUT MP à l'IUT d'Orsay.

**Travaux réalisés:**
- Réaliser une étude concernant le fonctionnement des caméras de type RGBD et LIDAR
- Calibration/étalonnage des capteurs
- Prise de mesures sur instruments en conditions réelles
- Rédaction d'un rapport complet sur nos résultats.

**Mon rôle:**
Dans le cadre de ce projet, j'ai agi en tant que cheffe d'équipe: 
- Division du projet en tâches/sous-projets 
- Définition de groupes de travail
- Coordination entre les différents groupes 

Ce projet m'a ouvert la porte à mon stage de fin de DUT portant sur l'instrumentation d'un véhicule électrique.`,
    tags: ["Capteurs", "Métrologie", "RGBD", "LIDAR", "Véhicule"],
    cover: "images/yoloML.jpeg",
    coverCaption: "Classification d'objets dans un flux vidéo avec Yolo (ML)",
    images: [
      { src: "images/RGBD.jpeg", caption: "Mesure avec caméra RGBD Intel" }
    ]
  },

  {
    title: "Conception d'un lanceur/catapulte de balles de ping-pong contrôlé par ordinateur",
    subtitle: "Projet universitaire - DUT MP",
    category: "Projet universitaire",
    date: "2021",
    role: "Projet étudiant, 2 étudiants",
    description: `Projet réalisé dans le cadre de mon DUT MP à l'IUT d'Orsay.


**Objectif**
- Créer un système capable de lancer une balle de ping-pong
- Contrôler ce lanceur à l'aide d'une carte Arduino
- Approcher le problème avec une solution technique différente des projets des années passées
- Gérer un projet sur un semestre
 
**Travaux réalisés**
- Étude des besoins mécaniques du projet
- Impression 3D des pièces du système
- Dimensionnement d'un embrayage à force centrifuge
- Contrôle de servomoteurs à l'aide d'une carte Arduino
- Démonstration du prototype`,
    tags: ["CAO", "CAD", "SolidWorks", "Robotics", "Arduino", "C", "3D", "Mécanique"],
    cover: "images/IMG_20210607_012835.jpg",
    coverCaption: "Pièces du lanceur prototype",
    images: [
      { src: "images/Capture.PNG", caption: "Modèles CAO des pièces imprimées pour le prototype" },
      { src: "images/embrayage.jpg", caption: "Illustration du principe de fonctionnement de l'embrayage centrifuge choisi" }
    ],
    files: [
      { name: "Poster", path: "files/Poster-PT-final.pdf" }
    ]
  },

  {
    title: "Étudiante Relais Santé",
    subtitle: "ERS UTC",
    category: "Projet personnel",
    date: "2025-2026",
    role: "ERS sur deux semestres",
    description: `En tant qu'Étudiante Relais Santé à l'UTC, mes missions ont été les suivantes:
- Gestion et réalisation de campagnes de communication sur la santé étudiante
- Animation d'ateliers de sensibilisation à la santé étudiante
- Coordination avec les pôles santé de l'université afin d'aider les étudiants dans le besoin

**Problématiques**:
- Santé mentale
- Santé physique
- Santé sexuelle
- Nutrition
- Addiction et réduction des risques
- Sommeil
- Stress
- Sport
- etc.`,
    tags: ["Santé", "Communication", "Outreach", "Canva", "RDR", "ERS", "Santé mentale", "Santé physique"],
    cover: "images/LogoERS_rouge-sans-fond-1024x1022.png",
    coverCaption: "Logo du service ERS de l'UTC"
  },

  {
    title: "Projet d'émulateur Atari 2600",
    subtitle: "En cours",
    category: "Projet personnel",
    date: "2022-",
    info: {
      "GitHub (courant)": "https://github.com/ProbablyEmma/A2600-emulator",
      "GitHub (premier essai)": "https://github.com/ProbablyEmma/MAiMed-Emulator--Cpp-A2600-6502-emu-"
    },
    description: `Développement en C/C++ d'un émulateur pour l'Atari 2600.

Projet actuellement en cours, j'y travaille quand j'en ai le temps.

Premier essai en février 2022. Deuxième essai à la fin de l'été 2026, avec plus d'expérience en développement informatique. 

**En cours**:
- Programmation et test des instructions du CPU MOS 6502
- Programmation et test de l'émulation de la mémoire et de ses abstractions
- Prise de décisions concernant l'architecture souhaitée de l'émulateur

**À faire**
- Programmation et test de la puce TIA (audio + vidéo) 
- Programmation et test du système de chargement des applications
- Programmation et test de l'IO de la console et de l'émulateur
- Programmation et test de l'application
- Intégration des blocs logiciels`,
    tags: ["C++", "6502", "Émulateur", "Atari", "Atari 2600", "MOS", "8 bit", "Rétro"],
    cover: "images/Atari-2600-Wood-4Sw-Set.png"
  },

  {
    title: "Communication scientifique en ligne",
    category: "Projet personnel",
    date: "2016-2021",
    info: {
      "Archive": "https://probablyemma.github.io/quora_portfolio/"
    },
    description: `Communication en ligne sur des sujets liés à l'informatique, l'aérospatiale et l'architecture informatique.
Ecriture en anglais.

Accumulation de ~18 millions de vues sur cette période.`,
    tags: ["Communication", "Science", "Informatique", "Aérospatiale", "Écriture", "Anglais"],
    cover: "images/quora.png",
    images: [
      "images/quora.png"
    ]
  }

];
