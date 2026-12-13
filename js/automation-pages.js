import {automationTools,automationCourses,automationLanguages,getAutomationCourse,automationLessonRoute,automationSyllabus,automationMethods} from './automation-catalog.js';
import {automationExample,explainExample} from './automation-examples.js';
import {renderStudio} from './studio-view.js';
import {studioHref} from './studio-lessons.js';
import {basics,browser} from './foundations.js';
import {waits} from './stateful.js';
import {escape,button,field,context,highlightCode,result} from './ui.js';

const scenarios=[
  {id:'echo',code:'AUTO-001',title:'Echo a text value',description:'Fill an input and verify the value returned by the application.',route:'#basics',render:basics,
    data:'Jarvis, then an empty string.',steps:['Enter Jarvis in Practice text.','Select Echo text.','Clear the field and repeat.'],
    expected:'The result displays Jarvis, then Enter text first for an empty field.',
    positive:'Nonempty text is displayed.',negative:'An empty field displays the validation message.',
    locators:['#basic-text','#basic-echo','#basic-result'],
    assignment:'Add an independent test for the empty input and check the result text.',
    quiz:['What should you assert after clicking?','The text displayed in the result.','The number of DOM elements on the page.']},
  {id:'delayed',code:'AUTO-002',title:'Wait for delayed feedback',description:'Trigger an asynchronous update and synchronize with its visible result.',route:'#waits',render:waits,
    data:'The lab inserts the result after about 1.2 seconds.',steps:['Select Insert after 1.2 seconds.','Observe the waiting state.','Verify the inserted paragraph is visible.'],
    expected:'Delayed element ready appears after insertion.',
    positive:'The delayed element is visible within the exercise timeout.',negative:'A wrong locator cannot match that element.',
    locators:['#wait-start','#wait-delayed'],
    assignment:'Capture the timeout diagnostic for a wrong locator, then restore the stable ID.',
    quiz:['What is the reliable synchronization target?','The visible result with expected text.','A fixed pause applied to every test.']},
  {id:'windows',code:'AUTO-003',title:'Observe a new tab or popup',description:'Check what happens when the application opens a separate browsing context.',route:'#browser',render:browser,
    data:'New tab and popup actions in Browser Handling.',steps:['Select Open new tab.','Inspect the child context.','Return to the parent page.'],
    expected:'The child loads the practice destination and the original route remains available.',
    positive:'The new tab contains the expected child input.',negative:'A blocked popup displays a popup-blocked message.',
    locators:['#browser-tab','#browser-window','#child-input'],
    assignment:'Record the expected behavior in the original and child contexts.'}
];
const levels=['Beginner','Intermediate','Advanced'];
const sectionLabels=[
  ['overview','Course Overview'],['syllabus','Complete Syllabus'],['language','Programming Language Fundamentals'],
  ['prerequisites','Prerequisites'],['installation','Installation and Configuration'],['architecture','Tool Architecture'],
  ['concepts','Concepts and Detailed Notes'],['methods','Classes, Interfaces and Methods'],['locators','Locators and Selectors'],
  ['examples','Coding Examples'],['ui','UI Elements Automation'],['assertions','Assertions and Validations'],['studio','Learning Studio'],
  ['synchronization','Synchronization'],['framework','Framework Development'],['practice','Automation Practice Lab'],
  ['projects','Real-Time Projects'],['ci','CI/CD Integration'],['interview','Interview Questions and Answers'],
  ['assignments','Assignments'],['assessments','Assessments'],['troubleshooting','Troubleshooting'],['notes','Downloadable Notes']
];
const bySection=new Map(sectionLabels);
const toolKey='jarvis-automation-tool',languageKey='jarvis-automation-language';
const p=text=>'<p>'+escape(text)+'</p>';
const h=(title,body)=>'<section class="panel testing-section"><h3>'+escape(title)+'</h3>'+body+'</section>';
const badge=text=>'<span class="badge">'+escape(text)+'</span>';
const list=items=>'<ul>'+items.map(text=>'<li>'+escape(text)+'</li>').join('')+'</ul>';
const defaultCourse=tool=>getAutomationCourse(tool.id,tool.defaultLanguage);
const sectionHref=(course,id)=>course.href+(id==='overview'?'':'?section='+id);
const syllabusLesson=[
  {selenium:{3:'echo'},playwright:{2:'echo',4:'delayed'},cypress:{2:'echo',4:'delayed'}},
  {selenium:{3:'delayed'}}
];
const legacyCourses={
  'selenium/java':'selenium-java','selenium/python':'selenium-python',
  'playwright/typescript':'playwright-typescript','playwright/javascript':'playwright-javascript',
  'cypress/javascript':'cypress'
};

const published=(course,scenario)=>Boolean(automationExample(course,scenario.id));
export const automationIndex=automationCourses.flatMap(course=>[
  {type:'Course',title:course.title,description:'Automation Testing',href:course.href,keywords:automationSyllabus[course.tool.id].flat().join(' ')},
  ...scenarios.filter(item=>published(course,item)).map(item=>({
    type:'Topic',title:item.title,description:course.title,href:automationLessonRoute(course,item.id)
  }))
]);
export const automationPublished=automationIndex.filter(item=>item.type==='Topic').map(item=>item.href);

export function resolveAutomation(path,storage) {
  if(path==='testing/automation'){
    const tool=automationTools.find(item=>item.id===storage.get(toolKey))??automationTools[0];
    return getAutomationCourse(tool.id,storage.get(languageKey))??defaultCourse(tool);
  }
  const match=/^testing\/automation\/tool\/([^/]+)\/([^/]+)$/.exec(path);
  return match?getAutomationCourse(match[1],match[2]):null;
}

export function renderAutomation({root,course,params,signal,icon,learning,storage,announce}) {
  const active=bySection.has(params.get('section'))?params.get('section'):'overview';
  const scenario=scenarios.find(item=>item.id===params.get('scenario'))??scenarios[0];
  const contentId='automation-content';
  const topics=scenarios.filter(item=>published(course,item));
  const done=topics.filter(item=>learning.completed.has(automationLessonRoute(course,item.id))).length;
  root.innerHTML='<nav class="breadcrumbs" aria-label="Breadcrumb"><ol><li><a href="#dashboard">Dashboard</a></li>'+
    '<li><a href="#category/testing">Software Testing</a></li><li><span aria-current="page">Automation Testing</span></li></ol></nav>'+
    '<div class="module-heading"><h1>Automation Testing</h1><p>Select a tool and programming language to open its course.</p></div>'+
    '<section class="panel automation-selector" aria-label="Automation course selection">'+
    '<div class="automation-controls"><div class="automation-combobox"><label for="automation-search">Search automation tools</label>'+
    '<input id="automation-search" data-testid="automation-search" type="search" role="combobox" autocomplete="off" aria-autocomplete="list" aria-expanded="false" aria-controls="automation-suggestions" placeholder="Search automation tools...">'+
    '<ul id="automation-suggestions" class="automation-suggestions" role="listbox" aria-label="Matching tool and language combinations" hidden></ul>'+
    '<div id="automation-search-status" class="visually-hidden" role="status"></div></div>'+
    '<label for="automation-tool">Automation Tool<select id="automation-tool" data-testid="automation-tool">'+automationTools.map(tool=>
      '<option value="'+tool.id+'">'+tool.title+'</option>').join('')+'</select></label>'+
    '<label for="automation-language">Programming Language<select id="automation-language" data-testid="automation-language">'+
    Object.keys(course.tool.options).map(id=>getAutomationCourse(course.tool.id,id)).map(item=>'<option value="'+item.languageId+'">'+
      escape(item.language.title)+(item.languageId===course.tool.defaultLanguage?' — Default':'')+'</option>').join('')+'</select></label></div>'+
    '<div class="row automation-selected">'+icon(course.tool.icon)+'<div><h2 id="automation-course-title" data-testid="automation-course-title">'+escape(course.title)+'</h2>'+
    '<p>'+topics.length+' published '+(topics.length===1?'lesson':'lessons')+' · '+done+' completed</p></div>'+
    '<a href="#lab" class="hub-secondary">Open existing Automation Practice Lab</a></div>'+
    '<progress id="automation-progress" value="'+done+'" max="'+topics.length+'" aria-label="Selected course progress"></progress></section>'+
    '<details class="panel automation-section-menu" open><summary>Course navigation</summary><nav class="testing-tabs automation-section-links" aria-label="Automation course sections">'+
    sectionLabels.map(([id,label])=>'<a href="'+sectionHref(course,id)+'"'+(active===id?' aria-current="page"':'')+'>'+escape(label)+'</a>').join('')+'</nav></details>'+
    '<section id="'+contentId+'" class="panel automation-content" aria-labelledby="automation-section-title"><h2 id="automation-section-title">'+escape(bySection.get(active))+'</h2><div id="automation-section-body"></div></section>'+
    '<section class="panel"><h2>Related learning</h2><div class="row"><a href="#testing/automation/appium">Appium Mobile Automation</a>'+
    '<a href="#testing/automation/framework-development">Automation Framework Development</a>'+
    (legacyCourses[course.id]?'<a href="#testing/automation/'+legacyCourses[course.id]+'">Existing '+escape(course.tool.title)+' course</a>':'')+'</div></section>';
  const el=id=>root.querySelector('#'+id);
  const bind=(id,event,fn)=>el(id).addEventListener(event,fn,{signal});
  const toolSelect=el('automation-tool'),languageSelect=el('automation-language');
  toolSelect.value=course.tool.id;languageSelect.value=course.languageId;
  function choose(item) {
    storage.set(toolKey,item.tool.id);storage.set(languageKey,item.languageId);
    const href=sectionHref(item,active);
    if(location.hash!==href){location.hash=href;return;}
    el('automation-search').value=item.title;
  }
  bind('automation-tool','change',()=>choose(defaultCourse(automationTools.find(tool=>tool.id===toolSelect.value))));
  bind('automation-language','change',()=>choose(getAutomationCourse(course.tool.id,languageSelect.value)));
  bindSearch(el,signal,course,choose);
  const body=el('automation-section-body');
  if(active==='studio'){renderStudio(body,{course,params,signal,learning,announce});return;}
  if(active==='practice'){renderPractice(body,course,scenario,signal,learning,announce,el);return;}
  body.innerHTML=content(course,active,topics);
  if(active==='syllabus'||active==='overview')wireSyllabus(body,signal);
  if(active==='notes')bind('automation-download','click',()=>{
    downloadNotes(course,topics);announce('Course notes download started');
  });
}

function bindSearch(el,signal,course,choose) {
  const input=el('automation-search'),listbox=el('automation-suggestions'),status=el('automation-search-status');
  let matches=[],active=-1;
  input.value=course.title;
  function close(){
    listbox.hidden=true;input.setAttribute('aria-expanded','false');input.removeAttribute('aria-activedescendant');
    active=-1;
  }
  function draw(all=false){
    const words=input.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
    const tool=automationTools.find(item=>item.id===words[0]);
    const bindingText=words.slice(1).filter(word=>word!=='automation'&&word!=='with').join(' ');
    const binding=Object.entries(automationLanguages).find(([,language])=>language.title.toLowerCase()===bindingText);
    matches=all?automationCourses:tool&&binding?automationCourses.filter(item=>item.tool===tool&&item.languageId===binding[0]):
      automationCourses.filter(item=>words.every(word=>item.title.toLowerCase().includes(word)));
    listbox.innerHTML=matches.map((item,i)=>'<li id="automation-option-'+i+'" role="option" aria-selected="false" data-option="'+i+'">'+escape(item.title)+'</li>').join('');
    status.textContent=matches.length?matches.length+' course suggestions.':'No matching tool and language combinations.';
    active=-1;input.removeAttribute('aria-activedescendant');
    listbox.hidden=!matches.length;input.setAttribute('aria-expanded',String(matches.length>0));
  }
  function pick(index){
    const item=matches[index];if(!item)return;
    input.value=item.title;close();choose(item);
  }
  input.addEventListener('focus',()=>{input.select();draw(input.value===course.title);},{signal});
  input.addEventListener('input',()=>draw(),{signal});
  input.addEventListener('blur',()=>{close();input.value=course.title;},{signal});
  input.addEventListener('keydown',event=>{
    if(event.key==='Escape'){event.preventDefault();close();input.value=course.title;return;}
    if(event.key==='ArrowDown'||event.key==='ArrowUp'){
      event.preventDefault();
      if(listbox.hidden)draw(input.value===course.title);
      if(!matches.length)return;
      active=active===-1?(event.key==='ArrowDown'?0:matches.length-1):
        (active+(event.key==='ArrowDown'?1:-1)+matches.length)%matches.length;
      for(const [i,option] of [...listbox.children].entries())option.setAttribute('aria-selected',String(i===active));
      const option=listbox.children[active];
      input.setAttribute('aria-activedescendant',option.id);
      option.scrollIntoView({block:'nearest'});
    }else if(event.key==='Enter'&&!listbox.hidden){
      event.preventDefault();pick(active<0?0:active);
    }
  },{signal});
  listbox.addEventListener('mousedown',event=>event.preventDefault(),{signal});
  listbox.addEventListener('click',event=>{
    const option=event.target.closest('[data-option]');if(option)pick(Number(option.dataset.option));
  },{signal});
}

function syllabus(course) {
  const units=automationSyllabus[course.tool.id];
  return '<div class="row testing-filters">'+field('automation-topic-search','Search course topics','search')+
    '<label for="automation-difficulty">Difficulty<select id="automation-difficulty" data-testid="automation-difficulty">'+
    ['All',...levels].map(level=>'<option>'+level+'</option>').join('')+'</select></label></div>'+
    units.map((topics,index)=>'<details class="testing-unit" data-automation-level="'+levels[index]+'"'+(index===0?' open':'')+'>'+
      '<summary>'+levels[index]+'</summary><ul class="testing-topic-list">'+
      [{title:index===0?course.language.title+' fundamentals':index===1?'Apply '+course.tool.title+' with '+course.language.title:course.options.frameworks.join(', '),
        section:index===2?'framework':index===1?'ui':'language'},...topics.map((title,k)=>({title,scenario:syllabusLesson[index]?.[course.tool.id]?.[k]}))].map(item=>{
          const known=item.scenario&&automationExample(course,item.scenario);
          const href=known?automationLessonRoute(course,item.scenario):item.section?sectionHref(course,item.section):'';
          return '<li data-automation-topic="'+escape(item.title.toLowerCase())+'">'+(href?'<a href="'+href+'">'+escape(item.title)+'</a>':'<span>'+escape(item.title)+'</span>')+
            badge(known?'Published lesson':item.section?'Course notes':'Coming Soon')+'</li>';
        }).join('')+'</ul></details>').join('')+
      '<p id="automation-syllabus-empty" role="status" hidden>No topics match your filters.</p>';
}

function wireSyllabus(root,signal){
  const search=root.querySelector('#automation-topic-search'),difficulty=root.querySelector('#automation-difficulty');
  function filter(){
    let count=0;
    const query=search.value.trim().toLowerCase();
    for(const unit of root.querySelectorAll('[data-automation-level]')){
      let visible=0;
      for(const topic of unit.querySelectorAll('[data-automation-topic]')){
        topic.hidden=!topic.dataset.automationTopic.includes(query);
        if(!topic.hidden)visible++;
      }
      unit.hidden=!visible||(difficulty.value!=='All'&&difficulty.value!==unit.dataset.automationLevel);
      if(!unit.hidden){count+=visible;if(query||difficulty.value!=='All')unit.open=true;}
    }
    root.querySelector('#automation-syllabus-empty').hidden=Boolean(count);
  }
  search.addEventListener('input',filter,{signal});
  difficulty.addEventListener('change',filter,{signal});
}

function content(course,active,topics){
  const {tool,language,options}=course;
  const snippets=(id,source)=>button('automation-copy-'+id,'Copy '+id,'data-copy="automation-'+id+'"')+
    '<pre tabindex="0"><code id="automation-'+id+'">'+highlightCode(source)+'</code></pre>';
  const lessonLinks=topics.map(item=>'<a href="'+automationLessonRoute(course,item.id)+'">'+escape(item.title)+'</a>');
  const refs='<p><a href="'+(options.docs??tool.docs)+'" target="_blank" rel="noopener">Official '+tool.title+' setup guide</a>'+
    (tool.id==='cypress'?' · <a href="https://docs.cypress.io/app/references/trade-offs" target="_blank" rel="noopener">Cypress trade-offs</a>':'')+'</p>';
  switch(active){
    case 'overview':return p('Practice '+tool.title+' with '+language.title+' against the local Jarvis Automation Practice Lab.')+
      '<p><a class="primary" href="'+studioHref(course)+'">Open Learning Studio</a></p>'+
      p('Follow the three syllabus levels. Published lessons have working browser exercises, binding-specific code and an assessment. Coming Soon entries are planned topics.')+
      '<h3>Complete syllabus</h3>'+syllabus(course);
    case 'syllabus':return syllabus(course);
    case 'language':return p(language.fundamentals)+p('Read the sample in '+(options.file??language.file)+' and identify setup, actions, assertions and cleanup.');
    case 'prerequisites':return p(language.setup)+p('Start the Jarvis preview with node tools/preview.mjs. Examples use local dummy fixtures at http://localhost:8000/.');
    case 'installation':return p(language.setup)+p(options.config)+snippets('setup',options.install)+p('Run the test from your separate practice project.')+snippets('command',options.run)+refs;
    case 'architecture':return '<ol class="hub-flow" aria-label="Tool architecture">'+tool.architecture.map(step=>'<li>'+escape(step)+'</li>').join('')+'</ol>'+p(tool.concepts);
    case 'concepts':return p(tool.concepts)+p(tool.limitation)+refs;
    case 'methods':return p(tool.methods)+p(automationMethods[tool.id][course.languageId])+h('Example calls',snippets('code',automationExample(course,'echo')));
    case 'locators':return p(tool.locators)+h('Stable locators in the lab',list(scenarios[0].locators))+
      '<div class="row">'+lessonLinks.join('')+'</div>';
    case 'examples':return p('Example file: '+(options.file??language.file))+
      topics.map(item=>h(item.title,snippets('example-'+item.id,automationExample(course,item.id))+p(explainExample(course,item.id)))).join('');
    case 'ui':return p(tool.ui)+p(tool.limitation)+'<p><a href="'+automationLessonRoute(course,'windows')+'">Review the tab and popup scenario</a></p>';
    case 'assertions':return p('Check a visible result or documented state after the action. A passing click does not prove the requirement was met.')+
      p(explainExample(course,'echo'))+'<div class="row">'+lessonLinks.join('')+'</div>';
    case 'synchronization':return p(tool.sync)+(published(course,scenarios[1])?'<p><a href="'+automationLessonRoute(course,'delayed')+'">Open delayed feedback lesson</a></p>':p('The detailed delayed-feedback example for this binding is Coming Soon.'));
    case 'framework':return p('Supported frameworks for '+course.title)+list(options.frameworks)+p(options.config);
    case 'projects':return p('In the existing simulated projects, use a fictional workflow such as order creation. Define a stable record reference, assert the expected status, then reset the fixtures.')+
      '<p><a href="#projects">Open simulated projects</a></p>';
    case 'ci':return p(options.ci??'Provision the selected runtime and compatible browser dependencies on your CI runner. Start the local preview, wait for it to respond, execute the command below, and retain the runner test results.')+
      snippets('command',options.run);
    case 'interview':return '<h3>'+escape(tool.qa[0])+'</h3>'+p(tool.qa[1])+p('Follow-up: explain why the example in '+language.title+' verifies the result after interacting.');
    case 'assignments':return list(topics.map(item=>item.assignment))+'<div class="row">'+lessonLinks.join('')+'</div>';
    case 'assessments':return p('Open a published lesson to take its assessment. Completion is recorded only when you mark that published lesson complete.')+
      '<div class="row">'+lessonLinks.join('')+'</div>';
    case 'troubleshooting':return list(['Confirm the local preview is listening on port 8000 and the exercise fragment is correct.',
      'Check the '+language.title+' project, file extension and runner dependencies.','Confirm the target locator and the current browser context.',tool.limitation])+refs;
    case 'notes':return p('Download the selected course syllabus, setup commands and its published code examples in Markdown.')+
      button('automation-download','Download course notes (.md)');
    default:return '';
  }
}

function renderPractice(root,course,scenario,signal,learning,announce,pageEl) {
  const code=automationExample(course,scenario.id);
  const key=automationLessonRoute(course,scenario.id);
  const limitation=scenario.id==='windows'&&course.tool.id==='cypress';
  if(code)learning.visit(key);
  root.innerHTML='<nav class="breadcrumbs" aria-label="Practice scenarios"><ol>'+
    scenarios.map(item=>'<li><a href="'+automationLessonRoute(course,item.id)+'"'+(item===scenario?' aria-current="page"':'')+'>'+escape(item.title)+'</a></li>').join('')+'</ol></nav>'+
    '<h3>'+escape(scenario.code+' · '+scenario.title)+'</h3>'+p(scenario.description)+
    '<div class="hub-lesson-grid">'+
    h('Prerequisites and test data',p('Use the local browser exercise or start the local preview for external runner execution.')+p(scenario.data))+
    h('Manual test steps','<ol>'+scenario.steps.map(step=>'<li>'+escape(step)+'</li>').join('')+'</ol>')+
    h('Expected result',p(scenario.expected)+p('Positive: '+scenario.positive)+p('Negative: '+scenario.negative))+
    h('Stable locators',list(scenario.locators))+'</div>'+
    '<p><a href="'+scenario.route+'">Open original practice module</a></p>'+
    (code?'<div class="row module-actions">'+button('automation-bookmark','Bookmark lesson')+button('automation-complete','Mark lesson complete')+'</div>'+result('automation-lesson-status')+
      h('Automation code',p(course.title+' · '+(course.options.file??course.language.file))+button('automation-copy-example','Copy code','data-copy="automation-practice-code"')+
        '<pre tabindex="0"><code id="automation-practice-code">'+highlightCode(code)+'</code></pre>'+p(explainExample(course,scenario.id))):
      h(limitation?'Cypress limitation':'Binding-specific code Coming Soon',p(limitation?course.tool.limitation:'You can practice the scenario manually while the example for this binding is being prepared.')))+
    h('Interactive exercise',button('automation-reset','Reset exercise')+'<div class="exercise-grid automation-live-lab" id="automation-live-lab"></div>')+
    h('Student assignment',p(scenario.assignment))+
    (code?h('Assessment','<form id="automation-quiz"><fieldset><legend>'+escape(scenario.quiz[0])+'</legend>'+
      scenario.quiz.slice(1).map((choice,index)=>'<label class="hub-answer"><input type="radio" name="automation-answer" value="'+index+'"> '+escape(choice)+'</label>').join('')+
      '</fieldset><button type="submit">Check answer</button></form>'+result('automation-quiz-result')):'');
  let exercise;
  function mount(){
    exercise?.abort();exercise=new AbortController();
    scenario.render(context(pageEl('automation-live-lab'),exercise.signal));
  }
  signal.addEventListener('abort',()=>exercise?.abort(),{once:true});mount();
  pageEl('automation-reset').addEventListener('click',()=>{mount();announce('Exercise reset');},{signal});
  if(!code)return;
  const bookmark=pageEl('automation-bookmark'),complete=pageEl('automation-complete');
  function paint(){
    const saved=learning.bookmarks.has(key),done=learning.completed.has(key);
    bookmark.setAttribute('aria-pressed',String(saved));bookmark.textContent=saved?'Remove bookmark':'Bookmark lesson';
    complete.setAttribute('aria-pressed',String(done));complete.textContent=done?'Mark lesson incomplete':'Mark lesson complete';
    pageEl('automation-lesson-status').textContent=done?'Lesson completed':'Lesson in progress';
    const completed=scenarios.filter(item=>learning.completed.has(automationLessonRoute(course,item.id))).length;
    const progress=pageEl('automation-progress');
    progress.value=completed;progress.previousElementSibling.querySelector('p').textContent=progress.max+' published '+(progress.max===1?'lesson':'lessons')+' · '+completed+' completed';
  }
  paint();
  bookmark.addEventListener('click',()=>{learning.toggle(learning.bookmarks,key);paint();},{signal});
  complete.addEventListener('click',()=>{learning.toggle(learning.completed,key);paint();},{signal});
  pageEl('automation-quiz').addEventListener('submit',event=>{
    event.preventDefault();
    const answer=event.currentTarget.querySelector(':checked');
    pageEl('automation-quiz-result').textContent=!answer?'Choose an answer.':answer.value==='0'?'Correct. '+scenario.quiz[1]:'Try again. Check the expected behavior.';
  },{signal});
}

function downloadNotes(course,topics){
  const fence=String.fromCharCode(96).repeat(3);
  const text=['# '+course.title,course.language.setup,course.options.config,
    '## Setup',fence+'\n'+course.options.install+'\n'+fence,
    '## Run',fence+'\n'+course.options.run+'\n'+fence,
    '## Test frameworks',course.options.frameworks.join(', '),
    '## Syllabus',...automationSyllabus[course.tool.id].map((unit,index)=>'### '+levels[index]+'\n'+unit.map(line=>'- '+line).join('\n')),
    ...topics.map(item=>'## '+item.title+'\n\n'+explainExample(course,item.id)+'\n\n'+fence+'\n'+automationExample(course,item.id)+'\n'+fence)].join('\n\n');
  const url=URL.createObjectURL(new Blob([text+'\n'],{type:'text/markdown;charset=utf-8'}));
  const link=document.createElement('a');link.href=url;link.download='jarvis-'+course.id.replace('/','-')+'.md';link.click();
  setTimeout(()=>URL.revokeObjectURL(url),1000);
}
