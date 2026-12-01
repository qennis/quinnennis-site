/* ---------------- Deposition ---------------- */
N({id:'dep',parent:'feol',ord:3,title:'Deposition',short:'Adding films from a few atoms to microns thick: CVD, ALD, PVD and epitaxy.',tags:'deposition thin film',
levels:{
simple:`Deposition adds thin layers of material to the wafer: insulators, metals, or more silicon. Some layers grow from gases that react on the hot surface (chemical vapour deposition). Some are built literally one atomic layer at a time (atomic layer deposition). Some are knocked off a solid metal target by ions and land on the wafer (sputtering). And some are new crystalline silicon grown to continue the wafer's perfect lattice (epitaxy). The right method depends on how thin, how uniform, and how well the film must coat steep 3D shapes.`,
grad:`### The menu
| Method | Mechanism | Typical use | Conformality |
|---|---|---|---|
| Thermal CVD / LPCVD | gas-phase precursors react on a hot surface (500–800 °C) | poly-Si, SiN, W fill | good |
| PECVD | plasma supplies energy → 200–400 °C | SiO₂/SiN dielectrics, a-C hardmasks, low-k | moderate |
| ALD | sequential self-limiting half-reactions | high-k, spacers, liners, WF metals | ~100% |
| PVD (sputter) | ions knock atoms off a target | barriers, seeds, metal hardmasks | poor (line-of-sight) |
| Epitaxy | crystalline CVD on a crystal seed | SiGe/Si superlattice, S/D | selective |
| ECD (plating) | electrochemical | Cu interconnect fill | bottom-up |

### Figures of merit
- **Thickness uniformity:** ~1% (1σ) across 300 mm.
- **Step coverage and conformality** in high-aspect-ratio (HAR) structures.
- **Film properties:** stress, density, composition, wet-etch rate, dielectric constant, leakage.
- **Thermal budget compatibility.**
- **Defects and particles.**
- **Throughput.**

Deposition tools are the largest single SME category by revenue after lithography. Lam, Applied, TEL, and ASM are the main players.`,
deep:`### Transport vs reaction control
For growth from a gas, film growth rate is limited by the slower of surface reaction ($k_s$, Arrhenius) and gas-phase mass transport ($h_g$ ~ D/δ). Step coverage in a trench of aspect ratio AR depends on the **sticking coefficient** $s$ of the depositing species. Knudsen transport into a feature attenuates flux roughly as $exp(−AR\sqrt{s})$-type for small $s$ (molecular-flow models). High $s$ (sputtered metal atoms, s≈1) produces overhang and voids. Low $s$ (CVD precursors with slow surface reaction) gives good coverage. ALD drives $s$ effectively to zero once the surface saturates, which is why it is conformal at arbitrary AR given long enough doses.

### Nucleation and continuity
Ultrathin films (≲2 nm) nucleate as islands (Volmer–Weber) on unfavourable surfaces. The continuity thickness sets the minimum useful barrier or liner thickness in interconnects. It also sets the "nucleation delay" exploited in **area-selective deposition**, where growth is inhibited on one surface (e.g. with small-molecule inhibitors or SAMs) to self-align films. ASD is a key enabler of fully self-aligned vias and backside contacts.`},
policy:{who:`Applied Materials (CVD/PVD/epi leader), Lam Research (PECVD/ALD/W CVD/ECD), TEL (furnaces/ALD/CVD), ASM International (ALD/epi leader), Kokusai (batch ALD/furnaces), Eugene/Jusung/Wonik (Korea).`,choke:`- **Leading-edge ALD/epi:** ASM, AMAT, TEL.
- **Copper ECD:** Lam.
- **Advanced PVD:** AMAT holds the large majority.`,china:`- **NAURA:** PVD, CVD, ALD, epi.
- **Piotech:** PECVD, ALD, a-C hardmask.
- **AMEC:** LPCVD, MOCVD.
- **ACM:** plating.

Localization in deposition rose sharply in 2023–25, mostly at ≥28 nm.`,controls:`US Oct 2023 entries cover specific deposition capabilities:
- cobalt/tungsten fill,
- low-resistivity metals,
- ALD of work-function metals,
- SiGe epitaxy,
- deposition of carbon hardmasks for HAR etch (3B001.d variants).`}});

N({id:'cvd',parent:'dep',title:'CVD & PECVD',short:'Gas-phase chemistry on a heated surface, with or without plasma assist.',tags:'CVD PECVD LPCVD TEOS silane hardmask',
levels:{
simple:`In chemical vapour deposition, gases flow over the hot wafer and react on its surface to leave a solid film behind, like frost forming on glass, but by chemistry. Adding a plasma (an electrically energized gas) lets the reaction happen at lower temperatures. That protects the parts of the chip that are already built.`,
grad:`### Thermal CVD
Examples:
- **Polysilicon:** $SiH_4 → Si + 2H_2$ at ~600 °C.
- **Si₃N₄:** from SiH₂Cl₂ + NH₃ at ~750 °C in LPCVD batch furnaces.
- **Tungsten:** $WF_6 + 3H_2 → W + 6HF$, with a SiH₄ or B₂H₆ nucleation layer.
- **TEOS oxide:** from Si(OC₂H₅)₄ + O₃ (SACVD) for gap fill.

LPCVD at ~0.1–1 Torr runs in the reaction-limited regime. Uniformity is then set by temperature (furnaces hold ±0.5 °C), and 100+ wafers can be stacked.

### PECVD
An RF plasma (13.56 MHz, often dual-frequency) dissociates precursors so films deposit at 200–400 °C. Ion bombardment densifies films and tunes stress (from compressive to tensile) via RF power and frequency. Uses:
- interlayer dielectrics and SiN etch stops,
- **amorphous carbon hardmasks**: thick, dense, and highly etch-resistant, needed for 3D NAND HAR etch,
- SiCOH low-k dielectrics, with porogens for porosity.

### Flowable and spin-on
Flowable CVD (FCVD) deposits a liquid-like Si–N–H polymer that fills narrow STI gaps bottom-up. It is then cured and converted to oxide. Spin-on dielectrics and carbon serve as planarizing underlayers in litho stacks.`,
deep:`### Plasma chemistry in PECVD
Electron-impact dissociation rates scale as $k_{diss} = ⟨σ(E)v⟩$ integrated over the electron energy distribution (EEDF). Dual-frequency excitation partly decouples ion flux (high frequency → density) from ion energy (low frequency → sheath voltage). Film hydrogen content (Si–H, N–H) from incomplete reaction governs wet-etch rate, stress, and charge trapping. Post-deposition UV cure or anneal reduces it.

### Gap fill physics
In a trench, deposition at the top corners proceeds faster than at the bottom because of solid-angle exposure to flux. Overhangs pinch off and leave voids (keyholes). Approaches:
- **HDP-CVD:** simultaneous deposition and sputter-etch removes overhangs at ~45° facet angles.
- **Dep-etch-dep cycles.**
- **Flowable CVD:** surface-tension-driven fill.

At sub-20 nm gaps with AR>10, flowable or ALD-based fill is mandatory. Voids become stochastic yield detractors.`},
policy:{who:`Lam (VECTOR PECVD, ALTUS W), Applied (Producer), TEL (furnaces), Kokusai, Wonik IPS. Carbon hardmask: Applied (Saphira), Lam (Strata).`,choke:`HAR carbon hardmask deposition is central to 3D NAND and is controlled.`,china:`Piotech and NAURA are leading domestic PECVD suppliers, with growing share at YMTC, CXMT, and SMIC.`,controls:`US controls on deposition tools for carbon hardmasks (3B001.d.19-type entries) and for void-free W/Co fill.`}});

N({id:'ald',parent:'dep',title:'Atomic layer deposition',short:'Self-limiting surface chemistry, one monolayer per cycle, perfectly conformal.',tags:'ALD self-limiting HfO2 TMA conformal spacer',
fig:()=>S.fig(S.svg('0 0 660 200',`
${['1. Precursor A (e.g. HfCl₄) adsorbs until surface saturates','2. Purge','3. Co-reactant B (H₂O) completes the layer','4. Purge → repeat'].map((t,i)=>{const x=10+i*165;let s=S.r(x,130,150,30,'si');for(let k=0;k<6;k++){if(i>=0)s+=`<circle cx="${x+15+k*24}" cy="122" r="7" fill="${i>=2?'var(--hk)':'var(--uv)'}" opacity="${i===0||i>=2?1:.9}"/>`}if(i===0)s+=`<circle cx="${x+40}" cy="70" r="7" fill="var(--uv)"/><circle cx="${x+100}" cy="60" r="7" fill="var(--uv)"/>`;if(i===2)s+=`<circle cx="${x+60}" cy="70" r="5" fill="var(--blue)"/><circle cx="${x+110}" cy="80" r="5" fill="var(--blue)"/>`;return s+`<foreignObject x="${x}" y="0" width="150" height="50"><div xmlns="http://www.w3.org/1999/xhtml" style="font:12.5px/1.3 'IBM Plex Sans';color:var(--ink)">${t}</div></foreignObject>`}).join('')}`),'One ALD cycle grows ~0.5–1 Å of film regardless of extra precursor. That is the source of its precision.'),
levels:{
simple:`ALD builds a film one atomic layer at a time. The wafer is exposed to a first chemical, which sticks to every exposed spot on the surface and then stops, because once the surface is covered, no more can stick. The chamber is purged. A second chemical reacts with that layer to complete one thin coat, and the chamber is purged again. Repeat 20 to 50 times. Because each step stops by itself, the film is exactly the same thickness everywhere, even deep inside tiny trenches.`,
grad:`### Canonical chemistries
- **Al₂O₃:** from trimethylaluminum (TMA) + H₂O. Growth per cycle (GPC) ~1.1 Å.
- **HfO₂:** from HfCl₄ or TEMAHf + H₂O/O₃. GPC ~0.5–1 Å.
- **TiN:** TiCl₄ + NH₃.
- **SiO₂ and SiN:** aminosilanes + O₃/O₂ plasma or N₂/NH₃ plasma (PEALD) for low-temperature spacers.

### The ALD window
A temperature range where GPC is flat:
- Below it: condensation, or slow reaction (incomplete).
- Above it: precursor decomposition (CVD-like growth) or desorption.

### Why it dominates leading edge
- Sub-nm thickness control for gate dielectrics and WF metals.
- ~100% conformality for GAA (filling ~10 nm inter-sheet gaps), inner spacers, DRAM capacitors (AR > 50), and 3D NAND (wordline stacks hundreds of layers deep).
- Low thermal budget with plasma enhancement.

### Throughput
Throughput is ALD's weakness: ~1 Å per cycle at ~1–10 s/cycle. Mitigations:
- batch furnaces (Kokusai, TEL), at 100+ wafers per run;
- spatial ALD (wafer moves between zones);
- multi-station chambers (Lam, ASM Pulsar/Emerald).`,
deep:`### Saturation kinetics
Adsorption of precursor A at partial pressure $p$ onto reactive sites follows Langmuir-type kinetics. Surface coverage θ evolves as

$$ dθ/dt = s_0(1−θ) Φ/n_0 ,  Φ = p/\sqrt{2πmkT} $$ so θ(t) = 1 − exp(−s_0Φt/n_0).

Exposure (Langmuirs, 1 L = 10⁻⁶ Torr·s) needed for saturation scales as $n_0/s_0$. In HAR structures, Knudsen diffusion makes the required exposure scale ~AR² (Gordon's model), so DRAM capacitors and 3D NAND need long doses or high pressure.

### Steric hindrance and GPC < 1 ML
GPC is usually well below one monolayer. Bulky ligands block neighbouring sites (steric hindrance), and the density of reactive groups (–OH) is limited. For HfCl₄/H₂O, ~0.1–0.2 monolayers of HfO₂ per cycle. Plasma co-reactants densify films and remove ligand residues (C, Cl) that would trap charge.

### Area-selective ALD
Inherent nucleation delays differ by surface (e.g. on metal vs dielectric). Inhibitors that bind selectively (aminosilanes on SiO₂, thiols on Cu) widen the "selectivity window". Periodic etch-back corrections remove nuclei on the non-growth surface. The result is bottom-up self-alignment without lithography. It is entering production for selective caps and etch stops.`},
widget:(h)=>{const w=S.wid(h,'ALD saturation in a trench','Coverage after one precursor pulse at the trench top vs bottom. Required exposure grows roughly with aspect ratio squared (Gordon model, simplified).');const o=S.out(w);let v;
 const d=S.plot(w,{id:'ald',x:[0.1,1000],y:[0,1.05],logx:1,xl:'Exposure (Langmuir-equivalent, arb.)',yl:'Coverage θ',legend:1,series:()=>[{pts:S.fn(E=>1-Math.exp(-E/1),0.1,1000,200,1),label:'flat surface'},{pts:S.fn(E=>1-Math.exp(-E/(1+0.1*v.ar*v.ar)),0.1,1000,200,1),label:'trench bottom'}],marks:()=>[{x:v.E,label:'your pulse'}]});
 v=S.ctl(w,[{k:'ar',label:'Aspect ratio',min:1,max:80,step:1,value:20},{k:'E',label:'Pulse exposure',min:-1,max:3,step:0.05,value:1,fmt:x=>S.fmt(10**x)}],x=>{x.E=10**x.E;v=x;const b=1-Math.exp(-x.E/(1+0.1*x.ar*x.ar));o.innerHTML=`${(b*100).toFixed(1)}% <small>bottom coverage after this pulse; flat surface ${(100*(1-Math.exp(-x.E))).toFixed(1)}%</small>`;d()})},
policy:{who:`ASM International (single-wafer ALD leader), TEL, Lam, Applied, Kokusai, Jusung. Precursors: Merck, Air Liquide, SK Trichem, Adeka, DNF, Soulbrain.`,choke:`ASM's leading-edge high-k and WF-metal ALD.`,china:`NAURA and Piotech ALD tools. Domestic precursors are scaling.`,controls:`- **US:** ALD of WF metals and certain selective deposition (Oct 2023).
- **Netherlands:** Dutch controls on some ASM tools (Sept 2023).`}});

N({id:'pvd',parent:'dep',title:'PVD (sputtering)',short:'Ion bombardment knocks atoms off a target and onto the wafer.',tags:'sputter magnetron barrier seed TaN',
levels:{
simple:`Sputtering is atomic sandblasting. Argon ions in a plasma slam into a solid metal target and knock atoms loose. The atoms fly across the chamber and coat the wafer. It is fast and clean, and it is the standard way to lay down the thin barrier and "seed" layers that copper wires are plated onto. But atoms travel in straight lines, so coating the inside of deep, narrow holes takes clever tricks.`,
grad:`### Magnetron sputtering
A magnetic field behind the target traps electrons near its surface. That raises plasma density and the sputter rate at low pressure (~mTorr). Sputter yield (atoms per ion) depends on ion energy, mass ratio, and the target's surface binding energy (Sigmund theory). For Ar⁺ on Cu at 500 eV it is ~2.

### Ionized PVD
For barrier/seed in trenches and vias, a high-density plasma or high-power pulsed magnetron (HiPIMS) ionizes a large fraction of sputtered metal. A substrate bias then directs the ions vertically. That improves bottom coverage. Bias can also *resputter* bottom material onto sidewalls, which redistributes coverage.

### Uses
- Ta/TaN barriers and Cu seeds for damascene.
- Ti/TiN contact liners.
- Co and Ru liners.
- Metal hardmasks (TiN).
- Al pads.
- Magnetic stacks for MRAM.
- Multilayer EUV mirrors (ion-beam sputtering).

### Limits
At ~20 nm trench widths, a 2–3 nm barrier plus seed consumes a large fraction of the cross-section. That raises line resistance, and it motivates ALD barriers, barrierless metals (Ru, Mo), and subtractive etch of metals.`,
deep:`### Transport and angular distribution
Sputtered atoms leave with a roughly cosine (or under-cosine) angular distribution and energies of a few eV (Thompson distribution). At pressures where the mean free path λ ≈ (kT/(√2 πd²p)) is comparable to the throw distance, gas scattering thermalizes and randomizes directions. Long-throw and collimated PVD trade rate for directionality.

### Film microstructure
Microstructure follows structure-zone models (Thornton). It depends on homologous temperature $T/T_m$ and ion bombardment energy per arriving atom. Low adatom mobility gives porous columnar films. Energetic bombardment densifies films but adds compressive stress (atomic peening). Seed-layer grain structure influences subsequent Cu plating and the final Cu grain size, and therefore resistivity and electromigration.`},
policy:{who:`Applied Materials dominates advanced PVD (Endura). Others: Ulvac, Evatec, Canon Anelva. Targets: JX Advanced Metals, Honeywell, Tosoh, Praxair/Linde.`,choke:`Applied's leading-edge barrier/seed PVD and integrated vacuum platforms.`,china:`NAURA PVD is widely used domestically. Targets come from Jiangfeng Electronic and Grikin (largely localized).`,controls:`- **US:** Oct 2023 entries on integrated multi-chamber metal deposition for interconnect.
- **China:** controls on some target metals (e.g. tungsten, Feb 2025).`}});

N({id:'epi',parent:'dep',title:'Epitaxy',short:'Growing new crystal on crystal: strained SiGe, doped source/drain, nanosheet superlattices.',tags:'epitaxy SiGe selective epi source drain superlattice strain',
levels:{
simple:`Epitaxy grows a new layer of crystal that continues the pattern of the crystal underneath, like adding bricks to a wall that perfectly follow its layout. In chips it is used to build the stacks of alternating silicon and silicon-germanium that become nanosheet transistors, and to grow the source and drain regions. There, mixing in germanium squeezes the channel, which helps electrons and holes move faster.`,
grad:`### Process
Reduced-pressure CVD at ~500–800 °C:
- **Si:** SiH₄, Si₂H₆, SiH₂Cl₂.
- **SiGe:** add GeH₄.
- **In-situ doping:** B₂H₆ or PH₃.
- **Selectivity:** HCl or Cl₂ for selective growth only on exposed Si, not on oxide/nitride.

### Strain engineering
SiGe has a larger lattice constant than Si (≈4.2% mismatch for pure Ge). A pseudomorphic SiGe S/D compresses a Si channel along the current direction, which raises hole mobility (light-hole band splitting, reduced effective mass). Si:C or tensile Si:P S/D stresses n-channels. FinFET and GAA S/D epi takes faceted, merged shapes. Volume and contact area are design variables.

### Superlattices for GAA
Alternating Si (~5 nm) / Si₀.₇Ge₀.₃ (~10 nm) layers must be perfectly pseudomorphic (no misfit dislocations). Total stack thickness is limited by critical thickness. Ge fraction trades release-etch selectivity (more Ge is easier to remove) against relaxation risk.

### Activation
In-situ doped Si:P at >3×10²¹ cm⁻³ with low contact resistance requires metastable doping (beyond solid solubility). It is often followed by laser or millisecond anneal.`,
deep:`### Critical thickness
A strained film becomes unstable to misfit dislocations above a critical thickness. Matthews–Blakeslee balance:

$$ h_c ≈ b(1−ν\cos^2α)/(8πf(1+ν)\cosλ) · [ln(h_c/b)+1] $$ $f$ is the misfit and $b$ the Burgers vector.

For Si₀.₇Ge₀.₃ on Si (f ≈ 1.2%), $h_c$ is ~tens of nm at equilibrium. Metastable growth at low temperature can exceed it. The cumulative strain energy of the multilayer stack must stay below the relaxation threshold through all later thermal steps. Thermal budgets after superlattice growth are constrained by both relaxation and Ge interdiffusion.

### Selective growth chemistry
Selectivity arises because Si adatoms nucleate easily on Si but poorly on SiO₂/SiN. HCl etches nascent nuclei on dielectrics faster than they grow, while net growth continues on Si. Growth rate depends on facet ((100) ≫ (111)), giving characteristic diamond-shaped S/D. Loading effects across dense and isolated patterns produce S/D volume variation. That is a variability source that couples to DTCO.`},
policy:{who:`Applied Materials (Centura epi) and ASM (Intrepid/Epsilon) dominate. TEL participates. NuFlare and AIXTRON make SiC/GaN epi.`,choke:`Leading-edge SiGe/Si superlattice epi for GAA rests on AMAT and ASM.`,china:`NAURA epi tools for Si and SiC. Advanced GAA superlattice capability is not demonstrated in production.`,controls:`- **US (Oct 2023):** epitaxial growth equipment for SiGe superlattices (3B001.a.4).
- **Netherlands:** ASM's advanced epi is subject to Dutch licensing.`}});

/* ---------------- Etch ---------------- */
N({id:'etch',parent:'feol',ord:4,title:'Etch',short:'Removing material only where the mask allows, straight down, and stopping on the right layer.',tags:'plasma etch RIE dry etch selectivity anisotropy',
levels:{
simple:`After lithography prints a stencil, etching carves the pattern into the layer below. Today that is mostly done with plasma: a glowing gas full of reactive fragments and ions. The reactive fragments eat the material chemically. The ions, accelerated straight down by an electric field, make the attack directional, so the walls come out vertical instead of undercut. The art is in carving holes 50 times deeper than wide without bending them, and in stopping on the layer below without scratching it.`,
grad:`### Requirements
- **Anisotropy:** vertical sidewalls, angle ~88–90°.
- **Selectivity:** etch the target material ≫ the mask and the stop layer.
- **Uniformity:** across the wafer, including the edge.
- **CD control and profile.**
- **Loading:** pattern-density independence.
- **Low damage and residue.**

### Types
- **Wet etch:** isotropic and highly selective. HF for SiO₂, hot H₃PO₄ for SiN, SC-1 for particle removal. Used for strips, cleans, and isotropic recess/release steps.
- **Plasma (dry) etch:**
  - *CCP (capacitively coupled plasma):* high ion energy, for dielectrics.
  - *ICP/TCP (inductively coupled plasma):* high density with independent bias, for conductors and Si.
  - *Remote plasma / radical etch:* isotropic and selective, e.g. SiGe release, Applied Selectra.
  - *Atomic layer etch (ALE):* self-limiting, for sub-nm control.

### Market structure
Lam Research leads conductor etch and 3D NAND HAR etch. TEL leads dielectric etch. Applied is third. Etch steps outnumber litho steps by ~2–3× in a flow, and their share of wafer cost has risen with multipatterning and 3D NAND.`,
deep:`### Ion–neutral synergy
The foundational experiment is Coburn & Winters (1979). XeF₂ gas alone etches Si slowly, Ar⁺ alone sputters slowly, and both together etch ~10× faster than the sum. Ions deliver energy that breaks surface bonds and desorbs fluorinated products. Neutrals supply the chemistry.

Anisotropy follows because ions arrive near-normally, so horizontal surfaces receive ion flux while sidewalls see mostly neutrals. Sidewall *passivation* adds to this: polymers from fluorocarbon gases, and oxides from O₂/HBr chemistries that redeposit on walls and are removed only where ions strike.

### A simple rate model
With ion flux $Γ_i$, neutral flux $Γ_n$, and neutral sticking coefficient $s$, the etch rate behaves roughly as

$$ ER ∝ 1/(1/(k_n s Γ_n) + 1/(k_i Y Γ_i)) $$ It is limited by whichever supply is scarcer: neutral-limited at high ion flux, ion-limited at high neutral flux.

Real recipes tune gas ratios, pressure, and bias power to operate where the profile and selectivity windows overlap. See [[plasma|plasma physics]] and [[hare|HAR etch]].`},
policy:{who:`Lam Research (the leader), TEL, Applied, Hitachi High-Tech. Three firms together hold 70–80% of etch and cleaning (SIA/BCG). China: AMEC and NAURA.`,choke:`HAR dielectric etch (3D NAND channel holes, DRAM capacitors) and cryogenic etch are concentrated in Lam and TEL.`,china:`AMEC is the strongest domestic toolmaker. Its CCP etch is qualified at TSMC (5 nm-class claims for some steps) and widely used at YMTC and SMIC. NAURA does ICP. Etch is among the most localized SME categories in China (perhaps ~30%+ domestic share in new installs by 2025).`,controls:`- **US Oct 2023:** etch tools for GAA (isotropic selective etch) and HAR.
- **US Dec 2024:** further etch entries.
- **Entity List:** AMEC was briefly on the US DoD 1260H list and was removed in 2024 after litigation. It is not on the Entity List as of mid-2026.`,
match:`Etch focus rings are a key fast-wearing part. 12-inch CVD-SiC rings come from CoorsTek (made in Japan) on a replacement cycle of weeks, with no qualified domestic supply. Quartz and silicon parts are largely localized.`}});

N({id:'plasma',parent:'etch',title:'Plasma physics of etch',short:'Electron temperature, sheaths, ion energy distributions, and why the sheath makes ions go straight.',tags:'plasma sheath Debye Bohm Child-Langmuir ion energy distribution CCP ICP',
fig:()=>S.fig(S.svg('0 0 640 260',`
${S.r(40,30,560,140,'pan')}${S.t(320,60,'Bulk plasma: quasi-neutral, n_e ≈ n_i ~ 10¹⁰–10¹² cm⁻³, T_e ~ 2–5 eV','b')}
${[0,1,2,3,4,5,6,7].map(i=>`<circle cx="${80+i*68}" cy="110" r="4" fill="var(--blue)"/><circle cx="${100+i*68}" cy="130" r="5" fill="var(--cu)"/>`).join('')}
${S.r(40,170,560,40,'res')}${S.t(320,195,'Sheath: electron-depleted; tens–thousands of volts across ~0.1–5 mm','b')}
${[120,220,320,420,520].map(x=>S.a(x,165,x,214,'cus')).join('')}
${S.r(40,214,560,22,'si')}${S.t(320,230,'Wafer on biased electrode','s')}
${S.t(620,150,'+ ions accelerate','s','end')}`),'The sheath converts the plasma\'s random ion motion into a directional beam at the wafer.'),
levels:{
simple:`A plasma is a gas where some electrons have been stripped off atoms, leaving a soup of electrons, ions, and highly reactive neutral fragments. The light electrons zip around much faster than the heavy ions. Because of that, any surface touching the plasma charges up negatively until it repels most electrons, and a thin electron-free layer called the sheath forms. Positive ions fall through that layer's electric field like water over a waterfall, striking the wafer nearly straight down. That vertical rain of ions is what lets plasma etch straight walls.`,
grad:`### Key parameters
- **Electron temperature:** $T_e$ ~ 2–5 eV. Electrons are hot, while ions and neutrals sit near room temperature.
- **Plasma density:** ~10^9–10^12 cm⁻³, with low ionization fraction (10⁻⁶–10⁻²). Neutral radicals vastly outnumber ions.
- **Debye length:**

$$ λ_D = \sqrt{ε_0 kT_e/(n_e e^2)} $$ ~ 10–100 µm.

### Sheath formation
Electrons' thermal flux exceeds ions' by $\sqrt{m_i/m_e}$ (~300×). A floating surface therefore charges negative until fluxes balance:

$$ V_f ≈ −(kT_e/2e) ln(m_i/(2πm_e)) $$ ≈ −5 T_e for argon.

Ions must enter the sheath at the **Bohm velocity** $u_B = \sqrt{kT_e/m_i}$, accelerated in a presheath. The ion flux is $Γ_i ≈ 0.61 n_0 u_B$.

### RF discharges
- **CCP:** RF on parallel plates. The self-bias from area asymmetry and the electrode's capacitive coupling produces a DC sheath voltage of hundreds of volts. Ion energy and density are coupled.
- **ICP/TCP:** an RF coil couples power inductively, giving high density at low pressure. A separate RF bias on the wafer chuck sets ion energy, so density and energy are independent knobs.
- **Pulsed plasmas:** synchronously pulsed source and bias cut electron temperature during the afterglow, lowering charging damage and improving selectivity.`,
deep:`### Collisionless sheath (Child–Langmuir)
For a collisionless, electron-free sheath with ions entering at the Bohm velocity:

$$ J_i = (4/9)ε_0\sqrt{2e/m_i} · V^{3/2}/s^2 ⇒ s = (\sqrt2/3) λ_D (2eV/kT_e)^{3/4} $$

At V = 500 V, T_e = 3 eV, n = 10^10 cm⁻³, s is ~mm. Ions crossing it collisionlessly arrive nearly normal, with angular spread ~$\sqrt{kT_i/eV}$, i.e. < 1–2°.

### Ion energy distribution functions (IEDF)
Under RF bias the sheath voltage oscillates. Ions with transit time τ_ion ≫ RF period see the average voltage, giving a narrow IEDF. Light ions or low frequency (τ ≲ T_RF) follow the oscillation, giving a **bimodal IEDF** with width ΔE ∝ (τ_RF/τ_ion). Low-frequency bias (e.g. 400 kHz–2 MHz) produces high-energy tails for HAR etch. Tailored or nonsinusoidal waveforms (Lam/TEL "pulsed DC bias") engineer narrow, monoenergetic IEDFs for selectivity.

### Charging and notching
In HAR features, electrons (isotropic) shade the top sidewalls while ions (directional) reach the bottom. Insulating feature bottoms charge positively, deflecting later ions into sidewalls. That causes **notching**, **twisting**, and **bowing**. Pulsing lets electrons in during the afterglow, neutralizing the charge. It is a key technique for 3D NAND channel holes.`},
widget:(h)=>{const w=S.wid(h,'Child–Langmuir sheath thickness','s = (√2/3) λ_D (2V/T_e)^(3/4). Ion angular spread at the wafer ≈ √(T_i/V) radians (T_i ≈ 0.05 eV).');let v;const o=S.out(w);
 const ld=(n,Te)=>Math.sqrt(8.854e-12*Te/(n*1e6*1.602e-19));
 const d=S.plot(w,{id:'sh',x:[10,2000],y:[0.01,20],logx:1,logy:1,xl:'Sheath voltage (V)',yl:'Sheath thickness (mm)',legend:1,series:()=>[[1e9,'n = 10⁹ cm⁻³'],[1e10,'n = 10¹⁰'],[1e11,'n = 10¹¹'],[1e12,'n = 10¹²']].map(([n,l])=>({pts:S.fn(V=>1e3*Math.SQRT2/3*ld(n,v.te)*Math.pow(2*V/v.te,0.75),10,2000,100,1),label:l})),marks:()=>[{x:v.V,label:'your bias'}]});
 v=S.ctl(w,[{k:'te',label:'Electron temperature',min:1,max:8,step:0.5,value:3,unit:'eV'},{k:'V',label:'Bias voltage',min:20,max:2000,step:10,value:500,unit:'V'}],x=>{v=x;const ang=Math.sqrt(0.05/x.V)*180/Math.PI;o.innerHTML=`${ang.toFixed(2)}° <small>ion angular spread · λ_D at 10¹⁰ cm⁻³ = ${(ld(1e10,x.te)*1e6).toFixed(0)} µm</small>`;d()})},
policy:{who:`Plasma source design is core IP at Lam, TEL, Applied, and Hitachi. RF generators and matching networks come from MKS Instruments and Advanced Energy (US), Comet (Switzerland), Daihen and Kyosan (Japan).`,choke:`RF power delivery: MKS and Advanced Energy. It is a US chokepoint inside non-US tools.`,china:`- **RF generators:** domestic RF generators (e.g. Hengyunchang/恒运昌, Inno Power) are scaling.
- **Exposure:** RF supply was a visible pressure point in Entity List enforcement.`,controls:`- **US-origin subsystems:** US-origin RF generators and components carry US jurisdiction (de minimis and FDPR implications).
- **Dec 2024 rules:** targeted subsystems and components for SME.`,
match:`- **AE/RF case:** Advanced Energy reports that Chinese customers replaced it with non-US competitors and that it ceased manufacturing in Zhongshan in Q2 2025, a sign that single-supplier US leverage erodes.
- **Vacuum pumps:** harsh-process pump rebuild parts are mostly imported (domestic pumps are under 10% of China's installed base), with service intervals of 1–6 months.`}});

N({id:'hare',parent:'etch',title:'High-aspect-ratio & cryogenic etch',short:'Drilling holes 70:1 deep through hundreds of layers for 3D NAND and DRAM.',tags:'HAR etch 3D NAND channel hole ARDE cryogenic etch bowing',
levels:{
simple:`3D NAND flash memory stacks over 200 layers, and every memory string needs a hole drilled straight through the whole stack: several microns deep and only about 100 nm wide. That's like drilling a hole the width of a pencil through a 20-storey building and hitting the target in the basement. As holes get deeper, fewer ions and reactive gases reach the bottom, so etching slows, the hole bows or twists, and it can stop entirely. New techniques run the etch at very low temperatures to keep the chemistry working deep down.`,
grad:`### Aspect-ratio-dependent etching (ARDE)
Etch rate falls with depth for two reasons:
- **Neutral transport:** in molecular flow, conductance falls as ~1/AR, so radicals are depleted at the bottom.
- **Ion shadowing:** ions with angular spread hit the sidewalls instead of the bottom.

Bottom CD tapers, and profiles bow where scattered ions strike the walls.

### 3D NAND and DRAM
- **3D NAND channel holes:** oxide/nitride (ONON) stacks ~6–10 µm thick at 200–300+ layers are etched in one or two "decks" with C₄F₆/C₄F₈/O₂/Ar chemistries at very high bias (~10s of kW). That takes ~tens of minutes per wafer.
- **DRAM capacitors:** holes with AR ~50–70+.
- **Profile specs:** bow, twist, tilt, and bottom CD/top CD ratio, all within a few nm across the wafer.

### Cryogenic etch
Lam (Cryo 3.0) and TEL run the wafer chuck at −60 °C or colder. At low temperature, radical sticking and surface adsorption increase, so condensed HF-like species etch oxide/nitride faster with a lower ion-energy threshold. Sidewall passivation becomes more effective. Reported results include ~2.5× faster etch with better profiles, fewer decks, and lower cost per bit.`,
deep:`### Knudsen transport model
In molecular flow, a feature of aspect ratio $A$ has Clausing transmission probability for a long cylinder of $W ≈ 4/(3A)$. With surface reaction probability $s$ at the bottom and sidewalls, bottom neutral flux relative to top falls as

$$ Γ_b/Γ_t ≈ 1/(1 + (3/4)A·s/(1−s)) $$ for small $s$.

Etch-rate decay therefore depends critically on $s$. Low-$s$ chemistries reach deeper, but they etch slowly. Cryo conditions raise physisorption-mediated reaction at the bottom while keeping sidewall reactivity low. In effect they decouple the two $s$ values.

### Ion trajectory physics
Ions deflected by sidewall charging or sheath distortion at the wafer edge produce **tilt**. Edge-ring height adjustment and tunable edge-sheath control compensate. Ion energies of 5–10 keV are approached in the newest HAR tools. Mask selectivity then requires very thick amorphous carbon hardmasks (several µm), so mask etch is itself a HAR process.`},
policy:{who:`Lam (Vantex/Cryo 3.0) and TEL (cryogenic dielectric etch, 2023) lead. Samsung, SK hynix, Micron, Kioxia/WD, and YMTC are the users.`,choke:`Lam and TEL hold essentially all leading HAR dielectric etch.`,china:`YMTC's Xtacking 3D NAND (232+ layers by 2023, reportedly ~270–290 by 2025) leaned on Lam tools before the controls, then on AMEC and others. YMTC has kept advancing layer counts despite controls, using hybrid bonding of separate array and CMOS wafers.`,controls:`- **US Oct 2022:** controls on production of ≥128-layer NAND in China, plus the Entity List for YMTC (Dec 2022).
- **US Dec 2024:** added HAR and cryogenic etch tools.`,
match:`After Western vendors withdrew service, YMTC's older fabs kept running for over three years, with reports of ageing tools and lower yields on newer domestic-tool lines. Forecasts that YMTC would collapse proved wrong.`}});

N({id:'ale',parent:'etch',title:'Atomic layer etch',short:'Self-limiting removal, one atomic layer per cycle: the inverse of ALD.',tags:'ALE atomic layer etching quasi-ALE thermal ALE',
levels:{
simple:`Atomic layer etching is ALD run in reverse. First the surface is lightly treated with a gas, such as chlorine, that modifies only the top atomic layer. Then gentle ions or a second chemical remove just that modified layer and nothing more. Repeat to remove material with atomic precision, smoothing the surface as you go. It's slow, but it is essential where a nanometre too much would ruin the transistor.`,
grad:`### Directional (plasma) ALE
Example for Si:
1. Cl₂ adsorbs and chlorinates the top layer (self-limiting).
2. Purge.
3. Ar⁺ ions at an energy *between* the sputter threshold of SiClₓ and that of Si (~50–70 eV) remove only the chlorinated layer.
4. Purge.

Etch per cycle is ~0.5 nm. The surface is smoothed because protruding features are chlorinated and removed preferentially.

### Thermal (isotropic) ALE
Ligand-exchange chemistry, e.g. Al₂O₃ with HF fluorination then Sn(acac)₂ or TMA ligand exchange forming volatile products. Removal is isotropic and highly selective. Used for lateral recesses in GAA and for trimming.

### Production use
Spacer etch, gate-cut, self-aligned contact etch, and GAA inner-spacer trim. Often run as "quasi-ALE": cycles in a conventional chamber with partial self-limitation, which trades precision for throughput.`,
deep:`### The ALE window
Synergy is defined as

$$ S = (EPC − (α+β))/EPC $$ EPC is etch per cycle, and α and β are the contributions of each step alone. An ideal ALE has S → 100%.

The ion-energy window lies between E_th(modified) and E_th(substrate). Sputter yield near threshold goes as $Y ∝ (\sqrt{E} − \sqrt{E_{th}})$. A narrow IEDF is required to fit inside the window, so tailored bias waveforms matter. Surface binding energy differences between the modified and pristine layers (e.g. Si–Cl vs Si–Si) set the window width. Materials with small differences can't use directional ALE cleanly.`},
policy:{who:`Lam (pioneered production ALE), TEL, Applied. ASM is active in thermal ALE research.`,choke:`Integrated with leading-edge etch platforms.`,china:`AMEC and NAURA have ALE capability claims. Production use at advanced nodes is limited.`,controls:`Covered within US etch controls for GAA-relevant isotropic and selective etch.`}});

/* ---------------- Doping ---------------- */
N({id:'implant',parent:'feol',ord:5,title:'Ion implantation & doping',short:'Firing dopant atoms into silicon at controlled energy and dose, then healing the damage.',tags:'ion implantation dopant LSS channeling amorphization range',
fig:()=>S.fig(S.svg('0 0 640 230',`
${S.r(20,80,120,60,'pan',8)+S.r(20,80,120,60,'k',8)}${S.t(80,108,'Ion source','b')}${S.t(80,124,'BF₃, PH₃, AsH₃','s')}
${S.a(140,110,180,110)}${S.p('M180 110q60 0 80 -50','cus')}${S.t(225,60,'analyzer magnet (m/q)','s')}
${S.a(260,60,300,110)}${S.r(300,90,110,40,'pan',8)+S.r(300,90,110,40,'k',8)}${S.t(355,115,'accelerator','b')}
${S.a(410,110,460,110)}${S.t(435,95,'scan','s')}${S.r(470,40,24,150,'si')}${S.t(540,120,'wafer','s')}`),'Implanter beamline: ionize, mass-select, accelerate, scan.'),
levels:{
simple:`To make silicon conduct where needed, small amounts of other elements (dopants) are added: boron for "p-type", phosphorus or arsenic for "n-type". An ion implanter is a particle accelerator. It ionizes the dopant, selects exactly the right element with a magnet, accelerates it, and sprays it into the wafer. The energy controls how deep the atoms go, and the dose controls how many. The impacts scramble the crystal, so a fast, hot anneal afterwards heals it and lets the dopants settle into the lattice where they can work.`,
grad:`### Range and straggle
Implanted profiles are approximately Gaussian, characterized by projected range $R_p$ and straggle $ΔR_p$:

$$ N(x) = Φ/(\sqrt{2π}ΔR_p) · exp(−(x−R_p)^2/(2ΔR_p^2)) $$ Φ is the dose (cm⁻²).

Real profiles use Pearson IV distributions with skewness and kurtosis, or Monte Carlo (SRIM/TRIM) models.

### Energy regimes
- **Ultra-low energy (<1 keV):** shallow S/D extensions (where not done by in-situ doped epi). Space-charge blowup limits beam current, so deceleration mode or molecular ions (B₁₈H₂₂, carborane) are used.
- **Medium current:** halo/pocket implants at tilted angles, and V_th adjust in planar devices.
- **High energy (MeV):** deep wells and CMOS image sensor photodiodes.
- **High current:** S/D, pre-amorphization (Ge, Si), and carbon co-implants.

### Damage and activation
Each ion displaces thousands of Si atoms. Heavy ions above a critical dose amorphize the surface, which suppresses channeling. **Solid-phase epitaxial regrowth** during anneal recrystallizes the layer and incorporates dopants substitutionally, even above solubility. End-of-range defects (interstitial loops) remain below the amorphous/crystalline interface and drive transient-enhanced diffusion.

### In FinFET/GAA
Doping has largely moved to in-situ doped epitaxy and conformal methods, because implants shadow and damage fins and sheets. Implant remains vital for wells, isolation, image sensors, power devices (SiC uses hot implant), and DRAM.`,
deep:`### Stopping power
An ion slows by two mechanisms:
- **Nuclear stopping:** elastic collisions with screened nuclei, dominant at low energy and high mass.
- **Electronic stopping:** inelastic drag from the electron gas, $S_e ∝ \sqrt{E}$ at low velocities (LSS).

$$ dE/dx = −N[S_n(E) + S_e(E)] ,  R = ∫_0^{E_0} dE/(N(S_n+S_e)) $$

LSS theory (Lindhard–Scharff–Schiøtt) gives universal reduced-unit curves. Boron, being light, is dominated by electronic stopping and travels far with little damage. Arsenic and antimony are nuclear-stopping dominated, shallow, and heavily damaging.

### Channeling
Along ⟨110⟩ or ⟨100⟩ channels, ions experience correlated, gentle collisions and travel much deeper, producing exponential tails. Wafers are tilted (~7°) and twisted, or pre-amorphized, to suppress it. In 3D structures, tilt causes shadowing, a geometry constraint on halo implants in dense layouts.

### Transient-enhanced diffusion
Excess Si interstitials from damage kick out substitutional B, forming fast-diffusing B–I pairs. The effective diffusivity during early anneal rises by ~100–1000×. TED is why junction depths can't be predicted from equilibrium Fick's law. Carbon co-implant traps interstitials. Millisecond and laser anneals beat TED by being too short for interstitial clusters to dissolve.`},
widget:(h)=>{const w=S.wid(h,'Implant profile','Approximate Gaussian profiles in crystalline Si (fits to LSS/SRIM-type range data, without channeling tails). Dose 10¹⁵ cm⁻².');let v;const o=S.out(w);
 const fit={B:[3.2,1,4.9,0.66],P:[1.35,0.96,1.06,0.82],As:[1.72,0.76,0.6,0.77]};
 const prof=(sp,E)=>{const f=fit[sp];const Rp=f[0]*Math.pow(E,f[1]),dR=f[2]*Math.pow(E,f[3]);return[Rp,dR]};
 const d=S.plot(w,{id:'imp',x:[0,400],y:[1e16,1e21],logy:1,xl:'Depth (nm)',yl:'Concentration (cm⁻³)',legend:1,series:()=>['B','P','As'].map(sp=>{const[Rp,dR]=prof(sp,v.E);return{pts:S.fn(x=>1e15/(Math.sqrt(2*Math.PI)*dR*1e-7)*Math.exp(-((x-Rp)**2)/(2*dR*dR)),0,400,300),label:sp}})});
 v=S.ctl(w,[{k:'E',label:'Implant energy',min:1,max:100,step:1,value:20,unit:'keV'}],x=>{v=x;o.innerHTML=['B','P','As'].map(sp=>{const[R,dR]=prof(sp,x.E);return`${sp}: R_p ≈ ${R.toFixed(0)} nm, ΔR_p ≈ ${dR.toFixed(0)} nm`}).join(' · ').replace(/^/,'<small>')+'</small>';d()})},
policy:{who:`Applied Materials (Varian), Axcelis (US), Sumitomo Heavy Industries Ion Technology (SMIT), Nissin Ion Equipment. Applied and Axcelis hold most of the market.`,choke:`Implant is a near-US duopoly. It is one of the least localized categories in China.`,china:`- **Domestic implanters:** Kingstone (凯世通, part of Wanye) and CETC Beijing Zhongkexin are qualifying low-energy and high-current implanters.
- **Imports:** Axcelis had a very high China revenue share in 2023–24, mostly for power and mature nodes.`,controls:`- **US:** implant for advanced nodes is covered in the SME license regime for advanced fabs.
- **Japan:** implant is among Japan's 2023 control items.
- **SiC:** high-temperature SiC implanters became politically salient.`}});

/* ---------------- Thermal ---------------- */
N({id:'thermal',parent:'feol',ord:6,title:'Oxidation & anneal',short:'Growing oxide by diffusion, and heating just enough to activate dopants without letting them wander.',tags:'oxidation Deal-Grove anneal RTP spike laser anneal diffusion thermal budget',
levels:{
simple:`Heat is a tool in the fab. Heating silicon in oxygen or steam grows a layer of glass (silicon dioxide), and for decades that was how gates and insulation were made. Heat also repairs implant damage and switches dopants on. But every heating step lets dopants spread out, a little like ink diffusing in water. So modern fabs use extremely short bursts: lamps or lasers that heat the surface to over 1,000 °C for a millisecond or less, then let it cool instantly.`,
grad:`### Thermal oxidation (Deal–Grove)
Oxidant diffuses through the existing oxide and reacts at the Si/SiO₂ interface. Balancing fluxes gives

$$ x^2 + A x = B(t+τ) $$ $B$ is the parabolic rate constant (diffusion-limited) and $B/A$ the linear rate constant (interface-reaction-limited).

Thin oxides grow linearly (∝ (B/A)t). Thick oxides grow parabolically (∝ √(Bt)). Wet (H₂O) oxidation is much faster than dry O₂, because H₂O's solubility in SiO₂ is ~1000× higher. Each nm of SiO₂ consumes ~0.44 nm of Si.

Today, thermal and radical (in-situ steam generation, ISSG) oxidation is used for interfacial layers, liners, and fin rounding. Most "oxides" are deposited.

### Diffusion

$$ ∂C/∂t = ∇·(D(C,T)∇C) ,  D = D_0 e^{−E_a/kT} $$

Thermal budget is often summarized as $Dt$. Activation energies are ~3–4 eV for common dopants in Si, so a 50 °C rise roughly triples diffusion.

### Anneal technologies
| Technique | Peak T | Time at temperature |
|---|---|---|
| Furnace | 600–1,100 °C | minutes–hours |
| RTP spike | ~1,050 °C | ~1 s FWHM |
| Flash lamp | ~1,300 °C | ~1 ms |
| Laser (ms or ns) | up to melt (~1,414 °C) | µs–ms |

Millisecond and nanosecond anneals achieve high activation with negligible diffusion. They are needed for S/D contacts in FinFET/GAA and for low-thermal-budget backside processing.`,
deep:`### Deal–Grove derivation sketch
Three fluxes in series:
- gas → oxide surface: $h(C^* − C_0)$
- diffusion through the oxide: $D(C_0 − C_i)/x$
- interface reaction: $kC_i$

In steady state these are equal. With $N_1$ oxidant molecules per unit oxide volume, $dx/dt = F/N_1$. Integrating gives the quadratic, with $A = 2D(1/k + 1/h)$ and $B = 2DC^*/N_1$. The model fails for dry oxides below ~20–30 nm (anomalously fast initial growth). Explanations involve a reactive interface layer, strain, and enhanced near-interface diffusion. The Massoud empirical correction adds an exponential term.

### Why ultrafast anneals work
Activation requires dopant atoms to hop onto substitutional sites, with a short-range barrier. Diffusion requires long-range transport. Heating for $t ≪ x^2/D$ at very high T gets substitutional incorporation (and metastable supersaturation) while the diffusion length $\sqrt{Dt}$ stays sub-nm. Laser melt anneals go further. Liquid-phase regrowth traps dopants at concentrations far above equilibrium solubility (non-equilibrium segregation k ≫ k₀ at high regrowth velocities). This enables Si:P >5×10²¹ cm⁻³ for low contact resistivity, at the risk of deactivation in later thermal steps.

### Thermal budget for 3D integration
For CFET's sequential top-tier devices and for BSPDN, processing above an already-built device layer must stay below ~500 °C. That pushes toward laser anneals with shallow absorption, low-temperature epitaxy, and ALD everywhere.`},
widget:(h)=>{const w=S.wid(h,'Deal–Grove oxidation','Oxide thickness vs time for dry O₂ and steam at your temperature (classic ⟨100⟩ Si rate constants).');let v;const o=S.out(w);
 const k=8.617e-5;const rates=T=>{const kT=k*(T+273.15);return{dry:{B:772*Math.exp(-1.23/kT),BA:6.23e6*Math.exp(-2.0/kT)},wet:{B:386*Math.exp(-0.78/kT),BA:1.63e8*Math.exp(-2.05/kT)}}};
 const x=(r,t)=>{const A=r.B/r.BA;return(-A+Math.sqrt(A*A+4*r.B*t))/2*1000};
 const d=S.plot(w,{id:'dg',x:[0,5],y:[0,2000],xl:'Time (h)',yl:'Oxide thickness (nm)',legend:1,series:()=>{const r=rates(v.T);return[{pts:S.fn(t=>x(r.dry,t),0,5),label:'dry O₂'},{pts:S.fn(t=>x(r.wet,t),0,5),label:'wet (H₂O)'}]}});
 v=S.ctl(w,[{k:'T',label:'Temperature',min:800,max:1200,step:10,value:1000,unit:'°C'}],q=>{v=q;const r=rates(q.T);o.innerHTML=`${x(r.dry,1).toFixed(0)} nm dry · ${x(r.wet,1).toFixed(0)} nm wet <small>after 1 hour at ${q.T} °C</small>`;d()})},
policy:{who:`Furnaces: TEL, Kokusai, ASM. RTP/anneal: Applied (Vantage, Astra laser anneal), Mattson (Beijing E-Town owned), Screen (flash lamp), Veeco and Lasertec-type laser annealers.`,choke:`Millisecond and laser anneal for leading edge: Applied and Screen.`,china:`Mattson Technology (US-based, owned by Beijing E-Town since 2016) gives China a foothold in RTP and strip. NAURA dominates domestic furnaces.`,controls:`Annealing equipment for advanced nodes is within the US SME license framework for advanced Chinese fabs. Mattson's ownership has drawn CFIUS-type scrutiny.`}});

N({id:'cmp',parent:'feol',ord:7,title:'Chemical-mechanical planarization',short:'Polishing wafers flat with a chemically active slurry, layer after layer.',tags:'CMP Preston dishing erosion slurry planarization',
fig:()=>S.fig(S.svg('0 0 640 220',`
${S.r(60,150,520,30,'w',6)}${S.t(320,200,'rotating platen + polishing pad','s')}
${S.r(220,90,200,40,'pan',8)+S.r(220,90,200,40,'k',8)}${S.t(320,115,'wafer carrier (face down)','b')}${S.r(230,130,180,14,'si')}
${S.a(320,50,320,88)}${S.t(320,42,'down-force P','s')}
${S.p('M480 70q20 30 10 75','tl')}${S.t(630,52,'slurry (abrasive + chemistry)','s','end')}
${S.p('M110 165a30 10 0 1 1 60 0','ar')}${S.t(140,140,'v','s mth')}`),'CMP: removal rate ≈ K·P·v (Preston). Chemistry softens the surface; abrasives remove it.'),
levels:{
simple:`Every time the fab builds up a layer with bumps and trenches, the next lithography step needs a flat surface to focus on. Chemical-mechanical planarization is high-tech polishing. The wafer is pressed face-down onto a spinning pad soaked in a slurry of tiny abrasive particles and chemicals. The chemistry softens the top surface, and the abrasives wipe it away, preferentially from the high spots. CMP made copper wiring possible, because copper can't easily be plasma-etched, so it is inlaid and polished back instead.`,
grad:`### Uses
- **STI oxide CMP:** stops on SiN, using ceria slurries with high oxide:nitride selectivity.
- **Poly-gate CMP** in replacement-gate flows.
- **W contact CMP.**
- **Cu damascene CMP:** remove overburden, then barrier.
- **Dielectric planarization.**
- **Bonding-surface prep:** hybrid bonding needs <0.5 nm roughness and controlled Cu recess.

### Preston's equation

$$ dh/dt = K_p·P·v $$ $P$ is local pressure and $v$ the relative velocity.

High spots experience higher local pressure, which is why CMP planarizes. Pad compliance sets the *planarization length* (~mm). Features smaller than that are planarized, while larger topography is followed.

### Pattern-dependent defects
- **Dishing:** wide metal lines are concaved.
- **Erosion:** dense arrays of lines plus dielectric are thinned.
- **Defects:** scratches, residues, corrosion, and pitting.

Designs include **dummy fill** to equalize pattern density, a CMP-driven DRC rule. Endpoint detection uses motor current, optical reflectance, or eddy currents.`,
deep:`### Contact mechanics and chemistry
Pad asperities contact the wafer at a small real-contact-area fraction. Greenwood–Williamson-type models make removal depend on asperity height distributions. Abrasive particles trapped at contacts remove a chemically modified surface layer: Cu(OH)₂/CuO for Cu slurries with H₂O₂ and glycine/BTA, or a hydrated silica layer for oxides. Kinetics of the passivation layer govern selectivity.

**Ceria for oxide/nitride:** Ce³⁺/Ce⁴⁺ surface chemistry forms Ce–O–Si bonds, the "chemical tooth" mechanism. That gives very high oxide removal with minimal nitride loss.

### Pattern density models
Effective pattern density ρ (averaged over the planarization length) determines local pressure. Raised regions see $P_{local} ≈ P/ρ$. A density map convolved with a kernel predicts post-CMP topography (Stine/Boning models). That supports fill-insertion algorithms and the DFM check that topography stays inside the lithographic DOF budget.`},
policy:{who:`Applied Materials (US firms held about 60% of CMP tools in 2024) and Ebara make CMP tools. Slurries: Fujifilm, Entegris (CMC), Resonac, DuPont, Merck/Versum. Pads: DuPont (IC1000 lineage), Entegris, 3M.`,choke:`AMAT/Ebara tools. Specialty Cu barrier slurries and pads.`,china:`Hwatsing Technology (华海清科) has a strong domestic CMP tool position, with rising share at SMIC, YMTC, and Hua Hong (about 12% of world CMP tool sales in 2025). Anji Microelectronics makes slurries. CMP is among the more localized categories.`,controls:`Advanced CMP for interconnect and hybrid bonding is within SME controls for advanced fabs. Japan controls some CMP-related items.`}});

N({id:'clean',parent:'feol',ord:8,title:'Cleaning & contamination control',short:'Particles, metals and organics removed hundreds of times per wafer: cleanrooms, RCA cleans, ultrapure water.',tags:'RCA clean SC-1 SC-2 HF cleanroom particles ultrapure water',
levels:{
simple:`At these sizes, a single dust particle is a boulder that can kill a chip, and a few stray metal atoms can make transistors leak. So fabs are the cleanest places on Earth. The air is filtered until a cubic metre holds just a handful of tiny particles, and workers wear full "bunny suits". The wafers are cleaned between almost every step, around 150 to 200 times in total, using carefully balanced chemical baths, sprays, and the purest water anywhere.`,
grad:`### RCA clean (Kern, 1965) and descendants
- **SC-1 (APM):** NH₄OH/H₂O₂/H₂O at ~50–75 °C. Oxidizes and slightly etches the surface, lifting particles. Zeta-potential repulsion at high pH prevents redeposition.
- **SC-2 (HPM):** HCl/H₂O₂/H₂O. Removes metals (Fe, Al, Mg) as soluble chlorides.
- **SPM (piranha):** H₂SO₄/H₂O₂ at ~120 °C. Strips organics and resist.
- **Dilute HF:** removes native oxide and leaves H-terminated Si.

Modern fabs use single-wafer spin cleaners (Screen, TEL, Lam, ACM) with megasonics or spray. Diluted chemistries cut silicon loss to sub-Å per clean.

### Pattern collapse
High-aspect-ratio structures (fins, STI, DRAM capacitors) can be pulled together by capillary forces when the rinse liquid dries. Laplace pressure scales as γ/w. Mitigations: low-surface-tension IPA drying, surface treatments, sacrificial polymer fills, and supercritical CO₂ drying (zero surface tension).

### Cleanroom and UPW
- **Air:** ISO Class 1–3 in critical bays. Wafers ride in sealed FOUPs, so mini-environments matter more than room air.
- **Airborne molecular contamination (AMC)** is now monitored.
- **Ultrapure water:** 18.2 MΩ·cm, TOC <1 ppb, particles <~10 per litre at ≥10 nm. A large fab uses ~10–40 million litres per day, with recycling.`,
deep:`### Particle adhesion and removal
Van der Waals adhesion of a sphere of radius $R$ to a flat surface is $F ≈ AR/(6z_0^2)$, with Hamaker constant $A$ and separation $z_0$ ~0.4 nm. It scales as $R$, while hydrodynamic drag in a boundary layer scales as ~$R^2$. Small particles are therefore harder to dislodge by flow. Chemical undercutting (SC-1's slow etch) plus electrostatic repulsion is what removes them.

Megasonic cleaning (~1 MHz) uses acoustic streaming and controlled cavitation. Transient cavitation collapse damages fragile features, which led to "damage-free" megasonic designs and to dual-fluid spray nozzles.

### Metallic contamination kinetics
Metal deposition from solution depends on the redox potential relative to Si. Noble metals (Cu, Au) plate out on bare Si even from ppt-level solutions. That is why HF-last surfaces are vulnerable and why chemical purity specs reach the ppt level. Fe in silicon forms Fe–B pairs, detectable by lifetime measurements (SPV/µ-PCD) at ~10^9–10^10 cm⁻³.`},
policy:{who:`Screen Holdings (Japan, wet-clean leader), TEL, Lam, SEMES (Samsung), ACM Research. UPW systems: Kurita, Organo, Veolia.`,choke:`Not a hard chokepoint, but advanced single-wafer cleaning and supercritical drying for HAR structures are concentrated.`,china:`ACM Research (US-listed, operations largely in Shanghai) is significant, and NAURA and PNC also play. Cleaning is among the more localized SME categories in China.`,controls:`- **US:** ACM Research's Shanghai subsidiary was added to the Entity List in Dec 2024.
- **Japan:** some cleaning items are on Japan's 2023 list (e.g. those for EUV processes).`}});
