import {attr,button,field,select,result,box,escape} from './ui.js';

const initial=[
  ['Orion smoke suite','Active',12],['Vega regression','Paused',36],['Atlas checkout','Active',22],
  ['Nova accessibility','Draft',18],['Pulse booking','Paused',41],['Astra account','Active',27],
  ['Echo navigation','Draft',14],['Comet browser','Active',31]
];
const tableSchema={title:'Dynamic suites',item:'Suite',detail:'Owner code',unit:'Test cases',states:['Draft','Active','Paused'],min:1,max:500,
  fixtures:initial.map(([name,state,amount])=>[name,'QA-01',amount,state]), action:['Activate','Active',['Draft','Paused']]};

export function tables(context) {
  const {root}=context;
  root.innerHTML=box('Static reference table','<div class="table-wrap" tabindex="0"><table id="static-table" data-testid="static-table"><caption>Browser coverage</caption><thead><tr><th scope="col">Browser</th><th scope="col">Engine</th></tr></thead><tbody><tr><td>Chromium</td><td>Blink</td></tr><tr><td>Firefox</td><td>Gecko</td></tr><tr><td>WebKit</td><td>WebKit</td></tr></tbody></table></div>')+
    box('XPath practice','<p>Find the action in the row whose first cell contains a suite name.</p><pre tabindex="0">'+escape("//table[@id='table-grid']//tr[td[1][normalize-space()='Orion smoke suite']]//button[normalize-space()='Edit']")+'</pre>')+'<div id="table-workspace" class="wide"></div>';
  records(context,'table',tableSchema);
}

const projects={
  commerce:{title:'E-Commerce',item:'Order',detail:'SKU',unit:'Quantity',states:['Cart','Placed','Shipped'],min:1,max:20,fixtures:[['Order A101','KB-101',2,'Cart'],['Order A102','MS-204',1,'Shipped']],action:['Place order','Placed',['Cart']],help:'Create a cart order with a dummy SKU and quantity, then place it.'},
  bank:{title:'Banking',item:'Transfer',detail:'Demo payee code',unit:'Amount in demo credits',states:['Draft','Posted','Cancelled'],min:1,max:10000,fixtures:[['Transfer B201','PAYEE-01',250,'Draft'],['Transfer B202','PAYEE-02',125,'Posted']],action:['Post transfer','Posted',['Draft']],help:'Create and post a transfer in demo credits. No funds move.'},
  hospital:{title:'Hospital management',item:'Appointment',detail:'Demo patient code',unit:'Duration in minutes',states:['Scheduled','Checked in','Completed'],min:5,max:180,fixtures:[['Appointment H301','PAT-DEMO-01',30,'Scheduled'],['Appointment H302','PAT-DEMO-02',45,'Completed']],action:['Check in','Checked in',['Scheduled']],help:'Schedule a dummy appointment and check in using a fictional patient code.'},
  hr:{title:'HR management',item:'Leave request',detail:'Demo staff code',unit:'Leave days',states:['Pending','Approved','Declined'],min:1,max:30,fixtures:[['Leave HR401','STAFF-01',3,'Pending'],['Leave HR402','STAFF-02',5,'Approved']],action:['Approve leave','Approved',['Pending']],help:'Submit a leave request and practice manager approval.'},
  student:{title:'Student registration',item:'Enrollment',detail:'Course code',unit:'Credits',states:['Pending','Enrolled','Withdrawn'],min:1,max:24,fixtures:[['Enrollment S501','QA-101',3,'Pending'],['Enrollment S502','JS-201',4,'Enrolled']],action:['Enroll student','Enrolled',['Pending']],help:'Choose a course code and credits, then enroll a fictional student.'},
  employee:{title:'Employee management',item:'Employee record',detail:'Department code',unit:'Work hours per week',states:['Onboarding','Active','Inactive'],min:1,max:60,fixtures:[['Employee E601','QA',40,'Onboarding'],['Employee E602','OPS',35,'Active']],action:['Activate employee','Active',['Onboarding']],help:'Create an employee record with a dummy identifier and activate it.'},
  flight:{title:'Flight booking',item:'Reservation',detail:'Route code',unit:'Seats',states:['Held','Ticketed','Cancelled'],min:1,max:9,fixtures:[['Reservation F701','MAA-SIN',2,'Held'],['Reservation F702','BLR-DEL',1,'Ticketed']],action:['Issue demo ticket','Ticketed',['Held']],help:'Hold seats using a dummy route code, then issue a simulated ticket.'},
  hotel:{title:'Hotel booking',item:'Booking',detail:'Room code',unit:'Nights',states:['Reserved','Checked in','Cancelled'],min:1,max:30,fixtures:[['Booking HT801','ROOM-204',2,'Reserved'],['Booking HT802','ROOM-305',4,'Checked in']],action:['Check in guest','Checked in',['Reserved']],help:'Reserve a dummy room and check in a fictional guest.'}
};

export function simulations(context) {
  const {root,on,el,signal}=context;
  root.innerHTML=box('Choose a simulated application','<p>Use fictional codes and demo values. Each application keeps its own records for this module visit.</p>'+select('project-select','Application',Object.values(projects).map(p=>p.title)),true)+'<div id="project-workspace" class="wide"></div>';
  const states=new Map();
  let controller;
  function activate(){
    controller?.abort();controller=new AbortController();
    const project=Object.keys(projects)[el('project-select').selectedIndex];
    if(!states.has(project))states.set(project,createState(projects[project]));
    records({...context,signal:controller.signal},'project',projects[project],states.get(project));
  }
  signal.addEventListener('abort',()=>controller?.abort(),{once:true});
  on('project-select','change',activate);activate();
}

function createState(schema){
  return {rows:schema.fixtures.map(([name,detail,amount,status],index)=>({id:index+1,name,detail,amount,status})),next:schema.fixtures.length+1};
}

function records({root,signal},prefix,schema,state=createState(schema)){
  const id=key=>prefix+'-'+key;
  const mount=root.querySelector('#'+id('workspace'));
  const get=key=>mount.querySelector('#'+id(key));
  const bind=(key,event,fn)=>get(key).addEventListener(event,fn,{signal});
  const b=(key,label,more)=>button(id(key),label,more);
  const f=(key,label,type,more)=>field(id(key),label,type,more);
  const rowAction=(row,key,label)=>b(key+'-'+row.id,label,'data-action="'+key+'" data-row="'+row.id+'"');
  let page=0, editing=null, deleting=null, sortKey='id', direction=1;
  const pageSize=4;
  mount.innerHTML=box(schema.title,(schema.help?'<p>'+schema.help+'</p>':'')+
    '<div class="row">'+f('search','Search records','search')+select(id('filter'),'Filter by status',['All',...schema.states])+'</div>'+
    '<div class="table-wrap" tabindex="0"><table '+attr(id('grid'))+'><thead><tr>'+[['name',schema.item],['detail',schema.detail],['amount',schema.unit],['status','Status']].map(([key,label])=>'<th scope="col" id="'+id('head-'+key)+'">'+b('sort-'+key,label)+'</th>').join('')+'<th scope="col">Actions</th></tr></thead><tbody id="'+id('rows')+'"></tbody></table></div>'+
    '<div class="row">'+b('previous','Previous')+result(id('page'))+b('next','Next')+'</div>'+
    '<form id="'+id('form')+'" novalidate><h3 id="'+id('form-title')+'">Add '+schema.item.toLowerCase()+'</h3>'+
    '<div class="row">'+f('name',schema.item+' reference','text','required maxlength="64"')+f('detail',schema.detail,'text','required maxlength="40"')+
    f('amount',schema.unit,'number','required min="'+schema.min+'" max="'+schema.max+'" step="1"')+select(id('status'),'Record status',schema.states)+'</div>'+
    '<button type="submit" '+attr(id('submit'))+'>Add record</button>'+b('cancel','Cancel edit','hidden')+'</form>'+result(id('result'))+
    '<dialog id="'+id('dialog')+'" aria-labelledby="'+id('delete-title')+'"><h3 id="'+id('delete-title')+'">Delete record?</h3><form method="dialog"><button type="submit" value="cancel" autofocus>Cancel</button><button type="submit" '+attr(id('confirm-delete'))+' value="delete">Delete</button></form></dialog>',true);
  function message(value,error=false){get('result').textContent=value;get('result').classList.toggle('error',error);}
  function draw(){
    const query=get('search').value.trim().toLowerCase(), filter=get('filter').value;
    const rows=state.rows.filter(row=>(filter==='All'||row.status===filter)&&[row.name,row.detail,row.amount,row.status].some(value=>String(value).toLowerCase().includes(query)));
    rows.sort((a,b)=>direction*(typeof a[sortKey]==='number'?a[sortKey]-b[sortKey]:a[sortKey].localeCompare(b[sortKey])));
    const pages=Math.max(1,Math.ceil(rows.length/pageSize));page=Math.min(page,pages-1);
    get('page').textContent='Page '+(page+1)+' of '+pages+' · '+rows.length+' records';
    get('previous').disabled=page===0;get('next').disabled=page+1>=pages;
    get('rows').innerHTML=rows.slice(page*pageSize,(page+1)*pageSize).map(row=>'<tr id="'+id('row-'+row.id)+'" data-testid="'+id('row-'+row.id)+'"><td>'+escape(row.name)+'</td><td>'+escape(row.detail)+'</td><td>'+row.amount+'</td><td>'+escape(row.status)+'</td><td><div class="row">'+rowAction(row,'edit','Edit')+rowAction(row,'delete','Delete')+(schema.action[2].includes(row.status)?rowAction(row,'advance',schema.action[0]):'')+'</div></td></tr>').join('')||'<tr><td colspan="5">No matching records</td></tr>';
  }
  for(const key of ['name','detail','amount','status'])bind('sort-'+key,'click',()=>{
    direction=sortKey===key?-direction:1;sortKey=key;
    for(const header of mount.querySelectorAll('th[aria-sort]'))header.removeAttribute('aria-sort');
    get('head-'+key).setAttribute('aria-sort',direction===1?'ascending':'descending');page=0;draw();
  });
  bind('search','input',()=>{page=0;draw();});bind('filter','change',()=>{page=0;draw();});
  bind('previous','click',()=>{page--;draw();});bind('next','click',()=>{page++;draw();});
  function clearEditor(){editing=null;get('form').reset();get('form-title').textContent='Add '+schema.item.toLowerCase();get('submit').textContent='Add record';get('cancel').hidden=true;}
  bind('cancel','click',()=>{clearEditor();message('Edit cancelled');});
  bind('form','submit',event=>{
    event.preventDefault();
    const entry={name:get('name').value.trim(),detail:get('detail').value.trim(),amount:get('amount').valueAsNumber,status:get('status').value};
    if(!entry.name||!entry.detail||!Number.isInteger(entry.amount)||!get('amount').validity.valid){message('Enter both text fields and a whole number from '+schema.min+' to '+schema.max+'.',true);return;}
    if(state.rows.some(row=>row.id!==editing&&row.name.toLowerCase()===entry.name.toLowerCase())){message('This reference already exists.',true);return;}
    if(editing){Object.assign(state.rows.find(row=>row.id===editing),entry);message('Record updated');}else{state.rows.push({id:state.next++,...entry});message('Record added');}
    clearEditor();draw();
  });
  bind('rows','click',event=>{
    const action=event.target.closest('button[data-action]');if(!action)return;
    const row=state.rows.find(entry=>entry.id===Number(action.dataset.row));
    if(action.dataset.action==='edit'){
      editing=row.id;for(const key of ['name','detail','amount','status'])get(key).value=row[key];
      get('form-title').textContent='Edit '+row.name;get('submit').textContent='Save record';get('cancel').hidden=false;get('name').focus();
    }else if(action.dataset.action==='delete'){
      deleting=row.id;get('dialog').returnValue='';get('dialog').showModal();
    }else{
      row.status=schema.action[1];if(editing===row.id)get('status').value=row.status;message('Status changed to '+row.status);draw();
      get('edit-'+row.id)?.focus();
    }
  });
  get('dialog').querySelector('form').addEventListener('submit',event=>{
    event.preventDefault();
    const confirm=event.submitter?.value==='delete';
    get('dialog').close();
    if(confirm){
      state.rows=state.rows.filter(row=>row.id!==deleting);
      if(editing===deleting)clearEditor();message('Record deleted');draw();get('search').focus();
    }
    deleting=null;
  },{signal});
  draw();
}
