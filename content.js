/* ==========================================================
   THIS IS THE ONLY FILE YOU NEED TO EDIT.
   Keep the quotes "like this" and the commas at the end of lines.
   Full instructions are in README.md.
   ========================================================== */

const SITE = {
  name: "Emma BOULESTEIX",
  tagline: "Computer Science graduate. I build things across software, data and hardware. Click any project to see the details.",

  // Buttons under your name. Delete any line you don't need.
  links: [
    { label: "GitHub",   url: "https://github.com/your-username" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/your-username" },
    { label: "Email",    url: "mailto:you@example.com" },
    { label: "CV (PDF)", url: "files/cv.pdf" }
  ],

  footer: "Built with plain HTML. Last updated 2026."
};

const PROJECTS = [

  {
    title: "Library Management System",
    category: "Uni",                       // creates the filter buttons automatically
    date: "2025-05",                       // YYYY-MM (or just YYYY) so sorting works
    role: "Team of 4, backend lead",       // optional
    featured: true,                        // shows first when sorted by "Featured first"
    summary: "Desktop app for a small library: loans, returns, fines and reports.",
    description: `Final-year software engineering module, graded 82%.

**What I did**
- Designed the database schema and wrote the data layer
- Led code reviews and set up automated tests
- Wrote the fines calculation and the monthly report generator

**What I learned:** working in a team on a shared codebase, and why tests save time.`,
    tags: ["Java", "SQL", "JUnit"],
    cover: "",                             // optional: "images/library-cover.png"
    images: [],                            // e.g. ["images/library-1.png", { src: "images/library-2.png", caption: "Reports screen" }]
    links: [
      { label: "Source code", url: "https://github.com/your-username/library-system" }
    ],
    files: [
      // { name: "Project report", path: "files/library-report.pdf" }
    ]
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
      { label: "Live demo",   url: "https://example.com" },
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
    description: `My first merged pull request. Found the bug while using the library in another project, wrote a failing test, then fixed it.`,
    tags: ["Python", "Testing", "Docs"],
    links: [
      { label: "Pull request", url: "https://github.com/example/library/pull/123" }
    ]
  }

];
