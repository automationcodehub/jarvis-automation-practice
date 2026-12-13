import {escape,field,select,result} from './ui.js';

const datasets={
  source:[[101,10],[102,15],[103,8]],
  target:[[101,20],[102,29],[104,16]]
};
const samples={
  Baseline:{times:[92,94,96,97,99,105,110,112,114,118,121,124,127,131,136,142,149,160,175,198],failures:0},
  'Busy window':{times:[95,105,110,130,135,138,140,145,150,155,160,165,180,190,210,230,245,265,410,570],failures:2}
};
const rows=[[101,'PAID'],[102,'PENDING'],[103,'PAID'],[104,'CANCELLED']];
const grid=(headers,rows)=>'<div class="table-wrap" tabindex="0"><table><thead><tr>'+headers.map(header=>'<th scope="col">'+escape(header)+'</th>').join('')+'</tr></thead><tbody>'+
  rows.map(row=>'<tr>'+row.map(value=>'<td>'+escape(value)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
const csv=rows=>rows.map(row=>row.join(',')).join('\n');
const dataInput=(id,title,value)=>'<label for="'+id+'">'+title+'<textarea id="'+id+'" name="'+id+'" data-testid="'+id+'" rows="4" maxlength="2000" spellcheck="false">'+escape(value)+'</textarea></label>';

function etlForm(){
  return '<p>Edit two fictional CSV datasets. Use one <code>id,amount</code> row per line and no header. The expected target amount is twice the source amount.</p>'+
    '<div class="testing-data-grid">'+dataInput('testing-source','Source dataset',csv(datasets.source))+dataInput('testing-target','Target dataset',csv(datasets.target))+'</div>';
}

function calculateETL(form) {
  function parse(text,label) {
    const values=new Map();
    const lines=text.trim().split(/\r?\n/).filter(line=>line.trim());
    if(!lines.length)throw new Error(label+' dataset is empty.');
    for(const [i,line] of lines.entries()){
      const match=/^\s*(\d+)\s*,\s*(-?\d+(?:\.\d+)?)\s*$/.exec(line);
      if(!match)throw new Error(label+' row '+(i+1)+' must contain a numeric id and amount.');
      const id=Number(match[1]),amount=Number(match[2]);
      if(!Number.isSafeInteger(id)||!Number.isFinite(amount*2))throw new Error(label+' row '+(i+1)+' contains an out-of-range value.');
      if(values.has(id))throw new Error(label+' contains duplicate ID '+id+'.');
      values.set(id,amount);
    }
    return values;
  }
  try{
    const source=parse(form.elements.namedItem('testing-source').value,'Source');
    const target=parse(form.elements.namedItem('testing-target').value,'Target');
    const issues=[];
    for(const [id,amount] of source){
      const expected=amount*2;
      if(!target.has(id))issues.push('Missing target ID '+id);
      else if(Math.abs(target.get(id)-expected)>1e-8)issues.push('ID '+id+': expected '+expected+', found '+target.get(id));
    }
    for(const id of target.keys())if(!source.has(id))issues.push('Unexpected target ID '+id);
    return source.size+' source rows; '+target.size+' target rows.\n'+(issues.length?issues.join('\n'):'All records reconcile.');
  }catch(error){return error.message;}
}

const exercises={
  etl:{form:etlForm,evaluate:calculateETL},
  performance:{
    form:()=>'<p>Analyze recorded fixture values. No requests or load are generated.</p>'+
      select('testing-sample','Sample run',Object.keys(samples))+
      field('testing-p95-target','Maximum p95 in ms','number','value="250" min="0" required')+
      field('testing-error-target','Maximum error rate (%)','number','value="5" min="0" max="100" step="any" required')+
      '<details><summary>Recorded samples</summary>'+grid(['Run','Recorded timings (ms)','Failures'],Object.entries(samples).map(([name,sample])=>[name,sample.times.join(', '),sample.failures]))+'</details>',
    evaluate:form=>{
      const sample=samples[form.elements.namedItem('testing-sample').value];
      const ordered=[...sample.times].sort((a,b)=>a-b);
      const p95=ordered[Math.ceil(.95*ordered.length)-1];
      const errors=sample.failures/ordered.length*100;
      const passes=p95<=form.elements.namedItem('testing-p95-target').valueAsNumber&&errors<=form.elements.namedItem('testing-error-target').valueAsNumber;
      return ordered.length+' samples · p95 '+p95+' ms · error rate '+errors.toFixed(1)+'% · '+(passes?'Meets both objectives':'Misses at least one objective');
    }
  },
  sql:{
    form:()=>'<p>Browser filtering simulation over the sample rows. It does not execute SQL or connect to a database.</p>'+grid(['order_id','status'],rows)+select('testing-status','WHERE status equals',['PAID','PENDING','CANCELLED','UNKNOWN']),
    evaluate:form=>{
      const matches=rows.filter(row=>row[1]===form.elements.namedItem('testing-status').value);
      return matches.length+' matching rows'+(matches.length?': '+matches.map(row=>row.join(' / ')).join(', '):'.');
    }
  },
  duplicates:{
    form:()=>'<p>Browser grouping simulation over the sample order IDs. No SQL is executed.</p>'+select('testing-duplicate-fixture','Dataset',['101, 102, 101, 104','101, 102, 103, 104']),
    evaluate:form=>{
      const counts=new Map();
      for(const id of form.elements.namedItem('testing-duplicate-fixture').value.split(', '))counts.set(id,(counts.get(id)??0)+1);
      const duplicate=[...counts].filter(([,count])=>count>1);
      return duplicate.length?duplicate.map(([id,count])=>id+': '+count+' rows').join(', '):'No duplicate order IDs.';
    }
  },
  security:{
    form:()=>'<p>Read-only fictional policy. This exercise sends no requests.</p>'+grid(['Role','Read','Edit'],[['Viewer','Yes','No'],['Editor','Yes','Yes']])+
      select('testing-policy-role','Role',['Viewer','Editor'])+select('testing-policy-action','Action',['Read','Edit']),
    evaluate:form=>form.elements.namedItem('testing-policy-role').value==='Editor'||form.elements.namedItem('testing-policy-action').value==='Read'?'Expected decision: Allow':'Expected decision: Deny'
  },
  boundary:{
    form:()=>'<p>Compare a whole quantity with the inclusive 1–10 requirement.</p>'+field('testing-boundary','Order quantity','number','step="any" required'),
    evaluate:form=>{
      const value=form.elements.namedItem('testing-boundary').valueAsNumber;
      return Number.isInteger(value)&&value>=1&&value<=10?'Quantity accepted':'Quantity rejected';
    }
  },
  cases:{
    form:()=>'<p>Choose a case and reveal its expected result. This is a browser-only training fixture.</p>'+select('testing-case','Case type',['Positive','Negative']),
    evaluate:(form,lesson)=>form.elements.namedItem('testing-case').value==='Positive'?lesson.positive:lesson.negative
  }
};

export function exerciseMarkup(lesson) {
  const exercise=exercises[lesson.exercise?.kind??lesson.exercise]??exercises.cases;
  return '<form id="testing-exercise">'+exercise.form()+
    '<div class="row"><button type="submit" id="testing-run" data-testid="testing-run">Run exercise</button><button type="reset" id="testing-reset" data-testid="testing-reset">Reset exercise</button></div></form>'+result('testing-exercise-result');
}

export function bindTestingExercise(root,lesson,signal) {
  const exercise=exercises[lesson.exercise?.kind??lesson.exercise]??exercises.cases;
  const form=root.querySelector('#testing-exercise');
  const output=root.querySelector('#testing-exercise-result');
  if(!form||!output)return;
  form.addEventListener('submit',event=>{
    event.preventDefault();
    output.textContent=exercise.evaluate(form,lesson);
  },{signal});
  form.addEventListener('reset',()=>{output.textContent='';},{signal});
}
