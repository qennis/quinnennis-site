/* ---------- core registry + helpers (content files use these) ---------- */
window.NODES={};window.ORDER=[];
function N(o){NODES[o.id]=o;ORDER.push(o.id)}
const NS='http://www.w3.org/2000/svg';
const S={};
S.svg=(vb,inner,mw)=>`<svg class="d" viewBox="${vb}" ${mw?`style="--mw:${mw}px"`:''} role="img"><defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="currentColor"/></marker></defs>${inner}</svg>`;
S.fig=(svg,cap)=>`<figure><div class="fx">${svg}</div>${cap?`<figcaption>${cap}</figcaption>`:''}</figure>`;
S.t=(x,y,s,cls='',anchor='middle')=>`<text x="${x}" y="${y}" text-anchor="${anchor}" class="${cls}">${s}</text>`;
S.r=(x,y,w,h,cls='k',rx=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" class="${cls}"/>`;
S.a=(x1,y1,x2,y2,cls='ar')=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="${cls}"/>`;
S.p=(d,cls='k')=>`<path d="${d}" class="${cls}"/>`;
S.box=(x,y,w,h,lab,cls='pan',sub)=>S.r(x,y,w,h,cls,8)+S.r(x,y,w,h,'k',8)+S.t(x+w/2,y+h/2+(sub?-3:5),lab,'b')+(sub?S.t(x+w/2,y+h/2+15,sub,'s'):'');
/* math + markdown */
function brace(s,i){let d=0;for(let j=i;j<s.length;j++){if(s[j]==='{')d++;else if(s[j]==='}'){d--;if(!d)return j}}return s.length-1}

const GK={'α':'alpha','β':'beta','γ':'gamma','δ':'delta','ε':'varepsilon','ζ':'zeta','η':'eta','θ':'theta','κ':'kappa','λ':'lambda','μ':'mu','ν':'nu','ξ':'xi','π':'pi','ρ':'rho','σ':'sigma','τ':'tau','φ':'phi','χ':'chi','ψ':'psi','ω':'omega','Γ':'Gamma','Δ':'Delta','Θ':'Theta','Λ':'Lambda','Σ':'Sigma','Φ':'Phi','Ψ':'Psi','Ω':'Omega','ϵ':'epsilon','ϕ':'varphi'};
const SY={'≤':'\\le ','≥':'\\ge ','≈':'\\approx ','∼':'\\sim ','~':'\\sim ','∝':'\\propto ','×':'\\times ','·':'\\cdot ','−':'-','–':'-','⇒':'\\Rightarrow ','→':'\\to ','←':'\\leftarrow ','↔':'\\leftrightarrow ','∞':'\\infty ','∂':'\\partial ','∇':'\\nabla ','∫':'\\int ','∑':'\\sum ','±':'\\pm ','≠':'\\ne ','≪':'\\ll ','≫':'\\gg ','√':'\\sqrt ','°':'^\\circ ','‖':'\\|','ℏ':'\\hbar ','Å':'\\text{Å}','²':'^2','³':'^3','⁻':'^-','¹':'^1','₀':'_0','₁':'_1','₂':'_2','µ':'\\mu '};
const FN=new Set(['sin','cos','tan','exp','log','ln','max','min','det','lim','sinh','cosh','tanh','arg','Pr']);
function totex(s){
 const keep=[]; s=s.replace(/\\(text|mathrm|operatorname|textbf|textrm|textit|mbox|mathbf|mathit|mathsf|mathtt|begin|end)\s*\{([^{}]*)\}/g,(m)=>{keep.push(m);return '\u0001'+(keep.length-1)+'\u0001'});
 s=s.replace(/\x0c/g,"\\f").replace(/\x08/g,'\\b').replace(/(^|[^\\A-Za-z])sqrt(?=[{ ])/g,'$1\\sqrt');
 s=s.replace(/(^|[^\\A-Za-z_^])([A-Za-z]{2,})/g,(m,a,w)=>a+(FN.has(w)?'\\'+w+' ':'\\mathrm{'+w+'}'));
 s=s.replace(/[Ͱ-Ͽ]/g,c=>GK[c]?'\\'+GK[c]+' ':c);
 s=s.replace(/[≤≥≈∼~∝×·−–⇒→←↔∞∂∇∫∑±≠≪≫√°‖ℏÅ²³⁻¹₀₁₂µ]/g,c=>SY[c]);
 s=s.replace(/\\mathrm\{(\\[a-z]+)\}/g,'$1'); return s.replace(/\u0001(\d+)\u0001/g,(_,i)=>keep[i]);}
function mth(s,disp){if(window.katex){try{return katex.renderToString(totex(s),{throwOnError:true,displayMode:!!disp,strict:'ignore',output:'htmlAndMathml'})}catch(e){(window.__texErr=window.__texErr||[]).push(s+' :: '+e.message)}}return mth0(s)}
function mth0(s){
 let o='';for(let i=0;i<s.length;){if(s.startsWith('\\sqrt{',i)){const j=brace(s,i+5);o+='√<span style="text-decoration:overline">'+s.slice(i+6,j)+'</span>';i=j+1}else{o+=s[i];i++}}s=o;
 s=s.replace(/\\sqrt ?([A-Za-z0-9α-ωΑ-Ω]+)/g,'√$1').replace(/\\bar ?([A-Za-z])/g,'$1̄').replace(/\\([a-z]+)/g,'$1');
 s=s.replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/&lt;span style="text-decoration:overline"&gt;/g,'<span style="text-decoration:overline">').replace(/&lt;\/span&gt;/g,'</span>');
 for(let k=0;k<3;k++)s=s.replace(/_\{([^{}]*)\}/g,'<sub>$1</sub>').replace(/\^\{([^{}]*)\}/g,'<sup>$1</sup>');
 s=s.replace(/_([A-Za-z0-9.]+)/g,'<sub>$1</sub>').replace(/\^([A-Za-z0-9.−-]+)/g,'<sup>$1</sup>');return s}
function inl(s){const keep=[];
 s=s.replace(/\$([^$]+)\$/g,(_,m)=>{keep.push(`<span class="m">${mth(m)}</span>`);return`\u0000${keep.length-1}\u0000`});
 s=s.replace(/(\d)\^([−-]?\d+)/g,'$1<sup>$2</sup>');
 s=s.replace(/\[\[([a-z0-9-]+)\|([^\]]+)\]\]/g,'<button class="ilink" data-go="$1">$2</button>');
 s=s.replace(/\*\*([^*]+)\*\*/g,'<strong>$1</strong>').replace(/(^|[^*])\*([^*\s][^*]*)\*/g,'$1<em>$2</em>');
 return s.replace(/\u0000(\d+)\u0000/g,(_,i)=>keep[i])}
function tbl(rows){rows=rows.filter(r=>!/^\|\s*-/.test(r)).map(r=>r.trim().replace(/^\||\|$/g,'').split('|').map(c=>c.trim()));
 return`<div class="scroll"><table><thead><tr>${rows[0].map(c=>`<th>${inl(c)}</th>`).join('')}</tr></thead><tbody>${rows.slice(1).map(r=>`<tr>${r.map(c=>`<td>${inl(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`}
function eqb(l){const m=l.match(/^\$\$([\s\S]*?)\$\$\s*([\s\S]*)$/);return m?`<div class="eq">${mth(m[1].trim(),1)}${m[2]?`<small>${inl(m[2])}</small>`:''}</div>`:`<p>${inl(l)}</p>`}
function md(src){if(!src)return'';if(typeof src==='function')src=src();
 const L=src.replace(/\r/g,'').trim().split('\n');let out='',para=[],i=0;
 const flush=()=>{if(para.length){out+=`<p>${inl(para.join(' '))}</p>`;para=[]}};
 while(i<L.length){const l=L[i];
  if(!l.trim()){flush();i++;continue}
  if(/^#{3,4} /.test(l)){flush();const h=l.startsWith('####')?'h4':'h3';out+=`<${h}>${inl(l.replace(/^#+ /,''))}</${h}>`;i++;continue}
  if(l.startsWith('$$')){flush();out+=eqb(l);i++;continue}
  if(l.startsWith('|')){flush();const r=[];while(i<L.length&&L[i].startsWith('|'))r.push(L[i++]);out+=tbl(r);continue}
  if(l.startsWith('> ')){flush();const r=[];while(i<L.length&&L[i].startsWith('> '))r.push(L[i++].slice(2));out+=`<div class="note">${inl(r.join(' '))}</div>`;continue}
  if(l.startsWith('<')){flush();const r=[];while(i<L.length&&L[i].trim())r.push(L[i++]);out+=r.join('\n');continue}
  if(/^(- |\d+\. )/.test(l)){flush();const ol=/^\d/.test(l);const items=[];
   while(i<L.length&&(/^(- |\d+\. )/.test(L[i])||/^  \S/.test(L[i]))){const x=L[i];
    if(/^(- |\d+\. )/.test(x))items.push({t:[x.replace(/^(- |\d+\. )/,'')],sub:[],tab:[]});
    else if(/^  - /.test(x)){const it=items[items.length-1];it.sub.push([x.slice(4)])}
    else if(/^  \|/.test(x)){items[items.length-1].tab.push(x.trim())}
    else{const it=items[items.length-1];if(it.sub.length)it.sub[it.sub.length-1].push(x.trim());else it.t.push(x.trim())}
    i++}
   out+=`<${ol?'ol':'ul'}>${items.map(it=>`<li>${inl(it.t.join(' '))}${it.tab.length?tbl(it.tab):''}${it.sub.length?`<ul>${it.sub.map(s=>`<li>${inl(s.join(' '))}</li>`).join('')}</ul>`:''}</li>`).join('')}</${ol?'ol':'ul'}>`;continue}
  para.push(l.trim());i++}
 flush();return out}
/* widgets: sliders + responsive plots */
S.wid=(host,title,desc)=>{const w=document.createElement('div');w.className='wid';w.innerHTML=`<h5>${title}</h5>${desc?`<p>${desc}</p>`:''}`;host.appendChild(w);return w};
S.ctl=(w,defs,cb)=>{const box=document.createElement('div');box.className='ctl';w.appendChild(box);const v={};
 defs.forEach(d=>{const l=document.createElement('label');const id='r'+Math.random().toString(36).slice(2,8);
  l.innerHTML=`<span>${d.label}<output id="${id}o"></output></span><input id="${id}" type="range" min="${d.min}" max="${d.max}" step="${d.step||'any'}" value="${d.value}">`;box.appendChild(l);
  const inp=l.querySelector('input'),o=l.querySelector('output');
  const upd=()=>{v[d.k]=+inp.value;o.textContent=(d.fmt?d.fmt(+inp.value):(+inp.value))+(d.unit?' '+d.unit:'')};
  inp.addEventListener('input',()=>{upd();cb(v)});upd()});
 setTimeout(()=>cb(v),0);return v};
S.out=(w)=>{const d=document.createElement('div');d.className='res';w.appendChild(d);return d};
S.nice=(a,b,n=5)=>{const r=b-a,st0=Math.pow(10,Math.floor(Math.log10(r/n)));const st=[1,2,5,10].map(k=>k*st0).find(s=>r/s<=n+1)||st0*10;const out=[];for(let x=Math.ceil(a/st)*st;x<=b+st*1e-9;x+=st)out.push(+x.toPrecision(12));return out};
S.fmt=x=>{const a=Math.abs(x);if(a===0)return'0';if(a>=1e4||a<1e-3)return x.toExponential(0).replace('e+','e');return+x.toPrecision(3)+''};
S.plot=(w,cfg)=>{const host=document.createElement('div');host.className='fig';host.style.minHeight=(cfg.h||300)+'px';w.appendChild(host);
 const svg=document.createElementNS(NS,'svg');host.appendChild(svg);let lg;
 if(cfg.legend){lg=document.createElement('div');lg.className='leg';w.appendChild(lg)}
 const draw=()=>{const W=host.clientWidth,H=host.clientHeight;if(!W)return;const nar=W<520;
  const m={l:nar?44:58,r:14,t:12,b:nar?40:46},iw=W-m.l-m.r,ih=H-m.t-m.b;
  const X=typeof cfg.x==='function'?cfg.x():cfg.x,Y=typeof cfg.y==='function'?cfg.y():cfg.y;
  const lx=v=>cfg.logx?Math.log10(v):v,ly=v=>cfg.logy?Math.log10(v):v;
  const sx=v=>m.l+(lx(v)-lx(X[0]))/(lx(X[1])-lx(X[0]))*iw,sy=v=>m.t+ih-(ly(v)-ly(Y[0]))/(ly(Y[1])-ly(Y[0]))*ih;
  const tk=(r,log)=>{if(!log)return S.nice(r[0],r[1],nar?4:6);const a=Math.ceil(Math.log10(r[0])),n=Math.floor(Math.log10(r[1]))-a+1,st=Math.ceil(n/(nar?5:8));return Array.from({length:n},(_,i)=>i).filter(i=>i%st===0).map(i=>Math.pow(10,a+i))};
  let h='';tk(X,cfg.logx).forEach(t=>{const x=sx(t);h+=`<line class="gr" x1="${x}" x2="${x}" y1="${m.t}" y2="${m.t+ih}"/><text class="tk" x="${x}" y="${m.t+ih+16}" text-anchor="middle">${(cfg.fx||S.fmt)(t)}</text>`});
  tk(Y,cfg.logy).forEach(t=>{const y=sy(t);h+=`<line class="gr" x1="${m.l}" x2="${m.l+iw}" y1="${y}" y2="${y}"/><text class="tk" x="${m.l-6}" y="${y+4}" text-anchor="end">${(cfg.fy||S.fmt)(t)}</text>`});
  h+=`<line class="ax" x1="${m.l}" x2="${m.l+iw}" y1="${m.t+ih}" y2="${m.t+ih}"/><line class="ax" x1="${m.l}" x2="${m.l}" y1="${m.t}" y2="${m.t+ih}"/>`;
  h+=`<text class="al" x="${m.l+iw/2}" y="${H-6}" text-anchor="middle">${cfg.xl||''}</text><text class="al" transform="translate(13 ${m.t+ih/2}) rotate(-90)" text-anchor="middle">${cfg.yl||''}</text>`;
  h+=`<clipPath id="cp${cfg.id||'x'}"><rect x="${m.l}" y="${m.t}" width="${iw}" height="${ih}"/></clipPath><g clip-path="url(#cp${cfg.id||'x'})">`;
  const ser=cfg.series();(cfg.marks?cfg.marks():[]).forEach(k=>{if(k.x!=null){const x=sx(k.x);h+=`<line x1="${x}" x2="${x}" y1="${m.t}" y2="${m.t+ih}" class="${k.c||'c5'}" stroke-dasharray="5 4" stroke-width="1.5"/><text class="tk" x="${x+5}" y="${m.t+14}">${k.label||''}</text>`}
   if(k.y!=null){const y=sy(k.y);h+=`<line x1="${m.l}" x2="${m.l+iw}" y1="${y}" y2="${y}" class="${k.c||'c5'}" stroke-dasharray="5 4" stroke-width="1.5"/><text class="tk" x="${m.l+6}" y="${y-5}">${k.label||''}</text>`}
   if(k.pt){h+=`<circle cx="${sx(k.pt[0])}" cy="${sy(k.pt[1])}" r="5" fill="var(--cu)"/>`}});
  ser.forEach((s,i)=>{const pts=s.pts.filter(p=>isFinite(p[1])&&(!cfg.logy||p[1]>0));if(!pts.length)return;
   h+=`<polyline fill="none" stroke-width="${s.w||2.4}" class="${s.c||'c'+(i+1)}" ${s.dash?'stroke-dasharray="6 5"':''} points="${pts.map(p=>sx(p[0]).toFixed(1)+','+Math.max(-9999,Math.min(9999,sy(p[1]))).toFixed(1)).join(' ')}"/>`});
  h+='</g>';svg.innerHTML=h;
  if(lg)lg.innerHTML=ser.filter(s=>s.label).map((s,i)=>`<span><i class="${(s.c||'c'+(i+1)).replace('c','b')}"></i>${s.label}</span>`).join('')};
 const ro=new ResizeObserver(draw);ro.observe(host);return draw};
S.fn=(f,a,b,n=200,log)=>Array.from({length:n+1},(_,i)=>{const x=log?Math.pow(10,Math.log10(a)+(Math.log10(b)-Math.log10(a))*i/n):a+(b-a)*i/n;return[x,f(x)]});
