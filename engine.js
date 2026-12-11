/* Moteur du vérificateur : règles et analyse, sans DOM (testé par tests/engine.test.js). */
/* ---------- vérificateur : règles ---------- */
const inf=(v,f)=>{if(v.includes(' ')){const [a,...r]=v.split(' ');return inf(a,f)+' '+r.join(' ')}
  if(f==='s')return /[^aeiou]y$/.test(v)?v.slice(0,-1)+'ies':/(s|sh|ch|x)$/.test(v)?v+'es':v+'s';
  if(f==='ed')return /e$/.test(v)?v+'d':/[^aeiou]y$/.test(v)?v.slice(0,-1)+'ied':v+'ed';
  if(f==='ing')return /e$/.test(v)?v.slice(0,-1)+'ing':v+'ing';return v};
const form=(m,base)=>{m=m.toLowerCase();if(m===base)return '';if(/ing$/.test(m))return 'ing';if(/(ed|wn|n)$/.test(m))return 'ed';if(/s$/.test(m))return 's';return ''};
const verbAlts=(base,list)=>m=>list.map(v=>inf(v,form(m,base)));
const CONTR={"don't":'do not',"doesn't":'does not',"didn't":'did not',"isn't":'is not',"aren't":'are not',"wasn't":'was not',"weren't":'were not',"can't":'cannot',"won't":'will not',"it's":'it is',"that's":'that is',"there's":'there is',"we're":'we are',"we've":'we have',"let's":'let us',"couldn't":'could not',"shouldn't":'should not',"hasn't":'has not',"haven't":'have not',"wouldn't":'would not'};
const R=[
{id:'actually',re:/\bactually\b/gi,t:'e',m:'Faux ami : actually = « en fait ». Pour « actuellement » :',a:['currently','at present']},
{id:'eventually',re:/\beventually\b/gi,t:'e',m:'Faux ami : eventually = « finalement, à terme ». Pour « éventuellement » :',a:['possibly','if needed','ultimately']},
{id:'realise',re:/\breali[sz](e|es|ed|ing)\b/gi,t:'e',m:'Faux ami : realise = « se rendre compte ». Pour « réaliser » un essai, un montage :',a:m=>['carry out','perform','build'].map(v=>inf(v,form(m,'realise')))},
{id:'sensible',re:/\bsensible\b/gi,t:'e',m:'Faux ami : sensible = « raisonnable ». Pour « sensible » :',a:['sensitive']},
{id:'allowto',re:/\b(allow|allows|allowed|allowing|permit|permits|permitted) to\b/gi,t:'e',m:'Incorrect : allow / permit ne se construisent pas avec « to » + verbe directement.',a:m=>{const v=m.split(' ')[0];return [v+' us to','makes it possible to']}},
{id:'uncount',re:/\b(informations|datas|equipments|researches|knowledges|softwares|feedbacks|advices)\b/gi,t:'e',m:'Nom indénombrable en anglais : pas de pluriel.',a:m=>[m.slice(0,-1)]},
{id:'dependof',re:/\b(depend|depends|depended|depending) of\b/gi,t:'e',m:'Préposition : depend on.',a:m=>[m.replace(/ of$/i,' on')]},
{id:'sametime',re:/\bin the same time\b/gi,t:'e',m:'Expression : at the same time.',a:['at the same time','meanwhile']},
{id:'opposite',re:/\bat the opposite\b/gi,t:'e',m:'Calque du français.',a:['conversely','on the contrary']},
{id:'accme',re:/\baccording to me\b/gi,t:'e',m:'Calque du français, à éviter dans un article.',a:['in our view']},
{id:'anh',re:/\ban (hysteresis|hypothesis|hydraulic|high|half)\b/gi,t:'e',m:'Le h est aspiré : « a », pas « an ».',a:m=>['a '+m.slice(3)]},
{id:'since',re:/\bsince (\d+|two|three|four|five|several|many) (years|months|weeks|days|decades)\b/gi,t:'e',m:'Durée : for, pas since (since = depuis une date).',a:m=>['for '+m.slice(6)]},
{id:'problematic',re:/\b(a|the) (problematic|thematic)\b/gi,t:'e',m:'Calque du français : problematic / thematic sont des adjectifs.',a:m=>/problematic/i.test(m)?[m.split(' ')[0]+' problem',m.split(' ')[0]+' research question']:[m.split(' ')[0]+' topic']},
{id:'dispositive',re:/\bdispositives?\b/gi,t:'e',m:'Calque de « dispositif ».',a:['device','set-up']},
{id:'pretend',re:/\bpretend(s|ed)?\b/gi,t:'e',m:'Faux ami : pretend = « faire semblant ». Pour « prétendre » :',a:m=>[inf('claim',form(m,'pretend'))]},
{id:'resume',re:/\bresume(s|d)?\b/gi,t:'e',m:'Faux ami : resume = « reprendre ». Pour « résumer » :',a:m=>[inf('summarise',form(m,'resume'))]},
{id:'consequent',re:/\bconsequent\b/gi,t:'e',m:'Faux ami : consequent = « qui résulte de ». Pour « conséquent » :',a:['considerable','substantial']},
{id:'assist',re:/\bassist(s|ed)? to\b/gi,t:'e',m:'Faux ami : assist = « aider ». Pour « assister à » :',a:m=>[inf('attend',form(m.split(' ')[0],'assist'))]},
{id:'manip',re:/\bmanipulations?\b/gi,t:'e',m:'« manipulation » est péjoratif en anglais. Pour une manip de labo :',a:['experiment','test']},
{id:'experience',re:/\bexperiences? (was|were|is|are|has|have) (conducted|performed|carried|realised|realized|done)\b/gi,t:'e',m:'Faux ami : experience = vécu. Un essai = experiment.',a:m=>[m.replace(/experience/i,'experiment')]},
{id:'precise',re:/\b(to|we|us|must|should|let) precise\b/gi,t:'e',m:'precise est un adjectif. Pour « préciser » :',a:m=>[m.replace(/precise$/i,'specify'),m.replace(/precise$/i,'clarify')]},
{id:'importantq',re:/\bimportant (reduction|increase|decrease|number|amount|error|gain|variation|difference|improvement|delay|overshoot|drop|rise)s?\b/gi,t:'e',m:'Pour une grandeur, important sonne français.',a:m=>['substantial','large','marked','considerable'].map(a=>a+m.slice(9))},
{id:'contr',re:/\b(don|doesn|didn|isn|aren|wasn|weren|can|won|it|that|there|we|let|couldn|shouldn|hasn|haven|wouldn)['’](t|s|re|ve)\b/gi,t:'e',m:'Pas de contraction dans un article.',a:m=>{const k=m.toLowerCase().replace('’',"'");return CONTR[k]?[CONTR[k]]:[]}},
{id:'spacepunct',re:/[  ]+[:;?!]/g,t:'s',m:'Pas d\'espace avant : ; ? ! en anglais.',a:m=>[m.trim()]},
{id:'will',re:/\b(we will|will be) (present|presented|describe|described|detail|detailed|discuss|discussed|show|shown|introduce|introduced|propose|proposed)\b/gi,t:'s',m:'Futur inutile : le présent suffit pour décrire l\'article.',a:m=>/^we/i.test(m)?['we '+m.split(' ').pop()]:['is '+m.split(' ').pop(),'are '+m.split(' ').pop()]},
{id:'thereis',re:/(?<=^|[.!?]\s{1,3})There (is|are)\b/g,t:'s',m:'Tournure faible : donne un vrai sujet à la phrase (« A delay affects… »).',a:[]},
{id:'nomin',re:/\b(perform(s|ed|ing)?|carr(y|ies|ied|ying) out|conduct(s|ed)?) an? (analysis|comparison|investigation|evaluation|optimi[sz]ation|estimation) of\b/gi,t:'s',m:'Tournure nominale lourde : un verbe est plus direct.',a:m=>{const n=m.match(/(analysis|comparison|investigation|evaluation|optimi[sz]ation|estimation)/i)[1].toLowerCase();const v={analysis:'analyse',comparison:'compare',investigation:'investigate',evaluation:'evaluate',optimisation:'optimise',optimization:'optimize',estimation:'estimate'}[n];return [v,inf(v,'s'),inf(v,'ed')]}},
{id:'nomin2',re:/\b(make|makes|made) a comparison (between|of)\b/gi,t:'s',m:'Tournure nominale lourde.',a:['compare','compares','compared']},
{id:'nomin3',re:/\b(give|gives|gave) a description of\b/gi,t:'s',m:'Tournure nominale lourde.',a:['describe','describes','described']},
{id:'nomin4',re:/\b(has|have|had) an influence on\b/gi,t:'s',m:'Tournure nominale lourde.',a:['influences','influence','influenced']},
{id:'takeinto',re:/\btak(e|es|en|ing) into consideration\b/gi,t:'s',m:'Plus direct :',a:m=>[inf('consider',form(m.split(' ')[0].replace(/en$/,'ed'),'take'))]},
{id:'able',re:/\b(is|are) able to\b/gi,t:'s',m:'Plus direct :',a:['can']},
{id:'factthat',re:/\bdue to the fact that\b/gi,t:'s',m:'Plus direct :',a:['because','since']},
{id:'inorder',re:/\bin order to\b/gi,t:'s',m:'« to » suffit souvent (garde in order to si la phrase devient ambiguë).',a:['to','so as to']},
{id:'lot',re:/\b(a lot of|lots of|plenty of)\b/gi,t:'s',m:'Registre familier.',a:['many','numerous','considerable']},
{id:'big',re:/\b(big|huge|tiny)\b/gi,t:'s',m:'Registre familier.',a:m=>/tiny/i.test(m)?['small','slight','negligible']:['large','substantial','considerable']},
{id:'nowadays',re:/\bnowadays\b/gi,t:'s',m:'Registre familier.',a:['currently','at present','today']},
{id:'really',re:/\b(really|pretty much|kind of|sort of)\b/gi,t:'s',m:'Registre familier : à supprimer ou remplacer.',a:['','considerably']},
{id:'very',re:/\bvery\b/gi,skip:(t,m)=>/^\s+(high|low)[- ]frequenc|^\s+large[- ]scale/i.test(t.slice(m.index+4,m.index+30)),t:'s',m:'very affaiblit souvent la phrase : supprime-le ou prends un mot plus fort.',a:['','highly','particularly']},
{id:'thing',re:/\b(thing|things)\b/gi,t:'s',m:'Trop vague dans un article : nomme l\'objet.',a:[]},
{id:'get',re:/\b(get|gets|got|getting)\b/gi,t:'s',m:'Registre familier.',a:m=>({get:['obtain','achieve'],gets:['obtains','becomes'],got:['obtained','achieved'],getting:['obtaining','becoming']})[m.toLowerCase()]||[]},
{id:'thanks',re:/\bthanks to\b/gi,t:'s',m:'Un peu familier, surtout répété.',a:['owing to','through','by means of']}
];
const REP=[
{id:'show',re:/\b(show|shows|showed|shown|showing)\b/gi,n:3,a:verbAlts('show',['demonstrate','indicate','reveal','highlight','illustrate'])},
{id:'use',re:/\b(use|uses|used|using)\b/gi,skip:(t,m)=>/\b(the|a|its|their|this|our|of|in|for)\s+$/i.test(t.slice(Math.max(0,m.index-8),m.index)),n:3,a:verbAlts('use',['employ','exploit','adopt','rely on'])},
{id:'propose',re:/\b(propose|proposes|proposed|proposing)\b/gi,n:4,a:verbAlts('propose',['introduce','present','develop'])},
{id:'obtain',re:/\b(obtain|obtains|obtained|obtaining)\b/gi,n:3,a:verbAlts('obtain',['achieve','yield','derive'])},
{id:'allow',re:/\b(allow|allows|allowed|allowing)\b/gi,n:3,a:verbAlts('allow',['enable','permit'])},
{id:'important',re:/\bimportant\b/gi,n:2,a:['key','crucial','essential','major']},
{id:'significant',re:/\bsignificant\b/gi,n:3,a:['substantial','marked','notable']},
{id:'novel',re:/\bnovel\b/gi,n:2,a:['new','original','alternative']},
{id:'approach',re:/\bapproach\b/gi,n:4,a:['method','strategy','framework','scheme']},
{id:'moreover',w:900,re:/\bmoreover\b/gi,n:2,a:['Furthermore','In addition','Besides']},
{id:'furthermore',w:900,re:/\bfurthermore\b/gi,n:2,a:['Moreover','In addition','Besides']},
{id:'however',re:/\bhowever\b/gi,n:3,a:['Nevertheless','Yet','In contrast']},
{id:'thus',re:/\b(thus|therefore|hence)\b/gi,n:4,a:['Consequently','As a result','Accordingly']}
];
const UK=/\b(behaviours?|colours?|favour(?:s|ed|able)?|modell(?:ing|ed)|labell(?:ing|ed)|travell(?:ing|ed)|centres?|analys(?:e|ed|es|ing)|(?:optim|minim|maxim|normal|linear|discret|parameter|character|organ|summar|stabil|util|general|synthes|real|emphas|recogn)is(?:e|ed|es|ing|ation|ations))\b/gi;
const US=/\b(behaviors?|colors?|favor(?:s|ed|able)?|model(?:ing|ed)|label(?:ing|ed)|travel(?:ing|ed)|centers?|analyz(?:e|ed|es|ing)|(?:optim|minim|maxim|normal|linear|discret|parameter|character|organ|summar|stabil|util|general|synthes|real|emphas|recogn)iz(?:e|ed|es|ing|ation|ations))\b/gi;
const toUS=w=>w.replace(/is(e|ed|es|ing|ation|ations)$/i,'iz$1').replace(/our(s|ed|able)?$/i,'or$1').replace(/ll(ing|ed)$/i,'l$1').replace(/tre(s)?$/i,'ter$1').replace(/ys(e|ed|es|ing)$/i,'yz$1');
const toUK=w=>w.replace(/iz(e|ed|es|ing|ation|ations)$/i,'is$1').replace(/(behavi|col|fav)or(s|ed|able)?$/i,'$1our$2').replace(/(model|label|travel)(ing|ed)$/i,'$1l$2').replace(/ter(s)?$/i,'tre$1').replace(/yz(e|ed|es|ing)$/i,'ys$1');
const keepCase=(o,r)=>r&&/^[A-Z]/.test(o)?r[0].toUpperCase()+r.slice(1):r&&/^[a-z]/.test(o)?r[0].toLowerCase()+r.slice(1):r;


/* ---------- moteur (sans DOM, testable avec node) ---------- */
const ACX=new Set(['I','II','III','IV','V','VI','US','UK','EU','USA','PDF','URL','OK','CPU','GPU','MATLAB','IEEE','IFAC','ASME','SAE','CNRS','INSA','PhD','SI','DC','AC','CAD','TM','LaTeX','TeX','BibTeX']);
const escRe=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
const isTex=(t,fmt)=>fmt==='tex'||(fmt!=='txt'&&/\\(begin|section|subsection|cite|ref|eqref|label|documentclass|textbf|emph)\b|(^|[^\\])\$[^$\n]+\$/.test(t));
/* remplace tout ce qui n'est pas de la prose par des espaces, à longueur égale, pour garder les positions */
const mask=txt=>{const a=txt.split('');const blank=(s,e)=>{for(let i=s;i<e&&i<a.length;i++)if(a[i]!=='\n')a[i]=' '};
  const each=(re,f)=>{re.lastIndex=0;const src=a.join('');let m;while((m=re.exec(src))){f(m);if(!m[0].length)re.lastIndex++}};
  each(/(^|[^\\])(%.*)$/gm,m=>blank(m.index+m[1].length,m.index+m[0].length));
  each(/\\begin\{(equation|align|alignat|gather|multline|eqnarray|displaymath|math|tabular|tikzpicture|lstlisting|verbatim)(\*?)\}[\s\S]*?\\end\{\1\2\}/g,m=>blank(m.index,m.index+m[0].length));
  each(/\$\$[\s\S]*?\$\$|\\\[[\s\S]*?\\\]|\\\([\s\S]*?\\\)|(?<!\\)\$[^$\n]*?(?<!\\)\$/g,m=>blank(m.index,m.index+m[0].length));
  each(/\\(citep?|citet|citeauthor|ref|eqref|autoref|cref|Cref|pageref|label|includegraphics|url|href|input|include|bibliography|bibliographystyle|usepackage|documentclass|begin|end|hspace|vspace|newcommand|renewcommand|SI|si|unit|qty|footnotemark)\*?(\s*\[[^\]]*\])*(\s*\{[^}]*\})*/g,m=>blank(m.index,m.index+m[0].length));
  each(/\\(part|chapter|section|subsection|subsubsection|paragraph|title|caption)\*?(\[[^\]]*\])?\{/g,m=>{let d=1,i=m.index+m[0].length;for(;i<a.length&&d;i++){if(a[i]==='{')d++;else if(a[i]==='}')d--}blank(m.index,m.index+m[0].length);if(!d&&!/caption/.test(m[1]))a[i-1]='\n'});
  each(/\\[%&_#$]|\\[A-Za-z]+\*?|\\./g,m=>blank(m.index,m.index+m[0].length));
  for(let i=0;i<a.length;i++)if('{}~'.includes(a[i]))a[i]=' ';
  return a.join('')};
const sentences=txt=>{const masked=txt.replace(/\b(Fig|Figs|Eq|Eqs|Ref|Refs|Sec|Sect|Tab|al|vs|cf|approx|resp|i\.e|e\.g|etc|No)\./g,m=>m.slice(0,-1)+'§').replace(/\d\.\d/g,m=>m[0]+'§'+m[2]);
  const out=[];const re=/[^.!?\n]+[.!?]*/g;let m;while((m=re.exec(masked))){const s=m[0];const lead=s.length-s.trimStart().length;const body=s.trim();if(!body)continue;out.push({s:m.index+lead,e:m.index+lead+body.length,w:(body.match(/[A-Za-zÀ-ÿ0-9’'-]+/g)||[]).length})}return out.filter(x=>x.w)};
const countWords=t=>(t.match(/[A-Za-zÀ-ÿ0-9’'-]+/g)||[]).length;
/* règles personnelles : « faute => correction, correction # message » */
const parsePersonal=src=>String(src||'').split('\n').map(l=>l.trim()).filter(l=>l&&!l.startsWith('//')&&l.includes('=>')).map(l=>{const [lhs,rest]=l.split('=>');const [alts,msg]=rest.split('#');const w=lhs.trim();
  return w?{w,alts:alts.split(',').map(x=>x.trim()).filter(Boolean),msg:(msg||'').trim()}:null}).filter(Boolean);
/* o = {variant:'auto'|'uk'|'us', fmt:'auto'|'txt'|'tex', gloss:string, personal:string, ign:Set} */
const analyse=(orig,o={})=>{const variant=o.variant||'auto',ign=o.ign||new Set();const tex=isTex(orig,o.fmt||'auto');const txt=tex?mask(orig):orig;const L=[];
  const push=(s,e,t,id,msg,alts)=>{if(t!=='l'&&txt.slice(s,e)!==orig.slice(s,e))return;const key=id+'|'+orig.slice(s,e).toLowerCase();if(!ign.has(key))L.push({s,e,t,id,msg,alts,key})};
  for(const p of parsePersonal(o.personal)){const re=new RegExp('(?<![A-Za-z])'+escRe(p.w)+'(?![A-Za-z])','gi');for(const m of txt.matchAll(re))push(m.index,m.index+m[0].length,'e','perso:'+p.w.toLowerCase(),p.msg?'Ta règle : '+p.msg:'Ta règle personnelle.',p.alts)}
  for(const r of R){r.re.lastIndex=0;let m;while((m=r.re.exec(txt))){if(!(r.skip&&r.skip(txt,m))){const alts=typeof r.a==='function'?r.a(m[0]):r.a;push(m.index,m.index+m[0].length,r.t,r.id,r.m,alts)}if(!m[0].length)r.re.lastIndex++}}
  for(const r of REP){const ms=[...txt.matchAll(r.re)].filter(m=>!(r.skip&&r.skip(txt,m)));const win=r.w||520;
    ms.forEach((m,i)=>{let k=0;for(let j=i;j>=0&&m.index-ms[j].index<win;j--)k++;if(k>=r.n)push(m.index,m.index+m[0].length,'r',r.id,`${k} fois en quelques lignes. Varie cette occurrence :`,typeof r.a==='function'?r.a(m[0]):r.a)})}
  const uk=[...txt.matchAll(UK)],us=[...txt.matchAll(US)];let flag=null;
  if(variant==='uk')flag='us';else if(variant==='us')flag='uk';else if(uk.length&&us.length)flag=uk.length>=us.length?'us':'uk';
  if(flag)(flag==='us'?us:uk).forEach(m=>push(m.index,m.index+m[0].length,'s','variant',variant==='auto'?'Mélange UK / US : aligne sur la forme majoritaire du texte.':`Orthographe ${variant.toUpperCase()} choisie :`,[flag==='us'?toUK(m[0]):toUS(m[0])]));
  String(o.gloss||'').split('\n').forEach(line=>{const [pref,vs]=line.split(':');if(!pref||!vs)return;const p=pref.trim();
    vs.split(',').map(v=>v.trim()).filter(Boolean).forEach(v=>{const re=new RegExp('\\b'+escRe(v)+'(s|es)?\\b','gi');for(const m of txt.matchAll(re))push(m.index,m.index+m[0].length,'c','gloss',`Glossaire : tu as choisi « ${p} » pour cet objet.`,[m[1]&&!/s$/.test(p)?p+'s':p])})});
  const seen=new Set();for(const m of txt.matchAll(/\b([A-Za-z]{2,})-([A-Za-z]{2,})\b/g)){const k=(m[1]+'|'+m[2]).toLowerCase();if(seen.has(k))continue;seen.add(k);
    const hy=[...txt.matchAll(new RegExp(`\\b${m[1]}-${m[2]}\\b`,'gi'))],ot=[...txt.matchAll(new RegExp(`\\b${m[1]} ?${m[2]}\\b`,'gi'))];
    if(hy.length&&ot.length){const [min,maj]=hy.length>=ot.length?[ot,hy]:[hy,ot];min.forEach(x=>push(x.index,x.index+x[0].length,'c','hyphen',`Écrit de deux façons dans le texte (${hy.length} « ${hy[0][0]} », ${ot.length} « ${ot[0][0]} »). Garde une seule forme, sauf nom vs adjectif (the closed loop / a closed-loop test).`,[keepCase(x[0],maj[0][0])]))}}
  const defs={},uses={};for(const m of txt.matchAll(/\(([A-Z][A-Za-z0-9]*[A-Z][A-Za-z0-9]*?)s?\)/g))(defs[m[1]]=defs[m[1]]||[]).push(m.index+1);
  for(const m of txt.matchAll(/\b[A-Z][A-Za-z0-9]*[A-Z][A-Za-z0-9]*\b/g)){let w=m[0].replace(/s$/,'');if(ACX.has(w)||/^[IVXLC]+$/.test(w)||/^[A-Z][a-z]+$/.test(w))continue;if(txt[m.index-1]==='(')continue;(uses[w]=uses[w]||[]).push([m.index,m[0].length])}
  Object.keys(uses).forEach(w=>{const u=uses[w],d=defs[w];
    if(!d)push(u[0][0],u[0][0]+u[0][1],'c','acro-undef',`Acronyme jamais défini. Écris le terme complet suivi de (${w}) à la première apparition, sauf s'il est connu de tous les lecteurs.`,[]);
    else if(u[0][0]<d[0])push(u[0][0],u[0][0]+u[0][1],'c','acro-before',`${w} est utilisé ici avant d'être défini plus loin dans le texte.`,[])});
  Object.keys(defs).forEach(w=>{if(defs[w].length>1)defs[w].slice(1).forEach(p=>push(p,p+w.length,'c','acro-twice',`${w} est défini plusieurs fois (normal seulement une fois dans le résumé, une fois dans le corps).`,[]))});
  const S=sentences(txt);
  S.forEach((x,i)=>{if(x.w>30)push(x.s,x.e,'l','long',`Phrase de ${x.w} mots : coupe-la en deux (cible : 20 à 25).`,[]);
    if(i){const a=txt.slice(S[i-1].s).match(/^[A-Za-z]+/),b=txt.slice(x.s).match(/^[A-Za-z]+/);if(a&&b&&a[0].toLowerCase()===b[0].toLowerCase()&&!/^(the|a|an|in|this|these|we|it)$/i.test(b[0]))push(x.s,x.s+b[0].length,'r','start','Deux phrases de suite commencent par le même mot.',[])}});
  return {list:resolve(L),S,txt,tex}};
/* garde une seule remarque par endroit, la plus grave */
const PRI={e:0,g:0,c:1,r:2,s:3,l:4};
const resolve=L=>{L=L.slice().sort((a,b)=>a.s-b.s||PRI[a.t]-PRI[b.t]);const kept=[];
  for(const x of L){if(x.t==='l'){kept.push(x);continue}const o=kept.find(k=>k.t!=='l'&&x.s<k.e&&k.s<x.e);if(o){if(PRI[x.t]<PRI[o.t])kept.splice(kept.indexOf(o),1,x);continue}kept.push(x)}
  return kept.sort((a,b)=>a.s-b.s)};

/* ---------- vérifications sur l'article entier (.tex) ---------- */
const envAt=(src,pos)=>{const re=/\\(begin|end)\{([A-Za-z*]+)\}/g;const st=[];let m;while((m=re.exec(src))&&m.index<pos){if(m[1]==='begin')st.push(m[2]);else{const i=st.lastIndexOf(m[2]);if(i>=0)st.splice(i)}}
  for(let i=st.length-1;i>=0;i--){const e=st[i].replace('*','');if(/^(figure|table|equation|align|gather|multline|eqnarray|algorithm|theorem|lemma|proposition|definition|corollary|subfigure)$/.test(e))return e}return 'section'};
const KIND={figure:'Figure',subfigure:'Figure',table:'Tableau',equation:'Équation',align:'Équation',gather:'Équation',multline:'Équation',eqnarray:'Équation',algorithm:'Algorithme',section:'Section'};
const docCheck=(src,o={})=>{const out={sections:[],labels:[],problems:[],cites:0,citeKeys:0,abstract:null};
  const labels={};for(const m of src.matchAll(/\\label\{([^}]+)\}/g)){const k=m[1].trim(),env=envAt(src,m.index);labels[k]={k,pos:m.index,kind:KIND[env]||env,refs:[]}}
  const refs=[];for(const m of src.matchAll(/\\(ref|eqref|autoref|cref|Cref|pageref|vref)\*?\{([^}]+)\}/g))m[2].split(',').map(x=>x.trim()).filter(Boolean).forEach(k=>refs.push({k,pos:m.index,len:m[0].length}));
  refs.forEach(r=>{if(labels[r.k])labels[r.k].refs.push(r.pos);else out.problems.push({t:'e',pos:r.pos,len:r.len,msg:`Renvoi vers « ${r.k} », qui n'existe pas dans ce fichier (il est peut-être dans un autre fichier \\input).`})});
  Object.values(labels).forEach(l=>{if(!l.refs.length&&/Figure|Tableau|Algorithme/.test(l.kind))out.problems.push({t:'e',pos:l.pos,len:8+l.k.length,msg:`${l.kind} « ${l.k} » jamais ${l.kind==='Figure'?'citée':'cité'} dans le texte.`});
    else if(!l.refs.length&&l.kind==='Équation')out.problems.push({t:'s',pos:l.pos,len:8+l.k.length,msg:`Équation « ${l.k} » étiquetée mais jamais citée : enlève le \\label ou cite-la.`});
    else if(l.refs.length&&Math.min(...l.refs)>l.pos&&/Figure|Tableau/.test(l.kind))out.problems.push({t:'s',pos:l.pos,len:8+l.k.length,msg:`${l.kind} « ${l.k} » ${l.kind==='Figure'?'placée':'placé'} avant sa première citation dans le texte.`})});
  ['Figure','Tableau'].forEach(kind=>{const L=Object.values(labels).filter(l=>l.kind===kind&&l.refs.length);const byDef=L.slice().sort((a,b)=>a.pos-b.pos),byRef=L.slice().sort((a,b)=>Math.min(...a.refs)-Math.min(...b.refs));
    const i=byRef.findIndex((l,j)=>byDef[j]!==l);if(i<0)return;const l=byRef[i],f=kind==='Figure';
    out.problems.push({t:'s',pos:Math.min(...l.refs),len:6,msg:f?`Les figures ne sont pas citées dans l'ordre où elles apparaissent : « ${l.k} » est citée en position ${i+1} mais placée en position ${byDef.indexOf(l)+1}.`:`Les tableaux ne sont pas cités dans l'ordre où ils apparaissent : « ${l.k} » est cité en position ${i+1} mais placé en position ${byDef.indexOf(l)+1}.`})});
  out.labels=Object.values(labels).sort((a,b)=>a.pos-b.pos);
  const ck=new Set();for(const m of src.matchAll(/\\cite[a-z]*\*?(\[[^\]]*\])*\{([^}]+)\}/g)){out.cites++;m[2].split(',').forEach(k=>ck.add(k.trim()))}out.citeKeys=ck.size;
  const ab=src.match(/\\begin\{abstract\}([\s\S]*?)\\end\{abstract\}/);if(ab){const w=countWords(mask(ab[1])),lim=+o.absLimit||0;out.abstract={w,pos:ab.index};if(lim&&w>lim)out.problems.push({t:'e',pos:ab.index,len:16,msg:`Résumé de ${w} mots pour une limite de ${lim}.`})}
  const marks=[];if(ab)marks.push({name:'Abstract',pos:ab.index,start:ab.index+16,end:ab.index+ab[0].length});
  for(const m of src.matchAll(/\\(section|subsection)\*?\{([^}]*)\}/g))marks.push({name:(m[1]==='subsection'?'  ':'')+m[2],pos:m.index,start:m.index});
  marks.sort((a,b)=>a.pos-b.pos);
  marks.forEach((s,i)=>{if(s.end==null){const nx=marks.slice(i+1).find(x=>x.pos>s.pos);let e=nx?nx.pos:src.length;const ed=src.indexOf('\\end{document}',s.pos);if(ed>0&&ed<e)e=ed;const bib=src.indexOf('\\bibliography',s.pos);if(bib>0&&bib<e)e=bib;s.end=e}
    const body=mask(src.slice(s.start,s.end)),S=sentences(body),w=countWords(body);
    const cites=(src.slice(s.start,s.end).match(/\\cite[a-z]*\*?(\[[^\]]*\])*\{/g)||[]).length;
    out.sections.push({name:s.name,pos:s.pos,start:s.start,end:s.end,w,n:S.length,avg:S.length?Math.round(w/S.length):0,long:S.filter(x=>x.w>30).length,cites})});
  out.problems.sort((a,b)=>a.pos-b.pos);return out};
