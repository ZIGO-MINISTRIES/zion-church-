# Zion Miracle Harvest Church Website

This repository contains the Zion Miracle Harvest Church website, prepared for GitHub Pages.

## Folder structure

```text
zion-church-website/
├── index.html
├── README.md
├── .nojekyll
└── assets/
    ├── css/
    │   └── style.css
    ├── js/
    │   └── main.js
    ├── images/
    │   ├── zion-logo.webp
    │   └── hero-background.jpg
    └── posters/
        ├── sunday-service-timings.webp
        ├── youth-prayer-meet.webp
        └── wednesday-bible-study.webp
```

## Publish with GitHub Pages

1. Upload the complete contents of this folder to the root of your GitHub repository.
2. Open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select branch **main** and folder **/(root)**, then save.
5. Wait for GitHub Pages to finish deploying.

The homepage is `index.html`. Keep the `assets` folder alongside it; the page uses relative paths to load the CSS, JavaScript, logo, background image and posters.

## Notes

- The three supplied church posters and the supplied ZIGO logo are included as separate image files.
- The YouTube channel and Google Maps link supplied for the site are retained in the HTML.
- Online forms or Zoom joining buttons need actual destination links / a form service before they can receive submissions.
