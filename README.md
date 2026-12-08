# Zion Miracle Harvest Church Website

A responsive static website for Zion Miracle Harvest Church / ZIGO Ministries.

## Project structure

```text
zion-miracle-harvest-church/
├── index.html
├── README.md
├── .nojekyll
└── assets/
    ├── styles/
    │   └── main.css
    ├── scripts/
    │   └── main.js
    └── media/
        ├── brand/
        │   └── zigo-ministries-logo.webp
        ├── backgrounds/
        │   └── home-hero.jpg
        └── events/
            ├── sunday-service-schedule.webp
            ├── youth-prayer-gathering.webp
            └── midweek-bible-study.webp
```

## Included website content

- Home page with ZIGO identity, church introduction and Bible verse.
- About, ministries, events, church life, locations, youth, prayer, giving and contact sections.
- Three church locations with the supplied directions links:
  - Zion Miracle Harvest Church — Chikkamanahaalli
  - Zion Full Gospel Church — Gottigere
  - Zion Church — Kariyapanahalli (Jangalpalaya)
- Service schedule from the supplied service poster:
  - English — Sunday, 7:00 AM, Chikkamanahaalli
  - Malayalam–Kannada — Sunday, 8:00 AM, Chikkamanahaalli
  - Tamil–Kannada — Sunday, 11:00 AM, Gottigere
  - Kannada — Monday, 6:30 PM, Kariyapanahalli
- Youth Prayer Meet — Monday, 9:30 PM, Zoom. The Wednesday Bible Study is not shown in the Youth section.
- Wednesday Bible Study — 8:45 PM, Zoom, under weekly gatherings.
- Five supplied YouTube live stream links, with the latest one highlighted and thumbnail images loaded from YouTube.
- The three supplied event/service posters.
- Contact panel with church locations on the left and contact information on the right.
- Complete responsive footer with navigation, location links, phone numbers and YouTube channel.
- Responsive navigation, hover states and scroll effects.

## Publish with GitHub Pages

1. Download and extract the ZIP.
2. Open the extracted `zion-miracle-harvest-church` folder.
3. Upload **the contents of that folder** to the root of your GitHub repository. Do not upload the outer folder as a nested folder.
4. Confirm `index.html` is directly visible at the repository root, beside `assets/`, `README.md` and `.nojekyll`.
5. Open repository **Settings → Pages**.
6. Under Build and deployment, choose **Deploy from a branch**.
7. Select branch `main` and folder `/(root)`, then save.
8. Wait for deployment and open the Pages URL.

## Important notes

- The sermon thumbnails are loaded from YouTube's public thumbnail endpoint; an internet connection is required.
- The supplied YouTube URLs do not provide confirmed sermon titles in the information supplied, so the page uses clear descriptive labels rather than inventing sermon titles.
- Zoom meeting times are shown, but joining URLs have not yet been supplied.
- The prayer request form is currently a front-end preview only. It does not send or store requests until a secure backend is connected.
- Giving details and the church's official vision/mission wording can be added when supplied.


## Latest update: sermon gallery and rotating Scripture

- Sermons are displayed as a responsive visual gallery with YouTube thumbnails, hover play controls, descriptive titles, and direct links to the five supplied videos.
- The most recent live stream (EQY-RG33x80) is highlighted first.
- The homepage Scripture display rotates through ten KJV verses with a gentle fade transition.
- The exact sermon/message titles were not available from the supplied URLs during this update. The gallery therefore uses honest descriptive labels rather than inventing sermon titles. Replace these display labels in `assets/scripts/main.js` when the official message titles are provided.
