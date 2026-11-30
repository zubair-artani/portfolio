# Zubair Artani: portfolio

Static site, no build step. Live at https://zubair-artani.github.io/portfolio/

Contact form: sends via a form service if `FORM_ENDPOINT` is set in `js/main.js`, otherwise opens the visitor's mail app with the message pre-filled.

```
zubair-portfolio/
├── index.html            Page markup
├── css/style.css         All styles
├── js/
│   ├── projects.js       PROJECTS data: edit this to change the Projects section
│   └── main.js           Nav, typing, counters, 3D ring, project filter, contact form
└── assets/
    ├── favicon.svg
    └── images/
        ├── photo-placeholder.svg
        └── photo.jpg     (add your photo here; the placeholder shows until then)
```

Open `index.html` in a browser to preview.
