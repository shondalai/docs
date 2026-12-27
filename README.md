# Shondalai Extensions Documentation Portal

This is the user documentation portal for Shondalai Extensions Documentation, built with [Docusaurus](https://docusaurus.io/).

## 📦 What's Included

End-user documentation for the Shondalai product suite, including EasyForms and VidyaLMS, covering:
- Form building and design
- AI-powered features
- Analytics and reporting
- Integrations with third-party services
- And much more

VidyaLMS has dedicated guides for Joomla and WordPress at `/vidyalms/overview`. They cover setup, teaching, assessment, organization learning, EasyCommerce/WooCommerce access, communication, AI, reports, and maintenance. The source lives in `docs/extensions/vidyalms/`; see [the VidyaLMS maintenance notes](VIDYALMS-DOCS.md) before updating these guides.

SiteHeron has a [dedicated guide](docs/extensions/siteheron/overview.md) for Joomla, WordPress and the mobile app at `/siteheron/overview`. Use the [source map and release checks](SITEHERON-DOCS.md) when updating it.

## 🚀 Quick Start

### Prerequisites

- Node.js version 20.0 or above

### Installation

```bash
cd docs-portal
npm install
```

### Local Development

```bash
npm start
```

This command starts a local development server and opens a browser window. Most changes are reflected live without having to restart the server.

### Build for Production

```bash
npm run build
```

This command generates static content into the `build` directory, which can be served using any static hosting service.

## 📝 Syncing Documentation

The EasyForms documentation is sourced from its extension folder. To sync those guides:

```powershell
.\scripts\sync-docs.ps1
```

This script copies `easyforms/docs/end-user/*.md` → `docs/extensions/easyforms/`

Run this script whenever you update documentation in the EasyForms repository.

The VidyaLMS user guides are maintained directly in this portal. Do not overwrite them with the LMS's technical design documents or older feature plans.

### Community Quiz video course

The index at `/community-quiz/videos` groups 48 episodes by topic. Each page includes its own transcript and links to the written guides. A guide can link to a lesson with `<WatchVideo items="CQ07" />`. The card links to the transcript until public playback is confirmed.

In the shared Joomla workspace, run `node tutorials/publish/docs.mjs` from the `communityquiz` directory to refresh the pages from the final studio inventory. Run it again with `--check` to check for changes without writing. The portal builds independently from the generated Markdown, data and images.

The generator reads `output/communityquiz-studio/youtube.json` when available. Under `videos`, use two-digit episode keys and the platform's actual `id`, `published` date in YYYY-MM-DD format and `privacyStatus`. Leave `playlistId` empty until the playlist is public.

Public YouTube entries take priority. For other episodes, the generator checks `communityquiz/tutorials/publish/lms/work/verified-media.json` for the delivery tool's verified HTTPS video and English caption pair. The player requires both `verified` and `docsCors`, an actual release date and a UTC verification time. When neither source qualifies, readers get the transcript. The video already shows English captions, so the extra track is optional.

The generated pages live in `docs/extensions/community_quiz/videos/`, the chapter data in `src/data/community-quiz-videos.ts` and the local posters in `static/img/community-quiz/videos/`.

Run `npm run typecheck` and `npm run build` from this portal. Confirm that lesson cards, guide links and transcripts work on desktop and mobile. For a public episode, check a chapter jump and confirm that no YouTube request occurs before the visitor starts playback.

## 🗂️ Project Structure

```
docs-portal/
├── docs/
│   ├── intro.md              # Landing page
│   └── extensions/
│       └── easyforms/        # EasyForms user documentation
│           ├── overview.md
│           ├── form-builder.md
│           ├── ai-form-builder.md
│           └── ... (all user guides)
├── src/
│   ├── components/           # React components
│   └── pages/               # Custom pages
├── static/                  # Static assets
├── scripts/
│   └── sync-docs.ps1        # Sync script
├── docusaurus.config.ts     # Site configuration
└── sidebars.ts              # Sidebar navigation
```

## 🌐 Deployment

### Option 1: Netlify (Recommended)

1. Build the site:
   ```bash
   npm run build
   ```

2. Deploy:
   ```bash
   npm install -g netlify-cli
   netlify deploy --prod
   ```

   Or connect your Git repository to Netlify for automatic deployments.

### Option 2: Custom Server

1. Build the site (as above)
2. Copy the `build/` folder to your web server
3. Configure your web server to serve static files

See `DEPLOYMENT.md` for complete deployment instructions.

## 📚 Adding New Documentation

1. Add or update `.md` files in `easyforms/docs/end-user/`
2. Run the sync script: `.\scripts\sync-docs.ps1`
3. Rebuild: `npm run build`
4. Deploy

## 🔧 Configuration

### Site Metadata

Edit `docusaurus.config.ts`:
- `title` - Site title
- `tagline` - Site description
- `url` - Production URL
- `baseUrl` - Base path (use `/` for root domain, `/docs/` for subdirectory)

### Navigation

Edit `sidebars.ts` to configure sidebar navigation.

### Homepage

Edit `src/pages/index.tsx` and `src/components/HomepageFeatures/index.tsx` to customize the landing page.

## 📄 License

See the EasyForms LICENSE file.
