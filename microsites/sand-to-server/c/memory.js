N({id:'memory',parent:'feol',ord:9,title:'Memory chips: DRAM & 3D NAND',short:'Same toolset, different physics: capacitors that leak and charge traps stacked 300 layers high.',tags:'DRAM NAND memory CXMT YMTC',
levels:{
simple:`Logic chips compute; memory chips store. They are made in the same kinds of fabs with the same tools, but they are optimized for density and cost rather than speed.
- **DRAM** (working memory) stores each bit as a tiny charge on a capacitor that slowly leaks, so it must be refreshed thousands of times a second.
- **NAND flash** (storage) traps electrons in an insulating layer, where they stay for years without power.

To keep getting denser, NAND went vertical: today's chips stack 200 to 300+ layers of memory cells like floors in a skyscraper. HBM, the memory beside AI chips, is made of stacked DRAM.`,
grad:`### Market structure
- **DRAM:** Samsung, SK hynix, Micron (over 90% of revenue together), plus CXMT (China), Nanya, and Winbond.
- **NAND:** Samsung, SK hynix/Solidigm, Kioxia/SanDisk, Micron, and YMTC.

Memory is cyclical and capital-intensive. AI demand (HBM, high-capacity DDR5, enterprise SSDs) drove a historic upcycle in 2024–26.

### Why memory scaling differs
- **DRAM:** density is limited by the storage capacitor. It needs ~10–20 fF regardless of cell size, which is why capacitors became ~1 µm-tall pillars with aspect ratios of 50–100. Half-pitch scaling slowed to ~1–2 nm per generation (1a/1b/1c ≈ 14–12 nm class). EUV entered for a few layers. Vertical/3D DRAM is in R&D.
- **NAND:** density scales by layer count rather than lithography. 3D NAND cells use relaxed ~40–50 nm-class lithography, and the cost is in HAR etch and deposition ([[hare|HAR etch]]). This makes NAND less lithography-dependent, and more etch- and deposition-dependent, than logic. That matters for export-control design.`,
deep:`### Memory as the economic engine of tool demand
Memory capex is ~30–40% of WFE in up-cycles. Control thresholds are expressed in memory-specific metrics:
- DRAM ≤18 nm half-pitch.
- NAND ≥128 layers (later raised in practice by YMTC's progress).

Because NAND advances by layers, controls on etch and deposition bite harder than lithography controls. YMTC's continued layer-count progress under controls shows how hybrid bonding and domestic etch partly route around them.

### DRAM-HBM coupling
HBM consumes ~3× the wafer area per bit of standard DRAM: TSV area, larger die, lower stack yield. HBM growth therefore pulls DRAM wafer capacity away from commodity DRAM. Leading-node DRAM capacity (1b/1c) and TSV/stacking capacity jointly bind AI memory supply.`},
policy:{who:`DRAM: Samsung, SK hynix, Micron, CXMT. NAND: Samsung, SK hynix (incl. Solidigm), Kioxia/SanDisk, Micron, YMTC.`,choke:`HBM-capable DRAM (three firms). Advanced HAR etch for NAND (Lam/TEL).`,china:`- **CXMT:** reached about 10% of global DRAM revenue in Q2 2026 (a Counterpoint estimate) with DDR5/LPDDR5. It listed in Shanghai in July 2026.
- **YMTC:** reported ~270–290+ layer Xtacking NAND by 2025 despite being on the Entity List since 2022.`,controls:`- **US:** advanced-memory thresholds in the Oct 2022 rules (DRAM ≤18 nm hp, NAND ≥128 layers). YMTC is on the Entity List (Dec 2022). CXMT had not been added to the Entity List as of mid-2026 reports, though Reuters reported in June 2026 that an interagency committee had approved listing it.
- **HBM:** controlled under 3A090.c (Dec 2024).`}});

N({id:'dram',parent:'memory',title:'DRAM: the 1T1C cell',short:'A transistor and a capacitor per bit; sense amplifiers that detect a few femtocoulombs.',tags:'DRAM 1T1C capacitor buried word line sense amplifier refresh retention',
fig:()=>S.fig(S.svg('0 0 600 260',`
${S.r(40,200,520,40,'pd')}${S.t(300,225,'p-Si substrate','b')}
${S.r(170,160,40,60,'poly',4)}${S.t(190,150,'buried WL','s')}${S.r(250,160,40,60,'poly',4)}
${S.r(110,190,60,14,'nd')}${S.r(210,190,40,14,'nd')}${S.r(290,190,60,14,'nd')}
${S.r(222,60,16,130,'metal')}${S.t(230,52,'bit-line contact','s')}
${S.r(120,40,40,150,'hk',6)}${S.r(130,50,20,140,'metal')}${S.r(300,40,40,150,'hk',6)}${S.r(310,50,20,140,'metal')}
${S.t(140,30,'capacitor pillar','s')}${S.t(320,30,'(AR ~50–100)','s')}
${S.t(450,110,'Two cells share','s','start')}${S.t(450,126,'one bit-line contact','s','start')}`,520),'Simplified DRAM cell pair: buried-channel access transistors, a shared bit-line contact, and tall cylindrical capacitors.'),
levels:{
simple:`A DRAM bit is a tiny bucket (capacitor) with a gate (transistor) in front of it. To write, open the gate and fill or empty the bucket. To read, open the gate and let the bucket's charge nudge the voltage on a long shared wire (the bit line). A sensitive amplifier decides whether that nudge was up or down. The buckets leak, so every bit is read and rewritten about every 32–64 milliseconds. That is "refresh".`,
grad:`### Read physics
The storage capacitor $C_s$ charge-shares with the bit-line capacitance $C_b$ (typically $C_b/C_s$ ≈ 5–10). The signal is

$$ ΔV = (V_{cell} − V_{BL,pre})·C_s/(C_s + C_b) ≈ ±(V_{DD}/2)·C_s/(C_s+C_b) $$

For $V_{DD}$/2 ≈ 0.55 V and $C_b/C_s$ = 6, ΔV ≈ 80 mV. Sense amplifiers (cross-coupled inverters) must resolve that against their own offset (V_th mismatch, Pelgrom) and noise. Sense-amp mismatch, not just capacitance, sets the minimum usable $C_s$.

### Structure at 1b/1c-nm
- **Buried channel array transistor (BCAT):** word line buried in a trench, giving a long effective channel in a small footprint to suppress leakage.
- **Capacitors:** cylinder or pillar with ZrO₂/Al₂O₃/ZrO₂ (ZAZ) or HfO₂-based high-k dielectrics, TiN electrodes, height ~1–1.5 µm, supported by nitride lattice "meshes" against collapse.
- **Periphery:** sense amps, decoders, I/O. Moving to high-k/metal gate and, in roadmaps, CMOS-bonded-under-array (as in 3D NAND).

### Retention and refresh
Retention time is limited by junction leakage (SRH generation through traps), gate-induced drain leakage, and sub-threshold leakage. The weakest ~ppm of cells set the refresh rate, so retention tails, not averages, matter. Row-hammer (disturbance from repeated adjacent-row activation) is a security-relevant reliability problem at tight pitches.`,
deep:`### Capacitor scaling limits
Required $C_s$ with area $A_{footprint}$ shrinking as $F^2$ (6F² cells) forces height $h$ to grow. For a cylinder of radius $r$, $C ≈ 2πε_0kh/\ln(r_o/r_i)$, roughly ε₀k·(2πrh)/t. With r ~10 nm and an EOT of ~0.5 nm, h ~1 µm gives ~10 fF. The aspect ratio ~1,000 nm / 20 nm = 50:1 is pushing HAR etch, conformal ALD, and mechanical stability simultaneously.

### 3D DRAM
Proposals stack horizontal 1T1C cells (laterally lying capacitors) in a NAND-like vertical stack, or use capacitorless gain cells (2T0C with IGZO oxide-semiconductor transistors, whose ultra-low off-current extends retention). Process challenges: lateral capacitor formation inside deep stacks, Si/SiGe epi superlattices for single-crystal channels, and staircase contacts. Samsung, SK hynix, and Micron target ~2030.

### Thermal sensitivity
Leakage roughly doubles every ~10 °C, so refresh must double, consuming bandwidth and power. HBM stacks sit beside hot GPUs, so DRAM thermal behaviour directly limits AI memory design ([[hbm|HBM]]).`},
widget:(h)=>{const w=S.wid(h,'DRAM sense signal','Charge sharing between cell and bit line. Sense amplifiers need roughly 3–5σ of their offset (say 15 mV σ) to read reliably.');const o=S.out(w);
 S.ctl(w,[{k:'cs',label:'Cell capacitance C_s',min:3,max:30,step:0.5,value:10,unit:'fF'},{k:'cb',label:'Bit-line capacitance C_b',min:20,max:150,step:5,value:60,unit:'fF'},{k:'v',label:'Array V_DD',min:0.8,max:1.4,step:0.05,value:1.1,unit:'V'}],v=>{const dv=v.v/2*v.cs/(v.cs+v.cb)*1000;o.innerHTML=`${dv.toFixed(0)} mV <small>signal · ${(dv/15).toFixed(1)}σ of a 15 mV sense-amp offset${dv/15<4?' (marginal)':''}</small>`})},
policy:{who:`Samsung, SK hynix, Micron, CXMT, Nanya. Capacitor dielectric ALD: ASM, TEL, Applied. HAR capacitor etch: Lam, TEL.`,choke:`EUV for 1b/1c DRAM layers (ASML). HAR etch and ALD for capacitors.`,china:`CXMT's DRAM node reportedly reached ~16 nm-class (G4) without EUV. Its HBM DRAM die is the key AI-relevant product.`,controls:`- **US:** DRAM ≤18 nm half-pitch triggers advanced-fab controls.
- **CXMT:** not on the Entity List as of mid-2026 reports, despite recurring proposals.`,
}});

N({id:'nand',parent:'memory',title:'3D NAND',short:'Charge-trap cells strung vertically through 200–300+ alternating layers.',tags:'3D NAND charge trap staircase Xtacking CMOS under array channel hole',
fig:()=>S.fig(S.svg('0 0 600 300',`
${Array.from({length:16},(_,i)=>S.r(60,40+i*14,300,12,i%2?'ox':'w')).join('')}
${[110,200,290].map(x=>S.r(x-12,36,24,232,'si',10)+S.r(x-5,40,10,224,'ox')).join('')}${S.t(210,288,'channel holes: ONO charge trap + poly-Si channel','s')}
${Array.from({length:8},(_,i)=>S.r(360,40+i*28,40+i*20,12,'w')).join('')}${S.t(470,40,'staircase','s','start')}${S.t(470,56,'(word-line contacts)','s','start')}
${S.t(30,150,'word','s','end')}${S.t(30,166,'lines','s','end')}`,520),'3D NAND array: horizontal word-line layers, vertical channel strings, and a staircase for contacting each layer.'),
levels:{
simple:`In 3D NAND, memory cells are stacked vertically. The factory deposits hundreds of alternating layers, drills millions of deep holes straight through them, and lines each hole with a sandwich of insulators that can trap electrons. Each layer the hole passes through becomes one memory cell, so one hole is a vertical string of hundreds of cells. A staircase cut into the edge of the stack lets each layer be wired up separately.`,
grad:`### Process
1. Deposit an alternating SiO₂/SiN (ONON) stack: 200–300+ pairs, ~8–12 µm thick, often in 2–3 "decks".
2. Etch the channel holes (HAR, ~100 nm diameter) through each deck. Deck-to-deck alignment is critical.
3. Line the holes with blocking oxide, Si₃N₄ charge trap, and tunnel oxide (the ONO stack), then poly-Si channel and an oxide core fill.
4. Etch slits, replace the sacrificial SiN with tungsten (or Mo) word lines through the slits ("replacement gate"), then fill the slits.
5. Form the staircase: repeated trim-etch cycles of a resist or hardmask to expose each layer's landing pad, then contacts.
6. Periphery CMOS: either beside the array, under it (CuA/PUC), or on a separate bonded wafer (YMTC **Xtacking**, now also Kioxia CBA and others).

### Cell physics
Programming injects electrons by Fowler–Nordheim tunneling from the channel into the nitride trap layer, shifting the cell's V_th. Multiple V_th levels store 3 (TLC) or 4 (QLC) bits per cell. Reading senses which V_th window the cell sits in. Retention is limited by trapped-charge loss (lateral migration along the continuous nitride, detrapping) and by cycling-induced oxide damage.`,
deep:`### Fowler–Nordheim tunneling
Current density through the tunnel oxide under field $E$:

$$ J = A E^2 exp(−B/E) ,  B = 8π\sqrt{2m^*}φ_B^{3/2}/(3qh) $$

The program/erase speed vs retention trade sits in this exponential. A field high enough for µs-scale programming must be ~10^6× higher than any leakage field during 10 years of retention. Thin tunnel oxides (~4–6 nm) and band-engineered tunnel stacks manage the trade.

### Scaling by layers, and its cost
Bit density ∝ layers × cells per layer area. Adding layers raises the stack height, the etch aspect ratio, deposition time, and stress-induced wafer bow, which hurts lithography and bonding. Vertical scaling ("Z-pitch") is shrinking layer thickness from ~60 to ~40 nm per pair, which raises cell-to-cell interference. Hence QLC/PLC multi-level-cell signal-processing tricks and the move to Mo word lines (lower resistivity at thin thickness).

### Xtacking as an end-run
Making the periphery CMOS on a separate wafer lets it use a logic-optimized process and be built in parallel. Hybrid bonding then joins it to the array with millions of Cu–Cu connections. The array wafer then doesn't need logic-quality periphery processing, and the periphery avoids the array's thermal budget. YMTC pioneered this in volume. It illustrates how packaging-like integration substitutes for front-end capability under controls.`},
policy:{who:`Samsung, SK hynix/Solidigm, Kioxia/SanDisk, Micron, YMTC. Tools: Lam (HAR etch, W/Mo fill, deposition), TEL (cryo etch), Applied, Kokusai.`,choke:`HAR channel-hole etch and the deposition of thick ONON stacks.`,china:`- **YMTC:** the only Chinese 3D NAND maker at scale. Despite the controls it kept advancing (reported ~290-layer-class products), using domestic etch (AMEC) and installed foreign tools.
- **Market share:** roughly 12–14% of global NAND shipments (UBS and Counterpoint estimates, 2025–26).`,controls:`- **US:** NAND ≥128 layers is the threshold for advanced-fab controls (Oct 2022). YMTC was added to the Entity List in Dec 2022.`,
match:`- **YMTC natural experiment:** after the Dec 2022 listing, Western vendors withdrew servicing, yet YMTC's older fabs kept running on largely Western tools for over three years. Reports describe ageing tools, slower node ramps, and more defects and lower yields on newer lines using domestic tools. That is degradation, not collapse.
- **Japan angle:** servicing by Japanese vendors is the next test of the same question.`}});

N({id:'mol',parent:'beol',ord:0,title:'Middle of line: contacts & silicide',short:'Connecting nm-scale transistors to the wiring: now one of the biggest resistances in the chip.',tags:'MOL contact silicide trench contact gate contact cobalt molybdenum contact resistance',
levels:{
simple:`Between the transistors and the copper wiring sits the "middle of line": tiny metal plugs that touch each transistor's source, drain, and gate. They're so small that the resistance where metal meets silicon has become one of the main things slowing chips down. Engineers use special metal-silicon compounds (silicides), extremely heavy doping, and new metals like cobalt and molybdenum to keep that resistance low.`,
grad:`### Elements
- **Trench contacts (TS/CA):** to source/drain epi. A TiSi silicide forms at the interface, and W, Co, or Mo fills.
- **Gate contacts (CB):** at leading nodes, contact-over-active-gate allows them directly over the channel region. Self-aligned contact (SAC) caps on gates prevent shorts.
- **V0 and M0:** the first via and local metal, often at ~20–28 nm pitch.

### Contact resistance budget
At N3/N2 the S/D contact area is a few hundred nm². With specific contact resistivity $ρ_c$ ≈ 1–2×10⁻⁹ Ω·cm², a 10×30 nm contact gives $R_c = ρ_c/A$ ≈ 300–700 Ω per contact. That is comparable to the channel resistance. Gains come from:
- **Larger effective area:** wrap-around contacts on faceted epi.
- **Higher active doping:** laser anneal, Ga for p-type SiGe.
- **Lower Schottky barrier:** Ti-based silicides, dipole interlayers.

### Metals
W (with TiN barrier) gave way to Co (Intel 10 nm, some foundry MOL), and Mo is entering contacts and vias (barrierless, ALD/CVD). Ru is in roadmaps.`,
deep:`### Tunneling contact physics
For a metal on heavily doped semiconductor, current goes by field emission through a thin Schottky barrier. Specific contact resistivity:

$$ ρ_c ∝ exp( (4π\sqrt{ε_s m^*}/h)·φ_B/\sqrt{N_D} ) $$

The exponent falls as $1/\sqrt{N_D}$. Doubling active doping can cut $ρ_c$ several-fold, which explains the industry's obsession with metastable activation above 5×10²¹ cm⁻³. Lowering $φ_B$ through Fermi-level depinning (thin insulator interlayers, MIS contacts) is the other knob.

### Current crowding
Current flows preferentially near the contact edge. The transfer length is $L_T = \sqrt{ρ_c/R_{sh}}$, with $R_{sh}$ the sheet resistance of the S/D. When the contact length is ≲ $L_T$, the full area contributes. At these dimensions it almost always does, so $R_c ≈ ρ_c/A$ and area is precious. That is why backside contacts (TSMC A16 SPR) are attractive: they add area from below.`},
policy:{who:`Applied (silicide, PVD/CVD contact metals), Lam (W/Mo fill, ALTUS Halo), TEL. Laser anneal: Applied, Screen.`,choke:`Integrated contact metallization and selective deposition: a few US firms.`,china:`Contact modules at 7 nm-class are done at SMIC with a mix of imported and domestic tools.`,controls:`US Oct 2023 entries on void-free Co/W/Mo fill and contact metallization for advanced nodes.`}});

N({id:'fab',parent:'yield',title:'Fab operations & economics',short:'Automation, cycle time, utilization, and why a leading-edge wafer costs $20–30k.',tags:'fab cost capex depreciation cycle time AMHS wafer cost',
levels:{
simple:`A leading-edge fab is a $20–30 billion building where robots on ceiling rails carry sealed pods of wafers between hundreds of machines, around the clock. A wafer visits some tools dozens of times over its 3–4 month journey. Most of the cost of a chip is simply paying off the machines, so fabs try to run every tool as close to 100% busy as possible.`,
grad:`### Automation
Wafers travel in FOUPs (25 wafers each) on overhead hoist transport (OHT) along kilometres of ceiling track. A manufacturing execution system (MES), a dispatcher, and run-to-run controllers decide what goes where. Leading fabs are "lights out" in the cleanroom. People monitor remotely.

### Cycle time
Cycle time is ~1–1.5 days per mask layer, so ~3–4 months for leading logic. Queueing theory explains why it explodes as utilization approaches 100%. Kingman's approximation for a G/G/1 station:

$$ W_q ≈ ((c_a^2 + c_s^2)/2)·(u/(1−u))·t_e $$

Fabs run tools at ~80–90% utilization, trading capacity cost against cycle time. Cycle time matters strategically, since faster learning loops mean faster yield ramps.

### Cost structure
Rough leading-edge wafer cost breakdown:
- **Depreciation:** ~50–60%. Equipment is ~75–80% of fab capex and is depreciated over ~5 years.
- **Materials and consumables:** ~10–15%.
- **Labour:** ~5–10% (higher in the US than in Taiwan).
- **Utilities and other:** the rest.

A 50k wafer-starts-per-month (wspm) fab at $25B gives ~$6–7k per wafer per year of depreciation alone over 5 years.`,
deep:`### Capacity math
Fab capacity is set by the bottleneck tool group. For lithography with throughput $T$ wafers/hour per tool, availability $a$, and $L$ litho passes per wafer:

$$ wspm ≈ N_{tools}·T·a·720 / L $$

For ArFi at ~250 wph effective, $a$ = 0.85, and L = 40 immersion passes, each scanner supports ~3,800 wspm. A 50k wspm advanced fab needs ~13 immersion scanners just for those layers, plus EUV tools for the rest. This is exactly the arithmetic behind estimating how many advanced wafers a fleet of N scanners can make, and therefore how many AI dies.

### Geography of cost
US fab construction runs ~30–50% higher than in Taiwan (construction labour, permitting, regulation), and operating costs are ~10–20% higher. The CHIPS Act ($39B in incentives plus a 25% investment tax credit, raised to 35% in 2025) closed part of the gap. TSMC Arizona's N4 yields reportedly matched Taiwan's by 2025.`},
widget:(h)=>{const w=S.wid(h,'Wafers from a scanner fleet','Monthly wafer starts supportable by an immersion fleet, given litho passes per wafer. Then convert to large AI dies at a chosen yield.');const o=S.out(w);
 S.ctl(w,[{k:'n',label:'Immersion scanners (AI-dedicated)',min:5,max:200,step:1,value:40},{k:'t',label:'Effective throughput',min:100,max:300,step:10,value:220,unit:'wph'},{k:'a',label:'Availability',min:0.5,max:0.95,step:0.01,value:0.85},{k:'L',label:'Immersion passes per wafer',min:10,max:80,step:1,value:45},{k:'y',label:'Good dies per wafer (~600–700 mm² die)',min:5,max:60,step:1,value:20}],v=>{const wspm=v.n*v.t*v.a*720/v.L;o.innerHTML=`${Math.round(wspm).toLocaleString()} wspm <small>→ ~${Math.round(wspm*12*v.y/1000).toLocaleString()}k good dies per year at ${v.y} per wafer</small>`})},
policy:{who:`Fab builders and operators: TSMC, Samsung, Intel, SMIC, Micron, SK hynix. Automation: Daifuku, Murata (AMHS); Applied/PDF Solutions/Siemens (MES/software).`,choke:`AMHS (Daifuku, Murata) for large fabs. Skilled operations talent.`,china:`- **Capacity:** China is adding the most new fab capacity worldwide (~30%+ of global 300 mm additions through 2026), mostly mature nodes.
- **Funding:** Big Fund III (¥344B, May 2024) funds equipment and materials.`,controls:`- **US:** the CHIPS Act's guardrails restrict funded companies from expanding advanced capacity in China for 10 years. The validated end-user (VEU) program for Samsung and SK hynix China fabs was revoked in 2025, with licensing to follow.`}});
