N({id:'root',title:'Sand to Server',short:'Nine stages turn a hardware idea into compute inside a data center. Each one is a world of its own.',seq:true,
tags:'overview',
fig:()=>S.fig(S.svg('0 0 760 250',`
${[['Data-center hall','~10^2 m',0],['Rack','~2 m',1],['Package (GPU + HBM)','~8 cm',2],['Die','~3 cm (reticle 26×33 mm)',3],['Standard cell','~200 nm',4],['Transistor gate','~15 nm',5],['Si lattice','0.543 nm',6]].map(([a,b,i])=>{const x=20+i*104;return S.r(x,40+i*8,88,130-i*16,'pan',8)+S.r(x,40+i*8,88,130-i*16,'k',8)+S.t(x+44,30+i*8,b,'s')+`<foreignObject x="${x+4}" y="${66+i*8}" width="80" height="80"><div xmlns="http://www.w3.org/1999/xhtml" style="font:600 13px/1.25 'IBM Plex Sans';text-align:center;color:var(--ink)">${a}</div></foreignObject>`+(i<6?S.a(x+90,105,x+102,105):'')}).join('')}
${S.t(380,215,'Each step right is a zoom of roughly 10–100×; the whole chain spans about 11 orders of magnitude.','s')}
${S.t(380,236,'The tiles above follow the same path in time: design → masks → wafers → transistors → wiring → yield → package → rack → hall.','s')}`,700),
'The scales this site moves through. A frontier AI chip is designed at the scale of nanometres and deployed at the scale of a building.'),
levels:{
simple:`A modern chip starts as an idea written down as code. Software turns that code into a drawing of billions of tiny switches (transistors) and the wires between them. The drawing is split into layers and copied onto glass plates called masks.

A factory (a "fab") then builds the chip on a thin disc of nearly perfect silicon. It does this by repeating four moves hundreds of times: **coat** the wafer with a material, **print** a pattern on it with light, **etch** away what the pattern doesn't protect, and **clean**. First come the transistors at the bottom. Then up to twenty layers of copper wiring are stacked on top.

The finished wafer is tested and cut into individual chips. Each chip is packaged, often next to stacks of memory. The packages go onto circuit boards, into servers, into racks, and finally into data centers that feed them power and carry away heat.

Tap any block above to zoom in. At every level you can switch between **Simpler**, **Grad level**, and **Deeper**, and the side panel shows who makes each step and where the geopolitical chokepoints are.`,
grad:`### The pipeline in one paragraph
A logic chip is a *specification* (architecture, RTL) compiled into *geometry* (a GDSII/OASIS layout of ~10^10–10^11 polygons per layer). The geometry is *pre-distorted* (OPC) so that it prints correctly through a diffraction-limited imaging system. It is written onto ~70–100 photomasks and then *transferred* onto a 300 mm silicon wafer through ~1,000+ sequential process steps over about 3–4 months of fab cycle time. Diced dies are assembled with HBM stacks onto silicon interposers. The resulting modules are integrated into servers and racks whose limits are power delivery (≈120–140 kW per rack for GB200/GB300-class racks) and heat removal.

### The four primitive operations
Nearly every front-end step is one of four operations:
- **Add material:** oxidation, CVD, ALD, PVD, epitaxy, electroplating.
- **Pattern:** lithography, which defines where things go.
- **Remove material:** plasma or wet etch, CMP.
- **Modify material:** ion implantation, anneals, silicidation.

A process flow is a choreographed sequence of these, with metrology and cleans between nearly every one.

### Why it is hard
Three numbers frame the difficulty:
- **Dimensions.** Contacted gate pitch at N3/N2 is ~45–50 nm, and minimum metal pitch is ~21–24 nm. Gate dielectrics are a few atomic layers thick.
- **Overlay.** Layers must align to each other within ~1–2 nm (3σ) across a 300 mm wafer. That is like registering the whole of Manhattan to within the width of a human hair.
- **Yield.** A die with ~10^11 transistors and ~10^10 vias must work with essentially zero fatal defects. Defect densities must therefore be ≲0.1 cm⁻² for large dies to yield economically (see [[yield|yield models]]).

### Time and money
| Stage | Typical duration | Representative cost |
|---|---|---|
| Architecture → tapeout | 2–4 years | $0.5–1B+ for a leading-edge design |
| Mask set | weeks | $20–40M+ at 3 nm-class |
| Fab cycle time | 3–4 months | ~$20–30k per N3/N2 wafer |
| Advanced packaging (CoWoS) | ~weeks | a large share of accelerator BOM |
| Data-center build | 18–36 months | ~$10–15M per MW (shell + M&E), before IT |
| Leading-edge fab | 3–5 years | $20–30B+ |`,
deep:`### Scaling physics and where it broke
Classical **Dennard scaling** shrank every linear dimension and voltage by $1/κ$. Power density then stayed constant while gate delay fell as $1/κ$. It ended around 2005 because $V_{DD}$ could no longer scale. The subthreshold swing of a MOSFET is bounded below by the Boltzmann limit:

$$ SS = ln(10)·(kT/q)·(1 + C_{dep}/C_{ox}) ≥ 60 mV/dec at 300 K $$ Thermionic injection over a barrier cannot turn off faster than this.

Holding off-current fixed pins the threshold voltage $V_{th}$, and therefore $V_{DD}$, at roughly 0.65–0.75 V for high-performance logic. Since then, density has scaled faster than power efficiency. The industry's levers shifted to three areas:
- **Electrostatics:** FinFET, then GAA nanosheets, then CFET, which improve gate control and recover the SS penalty from short-channel effects.
- **Parasitics:** interconnect RC now dominates delay and energy at the leading edge. Backside power delivery and new metals are attempts to buy that back.
- **System-level integration:** chiplets, HBM, and 2.5D/3D packaging. Bandwidth per joule between dies now matters as much as transistor speed.

### Cost per transistor
Wafer cost has risen faster than density since roughly 16/14 nm. That flattens the historical ~30%/node fall in cost per transistor. The drivers are multipatterning, EUV tool cost (~$200M+ for low-NA, ~$380M+ for high-NA), more process steps, and lower early yields. For AI accelerators the binding constraints have moved to packaging capacity (CoWoS), HBM supply, and data-center power. Logic wafers are no longer the main bottleneck.

### How to read this site
Each tile is a *subsystem* with its own governing physics:
- [[litho|Lithography]]: Fourier optics and resist chemistry.
- [[etch|Etch]]: low-temperature plasma physics.
- [[dep|Deposition]]: surface kinetics and transport.
- [[device|The transistor]]: semiconductor device physics.
- [[beol|Interconnect]]: electron transport at the nanoscale.
- [[dc|The data center]]: thermodynamics and power electronics.

The "Deeper" layer of each step states the governing equations and the frontier problems.`},
policy:{
who:`The value chain is radically concentrated:
- **US:** design, EDA, and roughly 40–45% of fab-equipment revenue (AMAT, Lam, KLA).
- **Netherlands:** ASML's EUV monopoly and near-total hold on immersion DUV.
- **Japan:** materials, resist, coaters, and test.
- **Taiwan:** over 70% of advanced-node logic manufacturing (TSMC).
- **Korea:** most HBM.
- **China:** mature-node capacity, assembly and test, and most refined critical minerals.`,
choke:`Single points of failure, each with one to three suppliers worldwide:
- EUV scanners (ASML)
- EUV mask blanks (HOYA, AGC)
- Actinic EUV mask inspection (Lasertec)
- Leading-edge foundry (TSMC)
- CoWoS-class packaging (mostly TSMC)
- HBM (SK hynix, Samsung, Micron)
- ABF substrate film (Ajinomoto)
- High-purity quartz for crucibles (Spruce Pine, NC)`,
china:`China buys roughly 30–40% of global fab equipment. It is building out mature nodes quickly and pushing 7 nm-class logic (and a scaled N+3 variant marketed as 5 nm-class) at SMIC with DUV multipatterning. It holds dominant positions in gallium, germanium, graphite, and rare-earth processing, and has used export licensing on each of them since 2023–25.`,
controls:`- **US:** the Oct 2022 rules, updated Oct 2023 and Dec 2024, restrict advanced computing ICs (ECCN 3A090/4A090), leading-edge SME, HBM, and US-person support to advanced Chinese fabs. Allied measures from the Netherlands and Japan cover DUV immersion and other tools.
- **China:** MOFCOM export licensing on critical minerals, rare earths, and related technologies.
- **Truce:** under the Oct 2025 Busan truce, the US paused its Affiliates Rule and China paused its Oct 2025 rare-earth controls. In Nov 2026 both pauses were extended to Jan 10, 2027.`}});

const G={
design:`<rect x="18" y="8" width="84" height="40" rx="3" class="k" stroke="var(--mut)"/><path d="M26 20h20v10h14v-6h18v14h16" stroke="var(--cu)" fill="none" stroke-width="2"/><path d="M26 40h30v-6h22" stroke="var(--uv)" fill="none" stroke-width="2"/><circle cx="26" cy="20" r="2.5" fill="var(--cu)"/><circle cx="94" cy="38" r="2.5" fill="var(--cu)"/>`,
masks:`<rect x="28" y="6" width="64" height="44" rx="2" fill="var(--ox)"/><rect x="38" y="14" width="10" height="28" fill="var(--ink)" opacity=".8"/><rect x="54" y="14" width="6" height="28" fill="var(--ink)" opacity=".8"/><rect x="66" y="14" width="16" height="10" fill="var(--ink)" opacity=".8"/><rect x="66" y="30" width="16" height="12" fill="var(--ink)" opacity=".8"/>`,
wafer:`<circle cx="60" cy="28" r="24" fill="var(--si)"/>${Array.from({length:25},(_,i)=>{const x=36+(i%5)*10,y=6+Math.floor(i/5)*10;return Math.hypot(x+4-60,y+4-28)<20?`<rect x="${x}" y="${y}" width="8" height="8" fill="var(--uv)" opacity=".35"/>`:''}).join('')}<path d="M57 52h6" stroke="var(--bg)" stroke-width="3"/>`,
feol:`<rect x="14" y="38" width="92" height="14" fill="var(--si)"/><rect x="34" y="18" width="10" height="20" fill="var(--si)"/><rect x="76" y="18" width="10" height="20" fill="var(--si)"/><path d="M28 38V14h22v24M70 38V14h22v24" fill="none" stroke="var(--cu)" stroke-width="3"/>`,
beol:`<rect x="14" y="44" width="92" height="8" fill="var(--si)"/>${[0,1,2,3].map(i=>`<rect x="${20+i*6}" y="${36-i*9}" width="${80-i*12}" height="4" fill="var(--metal)"/><rect x="${30+i*14}" y="${40-i*9}" width="4" height="5" fill="var(--metal)"/>`).join('')}`,
yield:`<circle cx="60" cy="28" r="24" fill="var(--si)"/>${Array.from({length:36},(_,i)=>{const x=38+(i%6)*7.5,y=6+Math.floor(i/6)*7.5;return Math.hypot(x+3-60,y+3-28)<21?`<rect x="${x}" y="${y}" width="6" height="6" fill="${[3,8,14,22,27].includes(i)?'var(--cu)':'var(--teal)'}" opacity=".75"/>`:''}).join('')}`,
pkg:`<rect x="10" y="42" width="100" height="8" fill="var(--nit)"/><rect x="16" y="34" width="88" height="6" fill="var(--si)"/><rect x="40" y="18" width="40" height="14" fill="var(--uv)" opacity=".6"/>${[18,28,84,94].map(x=>`<rect x="${x}" y="12" width="8" height="20" fill="var(--metal)"/>`).join('')}`,
system:`${[0,1,2,3,4].map(i=>`<rect x="36" y="${4+i*10}" width="48" height="8" rx="1" fill="var(--panel)" stroke="var(--mut)"/><circle cx="42" cy="${8+i*10}" r="1.5" fill="var(--teal)"/>`).join('')}`,
dc:`<rect x="8" y="20" width="104" height="32" fill="var(--panel)" stroke="var(--mut)"/><path d="M8 20l20-12h64l20 12" fill="none" stroke="var(--mut)"/>${[0,1,2,3,4,5].map(i=>`<rect x="${16+i*16}" y="26" width="10" height="22" fill="var(--si)"/>`).join('')}<path d="M100 8l-6 8h6l-6 8" stroke="var(--cu)" fill="none" stroke-width="2"/>`};
window.GLYPH=G;
