export const escape = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export const attr = id => 'id="'+id+'" name="'+id+'" class="practice-control" data-testid="'+id+'"';
export const button = (id, label, more='') => '<button type="button" '+attr(id)+' '+more+'>'+label+'</button>';
export const field = (id,label,type='text',more='') => '<label for="'+id+'">'+label+'<input type="'+type+'" '+attr(id)+' '+more+'></label>';
export const select = (id,label,options,more='') => '<label for="'+id+'">'+label+'<select '+attr(id)+' '+more+'>'+ options.map(value=>'<option>'+escape(value)+'</option>').join('')+'</select></label>';
export const result = id => '<output id="'+id+'" class="result" data-testid="'+id+'" aria-live="polite"></output>';
export const box = (title,html,wide=false) => '<section class="exercise'+(wide?' wide':'')+'"><h3>'+title+'</h3>'+html+'</section>';
export function context(root, signal) {
  const el = id => root.querySelector('#'+CSS.escape(id));
  const on = (id,event,fn) => el(id).addEventListener(event,fn,{signal});
  const show = (id,value) => { el(id).textContent=value; };
  const click = (id,fn) => on(id,'click',fn);
  const later = (fn,ms) => {
    const timer=setTimeout(()=>{if(!signal.aborted)fn();},ms);
    signal.addEventListener('abort',()=>clearTimeout(timer),{once:true});
  };
  return {el,on,show,click,later,root,signal};
}

export function highlightCode(source, format = 'source') {
  const tokens = format === 'json'
    ? /("(?:\\.|[^"\\\r\n])*")|\b(?:true|false|null)\b/g
    : /("(?:\\.|[^"\\\r\n])*"|'(?:\\.|[^'\\\r\n])*')|(\/\/[^\r\n]*)|(?:@[A-Za-z]+\b|\b(?:import|from|const|let|async|await|new|public|void|try|finally|if|throw|return|true|false|null|Feature|Scenario|Given|When|Then|And)\b)/g;
  let html = '';
  let end = 0;
  for (const match of source.matchAll(tokens)) {
    const [token, string, comment] = match;
    const style = string ? 'string' : comment ? 'comment' : 'keyword';
    html += escape(source.slice(end, match.index)) +
      '<span class="code-' + style + '">' + escape(token) + '</span>';
    end = match.index + token.length;
  }
  return html + escape(source.slice(end));
}
