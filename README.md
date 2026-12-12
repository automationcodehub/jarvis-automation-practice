# Jarvis Automation Practice Lab

**Jarvis Technology · Trainer Prabu Meganathan**

A static training website for web automation, mock API testing and manual QA. The site runs with HTML, CSS, vanilla JavaScript and JSON, with no build step or runtime dependencies.

## Run locally

From the repository root, use Python 3 or the included Node.js preview server.

```powershell
python -m http.server 8000 --bind 127.0.0.1
```

```powershell
node tools/preview.mjs
```

Open [http://localhost:8000/](http://localhost:8000/). Serve the project over HTTP so ES modules and JSON fixtures can load. Stop the server with Ctrl+C.

## Practice modules

| Module | Direct route |
| --- | --- |
| Basic Web Elements | `#basics` |
| Forms and Authentication | `#forms` |
| Dropdowns | `#dropdowns` |
| Browser Handling | `#browser` |
| Web Tables | `#tables` |
| Mouse and Keyboard Actions | `#actions` |
| Synchronization | `#waits` |
| Advanced Automation | `#advanced` |
| Real-Time Projects | `#projects` |
| API Testing | `#api` |
| Manual Testing and Bug Challenges | `#bugs` |

Each module includes working exercises, explanations, test cases, selectors, four automation example formats, an interview question and a student assignment. Selenium Java and TestNG snippets need Selenium 4 and the applicable test runner. Cucumber features need step definitions. Playwright TypeScript examples need Playwright Test. The Java and Playwright examples in the bug module assert the product requirement so students can observe the intentional defect.

The dummy login is `student@example.test` with password `JarvisDemo123!`. Register demo accounts with the `@example.test` domain. Mock API mutations use `Bearer jarvis-demo-token`. All mock API request handling happens in the browser and returns simulated responses. GitHub Pages serves the static files.

**Reset exercise** restores that module's fixtures. Completion and theme persist in localStorage. Project, table, mock API and login changes are held in memory for the current module visit. The storage exercise uses its own demo keys. Uploads show local file metadata. Use dummy files and fictional data throughout. The two broken resource URLs in Advanced Automation deliberately fail.

## Project layout

- `index.html` provides the dashboard shell and the entry point.
- `assets/` contains the shared styles and local SVG.
- `js/` contains routes, lessons and exercises.
- `data/` contains the downloadable JSON and mock API fixtures.
- `frames/` contains same-origin iframe and browser destination pages.
- `tools/preview.mjs` serves a local preview with Node.js 18 or newer.

## Publish after review

1. Once approved, commit and push the reviewed changes to the chosen publishing branch.
2. In the GitHub repository, open **Settings → Pages** and choose **Deploy from a branch**.
3. Select the publishing branch, choose **/(root)**, and save. The included `.nojekyll` file allows the static files to be served as authored.
4. After the Pages workflow succeeds, open [the intended project URL](https://automationcodehub.github.io/jarvis-automation-practice/) and verify the dashboard, a deep link such as `#api`, the nested frames and the download.

[GitHub Pages publishing source instructions](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
