N({id:'litho',parent:'feol',ord:2,title:'Lithography',short:'Projecting the mask pattern onto resist with light: the step that sets how small everything can be.',tags:'lithography scanner photolithography ASML',
fig:()=>S.fig(S.svg('0 0 640 380',`
${S.r(250,10,140,30,'res',6)}${S.t(320,30,'Light source','b')}
${S.p('M320 40V70','uvs')}${S.r(230,70,180,30,'pan',6)+S.r(230,70,180,30,'k',6)}${S.t(320,90,'Illuminator (pupil shaping)','s')}
${S.p('M320 100V125','uvs')}${S.r(200,125,240,14,'ox')}${S.r(240,125,20,14,'poly')}${S.r(290,125,40,14,'poly')}${S.r(360,125,20,14,'poly')}${S.t(470,137,'Mask (4×)','s','start')}${S.p('M450 132h40','ar')}${S.t(520,120,'scans →','s','start')}
${S.p('M320 139L250 175M320 139L390 175M320 139V175','uvs')}
${S.p('M230 175h180l-20 120h-140z','pan')}${S.p('M230 175h180l-20 120h-140z','k')}${[195,220,245,270].map(y=>S.p(`M${238+ (y-175)/6} ${y}h${164-(y-175)/3}`,'kd')).join('')}${S.t(320,240,'Projection lens','b')}${S.t(320,258,'~15–20 elements','s')}
${S.p('M260 295L320 330L380 295','uvs')}${S.r(250,295,140,12,'ox')}${S.t(470,305,'Immersion water (ArFi)','s','start')}
${S.r(180,330,280,10,'res')}${S.r(180,340,280,18,'si')}${S.t(500,340,'Wafer + resist','s','start')}${S.t(140,350,'← scans','s','end')}
`),'A step-and-scan system. Mask and wafer move in opposite directions under a slit of light, at a 4:1 speed ratio, while the lens images the slit.'),
levels:{
simple:`Lithography is printing with light. The wafer is coated with a light-sensitive film called photoresist. A machine called a scanner shines light through the mask (or bounces it off, for EUV) and uses a giant precision lens to shrink the pattern four times onto the resist. Where light hits, the resist's chemistry changes, so it can be washed away (or kept), leaving a stencil on the wafer for the next etch or implant step.

The machines are the most complex mass-produced tools ever built. An EUV scanner costs around $200 million, ships in several jumbo jets, and must line up each new layer with the one below to within a couple of nanometres.`,
grad:`### The litho cell
A scanner is linked to a **track** (coater/developer, mostly TEL) that runs:
1. Coat: BARC/underlayer, then resist spin-coat (~30–100 nm thick).
2. Soft bake.
3. Expose (scanner).
4. Post-exposure bake (PEB).
5. Develop (aqueous TMAH for positive tone, or organic solvent for negative-tone development).
6. Inspect: CD-SEM / scatterometry and overlay metrology.

Rework is possible until etch.

### Resolution and the generations
$$ CD = k_1 λ/NA ,  DOF = k_2 λ/NA^2 $$

| Generation | λ | NA | Practical half-pitch (single exposure) |
|---|---|---|---|
| i-line | 365 nm | 0.65 | ~250 nm |
| KrF | 248 nm | 0.93 | ~110–130 nm |
| ArF dry | 193 nm | 0.93 | ~65 nm |
| ArF immersion | 193 nm | 1.35 | ~38 nm |
| EUV (low-NA) | 13.5 nm | 0.33 | ~13–16 nm |
| EUV high-NA | 13.5 nm | 0.55 | ~8 nm |

Features below a tool's single-exposure limit need [[multipat|multipatterning]].

### What else must be right
- **Overlay:** each layer aligned to previous ones within ~1–2 nm at N3.
- **CD uniformity:** across the wafer and the field.
- **Throughput:** ~300 wafers/hour for ArFi, ~200 for EUV at ~30–60 mJ/cm².
- **Defectivity:** stochastic and particle.

Lithography is ~30–35% of leading-edge wafer cost.`,
deep:`### Fourier-optics view
A periodic mask of pitch $p$ diffracts into orders at $sinθ_m = mλ/p$. The lens (pupil radius NA) collects a subset. Contrast exists only if at least two orders pass. With coherent on-axis light that needs $λ/p ≤ NA$. With off-axis illumination one can place the 0th and 1st orders symmetrically at the pupil edge:

$$ p_{min} = λ/(2NA)  ⇒ k_1 = 0.25 $$

That is the hard single-exposure limit for dense lines. Practical layers run at $k_1$ ~0.28–0.4 to keep process window, DOF, and MEEF reasonable.

### Polarization at high NA
At NA>1 the interference angle is so steep that TM-polarized waves lose contrast. Their fields partly cancel as their in-plane components rotate. Immersion scanners therefore use azimuthal/TE polarization for dense lines. EUV mirrors also have polarization-dependent reflectance near 45°, a constraint on high-NA design.

### Image quality metrics
The figure of merit is the **normalized image log-slope**:

$$ NILS = w·dln I/dx $$ $w$ is the feature width.

Exposure latitude (and therefore CDU) scales roughly linearly with NILS. Resist blur, aberrations (Zernike terms), flare, and focus errors all degrade it. Stochastic defect probability depends exponentially on local NILS and dose. See [[stochastics|stochastics]].`},
widget:(h)=>{const w=S.wid(h,'Rayleigh calculator','Choose a wavelength, NA, and k₁. Output is the printable half-pitch and an estimate of depth of focus (k₂ ≈ 0.5).');const o=S.out(w);
 const L=[365,248,193,13.5];
 S.ctl(w,[{k:'l',label:'Wavelength',min:0,max:3,step:1,value:2,fmt:i=>['i-line 365 nm','KrF 248 nm','ArF 193 nm','EUV 13.5 nm'][i]},{k:'na',label:'Numerical aperture',min:0.3,max:1.35,step:0.01,value:1.35},{k:'k1',label:'k₁',min:0.25,max:0.6,step:0.01,value:0.28}],v=>{const lam=L[v.l];let na=v.na;let note='';if(v.l===3&&na>0.55){na=0.55;note=' (EUV NA capped at 0.55, since no immersion fluid exists)'}if(v.l<2&&na>0.95){na=0.95;note=' (NA>1 needs ArF immersion)'}if(v.l===2&&na>0.93)note=' (water immersion)';const hp=v.k1*lam/na,dof=0.5*lam/(na*na);o.innerHTML=`${hp.toFixed(1)} nm <small>half-pitch (${(2*hp).toFixed(0)} nm pitch) · DOF ≈ ${dof.toFixed(0)} nm${note}</small>`})},
policy:{
who:`- **Scanners:** ASML (Netherlands) is the only EUV maker and sells nearly all ArF immersion scanners. Nikon supplies most of the remainder; Canon is strong in i-line/KrF and nanoimprint.
- **Tracks:** TEL is reported to supply nearly all coater/developers paired with EUV scanners, and about 90% of the market overall.
- **Optics:** Zeiss SMT (Germany) is ASML's sole supplier of lenses and other key optics.
- **Light sources:** Cymer (US, an ASML subsidiary) and Gigaphoton (Japan).`,
choke:`The tightest chokepoint in the whole chain. ASML depends on Zeiss optics, Cymer sources, and VDL and other suppliers, with thousands of suppliers in total. EUV took decades and billions of dollars to commercialize.`,
china:`- **Domestic scanners:** SMEE's most advanced shipping tool is still the SSA600 (90 nm-class dry ArF). In July 2026 Reuters reported that Shanghai-backed Aishengna, which absorbed the SMEE and Yuliangsheng (a Huawei-linked group) DUV teams, had begun producing immersion DUV scanners, with output reportedly ~5 units in 2026 and ~20 in 2027, against roughly 90 ASML NXT:1980i scanners imported in each of 2024 and 2025.
- **EUV:** Reuters reported in Dec 2025 that a prototype EUV system in Shenzhen, built with ex-ASML engineers and salvaged older ASML parts, generates EUV light but had made no chips. The government goal is chips by 2028.
- **Installed base:** China built up a large imported ArFi fleet before and during the controls.`,
controls:`- **EUV:** no EUV tool has been shipped to China. The Dutch license for an early order lapsed in 2019 under US pressure and was not renewed.
- **Dutch rules:**
  - Sept 2023: licenses required for NXT:2000i and above.
  - Jan 2024: some NXT:1970i/1980i licenses revoked.
  - Sept 2024: licensing scope extended, plus new metrology/servicing provisions.
- **US Dec 2024 rule:** foreign direct product rules on DUV with US content for certain end users.
- **Japan, July 2023:** controls on immersion scanners and EUV-related items.`,
match:`- **Installed base:** ~343 ASML immersion scanners at Chinese-owned fabs, about half bought in 2024–25 (a 2026 research count).
- **Service:** ASML China said in 2023 that about 95% of customer problems are solved by local staff.
- **Without service:** no public data show how fast an unserviced scanner drifts.
  - Routine control loops keep running.
  - The real gate is set-up calibration after a major part swap, which needs ASML reference wafers.`}});

N({id:'optics',parent:'litho',title:'Imaging physics & resolution',short:'Diffraction, numerical aperture, immersion, illumination and why k₁ can\'t go below 0.25.',tags:'Rayleigh numerical aperture immersion partial coherence off-axis illumination depth of focus',
fig:()=>S.fig(S.svg('0 0 640 280',`
${S.t(160,20,'Conventional illumination','b')}${S.t(480,20,'Dipole (off-axis)','b')}
${[0,1].map(j=>{const cx=160+j*320;let s=`<circle cx="${cx}" cy="140" r="90" class="k"/>`+S.t(cx,250,'pupil (radius = NA)','s');if(!j){s+=`<circle cx="${cx}" cy="140" r="10" class="cuf"/><circle cx="${cx+110}" cy="140" r="10" fill="none" stroke="var(--cu)" stroke-dasharray="3 3"/><circle cx="${cx-110}" cy="140" r="10" fill="none" stroke="var(--cu)" stroke-dasharray="3 3"/>`+S.t(cx,120,'0','s')+S.t(cx+110,120,'+1 (lost)','s')+S.t(cx-110,120,'−1 (lost)','s')}else{s+=`<circle cx="${cx-75}" cy="140" r="10" class="cuf"/><circle cx="${cx+75}" cy="140" r="10" class="cuf"/><circle cx="${cx+75}" cy="140" r="14" fill="none" stroke="var(--uv)" stroke-width="2"/><circle cx="${cx-75}" cy="140" r="14" fill="none" stroke="var(--uv)" stroke-width="2"/>`+S.t(cx-75,118,'0 / +1','s')+S.t(cx+75,118,'−1 / 0','s')}return s}).join('')}`),'Diffraction orders in the pupil for a pitch below the conventional limit. Off-axis poles put the 0th and one 1st order inside the pupil, so the pattern still images.'),
levels:{
simple:`Light spreads out (diffracts) when it passes through tiny openings. A grating of fine lines sends light off at angles: the finer the lines, the wider the angles. The lens can only catch light up to a certain angle, its "numerical aperture". If it misses the angled beams, the image of the lines vanishes.

Lithographers fight back in three ways:
- Shorter wavelengths, which diffract less.
- Bigger lenses that catch wider angles, plus a film of water between lens and wafer that bends light so even wider angles fit.
- Tilting the illumination so the light lands just right.

There is a hard limit, and beyond it you have to print in multiple passes.`,
grad:`### Numerical aperture and immersion
$NA = n\sinθ_{max}$. In air NA < 1. Filling the lens–wafer gap with water (n = 1.437 at 193 nm) allows NA up to ~1.35 with $\sinθ ≈ 0.94$. That ~40% resolution gain in 2006–07 extended ArF by a decade and sank 157 nm (F₂) lithography.

### Partial coherence and illumination
The illuminator shapes the source in the pupil plane: conventional σ, annular, dipole, quadrupole, or freeform. Each source point produces its own coherent image, and the intensities add. Off-axis poles tilt the diffraction pattern so the 0th and one 1st order pass through opposite pupil edges. That gives two-beam interference with maximum contrast at the minimum pitch $λ/(2NA)$.

### Depth of focus
For two-beam imaging the phase difference between orders grows with defocus $z$:

$$ Δφ = (2π/λ) z n (\cosθ_0 − \cosθ_1) $$

Large NA means large angular spread, so DOF falls as $~λ/NA^2$. At ArFi minimum pitch DOF is ~80–100 nm. For high-NA EUV it is ~40–60 nm. That is why wafer flatness, CMP planarity, and resist thickness all tighten with NA.

### Aberrations
Lens wavefront error is expanded in Zernike polynomials. Leading ArFi lenses reach ~1 nm RMS wavefront error (~λ/200). Lens heating during exposure drifts aberrations, which is compensated by manipulators and models in real time.`,
deep:`### Hopkins imaging and the TCC
Under Köhler illumination with a source $J(f)$, pupil $P(f)$, and mask spectrum $M(f)$, the image is

$$ I(x)=∬ TCC(f',f'') M(f') M^*(f'') e^{i2π(f'−f'')x} df'df'' ,  TCC(f',f'') = ∫J(f)P(f+f')P^*(f+f'')df $$

This is a bilinear (quadratic) system. Mask-source co-optimization exploits the structure of the TCC. For a given pattern, there is an optimal source that puts energy where the mask's diffraction orders interfere constructively.

### Vector effects and the "obliquity" problem
At high NA the scalar theory fails. For s-polarized (TE) light, two interfering plane waves have parallel E-fields and give full contrast. For p-polarized (TM) light at half-angle θ the field components partly cancel, and contrast falls as $\cos 2θ$. At NA 1.35 in resist (n≈1.7), θ in resist is ~52°, so TM contrast is near zero. Hence polarized illumination is mandatory.

### Hyper-NA limits
Going beyond NA 1.35 would need high-index immersion fluids (n≳1.65), high-index final lens elements (LuAG was considered), and high-index resists. Absorption, birefringence, and fluid stability killed that path around 2009, and the industry committed to EUV.`},
policy:{who:`Zeiss SMT designs and builds ASML's lenses. Nikon builds its own optics. Lens metrology and interferometry are similarly concentrated.`,choke:`Lens manufacturing (sub-nm figure, coatings, CaF₂/fused silica blanks) is a Zeiss/Nikon capability that takes decades to build.`,china:`- **Optics:** Changchun Institute of Optics (CIOMP, Chinese Academy of Sciences) and Guowang Optical are developing projection optics for SMEE.
- **Materials:** domestic fused silica and CaF₂ exist, but at lower lithographic grade.`,controls:`Projection optics and their components for controlled scanners fall under 3B001.f and Wassenaar optics entries.`}});

N({id:'scanner',parent:'litho',title:'The scanner: stages, alignment & overlay',short:'Moving 300 mm wafers at several g while positioning them to sub-nanometre accuracy.',tags:'overlay wafer stage alignment leveling metrology twinscan',
levels:{
simple:`Inside a scanner, the wafer sits on a stage that races back and forth faster than a sports car accelerates, then stops to within a fraction of a nanometre. Meanwhile the mask moves in the opposite direction four times faster, so the slit of light paints the pattern across each chip. Before exposing, sensors measure the wafer's height and the positions of marks from earlier layers, so each new layer lands exactly on top of the last.

How well layers line up is called "overlay". At the leading edge it must be correct to a couple of nanometres everywhere on the wafer.`,
grad:`### Dual-stage architecture
ASML TWINSCAN measures one wafer (alignment marks, leveling height map) while exposing another, so metrology time doesn't cost throughput. Stages use magnetically levitated planar motors and long-stroke/short-stroke actuators, with accelerations of ~5–7 g and scan speeds of ~1 m/s for reticles. Position is tracked by laser interferometers or 2D grid encoders at picometre resolution, with thermal and air-turbulence compensation.

### Overlay budget
On-product overlay (OPO) at N3 critical layers is ~1.5–2.5 nm (mean + 3σ). Contributors:
- **Scanner:** single-machine overlay (~1 nm for top tools) and matched-machine overlay (~1.3–2.5 nm between tools).
- **Process-induced wafer distortion:** stress from films, anneals, and bonding.
- **Mark asymmetry:** from etch or CMP.
- **Reticle registration and heating.**
- **Metrology error.**

Corrections are applied per field and per wafer (high-order correction models), fed by dense overlay measurement (diffraction-based metrology, YieldStar).

### Leveling and focus
Optical level sensors map wafer height in the slit. The stage tilts and moves in z on the fly so every point stays within DOF. Topography-induced focus error is a big term at high NA.`,
deep:`### Overlay → yield coupling
For a pattern that fails if two layers' edges come within a margin $S$, with overlay error $O$ (σ), a per-feature failure model gives a layer yield of the form:

$$ Y_{ov} = [1 − e^{−κ(S/O)^2}]^M $$ $M$ scales with critical-feature count, area, and overlay-critical exposures.

Studies of DUV controls use this form, with κ fitted to published overlay data. The function is a cliff: yield is flat until $O$ approaches $S/\sqrt{κ}$ and then falls fast. Multipatterned layers multiply the number of overlay-critical exposures, steepening the cliff.

### Stage control physics
Control bandwidth is limited by the stage's structural resonances. A ~100 kg-class stage has modes in the hundreds of Hz to kHz. Settling to sub-nm after a 7 g move needs feedforward (snap-limited trajectories), active damping, and heat management, because coil heating moves the metrology frame. Thermal expansion of a 300 mm wafer at a CTE of 2.6 ppm/K is ~0.8 µm per K. Wafer temperature is therefore controlled to ~mK, and residual expansion is corrected as a magnification term.

### Matching across a fleet
Fabs spread lots across many scanners ("mix-and-match"). Matched-machine overlay depends on each tool's grid calibration against **reference wafers**. Reestablishing that calibration after a major part swap (stage, encoder plate, projection lens) is a service-dependent step. This is exactly why servicing is a policy lever.`},
policy:{who:`ASML (NXT/NXE/EXE platforms), Nikon (NSR series, also immersion), Canon. Overlay metrology: ASML YieldStar, KLA Archer.`,choke:`Matched-machine calibrations and their reference artifacts are OEM-controlled.`,china:`China's immersion fleet is overwhelmingly ASML, mostly NXT:1980i with some 2050i and 2100i. Domestic overlay metrology is limited.`,controls:`Servicing and spare-parts licensing for controlled scanners is the live policy question. US-person servicing restrictions apply to advanced fabs. Dutch licensing has extended into servicing and spare parts for certain tools.`,
match:`- **Yield sensitivity:** the added overlay error that halves yield is a few nanometres at SMIC's 7nm-class nodes, against more than 10 nm at 28 nm. Advanced nodes are an order of magnitude or more sensitive than mature ones.
- **SMIC's reported AI-chip yields** are low, and whether overlay or defects limit them is not public. A DUV-only process is judged unlikely to suit large data-center dies.`}});

N({id:'excimer',parent:'litho',title:'DUV light sources (excimer lasers)',short:'ArF and KrF lasers: pulsed, line-narrowed, gas-discharge sources running billions of pulses.',tags:'ArF KrF excimer laser Cymer Gigaphoton neon line narrowing',
levels:{
simple:`Deep-ultraviolet scanners are powered by excimer lasers: gas-filled tubes where a high-voltage discharge briefly binds argon and fluorine (or krypton and fluorine) into a molecule that exists only in an excited state. When it falls apart, it emits a flash of 193 nm (or 248 nm) ultraviolet light, thousands of times a second. The laser's colour has to be held extremely pure, because lens glass bends different colours slightly differently.`,
grad:`### Physics
ArF* and KrF* are *excimers*: bound excited states with repulsive ground states. Lower-level population is essentially zero, so inversion is automatic. A fast pulsed discharge (~tens of kV) in a Ne-buffered gas mix (Ar ~ few %, F₂ ~0.1%) forms ArF* by harpooning and ionic recombination.

Pulses are ~tens of ns long at 4–6 kHz. Average power is ~60–120 W for immersion sources.

### Line narrowing
Fused-silica lens elements have dispersion $dn/dλ$, so a broadband source would cause chromatic blur (focus spread). Immersion sources are line-narrowed to an E95 bandwidth of ~0.3 pm with a prism-expanded grating in Littrow configuration. Wavelength is stabilized to femtometres. A MOPA/ring architecture (Cymer's dual-chamber) separates narrowing from power.

### Consumables and service
- **Chamber lifetime:** set by electrode erosion and F₂ chemistry. Chambers are swapped every ~10–30 billion pulses, typically 9–12 months in a busy fab.
- **Line-narrowing optics** degrade under UV.
- **Laser gas** is refilled and recycled. Neon recycling took off after 2022.`,
deep:`### Why bandwidth matters quantitatively
Longitudinal chromatic aberration converts bandwidth into focus blur: $Δz ≈ (∂z/∂λ)Δλ$. For ArFi lenses this is of order 0.2–0.3 µm per pm, so a 0.3 pm E95 implies ~60–90 nm of focus spread, comparable to the DOF. Bandwidth is actively controlled and even *modulated* to trade CD against DOF for specific layers. Vendor-reported data put the CD sensitivity at ~3 nm per 100 fm of E95.

### Degradation mechanics
Fluorine reacts with chamber walls and electrodes, producing metal fluoride dust. Halogen depletion lowers gain. Discharge instability (arcing) erodes electrodes and changes pulse energy and timing jitter. Pulse-energy stability (~0.5–1% σ) and dose control loops compensate up to end of life. A chamber swap needs recalibration of wavelength, bandwidth, and beam pointing, the kind of OEM-supported job that makes laser servicing a chokepoint.`},
policy:{who:`Cymer (San Diego, US; ASML subsidiary since 2013) and Gigaphoton (Japan, Komatsu subsidiary). Neon from Linde, Air Liquide, and recyclers. Ukrainian producers (Ingas, Cryoin) were disrupted in 2022.`,choke:`Two laser makers worldwide. The source is a US- or Japan-jurisdiction subsystem inside a Dutch tool.`,china:`- **Lasers:** domestic excimer-laser development is under way (e.g. Beijing RSLaser, 科益虹源) for SMEE scanners.
- **Neon:** China is now a major neon producer from steel-plant air separation.`,controls:`- **US:** Cymer sources are US-origin items, which brings US jurisdiction over servicing and parts.
- **Japan:** Gigaphoton falls under Japanese controls.`,
match:`- **Service interval:** light-source chamber service is due every ~9–12 months.
- **Unknown supplier split:** which maker (Cymer, US, or Gigaphoton, Japan) supplies China's main ASML immersion fleet is unresolved. That split decides whether the light-source lever is American or Japanese.`}});

N({id:'euv',parent:'litho',title:'EUV lithography',short:'13.5 nm light from exploding tin droplets, steered by mirrors in vacuum.',tags:'EUV extreme ultraviolet NXE',
fig:()=>S.fig(S.svg('0 0 680 300',`
${S.r(20,180,150,100,'pan',8)+S.r(20,180,150,100,'k',8)}${S.t(95,200,'Source vessel','b')}<circle cx="95" cy="245" r="6" fill="var(--cu)"/>${S.p('M60 290L95 245','cus')}${S.t(60,272,'CO₂ laser','s','end')}${S.p('M50 245a45 45 0 0 0 90 0','tl')}${S.t(150,240,'collector','s','start')}
${S.p('M95 245L230 120','uvs')}${S.r(220,90,150,60,'pan',8)+S.r(220,90,150,60,'k',8)}${S.t(295,115,'Illuminator','b')}${S.t(295,132,'(4–5 mirrors)','s')}
${S.p('M370 120L440 40','uvs')}${S.r(410,20,200,16,'w')}${S.t(510,14,'Reflective mask','s')}
${S.p('M470 36L470 140','uvs')}${S.r(410,140,200,90,'pan',8)+S.r(410,140,200,90,'k',8)}${S.t(510,175,'Projection optics','b')}${S.t(510,193,'6 mirrors (8 high-NA)','s')}
${S.p('M510 230V262','uvs')}${S.r(430,262,160,14,'si')}${S.t(510,295,'wafer','s')}
${S.t(300,250,'Everything in vacuum / low-pressure H₂','s')}${S.t(300,268,'~10–11 reflections at ~70% → ~2% reaches the wafer','s')}`),'EUV optical path. No lenses: every element is a multilayer mirror.'),
levels:{
simple:`EUV uses light with a wavelength of 13.5 nm, about 14 times shorter than the deep-UV lasers before it. Nothing is transparent at that wavelength, not glass and not even air, so the whole machine is a vacuum chamber full of mirrors.

The light comes from a startling trick. Tiny droplets of molten tin are shot through a chamber 50,000 times a second. Each droplet is hit by two laser pulses: the first flattens it into a pancake, the second blasts it into a plasma hotter than the surface of the sun, which glows at 13.5 nm. Each mirror reflects only about 70% of the light, so after a dozen bounces only a few percent reaches the wafer. That is why EUV needs such a powerful source.`,
grad:`### Why 13.5 nm?
The wavelength was chosen where two things meet:
- **Mirrors:** Mo/Si multilayer mirrors reach their best normal-incidence reflectance (~70%) just above the silicon L-edge (~12.4 nm).
- **Source:** tin plasmas emit strongly at that wavelength.

### System
NXE:3800E-class tools:
- NA 0.33.
- Source power at intermediate focus of ~400–500 W.
- Throughput of ~200+ wafers/hour at ~30 mJ/cm².
- Overlay ~1 nm.

The tools weigh ~180 tonnes and cost ~$200M+.

### Where EUV is used
At N3, ~20–25 layers, including fins/active cuts, gate cuts, contacts, vias, and the tightest metals. It replaces 3–4 DUV exposures (SAQP plus cuts) per critical layer with one. That cuts cycle time, cost, and overlay error accumulation. EUV double patterning is used at N2/A16 for the tightest metals until [[highna|high-NA]] takes over.

### Key subsystems
- [[euvsource|Source]]: laser-produced tin plasma.
- [[euvoptics|Multilayer optics]].
- Reflective masks: see [[euvmask|EUV mask blanks]].
- Resists and [[stochastics|stochastic defects]].`,
deep:`### Photon economics
Photon energy is $hν = hc/λ ≈ 92 eV$ at 13.5 nm vs 6.4 eV at 193 nm. At equal dose (mJ/cm²), EUV delivers ~14× *fewer* photons. With features also ~3–5× smaller in each dimension, the photon count per feature is ~100× lower than in ArF patterning. Photon shot noise therefore governs EUV patterning (see [[stochastics|stochastics]]), and dose cannot be cut freely to raise throughput.

### Transmission chain
With ~$n$ mirrors of reflectance $R$, transmission is $R^n$. For $R$=0.7 and $n$≈11 (collector, illuminator, mask, 6 projection mirrors), $R^n$ ≈ 2%. With pellicle double-pass and mask absorber duty cycle included, only ~1–2% of in-band source power reaches the wafer. Every 1% of mirror reflectance gained is worth ~15% throughput.

### Contamination
Carbon growth from cracked hydrocarbons, and oxidation of mirror caps by water vapor under EUV, both erode reflectance. Low-pressure H₂ with EUV-induced hydrogen plasma etches carbon and keeps tin off the optics, turning it into SnH₄ that is pumped away. Ru capping layers resist oxidation.`},
policy:{who:`ASML is the sole supplier. Key subsystems:
- **Zeiss SMT:** optics.
- **Cymer (ASML, San Diego):** source.
- **Trumpf (Germany):** CO₂ drive lasers.
- **VDL and others:** modules.`,choke:`Absolute. No alternative EUV supplier exists. Canon nanoimprint and laser-plasma alternatives are not substitutes for logic.`,china:`- **No access:** China has no ASML EUV tools.
- **Prototype:** Reuters (Dec 2025) reported a government-led, Huawei-coordinated prototype in Shenzhen. It uses reverse-engineered and salvaged ASML components and produces EUV light, but no chips yet. The target is chips by 2028.
- **Light source:** in Oct 2026 Shanghai start-up Langdao Silex showed a prototype EUV light source.
- **Unconfirmed:** earlier claims of Huawei EUV trial production in 2025 were never confirmed.
- **Workaround:** without EUV, SMIC relies on SAQP with ArFi, at the cost of lower yield and higher cost.`,controls:`- **Exports:** EUV exports to China have been blocked since 2019 (Dutch licensing; Wassenaar-listed).
- **Technology:** EUV-related technology and parts are controlled, and US-origin content (Cymer source) brings US jurisdiction.`}});

N({id:'euvsource',parent:'euv',title:'Laser-produced tin plasma',short:'Tin droplets, a pre-pulse, a main pulse from a 20+ kW CO₂ laser, and a 30-eV plasma.',tags:'LPP tin droplet CO2 laser conversion efficiency prepulse',
fig:()=>S.fig(S.svg('0 0 640 230',`
${[0,1,2,3].map(i=>{const x=80+i*150;return S.t(x,30,['Droplet','Pre-pulse','Pancake','Main pulse → plasma'][i],'b')+(i===0?`<circle cx="${x}" cy="110" r="10" fill="var(--cu)"/>`:i===1?`<circle cx="${x}" cy="110" r="10" fill="var(--cu)"/>`+S.p(`M${x-70} 110h50`,'cus')+S.t(x-45,96,'1 µm laser','s'):i===2?`<ellipse cx="${x}" cy="110" rx="8" ry="40" fill="var(--cu)" opacity=".75"/>`:`<circle cx="${x}" cy="110" r="38" fill="var(--uv)" opacity=".35"/><circle cx="${x}" cy="110" r="18" fill="var(--uv)" opacity=".6"/>`+S.p(`M${x-90} 110h45`,'cus')+S.t(x-70,96,'CO₂ 10.6 µm','s'))+S.t(x,180,['~27 µm Sn, 50 kHz','~ns, few mJ','expands to ~300–500 µm','~30–50 eV, Sn⁸⁺–Sn¹⁴⁺'][i],'s')}).join('')}`),'The double-pulse scheme: the pre-pulse shapes the target so the CO₂ main pulse couples into a low-density, optically thin plasma.'),
levels:{
simple:`A generator fires a stream of tin droplets, each about a third of the width of a human hair, at about 50,000 per second. A small laser pulse hits each one and flattens it like a pancake. Microseconds later a huge infrared laser, about 20 to 40 kilowatts of average power, vaporizes the pancake into a plasma hotter than the sun's surface. Highly charged tin ions in that plasma glow brightly right at 13.5 nm. A curved mirror catches the light and focuses it into the scanner, while hydrogen gas sweeps away the tin debris.`,
grad:`### Why tin
Sn ions in charge states 8+ to 14+ have 4p⁶4d^m → 4p⁵4d^{m+1} and 4d→4f transitions. Configuration interaction collapses them into an **unresolved transition array (UTA)** that overlaps near 13.5 nm across many charge states. A broad range of plasma temperatures therefore emits in-band. That robustness beat xenon and lithium.

### Conversion efficiency
Conversion efficiency (CE) is the in-band EUV energy (2% bandwidth, into 2π sr) per unit laser energy. It is ~5–6% in production. The 10.6 µm CO₂ wavelength matters. Its critical density, $n_c = ε_0 m_e ω^2/e^2 ≈ 10^{19} cm^{-3}$, is ~100× lower than for 1 µm lasers. Energy is therefore absorbed in lower-density plasma that is optically thinner to its own EUV emission, so less is reabsorbed. The pre-pulse expands the droplet so the main pulse meets a target of matched density and size.

### Power scaling
Source power at intermediate focus went from ~10 W (2010) to 250 W (NXE:3400C) and to ~500 W-class demonstrations by 2024–25, with roadmaps to ~600–800 W. Each step required:
- higher CO₂ power (Trumpf MOPA, ~30–40 kW),
- droplet frequency and stability control (~µm, ~ns timing),
- dose control at the pulse level,
- collector protection.

### Collector and debris
The collector is a ~650 mm Mo/Si ellipsoidal mirror a few tens of cm from the plasma. Tin deposition, ion sputtering, and blistering degrade it. Flowing H₂ at ~100 Pa slows fast ions, and H radicals convert Sn deposits into volatile SnH₄. Collector lifetimes reached many months by the 3600/3800 generation.`,
deep:`### Plasma conditions and opacity
Optimal emission occurs at electron temperature ~30–50 eV and ion density ~10^18–10^19 cm⁻³. The plasma's in-band optical depth must stay ≲1 or emission saturates and reabsorption rises. Radiation-hydrodynamics codes (with detailed atomic kinetics: collisional-radiative models with thousands of levels per charge state) optimize pre-pulse timing and energy. The emission spectrum's peak position and width depend on the charge-state distribution, which depends on the temperature history.

### Energy balance
Of ~30 kW of laser power, only ~5% becomes in-band EUV into 2π, ~1.5 kW. The collector catches ~a third to half at ~50–60% average reflectance, leaving ~500 W at intermediate focus. The rest goes into kinetic energy of ions, out-of-band radiation (DUV/IR, which must be filtered or suppressed by spectral-purity gratings), and heat. Total wall-plug power per EUV tool is ~1 MW or more, a nontrivial share of a fab's power budget.

### Alternatives under study
- **Discharge-produced plasma (DPP/LDP):** simpler and cheaper, but lower brightness and debris problems.
- **Free-electron lasers:** kW-class, tunable, could serve many scanners.
- **Shorter wavelengths (~6.x nm, "beyond EUV")** with La/B multilayers: low reflectance.
- **Solid-state drivers** replacing CO₂ for better efficiency.

None has displaced LPP.`},
policy:{who:`Cymer (ASML, San Diego) builds EUV sources. Trumpf (Germany) builds the CO₂ drive-laser amplifiers. Gigaphoton built EUV source prototypes but did not commercialize for ASML.`,choke:`Source know-how is held by Cymer and Trumpf. It is US and German jurisdiction inside a Dutch tool.`,china:`- **Research:** Chinese groups have published LPP and LDP (laser-assisted discharge plasma) source work.
- **Prototypes:** the Shenzhen prototype reported by Reuters in Dec 2025 generates EUV light, and Langdao Silex unveiled a standalone EUV light-source prototype in Oct 2026.
- **Missing evidence:** no public data on production-level source power (hundreds of W) or availability.`,controls:`EUV sources and CO₂ drive lasers for EUV are controlled under Wassenaar (3B001 related items, 6A005 lasers).`}});

N({id:'euvoptics',parent:'euv',title:'Multilayer EUV mirrors',short:'Bragg reflectors with picometre figure accuracy: the most precise optics ever made.',tags:'Mo/Si multilayer Zeiss mirrors figure error',
levels:{
simple:`EUV mirrors work like the shimmer on a soap bubble or a butterfly's wing. Many thin layers each reflect a little light, and when the layer spacing is just right, all those small reflections add up. About 40 pairs of molybdenum and silicon layers, each around 7 nm thick, reflect roughly 70% of 13.5 nm light.

The mirrors must also be shaped almost perfectly. Scaled up to the size of Germany, the biggest bump on a high-NA EUV mirror would be about a tenth of a millimetre.`,
grad:`### Multilayer Bragg reflection
A single Mo/Si interface reflects only ~0.1% at normal incidence. Stacking $N$ bilayers of period $d$ with in-phase reflections gives

$$ 2d\cosθ ≈ mλ ⇒ d ≈ 6.9 nm (θ≈0) $$

Peak R is ~67–70%. Reflectance is limited by absorption (Mo's imaginary index) and by interdiffusion, which forms MoSi₂ interlayers ~1 nm thick. Bandwidth is ~0.5 nm FWHM. Mirrors for different angles of incidence use graded-period ("laterally graded") coatings to keep the Bragg condition across the aperture.

### Figure and finish
Imaging requires wavefront error ≲ λ/14 RMS for diffraction-limited performance (Maréchal criterion), i.e. ≲1 nm for the whole system. Spread across six mirrors, each surface must be accurate to ~50–100 pm RMS figure. Mid-spatial-frequency roughness causes **flare** (scattered light that adds background), which needs ~0.1–0.2 nm RMS roughness. Zeiss uses ion-beam figuring and interferometric metrology.

### High-NA scale-up
EXE mirrors are much larger, with the last mirror ~1 m diameter. They needed new manufacturing facilities and metrology. That is part of why high-NA took ~a decade and costs roughly 2× low-NA.`,
deep:`### Flare from roughness
Total integrated scatter for roughness σ at wavelength λ and angle θ:

$$ TIS ≈ (4πσ\cosθ/λ)^2 $$ At λ=13.5 nm and σ=0.1 nm, ~1% per mirror.

That compounds across mirrors into a few-percent flare. It reduces image contrast for dark-field features and depends on pattern density (long-range flare), so OPC must model it.

### Thermal loading
Mirrors absorb ~30% of incident in-band power plus out-of-band radiation, so the first illuminator mirrors take tens of watts. Thermal deformation would be fatal. Substrates are ULE or Zerodur-like glass-ceramics with near-zero CTE at the operating temperature. Some mirrors are actively cooled and deformable to correct heating-induced aberrations.

### Coating frontier
- **Interfaces:** B₄C or C diffusion barriers sharpen interfaces and push R toward ~70%.
- **Alternative pairs:** Ru/Si or Mo/Be (Be is toxic) for specific bandwidths.
- **Beyond EUV at ~6.7 nm:** La/B multilayers have theoretical R ~80% but practical ~40–60%, because the interfaces are rough.`},
policy:{who:`Zeiss SMT (Oberkochen, Germany) makes all ASML EUV optics. ASML owns 24.9% of Carl Zeiss SMT.`,choke:`Single supplier and single site.`,china:`Research-level multilayer coating at CIOMP and the Shanghai Institute of Optics and Fine Mechanics (SIOM). There is no projection-grade EUV optic production.`,controls:`Controlled as EUV lithography components under Wassenaar and German export rules.`}});

N({id:'highna',parent:'euv',title:'High-NA EUV',short:'NA 0.55, anamorphic optics, half-size fields, ~8 nm resolution, ~$380M per tool.',tags:'high-NA EXE:5000 EXE:5200 anamorphic stitching',
levels:{
simple:`High-NA EUV is the next generation. It uses bigger mirrors that catch light at wider angles, so it can print features about 40% smaller in a single exposure. The catch is cost and complexity: each machine costs around $380 million. To fit the geometry, it also shrinks patterns more in one direction than the other, so each exposure covers only half the area. The largest chips must then be printed in two halves that join perfectly.`,
grad:`### Specs
EXE:5000 (R&D, 2024) and EXE:5200 (production-class, 2025–26):
- NA 0.55.
- Anamorphic demagnification: 4× in x, 8× in y.
- Field 26 × 16.5 mm.
- Resolution ~8 nm half-pitch.
- ~175–220 wafers/hour targets.

### Why anamorphic
Raising NA widens the cone of rays at the mask. Keeping 4× in both directions at 6° chief-ray angle would make incident and reflected cones overlap. Mask shadowing would also become severe. Increasing demagnification to 8× in the scan direction halves the angles at the mask. That keeps 6-inch masks but halves the field.

### Adoption
- **Intel** was first: R&D in Oregon in 2024, with plans to use it for Intel 14A.
- **TSMC** stated it does not need high-NA for A16 or A14. It prefers low-NA multipatterning on cost and may adopt high-NA later.
- **Samsung and SK hynix** have taken tools for R&D.

The economics hinge on whether one high-NA exposure is cheaper than two low-NA exposures (cost, overlay, cycle time). Debate continues.

### Challenges
- DOF ~40–60 nm, which means thinner resists. That worsens stochastics and etch budgets.
- Mask 3D effects.
- Stitching for big dies (AI accelerators near reticle size).
- Pellicle-less operation risk.
- Polarization effects at large angles.`,
deep:`### Stitching physics and design
Two half-fields must meet with overlay-like accuracy at the stitch line, ~1 nm. The design must either avoid critical features at the stitch boundary or accept stitch-specific rules. Wires crossing the stitch are allowed at relaxed pitch. For an 800 mm² GPU the stitch is unavoidable unless the design is partitioned into chiplets ≤ ~400 mm², a nontrivial architectural nudge.

### Throughput math
Half-field means twice as many fields per wafer. Throughput is preserved only by faster stages: ~2× reticle-stage acceleration, ~32 g on the reticle stage reported for EXE. Source power is also needed, since a thinner resist needs dose to maintain stochastic margins.

### Hyper-NA
ASML has studied NA ~0.75 for the late 2030s. The polarization problem gets worse: at 13.5 nm there is no practical polarizer, and TM contrast collapses. Mirror sizes grow further. Whether hyper-NA happens depends on DTCO (CFET, 3D) delivering density without it.`},
policy:{who:`ASML/Zeiss supply the tools. Intel, TSMC, Samsung, SK hynix, Micron, and imec (joint lab in Veldhoven) are customers or R&D users.`,choke:`Same as EUV, plus the dedicated Zeiss high-NA optics factory.`,china:`Not applicable for the foreseeable future.`,controls:`Covered by EUV controls (no exports to China).`}});

N({id:'stochastics',parent:'euv',title:'Stochastics & shot noise',short:'When a contact hole receives only a few thousand photons, randomness itself becomes a defect mechanism.',tags:'shot noise LER LWR missing contacts microbridges stochastic defects',
levels:{
simple:`Light comes in packets called photons. With EUV, each photon carries a lot of energy, so a given dose contains relatively few of them. A tiny contact hole might receive only a few thousand photons, and the number varies randomly from hole to hole, like raindrops on paving stones. Occasionally a hole gets too few, doesn't open, and the chip dies. The chemistry of the resist adds its own randomness. The fixes, more dose or better resist, cost speed or money, and that trade-off is one of the central battles of EUV.`,
grad:`### Counting photons
Photons absorbed in a feature of area $A$ at dose $D$, with resist absorption fraction $α_{abs}$:

$$ N = α_{abs} D A/(hc/λ) $$

For a 20×20 nm contact at 40 mJ/cm² and ~20% absorption, $N$ ≈ 1,000–2,000 at EUV. Poisson noise gives $σ_N/N = 1/\sqrt N$ ≈ 2–3% per feature. Across ~10^10–10^11 features per wafer, the far tail, not σ, determines yield.

### Three noise sources
1. **Photon shot noise:** Poisson.
2. **Chemical noise:** discrete numbers of photoacid generators, acids, quenchers, and protecting groups; acid diffusion randomness.
3. **Material inhomogeneity:** polymer chain size, aggregates, development noise.

### Manifestations
- **LER/LWR:** line-edge and line-width roughness, ~1–2 nm 3σ.
- **Local CD uniformity (LCDU)** of contacts.
- **Stochastic defects:** missing or merged contacts, microbridges, line breaks, at rates of 10⁻⁹–10⁻¹² per feature. These "cliffs" bound the usable process window.

### Levers
- Higher dose, which costs throughput.
- Higher-absorbing resists: metal-oxide resists (MOR) with Sn/Hf/Zr absorb ~3–4× more EUV than carbon-based CARs.
- Optimizing NILS through OPC/SMO.
- Defect-aware etch and fill.`,
deep:`### Failure probability of a contact
Model the absorbed photon count as Poisson with mean $\bar N$. A contact fails to clear if the count falls below a threshold $N_{th} = f\bar N$:

$$ P_{fail} = Σ_{k<f\bar N} e^{−\bar N}\bar N^k/k! ≈ ½ erfc((1−f)\sqrt{\bar N}/\sqrt2) $$

The tail is Gaussian in $(1−f)\sqrt{\bar N}$, so failure rates fall *super-exponentially* with dose. Halving the dose can move $P_{fail}$ by many orders of magnitude. Real resists add acid-count statistics (a compound Poisson process), which fattens the tail.

### Secondary electrons
An absorbed EUV photon (~92 eV) produces a photoelectron. Its cascade generates several secondary electrons with ~few-nm ranges, and they activate PAGs. That blur sets a floor on resolution (~3–5 nm) and couples photon noise to chemical noise. Monte Carlo resist simulators (PROLITH, PROLITH-Stochastic, Hyperlith) model it event by event.

### The RLS trade-off
Resolution, line-edge roughness, and sensitivity (dose) trade off. An empirical "Z-factor" describes it:

$$ Z = R^3·LER^2·D $$

At a fixed resist platform, improving one degrades another. MORs and new development processes (dry resist, Lam's Aether; area-selective treatments) are attempts to move the curve rather than slide along it.`},
widget:(h)=>{const w=S.wid(h,'Photon shot noise in a contact hole','Mean absorbed photons in a square contact; a hole fails if it gets fewer than the threshold fraction of the mean. Compare EUV (92 eV photons) with ArF (6.4 eV).');const o=S.out(w);let v;
 const erfc=x=>{const t=1/(1+0.5*Math.abs(x));const y=t*Math.exp(-x*x-1.26551223+t*(1.00002368+t*(0.37409196+t*(0.09678418+t*(-0.18628806+t*(0.27886807+t*(-1.13520398+t*(1.48851587+t*(-0.82215223+t*0.17087277)))))))));return x>=0?y:2-y};
 const Nbar=(D,s,E)=>0.2*D*1e-3*(s*1e-7)**2/(E*1.602e-19);
 const d=S.plot(w,{id:'sn',x:[10,100],y:[1e-16,1],logy:1,xl:'Dose (mJ/cm²)',yl:'Failure probability per contact',legend:1,series:()=>[{pts:S.fn(D=>0.5*erfc((1-v.f)*Math.sqrt(Nbar(D,v.s,92))/Math.SQRT2),10,100),label:'EUV 13.5 nm'},{pts:S.fn(D=>0.5*erfc((1-v.f)*Math.sqrt(Nbar(D,v.s,6.42))/Math.SQRT2),10,100),label:'ArF 193 nm',dash:1}],marks:()=>[{y:1e-11,label:'~1 fail per wafer-layer of 10¹¹ contacts'}]});
 v=S.ctl(w,[{k:'s',label:'Contact size',min:12,max:40,step:1,value:20,unit:'nm'},{k:'f',label:'Clearing threshold (fraction of mean)',min:0.6,max:0.95,step:0.01,value:0.8},{k:'D',label:'Your dose',min:10,max:100,step:1,value:40,unit:'mJ/cm²'}],x=>{v=x;const N=Nbar(x.D,x.s,92);o.innerHTML=`${N.toFixed(0)} photons <small>absorbed per contact at ${x.D} mJ/cm² (EUV) · σ = ${(100/Math.sqrt(N)).toFixed(1)}% · P(fail) ≈ ${S.fmt(0.5*erfc((1-x.f)*Math.sqrt(N)/Math.SQRT2))}</small>`;d()})},
policy:{who:`- **Resists:** JSR/Inpria (metal-oxide resists), TOK, Shin-Etsu.
- **Dry resist:** Lam (Aether).
- **Simulation:** KLA PROLITH, Synopsys S-Litho.`,choke:`Metal-oxide EUV resists: Inpria (acquired by JSR in 2021) is the main source.`,china:`Not directly relevant without EUV. Chinese resist makers focus on ArF/KrF.`,controls:`Photoresist itself is not on Japan's control lists. Japan licenses EUV-related equipment such as resist coater/developers and mask test tools.`}});

N({id:'resist',parent:'litho',title:'Photoresist chemistry',short:'Chemically amplified polymers that turn a faint optical image into a sharp solubility switch.',tags:'photoresist CAR chemically amplified PAG Dill PEB development MOR',
fig:()=>S.fig(S.svg('0 0 640 200',`
${S.box(20,70,120,60,'Photon','res','hν absorbed')}${S.a(140,100,170,100)}${S.box(170,70,120,60,'PAG → H⁺','pan','photoacid')}${S.a(290,100,320,100)}
${S.box(320,70,140,60,'PEB ~100 °C','pd','acid diffuses ~5–10 nm')}${S.a(460,100,490,100)}${S.box(490,70,130,60,'Deprotection','nd','×10²–10³ per acid')}
${S.t(320,40,'Chemical amplification: one photon → one acid → hundreds of catalytic reactions','s')}${S.t(320,170,'Protected polymer (insoluble) → deprotected carboxylic acid (soluble in TMAH)','s')}`),'Positive-tone chemically amplified resist.'),
levels:{
simple:`Photoresist is the light-sensitive coating that turns a pattern of light into a physical stencil. Modern resists are "chemically amplified". Each absorbed photon releases one molecule of acid. When the wafer is gently baked, that acid wanders a few nanometres and snips hundreds of protective groups off the plastic around it, making it dissolvable. Wash with developer, and the exposed areas vanish. The amplification makes resists sensitive enough for fast production, but the wandering acid also blurs the edges a little.`,
grad:`### Chemically amplified resists (CARs)
Introduced at IBM (Ito, Willson, Fréchet, ~1982) for KrF. A CAR is formulated from:
- a polymer with acid-labile protecting groups (t-butyl esters, acetals),
- a photoacid generator (PAG: onium salts such as triphenylsulfonium triflate),
- a base quencher (to sharpen the acid profile and neutralize stray acid),
- solvent.

During post-exposure bake (PEB) the acid catalyzes deprotection with a catalytic chain length of ~10²–10³. That changes polarity from hydrophobic to hydrophilic (carboxylic acid), and the resist dissolves in 0.26 N TMAH.

### Tone and process
- **Positive-tone development (PTD):** exposed regions dissolve.
- **Negative-tone development (NTD):** an organic solvent dissolves the *unexposed* resist. NTD prints dark-field trenches and contacts with a better aerial image (bright-field imaging) and is used widely at ArFi.

### Platform by wavelength
- **KrF:** polyhydroxystyrene.
- **ArF:** acrylate/methacrylate polymers, because aromatics absorb at 193 nm. They have poorer etch resistance, hence multilayer hardmasks.
- **EUV:** CARs and metal-oxide resists (MORs: Sn-oxo clusters, Hf/Zr-based). MORs are negative tone and much more absorbing.

### Stack
A typical stack runs top to bottom:
1. Resist (~30–60 nm)
2. Spin-on glass or SiARC
3. Spin-on carbon (organic underlayer)
4. Hardmask (SiN/TiN/a-C)

Each layer transfers the pattern to the next with high selectivity, because thin resist alone can't survive the main etch.`,
deep:`### Exposure kinetics (Dill model)
PAG concentration $[P]$ decays exponentially with exposure dose $E$:

$$ ∂[P]/∂t = −C I [P] ⇒ [H^+]_0 = [P]_0(1 − e^{−CE}) $$

### Reaction–diffusion during PEB
The deprotected fraction $m$ evolves as

$$ ∂m/∂t = −k_{amp}[H]m ,  ∂[H]/∂t = D_H∇^2[H] − k_q[H][Q] $$ $D_H$ is the acid diffusivity and $k_q$ the quench rate.

The effective blur length is $\sqrt{2D_Ht_{PEB}}$, typically ~5–10 nm. It smooths shot noise, which is good, but reduces image contrast, which is bad. That is a resolution floor and part of the RLS trade-off. Quenchers sharpen the latent image by neutralizing low-acid regions, a nonlinear "thresholding".

### Development
Dissolution rate vs deprotection follows the Mack model:

$$ r = r_{max}(a+1)(1−m)^n/(a+(1−m)^n) + r_{min} $$

The development contrast $n$ sets how sharply the latent image becomes an edge. Percolation theory describes dissolution as a connectivity transition in the deprotected network. It explains why roughness has a correlation length tied to polymer size.

### Metal-oxide resists
Sn-oxo cages with organic ligands absorb strongly because of Sn's high EUV cross-section. Exposure cleaves Sn–C bonds and forms Sn–O–Sn networks, which make the material insoluble (negative tone). There is no chemical amplification, so less acid-diffusion blur. Absorption is ~4× that of CARs, so more photons per volume and less shot noise at equal dose. The challenges are metal contamination control and etch-transfer compatibility.`},
policy:{who:`JSR (taken private by the state-backed Japan Investment Corporation in 2024), TOK, Shin-Etsu, Sumitomo Chemical, Fujifilm, Merck/EMD (some), DuPont (KrF/ArF in the US). Japanese firms hold the large majority of ArF and EUV resist (about 90% of EUV).`,choke:`ArF immersion and EUV resists are overwhelmingly Japanese-supplied, and qualification lock-in is strong.`,china:`Domestic ArF resist (Red Avenue/Beijing Kempur, Nata Opto, Xuzhou B&C, SINEVA) is in qualification and early volume. KrF and i-line are more localized. Resist raw materials (PAGs, monomers) are partly imported.`,controls:`- **Japan:** photoresist is not on its control lists (its Nov 2025 amendment added no resist item), though EUV-related equipment is licensed.
- **History:** the 2019 Japan–Korea dispute showed resist can be used as a lever.`,
match:`ArF resist is only about 1–5% localized in China and is Japanese-supplied. Japan has not added it to its export controls. High-end resist is reported to keep only 6–12 months, so any buffer is short.`}});

N({id:'multipat',parent:'litho',title:'Multipatterning',short:'Printing pitches below the tool limit by splitting or self-aligning: LELE, SADP, SAQP.',tags:'SADP SAQP LELE double patterning spacer pitch splitting SMIC 7nm',
fig:()=>S.fig(S.svg('0 0 680 300',`
${['1. Mandrel (litho + etch)','2. Conformal spacer (ALD)','3. Spacer etch, mandrel pull','4. Pattern transfer: pitch halved'].map((t,i)=>{const y=20+i*70;let s=S.t(10,y+14,t,'s','start')+S.r(220,y+40,440,10,'si');
if(i===0)[0,1,2].forEach(k=>s+=S.r(250+k*140,y+10,50,30,'res'));
if(i===1)[0,1,2].forEach(k=>s+=S.r(240+k*140,y+4,70,36,'ox',4)+S.r(250+k*140,y+10,50,30,'res'));
if(i===2)[0,1,2].forEach(k=>s+=S.r(240+k*140,y+10,10,30,'ox')+S.r(300+k*140,y+10,10,30,'ox'));
if(i===3)[0,1,2].forEach(k=>s+=S.r(240+k*140,y+26,10,14,'si')+S.r(300+k*140,y+26,10,14,'si'));return s}).join('')}`),'Self-aligned double patterning (SADP). Repeating it (SAQP) quarters the pitch: how ArFi reaches ~20 nm metal and fin pitches.'),
levels:{
simple:`When the features you need are closer together than your scanner can print, you cheat. One way is to print every other line, then print the ones in between in a second pass (litho-etch-litho-etch). A cleverer way is to print wide lines, coat their sides with a thin film, remove the original lines, and keep just the side coatings. That doubles the number of lines, perfectly spaced. Do it twice and you quadruple them.

China's most advanced chips are made this way, without EUV, at the cost of many extra steps and lower yields.`,
grad:`### Approaches
- **LELE (litho-etch-litho-etch):** split the layout into two "colours" printed separately. Pitch halves, but the two exposures' overlay error goes directly into CD and spacing. LE³ (triple) and beyond are possible but costly.
- **SADP (self-aligned double patterning):**
  1. Print mandrels.
  2. Deposit a conformal spacer (ALD SiO₂/SiN).
  3. Etch it back anisotropically.
  4. Remove the mandrels.

  Spacer thickness, not lithography, sets the final CD, with excellent uniformity. Patterns are restricted to gratings, so a separate **cut/block** exposure removes unwanted segments.
- **SAQP:** repeat SADP once more for ¼ pitch. ArFi at an 80 nm mandrel pitch gives a ~20 nm final pitch. Intel 10 nm fins and SMIC N+2 metal and fins use it.

### Costs
Each extra pass adds deposition, etch, clean, and metrology steps (~10–20 steps per patterning stage). Cut layers need tight overlay to the grating, and yield risk compounds. Design rules become 1D, so layouts are unidirectional with gridded "cut" patterns. That is a DTCO constraint.

### EUV vs DUV multipatterning
One EUV exposure replaces SAQP + 2–3 cuts on a critical layer, removing ~3–4 masks and ~20+ steps. TSMC N7+ and N5 adopted EUV for exactly this reason. At N2 and below, EUV itself is double-patterned (EUV SALELE or SADP) for the tightest metals.`,
deep:`### Error budgets: pitch walk and edge placement
In SAQP, final lines come from different spacers and mandrels. CD errors in mandrel and spacer produce **pitch walk**: alternating spaces differ. The space sequence is set by mandrel CD $m$, spacer width $s$, and core-to-core pitch $P$, for example $s_1 = m$, $s_2 = P/2 − m − 2s$ in SADP. A 1 nm mandrel CD error shifts alternating spaces in opposite directions, and SAQP compounds it across two stages.

**Edge placement error (EPE)** is the right composite metric:

$$ EPE ≈ \sqrt{OVL^2 + (CDU/2)^2 + (LCDU/2)^2 + PW^2 + ...} $$

EPE must stay below roughly a quarter of the pitch. At ~20 nm pitch that is ~5 nm total, with overlay of multiple cut and block layers taking most of it. That is why SMIC's 7/5 nm-class processes are so sensitive to scanner overlay. See [[scanner|scanner]].

### Self-aligned everything
Modern integration minimizes litho-to-litho overlay dependence:
- self-aligned vias (the via is confined by fully self-aligned dielectric caps),
- self-aligned contacts,
- self-aligned gate cuts,
- area-selective deposition (ALD that grows only on one material).

These make the *etch and deposition* steps carry the alignment, moving the burden from optics to chemistry.`},
widget:(h)=>{const w=S.wid(h,'Masks per critical layer: DUV vs EUV','Rough count of exposures to print a 1D metal layer at a given pitch, with ArF immersion (~76 nm single-exposure pitch) vs low-NA EUV (~32 nm, then EUV double patterning).');const o=S.out(w);
 S.ctl(w,[{k:'p',label:'Target pitch',min:16,max:80,step:1,value:28,unit:'nm'}],v=>{const p=v.p;const duv=p>=76?'1 (single)':p>=40?'2 (SADP + cut ≈ 2–3 masks)':p>=20?'3–4 (SAQP + 2–3 cuts)':'impractical';const euv=p>=32?'1 (single)':p>=18?'2 (EUV double patterning)':'high-NA or EUV SAQP';o.innerHTML=`<small>ArFi:</small> ${duv} <small>· EUV:</small> ${euv}`})},
policy:{who:`Process know-how is in foundries. Deposition and etch for spacers come from Applied, Lam, TEL, and ASM.`,choke:`Overlay-capable scanners (NXT:2000i+) and high-selectivity ALD/etch.`,china:`- **SMIC N+2** (7 nm class) uses SAQP on ArFi for fins and tight metal.
- **N+3** (5 nm class) pushes to more patterning passes.
- Yields are reportedly well below TSMC's at comparable nodes, and costs per wafer are higher.
- **Huawei Kirin and Ascend** are made this way.`,controls:`- **Netherlands (2023–24):** the controls specifically targeted immersion scanners capable of tight overlay (NXT:2000i and above), the enablers of multipatterning at 7/5 nm.
- **US:** US-person and SME controls cover the deposition and etch tools used.`}});
