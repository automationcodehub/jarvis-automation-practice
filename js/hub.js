import {hubCatalog,categoryRoute,learnRoute,difficulties} from './hub-catalog.js';
import {courses} from './hub-lessons.js';
import {modules} from './catalog.js';
import {escape,button,field,result,select,highlightCode} from './ui.js';
import {testingModules,testingSearch,resolveTesting} from './testing-catalog.js';
import {renderTestingPage} from './testing-pages.js';
import {automationIndex,automationPublished,resolveAutomation,renderAutomation} from './automation-pages.js';
import {studioIndex} from './studio-view.js';
import {explorerSearchItems} from './explorer-registry.js';
import {createExplorer} from './explorer-view.js';

const icons = {
  code:'M8 6 2 12l6 6m8-12 6 6-6 6M14 4l-4 16',
  check:'M8 3H5v18h14V3h-3M8 2h8v4H8zm0 11 3 3 5-6',
  layers:'m12 2 10 5-10 5L2 7zm-10 10 10 5 10-5M2 17l10 5 10-5',
  branch:'M6 7v10m12-10v2a5 5 0 0 1-5 5H6m2-9a2 2 0 1 1-4 0 2 2 0 0 1 4 0zm12 0a2 2 0 1 1-4 0 2 2 0 0 1 4 0zM8 19a2 2 0 1 1-4 0 2 2 0 0 1 4 0z',
  pipeline:'M2 5h5v5H2zm7 5h5v5H9zm8 5h5v5h-5zM7 7.5h5V10m2 2.5h5V15',
  cloud:'M7 18a5 5 0 1 1 1-10 6 6 0 0 1 11 3 3.5 3.5 0 0 1 0 7z',
  database:'M4 6v12c0 5 16 5 16 0V6M4 12c0 5 16 5 16 0M4 6c0-5 16-5 16 0S4 11 4 6Z',
  activity:'M2 12h5l3-8 4 16 3-8h5',
  server:'M3 4h18v6H3zm0 10h18v6H3zm4-7h.01M7 17h.01m6-10h5m-5 10h5',
  box:'m12 2 9 5v10l-9 5-9-5V7zm-9 5 9 5 9-5M12 12v10M7 5l10 5',
  network:'M9 3h6v5H9zm-7 13h6v5H2zm14 0h6v5h-6zm-4-8v4m-7 4v-4h14v4',
  terminal:'M2 4h20v16H2zm4 4 4 4-4 4m6 0h6',
  shield:'M12 2l8 4v6c0 5-4 8-8 10-4-2-8-5-8-10V6zm-4 10 3 3 5-6',
  tools:'m3 18 8-8a6 6 0 0 1 8-7l-3 3 2 2 3-3a6 6 0 0 1-7 8l-8 8z',
  list:'M9 5h12M9 12h12M9 19h12M3 5h2M3 12h2M3 19h2',
  briefcase:'M2 7h20v14H2zm6 0V3h8v4M2 13h20m-12-2v4h4v-4z',
  chat:'M3 3h18v13H9l-6 5zm4 6h10m-10 3h7',
  book:'M12 5c-3-3-6-3-10-2v16c4-1 7-1 10 2 3-3 6-3 10-2V3c-4-1-7-1-10 2zm0 0v16'
};
const icon = name => '<svg class="hub-icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="'+icons[name]+'"/></svg>';
const items = [];
for (const category of hubCatalog) {
  items.push({type:'Category',title:category.title,description:category.description,href:categoryRoute(category.id)});
  for (const tech of category.technologies) {
    const course=courses[category.id+'/'+tech.id];
    items.push({type:'Technology',title:tech.title,description:category.title,href:tech.href});
    for (const topic of course?.topics ?? []) {
      items.push({type:'Topic',title:topic.title,description:tech.title+' · '+topic.level,href:learnRoute(category.id,tech.id,topic.id),keywords:topic.concepts?.join(' ') ?? ''});
    }
  }
}
for (const module of modules) items.push({
  type:'Practice module',title:module.title,description:module.description,href:'#'+module.id,
  keywords:[module.concept,module.how,module.use,module.assignment,...module.positive,...module.negative].join(' ')
});
items.push(...testingSearch,...automationIndex,...studioIndex,...explorerSearchItems);
const byHref=new Map(items.map(item=>[item.href,item]));
const readyTopics=new Set(hubCatalog.flatMap(category=>category.technologies.flatMap(tech=>
  (courses[category.id+'/'+tech.id]?.topics ?? []).filter(topic=>!topic.status).map(topic=>learnRoute(category.id,tech.id,topic.id)))));
for (const href of automationPublished) readyTopics.add(href);
for (const item of studioIndex) readyTopics.add(item.href);
for (const module of testingModules) {
  for (const course of module.courses) for (const topic of course.published) readyTopics.add(topic.storage);
}
const storageKey='jarvis-hub-learning-v1';

const badge = label => '<span class="badge">'+escape(label)+'</span>';
const headings = (title,description) => '<div class="module-heading"><h1>'+escape(title)+'</h1>'+(description?'<p>'+escape(description)+'</p>':'')+'</div>';
const crumbs = trail => '<nav class="breadcrumbs" aria-label="Breadcrumb"><ol><li><a href="#dashboard">Dashboard</a></li>'+trail.map(([label,href])=>'<li>'+(href?'<a href="'+escape(href)+'">'+escape(label)+'</a>':'<span aria-current="page">'+escape(label)+'</span>')+'</li>').join('')+'</ol></nav>';
const linkCard = (item,status='') => '<a class="hub-card hub-link-card" href="'+escape(item.href)+'"><div class="row">'+badge(item.type)+(status?badge(status):'')+'</div><h3>'+escape(item.title)+'</h3><p>'+escape(item.description)+'</p></a>';
const listLinks = values => values.length?'<ul class="hub-link-list">'+values.map(href=>'<li><a href="'+escape(href)+'">'+escape(byHref.get(href).title)+'</a><small>'+escape(byHref.get(href).description)+'</small></li>').join('')+'</ul>':'<p>No topics yet.</p>';
const section = (title,body) => '<section class="panel hub-section"><h2>'+escape(title)+'</h2>'+body+'</section>';
const paragraph = value => '<p>'+escape(value)+'</p>';

export function createHub({root,storage,announce,labCompleted}) {
  const saved=readState();
  const bookmarks=new Set(saved.bookmarks);
  const completed=new Set(saved.completed);
  let recent=saved.recent;
  const explorer=createExplorer({root,storage,announce,progressFor(item){
    const linked=[...readyTopics].filter(route=>route.startsWith(item.href+'/')||route.startsWith(item.href+'?'));
    return {total:linked.length,done:linked.filter(route=>completed.has(route)).length};
  }});

  function readState() {
    let data;
    try { data=JSON.parse(storage.get(storageKey)); } catch { /* Use empty collections. */ }
    const read=(key,valid)=>[...new Set(Array.isArray(data?.[key])?data[key].filter(valid):[])];
    const topic=href=>byHref.get(href)?.type==='Topic';
    return {bookmarks:read('bookmarks',topic),completed:read('completed',href=>readyTopics.has(href)),recent:read('recent',topic).slice(0,8)};
  }

  function save() {
    storage.set(storageKey,JSON.stringify({bookmarks:[...bookmarks],completed:[...completed],recent}));
  }

  const learning={
    bookmarks,completed,
    visit(href){recent=[href,...recent.filter(item=>item!==href)].slice(0,8);save();},
    toggle(collection,href){if(collection.has(href))collection.delete(href);else collection.add(href);save();}
  };

  function dashboard() {
    root.innerHTML='<section class="hub-hero"><div class="hero-copy"><div class="eyebrow">JARVIS TECHNOLOGY</div><h1>IT Learning &amp;<br><span>Practice Hub</span></h1><p>Explore technology learning paths and build practical skills in the Automation Practice Lab.</p><div class="row"><a class="primary" href="#lab">Open Automation Practice Lab</a><a class="hub-secondary" href="#explorer" data-testid="dashboard-explorer">Technology Explorer</a><a class="hub-secondary" href="#my-learning">My learning</a></div></div><div class="radar" aria-hidden="true"><i></i></div></section>'+
      '<section class="hub-stats" aria-label="Hub overview"><div class="hub-stat"><strong>'+hubCatalog.length+'</strong><small>Learning categories</small></div><div class="hub-stat"><strong>'+modules.length+'</strong><small>Automation modules</small></div><div class="hub-stat"><strong>'+completed.size+' / '+readyTopics.size+'</strong><small>Published topics completed</small><progress value="'+completed.size+'" max="'+readyTopics.size+'" aria-label="Learning progress"></progress></div></section>'+
      '<section aria-labelledby="hub-categories-title"><div class="section-head"><h2 id="hub-categories-title">Explore categories</h2></div><div class="hub-category-grid">'+hubCatalog.map(category=>'<a class="hub-card hub-category-card" data-testid="category-card-'+category.id+'" href="'+categoryRoute(category.id)+'">'+icon(category.icon)+'<h3>'+escape(category.title)+'</h3><p>'+escape(category.description)+'</p><small>'+category.technologies.length+' catalog entries <span aria-hidden="true">↗</span></small></a>').join('')+'</div></section>'+
      '<div class="hub-dashboard-bottom">'+section('Recently viewed topics',listLinks(recent.slice(0,4)))+'<div id="legacy-lab-preview"></div></div>';
    return root.querySelector('#legacy-lab-preview');
  }

  function categoryPage(category) {
    root.innerHTML=crumbs([[category.title]])+headings(category.title,category.description)+
      '<div class="card-grid" data-testid="technology-list">'+category.technologies.map(tech=>{
        const course=courses[category.id+'/'+tech.id];
        const isLab=tech.id==='automation-practice-lab';
        const status=isLab?'Practice available':course?(course.topics.some(topic=>topic.status)?'Starter lessons available':'Starter path available'):'Coming Soon';
        return linkCard({href:tech.href,title:tech.title,type:isLab?'Practice lab':'Learning path',description:isLab?'11 hands-on modules with working exercises and automation examples.':course?.overview ?? 'Full learning materials are planned.'},status);
      }).join('')+'</div>';
  }

  function technologyPage(category,tech,course,signal) {
    root.innerHTML=crumbs([[category.title,categoryRoute(category.id)],[tech.title]])+headings(tech.title,course?.overview)+
      (tech.practice?'<p><a href="#'+tech.practice+'">Open related Automation Practice Lab exercise</a></p>':'')+
      (course?section('Complete syllabus',select('hub-difficulty','Filter by difficulty',['All',...difficulties])+'<div id="hub-topics" class="card-grid" aria-live="polite"></div>'):
        section('Learning path status','<p><strong>Coming Soon</strong></p><p>This catalog entry is scheduled for a later content phase.</p>'));
    if(!course)return;
    const filter=root.querySelector('#hub-difficulty');
    function draw(){
      root.querySelector('#hub-topics').innerHTML=course.topics.filter(topic=>filter.value==='All'||topic.level===filter.value).map(topic=>{
        const href=learnRoute(category.id,tech.id,topic.id);
        return linkCard({href,title:topic.title,type:topic.level,description:topic.overview ?? 'Lesson material is being prepared.'},completed.has(href)?'Completed':topic.status);
      }).join('')||'<p>No topics at this difficulty.</p>';
    }
    filter.addEventListener('change',draw,{signal});draw();
    root.insertAdjacentHTML('beforeend',section('Prerequisites',paragraph(course.prerequisites))+section('Installation and configuration',paragraph(course.setup)));
  }

  function topicPage(category,tech,course,topic,signal) {
    const href=learnRoute(category.id,tech.id,topic.id);
    learning.visit(href);
    root.innerHTML=crumbs([[category.title,categoryRoute(category.id)],[tech.title,tech.href],[topic.title]])+
      headings(topic.title,topic.overview)+
      '<div class="row module-actions">'+badge(topic.level)+button('hub-bookmark','Bookmark topic','aria-pressed="'+bookmarks.has(href)+'"')+'<a href="'+tech.href+'">Back to syllabus</a></div>';
    const bookmark=root.querySelector('#hub-bookmark');
    function paintBookmark(){
      bookmark.textContent=bookmarks.has(href)?'Remove bookmark':'Bookmark topic';
      bookmark.setAttribute('aria-pressed',String(bookmarks.has(href)));
    }
    paintBookmark();
    bookmark.addEventListener('click',()=>{
      if(bookmarks.has(href))bookmarks.delete(href);else bookmarks.add(href);
      save();paintBookmark();announce(bookmarks.has(href)?'Topic bookmarked':'Bookmark removed');
    },{signal});
    if(topic.status){
      root.insertAdjacentHTML('beforeend',section('Lesson status','<p><strong>'+escape(topic.status)+'</strong></p><p>Lesson content and assessment are being prepared.</p>'));
      return;
    }

    function snippet(id,value){
      return button('hub-copy-'+id,'Copy '+id,'data-copy="hub-'+id+'"')+'<pre tabindex="0"><code id="hub-'+id+'">'+highlightCode(value)+'</code></pre>';
    }
    const lessonBlocks=[
      ['Overview',paragraph(topic.overview)],
      ['Complete syllabus','<p><a href="'+tech.href+'">View all '+escape(tech.title)+' topics</a></p>'],
      ['Prerequisites',paragraph(course.prerequisites)],
      ['Installation and configuration',paragraph(course.setup)],
      ['Detailed concepts','<ul>'+topic.concepts.map(concept=>'<li>'+escape(concept)+'</li>').join('')+'</ul>'],
      ['Architecture diagram','<ol class="hub-flow" aria-label="Workflow from input to outcome">'+topic.diagram.map(step=>'<li>'+escape(step)+'</li>').join('')+'</ol>'],
      ['Syntax and commands',snippet('syntax',topic.syntax)],
      ['Coding example',snippet('code',topic.code)],
      ['Real-time scenario',paragraph(topic.scenario)],
      ['Interactive practice lab',exerciseMarkup(topic.exercise)+(tech.practice?'<p><a href="#'+tech.practice+'">Try the related Automation Practice Lab exercise</a></p>':'')],
      ['Advantages and disadvantages',paragraph(course.advantages)+paragraph(course.limitations)],
      ['Technology comparison',paragraph(course.comparison)],
      ['Best practices',paragraph(course.practices)],
      ['Memory trick',paragraph(topic.memory)],
      ['Interview question and answer','<h3>'+escape(topic.interview[0])+'</h3>'+paragraph(topic.interview[1])],
      ['Student assignment',paragraph(topic.assignment)],
      ['MCQ assessment',quizMarkup(topic.quiz)],
      ['Troubleshooting',paragraph(topic.troubleshooting)],
      ['Downloadable notes',button('hub-notes','Download lesson notes (.txt)')],
      ['Learning progress',button('hub-complete','Mark topic complete','aria-pressed="'+completed.has(href)+'"')+result('hub-progress')]
    ];
    root.insertAdjacentHTML('beforeend','<div class="hub-lesson-grid">'+lessonBlocks.map(([title,body])=>section(title,body)).join('')+'</div>');
    const el=id=>root.querySelector('#'+id);
    const bind=(id,event,fn)=>el(id).addEventListener(event,fn,{signal});
    bindExercise(el,bind,topic.exercise);

    bind('hub-quiz','submit',event=>{
      event.preventDefault();
      const chosen=event.currentTarget.querySelector(':checked');
      el('hub-quiz-result').textContent=!chosen?'Choose an answer.':Number(chosen.value)===topic.quiz.correct?'Correct. '+topic.quiz.explanation:'Try again. Review the concept above.';
    });
    function paintProgress(){
      el('hub-complete').textContent=completed.has(href)?'Mark topic incomplete':'Mark topic complete';
      el('hub-complete').setAttribute('aria-pressed',String(completed.has(href)));
      el('hub-progress').textContent=completed.has(href)?'Topic completed':'Topic in progress';
    }
    paintProgress();
    bind('hub-complete','click',()=>{
      if(completed.has(href))completed.delete(href);else completed.add(href);
      save();paintProgress();
    });
    bind('hub-notes','click',()=>{
      const notes=[topic.title,topic.overview,...topic.concepts,topic.syntax,topic.code,topic.scenario,topic.memory,topic.assignment,topic.troubleshooting].join('\n\n');
      const url=URL.createObjectURL(new Blob([notes],{type:'text/plain;charset=utf-8'}));
      const download=document.createElement('a');
      download.href=url;download.download='jarvis-'+topic.id+'.txt';
      download.click();
      setTimeout(()=>URL.revokeObjectURL(url),1000);
    });
  }

  function searchPage(query) {
    const words=query.toLowerCase().trim().split(/\s+/).filter(Boolean);
    const matches=words.length?items.filter(item=>words.every(word=>[item.title,item.description,item.keywords].join(' ').toLowerCase().includes(word))):[];
    const found=[...new Map(matches.reverse().map(item=>[item.href,item])).values()].reverse();
    root.innerHTML=crumbs([['Search']])+headings('Search the hub',query?'Results for “'+query+'”':'Search for a category, technology, topic or practice module.')+
      '<p role="status">'+(words.length?found.length+' matching '+(found.length===1?'result':'results'):'Enter a search term in the header.')+'</p>'+
      '<p><a href="#explorer'+(query?'?'+escape(new URLSearchParams({q:query}).toString()):'')+'">Refine in Technology Explorer</a></p><div class="card-grid" data-testid="hub-search-results">'+found.map(item=>linkCard(item)).join('')+'</div>';
  }

  function render(route,signal) {
    const [path,parameters='']=route.split('?');
    const [kind,cid,tid,topicId,...extra]=path.split('/');
    const params=new URLSearchParams(parameters);
    if(explorer.render(path,params,signal))return true;
    const automation=resolveAutomation(path,storage);
    if(automation){
      renderAutomation({root,course:automation,params,signal,icon,learning,storage,announce});
      explorer.decorateExisting(path,params,signal);
      return true;
    }
    const testing=resolveTesting(path);
    if(testing){
      renderTestingPage({root,route:testing,params,signal,icon,learning,announce,labCompleted});
      explorer.decorateExisting(path,params,signal);
      return true;
    }
    if(path==='search'){
      searchPage(new URLSearchParams(parameters).get('q') ?? '');return true;
    }
    if(path==='my-learning'){
      root.innerHTML=crumbs([['My learning']])+headings('My learning','Your activity is saved in this browser.')+
        section('Learning progress','<p>'+completed.size+' of '+readyTopics.size+' published topics completed.</p><progress value="'+completed.size+'" max="'+readyTopics.size+'" aria-label="Published topic progress"></progress>'+listLinks([...completed]))+
        section('Bookmarks',listLinks([...bookmarks]))+section('Recently viewed topics',listLinks(recent));
      return true;
    }
    const category=hubCatalog.find(item=>item.id===cid);
    const tech=category?.technologies.find(item=>item.id===tid);
    const course=tech&&courses[cid+'/'+tid];
    const topic=course?.topics.find(item=>item.id===topicId);
    if(category&&kind==='category'&&!tid){categoryPage(category);return true;}
    if(tech&&kind==='learn'&&!extra.length&&(!topicId||topic)){
      if(topic)topicPage(category,tech,course,topic,signal);else{
        technologyPage(category,tech,course,signal);
        explorer.decorateExisting(path,params,signal);
      }
      return true;
    }
    return false;
  }
  return {dashboard,render};
}

function exerciseMarkup(exercise){
  return '<p>This browser exercise uses dummy values.</p>'+paragraph(exercise.prompt)+
    '<form id="hub-exercise" novalidate>'+(exercise.kind==='counter'?'':field('hub-exercise-value',escape(exercise.label),'number','step="1"'))+
    '<button id="hub-run" data-testid="hub-run" type="submit">'+(exercise.kind==='counter'?'Add one item':'Run exercise')+'</button> '+
    '<button id="hub-reset" data-testid="hub-reset" type="reset">Reset exercise</button></form>'+result('hub-exercise-result');
}

function bindExercise(el,bind,exercise) {
  let count=0;
  bind('hub-exercise','submit',event=>{
    event.preventDefault();
    const output=el('hub-exercise-result');
    if(exercise.kind==='counter'){output.textContent='Cart quantity: '+(++count);return;}
    const value=el('hub-exercise-value').valueAsNumber;
    if(exercise.kind==='boundary'){
      output.textContent=Number.isInteger(value)&&value>=1&&value<=10?'Quantity accepted':'Quantity rejected';return;
    }
    const isQuantity=exercise.kind==='quantity';
    const min=isQuantity?1:0, max=isQuantity?10:10000;
    output.textContent=!Number.isInteger(value)||value<min||value>max?'Enter a whole number from '+min+' to '+max+'.':
      isQuantity?'Total: '+value*120+' demo credits':'Delivery fee: '+(value>=500?0:40)+' demo credits';
  });
  bind('hub-exercise','reset',()=>{count=0;el('hub-exercise-result').textContent='';});
}

function quizMarkup(quiz){
  return '<form id="hub-quiz"><fieldset><legend>'+escape(quiz.question)+'</legend>'+quiz.options.map((option,i)=>
    '<label class="hub-answer"><input type="radio" name="hub-answer" value="'+i+'"> '+escape(option)+'</label>').join('')+
    '</fieldset><button type="submit">Check answer</button></form>'+result('hub-quiz-result');
}
