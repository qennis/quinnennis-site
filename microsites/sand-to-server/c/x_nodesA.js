// Sand to Server: supply-web node explainers, set A (x_nodesA.js)
N({id:'nd-tin', parent:'critical-minerals', ord:50, title:'Tin: from cassiterite to solder, droplets and resists', short:'Tin is mined as the oxide cassiterite, smelted with carbon, refined to 99.99%+ and then used in chips as solder, as EUV plasma fuel and as a resist element; China refines about half of it.', tags:'tin cassiterite smelting refining solder SAC bumps EUV droplet tin-oxo resist Yunnan Tin PT Timah Minsur Myanmar Indonesia',
levels:{
simple:`Tin is a soft, silvery metal that melts at only 232 °C. It is almost never found as metal. It is dug out of the ground as a heavy black mineral, cassiterite (tin oxide), either scooped from river and seabed gravels (Indonesia's Bangka island) or blasted from hard rock (Peru, Bolivia, China, Myanmar, Congo).

The ore is crushed and washed to concentrate the heavy cassiterite, then heated with coal or coke in a furnace at over 1,000 °C. The carbon strips the oxygen off and leaves liquid tin, which is then refined to remove iron, lead, arsenic and antimony.

Tin matters to chips in three ways:
- **Solder.** Tin alloys glue chips to packages and boards. Tin is the largest ingredient of modern lead-free solder.
- **EUV light.** Tiny molten tin droplets are vaporised by a laser to make extreme-ultraviolet (EUV) light, at a wavelength of 13.5 nanometres, which prints the finest circuit features.
- **Resists.** Some new light-sensitive coatings contain tin because it absorbs EUV light very well.

Mining is spread across several countries, but refining is not. China refined about 52% of the world's tin in 2024, although it mined only about a quarter of it (International Tin Association; USGS, 2024 data).`,
grad:`### Geology and mining
Primary tin comes from cassiterite (SnO₂), formed in granite-related hydrothermal systems. Because cassiterite is dense (about 7 g/cm³) and chemically inert, weathering sheds it into river and offshore **placer** deposits, which are mined by dredges and small-scale pits (Bangka-Belitung in Indonesia, Myanmar's Wa State). Hard-rock mines (Minsur's San Rafael in Peru, Chinese mines around Gejiu in Yunnan) go underground. Gravity separation (jigs, shaking tables) produces a concentrate of roughly 40-70% Sn.

### Smelting and refining
Smelting is carbothermic: SnO₂ + 2C → Sn + 2CO, in reverberatory or electric furnaces at about 1,200-1,300 °C. The crude metal is contaminated with Fe, Pb, Cu, As, Sb and Bi, so refining follows:
1. **Liquation:** cooled just above the melting point, iron-tin compounds stay solid and are skimmed.
2. **Pyrometallurgical refining:** air or sulphur poling oxidises Cu, As and Fe; aluminium removes As and Sb.
3. **Electrolytic or crystallisation refining** for the highest purities. Standard commercial tin is 99.9-99.99% (3N-4N); EUV and low-alpha electronics grades are pushed to 5N-6N (Indium Corporation).

### Why refining is more concentrated than mining
Chinese smelters buy imported concentrate (Myanmar, Congo and others), so China is about 52% of refined output (194 kt of 371 kt, 2024) but only about 24% of mined tin (71 kt of 294 kt; ITA, USGS). Indonesia is about 19% of mining, Peru about 11%, and Myanmar's output is falling as the Wa mining suspension continues. Yunnan Tin alone refined about 85 kt in 2024.

### Uses in chips
- **Solder:** lead-free alloys such as Sn-Ag-Cu (SAC305 is 96.5% Sn) form C4 bumps and BGA balls; Sn-Ag caps sit on copper microbumps. Tin is chosen for its low melting point, wetting on copper and non-toxicity relative to lead.
- **EUV droplets:** about 25 µm tin droplets are vaporised twice per droplet by a CO₂ laser, see [[lpp-tin-plasma]] and [[droplet-generator]].
- **Resists:** tin-oxo clusters in [[metal-oxide-resist]].`,
deep:`### Smelter chemistry
Cassiterite reduction needs a reducing, hot environment but not extreme: tin oxide is reduced by carbon monoxide at about 1,200 °C. The practical difficulty is that tin forms volatile SnO and a slag (stannate and silicate) that retains tin, so smelters run a two-stage process: a first, mildly reducing pass gives high-grade metal and a tin-rich slag, and a second, strongly reducing pass gives a hard, iron-rich metal that is recycled. Slag fuming and tailings re-treatment recover the rest.

### Refining mechanisms
- **Liquation** works because Fe and FeSn₂ are nearly insoluble in tin just above 232 °C; the dross is raked off.
- **Poling** (stirring with green wood or compressed air/steam) oxidises Cu, Fe and As, which form a skim.
- **Aluminium treatment** forms AlAs and AlSb, which float out.
- **Bi, Pb and Ag** are not oxidised ahead of tin, so they need **vacuum distillation** (Pb, Bi volatilise at lower temperature than Sn) or **electrolytic refining** in acid sulphate or fluosilicic electrolyte, where Sn is plated at the cathode while the nobler Ag, Bi and Cu stay in the anode slime.
- **Fractional crystallisation and zone refining** exploit segregation of residual impurities and reach 5N-6N.

### Specifications that make chip-grade tin special
For solder, the relevant impurities are Pb and the **alpha emitters** (Po-210, U, Th trace) that can flip memory bits in nearby silicon; low-alpha tin is sorted by counting alpha emissions per cm² per hour. For EUV, the concern is metals that deposit on the collector or form non-volatile compounds, and any element that does not form a volatile hydride in the hydrogen buffer gas (see [[debris-h2-mitigation]]).

### Failure modes
Tin has its own metallurgical hazards: **whiskers** (spontaneous conductive filaments from compressive stress in pure tin plating, mitigated by alloying or annealing), **tin pest** (the β→α transformation below about 13 °C, relevant for storage), and **intermetallic growth** (Cu₆Sn₅ and Cu₃Sn at copper interfaces, which embrittle fine-pitch microbumps and are a key reason thin Sn caps are used).

### Who and why it is hard to replicate
Refining capacity is a function of concentrate access and cheap furnace operation. China (Yunnan Tin, Guangxi and Hunan smelters), Indonesia (PT Timah), Peru (Minsur), Bolivia (EM Vinto), Malaysia (MSC) and Thailand (Thaisarco) dominate; Belgium's Metallo and US specialty firms such as Indium Corporation re-refine to 5N-6N. Qualifying a new tin source for EUV or low-alpha solder takes a long sampling and process-drift campaign, which is why tonnage commodity prices say little about chip-grade availability.`}});
N({id:'nd-fluorine', parent:'specialty-gases', ord:50, title:'Fluorine chemistry upstream: fluorspar to semiconductor-grade HF', short:'Every fluorinated chip chemical starts as fluorspar (CaF2); the real bottleneck is turning it into ultra-pure hydrofluoric acid.', tags:'fluorine fluorspar fluorite CaF2 hydrofluoric acid HF Stella Chemifa Morita Mexichem Orbia Inner Mongolia Mongolia Japan Korea 2019',
levels:{
simple:`Fluorine is the most reactive element, and chipmaking uses it everywhere: to etch silicon and oxide, to clean deposition chambers, and to make tungsten films. Fluorine is never mined as itself. It comes from a pale mineral called fluorspar (calcium fluoride), which is dug up mostly in China, Mexico and Mongolia.

Fluorspar is heated with sulfuric acid to make hydrogen fluoride gas, which dissolves in water to make hydrofluoric acid (HF). HF is the starting point for nearly all fluorine chemicals, from etch gases such as NF₃ to the HF solutions used to wash wafers.

The mineral is not the hard part. China mined about 58% of the world's fluorspar in 2024 (USGS), but chipmakers need HF purified to parts per trillion of metals. A few Japanese firms, notably Stella Chemifa and Morita, dominate that top grade. When Japan tightened exports of HF to South Korea in 2019, the world learned how much depended on that narrow step.`,
grad:`### The fluorine value chain
Fluorspar (CaF₂) is graded as acid-grade (above 97% CaF₂) for HF production and lower metallurgical grade for steel fluxing. Acid-grade spar reacts with concentrated H₂SO₄ in a heated rotary kiln:

CaF₂ + H₂SO₄ → 2 HF + CaSO₄

The crude anhydrous HF (AHF) is distilled and becomes the feedstock for fluoropolymers, refrigerants and the electronics chain: electrolysis of HF/KF melts gives F₂ (for NF₃ and WF₆ synthesis), and AHF itself is purified into wet-etch grade HF solutions and buffered oxide etch (BOE).

### Where it comes from
China mined 6.0 Mt of about 10.3 Mt world output in 2024 (about 58%; USGS). Mexico (1.5 Mt, San Luis Potosí; supplier of most US fluorspar imports) and Mongolia (1.4 Mt; most of China's fluorspar imports) are next. Orbia (Mexichem Fluor) is a large AHF producer outside China.

### Why purity is the choke point
Electronic-grade HF contacts bare silicon, so metal impurities (Na, Fe, Cu and others) must be at ppt levels and particles near absent (SEMI grade 4/5). Achieving that needs multi-stage distillation, sub-boiling or gas-phase purification, and containers (fluoropolymer-lined) that do not leach. Know-how, not ore, is the barrier. Japanese firms hold the large majority of the high-purity HF market (secondary press estimate of 80-90%). Japan's July 2019 tightening on exports to Korea cut Japanese HF exports there sharply; Korean fabs switched to domestic, US and Taiwanese supply and Korean producers (Soulbrain, Foosung, SK Specialty) scaled up.

### Downstream
HF yields NF₃ (see [[nf3-fluorine-chemistry]]), WF₆ ([[wf6-tungsten-chemistry]]) and the fluorocarbon etch gases, and sits in wet cleaning ([[wet-chemicals-ultrapure]]).`,
deep:`### Chemistry of why fluorine is so useful
Fluorine's electronegativity (3.98) and weak F-F bond (about 159 kJ/mol) make F atoms extremely reactive, while Si-F (about 565 kJ/mol) is a very strong bond that forms volatile SiF₄ (it sublimes at -86 °C). This is the basis of dry etch: F radicals convert solid silicon and, in the presence of ions, silicon dioxide, into gas that can be pumped away. HF dissolves SiO₂ by forming SiF₆²⁻ and water, and etches oxide isotropically but leaves silicon intact. That selectivity is why HF-last cleans and BOE exist.

### Process route to chip-grade products
1. **AHF production.** Kiln reaction at 200-300 °C; the gas is scrubbed (H₂SO₄ for water, silicon tetrafluoride removed), condensed and fractionally distilled to remove SiF₄, SO₂, H₂SO₄ carry-over and arsenic species.
2. **Electronic purification.** Further distillation, then dilution with ultrapure water (see [[fab-upw]]) in fluoropolymer systems; particle counts are checked at 0.05-0.1 µm and metals by ICP-MS to sub-ppt per element.
3. **Elemental fluorine.** Electrolysis in KF·2HF melt (about 90 °C) with carbon anodes yields F₂ and H₂; F₂ is the feed for direct NF₃ and WF₆ manufacture.

### Failure modes and hazards
HF is acutely toxic (calcium depletion, deep tissue burns), and AHF shipments need specialised ISO tanks. Contaminant metals deposit on silicon and degrade gate oxide integrity; particles cause pattern defects. Fabs therefore qualify HF per supplier and per lot, and a change of source can require months of requalification.

### Supply structure
- **Mining:** China, Mexico, Mongolia, South Africa and Spain; Chinese output is subject to environmental and quota regimes, which in 2017 contributed to announced price rises of about 10-25% on most fluorinated-gas products.
- **AHF:** large chemical firms (Orbia, Daikin, Chemours, Chinese producers).
- **Ultra-pure HF:** Stella Chemifa and Morita (Japan), Kanto Denka, plus Korean firms (SK Specialty, Foosung, Soulbrain) that grew after 2019.
- **Fluorinated gases:** see [[nd-etchgas]] and [[fab-specialty-gases]].

Hard to replicate because the chain requires both fluorine chemical handling and clean-room-grade packaging, and because a fab will not change its HF without long requalification. Mineral supply is therefore a weaker constraint than purified-product supply.`}});
N({id:'nd-hydrogen', parent:'specialty-gases', ord:51, title:'Hydrogen in the fab: purge gas, anneal gas and EUV buffer gas', short:'Hydrogen is cheap and abundant, but EUV tools consume it in hundreds of litres per minute at ppb purity, roughly doubling a fab\'s demand.', tags:'hydrogen H2 EUV buffer gas stannane SMR electrolysis Air Liquide Linde Air Products Nippon Sanso anneal epitaxy',
levels:{
simple:`Hydrogen is the lightest gas and a surprisingly versatile chipmaking tool. Fabs use it to strip the thin natural oxide off silicon before a new layer is grown, as a carrier gas for epitaxy (growing crystal layers), and in high-temperature anneals that heal damage and passivate defects.

The biggest new use is in EUV (extreme-ultraviolet) lithography, the newest way of printing circuit patterns. Inside an EUV scanner, a flow of hydrogen sweeps across the mirrors. Tin debris from the light source would otherwise coat the big collector mirror. Hydrogen slows the debris and reacts with tin to make tin hydride (stannane), a gas that pumps away.

Unlike gallium or tin, hydrogen has no country-level choke point. Most industrial hydrogen (about 95% worldwide) is made from natural gas, and fabs get it by pipeline or from on-site plants run by industrial-gas companies. The constraint is volume and purity: an EUV tool needs hundreds of litres per minute, and a leading-edge fab uses several cubic metres per wafer.`,
grad:`### Where hydrogen is used
- **Surface preparation:** H₂ bake at 700-900 °C or hydrogen-radical treatment removes native oxide before epitaxy (Si, SiGe).
- **Epitaxy carrier gas:** H₂ carries silane, dichlorosilane and germane; at high temperature it also suppresses oxygen and carbon contamination (see [[epi]]).
- **Forming-gas anneal:** H₂ diffuses to the Si/SiO₂ interface and passivates dangling bonds, reducing interface trap density by orders of magnitude.
- **CVD reduction:** WF₆ + 3H₂ → W + 6HF for tungsten fill (see [[wf6-tungsten-chemistry]]).
- **EUV source and optics:** the buffer-gas flow described in [[debris-h2-mitigation]].

### Why EUV is so hydrogen-hungry
Tin atoms and clusters leave the plasma at high velocity. Cold H₂ gas thermalises them through collisions, the hydrogen plasma formed by EUV photoionisation produces H radicals, and H radicals convert tin deposits to SnH₄, which is volatile at tool temperatures and removed by the pumps. Because the flow must be continuous and swept across the collector face, EUV tools require around 100-1,000 times the flow of other fab hydrogen uses (hundreds of standard litres per minute), and reports suggest that EUV adoption roughly doubles a fab's hydrogen use.

### Supply and economics
About 95% of global hydrogen is made by steam methane reforming, and electronics is under 1% of the more than 60 Mt global market (industry estimates). Fabs buy ultra-high-purity hydrogen, produced on site by industrial-gas firms (Air Liquide, Linde, Air Products, Nippon Sanso), often by electrolysis plus palladium-membrane purification, or by pipeline. Air Liquide's Taiwan plan, for example, combines a 25 MW electrolysis build-out. Liquid hydrogen transport is reportedly not permitted in major Asian chip countries, which favours local generation.`,
deep:`### Purity and purification
Electronic hydrogen is specified at ppb-level H₂O, O₂, CO, CO₂, N₂ and hydrocarbons. Palladium-alloy membranes pass only hydrogen (dissociative chemisorption and diffusion through the lattice), so a heated Pd-Ag diffuser purifies H₂ at point of use. Getters (zirconium alloys) take out residual O₂ and H₂O. Electrolysers (PEM or alkaline) can provide a clean starting stream, but the cost and power draw (roughly 50 kWh per kg H₂) matter at fab scale.

### Hydrogen in the EUV source: what the physics requires
The buffer gas has several jobs at once:
1. **Slowing debris:** ions and neutral tin atoms with keV-scale energies lose energy by collisions with H₂, and the stopping length is tuned by pressure (order of a few tens of Pa).
2. **Chemical cleaning:** tin deposited on the multilayer reacts with atomic hydrogen to SnH₄. The reaction competes with a reverse process, as SnH₄ can decompose on hot surfaces and redeposit tin, so the flow field must remove it quickly.
3. **Transmission:** H₂ is highly transparent at 13.5 nm compared with other gases, so it can be used at pressures where heavier gases would absorb the EUV.

### Hydrogen side effects
Hydrogen atoms and ions can **blister** multilayer mirrors by diffusing into the Mo/Si stack, and can reduce capping layers; Ru-capped mirrors are therefore engineered with hydrogen-diffusion barriers. Hydrogen also embrittles steel and some stage components, and it makes gas systems a safety design issue (flammability range of 4-75% in air). In resists, hydrogen-rich plasma can modify metal-oxide films. Wafer-side, hydrogen anneals can introduce hydrogen-related instabilities (see [[bti]]).

### Who supplies it
Industrial-gas firms (Air Liquide, Linde, Air Products, Nippon Sanso) install on-site generation and distribution; there is no meaningful geographic choke point because hydrogen can be made almost anywhere with natural gas or electricity. The real constraints are purity, safe delivery and local power capacity for electrolysers, which become an issue as EUV capacity grows in Taiwan, Korea and Japan.`}});
N({id:'nd-indium', parent:'critical-minerals', ord:52, title:'Indium: ITO coatings, InP wafers and a China-refined by-product', short:'Indium is a by-product of zinc smelting; China refines about 70% of it, and it feeds the indium-phosphide lasers behind AI optical links.', tags:'indium ITO indium phosphide InP trimethylindium zinc by-product China Korea Japan refinery lasers photodetectors',
levels:{
simple:`Indium is a soft, silvery metal that is not mined for its own sake. It hides in trace amounts in zinc ores and is recovered during zinc smelting, so its supply is tied to how much zinc the world produces.

Indium has two main roles relevant to AI hardware:
- **Indium tin oxide (ITO),** a transparent, electrically conducting coating used on screens and touch panels.
- **Indium phosphide (InP),** a semiconductor crystal that makes lasers and light detectors for fibre-optic links, which tie AI servers together.

China refined about 70% of the world's indium in 2024 (USGS, 2026 summary: 760 of 1,090 tonnes), followed by South Korea and Japan. The United States has no refinery production and imports all it uses. In February 2025 China put indium phosphide and two indium chemicals used in chipmaking on its export-control list, though indium metal itself was not listed.`,
grad:`### Why supply is inelastic
Indium concentrations in zinc concentrate are typically tens to hundreds of ppm, recovered from leach residues and flue dusts at zinc smelters and then upgraded by solvent extraction and electrowinning to 4N-5N metal. Because it is a by-product, a price spike does not trigger new mines. Output only rises by installing recovery circuits at existing smelters, which is why refining capacity, not geology, is the limit. China refined about 760 t of 1,090 t world output in 2024 (USGS); South Korea about 180 t (17%), Japan about 65 t (6%), with Canada, France and Belgium far smaller.

### Uses
- **ITO:** about 90 wt% In₂O₃ with 10% SnO₂, sputtered (see [[pvd-magnetron]]) for displays. Historically the largest use by volume; recycling of ITO sputtering target scrap is substantial.
- **InP substrates and epi:** the direct bandgap (1.34 eV) and lattice match to InGaAsP and InGaAs alloys give emission at 1,310 and 1,550 nm, the wavelengths of optical fibre; InP makes EML lasers, modulators and photodetectors for transceivers.
- **Solders and thermal interface:** low-melting indium alloys and pure indium foils serve as thermal interface materials for high-power chips (see [[tim-materials]]).
- **Precursors:** trimethylindium and triethylindium feed MOCVD growth of InP, InGaAs and InGaN.

### The 2025 controls
China's Announcement No. 10 of 2025 listed indium phosphide and the precursors trimethylindium and triethylindium, not indium metal. Unwrought indium exports nonetheless fell about 72% year on year to September 2025 (Asian Metal, via USGS), a drop in an unlisted form, not licensing depth. Indium was not among the 2023 gallium and germanium controls.

### Why it is hard to substitute
InP has no practical substitute as the light source at 1,310/1,550 nm: silicon photonics can use germanium detectors and silicon modulators, but still needs external InP lasers (see [[cpo]]).`,
deep:`### Metallurgy of recovery
Indium reports to zinc leach residues (jarosite, goethite) and to lead and tin smelter slags. Hydrometallurgical routes leach with sulphuric acid, extract indium with D2EHPA (di-2-ethylhexyl phosphoric acid) solvent extraction, strip with HCl, cement on zinc or aluminium, and electrorefine to 4N-5N. Zone refining and vacuum distillation reach 6N-7N for compound-semiconductor use. The metal melts at 156.6 °C, wets glass and ceramic and stays ductile at cryogenic temperature.

### InP crystal growth
InP decomposes (phosphorus pressure above the melt is about 27 atm at the melting point, 1,062 °C), so bulk crystals are pulled by **liquid-encapsulated Czochralski** under a boric-oxide layer and high inert-gas pressure, or by **vertical gradient freeze**. Dislocation densities are higher and wafers smaller and more fragile than silicon; 2-inch to 4-inch wafers dominate and 6-inch is emerging. Wafer supply is therefore thin: Sumitomo Electric, AXT (China-based production), JX Nippon and a few Chinese makers.

### Compound-semiconductor use
InP substrates support lattice-matched epitaxy of InGaAsP and InGaAs by MOCVD with trimethylindium, phosphine and arsine. Electro-absorption modulated lasers (EMLs), Mach-Zehnder modulators and avalanche photodiodes made this way serve 800G and 1.6T transceivers. Indium also sits in thermal interface layers because it combines high thermal conductivity (about 82 W/m·K) with softness.

### Supply-risk logic
Because the metal is by-product, refinery location depends on zinc smelting, and Chinese smelters have scaled recovery. The 2025 controls target the downstream compounds (InP and organometallics) where processing know-how is concentrated, so even without a metal ban the compound-semiconductor chain (substrates, precursors) is exposed. Recycling from ITO scrap is the main non-primary source and is concentrated in Japan, Korea and China.`}});
N({id:'nd-hree', parent:'critical-minerals', ord:53, title:'Heavy rare earths (dysprosium and terbium)', short:'Dy and Tb keep NdFeB magnets magnetised when hot; they come from clay deposits in southern China and Myanmar and are separated almost entirely in China.', tags:'dysprosium terbium heavy rare earths ionic adsorption clay Ganzhou Myanmar Kachin Lynas coercivity NdFeB grain boundary diffusion separation',
levels:{
simple:`Rare earths come in two families. Light ones (neodymium, praseodymium) are relatively common. Heavy ones, especially dysprosium (Dy) and terbium (Tb), are far scarcer, and they matter because of one trick: they stop strong magnets from losing their magnetism when they get hot.

The strongest permanent magnets are neodymium-iron-boron (NdFeB). They are used in motors, pumps, fans, actuators and robot joints. A bare NdFeB magnet weakens above about 100 °C, so a small dose of Dy or Tb is added to keep it working inside hot motors.

Heavy rare earths are mostly found in a special type of clay in southern China and across the border in Myanmar, where they are leached out with chemical solutions. The separating, which is complex and tedious, is done almost entirely in China. China accounts for about 95% of refined heavy rare earth supply (Wood Mackenzie, 2026), and nearly all its heavy-oxide imports come from Myanmar. Lynas, in Malaysia, began the first scaled production outside China in 2025.`,
grad:`### Why Dy and Tb matter
The strength of a magnet in resisting demagnetisation is its **coercivity** (H_cJ). In NdFeB, the Nd₂Fe₁₄B phase has high magnetisation but its anisotropy field falls quickly with temperature. Substituting some Nd with Dy or Tb makes (Nd,Dy)₂Fe₁₄B with a much higher anisotropy field, so coercivity survives at 150-200 °C. The price is lower remanence (B_r), because Dy and Tb moments couple antiparallel to Fe, so engineers use as little as possible.

Typical Dy content rises with temperature grade: under 0.5 wt% for standard grades, about 1.4% (M), 2.8% (H), 4.2% (SH), 6.5% (UH) and 8.5-11% for EH/AH (Arnold Magnetic Technologies). Grain-boundary diffusion, which applies Dy or Tb only to the surface of grains, has cut the heavy-rare-earth content of 8-11% grades to roughly 4-5%.

### Supply chain
- **Mining:** ionic-adsorption clays in Jiangxi, Guangdong and other southern Chinese provinces, and in Myanmar's Kachin State.
- **Leaching and separation:** an ammonium-sulphate leach releases rare earths adsorbed on the clay; solvent extraction with hundreds of mixer-settler stages separates Dy and Tb from similar-sized ions.
- **Concentration:** China is about 95% of refined heavy rare earths (Wood Mackenzie, 2026). The IEA's 2024 figures give China 60% of magnet rare-earth mining and 91% of refined output.
- **Outside China:** Lynas (Malaysia) produced the first non-Chinese Dy oxide in May 2025 and is scaling; MP Materials is developing heavy separation.

### Why replication is slow
Heavy rare earths are chemically almost identical to each other, so separation needs many stages and large reagent flows, plus waste handling (including thorium and uranium where the ore carries them; ionic clays carry much less than hard-rock ores). Clay deposits outside southern China and Myanmar are rare or less rich in heavy elements.`,
deep:`### Physics of the heavy rare earths in NdFeB
In RE₂Fe₁₄B, rare-earth 4f electrons produce the large uniaxial anisotropy. Nd has a favourable sign of the second-order Stevens coefficient for c-axis alignment, and so do Dy and Tb, but their 4f shell anisotropy is stronger (anisotropy field of Dy₂Fe₁₄B is about 15 T at room temperature against about 7 T for Nd₂Fe₁₄B; Tb₂Fe₁₄B higher). The downside is the ferrimagnetic arrangement of heavy rare-earth spin with the Fe sublattice, reducing the net magnetisation.

### Process engineering
Sintered magnets are made by strip casting, hydrogen decrepitation and jet milling to 3-5 µm powder, magnetic alignment, pressing, sintering around 1,050-1,100 °C and annealing. Dy or Tb can be added by alloying (uniform, uses most), or by **grain-boundary diffusion (GBD):** after machining, Dy/Tb fluoride, oxide or hydride is coated on the surface and heat-treated at 800-900 °C so the heavy element diffuses along Nd-rich grain boundaries and forms a core-shell grain structure. This improves H_cJ at a fraction of the heavy-element mass. GBD is now standard for EV traction motors.

### Mining and separation chemistry
Ionic-adsorption clays contain rare earths as exchangeable cations on kaolinite; in-situ or heap leaching with ammonium sulphate at pH 4-5 recovers them with little crushing, but at significant environmental cost (ammonium, tailings, landslides). Precipitation with oxalate or bicarbonate gives a mixed carbonate, which is dissolved and separated by solvent extraction using phosphonic acids (P507) in hundreds of mixer-settler stages, exploiting the lanthanide contraction (gradually smaller ionic radii, changing separation factors only by a factor of about 1.5-2 between neighbours). Oxide is then reduced to metal by calciothermic or molten salt electrolysis.

### Controls and shifts
China's heavy rare earths and magnets are subject to export licensing; US-reported arrivals of Chinese sintered magnets fell by a smaller 38% year on year at the June 2025 trough, later than the Chinese export data. Alternatives include lower-Dy grades, ferrite magnets, and Dy-free designs for motors with better cooling, but none match NdFeB at the same power density. Lynas's Malaysian heavy circuit is the only scaled non-China source, and its output remains small relative to Chinese separation capacity.`}});
N({id:'nd-magnets', parent:'critical-minerals', ord:54, title:'Rare-earth permanent magnets in fab and data-center machinery', short:'Sintered NdFeB magnets make the motors in fans, pumps, robots and stages; China made about 94% of the world\'s permanent magnets in 2024.', tags:'NdFeB neodymium magnets motors linear motor voice coil pumps fans JL Mag Ningbo Yunsheng Proterial TDK VAC China 94 percent',
levels:{
simple:`A permanent magnet holds its field without electricity. The strongest ones, made of neodymium, iron and boron (NdFeB), are about ten times stronger than ordinary fridge magnets, so they allow small, light, efficient motors.

You find them throughout the chip supply chain: in fans, pumps and compressors that cool data centers, in the robots that move wafers, in the linear motors that drive precision stages, and in the voice-coil actuators (small motors that work like a loudspeaker) inside tools. They are also in electric vehicles and wind turbines, which dominate demand.

China made about 94% of the world's permanent magnets in 2024 and refined about 91% of rare earths (International Energy Agency). Magnet factories are concentrated in Ganzhou, Ningbo and Baotou. When China restricted magnet exports in 2025, Chinese-reported magnet exports to the United States in May 2025 were more than 90% below a year earlier, which showed how little slack the rest of the world has. Japan (Proterial, TDK) and Germany (VAC) make high-grade magnets outside China, but at much smaller volume.`,
grad:`### What a sintered NdFeB magnet is
The hard-magnetic phase Nd₂Fe₁₄B has a high saturation magnetisation and large uniaxial anisotropy. A sintered magnet is a fine-grained, aligned compact of this phase with Nd-rich grain-boundary films that isolate grains. Its maximum energy product (BH)max reaches about 400 kJ/m³ for top grades, roughly 10 times ferrite.

### Where the performance matters in this supply web
- **Motors in pumps and fans:** permanent-magnet synchronous motors raise efficiency of chilled-water pumps, CRAH/CDU fans and compressors compared with induction motors.
- **Precision motion:** linear motors and voice-coil actuators for wafer stages and reticle stages, and brushless motors in wafer-handling robots, use magnets with tight tolerances (see [[stage-dynamics-wph]], [[nd-robots]]).
- **Disk drives and sensors:** still a notable consumer of magnets.
Data-center cooling is a small share of total demand compared with EV traction motors.

### Concentration
The IEA (Rare Earth Elements, 2024 data) counts China at 60% of rare-earth mining, 91% of refining and 94% of permanent magnets. Leading Chinese makers include JL Mag, Ningbo Yunsheng and Zhong Ke San Huan; outside China, Proterial (formerly Hitachi Metals) and TDK in Japan and VAC in Germany. Planned downstream capacity outside China (metals, alloys, magnets) was about 18 kt in early 2026 (IEA), led by the United States.

### The 2025 shock
China-reported exports of permanent magnets to the US fell from 689 t in May 2024 to 46 t in May 2025 (Chinese customs), following the introduction of export licensing for medium and heavy rare earths and magnets. Heavy rare earths ([[nd-hree]]) set the high-temperature performance and are the harder bottleneck.`,
deep:`### Manufacturing route and why it is hard to replicate
1. **Alloy:** Nd, Pr, Fe, B (plus Dy/Tb, Co, Cu, Al, Ga) are strip-cast into flakes with controlled microstructure.
2. **Hydrogen decrepitation and jet milling:** hydrogen absorbed by Nd-rich phase embrittles flakes, which are milled by nitrogen jets to 3-5 µm powder under oxygen-free conditions (oxygen above a few thousand ppm destroys performance).
3. **Alignment and pressing:** powder is oriented in a magnetic field of 1.5-2 T and pressed; the degree of alignment sets remanence.
4. **Sintering and ageing:** about 1,050-1,100 °C in vacuum, then 500-900 °C ageing to optimise the grain boundary phase.
5. **Machining and coating:** wire-cutting, grinding, then Ni-Cu-Ni plating or epoxy/phosphate coating, since NdFeB corrodes readily.

The difficulty is not any single step but process control across powder oxygen content, alignment, grain size and grain boundary chemistry, built up through decades of volume manufacturing in China and Japan. Japanese patents (Sumitomo Special Metals / Proterial) on the sintered process shaped the early industry; they expired, and Chinese capacity scaled afterwards.

### Physical limits and alternatives
NdFeB has a Curie temperature of about 310-320 °C and a negative temperature coefficient of remanence (about -0.1%/°C), so motors operating above 100-150 °C need heavy rare earths for coercivity. Alternatives are ferrite (cheap, weak), SmCo (high temperature, costly, cobalt-dependent), and induction or reluctance motors that avoid magnets at the cost of efficiency and size. Bonded NdFeB uses less material but has lower energy product. For stages and robots, performance sets magnets; for cooling pumps and fans, a design change to non-magnet motors is feasible and is one hedging path.`}});
N({id:'nd-gasflow', parent:'fab-specialty-gases', ord:50, title:'Mass-flow controllers, valves and gas sticks', short:'Every process gas reaches the chamber through a mass-flow controller and an ultra-clean valve manifold; accuracy of a few percent of flow sets film uniformity.', tags:'mass flow controller MFC thermal MFC pressure-based Horiba MKS Fujikin Swagelok Ichor Ultra Clean gas stick valves surface mount',
levels:{
simple:`A chipmaking chamber needs the right amount of each gas at the right moment: a few cubic centimetres per minute of one gas, hundreds of another. The part that does this is the mass-flow controller (MFC), a small box that measures how much gas is passing through and adjusts a valve to hold it steady.

MFCs and ultra-clean valves are bolted onto a block called a gas stick or gas panel, which feeds one chamber. A modern etch or deposition tool has a dozen or more sticks. The metal surfaces are polished and welded to avoid leaks and to keep dust, moisture and corrosion out. A tiny leak, or a flow that is a few percent wrong, shows up as a non-uniform film or a mis-shaped etch across the wafer.

A handful of firms dominate: Horiba (Japan), MKS (US), Fujikin (Japan), Swagelok (US), with Ichor and Ultra Clean Technology assembling sticks. Horiba claimed in 2016 more than half of the market for MFCs in chip equipment (Horiba, company claim).`,
grad:`### How an MFC works
A **thermal MFC** splits a small fraction of flow through a heated capillary sensor. Gas flow carries heat downstream, changing the temperature difference between two coil sensors; this signal is proportional to mass flow (the gas's heat capacity times flow). A control valve (piezo or solenoid) closes the loop. Because the reading depends on the gas's heat capacity, every MFC is calibrated for a gas or uses a conversion factor.

**Pressure-based MFCs** use a laminar flow element or a critical-flow orifice with upstream pressure measurement. They are less sensitive to gas type and respond faster, and are standard in ALD where gas must pulse in tens of milliseconds.

### Why it matters
- **Uniformity and repeatability:** etch rate and deposition rate scale with partial pressures, so flow errors of 1% change CD and film thickness. Chamber-to-chamber matching needs MFCs with a few-tenths-percent repeatability.
- **Pulse delivery:** ALD valves open for milliseconds, so valve speed and dead volume govern cycle time and purge efficiency (see [[ald-selflimiting]]).
- **Corrosive gases:** HCl, Cl₂, HBr and fluorides need corrosion-resistant wetted materials (316L electropolished, Hastelloy, nickel).

### Supply
SEMI's 2020 critical-subsystem ranking placed MKS second, Horiba fifth, Ichor seventh and Ultra Clean Technology eighth; the top ten hold about 50% of the subsystem market. Horiba's own claim in 2016 was over 50% of the MFC market. Valve makers include Fujikin (Japan) and Swagelok (US). Equipment makers also rely on these subsystems for the "parts and components" classes that export controls on tools now cover.`,
deep:`### Sensor and control physics
For a thermal MFC the heat transfer between the capillary and gas gives flow Q proportional to ΔT/(c_p·ρ factors); the correction between gases is the gas correction factor (GCF), approximately proportional to 1/(ρ·c_p) for the gas relative to a calibration gas. For complex gases that decompose or adsorb (WF₆, TEOS vapours, SiCl₄) the thermal method is unreliable, so heated, pressure-based or direct-vapour-delivery systems are used. Vapour sources (precursor ampoules) need temperature-controlled lines to avoid condensation.

Controllers have to meet response specifications: settling within about 1 s for steady flow, and tens of ms for pulsed ALD. Zero drift (typically 0.5% of full scale per year) and calibration traceability to a primary standard (flow rate by rate-of-rise or gravimetric methods) drive their cost. In-situ verification (rate-of-rise) lets fabs check an MFC without removing it.

### Gas stick architecture
Modern sticks are built on **modular surface-mount substrates** (the C-seal / W-seal surface-mount approach), replacing welded tube. Components (regulators, filters, shut-off valves, MFCs) are bolted onto a block with metal seals, so a failed MFC can be replaced without cutting weld. The wetted path is electropolished 316L or Hastelloy with surface roughness below about 0.25 µm Ra; leak rates must be below 10⁻⁹ atm·cc/s helium; moisture dry-down to ppb is part of qualification. Particle filters at the point of use (0.003 µm class) remove debris.

### Failure modes
Moisture ingress with chloride or fluoride gases creates acid and corrosion; particulate from valve seats; MFC drift altering process by a few percent; leak at metal-gasket seals after thermal cycling.

### Who supplies, and why replacement is slow
Horiba, MKS and Fujikin supply core components; Ichor and Ultra Clean Technology integrate them into sticks for Applied Materials, Lam and others. Chinese makers (e.g. Sevenstar) are qualifying MFCs and valves for domestic tool makers, and China's localisation share in parts remains low. Replacement is slow because a tool maker must qualify each MFC type and gas calibration on every process recipe.`}});
N({id:'nd-goes', parent:'power', ord:50, title:'Grain-oriented electrical steel for transformer cores', short:'GOES is silicon steel with crystals aligned along the rolling direction; it is the magnetic core of large power transformers and only a few mills in the world make the best grades.', tags:'GOES grain-oriented electrical steel silicon steel transformer core Goss texture Cleveland-Cliffs Nippon Steel JFE POSCO Baowu thyssenkrupp inhibitors',
levels:{
simple:`Every transformer has a magnetic core, a stack of thin steel sheets that guides the magnetic field between its two coils. The steel has to reverse its magnetisation 100 or 120 times per second (the grid runs at 50 or 60 cycles per second) with as little wasted energy as possible. The material built for this is grain-oriented electrical steel (GOES): iron with about 3% silicon, rolled thin and treated so that nearly all its tiny crystals point the same way.

That alignment lets the core carry magnetic flux with very low loss, which matters because a large transformer runs around the clock for decades. Core steel is also a big slice of the cost, about 20% of a transformer's cost according to the Breakthrough Institute, and its price roughly doubled from 2020 to 2024.

Making GOES is a long, delicate chemical and heating process. The United States has just one producer, Cleveland-Cliffs (Butler, Pennsylvania and Zanesville, Ohio), so most core steel and finished cores are imported. Other makers are Nippon Steel and JFE (Japan), POSCO (Korea), Baowu (China) and thyssenkrupp (Germany).`,
grad:`### Why grain orientation works
Iron crystals magnetise most easily along the cube edge <100> direction. In GOES, secondary recrystallisation produces a **Goss texture** {110}<001>, so the easy axis lies along the rolling direction, which is the direction of flux in a wound or stacked core. Silicon (about 3%) raises electrical resistivity, reducing eddy-current loss, and lowers magnetostriction; thin gauges (0.18-0.30 mm) and insulating coatings further reduce eddy currents. Core loss for top grades is about 0.7-1.0 W/kg at 1.7 T and 50 Hz, well below non-oriented steel.

### Why production is concentrated
The process is intricate and slow:
1. Melt and continuously cast a steel with about 3% Si, plus carbon and inhibitors (MnS, AlN).
2. Hot-roll, anneal, cold-roll (often in two stages) to final gauge.
3. Decarburise at about 800-850 °C in wet hydrogen/nitrogen and apply an MgO separator.
4. High-temperature box annealing at about 1,200 °C for days, where secondary recrystallisation selects Goss-oriented grains that consume the matrix.
5. Apply insulating coating and domain-refine (laser scribing or other), then slit.

The sequence needs inhibitors, tight temperature control and know-how developed over decades; yield and orientation quality depend on process recipe, which is proprietary. A Butler-scale new mill costs about $1-2 billion. Commerce counted 13 GOES makers outside the US in 2020, only some able to make the highest-permeability grades.

### Supply picture
Cleveland-Cliffs is the only domestic US producer; its widest coil is 920 mm, narrower than the 932 mm or more that some large cores require. Imports of transformer cores rose from $126 million (2018) to $524 million (2025). Mexico, which supplied 632 of the 2,317 large power transformers above 100 MVA imported by the US in 2025, imports its core steel mainly from China (59% of its GOES imports by value in 2024, 55% in 2025) with Japan most of the rest (UN Comtrade).`,
deep:`### Metallurgical physics
Secondary recrystallisation is abnormal grain growth driven by the competition between surface-energy-favoured Goss grains and a primary matrix stabilised by fine inhibitor precipitates. Inhibitors (MnS/MnSe, AlN, Cu-based) pin grain boundaries, so only grains with favourable boundary mobility (Goss, with a distinct misorientation to the matrix) can grow when pinning weakens at high temperature. The orientation spread (angle to the exact Goss orientation, a few degrees) sets permeability: high-permeability grades (Hi-B) use AlN inhibition and a final heavy cold reduction (about 85-90%) to tighten it. The sequence of inhibitor dissolution during slab reheating at about 1,350-1,400 °C is itself delicate: low-temperature reheating methods (nitriding after cold rolling) have been developed to ease this and increase yield.

### Loss mechanisms
Core loss is the sum of hysteresis loss (proportional to the area of the B-H loop and affected by grain misorientation and impurities), eddy-current loss (proportional to thickness squared over resistivity), and anomalous loss from domain wall motion. **Domain refinement** by laser scribing or mechanical scratches subdivides 180° domains, cutting total core loss by roughly 10%. Tension coatings (phosphate, glassy forsterite plus tension layer) apply stress that also reduces domain width and magnetostriction (noise).

### Product forms
Large power transformers use wound or stacked cores of **grain-oriented** strip, cut with step-lap mitred joints to reduce loss at corners. The width of the coil matters: cores for the largest units use wide strip, so a mill with a narrow line cannot supply all designs. Distribution transformers can alternatively use **amorphous metal** cores, which have lower core loss but are limited by size and cost, supplied mainly by Hitachi (Proterial) and Chinese firms.

### Why transformers and data centers are tied
Grid-scale transformer shortages tie directly to GOES supply, because core steel is the longest-lead, sole-source input at the OEMs. New mills (Baowu's 1.16 Mt/yr line; China's total GOES capacity was 3.26 Mt in 2024) are mostly in China, and Western makers' expansions take years. Mitigation options include grade down-selection, core recycling and longer lead-time orders, but the bottleneck remains materials metallurgy rather than assembly.`}});
N({id:'nd-toolparts', parent:'dep', ord:50, title:'Fab-tool subsystems: the shared building blocks of every process tool', short:'Deposition, etch and implant tools are built around the same few subsystems, bought in from specialists: RF power, vacuum, gas delivery, ceramics and wafer robots.', tags:'subsystems critical components MKS Advanced Energy Edwards VAT Horiba Kyocera NGK Brooks tool parts supply chain',
levels:{
simple:`A chip-making tool such as an etcher or a deposition machine looks like one product from Applied Materials, Lam Research or Tokyo Electron. Inside, much of it is made by specialist suppliers. Almost every one of these tools is built around the same few subsystems:

- **RF power generators** that supply the radio-frequency power that turns gas into plasma, a glowing electrified gas.
- **Vacuum pumps and valves** that empty the chamber.
- **Gas panels** with mass-flow controllers that feed it.
- **Ceramic and quartz parts** that hold the wafer and line the chamber.
- **Robots** that move wafers in and out.

Because the tool makers buy these in, the specialist suppliers form a hidden layer of the supply chain. In 2020 the ten biggest critical-subsystem suppliers held about half of that market (SEMI/VLSI Research), a share that had stayed flat for ten years. Names include MKS, Advanced Energy, Edwards (Atlas Copco), Horiba, Kyocera and NGK. A new tool maker, including any new Chinese one, must qualify every one of these parts, and many of them wear out and have to be replaced on a schedule.`,
grad:`### The five common subsystems
- **RF power and matching:** sustains the plasma (MKS, Advanced Energy, Comet, Daihen).
- **Vacuum (pumps, gauges, valves):** holds 10⁻³ to 10⁻⁶ torr and throttles pressure (Edwards, Pfeiffer, VAT, Ebara).
- **Gas delivery:** meters and routes process gases (Horiba, MKS, Fujikin, Ichor).
- **Ceramics and chamber parts:** hold the wafer and resist plasma (Kyocera, NGK, CoorsTek, Ferrotec).
- **Wafer handling:** transfers wafers between FOUP and chambers (Brooks, Rorze, Kawasaki, Yaskawa).

### Why this layer is a concentration point
1. **Qualification cost.** Each subsystem sits inside a tool with a tight process window; replacing a generator or an electrostatic chuck changes plasma, temperature or contamination behaviour, so the tool maker and the fab re-qualify. For chucks, qualifying a new supplier takes 2-3 years.
2. **Consumables.** Parts such as chamber liners and focus rings erode in plasma and are replaced on a schedule, so supply is a recurring flow, not a one-time build.
3. **Scale.** Vacuum is the largest bill-of-materials item for many tool makers: Edwards, Pfeiffer and VAT together supplied about 55% of the roughly $2.7 billion vacuum-subsystem market in 2020 (SEMI/VLSI Research).
4. **Export-control coverage.** The 2024 US rule extended controls to many equipment parts and components, which adds to the pressure on Chinese tool makers to substitute local subsystems.

### Localisation
Chinese equipment makers (Naura, AMEC, Piotech) rely on domestic subsystems more each year, but the less visible parts, such as high-end RF generators and SiC chamber rings, are the slowest to localise. Chinese-made RF generators supplied under 12% of China's market in 2024 and chuck makers like Kema have delivered only a few chucks.

See the node pages for [[nd-rf]], [[nd-vacuum]], [[nd-gasflow]], [[nd-ceramics]] and [[nd-robots]].`,
deep:`### Anatomy of a process tool (plasma etch as the example)
A chamber is a vacuum vessel with: a gas showerhead (fed by the gas panel through MFCs), an electrostatic chuck on a temperature-controlled pedestal, one or two RF sources (source and bias) with matching networks, a throttle valve and turbo pump on the exhaust with a dry roughing pump behind, plasma-facing parts (liners, focus ring, edge ring, window) and a transfer module with a wafer robot. Cost, uptime and process results are set by these subsystems at least as much as by the tool maker's chamber design.

### How tool makers and suppliers interact
- **Co-development.** The subsystem maker tunes its product to a chamber: RF generators with pulsing patterns and fast frequency tuning for atomic-layer etch; chucks with multi-zone heater arrays and helium backside cooling for CD uniformity.
- **Lock-in through recipes.** Once the process recipe is qualified in a fab, the exact hardware stays. A change of subsystem supplier is thus a process change.
- **Consumable economics.** Parts such as SiC focus rings have defined lifetimes (RF-hours), and fabs plan replacements; for parts like these, the aftermarket matters as much as the original sale.

### Failure modes
Parts drift or fail by particle shedding (cracks in coatings, quartz devitrification), by arcing (RF or chuck breakdown), by leaks (seals, valves) and by contamination (metals from parts released into plasma; yttria or alumina coating flaking). All of these show up as yield excursions rather than as obvious tool crashes, which is why fabs favour known suppliers.

### Concentration
Top ten subsystem suppliers: about 50% of the market in 2020 and flat over a decade (SEMI/VLSI Research), with sub-markets much more concentrated (VAT, a Swiss firm, is reported to hold around 75% of semiconductor vacuum valves). Chinese, Korean and Taiwanese attempts to source vacuum products locally have largely failed (SEMI, 2021). The deep structure is the combination of precision, process lock-in and slow qualification, not any single technology.

Related: [[etch]], [[dep]], [[equip-vendors]].`}});
N({id:'nd-rf', parent:'plasma', ord:50, title:'RF power generators and matching networks', short:'Plasma tools are driven by RF generators and impedance-matching networks; a few firms (MKS, Advanced Energy, Comet, Daihen, Trumpf Huettinger) supply nearly every tool maker.', tags:'RF generator matching network 13.56 MHz plasma source bias pulsing MKS Advanced Energy Comet Daihen Trumpf Huettinger Kyosan',
levels:{
simple:`To turn a gas into a plasma, a chamber needs radio-frequency (RF) electrical power, much like a very strong radio transmitter pointed into the chamber. The device that produces it is an RF generator, usually the size of a pizza box to a small cabinet, delivering hundreds of watts to tens of kilowatts.

Plasma does not accept power smoothly. Its electrical load changes constantly as gas flow, pressure and chemistry change, so a second box called a matching network adjusts itself (in milliseconds to a fraction of a second) to stop power reflecting back.

Precise power control matters. How hard and how directionally ions hit the wafer sets how deep, how straight and how selective an etch is. Modern etch uses pulsed RF at several frequencies at once.

A small group of specialist firms supply nearly every tool maker: MKS and Advanced Energy (US), Comet (Switzerland), Daihen and Kyosan (Japan) and Trumpf Huettinger (Germany). In 2020 MKS ranked second and Advanced Energy fourth among all critical-subsystem suppliers (SEMI). Chinese RF generators supplied under 12% of China's own market in 2024, up from 1-5% in 2021.`,
grad:`### What the generator and matcher do
A plasma chamber is a nonlinear, time-varying load. Source power (typically 13.56 MHz, 27/40/60 MHz or 2-3 MHz, and ICP sources at 2 MHz-13.56 MHz) creates the plasma density; **bias** power (400 kHz to 13.56 MHz) accelerates ions toward the wafer. See [[plasma-ccp-icp]] and [[plasma-sheath-ied]] for why the frequency choice shapes the ion energy distribution: low-frequency bias gives high-energy ions with a broad distribution, while high frequency gives narrower ones.

The **matching network** is a variable capacitor-inductor circuit (vacuum variable capacitors or electronically tuned) that transforms the plasma impedance to the generator's 50 Ω, so forward power is delivered rather than reflected. Modern systems replace slow mechanical matching with **frequency tuning** and fast electronic matching, which settle in microseconds to milliseconds.

### Why it is a process-defining part
- **Pulsing:** modulating RF at kHz rates (duty cycles of 10-90%) reduces charging damage and gives separate control of radical and ion fluxes, essential for high-aspect-ratio etch (see [[hare]]).
- **Power:** high-aspect-ratio memory etch needs bias of tens of kW at low frequency, plus tight control of ion energy.
- **Repeatability:** chamber matching between tools requires delivered power within about 1%, with calibrated sensors (VI probes).

### Supply
MKS, Advanced Energy, Comet, Daihen, Kyosan and Trumpf Huettinger are named as the leaders (Advanced Energy's 10-K lists Comet, Daihen, MKS and Trumpf Huettinger as competitors). Advanced Energy builds mainly in the Philippines, Malaysia and Mexico; Comet's plasma-control division (Flamatt, Switzerland) reported CHF 257.1 million sales in 2025. In China, domestic makers such as Hengyunchang grew revenue 3.4 times between 2022 and 2024 (RMB 158 million to 541 million) while running above 100% capacity utilisation.`,
deep:`### Electrical engineering in the generator
RF generators use **LDMOS or GaN power amplifiers** (increasingly GaN-on-SiC for efficiency) in combiner trees to reach kW levels, followed by low-pass filters and directional couplers measuring forward and reflected power. Digital control loops hold output with accuracy below 1%. Generators must survive severe mismatch (high VSWR) during plasma ignition and extinction, so they include fast protection and "power foldback". At 60 MHz or above, cable length and connector parasitics matter and **direct-mount** generators near the chamber are common.

### Matching physics
Plasma at the powered electrode presents an impedance of a few ohms with a substantial reactive component. An L-type network with two variable capacitors transforms this to 50 Ω; the tune takes a time set by motor speed (hundreds of ms for mechanical), so pulsed processes use **fixed matches with generator frequency tuning** (±5% around 13.56 MHz) or electronically switched capacitor banks. When multiple frequencies drive the same electrode, **isolation filters** protect each generator from the others' power, and intermodulation products appear, so filter design is non-trivial.

### Process interaction
- **Ion energy distribution:** bias frequency sets the IEDF width; **tailored waveforms** (non-sinusoidal voltage pulses, kV amplitude) give narrow peaks at target energies, an active area for ALE and HAR etch (see [[ale]]).
- **Source and bias coupling:** plasma density and sheath voltage are not fully independent in CCP chambers, so dual-frequency CCP uses high frequency for density and low for bias.
- **Chamber matching:** power delivered to plasma differs from generator output by losses in cables and matchers; calibrating delivered power at the electrode across tools prevents etch-rate or CD offsets.

### Failure modes
Arcing at chuck or window, matcher component aging (vacuum capacitor leaks), RF cable damage, harmonics causing process drift, and sensors drifting out of calibration.

### Supply structure and localisation
The product combines power electronics, control firmware and plasma know-how. Tool makers qualify against a few suppliers; export controls on chipmaking equipment parts have pulled Chinese tool makers toward local RF suppliers (still under about 12% of China's market in 2024). Advanced Energy no longer manufactures in Zhongshan, China; its large factories are in the Philippines, Malaysia and Mexico.`}});
N({id:'nd-vacuum', parent:'dep', ord:51, title:'Vacuum pumps, valves and the exhaust train', short:'Dry pumps, turbopumps and ultra-clean valves make the vacuum in every etch, deposition and implant chamber; Edwards, Pfeiffer and VAT held 55% of the market in 2020.', tags:'vacuum pump dry pump turbomolecular Edwards Pfeiffer VAT Ebara Kashiyama throttle valve abatement subsystem',
levels:{
simple:`Most chip steps happen in a vacuum: the chamber is pumped down to a tiny fraction of normal air pressure so that stray air does not react with the wafer and so that plasma and ion beams travel freely.

Two kinds of pumps work in series. A dry pump (a set of interlocking screws or claws with no oil) removes the bulk of the gas and also handles the harmful by-products. A turbomolecular pump, a stack of very fast spinning blades, takes over at low pressure and removes the last molecules. Between pump and chamber, fast valves hold the pressure steady.

Because process gases can be toxic, corrosive or even solid-forming, the pump exhaust goes next to an abatement unit that burns or scrubs it.

Vacuum is a large share of a tool's parts bill, and a small set of firms dominates. Edwards (Atlas Copco), Pfeiffer Vacuum and the Swiss valve maker VAT together supplied about 55% of the roughly $2.7 billion semiconductor vacuum market in 2020 (SEMI/VLSI Research). Attempts by Chinese, Korean and Taiwanese users to buy locally have mostly failed.`,
grad:`### Why chipmaking needs vacuum
- **Mean free path:** at 10 mTorr a molecule travels a few millimetres before colliding; at 10⁻⁶ torr, metres. Ion implanters and PVD need long free paths, while plasma etch needs low pressure to get directional ions.
- **Purity:** residual water and oxygen oxidise metals; load-locks and transfer chambers keep partial pressures low.
- **Plasma stability:** pressure is a process knob, set by throttling the exhaust.

### Pump types
1. **Dry roughing pumps** (screw, claw, Roots stages) compress gas from the chamber to atmosphere without oil, so there is no backstreaming. Process pumps run hot (above 100 °C) so by-products such as ammonium chloride or silicon-containing powders do not condense inside.
2. **Turbomolecular pumps** impart momentum to molecules via blades spinning at 20,000-90,000 rpm, achieving 10⁻⁶-10⁻⁸ torr; magnetic bearings avoid oil.
3. **Cryopumps** (for PVD and implant) trap gas on a surface at about 10-15 K.

### Valves and gauges
Throttle (pendulum) valves control conductance to set pressure; gate valves isolate chambers. VAT is reported to hold around 75% of semiconductor vacuum valves (end-2023). Capacitance manometers measure pressure independent of gas type.

### Supply
European vendors (Edwards, Pfeiffer, VAT) supplied over 60% of vacuum subsystems in 2020; Japanese suppliers (Ebara, Kashiyama) about 22%. The subsystem is the biggest bill-of-materials item for chip-equipment makers. Manufacturing has moved partly to Southeast Asia and Korea, near customers.`,
deep:`### Pumping physics
Chamber pressure P settles where gas throughput Q = S_eff·P, with the effective pumping speed S_eff = (S⁻¹ + C⁻¹)⁻¹ set by the pump speed S and the conductance C of the line and throttle valve. In the viscous regime (above ~0.1 torr) conductance scales with pressure; in the molecular regime it is geometric. Process chambers run in the transition regime (mtorr to tens of torr), so pump and plumbing design affects flow uniformity and gas residence time, which for plasma processes governs radical dwell time and by-product redeposition.

### Hard cases
- **Deposition by-products:** TEOS, silane and TiCl₄/NH₃ processes make powders (SiO₂, NH₄Cl) that clog pump stages, so pumps use heated bodies, N₂ purge and sometimes inline traps. **Dry pump life** is often limited by these deposits and by corrosion from halogens.
- **Pumping corrosive plasmas:** metal etch (Cl₂, BCl₃), poly (HBr), and CVD clean (NF₃) require corrosion-resistant coatings and purges.
- **Hydrogen:** low-mass H₂, used in EUV, is hard to pump with ordinary turbopumps because compression ratio falls with molecular mass, so specific pump stages are used (see [[nd-hydrogen]]).
- **Implant:** high gas load of hydrides (AsH₃, PH₃) with flammable and toxic gas handling; cryopumps regenerate periodically.

### Exhaust and abatement
After the pump, a point-of-use abatement (thermal, plasma or wet scrubbing) destroys PFCs (CF₄, NF₃, C₂F₆) and toxic hydrides; destruction efficiency matters for greenhouse-gas emissions (see [[fab-abatement]], [[env-ghg]]).

### Why it is hard to replicate
A semiconductor pump is judged on mean time between failures under nasty chemistry, vibration (pump-induced vibration disturbs lithography and metrology), power use and footprint. Reliability data accumulates over years in customer fabs. Edwards, Pfeiffer, Ebara, Kashiyama and Busch dominate; Chinese suppliers are working to qualify dry pumps and valves, but SEMI's 2021 report noted that local sourcing attempts by Chinese, Korean and Taiwanese end users have largely failed.`}});
N({id:'nd-ceramics', parent:'etch', ord:50, title:'Ceramic parts and electrostatic chucks', short:'Alumina, aluminium-nitride and yttria ceramics hold the wafer and line plasma chambers; Japanese firms lead a roughly $1.1 billion chuck market and qualifying a new supplier takes 2-3 years.', tags:'electrostatic chuck ESC alumina aluminum nitride yttria ceramic heater Kyocera NGK Shinko Toto CoorsTek Ferrotec Johnsen-Rahbek Coulomb',
levels:{
simple:`Inside an etch or deposition chamber the wafer sits on a ceramic disc called an electrostatic chuck. It grips the wafer with static electricity, the same effect that makes a balloon cling to a wall, so the wafer stays flat and no metal clamp touches it. The chuck also carries cooling channels and heaters, because plasma heats the wafer and every degree of temperature variation across it changes the result.

Ceramics are used because they stand up to heat, are electrical insulators, and survive aggressive plasma that would eat metal. Other ceramic parts include chamber liners, gas showerheads, rings and tubes, often made of alumina, aluminium nitride or coated with yttrium oxide.

The chuck market was about $1.1 billion in 2023 and is forecast to reach $1.7 billion by 2030 (market briefing, 2025). Japanese firms dominate: Kyocera, NGK Insulators, Shinko Electric and Toto, with CoorsTek (US) and Ferrotec. One market report puts Japan at about 85% of world chuck production. Qualifying a new chuck supplier takes 2-3 years, and Chinese maker Kema had delivered just over ten chucks by the end of 2024.`,
grad:`### How an electrostatic chuck works
A buried electrode inside a dielectric puck is held at several hundred to a few thousand volts relative to the wafer. In a **Coulombic** chuck (a good insulator such as high-purity alumina) the clamping force comes from charge induced across the dielectric. In a **Johnsen-Rahbek** chuck (a slightly conducting ceramic, e.g. doped alumina or AlN at the operating temperature), charge leaks to the interface and the thin gap gives a stronger force at lower voltage but slower release. Helium is fed behind the wafer at a few to tens of torr for thermal contact.

### Why the material is ceramic and why it is hard
- **Thermal control:** aluminium nitride has a thermal conductivity of 150-200 W/m·K (alumina about 25-30), so heat spreads evenly; multi-zone heaters (dozens to hundreds of zones) tune the radial and azimuthal temperature to fractions of a degree, which sets CD uniformity.
- **Flatness and surface:** the surface carries mesas and a micro-textured pattern so that backside particles and wafer contact stay low.
- **Plasma resistance:** chamber parts are sprayed or sintered in yttria (Y₂O₃) or Y-Al-O compounds, which form involatile fluorides in fluorine plasmas and shed fewer particles than alumina.
- **Dimensional precision:** bonded, brazed layers (ceramic to metal base) must stay flat through thermal cycling over years.

### Supply
Nine of the 18 leading chuck makers in one 2025 briefing are Japanese (Shinko, NGK, Kyocera, Toto and others). Another report puts Japan at about 85% of world chuck production and China's chuck market at about $108 million. CoorsTek (US headquarters, Japanese plants) and AGC supply the CVD silicon-carbide etch rings that no Chinese maker had qualified at 12-inch by the report date (see [[nd-focusring]]).`,
deep:`### Ceramic processing
Powder processing (high-purity Al₂O₃, AlN with Y₂O₃ sintering aids) is followed by tape casting or pressing, binder burnout, and sintering (alumina at about 1,600 °C; AlN at about 1,800 °C in nitrogen). Multilayer chucks are laminated with screen-printed tungsten or molybdenum electrodes and heater traces co-fired within the ceramic (HTCC) or built by brazing/diffusion-bonding a ceramic top to a metal or ceramic base. Flatness after grinding and lapping is typically in the micron range, with mesa heights of a few microns.

### Performance parameters
- **Clamping force** (typically a few to tens of Torr equivalent) and de-chucking time (residual charge).
- **Temperature uniformity:** below ±0.5 °C across a 300 mm wafer for critical etch; response of the heater array is part of etch feedback control.
- **Particle adders** at 0.1 µm size: arcing, wafer back-side scratches and coating flakes.
- **Breakdown voltage** and leakage, which drift with temperature and ageing.
- **Corrosion life:** yttria coatings (plasma spray or aerosol deposition) and Y₂O₃ bulk, or yttrium oxyfluoride formed in situ, decide months between wet cleans.

### Failure modes
Dielectric breakdown and arcing (leading to wafer damage), bond delamination from thermal cycling, charge-induced de-chucking failures (wafer sticking or popping), erosion changing surface texture and helium leak rates, and contamination (Na, Fe from ceramic impurities causing metal contamination on wafer back).

### Competitive dynamics
Japanese suppliers have decades of process data and bonded-structure know-how, and chucks are co-developed with tool makers (Lam, Applied, TEL). A chuck swap changes the thermal profile of the chamber, so the fab and tool maker must re-qualify the process: 2-3 years is typical. Chinese makers are starting to qualify: Kema's 12-inch etch-tool parts have passed qualification at Naura and AMEC with small-batch shipments as of June 2026, though its chuck deliveries by end-2024 were just over ten (see [[nd-focusring]]). High-power, high-voltage chucks for high-aspect-ratio memory etch are the hardest category because of the very high bias power and temperature uniformity demands.`}});
N({id:'nd-robots', parent:'fab-amhs', ord:50, title:'Wafer-handling robots inside process tools', short:'Vacuum and atmospheric robots shuttle wafers between the FOUP and the process chambers; they must move fast, stay clean and place wafers within fractions of a millimetre.', tags:'wafer handling robot EFEM vacuum robot transfer chamber end effector Brooks Rorze Kawasaki Yaskawa Daihen SCARA',
levels:{
simple:`Inside every process tool a robot arm picks up wafers, one at a time, and places them where they need to go. A wafer carrier (a FOUP) docks at the front of the tool. An atmospheric robot in a small clean enclosure pulls a wafer out of the carrier and passes it to a load-lock, a small chamber that pumps down like an airlock. A second robot, in a vacuum chamber at the centre of the tool, then moves the wafer into each process chamber.

These robots must be extremely clean (no particles, no oil), fast (to keep the expensive chambers busy), and precise (placing a 300 mm wafer within a fraction of a millimetre, with no scratches). In vacuum they cannot use ordinary lubricants, and sometimes they work in heat or corrosive gas.

Suppliers include Brooks Automation (US), the best-known vacuum-robot maker, plus Japanese firms Kawasaki, Yaskawa, Rorze and Daihen. Brooks's semiconductor automation business had about $613 million revenue in the 12 months to June 2021 before it was sold and now operates privately under the Brooks name.`,
grad:`### Two robot layers
1. **Atmospheric (EFEM) robots:** in the Equipment Front End Module, a SCARA-type arm or linear-track robot moves wafers between the FOUP (see [[fab-foup]]), aligner and load-lock inside a clean, filtered airflow (see [[fab-ffu-airflow]]). Rorze, Yaskawa, Kawasaki and Daihen are common suppliers.
2. **Vacuum robots:** in the central transfer chamber of a cluster tool, a sealed arm (often with a magnetic-fluid or magnetically coupled drive, so no lubricated seals in vacuum) serves 4-6 process chambers. Brooks is the best-known supplier.

### Key requirements
- **Particles:** wafer contact only at the back, edge-grip or vacuum-grip end effectors; no sliding contacts that shed.
- **Throughput:** the robot cycle (swap) must match chamber time; dual-arm designs swap a processed wafer for a new one with a single motion.
- **Placement accuracy and repeatability:** tens of microns; active centring with sensors compensates for wafer offset.
- **Environment:** hot wafers (up to 400-600 °C in some deposition) need ceramic end effectors; corrosive environments need coated parts.
- **Auto-teaching:** the robot learns station positions automatically to reduce downtime.

### Why it is a supply-web node
Every tool leaving a tool maker has these robots, and tool makers rely on a small set of suppliers. Brooks supplies vacuum robots and contamination-control systems to equipment makers. The robots are part of the 'critical subsystem' market of which the top ten suppliers hold about half (SEMI/VLSI Research, 2020), and are among the components covered by the December 2024 US equipment-parts rule.`,
deep:`### Mechanics and drives
Vacuum robots use frog-leg, dual-arm or four-link kinematics driven by concentric shafts. To avoid sliding seals, designs use **ferrofluidic feedthroughs** (a magnetic fluid forms a liquid seal around a rotating shaft) or **direct magnetic coupling** across a thin vacuum barrier, with motors outside the vacuum. Newer direct-drive designs put the motor stators outside a sealed can with rotors inside, removing shafts. Encoders and absolute position sensing reach micron-level resolution.

### Sensors and calibration
Wafer centring uses optical sensors that detect the wafer edge during transfer; a controller computes offset and corrects at placement, so run-to-run misplacement does not scrape chamber parts. Mapping sensors detect wafers in slots. Auto-calibration (e.g. touching reference pins) sets station coordinates; thermal expansion of the transfer chamber requires compensation.

### Contamination and reliability
Wafer backside contact generates particles, so end effectors use low-friction pads (silicone or elastomer at low temperatures; ceramic or quartz at high temperature) with vacuum or edge-grip. Mean cycles between failures run into tens of millions; bearings and belts are wear parts. In high-temperature (above 400 °C) vacuum robots, thermal management and thermal expansion of arms limit positioning.

### Next-generation needs
- **Speed:** higher throughput (greater than 100 wafers/hr per tool) means faster arms with vibration control.
- **Larger parallelism:** more chambers per platform, longer arms.
- **Cleaner motion:** magnetically levitated planar-motor transport (levitated carriers) in vacuum for particle-free movement.
- **Wafer-level hygiene:** 300 mm wafers are fully standardised, so the hardware is stable, but wafer warp from 3D NAND and advanced packaging (thin, warped wafers) complicates gripping.

### Supply and localisation
Brooks (vacuum), Rorze (EFEM and sorters), Yaskawa, Kawasaki, Daihen, plus Korean and Chinese suppliers. The market is not as tightly concentrated as vacuum or RF, but robots require long reliability histories, so tool makers dual-source slowly. Chinese tool makers have been qualifying domestic robot and EFEM suppliers alongside domestic RF and chuck suppliers.`}});
N({id:'nd-duv', parent:'scanner', ord:50, title:'DUV immersion scanners (ArF immersion)', short:'Argon-fluoride immersion scanners print most of the critical layers that are not EUV; ASML dominates, with Nikon and Canon small outside.', tags:'DUV ArF immersion scanner ASML NXT 1980i 2000i Nikon Canon 193 nm water installed base servicing',
levels:{
simple:`Before EUV, and still on most layers today, chips are patterned with deep-ultraviolet (DUV) light at a wavelength of 193 nm, produced by an argon fluoride laser. The key trick of the modern machine is immersion: a thin film of ultrapure water between the final lens and the wafer, which makes the lens focus finer detail.

An immersion scanner exposes a wafer by moving a mask (the stencil that carries the circuit pattern) and the wafer in step while a slit of light scans across. It is about the size of a bus, costs tens of millions of dollars, and places each layer on the wafer to within a few nanometres of the layers beneath.

ASML (Netherlands) dominates the market. Nikon and Canon (Japan) make smaller numbers. Even leading-edge chips use many more DUV exposures than EUV ones, and DUV scanners are the workhorse of memory and mature-node factories too.

ASML's China president put its installed base of lithography and metrology systems in China at nearly 1,400 by the end of 2023 (a company projection, Nov 2023 interview). Since September 2024 a Dutch licence is required for spare parts, software and technology to service the top NXT:1970i and 1980i scanners there.`,
grad:`### What defines the machine
- **Wavelength and NA:** 193 nm, with NA up to 1.35 using water (n = 1.44) between the lens and the wafer (see [[immersion-physics]], [[rayleigh-k1]]). Single-exposure resolution is about 38-40 nm half-pitch; multipatterning (see [[multipat]]) extends this.
- **Throughput:** about 250-300 wafers per hour for the latest NXT:2000i class, set by stage acceleration and dose (see [[stage-dynamics-wph]]).
- **Overlay:** matched-machine overlay of 1.5-2 nm or better (see [[overlay-alignment]]).
- **Light source:** ArF excimer laser at 4-6 kHz (see [[excimer]]).

### Industry structure
ASML builds the projection optics via Carl Zeiss SMT; Nikon and Canon make their own lenses. The scanner is an integration of laser, illuminator, projection lens, two stages, alignment and wafer-level metrology, and thousands of supplier parts. Because each machine is tuned over months in the fab and calibrated to reference wafers, the installed base is sticky.

### China context
ASML counted nearly 1,400 lithography and metrology systems installed in China by end-2023 (a projection; an earlier narrower count said over 1,000), and has more than 2,000 staff in China, about half field service engineers. Since September 2024 a licence is required to service NXT:1970i and 1980i; ASML's 2025 annual report assumes that 33% of the machines it no longer services stay in use. Routine correction loops keep running without ASML, but after a major part swap the scanner must be recalibrated against ASML-made reference wafers, and no public data show how quickly an unserviced scanner drifts.`,
deep:`### Architecture
A modern ArF immersion scanner (twin-stage) has: an ArF laser (about 60-120 W average) feeding a beam delivery and illuminator that shapes the pupil (conventional, annular, dipole, freeform via programmable mirror arrays); the reticle stage scanning at 4× the wafer-stage speed (4× reduction); a projection lens of about 30 elements (a catadioptric or purely refractive design with CaF₂ and fused-silica elements); and a dual wafer stage, in which one stage is measured (alignment, levelling) while the other is exposed, doubling throughput.

### Immersion hardware
Water is confined under the lens by an **immersion hood** with air-knife and porous-plate meniscus control. The challenges are bubbles and droplets (defects), water temperature stability to millikelvin (refractive-index change), and a top-coat or hydrophobic resist for scan speeds at which water would otherwise leave a film. Water-mark defects and the scan speed limit the achievable stage speed (see [[nd-track]] for the resist side).

### Control
Overlay depends on interferometer or encoder metrology (see [[wafer-stage-metrology]]), alignment with diffraction marks, and corrections for lens heating ([[lens-aberrations-heating]]) and wafer heating. Focus control (see [[level-sensing-focus]]) holds the wafer within tens of nm of best focus (depth of focus is about 100 nm).

### Service and calibration
Each scanner is calibrated against reference wafers and matched to the other tools in the fab. Parts such as pellicles, lasers, lens-heating actuators and stage components wear and are swapped by field engineers. A major swap requires recalibrating to reference standards held by the vendor. That is why servicing, not only hardware, is a dependency.

### Competitors and market
ASML's NXT immersion series (1970i, 1980i, 2000i and later), Nikon's ArF immersion scanners, and Canon's i-line and KrF steppers and nanoimprint tools. Nikon and Canon are small outside Japan and mature nodes. SMEE in China makes 90 nm-class dry scanners and is working towards immersion (see [[immersion-duv-china]]).`}});
N({id:'nd-track', parent:'resist', ord:50, title:'Coater/developer tracks', short:'Tracks spin photoresist onto wafers, bake them and develop the exposed pattern; for EUV they are wired directly to the scanner, and Tokyo Electron supplies nearly all of them.', tags:'track coater developer Tokyo Electron TEL SCREEN SEMES Kingsemi spin coat bake develop inline scanner CLEAN TRACK',
levels:{
simple:`Lithography is not just the scanner. Around it sits a machine called a track (or coater/developer) that does everything to the wafer before and after exposure.

Before exposure, the track spins the wafer and drops on photoresist, the light-sensitive coating, which spreads into a layer only tens of nanometres thick. Then it bakes the wafer. After the scanner has exposed the pattern, the wafer goes back to the track to be baked again and washed with developer liquid, which dissolves the exposed (or unexposed) parts and leaves the pattern in relief.

The track is physically bolted to the scanner, and wafers pass between them automatically in a continuous flow. For the newest EUV scanners the pairing is tight: the track must be co-qualified with ASML's machine. Tokyo Electron (TEL) supplies nearly all coater/developers used with EUV scanners; one 2025 company-estimate puts its share of the global coater/developer market at about 91% (Shared Research), though such figures are press and company claims, not audited data. SCREEN, SEMES (Korea) and Kingsemi (China) are the other makers.`,
grad:`### What the track does (in order)
1. **Prime:** HMDS vapour or a bottom anti-reflective coating (BARC) improves adhesion and controls reflections.
2. **Coat:** the wafer is spun at hundreds to thousands of rpm; resist dispensed at the centre spreads by centrifugal force, and film thickness is set by spin speed and solvent evaporation (thickness ∝ ω^(-1/2)). Thickness uniformity must be about 0.5 nm or better.
3. **Soft bake (PAB):** drives off solvent.
4. **Expose** in the scanner.
5. **Post-exposure bake (PEB):** in chemically amplified resists, acid diffuses and catalyses deprotection; temperature control to about 0.1 °C and time control set CD (see [[car-resist]], [[acid-diffusion-blur]]).
6. **Develop:** TMAH (2.38%) puddle or spray dissolves resist; rinse and dry, avoiding pattern collapse (see [[clean-single-wafer]]). Negative-tone development uses organic solvents.

### Why the track and scanner are coupled
The wafer must move scanner-to-track within a fixed time because the post-exposure delay affects acid chemistry (airborne amines poison the acid) and thermal history. Inline coupling with filtered, amine-free air and minimal queue time protects CD uniformity. EUV resist also has tighter defect specs (stochastics, see [[stochastic-defects]]), so process details of coat, bake and develop are co-optimised with ASML and resist suppliers.

### Market
TEL has about 91% of the global coater/developer market on 2025 company estimates (Shared Research) and reportedly close to 100% of coater-developers paired with EUV scanners (TrendForce, citing Nikkan Kogyo Shimbun and Commercial Times). Other makers are SCREEN Semiconductor Solutions (Japan), SEMES (Korea, supplying Samsung) and Kingsemi (China). TEL's position in EUV comes from co-development history, not a technology monopoly.`,
deep:`### Process physics
**Spin coating:** Emslie-Bonner-Peck theory describes thickness as set by balance of centrifugal outflow and evaporation: h ∝ ω^(-1/2) (with viscosity and solvent evaporation rate). For EUV resist films of 20-40 nm, solutions are dilute and the dispense is optimised (pre-wet, dynamic dispense) to minimise consumption and defects, because EUV resists cost very much per litre.

**Bake plates:** multi-zone hot plates with proximity gaps hold temperature uniformity to roughly 0.1 °C or better during PEB. The temperature step-response determines effective acid diffusion length (about 5-10 nm). Developing uses a TMAH puddle with controlled dissolution kinetics; dissolution contrast determines line-edge roughness. Rinse and drying must avoid surface-tension pattern collapse for tall, narrow lines, using surfactant rinses or supercritical processes in the extreme.

### Metal-oxide and dry resists
Tin-oxo resists ([[metal-oxide-resist]]) are spin-coated and developed similarly but need special handling (moisture-sensitive; metal contamination controls and dedicated modules to avoid cross-contamination in tools). Dry resists ([[dry-resist]]) move coating and development into vapour-phase deposition and dry development modules, which could change the track's role.

### Immersion interface
In immersion lithography, resist or top-coat must hold a contact angle that stops water droplets escaping at scan speed; post-exposure rinse steps remove water-marks. Tracks integrate wafer edge-bead removal, backside cleaning and particle checks.

### Competitive and control aspects
Tracks must be matched to a given scanner model through a "scanner interface" (wafer handoff protocol, timing), and every scanner vendor certifies track partners. In EUV the only broadly qualified partner has been TEL. Chinese suppliers (Kingsemi) offer tracks for DUV-era layers; SEMES supplies Samsung. Replacement is slow: because a coat-develop recipe tuned on one machine shifts when moved to another, the resist supplier, track and scanner qualify together.`}});
N({id:'nd-collector', parent:'euvsource', ord:50, title:'The EUV collector mirror', short:'A dinner-plate-sized ellipsoidal mirror gathers EUV light from the tin plasma and focuses it into the scanner; keeping it clean sets source uptime.', tags:'collector mirror EUV ellipsoidal multilayer Zeiss intermediate focus tin contamination lifetime reflectivity hydrogen cleaning',
levels:{
simple:`The tin plasma in an EUV source radiates light in all directions. To use it, a very large curved mirror sits right next to the plasma and gathers the light into a beam that heads into the scanner. This is the collector. It is well over half a metre across and shaped like part of an ellipse: the plasma sits at one focus and the light is brought to a point at the other, called the intermediate focus.

The collector has a hard life. It sits close to the plasma, with tin vapour, fast ions and heat coming at it, and it does not work like a normal mirror: EUV light is absorbed by almost everything, so the mirror is built from dozens of ultra-thin alternating molybdenum and silicon layers that reflect by interference.

If tin settles on it, reflectivity drops and the whole scanner loses light. Hydrogen gas flows across the mirror to carry the debris away and clean it, but over time the mirror degrades and must be replaced, which stops the source. Carl Zeiss SMT (Germany) makes the collector.`,
grad:`### Function and geometry
The collector is a normal-incidence **ellipsoid of revolution** (about 0.6-0.7 m diameter) coated with a Mo/Si multilayer (about 40-50 bilayers of period ~6.9 nm; see [[mosi-multilayer]], [[bragg-condition-euv]]). The plasma is at the first focus, the intermediate focus at the second. Because the plasma emits into about 2π sr, a large collection angle is needed. Its peak reflectivity is about 60-70% in the best case, and the usable collected EUV power (after other losses) determines wafer throughput (see [[euv-optical-throughput-budget]]).

### Lifetime limits
- **Tin deposition:** a tin layer of even a few nanometres absorbs EUV and lowers reflectivity; non-uniform deposits distort the beam.
- **Ion sputtering and implantation:** fast tin ions and H⁺ erode or damage the capping layer.
- **Thermal load:** absorbed EUV and out-of-band light heat the mirror, so it is water-cooled from behind.
- **Blistering:** hydrogen diffusing into the multilayer can form blisters (see [[nd-hydrogen]]).
Mitigation includes the hydrogen flow described in [[debris-h2-mitigation]], buffer-gas flow geometry, magnetic or gas-curtain debris deflection, and in-situ hydrogen-radical cleaning.

### Why it matters for the supply chain
The collector is an ASML-Zeiss part; there is no alternate source. Replacement or refurbishment interrupts the source, so source availability (uptime), not only power, becomes a fab metric. Zeiss SMT is ASML's sole supplier of key optics, and ASML's output is limited by Zeiss capacity (ASML 2025 annual report).`,
deep:`### Optical design and tolerances
A collector must hit the intermediate focus within a small spot, so surface form accuracy is sub-nanometre to nanometre RMS on a metre-class aspheric ellipsoid (the substrate choice trades low thermal expansion against heat removal; see [[nd-glass]] for the low-expansion glasses used elsewhere in the optics). Mid-spatial-frequency roughness scatters light out of the beam, so surface finishing, e.g. ion-beam figuring and magnetorheological polishing, matters. Because the plasma is not a point source and its position fluctuates, collector design accounts for plasma shape and drift.

### Multilayer details
For a collector at varied incidence angle, the multilayer period is **graded laterally** so that the Bragg condition holds at 13.5 nm at each point (period varies by several percent from centre to edge). A capping layer (Ru or similar) and diffusion barrier layers (B₄C or C interlayers) preserve reflectivity and stability. Out-of-band radiation (infrared from the CO₂ laser at 10.6 µm; DUV) is suppressed by a **grating or spectral-purity filter** structure on the collector surface, so the 10.6 µm laser light is not reflected into the scanner.

### Contamination chemistry
Tin deposits form from neutral atoms, droplets and ions. Hydrogen gas flow and hydrogen radicals convert tin to SnH₄, which is removed. But tin hydride can decompose on hot surfaces, and carbon or oxygen contaminants form oxides and carbides that hydrogen does not clean, so the collector is a balance between sputter erosion, redeposition and cleaning rates. Surface condition is monitored through reflectivity trends, and source operation (droplet frequency, prepulse settings; see [[prepulse-conversion-efficiency]]) is tuned to reduce debris.

### Operations
Replacement of the collector module is a scheduled maintenance event; lifetime targets are measured in billions of laser pulses and in months of operation. Collector lifetime and source uptime are major levers on effective cost per wafer pass, and they gate high-volume adoption in fabs. Zeiss makes the collector at Oberkochen, and ASML tunes the source around it.`}});
N({id:'nd-euvill', parent:'euvoptics', ord:50, title:'The EUV illuminator', short:'A train of mirrors with many hundreds of tiny facets shapes EUV light into the exact angular pattern and uniform intensity needed to illuminate the mask; Zeiss SMT is the only maker.', tags:'EUV illuminator fly-eye field facet mirror pupil facet mirror Zeiss illumination pupil uniformity',
levels:{
simple:`The light that leaves the source is a messy blob. Before it reaches the mask (the stencil for the circuit pattern), it must be reshaped so that every point on the mask gets the same intensity and light arriving from exactly the right range of angles. That job belongs to the illuminator.

In EUV, no lenses work, so the illuminator is made of mirrors. The key components are two arrays of small mirror facets. The first array chops the beam into many pieces; the second array arranges where each piece goes, so the pieces overlap on the mask to make a smooth, evenly lit stripe. By choosing which facets point where, the scanner can create different illumination shapes (ring, dipole, quadrupole) that print different patterns best.

Carl Zeiss SMT (Germany) is the only supplier; ASML says Zeiss is its sole supplier of key optical components under an exclusive arrangement (ASML annual report 2025), and its Oberkochen and Wetzlar sites are the only places that can build ASML's optical columns. ASML's purchases from Zeiss SMT were EUR 4.41 billion in 2025.`,
grad:`### Design
The EUV illuminator is a **Köhler-type** system of reflective facet mirrors:
1. **Field facet mirror (FFM):** a mirror divided into hundreds of arc- or rectangular-shaped facets; each facet images the source at the intermediate focus onto a part of the mask field.
2. **Pupil facet mirror (PFM):** a second array placed at a pupil plane; each field facet is aimed at a particular pupil facet, and the set of illuminated pupil facets defines the illumination shape (see [[illumination-shapes]]).
3. **Relay mirrors** (grazing- and normal-incidence) project the superposed images as an arc-shaped slit onto the reticle.

Superposing images of many facets averages out source non-uniformity and gives a uniform dose across the slit, which matters because dose errors change linewidth. In scanners, facet mirrors are tilted by actuators (on the field facet array) to switch illumination settings and to compensate for slow variations.

### Why it is hard
- **Multilayer coating per mirror:** each mirror reflects only 60-70% of EUV, and the illuminator train, together with the projection optics, brings the total to roughly 1% of the power at the intermediate focus reaching the wafer (see [[euv-optical-throughput-budget]]).
- **Facet precision:** the many facets need nanometre-level shape and angular control and thermal stability.
- **Thermal load:** absorbed EUV heats mirrors, shifting shape and pointing.

### Supply
Illuminator optics are made by Carl Zeiss SMT, as part of the optical column that ASML says its output is limited by Zeiss's capacity to produce. Zeiss is adding about 25,000 m² at Oberkochen. ASML holds 24.9% of Carl Zeiss SMT (agreed Nov 2016).`,
deep:`### Optical function in more detail
The collector delivers a divergent beam to the intermediate focus. The illuminator must (a) match the source's étendue to the mask's acceptance, (b) set the **partial coherence σ** and pupil fill for resolution, (c) maintain **telecentricity** (chief rays on the mask at 6° off-normal for current NA 0.33 designs, which causes mask 3D effects; see [[mask-3d-effects]]), and (d) provide **dose uniformity** across the arc-shaped slit and **dose stability** to better than 0.1%. At 0.55 NA the system is anamorphic (see [[anamorphic-highna]]).

### Programmable pupil
The pupil facet mirror's facets are individually assigned to field facets (channel mapping), so an illumination setting is a configuration that can change between lots. Freeform pupils support source-mask optimisation (see [[source-mask-opt]]) because a computed source shape can be approximately realised by selecting which pupil facets are lit. Some designs use fast-tilting facets to reconfigure.

### Constraints
- **Étendue conservation:** the source is small and bright but plasma emission has limited collected solid angle; the illuminator cannot increase brightness, so power at the wafer is bounded.
- **Contamination:** carbon growth and oxidation on multilayers reduce reflectivity; hydrogen environment inside the scanner partially cleans but also challenges capping layers.
- **Heat:** absorbed power per mirror, cooling through actuators, and thermal deformation of facets.

### Supply-chain observations
The facet mirrors and system integration are made by Zeiss with exclusive supply to ASML. ASML's purchases from Zeiss SMT and subsidiaries were EUR 3.33 billion (2023), EUR 3.95 billion (2024) and EUR 4.41 billion (2025). Replication is difficult because it combines MEMS-like actuator precision, multilayer deposition on curved facets, and metrology at EUV wavelength, built over decades of co-development (Zeiss and ASML collaboration since the 1990s). See [[zeiss-euv-optics]] for the projection optics.`}});
N({id:'nd-euvret', parent:'scanner', ord:51, title:'The EUV reticle stage and mask chuck', short:'The mask is scanned at about 15 g acceleration, held flat by an electrostatic chuck, and synchronised with the wafer stage to the nanometre.', tags:'reticle stage EUV mask electrostatic chuck 150 m/s2 synchronisation Berliner Glas ASML Berlin reflective mask clamping',
levels:{
simple:`In a scanner, the mask (also called a reticle) and the wafer move in opposite directions at the same time while a thin slit of light sweeps across both. The mask carries the pattern at four times the final size, so it moves four times faster than the wafer and has to be synchronised with it to a nanometre.

The mask stage is a small, light, very fast platform. ASML states that the reticle stage accelerates at up to 150 m/s² (about 15 g), while the wafer stage accelerates at about 5 g in the opposite direction, so that the two stay in sync (ASML). If the mask moved even a few nanometres out of step, the pattern would be blurred or misplaced.

EUV adds a twist. There are no transparent masks at EUV wavelengths: the mask reflects light, so it cannot be held by vacuum suction (the scanner is in a vacuum) or from the back through a window. Instead it is held face-down by an electrostatic chuck, which must keep it flat to nanometres, with no stray particles between mask and chuck. ASML built its in-house reticle-stage designs and acquired Berliner Glas in 2020 for chucks and tables.`,
grad:`### Requirements
- **Scan dynamics:** acceleration up to 150 m/s²; at 4× magnification the reticle moves four times as fast as the wafer; position synchronised to nanometre and nanosecond precision (ASML).
- **Flatness:** a 6-inch (152 mm) reticle is clamped to the chuck; its backside conductive coating allows electrostatic clamping. Clamped flatness errors translate into image placement errors, so chuck flatness is a few nm to tens of nm.
- **Particles:** backside particles under the mask create local bumps that distort the pattern. The mask front can carry an [[euv-pellicle]], but the backside faces the chuck, so chuck and mask are cleaned and handled with great care.
- **Thermal behaviour:** the mask absorbs a large fraction of incident EUV power as heat; mask heating deforms it, and the stage and chuck must manage this.

### Why it is a supply-web node
The stage and chuck are among the parts ASML builds in-house; ASML Berlin (formerly Berliner Glas, acquired Nov 2020) supplies reticle chucks, wafer tables and clamps. Outside suppliers of drives and frames are not named in ASML disclosures. There is therefore no independent merchant market in EUV reticle stages.

### Interactions
The reticle stage works with mask-side metrology, alignment to the wafer (see [[overlay-alignment]]) and the mask 3D effects. For high-NA, the mask is anamorphic (4× in one axis, 8× in the other) and the stage is adapted to half-field masks (see [[highna-field-stitching]]).`,
deep:`### Stage mechanics
A long-stroke/short-stroke architecture is typical: a long-stroke linear motor provides the scan stroke (about 100-300 mm), and a short-stroke magnetically-levitated or Lorentz-actuated fine stage provides six-degree-of-freedom positioning at nanometre accuracy. To reach 15 g, the moving mass is kept low using ceramic or lightweight materials with high stiffness, and reaction forces are managed by counter-masses or a balance mass so the reaction does not shake the metrology frame. Position is measured by interferometers or encoders (see [[wafer-stage-metrology]]); at EUV the stage sits in a hydrogen environment at low pressure, which affects materials, outgassing and cooling.

### Electrostatic clamping of a reflective mask
The EUV reticle has a conductive backside coating (CrN or similar) which acts as one electrode against the chuck's electrodes across a thin dielectric. The chuck surface carries a large array of burls (small contact pins) to reduce the contact area and so the probability of trapping particles. Without an ordinary pellicle option for the backside, particle cleanliness depends on cleaning and handling, and mask-side particle adders are tracked. Clamping force must be strong enough to hold at 15 g and flatten the mask, but stay low enough not to distort it.

### Image-placement budget
Because the reflective mask is lit at about 6° from the normal, a height error Δz on the mask surface becomes an in-plane pattern shift of roughly Δz·tan(6°) at mask scale, reduced a further 4× at the wafer. With overlay budgets of 1-2 nm at the wafer, nanometre-scale mask flatness is needed, and the scanner corrects residuals by higher-order wafer-stage and lens adjustments.

### Supply structure and replication
These parts require ultra-flat ceramics or glass-ceramics (see [[nd-glass]]), precision coatings, motion control with vacuum compatibility and cleanliness, and sustained co-design with the scanner. ASML's integration of Berliner Glas gives in-house capability for chucks and tables. Replication would require a complete scanner programme, which is why this is part of a single-company chain rather than a market.`}});
N({id:'nd-etchgas', parent:'specialty-gases', ord:52, title:'Fluorocarbon etch gases (C4F6, C4F8, CF4, CHF3, CH3F)', short:'Fluorine-and-carbon gases turn into the ions and polymer films that carve deep, straight holes in oxide and nitride; supply is a handful of Japanese and Korean chemical makers.', tags:'fluorocarbon etch gas C4F6 C4F8 CF4 CHF3 CH3F SK Specialty Resonac Showa Denko Kanto Denka Daikin hydrofluorocarbon polymer passivation',
levels:{
simple:`Cutting a deep, narrow hole through silicon dioxide is hard: the cut has to go straight down without widening, and it must stop at the right layer. The trick is a plasma made from fluorine-and-carbon gases such as C₄F₆, C₄F₈, CF₄, CHF₃ and CH₃F.

In the plasma these gases split into two kinds of active pieces. Fluorine atoms and ions chew away the oxide. Carbon-rich fragments settle on the walls of the hole as a thin Teflon-like film that protects them from sideways attack, so the etch keeps going straight down. By choosing the gas mix, engineers tune how fast it cuts, how straight, and what it leaves alone.

These gases are needed in large volumes by 3D NAND and DRAM, which have very deep holes. Producers include SK Specialty (Korea), Resonac/Showa Denko, Kanto Denka and Daikin (Japan), and the industrial-gas majors Linde and Air Products. Global market shares for the specific gases are not published. In 2017 prices of fluorinated gases rose by 10-25% or more after Chinese environmental rules cut fluorite supply, and chipmakers moved from 6-12 month contracts to 3-5 year ones.`,
grad:`### Mechanism: why fluorocarbons
In a fluorocarbon plasma, CₓFᵧ molecules fragment into CFₓ radicals, F atoms and ions (CFₓ⁺). On SiO₂, ion bombardment drives the reaction SiO₂ + CFₓ → SiF₄ + CO/CO₂, with oxygen in the oxide helping remove carbon. On silicon or silicon nitride, which have less oxygen, the carbon accumulates as a fluorocarbon polymer film and slows the etch, so **oxide etches faster than silicon or nitride**, giving selectivity. The polymer on feature sidewalls blocks lateral attack, giving anisotropy (see [[etch-profile-control]], [[etch-selectivity]]).

### Gas choice
- **High C/F ratio gases (C₄F₆, C₄F₈, C₅F₈):** deposit more polymer, giving high selectivity and sidewall protection; C₄F₆ is used for high-aspect-ratio contacts and channel holes in 3D NAND and DRAM capacitors (see [[hare]]).
- **CF₄, CHF₃, C₂F₆:** more fluorine-rich; used for general oxide and nitride etch.
- **Hydrofluorocarbons (CH₂F₂, CH₃F, CHF₃):** hydrogen scavenges fluorine and controls etch of nitride versus oxide, essential for spacer and self-aligned contact etch.

### Environmental dimension
Many of these gases are potent greenhouse gases with long atmospheric lifetimes (CF₄ about 50,000 years), so fabs use abatement and are shifting to lower-GWP alternatives such as C₄F₆ and C₅F₈ (see [[env-ghg]]).

### Supply
SK Specialty lists C₂F₆, CF₄, C₄F₈, C₄F₆, CH₃F, CH₂F₂, CHF₃ and HBr from its Yeongju plant and says C₄F₆ demand has risen significantly. Producers include Resonac, Kanto Denka, Daikin and the majors (Linde, Air Products). Estimated CF₄ sales were 3,200 tons in 2018 with 4,030 tons forecast for 2022 (TheElec, 2018). Upstream, supply links to fluorspar and HF ([[nd-fluorine]]).`,
deep:`### Plasma chemistry in depth
Electron-impact dissociation of C₄F₈ yields CF₂, CF₃ and C₂F₄ radicals and ions. The **steady-state fluorocarbon film** on the wafer is a few angstroms to nanometres thick on oxide and thicker on silicon; its thickness regulates etch rate through ion energy attenuation: ions must penetrate the film, so a thicker film suppresses etch. On SiO₂, oxygen from the substrate consumes carbon from the film (forming CO, CO₂), thinning the film locally and sustaining etch; on Si or SiN, no such carbon sink exists and the film thickens until etch stalls (etch stop). This is the origin of selectivity.

### High-aspect-ratio effects
For channel holes of aspect ratio above 50:1 (3D NAND) the fluorocarbon flux to the bottom falls (neutral shadowing, Knudsen transport) and charging of the hole bottom deflects ions (see [[hare-arde]]). Gas mixtures with high C/F (C₄F₆, C₅F₈) plus O₂, Ar and sometimes H-containing gases are pulsed with RF bias at low frequency to sustain delivery and control passivation. Cryogenic etch with HF-containing chemistries is an alternative (see [[hare-cryo]]).

### Purity and delivery
Etch gases are supplied as liquefied gases in cylinders or ISO containers; purity is 4N-5N with limits on moisture (which forms HF), acidity, oxygen, and residual isomers (C₄F₆ exists as hexafluoro-1,3-butadiene, which is toxic and polymerises, so stabilisation and storage temperatures are controlled). Production of C₄F₆ uses multi-step fluorine-chemistry from chlorinated and fluorinated precursors with careful distillation.

### Market structure
Specific market shares are not public. Capacity sits with Japanese fluorochemical makers (Resonac, Daikin, Kanto Denka, Central Glass), Korean producers (SK Specialty, Foosung), the gas majors, and Chinese firms (e.g. Sinochem, Juhua). Qualification at a fab covers each gas, lot and supplier, because trace isomers or acidity change selectivity and deposits. Korean fabs pushed domestic sourcing after the 2019 Japanese restriction episode on HF, photoresist and polyimide (see [[nd-fluorine]]).

### Risk factors
Feedstock (fluorspar and HF) and regulation of fluorinated gases (PFAS-related restrictions, see [[env-pfas]]) are the principal risks; with a potential rule change on PFAS in the EU, etch gases could face restrictions while few alternatives exist.`}});
N({id:'nd-glass', parent:'euvoptics', ord:51, title:'Low-expansion glass for EUV mirrors and mask blanks', short:'Titania-doped silica (ULE) and glass-ceramics (Zerodur, Clearceram) barely expand with temperature, which is what lets EUV mirrors and masks hold nanometre shapes.', tags:'ULE Corning Zerodur SCHOTT Clearceram Ohara AGC HOYA low thermal expansion CTE titania silica glass-ceramic EUV mirror substrate mask blank',
levels:{
simple:`EUV light is so short that a mirror or mask has to hold its shape to within a fraction of a nanometre, about the width of a few atoms. But everything expands a little when it warms, and absorbing EUV light warms it. The fix is to make mirrors and masks from glass that hardly expands at all.

Two materials do this. One is titania-doped silica glass, such as Corning's ULE (ultra-low expansion), made by adding about 7% titanium dioxide to quartz glass. The other is a glass-ceramic such as SCHOTT's Zerodur or Ohara's Clearceram-Z, which has tiny crystals that shrink while the surrounding glass expands, so the overall change cancels out.

Corning (US), SCHOTT (Germany) and Ohara (Japan) make these materials. EUV mask blanks are made by AGC and HOYA (Japan) on low-expansion substrates, and the mirrors in ASML's scanners are made by Carl Zeiss SMT. No public concentration figure exists for EUV-grade low-expansion glass.`,
grad:`### Why zero expansion matters
A mirror absorbing a few watts and a mask absorbing a large share of the EUV power it receives heat up by fractions of a kelvin to several kelvin. For a glass with coefficient of thermal expansion (CTE) of 0.5×10⁻⁶ K⁻¹ (about that of plain fused silica), a 1 K change in a 150 mm mask moves features by tens of nm; at EUV overlay budgets of about 1-2 nm, substrates need CTE near 0 ± 10 ppb/K over the operating range.

### How the materials achieve it
- **Titania-silica (ULE):** SiO₂ with about 7 wt% TiO₂ made by flame hydrolysis; TiO₂'s negative expansion offsets silica's small positive expansion near room temperature, so the CTE crosses zero at a designed temperature (the "crossover") and is tiny near it.
- **Glass-ceramic (Zerodur, Clearceram-Z):** lithium-aluminosilicate glass ceramised to form β-quartz-like nanocrystals (negative CTE) within an amorphous matrix (positive CTE). Net CTE near zero over a wide range, tunable by the heat treatment.
Quality needs homogeneity (CTE uniformity to a few ppb/K across the blank), freedom from inclusions and striae, and polishability to sub-angstrom roughness.

### Users
- **Mirror substrates:** Zeiss figures and coats the EUV optics (see [[zeiss-euv-optics]], [[mosi-multilayer]]).
- **Mask blanks:** low-expansion substrates (6-inch, 6.35 mm thick) coated by blank makers AGC and HOYA with Mo/Si multilayer (see [[mask-blanks-defects]]).
- **Stage components:** low-expansion ceramics and glass-ceramics for metrology frames.

### Supply
Corning introduced Extreme ULE for next-generation photomasks in October 2024; SCHOTT makes Zerodur in Mainz; Ohara makes Clearceram-Z. ASML agreed in November 2016 to buy 24.9% of Carl Zeiss SMT. No market-share data exist for EUV-grade low-expansion glass.`,
deep:`### Thermal expansion physics
Fused silica has an unusually small positive CTE (about 0.5 ppm/K) because its open network of tetrahedra permits transverse vibrational modes with negative Grüneisen parameters (the "membrane effect"), which pull the structure inward as it heats. Adding TiO₂ (replacing Si in the network, with Ti in four-fold coordination) lowers the CTE further, and at about 7.4 wt% TiO₂ the average CTE reaches zero near 20 °C. The CTE is a function of temperature, with slope (dCTE/dT) of about 1-2 ppb/K² near the zero crossing. Thus a ULE blank is specified by crossover temperature (Tzc) and its spatial variation.

### Glass-ceramic route
Zerodur melts a Li₂O-Al₂O₃-SiO₂ composition with nucleating agents (TiO₂, ZrO₂) and holds it at controlled temperatures for months to grow high-quartz solid-solution nanocrystals of about 50 nm (small enough to be transparent and polishable). The negative-CTE crystals and positive-CTE residual glass phase cancel. Large blanks (metre-class) are used in telescopes; EUV uses smaller, very homogeneous blanks. Because it is a polycrystalline composite, the material is a candidate for stability over years (long-term dimensional drift in the ppb range per year matters).

### Metrology and defects
Specifications include CTE homogeneity (a few ppb/K), bulk inclusions and bubbles (EUV blank substrates must be defect-free at sizes of tens of nm in the quality area), birefringence, and polishing: figure errors of order 10 nm PV on a flat reticle substrate and roughness around 0.1-0.15 nm RMS. Substrate pits or bumps of even 1-2 nm height propagate through the multilayer and print as phase defects (see [[mask-blanks-defects]], [[actinic-inspection]]).

### Industry structure
Production is slow (long anneal and ceramisation cycles) and capital-intensive; yields on large, homogeneous blanks are limited. The industry has a small number of qualified suppliers (Corning, SCHOTT, Ohara) and finishing specialists (Zeiss, AGC, HOYA and polishing houses). Because blanks must be qualified together with multilayer deposition and inspection, a new substrate supplier would need years of defect and CTE data. The substrates are low-volume, so the economics favour long-term qualification rather than capacity expansion.`}});
N({id:'nd-crucible', parent:'cz', ord:50, title:'Fused-quartz crucibles for crystal pulling', short:'A consumable bowl of fused quartz holds the 1,420 C silicon melt for a multi-day pull; its ultra-pure inner layer is the part that cannot be substituted.', tags:'quartz crucible fused silica Czochralski Shin-Etsu Quartz Momentive Technologies CoorsTek Japan Super Quartz Heraeus inner layer bubble-free devitrification cristobalite',
levels:{
simple:`To grow a silicon crystal, a chunk of pure polysilicon is melted in a bowl and a seed crystal is slowly pulled up out of it. The bowl is a crucible made of fused quartz, which is glass, because very few materials survive molten silicon at about 1,420 °C without contaminating it.

The crucible is used once. As the silicon is pulled out over days, the glass slowly dissolves into the melt (this is where the oxygen in silicon wafers comes from) and at the end it has cracked and clouded. So every crystal needs a new crucible, which makes crucibles a steady flow of material, not a one-time purchase.

A crucible has two layers: a rough, bubbly outer wall for strength and heat insulation, and a thin, clear, bubble-free inner layer that touches the melt. The inner layer must be made from the purest natural quartz, which comes mainly from Spruce Pine, North Carolina.

Crucible makers include Shin-Etsu Quartz and Japan Super Quartz (SUMCO group) in Japan, Momentive Technologies and CoorsTek in the US.`,
grad:`### Structure and manufacture
Crucibles (up to about 32-40 inches for 300 mm crystals) are made by **arc fusion in a rotating graphite mould**: quartz sand is fed into the mould and fused by an electric arc at over 2,000 °C, forming the outer layer from natural quartz and the inner layer from higher-purity sand deposited last, often with a coating. The outer layer retains microscopic bubbles (scattering radiant heat evenly), and the inner layer, typically 1-3 mm, is bubble-free.

### Why the inner layer sets the crystal
The inner wall dissolves into the melt (SiO₂ + Si → 2 SiO, which evaporates or dissolves as oxygen). Impurities in the quartz, such as Al, Li, Na, K, Fe and Ti, enter the melt and can end up in the crystal; bubbles at the surface can burst and release gas, causing defects and loss of structure. Another effect is **devitrification:** at the hot surface the glass crystallises to cristobalite, flaking particles that cause dislocations. Coatings of barium compounds can promote controlled devitrification to reduce particle release.

### Supply linkage
The raw material is high-purity quartz (see [[hpq-spruce-pine]]): crucible-grade quartz comes mainly from Sibelco and The Quartz Corp in Spruce Pine, and Pacific Quartz's Chinese sand is still not suitable for the crucibles used to grow the highest-purity silicon (9N-11N). Crucible makers include Shin-Etsu Quartz, Japan Super Quartz, Momentive Technologies and CoorsTek. Because crucibles are consumed in every pull, supply must be continuous, and the whole wafer chain downstream (see [[cz]], [[graphite-hot-zone]]) depends on it.`,
deep:`### Melt-crucible chemistry
At 1,420 °C silica dissolves into silicon: SiO₂(s) + Si(l) → 2SiO(g). Most SiO evaporates from the melt surface and is carried away by argon flow, but a fraction dissolves as oxygen and is incorporated in the crystal at 10¹⁷-10¹⁸ atoms/cm³ (see [[oxygen-in-cz]]). The rate depends on crucible rotation, the melt convection and temperature, so oxygen is controlled by rotation rate, argon pressure and applied magnetic fields (MCZ).

### Crucible design parameters
- **Bubble content and size distribution** of the outer layer (heat conduction and strength).
- **Inner-layer thickness and bubble-free depth,** which must outlast the pull: a 400-kg melt run for around a week consumes millimetres.
- **Impurity specification:** total metals in the inner layer at the low-ppm range with Al, Li, Na, K at sub-ppm levels, and low OH content (affects viscosity and devitrification).
- **High-temperature viscosity,** so the crucible does not slump or deform at 1,420-1,500 °C; synthetic fused silica (from SiCl₄) is purer but costlier.
- **Surface coatings:** Ba or Sr compounds that promote uniform cristobalite and slow dissolution.

### Failure modes
Crucible deformation and collapse (loss of a multi-day crystal), bubble bursts and gas inclusions, cristobalite flakes that cause dislocation loss of zero-dislocation growth, and metal contamination from outer layers if the inner layer thins. A defect in a crucible lot can scrap many crystals, so wafer makers qualify crucible lots with test pulls.

### Industry structure
Crucible making combines sand purification, fusion know-how and vertical integration with wafer makers: Japan Super Quartz is a SUMCO group company and Shin-Etsu Quartz is part of Shin-Etsu's chain, so the two largest wafer makers have captive crucible supply. Momentive Technologies and CoorsTek supply merchant markets. The principal upstream dependency is HPQ sand (see [[hpq-spruce-pine]]), where Spruce Pine's Sibelco and The Quartz Corp are the only premium-grade producers at scale (CRU, 2025). Substituting synthetic silica or other sources demands requalification of every crystal-growth recipe.`}});
N({id:'nd-duvlens', parent:'scanner', ord:52, title:'DUV projection lenses', short:'A ~30-element lens focuses the mask image onto the wafer at 193 nm; ASML buys its optics from Zeiss, while Nikon and Canon build their own.', tags:'DUV projection lens ArF immersion Zeiss SMT Nikon Canon CaF2 fused silica catadioptric aberration lens heating',
levels:{
simple:`The projection lens is the heart of a scanner: it takes the pattern on the mask and shrinks it by a factor of four onto the wafer. A DUV immersion lens is a stack of about 30 pieces of glass, each polished to a shape accurate to about a nanometre and each precisely mounted. Its quality sets how sharp the printed lines are.

The glass has to be exceptionally clear at 193 nm (ordinary glass would absorb the light and be damaged) and has to stay stable while absorbing a little light and heating up. Tiny actuators adjust some elements while the machine runs, correcting for the slight heating of the lens.

ASML does not make its own lenses. It says it buys lenses and other critical optics from a single supplier, Carl Zeiss SMT of Germany (ASML 2025 annual report), in which ASML holds 24.9%. Nikon and Canon (Japan) build their own lenses. ASML says its scanner output is limited by Zeiss capacity: ASML's purchases from Zeiss SMT and its subsidiaries were EUR 4.41 billion in 2025, though that figure covers EUV optics as well.`,
grad:`### Design
An ArF immersion projection lens has NA up to 1.35, works at 4× reduction with a field of 26 × 33 mm on the wafer side (scanned), and is either **catadioptric** (a curved mirror and refractive elements, which folds the path and corrects field curvature) or purely refractive. Materials are fused silica for most elements and calcium fluoride (CaF₂) for some, for chromatic correction and radiation resistance; the last element is in contact with water, so its material and coating are chosen for durability.

### Image-quality terms
Wavefront aberration is specified at the level of about 0.5-1 nm RMS (a few milli-waves at 193 nm), which sets distortion, focus shift and CD variation across the field (see [[lens-aberrations-heating]]). Lens heating from absorbed 193 nm light (even 1 W absorbed in glass changes shape and refractive index) is corrected by manipulators: elements that are tilted, shifted or thermally actuated, and by adaptive deformation of some elements, guided by models of the illumination setting.

### Why a single supplier matters
Making such lenses combines glass of exceptional homogeneity (refractive-index variation in the 10⁻⁷ range), super-polishing and metrology of surfaces to sub-nanometre accuracy, mounting that does not stress the glass, and assembly and alignment cycles over months. ASML's disclosures say Zeiss SMT is the sole supplier of lenses and other critical optics and that scanner output is limited by Zeiss capacity (ASML 2025 annual report; same wording in the FY2016 20-F). Nikon and Canon hold their own lens technology, which supports their small share. The Zeiss share is a share of ASML's optics supply as a whole, not just DUV.`,
deep:`### Optical physics at 193 nm
Fused silica at 193 nm suffers from **compaction** (densification under high-fluence irradiation, which raises refractive index locally) and **rarefaction**, plus colour-centre formation (E' centres, non-bridging oxygen holes) that cause absorption, so lens elements use hydrogen-loaded synthetic fused silica with tightly controlled OH and impurity content. CaF₂ is more radiation resistant but is intrinsically birefringent (spatial dispersion), so crystal axes of CaF₂ elements are clocked relative to each other to cancel intrinsic birefringence. High-NA immersion also demands polarisation control: at NA 1.35 the vector nature of light means TE/TM polarisations interfere differently, so illumination is polarised and the lens must have low retardance (see [[polarization-litho]]).

### Manufacturing chain
Blanks are made by flame hydrolysis (synthetic fused silica), homogenised and annealed; surfaces are figured by computer-controlled polishing, magnetorheological finishing and ion-beam figuring, measured by interferometry with computer-generated holograms to sub-nm accuracy. Coatings (anti-reflection, multi-layer dielectric) must survive 193 nm at high fluence for years. Assembled lenses are measured by in-situ wavefront sensors and tuned using manipulators.

### Supply structure
Zeiss (Oberkochen and Wetzlar) is the sole source of lenses for ASML; ASML bought 24.9% of Carl Zeiss SMT for EUR 1 billion in 2016 plus EUR 760 million of further investment over six years, and Zeiss holds the rest. Zeiss SMT revenue was EUR 5.055 billion in the year to September 2025. Nikon and Canon integrate their own optics, with lower volume.

### Hard to replicate
The barrier is the accumulated metrology and process know-how and the quantity of expensive test equipment needed to confirm sub-nanometre quality, rather than any single trick. Because a lens takes many months of assembly and test, a supply interruption at Zeiss would stop the supply of new scanners, which ASML itself states in its filing.`}});
N({id:'nd-precursors', parent:'dep', ord:52, title:'ALD and CVD precursors', short:'Precursors are volatile metal and silicon compounds that deposition tools convert into thin films; purity, not chemistry, limits the supplier list.', tags:'precursor ALD CVD hafnium HfCl4 TEMAH cobalt ruthenium molybdenum MoO2Cl2 silane aminosilane Merck EMD Entegris Air Liquide SK Trichem DNF Adeka',
levels:{
simple:`Deposition tools build films by feeding a gas or vapour of a chemical that contains the atoms wanted, which then reacts on the hot wafer surface and leaves a solid layer behind. The chemical fed in is the precursor. For a hafnium oxide insulator the precursor contains hafnium; for a ruthenium wire it contains ruthenium; for silicon nitride it contains silicon.

A good precursor must evaporate easily (so it can be carried as a vapour), be stable enough to travel but reactive enough to decompose on the wafer, and be pure enough that the film has no stray atoms. Many are specialty organometallic molecules, made in small batches of kilograms.

The market for ALD and CVD precursors was about $1.9 billion in 2024 (TECHCET via Semiconductor Digest), with no public share figures by supplier. Coverage describes it as concentrated in Merck/EMD Electronics, Entegris and Air Liquide, with Korean and Japanese specialists such as SK Trichem, DNF and Adeka serving memory fabs. Asia-Pacific accounts for about two-thirds of revenue (Intel Market Research estimate).`,
grad:`### What makes a good precursor
- **Volatility:** vapour pressure of about 0.1-1 torr at a convenient source temperature (below about 150-200 °C), so it can be delivered without condensing.
- **Thermal stability:** stable during delivery, decomposing only at the wafer surface, or for ALD reacting self-limitingly with surface groups (see [[ald-selflimiting]], [[ald-peald]]).
- **Clean chemistry:** leaves little carbon, nitrogen, oxygen or halogen residue; halide precursors (HfCl₄, TiCl₄, WF₆) give pure films but can corrode, while metal-organics (TEMAH, TDMAT) are less corrosive but can leave carbon.
- **Purity:** 5N-7N metals basis; trace water and oxygen kill reactivity and change growth rates.

### Examples
- **High-k:** HfCl₄, TEMAH or TDMAH for HfO₂ (see [[ald-hfo2-highk]]); TMA for Al₂O₃ ([[ald-al2o3-tma]]).
- **Barrier and metal gates:** TiCl₄ and TaCl₅ with NH₃ (see [[ald-tin]]).
- **Interconnect metals:** cobalt carbonyls, ruthenium organometallics and molybdenum oxychlorides for new low-resistivity lines (see [[ruthenium-interconnect]], [[molybdenum-interconnect]]).
- **Silicon:** silane, disilane and aminosilanes (BTBAS, DIPAS) for nitride and oxide spacers.

### Supply
The ALD/CVD precursor market was about USD 1.9 billion in 2024 (TECHCET via Semiconductor Digest); Intel Market Research puts the wider precursor market at USD 1.95 billion in 2025. No supplier-level shares are public, but coverage describes concentration in Merck/EMD, Entegris and Air Liquide, with SK Trichem, DNF and Adeka serving memory fabs. Silicon precursors are about 36% of the market and Asia-Pacific about 67% (Intel Market Research, 2025).

### Why purity rather than chemistry limits supply
The molecules are often published and patented, but making them at semiconductor purity, with controlled isomers, no moisture and consistent vapour behaviour, in the packaging (stainless ampoules with electropolished interiors) used by fabs, requires dedicated plants and analytics.`,
deep:`### Chemistry and design principles
A precursor molecule is a metal centre with ligands chosen to tune volatility and reactivity. Large, branched, asymmetric ligands lower melting point and raise volatility, which is why many ALD precursors are liquids at room temperature (TEMAH is a liquid; HfCl₄ is a solid sublimed at 150-200 °C). Ligand choice sets the **ALD window** (temperature range with self-limiting growth, between condensation or insufficient reactivity at low temperature and thermal decomposition at high) and the by-products (HCl, amines, CO, hydrocarbons) that determine film impurities and chamber corrosion. For example, TDMAT-based TiN carries carbon and needs a plasma treatment, while TiCl₄-based TiN has chlorine residue that attacks Al and Cu.

### Delivery
Precursors are packaged in heated, electropolished stainless-steel **ampoules** or bubblers with carrier gas, or delivered by direct liquid injection into a vaporiser. Solid sources (HfCl₄, WCl₅, MoO₂Cl₂) need careful sublimation control, because surface area changes as the solid is consumed (drifting vapour pressure); fabs use high-surface-area carriers or heated delivery lines to avoid condensation, and often monitor concentration.

### Quality and failure modes
Particles from solid sources, hydrolysis (with moisture, many precursors polymerise or hydrolyse producing HCl or oxide particles that clog lines), isomer variation, and trace metals alter growth per cycle (GPC) and film purity. Qualification covers lot-to-lot GPC, resistivity and defect density, and a fab will not change a precursor lightly, because it changes the film.

### Emerging materials
New precursors accompany new materials: ruthenium (e.g. Ru carbonyls or organometallic compounds), molybdenum (MoO₂Cl₂ or Mo(CO)₆), cobalt, plus area-selective deposition inhibitors (see [[asd-area-selective]]). High-volume fabs often co-develop the molecule with chemical suppliers, with exclusive agreements.

### Industry structure
Merck/EMD Electronics (Germany), Entegris (US) and Air Liquide (France) are the global leaders, with Korean specialists (SK Trichem, DNF, Soulbrain-linked units, Hansol) strong with Samsung and SK hynix, and Japanese suppliers (Adeka, Tri Chemical, Kojundo) strong in high-k and metal precursors. Supply is not constrained by raw materials, though the metals (Hf, Ru, Mo, Co) matter, but by purification capacity and a long customer qualification cycle. Market-size estimates differ by definition (the 2024 market of about USD 1.9 billion).`}});
N({id:'nd-focusring', parent:'etch', ord:51, title:'Focus rings and edge rings for plasma etch', short:'Rings of silicon, quartz or CVD silicon carbide around the wafer shape the plasma at its edge; they erode with use and are replaced on a schedule.', tags:'focus ring edge ring silicon carbide CVD SiC quartz silicon CoorsTek HANA Materials Kallex Tokai Carbon Pioneer Jingke consumable etch',
levels:{
simple:`In an etch chamber the wafer sits on a chuck (the platform that holds it), surrounded by a ring. This focus ring (or edge ring) has an important job: it extends the electrical surface of the chuck past the wafer's edge, so the plasma above the wafer edge behaves like the plasma above the centre. Without it, features at the edge would etch differently from those in the middle.

The ring sits in the plasma and is slowly etched away, thinning gradually over hundreds of hours of use. As it thins, the edge etch drifts, so fabs replace rings on a schedule. Rings are therefore a consumable, bought continually.

Rings are made from silicon, quartz or silicon carbide (SiC), grown as a thick coating by chemical vapour deposition (CVD). SiC resists erosion best and is used where long life matters.

The focus-ring market was estimated at about USD 138 million in 2025, with silicon rings about 48% of it (Intel Market Research estimate). Suppliers include CoorsTek (US, with Japanese plants), HANA Materials (Korea), Kallex (Taiwan) and Chinese firms such as Pioneer Jingke and VeTek.`,
grad:`### Why the ring matters
In capacitively and inductively coupled etchers (see [[plasma-ccp-icp]]), the plasma sheath above the wafer bends at the wafer edge unless the surrounding surface has similar electrical and chemical properties. The ring sets the **sheath shape and the local radical and ion flux at the edge**, so ring height, material and wear state change the edge CD, tilt of ion trajectories and etch rate. As the ring erodes, its height falls and the sheath changes, so edge performance drifts. Variable-height or electrically biased rings and process compensation extend life.

### Materials
- **Silicon:** cheap, clean for silicon etch (no foreign elements); erodes quickly in fluorine plasma (forming SiF₄).
- **Quartz:** used for oxide etch compatibility, with erosion producing oxygen species.
- **CVD SiC:** very dense, high-purity (typically above 99.999%) and resistant to fluorine and oxygen plasmas, with electrical conductivity tuned by doping; longer-life than silicon or quartz, and the standard for advanced 12-inch dielectric etch.

### Market and localisation
The focus-ring market was about USD 138 million in 2025, with silicon rings about 48% of it (Intel Market Research estimate, not audited supplier revenue). CoorsTek and AGC supply 12-inch CVD SiC rings; no Chinese maker had qualified one at that size by the cited reports, though Chinese suppliers of rings (Pioneer Jingke reported 2025 revenue of CNY 1.238 billion) and Kema's etch-tool parts (qualified at Naura and AMEC with small-batch shipments as of June 2026) are progressing. Tokai Carbon is described as the world's largest CVD-SiC parts supplier with above 60% of the market (claim in a Chinese maker's filing). China's overall semiconductor-component localisation rate was below 10% at end-2025.

Related: [[nd-ceramics]] for chucks and [[nd-quartzware]] for quartz parts.`,
deep:`### Manufacturing CVD silicon carbide
Bulk CVD-SiC is made by depositing β-SiC on a graphite mandrel from methyltrichlorosilane (CH₃SiCl₃, MTS) and hydrogen at about 1,100-1,400 °C and low pressure: CH₃SiCl₃ → SiC + 3HCl. Growth rates are slow (microns per minute at best), so thick pieces (several mm) take many hours to days. The graphite mandrel is then machined or burned away and the SiC ring ground to final dimensions with diamond tools; SiC is extremely hard, so machining cost is a large share. Resulting material is stoichiometric, fully dense, polycrystalline with columnar grains and very low impurity (metals in ppm to sub-ppm).

Electrical resistivity is tuned (by nitrogen doping) so the ring conducts appropriately at RF; too insulating or too conductive changes sheath behaviour.

### Erosion physics
In fluorine plasmas silicon forms volatile SiF₄ with a spontaneous etch of silicon atoms, so silicon rings thin quickly. SiC has strong Si-C bonds that raise sputter and chemical thresholds, and carbon adds as CF species and CO. Quartz erodes in fluorocarbon plasma, releasing oxygen. Wear rates differ by chemistry (dielectric vs conductor etch); lifetime is measured in RF hours (hundreds to thousands).

### Process and cost aspects
Ring replacement requires venting the chamber, swapping and re-seasoning (conditioning wafers) to stabilise the chamber, costing tool time. Longer ring life directly increases tool uptime, a reason SiC is preferred despite its cost. Rings are consumable parts qualified per tool model and process (a shape and material change shifts the edge etch profile), with qualification cycles of months.

### Supply structure
- **Silicon rings:** made from ingots (often with CZ crystal supply) by machining; HANA Materials, Kallex and others.
- **Quartz rings:** same supply base as quartz chamber parts (see [[nd-quartzware]]).
- **CVD SiC:** the concentrated, high-barrier segment: Tokai Carbon, CoorsTek (Japanese plants), AGC and a few Korean firms; Chinese makers (e.g. VeTek, Pioneer Jingke) building CVD capacity.
As more etch layers are used in 3D NAND and advanced logic, ring consumption rises, so the market grows with etch intensity.`}});
N({id:'nd-quartzware', parent:'dep', ord:53, title:'Fused-quartz and silicon chamber parts', short:'Quartz tubes, rings, bells and boats line furnaces and etch chambers; they are consumed and replaced often, and Chinese suppliers now qualify at domestic fabs.', tags:'quartzware fused quartz tube boat bell jar ring furnace Heraeus Conamic Shin-Etsu Quartz Tosoh Momentive Ferrotec QSIL CoorsTek Pacific Quartz Feilihua',
levels:{
simple:`Quartz glass is a favourite material inside chipmaking machines because it stays stable at very high temperatures (over 1,000 °C), does not release metal contamination, and does not react with most gases. It is the same fused silica used for crucibles, but shaped into tubes, bell jars, boats, rings, windows and liners.

In batch furnaces for oxidation, annealing and low-pressure deposition, wafers stand in a quartz boat inside a quartz tube. In plasma etch and deposition chambers, quartz rings, windows and liners sit close to the plasma.

These parts do not last forever. Heat cycles make quartz cloud and crack, and plasma slowly erodes it, so fabs replace them regularly, which makes them a steady consumable.

Suppliers include Heraeus Conamic and QSIL (Germany), Shin-Etsu Quartz, Tosoh Quartz and Ferrotec (Japan), Momentive Technologies and CoorsTek (US), and Chinese firms such as Jiangsu Pacific Quartz and Feilihua. Published market-size estimates range from about USD 0.65 billion to USD 2.1 billion depending on scope (TECHCET via Semiconductor Digest), and no supplier-level shares are public.`,
grad:`### Why quartz
Fused silica has a very low thermal expansion (about 0.5 ppm/K) that tolerates rapid thermal cycling, softening only above about 1,100-1,200 °C for long-term use (strain point about 1,000 °C), high chemical purity, and good transparency (UV to IR) for windows and lamp heating. It resists acids except HF, and most process gases except fluorine-containing plasmas, which etch it.

### Types of parts
- **Furnace ware:** process tubes, boats and pedestals for vertical furnaces (oxidation, anneal, LPCVD; see [[lpcvd-furnace]]).
- **Plasma-facing parts:** rings, domes, liners and windows in etch and CVD chambers.
- **Wet-process ware:** tanks and carriers for cleaning (see [[clean-rca]]).
Fused quartz comes in natural (from quartz sand, with some impurities, with OH content depending on fusion method) and synthetic grades (from SiCl₄ or other precursors, with higher purity and different OH content), chosen for the application.

### Wear and failure
Quartz surfaces **devitrify** (crystallise to cristobalite) with repeated high-temperature cycles, shedding particles and cracking when cooled through the cristobalite transition (about 200-270 °C); deposited films (poly, nitride) build up and spall, so parts are cleaned in HF and re-used a limited number of times. In plasma, quartz erodes and releases oxygen.

### Supply
Heraeus Conamic, Shin-Etsu Quartz, Tosoh Quartz, Momentive Technologies, Ferrotec, QSIL and CoorsTek are the established makers, and Chinese suppliers are qualifying at domestic fabs as users turn to local suppliers (TECHCET via Semiconductor Digest). Pacific Quartz's sand is not suitable for the crucibles used to grow 9N-11N silicon, while crucible-grade quartz comes mainly from Sibelco and The Quartz Corp in Spruce Pine (see [[hpq-spruce-pine]]); chamber parts have less demanding purity than the crucible inner layer.`,
deep:`### Fabrication
Quartz parts are made by fusing quartz (electric fusion in a vacuum or flame fusion in H₂/O₂) into ingots or tubes, followed by hot working (glass lathe, flame polishing) and precision machining with diamond tools. Complex shapes are built by flame-welding by skilled glassblowers. Surface finish matters: fire-polished surfaces have lower particle shedding, while bead-blasted or textured surfaces help film adhesion in deposition chambers so that deposits do not flake. After forming, parts are annealed to relieve stress (about 1,100 °C with controlled cooling), cleaned with HF and ultrapure water, and inspected.

### Impurity and OH control
Impurities in the glass (Na, K, Li, Al, Fe, Cu) diffuse at furnace temperatures and contaminate wafers, so parts for high-temperature wafer contact use low-metal grades, and semiconductor furnace tubes are often high-purity synthetic or select natural grades. The OH content (a few ppm in electrically fused "dry" quartz versus hundreds of ppm in flame-fused) affects viscosity (OH lowers it, making flame-fused quartz sag more at high temperature) and UV transmission.

### Plasma-facing considerations
Quartz in fluorine plasma erodes as SiO₂ + F → SiF₄ + O, releasing oxygen into the chamber, which alters etch chemistry and selectivity as the part wears; designers sometimes replace quartz with yttria-coated or SiC parts for long-lived chambers (see [[nd-focusring]], [[nd-ceramics]]). In remote-plasma sources, quartz or sapphire tubes withstand atomic fluorine and hydrogen.

### Market notes
Quartz parts are a consumable, recurring revenue market; published market estimates vary from USD 0.65 billion to 2.1 billion depending on whether they include wafer carriers, crucibles and photomask substrates. Qualification needs lot testing of metals, OH, dimensions and particle counts, and a fab must accept a new source for each chamber type. Chinese suppliers have gained from localisation, reaching domestic fab qualifications for etch and furnace parts. A critical dependency remains upstream: high-purity quartz sand for the premium grades is concentrated in Spruce Pine.`}});
N({id:'nd-sicgan', parent:'system', ord:50, title:'SiC and GaN power devices', short:'Silicon carbide and gallium nitride switches make high-voltage power conversion for AI servers more efficient; they are three separate markets with three different leaders.', tags:'SiC GaN power devices wide bandgap Wolfspeed STMicroelectronics onsemi Infineon Innoscience Navitas TankeBlue SICC Coherent 800V HVDC substrate',
levels:{
simple:`Converting power from the grid to the fraction of a volt that a chip uses involves many conversion steps, and each step wastes some energy as heat. As AI racks climb towards hundreds of kilowatts, even small percentage savings matter.

Two newer semiconductors help. Silicon carbide (SiC) transistors handle high voltages (hundreds to thousands of volts) with low loss and are used where mains or 800-volt DC is converted. Gallium nitride (GaN) transistors switch extremely fast at lower to medium voltages, allowing smaller, more efficient power supplies.

The two are made differently. SiC devices are built on SiC crystals that are hard to grow: Wolfspeed had 33.7% of 2024 SiC substrate revenue, with Chinese makers TankeBlue and SICC about 17% each (TrendForce, 2025), and STMicroelectronics held 32.6% of 2023 SiC device revenue. GaN devices are mostly built on silicon wafers; Innoscience (China) held about 30% of GaN devices in 2024 (Yole). Gallium for GaN comes mostly from China.`,
grad:`### Why wide bandgap
SiC (bandgap 3.3 eV) and GaN (3.4 eV) tolerate roughly ten times the electric field of silicon (1.1 eV) before breaking down. The same voltage rating therefore needs a thinner, more heavily doped drift layer, giving much lower on-resistance per area and much lower switching loss (see [[mosfet]]). SiC also conducts heat well (about 370 W/m·K versus 150 for silicon).

### Two different technologies
- **SiC:** vertical MOSFETs on SiC substrates (650 V to 3.3 kV and above) used in EV inverters, solar and the high-voltage stages of server supplies and HVDC power shelves. SiC boules are grown by physical vapour transport at about 2,300 °C, a slow process (days for a few cm of boule), with defects (micropipes, basal plane dislocations) limiting yield (see [[sic-substrates]]).
- **GaN:** lateral HEMTs on silicon (GaN-on-Si, 100-650 V) switching at MHz rates, used in compact server power supplies and 48-54 V conversion. GaN-on-Si exploits existing silicon fabs (see [[gan-substrates]]).

### Market structure (three markets, three leaders)
- **SiC substrates (2024 revenue, TrendForce):** Wolfspeed 33.7%, TankeBlue 17.3%, SICC 17.1%, Coherent 13.9%; the four hold 82%, and the two Chinese firms about 34%.
- **SiC devices:** STMicroelectronics 32.6% of 2023 revenue, with onsemi, Infineon and others.
- **GaN devices:** Innoscience about 30% in 2024 (Yole), with Navitas and others.
SICC reports 51.3% of 8-inch substrates in 2025 (a Chinese city-government release, treat as unverified).

### Supply-chain link
GaN devices need gallium, supplied mostly from China (see [[gallium]]); the SiC chain depends on high-purity SiC powder, graphite and crystal-growth furnaces (see [[high-purity-graphite]]).`,
deep:`### Device physics
Breakdown field E_c scales approximately as bandgap^(2-2.5); the specific on-resistance of the drift region goes as V_B²/(ε μ E_c³), so Baliga's figure of merit (εμE_c³) is about 500 times silicon for SiC and about 900 times for GaN (idealised). That lets designers choose lower resistance, smaller die, or higher switching frequency. At 800 V DC rack distribution and solid-state transformers, SiC at 1.2-1.7 kV and GaN at 650-900 V are candidate switches in the AC-DC and DC-DC stages (see [[power]] and [[module]]).

### SiC crystal and device manufacturing
Bulk crystals are grown by PVT (sublimation of SiC powder at 2,200-2,400 °C in graphite crucibles with seed crystals; temperature gradient and Ar pressure control growth), yielding polytype 4H-SiC. Growth rate is only about 0.2-0.5 mm/h, so boules of 20-50 mm take days. Wafers are sliced (diamond wire; SiC's hardness makes slicing and polishing slow and costly), epitaxially coated by CVD at about 1,600 °C to build the drift layer, and processed in fabs with high-temperature implant and anneal (above 1,600 °C, because dopants barely diffuse). Gate-oxide reliability (interface traps at SiC/SiO₂, threshold-voltage instability) is the main device-level challenge. The shift to 8-inch wafers aims to lower cost; Chinese suppliers expanded fast, and the substrate price has fallen substantially.

### GaN-on-Si
AlGaN/GaN heterostructures grown by MOCVD on 150-200 mm silicon form a 2D electron gas with high mobility. The lattice and thermal mismatch with silicon needs buffer layers; e-mode (normally-off) operation comes via p-GaN gates or cascode structures. Dynamic on-resistance and trapping set reliability. Vertical GaN on GaN substrates is emerging for higher voltage.

### Market and geopolitics
Substrate leaders are Wolfspeed (US), Coherent (US) and Chinese firms (TankeBlue, SICC) who are first and second by capacity in some metrics (Yole). Device leaders: STMicroelectronics, onsemi, Infineon, Wolfspeed, ROHM for SiC; Innoscience, Navitas, Infineon, EPC and TSMC-foundry customers for GaN; Chinese UNT at about 5% of SiC devices in 2025. Gallium supply (China-dominated, see [[gallium]]) feeds GaN, and graphite and SiC powder purity underpin SiC growth. Because SiC and GaN power stages sit in the 800 V power path of AI racks, their adoption links the chip supply chain to data-center power design.`}});
