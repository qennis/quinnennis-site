N({id:'beol',parent:'root',ord:5,title:'Back end: wiring',short:'Fifteen-plus layers of copper wiring, from 20 nm-pitch local lines to thick global power straps.',glyph:GLYPH.beol,tags:'BEOL interconnect copper damascene metal stack',
fig:()=>S.fig(S.svg('0 0 820 330',`
${S.r(40,290,520,30,'si')}${S.t(300,310,'transistors (FEOL) + contacts (MOL)','b')}
${[[270,6,8,'M0–M2 · ~20–28 nm pitch'],[240,8,10,'M3–M7 · ~40–80 nm'],[205,14,16,'M8–M12 · ~80–160 nm'],[160,22,30,'global M13+ · µm-scale power/clock'],[110,30,40,'top metal + bumps/pads']].map(([y,h,step,l],i)=>{let s=S.r(40,y-h-4,520,h+8,'lk');for(let x=48;x<540;x+=step*(i+1)*1.1)s+=S.r(x,y-h,step*(i+1)*0.5,h,'metal');return s+S.t(570,y-h/2+4,l,'s','start')}).join('')}`,600),'A schematic BEOL stack: wires get thicker and sparser going up, like a road network from alleys to freeways.'),
levels:{
simple:`Transistors are useless until they're connected. Above the transistor layer, the fab builds a skyscraper of wiring: 15 to 20 layers of copper "streets" separated by insulating glass and linked by tiny vertical "elevators" called vias. The bottom layers are dense local streets thinner than a virus. The top layers are thick highways carrying power and clock signals across the chip. In a big chip the total wire length runs to tens of kilometres, and the wiring now limits speed and power as much as the transistors do.`,
grad:`### Structure
- **MOL (middle of line):** contacts to S/D and gate (W, Co, Ru, Mo) and local interconnect.
- **BEOL:** Cu dual-damascene levels, M1 upward. Tight-pitch lower metals (~20–28 nm pitch at N3/N2), with multipatterning or EUV. Intermediate and semi-global levels, then thick global levels for power and clock, and redistribution/pad layers. Plus metal-insulator-metal capacitors (MIM, for decoupling) and inductors on top.

### Why Cu and damascene
Cu replaced Al in 1997 (IBM) for ~40% lower resistivity and better electromigration. Cu can't be plasma-etched easily, because its chlorides are nonvolatile at reasonable temperatures. So it is *inlaid*:
1. Etch trenches and vias in dielectric.
2. Line them with a barrier (TaN) and liner (Ta/Co/Ru).
3. Electroplate Cu.
4. CMP the overburden back to the dielectric.

### The interconnect crisis
Resistance per length rises steeply as wires shrink:
- the cross-section falls quadratically,
- resistivity rises from surface and grain-boundary scattering,
- the barrier takes a growing share of the area.

Capacitance per length stays roughly constant. RC delay per unit length therefore explodes at tight pitch. Responses include:
- low-k and air-gap dielectrics,
- thinner or no barriers,
- alternative metals (Ru, Mo) and subtractive etch,
- [[bspdn|backside power delivery]],
- design rules that keep long wires on upper levels.`,
deep:`### Scaling the wire
For a wire of width $w$, height $h$ (AR = h/w), spacing $s$, dielectric constant $k$:

$$ R' = ρ_{eff}(w)/(w_{Cu}h_{Cu}) ,  C' ≈ ε_0k[2h/s + 2w/t_{ILD}] + fringe ,  τ = R'C'L^2/2 $$

At constant AR, $R'$ ∝ 1/w² × ρ(w), while $C'$ is roughly scale-invariant. Halving the pitch therefore increases $R'C'$ per length by ~4× from geometry alone, and by ~6–8× including size effects. That is why local-wire delay now exceeds gate delay for nontrivial lengths. It is also why designs are partitioned to keep nets short.

### Energy per bit moved
Wire energy is $½C'LV^2$ per transition. At ~0.2 fF/µm and 0.75 V, moving one bit 1 mm costs ~50 fJ. Across billions of nets at GHz rates, interconnect is ~50%+ of dynamic power in many designs. This energy framing connects directly to architecture: see [[arch|data movement]].`},
policy:{who:`Process tools: Lam (Cu ECD, W fill), Applied (PVD barrier/seed, low-k CVD, CMP, selective deposition), TEL (dielectric etch). Materials: plating chemistries from MacDermid Enthone and DuPont, targets from JX and Honeywell, low-k precursors from Merck and Air Liquide.`,choke:`Integrated barrier/seed PVD and Cu ECD at the leading edge.`,china:`Domestic Cu plating (ACM) and PVD (NAURA) cover mature and some advanced BEOL. Leading-edge low-k and new-metal integration lags.`,controls:`US Oct 2023: deposition and integrated metallization tools for interconnects at advanced nodes (e.g. cobalt/ruthenium deposition, void-free fill).`}});

N({id:'damascene',parent:'beol',title:'Dual damascene & electroplating',short:'Etch the trench and via, line it, plate copper bottom-up, polish it flat.',tags:'dual damascene electroplating superfill barrier seed Cu',
fig:()=>S.fig(S.svg('0 0 680 220',`
${['Etch via + trench','Barrier + seed','Cu plate (superfill)','CMP'].map((t,i)=>{const x=10+i*170;let s=S.t(x+75,20,t,'b')+S.r(x,170,150,30,'metal')+S.r(x,60,150,110,'lk');
s+=S.r(x+45,70,60,50,'bg')+S.r(x+60,120,30,50,'bg');if(i>=1)s+=S.p(`M${x+45} 70v50h15v50h30v-50h15v-50`,'cus');if(i===2)s+=S.r(x+47,50,56,70,'metal')+S.r(x+62,120,26,48,'metal')+S.r(x,40,150,22,'metal');if(i===3)s+=S.r(x+47,70,56,50,'metal')+S.r(x+62,120,26,48,'metal');return s}).join('')}`),'One dual-damascene level: the via and the wire above it are filled in one plating step.'),
levels:{
simple:`Copper wiring is made by inlay, like filling grout between tiles. The fab etches the pattern of wires (trenches) and connections (vias) into an insulating layer. It coats the openings with an ultrathin barrier that stops copper from leaking into the silicon, then fills everything with copper by electroplating. Finally it polishes the surface flat, leaving copper only in the trenches. Special additives make the copper fill holes from the bottom up, so no air bubbles get trapped.`,
grad:`### Sequence (via-first or trench-first)
1. Deposit an etch stop/cap (SiCN), low-k ILD, and hardmask (TiN metal hardmask).
2. Litho and etch the vias, then the trenches. Partial-via and self-aligned-via variants exist.
3. Degas, pre-clean, then barrier PVD/ALD (TaN ~1–2 nm) and liner (Ta, Co, or Ru).
4. Cu seed PVD (thin, conformal enough to carry current).
5. Electrochemical deposition (ECD) in acid CuSO₄ with additives.
6. Anneal to grow Cu grains.
7. CMP of Cu, then barrier, stopping on the dielectric.
8. Cap with a dielectric (SiCN) and/or selective metal cap (Co) for EM.

### Superfill
Additive chemistry produces *bottom-up* fill. The three additives:
- **Suppressor:** PEG with Cl⁻, which blocks deposition.
- **Accelerator:** SPS (bis(3-sulfopropyl) disulfide), which displaces the suppressor.
- **Leveler:** suppresses overgrowth above dense features.

As the feature fills, accelerator concentrates at the shrinking bottom surface (curvature-enhanced accelerator coverage, CEAC). The bottom therefore grows faster than the walls, eliminating seams and voids.`,
deep:`### The CEAC model
Accelerator is adsorbed and conserved on the moving surface. Surface coverage θ evolves as

$$ dθ/dt = κvθ + k[A](1−θ) $$ κ is the local curvature and $v$ the interface velocity.

In concave regions (κ>0), the shrinking area concentrates accelerator, raising local current density. That positive feedback drives bottom-up fill and the "momentum plating" bump over filled features. Moffat, Josell and colleagues at NIST showed quantitative agreement with fill experiments.

### Seed-layer and terminal effects
At 300 mm, seed resistance across the wafer causes a radial potential drop (the "terminal effect"). Plating cells use resistive membranes and current-zone control. At sub-20 nm trenches, seed discontinuity and overhang cause voids, so direct-on-liner plating (Cu on Ru or Co) and ALD liners are used.

### After Cu
At M0/M1 pitches ≲ 20 nm, the barrier/liner volume fraction and Cu size effects make **barrierless metals** attractive:
- Ru and Mo don't diffuse into dielectrics and keep lower resistivity at small dimensions.
- They can be *subtractively etched*, allowing air gaps and higher-AR lines without CMP dishing.

See [[rc|RC scaling]].`},
policy:{who:`Lam (SABRE ECD) dominates Cu plating. Applied (Endura barrier/seed, Reflexion CMP). Plating chemicals: MacDermid, DuPont, BASF, Moses Lake.`,choke:`Lam ECD at advanced nodes.`,china:`ACM Research (Ultra ECP) and Shengmei supply domestic plating. NAURA supplies barrier/seed PVD.`,controls:`- **US:** advanced metallization tools covered for advanced fabs.
- **Entity List:** ACM Shanghai was added Dec 2024.`}});

N({id:'rc',parent:'beol',title:'RC scaling & new metals',short:'Why wires got slow, and the move from copper to ruthenium and molybdenum at the tightest pitches.',tags:'resistivity size effect Fuchs-Sondheimer Mayadas-Shatzkes ruthenium molybdenum',
levels:{
simple:`In very thin wires, electrons keep bumping into the wire's surfaces and into the boundaries between metal crystals. A copper wire 10 nm wide resists current several times more than bulk copper would. Copper also needs a protective barrier coating that takes up precious space. Metals like ruthenium and molybdenum are worse conductors in bulk, but their electrons travel shorter distances between collisions, so they suffer less in tiny wires and need no barrier. Below a certain size they win.`,
grad:`### Size effects
Bulk resistivity comes from phonon scattering, with mean free path λ (Cu ≈ 39 nm at RT). When wire dimensions approach λ, two additional channels appear:
- **Surface scattering (Fuchs–Sondheimer):** diffuse scattering at the walls. A specularity parameter $p$ ∈ [0,1] gives the fraction of elastic reflections.
- **Grain-boundary scattering (Mayadas–Shatzkes):** reflection coefficient $R$ at boundaries, with grain size $d$ ~ wire width.

An approximate combined form:

$$ ρ/ρ_0 ≈ 1 + (3/8)(1−p)(λ/w)(1+1/AR) + (3/2)(R/(1−R))(λ/d) $$

### Figure of merit for alternative metals
A metal's sensitivity to size effects scales as $ρ_0λ$, which is roughly material-constant from free-electron theory: $ρ_0λ = m v_F/(ne^2)$. Lower is better at small dimensions:

| Metal | ρ₀ (µΩ·cm) | λ (nm) | ρ₀λ (10⁻¹⁶ Ω·m²) | Barrier? |
|---|---|---|---|---|
| Cu | 1.7 | 39.9 | 6.7 | yes (~2–3 nm) |
| Co | 6.2 | 11.8 | 7.3 | thin liner |
| Mo | 5.3 | 11.2 | 6.0 | no |
| Ru | 7.6 | 6.6 | 5.1 | no |
| W | 5.3 | 15.5 | 8.2 | thin liner |

Ru and Mo win below ~15–20 nm linewidth once Cu's barrier is counted (data per Gall's first-principles compilations).

### Status
- Co contacts (Intel 10 nm).
- W → Mo contacts and vias (Lam's ALTUS Halo Mo, 2025).
- Ru for tightest-pitch lines and vias in roadmaps around N1.4/A14.
- Semi-damascene or subtractive Ru with air gaps (imec).`,
deep:`### Boltzmann transport sketch
Fuchs–Sondheimer solves the Boltzmann equation in a thin film of thickness $t$ with boundary condition $f_{reflected} = p f_{incident}$:

$$ ρ_0/ρ = 1 − (3(1−p)/(2κ))∫_1^∞ (1/u^3 − 1/u^5)(1−e^{−κu})/(1−pe^{−κu}) du ,  κ = t/λ $$

Mayadas–Shatzkes treats grain boundaries as delta-function potentials:

$$ ρ_0/ρ = 3[1/3 − α/2 + α^2 − α^3 ln(1+1/α)] ,  α = (λ/d)(R/(1−R)) $$

Experiments on Cu lines show $R$ ~0.3–0.5 and $p$ near 0. Grain growth through anneal (larger $d$) is a real lever, and so is crystal orientation (Ru's anisotropic Fermi surface).

### Via resistance
At N3, a single tight-pitch via can be tens of Ω. The barrier at the via bottom is in series with the current, and interface resistance matters. Via resistance is now a first-order term in path delay and IR drop. Barrierless Mo/Ru vias with direct metal-to-metal contact cut it sharply. Topological semimetals (CoSi, NbAs) whose surface states give *decreasing* resistivity with shrinking size are a research frontier.`},
widget:(h)=>{const w=S.wid(h,'Line resistance vs width','Aspect ratio 2. Cu loses 2 nm per side to barrier and liner; Ru and Mo are barrierless. Simplified FS+MS model (p = 0, R = 0.4, grain size = width).');let v;const o=S.out(w);
 const M={Cu:[1.68,39.9,2],Ru:[7.6,6.6,0],Mo:[5.33,11.2,0]};
 const res=(m,wd)=>{const[r0,l,b]=M[m];const wc=wd-2*b,hc=2*wd-b;if(wc<=0)return NaN;const rr=r0*(1+0.375*(l/wc)*(1+wc/hc)+1.5*(0.4/0.6)*(l/wc));return rr*1e-8/(wc*1e-9*hc*1e-9)*1e-6};
 const d=S.plot(w,{id:'rc',x:[6,40],y:[10,10000],logy:1,xl:'Line width (nm)',yl:'Resistance (Ω/µm)',legend:1,series:()=>['Cu','Ru','Mo'].map(m=>({pts:S.fn(x=>res(m,x),6,40),label:m})),marks:()=>[{x:v.w,label:'your width'}]});
 v=S.ctl(w,[{k:'w',label:'Line width',min:6,max:40,step:0.5,value:12,unit:'nm'}],x=>{v=x;o.innerHTML=['Cu','Ru','Mo'].map(m=>`${m} ${S.fmt(res(m,x.w))}`).join(' · ')+' <small>Ω/µm</small>';d()})},
policy:{who:`Lam (Mo ALD/CVD), Applied (Ru/Co integration), TEL. Precursors: Merck, Entegris, Adeka. Metals: Ru is mostly a South African PGM byproduct; Mo comes from China, Chile, and the US.`,choke:`Ru supply is small and concentrated (South Africa, Russia).`,china:`China is the largest molybdenum producer.`,controls:`- **China:** MOFCOM added molybdenum products (along with W, Te, Bi, and indium phosphide and precursors) to export licensing in Feb 2025.
- **US:** the Oct 2023 rule controls Co/Ru deposition tools.`}});

N({id:'lowk',parent:'beol',title:'Low-k dielectrics & air gaps',short:'Making the insulator between wires as close to vacuum as possible without collapsing.',tags:'low-k SiCOH porosity air gap capacitance',
levels:{
simple:`The insulating glass between wires acts like a capacitor that has to be charged and discharged every time a signal switches, wasting time and energy. Engineers lower this by using "low-k" insulators: glass laced with carbon and riddled with nano-sized pores. Some layers go further and leave deliberate air gaps between wires, since air (and vacuum) is the best insulator. The catch is that porous, airy materials are mechanically weak and easily damaged by the plasmas used to make them.`,
grad:`### Dielectric constants
| Material | k |
|---|---|
| SiO₂ (thermal / TEOS) | ~3.9–4.2 |
| FSG (fluorinated) | ~3.5 |
| Dense SiCOH (carbon-doped oxide) | ~2.7–3.0 |
| Porous SiCOH | ~2.2–2.5 |
| Air gap | ~1 (effective k ~1.5–2 in structure) |

Lowering $k$ cuts capacitance and therefore RC delay, dynamic power, and crosstalk.

### SiCOH chemistry
PECVD from organosilane precursors (DEMS) plus porogen (a hydrocarbon), followed by UV cure. The cure removes the porogen, leaving ~20–30% porosity with ~1–2 nm pores, and crosslinks the Si–O–Si network. Methyl groups (Si–CH₃) reduce polarizability and density.

### Integration problems
- **Plasma damage:** O and H radicals strip Si–CH₃ groups, raising k and making the film hydrophilic.
- **Moisture uptake:** k of water ≈ 80.
- **Weak mechanics:** Young's modulus of ~5–10 GPa vs ~70 for SiO₂, which risks cracking and delamination in CMP and packaging (chip-package interaction).
- **Pore sealing:** needed before barrier ALD, or precursors penetrate.

### Air gaps
Introduced at Intel 14 nm on select layers. Made by selective dielectric etch-back after metal CMP and nonconformal cap deposition, or with sacrificial materials. Subtractive metal patterning (Ru) makes air gaps easier.`,
deep:`### Polarizability and the Clausius–Mossotti relation

$$ (k−1)/(k+2) = Nα/(3ε_0) $$

Lowering k needs fewer polarizable units per volume (porosity, lighter groups) and lower polarizability per bond. Electronic and ionic contributions matter, and orientational contributions from polar groups (Si–OH, adsorbed water) must be eliminated. That is why hydrophobicity is critical.

### Mechanics: percolation and network connectivity
Elastic modulus of porous networks scales with porosity φ roughly as $E ∝ (1−φ)^n$, with n ~2–3 (Gibson–Ashby foam scaling). Network connectivity (bridging Si–O–Si vs terminal Si–CH₃) sets mechanical integrity. That creates the fundamental trade-off: methyl groups lower k but break network connectivity. Rigidity-percolation theory predicts a minimum mean coordination ~2.4 for mechanical stability.

### Reliability
Time-dependent dielectric breakdown between closely spaced lines is driven by Cu-ion drift, field-assisted bond breakage, and moisture. Lifetime models disagree: E, √E, and 1/E dependences. The extrapolation choice changes the predicted 10-year field by large factors, which is a contentious, consequential modeling choice.`},
policy:{who:`Applied (Black Diamond), Lam, ASM (low-k PECVD). Precursors: Merck/Versum, Air Liquide.`,choke:`Mature technology but process-integrated. No single-supplier chokepoint.`,china:`Domestic PECVD for low-k (Piotech) is at mature nodes.`,controls:`Not a primary control target.`}});

N({id:'em',parent:'beol',title:'Electromigration & BEOL reliability',short:'An electron wind that pushes metal atoms, and the physics of how wires eventually fail.',tags:'electromigration Black equation Blech stress migration TDDB',
levels:{
simple:`The current in a chip's wires is so dense, millions of amps per square centimetre, that the flowing electrons literally push metal atoms along, like a river moving pebbles. Over years this "electron wind" can open voids that break wires or pile up metal that shorts to neighbours. Engineers predict lifetimes with accelerated tests at high temperature and current, and design wire widths so the chip survives a decade of use.`,
grad:`### Mechanism
Momentum transfer from conduction electrons to metal ions gives a driving force

$$ F = Z^* e ρ j $$ $Z^*$ is the effective charge: negative, so atoms move with the electron flow.

Atoms diffuse mainly along the fastest path. In damascene Cu that is the top interface with the cap, not the bulk or grain boundaries. Voids nucleate at the cathode end (often under vias). Hillocks or extrusions form at the anode.

### Black's equation

$$ MTTF = A j^{−n} exp(E_a/kT) $$ n ≈ 1–2, and E_a ≈ 0.8–1.0 eV for Cu with a SiCN cap, higher with a Co cap.

Accelerated tests at ~300 °C and high j are extrapolated to ~105 °C use conditions.

### Blech length
A back-stress gradient opposes EM. Lines shorter than $L_B$ (with $jL < (jL)_{crit}$, ~ 1,000–3,000 A/cm for Cu) are immortal. Designers exploit short segments and via reservoirs.

### Countermeasures
- Selective Co caps on Cu.
- Cu alloying (Mn, Al) in seeds.
- Wider power lines.
- Redundant vias.
- Current-density design rules per layer and temperature.`,
deep:`### Korhonen stress evolution
Hydrostatic stress σ along a line evolves by

$$ ∂σ/∂t = ∂/∂x[ (D_aBΩ/kT)(∂σ/∂x + Z^*eρj/Ω) ] $$ $B$ is the effective bulk modulus and Ω the atomic volume.

Voids nucleate when tensile stress exceeds a critical value (~hundreds of MPa). Steady state reached before nucleation means immortality. That gives the Blech condition $(jL)_{crit} = Ωσ_{crit}/(Z^*eρ)$.

### Statistics
EM failure times are lognormal. Chip-level reliability is the series combination of ~10^8–10^10 interconnect elements. Specs must therefore be met at the far tail (ppm failure-in-time levels), using weakest-link statistics. Narrow lines have fewer grains across their width, so bamboo vs polycrystalline structure changes diffusion paths and the statistics.

### Thermal coupling
Joule heating ($j^2ρ$) raises local temperature, and backside power delivery can trap heat between two BEOL stacks. Since MTTF is exponential in 1/T, a 10 K rise can cut lifetime ~2×. Thermo-electrical co-simulation is now part of signoff.`},
widget:(h)=>{const w=S.wid(h,'Black\'s equation: lifetime acceleration','MTTF relative to 105 °C at j₀. Shows why a few kelvin of self-heating or a modest current overdrive matters.');const o=S.out(w);
 S.ctl(w,[{k:'T',label:'Wire temperature',min:60,max:200,step:1,value:115,unit:'°C'},{k:'j',label:'Current density ratio j/j₀',min:0.5,max:3,step:0.05,value:1.2},{k:'Ea',label:'Activation energy',min:0.6,max:1.3,step:0.05,value:0.9,unit:'eV'},{k:'n',label:'Current exponent n',min:1,max:2,step:0.1,value:2}],v=>{const k=8.617e-5;const r=Math.pow(v.j,-v.n)*Math.exp(v.Ea/k*(1/(v.T+273.15)-1/(378.15)));o.innerHTML=`${S.fmt(r)}× <small>lifetime vs nominal (10 years → ${S.fmt(10*r)} years)</small>`})},
policy:{who:`Reliability methodology from foundries and JEDEC standards (JEP119, JESD61 etc.). EDA EM/IR tools: Ansys/Synopsys RedHawk, Cadence Voltus.`,choke:`None specific.`,china:`Not a controlled area. Chinese foundries follow JEDEC methods.`,controls:`None.`}});

N({id:'bspdn',parent:'beol',title:'Backside power delivery',short:'Flipping the wafer to feed power from below: Intel PowerVia, TSMC Super Power Rail.',tags:'backside power BSPDN PowerVia Super Power Rail nano-TSV wafer bonding',
fig:()=>S.fig(S.svg('0 0 640 300',`
${S.t(160,20,'Conventional','b')}${S.t(480,20,'Backside power','b')}
${S.r(60,40,200,120,'lk')}${[50,80,110,140].map(y=>S.r(70,y,180,8,'metal')).join('')}${S.t(160,175,'signal + power mixed','s')}
${S.r(60,185,200,25,'nd')}${S.t(160,202,'transistors','s')}${S.r(60,210,200,60,'si')}${S.t(160,245,'thick Si substrate','s')}${S.a(160,30,160,48)}${S.t(205,34,'bumps (power in)','s','start')}
${S.r(380,40,200,110,'lk')}${[50,80,110].map(y=>S.r(390,y,180,8,'metal')).join('')}${S.t(480,140,'signal only','s')}
${S.r(380,150,200,25,'nd')}${S.t(480,168,'transistors','s')}${S.r(380,175,200,10,'si')}${S.r(380,185,200,70,'lk')}${[195,215,235].map(y=>S.r(390,y,180,10,'metal')).join('')}${S.t(480,270,'power network on back','s')}${S.r(380,40,200,4,'w')}${S.t(480,290,'+ carrier wafer bonded on top','s')}`),'BSPDN moves the power grid under the device layer, freeing front-side tracks and shortening the supply path.'),
levels:{
simple:`Traditionally both signals and power reached the transistors from above, through the same crowded wiring stack. Power had to wind its way down through every layer, losing voltage along the way and taking up space signals needed. Backside power flips that. The wafer is bonded face-down onto a support wafer, the original silicon is ground away from the back to almost nothing, and a dedicated power network is built there, plugging into the transistors from below. Signals get the front; power gets the back.`,
grad:`### Flow (generic)
1. Build the FEOL and front-side BEOL (signal) on the device wafer, with buried power rails or nano-TSVs reaching below the devices.
2. Bond the front side to a carrier wafer (fusion or hybrid bonding).
3. Thin the original substrate from ~775 µm to ~hundreds of nm by grinding, CMP, and selective etch to an etch stop (SiGe or the STI bottom).
4. Build the backside contacts, backside metal levels, and bumps.

### Variants
- **Intel PowerVia (Intel 20A/18A):** nano-TSVs from the backside connect to power rails beside the cells.
- **TSMC Super Power Rail (A16, ~2026):** backside contacts connect directly to source/drain, the most area-efficient approach.
- **imec buried power rail (BPR) + nTSV**, and Samsung SF2Z.

### Benefits (reported)
- IR drop reduced ~30%.
- Cell utilization or density up ~5–10%.
- ~5–10% frequency or power gains.
- More signal-routing tracks on the front.

### Costs and risks
- Wafer bonding distortion becomes an overlay problem. Non-linear wafer distortion after bonding must be corrected by scanner high-order corrections.
- Thermal: the device layer is now between two dielectric-rich stacks.
- Backside debug and failure analysis are harder.`,
deep:`### Bonding-induced overlay
Fusion bonding propagates a bonding wave from the center. Differential expansion and chuck curvature introduce in-plane distortions of tens of nm before correction. They are mostly radial (magnification), with higher-order residuals. Backside lithography must align to front-side features through ~hundreds of nm of Si. Residual overlay after high-order correction must be ~a few nm for backside contacts. Bonding-wave control (chuck shaping, pre-compensation) is now a lithography-adjacent discipline.

### Thermal analysis
Thermal resistance from transistor to heat sink increases. The bulk Si heat spreader (k ≈ 150 W/m·K) is replaced by a carrier wafer plus BEOL layers with low-k dielectrics (k ≈ 0.2–1 W/m·K). Hot-spot temperatures can rise several to tens of K at high power density. Mitigations include thermally conductive bonding layers, dummy metal heat paths, and design-level thermal-aware placement.

### Beyond power
The backside can also carry clock distribution, global signals, decoupling capacitors, and even devices (CFET bottom tier). The roadmap tends toward "dual-sided" wafers, where interconnect is built on both faces. That blurs the line between BEOL and [[pkg|packaging]].`},
policy:{who:`Intel (18A PowerVia, first in production), TSMC (A16 SPR), Samsung (SF2Z). Tools: EVG and TEL (bonders), Applied/Lam/Disco (thinning and CMP), ASML (bonded-wafer overlay correction).`,choke:`Wafer bonders (EVG, TEL, SUSS) plus advanced overlay correction.`,china:`No production BSPDN. Research activity at institutes.`,controls:`- **US:** wafer-bonding tools for advanced logic were partially addressed in the Dec 2024 package.
- **Netherlands/Austria:** EVG is Austrian, which raises EU control questions.`}});
