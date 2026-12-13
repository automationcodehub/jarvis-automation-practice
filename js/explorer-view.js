import {escape,button} from './ui.js';
import {explorerEntries,explorerCategories,explorerById,explorerByRoute,searchText,loadExplorerEvidence} from './explorer-registry.js';

const base='#explorer';
const survey='https://survey.stackoverflow.co/2026/technology';
const bookmarkKey='jarvis-explorer-bookmarks-v1';
const sorting=new Map([['az','A–Z'],['za','Z–A'],['learning','Recommended learning order'],['new','Recently added']]);
const plans={
  editors:['Open a sandbox project and choose a runtime.','Set breakpoints, run a small check and capture its output.','Share reproducible project settings and compare debugger workflows.'],
  languages:['Set up the runtime and run a small program.','Write a function with a positive and negative input case.','Add a repeatable test and check error handling across inputs.'],
  web:['Open a local page or starter project.','Build one user-facing interaction with a visible outcome.','Test keyboard, responsive and failure behavior.'],
  ai:['Use disposable code and agree on a review checklist.','Draft a small change and verify it with a local test.','Review permissions, output quality and source attribution.'],
  automation:['Prepare a local browser fixture and choose stable locators.','Automate one positive and one negative path.','Isolate test data and compare runner results.'],
  'test-frameworks':['Set up a test target and one named assertion.','Parameterize examples and separate fixture setup from test logic.','Read reports, isolate parallel tests and diagnose failures.'],
  'test-management':['Define a small requirement and a fictional issue key.','Create test cases and map them to the requirement.','Triage a failure and prepare a traceability summary.'],
  api:['Read the contract and prepare dummy data.','Check method, status and a response field in an authorized environment.','Validate schema changes and capture failure evidence.'],
  performance:['Use a recorded sample or an expressly authorized local target.','Compare response-time percentiles and error rates.','Check an objective and explain possible bottlenecks.'],
  'security-tools':['Define a defensive review scope using fictional or authorized local assets.','Review sample findings against expected controls.','Prioritize remediation and document verification evidence.'],
  'version-control':['Create a disposable repository and inspect its history.','Use a topic branch for one reversible change.','Resolve a conflict and document the verification steps.'],
  cicd:['Identify the build input, test command and output artifact.','Describe a build-and-test pipeline for a sandbox repository.','Add approval, failure reporting and rollback considerations.'],
  packages:['Identify the manifest, runtime and package source.','Install a test dependency in a disposable project.','Pin versions and reproduce a clean build.'],
  cloud:['Read account, region, identity and cost controls first.','Sketch a minimal authorized training architecture.','Review boundaries, rollback and cleanup evidence.'],
  containers:['Inspect an image, runtime configuration and resource limits.','Run or model one disposable workload.','Verify health, storage and replacement behavior.'],
  infrastructure:['Identify the desired state and isolate a test environment.','Compare a proposed change with the current state.','Review state, credentials, drift and a rollback plan.'],
  databases:['Create a fictional dataset and identify its keys.','Write read-only checks for expected values.','Compare transaction behavior and data integrity evidence.'],
  'database-tools':['Choose an isolated database and a read-only account.','Inspect schema metadata and export a sample query result.','Verify connection settings, result integrity and access boundaries.'],
  data:['Write a source-to-target mapping for dummy records.','Compare counts, identifiers and transformed values.','Check incremental updates, freshness and recovery evidence.'],
  observability:['Choose a sample log, metric or trace and name its source.','Find one incident signal and explain what it shows.','Compare signals and draft an alert or troubleshooting guide.'],
  servers:['Map the listener, route and expected HTTP response.','Serve a local fixture or trace a request through configuration.','Review timeouts, headers and rollback evidence.'],
  artifacts:['Identify a package format and a test repository.','Trace publishing, version selection and artifact retrieval.','Review permissions, retention and integrity verification.'],
  reports:['Start from a local test result and identify its metadata.','Attach useful failure evidence to a report.','Compare runs and communicate the most relevant findings.'],
  os:['Check the environment and choose a disposable folder.','Inspect a resource or repeat a safe command.','Compare permissions, startup configuration and diagnostic output.'],
  project:['Define one requirement and acceptance criteria.','Create a fictional work item and record review evidence.','Map workflow changes to a release or retrospective.'],
  design:['Set a small design goal and sketch a screen.','Prototype the interaction and its accessibility states.','Review handoff details and test the layout with varying widths.'],
  documentation:['Choose an audience and a small workflow to document.','Create a diagram or structured note from the example.','Check its accuracy, accessibility and version history.']
};

const p=text=>'<p>'+escape(text)+'</p>';
const external=(url,name)=>'<a href="'+escape(url)+'" target="_blank" rel="noopener noreferrer">'+escape(name)+'</a>';
const heading=(title,description)=>'<div class="module-heading"><h1>'+escape(title)+'</h1>'+p(description)+'</div>';
const crumbs=(active,home=false)=>'<nav class="breadcrumbs" aria-label="Breadcrumb"><ol><li><a href="#dashboard">Dashboard</a></li>'+
  (home?'':'<li><a href="#explorer">Technology Explorer</a></li>')+'<li><span aria-current="page">'+escape(active)+'</span></li></ol></nav>';
const badge=text=>'<span class="badge">'+escape(text)+'</span>';
const ordered=values=>'<ol>'+values.map(value=>'<li>'+escape(value)+'</li>').join('')+'</ol>';
const section=(name,body)=>'<section class="panel explorer-info"><h2>'+escape(name)+'</h2>'+body+'</section>';
const logo=item=>'<span class="explorer-logo" aria-hidden="true">'+
  (item.logo?'<img src="'+escape(item.logo.path)+'" alt="" width="44" height="44" loading="lazy" decoding="async">':'')+
  '<span class="explorer-text-label"'+(item.logo?' hidden':'')+'>Text label</span></span>';

function watchLogos(root,signal){
  for(const image of root.querySelectorAll('.explorer-logo img')){
    function fallback(){
      image.hidden=true;
      image.nextElementSibling.hidden=false;
    }
    if(image.complete&&!image.naturalWidth)fallback();
    else image.addEventListener('error',fallback,{once:true,signal});
  }
}

function saveNotes(item){
  const plan=plans[item.category];
  const lines=['# '+item.name,'Subject: '+item.skill,'Jarvis lesson status: '+item.status,'## Official sources',
    item.website,item.docs,...(item.download?[item.download]:[]),'## Learning outline',
    ...plan.map((line,i)=>(i+1)+'. '+line),'## Practice prompt','Use fictional or local fixtures and explain the expected result and one failure case.'];
  const url=URL.createObjectURL(new Blob([lines.join('\n\n')+'\n'],{type:'text/markdown;charset=utf-8'}));
  const link=document.createElement('a');link.href=url;link.download='jarvis-explorer-'+item.id+'.md';link.click();
  setTimeout(()=>URL.revokeObjectURL(url),1000);
}

export function createExplorer({root,storage,announce,progressFor}){
  let saved;
  try{saved=JSON.parse(storage.get(bookmarkKey));}catch{/* Start with an empty set. */}
  const bookmarks=new Set(Array.isArray(saved)?saved.filter(id=>explorerById.has(id)):[]);
  let previousFilters=base;
  function toggle(item){
    if(bookmarks.has(item.id))bookmarks.delete(item.id);else bookmarks.add(item.id);
    storage.set(bookmarkKey,JSON.stringify([...bookmarks]));
    announce(bookmarks.has(item.id)?'Technology bookmarked':'Technology bookmark removed');
  }

  function directory(params,signal){
    const choices=[...explorerCategories];
    const options=(values,first)=>'<option value="">'+escape(first)+'</option>'+
      values.map(([value,label])=>'<option value="'+escape(value)+'">'+escape(label)+'</option>').join('');
    const checkbox=(id,label)=>'<label class="explorer-check"><input type="checkbox" id="'+id+'"> '+label+'</label>';
    root.innerHTML=crumbs('Technology Explorer',true)+heading('Technology Explorer','Discover tools across the Jarvis learning paths. Recommendations follow a learning sequence.')+
      '<form class="panel explorer-filters" id="explorer-filters" role="search" aria-label="Technology Explorer">'+
      '<div class="explorer-filter-grid"><div class="explorer-search"><label for="explorer-search">Search technologies</label>'+
      '<input id="explorer-search" name="q" type="search" autocomplete="off" role="combobox" aria-autocomplete="list" aria-expanded="false" aria-controls="explorer-suggestions" placeholder="Search names, aliases and skills">'+
      '<ul id="explorer-suggestions" role="listbox" aria-label="Suggested technologies" hidden></ul></div>'+
      '<label for="explorer-category">Category<select id="explorer-category">'+options(choices,'All categories')+'</select></label>'+
      '<label for="explorer-sort">Sort<select id="explorer-sort">'+[...sorting].map(([value,label])=>'<option value="'+value+'">'+escape(label)+'</option>').join('')+'</select></label>'+
      '<label for="explorer-availability">Learning availability<select id="explorer-availability">'+options([['published','Published lessons'],['pending','Coming Soon']],'Any status')+'</select></label>'+
      '<label for="explorer-license">License or plans<select id="explorer-license">'+options(['Open source','Commercial','Free tier','Mixed license'].map(label=>[label,label]),'All classifications')+'</select></label>'+
      '<label for="explorer-view">View<select id="explorer-view"><option value="grid">Logo grid</option><option value="list">Compact list</option></select></label></div>'+
      '<details id="explorer-tag-panel"><summary>Category tags</summary><fieldset id="explorer-tags"><legend class="visually-hidden">Match any selected tag</legend>'+
      choices.map(([id,name])=>'<label class="explorer-check"><input type="checkbox" name="tag" value="'+id+'"> '+escape(name)+'</label>').join('')+'</fieldset></details>'+
      '<div class="row explorer-switches">'+checkbox('explorer-ai','AI-assisted tools')+checkbox('explorer-bookmarked','Bookmarked tools')+
      checkbox('explorer-group','Group by category')+button('explorer-clear','Clear filters')+'</div></form>'+
      '<div class="row explorer-results-heading"><p id="explorer-count" role="status"></p><a href="#explorer/sources">Sources and logo credits</a></div>'+
      '<div id="explorer-results" data-testid="explorer-results"></div>';
    const el=id=>root.querySelector('#'+id);
    const form=el('explorer-filters'),input=el('explorer-search'),suggestions=el('explorer-suggestions');
    const plainKeys=['category','sort','availability','license','view'];
    const checkKeys=['ai','bookmarked','group'];
    input.value=params.get('q')??'';
    for(const key of plainKeys){
      const value=params.get(key);
      if([...el('explorer-'+key).options].some(option=>option.value===value))el('explorer-'+key).value=value;
    }
    for(const key of checkKeys)el('explorer-'+key).checked=params.get(key)==='1';
    for(const control of form.querySelectorAll('[name=tag]'))control.checked=params.getAll('tag').includes(control.value);
    if(params.has('tag'))el('explorer-tag-panel').open=true;
    let active=-1,currentSuggestions=[],displayed=[];

    function filtered(){
      const words=input.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
      const category=el('explorer-category').value,availability=el('explorer-availability').value,license=el('explorer-license').value;
      const tags=[...form.querySelectorAll('[name=tag]:checked')].map(control=>control.value);
      const items=explorerEntries.filter(item=>
        words.every(word=>searchText(item).includes(word))&&(!category||item.tags.includes(category))&&
        (!tags.length||tags.some(tag=>item.tags.includes(tag)))&&(!license||item.license===license)&&
        (!availability||(availability==='published')===(item.status==='Published lessons'))&&
        (!el('explorer-ai').checked||item.tags.includes('ai'))&&
        (!el('explorer-bookmarked').checked||bookmarks.has(item.id)));
      const nameSort=(a,b)=>a.name.localeCompare(b.name,'en',{sensitivity:'base'});
      const order=el('explorer-sort').value;
      return items.sort((a,b)=>order==='za'?nameSort(b,a):order==='learning'?a.order-b.order||nameSort(a,b):
        order==='new'?b.added.localeCompare(a.added)||nameSort(a,b):nameSort(a,b));
    }

    function card(item){
      const tooltip='explorer-tip-'+item.id;
      return '<a class="hub-card explorer-card" data-testid="explorer-card-'+item.id+'" href="'+escape(item.href)+'" aria-describedby="'+tooltip+'">'+logo(item)+
        '<div class="explorer-card-body"><h3>'+escape(item.name)+'</h3>'+
        '<small>'+escape(explorerCategories.get(item.category))+'</small><div class="explorer-badges">'+badge(item.status)+
        (bookmarks.has(item.id)?badge('Bookmarked'):'')+'</div></div>'+
        '<span id="'+tooltip+'" class="explorer-tooltip" role="tooltip">'+escape(item.skill)+
        (item.tags.length>1?' · '+escape(item.tags.slice(1).map(tag=>explorerCategories.get(tag)).join(', ')):'')+'</span></a>';
    }

    function draw(){
      displayed=filtered();
      el('explorer-count').textContent=displayed.length+' of '+explorerEntries.length+' technologies';
      const className=el('explorer-view').value==='list'?'explorer-list':'explorer-grid';
      if(!displayed.length){
        el('explorer-results').innerHTML=section('No technologies match',p('Try an alias such as VSCode or Postgres, or clear the filters to broaden the search.'));
        return;
      }
      const group=el('explorer-group').checked;
      if(group){
        const groups=new Map();
        for(const item of displayed){
          if(!groups.has(item.category))groups.set(item.category,[]);
          groups.get(item.category).push(item);
        }
        el('explorer-results').innerHTML=[...groups].map(([id,items])=>'<section class="explorer-group"><h2>'+escape(explorerCategories.get(id))+'</h2>'+
          '<div class="'+className+'">'+items.map(card).join('')+'</div></section>').join('');
      }else el('explorer-results').innerHTML='<div class="'+className+'">'+displayed.map(card).join('')+'</div>';
      watchLogos(root,signal);
    }

    function saveFilters(){
      const query=new URLSearchParams();
      if(input.value.trim())query.set('q',input.value.trim());
      for(const key of plainKeys){
        const control=el('explorer-'+key);
        if(control.selectedIndex>0)query.set(key,control.value);
      }
      for(const key of checkKeys)if(el('explorer-'+key).checked)query.set(key,'1');
      for(const tag of form.querySelectorAll('[name=tag]:checked'))query.append('tag',tag.value);
      previousFilters=base+(query.size?'?'+query:'');
      if(location.hash!==previousFilters)history.replaceState(null,'',previousFilters);
      document.getElementById('hub-search').value=input.value;
    }

    function hideSuggestions(){
      active=-1;suggestions.hidden=true;
      input.setAttribute('aria-expanded','false');input.removeAttribute('aria-activedescendant');
    }
    function suggest(){
      const query=input.value.trim().toLowerCase();
      active=-1;input.removeAttribute('aria-activedescendant');
      currentSuggestions=query?[...displayed].sort((a,b)=>Number(b.name.toLowerCase().startsWith(query))-Number(a.name.toLowerCase().startsWith(query))).slice(0,7):[];
      suggestions.innerHTML=currentSuggestions.map((item,i)=>'<li id="explorer-option-'+i+'" role="option" aria-selected="false" data-option="'+i+'">'+
        escape(item.name)+' <small>'+escape(explorerCategories.get(item.category))+'</small></li>').join('');
      suggestions.hidden=!currentSuggestions.length;
      input.setAttribute('aria-expanded',String(!suggestions.hidden));
    }
    function choose(index){
      const entry=currentSuggestions[index];
      if(entry){hideSuggestions();location.hash=entry.href;}
    }

    input.addEventListener('input',()=>{saveFilters();draw();suggest();},{signal});
    input.addEventListener('blur',hideSuggestions,{signal});
    input.addEventListener('keydown',event=>{
      if(event.key==='Escape'){event.preventDefault();hideSuggestions();return;}
      if(event.key==='Enter'&&active>=0&&!suggestions.hidden){event.preventDefault();choose(active);return;}
      if(!['ArrowUp','ArrowDown'].includes(event.key))return;
      event.preventDefault();
      if(suggestions.hidden)suggest();
      if(!currentSuggestions.length)return;
      active=active<0?(event.key==='ArrowDown'?0:currentSuggestions.length-1):
        (active+(event.key==='ArrowDown'?1:-1)+currentSuggestions.length)%currentSuggestions.length;
      for(const [i,option] of [...suggestions.children].entries())option.setAttribute('aria-selected',String(i===active));
      const option=suggestions.children[active];
      input.setAttribute('aria-activedescendant',option.id);option.scrollIntoView({block:'nearest'});
    },{signal});
    suggestions.addEventListener('mousedown',event=>event.preventDefault(),{signal});
    suggestions.addEventListener('click',event=>{const option=event.target.closest('[data-option]');if(option)choose(Number(option.dataset.option));},{signal});
    form.addEventListener('change',event=>{if(event.target!==input){hideSuggestions();saveFilters();draw();}},{signal});
    form.addEventListener('submit',event=>{event.preventDefault();hideSuggestions();saveFilters();draw();},{signal});
    el('explorer-clear').addEventListener('click',()=>{form.reset();hideSuggestions();saveFilters();draw();input.focus();},{signal});
    const results=el('explorer-results');
    document.addEventListener('keydown',event=>{
      const link=event.target.closest?.('.explorer-card')??results.querySelector('.explorer-card:hover');
      if(link&&event.key==='Escape')link.dataset.tooltipDismissed='';
    },{signal});
    results.addEventListener('focusout',event=>{if(event.target.matches('.explorer-card'))delete event.target.dataset.tooltipDismissed;},{signal});
    results.addEventListener('pointerout',event=>{
      const link=event.target.closest('.explorer-card');
      if(link&&!link.contains(event.relatedTarget))delete link.dataset.tooltipDismissed;
    },{signal});
    saveFilters();draw();
    loadExplorerEvidence().then(()=>{
      if(signal.aborted)return;
      for(const item of displayed){
        if(!item.logo)continue;
        const card=results.querySelector('[data-testid="explorer-card-'+item.id+'"]');
        card.querySelector('.explorer-logo').outerHTML=logo(item);
        watchLogos(card,signal);
      }
    });
  }

  function decorate(item,signal,standalone=false){
    const wrapper=document.createElement('div');wrapper.className='explorer-destination';wrapper.dataset.technology=item.id;
    const plan=plans[item.category],progress=progressFor(item);
    const other=explorerEntries.filter(entry=>entry.id!==item.id&&entry.tags.some(tag=>item.tags.includes(tag))).slice(0,4);
    const links='<div class="row explorer-official">'+external(item.website,'Official website')+
      external(item.docs,'Official documentation')+(item.download?external(item.download,'Official downloads / install'):'')+'</div>';
    const resources='<div class="explorer-destination-title"><div id="explorer-destination-mark">'+logo(item)+'</div><div><h2>'+escape(item.name)+' resources</h2>'+
      '<div class="row">'+badge(explorerCategories.get(item.category))+badge(item.status)+(item.license?badge(item.license):'')+'</div></div></div>'+
      '<div class="row explorer-destination-actions"><a href="'+escape(previousFilters)+'">Back to Technology Explorer</a>'+
      button('explorer-bookmark','Bookmark technology')+button('explorer-notes','Download overview notes (.md)')+'</div>'+links+
      '<p id="explorer-verification" role="status"></p>'+
      (item.licenseSource?p('Classification applies to the named offering. Editions and terms can vary.')+'<p>'+external(item.licenseSource,'License or pricing source')+'</p>':'')+
      '<div id="explorer-lifecycle"></div>';
    const details='<div class="lesson-grid">'+
      section('What, why, when and how',p(item.name+' is listed here for '+item.skill+'.')+
        p('Use this overview to place it in a learning workflow. Start with the official guide and practice on a small, repeatable example.'))+
      section('Prerequisites and installation',p(plan[0])+p(item.languages.length?'Supported Jarvis bindings: '+item.languages.join(', ')+'.':
        'Check the official documentation for supported languages, platforms and installation requirements.'))+
      section('Structured syllabus',ordered(plan))+
      section('Features, concepts and commands',p(item.skill+'.')+p('Use the official reference for syntax and configuration options for your installed release.'))+
      section('Real-time usage and integration',p(plan[1])+'<ul>'+other.map(entry=>'<li><a href="'+entry.href+'">'+escape(entry.name)+'</a></li>').join('')+'</ul>')+
      section('Examples and practice',progress.total?p('Published examples and exercises are available in the linked learning content above.'):
        p('Coming Soon. The overview and syllabus are available. Jarvis coding examples and graded exercises are pending.'))+
      section('Trade-offs and troubleshooting',p(plan[2])+p('If the result differs from the example, record the version, environment, input and exact error before comparing it with the official guide.'))+
      section('Interview and progress',p('Explain a use case for '+item.name+', one expected result, and one failure you would test.')+
        (progress.total?'<p>'+progress.done+' of '+progress.total+' published lessons completed.</p><progress value="'+progress.done+'" max="'+progress.total+'" aria-label="Tool learning progress"></progress>':
          p('Progress opens when lessons are published.')))+
      '</div>';
    wrapper.innerHTML=section('Technology profile',resources)+(item.status==='Coming Soon'||standalone?details:'');
    root.append(wrapper);
    const bookmark=wrapper.querySelector('#explorer-bookmark');
    function paint(){
      bookmark.textContent=bookmarks.has(item.id)?'Remove technology bookmark':'Bookmark technology';
      bookmark.setAttribute('aria-pressed',String(bookmarks.has(item.id)));
    }
    paint();
    bookmark.addEventListener('click',()=>{toggle(item);paint();},{signal});
    wrapper.querySelector('#explorer-notes').addEventListener('click',()=>{saveNotes(item);announce('Overview notes download started');},{signal});
    function paintEvidence(){
      const check=item.verification;
      const ok=value=>value?.status>=200&&value.status<400;
      const verdict=(name,value)=>name+': '+(ok(value)?'reachable':value?.status?'HTTP '+value.status+' (review pending)':'not confirmed');
      wrapper.querySelector('#explorer-verification').textContent=check?'Link check '+check.date+' · '+verdict('Website',check.website)+' · '+verdict('Docs',check.docs):'Link verification pending.';
      wrapper.querySelector('#explorer-lifecycle').innerHTML=
        (item.lifecycle?'<p>'+escape(item.lifecycle.label)+' · '+external(item.lifecycle.source,'Project source')+'</p>':'')+
        (item.release?'<p>Upstream release '+escape(item.release.date)+' · '+external(item.release.url,item.release.tag)+' · checked '+escape(item.release.verifiedAt)+'</p>':
          item.lifecycle?'':p('Maintenance status is pending a separate release or support review.'));
      wrapper.querySelector('#explorer-destination-mark').innerHTML=logo(item);watchLogos(wrapper,signal);
    }
    paintEvidence();loadExplorerEvidence().then(()=>{if(!signal.aborted)paintEvidence();});
  }

  function sources(signal){
    root.innerHTML=crumbs('Sources and logo credits')+heading('Sources and logo credits','A curated learning directory. Category and learning order are editorial choices.')+
      section('Research context',p('The Stack Overflow survey describes tools reported by its respondents. Explorer does not assign popularity scores or trending labels.')+
        '<p>'+external(survey,'Stack Overflow Developer Survey 2026 · Technology')+'</p>'+
        p('Survey and product references reviewed on 2026-12-12. Link checks show HTTP reachability, not proof of active maintenance. Release evidence or announced lifecycle changes appear only where separately sourced.'))+
      section('Logo attribution',p('Product logos identify their technologies. Jarvis Technology is independent and has no vendor affiliation or endorsement.')+
        '<p><a href="./data/logo-sources.json">Logo sources and licenses (JSON)</a> · <a href="./data/explorer-link-audit.json">Official link check evidence (JSON)</a> · <a href="./data/explorer-release-audit.json">Upstream release evidence (JSON)</a></p><ul id="explorer-credits"></ul>');
    loadExplorerEvidence().then(()=>{
      if(signal.aborted)return;
      root.querySelector('#explorer-credits').innerHTML=explorerEntries.filter(item=>item.logo).map(item=>
        '<li>'+escape(item.name)+' · '+escape(item.logo.license)+' · '+external(item.logo.sourceUrl,'original asset')+' · '+external(item.logo.brandGuidelinesUrl,'guidelines')+'</li>').join('');
    });
  }

  function render(path,params,signal){
    if(path==='explorer'){directory(params,signal);return true;}
    if(path==='explorer/sources'){sources(signal);return true;}
    const id=/^explorer\/tool\/([^/]+)$/.exec(path)?.[1];
    const item=explorerById.get(id);
    if(item&&!item.reused){
      root.innerHTML=crumbs(item.name)+heading(item.name,'Technology overview · Coming Soon');
      decorate(item,signal,true);return true;
    }
    return false;
  }
  function decorateExisting(path,params,signal){
    const item=explorerByRoute.get('#'+path);
    if(item&&item.reused&&!params.has('section'))decorate(item,signal);
  }
  return {render,decorateExisting};
}
