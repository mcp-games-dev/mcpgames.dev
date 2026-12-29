# MCP Games

[mcpgames.dev](https://mcpgames.dev) is Justin Carmony’s experiment log for running AI agents in games through Model Context Protocol (MCP). It collects runs, videos, open-source project write-ups, resources, and field notes. The site uses Astro and builds to static files for Firebase Hosting.

## Local development

Use Node.js 24, the version used in CI.

```sh
npm ci
npm run dev
npm run check
npm run build
npm run preview
```

`npm run dev` watches source files. `npm run preview` serves the production build from `dist/` after a build.

## Add content

Write a Markdown or MDX file in the appropriate folder under `src/content/`. Use a short kebab-case filename. For entries with detail pages, the filename becomes the URL slug. Dates use `YYYY-MM-DD`.

- **Field note** in `notes/`. Include `title`, `description`, `date`, `draft`, and `tags`. Write the post under the frontmatter. Set `draft: true` while writing and `draft: false` when ready. Only published notes appear on the site, in RSS, and in the sitemap.
- **Video** in `videos/`. Include `title`, `description`, `date`, `status`, `thumbnail`, and `thumbnailAlt`. Save the image in `src/assets/` and refer to it with a path relative to the video file, such as `../../assets/warp-deck.jpg`. Set `status: coming-soon` for a preview. When the video is ready, use its publication date, set `status: published`, and add its 11-character `youtubeId`. The player loads from youtube-nocookie.com after the visitor selects Play. An optional `order` breaks ties between entries with the same date and status.
- **Project** in `projects/`. Include `title`, `description`, and `repo`, then write the project details below the frontmatter. Set `featured: true` on the project to feature on the homepage and use `featured: false` for the others.
- **Run** in `runs/`. Copy the Run 1 file as a template for stats, gallery images, and loop steps. The homepage selects the newest featured run.

## Deploy

CI installs locked dependencies, runs Astro’s type checks, and builds on pushes and pull requests. The deploy workflow runs on `main` pushes and can also be started manually from `main`. Set these repository variables in **Settings → Secrets and variables → Actions → Variables**.

| Variable | Value |
| --- | --- |
| `GCP_WIF_PROVIDER` | Full Workload Identity provider resource name, such as `projects/PROJECT_NUMBER/locations/global/workloadIdentityPools/POOL/providers/PROVIDER` |
| `GCP_DEPLOY_SA` | Email address of the Google Cloud deployment service account |
| `GCP_PROJECT_ID` | Firebase project ID |

Configure the Google Cloud provider to trust this repository’s GitHub Actions tokens and grant its identity `roles/iam.workloadIdentityUser` on the deployment service account. Give the service account Firebase Hosting deployment access in the target project and enable Hosting there. The workflow uses short-lived credentials through Workload Identity Federation and skips deployment if any variable is empty.

`.firebaserc` contains the placeholder project ID `mcpgames-dev` for local Firebase CLI commands. Update it after confirming the real ID. GitHub Actions uses `GCP_PROJECT_ID` explicitly.

The site code is [MIT licensed](LICENSE). Satisfactory is a third-party game.
