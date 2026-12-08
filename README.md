# Zion Miracle Harvest Church | ZIGO Ministries

Complete static website package for GitHub Pages.

## Upload correctly (important for avoiding 404)

1. Download and extract this ZIP.
2. Open the extracted folder.
3. Select **index.html**, **.nojekyll**, **README.md**, and the **assets** folder.
4. Upload those selected items directly into the root of `ZIGO-MINISTRIES/zion-church-`.
5. Commit to the `main` branch.
6. In GitHub, open **Settings → Pages** and confirm:
   - Source: Deploy from a branch
   - Branch: `main`
   - Folder: `/ (root)`
7. Wait for the Pages deployment to complete.

The repository root must look like:

```text
zion-church-/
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

Do **not** upload the outer extracted folder as a folder inside the repository. `index.html` must be at the published root.

Live site URL: https://zigo-ministries.github.io/zion-church-/

## Included website content and functionality

- Zion Miracle Harvest Church / ZIGO Ministries identity and supplied logo.
- Responsive desktop, tablet and mobile layout.
- Navy, royal-blue and warm-gold palette, balanced with light backgrounds and white content surfaces.
- Homepage Bible verse rotator: starts with Psalm 46:10 (KJV), contains the KJV verse set in `assets/scripts/main.js`, changes automatically, and has previous/next and pagination controls. A real first verse is also included in the HTML so the area is not blank before JavaScript starts.
- Sermon carousel with the five supplied unique YouTube videos, correct per-video thumbnail IDs, latest-live indicator, automatic rotation, manual controls and mobile touch interaction.
- Add future sermons by adding a new item to the `D.sermons` array in `assets/scripts/main.js`.
- About section with the supplied vision, mission and values.
- Seven ministries: Ladies Ministry, Andrews Ministry, Prayer Ministry, Youth Ministry, Sunday School, Churches and Bible Study.
- Weekly gatherings: Youth Prayer Meet (Monday, 9:30 PM, online via Zoom) and Bible Study (Wednesday, 8:45 PM, online via Zoom). Bible Study is not placed in the Youth section.
- Three church locations with the exact supplied Google Maps links.
- Existing service timing information, church posters, prayer request preview, giving enquiry, contact numbers and YouTube channel.
- Prayer form is a front-end preview only; it does not send or store requests without a secure backend.
- Giving section does not invent payment details.
- Plain HTML, CSS and vanilla JavaScript. No build step or backend is required.

## Colour palette

Deep navy, royal blue and warm gold accents with light blue-white backgrounds. The existing redesigned layout and church content are retained.
