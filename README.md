# Bhavya Portfolio

[View the portfolio](https://bhavya-k1.github.io/bhavya-portfolio/)

I started out writing software for clinicians. Today I’m a Product Owner at Oracle Health. I built this portfolio to show how I approach a product decision, what I contributed to each project and how I measure the results.

## What’s inside

- **How I think** shares three questions I ask about users, product priorities and evidence.
- **Selected work** opens with all five Oracle projects, starting with my Product Owner decisions for clinical forms at Oracle Health. My capstone and product concepts follow. Expand each project to see my contributions and skills.
- **Sehat AI**, my BITSoM capstone, explores how women in rural India could ask sensitive health questions on a shared phone. Try the missed-call and kiosk options to compare privacy trade-offs. The case study explains the research, proposed release plan and measures for a pilot.
- **Daily Discovery** and **Apply Assist** are interactive product concepts. One helps people find relevant opportunities. The other lets applicants review answers before filling repeated fields.
- **About me** and **My career** trace my move from engineering to product ownership. About me lists my BITSoM certificate and computer science degree. Expand Early experience in My career to see my internships.

## How the site works

The site uses HTML, CSS, JavaScript and Canvas. It opens in dark mode, remembers the visitor’s theme preference and uses a more compact type scale on phones. It runs without a backend or third-party scripts.

The portrait renderer uses a depth mesh to turn one illustration into a sequence of poses. The browser draws the greeting once, then blends nearby poses as the pointer moves. Only the region around the face needs to change, so the laptop stays still.

![Preview of Bhavya’s animated greeting and cursor tracking](portrait.gif)

## Run locally

Open `docs/index.html` in a browser. Keep the other files in `docs/` alongside it.

For automatic reload on save, run the following command from the repository root with Node.js and npm. No dependency installation is required.

```sh
npm run dev
```

You can also start the same server with `node tools/dev.mjs`. Open [the local portfolio](http://127.0.0.1:5173/) and press Control-C in the terminal when finished.

## Try the portrait

- The portrait waves on entry, then follows the pointer and blinks at rest.
- Tap either side or swipe to turn the portrait. Click or tap the centre for a wink.
- With the portrait focused, use the arrow keys to turn, Home to reset and Enter or Space to wink.
- The portrait stays still when reduced motion is enabled.

## Edit the portfolio

| File | What to edit |
| --- | --- |
| `docs/content.js` | Introduction, contact email, impact figures, biography, education, projects and career history |
| `docs/index.html` | Page structure, social links and résumé links |
| `docs/style.css` | Layout, typography and colour themes |
| `docs/app.js` | Navigation, project details, skills and interactive case studies |
| `docs/welcome.js` and `docs/motion.js` | Greeting, cursor tracking, touch and keyboard interactions |

You can also open `editor.html` in a browser and save the edited content to `docs/content.js`. Enter each contribution and skill on a separate line. The first five skills appear by default.

The two résumé links open `docs/Bhavya-Resume.pdf` in a new tab. Replace the file under the same name to update both links.

## Build and test

Run `npm run check` to rebuild the standalone export and run the tests. This checks the PDF, local assets, interactions, theme preferences, portrait animation and editor. The project has been tested with Node.js 20.

| Command | Purpose |
| --- | --- |
| `npm test` | Run the offline checks |
| `npm run build` | Generate `Motion-portfolio.html`, a single file for sharing offline |
| `npm run render` | Regenerate the portrait assets and preview GIF after changing the artwork |

Only the optional render step requires macOS `sips` or ImageMagick on other platforms. It uses the illustrations in `tools/` to produce the portrait, 44 tracking poses and the greeting animation. Temporary frames and the standalone export are excluded from Git.

## GitHub Pages

GitHub Pages serves the `/docs` folder on `main`. Push updates to that folder to update the site. For a project site, keep asset links relative so they resolve under the repository path. The editor, preview GIF and rendering tools stay outside the site directory.

The résumé and contact email are public. Check both before publishing changes.

The [cursor-tracking hero walkthrough](https://abiemaxey.com/blog/cursor-tracking-hero) inspired the portrait interaction.
