(function(){
const STEPS=[
['Superlattice epitaxy','Alternating Si (channel) and SiGe (sacrificial) layers are grown epitaxially on the Si wafer. Fins are then patterned and isolated with STI (perpendicular to this view).'],
['Dummy gate + spacers','A sacrificial poly-Si gate with a nitride hardmask is patterned at the contacted-gate pitch. Conformal ALD nitride, etched back anisotropically, leaves gate spacers.'],
['Source/drain recess','An anisotropic etch removes the superlattice outside the gate and spacers, down into the substrate. That exposes the ends of the sheets.'],
['Inner spacers','A selective lateral etch recesses only the SiGe layers by a few nm. Dielectric is deposited conformally and trimmed, leaving inner spacers that isolate the future gate from the source/drain.'],
['Source/drain epitaxy','In-situ doped epitaxy (Si:P for nFET, SiGe:B for pFET) grows from the exposed sheet ends and substrate, merging into raised, faceted source/drain regions that also strain the channel.'],
['ILD fill + CMP','Interlayer oxide fills the gaps. CMP planarizes down to the dummy gate, removing its hardmask.'],
['Dummy gate removal','The poly-Si dummy gate is etched out selectively, opening a trench between the spacers.'],
['Channel release','A highly selective isotropic etch removes the SiGe layers inside the gate trench, leaving the Si nanosheets suspended between the source and drain.'],
['High-k / metal gate','ALD wraps every sheet in an interfacial SiO₂ + HfO₂ layer, then work-function metals. A fill metal completes the gate all around each sheet.'],
['Contacts (MOL)','Trench contacts are etched through the ILD to the S/D epi. A silicide forms at the interface and metal (W/Co/Mo) fills the trench. Gate contacts and the first wiring levels follow.']];
const draw=(k)=>{let s='';
 const L=[['si',216,14,'SiGe'],['nd2',204,12],['si',190,14],['nd2',178,12],['si',164,14],['nd2',152,12]];
 s+=S.r(40,230,560,50,'pd');
 const sheets=[204,178,152];const sge=[216,190,164];
 const gx0=262,gx1=338,sp0=250,sp1=350;
 // superlattice extent
 const full=k<2;const x0=full?40:sp0,x1=full?600:sp1;
 sge.forEach(y=>{ if(k<7){ if(k>=3){s+=S.r(gx0,y,gx1-gx0,14,'w')+S.r(sp0,y,gx0-sp0,14,'nit')+S.r(gx1,y,sp1-gx1,14,'nit')}else s+=S.r(x0,y,x1-x0,14,'w')} else if(k>=7){s+=S.r(sp0,y,gx0-sp0,14,'nit')+S.r(gx1,y,sp1-gx1,14,'nit')}});
 sheets.forEach(y=>{s+=S.r(x0,y,x1-x0,12,'si')});
 if(k>=1&&k<6)s+=S.r(gx0,40,gx1-gx0,12,'nit');
 if(k>=1){s+=S.r(sp0,52,gx0-sp0,100,'nit')+S.r(gx1,52,sp1-gx1,100,'nit')}
 if(k>=1&&k<6)s+=S.r(gx0,52,gx1-gx0,100,'poly');
 if(k===6||k===7){}
 if(k>=5){s+=S.r(40,52,sp0-40,98,'ox')+S.r(sp1,52,600-sp1,98,'ox')}
 if(k>=4){s+=S.p(`M40 230V150L60 130H${sp0}V230Z`,'nd')+S.p(`M600 230V150L580 130H${sp1}V230Z`,'nd')}
 if(k>=8){s+=`<rect x="${gx0}" y="52" width="${gx1-gx0}" height="178" fill="var(--teal)" opacity=".55"/>`;sheets.forEach(y=>{s+=S.r(gx0-2,y-3,gx1-gx0+4,18,'hk',3)+S.r(gx0,y,gx1-gx0,12,'si')});s+=S.r(gx0,52,gx1-gx0,4,'hk')}
 if(k>=9){[[110,190],[410,490]].forEach(([a,b])=>{s+=S.r(a,52,b-a,82,'metal')+S.r(a-4,130,b-a+8,6,'w')})}
 // labels
 const lab=[];
 if(k===0)lab.push([320,30,'Si / SiGe superlattice on Si substrate']);
 if(k>=1&&k<6)lab.push([300,32,'dummy poly gate + spacers']);
 if(k>=4)lab.push([145,100,k>=9?'':'S/D epi']);
 if(k>=8)lab.push([300,32,'metal gate wraps all 3 sheets']);
 if(k===7)lab.push([300,32,'sheets suspended (SiGe removed)']);
 if(k>=9)lab.push([150,46,'contact'],[450,46,'contact']);
 s+=lab.map(([x,y,t])=>t?S.t(x,y,t,'s'):'').join('');
 s+=S.t(320,272,'p-type Si substrate','s');
 return S.svg('0 0 640 290',s.replace(/class="nd2"/g,'class="si"'),520)};
N({id:'gaaflow',parent:'feol',ord:1.5,title:'Walkthrough: building a nanosheet transistor',short:'Ten key steps of a gate-all-around flow, in cross-section, step by step.',tags:'GAA process flow nanosheet integration walkthrough',
levels:{
simple:`Use the stepper below to watch a gate-all-around transistor being built, viewed as if sliced along the direction current flows. The trick is that the fab first builds a "placeholder" gate out of silicon, builds everything around it, and only then swaps it out for the real metal gate, which wraps all the way around three thin silicon sheets.`,
grad:`The stepper shows the critical modules of a nanosheet (GAA) flow in a cross-section cut along the channel, i.e. along the current path. Each step is itself dozens of process steps (cleans, metrology, litho, etch). For the unit-process physics of each, follow the links: [[epi|epitaxy]], [[ald|ALD]], [[etch|etch]], [[hkmg|gate stack]], [[mol|contacts]].

Two design choices define the flow:
- **Replacement metal gate:** the gate goes in last, so the work-function metals never see the high-temperature S/D anneal.
- **Sacrificial SiGe:** it is etched out to free the channel sheets so the gate can wrap them.

Everything hangs on the selectivity of Si vs SiGe etches and the conformality of ALD into gaps ~10 nm tall.`,
deep:`### Where yield is lost
- **Superlattice:** Ge interdiffusion during later thermal steps blurs the Si/SiGe interfaces and degrades release selectivity.
- **Inner spacers:** non-uniform lateral recess between top and bottom sheets (loading and depth-dependent etch) gives sheet-to-sheet $L_{g,eff}$ variation.
- **S/D epi:** merge voids, faceting variation, and dopant out-diffusion into the channel (short-channel penalty).
- **Release:** residual SiGe stringers, sheet thinning, and stiction (sheets sticking together on drying), handled with special drying approaches.
- **RMG:** pinch-off of the work-function metal between sheets. N and P need different metals in a ~10 nm gap, so the "n/p patterning" step inside a GAA gate is one of the hardest integration problems.
- **Bottom parasitic channel:** the substrate under the stack also sees the gate. It is suppressed by a bottom dielectric isolation layer or heavy punch-through-stopper doping.

### Forksheet and CFET variants
- **Forksheet:** adds a dielectric wall (formed after fin patterning) between n and p stacks.
- **CFET:** stacks distinct n and p superlattices, needing middle dielectric isolation, separate S/D epi for top and bottom (sequential masking), and split gates. Thermal budget after the bottom device is the binding constraint.`},
widget:(h)=>{const w=S.wid(h,'Step through the flow','Cross-section along the channel. Colours: lavender Si · grey SiGe/poly · green nitride · blue n⁺ epi · pale blue oxide · pink high-k · teal metal gate · copper contacts.');
 const fig=document.createElement('div');fig.className='fx';fig.style.cssText='border:1px solid var(--line);border-radius:12px;padding:8px;overflow-x:auto';w.appendChild(fig);
 const cap=document.createElement('div');cap.style.cssText='margin:10px 0 6px';w.appendChild(cap);
 const nav=document.createElement('div');nav.className='more2';nav.style.marginTop='6px';nav.innerHTML='<button type="button" data-d="-1">← Previous</button><button type="button" data-d="1">Next →</button>';w.appendChild(nav);
 let k=0;const show=()=>{fig.innerHTML=draw(k);cap.innerHTML=`<b>Step ${k+1} of ${STEPS.length}: ${STEPS[k][0]}.</b> ${STEPS[k][1]}`};
 nav.addEventListener('click',e=>{const b=e.target.closest('[data-d]');if(!b)return;e.stopPropagation();k=Math.max(0,Math.min(STEPS.length-1,k+ +b.dataset.d));show()});show()},
policy:{who:`Integration know-how: TSMC, Samsung, Intel, Rapidus (with IBM). Critical tools: Applied and ASM (epi), Lam and Applied (selective etch), ASM/TEL/Applied (ALD), Lam/TEL (dielectric etch).`,choke:`The GAA-specific steps (superlattice epi, inner spacer, release, WFM ALD) are each covered by a handful of US, Dutch, and Japanese tool lines.`,china:`No GAA in production. SMIC's FinFET flows share the RMG and contact modules but not the superlattice, inner-spacer, or release steps.`,controls:`- **US (Oct 2023):** controls specifically target the GAA-unique steps: epitaxial SiGe superlattices, selective isotropic etch (release), ALD of WFMs, and related metrology.
- **Allies:** parallel Dutch and Japanese entries exist.`}});
})();
