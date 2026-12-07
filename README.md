# Akh website

[Akh](https://akh-workspace.netlify.app/) is a local-first workspace for a circle of AI assistants. Watch a real storefront edit, [get started](https://akh-workspace.netlify.app/start/), or [request a hosted pilot](https://akh-workspace.netlify.app/#pilot).

This repository contains the public site. Invited builders can access the [AkhBot application repository](https://github.com/noobianlabs/akhbot). App Builder Akh wrote the initial homepage HTML through the running AkhBot workspace. The demo and artwork come from Akh.

## Publishing

Serve the contents of `public/` at the web root. There is no build step. On the linked Netlify project, publish with `netlify deploy --dir public --prod`. Enable form detection before deploying. Pilot applications appear in the project’s Forms inbox under `pilot`. Review the spam view as well, especially for automated submissions. The page also provides direct email contact.

The hosted pilot accepts inquiries. Payment details and provider credentials do not belong in the form.
