# Metaverse Professional

Landing page for [metaverseprofessional.tech](https://metaverseprofessional.tech/). It is the React + Vite app that was built in Google AI Studio and is currently served from Google Cloud Run.

The apex domain serves this app. `www.metaverseprofessional.tech` points at Shopify, not this project.

## Run locally

Requires Node.js 18 or newer.

```bash
npm install
npm run dev
```

The dev server listens on port 3000. Production containers serve the built site with nginx on port 8080.

The contact form sends through the same EmailJS account as the live site. A request emails the visitor an automatic reply, and notifies the address saved on the EmailJS admin template. Set that template’s To field to `enrique@metaverseprofessional.tech, elias@metaverseprofessional.tech` so both inboxes get the notification. Cloud Build can still override the four `VITE_EMAILJS_*` values.

## What is on the page

- Home: the same offer, two ways to help, a connection diagram, and an interactive demo, in a dark futuristic layout. English and Spanish use the same layout. The hero uses the 3D Metaverse Professional mark.
- `/#walkthrough` opens the existing contact form. It does not book an appointment.
- `/es` — the same site in Spanish. The language button switches this address, so it can be shared.
- `/pages/software-solutions` — English card page for Enrique’s QR code.
- `/pages/soluciones-de-software-innovadoras-para-un-mundo-web-3-0` — Spanish card page for Elias’s QR code.
- `/privacy` and `/terms`.

## Production

Live site: https://metaverseprofessional.tech/

Google Cloud Build builds `Dockerfile` and deploys the image to the Cloud Run service `mp-landing-v2` in `us-central1`. The service name in `cloudbuild.yaml` is `mp-landing-v2`. EmailJS values are passed as Cloud Build substitutions, not committed.

A push to `main` in `jegamboafuentes/MP-Landing-Pages` builds this folder (`2025 - 11/metaverse-professional-v2`) and deploys Cloud Run. `cloudbuild.yaml` keeps `dir` pointed at that folder.
