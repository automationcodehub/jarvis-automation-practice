import {testingSyllabuses} from './testing-syllabus.js';
import {getTestingLesson} from './testing-content.js';
import {modules as practiceModules} from './catalog.js';

export const testingRoute = (...parts) => '#testing/'+parts.join('/');
const levels=['Beginner','Intermediate','Advanced'];
const slug=title=>title.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');

const moduleGuides={
  manual:{prerequisites:'Read a short software requirement and distinguish input from expected output.',setup:'Use this browser and a text editor or spreadsheet. For Jira activities, use a training workspace with fictional issues if your team has one.',comparison:'Exploration helps discover behavior. Scripted cases make agreed checks repeatable.',tradeoffs:'Manual checks support judgment and usability review. Repetition can be slow and may vary between testers.'},
  automation:{prerequisites:'Read basic HTML and understand the language named in the course. Start the local Jarvis preview for browser exercises.',setup:'Use the course language runtime and an approved local project. Install the named runner and use the local lab routes as the practice target.',comparison:'Automation repeats stable checks efficiently. Manual exploration complements it when requirements or workflows are changing.',tradeoffs:'Automation provides repeatable feedback but requires fixtures, browser maintenance and clear assertions.'},
  api:{prerequisites:'Read basic JSON and distinguish a client from a service.',setup:'Use browser-only mock exercises here. For a real HTTP client, configure a separately running or explicitly authorized training backend and fictional records.',comparison:'API checks validate service contracts directly. Browser checks additionally verify what the user sees.',tradeoffs:'Contract tests are focused and repeatable. They cannot establish whether the UI renders the same data correctly.'},
  database:{prerequisites:'Understand tables, rows, columns and test fixture keys.',setup:'The browser exercises use sample rows. To execute SQL, use a disposable local engine or an approved training database with read-only access for verification.',comparison:'Database assertions verify stored state. UI assertions verify what the application displays.',tradeoffs:'Direct queries expose integrity issues but depend on schema knowledge and good fixture isolation.'},
  etl:{prerequisites:'Read tables and recognize a business key and an expected transformation.',setup:'Use the editable source and target fixtures in this hub. For vendor tooling, use a dedicated training workspace with disposable, fictional datasets.',comparison:'ETL transforms before the target load. ELT loads into the target environment before transformation.',tradeoffs:'Data checks can reveal errors hidden by row counts, but require reliable mappings and comparable data snapshots.'},
  performance:{prerequisites:'Read a table of timings and understand basic ratios.',setup:'Use the recorded fixture samples in the browser. Use an isolated local or explicitly authorized test environment for actual load.',comparison:'A baseline checks a known workload. Stress and spike tests examine behavior beyond it or during sudden changes.',tradeoffs:'Controlled measurements guide decisions but can mislead when the workload or environment differs from the intended use.'},
  security:{prerequisites:'Understand normal application behavior and the difference between identity and permissions.',setup:'Use the fictional policy matrix and pre-recorded examples. Any live assessment belongs in an expressly authorized local environment with documented scope.',comparison:'A policy review checks expected controls. An approved verification exercise compares implementations with that policy.',tradeoffs:'Defensive checks support remediation and regression confidence. Findings need scope, context and reliable evidence.'}
};

const toolGuides={
  'selenium-java':{setup:'Install a supported JDK, Maven and a browser. Add org.seleniumhq.selenium:selenium-java to your local project and use a test runner such as JUnit. Check the Selenium documentation for supported versions.',reference:['Selenium WebDriver setup','https://www.selenium.dev/documentation/webdriver/getting_started/']},
  'playwright-typescript':{setup:'Install a supported Node.js version. In a separate local practice folder, run npm init playwright@latest and choose TypeScript. Point your tests at the local Jarvis preview.',reference:['Playwright installation','https://playwright.dev/docs/intro']},
  postman:{setup:'Open Postman in your training workspace, create a collection and set a base URL for your authorized HTTP fixture service. Use the in-browser mock separately for local response practice.',reference:['Postman post-response tests','https://learning.postman.com/docs/tests-and-scripts/write-scripts/test-scripts/']},
  sql:{reference:['SQLite SELECT reference','https://www.sqlite.org/lang_select.html']}
};

export const testingModules=testingSyllabuses.map(([id,title,description,icon,rows])=>{
  const guide=moduleGuides[id];
  const courses=rows.map(([courseId,courseTitle,...groups])=>{
    const href=testingRoute(id,courseId);
    const lab=courseId==='automation-practice-lab';
    const practice=lab?'#lab':groups[3];
    const units=lab?levels.map((level,index)=>({
      level,topics:practiceModules.slice([0,4,8][index],[4,8,11][index]).map(module=>({
        id:module.id,title:module.title,level,href:'#'+module.id,practice:true
      }))
    })):levels.map((level,index)=>({
      level,topics:groups[index].split('|').map(title=>{
        const idSlug=slug(title);
        const lesson=getTestingLesson(id,courseId,idSlug);
        const topicHref=testingRoute(id,courseId,idSlug);
        return {id:idSlug,title,level,href:topicHref,lesson,storage:lesson?.storage??topicHref};
      })
    }));
    const published=units.flatMap(unit=>unit.topics).filter(topic=>topic.lesson);
    return {id:courseId,title:courseTitle,href,units,published,practice,lab,
      levels:levels.slice(),
      guide:{...guide,...(id==='security'?{reference:['OWASP Web Security Testing Guide','https://wstg.owasp.org/']}:{}),...toolGuides[courseId]},
      topics:units.flatMap(unit=>unit.topics)
    };
  });
  return {id,title,description,icon,href:testingRoute(id),courses};
});

const aliases={
  'manual-testing':'manual',
  selenium:'automation/selenium-java',
  playwright:'automation/playwright-typescript',
  cypress:'automation/cypress',
  appium:'automation/appium',
  'api-testing':'api/fundamentals',
  jmeter:'performance/jmeter',
  'database-testing':'database/fundamentals'
};

export function resolveTesting(path) {
  if (path==='category/testing') return {};
  const [kind,first,second,third,extra]=path.split('/');
  if(kind==='learn'&&first==='testing'&&!third&&aliases[second]){
    return resolveTesting('testing/'+aliases[second]);
  }
  if(kind!=='testing'||extra)return null;
  const module=testingModules.find(item=>item.id===first);
  const course=module?.courses.find(item=>item.id===second);
  const topic=course?.topics.find(item=>item.id===third&&!item.practice);
  if(!module||(second&&!course)||(third&&!topic))return null;
  return {module,course,topic};
}

export const testingSearch = testingModules.flatMap(module=>[
  {type:'Testing module',title:module.title,description:module.description,href:module.href},
  ...module.courses.flatMap(course=>[
    {type:'Course',title:course.title,description:module.title,href:course.href,keywords:course.topics.map(topic=>topic.title).join(' ')},
    ...course.topics.filter(topic=>!topic.practice).map(topic=>({
      type:'Topic',title:topic.title,description:course.title+' · '+topic.level+' · '+(topic.lesson?'Published':'Coming Soon'),
      href:topic.href,keywords:topic.lesson?.concepts.join(' ')??''
    }))
  ])
]);
