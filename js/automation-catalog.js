export const automationPath='#testing/automation/tool';

export const automationLanguages={
  java:{title:'Java',setup:'Install a supported JDK and Maven. Open the Maven project in Eclipse or IntelliJ IDEA.',fundamentals:'Practice String, method calls, classes, exceptions and try/finally for browser cleanup.',file:'src/test/java/JarvisTest.java'},
  python:{title:'Python',setup:'Install supported Python with pip. Create a virtual environment with python -m venv .venv and select that interpreter in PyCharm or VS Code.',fundamentals:'Practice strings, functions, imports, indentation and try/finally.',file:'test_jarvis.py'},
  csharp:{title:'C#',setup:'Install the .NET SDK and use NuGet with Visual Studio. Create a separate test project for the practice examples.',fundamentals:'Practice using directives, classes, async Task, IDisposable and assertions.',file:'JarvisTests.cs'},
  javascript:{title:'JavaScript',setup:'Install a supported Node.js release and npm. Use VS Code in a separate practice folder.',fundamentals:'Practice const, functions, modules and async/await. Keep browser operations in the order required by the runner.'},
  typescript:{title:'TypeScript',setup:'Install supported Node.js and npm. Use VS Code with TypeScript and the runner’s TypeScript configuration.',fundamentals:'Practice typed parameters, return types, async functions and compiler feedback.'},
  ruby:{title:'Ruby',setup:'Install a supported Ruby and RubyGems. Use Bundler to keep the project’s Gemfile dependencies consistent.',fundamentals:'Practice strings, blocks, require, keyword arguments and ensure for cleanup.',file:'spec/jarvis_spec.rb'},
  kotlin:{title:'Kotlin using Java bindings',setup:'Install a supported JDK. Use Maven or Gradle with IntelliJ IDEA and enable the Kotlin JVM plugin.',fundamentals:'Practice val, nullable values, Java interop, and try/finally.',file:'src/test/kotlin/JarvisTest.kt'}
};
const pwNode={
  install:'npm init playwright@latest',
  config:'Choose the language shown here. In playwright.config, keep testDir pointed at tests. Define browser projects and enable trace retention for failed or retried runs as appropriate.',
  run:'npx playwright test',frameworks:['Playwright Test'],docs:'https://playwright.dev/docs/intro',
  ci:'Use npx playwright install --with-deps on the supported Linux runner, execute npx playwright test, and retain the report and any configured traces.'
};
const cypressNode={
  install:'npm init -y\nnpm install --save-dev cypress\nnpx cypress open',
  config:'Choose End-to-End Testing. Keep the generated Cypress config, and place the spec in its configured e2e spec pattern.',
  run:'npx cypress run',frameworks:['Built-in Mocha and Chai integration'],
  docs:'https://docs.cypress.io/app/get-started/install-cypress',
  ci:'Install the locked dependencies and the Cypress binary on a supported runner. Start the local preview, wait for it to respond, run npx cypress run, and collect configured failure artifacts.'
};

export const automationTools=[
  {id:'selenium',title:'Selenium',icon:'terminal',defaultLanguage:'java',
    docs:'https://www.selenium.dev/documentation/webdriver/getting_started/install_library/',
    architecture:['Language binding','WebDriver session','Browser driver','Browser'],
    concepts:'The language binding sends commands to the browser through WebDriver. Selenium Manager can resolve browser drivers during local setup. Use Grid for configured remote sessions.',
    locators:'Use stable IDs, CSS selectors or scoped XPath. Inspect uniqueness and select the current frame or window context before looking up an element.',
    methods:'Start a WebDriver session, navigate, locate WebElement objects and use explicit waits for state changes. Close the session even when an assertion fails.',
    ui:'Use native select controls, browser prompt handling, frame switching and window handles through the binding. Scope table row selectors to a business key.',
    sync:'Use a binding-specific explicit wait for the state you need. Avoid combining long implicit waits with explicit polling.',
    limitation:'Native browser or operating system dialogs outside WebDriver’s supported browser prompt handling may require a different test layer.',
    qa:['What is Selenium Manager used for?','It helps resolve compatible browser drivers and, when supported, browsers for local sessions.'],
    options:{
      java:{install:'pom.xml dependency: org.seleniumhq.selenium:selenium-java\nJUnit dependency: org.junit.jupiter:junit-jupiter',run:'mvn test',config:'Pin compatible dependency versions in pom.xml and configure a current Maven Surefire plugin for JUnit tests.',frameworks:['TestNG','JUnit','Cucumber BDD']},
      python:{install:'python -m pip install selenium pytest',run:'python -m pytest',config:'Activate the virtual environment and save the example as test_jarvis.py.',frameworks:['Pytest','Unittest','Behave']},
      csharp:{install:'dotnet new nunit\ndotnet add package Selenium.WebDriver',run:'dotnet test',config:'Keep the installed packages in the project file and add the example to the NUnit test project.',frameworks:['NUnit','MSTest','xUnit']},
      javascript:{install:'npm init -y\nnpm install --save-dev selenium-webdriver mocha',run:'npx mocha',config:'Save the CommonJS example as test/jarvis.cjs. The test gives startup and browser work its own timeout.',file:'test/jarvis.cjs',frameworks:['Mocha','Jest']},
      ruby:{install:'bundle init\nbundle add selenium-webdriver rspec',run:'bundle exec rspec',config:'Save the example under spec/ and commit the Gemfile and Gemfile.lock in your practice project.',frameworks:['RSpec','Minitest']},
      kotlin:{install:'build.gradle.kts: testImplementation("org.seleniumhq.selenium:selenium-java:<version>")\nbuild.gradle.kts: testImplementation("org.junit.jupiter:junit-jupiter:<version>")',run:'gradle test',config:'Replace the version placeholders with compatible versions. Configure the Kotlin JVM plugin and tasks.test { useJUnitPlatform() }.',frameworks:['JUnit','TestNG']}
    }},
  {id:'playwright',title:'Playwright',icon:'layers',defaultLanguage:'typescript',
    architecture:['Language API','Browser','Isolated BrowserContext','Page'],
    concepts:'Reuse a browser where appropriate and isolate each test in a fresh context. A page is a tab within the context.',
    locators:'Use accessible roles for user-facing actions or test IDs for an explicit automation contract. Prefer locator queries to saved element handles.',
    methods:'Browser creates a context, the context creates a page, and page locators perform actions. Library and assertion names follow the selected binding.',
    ui:'Use locators for form fields and choose the dedicated APIs for dialogs, frame locators, popups and file selection.',
    sync:'Actions perform relevant actionability checks. Use retrying assertions for delayed results, and register event waits before triggering popups or downloads.',
    limitation:'Use runner facilities from the selected ecosystem. JavaScript and TypeScript Playwright Test features do not carry over verbatim to other bindings.',
    qa:['What separates cookies and local storage between tests?','A fresh browser context creates an isolated browser session.'],
    options:{
      typescript:{...pwNode,file:'tests/jarvis.spec.ts'},
      javascript:{...pwNode,file:'tests/jarvis.spec.js'},
      python:{install:'python -m pip install pytest-playwright\npython -m playwright install',run:'python -m pytest',config:'Use the pytest-playwright plugin and its page fixture. Place the test in test_jarvis.py.',frameworks:['Pytest'],docs:'https://playwright.dev/python/docs/intro'},
      java:{install:'pom.xml dependency: com.microsoft.playwright:playwright\nJUnit dependency: org.junit.jupiter:junit-jupiter\nmvn exec:java "-Dexec.mainClass=com.microsoft.playwright.CLI" "-Dexec.args=install"',run:'mvn test',config:'Pin compatible Maven dependency versions and a JUnit-capable Surefire plugin. Use JUnit lifecycle or explicit context cleanup per test.',frameworks:['JUnit','TestNG'],docs:'https://playwright.dev/java/docs/intro'},
      csharp:{install:'dotnet new nunit\ndotnet add package Microsoft.Playwright.NUnit\ndotnet build\npwsh bin/Debug/<target-framework>/playwright.ps1 install',run:'dotnet test',config:'Replace <target-framework> with the build output folder for the chosen .NET target. The example uses the NUnit PageTest base class.',frameworks:['NUnit','MSTest','xUnit'],docs:'https://playwright.dev/dotnet/docs/intro'}
    }},
  {id:'cypress',title:'Cypress',icon:'check',defaultLanguage:'javascript',
    architecture:['Mocha test','Cypress command queue','Browser runner','Application'],
    concepts:'Cypress queues commands and yields a subject to later commands. Queries and assertions retry together under documented conditions.',
    locators:'Use cy.get with stable data attributes. Keep assertions close to the query and avoid anchoring selectors to changing presentation.',
    methods:'cy.get yields a chainable subject. Use .type(), .click() and .should() through the queue. A Cypress chain is not a native JavaScript promise.',
    ui:'Use .select() for native selects. Use the documented window:alert or window:confirm events to observe application dialogs. Use the Cypress multi-tab plugin or assert navigation intent for new tabs.',
    sync:'Prefer retryable queries and assertions or an alias-backed cy.wait for a known intercepted request. Avoid arbitrary time-based sleeps.',
    limitation:'Core Cypress commands do not switch window handles like Selenium. Its browser alert event observes application alerts, which Cypress handles automatically. Review the documented multi-tab plugin when you need an actual tab workflow.',
    qa:['Why not await cy.get as a normal Promise?','Cypress commands are queued and yield the subject through Cypress chaining.'],
    options:{
      javascript:{...cypressNode,file:'cypress/e2e/jarvis.cy.js'},
      typescript:{...cypressNode,install:cypressNode.install.replace('save-dev cypress','save-dev cypress typescript'),config:'Choose TypeScript when scaffolding. Check Cypress type declarations in the project’s Cypress tsconfig and use a .cy.ts spec.',
        file:'cypress/e2e/jarvis.cy.ts',docs:'https://docs.cypress.io/app/tooling/typescript-support'}
    }}
];

export const automationCourses=automationTools.flatMap(tool=>Object.entries(tool.options).map(([languageId,options])=>{
  const language=automationLanguages[languageId];
  return {tool,languageId,language,options,id:tool.id+'/'+languageId,href:automationPath+'/'+tool.id+'/'+languageId,
    title:tool.title+' Automation with '+language.title,
    priority:tool.defaultLanguage===languageId?1:
      ['selenium/python','playwright/javascript','cypress/typescript'].includes(tool.id+'/'+languageId)?2:3};
}));

export const getAutomationCourse=(tool,language)=>automationCourses.find(item=>item.tool.id===tool&&item.languageId===language);
export const automationLessonRoute=(course,scenario)=>course.href+'?section=practice&scenario='+scenario;
export const automationMethods={
  selenium:{
    java:'findElement(By) returns WebElement. Use sendKeys(CharSequence...), click() and getText().',
    python:'find_element(by, value) returns WebElement. Use send_keys(*value), click() and the text property.',
    csharp:'FindElement(By) returns IWebElement. Use SendKeys(string), Click() and the Text property.',
    javascript:'Await findElement(By), sendKeys, click and getText. getText() resolves to a string.',
    ruby:'find_element(id: value) returns an Element. Use send_keys, click and text.',
    kotlin:'The Java binding exposes findElement(By), sendKeys and click. Kotlin exposes getText() as the text property.'
  },
  playwright:{
    typescript:'page.getByTestId(testId: string) returns Locator. fill(value: string) and click() return Promise<void>.',
    javascript:'page.getByTestId(testId) returns a Locator. Await fill(value), click() and the expect assertion.',
    python:'The sync page.get_by_test_id(test_id) returns Locator. fill(value) and click() complete before the next Python statement.',
    java:'Page.getByTestId(String) returns Locator. Locator.fill(String) and click() are synchronous void methods.',
    csharp:'Page.GetByTestId(string) returns ILocator. Await FillAsync(string), ClickAsync() and ToHaveTextAsync().'
  },
  cypress:{
    javascript:'cy.get(selector) yields matches for the next command. Chain type(value), click() or should("have.text", expectation).',
    typescript:'cy.get(selector) returns a Cypress.Chainable. Type expected text as string and pass it to should("have.text", expected).'
  }
};
export const automationSyllabus={
  selenium:[
    ['WebDriver architecture','Browser drivers','Selenium Manager','Locators','XPath and CSS selectors','WebDriver and WebElement methods'],
    ['Dropdowns and web tables','Alerts, frames and multiple windows','Actions','Explicit waits','JavaScript execution','Screenshots and Shadow DOM'],
    ['Selenium Grid','Parallel session isolation','Framework integration','CI/CD artifacts']
  ],
  playwright:[
    ['Playwright architecture','Browser, browser context and page','Locators','Actions and assertions','Auto-waiting'],
    ['Dropdowns and dialogs','Frames and popups','File handling','Network interception','API testing'],
    ['Authentication state','Tracing and reporting','Parallel isolation','Language-appropriate runner integration']
  ],
  cypress:[
    ['Cypress architecture','Installation and configuration','Commands and selectors','Command chaining','Assertions and retry-ability'],
    ['Fixtures and hooks','Custom commands','Network interception','API requests','End-to-end testing'],
    ['Component testing','Reporting and screenshots','Multi-tab trade-offs','CI/CD integration']
  ]
};
