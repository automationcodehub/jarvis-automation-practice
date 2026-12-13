import {attr,button,field,select,result,box,highlightCode} from './ui.js';

const reply=(status,body)=>({status,body});
const statuses={200:'OK',201:'Created',204:'No Content',400:'Bad Request',401:'Unauthorized',404:'Not Found',405:'Method Not Allowed',422:'Unprocessable Content'};
const allowed=['Active','Paused'];
export function createMockApi(seed){
  const rows=new Map(seed.map(record=>[record.id,{...record}]));
  let next=Math.max(0,...rows.keys())+1;
  return ({method,path,token,body})=>{
    const route=/^\/records(?:\/([1-9]\d*))?$/.exec(path);
    if(!route)return reply(404,{error:'Mock route not found'});
    const id=Number(route[1]);
    if(method==='GET'){
      if(!id)return reply(200,Array.from(rows.values()));
      return rows.has(id)?reply(200,rows.get(id)):reply(404,{error:'Record not found'});
    }
    if(token!=='Bearer jarvis-demo-token')return reply(401,{error:'Use Bearer jarvis-demo-token'});
    if((method==='POST'&&id)||(method!=='POST'&&!id))return reply(405,{error:'Method does not match this route'});
    if(id&&!rows.has(id))return reply(404,{error:'Record not found'});
    if(method==='DELETE'){rows.delete(id);return reply(204,null);}
    if(!['POST','PUT','PATCH'].includes(method))return reply(405,{error:'Method not supported'});
    let data;
    try{data=JSON.parse(body);}catch{return reply(400,{error:'Malformed JSON'});}
    if(!data||typeof data!=='object'||Array.isArray(data)||!Object.keys(data).length||Object.keys(data).some(key=>!['name','status'].includes(key)))return reply(422,{error:'Supply name and/or status fields'});
    const candidate=method==='PATCH'?{...rows.get(id),...data}:data;
    if(typeof candidate.name!=='string'||!candidate.name.trim()||candidate.name.trim().length>80||!allowed.includes(candidate.status)){
      return reply(422,{error:'Name must be 1–80 characters and status must be Active or Paused'});
    }
    const record={id:id||next++,name:candidate.name.trim(),status:candidate.status};
    rows.set(record.id,record);return reply(method==='POST'?201:200,record);
  };
}

export function api({root,el,on,show},fixtures){
  const request=createMockApi(fixtures);
  root.innerHTML=box('Mock API request builder','<p>These requests are simulated in this browser. GitHub Pages serves the static lab. No HTTP request is sent to these mock routes.</p><p>Read <code>/records</code> or <code>/records/1</code>. POST to <code>/records</code>. PUT, PATCH and DELETE target a record ID. Mutations use <code>Bearer jarvis-demo-token</code>.</p>'+
    '<form id="api-form" novalidate><div class="row">'+select('api-method','Method',['GET','POST','PUT','PATCH','DELETE'])+field('api-path','Mock path','text','value="/records"')+field('api-token','Mock Authorization','text','placeholder="Bearer jarvis-demo-token"')+'</div>'+
    '<label for="api-body">JSON request body<textarea '+attr('api-body')+' rows="4">{"name":"Practice record","status":"Active"}</textarea></label><button type="submit" '+attr('api-send')+'>Send mock request</button></form>',true)+
    box('Mock response',result('api-status')+'<pre tabindex="0" id="api-response" data-testid="api-response" aria-live="polite">Send a mock request to inspect its response.</pre>',true);
  on('api-form','submit',event=>{
    event.preventDefault();
    const response=request({method:el('api-method').value,path:el('api-path').value.trim(),token:el('api-token').value.trim(),body:el('api-body').value});
    show('api-status',response.status+' '+statuses[response.status]);
    if (response.body===null) show('api-response','No response body');
    else el('api-response').innerHTML=highlightCode(JSON.stringify(response.body,null,2),'json');
  });
}
