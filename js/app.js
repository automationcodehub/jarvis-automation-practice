import {modules} from './catalog.js';
import {renderLesson} from './lessons.js';
import {basics,forms,dropdowns,browser,actions} from './foundations.js';
import {waits,advanced,challenges} from './stateful.js';
import {tables,simulations} from './records.js';
import {api} from './mock-api.js';
import {context,escape,button,field} from './ui.js';
import {createHub} from './hub.js';
import {hubCatalog,categoryRoute} from './hub-catalog.js';

const renderers={basics,forms,dropdowns,browser,tables,actions,waits,advanced,projects:simulations,api,bugs:challenges};
const labFixtures=fetch('./data/practice-sample.json').then(response=>{
  if(!response.ok)throw new Error('Fixture unavailable');
  return response.json();
}).then(data=>data.records).catch(()=>null);
const byId=id=>document.getElementById(id);
const view=byId('view'), nav=byId('navigation'), shell=document.querySelector('.shell');
const mobile=matchMedia('(max-width: 700px)');
const storage={get(key){try{return localStorage.getItem(key);}catch{return null;}},set(key,value){try{localStorage.setItem(key,value);}catch{/* Browser persistence can be disabled. */}}};
let saved;
try{saved=JSON.parse(storage.get('jarvis-lab-progress'));}catch{saved=[];}
const completed=new Set(Array.isArray(saved)?saved.filter(id=>modules.some(module=>module.id===id)):[]);
const hub=createHub({root:view,storage,announce,labCompleted:completed});
const labRoute='learn/testing/automation-practice-lab';
const labCourse='#testing/automation/automation-practice-lab';
const labCrumbs='<li><a href="#category/testing">Software Testing</a></li><li><a href="#testing/automation">Automation Testing</a></li>';
let controller, resetCleanup, toastTimer;
let search='',category='All';

const number=i=>String(i+1).padStart(2,'0');
const moduleLink=(module,i)=>'<a href="#'+module.id+'"><span class="nav-number">'+number(i)+'</span>'+module.title+'</a>';
nav.innerHTML='<a href="#dashboard"><span class="nav-number">⌂</span>Dashboard</a>'+modules.map(moduleLink).join('');
byId('hub-navigation').innerHTML='<a href="#dashboard">Dashboard</a><a href="#explorer">Technology Explorer</a><a href="#my-learning">My learning</a><a href="#lab">Automation Practice Lab</a>';
byId('hub-category-navigation').innerHTML=hubCatalog.map(category=>'<a href="'+categoryRoute(category.id)+'">'+escape(category.title)+'</a>').join('');
const sidebarToggle=byId('sidebar-toggle');
const sidebarNav=byId('sidebar');
const toolbar=sidebarToggle.closest('.toolbar');
new ResizeObserver(()=>{
  document.documentElement.style.setProperty('--toolbar-height',toolbar.offsetHeight+'px');
}).observe(toolbar);
function sidebar(closed){
  if(closed&&sidebarNav.contains(document.activeElement))sidebarToggle.focus();
  shell.classList.toggle('collapsed',closed);
  sidebarToggle.setAttribute('aria-expanded',String(!closed));
}
sidebar(mobile.matches);
mobile.addEventListener('change',event=>sidebar(event.matches));
sidebarToggle.addEventListener('click',()=>{
  const opening=shell.classList.contains('collapsed');
  sidebar(!opening);
  if(opening&&mobile.matches)sidebarNav.querySelector('.brand').focus();
});
sidebarNav.addEventListener('click',event=>{
  if(mobile.matches&&event.target.closest('a')&&!event.ctrlKey&&!event.metaKey&&!event.shiftKey&&!event.altKey)sidebar(true);
});
document.addEventListener('keydown',event=>{
  if(event.key==='Escape'&&mobile.matches&&!shell.classList.contains('collapsed')){
    sidebar(true);
    sidebarToggle.focus();
  }
});
function announce(message){
  clearTimeout(toastTimer);byId('announcement').textContent=message;
  toastTimer=setTimeout(()=>{byId('announcement').textContent='';},2700);
}

function labDashboard(root=view,embedded=false){
  const next=modules.find(module=>!completed.has(module.id));
  const categories=['All',...new Set(modules.map(module=>module.category))];
  root.innerHTML=(embedded?'':'<nav class="breadcrumbs" aria-label="Breadcrumb"><ol><li><a href="#dashboard">Dashboard</a></li>'+labCrumbs+'<li><a href="'+labCourse+'">Automation Practice Lab course</a></li><li><span aria-current="page">Practice modules</span></li></ol></nav>')+
    '<section class="hero"><div class="hero-copy">'+(embedded?'<h2>Automation Practice Lab</h2>':'<h1>Automation<br><span>Practice Lab</span></h1>')+'<p>Practice web automation, mock API testing and manual QA with hands-on exercises and examples.</p><a class="primary" href="#'+(next?.id||modules[0].id)+'" data-testid="start-practice">'+(completed.size===0?'Start practicing':next?'Continue practicing':'Revisit practice')+' <span aria-hidden="true">↗</span></a></div><div class="radar" aria-hidden="true"><i></i></div></section>'+
    '<section class="stats" aria-label="Lab overview"><div class="stat"><strong>'+modules.length+'</strong><small>Practice modules</small></div><div class="stat"><strong>8</strong><small>Simulated projects</small></div><div class="stat"><strong>'+completed.size+' / '+modules.length+'</strong><small>Modules completed</small><progress value="'+completed.size+'" max="'+modules.length+'" aria-label="Student progress"></progress></div></section>'+
    '<section aria-labelledby="module-library"><div class="section-head"><h2 id="module-library">Practice modules</h2>'+field('module-search','<span class="visually-hidden">Search modules</span>','search','placeholder="Search modules…"')+'</div>'+
    '<div class="row filters" aria-label="Module categories">'+categories.map(label=>button('filter-'+label.toLowerCase(),label,'data-category="'+label+'" aria-pressed="'+(label===category)+'"')).join('')+'</div><div id="module-cards" class="card-grid" aria-live="polite"></div></section>';
  function draw(){
    const query=search.trim().toLowerCase();
    byId('module-cards').innerHTML=modules.map((module,i)=>({module,i})).filter(({module})=>(category==='All'||module.category===category)&&[module.title,module.category,module.description,module.use,module.how].some(value=>value.toLowerCase().includes(query))).map(({module,i})=>
      '<a class="module-card" href="#'+module.id+'" data-testid="card-'+module.id+'"><div class="row"><span class="nav-number">'+number(i)+'</span><span class="badge">'+(completed.has(module.id)?'Completed':module.category)+'</span></div><h3>'+module.title+'</h3><p>'+module.description+'</p><span aria-hidden="true">↗</span></a>').join('')||'<p>No modules match your search.</p>';
  }
  const input=byId('module-search');input.value=search;
  input.addEventListener('input',()=>{search=input.value;draw();},{signal:controller.signal});
  root.querySelector('.filters').addEventListener('click',event=>{
    const filter=event.target.closest('[data-category]');if(!filter)return;
    category=filter.dataset.category;
    for(const item of root.querySelectorAll('[data-category]'))item.setAttribute('aria-pressed',String(item===filter));
    draw();
  },{signal:controller.signal});
  draw();
}
async function showModule(module,current){
  const index=modules.indexOf(module);
  view.innerHTML='<nav class="breadcrumbs" aria-label="Breadcrumb"><ol><li><a href="#dashboard">Dashboard</a></li>'+labCrumbs+'<li><a href="'+labCourse+'">Automation Practice Lab course</a></li><li><a href="#lab">Practice modules</a></li><li><span aria-current="page">'+escape(module.title)+'</span></li></ol></nav>'+
    '<div class="module-heading"><div class="eyebrow">MODULE '+number(index)+' · '+module.category.toUpperCase()+'</div><h1>'+module.title+'</h1><p>'+module.description+'</p></div>'+
    '<div class="row module-actions">'+button('module-complete','Mark complete')+button('module-reset','Reset exercise')+'<a href="#dashboard">Back to dashboard</a></div>'+
    '<section class="panel" aria-labelledby="practice-heading"><h2 id="practice-heading">Practice area</h2><div id="practice" class="exercise-grid"></div></section>'+renderLesson(module);
  const signal=current.signal;
  const paint=()=>{const complete=completed.has(module.id);byId('module-complete').textContent=complete?'Completed':'Mark complete';byId('module-complete').setAttribute('aria-pressed',String(complete));};
  paint();
  byId('module-complete').addEventListener('click',()=>{
    if(completed.has(module.id))completed.delete(module.id);else completed.add(module.id);
    storage.set('jarvis-lab-progress',JSON.stringify([...completed]));paint();announce(completed.has(module.id)?'Module marked complete':'Completion removed');
  },{signal});
  let exerciseController;
  const mount=async(reset=false)=>{
    if(reset)resetCleanup?.();
    resetCleanup=undefined;exerciseController?.abort();
    exerciseController=new AbortController();
    const exercise=exerciseController;
    const root=byId('practice');
    const fixtures=module.id==='api'?await labFixtures:undefined;
    if(signal.aborted||exercise.signal.aborted)return;
    if(module.id==='api'&&!fixtures){root.textContent='Mock fixtures could not be loaded. Start the site from a local HTTP server and reload.';return;}
    resetCleanup=renderers[module.id](context(root,exercise.signal),fixtures);
    if(reset)announce('Exercise reset');
  };
  signal.addEventListener('abort',()=>exerciseController?.abort(),{once:true});
  byId('module-reset').addEventListener('click',()=>mount(true),{signal});
  await mount();
}
view.addEventListener('click',async event=>{
  const copyButton=event.target.closest('[data-copy]');if(!copyButton)return;
  const code=byId(copyButton.dataset.copy);
  try{await navigator.clipboard.writeText(code.textContent);announce('Code copied');}
  catch{const range=document.createRange();range.selectNodeContents(code);const selection=getSelection();selection.removeAllRanges();selection.addRange(range);announce('Code selected. Use your copy shortcut.');}
});
byId('hub-search-form').addEventListener('submit',event=>{
  event.preventDefault();
  const query=byId('hub-search').value.trim();
  const [path,existing]=location.hash.split('?');
  if(path==='#explorer'){
    const filters=new URLSearchParams(existing);
    if(query)filters.set('q',query);else filters.delete('q');
    const destination='#explorer'+(filters.size?'?'+filters:'');
    if(location.hash===destination)render(true);else location.hash=destination;
    return;
  }
  const destination='#search?'+new URLSearchParams({q:query});
  if(location.hash===destination)render(true);else location.hash=destination;
});
document.querySelector('.skip').addEventListener('click',event=>{event.preventDefault();byId('main').focus();});
function render(focus=false){
  controller?.abort();resetCleanup=undefined;controller=new AbortController();
  const route=location.hash==='#main'?'dashboard':location.hash.slice(1)||'dashboard';
  const path=route.split('?')[0];
  const module=modules.find(item=>item.id===route);
  const inLab=route==='lab'||route===labRoute||Boolean(module);
  const [routeKind,routeCategory]=path.split('/');
  const categoryId=routeKind==='testing'?'testing':routeCategory;
  byId('lab-module-menu').open=inLab;
  byId('hub-category-menu').open=Boolean(categoryId&&!inLab);
  if(path==='search')byId('hub-search').value=new URLSearchParams(route.split('?')[1]).get('q')??'';
  for(const link of nav.querySelectorAll('a')){
    if(link.hash==='#'+(module?.id||path))link.setAttribute('aria-current','page');else link.removeAttribute('aria-current');
  }
  for(const link of byId('hub-navigation').querySelectorAll('a')){
    if(link.hash==='#'+path||(!module&&inLab&&link.hash==='#lab'))link.setAttribute('aria-current','page');
    else if(link.hash==='#explorer'&&routeKind==='explorer')link.setAttribute('aria-current','location');
    else link.removeAttribute('aria-current');
  }
  for(const link of byId('hub-category-navigation').querySelectorAll('a')){
    if(link.hash==='#category/'+categoryId)link.setAttribute('aria-current',path==='category/'+categoryId?'page':'location');else link.removeAttribute('aria-current');
  }
  if(module)showModule(module,controller);
  else if(inLab)labDashboard();
  else if(route==='dashboard')labDashboard(hub.dashboard(),true);
  else if(!hub.render(route,controller.signal))view.innerHTML='<h1>Page unavailable</h1><p><a href="#dashboard">Return to the dashboard</a></p>';
  view.dataset.route=route;
  document.title=(view.querySelector('h1')?.textContent??'Dashboard')+' | Jarvis Technology';
  if(focus){byId('main').focus({preventScroll:true});window.scrollTo(0,0);}
}
window.addEventListener('hashchange',()=>render(true));render();
