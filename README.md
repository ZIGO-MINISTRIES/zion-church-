# Zion Miracle Harvest Church Website — ZIGO Ministries

A complete responsive static website for Zion Miracle Harvest Church, designed for GitHub Pages.

## Project structure

```text
zion-miracle-harvest-church/
├── index.html
├── README.md
├── .nojekyll
└── assets/
    ├── styles/main.css
    ├── scripts/main.js
    └── media/
        ├── brand/zigo-ministries-logo.webp
        ├── backgrounds/home-hero.jpg
        └── events/
            ├── sunday-service-schedule.webp
            ├── youth-prayer-gathering.webp
            └── midweek-bible-study.webp
```

## Included content

- Zion Miracle Harvest Church / ZIGO Ministries identity and supplied logo.
- Homepage hero using the supplied background image.
- Homepage KJV Bible verse rotator: one verse at a time, automatic change every 7 seconds, manual previous/next and dot controls.
- Recent YouTube sermon carousel with five unique supplied videos, individual thumbnails, latest-live label, automatic movement, pause on hover/focus, arrows, indicators and touch swipe.
- About, vision, mission and values.
- All seven ministries.
- Weekly Youth Prayer Meet and Wednesday Bible Study.
- The three supplied church posters.
- Three church locations and the supplied Google Maps links.
- Service schedule as included in the original website source.
- Youth, prayer request preview, giving information, contact numbers, YouTube channel and footer.
- Responsive mobile navigation and GitHub Pages-compatible relative asset paths.

## Add a new sermon

Open `assets/scripts/main.js` and add a new object at the **top** of the `D.sermons` array:

```js
{
  title: "Your supplied sermon title",
  description: "A short description supplied by the church.",
  url: "https://www.youtube.com/live/YOUR_VIDEO_ID",
  id: "YOUR_VIDEO_ID",
  latest: true
}
```

Set the previous latest entry's `latest` value to `false`. Use the exact YouTube video ID from the URL. The carousel automatically uses the video ID to load its thumbnail. No carousel layout code needs to be changed.

The website currently uses neutral descriptive labels for the supplied videos because official sermon titles were not supplied.

## Publish with GitHub Pages

1. Extract this ZIP.
2. Open the extracted `zion-miracle-harvest-church` folder.
3. Upload the **contents** of that folder to the root of your existing GitHub repository. Do not upload the outer folder as a nested folder.
4. Confirm `index.html` is directly visible at the repository root, beside `assets/`, `README.md` and `.nojekyll`.
5. Open repository **Settings → Pages**.
6. Under Build and deployment, choose **Deploy from a branch**.
7. Select branch `main` and folder `/(root)`, then save.
8. Wait for GitHub Pages to deploy.

## Important notes

- YouTube thumbnails are loaded from YouTube's public thumbnail endpoint, so an internet connection is required.
- Zoom meeting times are shown, but Zoom joining URLs have not been supplied.
- The prayer request form is a front-end preview only. It does not send or store requests until a secure backend is connected.
- Giving information remains as supplied; no bank or payment details have been invented.
- The service schedule is preserved from the supplied website files. Please confirm it against the church's latest official schedule before publishing.
