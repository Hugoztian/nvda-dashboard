/* Jensen investigation & hearings: media. Section of the Board & governance tab.
   Data: src/jensen_media.json -> extra.js (window.NVDA_X2.jmedia). Cards open an on-page zoom panel; the page is left only via a button inside the panel. */
(function(){
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const safe=u=>/^https:\/\//.test(u||'')?u:'#';
const TYPES=[['video','Video'],['xpost','X post'],['article','Article'],['document','Document']];
const TL={video:'Video',xpost:'X post',article:'Article',document:'Document'};
const TAGL={opinion:'Opinion',unconfirmed:'Unconfirmed report',official:'Official',  'committee claim':'Committee claim'};
const CHK={ok:'Link checked: opens (HTTP 200)',blocked:'Link taken from search results; the publisher blocks automated checks',oembed:'Verified through YouTube',api:'Fetched through the X API',http:'Link checked'};
const OPEN={video:'Watch on YouTube',xpost:'Open on X',article:'Read the article',document:'Open the document'};
let st={f:'all',all:{},sel:null,list:[],prev:null};
const D=()=>{const x=window.NVDA_X2&&window.NVDA_X2.jmedia;return x&&x.items&&x.items.length?x:null};
function css(){if(document.getElementById('jm-css'))return;const s=document.createElement('style');s.id='jm-css';s.textContent=`
.jm-chips{display:flex;flex-wrap:wrap;gap:8px;margin:10px 0 4px}.jm-chip{font:inherit;font-size:13px;border:1px solid var(--line);background:var(--panel);color:var(--txt);border-radius:980px;padding:5px 13px;cursor:pointer}
.jm-chip:hover,.jm-chip:focus-visible{border-color:var(--acc);color:var(--acc);outline:none}.jm-chip.on{background:var(--acc);border-color:var(--acc);color:#fff}.jm-chip small{opacity:.75;margin-left:4px}
.jm-ev{border-top:1px solid var(--line);margin-top:14px;padding-top:12px}.jm-ev>summary{cursor:pointer;list-style:none;display:flex;flex-wrap:wrap;gap:6px 12px;align-items:baseline}.jm-ev>summary::-webkit-details-marker{display:none}
.jm-ev>summary:before{content:'\\25B8';color:var(--acc);font-size:14px}.jm-ev[open]>summary:before{content:'\\25BE'}.jm-evt{font-size:17px;font-weight:600}.jm-evb{color:var(--mut);font-size:13px;flex:1 1 320px}.jm-up{background:var(--acc);color:#fff;font-size:11px;border-radius:980px;padding:1px 8px;font-weight:600}
.jm-g{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:10px;margin-top:10px}
.jm-c{font:inherit;text-align:left;color:var(--txt);background:var(--panel);border:1px solid var(--line);border-radius:12px;padding:0;cursor:pointer;display:flex;flex-direction:column;overflow:hidden;transition:transform .12s,border-color .12s,box-shadow .12s}
.jm-c:hover,.jm-c:focus-visible{border-color:var(--acc);transform:translateY(-2px);box-shadow:0 6px 18px rgba(0,0,0,.12);outline:none}.jm-c.new48{border-left:4px solid var(--acc)}
.jm-th{aspect-ratio:16/9;background:#000 center/cover no-repeat;position:relative}.jm-th:after{content:'\\25B6';position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);color:#fff;font-size:26px;text-shadow:0 1px 8px rgba(0,0,0,.6)}
.jm-b{padding:10px 12px 12px;display:flex;flex-direction:column;gap:5px;flex:1}.jm-m1{display:flex;flex-wrap:wrap;gap:6px;align-items:center;font-size:12px;color:var(--mut)}
.jm-t{font-size:14px;font-weight:600;line-height:1.3;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}.jm-s{font-size:12.5px;color:var(--mut);line-height:1.35;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}
.jm-k{display:inline-block;font-size:11px;font-weight:600;border-radius:980px;padding:1px 8px;background:var(--accsoft);color:var(--acc)}.jm-k.video{background:rgba(215,0,21,.12);color:var(--neg)}.jm-k.xpost{background:rgba(0,0,0,.08);color:var(--txt)}.jm-k.document{background:rgba(10,132,255,.14);color:#0a84ff}
.jm-p{display:inline-block;font-size:11px;border-radius:980px;padding:1px 8px;background:#ececf0;color:#3a3a3c}.jm-p.opinion{background:rgba(255,159,10,.2);color:#a05a00}.jm-p.unconfirmed{background:rgba(215,0,21,.14);color:var(--neg)}.jm-p.official{background:var(--accsoft);color:var(--acc)}.jm-p.committee{background:rgba(10,132,255,.14);color:#0a84ff}
.jm-more{font:inherit;font-size:13px;margin-top:10px;border:1px dashed var(--line);background:none;color:var(--acc);border-radius:10px;padding:6px 14px;cursor:pointer}.jm-more:hover{border-color:var(--acc)}
#jm-m{position:fixed;inset:0;z-index:110}#jm-m[hidden]{display:none}.jm-bg{position:absolute;inset:0;background:rgba(0,0,0,.6)}
.jm-pn{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:min(860px,94vw);max-height:92vh;overflow:auto;background:var(--panel);color:var(--txt);border-radius:18px;padding:20px 22px;border:1px solid var(--line);box-shadow:0 20px 60px rgba(0,0,0,.45)}
.jm-pn h3{margin:8px 36px 8px 0;font-size:20px;line-height:1.25}.jm-x{position:absolute;right:12px;top:10px;border:0;background:none;color:var(--mut);font-size:28px;line-height:1;cursor:pointer}.jm-x:hover{color:var(--txt)}
.jm-fr{position:relative;padding-top:56.25%;margin:12px 0;border-radius:12px;overflow:hidden;background:#000}.jm-fr iframe{position:absolute;inset:0;width:100%;height:100%;border:0}
.jm-q{border-left:4px solid var(--acc);background:var(--accsoft);padding:10px 14px;margin:12px 0;border-radius:8px;white-space:pre-wrap;font-size:14px}
.jm-ts{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0}.jm-ts button{font:inherit;font-size:12px;border:1px solid var(--line);background:var(--panel);color:var(--txt);border-radius:8px;padding:3px 9px;cursor:pointer}.jm-ts button:hover{border-color:var(--acc);color:var(--acc)}
.jm-ft{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-top:14px;border-top:1px solid var(--line);padding-top:12px}.jm-go{display:inline-block;background:var(--acc);color:#fff;border-radius:980px;padding:7px 16px;font-weight:600;font-size:14px}.jm-go:hover{text-decoration:none;opacity:.9}
.jm-nv{font:inherit;font-size:13px;border:1px solid var(--line);background:var(--panel);color:var(--txt);border-radius:980px;padding:6px 14px;cursor:pointer}.jm-nv:hover{border-color:var(--acc)}.jm-ck{color:var(--mut);font-size:12px;margin-left:auto}
@media(max-width:560px){.jm-pn{width:100vw;max-height:100vh;height:100vh;border-radius:0;top:0;left:0;transform:none;padding:16px}.jm-g{grid-template-columns:1fr}}`;document.head.appendChild(s)}
const fresh=it=>{const t=Date.parse(it.d+'T'+(it.tm||'00:00')+':00+08:00');return Date.now()-t<=48*3600e3&&Date.now()>=t};
const ds=it=>/^\d{4}-\d\d-\d\d/.test(it.d)?new Date(it.d+'T00:00:00Z').toLocaleDateString('en-GB',{day:'numeric',month:'short',timeZone:'UTC'}):it.d;
function card(it){const tg=it.tag?`<span class="jm-p ${it.tag==='committee claim'?'committee':esc(it.tag)}">${esc(TAGL[it.tag]||it.tag)}</span>`:'';
 const th=it.yt?`<div class="jm-th" style="background-image:url(https://i.ytimg.com/vi/${esc(it.yt)}/mqdefault.jpg)"></div>`:'';
 return `<button type="button" class="jm-c ${fresh(it)?'new48':''}" data-jm="${esc(it.id)}" aria-label="Open details: ${esc(it.title)}">${th}<div class="jm-b"><div class="jm-m1"><span class="jm-k ${esc(it.type)}">${TL[it.type]||it.type}</span><span>${esc(ds(it))}</span><span>· ${esc(it.outlet)}</span></div><div class="jm-t">${esc(it.title)}</div><div class="jm-s">${esc(it.sum)}</div>${tg}</div></button>`}
function vis(J){return J.items.filter(i=>st.f==='all'||i.type===st.f)}
function body(J){const items=vis(J);st.list=items;let h='';
 J.events.forEach((e,ix)=>{const a=items.filter(i=>i.ev===e.id);if(!a.length)return;const cap=6,all=st.all[e.id],shown=all?a:a.slice(0,cap);
  h+=`<details class="jm-ev" ${ix<4?'open':''}><summary><span class="jm-evt">${esc(e.label)}</span>${e.status==='upcoming'?'<span class="jm-up">upcoming</span>':''}<span class="jm-evb">${esc(e.blurb)} · ${a.length} item${a.length>1?'s':''}</span></summary><div class="jm-g">${shown.map(card).join('')}</div>${a.length>cap&&!all?`<button type="button" class="jm-more" data-more="${esc(e.id)}">Show all ${a.length} items in this group</button>`:''}</details>`});
 return h||'<p class="notes">No items of this type yet.</p>'}
function chips(J){const c={all:J.items.length};J.items.forEach(i=>c[i.type]=(c[i.type]||0)+1);
 return [['all','All']].concat(TYPES).map(t=>`<button type="button" class="jm-chip ${st.f===t[0]?'on':''}" data-f="${t[0]}" aria-pressed="${st.f===t[0]}">${t[1]}<small>${c[t[0]]||0}</small></button>`).join('')}
function draw(){const J=D(),r=document.getElementById('jm-root');if(!J||!r)return;r.querySelector('.jm-chips').innerHTML=chips(J);r.querySelector('.jm-list').innerHTML=body(J)}

window.placeJmDoc=function(show){
  const doc=document.getElementById('jm-doc'), hold=document.getElementById('jm-doc-hold');
  if(!doc)return;
  const v=doc.querySelector('video');
  if(!show){doc.hidden=true;if(v&&!v.paused)v.pause();if(hold&&doc.parentNode!==hold)hold.appendChild(doc);return}
  const root=document.getElementById('jm-root');if(!root){doc.hidden=true;return}
  const grid=root.parentNode;if(grid&&doc.parentNode!==grid)grid.insertBefore(doc,root);
  doc.hidden=false;
};
window.S_jmedia=function(){const J=D();css();if(!J)return '';st.f='all';st.all={};
 const n=t=>J.items.filter(i=>i.type===t).length;
 return `<div class="grid"><div class="card c12" id="jm-root"><h3>Jensen investigation & hearings: media <small>${J.items.length} items · newest first by event · as of ${esc(J.asof)} SGT</small></h3>
 <p class="notes" style="margin:4px 0 0">Videos (${n('video')}), X posts (${n('xpost')}), articles (${n('article')}) and official documents (${n('document')}) on the investigation of Jensen Huang and the House and Senate hearings. Hover a card to highlight it, click to open details in a panel. Times are SGT. <b>Opinion</b> = the speaker's own view; <b>Unconfirmed report</b> = anonymous sourcing; <b>Committee claim</b> = a committee's own characterisation, not independently verified. Video summaries come from captions, not from watching.</p>
 <div class="jm-chips" role="group" aria-label="Filter by type">${chips(J)}</div><div class="jm-list">${body(J)}</div></div></div>`};
function modal(){let m=document.getElementById('jm-m');if(!m){m=document.createElement('div');m.id='jm-m';m.hidden=true;document.body.appendChild(m)}return m}
function close(){const m=document.getElementById('jm-m');if(!m||m.hidden)return;m.hidden=true;m.innerHTML='';document.body.style.overflow='';if(st.prev&&st.prev.focus)try{st.prev.focus()}catch(e){}}
function embed(it,start){return `<div class="jm-fr"><iframe src="https://www.youtube-nocookie.com/embed/${esc(it.yt)}?rel=0${start?'&start='+Math.floor(start)+'&autoplay=1':''}" title="${esc(it.title)}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe></div>`}
const tfmt=s=>{s=Math.floor(s);const h=Math.floor(s/3600),m=Math.floor(s%3600/60),x=s%60;return (h?h+':'+String(m).padStart(2,'0'):m)+':'+String(x).padStart(2,'0')};
function open(id){const J=D();if(!J)return;const it=J.items.find(x=>x.id===id);if(!it)return;st.sel=id;const m=modal();if(m.hidden)st.prev=document.activeElement;
 const i=st.list.findIndex(x=>x.id===id),tg=it.tag?`<span class="jm-p ${it.tag==='committee claim'?'committee':esc(it.tag)}">${esc(TAGL[it.tag]||it.tag)}</span>`:'';
 const ev=J.events.find(e=>e.id===it.ev);
 m.innerHTML=`<div class="jm-bg" data-jx="1"></div><div class="jm-pn" role="dialog" aria-modal="true" aria-label="${esc(it.title)}"><button type="button" class="jm-x" data-jx="1" aria-label="Close">×</button>
 <div class="jm-m1"><span class="jm-k ${esc(it.type)}">${TL[it.type]}</span><span>${esc(it.when)}</span>${tg}</div><h3>${esc(it.title)}</h3>
 <div class="jm-m1" style="margin-bottom:6px"><span>${esc(it.type==='xpost'?it.author+' ('+it.outlet+')':it.outlet)}</span>${ev?`<span>· ${esc(ev.label)}</span>`:''}${it.likes!=null?`<span>· ${it.likes.toLocaleString('en-US')} likes when fetched</span>`:''}</div>
 ${it.yt?`<div id="jm-v">${embed(it)}</div>`:''}
 ${it.ts&&it.ts.length?`<div class="jm-ts" aria-label="Key moments">${it.ts.map(t=>`<button type="button" data-ts="${t[0]}">${tfmt(t[0])} ${esc(t[1])}</button>`).join('')}</div>`:''}
 ${it.type==='xpost'&&it.quote?`<div class="jm-q">${esc(it.quote)}</div>`:''}
 <p style="margin:10px 0">${esc(it.sum)}</p>${it.note?`<p class="notes">${esc(it.note)}</p>`:''}
 <div class="jm-ft"><a class="jm-go" href="${safe(it.url)}" target="_blank" rel="noopener">${OPEN[it.type]||'Open source'} ↗</a><button type="button" class="jm-nv" data-nv="-1" ${i<=0?'disabled':''}>← Previous</button><button type="button" class="jm-nv" data-nv="1" ${i<0||i>=st.list.length-1?'disabled':''}>Next →</button><button type="button" class="jm-nv" data-jx="1">Close</button><span class="jm-ck">${esc(CHK[it.chk]||'')}</span></div></div>`;
 m.hidden=false;document.body.style.overflow='hidden';const x=m.querySelector('.jm-x');if(x)x.focus()}
if(!window.__jmBound){window.__jmBound=1;
 document.addEventListener('click',e=>{const t=e.target;if(!t.closest)return;
  const c=t.closest('[data-jm]');if(c){open(c.dataset.jm);return}
  const f=t.closest('[data-f]');if(f&&f.closest('#jm-root')){st.f=f.dataset.f;draw();return}
  const mo=t.closest('[data-more]');if(mo){st.all[mo.dataset.more]=1;draw();return}
  if(t.closest('#jm-m')){
   if(t.closest('[data-jx]')){close();return}
   const ts=t.closest('[data-ts]');if(ts){const J=D(),it=J&&J.items.find(x=>x.id===st.sel);const v=document.getElementById('jm-v');if(it&&v){v.innerHTML=embed(it,+ts.dataset.ts)}return}
   const nv=t.closest('[data-nv]');if(nv){const i=st.list.findIndex(x=>x.id===st.sel),j=i+(+nv.dataset.nv);if(st.list[j])open(st.list[j].id);return}}
 });
 document.addEventListener('keydown',e=>{const m=document.getElementById('jm-m');if(!m||m.hidden)return;if(e.key==='Escape'){close()}else if(e.key==='ArrowRight'||e.key==='ArrowLeft'){const i=st.list.findIndex(x=>x.id===st.sel),j=i+(e.key==='ArrowRight'?1:-1);if(st.list[j]&&!/IFRAME/.test((document.activeElement||{}).tagName||''))open(st.list[j].id)}});
 addEventListener('hashchange',close)}
})();
