/* Written by editor.html. You can still edit this file by hand if you prefer.
   Full instructions are in README.md. */

const SITE = {
  name: "Emma BOULESTEIX",
  photo: "images/1771976949591.jpeg",
  tagline: `Double-diplômée de l'Université de Technologie de Compiègne (UTC) avec une spécialisation en robotique et en fusion de capteurs.
  
  - Diplôme ingénieur mécanique -- spécialisation mécatronique (IM-MARS)
  - Master 2 ingénierie des systèmes complexes -- mention robotique, automatique et systèmes intelligents (ISC-ARS)`,
  links: [
    { label: "GitHub", url: "https://github.com/ProbablyEmma" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/emma-boulesteix/" },
    { label: "Email", url: "emma.boulesteix.pro@gmail.com" },
    { label: "CV (PDF)", url: "files/cv.pdf" }
  ],
  footer: "Built with plain HTML. Last updated 2026."
};

const PROJECTS = [

  {
    title: "STAGE -- Navigation autonome et interaction avec un robot terrestre via le milieu de la réalité mixte",
    subtitle: "Heudiasyc -- CNRS/UTC UMR 7253",
    category: "Pro",
    date: "02/2026 - 08/2026",
    role: "Project réalisé en solo",
    featured: true,
    summary: "Projet de fin d'études: conception d'un prototype d'interaction homme-machine/homme-robot utilisant la réalité mixte.",
    description: `Final-year software engineering module, graded 82%.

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
    tags: ["ROS2", "Python", "C++", "C#", "Unity", "VisionOS", "Polyspatial", "Ubuntu", "Git", "VSLAM", "contrôle", "robotique", "navigation", "UKF", "estimation d'état"]
  },

  {
    title: "STAGE -- Développement d’un outil de calcul de prédimensionnement vibratoire",
    subtitle: "LASA Paris",
    category: "Pro",
    date: "02/2024 - 08/2024",
    role: "Stagiaire assistant ingénieur",
    featured: true,
    summary: "Stage niveau bac+3/4 réalisé au sein d'un bureau d'études en acoustique du batiment",
    description: `**Mes missions**
- Développement de modules de calcul (VBA/Python) pour un outil de pré-dimensionnement vibro-acoustique interne, appliqué au BTP
- Assistance dans le cadre de travaux de dimensionnement: simulation de battement, de voirie
- Participation de campagnes de mesure vibro-acoustique sur site

**Ce que j'ai appris**
- La vie au sein d'un bureau d'études
- Coordonner avec une équipe technique dans la conception de modules de calcul
- Exploiter des documentations existantes pour informer la création de modules de calcul
- La prise de mesure en conditions réelles`,
    tags: ["Python", "VBA", "BTP", "Acoustique", "Vibration", "Mesures"]
  },

  {
    title: "STAGE -- Instrumentation et développement d’un système multi-capteur de perception de l’environnement sur véhicule électrique",
    subtitle: "Laboratoire pédagogique d’instrumentation de l’IUT d’Orsay",
    category: "Pro",
    date: "04/2022-07/2022",
    role: "Projet en solo",
    featured: true,
    summary: "Projet de fin de DUT (3 mois, bac+2) réalisé autour d'une plateforme automobile de l'université (Renault Twizy)",
    description: `**Mes mission**
- Réaliser une étude des capteurs existants sur la plateforme automobile en verifiant les résultats du projet étudiant précurseur à ce projet
- Développer differences chaines de perception de l'environment via la fusion de données multi-capteurs (RGBD/LIDAR) via le framework ROS
- Calibration et validation des modules développés
- Représentation de l'IUT d'Orsay au concours inter-universités **UTAC Challenge 2022** contre 9 autres écoles d'ingénieur: **premier prix remporté** dans la catégorie "libre"

**Ce que j'ai appris**
- Gérer un projet complexe en autonomie
- Exploiter de la documentation et de la littérature existante en fusion de données
- Communiquer face à une audience, même sans préparation
- Examiner et évaluer différentes modalités de fusion de données`,
    tags: ["ROS", "Python", "UTAC", "LIDAR", "RGBD", "RTK", "EV", "Véhicule", "data fusion", "sensor fusion", "ML"],
    cover: "images/IMG_20220512_085512.jpg",
    images: [
      { src: "images/IMG_20220512_182507.jpg", caption: "Premier prix UTAC" }
    ]
  }

];
