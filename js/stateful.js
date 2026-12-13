import {attr,button,field,result,box} from './ui.js';

export function waits({root,el,click,later,show}) {
  let generation=0, load=0;
  root.innerHTML=box('Delayed and dynamic loading','<p>Try locating the inserted element with an implicit wait, then wait explicitly for its visibility. Use a fluent wait to control the polling interval.</p>'+button('wait-start','Insert after 1.2 seconds')+'<div id="wait-slot" aria-live="polite"></div>')+
    box('Replacement and dynamic IDs',button('wait-replace','Replace node')+'<div id="wait-replace-slot"></div>')+
    box('Visibility',button('wait-reveal','Reveal after 800 ms')+'<p id="wait-visibility" data-testid="wait-visibility" hidden>Now visible</p>')+
    box('Simulated AJAX and progress',button('wait-load','Load simulated records')+'<span id="wait-spinner" class="spinner" role="status" hidden>Loading…</span><progress id="wait-progress" data-testid="wait-progress" aria-label="Loading progress" value="0" max="100"></progress>'+result('wait-result'));
  click('wait-start',()=>{el('wait-start').disabled=true;el('wait-slot').textContent='Waiting…';later(()=>{el('wait-slot').innerHTML='<p id="wait-delayed" data-testid="wait-delayed">Delayed element ready</p>';el('wait-start').disabled=false;},1200);});
  const replace=()=>{el('wait-replace-slot').innerHTML='<p id="wait-dynamic-'+(++generation)+'" data-testid="wait-dynamic">Generation '+generation+'</p>';};
  replace();click('wait-replace',replace);
  click('wait-reveal',()=>{el('wait-visibility').hidden=true;el('wait-reveal').disabled=true;later(()=>{el('wait-visibility').hidden=false;el('wait-reveal').disabled=false;},800);});
  click('wait-load',()=>{
    const current=++load;el('wait-progress').value=0;el('wait-spinner').hidden=false;show('wait-result','');
    for(const value of [25,50,75,100])later(()=>{if(current!==load)return;el('wait-progress').value=value;if(value===100){el('wait-spinner').hidden=true;show('wait-result','3 simulated records loaded');}},value*15);
  });
}

const storageKey='jarvis-lab-storage-demo';
export function advanced({root,el,on,click,later,show,signal}) {
  root.innerHTML=box('Shadow DOM','<div id="advanced-shadow" data-testid="advanced-shadow"></div>')+
    box('Upload and download',field('advanced-upload','Select a dummy file','file','accept=".txt,.json"')+result('advanced-file-result')+'<a '+attr('advanced-download')+' href="./data/practice-sample.json" download="jarvis-practice-sample.json">Download practice JSON</a>')+
    box('Broken resources','<p><a '+attr('advanced-broken-link')+' href="./assets/missing-practice-page.html" target="_blank" rel="noopener">Open intentional broken link</a></p>'+button('advanced-break-image','Load broken image')+'<div id="advanced-image-slot"></div>'+result('advanced-image-result'))+
    box('Dates and calendar',field('advanced-date','Practice date','date')+'<div class="row">'+button('advanced-prev','Previous month')+button('advanced-next','Next month')+'</div><div class="table-wrap" tabindex="0" id="advanced-calendar"></div>'+result('advanced-date-result'))+
    box('Infinite scrolling','<div id="advanced-scroll" data-testid="advanced-scroll" class="scrollbox" tabindex="0" aria-label="Infinite records"></div>'+result('advanced-scroll-result'))+
    box('Tooltip and browser storage','<span class="tooltip-wrap">'+button('advanced-tooltip','Show tooltip','aria-describedby="advanced-tooltip-text"')+'<span class="tooltip" id="advanced-tooltip-text" role="tooltip">Practice tooltip</span></span>'+button('advanced-save','Write demo values')+button('advanced-read','Read demo values')+button('advanced-clear','Clear demo values')+result('advanced-storage-result'));
  const shadow=el('advanced-shadow').attachShadow({mode:'open'});
  shadow.innerHTML='<style>'+
    'button{font:inherit;background:var(--bg);color:var(--ink);border:1px solid var(--control-line);border-radius:8px;padding:.55rem .75rem;max-width:100%;cursor:pointer;transition:var(--theme-transition)}'+
    'button:hover{border-color:var(--cyan)}button:focus-visible{outline:2px solid var(--ring);outline-offset:3px}'+
    'output{color:var(--cyan);transition:var(--theme-transition)}@media(prefers-reduced-motion:reduce){button,output{transition:none}}'+
    '</style><button type="button" id="shadow-button" name="shadow-action" class="shadow-control" data-testid="shadow-button">Activate shadow button</button><output id="shadow-result" data-testid="shadow-result" aria-live="polite"></output>';
  shadow.querySelector('button').addEventListener('click',()=>{shadow.querySelector('output').textContent=' Shadow action complete';},{signal});
  on('advanced-upload','change',()=>{const file=el('advanced-upload').files[0];show('advanced-file-result',!file?'No file selected':/\.(txt|json)$/i.test(file.name)?file.name+' · '+file.size+' bytes':'Choose a .txt or .json file');});
  click('advanced-break-image',()=>{
    const image=new Image();image.id='advanced-broken-image';image.dataset.testid=image.id;image.alt='Intentionally unavailable practice image';
    image.addEventListener('error',()=>show('advanced-image-result','Image failed to load as expected'),{signal,once:true});el('advanced-image-slot').replaceChildren(image);image.src='./assets/missing-practice-image.svg';
  });
  let month=new Date();month.setDate(1);
  const pad=n=>String(n).padStart(2,'0');
  function calendar(){
    const year=month.getFullYear(), m=month.getMonth(), last=new Date(year,m+1,0).getDate();
    const monthLabel=month.toLocaleDateString('en',{month:'long',year:'numeric'});
    const cells=Array.from({length:Math.ceil((month.getDay()+last)/7)*7},(_,i)=>{
      const day=i-month.getDay()+1;
      if(day<1||day>last)return '<td></td>';
      const iso=year+'-'+pad(m+1)+'-'+pad(day);
      return '<td>'+button('advanced-day-'+day,day,'data-date="'+iso+'" aria-label="'+day+' '+monthLabel+'" aria-pressed="'+(el('advanced-date').value===iso)+'"')+'</td>';
    });
    const rows=[];while(cells.length)rows.push('<tr>'+cells.splice(0,7).join('')+'</tr>');
    el('advanced-calendar').innerHTML='<table><caption>'+monthLabel+'</caption><thead><tr>'+['Su','Mo','Tu','We','Th','Fr','Sa'].map(day=>'<th scope="col">'+day+'</th>').join('')+'</tr></thead><tbody>'+rows.join('')+'</tbody></table>';
  }
  calendar();
  click('advanced-prev',()=>{month.setMonth(month.getMonth()-1);calendar();});
  click('advanced-next',()=>{month.setMonth(month.getMonth()+1);calendar();});
  function chooseDate(){const value=el('advanced-date').value;if(value){const [year,m]=value.split('-').map(Number);month=new Date(year,m-1,1);}show('advanced-date-result',value||'No date selected');calendar();}
  on('advanced-date','change',chooseDate);on('advanced-calendar','click',e=>{const choice=e.target.closest('[data-date]');if(choice){el('advanced-date').value=choice.dataset.date;chooseDate();el(choice.id)?.focus();}});
  let count=0,pending=false;
  function append(){for(let i=0;i<12;i++){const row=document.createElement('p');row.textContent='Record '+(++count);row.id='advanced-record-'+count;row.dataset.testid=row.id;el('advanced-scroll').append(row);}show('advanced-scroll-result',count+' records loaded');}
  append();on('advanced-scroll','scroll',()=>{const list=el('advanced-scroll');if(!pending&&list.scrollTop+list.clientHeight>=list.scrollHeight-12){pending=true;later(()=>{append();pending=false;},200);}});
  const clear=()=>{localStorage.removeItem(storageKey);sessionStorage.removeItem(storageKey);document.cookie=storageKey+'=; Max-Age=0; SameSite=Lax';};
  const storageAction=(id,fn)=>click(id,()=>{try{fn();}catch{show('advanced-storage-result','Browser storage is unavailable');}});
  storageAction('advanced-save',()=>{localStorage.setItem(storageKey,'local demo');sessionStorage.setItem(storageKey,'session demo');document.cookie=storageKey+'=cookie-demo; SameSite=Lax';show('advanced-storage-result','Demo values written');});
  storageAction('advanced-read',()=>{const cookie=document.cookie.split('; ').find(pair=>pair.startsWith(storageKey+'='));show('advanced-storage-result','Local: '+(localStorage.getItem(storageKey)||'empty')+'\nSession: '+(sessionStorage.getItem(storageKey)||'empty')+'\nCookie: '+(cookie?.split('=')[1]||'empty'));});
  storageAction('advanced-clear',()=>{clear();show('advanced-storage-result','Demo values cleared');});
  return ()=>{try{clear();}catch{/* Storage can be disabled. */}};
}

export function challenges({root,el,on,click,show}) {
  root.innerHTML=box('Functional bug · Quantity','<p>Requirement: each Add click increases cart quantity by one.</p>'+button('bug-cart','Add item')+result('bug-cart-result'))+
    box('UI bug · Text clipping','<p>Requirement: the order status remains readable at all widths.</p><div class="bug-clipped" id="bug-clipped" data-testid="bug-clipped">Awaiting dispatch confirmation</div>')+
    box('Validation bug · Boundary values','<p>Requirement: accept whole quantities from 1 through 10. Try 0, 1, 10, 11 and 1.5.</p><form id="bug-quantity-form" novalidate>'+field('bug-quantity','Quantity','number')+'<button '+attr('bug-submit')+' type="submit">Validate quantity</button></form>'+result('bug-result'))+
    box('Sample defect report','<dl><dt>Title</dt><dd>Valid upper boundary quantity is rejected</dd><dt>Steps</dt><dd>Enter 10, then select Validate quantity.</dd><dt>Expected</dt><dd>Quantity accepted.</dd><dt>Actual</dt><dd>Quantity rejected.</dd><dt>Severity</dt><dd>Medium · a supported quantity is blocked.</dd><dt>Priority</dt><dd>High · fix before the checkout exercise release.</dd></dl>');
  let items=0;show('bug-cart-result','Cart quantity: 0');
  click('bug-cart',()=>show('bug-cart-result','Cart quantity: '+(items+=2)));
  on('bug-quantity-form','submit',e=>{e.preventDefault();const value=Number(el('bug-quantity').value);show('bug-result',value>=1&&value<10?'Quantity accepted':'Quantity rejected');});
}
