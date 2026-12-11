# Portfolio

A one-link portfolio for GitHub Pages. No coding, no build step.

Your content lives in **content.js** (French) and, optionally, **content-en.js** (English).
Pictures go in `images/`, PDFs and other files in `files/`.

## What each file does

- `index.html`, `app.js`, `style.css`, `extra.css`: the website itself (you never need to edit these).
- `content.js`: your main version (name, tagline, buttons and all projects).
- `content-en.js`: the optional English version.
- `editor.html`: a form-based editor for the two content files (see below).

## Updating from the previous version

Copy these files over the old ones and leave everything else alone:
`index.html`, `app.js`, `extra.css`, `editor.html`, `content-en.js`, `README.md`.
Your `content.js`, `style.css`, `images/` and `files/` are not touched.
(`extra.css` is new: it holds the styles for the language buttons and hidden projects.)

## Editing from your phone (or anywhere)

Upload `editor.html` to the repository too. Then open `https://your-username.github.io/editor.html`.
It does nothing without your private token, so having it online is safe.

One-time setup:

1. On github.com: profile picture > **Settings** > **Developer settings** > **Personal access tokens** > **Fine-grained tokens** > **Generate new token**.
2. Repository access: **Only select repositories**, pick your portfolio repository. Permissions: **Contents = Read and write**. Choose an expiry date, create it, and copy the token (it starts with `github_pat_`).
3. In the editor, tap **GitHub**, enter `your-username/your-repo` and paste the token, tap **Connect**.
   The token is stored only in that browser. If you lose the phone, delete the token on GitHub.

After that: edit, then tap **Publish**. The editor commits to GitHub and the site updates in a minute or two.
The **Choose file...** buttons upload pictures and files straight to the repository (big photos are shrunk first).

Tip: use "Add to Home Screen" on the editor page to get an app-style shortcut.

## Editing on a computer without GitHub connection

Double-click `editor.html` in the unzipped folder. **Save** downloads (or, in Chrome/Edge after **Open file**, directly overwrites) the changed content files; then upload them to GitHub.

## Languages

If `content-en.js` contains at least one project, visitors get **FR | EN** buttons at the top of the page.
The English version is separate: it has its own tagline, footer and project list.

- In the editor, switch to **English** and open **Not translated yet**: tap a project to start its English version.
- Each English project can say `like: "<exact French title>"`. Everything you leave empty (photos, files, dates, tags, links...) is copied from that French project, so you usually only write the text.
- Without `like`, an English project is completely independent.
- A link like `https://you.github.io/?lang=en#project-name` opens the English version straight away.

## Hiding less important projects

Add `hidden: true` to a project (or tick **Hide by default** in the editor). Hidden projects are not shown at first; visitors see a **Show N more projects** button at the bottom, and can hide them again. They also appear when someone searches, and direct links to them still work. While revealed they get a dashed outline and are listed after the others.

## Pictures

The cover image is also the first picture when a project is opened. Extra pictures are listed in `images:` and follow it (a picture listed in both places is shown once).

## Adding a project by hand

```js
  {
    title: "My Project",
    subtitle: "Acme Ltd",                  // optional
    category: "Pro",                       // new names create new filter buttons
    date: "2026-03",                       // free text; YYYY-MM or ranges sort best
    role: "Solo project",                  // optional
    featured: false,                       // true = shown first
    hidden: false,                         // true = hidden by default
    summary: "One sentence for the card.", // optional (else the first line of the description)
    info: { "Location": "London", "Supervisor": "Dr Smith" },
    description: `Text.

- bullet
- **bold**, *italic* and [link](https://example.com)`,
    tags: ["Python", "ROS"],
    cover: "images/cover.jpg",
    images: ["images/a.jpg", { src: "images/b.jpg", caption: "Result" }],
    links: [{ label: "Source code", url: "https://github.com/you/repo" }],
    files: [{ name: "Report", path: "files/report.pdf" }]
  },
```

Everything except `title` and `category` is optional. File names are case-sensitive.

## Put it online (first time)

1. New **public** repository named `your-username.github.io`.
2. Upload everything (drag in the files and the `images` and `files` folders), commit.
3. **Settings > Pages**: Deploy from a branch, branch `main`, folder `/ (root)`.
4. Live at `https://your-username.github.io` after a minute or two.

## Common problems

- **Blank page:** a comma or quote is missing in a content file. Use the editor, which writes the files for you.
- **Image doesn't show:** the name or path doesn't match exactly (capital letters, extension).
- **Change not visible:** wait a minute, then hard refresh (Ctrl+Shift+R, or Cmd+Shift+R).
- **No EN button:** `content-en.js` is missing from the repository or has no projects yet.
