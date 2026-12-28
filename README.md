# Personal Portfolio Website — COMP-105 Assignment 4

Personal portfolio website for **Muhammad Misbah Ul Haq** (`B26F0193AI091`, Section `BAI26F`), BS Artificial Intelligence at **PAF-IAST, Haripur**, built with pure **HTML5, CSS3, and JavaScript** (no frameworks or build tools required).

## Folder Structure

```text
personal-portfolio/
├── index.html        # Home page with hero, typing effect, stats & featured projects
├── about.html        # Bio, personal details, education timeline & interests
├── skills.html       # Animated skill bars, tools, soft skills & coursework
├── projects.html     # Filterable project gallery with detail modals
├── contact.html      # Contact cards, copy-email button, validated form & FAQ accordion
├── css/
│   └── style.css     # Shared styles, responsive layout & light/dark theme variables
├── js/
│   └── main.js       # Theme toggle, mobile nav, animations, filters, modal & validation
└── assets/
    ├── avatar-placeholder.svg
    └── project-*.svg
```

## Live Site

https://misbahktk12-blip.github.io/personal-portfolio/

## How to Personalize Your Info

Open this folder in VS Code and use **Search Across Files** (`Ctrl + Shift + H`) to replace:

1. `Your Name` → your full name
2. `YN` → your initials (in the top-left logo badge)
3. `BAI26F` → your section (`BAI26F` or `BAI25F`)
4. `your.email@example.com` → your email address
5. `your-username` → your GitHub & LinkedIn usernames
6. Replace placeholder school/college entries in `about.html`
7. *(Optional)* Replace `assets/avatar-placeholder.svg` with your own photo (e.g., `assets/profile.jpg`) and update the `<img src="...">` paths in `index.html` and `about.html`

## How to Get a Working Live URL (Free)

### Option A: GitHub Pages
1. Create a new public repository on GitHub (e.g., `my-portfolio`).
2. Upload all files from this folder (keeping `css/`, `js/`, and `assets/` folders intact).
3. Go to **Settings → Pages**.
4. Under **Source**, choose `Deploy from a branch`, select `main` and `/ (root)`, then click **Save**.
5. After ~1 minute, your live URL will appear: `https://<your-username>.github.io/my-portfolio/`.

### Option B: Netlify Drop (Fastest)
1. Go to https://app.netlify.com/drop.
2. Drag and drop the entire `personal-portfolio` folder onto the page.
3. Copy the live `https://....netlify.app` URL generated immediately.

## Assignment Submission Checklist

- [ ] Replace placeholder details with your real name, section, email, and projects
- [ ] Deploy the site and verify every link works on the live URL
- [ ] Take clear screenshots of **all 5 pages** (`Home`, `About`, `Skills`, `Projects`, `Contact`) — optionally also show Dark Mode or a Project Modal!
- [ ] Put the **working URL** and **screenshots** into one **PDF** file
- [ ] Upload the PDF to Microsoft Teams before **4th January, 2027**
