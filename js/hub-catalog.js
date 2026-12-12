// Each entry has an explicit, permanent URL slug. "Lab" links to an existing exercise.
const definitions = [
  ['programming','Programming Languages','Write, read and debug software across common languages.','code',
    'java:Java|python:Python|javascript:JavaScript|typescript:TypeScript|c:C|cpp:C++|csharp:C#|html:HTML|css:CSS'],
  ['testing','Software Testing','Learn how teams design tests, automate checks and report defects.','check',
    'manual-testing:Manual Testing|selenium:Selenium|playwright:Playwright|cypress:Cypress|appium:Appium|api-testing:API Testing|jmeter:JMeter|database-testing:Database Testing|automation-practice-lab:Automation Practice Lab'],
  ['frameworks','Frameworks','Organize application and test code into maintainable frameworks.','layers',
    'testng:TestNG|junit:JUnit|cucumber:Cucumber BDD|pom:Page Object Model (POM)|page-factory:Page Factory|data-driven:Data Driven|keyword-driven:Keyword Driven|hybrid:Hybrid Framework|rest-assured:REST Assured|playwright-test:Playwright Test|spring-boot:Spring Boot'],
  ['version-control','Version Control','Track changes, collaborate on branches and resolve merge conflicts.','branch',
    'git:Git|github:GitHub|gitlab:GitLab|bitbucket:Bitbucket|branching:Branching|merging:Merging|conflicts:Conflict Resolution'],
  ['ci-cd','CI/CD','Build, test, release and deploy software using repeatable pipelines.','pipeline',
    'jenkins:Jenkins|github-actions:GitHub Actions|gitlab-ci:GitLab CI/CD|azure-pipelines:Azure DevOps Pipelines|build:Build|deployment:Deployment|releases:Release Management'],
  ['cloud','Cloud Computing','Explore cloud infrastructure, identity, storage and networks.','cloud',
    'aws:AWS|azure:Azure|gcp:GCP|iam:IAM|ec2:EC2|s3:S3|networking:Networking|cloud-deployment:Cloud Deployment'],
  ['database','Database','Query, model and connect to relational and non-relational data stores.','database',
    'sql:SQL|mysql:MySQL|postgresql:PostgreSQL|oracle:Oracle|sql-server:SQL Server|mongodb:MongoDB|redis:Redis|jdbc:JDBC|hibernate:Hibernate'],
  ['observability','Monitoring & Observability','Investigate system behavior with logs, metrics, traces and dashboards.','activity',
    'grafana:Grafana|prometheus:Prometheus|elk:ELK Stack|splunk:Splunk|datadog:Datadog|opentelemetry:OpenTelemetry|cloudwatch:CloudWatch|logs:Logs|metrics:Metrics|traces:Traces'],
  ['servers','Servers','Understand HTTP services, ports, proxies and certificate basics.','server',
    'apache:Apache HTTP Server|tomcat:Tomcat|nginx:Nginx|iis:IIS|node:Node.js Runtime and HTTP Servers|http:HTTP|https:HTTPS|ports:Ports|tls:SSL/TLS'],
  ['devops','Containers & DevOps','Package workloads, provision infrastructure and organize delivery tools.','box',
    'docker:Docker|kubernetes:Kubernetes|helm:Helm|terraform:Terraform|ansible:Ansible|sonarqube:SonarQube|nexus:Nexus|artifactory:Artifactory|selenium-grid:Selenium Grid'],
  ['web-services','API & Web Services','Read API contracts, exchange structured data and work with mock services.','network',
    'rest:REST|soap:SOAP|postman:Postman|swagger:Swagger|json:JSON|xml:XML|graphql:GraphQL|authentication:Authentication|mocking:API Mocking'],
  ['operating-systems','Operating Systems','Navigate files, use shells and automate routine system tasks.','terminal',
    'windows:Windows|linux:Linux|ubuntu:Ubuntu|macos:macOS|wsl:WSL|powershell:PowerShell|bash:Bash|shell:Shell Scripting'],
  ['security','Security Testing','Study defensive verification of access, validation and session requirements.','shield',
    'owasp:OWASP|authentication-testing:Authentication Testing|authorization-testing:Authorization Testing|input-validation:Input Validation|session-management:Session Management|local-practice:Authorized Local Security Practice'],
  ['developer-tools','AI & Developer Tools','Explore AI assistants, editors, build tools and test workflows.','tools',
    'chatgpt:ChatGPT|codex:Codex|copilot:GitHub Copilot|gemini:Gemini|prompt-engineering:Prompt Engineering|ai-testing:AI Testing|intellij:IntelliJ IDEA|eclipse:Eclipse|vs-code:VS Code|maven:Maven|gradle:Gradle|npm:npm'],
  ['project-management','Project Management','Plan delivery, collaborate in sprints and track defects.','list',
    'sdlc:SDLC|stlc:STLC|agile:Agile|scrum:Scrum|kanban:Kanban|jira:Jira|confluence:Confluence|defects:Defect Lifecycle|sprints:Sprint Management'],
  ['real-time-projects','Real-Time Projects','Connect concepts to realistic business workflows and practice projects.','briefcase',
    'commerce:E-Commerce|banking:Banking|hospital:Hospital|hrms:HRMS|students:Student Management|flight:Flight Booking|api-automation:API Automation|enterprise:Enterprise Automation Framework'],
  ['interviews','Interview Preparation','Practice technical explanations, scenario questions and coding assessments.','chat',
    'technology:Technology-Wise Interview Questions|scenarios:Scenario-Based Questions|coding:Coding Assessments|mock-interviews:Mock Interviews'],
  ['resources','Learning Resources','Find study notes, learning roadmaps and independent practice material.','book',
    'notes:Notes|cheat-sheets:Cheat Sheets|downloads:Downloadable Study Materials|commands:Commands|roadmaps:Learning Roadmaps|assignments:Assignments|memory-tricks:Memory Tricks']
];

const practice = {
  'api-testing':'api', 'database-testing':'tables', 'manual-testing':'bugs',
  'mocking':'api', 'commerce':'projects', 'banking':'projects', 'hospital':'projects',
  'hrms':'projects', 'students':'projects', 'flight':'projects', 'api-automation':'api'
};

export const hubCatalog = definitions.map(([id,title,description,icon,list]) => ({
  id,title,description,icon,
  technologies:list.split('|').map(entry => {
    const [slug,name] = entry.split(':');
    return { id:slug, title:name, practice:practice[slug], href:learnRoute(id,slug) };
  })
}));

export function learnRoute(category, technology, topic) {
  return '#learn/' + category + '/' + technology + (topic ? '/' + topic : '');
}

export const categoryRoute = category => '#category/' + category;
export const difficulties = ['Beginner','Intermediate','Advanced'];
