# 🎓 LearnHub – Student Learning Platform

A modern, responsive static website built with **HTML5, CSS3 and vanilla JavaScript** — no frameworks, no backend, no database. It deploys automatically to **GitHub Pages** using **GitHub Actions**.

## ✨ Features

- Attractive hero section with animated stats
- Sticky navigation (Home, Courses, About, Contact) with mobile menu
- 8 course cards with title, description and category
- Live search + category filtering (JavaScript)
- About section
- Contact form with frontend validation
- Responsive footer with newsletter field
- Smooth scrolling, hover animations, scroll-reveal, back-to-top button
- Accessible markup and `prefers-reduced-motion` support

## 📁 Project structure

```
learnhub/
├── index.html
├── style.css
├── script.js
├── README.md
└── .github/
    └── workflows/
        └── deploy.yml
```

## 🖥️ Run locally

No build step is needed. Either double-click `index.html`, or serve the folder:

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

## 🚀 Deploy to GitHub Pages

1. Create a new **public** repository on GitHub (e.g. `learnhub`).
2. Push this project to the `main` branch.
3. In the repo go to **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**.
4. Push to `main` (or run the workflow manually from the **Actions** tab).
5. Your site will be live at:

```
https://<your-github-username>.github.io/<repository-name>/
```

Example: `https://janedoe.github.io/learnhub/`

## 🔄 How the workflow works

`.github/workflows/deploy.yml` runs on every push to `main`:

1. **build job** – checks out the code, configures Pages, copies the site files into `_site/`, uploads them as a Pages artifact.
2. **deploy job** – publishes the artifact to the `github-pages` environment.

## 📄 License

Free to use for learning and personal projects.
