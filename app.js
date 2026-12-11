/* Interface de Fluo. Dépend de js/data.js et js/engine.js. */
{
/* ---------- utilitaires ---------- */
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ls={get(k,d){try{const v=localStorage.getItem('atelier:'+k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem('atelier:'+k,JSON.stringify(v))}catch(e){}}};
let tt;
const toast=m=>{const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),1600)};
const copy=txt=>{const fb=()=>{const a=document.createElement('textarea');a.value=txt;a.style.position='fixed';a.style.opacity='0';document.body.appendChild(a);a.select();let ok=false;try{ok=document.execCommand('copy')}catch(e){}a.remove();toast(ok?'Copié':'Copie impossible, sélectionne le texte à la main')};
  try{navigator.clipboard.writeText(txt).then(()=>toast('Copié'),fb)}catch(e){fb()}};

/* ---------- onglets ---------- */
const hooks={};
const TABS=[...document.querySelectorAll('#nav button')].map(b=>b.dataset.t);
const show=id=>{if(!TABS.includes(id))id='verifier';
  document.querySelectorAll('#nav button').forEach(b=>b.setAttribute('aria-selected',b.dataset.t===id));
  TABS.forEach(t=>{document.getElementById(t).hidden=t!==id});if(hooks[id])hooks[id]()};
$('#nav').addEventListener('click',e=>{const b=e.target.closest('button');if(b)location.hash=b.dataset.t});
window.addEventListener('hashchange',()=>show(location.hash.slice(1)));

/* ---------- vérificateur : interface ---------- */
const ta=$('#ta'),hl=$('#hl');
let issues=[],fil='all',ign=new Set(ls.get('ign',[])),variant=ls.get('var','auto'),fmt=ls.get('fmt','auto'),lt={txt:null,list:[]},fileName=ls.get('fname','article.tex'),HIST=ls.get('hist',{});
$('#varSel').value=variant;$('#fmtSel').value=fmt;
$('#gloss').value=ls.get('gloss',"damper: shock absorber, absorber\nvalve: orifice");
$('#perso').value=ls.get('perso',"in the frame of => within the framework of, as part of # calque de « dans le cadre de »\nthe results shows => the results show # accord sujet-verbe");
const opts=()=>({variant,fmt,gloss:$('#gloss').value,personal:$('#perso').value,ign});
const TN={e:'Erreurs',g:'Grammaire',c:'Cohérence',r:'Répétitions',s:'Style',l:'Phrases longues'};
let cur=-1;
const paint=()=>{const txt=ta.value,Wd=issues.filter(x=>x.t!=='l'),LS=issues.filter(x=>x.t==='l');
  const b=new Set([0,txt.length]);issues.forEach(x=>{b.add(x.s);b.add(x.e)});const pts=[...b].filter(n=>n<=txt.length).sort((x,y)=>x-y);let h='';
  for(let k=0;k<pts.length-1;k++){const s=pts[k],e=pts[k+1];let seg=esc(txt.slice(s,e));const w=Wd.find(x=>s>=x.s&&e<=x.e);if(w)seg=`<mark class="${w.t}${issues.indexOf(w)===cur?' on':''}">${seg}</mark>`;if(LS.some(x=>s>=x.s&&e<=x.e))seg=`<span class="ls">${seg}</span>`;h+=seg}
  hl.innerHTML=h+'\n ';hl.scrollTop=ta.scrollTop};
const ltMsg=h=>{$('#ltBox').hidden=!h;$('#ltBox').innerHTML=h};
const run=()=>{const orig=ta.value;const A=analyse(orig,opts());let list=A.list;
  if(lt.txt!==null){if(lt.txt===orig)list=resolve([...list,...lt.list.filter(x=>!ign.has(x.key))]);else{lt={txt:null,list:[]};ltMsg('<p>Le texte a changé : les remarques de grammaire ont été retirées. Relance LanguageTool quand tu veux.</p>')}}
  issues=list;cur=-1;paint();
  const cnt={e:0,g:0,c:0,r:0,s:0,l:0};list.forEach(x=>cnt[x.t]++);
  const words=countWords(A.txt),ns=A.S.length,mx=A.S.reduce((a,b)=>Math.max(a,b.w),0);
  $('#stats').innerHTML=[[words,'mots'],[ns,'phrases'],[ns?Math.round(words/ns):0,'mots / phrase'],[mx,'mots max / phrase'],[cnt.e+cnt.g,'erreurs'],[cnt.c,'cohérence'],[cnt.r,'répétitions'],[cnt.s,'style']].map(([v,l])=>`<div><b>${v}</b><span>${l}</span></div>`).join('');
  $('#fmtNote').textContent=A.tex?'Mode LaTeX : commandes, maths, citations et commentaires sont ignorés. Le texte reste dans ton navigateur.':'Le texte reste dans ton navigateur.';
  $('#navN').textContent=list.length||'';
  $('#fil').innerHTML=[['all','Tout',list.length],...Object.keys(TN).filter(k=>k!=='g'||cnt.g).map(k=>[k,TN[k],cnt[k]])].map(([k,l,n])=>`<button class="chip" data-f="${k}" aria-pressed="${fil===k}">${l}<i>${n}</i></button>`).join('')+(ign.size?`<button class="chip" data-f="unign">Réactiver les ignorés<i>${ign.size}</i></button>`:'');
  const shown=list.map((x,i)=>[x,i]).filter(([x])=>fil==='all'||x.t===fil);
  $('#iss').innerHTML=shown.length?shown.map(([x,i])=>`<li data-i="${i}"><div class="h"><span class="dot ${x.t}"></span><q>${esc(x.t==='l'?orig.slice(x.s,Math.min(x.e,x.s+60))+(x.e-x.s>60?'…':''):orig.slice(x.s,x.e))}</q></div><p>${esc(x.msg)}</p><div class="alts">${(x.alts||[]).map((a,j)=>`<button class="alt" data-i="${i}" data-j="${j}">${a===''?'<i>supprimer</i>':esc(a)}</button>`).join('')}<button class="ign" data-g="${i}">Ignorer ce mot</button></div></li>`).join(''):`<li class="empty">${orig.trim()?'<b>Rien à signaler</b> dans cette catégorie.':'Colle ou écris ton texte à gauche, ou ouvre un fichier .tex.'}</li>`;
  ls.set('txt',orig);if(!$('#article').hidden)drawArt()};
/* historique des erreurs corrigées */
const drawHist=()=>{const L=Object.values(HIST).sort((a,b)=>b.n-a.n).slice(0,6);
  $('#hist').innerHTML=L.length?`<h3>Tes erreurs fréquentes<button id="bHistClr">Effacer</button></h3><ol>${L.map(x=>`<li><b>${x.n}</b><span><q>${esc(x.label)}</q><br><span class="note" style="margin:0">${esc(x.msg)}</span></span></li>`).join('')}</ol>`:'<h3>Tes erreurs fréquentes</h3><p class="note">Chaque correction acceptée est comptée ici, pour repérer tes erreurs récurrentes.</p>'};
const record=(x,orig)=>{if(!/[egc]/.test(x.t))return;const label=orig.toLowerCase(),k=x.id+'|'+label;HIST[k]=HIST[k]||{label,msg:x.msg.replace(/ :$/,'.'),n:0};HIST[k].n++;ls.set('hist',HIST);drawHist()};
$('#hist').addEventListener('click',e=>{if(e.target.id==='bHistClr'){HIST={};ls.set('hist',HIST);drawHist()}});
/* remplacement qui garde l'historique du navigateur (Ctrl+Z) */
const hist=[];
const replaceRange=(s,e,rep)=>{ta.focus();let ok=false;if(document.activeElement===ta){ta.setSelectionRange(s,e);try{ok=rep===''?document.execCommand('delete'):document.execCommand('insertText',false,rep)}catch(x){}}
  if(!ok){hist.push(ta.value);if(hist.length>50)hist.shift();ta.value=ta.value.slice(0,s)+rep+ta.value.slice(e);try{ta.setSelectionRange(s+rep.length,s+rep.length)}catch(x){}}clearTimeout(deb);run()};
const apply=(i,j)=>{const x=issues[i];if(!x||!x.alts||x.alts[j]==null)return;const v=ta.value,o=v.slice(x.s,x.e);let rep=keepCase(o,x.alts[j]),s=x.s,en=x.e;
  if(rep===''){if(v[en]===' ')en++;else if(v[s-1]===' ')s--}record(x,o);replaceRange(s,en,rep);toast('Remplacé · Ctrl+Z pour annuler')};
let deb;ta.addEventListener('input',()=>{paint();clearTimeout(deb);deb=setTimeout(run,250)});
ta.addEventListener('scroll',()=>{hl.scrollTop=ta.scrollTop});
const roTa=new ResizeObserver(()=>{hl.style.height=ta.offsetHeight+'px'});roTa.observe(ta);
let caret=0;
const focusIssue=i=>{cur=i;paint();document.querySelectorAll('#iss li').forEach(li=>li.classList.toggle('on',+li.dataset.i===i));const li=document.querySelector(`#iss li[data-i="${i}"]`);if(li)li.scrollIntoView({block:'nearest'})};
const sync=()=>{caret=ta.selectionStart;const i=issues.findIndex(x=>x.t!=='l'&&caret>=x.s&&caret<=x.e);if(i!==cur)focusIssue(i)};
ta.addEventListener('click',sync);ta.addEventListener('keyup',e=>{if(!e.altKey)sync()});
ta.addEventListener('keydown',e=>{if(!e.altKey)return;const W2=issues.map((x,i)=>[x,i]).filter(([x])=>x.t!=='l');if(!W2.length)return;const c=ta.selectionStart;
  if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();const here=cur<0||issues[cur].s!==c;let p=e.key==='ArrowDown'?W2.find(([x])=>here?x.s>=c:x.s>c):[...W2].reverse().find(([x])=>x.s<c);if(!p)p=e.key==='ArrowDown'?W2[0]:W2[W2.length-1];ta.setSelectionRange(p[0].s,p[0].e);caret=p[0].s;focusIssue(p[1])}
  else if(e.key==='Enter'){e.preventDefault();const i=issues.findIndex(x=>x.t!=='l'&&c>=x.s&&c<=x.e);if(i>=0&&issues[i].alts&&issues[i].alts.length)apply(i,0)}});
$('#iss').addEventListener('click',e=>{const a=e.target.closest('.alt'),g=e.target.closest('.ign'),li=e.target.closest('li[data-i]');
  if(a){apply(+a.dataset.i,+a.dataset.j);return}
  if(g){const x=issues[+g.dataset.g];ign.add(x.key);ls.set('ign',[...ign]);run();toast('Ce mot ne sera plus signalé pour cette règle');return}
  if(li){const x=issues[+li.dataset.i];ta.focus();ta.setSelectionRange(x.s,x.e);focusIssue(+li.dataset.i)}});
$('#fil').addEventListener('click',e=>{const b=e.target.closest('[data-f]');if(!b)return;if(b.dataset.f==='unign'){ign.clear();ls.set('ign',[]);toast('Tout est de nouveau vérifié')}else fil=b.dataset.f;run()});
$('#bUndo').onclick=()=>{ta.focus();let ok=false;try{ok=document.execCommand('undo')}catch(x){}if(!ok&&hist.length)ta.value=hist.pop();run()};
$('#bSample').onclick=()=>replaceRange(0,ta.value.length,SAMPLE);
$('#bClear').onclick=()=>replaceRange(0,ta.value.length,'');
$('#bCopyTxt').onclick=()=>copy(ta.value);
const loadFile=(f,then)=>{if(!f)return;const r=new FileReader();r.onload=()=>{fileName=f.name;ls.set('fname',fileName);replaceRange(0,ta.value.length,String(r.result));toast(f.name+' chargé');if(then)then()};r.readAsText(f)};
$('#fileIn').onchange=e=>{loadFile(e.target.files[0]);e.target.value=''};
let framed=true;try{framed=window.top!==window.self}catch(x){}
if(!framed){$('#bDl').hidden=false;$('#bDl').onclick=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([ta.value],{type:'text/plain;charset=utf-8'}));a.download=fileName;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},500)}}
$('#varSel').onchange=e=>{variant=e.target.value;ls.set('var',variant);run()};
$('#fmtSel').onchange=e=>{fmt=e.target.value;ls.set('fmt',fmt);run()};
$('#gloss').addEventListener('input',()=>{ls.set('gloss',$('#gloss').value);clearTimeout(deb);deb=setTimeout(run,300)});
$('#perso').addEventListener('input',()=>{ls.set('perso',$('#perso').value);clearTimeout(deb);deb=setTimeout(run,300)});
/* LanguageTool, optionnel : le texte part sur leur serveur, donc on demande d'abord */
const ltRun=async()=>{const orig=ta.value;const A=analyse(orig,opts());const txt=A.txt;
  if(!txt.trim()){ltMsg('<p>Rien à vérifier.</p>');return}
  if(txt.length>19000){ltMsg(`<p>Texte trop long pour le service gratuit (${txt.length} caractères, limite environ 19 000). Vérifie une section à la fois.</p>`);return}
  ltMsg('<p>Vérification grammaticale en cours…</p>');
  const uk=[...txt.matchAll(UK)].length,us=[...txt.matchAll(US)].length,lang=variant==='uk'||(variant==='auto'&&uk>us)?'en-GB':'en-US';
  try{const r=await fetch('https://api.languagetool.org/v2/check',{method:'POST',body:new URLSearchParams({text:txt,language:lang})});if(!r.ok)throw new Error('HTTP '+r.status);const j=await r.json();
    if(ta.value!==orig){ltMsg('<p>Le texte a changé pendant la vérification : relance-la.</p>');return}
    const skip=/WHITESPACE|EN_QUOTES|COMMA_PARENTHESIS|DOUBLE_PUNCTUATION|UPPERCASE_SENTENCE_START|MORFOLOGIK|DASH_RULE|PUNCTUATION_PARAGRAPH_END/;const L=[];
    for(const m of j.matches||[]){if(skip.test(m.rule.id))continue;const s=m.offset,e=s+m.length;if(txt.slice(s,e)!==orig.slice(s,e)||!orig.slice(s,e).trim())continue;
      L.push({s,e,t:'g',id:'lt:'+m.rule.id,msg:'LanguageTool : '+m.message,alts:(m.replacements||[]).slice(0,3).map(x=>x.value),key:'lt:'+m.rule.id+'|'+orig.slice(s,e).toLowerCase()})}
    lt={txt:orig,list:L};ltMsg(`<p><b>${L.length}</b> remarque${L.length>1?'s':''} de grammaire (${lang}) ajoutée${L.length>1?'s':''} dans la catégorie Grammaire. Les fautes d'orthographe sont laissées au correcteur du navigateur.</p>`);run()}
  catch(err){ltMsg('<p>LanguageTool est injoignable depuis cette page. Dans l\'aperçu sur claude.ai, les connexions externes sont bloquées : la fonction marche sur ta version GitHub Pages ou en local.</p>')}};
$('#bLT').onclick=()=>{if(ls.get('ltOk',false))return ltRun();
  ltMsg(`<p><b>Ton texte va être envoyé au service en ligne LanguageTool</b> (api.languagetool.org) pour une vérification de grammaire : articles, prépositions, accords. Ne l'utilise pas pour un texte confidentiel si ton labo ou ton entreprise l'interdit.</p><div class="bar" style="margin:0"><button class="btn pri" id="ltGo">Envoyer</button><button class="btn" id="ltNo">Annuler</button><label><input type="checkbox" id="ltRem"> Ne plus demander</label></div>`)};
$('#ltBox').addEventListener('click',e=>{if(e.target.id==='ltGo'){if($('#ltRem').checked)ls.set('ltOk',true);ltRun()}if(e.target.id==='ltNo')ltMsg('')});
/* insertion depuis les autres onglets : le premier « … » ou X est sélectionné pour être tapé par-dessus */
const insert=t=>{location.hash='verifier';const v=ta.value,p=Math.min(caret,v.length);const pre=p&&!/\s$/.test(v.slice(0,p))?' ':'';
  setTimeout(()=>{replaceRange(p,p,pre+t);const st=p+pre.length,m=t.match(/…|\bX\b/);caret=st+t.length;if(m)ta.setSelectionRange(st+m.index,st+m.index+m[0].length);else ta.setSelectionRange(caret,caret);toast(m?'Inséré : tape pour remplacer la partie sélectionnée':'Inséré dans le texte')},40)};

/* ---------- article (.tex) ---------- */
const drawArt=()=>{const src=ta.value;if(!isTex(src,fmt)){$('#artOut').innerHTML='<p class="empty">Le texte du vérificateur n\'est pas du LaTeX. Ouvre ton fichier .tex ou charge l\'exemple.</p>';$('#navA').textContent='';return}
  const d=docCheck(src,{absLimit:+$('#absLim').value||0});const lim=+$('#absLim').value||0;
  const kinds=k=>d.labels.filter(l=>l.kind===k).length;
  const figs=[[d.problems.length,'problèmes'],[kinds('Figure'),'figures'],[kinds('Tableau'),'tableaux'],[kinds('Équation'),'équations étiquetées'],[d.citeKeys,'références citées'],[d.abstract?d.abstract.w:'—','mots dans le résumé'+(lim?` (limite ${lim})`:'')]];
  const mxw=Math.max(1,...d.sections.map(s=>s.w));
  $('#artOut').innerHTML=`<div class="figs">${figs.map(([v,l])=>`<div><b>${v}</b><span>${l}</span></div>`).join('')}</div>
  <div class="ag"><div><h3 class="sec">À corriger</h3>${d.problems.length?`<ul class="plist">${d.problems.map(p=>`<li data-p="${p.pos}" data-l="${p.len}"><span class="dot ${p.t}"></span><span>${esc(p.msg)}</span></li>`).join('')}</ul>`:'<p class="empty"><b>Aucun problème</b> de renvoi ni de citation.</p>'}
  <h3 class="sec" style="margin-top:24px">Étiquettes</h3>${d.labels.length?`<ul class="lbls">${d.labels.map(l=>`<li>${esc(l.kind)} <code>${esc(l.k)}</code> · ${l.refs.length} renvoi${l.refs.length>1?'s':''}</li>`).join('')}</ul>`:'<p class="note">Aucun \\label.</p>'}</div>
  <div><h3 class="sec">Sections</h3>${d.sections.length?`<div class="scroll"><table class="at"><thead><tr><th>Section</th><th>Mots</th><th></th><th>Mots / phrase</th><th>Longues</th><th>Citations</th></tr></thead><tbody>${d.sections.map(s=>`<tr><td class="nm">${esc(s.name)}</td><td class="n">${s.w}</td><td style="width:28%"><span class="bw" style="width:${s.w/mxw*100}%"></span></td><td class="n${s.avg>25?' warn':''}">${s.avg}</td><td class="n${s.long?' warn':''}">${s.long}</td><td class="n">${s.cites}</td></tr>`).join('')}</tbody></table></div><p class="note">Une introduction sans citation ou une section aux phrases de plus de 25 mots en moyenne méritent un second regard.</p>`:'<p class="note">Aucune \\section trouvée.</p>'}</div></div>`;
  $('#navA').textContent=d.problems.length||''};
hooks.article=drawArt;
$('#artOut').addEventListener('click',e=>{const li=e.target.closest('li[data-p]');if(!li)return;const p=+li.dataset.p,l=+li.dataset.l;location.hash='verifier';setTimeout(()=>{ta.focus();ta.setSelectionRange(p,p+l);const lines=ta.value.slice(0,p).split('\n').length;ta.scrollTop=Math.max(0,(lines-3)*parseFloat(getComputedStyle(ta).lineHeight))},40)});
$('#absLim').oninput=()=>{ls.set('absLim',$('#absLim').value);drawArt()};$('#absLim').value=ls.get('absLim',200);
$('#bTexEx').onclick=()=>{replaceRange(0,ta.value.length,SAMPLE_TEX);fileName='exemple.tex';drawArt()};
$('#fileIn2').onchange=e=>{loadFile(e.target.files[0],drawArt);e.target.value=''};

/* ---------- lexique ---------- */
let lcat='Tous';const DOMS=[...new Set(LEX.map(x=>x[3]))];
const drawL=()=>{const q=$('#lq').value.trim().toLowerCase();
  $('#lcat').innerHTML=['Tous',...DOMS].map(c=>`<button class="chip" data-c="${esc(c)}" aria-pressed="${lcat===c}">${esc(c)}</button>`).join('');
  const L=LEX.filter(x=>(lcat==='Tous'||x[3]===lcat)&&(!q||x.slice(0,3).join(' ').toLowerCase().includes(q)));let h='',d='';
  L.forEach(x=>{if(x[3]!==d){d=x[3];h+=`<tr class="dom"><td colspan="3">${esc(d)}</td></tr>`}h+=`<tr><td data-l="Français">${esc(x[0])}</td><td data-l="Anglais"><button data-cp="${esc(x[1])}">${esc(x[1])}</button></td><td data-l="Usage">${esc(x[2])}</td></tr>`});
  $('#lbody').innerHTML=h||'<tr><td colspan="3" class="empty">Aucun terme ne correspond. Ajoute-le dans js/data.js.</td></tr>'};
$('#lq').addEventListener('input',drawL);
$('#lcat').addEventListener('click',e=>{const b=e.target.closest('[data-c]');if(b){lcat=b.dataset.c;drawL()}});
$('#lbody').addEventListener('click',e=>{const b=e.target.closest('[data-cp]');if(b)copy(b.dataset.cp)});

/* ---------- reviewers ---------- */
const RT=[['Accepté et modifié','We thank the reviewer for this comment. We agree that … Accordingly, … has been revised (Section …).'],['Point clarifié','We thank the reviewer for pointing this out. This point has been clarified in the revised manuscript (Section …, p. …).'],['Ajout demandé','Following the reviewer\'s suggestion, we have added … (Section …).'],['Figure corrigée','The figure has been redrawn with larger fonts and axis labels.'],['Désaccord argumenté','We thank the reviewer for this comment. However, we respectfully disagree, since …'],['Hors du périmètre','We acknowledge this limitation. However, … lies beyond the scope of the present paper. It is now mentioned as future work in Section ….']];
let RV=ls.get('rv',null);
const splitRv=src=>{const lines=src.split('\n');const re=/^\s*(?:\(?\d+[.)]|(?:Comment|Remark|Point|Q)\s*\d+\s*[:.)-]?|[-•*])\s+/i;const idx=lines.map((l,i)=>re.test(l)?i:-1).filter(i=>i>=0);
  let parts;if(idx.length>=2)parts=idx.map((s,k)=>lines.slice(s,idx[k+1]??lines.length).join('\n').replace(re,'').trim());
  else parts=src.split(/\n\s*\n/).map(x=>x.trim()).filter(x=>x&&!(x.length<40&&!/[.?!]/.test(x)));
  return parts.filter(Boolean).map(c=>({c,t:-1,r:''}))};
const rvText=tex=>RV.items.map((x,i)=>tex?`\\textbf{Comment ${i+1}:} \\emph{${texEsc(x.c)}}\n\n\\textbf{Response:} ${texEsc(x.r||'…')}\n`:`Comment ${i+1}:\n${x.c}\n\nResponse:\n${x.r||'…'}\n`).join('\n');
const texEsc=s=>s.replace(/\\/g,'\\textbackslash{}').replace(/([%&_#$])/g,'\\$1');
const drawRv=()=>{$('#rvIn').value=RV.src;
  $('#rvList').innerHTML=RV.items.length?RV.items.map((x,i)=>`<div class="rc"><div class="hd">Commentaire ${i+1}</div><p class="q">${esc(x.c)}</p><select data-i="${i}" aria-label="Type de réponse ${i+1}"><option value="-1">Type de réponse…</option>${RT.map((t,j)=>`<option value="${j}" ${x.t===j?'selected':''}>${t[0]}</option>`).join('')}</select><textarea data-r="${i}" lang="en" aria-label="Réponse ${i+1}">${esc(x.r)}</textarea></div>`).join(''):'<p class="empty">Colle un rapport puis clique sur « Découper ».</p>';
  $('#rvOut').textContent=rvText(false);ls.set('rv',RV)};
$('#bRvSplit').onclick=()=>{RV={src:$('#rvIn').value,items:splitRv($('#rvIn').value)};drawRv();toast(RV.items.length+' commentaires')};
$('#bRvEx').onclick=()=>{RV={src:REVIEW_EX,items:splitRv(REVIEW_EX)};drawRv()};
$('#rvIn').addEventListener('input',()=>{RV.src=$('#rvIn').value;ls.set('rv',RV)});
$('#rvList').addEventListener('change',e=>{const s=e.target.closest('select[data-i]');if(!s)return;const x=RV.items[+s.dataset.i],j=+s.value,old=x.t>=0?RT[x.t][1]:'';if(j>=0&&(!x.r.trim()||x.r===old))x.r=RT[j][1];x.t=j;drawRv()});
$('#rvList').addEventListener('input',e=>{const t=e.target.closest('textarea[data-r]');if(!t)return;RV.items[+t.dataset.r].r=t.value;$('#rvOut').textContent=rvText(false);ls.set('rv',RV)});
$('#bRvCopy').onclick=()=>copy(rvText(false));$('#bRvTex').onclick=()=>copy(rvText(true));

/* ---------- phrases ---------- */
let fav=new Set(ls.get('fav',[])),pcat='Tout';
const allP=[];P.forEach(([c,gs])=>gs.forEach(([g,ps])=>ps.forEach(p=>allP.push({c,g,p}))));
const fmtP=p=>esc(p).replace(/(…|\bX\b|\bY\b|\[\d+\])/g,'<u>$1</u>');
const drawP=()=>{const q=$('#pq').value.trim().toLowerCase();
  $('#pcat').innerHTML=['Tout','★ Favoris',...P.map(x=>x[0])].map(c=>`<button class="chip" data-c="${esc(c)}" aria-pressed="${pcat===c}">${esc(c)}${c==='★ Favoris'?`<i>${fav.size}</i>`:''}</button>`).join('');
  const L=allP.filter(x=>(pcat==='Tout'||x.c===pcat||(pcat==='★ Favoris'&&fav.has(x.p)))&&(!q||x.p.toLowerCase().includes(q)||x.g.toLowerCase().includes(q)));
  if(!L.length){$('#plist').innerHTML=`<p class="empty">${pcat==='★ Favoris'?'Aucun favori pour l\'instant : clique sur ★ à côté d\'une tournure.':'Aucune tournure ne correspond.'}</p>`;return}
  let h='',lc='',lg='';L.forEach(x=>{if(x.c!==lc){if(lc)h+='</div>';h+=`<div class="grp"><h3>${esc(x.c)}</h3>`;lc=x.c;lg=''}if(x.g!==lg){h+=`<h4>${esc(x.g)}</h4>`;lg=x.g}
    const i=allP.indexOf(x);h+=`<div class="ph"><span class="t">${fmtP(x.p)}</span><span class="a"><button class="ib" data-cp="${i}">Copier</button><button class="ib" data-in="${i}">→ texte</button><button class="ib star" data-st="${i}" aria-pressed="${fav.has(x.p)}" aria-label="Favori">★</button></span></div>`});
  $('#plist').innerHTML=h+'</div>'};
$('#pq').addEventListener('input',drawP);
$('#pcat').addEventListener('click',e=>{const b=e.target.closest('[data-c]');if(b){pcat=b.dataset.c;drawP()}});
$('#plist').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
  if(b.dataset.cp)copy(allP[+b.dataset.cp].p);
  if(b.dataset.in)insert(allP[+b.dataset.in].p);
  if(b.dataset.st){const p=allP[+b.dataset.st].p;fav.has(p)?fav.delete(p):fav.add(p);ls.set('fav',[...fav]);drawP()}});

/* ---------- mots ---------- */
const allW=[];W.forEach(([g,ws])=>ws.forEach(w=>allW.push({g,w:w[0],a:w[1].split(', '),n:w[2]})));
let wsel='show';
const drawW=()=>{const q=$('#wq').value.trim().toLowerCase();
  const L=allW.filter(x=>!q||x.w.includes(q)||x.a.some(a=>a.includes(q)));
  if(q&&L.length&&!L.some(x=>x.w===wsel))wsel=L[0].w;
  $('#wgroups').innerHTML=W.map(([g])=>{const ws=L.filter(x=>x.g===g);return ws.length?`<h4 style="font-size:14px;color:var(--mute);margin:14px 0 6px">${g}</h4><div class="wl">${ws.map(x=>`<button data-w="${esc(x.w)}" aria-pressed="${x.w===wsel}">${esc(x.w)}</button>`).join('')}</div>`:''}).join('')||'<p class="empty">Ce mot n\'est pas dans la liste. Essaie l\'Academic Phrasebank.</p>';
  const x=allW.find(y=>y.w===wsel);$('#wcard').innerHTML=x?`<div class="w">Au lieu de <s>${esc(x.w)}</s></div><div class="syn">${x.a.map(a=>`<button data-cp="${esc(a)}">${esc(a)}</button>`).join('')}</div><p class="nu">${esc(x.n)}</p>`:''};
$('#wq').addEventListener('input',drawW);
$('#wgroups').addEventListener('click',e=>{const b=e.target.closest('[data-w]');if(b){wsel=b.dataset.w;drawW()}});
$('#wcard').addEventListener('click',e=>{const b=e.target.closest('[data-cp]');if(b)copy(b.dataset.cp)});
$('#ctab').innerHTML=C.map(([f,l])=>`<tr><td>${f}</td><td>${l.split(', ').map(w=>`<button data-cp="${esc(w)}">${esc(w)}</button>`).join(', ')}</td></tr>`).join('');
$('#ctab').addEventListener('click',e=>{const b=e.target.closest('[data-cp]');if(b)copy(b.dataset.cp)});

/* ---------- faux amis ---------- */
const drawF=()=>{const q=$('#fq').value.trim().toLowerCase();const L=F.filter(r=>!q||r.join(' ').toLowerCase().includes(q));
  $('#fbody').innerHTML=L.length?L.map(r=>`<tr><td data-l="Piège">${esc(r[0])}</td><td data-l="Sens réel">${esc(r[1])}</td><td data-l="Dire plutôt">${esc(r[2])}</td></tr>`).join(''):'<tr><td colspan="3" class="empty" style="text-decoration:none;color:var(--mute);font:15px Inter,sans-serif">Aucun piège ne correspond.</td></tr>'};
$('#fq').addEventListener('input',drawF);

/* ---------- résumé ---------- */
const ST=[['ctx','Contexte',['… has attracted growing attention in recent years.','… plays a key role in modern engineering systems.','With the emergence of …, there is an increasing need for reliable solutions.','… is a critical issue for many applications.']],
['pb','Problème ou manque',['However, existing approaches …','Despite these advances, …','A major limitation of current methods is that …','However, little attention has been paid to …']],
['me','Méthode',['This paper presents …','This paper proposes …','In this work, we develop …','To address this issue, we introduce …']],
['re','Résultat chiffré',['Results show that …','Simulations and experiments demonstrate that …','Experimental results indicate that …','Compared with the state of the art, …']],
['po','Portée',['These findings provide guidelines for …','The approach paves the way for …','This work offers insight into …','The method can be readily extended to …']]];
const AEX={ctx:[0,'The stabilisation of multi-articulated vehicle convoys'],pb:[0,'rely on fully active actuators, whose energy consumption and cost limit their use in light urban vehicles operating at low and moderate speeds'],me:[0,'a control-oriented model of a semi-active hydraulic damper, identified on a dedicated test bench, together with a gain-scheduled controller that adapts the damping of each articulation to the vehicle speed'],re:[1,'the proposed strategy reduces the peak roll angle by X % compared with the passive configuration'],po:[0,'the design of energy-efficient stabilisation systems for urban convoys and, more generally, for multi-body vehicles with limited actuation']};
let AB=ls.get('abs',null)||JSON.parse(JSON.stringify(AEX));
$('#steps').innerHTML=ST.map(([k,l,s],i)=>`<div class="step"><label for="t_${k}"><span>${i+1}</span>${l}</label><select id="s_${k}" aria-label="Amorce : ${l}">${s.map((x,j)=>`<option value="${j}">${esc(x)}</option>`).join('')}<option value="-1">Rédaction libre</option></select><textarea id="t_${k}" lang="en" spellcheck="true"></textarea></div>`).join('');
const fillAB=()=>ST.forEach(([k])=>{$('#s_'+k).value=AB[k][0];$('#t_'+k).value=AB[k][1]});
const absText=()=>ST.map(([k,,s])=>{const [j,t]=AB[k];let txt=t.trim();if(j<0)return txt;const st=s[j];if(!txt)return st.replace('…','…');let r=st.includes('…')?st.replace('…',txt):st+' '+txt;r=r.replace(/^\s*[a-z]/,c=>c.toUpperCase()).replace(/\s+\./g,'.');if(!/[.!?]$/.test(r))r+='.';return r.replace(/\.\.$/,'.')}).filter(Boolean).join(' ');
const drawAB=()=>{const t=absText();$('#abs').innerHTML=esc(t).replace(/…/g,'<i>…</i>');const n=(t.match(/[A-Za-z0-9’'-]+/g)||[]).length;
  const mn=+$('#tmin').value||120,mx=+$('#tmax').value||250,top=Math.max(mx*1.2,n);
  $('#mb').style.width=Math.min(100,n/top*100)+'%';$('#mb').style.background=n<mn?'var(--amber)':n>mx?'var(--red)':'var(--ok)';
  $('#rg').style.left=mn/top*100+'%';$('#rg').style.width=(mx-mn)/top*100+'%';
  $('#wc').textContent=`${n} mots`+(n<mn?` · encore ${mn-n} pour la cible`:n>mx?` · ${n-mx} de trop`:' · dans la cible');ls.set('abs',AB)};
$('#steps').addEventListener('input',e=>{const id=e.target.id;if(!id)return;const k=id.slice(2);if(id[0]==='s')AB[k][0]=+e.target.value;else AB[k][1]=e.target.value;drawAB()});
$('#tmin').oninput=drawAB;$('#tmax').oninput=drawAB;
$('#bAbsCopy').onclick=()=>copy(absText());
$('#bAbsChk').onclick=()=>{location.hash='verifier';setTimeout(()=>replaceRange(0,ta.value.length,absText()),40)};
$('#bAbsReset').onclick=()=>{AB=JSON.parse(JSON.stringify(AEX));fillAB();drawAB()};

/* ---------- nuancer ---------- */
const LV=[['Très prudent','It is conceivable that','may'],['Prudent','These results may suggest that','might'],['Mesuré','These results suggest that','tend to'],['Net','These results indicate that','—'],['Affirmatif','These results clearly demonstrate that','—'],['Démontré','This result proves that','—']];
const LH=['Réservé à une hypothèse ouverte.','Un seul essai, peu de données.','Tendance cohérente, quelques réserves.','Résultat solide, sans démonstration formelle.','Plusieurs essais concordants, écart net.','Seulement pour une preuve mathématique.'];
const LIM=['within the operating range considered','in most of the tested scenarios','under the assumptions of Section 2','for the reduced-scale prototype'];
let lims=new Set();
const nzText=i=>{const c=$('#claim').value.trim().replace(/\.$/,'')||'…';const l=[...lims];return `${LV[i][1]} ${c}${l.length?', '+l.join(' and '):''}.`};
const drawNZ=()=>{const v=+$('#lv').value-1;$('#bigS').innerHTML=esc(nzText(v)).replace(esc(LV[v][1]),`<b>${esc(LV[v][1])}</b>`);
  $('#lad').innerHTML=LV.map((x,i)=>`<li data-v="${i}" class="${i===v?'on':''}"><span class="f">${x[0]}<br><span class="bars">${[0,1,2,3,4,5].map(k=>`<i class="${k<=i?'y':''}"></i>`).join('')}</span></span><span><span class="s">${esc(nzText(i))}</span><br><span class="f">${LH[i]}</span></span><button class="ib" data-cp="${i}">Copier</button></li>`).reverse().join('');
  $('#lims').innerHTML=LIM.map((l,i)=>`<button class="chip" data-l="${i}" aria-pressed="${lims.has(l)}">${esc(l)}</button>`).join('')};
$('#lv').oninput=drawNZ;$('#claim').oninput=drawNZ;
$('#lims').addEventListener('click',e=>{const b=e.target.closest('[data-l]');if(!b)return;const l=LIM[+b.dataset.l];lims.has(l)?lims.delete(l):lims.add(l);drawNZ()});
$('#lad').addEventListener('click',e=>{const b=e.target.closest('[data-cp]');if(b){copy(nzText(+b.dataset.cp));return}const li=e.target.closest('li');if(li){$('#lv').value=+li.dataset.v+1;drawNZ()}});
$('#bNzCopy').onclick=()=>copy(nzText(+$('#lv').value-1));
$('#bNzIns').onclick=()=>insert(nzText(+$('#lv').value-1));

/* ---------- checklist ---------- */
let CKS=new Set(ls.get('ck',[]));
const drawCK=()=>{let n=0,d=0;$('#ck').innerHTML=CK.map(([g,its],gi)=>`<div><h3>${esc(g)}</h3>${its.map((t,ti)=>{const id=gi+'-'+ti;n++;if(CKS.has(id))d++;return `<label><input type="checkbox" data-k="${id}" ${CKS.has(id)?'checked':''}><span>${esc(t)}</span></label>`}).join('')}</div>`).join('');
  const p=Math.round(d/n*100);$('#pc').textContent=p+' %';$('#pb').style.width=p+'%'};
$('#ck').addEventListener('change',e=>{const k=e.target.dataset.k;if(!k)return;e.target.checked?CKS.add(k):CKS.delete(k);ls.set('ck',[...CKS]);const n=CK.reduce((a,b)=>a+b[1].length,0),p=Math.round(CKS.size/n*100);$('#pc').textContent=p+' %';$('#pb').style.width=p+'%'});
$('#bCkReset').onclick=()=>{CKS.clear();ls.set('ck',[]);drawCK()};

/* ---------- démarrage ---------- */
ta.value=ls.get('txt',null)??SAMPLE;
RV=RV||{src:REVIEW_EX,items:splitRv(REVIEW_EX)};
run();drawHist();drawP();drawW();drawF();drawL();fillAB();drawAB();drawNZ();drawCK();drawRv();
show(location.hash.slice(1));
/* hors ligne : seulement sur la version publiée (GitHub Pages), pas dans un cadre */
try{if('serviceWorker' in navigator&&location.protocol==='https:'&&!framed)navigator.serviceWorker.register('sw.js').catch(()=>{})}catch(e){}
}
