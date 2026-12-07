# Akh website

[Akh](https://akh-workspace.netlify.app/) is a local-first workspace for a circle of AI assistants. Watch a real storefront edit, [get started](https://akh-workspace.netlify.app/start/), or [request a hosted pilot](https://akh-workspace.netlify.app/#pilot).

This repository contains the public site. Invited builders can access the [AkhBot application repository](https://github.com/noobianlabs/akhbot). App Builder Akh wrote the initial homepage. The Akh Launch Studio team directed and built the redesign in this checkout through the running AkhBot workspace. Its art director commissioned the workshop illustration, its editor wrote the product story, its web producer implemented the site, and its critic reviewed the release.

## Publishing

Serve the contents of `public/` at the web root. There is no build step. On the linked Netlify project, publish with `netlify deploy --dir public --prod`. Enable form detection before deploying. Pilot applications appear in the project’s Forms inbox under `pilot`. Review the spam view as well, especially for automated submissions. The page also provides direct email contact.

The hosted pilot accepts inquiries. Payment details and provider credentials do not belong in the form.

## Make the next release in Akh

Open the website checkout as the working folder for the Akh Launch Studio team. Its Art Director, Product Editor, Web Producer and Critic share the product brief and each has a role-specific skill. Run the assignments in [the launch brief](design/launch-brief.md) in that order, starting the art and copy work together. The Web Producer edits the actual files in this repository. The critic reviews the rendered website before publication.

The team manifest resolves paths from this checkout. To set up the same team on a local Akh host, write the manifest to a file using `node design/team.mjs > /tmp/akh-website-team.yaml`, then run `bb akh team apply /tmp/akh-website-team.yaml --dry-run` and `bb akh team apply /tmp/akh-website-team.yaml` from an installed Akh CLI connected to that host. The manifest uses the Codex model configured in this studio. Select an available model in the manifest if your host uses another provider.

The [design references](design/launch-brief.md) describe the first-party materials and composition study. The team’s visual review also draws on [Unslop by Damir Sokolovsky](https://heydamir.design/unslop).
