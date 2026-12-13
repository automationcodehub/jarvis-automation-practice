import {escape,button,field,select,result,highlightCode} from './ui.js';
import {testingModules} from './testing-catalog.js';
import {exerciseMarkup,bindTestingExercise} from './testing-exercises.js';

const levels=['Beginner','Intermediate','Advanced'];
const pageSections=['Overview','Syllabus','Learning','Practice','Assessment','Downloads'];
const badge=label=>'<span class="badge">'+escape(label)+'</span>';
const p=value=>'<p>'+escape(value)+'</p>';
const list=values=>'<ul>'+values.map(value=>'<li>'+escape(value)+'</li>').join('')+'</ul>';
const section=(title,body,id='')=>'<section class="panel testing-section"'+(id?' id="'+id+'" tabindex="-1"':'')+'><h2>'+escape(title)+'</h2>'+body+'</section>';
const header=(title,description='')=>'<div class="module-heading"><h1>'+escape(title)+'</h1>'+(description?p(description):'')+'</div>';
const coursePath=(course,section)=>course.href+(section==='overview'?'':'?section='+section);
const breadcrumbs=trail=>'<nav class="breadcrumbs" aria-label="Breadcrumb"><ol><li><a href="#dashboard">Dashboard</a></li>'+
  trail.map(([title,href])=>'<li>'+(href?'<a href="'+escape(href)+'">'+escape(title)+'</a>':'<span aria-current="page">'+escape(title)+'</span>')+'</li>').join('')+'</ol></nav>';
const courseTrail=(module,course,topic)=>[['Software Testing','#category/testing'],[module.title,module.href],
  ...(course?[[course.title,course.href]]:[]),...(topic?[['Syllabus',coursePath(course,'syllabus')],[topic.title]]:[])];
function trailWithCurrent(module,course){
  const trail=courseTrail(module,course);
  trail[trail.length-1][1]=null;
  return breadcrumbs(trail);
}
const progress=(done,max,label)=>max?'<p>'+done+' of '+max+' '+label+' completed.</p><progress value="'+done+'" max="'+max+'" aria-label="'+escape(label+' completed')+'"></progress>':
  '<p>No detailed lessons published yet. Completion opens as lessons are published.</p>';
const startingLevel=course=>/(?:fundamentals|complete manual|for testers|practice lab)/i.test(course.title)?'Beginner':
  /(?:framework|engineering|reporting|real-time projects)/i.test(course.title)?'Advanced':'Intermediate';

export function renderTestingPage({root,route,params,signal,icon,learning,announce,labCompleted}) {
  const {module,course,topic}=route;
  if(!module){
    root.innerHTML=breadcrumbs([['Software Testing']])+header('Software Testing','Choose one of seven tracks to browse courses, syllabuses and practice.')+
      '<div class="hub-category-grid testing-module-grid" data-testid="testing-module-cards">'+testingModules.map(item=>
        '<a class="hub-card hub-category-card testing-module-card" data-testid="testing-module-'+item.id+'" href="'+item.href+'">'+icon(item.icon)+
        '<h2>'+escape(item.title)+'</h2>'+p(item.description)+'<small>'+item.courses.length+' courses <span aria-hidden="true">↗</span></small></a>').join('')+'</div>';
    return;
  }
  if(!course){renderModule(root,module,signal);return;}
  if(topic){renderTopic({root,module,course,topic,signal,learning,announce});return;}
  renderCourse({root,module,course,params,signal,learning,labCompleted,announce});
}

function renderModule(root,module,signal) {
  root.innerHTML=trailWithCurrent(module)+header(module.title,module.description)+
    '<div class="row testing-filters">'+field('testing-course-search','Search courses','search','placeholder="Course or topic"')+
    select('testing-course-difficulty','Starting difficulty',['All',...levels])+'</div>'+
    '<div id="testing-course-cards" class="card-grid" data-testid="testing-course-cards" aria-live="polite"></div>';
  const search=root.querySelector('#testing-course-search');
  const filter=root.querySelector('#testing-course-difficulty');
  function draw(){
    const words=search.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    const hits=module.courses.filter(course=>(filter.value==='All'||startingLevel(course)===filter.value)&&
      words.every(word=>[course.title,...course.topics.map(topic=>topic.title)].join(' ').toLowerCase().includes(word)));
    root.querySelector('#testing-course-cards').innerHTML=hits.map(course=>
      '<a class="hub-card" data-testid="testing-course-'+course.id+'" href="'+course.href+'"><div class="row">'+badge(startingLevel(course))+badge(course.lab?'Practice available':course.published.length?'Lessons available':'Syllabus available')+'</div>'+
      '<h2>'+escape(course.title)+'</h2>'+p(course.topics.length+' syllabus topics · '+(course.lab?'11 existing practice modules':course.published.length+' published lessons'))+'</a>').join('')||'<p>No courses match the search and filter.</p>';
  }
  search.addEventListener('input',draw,{signal});
  filter.addEventListener('change',draw,{signal});
  draw();
}

function renderCourse({root,module,course,params,signal,learning,labCompleted,announce}) {
  const requested=params.get('section');
  const active=pageSections.find(item=>item.toLowerCase()===requested)?.toLowerCase()??'overview';
  const done=course.lab?course.topics.filter(topic=>labCompleted.has(topic.id)).length:course.published.filter(topic=>learning.completed.has(topic.storage)).length;
  const topics=course.published;
  const related=module.courses.flatMap(item=>item.published).find(topic=>topic.lesson.exercise&&typeof topic.lesson.exercise==='string');
  const summary=course.lab?'Follow eleven hands-on automation modules with lessons, scenarios and resettable exercises.':
    'Follow a staged syllabus from '+course.units[0].topics[0].title+' through '+course.units[2].topics.at(-1).title+'.';
  root.innerHTML=trailWithCurrent(module,course)+header(course.title,summary)+
    '<div class="row module-actions"><a href="'+module.href+'">Back to '+escape(module.title)+'</a>'+badge(startingLevel(course)+' entry level')+'</div>'+
    '<nav class="testing-tabs row" aria-label="Course sections">'+pageSections.map(label=>{
      const id=label.toLowerCase();
      return '<a href="'+coursePath(course,id)+'"'+(id===active?' aria-current="page"':'')+'>'+label+'</a>';
    }).join('')+'</nav>'+
    section('Course progress',progress(done,course.lab?course.topics.length:topics.length,course.lab?'practice modules':'published lessons'))+
    '<div id="testing-course-panel"></div>';
  const panel=root.querySelector('#testing-course-panel');
  if(active==='overview'){
    const first=course.units[0].topics[0].title;
    const middle=course.units[1].topics[0].title;
    const last=course.units[2].topics[0].title;
    const outcomes=['Explain '+first+'.','Apply '+middle+' to a controlled test scenario.','Review evidence for '+last+' and communicate the result.'];
    panel.innerHTML='<div class="hub-lesson-grid">'+
      section('Course overview',p(summary))+
      section('What, Why, When and How','<dl class="testing-definitions"><dt>What</dt><dd>'+escape(course.title)+'</dd><dt>Why</dt><dd>'+escape(module.description)+'</dd><dt>When</dt><dd>Use this path when your work calls for '+escape(first.toLowerCase())+' or related checks.</dd><dt>How</dt><dd>Work through the three syllabus stages, then compare results against the stated expectations.</dd></dl>')+
      section('Learning objectives',list(outcomes))+
      section('Prerequisites',p(course.guide.prerequisites))+
      section('Installation and configuration',p(course.guide.setup)+referenceLink(course))+
      section('Architecture and workflow',flow([first,middle,last,'Review evidence']))+
      section('Advantages and disadvantages',p(course.guide.tradeoffs))+
      section('Technology comparison',p(course.guide.comparison))+
      section('Student assignment',p('Choose a fictional scenario. Describe how you would apply '+middle+', specify one positive and one negative outcome, and record expected evidence.'))+
      section('Troubleshooting',p('If a result disagrees with the requirement, record the fixture, environment and exact steps. Check that your test data is isolated before repeating the check.'))+
      '</div>'+syllabusMarkup(course,learning,labCompleted,'overview');
  }else if(active==='syllabus'){
    panel.innerHTML=syllabusMarkup(course,learning,labCompleted,'syllabus');
  }else if(active==='learning'){
    panel.innerHTML=section('Published learning content',course.lab?topicLinks(course.topics,()=> 'Open practice module'):
      topics.length?topicLinks(topics,topic=>learning.completed.has(topic.storage)?'Completed':topic.level):p('The syllabus is available now. Detailed lessons are Coming Soon.'));
  }else if(active==='practice'){
    panel.innerHTML=section('Practice lab',(course.practice?'<p><a class="primary" href="'+course.practice+'">'+(course.lab?'Open all 11 practice modules':course.practice==='#api'?'Open the in-browser mock API lab':'Open related Automation Practice Lab')+'</a></p>':'')+
      (course.lab?topicLinks(course.topics,()=> 'Open practice module'):topics.length?topicLinks(topics,()=> 'Lesson with browser exercise'):
      related?'<p>Related exercise from this testing track</p>'+topicLinks([related],()=> 'Published browser exercise'):p('Exercises for this course are Coming Soon.')));
  }else if(active==='assessment'){
    panel.innerHTML=section('MCQ assessments',topics.length?topicLinks(topics,()=> 'Lesson with MCQ assessment'):
      p(course.lab?'Open a practice module to use its existing test cases, examples and assignments.':'MCQ assessments will be published with the detailed lessons.')+
      (course.lab?topicLinks(course.topics,()=> 'Open practice module'):''));
  }else{
    panel.innerHTML=section('Downloadable Markdown notes',
      p('The course file contains its syllabus and the currently published detailed notes.')+button('testing-course-notes','Download course notes (.md)')+
      (topics.length?topicLinks(topics,()=> 'Individual lesson notes available'):''));
    panel.querySelector('#testing-course-notes').addEventListener('click',()=>{
      const lines=['# '+course.title,summary,'## Learning syllabus',...course.units.flatMap(unit=>['### '+unit.level,
        ...unit.topics.map(topic=>'- '+topic.title+' — '+(topic.lesson?'Published':topic.practice?'Existing practice module':'Syllabus only'))]),
        ...topics.map(topic=>lessonNotes(topic))];
      downloadMarkdown(course.id,lines.join('\n\n'));announce('Course notes download started');
    },{signal});
  }
  const filter=root.querySelector('#testing-topic-filter');
  if(filter)filter.addEventListener('change',()=>{
    for(const group of root.querySelectorAll('[data-syllabus-level]')){
      group.hidden=filter.value!=='All'&&group.dataset.syllabusLevel!==filter.value;
      if(filter.value!=='All'&&!group.hidden)group.open=true;
    }
  },{signal});
}

function syllabusMarkup(course,learning,labCompleted,origin) {
  return section('Complete syllabus',
    p(origin==='overview'?'Open a level to view its complete topic list.':'Expand each level to see its topics and lesson availability.')+
    (origin==='syllabus'?select('testing-topic-filter','Topic difficulty',['All',...levels]):'')+
    course.units.map((unit,index)=>'<details class="testing-unit" data-syllabus-level="'+unit.level+'"'+(index===0?' open':'')+'>'+
      '<summary>'+unit.level+' · '+unit.topics.length+' topics</summary>'+
      topicLinks(unit.topics,topic=>{
        if(topic.practice)return labCompleted.has(topic.id)?'Practice completed':'Practice available';
        return topic.lesson?(learning.completed.has(topic.storage)?'Completed':'Published'):'Coming Soon';
      })+'</details>').join(''));
}
const topicLinks=(topics,label)=>'<ul class="testing-topic-list">'+topics.map(topic=>
  '<li><a href="'+topic.href+'">'+escape(topic.title)+'</a>'+badge(label(topic))+'</li>').join('')+'</ul>';
const flow=values=>'<ol class="hub-flow" aria-label="Workflow">'+values.map(value=>'<li>'+escape(value)+'</li>').join('')+'</ol>';
const referenceLink=course=>course.guide.reference?'<p><a href="'+course.guide.reference[1]+'" target="_blank" rel="noopener">'+escape(course.guide.reference[0])+'</a></p>':'';

function renderTopic({root,module,course,topic,signal,learning,announce}) {
  const lesson=topic.lesson;
  root.innerHTML=breadcrumbs(courseTrail(module,course,topic))+header(topic.title,lesson?.overview)+
    '<div class="row module-actions">'+badge(topic.level)+badge(lesson?'Published':'Coming Soon')+
    button('testing-bookmark','Bookmark topic','aria-pressed="'+learning.bookmarks.has(topic.storage)+'"')+
    '<a href="'+coursePath(course,'syllabus')+'">Back to syllabus</a></div>';
  learning.visit(topic.storage);
  const bookmark=root.querySelector('#testing-bookmark');
  function paintBookmark(){
    const saved=learning.bookmarks.has(topic.storage);
    bookmark.textContent=saved?'Remove bookmark':'Bookmark topic';
    bookmark.setAttribute('aria-pressed',String(saved));
  }
  paintBookmark();
  bookmark.addEventListener('click',()=>{
    learning.toggle(learning.bookmarks,topic.storage);
    paintBookmark();announce(learning.bookmarks.has(topic.storage)?'Topic bookmarked':'Bookmark removed');
  },{signal});
  if(!lesson){
    root.insertAdjacentHTML('beforeend',section('Syllabus topic',p('This topic is part of '+course.title+'. Its learning content, practice and assessment are Coming Soon.')));
    return;
  }
  const practice=lesson.practice??course.practice;
  root.insertAdjacentHTML('beforeend','<div class="row module-actions testing-jumps" aria-label="Lesson actions">'+
    button('testing-jump-practice','Go to practice','data-jump="testing-practice"')+
    button('testing-jump-quiz','Go to assessment','data-jump="testing-assessment"')+
    button('testing-jump-download','Go to download','data-jump="testing-download"')+'</div>'+
    '<div class="hub-lesson-grid testing-lesson-grid">'+
    section('What, Why, When and How','<dl class="testing-definitions">'+[['What',lesson.overview],['Why',lesson.why],['When',lesson.when],['How',lesson.how]].map(([term,value])=>'<dt>'+term+'</dt><dd>'+escape(value)+'</dd>').join('')+'</dl>')+
    section('Learning objectives',list([lesson.how,'Explain the expected outcome of the positive and negative cases.']))+
    section('Prerequisites and setup',p(course.guide.prerequisites)+p(course.guide.setup)+referenceLink(course))+
    section('Architecture diagram',flow(lesson.diagram))+
    section('Detailed concepts',list(lesson.concepts))+
    section('Methods, commands and syntax',p(lesson.command)+(lesson.syntax?'<pre tabindex="0"><code>'+highlightCode(lesson.syntax)+'</code></pre>':''))+
    section('Example and line-by-line explanation',button('testing-copy','Copy code','data-copy="testing-code"')+'<pre tabindex="0"><code id="testing-code">'+highlightCode(lesson.code)+'</code></pre>'+
      '<ol>'+lesson.explanation.map(line=>'<li>'+escape(line)+'</li>').join('')+'</ol>')+
    section('Real-time scenario',p(lesson.scenario))+
    section('Positive and negative test cases','<dl class="testing-definitions"><dt>Positive</dt><dd>'+escape(lesson.positive)+'</dd><dt>Negative</dt><dd>'+escape(lesson.negative)+'</dd></dl>')+
    section('Advantages, disadvantages and comparison',p(course.guide.tradeoffs)+p(course.guide.comparison))+
    section('Practice lab',exerciseMarkup(lesson)+(practice?'<p><a href="'+practice+'">'+(practice==='#api'?'Open related in-browser mock API lab':'Open related Automation Practice Lab')+'</a></p>':''),'testing-practice')+
    section('Interview question and answer','<h3>'+escape(lesson.interview[0])+'</h3>'+p(lesson.interview[1]))+
    section('Memory trick',p(lesson.memory))+
    section('Student assignment',p(lesson.assignment))+
    section('MCQ assessment',quizMarkup(lesson.quiz),'testing-assessment')+
    section('Troubleshooting',p(lesson.troubleshooting))+
    section('Downloadable Markdown notes',button('testing-download-notes','Download lesson notes (.md)'),'testing-download')+
    section('Topic progress',button('testing-complete','Mark topic complete')+result('testing-progress'))+
    '</div>');
  bindTestingExercise(root,lesson,signal);
  for(const control of root.querySelectorAll('[data-jump]'))control.addEventListener('click',()=>{
    const target=root.querySelector('#'+control.dataset.jump);
    target.focus({preventScroll:true});target.scrollIntoView({block:'start'});
  },{signal});
  const quiz=root.querySelector('#testing-quiz');
  quiz.addEventListener('submit',event=>{
    event.preventDefault();
    const answer=quiz.querySelector('[name=testing-answer]:checked');
    root.querySelector('#testing-quiz-result').textContent=!answer?'Choose an answer.':
      Number(answer.value)===lesson.quiz.correct?'Correct. '+lesson.quiz.explanation:'Try again. Revisit the detailed concepts.';
  },{signal});
  const complete=root.querySelector('#testing-complete');
  function paintCompletion(){
    const done=learning.completed.has(topic.storage);
    complete.setAttribute('aria-pressed',String(done));
    complete.textContent=done?'Mark topic incomplete':'Mark topic complete';
    root.querySelector('#testing-progress').textContent=done?'Topic completed':'Topic in progress';
  }
  paintCompletion();
  complete.addEventListener('click',()=>{learning.toggle(learning.completed,topic.storage);paintCompletion();},{signal});
  root.querySelector('#testing-download-notes').addEventListener('click',()=>{
    downloadMarkdown(topic.id,lessonNotes(topic));announce('Lesson notes download started');
  },{signal});
}

function quizMarkup(quiz){
  return '<form id="testing-quiz"><fieldset><legend>'+escape(quiz.question)+'</legend>'+quiz.options.map((option,index)=>
    '<label class="hub-answer"><input type="radio" name="testing-answer" value="'+index+'"> '+escape(option)+'</label>').join('')+
    '</fieldset><button type="submit">Check answer</button></form>'+result('testing-quiz-result');
}
function lessonNotes({title,lesson}){
  return ['# '+title,lesson.overview,'## Concepts',...lesson.concepts.map(concept=>'- '+concept),
    '## Method and syntax',lesson.command,'## Example','```\n'+lesson.code+'\n```','## Line-by-line explanation',
    ...lesson.explanation.map((line,index)=>(index+1)+'. '+line),'## Positive and negative cases',
    '- Positive: '+lesson.positive,'- Negative: '+lesson.negative,'## Assignment',lesson.assignment,'## Troubleshooting',lesson.troubleshooting].join('\n\n');
}
function downloadMarkdown(id,body){
  const url=URL.createObjectURL(new Blob([body+'\n'],{type:'text/markdown;charset=utf-8'}));
  const anchor=document.createElement('a');anchor.href=url;anchor.download='jarvis-'+id+'.md';anchor.click();
  setTimeout(()=>URL.revokeObjectURL(url),1000);
}
