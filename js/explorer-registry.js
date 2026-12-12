import {explorerGroups} from './explorer-data.js';
import {hubCatalog} from './hub-catalog.js';
import {testingModules} from './testing-catalog.js';
import {automationCourses} from './automation-catalog.js';

export const explorerCategories=new Map(explorerGroups.map(([id,name])=>[id,name]));
const dateAdded='2026-12-12';
const siteCourses=new Map(hubCatalog.flatMap(group=>group.technologies.map(tech=>[tech.id,tech.href])));
const specialRoutes={
  selenium:'#testing/automation/tool/selenium/java',playwright:'#testing/automation/tool/playwright/typescript',
  cypress:'#testing/automation/tool/cypress/javascript',appium:'#testing/automation/appium',
  jira:'#testing/manual/jira-defects',postman:'#testing/api/postman','rest-assured':'#testing/api/rest-assured',
  soapui:'#testing/api/soap',sql:'#testing/database/sql',jmeter:'#testing/performance/jmeter',
  airflow:'#testing/etl/airflow',informatica:'#testing/etl/informatica',dbt:'#testing/etl/dbt',
  zap:'#testing/security/zap',burp:'#testing/security/burp',
  'github-actions':'#learn/ci-cd/github-actions',
  powershell:'#learn/operating-systems/powershell'
};
const aliases={
  intellij:['IntelliJ','IDEA'],'vs-code':['Visual Studio Code','VSCode'],cpp:['C plus plus'],csharp:['C sharp'],
  css:['CSS','Cascading Style Sheets'],html:['HTML','HyperText Markup Language'],javascript:['JS','ECMAScript'],
  typescript:['TS'],java:['JDK','JVM'],go:['Golang'],node:['NodeJS'],
  gcp:['GCP','Google Cloud Platform'],azure:['Azure'],aws:['Amazon Web Services'],oracle:['Oracle DB'],
  'sql-server':['MSSQL','SQL Server'],postgresql:['Postgres'],elk:['ELK Stack','Elasticsearch','Kibana','Logstash'],
  testmu:['LambdaTest','Lambda Test'],loadrunner:['LoadRunner','LoadRunner Professional'],
  'rest-assured':['RestAssured'],zap:['OWASP ZAP','Zed Attack Proxy'],dotnet:['dotnet','.NET Core'],
  ssms:['SSMS'],airflow:['Airflow'],kafka:['Kafka'],spark:['Spark'],netbeans:['NetBeans'],
  tomcat:['Tomcat'],apache:['Apache','httpd'],jmeter:['JMeter'],extent:['ExtentReports'],
  'azure-pipelines':['Azure DevOps Pipelines'],'github-actions':['Actions'],codespaces:['Codespaces'],
  antigravity:['Antigravity'],copilot:['Copilot'],chatgpt:['OpenAI ChatGPT'],codex:['Codex'],
  gemini:['Gemini'],claude:['Claude'],mysql:['My SQL'],drawio:['diagrams.net'],
  linux:['Linux kernel'],wsl:['Windows Subsystem for Linux'],xunit:['xUnit'],nginx:['nginx']
};
// Classifications have an explicit upstream source. Unknown entries stay unclassified.
const classifications={
  git:['Open source','https://git-scm.com/about/free-and-open-source'],
  python:['Open source','https://docs.python.org/3/license.html'],
  rust:['Open source','https://www.rust-lang.org/policies/licenses'],
  ruby:['Open source','https://www.ruby-lang.org/en/about/license.txt'],
  kotlin:['Open source','https://kotlinlang.org/docs/faq.html'],
  node:['Open source','https://github.com/nodejs/node/blob/main/LICENSE'],
  react:['Open source','https://github.com/facebook/react/blob/main/LICENSE'],
  vite:['Open source','https://github.com/vitejs/vite/blob/main/LICENSE'],
  selenium:['Open source','https://github.com/SeleniumHQ/selenium/blob/trunk/LICENSE'],
  playwright:['Open source','https://github.com/microsoft/playwright/blob/main/LICENSE'],
  cypress:['Open source','https://github.com/cypress-io/cypress/blob/develop/LICENSE'],
  trivy:['Open source','https://github.com/aquasecurity/trivy/blob/main/LICENSE'],
  sqlite:['Open source','https://sqlite.org/copyright.html'],
  kubernetes:['Open source','https://github.com/kubernetes/kubernetes/blob/master/LICENSE'],
  postgresql:['Open source','https://www.postgresql.org/about/licence/'],
  bash:['Open source','https://www.gnu.org/software/bash/'],
  gitlab:['Mixed license','https://docs.gitlab.com/development/licensing/'],
  'gitlab-ci':['Mixed license','https://docs.gitlab.com/development/licensing/'],
  github:['Free tier','https://github.com/pricing'],
  'github-actions':['Free tier','https://docs.github.com/en/billing/concepts/product-billing/github-actions'],
  cloudflare:['Free tier','https://www.cloudflare.com/plans/free/'],
  postman:['Free tier','https://www.postman.com/pricing/'],
  testrail:['Commercial','https://www.testrail.com/pricing/'],
  loadrunner:['Commercial','https://www.opentext.com/en/media/documentation/additional-license-authorizations-for-performance-engineering-software-products-documentation-en.pdf'],
  'sauce-labs':['Commercial','https://saucelabs.com/pricing']
};
const downloads={
  java:'https://adoptium.net/temurin/releases/',python:'https://www.python.org/downloads/',
  'vs-code':'https://code.visualstudio.com/Download', 'visual-studio':'https://visualstudio.microsoft.com/downloads/',
  intellij:'https://www.jetbrains.com/idea/download/',pycharm:'https://www.jetbrains.com/pycharm/download/',
  eclipse:'https://www.eclipse.org/downloads/',node:'https://nodejs.org/en/download',
  git:'https://git-scm.com/downloads',go:'https://go.dev/dl/',rust:'https://www.rust-lang.org/tools/install',
  maven:'https://maven.apache.org/download.cgi',gradle:'https://gradle.org/releases/',
  selenium:'https://www.selenium.dev/downloads/',playwright:'https://playwright.dev/docs/intro#installation',
  cypress:'https://docs.cypress.io/app/get-started/install-cypress',
  postman:'https://www.postman.com/downloads/',jenkins:'https://www.jenkins.io/download/',
  docker:'https://docs.docker.com/get-docker/',mysql:'https://dev.mysql.com/downloads/mysql/',
  postgresql:'https://www.postgresql.org/download/',sqlite:'https://sqlite.org/download.html',
  grafana:'https://grafana.com/grafana/download',dotnet:'https://dotnet.microsoft.com/en-us/download',
  jmeter:'https://jmeter.apache.org/download_jmeter.cgi'
};
const maturity={
  testmu:{label:'Renamed from LambdaTest',source:'https://www.testmuai.com/blog/message-from-ceo/'},
  loadrunner:{label:'Formerly LoadRunner Professional',source:'https://admhelp.microfocus.com/lr/'},
  extent:{label:'Legacy · sunset announced',source:'https://github.com/extent-framework/extentreports-java'},
  antigravity:{label:'AI-assisted development · newer offering',source:'https://antigravity.google/docs/faq/'},
  junie:{label:'AI-assisted development',source:'https://www.jetbrains.com/junie/'},
  selenium:{label:'Established browser testing · releases published',source:'https://www.selenium.dev/downloads/'},
  postgresql:{label:'Established database · releases published',source:'https://www.postgresql.org/support/versioning/'},
  python:{label:'Established language · release status published',source:'https://devguide.python.org/versions/'},
  playwright:{label:'Browser testing · releases published',source:'https://playwright.dev/docs/release-notes'},
  cypress:{label:'Browser testing · changelog published',source:'https://docs.cypress.io/app/references/changelog'}
};
const ranks=['languages','editors','web','version-control','packages','test-management','test-frameworks','automation',
  'api','databases','database-tools','os','servers','cicd','containers','cloud','infrastructure','security-tools',
  'data','observability','performance','artifacts','reports','project','documentation','design','ai'];
const built=new Map();
for(const [category,,rows] of explorerGroups){
  for(const row of rows.trim().split('\n')){
    const [id,name,host,docs,skill]=row.split('|');
    if(built.has(id)){
      if(host)throw new Error('Duplicate technology definition: '+id);
      built.get(id).tags.push(category);
      continue;
    }
    const website='https://'+host;
    const docsUrl=docs?(docs.startsWith('/')?new URL(docs,website).href:'https://'+docs):website;
    const canonical=specialRoutes[id]??siteCourses.get(id);
    const path=canonical??'#explorer/tool/'+id;
    const course=testingModules.flatMap(group=>group.courses).find(item=>item.href===canonical);
    const bindings=automationCourses.filter(item=>item.tool.id===id).map(item=>item.language.title);
    built.set(id,{id,name,category,tags:[category],skill,aliases:aliases[id]??[],website,docs:docsUrl,
      download:downloads[id]??null,href:path,reused:Boolean(canonical),languages:bindings,
      status:bindings.length||id==='javascript'||course?.published.length?'Published lessons':'Coming Soon',
      license:classifications[id]?.[0]??null,licenseSource:classifications[id]?.[1]??null,
      lifecycle:maturity[id]??null,added:dateAdded,order:ranks.indexOf(category),
      logo:null,verification:null,release:null});
  }
}
export const explorerEntries=[...built.values()];
export const explorerById=built;
export const explorerByRoute=new Map(explorerEntries.map(item=>[item.href,item]));
export const explorerSearchItems=explorerEntries.map(item=>({
  type:'Explorer technology',title:item.name,description:explorerCategories.get(item.category),
  href:item.href,keywords:[item.skill,...item.aliases,...item.tags.map(tag=>explorerCategories.get(tag))].join(' ')
}));
export const searchText=item=>[item.name,item.skill,...item.aliases,...item.tags.map(tag=>explorerCategories.get(tag))].join(' ').toLowerCase();

let evidence;
export function loadExplorerEvidence(){
  if(!evidence){
    const read=name=>fetch(new URL('../data/'+name,import.meta.url)).then(r=>r.ok?r.json():null).catch(()=>null);
    evidence=Promise.all([read('logo-sources.json'),read('explorer-link-audit.json'),read('explorer-release-audit.json')]).then(([logos,audit,releases])=>{
      for(const entry of explorerEntries){
        entry.logo=logos?.[entry.id]??null;
        const check=audit?.records[entry.id];
        if(check)entry.verification={...check,date:audit.date};
        const release=releases?.records[entry.id];
        if(release)entry.release={...release,verifiedAt:releases.date};
      }
    });
  }
  return evidence;
}
