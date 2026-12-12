import {attr,button,field,select,result,box} from './ui.js';

export function basics({root,on,click,el,show}) {
  root.innerHTML=box('Text and button',field('basic-text','Practice text')+button('basic-echo','Echo text')+result('basic-result'))+
    box('Radio and checkbox', '<fieldset><legend>Browser</legend>'+['Chromium','Firefox'].map(name=>'<label><input type="radio" '+attr('basic-'+name.toLowerCase()).replace(/name="[^"]+"/,'name="basic-browser"')+' value="'+name+'"> '+name+'</label>').join('')+'</fieldset>'+field('basic-consent','Enable preference','checkbox')+result('basic-choice'))+
    box('Links, image and SVG','<p><a '+attr('basic-link')+' href="#forms">Open Forms and Authentication</a></p><img '+attr('basic-image')+' src="./assets/terminal.svg" alt="Jarvis training terminal" width="240" height="96"><svg '+attr('basic-svg')+' viewBox="0 0 44 44" width="44" height="44" role="img" aria-label="Cyan indicator"><circle cx="22" cy="22" r="18" fill="none" stroke="currentColor"/><path d="m13 22 6 6 12-13" fill="none" stroke="currentColor" stroke-width="3"/></svg>')+
    box('Control states',button('basic-disabled','Disabled','disabled')+button('basic-toggle','Show hidden element','aria-controls="basic-hidden" aria-expanded="false"')+'<p id="basic-hidden" data-testid="basic-hidden" hidden>Hidden element revealed</p>');
  click('basic-echo',()=>show('basic-result',el('basic-text').value.trim()||'Enter text first'));
  for(const id of ['basic-chromium','basic-firefox','basic-consent']) on(id,'change',()=>show('basic-choice',(root.querySelector('[name=basic-browser]:checked')?.value||'No browser')+' · Preference '+(el('basic-consent').checked?'on':'off')));
  click('basic-toggle',()=>{ const hidden=el('basic-hidden'); hidden.hidden=!hidden.hidden; show('basic-toggle',hidden.hidden?'Show hidden element':'Hide element'); el('basic-toggle').setAttribute('aria-expanded',String(!hidden.hidden)); });
}

export function forms({root,el,on,click,show}) {
  const accounts=new Map([['student@example.test','JarvisDemo123!']]);
  const form=(id,html,label)=>'<form id="'+id+'" data-testid="'+id+'" novalidate>'+html+'<button type="submit" '+attr(id+'-submit')+'>'+label+'</button></form>'+result(id+'-result');
  root.innerHTML=box('Login','<p>Dummy login <code>student@example.test</code> / <code>JarvisDemo123!</code></p>'+form('login',field('login-email','Email','email','required')+field('login-password','Password','password','required autocomplete="off"')+button('login-show','Show password','aria-pressed="false"'),'Sign in'))+
    box('Registration',form('register',field('register-email','Dummy email','email','required')+field('register-password','Practice password','password','required minlength="8" autocomplete="off"')+field('register-confirm','Confirm practice password','password','required autocomplete="off"'),'Register'))+
    box('Forgot password',form('recover',field('recover-email','Dummy email','email','required'),'Simulate reset')+'<p>Simulated recovery. No email is sent.</p>');
  click('login-show',()=>{const input=el('login-password');input.type=input.type==='password'?'text':'password';el('login-show').setAttribute('aria-pressed',String(input.type==='text'));show('login-show',input.type==='text'?'Hide password':'Show password');});
  const validEmail=id=>el(id).validity.valid&&el(id).value.toLowerCase().endsWith('@example.test');
  function submit(id,fn){on(id,'submit',e=>{e.preventDefault();const [ok,message]=fn();el(id+'-result').classList.toggle('error',!ok);show(id+'-result',message);});}
  submit('login',()=> validEmail('login-email')&&accounts.get(el('login-email').value.toLowerCase())===el('login-password').value?[true,'Signed in successfully']:[false,'Invalid practice email or password']);
  submit('register',()=>{
    const email=el('register-email').value.toLowerCase(), pass=el('register-password').value;
    if(!validEmail('register-email'))return [false,'Use a valid @example.test email'];
    if(pass.length<8)return [false,'Use at least 8 characters'];
    if(pass!==el('register-confirm').value)return [false,'Passwords do not match'];
    if(accounts.has(email))return [false,'This practice email is registered'];
    accounts.set(email,pass);el('register').reset();return [true,'Practice account registered'];
  });
  submit('recover',()=>validEmail('recover-email')?[true,'Password reset simulated']: [false,'Use a valid @example.test email']);
}

export function dropdowns({root,el,on,click,show}) {
  const tools=['Selenium','Playwright','Cypress','WebdriverIO'];
  const locations={India:['Chennai','Bengaluru'],Japan:['Tokyo','Osaka'],Canada:['Toronto','Vancouver']};
  root.innerHTML=box('Native selects',select('drop-single','Single browser',['Choose','Chromium','Firefox','WebKit'])+select('drop-multi','Multiple tools',tools,'multiple size="4"')+result('drop-native-result'))+
    box('Custom and searchable list',button('drop-open','Choose tool','aria-expanded="false" aria-controls="drop-list"')+'<div id="drop-list" hidden>'+field('drop-search','Filter tools','search')+'<div id="drop-options"></div></div>'+result('drop-custom-result'))+
    box('Auto-suggestion',field('drop-auto','Tool suggestion','text','list="drop-suggestions"')+'<datalist id="drop-suggestions">'+tools.map(tool=>'<option value="'+tool+'"></option>').join('')+'</datalist>'+result('drop-auto-result'))+
    box('Dependent dropdown',select('drop-country','Country',['Choose',...Object.keys(locations)])+select('drop-city','City',['Choose country'],'disabled')+result('drop-city-result'));
  function native(){show('drop-native-result',el('drop-single').value+' · '+Array.from(el('drop-multi').selectedOptions,o=>o.value).join(', '));}
  on('drop-single','change',native);on('drop-multi','change',native);
  function options(){const list=tools.filter(tool=>tool.toLowerCase().includes(el('drop-search').value.toLowerCase()));el('drop-options').innerHTML=list.map(tool=>button('drop-option-'+tool.toLowerCase(),tool)).join('')||'<p>No matching tools</p>';}
  function open(visible){el('drop-list').hidden=!visible;el('drop-open').setAttribute('aria-expanded',String(visible));if(visible)el('drop-search').focus();}
  options();click('drop-open',()=>open(el('drop-list').hidden));on('drop-search','input',options);
  on('drop-options','click',e=>{const option=e.target.closest('button');if(option){show('drop-custom-result',option.textContent);open(false);el('drop-open').focus();}});
  on('drop-list','keydown',e=>{if(e.key==='Escape'){open(false);el('drop-open').focus();}});
  on('drop-auto','change',()=>show('drop-auto-result',tools.includes(el('drop-auto').value)?'Suggestion selected':'Choose a suggested tool'));
  on('drop-country','change',()=>{const cities=locations[el('drop-country').value];el('drop-city').disabled=!cities;el('drop-city').innerHTML=['Choose city',...(cities||[])].map(city=>'<option>'+city+'</option>').join('');show('drop-city-result','');});
  on('drop-city','change',()=>show('drop-city-result',el('drop-city').selectedIndex?el('drop-city').value:''));
}

export function browser({root,el,click,show,signal}) {
  let child;
  root.innerHTML=box('Native dialogs',button('browser-alert','Simple alert')+button('browser-confirm','Confirmation alert')+button('browser-prompt','Prompt alert')+result('browser-result'))+
    box('Modal',button('browser-modal','Open modal')+'<dialog id="browser-dialog" data-testid="browser-dialog" aria-labelledby="browser-dialog-title"><h3 id="browser-dialog-title">Practice modal</h3><p>Close this dialog to return to the module.</p><form method="dialog"><button '+attr('browser-close')+'>Close modal</button></form></dialog>')+
    box('Frames and nested frames','<iframe id="browser-frame" data-testid="browser-frame" name="practice-frame" title="Practice frame" src="./frames/outer.html"></iframe><iframe id="browser-inline-frame" data-testid="browser-inline-frame" title="Inline practice frame" src="./frames/inner.html"></iframe>')+
    box('Windows and tabs','<p><a '+attr('browser-tab')+' href="./frames/window.html" target="_blank" rel="noopener">Open new tab</a></p>'+button('browser-window','Open popup window')+result('browser-window-result'));
  click('browser-alert',()=>{alert('Jarvis practice alert');show('browser-result','Alert dismissed');});
  click('browser-confirm',()=>show('browser-result',confirm('Confirm practice action?')?'Confirmed':'Cancelled'));
  click('browser-prompt',()=>{const value=prompt('Enter a practice message');show('browser-result',value===null?'Prompt cancelled':'Prompt: '+value);});
  click('browser-modal',()=>el('browser-dialog').showModal());
  click('browser-window',()=>{child=window.open('./frames/window.html','jarvis-practice-window','popup,width=580,height=440');show('browser-window-result',child?'Window opened':'Popup blocked');});
  signal.addEventListener('abort',()=>child?.close(),{once:true});
}

export function actions({root,el,on,click,show}) {
  root.innerHTML=box('Pointer interactions','<div id="action-hover" data-testid="action-hover" class="mouse-target" tabindex="0">Hover or focus here</div>'+button('action-double','Double-click me')+button('action-context','Right-click me')+result('action-pointer-result'))+
    box('Drag and drop','<div id="action-drag" data-testid="action-drag" class="mouse-target" draggable="true">Practice token</div><div id="action-drop" data-testid="action-drop" class="dropzone">Drop target</div>'+button('action-move','Move token with keyboard')+result('action-drop-result'))+
    box('Slider and keyboard',field('action-slider','Volume','range','min="0" max="100" value="50"')+result('action-slider-result')+field('action-key','Press Enter or Shift + K inside this field')+result('action-key-result'))+
    box('Scrolling','<div id="action-scroll" class="scrollbox" tabindex="0" aria-label="Scroll practice list" data-testid="action-scroll">'+Array.from({length:20},(_,i)=>'<p>Checkpoint '+(i+1)+'</p>').join('')+'</div>'+result('action-scroll-result'));
  for(const event of ['mouseenter','focus'])on('action-hover',event,()=>show('action-pointer-result','Hover target activated'));
  on('action-double','dblclick',()=>show('action-pointer-result','Double click detected'));
  on('action-context','contextmenu',e=>{e.preventDefault();show('action-pointer-result','Context click detected');});
  const move=()=>{el('action-drop').append(el('action-drag'));show('action-drop-result','Token moved');};
  on('action-drag','dragstart',e=>e.dataTransfer.setData('text/plain','practice-token'));
  on('action-drop','dragover',e=>e.preventDefault());
  on('action-drop','drop',e=>{e.preventDefault();if(e.dataTransfer.getData('text/plain')==='practice-token')move();});
  click('action-move',move);
  show('action-slider-result','50');on('action-slider','input',()=>show('action-slider-result',el('action-slider').value));
  on('action-key','keydown',e=>{if(e.key==='Enter'||(e.shiftKey&&e.key.toLowerCase()==='k')){e.preventDefault();show('action-key-result',e.key==='Enter'?'Enter detected':'Shift + K detected');}});
  on('action-scroll','scroll',()=>{const list=el('action-scroll');show('action-scroll-result',list.scrollTop+list.clientHeight>=list.scrollHeight-1?'End reached':'Offset '+Math.round(list.scrollTop)+' px');});
}
