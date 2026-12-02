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
    date: "02/2026 - 07/2026",
    featured: true,
    summary: "Desktop app for a small library: loans, returns, fines and reports.",
    description: `Final-year software engineering module, graded 82%.

**What I did**
- Designed the database schema and wrote the data layer
- Led code reviews and set up automated tests
- Wrote the fines calculation and the monthly report generator

**What I learned:** working in a team on a shared codebase, and why tests save time.`,
    tags: ["Java", "SQL", "JUnit"],
    links: [
      { label: "Source code", url: "https://github.com/your-username/library-system" }
    ]
  },

  {
    title: "Software Engineering Intern",
    subtitle: "Acme Technologies",
    category: "Work",
    date: "2025-06 to 2025-08",
    featured: true,
    summary: "Summer internship on the payments platform team.",
    info: {
      "Company": "Acme Technologies",
      "Location": "London, UK (hybrid)",
      "Duration": "10 weeks",
      "Team": "Payments platform",
      "Manager": "Jane Smith"
    },
    description: `Worked in a team of six on the service that processes card payments.

- Built a retry mechanism that cut failed transactions by 12%
- Wrote integration tests and fixed 15 bugs
- Presented my work to the wider engineering team`,
    tags: ["Python", "AWS", "Testing"]
  },

  {
    title: "Weather Dashboard",
    category: "Personal",
    date: "2025-11",
    featured: true,
    summary: "A small web dashboard showing a 5-day forecast for saved cities.",
    description: `Built to practise working with public APIs.

It stores your cities in the browser and refreshes the forecast on load. [Try the live demo](https://example.com).`,
    tags: ["JavaScript", "API", "Web"],
    links: [
      { label: "Live demo", url: "https://example.com" },
      { label: "Source code", url: "https://github.com/your-username/weather-dashboard" }
    ]
  },

  {
    title: "Movie Review Sentiment Analysis",
    category: "Uni",
    date: "2024-12",
    summary: "Classifying 50,000 reviews as positive or negative and comparing three models.",
    description: `Data mining coursework. I compared logistic regression, Naive Bayes and a small neural network.

The best model reached 89% accuracy. The report covers preprocessing, results and limitations.`,
    tags: ["Python", "scikit-learn", "Data"],
    links: [
      { label: "Notebook", url: "https://github.com/your-username/sentiment-analysis" }
    ]
  },

  {
    title: "Contribution to an Open Source Library",
    category: "Open source",
    date: "2025-08",
    summary: "Fixed a date-parsing bug and added documentation examples.",
    description: "My first merged pull request. Found the bug while using the library in another project, wrote a failing test, then fixed it.",
    tags: ["Python", "Testing", "Docs"],
    links: [
      { label: "Pull request", url: "https://github.com/example/library/pull/123" }
    ]
  }

];
