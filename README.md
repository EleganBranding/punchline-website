# Punchline website

React 19, Vite 6, React Router and CSS. Use Node.js 22.12+ with npm.
Open the extracted folder containing package.json in VS Code.

## Local preview

Run these commands in the same terminal.

```sh
npm ci
npm run build
npm start
```

Open http://localhost:3001. To work with hot reload, run `npm run dev` in another terminal and open the Vite address. Vite forwards API requests to the Node server on port 3001.

## GitHub Pages

The repository root should contain package.json, index.html, src/, public/, server/ and the hidden .github/ directory. Merge the extracted contents into your punchline-website checkout without nesting another project folder. Keep your .git directory. Review the diff before pushing.

The included .github/workflows/deploy.yml builds on pushes to main or manual dispatch. Select GitHub Actions as the Pages source in the repository settings. The base path in vite.config.js matches /punchline-website/. Change that path if you rename the repository.

To test the Pages build locally, run these commands and open the printed URL with /punchline-website/#/ at the end of the origin.

```sh
npm run build -- --mode github
npm run preview -- --mode github
```

GitHub Pages uses hash routing and opens enquiry drafts in the visitor's email app. Visitors must send the email themselves. The Contact page uses email drafts in every mode. For the original prototype behaviour, run `npm run build -- --mode prototype` followed by `npm run preview`. Prototype enquiry dialogs are demonstrations.

## Editing guide

- src/main.jsx defines the seven routes. Campus and Live share src/pages/ComingSoon.jsx.
- src/pages/Academy.jsx contains workshop listings. Dates, times and venues await confirmation.
- src/components/Shared.jsx contains navigation, footer, email address and enquiry dialogs. Social links, the brochure and corporate video are placeholders.
- src/components/Programs.jsx, Testimonials.jsx and WorkplaceCarousel.jsx control the sliders. Testimonial videos are pending.
- src/pages/Contact.jsx contains the phone number and contact form.
- public/assets/images contains local images. Google Fonts loads online.
- src/style.css, src/updates.css, src/programme-details.css and the component and page styles control layout.

## Optional Node server

The default build uses browser routing. The Node server serves dist and handles dialog submissions at POST /api/enquiries. It writes name, email and message to server/data/enquiries.jsonl locally. It does not send email. Keep enquiry records private and configure secure storage, retention and spam controls before using this endpoint publicly. GET /api/health checks the server. Rebuild in default mode before running npm start after a Pages build.
