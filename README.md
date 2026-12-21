# Village Learning Center
Premium five-page React website, with a faithfully recreated supplied logo, woodland theme, custom React/CSS icons and a visible Facebook link.

## Run locally in VS Code
Requires Node.js 18+. Extract the ZIP, open the folder containing package.json, and run:
```sh
npm install
npm run dev
```
Localhost defaults to port 5173. The terminal also displays detected LAN IPv4 URLs. To preview on another device, connect both devices to the same trusted Wi-Fi, use the displayed network URL, and keep the server running. If IP detection is unavailable, find your active LAN IPv4 address (Windows: ipconfig) and use port 5173. Allow private-network firewall access if prompted. Ctrl+C stops the server. Restart after editing files.

## Production
```sh
npm run build
npm run preview
```
React renders five static routes into dist. The prebuilt dist and vercel.json are included. Vercel: set root to the folder with package.json, framework Other, build npm run build and output dist. Cloudflare Pages uses the same build/output settings.

## Editing
content/business.json — contact and Facebook information; src/site.mjs — React components; public/styles.css — theme; content/programs.json and content/faqs.json — content. Facebook and age icons are React/CSS, no SVG. public/logo.webp is the recreated supplied logo. The hero image is illustrative and not actual facility photography. Review with the owner before publishing; draft indexing restrictions remain until approval and domain confirmation.
