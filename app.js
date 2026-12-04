(function(){var c=[
".hm2{display:flex;gap:12px;align-items:stretch}",
".rail{display:flex;flex-direction:column;gap:8px;width:52px;flex:none}",
".rd{flex:1 1 0;min-height:56px;border:0;border-radius:14px;background:rgba(128,128,128,.14);color:inherit;font:inherit;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;padding:0;cursor:pointer}",
".rd span{font-size:12px;font-weight:500;opacity:.65}",
".rd b{font-size:18px;font-weight:600;opacity:.8}",
".rd i{width:6px;height:6px;border-radius:50%;background:transparent}",
".rd i.h{background:var(--acc,#ff7a2e)}",
".rd.td{box-shadow:inset 0 0 0 1.5px var(--acc,#ff7a2e)}",
".rd.td span,.rd.td b{opacity:1}",
".rd.sel{background:var(--acc,#ff7a2e);color:#141414}",
".rd.sel span,.rd.sel b{opacity:1}",
".rd.sel i.h{background:#141414}",
".hcol{flex:1;min-width:0;display:flex;flex-direction:column;gap:12px}",
".hcol>.ft:only-child{flex:1;display:flex;flex-direction:column}",
".hcol>.ft:only-child .fx{flex:1}",
".hbelow{margin-top:18px;display:flex;flex-direction:column;gap:12px}",
".pps{display:flex;flex-wrap:wrap;gap:8px;margin:10px 0 4px}",
".pps>span{background:rgba(128,128,128,.14);border-radius:999px;padding:7px 12px;font-size:12px;font-weight:600}",
".pgg{display:inline-block;margin:16px 0 10px;font-size:13px;font-weight:600;border-bottom:2px solid var(--acc,#ff7a2e);padding-bottom:2px}",
".pgb{background:rgba(128,128,128,.12);border-radius:16px;padding:2px 16px}",
".pgr{all:unset;box-sizing:border-box;width:100%;display:flex;align-items:center;gap:10px;padding:12px 0;cursor:pointer;border-top:1px solid rgba(128,128,128,.2)}",
".pgb .pgr:first-child{border-top:0}",
".pgr:focus-visible{outline:2px solid var(--acc,#ff7a2e);outline-offset:2px;border-radius:8px}",
".pgn{flex:1;min-width:0;font-size:15px}",
".pgv{display:flex;flex-direction:column;align-items:flex-end;gap:3px}",
".pgv b{font-size:20px;font-weight:700;line-height:1}",
".pgd{display:flex;flex-wrap:wrap;gap:6px;justify-content:flex-end;font-size:12px}",
".pgc{opacity:.5;font-size:18px}",
".tbar{display:flex;gap:10px;margin-bottom:18px}",
".tbar button{height:52px;border:0;border-radius:16px;background:rgba(128,128,128,.14);color:inherit;font:inherit;font-size:14px;font-weight:600;display:flex;align-items:center;justify-content:center;gap:8px;cursor:pointer}",
".tbar .tadd{flex:1}",
".tbar .tadd b{color:var(--acc,#ff7a2e);font-size:20px;font-weight:500;line-height:1}",
".tbar .tsr{width:112px;flex:none;opacity:.55;cursor:default}",
"#nav{display:flex;justify-content:space-around;align-items:stretch;gap:4px}",
"#nav button.nb{all:unset;box-sizing:border-box;flex:1;min-width:0;display:flex;flex-direction:column;align-items:center;gap:4px;padding:8px 4px 6px;cursor:pointer;font:inherit;font-size:12px;font-weight:500;color:inherit;-webkit-tap-highlight-color:transparent}",
"#nav button.nb:focus-visible{outline:2px solid var(--acc,#ff7a2e);outline-offset:-2px;border-radius:12px}",
"#nav .ni{width:64px;height:32px;border-radius:16px;display:flex;align-items:center;justify-content:center;transition:background .2s,color .2s}",
"#nav .nb .nl{opacity:.85}",
"#nav button.nb.on .ni{background:rgba(255,122,46,.18);color:var(--acc,#ff7a2e)}",
"#nav button.nb.on .nl{color:var(--acc,#ff7a2e);opacity:1;font-weight:600}"
].join("");var s=document.createElement("style");s.textContent=c;document.head.appendChild(s)})();
var KEY=document.body.dataset.key||"treinos-v1",S={lists:[],active:null},editing=false,openId=null,menuId=null,histId=null,lastG="",addMode=null,addMenu=false,addAt="",gmId=null,inList=false,addNew=false;
var inSet=false,inIni=false,repId=null,progPg=false,ordOn=false,ordMode="x",cardMenu=null,grpSel=[],expanded={},odr=null,progOpen=false,libSel=[],exTxt="",dayOpen=false,selDay=null,newDays=[],newName="";
function getTheme(){try{return localStorage.getItem(KEY+"-tema")||"auto"}catch(e){return "auto"}}
function applyTheme(t){var r=document.documentElement;if(t==="light"||t==="dark")r.setAttribute("data-theme",t);else r.removeAttribute("data-theme")}
function setTheme(t){try{localStorage.setItem(KEY+"-tema",t)}catch(e){}applyTheme(t)}
var IC='<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">';
var ICO_HOME=IC+'<path d="M3 11.5 12 4l9 7.5"/><path d="M5.5 10v9.5a1 1 0 0 0 1 1H10v-6h4v6h3.5a1 1 0 0 0 1-1V10"/></svg>';
var ICO_DB=IC+'<path d="M3.5 9v6M6.5 6.5v11M17.5 6.5v11M20.5 9v6M6.5 12h11"/></svg>';
var ICO_GEAR=IC+'<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/></svg>';
function navHtml(){var t=inSet?"c":inIni?"i":"t";function b(k,ic,n){return '<button class="nb'+(t===k?' on':'')+'" data-tab="'+k+'"'+(t===k?' aria-current="page"':'')+'><span class="ni">'+ic+'</span><span class="nl">'+n+'</span></button>'}return b("i",ICO_HOME,"Início")+b("t",ICO_DB,"Treino")+b("c",ICO_GEAR,"Configurações")}
function tabTo(t){var was=inSet||inIni;inSet=t==="c";inIni=t==="i";addNew=false;histId=null;if(t==="t"){if(was&&history.state&&history.state.tr){history.back();return true}}else{try{if(was)history.replaceState({tr:1,t:t},"");else history.pushState({tr:1,t:t},"")}catch(x){}}return false}
function setHtml(){var t=getTheme();function o(v,n){return '<button data-th="'+v+'" class="'+(t===v?'on':'')+'">'+n+'</button>'}return '<h1 class="h pt">Configurações</h1><div class="card"><div class="h ct">Tema</div><p class="pg ps">Escolha como o app aparece</p><div class="th">'+o("auto","Automático")+o("light","Claro")+o("dark","Escuro")+'</div></div>'+'<div class="card bkc"><div class="h ct">Backup</div><p class="pg ps">Salve seus treinos e o histórico de cargas em um arquivo, ou restaure a partir de um.</p><div class="row"><button data-bx="1">Exportar</button><button class="alt" data-bi="1">Importar</button></div><input id="bkf" type="file" accept=".json,application/json" hidden><p class="pg" id="bkm">'+(S.lastBackup?"Último backup: "+fdate(S.lastBackup):"Nenhum backup exportado ainda.")+'</p></div>'}
try{var r=localStorage.getItem(KEY);if(r){var p=JSON.parse(r);if(p&&Array.isArray(p.lists))S=p}}catch(e){}
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
function uid(){return Date.now().toString(36)+Math.random().toString(36).slice(2,6)}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function cur(){return S.lists.find(function(l){return l.id===S.active})}
var GDEF=["Peito","Ombro","Tríceps","Costas","Bíceps","Quadríceps","Posterior","Glúteos","Panturrilha","Abdômen","Antebraço","Trapézio"];
function gk(i){return String(i.g||"").trim().toLowerCase()}
function gsync(l){var out=[],seen={};function add(g){g=String(g||"").trim();var k=g.toLowerCase();if(g&&!seen[k]){seen[k]=1;out.push(g)}}(Array.isArray(l.groups)?l.groups:[]).forEach(add);l.items.forEach(function(i){add(i.g)});l.groups=out;return out}
function ensureGroup(l,g){g=String(g||"").trim();if(!g)return "";var k=g.toLowerCase(),f=gsync(l).find(function(x){return x.toLowerCase()===k});if(f)return f;l.groups.push(g);return g}
function place(l,it){var k=gk(it),at=-1;l.items=l.items.filter(function(x){return x!==it});for(var n=l.items.length-1;n>=0;n--){if(gk(l.items[n])===k){at=n+1;break}}if(at<0)at=l.items.length;l.items.splice(at,0,it)}
function pad(n){return n<10?"0"+n:""+n}
function wkey(d){var x=new Date(d.getFullYear(),d.getMonth(),d.getDate());x.setDate(x.getDate()-((x.getDay()+6)%7));return x.getFullYear()+"-"+pad(x.getMonth()+1)+"-"+pad(x.getDate())}
function wlabel(k){var p=k.split("-"),a=new Date(+p[0],+p[1]-1,+p[2]),b=new Date(a.getFullYear(),a.getMonth(),a.getDate()+6);return pad(a.getDate())+"/"+pad(a.getMonth()+1)+" a "+pad(b.getDate())+"/"+pad(b.getMonth()+1)}
function rollWeek(){var k=wkey(new Date());if(!S.week){S.week=k;save();return false}if(S.week>=k)return false;S.lists.forEach(function(l){if(l.test)return;l.items.forEach(function(i){var os=(i.sets||[]).filter(isOk);if(os.length){(i.hist=i.hist||[]).push({w:S.week,sets:os.map(function(x){return {kg:x.kg,reps:x.reps}})})}i.sets=(i.sets||[]).map(function(x){return {kg:x.kg,reps:x.reps,ok:false}});i.done=false})});expanded={};S.week=k;save();return true}
function wnum(x){var n=parseFloat(String(x).replace(",","."));return isNaN(n)?0:n}
function fkg(n){return String(Math.round(n*100)/100).replace(".",",")}
function best(sets){var r=null;(sets||[]).forEach(function(s){var kg=wnum(s.kg),rp=parseInt(s.reps,10)||0;if(!r||kg>r.kg||(kg===r.kg&&rp>r.reps))r={kg:kg,reps:rp}});return r}
function wentries(l,it){
  var e=(it.hist||[]).filter(function(x){return x.sets&&x.sets.length}).map(function(x){return {w:x.w,sets:x.sets,b:best(x.sets)}}).sort(function(a,c){return a.w<c.w?-1:1});
  var cs=(it.sets||[]).filter(isOk);if(cs.length)e.push({w:l.test&&l.simWeek?l.simWeek:(S.week||wkey(new Date())),sets:cs,b:best(cs),cur:true});
  return e
}
function dlt(a,p,un,nm){var d=Math.round((a-p)*100)/100;return d>0?'<span class="up">↑ +'+fkg(d)+un+'</span>':d<0?'<span class="dn">↓ '+fkg(d)+un+'</span>':'<span class="eq">= '+nm+'</span>'}
function trend(a,p){var dk=a.b.kg-p.b.kg,dr=a.b.reps-p.b.reps;return dk>0||(dk===0&&dr>0)?1:(dk<0||(dk===0&&dr<0))?-1:0}
function progSecHtml(l){
  if(!l.items.length)return '';
  var up=0,dn=0,eq=0,nr=0,nc=0,pt=[];
  l.items.forEach(function(it){var e=wentries(l,it),a=e[e.length-1],p=e[e.length-2];if(!a)nr++;else if(!p)nc++;else{var t=trend(a,p);if(t>0)up++;else if(t<0)dn++;else eq++}});
  if(up)pt.push('↑ '+up+(up>1?' subiram':' subiu'));
  if(dn)pt.push('↓ '+dn+(dn>1?' caíram':' caiu'));
  if(eq)pt.push('= '+eq+(eq>1?' iguais':' igual'));
  if(nc)pt.push(nc+' sem comparação');
  if(nr)pt.push(nr+' sem registro');
  return '<div class="card psec"><button class="psh" data-pg="1" aria-haspopup="true"><span class="psl"><span class="h ct">Progressão de carga</span><span class="pg ps">'+pt.join(" · ")+'</span></span><span class="chv">›</span></button></div>'
}
function progPgHtml(l){
  var up=0,dn=0,eq=0,nr=0,nc=0;
  function row(it){var e=wentries(l,it),a=e[e.length-1],p=e[e.length-2],sub;
    if(!a){nr++;sub='<span class="pg">Sem registro</span>'}else if(!p){nc++;sub='<span class="pg">Sem comparação</span>'}else{var t=trend(a,p);if(t>0)up++;else if(t<0)dn++;else eq++;sub=dlt(a.b.kg,p.b.kg," kg","carga")+dlt(a.b.reps,p.b.reps," reps","reps")}
    return '<button class="pgr" data-px="'+l.id+':'+it.id+'"><span class="pgn">'+esc(it.text)+'</span><span class="pgv"><b>'+(a?fkg(a.b.kg)+' kg':'—')+'</b><span class="pgd">'+sub+'</span></span><span class="pgc">›</span></button>'}
  var body='',un=l.items.filter(function(i){return !gk(i)});
  if(un.length)body+='<div class="pgg">Sem grupo muscular</div><div class="pgb">'+un.map(row).join("")+'</div>';
  gsync(l).forEach(function(g){var k=g.toLowerCase(),arr=l.items.filter(function(i){return gk(i)===k});if(!arr.length)return;body+='<div class="pgg">'+esc(g)+'</div><div class="pgb">'+arr.map(row).join("")+'</div>'});
  var pt=[];
  if(up)pt.push('<span class="up">↑ '+up+(up>1?' subiram':' subiu')+'</span>');
  if(dn)pt.push('<span class="dn">↓ '+dn+(dn>1?' caíram':' caiu')+'</span>');
  if(eq)pt.push('<span class="eq">= '+eq+(eq>1?' iguais':' igual')+'</span>');
  if(nc)pt.push('<span class="pg">'+nc+' sem comparação</span>');
  if(nr)pt.push('<span class="pg">'+nr+' sem registro</span>');
  return '<button class="bk" data-pb="1">← '+esc(l.name)+'</button><h1 class="h pt">Progressão de carga</h1><p class="pg ps">'+esc(l.name)+' · semana atual vs anterior</p><div class="pps">'+pt.join("")+'</div>'+(body||'<div class="em">Nenhum exercício ainda.</div>')
}
function reorderEx(l,id,to){var it=l.items.find(function(x){return x.id===id});if(!it)return;var k=gk(it),pos=[];l.items.forEach(function(x,n){if(gk(x)===k)pos.push(n)});var arr=pos.map(function(n){return l.items[n]});arr.splice(arr.indexOf(it),1);arr.splice(Math.max(0,Math.min(to,arr.length)),0,it);pos.forEach(function(n,m){l.items[n]=arr[m]})}
function reorderGrp(l,key,to){var gs=gsync(l),a=gs.findIndex(function(x){return x.toLowerCase()===key});if(a<0)return;var t=gs.splice(a,1)[0];gs.splice(Math.max(0,Math.min(to,gs.length)),0,t);l.groups=gs}
function renderOrd(o,l){
  var gs=gsync(l),g=ordMode==="g";
  function rows(arr){return arr.map(function(it){return '<div class="orw" data-od="x:'+it.id+'"><span class="ot2">'+esc(it.text)+'</span></div>'}).join("")}
  var h='<div class="hsw"><button class="bk" data-ob="1">← Concluir</button><h2 class="hst">'+(g?'Reordenar grupos':'Reordenar exercícios')+'</h2><p class="hsb">'+esc(l.name)+' · segure e arraste para mudar a ordem</p>'
    +'<div class="th"><button data-omode="g" class="'+(g?'on':'')+'">Grupos</button><button data-omode="x" class="'+(g?'':'on')+'">Exercícios</button></div>';
  if(g){
    h+=gs.length
      ?'<div class="card">'+gs.map(function(x){return '<div class="orw" data-od="g:'+esc(x.toLowerCase())+'"><span class="ot2">'+esc(x)+'</span></div>'}).join("")+'</div>'
      :'<div class="em">Nenhum grupo muscular ainda.</div>';
  }else{
    var un=l.items.filter(function(i){return !gk(i)});
    if(un.length)h+='<div class="card"><p class="pg ps">Sem grupo muscular</p>'+rows(un)+'</div>';
    gs.forEach(function(x){var k=x.toLowerCase(),arr=l.items.filter(function(i){return gk(i)===k});
      if(!arr.length)return;
      h+='<div class="card"><p class="pg ps">'+esc(x)+'</p>'+rows(arr)+'</div>'});
    if(!l.items.length)h+='<div class="em">Nenhum exercício ainda.</div>';
  }
  o.hidden=false;document.body.style.overflow="hidden";o.innerHTML=h+'</div>'
}
function renderHs(){
  var o=document.getElementById("hs"),l=cur(),it=histId&&l&&l.items.find(function(x){return x.id===histId});
  if(ordOn&&l){renderOrd(o,l);return}
  if(!it){histId=null;o.hidden=true;o.innerHTML="";document.body.style.overflow="";return}
  function rows(sets){return sets.map(function(s,n){return '<div class="hr"><span class="hn">Série '+(n+1)+'</span><span>'+esc(s.kg)+' kg</span><span>'+(s.reps?esc(s.reps)+' repetições':'-')+'</span></div>'}).join("")}
  var e=wentries(l,it),rec=null;
  e.forEach(function(x){if(!rec||x.b.kg>rec.b.kg||(x.b.kg===rec.b.kg&&x.b.reps>rec.b.reps))rec=x});
  var h='<div class="hsw"><button class="bk" data-bk="1">← Voltar</button><h2 class="hst">'+esc(it.text)+'</h2><p class="hsb">'+esc(l.name)+' · Progressão de carga</p>';
  if(rec)h+='<div class="card ft"><div class="fl">RECORDE DE CARGA</div><div class="h ftn">'+fkg(rec.b.kg)+' kg'+(rec.b.reps?' × '+rec.b.reps+' reps':'')+'</div><p class="pg ps">Semana '+wlabel(rec.w)+'</p></div>';
  if(e.length>1){var a=e[e.length-1],p=e[e.length-2];h+='<div class="card hc"><div class="hcw"><span>'+(a.cur?'Semana atual':'Semana '+wlabel(a.w))+' vs anterior</span></div><div class="cmp"><span>Carga</span>'+dlt(a.b.kg,p.b.kg," kg","carga")+'</div><div class="cmp"><span>Repetições</span>'+dlt(a.b.reps,p.b.reps," reps","reps")+'</div><p class="pg ps">Compara a série mais pesada de cada semana.</p></div>'}
  else if(e.length===1)h+='<p class="pg ps">Ainda não há semana anterior para comparar.</p>';
  e.slice().reverse().forEach(function(x,i,arr){var p=arr[i+1];h+='<div class="card hc"><div class="hcw"><span>'+(x.cur?'Semana atual · ':'Semana ')+wlabel(x.w)+'</span><small>máx '+fkg(x.b.kg)+' kg</small></div>'+(p?'<div class="cmp2">'+dlt(x.b.kg,p.b.kg," kg","carga")+dlt(x.b.reps,p.b.reps," reps","reps")+'</div>':'')+rows(x.sets)+'</div>'});
  if(!e.length)h+='<div class="em">Sem registros ainda. Registre as séries em “Cargas/Repitição”, no menu ⋯ do exercício.</div>';
  o.hidden=false;document.body.style.overflow="hidden";o.innerHTML=h+'</div>'
}
function isOk(s){return s.ok!==false}
function isCollapsed(i){return expanded[i.id]!==true}
function sum(i){var ss=i.sets||[],ok=ss.filter(isOk).length;return '<small class="sm">'+(ss.length?(i.done?'✓ ':'')+ok+'/'+ss.length+(ss.length>1?' séries':' série'):"Sem séries ainda")+'</small>'}
function lastHist(i){return (i.hist||[]).slice().sort(function(a,b){return a.w<b.w?-1:1}).pop()}
function cpBtn(i){var h=lastHist(i);return h&&h.sets&&h.sets.length?'<button class="g cpb" data-cp="'+i.id+'">Copiar da última semana ('+wlabel(h.w)+')</button>':''}
function copyLast(id){
  var l=cur(),it=l&&l.items.find(function(x){return x.id===id}),h=it&&lastHist(it);
  if(!h||!h.sets||!h.sets.length)return;
  if(it.sets&&it.sets.length&&!confirm("Substituir as séries atuais pelas da semana "+wlabel(h.w)+"?"))return;
  it.sets=h.sets.map(function(s){return {kg:s.kg,reps:s.reps,ok:false}});save()
}
function panel(i){
  var ss=i.sets||[],h=lastHist(i),ps=(h&&h.sets)||[];
  var rows=ss.map(function(x,n){var pv=ps[n],ok=x.ok!==false,id=i.id+':'+n;
    return '<div class="sg"><button class="sn" data-sr="'+id+'" aria-label="Remover série '+(n+1)+'">'+(n+1)+'</button><span class="sp">'+(pv?esc(pv.kg)+'kg x '+esc(pv.reps||"-"):'-')+'</span><input class="si" type="number" inputmode="decimal" step="0.5" min="0" placeholder="kg" aria-label="Carga da série '+(n+1)+'" data-sk="'+id+'" value="'+esc(x.kg)+'"><input class="si" type="number" inputmode="numeric" min="0" placeholder="reps" aria-label="Repetições da série '+(n+1)+'" data-sp="'+id+'" value="'+esc(x.reps)+'"><button class="sc" data-sc="'+id+'" aria-pressed="'+ok+'" aria-label="Concluir série '+(n+1)+'">✓</button></div>'}).join("");
  return '<div class="pr sgp">'+(ss.length?'<div class="sg sh"><span>SÉRIE</span><span>ANTERIOR</span><span>KG</span><span>REPS</span><span>✓</span></div>':cpBtn(i))+rows+'<button class="addd" style="margin-top:10px" data-sa="'+i.id+'">+ Adicionar série</button>'+'</div>'
}
function render(){render0();renderHs()}
function liHtml(i){var col=isCollapsed(i);return '<li data-id="'+i.id+'" data-g="'+esc(gk(i))+'" class="'+(i.done?'done':'')+(col?' col':'')+'"><button class="t tgl" data-tg="'+i.id+'" aria-expanded="'+!col+'"><span class="nm">'+esc(i.text)+'</span>'+sum(i)+'</button><button class="x" data-mn="'+i.id+'" aria-label="Mais opções">⋯</button>'+(menuId===i.id?'<div class="mn"><button class="opt" data-om="x">↕ Reordenar exercícios</button><button class="opt" data-rp="'+i.id+'">⇄ Substituir exercício</button><button class="del" data-rm="'+i.id+'">🗑 Excluir</button></div>':'')+(col?'':panel(i))+'</li>'}
function norm(t){return String(t).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"")}
function libBase(g){var k=String(g||"").toLowerCase(),r=[];if(typeof EXLIB!=="undefined")Object.keys(EXLIB).forEach(function(x){if(x.toLowerCase()===k)r=EXLIB[x]});return r}
function libPers(g){return (S.lib&&S.lib[String(g||"").toLowerCase()])||[]}
function libHave(l){var h={};l.items.forEach(function(i){h[String(i.text).toLowerCase()]=1});return h}
function libFor(l,g){var have=libHave(l),seen={};return libBase(g).concat(libPers(g)).filter(function(n){var q=n.toLowerCase();if(have[q]||seen[q])return false;seen[q]=1;return true})}
function libAll(l){var have=libHave(l),seen={},r=[];function add(n,g){var q=n.toLowerCase();if(have[q]||seen[q])return;seen[q]=1;r.push({n:n,g:g})}if(typeof EXLIB!=="undefined")Object.keys(EXLIB).forEach(function(k){EXLIB[k].forEach(function(n){add(n,k)})});if(S.lib)Object.keys(S.lib).forEach(function(k){S.lib[k].forEach(function(n){add(n,k.charAt(0).toUpperCase()+k.slice(1))})});return r}
function gruposLista(){return typeof GRUPOS!=="undefined"?GRUPOS:GDEF}
function chipGroup(l){if(!addAt)return null;var f=gruposLista().concat(gsync(l)).find(function(x){return x.toLowerCase()===addAt});return f||addAt}
function libRows(l,g){
  var own=g&&(libBase(g).length>0||libPers(g).length>0),q=norm(exTxt.trim()),ls,h;
  if(own){ls=libFor(l,g).map(function(n){return {n:n,g:g}});h='Exercícios de '+esc(g)}
  else{ls=libAll(l).map(function(o){return {n:o.n,g:g||o.g,lab:!g}});h=g?esc(g)+' não tem lista própria. Mostrando todos os exercícios.':'Todos os exercícios'}
  h='<p class="pg ps">'+h+'</p>';
  if(q)ls=ls.filter(function(o){return norm(o.n+" "+(o.lab?o.g:"")).indexOf(q)>=0});
  if(!ls.length)return h+'<p class="pg ps" style="padding:14px 0">Nenhum exercício encontrado.</p>';
  return h+ls.map(function(o){var key=o.g+"|"+o.n,on=libSel.indexOf(key)>=0;return '<button class="lxr'+(on?' on':'')+'" data-lx="'+esc(key)+'" aria-pressed="'+on+'"><i>'+(on?'✓':'')+'</i><span>'+esc(o.n)+(o.lab?'<small>'+esc(o.g)+'</small>':'')+'</span></button>'}).join("")
}
function chipsHtml(l){
  var seen={},names=[];gruposLista().forEach(function(g){seen[g.toLowerCase()]=1;names.push(g)});gsync(l).forEach(function(g){if(!seen[g.toLowerCase()]){seen[g.toLowerCase()]=1;names.push(g)}});
  return '<div class="chips" role="group" aria-label="Filtrar por grupo muscular">'+['*'].concat(names).map(function(g){var on=g==="*"?!addAt:g.toLowerCase()===addAt;return '<button class="chip'+(on?' on':'')+'" data-fg="'+esc(g)+'" aria-pressed="'+on+'">'+(g==="*"?"Todos":esc(g))+'</button>'}).join("")+'</div>'
}
function libHtml(l){
  var rp=repId&&l.items.find(function(x){return x.id===repId});
  return (rp?'<p class="pg ps" style="margin-top:8px">Substituir “'+esc(rp.text)+'” por:</p>':'')+'<div class="row" style="margin-top:8px"><input id="bq" type="search" placeholder="Pesquisar exercício" maxlength="40" autocomplete="off" value="'+esc(exTxt)+'"><button class="g" data-ac="1" aria-label="Fechar">✕</button></div>'+chipsHtml(l)+'<div class="lib" id="lxl">'+libRows(l,chipGroup(l))+'</div>'+(libSel.length?(repId?'<button class="btn fab" data-lrp="1">Substituir exercício</button>':'<button class="btn fab" data-lok="1">Adicionar '+libSel.length+(libSel.length>1?' exercícios':' exercício')+'</button>'):'')
}
function exForm(l){return '<div class="af">'+libHtml(l)+'</div>'}
function grpHtml(l){
  var have={};gsync(l).forEach(function(g){have[g.toLowerCase()]=1});
  var ls=gruposLista().filter(function(g){return !have[g.toLowerCase()]});
  return '<div class="row" style="margin-top:8px;align-items:center;justify-content:space-between"><p class="pg ps">Escolha os grupos musculares</p><button class="g" data-ac="1" aria-label="Fechar">✕</button></div><div class="lib">'+(ls.length?ls.map(function(g){var on=grpSel.indexOf(g)>=0;return '<button class="lxr'+(on?' on':'')+'" data-gx="'+esc(g)+'" aria-pressed="'+on+'"><i>'+(on?'✓':'')+'</i><span>'+esc(g)+'</span></button>'}).join(""):'<p class="pg ps" style="padding:14px 0">Todos os grupos musculares já estão no treino.</p>')+'</div>'+(grpSel.length?'<button class="btn fab" data-gok="1">Adicionar '+grpSel.length+(grpSel.length>1?' grupos':' grupo')+'</button>':'')
}
function topHtml(l){
  if(addMode==="g")return grpHtml(l);
  if(addMode==="e")return exForm(l,true);
  return ''
}
function fabHtml(){
  if(addMode)return '';
  return '<button id="plus" class="btn bw" aria-haspopup="true" aria-expanded="'+addMenu+'">+ Adicionar</button>'+(addMenu?'<div class="fm"><button class="opt" data-am="g">Adicionar grupo muscular</button><button class="opt" data-am="e">Adicionar exercício</button></div>':'')
}
function listHtml(l){
  var gs=gsync(l);
  if(!l.items.length&&!gs.length)return '<div class="em">Nenhum exercício ainda.</div>';
  var h=l.items.filter(function(i){return !gk(i)}).map(liHtml).join("");
  gs.forEach(function(g){var k=g.toLowerCase();
    h+='<li class="gh"><span class="gt">'+esc(g)+'</span><button class="x gx" data-gm="'+esc(k)+'" aria-label="Opções do grupo">⋯</button>'+(gmId===k?'<div class="mn"><button class="opt" data-om="g">↕ Reordenar grupos</button><button class="del" data-gd="'+esc(k)+'">🗑 Excluir grupo</button></div>':'')+'</li>';
    h+=l.items.filter(function(i){return gk(i)===k}).map(liHtml).join("")});
  return h
}
var DW=["Domingo","Segunda","Terça","Quarta","Quinta","Sexta","Sábado"],DM=["janeiro","fevereiro","março","abril","maio","junho","julho","agosto","setembro","outubro","novembro","dezembro"];
function todayLabel(){var d=new Date();return DW[d.getDay()]+", "+d.getDate()+" de "+DM[d.getMonth()]}
function dateLabel(i){var n=new Date(),d=new Date(n.getFullYear(),n.getMonth(),n.getDate()-n.getDay()+i);return DW[d.getDay()]+", "+d.getDate()+" de "+DM[d.getMonth()]}
function nfeitos(l){return l.items.filter(function(i){return i.done}).length}
function barHtml(d,n){return '<span class="bar"><i style="width:'+(n?Math.round(d/n*100):0)+'%"></i></span>'}
function nextList(){var all=function(l){return l.items.length>0&&nfeitos(l)===l.items.length};var b=S.lists.filter(function(l){return !all(l)});return b[0]||S.lists[0]}
function featHtml(l,lab){
  var d=nfeitos(l),n=l.items.length,gs=gsync(l),ok=n>0&&d===n;
  function ln(i){return '<p class="fe'+(i.done?' done':'')+'">'+esc(i.text)+'</p>'}
  var b=l.items.filter(function(i){return !gk(i)}).map(ln).join("");
  gs.forEach(function(g){var k=g.toLowerCase();b+='<p class="fgt">'+esc(g)+'</p>'+l.items.filter(function(i){return gk(i)===k}).map(ln).join("")});
  return '<div class="card ft'+(ok?' fin':'')+'"><div class="fh"><div class="fl">'+esc(lab||"Próximo treino")+'</div><button class="x" data-cm="'+l.id+'" aria-label="Opções do treino" aria-expanded="'+(cardMenu===l.id)+'">⋯</button></div>'+(cardMenu===l.id?'<div class="mn"><button class="opt" data-cr="'+l.id+'">✏️ Renomear treino</button><button class="del" data-cd="'+l.id+'">🗑 Excluir treino</button></div>':'')+'<div class="fr"><span class="h ftn">'+esc(l.name)+'</span><span class="h ftp">'+d+'/'+n+'</span></div><div class="fx">'+(b||'<p class="fe pg">Nenhum exercício ainda.</p>')+'</div><button class="btn bw'+(ok?' fin':'')+'" data-open="'+l.id+'">'+(ok?'✓ Treino concluído':d?'Continuar treino':'Iniciar treino')+'</button></div>'
}
function cardHtml(l){
  var d=nfeitos(l),n=l.items.length,gs=gsync(l);
  return '<button class="tc" data-open="'+l.id+'"><span class="tcr"><span class="h tn">'+esc(l.name)+'</span><span class="pg">'+d+'/'+n+' feitos</span></span>'+(gs.length?'<span class="tm">'+esc(gs.join(" · "))+'</span>':'')+(l.days&&l.days.length?'<span class="tm">'+dayNames(l.days)+'</span>':'')+barHtml(d,n)+'</button>'
}
var DL=["D","S","T","Q","Q","S","S"],DAB=["Dom","Seg","Ter","Qua","Qui","Sex","Sáb"];
var DFULL=["Domingo","Segunda-feira","Terça-feira","Quarta-feira","Quinta-feira","Sexta-feira","Sábado"];
function dayFull(a){return dsort(a).map(function(i){return DFULL[i]}).join(" · ")}
function dayNames(a){return dsort(a).map(function(i){return DAB[i]}).join(" · ")}
var ORD=[1,2,3,4,5,6,0];
function dsort(a){return a.slice().sort(function(x,y){return ORD.indexOf(x)-ORD.indexOf(y)})}
function railHtml(sd,td){
  var n=new Date(),st=new Date(n.getFullYear(),n.getMonth(),n.getDate()-((n.getDay()+6)%7)),h='<div class="rail" role="group" aria-label="Dias da semana">';
  ORD.forEach(function(i,k){var d=new Date(st.getFullYear(),st.getMonth(),st.getDate()+k),has=S.lists.some(function(l){return l.days&&l.days.indexOf(i)>=0});
    h+='<button class="rd'+(i===td?' td':'')+(i===sd?' sel':'')+'" data-sd="'+i+'" aria-pressed="'+(i===sd)+'" aria-label="'+DW[i]+', dia '+d.getDate()+(i===td?', hoje':'')+'"><span>'+DL[i]+'</span><b>'+d.getDate()+'</b><i'+(has?' class="h"':'')+'></i></button>'});
  return h+'</div>'
}
function topBarHtml(){
  if(addNew)return '<div class="card" style="margin-bottom:14px"><div class="row"><input id="nl" placeholder="Nome do treino (ex: A | Push)" maxlength="40" autocomplete="off" value="'+esc(newName)+'"><button class="g" data-nc="1" aria-label="Cancelar">✕</button></div><div class="pg dl">Dias da semana</div><div class="wk" role="group" aria-label="Dias da semana do novo treino">'+ORD.map(function(i){var n=DAB[i];return '<button class="wd'+(newDays.indexOf(i)>=0?' on':'')+'" data-nd="'+i+'" aria-pressed="'+(newDays.indexOf(i)>=0)+'" aria-label="'+DW[i]+'">'+n+'</button>'}).join("")+'</div><button id="al" class="btn bw">Criar treino</button></div>';
  return '<div class="tbar"><button id="nt" class="tadd"><b>+</b>Novo treino</button><button class="tsr" disabled aria-label="Buscar (em breve)"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>Buscar</button></div>'
}
function daysHtml(l){
  var ds=l.days||[];
  return '<div class="dh"><div><span class="pg">Dias da semana</span><span class="dsm">'+(ds.length?dayFull(ds):"Nenhum dia marcado")+'</span></div><button class="g" data-dt="1" aria-expanded="'+dayOpen+'">'+(dayOpen?"Fechar":"Alterar")+'</button></div>'+(dayOpen?'<div class="wk" role="group" aria-label="Dias da semana deste treino">'+ORD.map(function(i){var n=DAB[i];return '<button class="wd'+(ds.indexOf(i)>=0?' on':'')+'" data-dy="'+i+'" aria-pressed="'+(ds.indexOf(i)>=0)+'" aria-label="'+DW[i]+'">'+n+'</button>'}).join("")+'</div>':'')
}
function homeHtml(){
  var td=new Date().getDay(),sd=selDay==null?td:selDay,hasDays=S.lists.some(function(l){return l.days&&l.days.length}),feat=[],c='',r='';
  if(S.lists.length){
    if(hasDays){
      feat=S.lists.filter(function(l){return l.days&&l.days.indexOf(sd)>=0});
      var lab=sd===td?"Treino de hoje":"Treino de "+DW[sd].toLowerCase();
      if(feat.length)c+=feat.map(function(l){return featHtml(l,lab)}).join("");
      else c+='<div class="card"><div class="h ct">Dia de descanso</div><p class="pg ps">Nenhum treino marcado para '+(sd===td?"hoje":DW[sd].toLowerCase())+'. Use “Novo treino” para criar um.</p></div>'
    }else{
      var f=nextList();feat=[f];c+=featHtml(f,"Próximo treino");
      r+='<p class="pg ps">Abra um treino e marque os dias da semana para ele aparecer no dia certo.</p>'
    }
  }
  var rest=hasDays?S.lists.filter(function(l){return !(l.days&&l.days.length)}):S.lists.filter(function(l){return feat.indexOf(l)<0});
  if(rest.length)r+='<div class="mu sl">'+(hasDays?"Sem dia marcado":"Seus treinos")+'</div><div class="cards">'+rest.map(cardHtml).join("")+'</div>';
  if(!S.lists.length)c+='<div class="em">Nenhum treino ainda. Toque em “Novo treino” para criar o primeiro, como “A | Push” ou “Costas”.</div>';
  return '<h1 class="h pt">Treinos</h1>'+topBarHtml()+(S.lists.length?'<div class="hm2">'+railHtml(sd,td)+'<div class="hcol">'+c+'</div></div>'+(r?'<div class="hbelow">'+r+'</div>':''):c)
}
function render0(){
  var hm=document.getElementById("home"),v=document.getElementById("view"),nv=document.getElementById("nav"),l=cur();
  if(inList&&!l)inList=false;
  if(inIni){hm.hidden=true;v.hidden=false;nv.hidden=false;nv.innerHTML=navHtml();hm.innerHTML="";v.innerHTML=iniHtml();return}
  if(inSet){hm.hidden=true;v.hidden=false;nv.hidden=false;nv.innerHTML=navHtml();hm.innerHTML="";v.innerHTML=setHtml();return}
  hm.hidden=inList;v.hidden=!inList;nv.hidden=inList;
  if(!inList){nv.innerHTML=navHtml();hm.innerHTML=homeHtml();v.innerHTML="";return}
  var d=nfeitos(l),n=l.items.length;
  if(progPg){v.innerHTML=progPgHtml(l);return}
  v.innerHTML='<button class="bk" data-home="1">← Treinos</button><div class="lh"><h1 class="h pt lt">'+esc(l.name)+'</h1><span class="pg">'+d+'/'+n+' feitos</span></div>'+barHtml(d,n)+(addMode?'':daysHtml(l))
   +topHtml(l)
   +(addMode?'':'<ul>'+listHtml(l)+'</ul>'+(l.items.some(function(x){return x.sets&&x.sets.length})?'<p class="pg ps" style="font-size:12px;margin-top:10px">Toque no número da série para removê-la.</p>':''))
   +fabHtml()
   +(addMode?'':progSecHtml(l));
  var ac=v.querySelector&&v.querySelector(".chip.on");if(ac&&ac.scrollIntoView)ac.scrollIntoView({block:"nearest",inline:"center"});
}
function addList(){var i=document.getElementById("nl"),n=i?i.value.trim():"";if(!n)return;if(!newDays.length){alert("Selecione pelo menos um dia da semana.");return}var l={id:uid(),name:n,items:[],days:newDays.slice()};S.lists.push(l);S.active=l.id;if(newDays.indexOf(selDay==null?new Date().getDay():selDay)<0)selDay=newDays[0];newDays=[];newName="";addNew=false;lastG="";addMode=null;addMenu=false;addAt="";gmId=null;save();render()}
document.addEventListener("keydown",function(e){if(e.key==="Escape"&&histId){histId=null;render()}});
document.addEventListener("visibilitychange",function(){if(!document.hidden&&rollWeek())render()});
window.addEventListener("popstate",function(){var st=history.state;expanded={};repId=null;inSet=!!(st&&st.t==="c");inIni=!!(st&&st.t==="i");ordOn=false;progPg=!!(st&&st.p);inList=!!(st&&(st.l||st.p));editing=false;menuId=null;gmId=null;addMode=null;addMenu=false;addAt="";openId=null;histId=null;render()});
function odSib(el){return [].slice.call(el.parentNode.children).filter(function(c){return c!==el&&c.dataset&&c.dataset.od&&c.dataset.od.charAt(0)===el.dataset.od.charAt(0)})}
document.addEventListener("pointerdown",function(e){var el=e.target.closest&&e.target.closest("#hs [data-od]");if(!el)return;var d={el:el,id:e.pointerId,x0:e.clientX,y0:e.clientY,on:false,to:0};d.tm=setTimeout(function(){if(odr!==d)return;d.on=true;el.classList.add("dragx");document.body.classList.add("dragging");try{el.setPointerCapture(d.id)}catch(x){}},250);odr=d});
document.addEventListener("pointermove",function(e){var d=odr;if(!d)return;if(!d.on){if(Math.abs(e.clientX-d.x0)>8||Math.abs(e.clientY-d.y0)>8){clearTimeout(d.tm);odr=null}return}
  d.el.style.transform="translateY("+(e.clientY-d.y0)+"px)";
  var sb=odSib(d.el),n=0;sb.forEach(function(c){c.classList.remove("ovt","ovb2");var r=c.getBoundingClientRect();if(e.clientY>r.top+r.height/2)n++});
  d.to=n;if(sb.length){var t=sb[n]||sb[sb.length-1];t.classList.add(sb[n]?"ovt":"ovb2")}});
function endOd(ok){var d=odr;if(!d)return;odr=null;clearTimeout(d.tm);document.body.classList.remove("dragging");if(!d.on)return;if(ok){var l=cur(),t=d.el.dataset.od;if(l){if(t.charAt(0)==="x")reorderEx(l,t.slice(2),d.to);else reorderGrp(l,t.slice(2),d.to);save()}}render()}
document.addEventListener("pointerup",function(){endOd(true)});
document.addEventListener("pointercancel",function(){endOd(false)});
document.addEventListener("touchmove",function(e){if(odr&&odr.on&&e.cancelable)e.preventDefault()},{passive:false});
document.addEventListener("contextmenu",function(e){if(e.target.closest&&e.target.closest("#hs [data-od]"))e.preventDefault()});
document.addEventListener("input",function(e){var t=e.target;if(t&&(t.dataset.sk||t.dataset.sp)){var qq=(t.dataset.sk||t.dataset.sp).split(":"),l2=cur(),it6=l2&&l2.items.find(function(x){return x.id===qq[0]}),s6=it6&&it6.sets&&it6.sets[+qq[1]];if(s6){if(t.dataset.sk)s6.kg=t.value;else s6.reps=t.value;save()}return}if(t&&t.id==="bq"){exTxt=t.value;var l=cur(),box=document.getElementById("lxl");if(l&&box)box.innerHTML=libRows(l,chipGroup(l))}});
document.addEventListener("change",function(e){var t=e.target;if(t&&t.id==="bkf"){if(t.files[0])importBackup(t.files[0]);t.value=""}});
document.addEventListener("click",function(e){
  var b=e.target.closest("button");if(!b){if(menuId||gmId||addMenu||cardMenu){menuId=null;gmId=null;addMenu=false;cardMenu=null;render()}return}var l=cur();if(!b.dataset.mn)menuId=null;if(!b.dataset.cm)cardMenu=null;if(!b.dataset.gm)gmId=null;if(b.id!=="plus")addMenu=false;
  if(b.dataset.open){S.active=b.dataset.open;inIni=false;progPg=false;expanded={};dayOpen=false;progOpen=false;inList=true;editing=false;lastG="";addMode=null;addMenu=false;addAt="";openId=null;histId=null;try{history.pushState({tr:1,l:1},"")}catch(x){}}
  else if(b.id==="nt"){addNew=true;newName="";newDays=[selDay==null?new Date().getDay():selDay];render();var nl=document.getElementById("nl");if(nl)nl.focus();return}
  else if(b.dataset.nc){addNew=false;newName="";newDays=[];render();return}
  else if(b.id==="al"){return addList()}
  else if(b.dataset.home){if(history.state&&history.state.tr){history.back();return}expanded={};progPg=false;inList=false;editing=false;addMode=null;addMenu=false;addAt="";openId=null;histId=null}
  else if(b.id==="plus"){addMenu=!addMenu;render();return}
  else if(b.dataset.am){addMenu=false;libSel=[];exTxt="";addMode=b.dataset.am;repId=null;addAt="";grpSel=[];render();window.scrollTo(0,0);return}
  else if(b.dataset.ac){addMode=null;repId=null;libSel=[];grpSel=[];exTxt="";render();return}
  else if(b.dataset.gx){var gx=grpSel.indexOf(b.dataset.gx);if(gx>=0)grpSel.splice(gx,1);else grpSel.push(b.dataset.gx)}
  else if(b.dataset.gok&&l){var gl=gruposLista();grpSel.slice().sort(function(a,c){return gl.indexOf(a)-gl.indexOf(c)}).forEach(function(g){ensureGroup(l,g)});grpSel=[];addMode=null}
  else if(b.dataset.fg){addAt=b.dataset.fg==="*"?"":b.dataset.fg.toLowerCase()}
  else if(b.dataset.gm){gmId=gmId===b.dataset.gm?null:b.dataset.gm;render();return}
  else if(b.dataset.gd&&l){var k2=b.dataset.gd,gs2=gsync(l),f3=gs2.find(function(x){return x.toLowerCase()===k2}),its2=l.items.filter(function(x){return gk(x)===k2});if(!f3){render();return}if(!confirm(its2.length?'Excluir o grupo "'+f3+'" e apagar '+(its2.length>1?'os '+its2.length+' exercícios':'o exercício')+' dele, com o histórico de cargas? Isso não pode ser desfeito.':'Excluir o grupo "'+f3+'"?')){render();return}l.groups=l.groups.filter(function(x){return x.toLowerCase()!==k2});l.items=l.items.filter(function(x){return gk(x)!==k2});if(addAt===k2){addMode=null;addAt=""}}
  else if(b.dataset.rp&&l){var rit0=l.items.find(function(x){return x.id===b.dataset.rp});if(!rit0){render();return}repId=rit0.id;menuId=null;addMenu=false;libSel=[];exTxt="";grpSel=[];addMode="e";addAt=gk(rit0);render();window.scrollTo(0,0);return}
  else if(b.dataset.lrp&&l){var rit=l.items.find(function(x){return x.id===repId}),rk=libSel[0];if(rit&&rk){var rn=rk.slice(rk.indexOf("|")+1),had=(rit.sets&&rit.sets.length)||(rit.hist&&rit.hist.length);if(had&&!confirm('Substituir "'+rit.text+'" por "'+rn+'"? As séries e o histórico de cargas do exercício antigo serão apagados.')){render();return}rit.text=rn;rit.sets=[];rit.hist=[];rit.done=false;delete expanded[rit.id]}repId=null;libSel=[];exTxt="";addMode=null;addAt=""}
  else if(b.dataset.rm&&l){l.items=l.items.filter(function(x){return x.id!==b.dataset.rm})}
  else if(b.dataset.mn&&l){if(openId===b.dataset.mn){openId=null;menuId=null}else{menuId=menuId===b.dataset.mn?null:b.dataset.mn}}
  else if(b.dataset.bk){histId=null}
  else if(b.dataset.cm){cardMenu=b.dataset.cm}
  else if(b.dataset.cr){var lr=S.lists.find(function(x){return x.id===b.dataset.cr});if(lr){var nn=prompt("Novo nome do treino",lr.name);if(nn!==null&&nn.trim())lr.name=nn.trim().slice(0,40)}}
  else if(b.dataset.cd){var ld=S.lists.find(function(x){return x.id===b.dataset.cd});if(ld){if(!confirm("Excluir o treino "+ld.name+"?")){render();return}S.lists=S.lists.filter(function(x){return x.id!==ld.id});if(S.active===ld.id)S.active=S.lists.length?S.lists[0].id:null}}
  else if(b.dataset.tg&&l){var it7=l.items.find(function(x){return x.id===b.dataset.tg});if(it7)expanded[it7.id]=isCollapsed(it7)}
  else if(b.dataset.om){menuId=null;gmId=null;ordOn=true;ordMode=b.dataset.om==="g"?"g":"x"}
  else if(b.dataset.omode){ordMode=b.dataset.omode==="g"?"g":"x"}
  else if(b.dataset.ob){ordOn=false}
  else if(b.dataset.sr&&l){var q=b.dataset.sr.split(":"),it2=l.items.find(function(x){return x.id===q[0]});if(it2&&it2.sets&&it2.sets[+q[1]]){if(!confirm("Remover a série "+(+q[1]+1)+"?"))return;it2.sets.splice(+q[1],1);it2.done=it2.sets.length>0&&it2.sets.every(isOk)}}
  else if(b.dataset.sa&&l){var it4=l.items.find(function(x){return x.id===b.dataset.sa});if(it4){var ss4=it4.sets=it4.sets||[],h4=lastHist(it4),pv4=h4&&h4.sets&&h4.sets[ss4.length],ls4=ss4[ss4.length-1];ss4.push({kg:pv4?pv4.kg:(ls4?ls4.kg:""),reps:pv4?pv4.reps:(ls4?ls4.reps:""),ok:false});it4.done=false}}
  else if(b.dataset.sc&&l){var q4=b.dataset.sc.split(":"),it5=l.items.find(function(x){return x.id===q4[0]}),s5=it5&&it5.sets&&it5.sets[+q4[1]];if(s5){if(s5.ok===false&&!String(s5.kg).trim()){alert("Informe a carga (kg) antes de concluir a série.");return}s5.ok=s5.ok===false;it5.done=it5.sets.every(isOk);if(it5.done)delete expanded[it5.id]}}
  else if(b.dataset.cp&&l){copyLast(b.dataset.cp)}
  else if(b.dataset.bx){exportBackup();return}
  else if(b.dataset.bi){var bf=document.getElementById("bkf");if(bf)bf.click();return}
  else if(b.dataset.tab){if(tabTo(b.dataset.tab))return}
  else if(b.dataset.pg&&l){progPg=true;histId=null;window.scrollTo(0,0);try{history.pushState({tr:1,p:1},"")}catch(x){}}
  else if(b.dataset.pb){window.scrollTo(0,0);if(history.state&&history.state.p){history.back();return}progPg=false}
  else if(b.dataset.lx){var lx=libSel.indexOf(b.dataset.lx);if(repId){libSel=lx>=0?[]:[b.dataset.lx]}else if(lx>=0)libSel.splice(lx,1);else libSel.push(b.dataset.lx)}
  else if(b.dataset.lok&&l){libSel.forEach(function(k){var ix=k.indexOf("|"),g=k.slice(0,ix),n=k.slice(ix+1);place(l,{id:uid(),text:n,done:false,g:ensureGroup(l,g)})});libSel=[];exTxt="";addMode=null;addMenu=false}
  else if(b.dataset.px){var q3=b.dataset.px.split(":");S.active=q3[0];histId=q3[1]}
  else if(b.dataset.th){setTheme(b.dataset.th)}
  else if(b.dataset.sd){selDay=+b.dataset.sd}
  else if(b.dataset.dt){dayOpen=!dayOpen}
  else if(b.dataset.nd){var nlx=document.getElementById("nl");newName=nlx?nlx.value:"";var dd2=+b.dataset.nd,ix3=newDays.indexOf(dd2);if(ix3>=0)newDays.splice(ix3,1);else newDays.push(dd2);newDays.sort(function(x,y){return x-y})}
  else if(b.dataset.dy&&l){var dn=+b.dataset.dy,ds=l.days=Array.isArray(l.days)?l.days:[],ix2=ds.indexOf(dn);if(ix2>=0)ds.splice(ix2,1);else{ds.push(dn);ds.sort(function(x,y){return x-y})}}
  else return;
  save();render();
});
document.addEventListener("keydown",function(e){if(e.key==="Enter"&&e.target.id==="nl")addList();if(e.key==="Escape"&&e.target.id==="nl"){addNew=false;render()}if(e.key==="Escape"&&e.target.id==="bq"){addMode=null;repId=null;render()}});
function fdate(iso){var d=new Date(iso);return pad(d.getDate())+"/"+pad(d.getMonth()+1)+"/"+d.getFullYear()}
function bmsg(t){var m=document.getElementById("bkm");if(m)m.textContent=t}
function exportBackup(){
  var now=new Date(),nome="treinos-backup-"+now.getFullYear()+"-"+pad(now.getMonth()+1)+"-"+pad(now.getDate())+".json";
  S.lastBackup=now.toISOString();save();
  var pacote={app:"gerenciador-de-treinos",versao:1,exportadoEm:S.lastBackup,dados:S};
  var blob=new Blob([JSON.stringify(pacote,null,2)],{type:"application/json"}),a=document.createElement("a");
  a.href=URL.createObjectURL(blob);a.download=nome;document.body.appendChild(a);a.click();a.remove();
  setTimeout(function(){URL.revokeObjectURL(a.href)},1000);
  bmsg("Backup exportado: "+nome)
}
function cleanData(d){
  if(!d||!Array.isArray(d.lists))return null;
  var lists=d.lists.filter(function(l){return l&&typeof l==="object"}).map(function(l){
    l.id=l.id||uid();l.name=String(l.name||"Treino");l.groups=Array.isArray(l.groups)?l.groups.map(String):[];l.days=Array.isArray(l.days)?l.days.map(Number).filter(function(n){return n>=0&&n<=6}):[];
    l.items=(Array.isArray(l.items)?l.items:[]).filter(function(i){return i&&typeof i==="object"}).map(function(i){
      i.id=i.id||uid();i.text=String(i.text||"");i.done=!!i.done;
      i.sets=Array.isArray(i.sets)?i.sets:[];if(i.hist&&!Array.isArray(i.hist))i.hist=[];
      return i});
    return l});
  var lib={};if(d.lib&&typeof d.lib==="object")Object.keys(d.lib).forEach(function(k){if(Array.isArray(d.lib[k]))lib[k]=d.lib[k].map(String)});
  return {lists:lists,week:typeof d.week==="string"?d.week:null,lastBackup:d.lastBackup||null,active:d.active,lib:lib}
}
function importBackup(file){
  var r=new FileReader();
  r.onload=function(){
    var obj;try{obj=JSON.parse(r.result)}catch(e){bmsg("Arquivo inválido: não é um backup do app.");return}
    var d=cleanData(obj&&obj.dados?obj.dados:obj);
    if(!d){bmsg("Arquivo inválido: não é um backup do app.");return}
    var nx=d.lists.reduce(function(a,l){return a+l.items.length},0);
    if(!confirm("Importar "+d.lists.length+" treino(s) e "+nx+" exercício(s)? Isso substitui os dados atuais deste navegador."))return;
    try{localStorage.setItem(KEY+"-anterior",localStorage.getItem(KEY)||"")}catch(e){}
    S.lists=d.lists;S.lib=d.lib||{};S.week=d.week||undefined;S.lastBackup=d.lastBackup||undefined;
    S.active=S.lists.some(function(l){return l.id===d.active})?d.active:(S.lists.length?S.lists[0].id:null);
    editing=false;openId=null;menuId=null;histId=null;inList=false;addNew=false;
    rollWeek();save();render();
    bmsg("Backup importado: "+d.lists.length+" treino(s), "+nx+" exercício(s).")
  };
  r.readAsText(file)
}
if(!cur()&&S.lists.length)S.active=S.lists[0].id;
try{history.replaceState(null,"")}catch(e){}
applyTheme(getTheme());
rollWeek();
render();