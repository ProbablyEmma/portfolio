# My portfolio

A one-link portfolio for GitHub Pages. No coding, no build step.
You only ever edit **content.js**, and drop images/files into their folders.

## Put it online (one time, about 10 minutes)

1. On github.com, click **New repository**. Name it `your-username.github.io`
   (this gives you the clean address `https://your-username.github.io`). Make it **Public**.
2. Click **uploading an existing file** and drag in everything from this folder
   (`index.html`, `style.css`, `app.js`, `content.js`, `README.md`, and the `images` and `files` folders).
   Click **Commit changes**.
3. Go to **Settings > Pages**. Under "Build and deployment", set Source to
   **Deploy from a branch**, choose branch **main** and folder **/ (root)**, then **Save**.
4. Wait a minute or two. Your site is live at `https://your-username.github.io`.

If you named the repo something else (e.g. `portfolio`), the address is
`https://your-username.github.io/portfolio`.

## Make it yours

Open **content.js** on GitHub and click the pencil icon to edit. Change `SITE` (name, tagline, links), then edit the sample projects.

## Add a project

Copy this block, paste it inside the `PROJECTS = [ ... ]` list (put a comma after the block above it), and fill it in:

```js
  {
    title: "My Project",
    category: "Uni",             // new categories create new filter buttons automatically
    date: "2026-03",             // YYYY-MM, used for sorting
    role: "Solo project",        // optional
    featured: false,             // true = shows first by default
    summary: "One sentence that appears on the card.",
    description: `Longer text for the detail view.

Blank line = new paragraph.

- start a line with a dash for a bullet
- **bold** and [link text](https://example.com) work too`,
    tags: ["Python", "Data"],
    cover: "images/my-project-cover.png",
    images: ["images/my-project-1.png", { src: "images/my-project-2.png", caption: "The results page" }],
    links: [
      { label: "Source code", url: "https://github.com/you/my-project" },
      { label: "Live demo",   url: "https://example.com" }
    ],
    files: [
      { name: "Project report", path: "files/my-project-report.pdf" }
    ]
  },
```

Every line except `title`, `category` and `summary` is optional: delete what you don't need.
With no image, the card gets a coloured tile with the project's first letter.

### Images and files

- Upload images into the **images** folder and files (PDFs, slides, zips) into the **files** folder
  (GitHub: open the folder > **Add file > Upload files**).
- In content.js refer to them as `images/name.png` or `files/name.pdf`. Names are case-sensitive and should not contain spaces.
- Your CV: upload it as `files/cv.pdf` and the "CV (PDF)" button works.

### Share a single project

Opening a project adds its name to the address (e.g. `https://you.github.io/#library-management-system`).
Send that link and the project opens straight away. To pick your own short ID, add `id: "library"` to the project.

## Preview before publishing

Double-click **index.html** to open it in your browser. Changes to content.js show up when you refresh.

## Common problems

- **Page is blank:** a comma or quote is missing in content.js. Check the line just above where you last edited.
- **Image doesn't show:** the file name or path doesn't match exactly (check capital letters and the extension).
- **Changes don't appear online:** wait a minute, then hard refresh (Ctrl+Shift+R or Cmd+Shift+R).
