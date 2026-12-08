# Zion Miracle Harvest Church — ZIGO Ministries

Complete static website for GitHub Pages.

## IMPORTANT: upload the CONTENTS of this ZIP to your repository root

After extracting, the repository root must contain `index.html`, `.nojekyll`, `README.md`, and the `assets` folder directly:

```text
repository/
├── index.html
├── .nojekyll
├── README.md
└── assets/
    ├── styles/main.css
    ├── scripts/main.js
    └── media/
        ├── backgrounds/home-hero.jpg
        ├── brand/zigo-ministries-logo.webp
        └── events/
            ├── sunday-service-schedule.webp
            ├── midweek-bible-study.webp
            └── youth-prayer-gathering.webp
```

**Do not upload the enclosing extracted folder as a folder inside the repository.** GitHub Pages needs `index.html` at the published root. If it is one folder too deep, the site can show a 404.

## GitHub Pages setup

1. Open `ZIGO-MINISTRIES/zion-church-`.
2. Choose **Add file → Upload files**.
3. Extract this ZIP on your computer.
4. Select the files *inside* the extracted folder: `index.html`, `.nojekyll`, `README.md`, and the `assets` folder.
5. Commit to the `main` branch.
6. Open **Settings → Pages**. Choose **Deploy from a branch**, branch `main`, folder `/ (root)`, and save.
7. Wait for the Pages deployment to finish, then open `https://zigo-ministries.github.io/zion-church-/`.

## Included

- Responsive Zion Miracle Harvest Church / ZIGO Ministries website.
- Existing church logo, home hero and supplied event posters.
- Homepage KJV Bible verse rotator with manual controls.
- YouTube sermon carousel with the five supplied unique video links, each video's own thumbnail, latest-live label, arrows, pagination, hover pause and touch navigation.
- Sermon data is in one array in `assets/scripts/main.js`; add new video objects at the top of `D.sermons`.
- About, seven ministries, weekly gatherings, youth, three church locations, service schedule, prayer-request preview, giving enquiry, contact numbers and footer.
- Original Google Maps links and official YouTube channel.
- Static HTML, CSS and vanilla JavaScript; no build step or backend required.

## Colour direction

Deep navy, royal blue and warm gold accents, balanced with a light blue-white page background and white content surfaces. The redesigned layout and existing supplied content are retained.

## Notes

- Prayer requests are not transmitted or stored; the form explains this until a secure backend is connected.
- Giving details are not fabricated.
- Keep all asset paths relative for GitHub Pages compatibility.
