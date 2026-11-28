# NAMMA CIRCUIT — Short Circuit illa, Smart Circuit!

A mobile-first, interactive learning and product landing experience for ECE, EEE and Diploma students. The site connects practical electronics, backend engineering concepts and IT placement preparation through short-form learning, hands-on simulations and digital learning kits.

## Project structure

```text
.
├── index.html   # Semantic page structure, metadata and Tailwind CDN setup
├── styles.css   # Brand design system, responsive styling and motion preferences
├── app.js       # Site configuration and interactive behaviours
├── favicon.svg  # Circuit-inspired brand mark
└── README.md
```

## Run locally

No build step or package installation is required.

1. Download or clone this repository.
2. Open `index.html` in a browser, or serve the folder with any static web server.
3. The Tailwind CDN and Google Fonts require an internet connection. The core custom CSS and JavaScript are local.

## Configure links before launch

Open `app.js` and update the `SITE_CONFIG` object at the top. These values are the single source of truth for the website's social, download and checkout destinations.

| Key | Purpose |
| --- | --- |
| `freeChecklistPdfUrl` | Direct PDF or storefront delivery URL for the free checklist |
| `kit299CheckoutUrl` | Checkout URL for the ₹299 kit |
| `bundle499CheckoutUrl` | Checkout URL for the ₹499 bundle |
| `instagramUrl` | NAMMA CIRCUIT Instagram profile |
| `youtubeUrl` | NAMMA CIRCUIT YouTube channel |
| `comedyChannelUrl` | TWIST MELA TWIST-U! channel |
| `githubRepoUrl` | This source repository |

If a download or checkout URL begins with `#`, the site prevents navigation and displays the configured launch-soon message. Replace the placeholders with real, tested links before accepting payments or promoting downloads.

Individual video URLs can be added to the video cards when the corresponding reels or shorts are published. The current video hub uses channel-level destinations.

## Interactive features

- Transaction pipeline simulator with valid, manual-review and malformed-payload scenarios.
- Phone-orientation lab showing the MEMS accelerometer-to-OS signal path.
- Video category filters and accessible detail modal.
- Free checklist with live completion progress.
- Mobile navigation, FAQ accordion and launch-soon toast notifications.

## Deploy

This is a static website. It can be hosted on GitHub Pages, Cloudflare Pages, Netlify or any static hosting provider.

### GitHub Pages

1. Open repository **Settings → Pages**.
2. Under **Build and deployment**, choose **Deploy from a branch**.
3. Select `main` and `/ (root)`, then save.
4. Wait for the Pages deployment URL to appear. Add a custom domain later if required.

### Cloudflare Pages

1. Create a Pages project and connect this repository.
2. Use the `main` branch.
3. Leave the build command empty.
4. Set the output directory to `/` (repository root).
5. Deploy.

## Quality and launch checklist

- [ ] Replace all placeholder checkout and PDF URLs.
- [ ] Verify every social and channel URL.
- [ ] Add the actual reel/short URLs to the video cards.
- [ ] Test the transaction scenarios and phone-orientation controls on mobile.
- [ ] Test at 360px, tablet and desktop widths.
- [ ] Verify keyboard navigation, modal close behaviour and reduced-motion settings.
- [ ] Add a privacy notice and terms before collecting personal data or selling digital products.
- [ ] Run a final content and technical accuracy review before public launch.

## Notes

The transaction simulator is an educational illustration, not a real banking/payment processor. It does not initiate, authorize or settle payments. Digital kit purchases should be handled by a trusted external checkout provider.
