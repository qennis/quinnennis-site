N({id:'wafer',parent:'root',ord:3,title:'Wafers & materials',short:'From quartz rock to a 300 mm disc of silicon purer and more perfect than almost anything else humans make.',seq:true,glyph:GLYPH.wafer,tags:'silicon polysilicon Czochralski wafer',
fig:()=>S.fig(S.svg('0 0 700 160',`
${[['Quartz','SiO₂ ~99.5%'],['Metallurgical Si','98–99%, arc furnace'],['Polysilicon','9–11 N, Siemens'],['Single crystal','CZ ingot'],['Wafer','300 mm, polished/epi']].map(([a,b],i)=>S.box(10+i*140,50,120,60,a,['ox','w','si','si','pan'][i],b)+(i<4?S.a(132+i*140,80,148+i*140,80):'')).join('')}
${S.t(350,30,'Purity rises by ~10⁸ while the crystal goes from random grains to a single lattice','s')}${S.t(350,140,'N = "nines": 11N = 99.999999999% pure, i.e. ~1 impurity atom in 10¹¹','s')}`,640),'The purification chain.'),
levels:{
simple:`Silicon is the second most common element in Earth's crust, mostly locked up as sand and quartz. Chips need it absurdly pure, with roughly one wrong atom in a hundred billion, and arranged as one single perfect crystal.

So the journey has three steps:
1. **Reduce** quartz to rough silicon in an electric furnace.
2. **Purify** it chemically by turning it into a gas and back.
3. **Grow** a giant single crystal by slowly pulling a seed out of molten silicon.

That crystal is sliced into wafers, polished flatter than a mirror, and shipped to the fab. Alongside the silicon, the fab consumes hundreds of ultra-pure chemicals and gases.`,
grad:`### The chain
1. **Carbothermic reduction:** quartz + carbon in a submerged-arc furnace at ~2,000 °C gives metallurgical-grade Si (MG-Si, ~98–99%).
2. **Chemical purification:** MG-Si → trichlorosilane (TCS) → distillation → CVD back to polysilicon (Siemens process). Electronic-grade poly is 9N–11N, with donors and acceptors at the ppt level.
3. **Crystal growth:** Czochralski (CZ) pulling from a melt in a quartz crucible makes 300 mm ingots ~2 m long, dislocation-free, doped as needed (B for p-type, P/As/Sb for n-type).
4. **Wafering:** grind to diameter, notch, wire-saw slice, edge-grind, lap/grind, etch, double-side polish, final CMP. Then often *epitaxy* (a few µm of new, defect-free Si) or SOI fabrication.

### Specs that matter
- **Flatness:** site flatness (SFQR) in the ~10 nm range over 26×8 mm sites, because lithographic depth of focus at high NA is only ~50–100 nm and the scanner's leveling can only partly compensate.
- **Defects:** crystal-originated particles (COPs) and oxygen precipitates.
- **Metals:** surface metal contamination <10^9–10^10 atoms/cm².
- **Interstitial oxygen:** ~10^17–10^18 cm⁻³ from crucible dissolution. Controlled, because precipitates provide *intrinsic gettering* of metals away from the device layer.

A 300 mm prime wafer sells for roughly $100–200. By the end of processing it may be worth $20,000+. Material cost is negligible next to processing, but supply is concentrated in five companies.`,
deep:`### Why so pure?
Transition metals (Fe, Cu, Ni) create deep-level traps near midgap. Shockley–Read–Hall recombination and generation through those traps sets junction leakage and DRAM retention time:

$$ U = (np − n_i^2)/(τ_p(n+n_1) + τ_n(p+p_1)),  τ ∝ 1/(σ v_{th} N_t) $$

At $N_t$ ~10^10 cm⁻³, carrier lifetime is still milliseconds. At 10^13 it collapses to microseconds. Image-sensor dark current and DRAM refresh are the most sensitive metrics.

### Thermodynamics of purification
Distillation works because TCS (SiHCl₃, bp 31.8 °C) separates from BCl₃ (12.5 °C), PCl₃ (76 °C), and metal chlorides by volatility. Boron and phosphorus are hardest. Their segregation in the later melt is near 1 (k_B ≈ 0.8, k_P ≈ 0.35), so crystal growth can't clean them up. The chemistry must.

### Frontier
- 450 mm wafers were abandoned around 2015 because the tool-redesign cost was not justified.
- **Engineered substrates** are where innovation is: SOI for RF and FD-SOI; strained-Si buffers; bonded wafers for backside power, where the device wafer is bonded to a carrier and thinned to ~hundreds of nm.
- **SiC and GaN wafers** for power electronics are a separate, fast-growing chain. Data-center power supplies increasingly use GaN.`},
policy:{
who:`- **300 mm wafers:** Shin-Etsu and SUMCO (Japan) hold roughly half of the market together (29% and 19% of all-size wafer sales in 2024). GlobalWafers (Taiwan), SK Siltron (Korea), and Siltronic (Germany) hold most of the rest.
- **Electronic-grade polysilicon:** Wacker (Germany), Hemlock (US), Tokuyama (Japan), plus emerging Chinese suppliers.
- **Gases and chemicals:** Linde, Air Liquide, Air Products, Resonac, Merck/EMD, Entegris, Stella Chemifa, Morita (HF).`,
choke:`- **Crucibles:** high-purity quartz for CZ crucibles comes overwhelmingly from Spruce Pine, North Carolina (Sibelco, The Quartz Corp). Hurricane Helene's 2024 shutdown showed the exposure.
- **Neon** for DUV excimer lasers was ~45–55% Ukrainian before 2022. It was then diversified quickly, and recycling expanded.
- **Helium** comes from the US, Qatar, and Russia.`,
china:`- **Solar-grade polysilicon:** China produces >90% of all polysilicon (GCL, Tongwei, Daqo), but semiconductor-grade capacity is much smaller.
- **300 mm wafers:** domestic makers (NSIG/Shanghai Silicon Industry, Zhonghuan/TCL, ESWIN) are scaling. Domestic polished 300 mm wafers are an estimated ~35% of China's demand, epi wafers ~15%, and none at 7 nm.
- **Gallium and germanium:** China dominates refining, and both are controlled.`,
controls:`- **China:** MOFCOM controls on gallium and germanium (Aug 2023), graphite (Dec 2023), and antimony (Sept 2024), then an outright ban on Ga/Ge/Sb and superhard materials to the US (Dec 2024). The ban was suspended in Nov 2025 under the US–China truce (MOFCOM Announcement 2025 No. 72, until Nov 27, 2026). In Nov 2026 China extended the suspension of its Oct 2025 measures to Jan 10, 2027, and the Ga/Ge/Sb/superhard-material suspension was reportedly extended separately to Jan 27, 2027.
- **US:** tariff and Section 232 actions on polysilicon (2025) target the solar-heavy Chinese supply.`,
match:`- **Consumables by spend** (quartz parts, silicon parts, chamber kits) are already largely China-made.
- **The fast-wearing exceptions are narrow:** 12-inch CVD-SiC etch rings (CoorsTek, made in Japan; no qualified domestic supply; replaced on a cycle of weeks) and ArF photoresist (1–5% localized, Japanese, not on Japan's export control lists).`}});

N({id:'mgsi',parent:'wafer',title:'Quartz to metallurgical silicon',short:'Carbothermic reduction in an arc furnace: brute-force chemistry at 2,000 °C.',tags:'arc furnace carbothermic',
levels:{
simple:`Quartz (silicon dioxide) is mixed with coal, coke and wood chips and blasted with electric arcs in a furnace taller than a house. The carbon pulls the oxygen off the silicon, leaving liquid silicon that is about 99% pure. Most of it goes into aluminium alloys and silicones. A small slice heads toward chips and solar panels.`,
grad:`### Reaction
The overall reaction is

$$ SiO_2 + 2C → Si + 2CO $$ It is strongly endothermic; ΔG < 0 only above ~1,800 °C at 1 atm CO.

Inside the furnace it proceeds through SiO(g) and SiC intermediates:

$$ SiO_2 + C → SiO + CO,  SiO + 2C → SiC + CO,  SiO + SiC → 2Si + CO $$

Electrodes (Söderberg or graphite) deliver tens of MW per furnace. Energy use is ~11–13 MWh per tonne Si, which makes electricity price the dominant cost. That is why production concentrates in China, Norway, Brazil, and Russia.

### Impurities
MG-Si carries ~1–2% Fe, Al, Ca, Ti, B, and P. Ladle refining (oxygen or slag) removes some Ca and Al. Boron and phosphorus are hard to remove metallurgically, so electronic grade goes through the chemical route.`,
deep:`### Thermodynamics
The Ellingham diagram shows why carbon works only at high temperature. The CO-formation line, $2C + O_2 → 2CO$, slopes *downward* with temperature (ΔS > 0, since gas is created). It crosses the SiO₂ line near 1,700–1,800 °C. Above that crossover, CO is more stable than SiO₂ and carbon can reduce it.

Silicon yield is limited by SiO(g) escaping out of the charge top, where it reoxidizes to *microsilica*. That byproduct is sold as a concrete additive. Furnace operation is a balance between keeping the SiC-rich crater hot enough and keeping the charge permeable.

### Upgraded metallurgical routes
Directional solidification exploits small segregation coefficients for metals ($k_{Fe}$ ~ 8×10^-6). Slag treatment handles B and vacuum refining handles P. Together these reach ~6N "UMG-Si", good enough for some solar but nowhere near electronic grade.`},
policy:{who:`Ferroglobe, Elkem (Norway), RIMA (Brazil), and Hoshine (China, the world's largest).`,choke:`Power price and carbon intensity. The EU and US depend on imports for much of their MG-Si.`,china:`China produces about 87% of reported world silicon-metal output (2025), concentrated in Xinjiang, Yunnan, and Sichuan, where coal and hydro power are cheap.`,controls:`- **US:** Uyghur Forced Labor Prevention Act enforcement has targeted Xinjiang silicon (Hoshine is on the UFLPA Entity List).
- **Trade remedies:** the EU and US apply AD/CVD duties on Chinese silicon metal.`}});

N({id:'poly',parent:'wafer',title:'Polysilicon (Siemens process)',short:'Turn silicon into a distillable gas, purify it, then deposit it back out at 11 nines.',tags:'trichlorosilane TCS Siemens reactor',
fig:()=>S.fig(S.svg('0 0 640 260',`
${S.p('M120 230V70a140 50 0 0 1 400 0V230z','pan')}${S.p('M120 230V70a140 50 0 0 1 400 0V230','k')}
${[200,320,440].map(x=>S.r(x-14,90,28,140,'si',3)+`<rect x="${x-14}" y="90" width="28" height="140" rx="3" fill="none" stroke="var(--cu)" stroke-width="2" stroke-dasharray="3 3"/>`).join('')}
${S.p('M186 90h28M306 90h28M426 90h28','cus')}
${S.t(320,52,'Bell-jar reactor, rods resistively heated to ~1,100 °C','b')}
${S.a(70,140,118,140)}${S.t(70,128,'SiHCl₃ + H₂','s','middle')}${S.a(522,140,580,140)}${S.t(580,128,'HCl, SiCl₄','s','middle')}
${S.t(320,250,'SiHCl₃ + H₂ → Si(s) + 3HCl on the hot rod surface; rods grow from ~8 mm to ~150 mm diameter over days','s')}`),'Siemens CVD reactor. Silicon deposits atom by atom on electrically heated seed rods.'),
levels:{
simple:`To make silicon ultra-pure, chemists turn it into a liquid that boils easily (trichlorosilane), purify that liquid by repeated distillation the way you'd purify alcohol, and then deposit the silicon back out onto hot rods inside a big bell-shaped reactor. The rods slowly thicken into chunky grey logs of polysilicon, which are broken up and shipped to crystal growers.`,
grad:`### Hydrochlorination / chlorination
MG-Si is reacted with HCl in a fluidized bed at ~300 °C:

$$ Si + 3HCl → SiHCl_3 + H_2 $$

The byproduct SiCl₄ is recycled by hydrogenation back to TCS.

### Purification
Multi-column fractional distillation brings electrically active impurities (B, P, Al, As) down to the ppt level. Boron and phosphorus compounds with boiling points close to TCS are the critical separations. Adsorbent beds remove the residual boron complexes.

### Deposition
In the Siemens reactor, TCS + H₂ decomposes on silicon "slim rods" resistively heated to ~1,100 °C, at roughly 10 µm/min. The energy cost is high, ~40–60 kWh per kg, because the walls must be cooled to prevent wall deposition while the rods radiate at 1,100 °C.

An alternative is the **FBR (fluidized-bed) silane route**: SiH₄ deposits onto seed granules. It uses much less energy and is used for solar, but hydrogen and surface contamination make it less common for electronic grade.

### Grades
- **Solar grade:** ~6N–9N.
- **Electronic grade:** 9N–11N, with donors ≲ 50 ppt and acceptors ≲ 20 ppt; surface metals are controlled by etching and clean packaging.`,
deep:`### Deposition kinetics
Growth is in the mixed regime between surface-reaction-limited and mass-transport-limited. The Grove model:

$$ G = (C_g/N) · (k_s h_g)/(k_s + h_g) $$

$k_s$ (Arrhenius surface rate) dominates at low $T$; $h_g$ (boundary-layer mass transfer) dominates at high $T$. Siemens reactors run near the transport-limited regime to maximize rate. Uniformity then depends on gas flow and rod spacing.

The radiative loss scales as $εσT^4 × area$, and rod area grows as the rods thicken. Per-kg energy therefore falls over a run, which is why runs go to large final diameter.

### Why B and P are special downstream
In CZ growth, segregation coefficients near 1 (B: 0.8) mean dopant impurities stay in the crystal rather than in the melt. Any boron contamination in the poly translates almost directly into resistivity error. Hence the extreme focus on B removal in distillation.`},
policy:{who:`Electronic grade: Wacker (Germany), Hemlock (US, Michigan), Tokuyama (Japan), OCI (Korea/Malaysia), and Mitsubishi Materials.`,choke:`Electronic-grade poly is a small market (~tens of kt per year) with few qualified suppliers. Re-qualification takes years.`,china:`China dominates total polysilicon (>90%, nearly all solar grade). Chinese firms (e.g. Huanghe Hydropower, GCL) are qualifying electronic grade for domestic wafer makers.`,controls:`- **US:** Section 232 polysilicon investigation (2025); tariffs on Chinese solar poly; UFLPA detentions.
- **Semiconductor-grade poly** is not specifically export-controlled.`}});

N({id:'cz',parent:'wafer',title:'Czochralski crystal growth',short:'Pulling a 2-metre single crystal from a crucible of molten silicon.',tags:'Czochralski CZ ingot segregation Voronkov dislocation Dash',
fig:()=>S.fig(S.svg('0 0 640 340',`
${S.p('M150 230q0 80 60 80h220q60 0 60-80V170H150z','ox')}${S.p('M150 170V230q0 80 60 80h220q60 0 60-80V170','k')}
${S.p('M160 200h320v30q0 70-55 70H215q-55 0-55-70z','res')}${S.t(320,262,'Si melt, 1,414 °C','b')}
${S.r(270,60,100,140,'si',4)}${S.p('M285 200q35 10 70 0','k')}${S.r(312,30,16,30,'w',2)}${S.t(320,22,'seed + Dash neck','s')}
${S.t(320,120,'single-','b')}${S.t(320,138,'crystal ingot','b')}
${S.p('M120 160V320M520 160V320','cus')}${S.t(95,240,'heater','s')}${S.t(545,240,'heater','s')}
${S.a(380,60,380,30)}${S.t(440,46,'pull ~1 mm/min, rotate','s')}
${S.p('M260 255a60 18 0 1 0 120 0','kd')}${S.t(560,120,'B-field (MCZ) damps','s','end')}${S.t(560,136,'melt convection','s','end')}`),'A Czochralski puller. The crystal-melt interface shape and the ratio v/G control which point defects survive.'),
levels:{
simple:`Polysilicon chunks are melted in a quartz bowl at 1,414 °C. A tiny seed crystal is dipped into the melt and slowly pulled upward while spinning. The silicon atoms freeze onto the seed in exactly the same arrangement, so the result is a single crystal ingot about 30 cm across and 2 metres long, weighing several hundred kilograms.

The pull starts with a very thin "neck" that lets any crystal defects grow out sideways and vanish. That trick, invented in 1958, is why chip wafers can be perfectly free of dislocations.`,
grad:`### Process
1. Charge the crucible with poly plus dopant (B for p⁻ substrates, the norm for CMOS) and melt under argon.
2. Dip the seed and grow a thin **Dash neck** (~3 mm diameter, at high pull rate). Dislocations glide out of the surface.
3. Grow the shoulder out to 300 mm, then the body at ~0.5–1.5 mm/min with counter-rotation of crystal and crucible.
4. **Magnetic CZ (MCZ)** applies a cusp or horizontal field to damp melt convection. That suppresses temperature fluctuations, striations, and oxygen incorporation.

### Dopant segregation
Each impurity has an equilibrium segregation coefficient $k_0 = C_s/C_l$. As the melt depletes, the crystal composition follows Scheil's equation:

$$ C_s(g) = k C_0 (1 − g)^{k−1} $$ $g$ is the fraction solidified.

Boron (k≈0.8) gives a nearly flat axial profile. Phosphorus (k≈0.35) and antimony (k≈0.023) rise strongly toward the tail. Resistivity spec windows therefore define what fraction of each ingot is usable.

### Oxygen
The SiO₂ crucible dissolves into the melt, giving ~10^17–10^18 cm⁻³ interstitial oxygen. Most evaporates as SiO from the free surface. The incorporated oxygen strengthens wafers against slip and, once precipitated in the bulk, getters metals, but it must be kept out of the near-surface device zone.`,
deep:`### Point defects: Voronkov's criterion
Vacancies (V) and self-interstitials (I) are both in equilibrium at the melt interface. As the crystal cools, they recombine and diffuse. The surviving dominant species depends on the ratio of pull rate $v$ to axial temperature gradient $G$ at the interface:

$$ ξ = v/G ,  ξ_{crit} ≈ 1.3×10^{-3} cm^2 min^{-1} K^{-1} $$

- Above $ξ_{crit}$: vacancy-rich. Vacancies agglomerate into voids, which appear as **COPs** (crystal-originated particles) and degrade gate-oxide integrity.
- Below it: interstitial-rich. Interstitials form **dislocation loops (A-defects)**, which are far worse.

"Perfect silicon" growth holds $v/G$ within a narrow window across the whole radius. That requires engineering $G(r)$ with hot-zone design, which gets harder as diameter grows.

### Melt hydrodynamics
The melt is a low-Prandtl-number liquid metal (Pr ≈ 0.01) with large Grashof numbers (~10^9 at 300 mm scale), so buoyant convection is turbulent. The Hartmann number $Ha = B L\sqrt{σ/μ}$ measures magnetic damping. MCZ fields of ~0.1–0.3 T give Ha ≫ 1 and suppress the fluctuations that cause growth striations and the swirl of oxygen.

### Float-zone alternative
Float-zone (FZ) growth passes an RF-heated molten zone through a poly rod with no crucible. That gives very low oxygen and very high resistivity, so it is used for power devices and detectors. It is not available at 300 mm.`},
widget:(h)=>{const w=S.wid(h,'Scheil segregation along the ingot','Dopant concentration in the crystal relative to the starting melt, C_s/C_0 = k(1−g)^(k−1). Change k to see why phosphorus- and antimony-doped ingots waste more of the tail.');let v;const o=S.out(w);
 const d=S.plot(w,{id:'sch',x:[0,0.95],y:[0.01,10],logy:1,xl:'Fraction solidified g',yl:'C_s / C_0',legend:1,series:()=>[{pts:S.fn(g=>v.k*Math.pow(1-g,v.k-1),0,0.95),label:'your k'},{pts:S.fn(g=>0.8*Math.pow(1-g,-0.2),0,0.95),label:'B (k=0.8)',dash:1},{pts:S.fn(g=>0.35*Math.pow(1-g,-0.65),0,0.95),label:'P (k=0.35)',dash:1}]});
 v=S.ctl(w,[{k:'k',label:'Segregation coefficient k',min:-2,max:0,step:0.01,value:Math.log10(0.023),fmt:x=>(10**x).toFixed(3)}],x=>{v={k:10**x.k};const k=v.k;const g=1-Math.pow(1.3,1/(k-1));o.innerHTML=`${Math.max(0,Math.min(100,g*100)).toFixed(0)}% <small>of the ingot (from the seed end) stays within 30% of the seed-end dopant level</small>`;d()})},
policy:{who:`- **Crystal growth:** done in-house by the wafer makers (Shin-Etsu, SUMCO, GlobalWafers, Siltronic, SK Siltron). Pullers are often proprietary.
- **Pullers and hot zones:** PVA TePla, Ferrotec, Linton (US).
- **Crucibles:** Shin-Etsu Quartz and a handful of Japanese and US specialists.`,choke:`Crucible-grade high-purity quartz sand from Spruce Pine (NC).`,china:`- **Pullers:** Chinese makers (Jingsheng Mechanical, NAURA) already dominate solar CZ pullers and supply domestic 300 mm wafer makers.
- **Crucibles:** domestic quartz crucibles exist, but the high-purity sand is often imported.`,controls:`- **Not controlled:** CZ equipment for silicon is not specifically controlled.
- **Controlled:** equipment for growing certain compound semiconductors (e.g. Ga₂O₃, diamond) was added to US controls in Aug 2022 (ECCN 3B001.c/3E001 updates).`}});

N({id:'wafering',parent:'wafer',title:'Slicing, polishing & epitaxy',short:'From ingot to a wafer flat to ~10 nm across each exposure field, sometimes topped with fresh epitaxial silicon.',tags:'wire saw CMP epi SOI flatness',
levels:{
simple:`The ingot is ground to an exact diameter, notched to show crystal orientation, and sliced with a diamond wire saw into wafers about three-quarters of a millimetre thick. The wafers are ground, etched, and polished on both sides until they are flatter than any mirror. Over a 300 mm wafer the height varies by much less than the thickness of a soap film. Some wafers then get a fresh, perfectly clean silicon layer grown on top (epitaxy) before going to the fab.`,
grad:`### Sequence
1. **Shape:** OD grinding, then notch grinding (orientation, typically ⟨110⟩ notch on a (100) surface).
2. **Slice:** multi-wire diamond saw, with kerf loss ~150 µm per wafer and thickness ~775 µm at 300 mm.
3. **Surface prep:** edge profiling, double-side grinding, and an etch to remove subsurface damage.
4. **Polish:** double-side polishing (DSP), then final single-side CMP with colloidal silica.
5. **Clean and inspect:** laser-scattering particle inspection down to ~20 nm; flatness by interferometry or capacitance.

### Epitaxy and engineered wafers
- **Epi wafers:** a few µm of lightly doped Si grown by CVD (SiHCl₃ or SiH₂Cl₂ + H₂, ~1,100 °C) on a heavily doped substrate. The epi layer is free of COPs and the substrate gives latch-up immunity.
- **SOI (Smart Cut):**
  1. Implant H into an oxidized donor wafer.
  2. Bond it to a handle wafer.
  3. Split along the H-implant plane with a thermal step.
  4. Polish.

  The result is a thin Si layer on buried oxide, used for FD-SOI and RF.`,
deep:`### Flatness vs depth of focus
Lithographic depth of focus is ~$k_2λ/NA^2$, so ~80–100 nm for ArFi at NA 1.35 and less for high-NA EUV. Leveling sensors correct the wafer's global tilt and height per field. Residual intra-field topography (SFQR, plus nanotopography at mm wavelengths) eats the focus budget directly. Wafer specs and CMP planarity are therefore really a lithography spec.

### Polishing mechanics
Material removal is chemo-mechanical. Silica abrasive with an alkaline chemistry (pH ~10–11) hydrolyzes the surface, and the abrasive removes the softened layer. Removal follows Preston's relation, $dh/dt = K_p·P·v$ (see [[cmp|CMP]]). Final polish targets sub-ångström roughness, with haze measured by laser light scattering.

### Thin wafers and bonding
Backside power and 3D stacking need device wafers thinned to ~0.5–10 µm on a carrier. That requires bonding interfaces with sub-nm roughness (fusion bonding) and total-thickness variation of ~100 nm across 300 mm. Wafer-level bonding uniformity is a growing yield driver (see [[hybrid|hybrid bonding]]).`},
policy:{who:`- **Wafering:** done in-house by the big five wafer makers.
- **Wire saws:** Meyer Burger (historically), Takatori, Komatsu NTC.
- **Polishers:** Ebara, Okamoto, Applied Materials.
- **SOI:** Soitec (France, Smart Cut licensor) with Shin-Etsu and GlobalWafers.
- **Epitaxy reactors:** ASM, Applied Materials.`,choke:`SOI wafer supply runs through Soitec and its licensees.`,china:`- **Wafers:** NSIG's subsidiary Simgui makes SOI, and Zing Semi and ESWIN are scaling 300 mm polished and epi wafers.
- **Equipment:** NAURA and others supply domestic epi tools.`,controls:`- **US:** epitaxy tools for SiGe/Si epi used in advanced transistors were added to controls in Oct 2023 (3B001.a.4 and related entries).
- **Netherlands and Japan:** ASM's equipment is covered by Dutch controls for certain advanced epi and ALD tools, and Japan controls certain epi tools.`}});

N({id:'chem',parent:'wafer',title:'Process chemicals, gases & consumables',short:'Resists, ultrapure gases, acids, slurries, sputter targets, quartz and SiC parts: the fab eats them daily.',tags:'neon photoresist HF NF3 slurry targets consumables',
levels:{
simple:`A fab is also a chemical plant. It consumes hundreds of different ultrapure materials, among them:
- light-sensitive coatings (photoresist)
- etching gases like fluorine compounds
- acids for cleaning
- polishing slurries
- metal targets for sputtering
- ultrapure water by the swimming-pool-load

Many of these come from only a few suppliers, often in Japan, so a shortage of one obscure chemical can stall a whole factory.`,
grad:`### Categories
- **Lithography:**
  - ArF and EUV photoresists, made mainly by JSR, TOK, Shin-Etsu, Sumitomo, and Fujifilm (three Japanese firms hold about 90% of EUV resist).
  - BARC/underlayers and developers (TMAH).
  - EUV pellicles (Mitsui Chemicals).
- **Specialty gases:**
  - NF₃ for chamber cleans.
  - Etch gases: CF₄, C₄F₆/C₄F₈, Cl₂, HBr.
  - Deposition precursors: WF₆, SiH₄, TEOS, metalorganic precursors for HfO₂/TiN ALD.
  - Excimer laser gases: Ne/Ar/F₂/Kr.
  - He for cooling.
- **Wet chemicals:** HF, H₂SO₄/H₂O₂ (SPM), NH₄OH/H₂O₂ (SC-1), HCl/H₂O₂ (SC-2), with metals at the ppt level. Ultrapure water at 18.2 MΩ·cm and TOC < 1 ppb.
- **CMP slurries and pads:** Fujifilm, Resonac, Entegris/CMC, Dupont.
- **Sputter targets:** Cu, Ta, Ti, Co, Ru, W at 5N–6N (JX Advanced Metals, Honeywell, Tosoh).
- **Chamber consumables:** quartz rings and windows, Si/SiC focus rings, ceramic electrostatic chucks (ESCs), showerheads. These wear in plasma and are replaced on cycles from weeks to ~2 years.

### Why it matters
A leading-edge fab with ~100k wafer starts per month consumes thousands of tonnes of chemicals a month. Qualifying a new supplier for a critical chemical can take 1–2 years, because even ppb changes in trace metals or particle counts can shift yield.`,
deep:`### Photoresist as a precision material
A chemically amplified ArF resist is a formulated polymer (methacrylate backbone with acid-labile protecting groups, lactone polarity groups) plus a photoacid generator (PAG), quencher base, and solvent. Batch-to-batch control covers several properties:
- molecular weight distribution (PDI ~1.5)
- metals < 10 ppb
- filtered particles at ~2 nm (point-of-use filters)

These track directly into line-width roughness and defects. See [[resist|resist chemistry]].

### Excimer laser gas physics
ArF lasers excite an Ar/F₂/Ne mixture, with ~96% Ne as the buffer gas. ArF* is a bound excited complex over a repulsive ground state, so population inversion is automatic. Neon's role is collisional energy transfer and pressure. Laser makers cut fresh neon use by roughly 25–70% after the 2022 Ukraine shock, through software, gas recapture, and purification.

### Consumable wear in plasma tools
Focus rings and edge rings erode under ion bombardment. As the ring height drops, the sheath edge bends at the wafer edge and the edge ion angle tilts, so edge-die profiles tilt too. Rings are therefore replaced, or raised in situ by lift pins, on a schedule of RF-hours. CVD-SiC rings outlast Si rings for high-power HAR etch.`},
policy:{
who:`- **Resist:** JSR (now state-backed via JIC), TOK, Shin-Etsu, Sumitomo, Fujifilm.
- **Gases:** Linde, Air Liquide, Air Products, Resonac, SK Specialty, Taiyo Nippon Sanso.
- **Wet chemicals:** Stella Chemifa, Morita, BASF, Mitsubishi Chemical.
- **Chamber parts:** CoorsTek, Ferrotec, Kyocera, NGK (ESCs), Hana Materials, and Chinese suppliers.`,
choke:`- **Japan, 2019:** Japan's export restrictions on resist, HF, and fluorinated polyimide to Korea showed how one country's chemicals can pressure another's fabs.
- **EUV:** EUV resist and pellicles have very few suppliers.`,
china:`- **ArF resist:** domestic suppliers (Red Avenue/彤程, Nata, Xuzhou B&C) are qualifying ArF products, but localization is low.
- **Easier materials:** wet chemicals, electronic gases, and quartz parts are far more localized.
- **Rare earths and minerals:** China controls many of the rare-earth and mineral inputs.`,
controls:`- **Japan, July 2023:** Japan added 23 SME items. Resists for EUV are controlled under Wassenaar entries, but ArF resist generally is not.
- **US:** the US controls some precursors and EUV-specific materials.
- **China:** China's export licensing on fluorspar-derived materials, gallium, and others is the reverse lever.`,
match:`- **Fast-wearing items without qualified Chinese supply:**

  | Item | Supply | Replacement cycle |
  |---|---|---|
  | 12-inch CVD-SiC etch rings | CoorsTek (made in Japan) | weeks |
  | Harsh-process vacuum pump rebuild parts | mostly imported | 1–6 months |
  | ESCs | mainly Japanese; long OEM lead times | 12–24 months |
  | ArF resist | 1–5% localized, Japanese; not on Japan's control lists | monthly use, 6–12 month shelf life |
- **Japan's controls** currently cover neither parts nor servicing.
- **Natural experiment:** YMTC's older fabs kept running on largely Western tools for over three years after vendors withdrew service, with reports of ageing tools and lower yields on newer domestic-tool lines. That is degradation, not a cliff.`}});
