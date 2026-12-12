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

## Software Testing learning track

Open **Dashboard ? Software Testing ? Testing Module ? Course ? Syllabus ? Topic**. Published topics include a lesson, practice, assessment and Markdown notes. Syllabus-only entries remain searchable and say **Coming Soon**. Use the course tabs to access overview, syllabus, learning, practice, assessment and downloads.

| Testing module | Courses | Syllabus topics | Published lessons |
| --- | ---: | ---: | ---: |
| Manual Testing | 6 | 60 | 3 |
| Automation Testing | 8 | 101 | 4 |
| API Testing | 7 | 67 | 2 |
| Database Testing (DB Testing) | 8 | 73 | 2 |
| ETL & ELT Testing | 11 | 100 | 1 |
| Performance & Load Testing | 7 | 63 | 1 |
| Security Testing | 8 | 72 | 1 |
| **Total** | **55** | **536** | **14** |

The table counts the original Software Testing syllabus catalog. The selectable tool-language track below is counted separately. The 536 syllabus entries include 11 links to existing Automation Practice Lab modules. Those modules use their existing completion state and are counted separately from the 14 published course lessons. Boundary Value Analysis reuses the existing Manual Testing starter and its saved state.

- `#category/testing` displays the seven modules. `#testing/automation` opens the automation course list. `#testing/automation/selenium-java?section=syllabus` opens a syllabus. `#testing/automation/selenium-java/explicit-waits` opens a published lesson.
- `#testing/automation/automation-practice-lab?section=practice` integrates the original lab. `#lab`, the old lab alias, and the 11 direct module fragments remain valid. Legacy Software Testing tool URLs map to relevant courses. Existing Manual Testing topic URLs still work.
- `js/testing-syllabus.js` defines syllabus stages separately from `js/testing-content.js`. `js/testing-catalog.js` resolves routes and builds the search index. `js/testing-pages.js` and `js/testing-exercises.js` render pages and run fixture exercises.
- Course completion counts published lessons only. Bookmarks and progress use the existing learning storage key. Markdown downloads contain the authored syllabus or published lesson content and are generated in the browser.
- ETL exercises reconcile editable fictional CSV datasets. Performance lessons analyze recorded metrics and send no load. SQL exercises filter or group sample rows in the browser. The security lesson evaluates a fictional permission matrix without sending requests. The mock API runs inside the existing practice page and has no HTTP service behind it.

## Dynamic Automation Testing courses

Open **Dashboard ? Software Testing ? Automation Testing**. Type a tool or tool and language in the search field, or use the two selectors. Use Arrow keys and Enter in the suggestion list. Choosing a new tool selects its recommended language; the language field can then be changed independently.

| Tool | Languages | Default |
| --- | --- | --- |
| Selenium | Java, Python, C#, JavaScript, Ruby, Kotlin using Java bindings | Java |
| Playwright | TypeScript, JavaScript, Python, Java, C# | TypeScript |
| Cypress | JavaScript, TypeScript | JavaScript |

There are 13 selectable courses and syllabuses. The new track publishes 19 binding-specific lessons and 19 runnable-in-their-tool examples. All 13 courses have a text-input lesson. The six priority combinations also have a synchronization lesson. Planned examples say **Coming Soon** and cannot be marked complete.

- `#testing/automation` uses the saved tool and language selection. A URL such as `#testing/automation/tool/playwright/java` opens a specific course without changing that preference. The `?section=examples` and `?section=practice&scenario=echo` suffixes link to specific content.
- `jarvis-automation-tool` and `jarvis-automation-language` store explicit selections. Learning progress and bookmarks remain in the shared learning store, keyed by course and published lesson. Existing published lesson links, Appium, framework development and the original lab routes remain available.
- `js/automation-catalog.js` defines tools, bindings, defaults, installation references, framework mappings and syllabuses. `js/automation-examples.js` contains binding-specific code. `js/automation-pages.js` renders the selector, course sections and practice scenarios using the existing lab controls.
- Each course can download a Markdown syllabus with its setup commands and published examples. The examples run in a separate tool project against the local Jarvis preview. The GitHub Pages site itself has no automation runner.

## Automation Learning Studio

Open **Software Testing ? Automation Testing ? Learning Studio** and select Selenium with Java, Playwright with TypeScript, or Cypress with JavaScript. Each binding has 16 published lessons, for 48 studio lesson pages and 48 tool-specific examples. The lessons group related controls and workflows so a walkthrough can verify behavior end to end. The other ten bindings retain their original published material and show **Coming Soon** in the studio.

- `#testing/automation/tool/selenium/java?section=studio` opens the syllabus. Append `&topic=text-fields&tab=practice` for a specific lesson tab. The eleven lesson tabs support keyboard navigation, and each tab URL can be shared.
- `js/studio-lessons.js` defines the shared lesson cases and interaction intent. `js/studio-guidance.js` contains the lesson rationales, interview answers, and memory cues. `js/studio-code.js` renders tool-specific scripts and their explanations. `js/studio-view.js` renders tabs, assessment, notes, bookmarks, and the original exercise widgets.
- The studio reuses the original lab controls, fixtures and test IDs. A supplemental textarea, a paired scroll exercise and a permanently disabled sample expand selected topics. Reset clears the current exercise. The studio saves lesson completion independently by course in the existing learning store.
- Run external examples against `node tools/preview.mjs` on port 8000. Set up the selected runner in a separate project. The file lesson uses a local `sample.txt` containing `Jarvis`. Cypress checks tab navigation intent and the local download asset. Its drag example uses the provided keyboard-accessible move control. The Selenium download example checks the link contract.
- All 16 Selenium Java examples passed in JUnit with Selenium 4.53.0 and headless Chrome. The 16 Playwright TypeScript and 16 Cypress JavaScript examples passed syntax checks. Those two external runners were outside the execution pass. A separate headless Chrome browser suite checked all 48 practice pages in both themes at 360, 768, and 1440 px and regression-tested the original 11 labs.

## Technology Explorer

Open **Technology Explorer** from the dashboard or sidebar. The cross-category directory includes **213 unique technologies across 27 discovery categories**. It reuses **84 existing learning routes** and supplies **129 new structured course overviews**. Six directory entries currently link to published Jarvis lessons. The other 207 are labeled **Coming Soon** and cannot earn completion credit.

- `#explorer` opens the directory. Use `#explorer?q=postgres` for shareable search. Category, tags, sorting, status, classification, view and grouping are encoded in the fragment. The directory search and main header query stay synchronized.
- `#explorer/tool/<id>` is reserved for entries without an existing Jarvis destination. Reused courses stay on their existing routes, with official resources, bookmark controls and overview notes attached to the course.
- `js/explorer-data.js` defines canonical IDs and primary sources. `js/explorer-registry.js` adds cross-category tags, aliases, evidence and links to existing courses. `js/explorer-view.js` renders the directory and resource panels. Tool bookmarks use `jarvis-explorer-bookmarks-v1`. Earlier storage keys continue to hold existing learning and theme data.
- Thirteen locally stored official marks have provenance in [data/logo-sources.json](data/logo-sources.json) and [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md). The other 200 entries use text labels. Asset permissions are evaluated separately from software license or service pricing.
- [data/explorer-link-audit.json](data/explorer-link-audit.json) records 2026-12-12 HTTPS reachability checks. 198 official website URLs and 205 documentation URLs responded successfully after redirects. Blocked, unavailable and rate-limited URLs are labeled for review. Reachability alone does not establish current maintenance. [data/explorer-release-audit.json](data/explorer-release-audit.json) records published releases from 50 upstream repositories. Lifecycle labels also cite primary evidence, including the TestMu AI rename and the announced Extent Reports sunset.
- The [Stack Overflow Developer Survey 2026](https://survey.stackoverflow.co/2026/technology) informs the discovery context. Recommended order follows a learning sequence. Recently added uses the actual registry addition date. Same-day entries are sorted by name.

## Routes and architecture

- `#dashboard` opens the learning hub. `#category/testing` opens Software Testing. `#lab` and `#learn/testing/automation-practice-lab` open the original lab library. Existing module routes in the table above are still supported.
- `#learn/programming/javascript` opens a technology. `#learn/programming/javascript/values-and-variables` opens a specific lesson. `#search?q=javascript` and `#my-learning` open search and saved activity.
- `index.html` and `js/app.js` provide the shared shell and hash routing. `js/hub-catalog.js` owns category and technology slugs. `js/hub-lessons.js` contains starter learning materials. `js/hub.js` renders the catalog, lessons, search, exercises and learning activity.
- `js/catalog.js` and the existing practice files contain the 11 automation modules. `js/theme.js` applies the shared theme before styles load in the main page, frames and popup. `data/` holds mock API fixtures and a downloadable JSON sample.
- The theme and automation progress still use `jarvis-lab-theme` and `jarvis-lab-progress`. New learning activity uses `jarvis-hub-learning-v1`. Activity stays in the current browser profile. Lesson notes are generated locally when requested.
- `tools/preview.mjs` serves a local preview with Node.js 18 or newer.

## Development roadmap

1. **Phase 1** provides navigation, search, the complete catalog, learning page components, and the integrated Automation Practice Lab. Four starter lessons in JavaScript and Manual Testing demonstrate the working learning experience.
2. **Phase 2** expands the Software Testing syllabuses and publishes starter lessons in the five priority courses, with additional ETL, performance and defensive security exercises. Next, continue publishing detailed testing lessons and expand Programming Languages, Frameworks, Version Control, CI/CD and Database.
3. **Phase 3** will populate the remaining categories and expand the practical projects and assessments.

Planned entries say **Coming Soon** or **In Development**. Browser exercises use dummy values. Cloud, database and other external systems require their own environments when a lesson calls for them.

## Publish after review

1. Once approved, commit and push the reviewed changes to the chosen publishing branch.
2. In the GitHub repository, open **Settings → Pages** and choose **Deploy from a branch**.
3. Select the publishing branch, choose **/(root)**, and save. The included `.nojekyll` file allows the static files to be served as authored.
4. After the Pages workflow succeeds, open [the intended project URL](https://automationcodehub.github.io/jarvis-automation-practice/) and verify the dashboard, a deep link such as `#api`, the nested frames and the download.

[GitHub Pages publishing source instructions](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
