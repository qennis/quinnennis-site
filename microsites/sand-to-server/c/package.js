N({id:'pkg',parent:'root',ord:7,title:'Packaging & test',short:'Cutting, connecting, stacking and testing dies. For AI chips, the package is now a system in its own right.',seq:true,glyph:GLYPH.pkg,tags:'advanced packaging OSAT CoWoS HBM chiplets',
fig:()=>S.fig(S.svg('0 0 680 300',`
${S.r(20,250,640,30,'nit')}${S.t(340,270,'Organic package substrate (ABF build-up) → BGA balls to board','b')}
${[60,140,220,300,380,460,540,620].map(x=>`<circle cx="${x}" cy="288" r="6" fill="var(--w)"/>`).join('')}
${S.r(60,210,560,30,'si')}${S.t(340,230,'Silicon interposer / bridge + RDL (CoWoS)','b')}
${[90,520].map(x=>[0,1,2,3,4,5,6,7].map(i=>S.r(x,196-i*20,70,16,'metal',2)).join('')+S.r(x,196,70,10,'w')).join('')}${S.t(125,30,'HBM stack','b')}${S.t(555,30,'HBM stack','b')}
${S.r(190,130,140,70,'pd',4)}${S.r(350,130,140,70,'pd',4)}${S.t(260,170,'GPU die','b')}${S.t(420,170,'GPU die','b')}
${S.t(340,110,'die-to-die link','s')}${S.p('M330 160h20','cus')}
${[200,240,280,320,360,400,440,480].map(x=>`<circle cx="${x}" cy="205" r="3" fill="var(--cu)"/>`).join('')}${S.t(340,245,'','s')}`,600),'A Blackwell-class package (schematic): two reticle-size logic dies plus eight HBM stacks on a CoWoS-L interposer, on an organic substrate.'),
levels:{
simple:`After the fab, wafers are tested, chip by chip, with needle-like probes. Then they are cut apart. Each good die gets a "package" that protects it, connects its microscopic pads to the much coarser world of a circuit board, and helps get the heat out.

For AI chips, packaging has become as important as the chip itself. Several big logic dies and stacks of high-bandwidth memory sit side by side on a slab of silicon wired with thousands of tiny connections. The world's capacity for this advanced packaging was one of the biggest bottlenecks of the AI boom.`,
grad:`### Flow
1. **Wafer sort (probe):** electrical test of every die and known-good-die screening.
2. **Backgrind and dicing:** blade, laser stealth dicing, or plasma dicing.
3. **Die attach and interconnect:** wire bond (legacy and memory); flip-chip (C4/µbumps); 2.5D on interposers; 3D stacking with TSVs or hybrid bonding.
4. **Underfill, lid or TIM, and mold.**
5. **Final test:** ATE at temperature, system-level test, burn-in.

### Why packaging moved to the center
- **Reticle limit:** one die can't exceed ~858 mm², so bigger systems need multiple dies stitched by dense die-to-die links.
- **Memory bandwidth:** HBM must sit millimetres from the logic die with ~thousands of wires per stack. That needs silicon-class wiring density.
- **Chiplet economics:** smaller dies yield better and can mix process nodes (I/O on N6, compute on N3).

### Hierarchy of interconnect density
| Technology | Pitch | Density (per mm²) |
|---|---|---|
| BGA to board | ~0.8–1 mm | ~1 |
| C4 flip-chip bump | ~130–150 µm | ~50 |
| µbump (2.5D/HBM) | ~25–55 µm | ~400–1,600 |
| Hybrid bond | ~1–9 µm | 10⁴–10⁶ |`,
deep:`### The bandwidth-energy frontier
Die-to-die links are compared by bandwidth density (Tb/s per mm of die edge, or per mm²) and energy (pJ/bit). Approximate figures:
- Organic-substrate SerDes: ~1–2 pJ/bit.
- 2.5D parallel links (UCIe advanced, NV-HBI, AIB): ~0.3–0.5 pJ/bit at ~1–10 Tb/s/mm.
- Hybrid-bonded 3D: ≲0.05–0.1 pJ/bit with ~10–100× the density.

Physically, shorter wires mean less capacitance, which allows simple unterminated CMOS drivers instead of equalized SerDes. The pJ/bit of the package boundary sets how finely a system can be partitioned.

### Thermo-mechanics
Each material has a different coefficient of thermal expansion:
- Si: 2.6 ppm/K.
- Cu: 17.
- Organic substrate: ~10–17.
- Mold: ~8–12.

Large packages (~80×80 mm+) warp and crack during reflow and thermal cycling. Warpage of a few hundred µm across a large substrate breaks bump joints, and low-k BEOL can crack (chip-package interaction). Package size growth for AI (CoWoS-L at ~5–9× reticle interposers) is limited as much by mechanics as by lithography.`},
policy:{who:`- **OSATs:** ASE/SPIL (Taiwan, #1), Amkor (US, #2), JCET (China, #3), Tongfu, Huatian, PTI, KYEC.
- **Foundry packaging:** TSMC (CoWoS, InFO, SoIC), Intel (EMIB, Foveros), Samsung (I-Cube, X-Cube).
- **HBM:** SK hynix, Samsung, Micron.`,
choke:`- **Packaging capacity:** CoWoS was the binding AI supply constraint in 2023–25. TSMC roughly doubled capacity each year.
- **Substrates:** ABF build-up film (Ajinomoto, ~95%+), plus substrate capacity (Ibiden, Unimicron, Shinko, AT&S).
- **Glass cloth:** low-CTE T-glass cloth (Nittobo) was short in 2025–26.`,
china:`- **Assembly and test:** mainland China holds roughly 30% of global capacity (a 2025 vendor estimate). JCET and Tongfu are top-tier OSATs.
- **Advanced 2.5D/3D:** capability is growing. Huawei-linked and domestic packaging lines support Ascend 910C (two dies). Domestic HBM (CXMT) is the critical gap.`,
controls:`- **US Dec 2024:** controls on HBM (3A090.c) and on certain advanced-packaging tools.
- **US Jan 2025 foundry rule:** brought OSATs into due-diligence obligations for advanced dies.
- **CHIPS Act:** funds US advanced packaging (Amkor Arizona, the NAPMP program).`}});

N({id:'sort',parent:'pkg',title:'Wafer probe, thinning & dicing',short:'Testing every die on the wafer, then grinding and cutting without cracking anything.',tags:'wafer sort probe card dicing stealth dicing backgrind',
levels:{
simple:`Before cutting the wafer apart, a "prober" presses a card with thousands of microscopic needles onto each chip's pads and runs electrical tests, marking the bad ones. The wafer is then ground thinner from the back, sometimes to thinner than paper, and cut apart. That is done with a diamond saw, with a laser that cracks it from inside, or with plasma. Brittle silicon and fragile insulating layers mean this step can break chips if done carelessly.`,
grad:`### Wafer sort
Probe cards (MEMS-based cantilever or vertical probes) contact pads or bumps at ~40–150 µm pitch, with thousands of probes and parallel multi-site testing. The ATE applies scan patterns, memory BIST, IDDQ, and at-speed tests. Results produce wafer maps and feed yield learning. For 2.5D/3D, **known-good-die** quality is crucial: one bad die in an 8-HBM + 2-GPU package scraps all of it. Probing µbumps at 40 µm pitch, and stacks pre-assembly, is increasingly hard.

### Backgrind and stress relief
Wafers are thinned from 775 µm to ~50–100 µm (or ~30 µm for HBM DRAM dies) with coarse and fine grinding, then CMP or dry polish to remove subsurface damage. Tape or temporary bonding carriers support thin wafers.

### Dicing
- **Blade dicing:** diamond blade at ~30–60k rpm. Low-k layers chip and delaminate, so a laser groove precedes the blade.
- **Stealth dicing (Hamamatsu, Disco):** an IR laser focused inside the Si creates a modified layer, and tape expansion cleaves it. No kerf loss, no debris.
- **Plasma dicing:** DRIE (Bosch process) etches all streets at once. Good for small dies and arbitrary shapes, with strong die edges.`,
deep:`### Die strength
Fracture strength follows Weibull statistics and depends on edge flaws from dicing. Thin dies under bending (thermo-mechanical stress during assembly) fail from the largest flaw:

$$ P_f = 1 − exp(−(σ/σ_0)^m) $$ Smooth plasma- or stealth-diced edges raise σ₀ and m.

### Contact physics of probing
Probe tips must break through native Al₂O₃ or Cu oxide, or bump surface films, with scrub, while leaving pads bondable. Contact resistance depends on force, tip geometry, and cleaning cycles. At µbump pitches, probe-induced bump deformation affects later bonding, which motivates contactless or sacrificial-pad test strategies.`},
policy:{who:`Probe cards: FormFactor (US), Technoprobe (Italy), MJC (Japan). Probers: Tokyo Seimitsu (Accretech), TEL. Dicing and grinding: Disco (Japan, dominant), Accretech. ATE: Advantest, Teradyne.`,choke:`Disco in dicing and grinding. Advantest and Teradyne in ATE.`,china:`Domestic probers and testers (Changchuan/长川, Huafeng/华峰) cover mature needs. Disco equipment is widely used in China.`,controls:`Mostly uncontrolled, except as end-use and entity restrictions apply. Some advanced-test items for AI chips were considered in 2024–25 rules.`}});

N({id:'substrate',parent:'pkg',title:'Bumps, substrates & flip-chip',short:'Solder bumps and organic build-up substrates that fan thousands of signals out to the board.',tags:'C4 flip-chip ABF substrate microbump solder underfill',
levels:{
simple:`A flip-chip die is turned upside down and soldered onto a package substrate: a small, very dense circuit board made of build-up resin film and copper. The substrate spreads the chip's tens of thousands of connections out to the coarser balls that solder onto the main circuit board. Big AI packages are so large and power-hungry that their substrates have 20+ layers and are among the hardest circuit boards ever made.`,
grad:`### Bumps
- **C4 (controlled-collapse chip connection):** SnAg solder bumps at ~130–150 µm pitch. Surface tension self-aligns the die during reflow.
- **Cu pillar + solder cap:** finer pitch (~40–80 µm) and better electromigration.
- **Microbumps:** ~25–55 µm pitch for HBM and interposer connections. Mass reflow or thermocompression bonding (TCB).

### Substrates
ABF (Ajinomoto Build-up Film) dielectric with semi-additive copper:
- Lines and spaces down to ~8/8–5/5 µm.
- Laser-drilled microvias.
- Glass-fibre-reinforced core (T-glass for low CTE).

AI packages run ~70–100+ mm per side with ~20+ build-up layers. Substrate yield falls steeply with size and layer count. Glass-core substrates (Intel, Absolics/SKC) promise flatter and finer wiring for the late 2020s.

### Underfill
Capillary or molded underfill (epoxy with silica filler) couples die and substrate mechanically. It spreads thermal-mismatch strain away from the corner bumps, which otherwise fail by fatigue.`,
deep:`### Solder joint fatigue
Thermal cycling imposes cyclic shear strain on the bumps:

$$ Δγ ≈ ΔαΔT·DNP/h $$ DNP is the distance to the neutral point and $h$ the joint height.

Coffin–Manson predicts cycles to failure, $N_f ∝ Δγ^{−1/c}$ with c ≈ 0.5. Underfill reduces effective strain by ~10×. Large packages have large DNP, so corner joints are critical. Intermetallic growth (Cu₆Sn₅, Cu₃Sn) and electromigration in solder under the high currents of AI chips (hundreds of A through thousands of bumps) are additional failure modes.

### Power delivery through the package
A 1 kW chip at ~0.8 V draws ~1,250 A. Distributing that through bumps (~0.1–0.2 A each, EM-limited) requires thousands of power and ground bumps. The substrate's power planes must keep IR drop and inductive droop low. That is driving integrated voltage regulators (IVR) in or under the package, and vertical power delivery from VRMs placed directly beneath the package.`},
policy:{who:`Substrates: Ibiden (Japan), Unimicron (Taiwan), Shinko (Japan), AT&S (Austria), Nan Ya PCB, Kinsus, Samsung Electro-Mechanics, SEMCO. ABF film: Ajinomoto (Japan). Glass cloth: Nittobo (Japan).`,choke:`ABF film (Ajinomoto) and high-end T-glass cloth (Nittobo). Large-format AI substrate capacity is concentrated in Ibiden and Unimicron.`,china:`Shennan Circuits and Zhen Ding (Taiwan-owned, with mainland plants) are growing ABF substrate makers. Domestic ABF-equivalent films (e.g. from Guangdong Shengyi) are in development.`,controls:`Not specifically controlled. Japan's Ajinomoto near-monopoly is a latent allied lever.`,
match:`PCB fabrication is a sub-tier China exposure for the US buildout. Mainland-owned firms make roughly a third of global PCB output value, and an estimated 53–56% of it is made in China.`}});

N({id:'cowos',parent:'pkg',title:'2.5D integration: interposers & bridges',short:'CoWoS, EMIB and friends: putting dies side by side on silicon-grade wiring.',tags:'CoWoS-S CoWoS-L EMIB interposer silicon bridge RDL TSV',
levels:{
simple:`To connect a GPU to its memory stacks with thousands of wires, the dies are placed side by side on a thin slab of silicon called an interposer. It is patterned like a chip's top wiring layers but much bigger. TSMC's version is called CoWoS ("chip on wafer on substrate"). Newer variants replace the giant silicon slab with small silicon bridges embedded where the dies meet, which allows even bigger packages more cheaply.`,
grad:`### Variants
- **CoWoS-S:** a passive silicon interposer with TSVs, up to ~3.3× reticle via stitching. Used by A100 and H100.
- **CoWoS-L:** an organic RDL interposer with embedded **local silicon interconnect (LSI)** bridges under die edges, up to ~5.5× reticle and growing. Used by Blackwell B200/GB200.
- **CoWoS-R:** organic RDL only, coarser.
- **Intel EMIB:** silicon bridges embedded in the organic substrate. **Foveros:** 3D face-to-face stacking. EMIB-T adds TSVs to bridges.
- **InFO (TSMC):** fan-out wafer-level packaging (Apple, and InFO-LSI for some HPC).

### Flow (CoWoS-S, simplified)
1. Fabricate the interposer wafer: TSVs (~10 µm × 100 µm), several BEOL-like metal layers at ~0.4–1 µm pitch, and µbumps.
2. **Chip on wafer:** attach logic and HBM to the interposer wafer (µbump TCB or mass reflow).
3. Underfill and mold.
4. Thin the interposer to reveal the TSVs, and add C4 bumps on the back.
5. Singulate and attach to the organic substrate (the "on substrate").

### Capacity race
TSMC CoWoS capacity rose from roughly ~15k wafers/month (2023) to ~35k (end-2024), with estimates of ~70–80k by end-2025 and 120–140k at TSMC in 2026 (TrendForce). NVIDIA consumed the majority. Amkor and ASE/SPIL took overflow. Interposer area per GPU keeps rising, so wafer capacity doesn't map 1:1 to units.`,
deep:`### Why silicon wiring
Interposer lines at ~0.4–2 µm pitch allow ~1,000s of wires per mm of die edge, which matches the HBM interface (1,024 data pins per HBM3E stack, 2,048 per HBM4) at short reach (~mm). Organic substrates at ~10 µm L/S can't. Electrical reach is limited by RC: thin interposer wires (~1 µm² cross-section) have ~20 Ω/mm. A few mm of unterminated wire is fine at ~6–10 Gb/s per pin. Longer needs equalization.

### Warpage and stress at 5–9× reticle
A large silicon or organic interposer on an organic substrate is a bimetal strip. Warpage from CTE mismatch scales roughly with $L^2$ (plate theory), so doubling interposer size quadruples warpage. Mitigations: stiffeners, lids, low-CTE cores, and careful mold compound engineering. TSMC's roadmap to ~9× reticle CoWoS-L (and to SoW, system-on-wafer, for Tesla Dojo-like wafer-scale designs) depends as much on mechanics as on interconnect.

### Panel-level packaging
Moving from 300 mm round wafers to ~510×515 mm or 600×600 mm panels improves area utilization for large rectangles (more interposers per substrate). It is the next capacity lever, with TSMC CoPoS and ASE/Amkor panel lines, at the cost of new tools and handling.`},
policy:{who:`TSMC (CoWoS, ~majority of AI 2.5D), ASE/SPIL, Amkor, Intel Foundry (EMIB, offered externally), Samsung (I-Cube). Tools: Disco, BESI, ASMPT, Hanmi (TCB bonders), Applied/Lam (TSV), TEL.`,choke:`TSMC CoWoS capacity. TCB bonders (Hanmi, ASMPT, Shinkawa, Hanwha) for HBM and chip-on-wafer.`,china:`Domestic 2.5D capability exists (JCET XDFOI, Tongfu, SJ Semi), plus Huawei-linked lines for Ascend. Scale and interposer quality trail TSMC.`,controls:`- **US Dec 2024:** some advanced-packaging-relevant tools.
- **US Jan 2025 foundry rule:** OSAT due diligence.
- **Taiwan:** expanded its own entity controls on Huawei and SMIC in June 2025.`}});

N({id:'hybrid',parent:'pkg',title:'3D stacking & hybrid bonding',short:'Copper-to-copper bonds at micron pitch: stacking dies as if they were one.',tags:'hybrid bonding SoIC Foveros Direct TSV 3D V-Cache wafer-to-wafer die-to-wafer',
levels:{
simple:`Hybrid bonding joins two chips face-to-face with no solder at all. Both surfaces are polished flat to atomic smoothness, with tiny copper pads embedded in glass. When pressed together, the glass surfaces stick on contact. Gentle heating then makes the copper pads swell and fuse. This allows connections a few microns apart, a hundred times denser than solder bumps. It already stacks extra cache memory on AMD processors and joins memory arrays to their logic in some flash chips.`,
grad:`### Process
1. **Surface prep:** dielectric (SiO₂/SiCN) with Cu pads recessed a few nm below it after CMP. Roughness <0.5 nm RMS.
2. **Activation:** plasma activation and hydration of the dielectric.
3. **Room-temperature bonding:** dielectric-to-dielectric (Si–OH hydrogen bonds converting to Si–O–Si).
4. **Anneal (~200–400 °C):** Cu expands more than oxide (CTE ~17 vs ~0.5 ppm/K), closing the recess. Interdiffusion makes the metallic bond.

### Wafer-to-wafer vs die-to-wafer
- **W2W:** high throughput and best alignment (~100–200 nm), but no known-good-die selection, so yield multiplies. Used for image sensors, YMTC Xtacking, and backside power.
- **D2W:** chiplets placed individually (KGD) on a target wafer. Throughput is lower and particles and die-edge cleanliness are hard. Used by TSMC SoIC and AMD 3D V-Cache.

### Pitch and density
Production pitches are ~9 µm (V-Cache) and ~3–6 µm (SoIC), with ~1 µm W2W demonstrated. Bandwidth density can exceed 10 Tb/s/mm² at well below 0.1 pJ/bit.

### HBM
HBM4/4E with 16–20 high stacks may adopt hybrid bonding to meet the JEDEC height limit (~775 µm) and improve thermals. Current HBM uses µbumps with MR-MUF or TC-NCF.`,
deep:`### Bonding energy and voids
Bond strength after anneal approaches the bulk fracture energy of SiO₂ (~2–3 J/m²). Any particle of height $h$ creates an unbonded void of radius

$$ R ≈ \sqrt{h}·(2E't_w^3/(3γ))^{1/4} $$ This follows from plate mechanics: E' is the plate modulus, $t_w$ the wafer thickness, γ the adhesion energy.

A 100 nm particle can void a ~mm region on a full-thickness wafer. That is why hybrid bonding needs front-end-grade cleanliness in a packaging context.

### Overlay and pad design
Pad misalignment δ reduces contact area. With pad diameter $d$ and pitch $p$, alignment needs to be ≲ $d/4$. Run-out (distortion scaling across the wafer) and bonding-wave distortion dominate W2W error. Die placement accuracy and thermal drift dominate D2W. Pads are sized asymmetrically (one larger) to tolerate offset.

### Thermal
Stacking puts heat sources in series. The thermal resistance of thinned Si plus bonding dielectric is small, but the *buried* die can only shed heat through the top die. Logic-on-logic stacking with ~100 W/cm² per tier is a frontier problem. Thermal TSVs and backside heat paths are active research.`},
policy:{who:`Bonders: EVG (Austria; W2W), BESI (Netherlands; D2W, with Applied as investor/partner), SUSS, TEL, Shibaura. Integrators: TSMC (SoIC), Intel (Foveros Direct), Sony (image sensors), YMTC (Xtacking), Samsung, SK hynix.`,choke:`BESI dominates D2W hybrid bonders, and EVG leads W2W.`,china:`YMTC's Xtacking is one of the world's most mature W2W hybrid-bonding production flows. It is a genuine Chinese strength. Domestic bonder makers (e.g. Piotech subsidiaries, Tuojing) are emerging.`,controls:`- **US Dec 2024:** added certain bonding and related equipment.
- **Netherlands and Austria:** control questions for BESI and EVG tools remain politically live.`}});

N({id:'hbm',parent:'pkg',title:'High-bandwidth memory (HBM)',short:'DRAM dies thinned, drilled with TSVs and stacked 8–16 high next to the GPU.',tags:'HBM HBM3E HBM4 TSV DRAM stack MR-MUF base die SK hynix CXMT',
fig:()=>S.fig(S.svg('0 0 560 300',`
${S.r(140,250,280,26,'pd',3)}${S.t(280,268,'Base logic die (PHY, test)','s')}
${Array.from({length:12},(_,i)=>S.r(140,228-i*18,280,14,'nd',2)).join('')}
${[180,230,280,330,380].map(x=>S.p(`M${x} 30V250`,'cus')).join('')}${S.t(450,140,'TSVs: ~1,000s','s','start')}${S.t(450,158,'per die','s','start')}
${S.t(110,140,'12–16 DRAM dies','s','end')}${S.t(110,158,'~30–50 µm thick','s','end')}${S.t(280,20,'Stack height ≤ ~720–775 µm (JEDEC)','s')}`,500),'An HBM stack. A 1,024-bit (HBM3E) or 2,048-bit (HBM4) interface drops straight down through TSVs to the interposer.'),
levels:{
simple:`AI chips are starved for memory bandwidth, so their memory sits right next to them in stacks. HBM takes 8 to 16 thin DRAM chips, drills thousands of tiny copper-filled holes through each (through-silicon vias), and stacks them on a logic "base" chip. The result is a memory cube with a data bus over a thousand wires wide. Each stack delivers more than a terabyte per second. HBM is now one of the most valuable, and scarcest, parts of an AI accelerator.`,
grad:`### Generations
| Gen | Bus width | Pin rate | BW per stack | Max height / capacity |
|---|---|---|---|---|
| HBM2E | 1,024 | ~3.6 Gb/s | ~460 GB/s | 8-hi, 16 GB |
| HBM3 | 1,024 | 6.4 | ~820 GB/s | 12-hi, 24 GB |
| HBM3E | 1,024 | ~9.2–9.8 | ~1.2 TB/s | 12-hi, 36 GB |
| HBM4 | 2,048 | ~8–11 | ~2–2.8 TB/s | 12–16-hi, 36–64 GB |

A B200-class GPU uses 8 stacks of HBM3E (~192 GB, ~8 TB/s). GB300-class parts use 12-high stacks (288 GB).

### Manufacturing
1. DRAM front end (1b/1c-nm class).
2. TSV etch, liner, and Cu fill (via-middle).
3. Wafer thinning to ~30–50 µm.
4. Microbumping.
5. Stacking: SK hynix's **MR-MUF** (mass-reflow molded underfill, good thermals) or Samsung/Micron **TC-NCF** (thermocompression with non-conductive film).
6. Base die test, then stack test.

Yield is the product over every die and every bond, so KGD screening and repair (spare TSVs, rows) are crucial.

### HBM4's base die
HBM4 doubles the bus width, and its base die moves to a logic foundry process (e.g. TSMC N12/N5 for SK hynix). That allows custom logic in the base ("custom HBM" for hyperscalers) and ties HBM supply to foundry capacity.`,
deep:`### Why HBM is hard to make
- **Area penalty:** TSVs and their keep-out zones consume DRAM die area (~10%+).
- **Thermal limits:** DRAM retention degrades above ~85–95 °C, while the stack sits millimetres from a ~1 kW GPU. Heat must flow *up* through all the dies, and the thermal resistance of underfill layers between dies dominates. That is why MR-MUF, with higher-conductivity mold, helped SK hynix lead.
- **Yield math:** with per-die yield $y_d$ and per-bonding-step yield $y_b$, stack yield ≈ $y_d^n y_b^{n}$. For n = 12, 99% each gives ~79%. 12-high and 16-high stacks punish small per-step losses.
- **Signal integrity:** ~2,000 single-ended lines at ~10 Gb/s over short interposer channels, with tight skew budgets. PHY design on both sides (GPU and base die) is co-optimized.

### Bandwidth per watt
HBM3E transfer energy is ~3–4 pJ/bit, vs ~10–20 pJ/bit for GDDR or DDR across a board. For a decode-bound LLM, memory energy can rival compute energy. Hence ideas like processing-in-memory in the base die, and higher-bandwidth stacking via hybrid bonding.`},
widget:(h)=>{const w=S.wid(h,'HBM bandwidth calculator','Per-stack bandwidth = bus width × pin rate / 8. Multiply by stacks per package.');const o=S.out(w);
 S.ctl(w,[{k:'b',label:'Bus width',min:0,max:1,step:1,value:0,fmt:i=>i?'2,048 (HBM4)':'1,024 (HBM3E)'},{k:'r',label:'Pin rate',min:3,max:12,step:0.1,value:9.6,unit:'Gb/s'},{k:'n',label:'Stacks per package',min:1,max:12,step:1,value:8},{k:'hi',label:'Dies per stack',min:4,max:16,step:4,value:12},{k:'g',label:'Die density',min:16,max:32,step:8,value:24,unit:'Gb'}],v=>{const bw=(v.b?2048:1024)*v.r/8;const cap=v.hi*v.g/8;o.innerHTML=`${(bw*v.n/1000).toFixed(1)} TB/s <small>package · ${(bw/1000).toFixed(2)} TB/s per stack · ${(cap*v.n).toFixed(0)} GB total</small>`})},
policy:{who:`SK hynix (about 50% of HBM revenue in Q2 2026, down from 64% a year earlier; NVIDIA's lead supplier), Samsung (~33%, qualified for HBM3E with NVIDIA after delays), Micron (~18%). Tools: Hanmi and Hanwha (TCB), ASMPT, SEMES, BESI.`,choke:`Three suppliers, all Korean or American. HBM was supply-constrained throughout 2023–26.`,china:`- **CXMT:** plans limited HBM3E output at 20–30% yields (Reuters, Oct 2026), and its HBM3E performance is reported to be closer to older HBM3. Its own filings do not mention HBM. It listed in Shanghai in July 2026.
- **Huawei:** announced self-developed HBM (HiBL / HiZQ) for the Ascend 950 series in Sept 2025.
- **Stockpiles:** pre-control Samsung HBM was stockpiled.`,controls:`- **US Dec 2024:** HBM controlled under 3A090.c (memory bandwidth density > 2 GB/s/mm²), effectively all HBM2E+ to China. Includes FDPR reach to foreign-made HBM.
- **Entity List:** CXMT is not on it as of mid-2026, a recurring policy debate.
- **US-person and SME rules:** restrict advanced DRAM tools (≤18 nm half-pitch).`,
match:`- **Unknown:** the size and run-out of the foreign HBM stockpile bought before December 2024. One analyst estimate puts it at about 1.6 million 910C packages' worth.
- **CXMT:** HBM volumes come from outside estimates, and one analyst path has about 5,000 HBM wafer starts a month at end-2025.`}});

N({id:'ftest',parent:'pkg',title:'Final test, burn-in & system-level test',short:'Proving each package works across temperature and voltage, and weeding out early failures.',tags:'ATE final test burn-in SLT binning',
levels:{
simple:`Packaged chips are tested again under realistic conditions: hot, cold, at different voltages, and running real software for minutes at a time. Some are "burned in" at high temperature and voltage to flush out weak parts that would otherwise fail early in a customer's data centre. The results also sort chips into speed and power grades. For a big AI package, testing can cost as much time as some manufacturing steps.`,
grad:`### Test layers
- **ATE final test** (Advantest V93000, Teradyne UltraFLEX): structural scan, memory BIST, I/O characterization, power and leakage, at multiple temperatures.
- **System-level test (SLT):** boot real firmware and workloads on a board-like socket for minutes. It catches failures that structural tests miss, and its share has grown for complex SoCs and AI.
- **Burn-in:** elevated temperature and voltage stress to precipitate infant mortality. Wafer-level and package-level variants exist.

### Thermal control in test
Kilowatt-class packages need active thermal control in the test socket, with liquid-cooled thermal heads holding junction temperature during dynamic workloads. Test-cell power and cooling now limit test capacity.

### Bathtub curve
Failure rate vs time is high early (infant mortality, decreasing), flat in mid-life (random), and rising at end of life (wear-out: EM, TDDB, BTI). Burn-in moves the shipped population past the infant-mortality region.`,
deep:`### Acceleration models
Burn-in time is chosen so that an equivalent field age is accumulated:

$$ AF = exp[(E_a/k)(1/T_{use} − 1/T_{stress})]·exp[γ(V_{stress} − V_{use})] $$

AF for ~125 °C and +20% voltage can be ~100–1,000×. Hours of burn-in then equal months of field life. Over-stress risks consuming useful life or activating different mechanisms, so models are mechanism-specific.

### Silent data corruption
Hyperscalers report "mercurial cores" that compute incorrectly without crashing, at rates of ~1 per 1,000 machines. Causes are marginal timing paths at specific voltage, temperature, and data patterns. These escape ATE and SLT, motivating in-field periodic testing (Google, Meta) and on-die monitors (path-delay sensors).`},
policy:{who:`Advantest (Japan, ~58% of the tester market by its own 2024 figure) and Teradyne (US). Probe/test: FormFactor, Cohu, KYEC. SLT: Advantest, Teradyne, and in-house rigs.`,choke:`ATE is a near-duopoly (an estimated ~80% between Advantest and Teradyne). Advantest dominates AI and HPC test.`,china:`Changchuan and Huafeng supply domestic ATE for analog and mature digital. High-end digital ATE is imported.`,controls:`- **ATE:** high-end ATE for advanced AI chips was among items considered in 2024–25 US rules.
- **Advantest exposure:** Advantest's China sales have been significant.`}});
