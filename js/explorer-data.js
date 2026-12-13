// id | display name | official website | official docs (a /path uses the website origin) | subject
export const explorerGroups=[
['editors','IDEs and Editors',`
intellij|IntelliJ IDEA|www.jetbrains.com/idea/|/help/idea/|JVM editing, debugging and refactoring
eclipse|Eclipse IDE|www.eclipse.org/ide/|help.eclipse.org/latest/|Java workspaces and plugins
vs-code|VS Code|code.visualstudio.com/|/docs|extensions, tasks and debugging
visual-studio|Visual Studio|visualstudio.microsoft.com/|learn.microsoft.com/en-us/visualstudio/|.NET and C++ project workflows
pycharm|PyCharm|www.jetbrains.com/pycharm/|/help/pycharm/|Python interpreters and testing
webstorm|WebStorm|www.jetbrains.com/webstorm/|/help/webstorm/|JavaScript and TypeScript projects
rider|Rider|www.jetbrains.com/rider/|/help/rider/|cross-platform .NET IDE
goland|GoLand|www.jetbrains.com/go/|/help/go/|Go modules and debugger
clion|CLion|www.jetbrains.com/clion/|/help/clion/|CMake and native debugging
netbeans|Apache NetBeans|netbeans.apache.org/|/kb/|Java IDE and Maven projects
android-studio|Android Studio|developer.android.com/studio|/studio/intro|Android emulator and Gradle workflows
xcode|Xcode|developer.apple.com/xcode/|/documentation/xcode|Apple development and simulators
cursor|Cursor|cursor.com/|/docs|AI-assisted source editing and code review
windsurf|Windsurf|windsurf.com/|docs.windsurf.com/windsurf/getting-started|AI editor and coding agent workflows
zed|Zed|zed.dev/|/docs/|collaborative source editing
neovim|Neovim|neovim.io/|/doc/user/|modal editing and Lua configuration
sublime-text|Sublime Text|www.sublimetext.com/|/docs/|text editing, snippets and projects
jupyterlab|JupyterLab|jupyterlab.readthedocs.io/en/stable/||interactive notebooks and kernels
codespaces|GitHub Codespaces|github.com/features/codespaces|docs.github.com/en/codespaces|cloud development containers`],
['languages','Programming Languages',`
java|Java|www.java.com/|dev.java/learn/|JVM applications, classes and testing
python|Python|www.python.org/|docs.python.org/3/|scripting, test automation and data processing
javascript|JavaScript|ecma-international.org/publications-and-standards/standards/ecma-262/|developer.mozilla.org/en-US/docs/Web/JavaScript|ECMAScript, browser events and asynchronous code
typescript|TypeScript|www.typescriptlang.org/|/docs/|typed JavaScript and compiler configuration
c|C|www.open-std.org/jtc1/sc22/wg14/||systems programming and memory management
cpp|C++|isocpp.org/|/get-started|native applications and RAII
csharp|C#|dotnet.microsoft.com/en-us/languages/csharp|learn.microsoft.com/en-us/dotnet/csharp/|.NET classes, async and unit tests
kotlin|Kotlin|kotlinlang.org/|/docs/home.html|JVM programming and Java interoperability
go|Go|go.dev/|/doc/|services, modules and goroutines
rust|Rust|www.rust-lang.org/|doc.rust-lang.org/book/|ownership and systems programming
ruby|Ruby|www.ruby-lang.org/|/en/documentation/|scripting and testing with gems
php|PHP|www.php.net/|/manual/en/|server-side scripting and forms
swift|Swift|www.swift.org/|/documentation/|typed application development
dart|Dart|dart.dev/|/guides|typed Dart applications and Flutter tooling
sql|SQL|www.iso.org/standard/76583.html|www.postgresql.org/docs/current/tutorial-sql.html|querying and validating relational data`],
['web','Web Development',`
html|HTML5|html.spec.whatwg.org/|developer.mozilla.org/en-US/docs/Web/HTML|semantic markup and forms
css|CSS3|www.w3.org/Style/CSS/|developer.mozilla.org/en-US/docs/Web/CSS|layout, styling and responsive design
react|React|react.dev/|/learn|components, props and state
angular|Angular|angular.dev/|/overview|typed web application framework
vue|Vue.js|vuejs.org/|/guide/introduction.html|reactive components and templates
nextjs|Next.js|nextjs.org/|/docs|React routing and rendering
node|Node.js|nodejs.org/|/en/learn|JavaScript runtime, modules and HTTP
express|Express|expressjs.com/|/en/guide/routing.html|routing and middleware on Node.js
spring-boot|Spring Boot|spring.io/projects/spring-boot|docs.spring.io/spring-boot/index.html|JVM web services and configuration
dotnet|.NET|dotnet.microsoft.com/|learn.microsoft.com/en-us/dotnet/|runtime, SDK and application tooling
django|Django|www.djangoproject.com/|docs.djangoproject.com/en/stable/|Python web apps and ORM
fastapi|FastAPI|fastapi.tiangolo.com/|/tutorial/|typed Python APIs and OpenAPI`],
['ai','AI and Coding Assistants',`
chatgpt|ChatGPT|chatgpt.com/|help.openai.com/en/collections/3742473-chatgpt|AI-assisted explanation and drafting
codex|OpenAI Codex|openai.com/codex/|developers.openai.com/codex/|agent-assisted coding and review
claude-code|Claude Code|www.anthropic.com/claude-code|code.claude.com/docs/en/overview|terminal-based coding assistance
copilot|GitHub Copilot|github.com/features/copilot|docs.github.com/en/copilot|coding suggestions and agent workflows
gemini|Gemini Code Assist|codeassist.google/|developers.google.com/gemini-code-assist/docs/overview|IDE coding assistance
antigravity|Google Antigravity|antigravity.google/|/docs/home/|agent-assisted development
cursor|Cursor
windsurf|Windsurf
cline|Cline|cline.bot/|docs.cline.bot/|agent-assisted IDE development
opencode|OpenCode|opencode.ai/|/docs/|terminal coding agent
junie|JetBrains Junie|www.jetbrains.com/junie/|/help/junie/|agent-driven IDE tasks
amazon-q|Amazon Q Developer|aws.amazon.com/q/developer/|docs.aws.amazon.com/amazonq/latest/qdeveloper-ug/what-is.html|coding assistance and AWS workflows
replit-agent|Replit Agent|replit.com/ai|docs.replit.com/replitai/agent|AI-assisted app prototyping`],
['automation','Automation Testing',`
selenium|Selenium|www.selenium.dev/|/documentation/|WebDriver, browser checks and locators
playwright|Playwright|playwright.dev/|/docs/intro|browser contexts, locators and UI automation
cypress|Cypress|www.cypress.io/|docs.cypress.io/|browser end-to-end and component testing
appium|Appium|appium.io/|/docs/en/latest/|mobile automation and driver capabilities
webdriverio|WebdriverIO|webdriver.io/|/docs/gettingstarted|JavaScript browser and mobile automation
robot-framework|Robot Framework|robotframework.org/|/robotframework/|keyword-driven acceptance testing
puppeteer|Puppeteer|pptr.dev/|/guides/what-is-puppeteer|browser scripting and page inspection
katalon|Katalon|katalon.com/|docs.katalon.com/|managed test authoring and execution
browserstack|BrowserStack|www.browserstack.com/|/docs/|browser and device testing service
sauce-labs|Sauce Labs|saucelabs.com/|docs.saucelabs.com/|cloud device and browser testing
testmu|TestMu AI|www.testmuai.com/|/support/docs/|cloud browser testing and quality engineering`],
['test-frameworks','Testing Frameworks',`
testng|TestNG|testng.org/|/documentation.html|Java test configuration and parallel suites
junit|JUnit|junit.org/|/junit5/docs/current/user-guide/|JVM tests, assertions and lifecycle
cucumber|Cucumber BDD|cucumber.io/|/docs/cucumber/|Gherkin examples and step definitions
pytest|Pytest|pytest.org/|docs.pytest.org/en/stable/|Python fixtures and parameterized tests
nunit|NUnit|nunit.org/|docs.nunit.org/|.NET test lifecycle and assertions
mstest|MSTest|learn.microsoft.com/en-us/dotnet/core/testing/unit-testing-mstest-intro||.NET test framework and runner
xunit|xUnit.net|xunit.net/|/docs/getting-started/v3/getting-started|.NET facts, theories and fixtures
mocha|Mocha|mochajs.org/|/running/cli/|JavaScript test suites and hooks
chai|Chai|www.chaijs.com/|/guide/|JavaScript assertions
jest|Jest|jestjs.io/|/docs/getting-started|JavaScript tests, mocks and snapshots
vitest|Vitest|vitest.dev/|/guide/|Vite-aware unit testing`],
['test-management','Manual Testing and Test Management',`
jira|Jira|www.atlassian.com/software/jira|support.atlassian.com/jira-software-cloud/|defect triage, backlog and issue tracking
testrail|TestRail|www.testrail.com/|support.testrail.com/|test cases, runs and traceability
zephyr|Zephyr|smartbear.com/test-management/zephyr/|support.smartbear.com/zephyr-scale-cloud/docs/en/|Jira test management
xray|Xray|www.getxray.app/|docs.getxray.app/|Jira test plans and results
qtest|qTest|www.tricentis.com/products/unified-test-management-qtest|docs.tricentis.com/qtest/|enterprise test management and reporting
azure-test-plans|Azure Test Plans|azure.microsoft.com/en-us/products/devops/test-plans|learn.microsoft.com/en-us/azure/devops/test/overview|test suites and manual execution`],
['api','API Testing',`
postman|Postman|www.postman.com/|learning.postman.com/|collections, mock APIs and request assertions
rest-assured|REST Assured|rest-assured.io/|github.com/rest-assured/rest-assured/wiki/Usage|Java HTTP and JSON assertions
soapui|SoapUI|www.soapui.org/|/docs/|SOAP and REST test projects
swagger|Swagger|swagger.io/|/docs/|OpenAPI contracts and tooling
bruno|Bruno|www.usebruno.com/|docs.usebruno.com/|file-based API collections
insomnia|Insomnia|insomnia.rest/|developer.konghq.com/insomnia/|HTTP clients and API collections
karate|Karate|www.karatelabs.io/|docs.karatelabs.io/|declarative API assertions
wiremock|WireMock|wiremock.org/|/docs/|HTTP stubs and mock dependencies`],
['performance','Performance Testing',`
jmeter|Apache JMeter|jmeter.apache.org/|/usermanual/|load plans and latency analysis
k6|k6|k6.io/|grafana.com/docs/k6/latest/|scripted performance thresholds
gatling|Gatling|gatling.io/|docs.gatling.io/|workload modeling and response-time reports
loadrunner|OpenText Professional Performance Engineering|www.opentext.com/products/professional-performance-engineering|admhelp.microfocus.com/lr/|LoadRunner scenarios and performance metrics
locust|Locust|locust.io/|docs.locust.io/en/stable/|Python workload scenarios`],
['security-tools','Security Testing',`
zap|ZAP|www.zaproxy.org/|/docs/|defensive web security review and local analysis
burp|Burp Suite|portswigger.net/burp|/burp/documentation|authorized security analysis and reporting
sonarqube|SonarQube|www.sonarsource.com/products/sonarqube/|docs.sonarsource.com/sonarqube-server/|static code quality and security checks
snyk|Snyk|snyk.io/|docs.snyk.io/|dependency risk and remediation
trivy|Trivy|trivy.dev/|/docs/latest/getting-started/installation/|container and dependency scanning`],
['version-control','Version Control',`
git|Git|git-scm.com/|/docs|commits, branches and merging
github|GitHub|github.com/|docs.github.com/|repository collaboration and pull requests
gitlab|GitLab|about.gitlab.com/|docs.gitlab.com/|repository collaboration and merge requests
bitbucket|Bitbucket|bitbucket.org/|support.atlassian.com/bitbucket-cloud/|Git repositories and pull requests
azure-repos|Azure Repos|azure.microsoft.com/en-us/products/devops/repos|learn.microsoft.com/en-us/azure/devops/repos/|repositories and branch policies`],
['cicd','CI/CD',`
jenkins|Jenkins|www.jenkins.io/|/doc/|pipeline automation and build artifacts
github-actions|GitHub Actions|github.com/features/actions|docs.github.com/en/actions|workflow jobs, actions and CI runners
gitlab-ci|GitLab CI/CD|about.gitlab.com/solutions/continuous-integration/|docs.gitlab.com/ci/|pipeline stages, jobs and runners
azure-pipelines|Azure Pipelines|azure.microsoft.com/en-us/products/devops/pipelines|learn.microsoft.com/en-us/azure/devops/pipelines/|YAML pipelines and release workflows
circleci|CircleCI|circleci.com/|/docs/|pipeline jobs and reusable executors
argocd|Argo CD|argo-cd.readthedocs.io/en/stable/||declarative Kubernetes delivery
tekton|Tekton|tekton.dev/|/docs/|Kubernetes-native pipeline tasks`],
['packages','Build and Package Management',`
maven|Apache Maven|maven.apache.org/|/guides/|POM, dependencies and build lifecycle
gradle|Gradle|gradle.org/|docs.gradle.org/current/userguide/userguide.html|build tasks and dependency management
npm|npm|www.npmjs.com/|docs.npmjs.com/|Node package manifests and lockfiles
pnpm|pnpm|pnpm.io/|/installation|workspace dependencies and content-addressable storage
yarn|Yarn|yarnpkg.com/|/getting-started|JavaScript workspaces and dependency resolution
pip|pip|pip.pypa.io/en/stable/||Python package installation and requirements
uv|uv|docs.astral.sh/uv/||Python dependency and environment management
nuget|NuGet|www.nuget.org/|learn.microsoft.com/en-us/nuget/|.NET package references and feeds
vite|Vite|vite.dev/|/guide/|frontend dev server and builds`],
['cloud','Cloud Computing',`
aws|AWS|aws.amazon.com/|docs.aws.amazon.com/|cloud identity, compute and storage
azure|Microsoft Azure|azure.microsoft.com/|learn.microsoft.com/en-us/azure/|cloud resources and identity
gcp|Google Cloud|cloud.google.com/|docs.cloud.google.com/|cloud projects, compute and storage
oracle-cloud|Oracle Cloud|www.oracle.com/cloud/|docs.oracle.com/en-us/iaas/Content/home.htm|OCI tenancy and resources
cloudflare|Cloudflare|www.cloudflare.com/|developers.cloudflare.com/|DNS, CDN and edge computing`],
['containers','Containers and Orchestration',`
docker|Docker|www.docker.com/|docs.docker.com/|images, containers and Compose
kubernetes|Kubernetes|kubernetes.io/|/docs/home/|workloads, services and orchestration
podman|Podman|podman.io/|docs.podman.io/en/latest/|daemonless containers and pods
helm|Helm|helm.sh/|/docs/|Kubernetes charts and releases
openshift|OpenShift|www.redhat.com/en/technologies/cloud-computing/openshift|docs.redhat.com/en/documentation/openshift_container_platform/|enterprise Kubernetes platform`],
['infrastructure','Infrastructure and DevOps',`
terraform|Terraform|www.hashicorp.com/en/products/terraform|developer.hashicorp.com/terraform/docs|infrastructure plans, providers and state
opentofu|OpenTofu|opentofu.org/|/docs/|open infrastructure as code
ansible|Ansible|www.ansible.com/|docs.ansible.com/|inventory and configuration playbooks
pulumi|Pulumi|www.pulumi.com/|/docs/|infrastructure as code in programming languages
vagrant|Vagrant|developer.hashicorp.com/vagrant|/vagrant/docs|repeatable local machine environments`],
['databases','Databases',`
mysql|MySQL|www.mysql.com/|dev.mysql.com/doc/|relational schemas, queries and transactions
postgresql|PostgreSQL|www.postgresql.org/|/docs/|relational modeling, SQL and transactions
oracle|Oracle Database|www.oracle.com/database/|docs.oracle.com/en/database/|relational queries and database administration
sql-server|Microsoft SQL Server|www.microsoft.com/en-us/sql-server|learn.microsoft.com/en-us/sql/sql-server/|T-SQL and database testing
mongodb|MongoDB|www.mongodb.com/|/docs/|document queries and aggregation
sqlite|SQLite|sqlite.org/|/docs.html|embedded relational databases
redis|Redis|redis.io/|/docs/latest/|in-memory keys, cache and expiration
cassandra|Apache Cassandra|cassandra.apache.org/|/doc/latest/|distributed wide-column data modeling`],
['database-tools','Database Administration Tools',`
mysql-workbench|MySQL Workbench|www.mysql.com/products/workbench/|dev.mysql.com/doc/workbench/en/|visual MySQL schema and query tooling
dbeaver|DBeaver|dbeaver.io/|dbeaver.com/docs/dbeaver/|multi-engine database connections and queries
pgadmin|pgAdmin|www.pgadmin.org/|/docs/|PostgreSQL query and administration UI
datagrip|DataGrip|www.jetbrains.com/datagrip/|/help/datagrip/|SQL editor and database introspection
ssms|SQL Server Management Studio|learn.microsoft.com/en-us/ssms/||SQL Server administration and query editor
mongodb-compass|MongoDB Compass|www.mongodb.com/products/tools/compass|/docs/compass/|document inspection and aggregation UI`],
['data','Data Engineering and ETL',`
informatica|Informatica|www.informatica.com/|docs.informatica.com/|data integration mappings and pipelines
airflow|Apache Airflow|airflow.apache.org/|/docs/|workflow DAGs, tasks and scheduling
spark|Apache Spark|spark.apache.org/|/docs/latest/|distributed data processing and SQL
kafka|Apache Kafka|kafka.apache.org/|/documentation/|event streams, topics and offsets
snowflake|Snowflake|www.snowflake.com/|docs.snowflake.com/en/|cloud warehouse and data validation
databricks|Databricks|www.databricks.com/|docs.databricks.com/|lakehouse workloads and data pipelines
dbt|dbt|www.getdbt.com/|docs.getdbt.com/|SQL transformations, models and data tests
nifi|Apache NiFi|nifi.apache.org/|/documentation/|dataflow routing and processors
airbyte|Airbyte|airbyte.com/|docs.airbyte.com/|source connectors and replication
fivetran|Fivetran|www.fivetran.com/|/docs|managed data replication and connectors`],
['observability','Monitoring and Observability',`
grafana|Grafana|grafana.com/oss/grafana/|/docs/grafana/latest/|dashboards, queries and alerts
prometheus|Prometheus|prometheus.io/|/docs/introduction/overview/|metrics collection and PromQL
opentelemetry|OpenTelemetry|opentelemetry.io/|/docs/|telemetry traces, metrics and logs
datadog|Datadog|www.datadoghq.com/|docs.datadoghq.com/|observability and application monitoring
splunk|Splunk|www.splunk.com/|help.splunk.com/|log search and operational analytics
elk|Elastic Stack|www.elastic.co/elastic-stack|/docs/|Elasticsearch, Logstash and Kibana
loki|Grafana Loki|grafana.com/oss/loki/|/docs/loki/latest/|label-based log aggregation
jaeger|Jaeger|www.jaegertracing.io/|/docs/latest/|distributed trace analysis
dynatrace|Dynatrace|www.dynatrace.com/|docs.dynatrace.com/|application monitoring and telemetry
new-relic|New Relic|newrelic.com/|docs.newrelic.com/|application telemetry and queries
cloudwatch|Amazon CloudWatch|aws.amazon.com/cloudwatch/|docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/WhatIsCloudWatch.html|AWS metrics, logs and alarms`],
['servers','Servers and Hosting',`
apache|Apache HTTP Server|httpd.apache.org/|/docs/|HTTP hosting and virtual hosts
tomcat|Apache Tomcat|tomcat.apache.org/|/findhelp.html|Java Servlet container and deployment
nginx|NGINX|nginx.org/|/en/docs/|web hosting and reverse proxies
iis|IIS|www.iis.net/|learn.microsoft.com/en-us/iis/|Windows web hosting and configuration
wildfly|WildFly|www.wildfly.org/|docs.wildfly.org/|Jakarta EE application server
jetty|Eclipse Jetty|jetty.org/|/docs/|Java HTTP server and Servlet container
github-pages|GitHub Pages|pages.github.com/|docs.github.com/en/pages|static hosting from a GitHub repository
vercel|Vercel|vercel.com/|/docs|frontend deployment and previews
netlify|Netlify|www.netlify.com/|docs.netlify.com/|static deployment and preview environments`],
['artifacts','Artifact Management',`
nexus|Nexus Repository|www.sonatype.com/products/sonatype-nexus-repository|help.sonatype.com/en/sonatype-nexus-repository.html|artifact feeds and repository proxies
artifactory|JFrog Artifactory|jfrog.com/artifactory/|/help/r/jfrog-artifactory-documentation|binary repositories and publishing
docker-hub|Docker Hub|hub.docker.com/|docs.docker.com/docker-hub/|container image registry
github-packages|GitHub Packages|github.com/features/packages|docs.github.com/en/packages|package registry and access control
harbor|Harbor|goharbor.io/|/docs/|OCI registry and artifact policies`],
['reports','Reporting Tools',`
extent|Extent Reports|github.com/extent-framework/extentreports-java|github.com/extent-framework/extentreports-java#extentreports-5|HTML reports for automated test runs
allure|Allure Report|allurereport.org/|/docs/|test reports, steps and attachments
reportportal|ReportPortal|reportportal.io/|/docs/|centralized execution reports and triage`],
['os','Operating Systems and Terminals',`
windows|Windows|www.microsoft.com/windows/|learn.microsoft.com/en-us/windows/|Windows environments and tooling
linux|Linux|www.kernel.org/|docs.kernel.org/|Linux systems and process behavior
ubuntu|Ubuntu|ubuntu.com/|documentation.ubuntu.com/|Linux distribution and package administration
macos|macOS|www.apple.com/macos/|support.apple.com/macos|Mac system and developer workflows
wsl|WSL|learn.microsoft.com/en-us/windows/wsl/||Linux environments on Windows
powershell|PowerShell|learn.microsoft.com/en-us/powershell/||object pipelines and shell automation
bash|Bash|www.gnu.org/software/bash/|/software/bash/manual/|shell commands, pipelines and scripts
windows-terminal|Windows Terminal|learn.microsoft.com/en-us/windows/terminal/||terminal profiles and panes
warp|Warp|www.warp.dev/|docs.warp.dev/|terminal workflows and shell productivity`],
['project','Project Management',`
jira|Jira
confluence|Confluence|www.atlassian.com/software/confluence|support.atlassian.com/confluence-cloud/|team knowledge and documentation
trello|Trello|trello.com/|support.atlassian.com/trello/|Kanban and collaborative task boards
azure-boards|Azure Boards|azure.microsoft.com/en-us/products/devops/boards|learn.microsoft.com/en-us/azure/devops/boards/|backlogs, work items and sprints
notion|Notion|www.notion.so/|www.notion.com/help|team documents and project databases
linear|Linear|linear.app/|/docs|issue tracking and planning cycles`],
['design','UI/UX and Design',`
figma|Figma|www.figma.com/|help.figma.com/|interface design and prototypes
canva|Canva|www.canva.com/|/help/|visual composition and presentation design
penpot|Penpot|penpot.app/|help.penpot.app/|design systems and open prototyping`],
['documentation','Architecture and Documentation',`
mermaid|Mermaid|mermaid.js.org/|/intro/|text-based diagrams and flows
plantuml|PlantUML|plantuml.com/|/starting|UML diagrams from text
drawio|draw.io|www.drawio.com/|/doc/|visual architecture and process diagrams
markdown|Markdown|daringfireball.net/projects/markdown/|spec.commonmark.org/|plain-text document formatting
swagger-ui|Swagger UI|swagger.io/tools/swagger-ui/|/docs/open-source-tools/swagger-ui/usage/installation/|interactive OpenAPI rendering`]
];
