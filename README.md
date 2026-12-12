# Jarvis IT Learning & Practice Hub

**Jarvis Technology · Trainer Prabu Meganathan**

A static learning hub and hands-on automation lab built with HTML, CSS, vanilla JavaScript and JSON. There is no build step or runtime dependency.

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

## Learning hub

The dashboard includes 18 categories:

| | | |
| --- | --- | --- |
| Programming Languages | Software Testing | Frameworks |
| Version Control | CI/CD | Cloud Computing |
| Database | Monitoring & Observability | Servers |
| Containers & DevOps | API & Web Services | Operating Systems |
| Security Testing | AI & Developer Tools | Project Management |
| Real-Time Projects | Interview Preparation | Learning Resources |

Use the header search to find categories, technologies, topics and practice modules. Technology pages link to their topics and support difficulty filtering when a syllabus is published. My learning lists bookmarks, recently viewed topics and progress. Completion is available only for published topics.

## Routes and architecture

- `#dashboard` opens the learning hub. `#category/testing` opens Software Testing. `#lab` and `#learn/testing/automation-practice-lab` open the original lab library. Existing module routes in the table above are still supported.
- `#learn/programming/javascript` opens a technology. `#learn/programming/javascript/values-and-variables` opens a specific lesson. `#search?q=javascript` and `#my-learning` open search and saved activity.
- `index.html` and `js/app.js` provide the shared shell and hash routing. `js/hub-catalog.js` owns category and technology slugs. `js/hub-lessons.js` contains starter learning materials. `js/hub.js` renders the catalog, lessons, search, exercises and learning activity.
- `js/catalog.js` and the existing practice files contain the 11 automation modules. `js/theme.js` applies the shared theme before styles load in the main page, frames and popup. `data/` holds mock API fixtures and a downloadable JSON sample.
- The theme and automation progress still use `jarvis-lab-theme` and `jarvis-lab-progress`. New learning activity uses `jarvis-hub-learning-v1`. Activity stays in the current browser profile. Lesson notes are generated locally when requested.
- `tools/preview.mjs` serves a local preview with Node.js 18 or newer.

## Development roadmap

1. **Phase 1** provides navigation, search, the complete catalog, learning page components, and the integrated Automation Practice Lab. Four starter lessons in JavaScript and Manual Testing demonstrate the working learning experience.
2. **Phase 2** will expand Programming Languages, Software Testing, Frameworks, Version Control, CI/CD and Database with detailed lessons and practice.
3. **Phase 3** will populate the remaining categories and expand the practical projects and assessments.

Planned entries say **Coming Soon** or **In Development**. Browser exercises use dummy values. Cloud, database and other external systems require their own environments when a lesson calls for them.

## Publish after review

1. Once approved, commit and push the reviewed changes to the chosen publishing branch.
2. In the GitHub repository, open **Settings → Pages** and choose **Deploy from a branch**.
3. Select the publishing branch, choose **/(root)**, and save. The included `.nojekyll` file allows the static files to be served as authored.
4. After the Pages workflow succeeds, open [the intended project URL](https://automationcodehub.github.io/jarvis-automation-practice/) and verify the dashboard, a deep link such as `#api`, the nested frames and the download.

[GitHub Pages publishing source instructions](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
