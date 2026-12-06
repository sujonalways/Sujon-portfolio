# Md. Sujon Uddin — Portfolio

A responsive React + Tailwind CSS portfolio starter with a dark navy/blue visual system, reusable sections, subtle reveal and tilt effects, and an accessible certificate lightbox.

## Run locally

```bash
npm install
npm run dev
```

For a production build:

```bash
npm run build
npm run preview
```

## Personalize before publishing

Edit `src/App.jsx`:

- `profile`: email and social profile URLs.
- `projects`: replace the three sample cards with real project names, descriptions, technology lists, screenshots, and URLs.
- BA institution and training status: update the education card text.
- Certificate number, issue date, and training institute: replace the editable placeholders only with verified details.

## Add your images

- NSDA certificate: put your real image at `public/images/nsda-certificate.jpg`.
- Profile photo: add your portrait at `public/images/profile.jpg`, then replace the hero placeholder in `src/App.jsx` with an `<img src="/images/profile.jpg" ... />` element.
- Project thumbnails: add images under `public/images/` and set each project's `image` value to its public URL, for example `/images/project-one.jpg`.

The certificate uses `object-fit: contain` and keeps its natural proportions. Clicking the preview opens a full-screen viewer. The viewer supports Escape, clicking the dark area outside the image, zoom buttons, keyboard `+` / `-`, and double-click zoom.

## Contact form

The form currently prepares an email using `mailto:`. It does not submit to a server. Set `profile.email` to your real address. For a production form without opening the visitor's email app, connect a backend or form service.

## Notes

- Project cards are intentionally placeholders; no project names, achievements, certificate IDs, or dates have been fabricated.
- The profile portrait and NSDA certificate are not generated or fabricated.
- Confirm all training and education details before publishing.
