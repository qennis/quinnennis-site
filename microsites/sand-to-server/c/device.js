N({id:'feol',parent:'root',ord:4,title:'Front end: building transistors',short:'Hundreds of cycles of deposit, pattern, etch, implant and clean build tens of billions of transistors in the top ~100 nm of the wafer.',seq:false,glyph:GLYPH.feol,tags:'FEOL front-end process',
fig:()=>S.fig(S.svg('0 0 620 250',`
${[['Deposit','CVD · ALD · PVD · epi','ox'],['Pattern','coat → expose → develop','res'],['Etch','plasma / wet','pd'],['Modify','implant · anneal','nd'],['Clean & measure','wet clean · CMP · metrology','pan']].map(([a,b,c],i)=>{const ang=-Math.PI/2+i*2*Math.PI/5,x=310+170*Math.cos(ang),y=125+95*Math.sin(ang);return S.box(x-75,y-26,150,52,a,c,b)}).join('')}
${S.t(310,120,'repeat','b')}${S.t(310,138,'~600–1,000+ steps','s')}
${S.p('M370 50q70 10 95 45','ar')}${S.p('M470 160q-20 45-75 60','ar')}${S.p('M230 225q-55-10-75-60','ar')}${S.p('M150 95q20-40 85-48','ar')}`),'The front-end loop. Each "layer" of the transistor is one or more turns around it.'),
levels:{
simple:`The front end of line (FEOL) is where the transistors themselves are built, in the top sliver of the silicon wafer. The fab repeats the same basic loop over and over: put down a thin layer of material, print a pattern on it with light, etch away the unprotected parts, change the silicon's properties by firing in atoms, clean, and measure. Each pass adds one feature: the fins or nanosheets, the isolation between transistors, the gate, the source and drain, and the contacts.

Zoom into **The transistor** to understand what's being built, or into any of the tool steps to understand how.`,
grad:`### Modules of a GAA (nanosheet) flow, simplified
To see these modules drawn in cross-section, step through [[gaaflow|the nanosheet walkthrough]].
1. **Superlattice epitaxy:** alternating Si / SiGe layers (e.g. 3 × Si channels at ~5–6 nm each, separated by SiGe at ~8–12 nm).
2. **Active patterning:** fins or stacks defined by SAQP or EUV and etched; shallow-trench isolation (STI) fill, CMP, recess.
3. **Dummy gate:** poly-Si dummy gates patterned at CPP ~45–50 nm. Gate spacers by ALD and anisotropic etch.
4. **Inner spacers:** lateral recess etch of SiGe, dielectric fill, trim. These isolate gate from source/drain.
5. **Source/drain epitaxy:** in-situ doped Si:P (n) and SiGe:B (p), raised and faceted to apply strain and cut resistance.
6. **Replacement metal gate:** remove the dummy poly, selectively etch out SiGe to *release* the sheets, then wrap them in interfacial SiO₂ + HfO₂ + work-function metals (TiN, TiAl-based) + fill.
7. **Contacts (middle of line):** trench silicide (TiSi), contact metal (W, Co, Ru, Mo), gate contacts, and local interconnect.

Then the [[beol|back end]] begins.

### Cycle-time and step counts
A leading-edge logic flow runs ~1,000+ process steps including ~70–100 lithography layers, with metrology after most of them. Fab cycle time is ~2.5–4 months, roughly 1–1.5 days per mask layer.`,
deep:`### Integration is the hard part
Each module is a unit process with its own physics. The difficulty is in their **interactions**:
- **Thermal budget:** high-k/metal gate stacks and S/D dopants limit later anneals. That is why replacement-gate flows put the gate in after the S/D anneal.
- **Selectivity cascades:** every etch must stop on the previous layer's material with sub-nm loss, e.g. SiGe-to-Si selectivity >100:1 for nanosheet release.
- **Topography and loading:** pattern density affects etch rates (microloading), CMP removal (dishing and erosion), and deposition conformality.
- **Variability budgets:** sheet width, gate length, and work-function metal thickness each consume part of a ~10–20 mV threshold-variation budget.

### Process control
Advanced process control (APC) runs feed-forward and feedback loops (run-to-run EWMA controllers) using inline metrology:
- **Scatterometry (OCD):** CD and profile.
- **Ellipsometry:** film thickness.
- **XPS:** composition.
- **CD-SEM:** CD, line-edge roughness, and edge placement.

Thousands of controlled parameters are tracked with statistical process control. A leading fab is as much a data system as a factory. See [[yield|yield]].`},
policy:{
who:`- **Deposition, etch, clean, CMP, implant:** Applied Materials, Lam Research, Tokyo Electron (TEL), KLA (metrology), ASM International (ALD/epi), Screen (wet clean), Kokusai (batch furnaces), Hitachi High-Tech, Axcelis (implant).
- **Manufacturing at the leading edge:** TSMC, Samsung, Intel.`,
choke:`- **Lithography:** ASML.
- **Process control:** KLA holds roughly three-quarters of metrology and inspection (one 2025 analyst estimate).
- **Conductor etch and high-aspect-ratio etch:** Lam and TEL.`,
china:`China was the largest buyer of SME in 2023–25 (~$35–50B per year, 30–40%+ of global sales), driven by mature-node buildout and stockpiling ahead of controls.

Domestic toolmakers are scaling fast:
- **NAURA:** etch, deposition, furnaces, cleans.
- **AMEC:** CCP etch and MOCVD.
- **Piotech:** PECVD and ALD.
- **ACM Research:** cleans.
- **Kingsemi:** coater/developers.
- **Hwatsing:** CMP.

Localization is high for cleans and some etch/deposition, and lowest for lithography, metrology/inspection, and ion implant.`,
controls:`- **US (Oct 2022, Oct 2023, Dec 2024):**
  - license requirements on SME for advanced logic, DRAM, and NAND production in China
  - foreign direct product rules extended to some SME
  - ~140 Chinese toolmakers and fabs added to the Entity List (Dec 2024)
  - "US person" restrictions on servicing
- **Netherlands and Japan:** parallel controls.
- **Affiliates rule:** the Sept 2025 "affiliates rule" extended Entity List restrictions to ≥50%-owned subsidiaries. It was suspended in Nov 2025 and, in Nov 2026, the suspension was extended to Jan 10, 2027.`,
match:`- **Inventory and spares:** SMIC holds ~177 days of inventory against cost of sales, and wafer pre-builds rose 37% in 2025. It disclosed >12 months of spares in 2020. No post-2022 spares figure is public, because spares are partly booked as fixed assets.
- **Who holds the lever:** the binding fast-cycle items are mostly Japanese or European, not US.`}});

N({id:'device',parent:'feol',ord:1,title:'The transistor',short:'What is actually being built: a gate-controlled switch whose physics sets every other constraint.',tags:'MOSFET FinFET GAA nanosheet device physics',
fig:()=>S.fig(S.svg('0 0 640 260',`
${S.r(40,170,560,70,'pd')}${S.t(320,215,'p-type body','b')}
${S.r(60,150,140,30,'nd',6)}${S.t(130,170,'n⁺ source','b')}${S.r(440,150,140,30,'nd',6)}${S.t(510,170,'n⁺ drain','b')}
${S.r(200,140,240,10,'ox')}${S.r(200,90,240,50,'poly',4)}${S.t(320,120,'gate','b')}${S.t(320,135,'(metal over high-k)','s')}
${S.p('M200 162h240','cus')}${S.t(320,190,'inversion channel (electrons)','s')}
${S.p('M130 150V60M510 150V60M320 90V40','k')}${S.t(130,52,'S','b')}${S.t(510,52,'D','b')}${S.t(320,32,'G','b')}`),'Planar n-MOSFET, the conceptual ancestor of today\'s FinFETs and nanosheets.'),
levels:{
simple:`A transistor is an electrical switch with no moving parts. It has a source and a drain (two electrodes) separated by a channel of silicon, with a gate sitting just above the channel, insulated from it by a layer a few atoms thick.

Put a voltage on the gate and its electric field pulls electrons into the channel, turning the switch on. Remove the voltage and the channel empties, turning it off. Modern transistors wrap the gate around the channel on three or four sides so it can shut off the current more firmly at tiny sizes.`,
grad:`### Operation
A MOSFET is a gate-controlled potential barrier. For an n-FET with the gate off, the p-type body presents a barrier of roughly the band offset between source and channel. Electrons enter only by thermionic emission over it. Gate voltage lowers the barrier through capacitive coupling:

$$ ψ_s ≈ (C_{ox}/(C_{ox}+C_{dep})) V_G $$

Above threshold an inversion layer forms with charge $Q_i ≈ C_{ox}(V_G − V_{th})$.

### Current
Long-channel square law (saturation):

$$ I_D = (W/2L) μ C_{ox} (V_G−V_{th})^2 $$

Short channels are velocity-saturated:

$$ I_D ≈ W C_{ox} v_{sat}(V_G−V_{th}) $$ At sub-20 nm, transport is quasi-ballistic, described by the injection velocity at the top of the barrier (Lundstrom's virtual-source model).

### Off-state

$$ I_{off} ∝ 10^{−V_{th}/SS} ,  SS ≥ 60 mV/dec $$

These two equations frame everything. Performance wants high $I_{on}$, which needs high $V_G−V_{th}$. Leakage wants high $V_{th}$. With $V_{DD}$ stuck near 0.7 V, the only way out is better *electrostatics* (SS close to 60, small DIBL) and lower parasitic resistance. That is why the architecture moved from planar to FinFET to GAA.`,
deep:`### Ballistic limit
Near the ballistic limit, current is the injected charge times the thermal injection velocity:

$$ I_D = W Q_i(x_0) v_{inj} ,  v_{inj} ≈ \sqrt{2kT/(π m^*)} · (1−r)/(1+r) $$ $r$ is a backscattering coefficient set by scattering within roughly the first kT-drop region of the channel.

Mobility then matters only through $r$. Strain engineering still pays because it reduces $m^*$ and intervalley scattering. Examples: compressive SiGe S/D stressors for holes; tensile or stress-memorization techniques for electrons.

### Quantum confinement
In a 5 nm-thick nanosheet, subband splitting is significant: $E_n ≈ ħ^2π^2n^2/(2m^*t^2)$. The threshold shifts upward, and the inversion charge centroid moves into the body. This *quantum capacitance* adds ~0.3–0.4 nm to the effective oxide thickness (EOT).

### Parasitics dominate
At N3/N2, contact resistivity (~1–2×10⁻⁹ Ω·cm² targets) and S/D extension resistance set a large share of $R_{on}$. Specific contact resistivity follows field/thermionic-field emission:

$$ ρ_c ∝ exp(2\sqrt{ε_s m^*}·φ_B/(ħ\sqrt{N_D})) $$

Heavy activation (>10^21 cm⁻³ in Si:P via laser anneal) and low-barrier silicides attack it.`},
policy:{who:`Leading-edge logic manufacturers:
- **TSMC:** N3 in volume; N2 GAA in volume since late 2025.
- **Samsung:** SF3 GAA since 2022, with modest volume.
- **Intel:** 18A with RibbonFET + PowerVia, ramping in 2025–26.
- **Rapidus:** 2 nm pilot in Hokkaido, 2025.`,choke:`Leading-edge logic know-how is held by ~3 companies, with TSMC far ahead on yield and volume.`,china:`SMIC N+2 (≈7 nm class FinFET) is in production for the Huawei Kirin 9000S and Ascend 910B/C. N+3, marketed as 5 nm-class, is reported in Kirin 9030-class parts, and TechInsights found it significantly less scaled than TSMC and Samsung 5 nm. Both use DUV multipatterning. No GAA in production.`,controls:`- **US-person and SME controls** key on the device type: "non-planar transistor architecture" (FinFET/GAA) at ≤16/14 nm.
- **Software:** GAAFET-specific ECAD was controlled in Aug 2022.`}});

N({id:'mosfet',parent:'device',title:'MOS electrostatics & I–V',short:'Bands, inversion, threshold, and the 60 mV/decade wall.',tags:'band diagram threshold voltage subthreshold swing Boltzmann tyranny',
fig:()=>S.fig(S.svg('0 0 640 260',`
${S.t(130,22,'Gate off','b')}${S.t(450,22,'Gate on','b')}
${[0,1].map(j=>{const ox=40+j*320,dip=j?60:0;return S.p(`M${ox} 90h55q25 0 40 -40q20 -30 40 -30q20 0 40 30q15 40 45 40h40`.replace(/-40q20 -30 40 -30q20 0 40 30q15 40/,j?'-10q20 -8 40 -8q20 0 40 8q15 10':'-40q20 -30 40 -30q20 0 40 30q15 40'),'cus')+S.p(`M${ox} 160h55q25 0 40 -40q20 -30 40 -30q20 0 40 30q15 40 45 40h40`.replace(/-40q20 -30 40 -30q20 0 40 30q15 40/,j?'-10q20 -8 40 -8q20 0 40 8q15 10':'-40q20 -30 40 -30q20 0 40 30q15 40'),'k')+S.t(ox+30,82,'E_C','s mth')+S.t(ox+30,175,'E_V','s mth')+S.t(ox+20,205,'source','s')+S.t(ox+140,205,'channel','s')+S.t(ox+240,205,'drain','s')+`<circle cx="${ox+25}" cy="83" r="4" fill="var(--blue)"/><circle cx="${ox+40}" cy="83" r="4" fill="var(--blue)"/>`+(j?S.a(ox+50,62,ox+250,62):'')}).join('')}
${S.t(320,240,'Gate voltage lowers the source→channel barrier; current rises ~10× per 60 mV at room temperature (best case)','s')}`),'Conduction-band profile along the channel: the gate modulates a thermionic barrier.'),
levels:{
simple:`Think of electrons in the source as water behind a dam. The gate controls the dam's height. Lower it, and water (current) floods over. Raise it, and only a trickle gets over, but that trickle never quite stops, because some electrons always have enough thermal energy to hop the dam.

Physics sets a hard limit on how sharply the switch can turn off at room temperature: for every 60 millivolts you lower the dam, the current can rise at most tenfold. That single fact is why chip voltages stopped falling around 2005, and why power, not transistor count, is now the main limit.`,
grad:`### Threshold voltage (planar, bulk)

$$ V_{th} = V_{FB} + 2φ_F + \sqrt{2qε_sN_A(2φ_F)}/C_{ox} $$

In undoped FinFET and GAA channels, $V_{th}$ is set mainly by the gate metal's **work function** relative to the channel's band edges, plus quantum confinement. It is not set by doping, which eliminated random dopant fluctuation. Multiple $V_{th}$ flavours are made with different work-function-metal stacks (thickness or dipole engineering, e.g. La₂O₃ or Al₂O₃ dipoles at the HfO₂/SiO₂ interface).

### Subthreshold slope

$$ SS = (dlog_{10}I_D/dV_G)^{−1} = ln10·(kT/q)·m,  m = 1 + C_{dep}/C_{ox} $$ Perfect gate coupling (m→1) gives 60 mV/dec at 300 K. FinFET/GAA reach ~62–70 mV/dec.

### DIBL
The drain field also lowers the barrier (drain-induced barrier lowering), shifting $V_{th}$ by $η V_D$. Good modern devices have η ~30–50 mV/V. DIBL and SS together set the $I_{on}/I_{off}$ achievable at a given $V_{DD}$.

### The power consequence
Energy per switching event is $~CV_{DD}^2$. Since $V_{DD}$ can't fall much below ~0.6–0.7 V for high performance (it must exceed $V_{th}$ by enough for drive current, and $V_{th}$ can't fall without raising $I_{off}$ exponentially), energy per operation now improves mostly through capacitance reduction and architecture.`,
deep:`### Beating 60 mV/dec
Ideas for "steep-slope" devices, none in production:
- **Tunnel FETs:** band-to-band tunneling filters out the thermal tail, but $I_{on}$ is low.
- **Negative-capacitance FETs:** a ferroelectric gives an internal voltage gain, $m<1$. Real gains were mostly transient or hysteretic.
- **Impact-ionization and NEMS switches:** limited by reliability.

Cryogenic CMOS is the "cheat". SS ∝ T until band-tail states saturate it at ~10–20 mV/dec near 4 K.

### Electrostatic scaling length
Solving Poisson's equation in the channel gives a natural length over which the drain's influence decays:

$$ λ = \sqrt{(ε_{si}/(n ε_{ox})) t_{si} t_{ox}} $$ $n$ ≈ 1 for single-gate, 2 for double-gate/FinFET, ~4 for GAA (cylindrical approximation differs).

Short-channel effects scale as $~exp(−L_g/2λ)$. Good behaviour needs $L_g/λ ≳ 5–6$. That is the quantitative reason for wrapping the gate: increasing $n$ shrinks $λ$ at fixed body and oxide thickness. Play with it in the widget below.`},
widget:[(h)=>{const w=S.wid(h,'Transfer curve I_D–V_G (log scale)','A compact model: subthreshold exponential joined smoothly to a velocity-saturated on-state. Adjust SS and DIBL to see what they cost in on/off ratio at V_DD = 0.75 V.');let v;const o=S.out(w);
 const I=(Vg,Vd,p)=>{const vt=p.vt-p.dibl/1000*Vd,n=p.ss/59.6,vth=0.02585;const x=(Vg-vt)/(n*vth);const sp=Math.log(1+Math.exp(x));return 1e-7*Math.pow(sp,1.3)*Math.pow(n*vth,1.3)/Math.pow(0.02585*1.5,1.3)*(1-Math.exp(-Vd/0.05))};
 const d=S.plot(w,{id:'idvg',x:[0,0.9],y:[1e-12,1e-3],logy:1,xl:'Gate voltage V_G (V)',yl:'I_D (A/µm)',legend:1,series:()=>[{pts:S.fn(V=>I(V,0.75,v),0,0.9),label:'V_D = 0.75 V'},{pts:S.fn(V=>I(V,0.05,v),0,0.9),label:'V_D = 0.05 V',dash:1}],marks:()=>[{x:0.75,label:'V_DD'}]});
 v=S.ctl(w,[{k:'ss',label:'Subthreshold swing',min:60,max:110,step:1,value:68,unit:'mV/dec'},{k:'dibl',label:'DIBL',min:0,max:150,step:5,value:40,unit:'mV/V'},{k:'vt',label:'V_th (low drain)',min:0.15,max:0.45,step:0.01,value:0.3,unit:'V'}],x=>{v=x;const r=I(0.75,0.75,x)/I(0,0.75,x);o.innerHTML=`${S.fmt(r)} <small>I_on/I_off at V_DD = 0.75 V · I_off = ${S.fmt(I(0,0.75,x)*1e9)} nA/µm</small>`;d()})}],
policy:{who:`Device R&D is concentrated in foundry R&D (TSMC, Samsung, Intel), consortia (imec in Belgium, Albany NanoTech/NSTC in the US, Leti in France), and universities.`,choke:`TCAD tools (Synopsys Sentaurus, Silvaco) model this physics. They are used in process development everywhere.`,china:`Strong university device research (Peking U., Fudan, IMECAS) on GAA, 2D materials, and negative-capacitance FETs. Publication volume at IEDM/VLSI has grown sharply.`,controls:`- **US:** TCAD software for GAA development is controlled.
- **imec:** collaboration with Chinese entities has been politically scrutinized.`}});

N({id:'archs',parent:'device',title:'Planar → FinFET → GAA → CFET',short:'Wrapping the gate around ever-thinner channels to keep control as length shrinks.',tags:'FinFET nanosheet gate-all-around forksheet CFET RibbonFET MBCFET',
fig:()=>S.fig(S.svg('0 0 680 240',`
${S.t(90,22,'Planar','b')}${S.r(20,150,140,60,'si')}${S.r(50,130,80,20,'hk')}${S.r(50,95,80,35,'poly')}
${S.t(260,22,'FinFET','b')}${S.r(190,170,140,40,'si')}${S.r(245,90,30,80,'si')}${S.p('M235 175V80h50v95','k')}${S.p('M228 175V72h64v103','poly')}${S.r(245,90,30,80,'si')}
${S.t(430,22,'GAA nanosheet','b')}${S.r(360,180,140,30,'si')}${S.r(380,60,100,115,'poly',6)}${[75,110,145].map(y=>S.r(395,y,70,14,'hk',3)+S.r(399,y+3,62,8,'si',2)).join('')}
${S.t(600,22,'CFET','b')}${S.r(530,180,140,30,'si')}${S.r(550,45,100,135,'poly',6)}${[55,80].map(y=>S.r(565,y,70,14,'hk',3)+S.r(569,y+3,62,8,'pd',2)).join('')}${S.r(560,106,80,6,'ox')}${[125,150].map(y=>S.r(565,y,70,14,'hk',3)+S.r(569,y+3,62,8,'nd',2)).join('')}${S.t(600,232,'pFET over nFET','s')}
${S.t(90,232,'~2000s–2011','s')}${S.t(260,232,'22 nm → N3','s')}${S.t(430,232,'N2 / SF3 / 18A','s')}`),'Gate (grey) progressively surrounds the channel (silicon). Cross-sections perpendicular to current flow.'),
levels:{
simple:`To keep control of a very short channel, the gate has to get its "hands" around more of it.
- **Planar:** the gate sat on top.
- **FinFET (from 2011):** the channel became a thin vertical fin, gripped on three sides.
- **Gate-all-around (GAA, mid-2020s):** the channel is a stack of thin horizontal sheets, each fully wrapped by the gate.
- **CFET (next):** stacks the two transistor types, n and p, on top of each other to save space.`,
grad:`### FinFET (Intel 22 nm in 2011; TSMC 16 nm in 2015)
- **Geometry:** fins ~5–7 nm wide at top and ~50 nm tall, with effective width $W_{eff} ≈ 2H_{fin}+W_{fin}$ per fin.
- **Benefits:** strong electrostatics (double/triple gate), undoped channel, and SS ≈ 65 mV/dec.
- **Limitations:**
  - Width is quantized in fins, which limits design flexibility, and fin depopulation reduces drive.
  - Fin width is already near the limit where quantum confinement and roughness scattering hurt.
  - Taller fins increase capacitance.

### GAA nanosheet (Samsung SF3 in 2022; TSMC N2 in 2025; Intel 18A "RibbonFET")
- **Geometry:** 3–4 stacked sheets, each ~5 nm thick and ~15–50 nm wide.
- **Benefits:**
  - Width is continuous (designable per cell).
  - Better electrostatics.
  - More drive per footprint.
- **New process modules:** Si/SiGe superlattice epi, *inner spacers*, channel release (selective SiGe etch), and conformal gate-stack deposition into ~10 nm gaps between sheets.

### Forksheet and CFET
- **Forksheet** (imec): a dielectric wall between n and p sheets allows tighter n-to-p spacing.
- **CFET** stacks nFET and pFET vertically, cutting standard-cell height toward ~4 tracks. Two approaches:
  - *Monolithic*: sequential epitaxy in one stack.
  - *Sequential*: wafer bonding of a second device layer.

  Intel, TSMC, and imec have shown CFET inverters and SRAM. Production is expected ~2030s.`,
deep:`### Electrostatic figure of merit
The natural length λ ([[mosfet|MOS electrostatics]]) shrinks as gates wrap. For a GAA sheet of thickness $t$ and width $w$, the effective $n$ approaches 4 as $w→t$ (nanowire). Wide sheets behave more like double-gate. The design trade is drive (wide sheets) vs control (narrow sheets).

### Inner-spacer physics
Without inner spacers, the gate metal between sheets would directly face the heavily doped S/D. That would add large gate-to-S/D capacitance $C_{gd}$ (Miller-multiplied in switching) and leakage paths. The spacer is a ~5 nm low-k dielectric formed by lateral SiGe recess (isotropic, selective) and conformal fill/trim. Its thickness uniformity across 3–4 sheets directly sets $L_{g,eff}$ variability.

### Channel-release selectivity
Release uses vapor or wet chemistries (e.g. HCl vapor or peracetic/HF mixtures) that etch Si₀.₇Ge₀.₃ ≫ Si. Selectivity depends on Ge fraction and strain and must exceed ~100:1. Residual SiGe or sheet thinning produces $V_{th}$ and $I_{on}$ variation.

### Thermal and self-heating
Nanosheets surrounded by oxides have poor thermal paths, since the thermal conductivity of a 5 nm Si film is ≪ bulk because of phonon boundary scattering. Self-heating raises channel temperature by tens of K in high-duty logic, degrading mobility and accelerating BTI/HCI aging. Backside power complicates heat paths further.

### Beyond silicon
- **2D transition-metal dichalcogenide channels** (MoS₂ n, WSe₂ p): sub-1 nm-thick bodies allow $L_g$ < 10 nm. Open problems: contact resistance, wafer-scale single-crystal growth, and low-temperature integration.`},
widget:(h)=>{const w=S.wid(h,'Scaling length λ by architecture','λ = √(ε_si t_si t_ox /(n ε_ox)). Short-channel effects scale ≈ e^(−L_g/2λ). Pick a gate length and see which architectures keep L_g/λ above ~5.');let v;const o=S.out(w);
 const lam=(n,t,tox)=>Math.sqrt(11.7/(n*3.9)*t*tox);
 const d=S.plot(w,{id:'lam',x:[5,40],y:[1e-4,1],logy:1,xl:'Gate length L_g (nm)',yl:'SCE factor e^(−L_g/2λ)',legend:1,series:()=>[[1,'planar (n=1)'],[2,'FinFET (n=2)'],[3.5,'GAA (n≈3.5)']].map(([n,l])=>({pts:S.fn(L=>Math.exp(-L/(2*lam(n,v.t,v.tox))),5,40),label:l})),marks:()=>[{x:v.L,label:'your L_g'},{y:Math.exp(-2.5),label:'L_g/λ = 5'}]});
 v=S.ctl(w,[{k:'t',label:'Body / sheet thickness t_si',min:3,max:12,step:0.5,value:5,unit:'nm'},{k:'tox',label:'EOT',min:0.5,max:1.5,step:0.05,value:0.9,unit:'nm'},{k:'L',label:'Gate length',min:8,max:30,step:1,value:14,unit:'nm'}],x=>{v=x;o.innerHTML=[[1,'planar'],[2,'FinFET'],[3.5,'GAA']].map(([n,l])=>`${l} L/λ = ${(x.L/lam(n,x.t,x.tox)).toFixed(1)}`).join(' · ').replace(/^/,'<small>')+'</small>';d()})},
policy:{who:`- **GAA in production or ramp:** Samsung SF3/SF2, TSMC N2, Intel 18A.
- **Leading process tools:** Applied Materials (epi, selective etch, Sym3), Lam (Selis, Akara), TEL, ASM (epi, ALD).`,choke:`GAA needs selective-etch, epi, and ALD capabilities concentrated in a handful of US, Dutch, and Japanese toolmakers.`,china:`Chinese fabs remain on FinFET. GAA is in R&D (SMIC, Huawei-linked fabs, academic institutes). Domestic tools for the critical GAA steps (selective SiGe etch, inner-spacer ALD) are early-stage.`,controls:`- **Oct 2023 US controls** explicitly cover SME for GAA:
  - epitaxial SiGe/Si superlattice tools
  - selective isotropic etch tools (3B001.c.1.c and related)
  - ALD of work-function metals (3B001.d)
- **Japan and the Netherlands** added similar items.`}});

N({id:'hkmg',parent:'device',title:'High-k / metal gate stack',short:'Replacing SiO₂ with hafnium oxide so the gate can stay thin without leaking.',tags:'HfO2 EOT work function dipole interfacial layer replacement metal gate',
fig:()=>S.fig(S.svg('0 0 760 230',`
${S.r(40,180,480,40,'si')}${S.t(280,205,'Si channel','b')}
${S.r(40,170,480,10,'ox')}${S.t(530,179,'IL SiO₂ ~0.5–0.7 nm','s','start')}
${S.r(40,150,480,20,'hk')}${S.t(530,164,'HfO₂ ~1.5–2 nm','s','start')}
${S.r(40,135,480,15,'w')}${S.t(530,146,'TiN cap / barrier','s','start')}
${S.r(40,110,480,25,'nit')}${S.t(530,126,'work-function metal(s)','s','start')}
${S.r(40,50,480,60,'poly')}${S.t(280,85,'fill metal (W / Al / Co)','b')}`,520),'A replacement-metal-gate stack. EOT ≈ 0.8–0.9 nm, thinner than the SiO₂ it replaced, without the tunneling leakage.'),
levels:{
simple:`For decades the gate was insulated from the channel by silicon dioxide, basically glass. By about 2005 that glass was only five atoms thick, and electrons were tunneling straight through it, wasting power. The fix (Intel 45 nm, 2007) was to switch to hafnium oxide, a material that holds much more electric charge per volume. It can be physically thicker, which stops tunneling, while acting electrically like a thinner layer. The gate electrode switched from silicon to carefully chosen metals that set the transistor's switching voltage.`,
grad:`### Equivalent oxide thickness

$$ EOT = t_{IL} + t_{HK}·(ε_{SiO2}/ε_{HK}) $$ With ε(HfO₂) ≈ 20–25 vs 3.9 for SiO₂, 2 nm of HfO₂ contributes only ~0.35 nm of EOT.

Gate leakage falls by roughly 10²–10⁴× at equal EOT, because direct tunneling current depends exponentially on *physical* thickness:

$$ J ∝ exp(−2t\sqrt{2m^*φ_B}/ħ) $$

### Integration
- **Gate-last (replacement metal gate):** the stack goes in after the S/D anneal, so the work-function metals never see >~500 °C. TSMC, Intel, and now everyone use it.
- **Interfacial layer:** a thin SiO₂ (chemical oxide) under the HfO₂ preserves channel mobility. Scaling it ("IL scavenging") is a key EOT lever.
- **Work-function metals:**
  - TiN-rich stacks for pFET (WF ~4.8–5.0 eV)
  - TiAl/TiAlC-based stacks for nFET (WF ~4.2–4.4 eV)
  - Multiple thickness combinations give multiple $V_{th}$ levels.
- **Deposition:** atomic layer deposition (ALD) from HfCl₄ + H₂O or Hf amides, followed by post-deposition anneals.

### Reliability
- **PBTI/NBTI:** threshold drift from charge trapping in HfO₂ and at the interface.
- **TDDB:** time-dependent dielectric breakdown.

Both are qualified to ~10 years at use conditions through accelerated stress and extrapolation.`,
deep:`### Why HfO₂ and not something better
High-k materials trade permittivity for band offset. Empirically the bandgap falls roughly as ε rises. Robertson's analysis needs conduction-band offsets >1 eV to Si to suppress Schottky emission. HfO₂ (Eg ≈ 5.7 eV, ΔEc ≈ 1.4 eV, ε ≈ 20–25) is the compromise. TiO₂ (ε ~80) has too small an offset. HfO₂ is also stable against silicide formation in contact with Si, unlike many alternatives.

### Fermi-level pinning and dipoles
Early poly-Si on HfO₂ suffered *Fermi-level pinning* from oxygen vacancies and Hf–Si bonds. Metal gates fix that, but effective work function still depends on interface dipoles. Dipole engineering uses La₂O₃ (n-shift) or Al₂O₃ (p-shift) at the IL/HfO₂ interface. It sets $V_{th}$ without adding metal thickness. That matters in GAA, because the inter-sheet gap (~8–10 nm) limits total stack thickness.

### Ferroelectric HfO₂
Doped HfO₂ (Si, Zr, La) can crystallize in a polar orthorhombic phase (Pca2₁), making it ferroelectric (discovered in 2011). That enables FeFET and FeRAM memories with CMOS-compatible materials. It is also the basis of the negative-capacitance-transistor idea.`},
policy:{who:`- **ALD tools:** ASM International, TEL, Applied Materials, Lam, Kokusai.
- **Hf precursors:** Merck/EMD, Air Liquide, SK Trichem, Adeka, UP Chemical.`,choke:`Advanced ALD of work-function metals is concentrated in ASM, AMAT, and TEL.`,china:`- **ALD:** NAURA and Piotech make ALD tools.
- **Precursors:** domestic precursor makers (e.g. Nata, Yoke) are growing.
- **Hafnium:** China is a minor hafnium producer. Hafnium comes mainly from zirconium refining in the US and France.`,controls:`- **US:** ALD of work-function metals for GAA (3B001.d.12-type entries, Oct 2023).
- **Netherlands:** controls on some ASM ALD tools.`}});
