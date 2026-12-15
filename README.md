# Kama Siddharth

A responsive, static artist and creative portfolio for Kama Siddharth, recording artist, songwriter, director, scriptwriter, actor, event planner, and co-founder of Kyan Family.

## Run locally

Open `index.html` in a browser, or serve the repository root:

```bash
python3 -m http.server 8080
```

Then visit `http://localhost:8080`.

No package installation, build step, database, authentication, or backend is required.

## Files

- `index.html` contains the semantic page structure and portfolio content.
- `style.css` contains the responsive Kyan Family inspired visual system, layouts, and motion styling.
- `script.js` contains navigation, scroll progress, reveal animations, and the YouTube video dialog.
- `.github/workflows/deploy.yml` publishes the static site to GitHub Pages on pushes to `main`.

## Portfolio sections

- Home and creative identity
- Music catalogue, including NIL KATAROLU
- Film and directing credits with YouTube thumbnails
- Television series created for the LoBa YouTube channel. The series title remains unlisted until confirmed.
- Acting, including the lead role in the LoBa channel series
- Event planning, featuring SYKE & SMOKE and linked event footage
- Kyan Family co-founder profile
- About and contact

## Content and assets

The design uses the Kyan Family black, yellow, and rust palette. Bandanagare, Bandanagare 04, and Colombo City use their existing YouTube video thumbnails. Other visual elements use original CSS and typography treatments rather than fabricated photographs.

Music and film links retained from the previous portfolio are used where available. NIL KATAROLU is listed without invented release metadata. The LoBa channel is identified as the channel, not the series title.

Direct booking email, phone number, official portrait photography, SYKE & SMOKE event photography, and the LoBa series title or video link were not supplied. Add approved assets and confirmed details to `index.html` when available.

## Hosting

GitHub Pages deployment uses the GitHub Actions workflow in `.github/workflows/deploy.yml`. Set the repository Pages source to GitHub Actions once if Pages is not already enabled.