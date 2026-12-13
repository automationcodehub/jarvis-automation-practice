import {automationCourses} from './automation-catalog.js';
import {studioLessons,studioSupports,studioHref} from './studio-lessons.js';
import {studioExample} from './studio-code.js';
import {studioGuidance} from './studio-guidance.js';
import {basics,browser,dropdowns,forms,actions} from './foundations.js';
import {advanced,waits} from './stateful.js';
import {simulations,tables} from './records.js';
import {attr,box,button,context,escape,highlightCode,result} from './ui.js';

const fixtures={basics,browser,dropdowns,forms,actions,advanced,waits,projects:simulations,tables};
const tabs=[
  ['learn','Learn'],['architecture','Architecture'],['methods','Methods'],['examples','Coding Examples'],
  ['practice','Interactive Practice'],['manual','Manual Test Cases'],['automated','Automation Test Cases'],
  ['interview','Interview Questions'],['assignment','Assignment'],['assessment','Assessment'],['notes','Download Notes']
];
const labels=new Map(tabs);
const manuals={
  selenium:['Selenium WebDriver reference','https://www.selenium.dev/documentation/webdriver/'],
  playwright:['Playwright Locator API','https://playwright.dev/docs/api/class-locator'],
  cypress:['Cypress command reference','https://docs.cypress.io/api/table-of-contents']
};
const relatedDocs={
  dialogs:{selenium:'https://www.selenium.dev/documentation/webdriver/interactions/alerts/',playwright:'https://playwright.dev/docs/dialogs',cypress:'https://docs.cypress.io/api/cypress-api/catalog-of-events'},
  frames:{selenium:'https://www.selenium.dev/documentation/webdriver/interactions/frames/',playwright:'https://playwright.dev/docs/api/class-framelocator',cypress:'https://docs.cypress.io/app/references/trade-offs'},
  windows:{selenium:'https://www.selenium.dev/documentation/webdriver/interactions/windows/',playwright:'https://playwright.dev/docs/pages',cypress:'https://docs.cypress.io/app/references/trade-offs'},
  files:{selenium:'https://www.selenium.dev/documentation/test_practices/discouraged/file_downloads/',playwright:'https://playwright.dev/docs/downloads',cypress:'https://docs.cypress.io/api/commands/selectfile'},
  'calendar-shadow':{selenium:'https://www.selenium.dev/documentation/webdriver/elements/finders/',playwright:'https://playwright.dev/docs/locators',cypress:'https://docs.cypress.io/api/commands/shadow'}
};
// These method signatures describe the APIs actually used by the examples.
const methods={
  fill:['WebElement.clear(); sendKeys(CharSequence...) → void','Locator.fill(value: string) → Promise<void>','cy.get(selector).clear().type(text, options) → Chainable'],
  click:['WebElement.click() → void','Locator.click() → Promise<void>','cy.get(selector).click() → Chainable'],
  text:['WebElement.getText() → String','expect(locator).toHaveText(expected) → Promise<void>','cy.get(selector).should("have.text", expected) → Chainable'],
  value:['WebElement.getDomProperty("value") → String','expect(locator).toHaveValue(value) → Promise<void>','cy.get(selector).should("have.value", value) → Chainable'],
  attr:['WebElement.getDomAttribute(name) → String or null','expect(locator).toHaveAttribute(name, value) → Promise<void>','cy.get(selector).should("have.attr", name, value) → Chainable'],
  checked:['WebElement.isSelected() → boolean','expect(locator).toBeChecked() → Promise<void>','cy.get(selector).should("be.checked") → Chainable'],
  select:['Select.selectByVisibleText(text) → void','Locator.selectOption(value) → Promise<string[]>','cy.get(selector).select(value) → Chainable'],
  blur:['JavascriptExecutor.executeScript(script, element) → Object or null','Locator.blur() → Promise<void>','cy.get(selector).blur() → Chainable'],
  contains:['String.contains(CharSequence) → boolean','expect(locator).toContainText(expected) → Promise<void>','cy.get(selector).should("contain.text", expected) → Chainable'],
  hidden:['WebElement.isDisplayed() → boolean','expect(locator).toBeHidden() → Promise<void>','cy.get(selector).should("not.be.visible") → Chainable'],
  visible:['visibilityOfElementLocated(By) → ExpectedCondition<WebElement>','expect(locator).toBeVisible() → Promise<void>','cy.get(selector).should("be.visible") → Chainable'],
  absent:['WebDriver.findElements(By) → List<WebElement>','expect(locator).toHaveCount(0) → Promise<void>','cy.get(selector).should("not.exist") → Chainable'],
  disabled:['WebElement.isEnabled() → boolean','expect(locator).toBeDisabled() → Promise<void>','cy.get(selector).should("be.disabled") → Chainable'],
  enabled:['WebDriverWait.until(condition) → condition result','expect(locator).toBeEnabled() → Promise<void>','cy.get(selector).should("be.enabled") → Chainable'],
  double:['Actions.doubleClick(element) → Actions; perform() → void','Locator.dblclick() → Promise<void>','cy.get(selector).dblclick() → Chainable'],
  key:['WebElement.sendKeys(Keys.ENTER) → void','Locator.press("Enter") → Promise<void>','cy.get(selector).type("{enter}") → Chainable'],
  alert:['TargetLocator.alert() → Alert; Alert.accept() → void','Page.once("dialog", handler) registers a handler; Dialog.accept() → Promise<void>','cy.once("window:alert", callback) registers an observer'],
  confirm:['Alert.dismiss() → void','Dialog.dismiss() → Promise<void>','Return false from a window:confirm callback to cancel'],
  frames:['TargetLocator.frame(WebElement) → WebDriver','Page.frameLocator(selector) → FrameLocator','its(propertyPath) → Chainable; wrap(same-origin body) → Chainable'],
  windows:['getWindowHandles() → Set<String>; switchTo().window(handle) → WebDriver','BrowserContext.waitForEvent("page") → Promise<Page>','prop("href") reads the link destination; cy.visit(url) yields the page window'],
  drag:['WebElement.click() → void on the alternative Move button','Locator.dragTo(target) → Promise<void>','cy.get(moveSelector).click() → Chainable for the accessible alternative'],
  upload:['WebElement.sendKeys(absoluteFilePath) → void','Locator.setInputFiles(path) → Promise<void>','cy.get(selector).selectFile(path) → Chainable'],
  download:['getDomAttribute("download") → String or null','Page.waitForEvent("download") → Promise<Download>; suggestedFilename() → string','cy.request(url) → Chainable<Response> for the local asset'],
  image:['executeScript(script, element) reads naturalWidth','Locator.evaluate(callback) → Promise of the callback result','cy.get(selector).should(callback) retries while assertions fail'],
  date:['executeScript(script, element) sets the ISO value and dispatches change','Locator.fill(isoDate) → Promise<void>','cy.get(dateInput).type(isoDate) → Chainable'],
  shadow:['WebElement.getShadowRoot() → SearchContext','Locator resolution can cross an open shadow root','cy.get(host).shadow() → Chainable for the open shadow root'],
  scroll:['executeScript(script, element) sets the container scroll offset','Locator.evaluate(scrollCallback) → Promise<void>','cy.get(container).scrollTo("bottom") → Chainable']
};

export const studioIndex=automationCourses.filter(studioSupports).flatMap(course=>studioLessons.map(lesson=>({
  type:'Topic',title:lesson.title,description:course.title+' · Studio lesson',href:studioHref(course,lesson),
  keywords:[lesson.what,lesson.usage].join(' ')
})));
const p=value=>'<p>'+escape(value)+'</p>';
const list=values=>'<ul>'+values.map(item=>'<li>'+escape(item)+'</li>').join('')+'</ul>';
const numbered=values=>'<ol>'+values.map(item=>'<li>'+escape(item)+'</li>').join('')+'</ol>';
const title=value=>'<h3>'+escape(value)+'</h3>';
let pendingTab;

export function renderStudio(root,{course,params,signal,learning,announce}) {
  if(!studioSupports(course)){
    root.innerHTML=p('Coming Soon. Studio lessons for this binding are still in development.')+
      '<p><a href="'+course.href+'?section=practice">Open the published practice lessons for this binding</a></p>';
    return;
  }
  const topic=params.get('topic');
  const lesson=studioLessons.find(item=>item.id===topic);
  if(!lesson){
    const done=studioLessons.filter(item=>learning.completed.has(studioHref(course,item))).length;
    root.innerHTML=p('Choose one of '+studioLessons.length+' grouped UI lessons for '+course.title+'.')+
      '<p>'+done+' of '+studioLessons.length+' studio lessons completed.</p><progress value="'+done+'" max="'+studioLessons.length+'" aria-label="Studio course progress"></progress>'+
      '<div class="card-grid studio-library">'+studioLessons.map(item=>'<a class="hub-card" data-testid="studio-topic-'+item.id+'" href="'+studioHref(course,item)+'">'+
        title(item.title)+p(item.usage)+(learning.completed.has(studioHref(course,item))?'<span class="badge">Completed</span>':'')+'</a>').join('')+'</div>';
    return;
  }
  const active=labels.has(params.get('tab'))?params.get('tab'):'learn';
  const key=studioHref(course,lesson);
  learning.visit(key);
  root.innerHTML='<div class="row module-actions"><a href="'+studioHref(course)+'">Back to studio lessons</a></div>'+
    '<h3 class="studio-title">'+escape(lesson.title)+'</h3><div class="row module-actions">'+
    button('studio-bookmark','Bookmark lesson')+button('studio-complete','Mark lesson complete')+result('studio-status')+'</div>'+
    '<div class="studio-tabs" role="tablist" aria-label="Lesson sections">'+tabs.map(([id,label])=>
      '<a id="studio-tab-'+id+'" role="tab" aria-selected="'+(active===id)+'" tabindex="'+(active===id?0:-1)+
      '" aria-controls="studio-panel" href="'+studioHref(course,lesson,id)+'">'+escape(label)+'</a>').join('')+'</div>'+
    '<div id="studio-panel" class="studio-panel" role="tabpanel" tabindex="0" aria-labelledby="studio-tab-'+active+'"></div>';
  const bookmark=root.querySelector('#studio-bookmark'),complete=root.querySelector('#studio-complete');
  function paint(){
    const saved=learning.bookmarks.has(key),done=learning.completed.has(key);
    bookmark.textContent=saved?'Remove bookmark':'Bookmark lesson';
    bookmark.setAttribute('aria-pressed',String(saved));
    complete.textContent=done?'Mark lesson incomplete':'Mark lesson complete';
    complete.setAttribute('aria-pressed',String(done));
    root.querySelector('#studio-status').textContent=done?'Studio lesson completed':'Studio lesson in progress';
  }
  paint();
  bookmark.addEventListener('click',()=>{learning.toggle(learning.bookmarks,key);paint();},{signal});
  complete.addEventListener('click',()=>{learning.toggle(learning.completed,key);paint();},{signal});
  root.querySelector('[role=tablist]').addEventListener('keydown',event=>{
    if(!['ArrowLeft','ArrowRight','Home','End',' '].includes(event.key))return;
    const current=tabs.findIndex(([id])=>event.target.id==='studio-tab-'+id);
    if(current<0)return;
    event.preventDefault();
    const destination=event.key==='Home'?0:event.key==='End'?tabs.length-1:event.key===' '?current:
      (current+(event.key==='ArrowRight'?1:-1)+tabs.length)%tabs.length;
    const next=tabs[destination][0];
    if(next===active)return;
    pendingTab=studioHref(course,lesson,next);
    location.hash=pendingTab;
  },{signal});
  if(pendingTab===location.hash){
    pendingTab=undefined;
    requestAnimationFrame(()=>{if(!signal.aborted)root.querySelector('#studio-tab-'+active)?.focus({preventScroll:true});});
  }
  renderPanel(root.querySelector('#studio-panel'),{course,lesson,active,signal,announce});
}

function methodLines(course,lesson){
  const index=['selenium','playwright','cypress'].indexOf(course.tool.id);
  return [...new Set(lesson.operations.map(([op])=>methods[op][index]))];
}
function renderPanel(panel,{course,lesson,active,signal,announce}){
  const tool=course.tool.id;
  const snippet=()=>studioExample(course,lesson);
  const [why,question,answer,memory]=studioGuidance[lesson.id];
  switch(active){
    case 'learn':
      panel.innerHTML=title('What, Why, When and How')+
        '<dl class="testing-definitions"><dt>What</dt><dd>'+escape(lesson.what)+'</dd><dt>Why</dt><dd>'+escape(why)+'</dd>'+
        '<dt>When</dt><dd>'+escape(lesson.usage)+'</dd><dt>How</dt><dd>'+escape(lesson.steps.join(' '))+'</dd></dl>'+
        title('Common errors and best practice')+p(lesson.advice)+title('Memory trick')+
        p(memory);
      break;
    case 'architecture':
      panel.innerHTML=title('Tool architecture')+'<ol class="hub-flow" aria-label="Automation workflow">'+course.tool.architecture.map(step=>'<li>'+escape(step)+'</li>').join('')+'</ol>'+
        p(course.tool.concepts)+title('Representative HTML and DOM structure')+'<pre tabindex="0"><code>'+escape(lesson.html)+'</code></pre>'+p(lesson.advice);
      break;
    case 'methods':{
      const reference=relatedDocs[lesson.id]?.[tool]??manuals[tool][1];
      panel.innerHTML=title('Relevant API signatures')+p(course.title)+list(methodLines(course,lesson))+
        '<p><a href="'+reference+'" target="_blank" rel="noopener">'+escape(relatedDocs[lesson.id]?'Official API guidance for this topic':manuals[tool][0])+'</a></p>'+p(lesson.advice);
      break;
    }
    case 'examples':{
      const {code,explanation}=snippet();
      panel.innerHTML=title(course.title)+p('Run against the local Jarvis preview with the runner installed in a separate practice project.')+
        (lesson.id==='files'?p('Create sample.txt containing Jarvis in the root of your practice project before running the example.'):'')+
        p(tool==='selenium'?'APIs checked against official documentation. This Java example passed in JUnit with Selenium 4.53.0 and headless Chrome against the local preview.':
          'APIs checked against official documentation and snippet syntax checked. This example has not been executed in its external runner.')+
        button('studio-copy-code','Copy code','data-copy="studio-code"')+'<pre tabindex="0"><code id="studio-code">'+highlightCode(code)+'</code></pre>'+
        title('Line-by-line explanation')+numbered(explanation.map(({first,last,meaning})=>
          (first===last?'Line '+first:'Lines '+first+'–'+last)+'. '+meaning));
      break;
    }
    case 'practice':
      renderLivePractice(panel,lesson,signal,announce);break;
    case 'manual':
      panel.innerHTML=title('Positive case')+numbered(lesson.steps)+p('Expected: '+lesson.pass)+
        title('Negative case')+numbered(lesson.negative)+p('Expected: '+lesson.fail);break;
    case 'automated':
      panel.innerHTML=title('Automated case')+p(lesson.pass)+list(methodLines(course,lesson))+
        title('Negative coverage')+p(lesson.fail)+p('The example asserts the operations shown in Coding Examples. Extend it with the manual negative case when that case is not automated.')+
        '<p><a href="'+studioHref(course,lesson,'examples')+'">Open the runnable test script</a></p>'+p(lesson.advice);break;
    case 'interview':
      panel.innerHTML=title(question)+p(answer)+title('What should your test assert after these actions?')+p(lesson.pass)+
        title('What is one common mistake here?')+p(lesson.advice)+title('Where would you use this in a real project?')+p(lesson.usage);break;
    case 'assignment':
      panel.innerHTML=title('Student assignment')+p(lesson.assignment)+p('Record your setup, steps, expected result, actual result and one edge case.');break;
    case 'assessment':{
      const correct=studioLessons.indexOf(lesson)%2;
      const choices=correct?[lesson.fail,lesson.pass]:[lesson.pass,lesson.fail];
      panel.innerHTML='<form id="studio-quiz"><fieldset><legend>What is expected after the positive case?</legend>'+
        choices.map((choice,i)=>'<label class="hub-answer"><input type="radio" name="studio-answer" value="'+i+'"> '+escape(choice)+'</label>').join('')+
        '</fieldset><button type="submit">Check answer</button></form>'+result('studio-quiz-result');
      panel.querySelector('#studio-quiz').addEventListener('submit',event=>{
        event.preventDefault();
        const answer=event.currentTarget.querySelector(':checked');
        panel.querySelector('#studio-quiz-result').textContent=!answer?'Choose an answer.':Number(answer.value)===correct?'Correct. '+lesson.pass:'Try again. Compare the positive and negative cases.';
      },{signal});
      break;
    }
    case 'notes':
      panel.innerHTML=p('Download the concept, cases, method signatures and the selected binding’s example.')+button('studio-download','Download Markdown notes');
      panel.querySelector('#studio-download').addEventListener('click',()=>{
        const fence=String.fromCharCode(96).repeat(3);
        const text=['# '+lesson.title,course.title,lesson.what,why,lesson.usage,'## Methods',...methodLines(course,lesson).map(line=>'- '+line),
          '## Positive case',...lesson.steps.map((step,index)=>(index+1)+'. '+step),lesson.pass,'## Negative case',...lesson.negative,lesson.fail,
          '## Code',fence+'\n'+snippet().code+'\n'+fence,'## Troubleshooting',lesson.advice,'## Interview',question,answer,'## Memory trick',memory,'## Assignment',lesson.assignment].join('\n\n');
        const url=URL.createObjectURL(new Blob([text+'\n'],{type:'text/markdown;charset=utf-8'}));
        const link=document.createElement('a');link.href=url;link.download='jarvis-'+course.id.replace('/','-')+'-'+lesson.id+'.md';link.click();
        setTimeout(()=>URL.revokeObjectURL(url),1000);announce('Lesson notes download started');
      },{signal});
      break;
  }
}

function renderLivePractice(panel,lesson,signal,announce) {
  panel.innerHTML=p('This exercise runs in your browser. Use the selected runner separately to execute the code sample.')+
    button('studio-reset','Reset exercise')+'<div id="studio-live" class="exercise-grid"></div>'+
    '<p><a href="#'+lesson.fixture+'">Open original practice module</a></p>';
  const root=panel.querySelector('#studio-live');
  let exercise,cleanup;
  function dispose(){
    exercise?.abort();cleanup?.();
  }
  function mount(){
    exercise=new AbortController();
    const state=context(root,exercise.signal);
    cleanup=fixtures[lesson.fixture](state);
    if(lesson.id==='text-fields'){
      root.insertAdjacentHTML('beforeend',box('Multiline notes','<label for="studio-textarea">Practice notes<textarea '+attr('studio-textarea')+' rows="4"></textarea></label>'+
        button('studio-echo-notes','Echo notes')+result('studio-notes-result')));
      state.click('studio-echo-notes',()=>state.show('studio-notes-result',state.el('studio-textarea').value.trim()||'Enter notes first'));
    }
    if(lesson.id==='pagination-scroll'||lesson.id==='states'){
      const extra=document.createElement('div');extra.className='exercise-grid wide';root.append(extra);
      const render=lesson.id==='pagination-scroll'?actions:basics;
      render(context(extra,exercise.signal));
    }
  }
  mount();signal.addEventListener('abort',dispose,{once:true});
  panel.querySelector('#studio-reset').addEventListener('click',()=>{dispose();mount();announce('Exercise reset');},{signal});
}
