// Sand to Server: lithography and mask expansion nodes
// ---------- Imaging fundamentals ----------
N({id:'rayleigh-k1', parent:'optics', ord:10, title:'Rayleigh criterion and k1', short:'Resolution = k1 x wavelength / NA. Every lithography roadmap is a fight to shrink one of these three numbers.', tags:'rayleigh k1 resolution numerical aperture wavelength diffraction limit half pitch',
levels:{
simple:`A lens cannot draw lines finer than the light allows. Light spreads out when it squeezes through tiny openings, so a pattern's sharp edges blur. Two lines closer together than roughly the wavelength of the light divided by the lens opening melt into one blob.

That gives chipmakers three knobs: use light with a shorter wavelength, use a lens that gathers light from a wider angle (bigger numerical aperture, NA), or use clever tricks that make the blur easier to live with (the factor k1). Each generation of lithography tools has turned one of those knobs, and each is brutally expensive.`,
grad:`### The scaling law
$$\\mathrm{HP} = k_1\\,\\frac{\\lambda}{\\mathrm{NA}}$$ half-pitch (smallest printable dense line or space)

- $\\lambda$: exposure wavelength (248, 193, 13.5 nm).
- $\\mathrm{NA} = n\\sin\\theta$: the sine of the largest collected diffraction angle times the image-side refractive index.
- $k_1$: a process factor that bundles illumination, resist, mask type and computational correction.

### The hard floor
For a single exposure of a dense line-space grating, at least the $\\pm1$ diffraction orders must enter the lens, which forces $k_1 \\ge 0.25$. The minimum pitch is therefore $\\lambda/(2\\,\\mathrm{NA})$. Practical production runs at $k_1\\approx0.28$-$0.40$.

### Where the industry sits
| Platform | $\\lambda$ | NA | Min HP at $k_1=0.25$ | Typical production pitch |
|---|---|---|---|---|
| KrF | 248 nm | 0.93 | ~67 nm | ~200 nm |
| ArF dry | 193 nm | 0.93 | ~52 nm | ~100 nm |
| ArF immersion | 193 nm | 1.35 | ~36 nm | ~76-80 nm |
| EUV | 13.5 nm | 0.33 | ~10 nm | ~26-30 nm |
| High-NA EUV | 13.5 nm | 0.55 | ~6 nm | ~16-20 nm |

### How k1 gets pushed down
Off-axis illumination ([[illumination-shapes]]), assist features ([[sraf-assist-features]]), phase-shift masks, source-mask optimization ([[source-mask-opt]]), and finally splitting layers across multiple exposures ([[lele-litho-etch]], [[saqp-spacer]]). The cost is shrinking depth of focus ([[depth-of-focus]]) and rising mask error enhancement ([[mask-error-enhancement]]).`,
deep:`### Derivation sketch
A periodic mask of pitch $p$ diffracts light at angles $\\sin\\theta_m = m\\lambda/(n p)$. Partially coherent imaging passes order $m$ only if $|n\\sin\\theta_m|\\le \\mathrm{NA}$. With coherent on-axis illumination the first order needs $\\lambda/p \\le \\mathrm{NA}$, i.e. $p_{min}=\\lambda/\\mathrm{NA}$. Tilting the illumination so the zeroth and first orders sit symmetrically at $\\pm\\mathrm{NA}$ halves that limit:
$$p_{min}=\\frac{\\lambda}{2\\,\\mathrm{NA}}\\quad\\Rightarrow\\quad \\mathrm{HP}_{min}=\\frac{\\lambda}{4\\,\\mathrm{NA}}\\;(k_1=0.25)$$
Two-beam interference then gives a sinusoid with normalized image log-slope (NILS) about $\\pi$ at best, minus losses from finite resist blur, flare and aberration. Resist contrast must turn that low-contrast aerial image into a vertical edge.

### Why k1 below 0.25 needs more than one exposure
No single-exposure optical trick breaks the two-beam limit: the information about a grating of smaller pitch simply never enters the pupil. Pitch-splitting (LELE), spacer multiplication (SAQP) or nonlinear resist/process steps recover resolution by making the pattern a product of several sub-resolution operations rather than one image.

### Scaling consequences
$\\mathrm{DOF}\\propto k_2\\lambda/\\mathrm{NA}^2$ falls quadratically with NA, so going from NA 0.33 to 0.55 cuts focus latitude by about 2.8x (to roughly 1/3 of the 0.33 value) and forces thinner resist, tighter wafer flatness and better leveling ([[level-sensing-focus]]). Shorter $\\lambda$ trades resolution for photon scarcity ([[photon-shot-noise]]).

### Frontier
Hyper-NA (0.75) is studied for the 2030s ([[hyper-na]]); at that point polarization and mask 3D effects dominate the error budget ([[polarization-litho]], [[mask-3d-effects]]). Open question: whether the $\\lambda/\\mathrm{NA}$ route stays cheaper than multiple patterning with EUV at 0.33 NA.

### Effective k1 in a real flow
The quoted $k_1$ is an effective number, $k_{1}=\\mathrm{HP}\\cdot\\mathrm{NA}/\\lambda$, computed from the printed half-pitch, not a design input. Equivalent statements: $k_1\\ge0.25$ for one exposure of a periodic grating, $k_1\\ge0.5$ is easy (conventional illumination), and the 0.28-0.35 range requires off-axis illumination, phase-shift or assist features, and heavy OPC. Because process window shrinks roughly as $(k_1-0.25)$ in exposure latitude, the last 0.05 of $k_1$ costs more in yield than the first 0.2. 2D patterns (line ends, contacts) are worse than gratings: their effective $k_1$ floor is higher (~0.35-0.4), which is why contact and via layers moved to multiple patterning or EUV first.`}
});

N({id:'depth-of-focus', parent:'rayleigh-k1', ord:0, title:'Depth of focus', short:'The vertical window in which the wafer image stays in spec. It shrinks as 1/NA^2 and now sits near 100 nm or less.', tags:'depth of focus dof process window exposure latitude focus budget',
levels:{
simple:`Think of a slide projector: move the screen a little and the picture turns blurry. A scanner has the same problem, but the "screen" is a wafer, and the picture has to stay sharp to within about a hundred nanometres, roughly a thousand times thinner than a hair.

Finer patterns need a bigger lens opening, and a bigger opening makes the in-focus zone thinner. The wafer must be flat, the resist film thin, and the stage must track the surface continuously, or parts of the chip simply will not print.`,
grad:`### Definition
$$\\mathrm{DOF}= k_2\\,\\frac{\\lambda}{\\mathrm{NA}^2}$$ (paraxial; the exact form uses $n(1-\\cos\\theta)$)

Usable DOF is measured as the focus range over which CD stays within tolerance (e.g. $\\pm10\\%$) at a given exposure-latitude budget. It is the overlap of Bossung curves, so it depends on dose and feature type.

### Typical values
- ArF immersion NA 1.35: roughly 100-150 nm for contact and line layers, less for tight pitch.
- EUV 0.33 NA: ~80-120 nm.
- High-NA EUV 0.55 NA: ~45 nm or lower, so resist thickness drops to ~20-30 nm.

### Where the budget goes
Total focus budget must cover scanner leveling error, wafer topography after CMP, lens field curvature and astigmatism, thermal drift, mask flatness and the resist thickness itself. Chuck flatness, wafer-edge roll-off and local wafer warpage from film stress are first-order contributors.

### Mitigations
- Level sensors with per-field height maps ([[level-sensing-focus]]).
- Tight CMP planarity ([[cmp]]).
- Thinner resist; metal-oxide and dry-deposited resists ([[metal-oxide-resist]]).
- Illumination that balances orders so the focus dependence flattens (low-sigma dipole) ([[illumination-shapes]]).
- Assist features that make isolated lines behave like dense ones ([[sraf-assist-features]]).

### Rule of thumb
Treat DOF as a budget: for ArF immersion the sum of leveling error, chuck/wafer flatness, topography and lens field curvature is typically allotted ~40-60 nm of a ~100 nm total, leaving the rest as process margin. Resist thickness is chosen so the whole film sits inside DOF, which is one reason EUV films are 20-40 nm thick compared with 80-100 nm for ArF.`,
deep:`### Aberration view
Defocus $z$ adds a pupil phase $W(\\rho)=\\tfrac{n z}{\\lambda}\\left(1-\\sqrt{1-\\rho^2\\mathrm{NA}^2/n^2}\\right)\\cdot 2\\pi$, ≈ $\\pi z\\,\\mathrm{NA}^2\\rho^2/(n\\lambda)$ for small angles. Allowing a quarter-wave ($\\lambda/4$ Rayleigh) wavefront error at the pupil edge gives
$$\\mathrm{DOF}_{Rayleigh}=\\pm\\frac{\\lambda}{2\\,\\mathrm{NA}^2}$$
Real production DOF is smaller because it also absorbs the CD tolerance, which is controlled by NILS and the mask error factor.

### Interaction with dose
Exposure latitude (EL) and DOF trade along an EL-DOF ellipse. Because $\\mathrm{NILS}$ drops with defocus as the two interfering orders pick up different phase, improvement of one by pushing the other is limited; designers choose $k_1$ jointly with DOF via source shape.

### EUV specifics
At 13.5 nm with six-mirror optics and a reflective mask, defocus also changes mask-3D phase and pattern shift ([[mask-3d-effects]]), producing best-focus differences between H and V lines (a telecentricity-driven effect). Focus drilling and process-window-aware OPC ([[ilt-computational]]) address this.

### Frontier
High-NA anamorphic tools ([[anamorphic-highna]]) quote DOF near 40-50 nm; wafers need sub-nm local flatness over a 26 x 16.5 mm field. Open problems: wafer-edge exposure, backside-particle-induced hot spots, and process-aware focus metrology at the wafer level.

### Why it is not just $1/\\mathrm{NA}^2$
The paraxial formula $\\lambda/(2\\mathrm{NA}^2)$ overestimates DOF at high NA because the exact optical path difference at the pupil edge is $n z\\,(1-\\cos\\theta)$ rather than $\\propto\\sin^2\\theta$. For $\\sin\\theta=0.95$ (dry NA 0.95) the correction removes about a third of the paraxial value. In immersion, the water layer does not change the fundamental scaling: with $\\mathrm{NA}=n\\sin\\theta$ the DOF in resist is $\\lambda/[2n(1-\\cos\\theta)]$, which for $\\mathrm{NA}=1.35$ is about 1.5x larger than in air at the same NA, one of immersion's two benefits (the other being the higher NA itself).`}
});

N({id:'immersion-physics', parent:'optics', ord:11, title:'Immersion lithography physics', short:'A film of water between lens and wafer raises NA to 1.35 because n_water is 1.44 at 193 nm.', tags:'immersion water 193 refractive index numerical aperture 1.35 watermark bubble hood',
levels:{
simple:`Light bends when it goes from glass into air, and at shallow angles it bounces back entirely and never leaves the lens. Fill the gap with water and more of that light gets through. Water slows light down, which is equivalent to shrinking its wavelength, so the printed pattern gets finer.

Chipmakers put a thin film of ultrapure water, a few tenths of a millimetre, between the last lens and the wafer, while the wafer is whisked beneath it at several metres per second. Keeping that tiny puddle bubble-free is a famous engineering feat.`,
grad:`### Idea
$\\mathrm{NA}=n\\sin\\theta$. In air $n=1$ so $\\mathrm{NA}<1$ (dry ArF reached 0.93). Water at 193.4 nm has $n\\approx1.437$, allowing $\\mathrm{NA}=1.35$ in production (lens last element is fused silica or CaF2, and the limit comes from the lens/water/resist indices: the NA cannot exceed the lowest index in the path). Tools that did this: ASML TWINSCAN XT:1700i (2006) and onwards, Nikon NSR-S6xx.

### Why water won
Water is transparent enough at 193 nm (absorption ~0.04 cm$^{-1}$), cheap, and can be purified to 18 MΩ·cm. Higher-index fluids (n~1.6+) and lens materials (LuAG) were studied and abandoned around 2008-2010 when double patterning proved more practical.

### Engineering problems
- **Water confinement:** an immersion hood with air knife/porous seal holds the puddle while the stage moves at ~1 m/s scan speeds with high acceleration; contact-angle control on the wafer top-coat is critical.
- **Bubbles and micro-bubbles:** cause local defocus; degassing and flow design keep them away.
- **Watermarks and leaching:** water droplets left behind create CD defects; top-coats or topcoat-less resists manage them.
- **Thermal control:** $dn/dT\\approx-1\\times10^{-4}$ K$^{-1}$ so mK-level water temperature stability is required to hold focus and overlay.
- **Defectivity:** particles in the water film print as defects.

### Impact
Immersion gave about a 1.4x resolution gain over dry ArF. With SADP/SAQP ([[saqp-spacer]]) it carried logic from 45 nm to 7 nm and DRAM to its current nodes. See [[polarization-litho]] for the polarization penalty at NA > 1 and [[stage-dynamics-wph]] for the throughput trade-off.

### Numbers to remember
Water index 1.437 at 193.4 nm; film thickness ~0.1-0.3 mm; maximum NA 1.35; resolution gain vs dry ~1.43x; scan speeds of order 0.5-1 m/s with accelerations of several g on the wafer stage; lens last element fused silica (or CaF2 in some designs). ASML introduced immersion in the TWINSCAN XT:1700i (2006); the NXT:2000i family followed in 2012-2015 and remains the high-volume DUV platform.`,
deep:`### Hyper-NA limit in water
The pupil limit is $\\mathrm{NA}\\le n_{min}$ over all media. Water gives 1.44; the resist (n~1.7) and last lens element (SiO2 1.56) are not the limit. A realistic ceiling with water is NA ≈ 1.35-1.40 because the largest angle in the lens needs a super-hemispherical last element and beam extremes at 70° lose transmission to Fresnel reflection and polarization-dependent loss.

### Thermal and mechanical model
Heat absorbed in the film plus viscous dissipation changes $n(T)$:
$$\\Delta\\mathrm{OPL}= \\frac{dn}{dT}\\,\\Delta T\\,t_{film}$$
With $t_{film}\\sim 0.1$-$0.3$ mm and tolerance of a few nm, $\\Delta T\\lesssim$ a few mK. Fluid dynamics must stay laminar; capillary number thresholds for meniscus breakup limit scan speed ($v_{crit}\\sim\\gamma/\\mu\\cdot f(\\theta_{adv})$), motivating high-receding-contact-angle wafer surfaces.

### Defect physics
Droplet pinning obeys contact-angle hysteresis: at receding angle below roughly 70-75° a trailing droplet detaches and dries as a watermark, so topcoat chemistry is co-engineered with stage acceleration.

### Frontier
Immersion DUV remains the volume workhorse (several hundred wph, ~1 nm overlay class, see [[overlay-alignment]]). China is trying to localize it ([[immersion-duv-china]]) and the Netherlands/US restrict it ([[duv-export-controls-nl]]). Open question: whether any fluid beats water at 193 nm enough to justify revisiting high-index immersion; current answer is no.

### Why no better fluid won
For a fluid of index $n_f$ the NA limit is $\\min(n_f,n_{lens},n_{resist})$. Second-generation immersion proposed $n_f\\approx1.6$-$1.65$ fluids (organic liquids) with high-index lens materials such as LuAG ($n\\approx2.1$), which would give NA ~1.55-1.7. It failed on three counts: the fluids absorb strongly or damage the resist/lens, LuAG crystals have high intrinsic birefringence and could not be grown in required quality, and the resist index (~1.7) already caps the useful gain. Meanwhile spacer-based pitch splitting delivered finer pitch with existing tools, so the industry accepted water as the final immersion fluid.`}
});

N({id:'polarization-litho', parent:'optics', ord:12, title:'Polarization effects at high NA', short:'At NA near 1.35 the two interfering beams meet at steep angles; only TE (s) polarization keeps full contrast.', tags:'polarization TE TM vector imaging high NA contrast illumination azimuthal',
levels:{
simple:`Light waves wiggle sideways, and the direction of the wiggle is its polarization. To print a fine line, two beams cross at a steep angle and make a stripe pattern. If their wiggles point in the same direction (like two parallel ropes), the stripes are crisp. If the beams cross steeply and wiggle in the plane of the crossing, they partly cancel and the stripes wash out.

So modern scanners deliberately polarize the light so that it always wiggles along the lines being printed, preserving the contrast.`,
grad:`### The vector effect
Two plane waves at $\\pm\\theta$ in the resist interfere. For TE (s, E perpendicular to the plane of incidence) the fringe contrast is 1. For TM (p) it is $|\\cos 2\\theta|$.

At NA 1.35 with resist index ~1.7, $\\sin\\theta=1.35/1.7\\approx0.79$, so $\\theta\\approx52^\\circ$ and TM contrast is only $|\\cos104^\\circ|\\approx0.24$.

### Practical solution
Illuminate with polarization oriented so each feature sees mostly TE light: azimuthal polarization for ring/annular sources, Y-polarized dipole for X-direction lines, etc. Scanners implement this with polarization-control optics in the illuminator (e.g. rotating waveplates, programmable pupil polarization). Polarization purity > 95-99% is specified, and the lens must have low birefringence (intrinsic birefringence in CaF2 and stress birefringence in fused silica add depolarization and retardance).

### Other consequences
- Resist/topcoat/BARC stack reflectance depends on polarization; BARC design must target high-angle s and p.
- Mask 3D effects differ between polarizations ([[mask-3d-effects]]).
- Source-mask optimization uses full vector models ([[source-mask-opt]]).
- Pupil polarization state maps are part of aberration control ([[lens-aberrations-heating]]).

EUV is mostly unpolarized and its angles are small at 0.33 NA, but at 0.55 and especially 0.75 NA polarization returns as a design constraint ([[hyper-na]]).

### Practical numbers
At NA 1.35 the polarization purity requirement is typically better than 98% in the illuminator pupil, and an intensity-weighted polarization map is part of the tool's acceptance test. Polarization effects shift CD by tens of percent of the nominal feature if ignored on pitches near the resolution limit. Hence polarization settings (X, Y, azimuthal, or mixed per pupil region) are as much a recipe choice as the illumination shape.`,
deep:`### Two-beam vector derivation
Beams with wave vectors $\\mathbf{k}_\\pm=k(\\pm\\sin\\theta,0,\\cos\\theta)$ and amplitudes $\\mathbf{E}_\\pm$. For TE, $\\mathbf{E}\\parallel\\hat y$, so $\\mathbf{E}_+\\cdot\\mathbf{E}_-^*=|E|^2$. For TM, $\\mathbf{E}_\\pm=E(\\cos\\theta,0,\\mp\\sin\\theta)$ giving
$$\\mathbf{E}_+\\cdot\\mathbf{E}_-^* = |E|^2\\cos2\\theta .$$
Intensity $I=|E_+|^2+|E_-|^2+2\\mathrm{Re}(\\mathbf{E}_+\\cdot\\mathbf{E}_-^*e^{i\\Delta\\phi})$, so the modulation depth is $\\cos 2\\theta$ and vanishes at $\\theta=45^\\circ$.

### Resist-stack effects
Refraction into resist reduces internal angle ($\\sin\\theta_{res}=\\mathrm{NA}/n_{res}$), partly rescuing contrast, which is why higher-index resists and thin films matter. Standing waves, which depend on polarization and incidence, appear in the vertical profile and are handled with BARCs.

### Pupil/Jones formalism
Production lenses are modeled by a $2\\times2$ Jones pupil $J(\\rho,\\phi)$ capturing retardance and diattenuation; the TCC becomes a tensor, and the intensity is a sum over polarization channels. Retardance of 1 nm in the lens can shift CD by sub-nm, which feeds into per-lens matching ([[lens-aberrations-heating]]).

### Frontier
For $\\mathrm{NA}=0.55$ EUV the mask incidence is only ~5-6°, but wafer-side angles reach ~33° and mask 3D phase differs by polarization. At $\\mathrm{NA}=0.75$, wafer angles approach 49° where TM contrast is $\\cos98^\\circ\\approx-0.14$, effectively demanding polarized illumination at 13.5 nm — an unsolved source/mirror challenge ([[hyper-na]]).

### Resist-stack and mask effects
At high angles the Fresnel transmission into the resist differs between TE and TM, and the TM coupling dips near the Brewster angle of the topcoat/resist interface, so the TM image is further attenuated. Because mask topography also scatters TE and TM differently ([[mask-3d-effects]]), best focus can differ by polarization: fully vectorial thick-mask simulation (RCWA or FDTD in the mask, Jones-matrix pupil in the lens) is required in OPC models for the tightest layers. Polarized illumination loses some light (~5-15% in typical implementations), a small throughput cost at DUV where source power is abundant, but unaffordable at EUV where photons are scarce.`}
});

// ---------- Illumination, source-mask, scanner mechanics ----------
N({id:'illumination-shapes', parent:'optics', ord:13, title:'Illumination shapes and off-axis illumination', short:'Dipole, quadrupole and freeform pupils tilt the light so fine gratings land inside the lens.', tags:'illumination dipole quadrupole annular sigma freeform pupil FlexRay partial coherence off-axis',
levels:{
simple:`Shining light straight down on a pattern wastes resolution. If you tilt the beam, the lens can catch the scattered light from much finer lines. A scanner's illuminator decides where in a "pupil" the light comes from: a ring, two poles, four poles, or any shape you like.

Each shape favors certain line directions and pitches. Chipmakers pick one tuned to their own layout, and the shapes are now so custom that a mirror array with thousands of tiny tilting mirrors paints them.`,
grad:`### Partial coherence and sigma
Illumination is described in pupil coordinates normalized to the projection NA. $\\sigma=\\mathrm{NA}_{ill}/\\mathrm{NA}_{proj}$. Conventional: disc with $\\sigma\\approx0.5$-$0.9$. Annular: ring $\\sigma_{in}$-$\\sigma_{out}$.

### Shapes
| Shape | Best for | Weakness |
|---|---|---|
| Conventional | Isolated, mixed | Low contrast at tight pitch |
| Annular | Many pitches | Moderate DOF |
| Dipole (X or Y) | Dense lines in one direction | Needs second exposure or cut for orthogonal lines |
| Quadrupole / cross-quad | Dense lines on a grid, contacts | Lower aerial intensity, complex pitch interaction |
| Freeform | Layout-specific, from SMO | Needs programmable hardware, [[source-mask-opt]] |

### Hardware
DUV scanners use diffractive optical elements and zoom axicons, then freeform "FlexRay" mirror arrays (thousands of micromirrors, ASML) or Nikon equivalents to synthesize arbitrary pupil fills with intensity set per pupil point. EUV illuminators use faceted field and pupil mirrors (fly's-eye) whose facets can be switched or tilted to produce dipole/quasar shapes.

### Trade-offs
- Dipole at the pitch limit gives the best contrast and DOF but only along one direction, so critical layers use 1D-gridded layouts.
- Higher pupil fill gives higher throughput; very small poles cost dose.
- Illumination interacts with mask 3D effects ([[mask-3d-effects]]) and polarization ([[polarization-litho]]).
- Pitch-specific "forbidden pitches" appear where assist features and illumination destructively interact ([[sraf-assist-features]]).

### Pitch coverage and practice
A dipole tuned to one pitch has process-window "holes" at other pitches, so production sources combine poles of different radius (quasar plus central pole, or freeform pixel maps) and layouts are restricted to a few allowed pitches. Typical numbers: dipole poles at $\\sigma\\approx0.8$-$0.95$ with 20-40 degree opening; annular $\\sigma_{in}/\\sigma_{out}$ such as 0.6/0.9. Pupil fill is verified in the tool by pupil-imaging sensors, and shape fidelity is a matching parameter between scanners.`,
deep:`### Hopkins formulation
The aerial image from partially coherent illumination:
$$I(\\mathbf r)=\\iint \\mathrm{TCC}(\\mathbf f',\\mathbf f'')\\,\\tilde m(\\mathbf f')\\tilde m^*(\\mathbf f'')\\,e^{2\\pi i(\\mathbf f'-\\mathbf f'')\\cdot\\mathbf r}\\,d\\mathbf f'd\\mathbf f''$$ with
$$\\mathrm{TCC}(\\mathbf f',\\mathbf f'')=\\int S(\\mathbf f)\\,P(\\mathbf f+\\mathbf f')P^*(\\mathbf f+\\mathbf f'')\\,d\\mathbf f$$
$S$ is the source intensity map, $P$ the pupil function, $\\tilde m$ the mask spectrum. The source enters only via $S$, so it is the easiest degree of freedom to optimize.

### Why dipole works
For pitch $p$, first orders at $\\pm\\lambda/p$. Placing source points at $f_s=\\pm\\lambda/(2p)$ makes the zeroth and first orders symmetric about the pupil center, so through-focus phase terms cancel to first order and DOF is maximized. This only works for pitch $p_{opt}$; other pitches get less benefit, hence the pitch-specific source.

### Failure modes
Pupil-fill errors (telecentricity, ellipticity, pole-balance) produce H/V CD offsets of ~0.5 nm and tool-to-tool mismatch; source calibration is part of matching ([[lens-aberrations-heating]]). Pixelated mirrors (EUV and DUV) carry heat load that alters shape.

### Frontier
Machine-learning surrogate models for source optimization and fast fill calibration; fully curvilinear source + curvilinear mask co-optimization ([[ilt-computational]], [[curvilinear-masks]]). Open: in EUV the number of facets limits how arbitrary the pupil can be and how fast it can be reconfigured.

### Pupil fill, telecentricity and polarization
An illuminator is specified by its pupil intensity map $S(\\mathbf f)$, its telecentricity (angular tilt of the chief ray across the field, a source of through-focus pattern shift: a tilt $\\Delta\\theta$ shifts a pattern by $\\Delta\\theta\\,\\Delta z$ for defocus $\\Delta z$), ellipticity (unequal pole intensities), and polarization state in each pupil point. Specifications are of order 0.1-0.5% for ellipticity and a few mrad for telecentricity. Pupil-shape errors create H/V CD differences and tool-to-tool mismatch, so scanners include in-situ pupil sensors, and fabs match tools by measuring CD on a standard pattern set.`}
});

N({id:'source-mask-opt', parent:'illumination-shapes', ord:0, title:'Source-mask optimization (SMO)', short:'Jointly solve for the illumination pupil and mask pattern so the process window is maximal.', tags:'SMO source mask optimization freeform source inverse lithography Hopkins process window hotspot',
levels:{
simple:`Imagine tuning both the flashlight and the stencil at once to get the sharpest shadow. Source-mask optimization lets software choose how the light enters the lens and how the mask pattern is shaped, together.

Because the two choices interact, optimizing them separately leaves performance on the table. SMO is run on small snippets of the hardest parts of a chip, such as SRAM cells, to design a custom illumination, and then full-chip correction is done with that source.`,
grad:`### Problem statement
Choose source $S(\\mathbf f)$ and mask $M(\\mathbf x)$ to minimize
$$\\mathcal{C}=\\sum_{\\text{conditions }k}w_k\\,\\left\\|\\,\\mathrm{Resist}\\!\\big(I_k[S,M]\\big)-T\\,\\right\\|^2$$ over focus/dose conditions $k$ (the process window) with $T$ the target.

### Flow
1. Choose representative clips (SRAM, standard-cell hot spots, 1D metals).
2. Parameterize source as pixels (hundreds to thousands) and mask as pixels or polygons.
3. Alternate: optimize mask given source, source given mask; or joint gradient descent.
4. Constrain with manufacturability rules (mask MRC, source hardware limits).
5. Freeze source; run full-chip OPC/ILT ([[opc]], [[ilt-computational]]).

### What it gives
Typically a 10-30% increase in process window or ~1-3 nm CD-uniformity gain on tight layers, which at advanced nodes is the difference between yield and no yield. Tools: Synopsys (S-Litho / Proteus), Siemens EDA (Calibre), ASML Brion (Tachyon SMO), and in-house flows at TSMC/Intel/Samsung.

### Limits
- Freeform sources must be physically realizable by the pixelated illuminator.
- Result is specific to design and layer; any layout change requires re-run.
- Mask complexity and mask write time can balloon ([[multibeam-mask-writer]]).
- For EUV, mask 3D and stochastic models must be included ([[mask-3d-effects]], [[stochastic-defects]]).

### Typical outputs
SMO on an SRAM bitcell or an array of contact holes may output a freeform pupil with 5-10 distinct lobes. The gains are strongest on 2D layers (contacts, line ends) where conventional shapes are weak, and at the second-order (DOF) metrics. The source is then fixed for the whole layer, which means the layout team's hot-spot patterns drive the choice of source for every die on that layer: a quiet reason why design rules, source and OPC are co-decided (DTCO, [[dtco]]).`,
deep:`### Gradient formulation
With SOCS decomposition of the TCC, $I=\\sum_j\\lambda_j|h_j\\otimes m|^2$. For source pixels $s_i\\ge0$ the image is linear in $S$: $I=\\sum_i s_iI_i[M]$ where $I_i$ is the image from a single source point. For fixed $M$ this makes source optimization a convex-ish problem (linear program or quadratic program in $s_i$ with a threshold nonlinearity), and with fixed $S$ mask optimization is nonconvex. Alternating minimization exploits that.

### Process window objective
Minimize the worst-case CD error over focus and dose:
$$\\min_{S,M}\\max_{(z,d)\\in W}\\;\\mathrm{EPE}(z,d)$$ where EPE is edge placement error. Often replaced by a differentiable surrogate (log-sum-exp) so gradient descent works. Exposure latitude is further regularized with NILS penalties.

### EUV/High-NA extensions
Need rigorous mask 3D simulation in the loop (RCWA/FDTD or neural surrogate), anamorphic imaging ([[anamorphic-highna]]), and stochastic cost terms (expected failure probability per feature, e.g. from $\\sigma_{LER}$ and $\\mathrm{NILS}$ scaling, see [[stochastic-defects]]).

### Frontier
Co-optimization including resist and etch bias, deep-learning-based fast SMO, and curvilinear ILT. Open problem: global optimality and run time at full-chip scale; GPU computing ([[culitho-gpu]]) is pushing this from clips toward larger blocks.

### Practical algorithms
Industrial SMO uses a mix of (i) gradient-based pixel optimization with total-variation or L1 regularization to produce few-lobe sources, (ii) genetic and simulated-annealing algorithms on parametric sources, and (iii) the alternating "source then mask" scheme above. Run-time grows as $O(N_{src}\\,N_{mask}\\,N_{clips}\\,N_{cond})$, which is why SMO is applied to clips of $\\sim$1-10 µm$^2$ rather than whole chips. The optimizer typically keeps a margin: a source optimized for the nominal pattern may degrade by several percent on slightly different patterns, so robust formulations average over layout variants. After SMO the number of distinct pitches that a source supports is often reduced, which feeds back into the design rules.`}
});

N({id:'overlay-alignment', parent:'scanner', ord:10, title:'Overlay and wafer alignment', short:'Each new layer must land within ~1-2 nm of the previous one; alignment marks and metrology make that possible.', tags:'overlay alignment marks YieldStar diffraction alignment EPE on-product overlay higher order correction',
levels:{
simple:`A chip is 100+ stacked layers of patterns that all have to line up. Stacking them is like laying transparencies on top of each other, except the allowed misalignment is a few atoms. If a wire misses the via beneath it, the chip is dead.

Scanners find tiny alignment marks on the wafer with light, map how the wafer has stretched and warped, then steer the stage so the new pattern lands right. Afterwards a separate tool checks the actual overlay and sends corrections back for the next wafer.`,
grad:`### Definition
Overlay (OVL) is the vector placement error between two layers, typically quoted as 3σ (or mean + 3σ). Edge placement error (EPE) adds CD error and OPC residuals, and is the number that actually matters for yield:
$$\\mathrm{EPE}\\approx\\sqrt{\\mathrm{OVL}^2+\\mathrm{CDU}^2+\\ldots}$$ (rough quadrature summary).

### Numbers (as of 2026)
- Leading immersion scanners (NXT:2100i class): matched-machine overlay about 1.3-1.5 nm, dedicated chuck overlay ~1.0-1.1 nm (ASML specs; check current brochures).
- EUV 0.33 NA: ≤1.1 nm (NXE:3600D), ~0.8-0.9 nm (NXE:3800E class).
- High-NA EXE:5200B: ~0.7 nm quoted.

### Alignment chain
1. Wafer load, pre-align, edge detect.
2. **Alignment sensors** read diffraction-grating marks (period ~16 µm) in the scribe lines, measuring mark position to ~0.1 nm precision.
3. Fit a wafer grid model (linear plus higher orders); measure fields at tens to ~100+ marks.
4. **Stage** positions the wafer using that grid ([[wafer-stage-metrology]]).
5. Lens and mask corrections: magnification, rotation, distortion adjusters in the lens (thermal manipulators, [[lens-aberrations-heating]]).
6. Post-exposure: image-based or diffraction-based overlay (DBO) metrology (ASML YieldStar, KLA Archer) feeds APC (advanced process control) loops with run-to-run corrections.

### Error sources
Wafer deformation from film stress and thermal processing, lens distortion, mask pattern placement and heating, chuck flatness, stage metrology drift, mark asymmetry from CMP and deposition (a very common root cause), and etch-induced shifts. Matching between different scanners (including DUV-to-EUV mix-and-match) is its own budget.

### Metrology loop
After exposure and etch, overlay metrology tools measure scribe-line targets (diffraction-based overlay with ~0.1 nm precision) plus in-die device-like targets. The resulting maps feed a per-lot and per-wafer correction in the scanner (higher-order wafer grid, per-field corrections). Typical cycle: measure 20-100 wafers per lot sample, update corrections within hours. At advanced nodes overlay targets are only a few µm in size and must mimic the design pattern's response to lens aberrations (so-called target-to-device offset).`,
deep:`### Grid modeling
Measured displacement field $\\mathbf d(x,y)$ is fit with polynomial or radial basis models:
$$d_x=a_0+a_1x+a_2y+a_3x^2+a_4xy+\\ldots,$$ where linear terms correspond to translation, rotation, magnification and non-orthogonality, and higher orders map to wafer-level warp. Intrafield terms are fixed by lens adjustments; correctables per exposure (CPE) are set dynamically along the scan.

### Why mark asymmetry matters
Alignment sensors see the mark as a grating whose diffraction orders carry phase $\\phi_m=2\\pi m\\Delta x/p$. Asymmetric sidewall or CMP dishing adds a phase offset indistinguishable from displacement, giving "wafer quality" errors of nm scale. Mitigations: multi-wavelength, multi-polarization measurement (ASML SMASH / ATHENA families), computational mark-asymmetry correction, and in-die device-like marks.

### Statistics
For $N$ measured marks with noise $\\sigma_m$ fitting $P$ parameters, residual grid error scales ~$\\sigma_m\\sqrt{P/N}$, so throughput (more marks) trades against overlay. At wafer edges grid extrapolation errors dominate.

### Frontier
High-NA's half-field exposure requires stitching two exposures to a single 26 x 33 mm die with sub-nm joining accuracy ([[highna-field-stitching]]). Intra-die overlay with on-product feedforward (computational overlay), AI-driven wafer-grid prediction, and alignment through opaque layers (including backside processing for [[bspdn]]) are active research areas.

### Budget decomposition
Overlay is typically decomposed as $\\mathrm{OVL}^2=\\sigma_{scanner}^2+\\sigma_{process}^2+\\sigma_{mask}^2+\\sigma_{metrology}^2$, where the scanner part has intrafield (lens, reticle) and interfield (wafer grid, stage) pieces; mask pattern placement error contributes at wafer scale as $\\mathrm{PPE}/M$ and process effects (CMP, film stress) often dominate at the wafer edge. Metrology uncertainty is non-trivial: when the quoted overlay is 1.5 nm, a metrology total measurement uncertainty of 0.3 nm is already a few percent of the budget. Overlay control also uses design-based mapping to find which device structures are most sensitive, so on-product overlay is increasingly specified at the device level, not on scribe targets.`}
});

N({id:'wafer-stage-metrology', parent:'overlay-alignment', ord:0, title:'Wafer stage metrology: interferometers and encoders', short:'Sub-nanometre stage position comes from laser interferometers or optical encoder grids measured against a metrology frame.', tags:'interferometer encoder grid plate stage metrology planar motor reticle stage position sensing',
levels:{
simple:`To place a pattern within a nanometre, you must know where the wafer is to better than a nanometre while it moves faster than a person can walk. Two main "rulers" do the job.

A laser interferometer counts light wave crests as the stage moves, like counting ruler marks of 0.3 nanometre. An encoder reads a very fine grating glued to a reference plate. Either way, air flicker, heat and vibration can fool the ruler, so the whole thing is shielded and temperature controlled to thousandths of a degree.`,
grad:`### Interferometers
A heterodyne (two-frequency) laser interferometer measures stage displacement from the phase shift of a reflected beam: $\\Delta L=\\lambda\\Delta\\phi/(4\\pi)$ per pass; with multi-pass optics the resolution reaches ~0.1 nm. Weak points: air refractive-index fluctuations ($\\delta n\\sim10^{-7}$ per mK; mm-scale beam path at ppb needed), mirror flatness (stage mirror must be figured to a few nm), and long beam paths.

### Encoders
Planar 2D grids mounted on a reference frame; read heads on the stage measure position by diffracting off the grid (grating period ~ 1 µm class). Benefits: short optical path in a thermally controlled environment (less air turbulence), measure all 6 degrees of freedom from multiple heads, and grid plates can be calibrated in situ. Weaknesses: grid-period errors and thermal expansion of the plate (Zerodur-like low-CTE glass).

### Usage
ASML's immersion XT scanners used interferometers; later NXT generations moved to encoder-based systems with grid plates and stage-mounted heads. EUV tools place all of this in vacuum with its own thermal challenges. Nikon and Canon use similar high-resolution encoders. Reticle stages have similar metrology but 4x/8x scaling factors relax requirements on the mask side.

### Related systems
Dual-stage architectures measure one wafer (alignment, leveling) while another exposes ([[level-sensing-focus]], [[stage-dynamics-wph]]). Position noise feeds directly into [[overlay-alignment]] and MSD (moving standard deviation) / MA (moving average) error budgets.

### Numbers
Immersion wafer stages accelerate at roughly 3-10 g and reach ~1 m/s scanning speeds; reticle stages run at 4x the wafer speed in the scan direction. Stage position noise must integrate to <0.3 nm over the exposure window; the metrology frame is isolated to Hz-level vibration with active dampers, and the whole stage chamber is kept stable to ~mK.`,
deep:`### Measurement noise model
For an encoder reading with sinusoidal analog signals, position resolution is set by interpolation: $\\delta x\\approx\\frac{p}{2\\pi\\,\\mathrm{SNR}}\\cdot\\frac1{N_{harm}}$. With grating period $p=1\\,\\mu$m and SNR of ~$10^3$ one gets ~0.15 nm per sample; averaging and sub-divisional error correction (periodic interpolation errors) reduce further.

### Dynamics: servo and MSD
Stage control must keep the moving standard deviation of position error during exposure to <1 nm and moving average below ~0.2-0.3 nm while accelerating at ~10-20 m/s$^2$ in scan direction (>1 g for the wafer stage; EUV reticle stage about 4x that of the wafer at the 4x mask scale). Stage bandwidth is limited by structural resonances, so lightweight, stiff, magnetically levitated mechanisms (planar motors) with feedforward and learning control are used.

### Thermal and environmental
$\\mathrm{CTE}$ of the grid plate: Zerodur $\\sim\\pm0.02\\times10^{-6}$ K$^{-1}$; with 400 mm span and 1 mK drift the length error is $\\sim0.01$ nm. Water-cooled actuators, vacuum compatibility in EUV, and vibration isolation (airmounts, active) matter.

### Frontier
High-NA doubles reticle scan speed (8x in one axis, see [[anamorphic-highna]]), pushing reticle stage acceleration toward several times 100 m/s$^2$. Open problems: grid-plate long-term stability, wafer-table clamping-induced distortion, particle contamination under EUV, and hybrid interferometer+encoder fusion.

### Calibration and error sources
Encoder grid plates are never perfect: periodic errors of the grating and slow grid distortions are mapped by stitching measurements from multiple heads (self-calibration) and by comparing against interferometer data at installation. Residual repeatability of 0.1-0.2 nm is claimed for modern stages. A second class of error comes from thermal growth of the metrology frame and the wafer table, which change both position and scale; control uses temperature sensors and feed-forward. Tool fleets also use correlation between reticle-stage and wafer-stage errors to adjust the relative synchronization error (the 'MA/MSD' of reticle versus wafer), since overlay depends on the difference of the two stage trajectories, scaled by magnification.`}
});

N({id:'stage-dynamics-wph', parent:'scanner', ord:11, title:'Stage dynamics and throughput (wafers per hour)', short:'A scanner earns money per wafer: ~300 wph for DUV and ~200 wph for EUV, limited by dose, stage motion and overhead.', tags:'throughput wph wafers per hour scan speed acceleration overhead dual stage dose',
levels:{
simple:`A scanner is a very expensive machine, so the question is how many wafers it can finish each hour. Light shines through a narrow slit while the mask and wafer sweep in opposite directions, like a photocopier. Then the wafer jumps to the next patch, again and again, about 90 times per wafer.

Speed is limited by how fast you can accelerate things without shaking, how much light you have (EUV is dim), and how long loading, aligning and measuring take. Modern DUV tools do ~300 wafers an hour and EUV about 200.`,
grad:`### Throughput model
$$\\mathrm{wph}=\\frac{3600}{t_{overhead}+N_{field}\\,(t_{scan}+t_{step})}$$
$t_{scan}=\\frac{L_{scan}}{v_{scan}}$ for field length $L_{scan}=33$ mm (16.5 mm for high-NA half field), $t_{step}$ the stage move between fields, $t_{overhead}$ the wafer swap and alignment (hidden by dual stage). A 300 mm wafer needs ~90-100 exposures of 26 x 33 mm fields (only ~60 are full fields; the rest are partial fields at the edge).

### DUV immersion
$v_{scan}$ of wafer ~ 0.5-1 m/s class; accelerations of >30 m/s² on the reticle side. NXT:2100i-class quoted ~295 wph. The dose (30-60 mJ/cm²) is small relative to the light available, so stage speed is the limiter.

### EUV
Source-limited. Energy needed at wafer: $E=D\\,A_{wafer}\\approx 30\\,\\mathrm{mJ/cm^2}\\times707\\,\\mathrm{cm}^2\\approx21$ J per wafer. Scaling: production NXE:3800E ~195 wph, with options to ~220-230; roadmap NXE:3800F ≥260 wph (planned ~2027-28), NXE:4200 class ≥300 (2030s). High-NA EXE:5200B quoted 175 wph (best mode) vs ~110 on EXE:5000 (ASML roadmap figures).

### Levers
- Faster scan and step through lighter, stiffer stages ([[wafer-stage-metrology]]).
- Dual stage: measure wafer B (alignment, leveling) while exposing wafer A.
- More source power ([[lpp-tin-plasma]], [[euv-optical-throughput-budget]]) and resist sensitivity ([[rlsd-tradeoff]]).
- Higher-transmission optics ([[mosi-multilayer]]).
- Pellicle transmission matters since it costs dose ([[euv-pellicle]]).
Throughput is a core determinant of cost per exposure and thus cost per wafer layer.

### Dual-stage overlap
In dual-stage scanners, wafer swap, alignment and focus mapping take ~10-15 s, which would limit throughput to 240-300 wph if done serially but is hidden behind exposure of the other wafer. A scanner therefore reaches its peak wph only when exposure time per wafer exceeds measurement time; in EUV, long exposure times (dose-limited) hide measurement completely, while in high-volume DUV the exposure is short and measurement can become the bottleneck.`,
deep:`### Dose-limited scanning
For a slit of width $w$ (along scan) and wafer-plane slit irradiance $E_{slit}$ (W/cm$^2$), scan speed and dose are tied by
$$D=\\frac{E_{slit}\\,w}{v}\\quad\\Rightarrow\\quad v=\\frac{E_{slit}\\,w}{D}$$
so halving the dose or doubling the source power doubles allowable scan speed until the stage runs out of acceleration. Energy per wafer is $\\sim21$ J at 30 mJ/cm$^2$, i.e. ~1.2 W average at 200 wph, or ~1.6 W while exposing at ~75% duty. With only ~1-4% of intermediate-focus power reaching the wafer ([[euv-optical-throughput-budget]]) this implies tens of watts at the IF; production sources are rated in the ~250-600 W class (est.) because real doses are higher (30-60 mJ/cm$^2$, set by stochastics) and the pellicle and overhead take their share.

### Dynamics
Reaction forces from accelerations of ~ 30-100 m/s² are balanced via balance masses or short-stroke/long-stroke architectures. Settling time before scan start (to MSD < 1 nm) is a significant fraction of $t_{step}$. Vibration modes of the metrology frame must lie well above servo bandwidth (~500-1000 Hz).

### Frontier
High-NA anamorphic half-field doubles the number of exposures per wafer; ASML claims 8x magnification in the scan direction to compensate with higher reticle speed ([[anamorphic-highna]]). Open problems: source power scaling beyond ~600 W, mass-limited stage acceleration, EUV vacuum particulate control, and energy per wafer (EUV tools draw ~1 MW class, est.).

### Reticle-stage scaling
Because the reticle moves at $M$ times the wafer speed (4x, or 4x/8x for anamorphic optics), the reticle stage accelerates at up to several tens of g and its synchronization error must be $M$ times smaller in absolute terms per unit wafer error. At high NA the reticle scans 8x in y: for a wafer scan speed of 0.5 m/s the reticle moves at 4 m/s, requiring a low-mass, stiff reticle stage with electrostatic clamping and substantial vibration management; this is a significant reason why high-NA throughput is not simply twice that of 0.33 NA even with a doubled number of exposures.`}
});

N({id:'level-sensing-focus', parent:'scanner', ord:12, title:'Leveling and focus control', short:'Height sensors map the wafer surface to nanometres so the exposure slit follows topography within ~DOF.', tags:'level sensor focus leveling air gauge capacitive wafer topography chuck flatness',
levels:{
simple:`The wafer is never perfectly flat; it has bumps of tens of nanometres from earlier layers. Since the in-focus zone is only about 100 nm thick, the scanner must measure the surface and tilt the wafer continuously as the slit sweeps.

While one wafer is exposed, the second stage maps the height of the next wafer across its whole surface, so the scanner already knows where to tilt and lift before the light arrives.`,
grad:`### Measurement
Optical level sensors project a grating or slit pattern at grazing incidence and read the reflected image position to find height. Since reflectivity and phase depend on the underlying films, the sensor uses multiple wavelengths and polarizations. In immersion tools, air gauges and capacitive sensors were added to complement optics. EUV tools use a wavelength/fiber optical sensor in vacuum, since the wafer sits in hydrogen at a few Pa.

### Dual-stage mapping
Twin stages: the measurement stage maps height at thousands of points while the exposure stage exposes; the map is transferred and used for predicted leveling (feed-forward), with the exposure stage correcting in real time.

### Error contributions
- **Process-dependent errors:** sensor reads film stack, not just surface (the optical vs. actual surface offset).
- **Chuck flatness / particles:** a 50-100 nm particle under the wafer creates a local bump ~ several mm wide (a "hot spot").
- **Wafer shape from stress** and clamping.
- **Lens field curvature** and astigmatism ([[lens-aberrations-heating]]).

### Why it is getting harder
DOF at high NA drops to 40-50 nm and below ([[depth-of-focus]]). Focus uniformity budgets are single-digit nm, so the industry measures wafer flatness before the scanner (wafer geometry metrology) and uses computational focus correction. See also [[overlay-alignment]] and [[wafer-stage-metrology]].

### Practical notes
Level sensing is also the way scanners discover wafer-edge and chuck-contamination problems early: a hot spot (particle under the wafer) shows as a localized height bump in the map, and fabs flag lots whose maps deviate from the fleet baseline. Heights are reported relative to the exposure chuck, so chuck cleaning and flatness certification are scheduled maintenance items. Vacuum or electrostatic clamping changes the wafer shape by several tens of nm, so clamp-induced deformation is itself part of the map.`,
deep:`### Optical level sensing physics
A grating projected at grazing angle $\\alpha$ moves laterally by $\\Delta s=2\\Delta z\\cos\\alpha$ upon a height change $\\Delta z$. Phase-sensitive detection reaches 1/1000 of the grating pitch, giving $\\Delta z$ resolution of ~1 nm. Thin-film interference shifts the apparent surface: the effective reflecting plane lies at the film's phase depth, not the resist top, giving process-induced offsets of 5-20 nm that are measured and compensated by recipe.

### Control
Height profile $z(y)$ along a slit is fit to rigid body modes $(z, R_x, R_y)$ of the wafer stage in feed-forward; residual (non-correctable) topography enters the focus budget as root-mean-square residual $\\sigma_z$:
$$\\sigma_{focus}^2=\\sigma_{map}^2+\\sigma_{servo}^2+\\sigma_{chuck}^2+\\sigma_{lens}^2$$
The sum must stay under roughly one-third of DOF.

### Frontier
Machine-learning predictions of focus residuals; wafer-clamping models; high-order focus correction ("sub-recipe" maps). In EUV, resist outgassing and carbon contamination on optical sensors must be managed. Open problem: reconciling optical height with true resist-surface height on multi-material, 3D-stacked wafers ([[hybrid]]).

### Wafer-edge and fleet effects
Near the wafer edge (the outer ~3 mm) the surface drops by several tens of nm ("roll-off"), the level sensor is partially blind, and the exposure field is only partially populated. Edge fields are therefore measured with special reduced-aperture sensors or extrapolated, and edge dies frequently lose yield first. At the fleet level the offset between the optical sensor height and the true resist-surface height must be calibrated per layer and per scanner; the calibration drifts with chuck wear and contamination. A statistical tool, focus-exposure matrix (FEM) wafers, ties sensor offsets to actual best-focus at the CD-SEM, usually with a repeatability target below 2-3 nm.

### Why a flat wafer is not enough
Even after leveling, a residual focus error arises from field-level topography that is not correctable with a rigid plane: the exposure slit is ~26 mm long and has 8-10 mm width, and the wafer under it has curvature of tens of nm over those lengths. The scanner can tilt and shift the stage (6 degrees of freedom) and adjust the lens field curvature, but intrafield topography and lens field curvature leave a non-correctable residual that grows with DOF reduction. DTCO therefore includes density and fill rules to keep topography uniform, and fabs add dummy fill and CMP-friendly design rules ([[cmp]]).`}
});

N({id:'lens-aberrations-heating', parent:'optics', ord:14, title:'Lens aberrations and lens heating', short:'Illumination heat deforms lens elements; manipulators correct Zernike aberrations in real time to sub-nm wavefront error.', tags:'Zernike aberration lens heating manipulator wavefront FlexWave thermal distortion matching',
levels:{
simple:`A projection lens has dozens of glass elements polished to atomic smoothness. When light passes through them, even tiny absorption warms the glass, and a few thousandths of a degree distorts the image a little.

The scanner therefore carries tiny heaters, bending actuators and sensors that nudge individual lens elements to keep the image perfect. Software predicts the drift before it happens so the tool corrects continuously. Even the mirrors in an EUV tool deform slightly under the heat of absorbed light, so the same ideas apply there.`,
grad:`### Aberrations in the language of Zernikes
Wavefront error across the pupil is expanded in Zernike polynomials $Z_n$; key terms include defocus, astigmatism, coma, spherical, and trefoil. Lithography lenses reach <0.5 nm RMS wavefront error (ArF immersion) and ~0.3-0.5 nm for EUV optics.

### Lens heating
Absorbed energy in fused silica or CaF2 and lens mounts creates thermal gradients; with the strongly off-axis source shapes ([[illumination-shapes]]) the heat pattern is non-rotationally symmetric. The result is a transient wavefront change during lot exposure.

### Correction
- **Lens manipulators:** actuators move or tilt elements; deformable elements bend with thermal manipulators (ASML FlexWave: infrared heating of selected lens regions).
- **Predictive models:** lens model computes expected aberration from dose, illumination and mask transmission and updates actuators.
- **Wafer-side metrology:** ASML's ARIS, Nikon sensors measure aberrations in situ.
- **Tool matching:** fleets must match H/V CD offsets and overlay to within 0.2-0.3 nm between scanners.

### EUV specifics
Mirror heating from absorbed EUV (~30-40% of incident light is absorbed per mirror) deforms surfaces by ≪1 nm; ultra-low expansion substrates (ULE, Zerodur) and thermal actuation are used in the Zeiss optics ([[zeiss-euv-optics]]). Mirror figure error budgets are in picometres RMS over spatial bands ([[mosi-multilayer]]).

### Why heating differs from tool to tool
Lens heating depends on the dose, illumination and mask transmission, so a contact-hole layer with a 5% clear mask and a quadrupole source loads the lens differently from a dense metal layer with dipole illumination. Predictive models are fitted per layer from calibration lots. The effect on overlay is noticeable: a typical lens-heating-induced error of 0.5-1 nm in distortion can be removed by manipulators, but only if the model parameters stay accurate over the lot.`,
deep:`### Zernike and CD
For small aberrations, the image-intensity change is linear in each Zernike coefficient $a_n$ weighted by a pattern- and illumination-dependent sensitivity $S_n$:
$$\\Delta\\mathrm{CD}\\approx\\sum_n S_n\\,a_n$$ with $S_n$ in nm CD per nm RMS. Astigmatism ($Z_5$) shifts H/V best focus; coma ($Z_7,Z_8$) shifts pattern placement (a major overlay contributor); spherical ($Z_9$) shifts best focus by pitch. Sensitivities for low-k1 layers can be 1-3 nm CD per nm of wavefront error, which is why 0.1 nm-class control is demanded.

### Thermal models
Heat load $Q$ in element of thickness $t$: $\\Delta\\mathrm{OPD}\\approx\\left(\\frac{dn}{dT}+\\alpha(n-1)\\right)\\Delta T\\,t$ with $dn/dT\\approx10^{-5}$ K$^{-1}$ for fused silica. Thermal time constants of minutes mean that lots exhibit a drift that saturates after a few wafers; models and manipulators cancel the dominant Zernike modes.

### Frontier
Digital-twin lens models updated with scanner sensor data, high-bandwidth deformable mirror actuators in EUV illuminators, and fleetwide matching using on-product metrology. Open challenge: EUV mirror heating in 0.55 NA anamorphic optics where six large mirrors carry >1 kW/m² peak loads ([[anamorphic-highna]]).

### Why bother
A scanner that exposes thousands of wafers a day cannot recalibrate lens aberrations between wafers, so it uses sensors on the wafer stage that measure the wavefront in a few seconds, and a model that predicts drift. This is what lets a $\\sim$0.3 nm wavefront specification hold over a 6-hour lot.

### Matching across the fleet
Tools in a fab are matched not only to nominal specifications but to a reference tool. Matching has three parts: aberration fingerprints (Zernike coefficients at several field points), illumination pupil maps, and distortion maps. Differences are minimized using lens manipulators and software parameters; residual differences are monitored with CD and overlay on product wafers. Matching for CDU is typically specified at 0.2-0.5 nm, and for overlay at 0.5-1 nm for tool pairs, as part of the overlay budget. Lens aging (contamination, compaction of the glass by DUV radiation) slowly drifts the fingerprint and triggers periodic recalibration.`}
});

// ---------- DUV laser, DUV in China, controls ----------
N({id:'duv-laser-linenarrowing', parent:'excimer', ord:10, title:'ArF/KrF excimer lasers and line narrowing', short:'Pulsed 193 nm lasers at ~6 kHz with sub-picometre bandwidth; Cymer (ASML) and Gigaphoton supply nearly all of them.', tags:'excimer laser ArF KrF line narrowing bandwidth E95 Cymer Gigaphoton 193 nm grating pulse repetition',
levels:{
simple:`Deep ultraviolet scanners use a laser that is basically a controlled electrical spark in a mix of argon, fluorine and neon gas. The spark makes short flashes of 193 nanometre ultraviolet light, thousands per second.

A lens made of glass bends different colours differently, so even a hair-thin range of wavelengths blurs the image. The laser therefore filters its light down to a few trillionths of a metre of spread, using prisms and a grating inside the cavity, and still delivers enough power to expose a wafer in seconds.`,
grad:`### Laser physics
ArF excimer: transient ArF* dimers in an Ar/F2/Ne buffer, pumped by a fast electrical discharge (~20-30 kV, ns-scale). Emission at 193.368 nm, pulse ~20-30 ns. KrF emits at 248.3 nm. Repetition rates ~4-6 kHz (immersion tools typically 6 kHz), pulse energy 10-20 mJ, average power ~90-120 W at the scanner for ArF (est., depends on model).

### Line narrowing
A free-running ArF laser has ~400 pm bandwidth. Because the immersion lens is mostly refractive (catadioptric, with fused silica and CaF2), chromatic aberration requires $E_{95}$ bandwidth (95% energy integral) of ~0.3 pm (300 fm). Narrowing: a prism beam expander + echelle grating in a line-narrowing module (LNM), often with a two-chamber master oscillator/power amplifier (MOPO/MOPA) design to reach high power with narrow bandwidth. Wavelength stability ~±0.05 pm; dose control pulse-to-pulse ~0.1%; fine tuning of wavelength and bandwidth is used for focus/aberration tweaks.

### Suppliers
Cymer (San Diego, owned by ASML since 2013) and Gigaphoton (Komatsu subsidiary, Japan) supply essentially all ArF/KrF scanner sources. Cymer's installed base sits in ASML tools; Gigaphoton supplies Nikon and Canon among others.

### Failure/consumables
Chambers last a few billion pulses; window and optics degradation (fluorine and contamination); gas management; cost of ownership matters. Laser output feeds into CD uniformity through dose stability and into DOF through bandwidth ([[depth-of-focus]]).

Links: [[excimer]], [[immersion-physics]].

### Operating regime
Typical immersion-scanner sources run 6 kHz with ~15 mJ pulses and burst operation (the laser fires during scans and pauses during stepping), which causes thermal transients in the chamber and optics; the wavelength and bandwidth controllers compensate within a few pulses. Dose-per-pulse control is used to hit the target exposure dose by integrating a fixed number of pulses across the slit (typically 40-100 pulses per point), so pulse energy stability of 1% translates to ~0.1-0.15% dose accuracy.`,
deep:`### Bandwidth requirement
Fused silica at 193 nm has dispersion $dn/d\\lambda\\approx-1.6\\times10^{-3}\\,\\mathrm{nm}^{-1}$ (order of magnitude). A 1 pm shift changes the index by $\\sim10^{-6}$ ($\\delta n/n\\sim10^{-6}$), which over ~1 m of glass in a refractive lens shifts focus by hundreds of nm, comparable to the whole DOF. Catadioptric designs (curved mirrors are achromatic) cut this sensitivity by an order of magnitude, but still require $E_{95}\\lesssim0.35$ pm bandwidth, which is why line narrowing is so tightly specified.

### Spectral metrics
$E_{95}$: width containing 95% of the spectral energy; FWHM is ~0.12 pm. Spectral wings matter because they degrade image contrast: the "pedestal" in the lineshape adds a focus-blurred background.

### Frontier
Gigaphoton and Cymer are tuning for lower gas consumption (neon shortage after 2022 prompted gas recycling), higher power for multi-patterning throughput, and digital laser-lens co-optimization ("bandwidth as a knob"). Shorter wavelengths (157 nm F2) failed in 2003-4 because of CaF2 and pellicle problems. Open: whether DUV laser supply is a chokepoint for China's localized scanners ([[immersion-duv-china]]); Chinese suppliers (e.g., RSLaser, estimated) are developing ArF sources but publicly verified performance is thin.

### Dose averaging and speckle
Dose repeatability comes from averaging many pulses. If each point on the wafer sees $N_p$ pulses with relative energy fluctuation $\\sigma_E$, the dose error is $\\sigma_E/\\sqrt{N_p}$; for $\\sigma_E=1\\%$ and $N_p=60$ this is 0.13%. High repetition rates therefore directly serve CD uniformity. Coherence is a second concern: the laser's spatial coherence produces speckle in the illuminator, which is reduced by optical pulse stretchers (delay-line optics that lengthen the pulse from ~20 ns to ~100 ns) and by mixing rods and diffusers. Pulse stretching also reduces peak intensity, which slows compaction (density change) and color-center formation in fused silica lenses, extending lens lifetime. Gas management is the third pillar: fluorine consumption, helium or neon buffer purity and halogen injection schedules set chamber lifetime and are a recurring service item; the 2022 neon supply shock from the Ukraine war pushed suppliers to reclaim and recycle neon.`,
},
policy:{who:`ASML's Cymer unit and Komatsu's Gigaphoton are the two global ArF/KrF scanner-source makers; there is no significant third-party volume supplier outside China (as of 2026).`, choke:`Sub-picometre bandwidth, kHz-rate, multi-billion-pulse-lifetime ArF lasers are hard to replicate; chamber design, fluorine handling and line-narrowing optics (CaF2, gratings) are tacit-knowledge-heavy.`, china:`Chinese developers (RSLaser reportedly, est.) have demonstrated ArF lasers at lower power; domestic scanner programs depend on foreign or domestic sources whose specs are not independently verified.`, controls:`Excimer lasers for lithography fall within lithography-equipment/component controls (US EAR ECCN 3B001 and related components; Dutch and Japanese national lists). Exact component-level licensing varies and changes.`}
});

N({id:'immersion-duv-china', parent:'litho', ord:10, title:'DUV lithography in China: SMEE and the immersion push', short:'China makes dry DUV scanners and is reportedly starting limited production of domestic immersion tools in 2026.', tags:'SMEE Shanghai Micro Electronics Aishengna Yuliangsheng SMIC immersion DUV domestic localization 28nm SSA800',
levels:{
simple:`China cannot buy ASML's best deep-ultraviolet scanners, so it is trying to build its own. The leading maker, SMEE of Shanghai, sells scanners that print features around 90 nanometres. Newer machines aiming at the 28 nanometre generation, using water between lens and wafer, have been reported in testing at chipmakers.

Making the lenses, lasers, stages and software to match ASML is exceptionally hard, so progress is slow and the tools are not yet competitive.`,
grad:`### Status (as of late 2026, from press reports, details partly unverified)
- **SMEE (Shanghai Micro Electronics Equipment):** founded 2002. Production tools: KrF SSC800/10 (~110 nm) and ArF dry SSA600/20 (~90 nm). A 28 nm-capable immersion tool (SSA/800-10W) has been announced by SMEE, though independent verification is limited.
- **Industry ministry (MIIT) 2024 equipment list:** included a domestic ArF dry scanner at 65 nm resolution with overlay ≤8 nm (a number that looks very coarse vs ASML immersion at ~1.5 nm).
- **Immersion DUV:** reports (FT, Oct 2025) that SMIC was testing a domestic immersion DUV tool from Yuliangsheng; Reuters/The Information (July 2026) reported Shanghai Aishengna, a state-backed company that absorbed Yuliangsheng and SMEE teams, had begun limited production, with roughly five tools planned in 2026 and about 20 in 2027, well short of ASML's performance.
- **EUV:** press reports of a Shenzhen-based prototype effort (staffed partly by ex-ASML engineers) aiming for usable chips later this decade; no independently verified wafer data.

### How SMIC makes advanced chips today
SMIC runs imported ASML NXT:2000i-class immersion tools in multi-pass flows (SAQP/LELE, [[saqp-spacer]], [[lele-litho-etch]]), at lower yield and higher cost than EUV; Huawei's 7 nm-class (N+2) and 5 nm-class efforts rely on this path.

### Hard subsystems
Projection lens (Zeiss-class glass and figuring), ArF laser ([[duv-laser-linenarrowing]]), nanometre-class stage and metrology ([[wafer-stage-metrology]]), immersion hood, and overlay software ([[overlay-alignment]]). Each is a chokepoint with few non-Western or non-Japanese suppliers.

### What to watch
Indicators of real progress are public overlay specifications (dedicated-chuck overlay below ~3 nm), demonstrated throughput over 200 wph, qualified lens and laser supply, and wafer data on 28 nm or 14 nm layers at a named foundry. Announcements of resolution alone say little, since resolution without overlay and uptime cannot support multi-patterning. Chinese policy support (Big Fund III, local-government funds) is large, so capital is unlikely to be the binding constraint.`,
deep:`### What overlay and CD it takes
For 28 nm logic using single-exposure immersion, one needs $\\mathrm{NA}\\approx1.35$ and DCO/MMO overlay ≤~3-5 nm. To reach 7 nm-class with SAQP the overlay needs ~1.5-2.5 nm and CD uniformity <1 nm, because errors accumulate across mandrel, spacer and block steps. The gap between ~8 nm (dry domestic) and 1.5 nm (ASML) implies a significant multiplicative yield loss: if per-layer edge-placement budgets exceed spec, the fail rate climbs with feature count, as in
$$Y\\approx\\exp\\!\\left(-N_{crit}\\,P_{fail}(\\mathrm{EPE})\\right).$$

### Component challenges
- **Lens:** hundreds of polished fused silica/CaF2 elements to <0.5 nm RMS; Chinese capability exists at CIOMP (Changchun) and Zeiss-equivalent assembly is still being built.
- **Stage:** planar-motor wafer stage with sub-nm interferometry/encoders; Huazhong and Tsinghua-linked suppliers reported (est.).
- **Source:** ArF at 6 kHz, 0.3 pm bandwidth.

### Frontier / open questions
Whether domestic immersion reaches production-grade yields on 28 nm by 2027-28; whether multi-patterning with domestic tools can approach 7 nm; and whether an EUV light source (LPP, [[lpp-tin-plasma]]) can be replicated without Trumpf/Cymer/Zeiss supply chains. Treat all single-source claims as provisional.

### Learning curves and substitutes
The first generation of any lithography tool generally ships with poor overlay and uptime and improves through customer learning: ASML's first immersion tools needed years to reach production-grade yields. A Chinese tool in 2026-27 would be in the early part of that curve, so the number of tools in service matters less than the learning rate at SMIC, Huawei-linked fabs and other customers. Meanwhile, Chinese fabs get more use from existing imported tools via multi-patterning and tool-time optimization, plus extensive use of dry ArF and KrF tools on non-critical layers. A frequently cited unknown is the capacity of China's stockpile of imported immersion tools and their remaining service life without parts and software updates.`,
},
policy:{who:`ASML ships roughly 90% of lithography system value globally (est.), Nikon and Canon the remainder; in China, domestic suppliers SMEE (dry KrF/ArF) and, reportedly, Shanghai Aishengna (immersion prototypes) are tiny in comparison.`, choke:`High-NA lens glass and figuring, kHz-rate narrow-band ArF lasers, nm-class stages and the integration know-how are the non-substitutable items.`, china:`State-backed consolidation (Aishengna, SMEE, Yuliangsheng teams) with Big Fund support; limited production targets are about 5 tools in 2026 and ~20 in 2027 per press reports, with performance acknowledged to lag ASML.`, controls:`US EAR (ECCN 3B001.f lithography), Dutch license regimes, and Japan METI lists limit tools and parts into China; Chinese domestic localization is a policy priority (see [[duv-export-controls-nl]]).`}
});

N({id:'duv-export-controls-nl', parent:'scanner', ord:13, title:'Export controls on immersion DUV (Dutch, US, Japan)', short:'Since 2023 the Netherlands has licensed advanced immersion DUV; US rules and servicing limits add further layers.', tags:'export control ASML NXT:2000i NXT:1980i Dutch license EAR 3B001 Wassenaar servicing China DUV',
levels:{
simple:`The world's most advanced chip scanners are made almost entirely by one Dutch company, ASML, so the Dutch government (with US and Japanese pressure) decides which machines may go to China. EUV machines have never been shipped there. The best deep-ultraviolet machines now need special licenses, and even servicing and spare parts are restricted.

The goal is to keep China from making the most advanced chips; the side effect is a push for China to build its own tools.`,
grad:`### Timeline (summary; see official texts)
- **2019:** Dutch government stops renewing the license for EUV exports to China; no EUV tool has been shipped to a Chinese customer.
- **Oct 2022:** US BIS rules restrict advanced-node equipment and US persons' support.
- **Jan 2023:** US-Netherlands-Japan understanding on controlling advanced chip equipment.
- **Sept 2023:** Dutch regulation requires licenses for ASML's most advanced immersion systems (NXT:2000i and above).
- **Sept 2024:** Dutch government takes over licensing for NXT:1970i and NXT:1980i as well (previously tied to US-origin content).
- **Dec 2024 / 2025:** US BIS expands controls (foreign direct product rules, entity listings, servicing and metrology items); Dutch rules extended to some metrology and software.
- Japan's METI added 23 equipment types in 2023, including immersion-related items.

### What is restricted
Immersion scanners above a resolution/overlay threshold; EUV; related components; software and technology; and in some cases servicing. ECCN 3B001.f covers lithography equipment. The control line is defined by performance parameters (e.g. dedicated chuck overlay and minimum resolution), not tool names.

### Commercial effect
China accounted for 29% of ASML's net system sales in 2023 and 41% in 2024 as customers stockpiled permitted tools; ASML guided to a decline toward ~20% of sales in 2026 (company guidance). Older DUV (dry, NXT:1470/1460-class and immersion below threshold) remains sold under license.

### Strategic dynamics
Controls slow but do not stop progress; Chinese fabs use multi-patterning ([[saqp-spacer]]) on stockpiled tools, while domestic scanners are developed ([[immersion-duv-china]]). EUV remains denied ([[euv-export-controls]]).

### Reading the rules
The Dutch measures cover specified performance classes of immersion DUV (NXT:2000i and later, and then the 1970i/1980i) and a defined list of items for installation, servicing and software; national rules interact with US EAR rules on US-origin content and foreign direct product rules. ASML reports regional sales quarterly, so changes in the China share are a public indicator of enforcement impact; customers can still buy dry DUV and older immersion systems not captured by the thresholds.`,
deep:`### Why performance thresholds, not names
Control parameters follow physics: resolution ($k_1\\lambda/\\mathrm{NA}$) and overlay thresholds define what a tool can pattern with multi-patterning. Regulations specify, roughly, a dedicated chuck overlay under ~1.5 nm and resolution below ~45 nm half-pitch for the controlled class (approximate; consult the actual text). By the SAQP scaling $p_{final}=p_0/4$, a 45 nm-class tool still reaches ~20 nm pitch with sufficient overlay, so thresholds are inherently porous: controlling overlay and servicing matters as much as resolution.

### Enforcement levers
(1) New-tool license; (2) installed-base servicing and parts (an immersion scanner needs spare lenses, lasers, stage parts); (3) software upgrades; (4) component and subsystem exports (lenses, lasers, stages) to would-be domestic rivals; (5) entity listings of Chinese fabs.

### Open policy problems
Leakage via third countries; whether servicing bans degrade capability faster than domestic replacement; allied alignment (Dutch law is the effective chokepoint); and the possible extension of controls to metrology and inspection ([[metrology]]).

### Effects on the installed base and on policy design
Servicing restrictions matter because an immersion scanner is a living system: lasers, lenses, stages and wafer chucks are replaced on multi-year cycles, and software licenses enable specific performance. Denying parts and updates erodes capability over a horizon of a few years (est.), which is why debates have shifted from new-tool sales to servicing of the installed base in China. A second dimension is the "mix-and-match" use of controlled and uncontrolled tools: non-controlled dry ArF tools can pattern the non-critical layers, while a smaller number of controlled immersion tools handle critical layers, so the effective constraint is the count of critical-layer exposures, not the total tool count. Analysts therefore model Chinese capacity in terms of immersion-equivalent exposures per month. Open questions include whether the thresholds should be tied to overlay (which is hard to verify) or to resolution (which is simple but porous), and how to treat Chinese tools that emerge under domestic programs.`,
},
policy:{who:`ASML has near-monopoly on advanced immersion and EUV; Nikon and Canon sell older/lower-end DUV. Controls are implemented by the Dutch government (licenses), the US BIS (EAR, FDPR), and Japan METI.`, choke:`The lens, source, stage and integration know-how in advanced scanners cannot be replaced quickly; ASML supply chain includes Zeiss (optics), Cymer (sources), Trumpf (lasers for EUV) and VDL (frames).`, china:`China is the largest immersion DUV customer through 2024-25 but loses access to the newest tools; domestic scanner efforts are early-stage.`, controls:`US EAR ECCN 3B001.f; Dutch Regulation on advanced semiconductor manufacturing equipment (2023, amended 2024-25); Japan METI Foreign Exchange and Foreign Trade Act lists (July 2023 additions). Details of overlay and resolution thresholds should be checked against primary texts.`}
});

// ---------- EUV: wavelength, source ----------
N({id:'why-13-5nm', parent:'euv', ord:10, title:'Why 13.5 nm?', short:'The wavelength is set by what mirrors can reflect (Mo/Si) and what plasma can emit (tin), not by any physical optimum for resolution.', tags:'13.5 nm wavelength EUV Mo/Si silicon L-edge tin emission Be/Mo 6.7 nm BEUV',
levels:{
simple:`At wavelengths this short, almost everything absorbs light, including glass and air, so lenses are impossible and mirrors must be built from alternating atom-thin layers that reflect light by interference. The best such mirror stack (molybdenum and silicon) works well at 13.5 nanometres.

Tin plasma happens to glow brightly at that same wavelength. Mirror and light source both line up at 13.5 nm, so the industry standardized on it.`,
grad:`### Constraints from three directions
1. **Mirrors.** Normal-incidence reflection at EUV needs a multilayer. Mo/Si has a high index contrast and low absorption just above the Si L-edge at 12.4 nm (100 eV); reflectance peaks ~70% near 13.5 nm ([[mosi-multilayer]]).
2. **Source.** Tin plasma (Sn$^{8+}$ to Sn$^{14+}$) emits a strong unresolved transition array centered near 13.5 nm; efficient laser-produced plasma conversion exists ([[lpp-tin-plasma]]).
3. **Resist and masks.** Absorption in resist is high at all EUV wavelengths, so photon energy ~92 eV and absorber/materials choices follow.

### Why not shorter?
Be/Mo multilayers peak near 11.3 nm and La/B (or B$_4$C) near 6.7 nm ("BEUV"), promising smaller $\\lambda$. But reflectance is lower (theory ~70% for La/B, in practice ~50-60%), bandwidth narrower, no efficient source of comparable brightness (Gd and Tb plasma emit near 6.7 nm but with lower CE), photon shot noise worsens ([[photon-shot-noise]]), and interface roughness tolerance tightens. Research continues but no production roadmap targets BEUV.

### Why not longer?
Longer wavelengths (e.g. 17 nm Mg/SiC) lose resolution; the point of EUV was a >14x reduction from 193 nm.

### Consequences
A 13.5 nm photon carries 92 eV: ~14x the energy of a 193 nm photon, so ~14x fewer photons per unit dose ([[photon-shot-noise]]); fewer photons raises stochastic defects and restricts resist sensitivity ([[rlsd-tradeoff]]). Sensitivity of mirror reflection to 0.5 nm bandwidth means the reflected spectrum is narrow, and all reflectors in the train must be matched in period.

### A quick comparison
| Option | Wavelength | Mirror material | Peak reflectance (theory / real) | Source |
|---|---|---|---|---|
| EUV (production) | 13.5 nm | Mo/Si | ~74% / ~67-70% | Sn LPP, ~250-600 W at IF (est.) |
| Be/Mo | 11.3 nm | Be/Mo | ~70% / lower | no mature source, Be is toxic |
| BEUV | 6.7 nm | La/B$_4$C | ~70% / <60% | Gd or Tb plasma, low CE |
The table shows why 13.5 nm is a local optimum of three coupled technologies rather than a physics choice.`,
deep:`### Reflectance physics
Near the Si L$_{2,3}$ absorption edge (12.4 nm) the Si optical constants are $\\delta\\approx0.001$, $\\beta\\approx0.002$ at 13.5 nm; Mo has $\\delta\\approx0.07$, $\\beta\\approx0.006$. Index contrast $\\Delta\\delta\\approx0.07$ gives small per-interface amplitude reflection $r\\approx\\Delta\\delta/2\\approx0.03$, requiring ~40-50 bilayers coherently adding to reach R~70%. Absorption ($\\beta$-driven attenuation) caps the number of contributing periods and hence peak R, giving a theoretical maximum of 74-75% vs real 67-70% after interdiffusion (MoSi$_2$ interlayers 0.5-1.2 nm) and roughness $\\sigma$ via Debye-Waller factor $e^{-(4\\pi\\sigma/\\lambda)^2}$.

### Source emission
Sn$^{n+}$ (n=8-14) 4d-4f and 4p-4d transitions form a UTA of ~1 nm width centered at ~13.5 nm, with plasma temperature $T_e\\approx30$-$50$ eV and density ~$10^{19}$-$10^{20}$ cm$^{-3}$ optimizing in-band emission. Xe plasma, the older candidate, emits weakly in band (CE <1%), which is why tin won.

### Open question
Would a different lithography wavelength be better if a different mirror/source pair were invented? Candidates: BEUV (6.7 nm) with Gd/Tb plasma and La/B mirrors, X-ray free-electron lasers (too large). Industry consensus is to extend 13.5 nm with higher NA and Hyper-NA ([[hyper-na]]) rather than switch.

### What EUV costs in photons and spectrum
The plasma emits a broad spectrum; mirrors accept ~2% bandwidth (the 'in-band' definition: 13.5 nm ± 1%), so a fraction of total radiated power is useful. Out-of-band radiation (DUV, IR) must be filtered because it exposes the resist and heats the optics. Spectral purity filters are part of the source/illuminator interface. In the resist, 13.5 nm photons ionize atoms in inner and outer shells rather than exciting molecules as DUV photons do, which makes EUV resists behave differently: the dominant absorbers at 92 eV are carbon, oxygen and fluorine (weak) versus metals like Sn, Hf and Sb (strong). This is one reason the choice of 13.5 nm influences resist chemistry, favoring fluorinated and metal-containing materials.`}
});

N({id:'lpp-tin-plasma', parent:'euvsource', ord:10, title:'Laser-produced tin plasma EUV source', short:'Two lasers hit a falling 25 um tin droplet 50,000 times a second; the resulting plasma emits 13.5 nm light.', tags:'LPP tin plasma EUV source Sn droplet CO2 laser prepulse intermediate focus conversion efficiency NXE',
levels:{
simple:`EUV light does not come from a bulb. A machine shoots tiny drops of molten tin, each about a fifth the width of a hair, at 50,000 drops per second. A first laser pulse flattens each drop into a pancake. A second, much stronger laser pulse hits the pancake and turns it into a plasma about 200,000 degrees, which emits EUV light.

A curved mirror gathers the light and sends it to the scanner. The whole thing happens inside a vacuum chamber filled with hydrogen gas that keeps tin spatter from ruining the mirror.`,
grad:`### Sequence per droplet
1. A tin droplet generator emits ~25-30 µm droplets at ~50 kHz, 70-100 m/s ([[droplet-generator]]).
2. A short **pre-pulse** laser (ps to ns) flattens and expands the droplet into a thin disk or mist ~hundreds of µm across ([[prepulse-conversion-efficiency]]).
3. The **main pulse**, a ~20-25 kW class CO$_2$ laser at 10.6 µm ([[co2-drive-laser]]), heats the target to $T_e\\approx30$-$50$ eV, ionizing Sn to 8+ through 14+.
4. In-band emission (13.5 nm, 2% bandwidth) emerges over $2\\pi$ sr; an ellipsoidal multilayer collector focuses it to the **intermediate focus (IF)** where it enters the scanner illuminator.
5. Debris (ions, neutrals, droplets) is stopped by hydrogen buffer gas and magnetic/gas flow ([[debris-h2-mitigation]]).

### Numbers (ASML, as of 2025-26, approximate)
- Production sources: ~250 W at the IF on NXE:3600D, rising to ~500-600 W on NXE:3800E-class tools (est.; ASML cites 600 W as the current production level), with a 1 kW source demonstrated in the lab (ASML, reported Feb 2026) and targeted at upgrades by ~2030.
- Conversion efficiency (laser to in-band 2π): ~5-6%.
- Collection plus transmission: only ~30-50% of emitted EUV reaches the IF.
- Tool power consumption ~1 MW class (est.).

### Why LPP, not other sources?
Discharge-produced plasma (DPP) suffered electrode erosion and could not scale in power. Xe had low CE. Tin LPP with CO$_2$ lasers gave the best in-band energy and power scaling. Gigaphoton developed a similar LPP source in Japan but ASML (Cymer, San Diego) is the commercial standard.

Output feeds into dose, throughput and scanning speed ([[stage-dynamics-wph]], [[euv-optical-throughput-budget]]).

### Practical notes
The source operates continuously with ~50 kHz pulsing, so mechanical availability matters as much as power: components such as the droplet generator, the collector and the vessel's cooling loops are scheduled consumables, and an NXE source reaches roughly 90% availability when scheduled downtime is excluded. Energy sensors at the intermediate focus drive dose control by trimming laser pulse energy burst by burst, so that the delivered dose stays within ~0.1-0.2% despite droplet-to-droplet variations.`,
deep:`### Plasma physics
In-band emission is maximized when optical depth is moderate: too dense and opacity self-absorbs 13.5 nm photons, too thin and there is not enough radiator. CO$_2$ laser (critical density $n_c=\\epsilon_0 m_e\\omega^2/e^2\\approx10^{19}$ cm$^{-3}$ at 10.6 µm) deposits energy in a lower-density layer than Nd:YAG ($n_c\\approx10^{21}$), producing a larger, less opaque emitting plasma. Hence CO$_2$ gives CE ~5-6% vs ~2-3% for 1 µm lasers on a solid target.
$$\\mathrm{CE}=\\frac{E_{in\\text{-}band,\\,2\\pi}}{E_{laser}}$$
Optimization of target geometry (pre-pulse), laser intensity ($\\sim2$-$3\\times10^{10}$ W/cm$^2$), and pulse length (~10-20 ns) yields the maximum.

### Scaling
Source power $P_{IF}=f\\,E_{laser}\\,\\mathrm{CE}\\,\\eta_{coll}$ with $f=50$ kHz. At $P_{IF}=500$ W, $\\eta_{coll}=0.4$ and $\\mathrm{CE}=0.06$, one needs $E_{laser}\\approx0.42$ J, i.e. ~21 kW average CO$_2$ power, the right order of magnitude for current systems, with plans for 40-60 kW class lasers (Trumpf) for 600 W+ sources (est.).

### Failure modes
Tin debris contamination of collector; droplet position jitter (µm level) causing CE and pointing variation; dose stability; pre-pulse pointing; hydrogen-induced blistering; laser reflections damaging the droplet generator. Dose control demands ~0.1% pulse-to-pulse stability, handled with feedback on EUV energy sensors.

### Frontier
Higher repetition rates (100 kHz), solid-state or free-electron-laser alternatives (a 1 kW+ FEL research concept from KEK/others, ASML evaluated), and "xenon-free" CO$_2$ MOPA improvements. Open: 1 kW source economics and the energy cost per exposed wafer.

### Tin atomic physics in one paragraph
The emission around 13.5 nm comes from $4d\\to4p$ and $4d\\to4f$ transitions in Sn$^{8+}$ through Sn$^{14+}$ that overlap into an unresolved transition array about 1 nm wide. The charge-state distribution at electron temperatures near 30-40 eV peaks in the desired range. If the plasma is too hot the ions are over-ionized (Sn$^{15+}$ and above emit at shorter wavelengths, outside the band); if too cold, lower charge states emit at longer wavelengths. Hence the laser intensity and pulse length are tuned to hold the plasma near the optimum, and the opacity of the plasma sets the optimum density.`}
});

N({id:'co2-drive-laser', parent:'lpp-tin-plasma', ord:0, title:'CO2 drive laser (Trumpf)', short:'A 20+ kW pulsed CO2 MOPA chain at 10.6 um drives the plasma; Trumpf is the sole supplier.', tags:'CO2 laser Trumpf drive laser MOPA 10.6 micron amplifier chain 50 kHz Ditzingen',
levels:{
simple:`The tin plasma is lit by one of the most powerful pulsed lasers made: a carbon dioxide laser, kin to those used for cutting metal, but fired 50,000 times a second with each pulse precisely timed to the tin drop passing by.

It is built by the German company Trumpf, and it fills a whole room below the scanner, with a chain of amplifiers turning a tiny seed pulse into tens of kilowatts.`,
grad:`### Architecture
A master-oscillator power-amplifier (MOPA) chain: a seed CO$_2$ laser creates pulses (including pre-pulse and main pulse), followed by several RF-discharged CO$_2$ gas amplifiers (flowing gas, tens of kW pump). The beam travels through a beam-transport system to the source vessel. Modern systems deliver >20 kW (NXE:3600D ~25 kW class; newer up to ~40+ kW, est.).

### Why CO$_2$?
At 10.6 µm the critical electron density is ~100x lower than at 1 µm, so the laser deposits energy in under-dense plasma and creates efficient 13.5 nm emission ([[lpp-tin-plasma]]). CO$_2$ lasers also scale in average power with reasonable wall-plug efficiency (~10%) and robust gas medium.

### Requirements
- Pulse-to-pulse energy stability ~±1%.
- Timing jitter <ns relative to droplet.
- Pointing stability ~µm at 10 m distance.
- Pre-pulse and main-pulse separation controlled to ns.
- Reflected light must not damage amplifiers (isolators).

### Supply chain
Trumpf (Ditzingen, Germany) designs and builds the laser; its high-power laser amplifier modules use ZnSe/diamond optics, and ASML integrates it with the source from Cymer. Trumpf's Berlin and Ditzingen plants dominate; this is a sole-source relationship. Optical coating and diamond window supply is another potential bottleneck.

Power draw: ~20 kW optical needs ~200+ kW electrical (est.), part of the tool's ~1 MW budget ([[power]]). Related: [[prepulse-conversion-efficiency]].

### Scale and maintenance
The laser chain sits in a sub-fab room beneath the scanner, with beam-transport tubes tens of metres long that deliver the beam through the floor to the vessel. Cooling water and RF power supplies add to the footprint. Optics in the chain (windows, mirrors, polarizers) are consumables; ZnSe and diamond windows must withstand multi-kW average and MW peak powers. Laser uptime is a separate availability metric in tool reports.`,
deep:`### Gain medium physics
CO$_2$ lases on the (001)$\\to$(100) vibrational transition near 10.6 µm (P/R branch lines such as 10P20), pumped through N$_2$ energy transfer. Small-signal gain is $g_0\\sim$ a few $\\times10^{-2}$ cm$^{-1}$. To extract energy efficiently without amplified spontaneous emission, the late amplifier stages run saturated; for a short pulse the Frantz-Nodvik relation gives
$$E_{out}=E_{sat}\\ln\\!\\big[1+G\\,(e^{E_{in}/E_{sat}}-1)\\big],\\qquad G=e^{g_0L}$$
where $E_{sat}$ is the saturation fluence times beam area. A chain of 3-5 amplifiers takes a low-power seed to a multi-kW pulse train.

### Challenges
Thermal lensing in windows, parasitic oscillation in the chain (prevented by isolation and saturable absorbers), high-pulse-repetition-rate gas dynamics (gas must flow between pulses: at 50 kHz and 10 cm excitation length the flow must exchange gas every ~20 µs; sets flow speed).

### Frontier
Higher average power at fixed footprint; shorter prepulse generation and high-brightness fiber-seeded systems; research into alternatives such as ~2 µm thulium lasers (where $n_c$ is ~25x higher than CO$_2$) and free-electron-laser-based EUV for >1 kW. For policy context see [[euv-export-controls]].

### Wall-plug efficiency and energy
An RF-excited CO$_2$ amplifier converts about 10-15% of electrical input into light, so a 25 kW beam needs several hundred kW electrical, including cooling. Combined with a conversion efficiency of ~5% (laser to in-band EUV in 2π sr) and ~30-40% collection, the chain electrical-to-IF efficiency is a few $10^{-3}$, so the drive laser alone draws roughly 200-300 kW for a 250 W source; adding vacuum pumps, stages, cooling and the rest of the tool brings a 0.33 NA scanner to ~1 MW or more (est.). The energy per exposed layer is a driver for the interest in lower-dose resists and higher-CE targets. A second line of research uses shorter-wavelength solid-state lasers, whose higher-density plasma emits less efficiently into the 13.5 nm band; thulium-doped ~2 µm lasers might offer a compromise ($n_c\\propto1/\\lambda^2$, 25x the 10.6 µm value) with better wall-plug efficiency, but pulse energy scaling is still being demonstrated.`,
},
policy:{who:`Trumpf (Germany, privately held) is the sole supplier of the CO2 laser for ASML's EUV sources.`, choke:`High-power pulsed CO2 amplifier chains with ns-level timing and kW-class optics/diamond windows have no second source; Trumpf IP and manufacturing know-how are tied to its multi-decade collaboration with ASML.`, china:`China has CO2 lasers for industrial cutting, but no publicly verified 20+ kW pulsed MOPA at EUV specs; domestic EUV efforts are reported to be at prototype stage.`, controls:`The laser, as a component of EUV sources, is covered by EU/German dual-use controls and US EAR ECCN 3B001 relatives; the Netherlands/Germany license EUV-related exports.`}
});

N({id:'prepulse-conversion-efficiency', parent:'lpp-tin-plasma', ord:1, title:'Pre-pulse and conversion efficiency', short:'A pre-pulse reshapes the tin droplet so the main pulse converts ~5-6% of its energy into in-band 13.5 nm light.', tags:'prepulse pre-pulse conversion efficiency CE tin droplet shaping disk mist picosecond nanosecond',
levels:{
simple:`A round tin drop is a poor target: the main laser would blast through only part of it. So a gentle first pulse flattens the drop into a thin pancake, like pressing a ball of dough. The big pulse hits the pancake a few microseconds later and heats much more tin to the right temperature.

That small trick roughly doubled the share of laser energy that becomes useful EUV light, which is why a pre-pulse is now standard in every EUV scanner.`,
grad:`### Why a pre-pulse
A 25 µm droplet has ~$10^{-10}$ g of tin; a CO$_2$ main pulse (10.6 µm) has a spot of ~200-300 µm. If it hits the original sphere, most of the laser energy misses or is reflected, and only a thin shell is heated. A pre-pulse (a few mJ or less at 1 µm or 10 µm) deforms the droplet within ~1-3 µs into a thin disk or mist/vapor cloud ~300-600 µm wide, matching the main-pulse spot and putting tin at the optimum optical depth.

### CE numbers
- No pre-pulse: CE ~2-3% (CO$_2$ on a sphere).
- With pre-pulse: CE ~5-6% (in-band, 2π sr); research reports up to ~6-7% in lab.
- Higher CE directly raises power at the intermediate focus for the same laser ([[lpp-tin-plasma]]).

### Optimization knobs
Pre-pulse energy, duration (ps vs ns), wavelength, delay between pre and main pulse, main-pulse intensity ($\\sim2\\times10^{10}$ W/cm$^2$), pulse length, and spatial alignment to tens of µm. Picosecond pre-pulses produce fragmented, finely dispersed mist; ns pre-pulses give smoother disks. The plasma's angular emission pattern and out-of-band light (infrared and DUV that leaks into the scanner) are affected too.

### Trade-off
More tin vapor means more debris; the debris mitigation system ([[debris-h2-mitigation]]) and droplet timing ([[droplet-generator]]) must keep pace. Higher CE is the main lever for 500-1000 W sources ([[euv-optical-throughput-budget]]).

### Practical notes
Tuning the pre-pulse is a recipe: energy, delay and spatial offset are optimized on the tool by maximizing EUV energy at the intermediate focus while tracking out-of-band light and debris. Production sources adapt the delay to droplet speed and gas conditions in real time. The target shape evolves over microseconds, so timing jitter of tens of ns between pre-pulse and main pulse is large enough to reduce CE.`,
deep:`### Hydrodynamics of the pre-pulse
The pre-pulse ablates the droplet surface; the recoil pressure $P_r\\sim\\rho c_s^2$ launches a shock that flattens the drop into a pancake with radius growing as $R(t)\\approx R_0+ v_{exp}t$, $v_{exp}\\approx 100$-$300$ m/s, thickness shrinking as $h\\propto R_0^3/R^2$ by volume conservation. The time to reach the desired radius ~1-3 µs sets the delay; with $R=150$ µm and $R_0=12$ µm the disk thickness is roughly $h\\sim\\tfrac{4}{3}R_0^3/R^2\\approx0.1$ µm in the idealized case (real targets fragment).

### Radiative efficiency
In-band emission per unit energy depends on the optical depth at 13.5 nm, $\\tau\\sim\\kappa\\rho h$, with CE peaking for $\\tau\\sim1$: thinner targets underuse laser; thicker ones self-absorb. A simple estimate of CE vs optical thickness:
$$\\mathrm{CE}(\\tau)\\propto(1-e^{-\\tau})\\,e^{-\\tau_{abs}}$$ where the second factor accounts for reabsorption by outer, colder tin. Real optimization is by radiation-hydrodynamic codes (RALEF, HYDRA-like) and experiments.

### Frontier
Double/triple pre-pulse sequences, tailored main-pulse temporal shapes, shorter-wavelength (1 µm Nd:YAG-type) pre-pulse lasers at higher rep rates, and lower-debris target forms. Open question: whether CE can break ~8% with CO$_2$ and what laser wavelength (2 µm) would do ([[co2-drive-laser]]).

### Measuring and comparing CE
Conversion efficiency is measured by calibrated EUV energy monitors at known solid angles, integrating in-band energy and extrapolating to $2\\pi$ sr using angular distribution measurements. Comparisons between labs require identical definitions (in-band bandwidth, solid angle, laser energy measured at the target or at the output). Reported values of 5-6% for CO$_2$ with pre-pulse differ from values of 3-4% typical of 1 µm lasers with optimized targets; theoretical estimates suggest ~7-8% as a practical ceiling in the current scheme, because radiation losses and plasma expansion limit how much laser energy ends up as in-band radiation.`}
});

N({id:'droplet-generator', parent:'lpp-tin-plasma', ord:2, title:'Tin droplet generator', short:'A molten-tin nozzle produces ~25 um droplets at 50 kHz and ~80 m/s with micron-level position stability.', tags:'tin droplet generator nozzle Rayleigh-Plateau jet piezo modulation 50 kHz stream jitter',
levels:{
simple:`The tin drops come from a small heated container of liquid tin pushed through a nozzle narrower than a hair. A tiny vibration makes the thin jet break into identical, equally spaced droplets, like a garden hose set to spray beads of water.

Each drop must arrive at the same point to within a micrometre, every twenty-thousandth of a second, because the two lasers fire at that spot. One drop out of line means a missed pulse and a dose error.`,
grad:`### Operation
Tin (melting point 232 °C) is held at ~250-300 °C in a reservoir and pressurized (tens of bar) through a nozzle of order 10 µm diameter (est.), producing a jet that breaks into droplets under Rayleigh-Plateau instability. Piezoelectric modulation at the target frequency synchronizes breakup to produce monodisperse droplets, ~25-30 µm, at ~50 kHz, with speeds ~70-100 m/s ([[lpp-tin-plasma]]).

### Requirements
- Position stability ~±1 µm at the plasma site, a few hundred mm from the nozzle.
- Droplet size uniformity <1%.
- Frequency stability and phase lock to the laser timing.
- Long lifetime: nozzle clogging or erosion by oxides/impurities is a major availability limiter.
- Purity: tin cleanliness, oxygen control (SnO$_2$ clogs).

### Interaction with the plasma
Fast droplets leave a "trail" from previous plasma events: shock waves, gas perturbation and ions affect later droplet trajectories at 50 kHz, so droplet streams, gas flow and timing are co-designed. Some designs use multiple closely spaced droplets, with only some used as targets, to shield from perturbations ([[debris-h2-mitigation]]).

### Reliability
Availability of the EUV source (target >90% uptime) hinges on the droplet generator and collector. Replacement of the droplet generator is a scheduled service item every few months (est.). See also [[prepulse-conversion-efficiency]].

### Practical notes
A droplet generator runs for weeks before replacement; wear mechanisms include nozzle erosion, oxide formation and tin contamination. The tin supply must be refilled without breaking vacuum, and its temperature is held stable to ~0.1 K because viscosity and surface tension (hence droplet size) vary with temperature. Droplet speed and size are monitored by laser-curtain sensors that give feedback to the timing controller.`,
deep:`### Jet breakup
Rayleigh-Plateau instability: a cylindrical jet of diameter $d_j$ is unstable to disturbances longer than $\\pi d_j$, with the fastest-growing wavelength $\\lambda_{opt}\\approx4.51\\,d_j$ (inviscid). Volume conservation, $\\tfrac{\\pi}{6}d^3=\\tfrac{\\pi}{4}d_j^2\\lambda$, gives droplet diameter $d\\approx1.89\\,d_j$. For $d=27$ µm, $d_j\\approx14$ µm and $\\lambda\\approx64$ µm; at $v=80$ m/s the natural breakup frequency is $v/\\lambda\\approx1.3$ MHz, far above the 50 kHz firing rate. Public descriptions of the Cymer/ASML source suggest generating a faster train of smaller droplets that merge in flight, so one coalesced droplet reaches the focus every ~20 µs; the exact scheme is proprietary, so treat details as est.

### Position control
Pointing jitter $\\delta y\\approx\\delta\\theta\\,L$: at $L=0.5$ m, 1 µm needs 2 µrad pointing stability, so jet stability and gas dynamics matter. Droplet detectors (laser curtains) measure position in-flight and feed back to laser timing and steering.

### Frontier
Smaller droplets and higher frequencies (100 kHz) for higher CE per unit tin, longer-life nozzles, and lower tin consumption. Open problem: stability of droplet streams in the presence of increasingly violent plasma at 500 W and above.

### Why the droplet stream is hard to stabilize
Each plasma event creates a pressure wave and a cloud of ionized tin and hydrogen that disturbs the following droplets, which are ~20 µs apart and travel just a few cm in that time. Experiments show droplet displacement of µm scale caused by the previous plasma, so the system includes sensors and timing corrections, and the stream geometry is tuned to reduce the effect. Another disturbance is the 'rebound' of back-scattered plasma and debris toward the nozzle, which erodes the nozzle tip and requires shielding. Tin purity and gas content in the reservoir also change breakup stability. Together these effects limit the maximum repetition rate and the achievable size reduction for a stable stream.`}
});

N({id:'debris-h2-mitigation', parent:'lpp-tin-plasma', ord:3, title:'Debris mitigation, collector and hydrogen buffer gas', short:'Hydrogen gas slows tin ions and chemically strips tin from the collector as SnH4; the collector is the source consumable.', tags:'debris tin hydrogen buffer gas collector mirror SnH4 cleaning blistering ellipsoidal contamination ion stopping',
levels:{
simple:`Each plasma flash sprays tin atoms in all directions, and tin would coat the big collector mirror in minutes and blind it. The solution is to fill the chamber with fast-flowing hydrogen gas. Hydrogen slows the tin atoms, and hydrogen atoms react with tin to form a gas (stannane) that is pumped away.

This clean-up, plus a magnet or gas curtain, lets the mirror last long enough to be practical, but it remains one of the biggest sources of downtime in EUV tools.`,
grad:`### The problem
Each plasma pulse produces energetic Sn ions (keV), neutrals, microdroplets and clusters that would sputter and coat the collector (a ~650 mm diameter ellipsoidal multilayer mirror, R~50-60% in-band after degradation). Any reflectivity loss goes straight to dose and throughput.

### Layers of defense
1. **Hydrogen buffer gas** (~1-10 Pa) flows across the collector surface: slows ions through collisions (thermalizes within cm), carries debris away.
2. **Atomic hydrogen cleaning**: EUV photoionizes H$_2$ to H radicals; they react with deposited Sn to form volatile SnH$_4$ (stannane), evacuated: $\\mathrm{Sn}+4\\mathrm{H}\\rightarrow\\mathrm{SnH_4}$.
3. **Magnetic fields / gas curtains** deflect charged particles; tin catchers (cone shape) and fast gas flow remove droplets.
4. **Collector design**: capping layers (Ru, others) resistant to H and Sn; operating temperature control to avoid blistering.
5. **Dynamic gas lock / membranes** between source and scanner, so debris and out-of-band light don't reach the illuminator; spectral purity filter suppresses DUV and IR from the plasma.

### Consequences
- Hydrogen absorbs EUV: ~1-2 Pa-m of H$_2$ costs a few percent of in-band transmission (small but not negligible).
- Hydrogen can damage multilayers (blistering, embrittlement); capping layers are required ([[mosi-multilayer]]).
- The collector is a replaceable consumable; reflectivity degradation tracked per wafer; lifetimes of months, with replacement taking days of downtime.
- Related: [[droplet-generator]], [[lpp-tin-plasma]].

### Practical notes
Hydrogen flow is part of the tool's gas system: flows of tens to hundreds of slm of H$_2$ are consumed, so hydrogen supply and abatement (SnH$_4$ is toxic and unstable) are a facility concern. Fab-level hydrogen use per EUV tool adds to its footprint and drives interest in hydrogen recycling.`,
deep:`### Ion stopping
Tin ions of keV energy lose energy to H$_2$ through collisions over a mean free path $\\lambda_{mfp}=1/(n\\sigma)$ with $n=P/k_BT$. At 3 Pa and 300 K, $n\\approx7\\times10^{20}$ m$^{-3}$; with $\\sigma\\sim10^{-19}$ m$^2$ this gives $\\lambda_{mfp}\\sim1$ cm, so several centimetres of gas thermalize the ions before they reach the collector at ~15-30 cm. The pressure must be high enough to stop debris but low enough that hydrogen absorption of 13.5 nm light stays at a few percent.

### Chemistry
Hydrogen radicals $\\mathrm{H}^*$ near the surface drive $\\mathrm{Sn}+4\\mathrm{H}\\rightarrow\\mathrm{SnH}_4$, whose formation rate depends on Sn film thickness and temperature, with SnH$_4$ decomposing back above ~100 °C; so there is an optimal temperature window and gas flow. Hydrogen also dissolves in Mo/Si and Ru and can blister caps via H$_2$ accumulation at interfaces:
$$\\text{blistering when interfacial } P_{H_2}\\gtrsim\\text{ film adhesion strength}$$

### Frontier
Next-gen collectors with in-situ regeneration, lower tin consumption (smaller droplets), and plasma-facing coatings; designs for 500-1000 W where heat load and debris scale. Open problems: collector reflectance lifetimes beyond 6-12 months at 600 W, and Sn contamination of the reticle and scanner.

### Collector lifetime and contamination budgets
The collector's reflectivity decays through three channels: tin film accumulation (cleaned by H radicals), sputtering/erosion of the capping layer by energetic ions, and blistering or interdiffusion in the multilayer. Reflectance loss compounds into dose and throughput loss, so tool vendors define a replacement criterion (e.g., reflectivity below ~80% of initial). Lifetime is measured in months and tied to laser power and duty. Contamination also threatens the downstream scanner: tin vapor reaching the intermediate focus would deposit on illuminator mirrors, so the dynamic gas lock between source and scanner provides a high-flow hydrogen curtain, and the source-to-scanner interface contains a membrane or filter to block out-of-band DUV and IR radiation from the plasma (an unwanted source of resist exposure). A lasting engineering issue is that hydrogen both protects (removing tin) and attacks (blistering, embrittlement), so the ratio of H radicals to surface temperature and capping choice sets the window.`}
});

// ---------- EUV optics ----------
N({id:'mosi-multilayer', parent:'euvoptics', ord:10, title:'Mo/Si multilayer mirrors', short:'Forty to fifty Mo/Si bilayers (~6.9 nm period) reflect ~70% of 13.5 nm light at near-normal incidence by constructive interference.', tags:'Mo/Si multilayer mirror reflectance 70% Bragg period capping Ru interdiffusion roughness EUV optics',
levels:{
simple:`No ordinary glass lens works at EUV, because everything absorbs the light. Mirrors work instead, but a polished metal surface would reflect almost nothing at normal incidence. The trick is to deposit alternating atom-thin layers of molybdenum and silicon, about 50 pairs, so that the tiny reflections from each boundary add up in step.

The best such mirror reflects about 70% of the light. The mirrors have to be smoother than an atom's width over areas as big as a dinner table.`,
grad:`### Structure
- Period $d\\approx6.9$ nm: Mo ~2.8 nm, Si ~4.1 nm (optimized to include interdiffusion).
- 40-50 bilayers; reflectivity saturates because absorption limits penetration depth.
- Barrier layers (B$_4$C, C) ~0.3-0.5 nm at interfaces reduce MoSi$_2$ interdiffusion and improve R and thermal stability.
- Capping layer (Ru ~2-2.5 nm, sometimes with oxide-resistant alloys) protects from oxidation, hydrogen and carbon.
- Deposition: ion-beam deposition or magnetron sputtering with Å-level thickness control; substrates ULE or Zerodur polished to <0.1 nm RMS roughness.

### Performance
- Peak $R\\approx68$-$70\\%$ at 13.5 nm, ~0.5-0.6 nm FWHM bandwidth (4%); angular bandwidth set by $d$ changes across the mirror, requiring graded multilayers for large-angle mirrors (laterally graded period to match local angle of incidence).
- Per-mirror loss ~30% means a system of ~10-11 reflections transmits only ~2-4% ([[euv-optical-throughput-budget]]).

### Failure modes
Oxidation/carbon growth on the surface (contamination lowers R by 0.1-1%), H-induced blistering ([[debris-h2-mitigation]]), thermal interdiffusion (stack heated by absorbed EUV: absorbed ~30% of 13.5 nm light converts to heat), and mid-spatial-frequency roughness causing flare ([[lens-aberrations-heating]]).

Physics of coherence: [[bragg-condition-euv]]. Why this wavelength: [[why-13-5nm]]. Manufacturing: [[zeiss-euv-optics]].

### Practical notes
Mirror manufacture involves coating over substrates up to ~1 m wide with thickness uniformity of ~0.05% (a few picometres of period), via masks that shape the deposition flux across the substrate. After coating the mirrors are re-measured with EUV reflectometry at a synchrotron-like or lab source to confirm peak wavelength and reflectivity. The capping layer, chosen for hydrogen and oxidation resistance, also slightly reduces peak reflectance.`,
deep:`### Reflectivity model
With coherently adding interfaces, a lossless stack of $N$ bilayers with per-bilayer amplitude reflection $r_b\\approx0.06$ reaches $R=\\tanh^2(N r_b)$, i.e. ~70% at $N\\approx20$. Absorption (Mo $\\beta\\approx0.006$, Si $\\beta\\approx0.002$) limits the number of effective periods to ~20-30, so adding layers beyond ~40-50 gives no gain. Roughness $\\sigma$ and interdiffusion reduce R through the Debye-Waller (Nevot-Croce) factor
$$R\\to R\\,\\exp\\!\\left[-\\left(\\frac{4\\pi\\sigma}{\\lambda}\\right)^2\\right]$$
so for $\\sigma=0.3$ nm the loss is ~7.5%; interface quality at 0.2-0.3 nm is the difference between ~60% and ~70% reflectance.

### Theoretical limit
Ideal Mo/Si with perfect interfaces: ~74-75%. Be/Mo or Ru/Si alternatives have different peaks; none gives >75% at 13.5 nm.

### Frontier
Mo/Si with improved barriers for 0.55 NA high-incidence angles; ruthenium-based high-reflectivity coatings for mid-angle high-NA mirrors; "high-NA graded multilayer with stable 70% R over 6° to 15°"; and alternative multilayers (Ru/Si, Mo/Be) for 6.7 nm. Hyper-NA would need bigger angular acceptance, where Mo/Si bandwidth narrows ([[hyper-na]]).

### Phase and wavefront from the coating
The multilayer is not only a reflectivity element; its phase contributes to the wavefront. A period error of 0.01 nm (0.15%) shifts the peak wavelength by 0.02 nm and the reflected phase by an amount comparable to figure errors of tens of picometres. Therefore, the multilayer's thickness uniformity is specified together with the surface figure, and graded multilayers are measured across the full aperture. At 0.55 NA, local incidence angles range over 6-18 degrees on some mirrors, so the grading profile is aspheric. Another concern is the thermal and radiation stability of the multilayer: absorbed power (each mirror absorbs roughly a third of the incident EUV, and loads are largest near the source) drives interdiffusion over time; diffusion barriers (B$_4$C, C) and low operating temperatures preserve reflectivity. Capping and barrier layers lower initial reflectivity by ~1-3% but are essential for lifetime.`}
});

N({id:'bragg-condition-euv', parent:'mosi-multilayer', ord:0, title:'Bragg condition in EUV multilayers', short:'Constructive interference needs 2d cos(theta) of about one wavelength; the period must be graded across each mirror.', tags:'Bragg condition multilayer period d-spacing angle of incidence graded bandwidth refraction correction',
levels:{
simple:`Each pair of layers in the mirror reflects a faint echo of the light. For the echoes to add up instead of cancel, the layer spacing must match the wavelength and the angle at which the light arrives, like pushing a swing in time with its motion.

Because the light hits different parts of a curved mirror at different angles, the layer spacing is deliberately varied across the mirror surface so every point stays in step.`,
grad:`### Condition
$$m\\lambda=2d\\sqrt{\\bar n^2-\\sin^2\\theta}\\;\\approx\\;2d\\cos\\theta\\left(1-\\frac{\\bar\\delta}{\\cos^2\\theta}\\right)$$
Here $\\bar n=1-\\bar\\delta$ is the period-averaged index ($\\bar\\delta\\approx0.03$ for Mo/Si at 13.5 nm), $\\theta$ is the angle from the surface normal and $m=1$. At near-normal incidence $\\lambda\\approx2d$ minus a refraction correction of a few percent, so $d\\approx6.9$ nm (slightly above $\\lambda/2=6.75$ nm) reflects 13.5 nm.

### Consequences
- **Angular bandwidth:** peak shifts with angle: $\\Delta\\lambda/\\lambda\\approx\\tan\\theta\\,\\Delta\\theta$ so a mirror seeing ±5° around 15° shifts ~2%, comparable to the 4% spectral bandwidth. For large-angle mirrors the period is **laterally graded** (up to several % across the substrate) to match the local ray angle.
- **Spectral bandwidth:** $\\Delta\\lambda/\\lambda\\approx1/N_{eff}\\approx4\\%$ (0.5-0.6 nm FWHM), narrower than the EUV plasma emission band, so reflectivity filters the source.
- **Matching:** mirrors in the train must be matched in peak wavelength, otherwise the product of reflectances falls faster than the single-mirror numbers imply ([[euv-optical-throughput-budget]]).
- **Thermal drift:** heating changes $d$ via expansion/interdiffusion, shifting the peak.

### High-NA impact
At NA 0.55 the mirrors must handle larger incidence-angle ranges, and the central-wavelength tolerance across large optics is a few hundredths of a percent; the demands on deposition uniformity across 400-1000 mm substrates are extreme ([[anamorphic-highna]], [[zeiss-euv-optics]]).

### Practical notes
Because each mirror's peak wavelength depends on local angle, Zeiss designs the grading profile per mirror, and measured reflectivity vs wavelength at several positions is used to verify the coating. The same physics explains why EUV reticles (flat multilayer, ~6 degree CRA) need a spectrum-matching coating period: their peak must align with the optics' peak within ~0.02-0.03 nm.`,
deep:`### Derivation
For a periodic stack, the phase of the wave reflected from successive bilayers differs by $2\\pi\\cdot2d\\,n_{eff}\\cos\\theta_{in}/\\lambda$ where propagation inside the layer uses the refracted angle: $n\\cos\\theta_{in}=\\sqrt{n^2-\\sin^2\\theta_i}$ with $\\theta_i$ measured from the normal. Taking the stack-average index $\\bar n\\approx1-\\bar\\delta$, for small $\\bar\\delta$ and incidence from the normal:
$$m\\lambda=2d\\sqrt{\\bar n^{2}-\\sin^2\\theta_i}\\approx2d\\left(\\cos\\theta_i-\\frac{\\bar\\delta}{\\cos\\theta_i}\\right)$$
Hence the refraction shift $\\Delta\\lambda/\\lambda\\approx-\\bar\\delta/\\cos^2\\theta_i$ is a few percent, which is why the period (6.9 nm) is a bit larger than $\\lambda/2$ = 6.75 nm.

### Angular and spectral acceptance
Dynamical (Darwin) theory gives a relative bandwidth of order $\\Delta\\lambda/\\lambda\\approx 4|r_b|/\\pi$-class, i.e. ~4% for $r_b\\approx0.06$ in the same ballpark as the measured 0.5-0.6 nm FWHM. Absorption broadens and flattens the peak relative to the lossless case.

### Frontier
Aperiodic multilayers designed by optimization for broad angular acceptance at some cost in peak R; period-graded ion-beam deposition with in-situ monitoring; alternative material pairs for steeper angles (Ru/Si, Mo/B$_4$C/Si). Open problem: maintaining >65% reflectivity over a ±12° range for 0.75 NA ([[hyper-na]]).

### Mismatch penalties
The system reflectance is the product of the mirror spectra. If $R_i(\\lambda)\\approx R_0\\exp[-(\\lambda-\\lambda_i)^2/2w^2]$ with $w\\approx0.25$ nm, a set of ten mirrors with peak wavelengths $\\lambda_i$ spread by $\\sigma_\\lambda$ yields an effective bandwidth $w_{sys}=w/\\sqrt{10}$ for perfect matching, and a peak product $\\prod R_0\\,\\exp[-\\sum(\\lambda_0-\\lambda_i)^2/2w^2]$ that falls by ~7% for an RMS peak spread of only $\\sigma_\\lambda\\approx0.03$ nm and by more than half at 0.1 nm. Since the product's bandwidth (~0.2 nm) is narrower than the plasma emission (~1 nm), the system effectively filters the source to a narrow band; this reduces the usable fraction of plasma power but also reduces chromatic effects. Matching also depends on temperature: with thermal expansion of the multilayer period of order $10^{-6}$/K the shift is negligible at 1 K but significant for the heated collector.`}
});

N({id:'euv-optical-throughput-budget', parent:'euvoptics', ord:11, title:'EUV photon budget: from plasma to wafer', short:'Only ~1-4% of source in-band photons reach the wafer; every mirror at ~70% compounds the loss.', tags:'EUV transmission budget mirrors reflectivity intermediate focus pellicle dose power throughput photons',
levels:{
simple:`Imagine a light that dims by 30% each time it bounces off a mirror. After ten bounces, only about one fortieth of the light is left. That is EUV: roughly a dozen mirror reflections between the plasma and the wafer, and each loses a third of the light.

So a source producing hundreds of watts delivers only a few watts of useful light to the wafer, which is why EUV tools are so power-hungry and why even small gains in mirror quality matter.`,
grad:`### The chain (0.33 NA, approximate)
| Stage | Elements | Typical loss |
|---|---|---|
| Plasma to collector to IF | collector R~50-60%, geometry | ~30-50% of in-band 2π reaches IF |
| H$_2$ gas, spectral filter | absorption | ~5-10% |
| Illuminator | ~4 mirrors (field/pupil facets) | $0.7^4\\approx24\\%$ left |
| Reticle | 1 reflection, R~65% | 0.65 |
| Pellicle (double pass) | ~80-90% | ~0.8-0.9 |
| Projection optics | 6 mirrors | $0.7^6\\approx12\\%$ |

Product IF-to-wafer: $\\sim0.7^{10}\\approx3\\%$ before pellicle and gas losses; ~2-4% overall (est.). At 250-400 W at the IF, that is ~5-15 W at the wafer.

### High-NA
Anamorphic six-mirror optics with obscuration-free layout keep the mirror count similar, but larger incidence angles reduce per-mirror R (graded multilayers needed). Throughput specs (175 wph EXE:5200B) require the same 500-600 W-class source ([[anamorphic-highna]]).

### What dose means
$D=30$ mJ/cm$^2$ over 707 cm$^2$ gives ~21 J per wafer ([[stage-dynamics-wph]]). With ~6-10 W at the wafer this lands in the right range for ~200 wph, roughly matching production specs.

### Levers
Mirror reflectance (+1% per mirror gives +10% system), pellicle transmission ([[euv-pellicle]]), source CE ([[prepulse-conversion-efficiency]]), reduced mirror count, resist sensitivity ([[rlsd-tradeoff]]).

### Practical notes
Throughput claims should be read with the dose assumption: ASML quotes wph at 30 mJ/cm$^2$ in specification tables, while customers' production doses on critical layers can be higher, so field throughput is lower than the data-sheet number. Pellicle and EUV-transmission losses also depend on layer type.`,
deep:`### Multiplicative sensitivity
For $m$ reflections of equal reflectance $R$, $T=R^m$. Logarithmic sensitivity: $\\frac{dT}{T}=m\\frac{dR}{R}$. With $m=10$, a gain of 0.01 in $R$ (0.70 to 0.71) increases throughput by $\\approx14\\%$ ($1.0143^{10}$). This is why mirror reflectance, not nominal source power, is often the cheapest path to dose.

### Source requirement
Required wafer power $P_w=\\frac{D\\,A_w\\,\\mathrm{wph}}{3600\\,\\eta_{scan}}$ and $P_{IF}=P_w/T$. For $D=30$ mJ/cm$^2$, $A_w=707$ cm$^2$, wph=200, $\\eta_{scan}=0.75$, $T=0.03$: $P_w\\approx1.6$ W, $P_{IF}\\approx52$ W. Production sources run 5-8x higher because (i) real doses of 40-60 mJ/cm$^2$ on tight layers, (ii) lower real $T$ (~1-2%), (iii) pellicle and gas losses, and (iv) dose-control headroom. Thus 500-1000 W sources are needed for 0.55 NA and 300+ wph targets.

### Frontier
- Fewer-mirror designs (4-5 projection mirrors) at high NA with some DOF penalty.
- Brighter sources with lower etendue loss.
- Alternative: reduce the dose by improving resist absorption (metal-oxide, [[metal-oxide-resist]]), which trades against stochastics ([[photon-shot-noise]]).
- Energy per wafer: EUV exposure uses ~10x the electricity per layer vs DUV immersion (est.), a sustainability issue.

### Where the scanner designers look for gains
Beyond better mirrors, ASML reduces losses via fewer illuminator mirrors (the illuminator uses a 'fly's-eye' facet design that blends field and pupil facets; two mirror stages can be replaced by programmable pupil mirrors), better capping layers that lose less, and shorter optical paths with lower hydrogen absorption. Wafer-side, thinner resist films and lower dose reduce the photon need. Source-side, increasing conversion efficiency from 5-6% to 7-8% would raise power by a third at constant laser power. Each of these changes yields 3-10% throughput gain: this is the nature of the EUV roadmap, which progresses by accumulated percent-level improvements.`}
});

N({id:'zeiss-euv-optics', parent:'euvoptics', ord:12, title:'Zeiss EUV optics: figuring and metrology', short:'Carl Zeiss SMT builds every EUV mirror system; figure errors are specified in tens of picometres RMS.', tags:'Zeiss SMT Oberkochen EUV mirrors figure error picometre ion beam figuring substrate ULE interferometry',
levels:{
simple:`The mirrors in an EUV scanner are the smoothest large objects ever made. If a mirror were scaled up to the size of Germany, its biggest bump would be only a millimetre high. A single German firm, Zeiss, makes them all, polishing and measuring them to a fraction of an atom's width.

After polishing, a beam of ions removes tiny bumps atom by atom, then the multilayer is coated, then everything is measured again, over many weeks, for one mirror.`,
grad:`### Who and what
Carl Zeiss SMT (Oberkochen, Germany) is the sole supplier of EUV projection optics and illuminators for ASML, with coating, assembly and metrology done in-house. Substrates are low-thermal-expansion glass-ceramics (Zerodur from Schott, ULE from Corning).

### Specs (order of magnitude)
- Figure error: <50-100 pm RMS over 0.33 NA mirrors (the largest 0.55 NA mirrors approach ~1 m, est.).
- Mid-spatial-frequency roughness <0.1-0.2 nm RMS (controls flare).
- Surface heat deformation <0.1 nm under ~kW/m$^2$ load via thermal actuation.

### Process
1. Grinding/polishing to nm.
2. **Ion beam figuring (IBF):** a collimated beam sputters sub-nm per pass according to an error map.
3. Interferometric metrology (including null optics, computer-generated holograms) at sub-nm accuracy.
4. Multilayer coating with graded period ([[bragg-condition-euv]]).
5. Final alignment in mounts with active manipulators.

### Why it is a chokepoint
Combines tacit process knowledge, metrology that cannot be bought off the shelf, and clean coating chambers. In 2016 ASML bought a 24.9% stake in Carl Zeiss SMT for EUR 1 billion and committed further R&D funding (per ASML announcements).

High-NA mirrors are larger and anamorphic ([[anamorphic-highna]]). See also [[lens-aberrations-heating]].

### Practical notes
Assembly proceeds in cleanrooms with ~nm-level alignment and the optics are packaged in a vacuum-compatible, thermally controlled frame (the projection optics box). Wavefront is verified with EUV-wavelength interferometry on the assembled column. Mirror lifetime is long because they do not see source debris, but hydrocarbon contamination is monitored and cleaned with atomic hydrogen.`,
deep:`### Error budget in spatial bands
Wavefront error $W$ relates to surface error $h$ at an incidence angle $\\theta$ as $W=2h\\cos\\theta$. A 6-mirror system with equal errors gives $W_{sys}=\\sqrt{6}\\cdot2h\\cos\\theta$. For a system wavefront target of $\\lambda/50\\approx0.27$ nm RMS (13.5 nm/50), $h\\approx0.27/(2\\sqrt6)\\approx0.055$ nm for $\\cos\\theta\\approx1$: a 55 pm figure per mirror, which sets the order of the specification.

Spatial bands:
- Low (figure, periods above ~1 mm): aberrations that shift placement and CD.
- Mid (~1 mm down to ~1 µm): flare, i.e. scattering into the image field.
- High (periods below ~1 µm): reflectance loss and wide-angle scatter.
Total integrated scatter $\\mathrm{TIS}=(4\\pi\\sigma\\cos\\theta/\\lambda)^2$; for $\\sigma=0.1$ nm TIS is ~0.3% per surface at normal incidence.

### Frontier
Metrology below 20 pm; in-situ figure correction ("adaptive" mirrors); manufacturing of metre-class anamorphic aspheric mirrors; 0.75 NA hyper-NA mirror concepts ([[hyper-na]]). Open question: whether mirror figure/yield can scale without driving cost per tool beyond ~$700-720 million (TrendForce est.).

### Calibration, coating and cost
Coating chambers must deposit multilayers on substrates up to ~1 m with sub-0.1% thickness uniformity, after which mirrors are measured at 13.5 nm and, if needed, corrected by ion-beam figuring of the coating itself. Throughout, every step is a yield risk: a mirror with a cosmetic defect or figure error beyond correction may be scrapped after weeks of processing. Mirror counts per tool, tolerances and yield lead to long production times (a high-NA optics column takes many months to assemble), which is one reason that EUV scanner output per year is limited to a few dozen systems by ASML (dozens of NXE systems and a handful of high-NA tools per year, as of 2025-26; est.).`,
},
policy:{who:`Zeiss SMT is the single source of EUV optics; ASML holds a minority stake (~24.9% of Zeiss SMT, 2016 deal) and funds co-development.`, choke:`Mirror figuring to picometres, large-substrate multilayer deposition and metrology are tacit and capital intensive; no alternative supplier exists. Substrates come from Schott (Zerodur) and Corning (ULE).`, china:`China has strong optics research (CIOMP Changchun, Shanghai Institute of Optics) and has demonstrated EUV multilayer mirrors at lab scale; production-class 0.33 NA optics have not been publicly demonstrated (as of 2026).`, controls:`EUV optics and mirrors fall under EU/German dual-use controls and US EAR 3B001 and ECCN 3A/9A parts; Germany and the Netherlands license EUV-related exports.`}
});

// ---------- High-NA ----------
N({id:'anamorphic-highna', parent:'highna', ord:10, title:'Anamorphic optics in High-NA EUV', short:'0.55 NA with 4x magnification across the scan and 8x along it keeps mask-side angles small at the cost of a half field.', tags:'anamorphic high-NA 0.55 4x 8x half field chief ray angle mask shadowing EXE:5000 reticle',
levels:{
simple:`A bigger lens opening in an EUV scanner means light comes off the mask at steeper angles, and because EUV masks work like mirrors, the incoming and outgoing beams start to get in each other's way, and shadows from the mask's raised patterns grow.

ASML's fix is unusual: shrink the pattern four times in one direction and eight times in the other. That keeps the angles on the mask small, but each exposure now covers only half of the usual chip area, so full-size chips need two exposures stitched together.`,
grad:`### The problem at NA 0.55
EUV masks are reflective, so illumination arrives at a chief ray angle (CRA) of ~6° (0.33 NA tool). The mask-side NA is $\\mathrm{NA}/M$. At 4x, $\\mathrm{NA}_{mask}=0.1375$, a cone half-angle of ~7.9°, larger than the 6° CRA: incoming and reflected beams would overlap and be clipped. Increasing CRA to ~11° would aggravate shadowing ([[mask-3d-effects]]) and mirror reflectance loss.

### The anamorphic solution
- **4x in the cross-scan direction (x), 8x in the scan direction (y).**
- Mask-side NA in y: $0.55/8=0.069$ (half-angle ~4°) fits within CRA ~5.4°.
- Field on wafer: 26 mm x 16.5 mm (half of the 26 x 33 mm standard); on the mask, 104 x 132 mm, so existing 6-inch (152 mm) mask blanks still work.
- The reticle stage scans faster (8x the wafer speed in y), stressing stage dynamics ([[wafer-stage-metrology]]).
- Anamorphic six-mirror optics with large aspheric mirrors, the largest EUV optics ever made ([[zeiss-euv-optics]]).

### Consequences
- **Stitching:** large dies require exposing two halves side by side with seam overlay ([[highna-field-stitching]]).
- **Throughput:** half the field per scan; ASML quotes 175 wph for EXE:5200B (vs 110-ish earlier) in its best mode ([[stage-dynamics-wph]]).
- **Mask:** different CD scaling in x and y; OPC must be anamorphic; mask CDs 8x in y make Y features coarser on the mask.
- **Resolution:** $\\mathrm{HP}=24.5\\,k_1$ nm, so $k_1=0.33$ gives ~8 nm half-pitch (16 nm pitch) and the $k_1=0.25$ floor is ~6 nm; production targets are pitches of ~16-20 nm in single exposure.
- **DOF:** ~45 nm or less ([[depth-of-focus]]).

Status: Intel took the first EXE:5000 (2023-24) and EXE:5200B (acceptance reported Dec 2025); ASML positions high-NA volume manufacturing for ~2027-2028 nodes (customer plans vary; check press).

### Practical notes
Anamorphic optics require anamorphic masks and data flows: OPC and mask writing operate at 4x in x and 8x in y, and metrology of the printed field has to correct different scale factors per axis. The EXE:5000 research tools (installed at imec/ASML lab and Intel) validated the platform; EXE:5200B is the production version with higher throughput and better overlay. Customers have discussed using 0.55 NA first on a few critical layers while the remaining layers use 0.33 NA.`,
deep:`### Geometry
Let the object-side numerical apertures be $\\mathrm{NA}_{o,x}=\\mathrm{NA}/M_x$ and $\\mathrm{NA}_{o,y}=\\mathrm{NA}/M_y$. Non-overlap of the illumination and imaging cones at the mask in the plane of incidence requires
$$\\theta_{CRA}>\\arcsin\\!\\big(\\mathrm{NA}/M_y\\big)$$
where $y$ is the plane of incidence (scan direction). With $M_y=8$, $\\arcsin(0.069)=3.9^\\circ$; with isomorphic $M_y=4$, 7.9° would require CRA >8°, leading to larger shadowing and greater loss of multilayer bandwidth.

### Magnification and field
Field size at the wafer is limited by the mask field: $L_{wafer,y}=L_{mask,y}/M_y$. With mask scan length ~132 mm (a 6-inch mask minus margins), $L_{wafer,y}=132/8=16.5$ mm. Hence half field; an 8x isomorphic system on the same mask would have given only a 13 x 16.5 mm (quarter) field. The anamorphic compromise keeps the full 26 mm in x.

### Imaging asymmetries
The pupil is elliptical in effect; the point spread differs in x and y; OPC and mask data must include different mask vs wafer scaling and slightly anisotropic aberrations. Mask 3D effects differ along the plane of incidence (y) and perpendicular (x), so H and V lines print at different best focus (a classic EUV telecentricity issue).

### Alternatives and frontier
Isomorphic 6x/6x on larger masks (9-inch) was considered and rejected because of mask ecosystem costs. Research: anamorphic Hyper-NA ([[hyper-na]]), curvilinear masks to counter anisotropy ([[curvilinear-masks]]), and EUV pellicles compatible with 132 mm fields ([[euv-pellicle]]). Open problem: cost per layer vs 0.33 NA double patterning ([[euv-vs-multipat-cost]]).

### Obscuration-free design and optics count
Reflective projection optics must avoid blocking the beam path. At 0.33 NA the six-mirror design is off-axis with no obscuration; at 0.55 NA a similar six-mirror anamorphic design is possible only because the anamorphic ratio lets the mask-side beam clear the other mirrors, and some of the mirrors have a central hole (obscuration) that is carefully managed. The largest mirror in the 0.55 NA system is far larger than any 0.33 NA mirror, since the beam at the pupil subtends a bigger angle, which is why Zeiss had to build new coating and polishing infrastructure ([[zeiss-euv-optics]]).`}
});

N({id:'highna-field-stitching', parent:'anamorphic-highna', ord:0, title:'Field stitching in High-NA EUV', short:'Two half-field exposures must join with sub-nm seam overlay to build a 26 x 33 mm die.', tags:'stitching half field high-NA seam overlay large die GPU reticle limit design rules stitch area',
levels:{
simple:`Because the high-NA scanner exposes only half of a normal chip-sized area, the biggest chips, like AI accelerators, must be printed in two pieces that meet exactly in the middle. Wires crossing the seam have to line up to a fraction of a nanometre or they open or short.

Designers avoid placing the most delicate circuits across the seam, or they design chips as separate dies from the start, which fits chiplet-based products.`,
grad:`### Why stitching
The EXE field is 26 x 16.5 mm; the maximum die ("reticle limit") is 26 x 33 mm. Anything larger than 16.5 mm along y needs two exposures stitched at a seam, so with 8x mask scale each half is exposed from a different part of the mask or two masks.

### Constraints
- **Seam overlay:** relative placement of the two halves to ~0.5-1 nm; sources: stage repeatability, lens distortion in field edges, mask pattern placement, thermal drift between exposures.
- **CD discontinuity** across the seam from dose and aberration differences.
- **Design rules:** keep-out zones along the seam, wider wires, redundancy; EDA tools add "stitch-aware" routing.
- **Mask:** two masks or one mask with two regions (cost trade-off); mask overlay between halves.
- **Throughput:** two exposures per field doubles scan count.

### Who is affected
AI/GPU dies approaching the reticle limit (NVIDIA, AMD, Google TPU; est.), large SoCs, DRAM mostly unaffected as small dies fit in a half field. Chiplet architectures ([[hybrid]], [[cowos]]) reduce the need to stitch large monolithic dies and are a natural fit with half-field tools.

Related: [[overlay-alignment]], [[anamorphic-highna]].

### Practical notes
The seam location is typically placed along the fold between chiplets or between reticle halves where the design has tolerance; for products near the reticle limit, such as large GPU or networking dies, designers use special seam-aware cells. A related option is to retain 0.33 NA for the full-field layers and use 0.55 NA only for the layers where smaller features are required.`,
deep:`### Seam error budget
For a wire of width $w$ crossing the seam, an overlay error $\\delta$ between halves must satisfy $\\delta\\ll w/2-\\text{(CD tolerance)}$; at 20 nm wires the budget is ~2 nm total, with stitching consuming perhaps half. Independent contributions add in quadrature:
$$\\sigma_{stitch}^2=\\sigma_{stage}^2+\\sigma_{lens}^2+\\sigma_{mask}^2+\\sigma_{thermal}^2$$
Reaching $\\sigma_{stitch}\\lesssim0.7$ nm needs each term well under 0.5 nm.

### Mask placement and distortion
Mask pattern placement errors of a few nm at 8x scale (sub-0.5 nm at wafer) combine with mask heating and chuck-induced deformation (EUV masks are clamped electrostatically), meaning mask metrology and write accuracy are first-order concerns ([[multibeam-mask-writer]], [[maskinsp]]).

### Frontier
Computational stitching: applying correctable per-exposure (CPE) patterns near the seam; design-aware seam placement; alternative of larger-field optics (rejected by cost). Open question: whether chip designers adopt chiplets fast enough that stitching is a niche concern, versus the reticle-limited AI dies of 2027+.

### Seam mechanics in more detail
Stitching has three components: (i) placement of the second exposure relative to the first (stage and alignment), (ii) lens distortion and magnification differences between the two exposures, which depend on the thermal state of the optics and mask, and (iii) mask-level errors including mask-to-mask registration if two masks are used. If both halves come from one mask, mask registration error between regions is the main term, often 1-2 nm at 4x scale. Calibration uses overlay marks placed on the seam, measured post-exposure, to feed correction back to the scanner; the dominant remaining random contribution is the stage position noise at the start of each half-field scan. Product-level validation checks yield of structures crossing the seam (chains of vias and wires with thousands of crossings) and compares them with non-seam structures.`}
});

N({id:'hyper-na', parent:'highna', ord:11, title:'Hyper-NA EUV (0.75 NA)', short:'ASML studies 0.75 NA EUV for the 2030s; the optics, polarization and mask problems are severe and costs could reach ~$700M a tool.', tags:'hyper-NA 0.75 EUV future roadmap ASML polarization mask 3D cost 2030s',
levels:{
simple:`After the current EUV (0.33) and High-NA (0.55) machines comes a possible third generation with an even bigger lens opening, 0.75. That would print features around 5 nanometres, but light would arrive at such steep angles that the mask stops working properly, the mirrors lose reflectivity, and the cost climbs further.

ASML put it on its roadmap in 2024 and it is still only a study. Many experts doubt it will be economical, compared with simply using more passes on existing machines.`,
grad:`### Status
ASML added Hyper-NA to its roadmap in May 2024; target NA 0.75 (0.85 also examined); Zeiss has begun preliminary designs; ASML's former CTO has said NA above 0.7 becomes visible from around 2030. Estimated tool cost ~$720 million (TrendForce estimate; unconfirmed). No tool dates have been committed.

### What 0.75 NA would give
$\\mathrm{HP}=k_1\\lambda/\\mathrm{NA}$: at $k_1=0.3$, ~5.4 nm; pitch ~11 nm vs 16-20 nm for 0.55 NA. A resolution step of ~1.36x.

### Why it is hard
- **Angles:** wafer-side angles reach ~49°; mirror multilayers need huge angular acceptance ([[bragg-condition-euv]]).
- **Polarization:** TM contrast near zero ($|\\cos2\\theta|\\approx0.1$); need polarized EUV, which has no good source ([[polarization-litho]]).
- **Mask 3D and anamorphism:** mask CRA and shadowing worse; masks may need new absorbers or thinner multilayers ([[mask-3d-effects]]).
- **DOF:** ~$\\propto1/\\mathrm{NA}^2$ falls to ~25 nm.
- **Mirror size:** larger obscuration-free optics beyond what Zeiss has demonstrated ([[zeiss-euv-optics]]).
- **Source power:** photon budget needs 1 kW class sources ([[euv-optical-throughput-budget]]).
- **Economics:** compare with single-exposure High-NA plus multi-patterning.

### Alternatives
Wavelength shrink (BEUV 6.7 nm, [[why-13-5nm]]), more patterning steps ([[saqp-spacer]]), or DSA/nanoimprint niches ([[dsa-directed-self-assembly]], [[nanoimprint-canon]]). The consensus is that Hyper-NA's economics depend on logic scaling beyond ~A10 (1 nm class) and DRAM needs.

### Practical notes
The decision on Hyper-NA depends on logic roadmaps beyond 1 nm class and DRAM half-pitch below ~10 nm; some analysts argue that the high cost may push the industry toward more patterning or alternative device architectures (CFET, 3D DRAM) instead. Imec has run studies on resists and masks for a 0.75 NA exposure, and several suppliers are evaluating new absorbers and thinner multilayers.`,
deep:`### Resolution and DOF scaling
$$\\mathrm{HP}\\propto\\frac{1}{\\mathrm{NA}},\\qquad \\mathrm{DOF}\\propto\\frac{1}{\\mathrm{NA}^2}$$
From 0.55 to 0.75: HP shrinks by 0.73x, DOF by 0.54x (e.g., 45 nm to ~24 nm), so resist film thickness falls to 15-20 nm, in line with metal-oxide or dry resists ([[metal-oxide-resist]], [[dry-resist]]).

### Mask-side geometry
Even at 8x magnification in both directions the mask-side NA is $0.75/8=0.094$ (half-angle 5.4°), roughly equal to CRA; at 4x impossible. 8x/8x isomorphic on today's 6-inch mask would give only a quarter-size field (13 x 16.5 mm) unless larger masks (e.g. 9-inch) are adopted, a massive ecosystem change. Hence studies of larger mask formats and of other anamorphic ratios.

### Polarization problem
For two-beam interference at wafer angle $\\theta$, TM fringe contrast is $|\\cos2\\theta|$. With $\\sin\\theta=0.75$, $\\theta=48.6^\\circ$, and contrast ≈0.12; the system would need TE-only illumination, halving available light (~50% loss) unless a polarized source is found. Multilayer mirrors also have polarization-dependent reflectance at steep angles (Brewster-like near 45°), further degrading the tool.

### Frontier
Studies by imec/ASML/Zeiss on lens layouts with fewer obscurations, on mask absorbers, and on resists with sub-3 nm blur. Open question: is the incremental ~1.4x resolution worth a 1.5-2x tool cost and new mask format?

### Alternatives to the obscuration problem
At 0.75 NA, a six-mirror design with a central obscuration is expected, because the beam cone is too wide for off-axis layouts without large mirrors. Obscuration blocks low spatial frequencies, so the image loses contrast at coarse pitches and must be compensated by illumination and OPC. A central obscuration of ~20% by area is tolerable for gratings but affects isolated features. Studies compare variations (anamorphic with different ratios, obscured isomorphic designs) at the same NA, while mask-side CRA constraints limit the choice. The unresolved question is whether these design compromises still leave a net advantage over High-NA with double exposure.`}
});

// ---------- EUV masks ----------
N({id:'euv-pellicle', parent:'euvmask', ord:10, title:'EUV pellicles', short:'A nanometre-thin membrane keeps particles off the mask but must pass ~90% of EUV twice and survive hundreds of degrees.', tags:'EUV pellicle membrane polysilicon carbon nanotube CNT transmission Mitsui ASML particle defects mask protection',
levels:{
simple:`A speck of dust on a mask gets printed on every chip. With ordinary light, a transparent film stretched a few millimetres above the mask keeps dust out of focus. For EUV, the film has to be about as thin as a soap bubble, 20 to 50 nanometres, because EUV is absorbed by almost everything.

That film must let ~90% of the light through twice, survive being heated to hundreds of degrees, and not tear. Making one large enough for a mask is a hard materials challenge.`,
grad:`### Why a pellicle
A particle landing on the mask pattern prints as a repeating killer defect on every die. A pellicle holds particles ~2-3 mm from the pattern, so they lie out of the image plane and are blurred. DUV pellicles are thick polymers; EUV absorbs in everything, so the membrane must be extremely thin and free-standing over ~110 x 140 mm.

### Requirements
- Single-pass transmission >90% (dose penalty is ~$T^2$ since light passes twice, ~80% double-pass at 90% single).
- Thermal tolerance: absorbs ~10-15% in the film at 250-400 W source power; membrane temperature reaches 500-700 °C at 0.33 NA high dose and higher at future powers.
- Mechanical: survive pump-down/vent cycles (pressure differential), acceleration of the reticle stage, hydrogen environment.
- Low scattering/non-uniform transmission (imaging uniformity <0.2-0.5% across field) and no printing defects.

### Technologies
1. **Polysilicon-based (ASML, imec) core with capping**: first production pellicles (~82-88% single-pass transmission, 2019-2021 era); limits at high power.
2. **SiNx / SiC-based** variants.
3. **Carbon nanotube (CNT) pellicles**: Mitsui Chemicals announced CNT pellicles for high-power EUV, targeting >90% T and good power handling; ASML-licensed polysilicon pellicles production by Mitsui (as reported, 2021+). (Check current product status.)
4. Pellicle-less operation: some logic/DRAM fabs run without, relying on mask cleanliness and inspection (cost vs yield trade-off).

### Policy/impact
Pellicle transmission directly costs throughput ([[euv-optical-throughput-budget]]). With 500+ W sources at high NA, thermal survival is the main open problem; high-NA full-field pellicles must cover the anamorphic 104 x 132 mm mask field ([[anamorphic-highna]]). See also [[euvmask]], [[mask-blanks-defects]].

### Practical notes
Pellicles are mounted on a frame ~2-3 mm above the mask and must be removable for mask repair; the frame has vent paths to equalize pressure during vacuum cycling. Qualification covers transmission uniformity (<0.5%), particle adders, thermal cycling and hydrogen exposure. Inspection through the pellicle requires dedicated actinic tools ([[actinic-inspection]]).`,
deep:`### Thermal model
Absorbed power per unit area $q=\\alpha_{abs}I_{EUV}$ with $\\alpha_{abs}\\approx0.05$-$0.15$. The membrane is tens of nm thick and sits in vacuum, so it cools mainly by radiation from both faces:
$$q=2\\varepsilon\\sigma_{SB}\\,(T^4-T_0^4)$$
For an absorbed flux of ~0.3 W/cm$^2$ (est.) and the low emissivity of a thin poly-Si film ($\\varepsilon\\approx0.03$), $T\\approx(q/2\\varepsilon\\sigma_{SB})^{1/4}\\approx1000$ K, which is why high-emissivity capping layers (metal or carbon based) are used even at some transmission cost. CNT films combine high emissivity with good in-plane thermal conduction.

### Transmission physics
$T=\\exp(-\\mu t)$ with $\\mu=4\\pi\\beta/\\lambda$ (single pass). For Si, $\\beta\\approx0.0018$ gives $\\mu\\approx1.7\\ \\mu\\mathrm{m}^{-1}$, so a 40 nm film transmits ~93% from bulk absorption alone. Real pellicles lose more in capping and oxide layers (SiO$_2$, Mo, Ru absorb more strongly), landing in the 85-90% range.

### Failure modes
Hydrogen-induced degradation and recrystallization of poly-Si, buckling from compressive stress, tin deposition from source debris, outgassing, and particle capture at the edges. Pellicle-induced imaging effects: phase non-uniformity and ghost effects.

### Frontier
CNT and graphene-like films, ultra-thin SiC/Ru multilayers, high-emissivity coatings, pellicles qualified for 600-800 W; inspection of the pellicle membrane itself (actinic transmission mapping). Open: whether any membrane survives 1 kW sources at 90% single-pass transmission.

### Imaging and operations
A pellicle slightly changes the imaging: its thickness is only tens of nm, so path-length effects are tiny, but non-uniform thickness or composition creates transmission variations across the field (an apodization) that must stay below ~0.5% to avoid CD non-uniformity, and the membrane scatters a small fraction of light into the flare background. Particles caught on the pellicle are 2-3 mm out of focus; a 50 nm particle on the membrane shifts dose by well under 1% at the wafer, which is why pellicles convert killer defects into negligible ones. Operationally, a pellicle-free flow requires frequent mask inspection and cleaning, each cycle risking damage to the multilayer, and the absence of a pellicle at 0.33 NA has been tolerated in some fabs where particle control is excellent and the dose penalty of ~20% is unattractive. At high NA and 500+ W sources, thermal limits push research toward ultra-thin CNT or SiC-based membranes, and toward pellicle designs with open edges for lateral heat conduction.`,
},
policy:{who:`ASML licenses its pellicle technology; Mitsui Chemicals manufactures EUV pellicles under license and develops CNT versions; imec, Samsung and others research alternatives (as reported through 2025).`, choke:`Large free-standing membranes of 20-50 nm combining >90% transmission and 500 °C+ survivability have very few producers.`, china:`No publicly verified domestic EUV pellicle supply; research groups report CNT and SiNx pellicle concepts.`, controls:`EUV mask consumables and pellicles are mainly covered under dual-use controls tied to EUV equipment; there is no standalone broad ban, but exports to China are limited by license practice.`}
});

N({id:'mask-3d-effects', parent:'euvmask', ord:11, title:'Mask 3D (topography) effects', short:'The absorber is thick compared to the wavelength; shadowing and phase shifts bias CD and shift best focus by pattern orientation.', tags:'mask 3D effect shadowing absorber thickness chief ray angle best focus shift telecentricity H-V bias phase RCWA rigorous',
levels:{
simple:`On an EUV mask, the circuit pattern is made of raised lines of absorbing metal roughly 60 nm tall, and the light arrives at an angle of 6 degrees, from one side. That is like shining a low sun on a wall: the raised lines cast shadows, and the shadows fall differently on lines pointing in different directions.

The result is that horizontal and vertical lines print slightly different sizes and focus at slightly different heights, and software must correct for it.`,
grad:`### Origin
Standard OPC assumes a thin mask (Kirchhoff approximation). At 13.5 nm with absorber thickness $t_{abs}\\approx60$-$70$ nm (TaBN-based), mask features of 4x-scale 40-100 nm, and CRA ~6° (5.4° for high NA) in the plane of incidence, the thin-mask model fails. Rigorous electromagnetic simulation (RCWA, FDTD, waveguide methods) is needed.

### Effects
- **Shadowing/H-V bias:** lines parallel to the plane of incidence (shadowed on one edge) differ in CD from perpendicular lines by 1-2 nm at wafer scale unless corrected.
- **Pattern shift through focus:** telecentricity error causes best-focus offset between orientations and pitches, shrinking the common process window ([[depth-of-focus]]).
- **Phase effects:** the reflected phase from the multilayer vs through-absorber paths depends on pitch and angle, producing non-trivial focus-dependent contrast.
- **Contrast loss:** absorber leakage (~2-4% reflectivity) and multilayer penetration at edges.
- **Asymmetric aberration sensitivity.**

### Mitigations
- **Thinner/lower-n absorbers:** high-k metal absorbers (Ni, Co, Ru-Ta alloys) with ~30-45 nm thickness; reduces shadowing and improves contrast.
- **Attenuated and alternate phase-shifting EUV masks** (still R&D).
- **OPC with rigorous mask models** ([[opc]], [[ilt-computational]]).
- **Source tuning** (SMO with mask 3D, [[source-mask-opt]]).
- **Anamorphic optics** reduce effective CRA ([[anamorphic-highna]]).
- **Lower mask-side NA** or 6° CRA reduction.

Mask blanks and absorbers are discussed under [[mask-blanks-defects]].

### Practical notes
OPC vendors include thick-mask models in EUV flows: either a rigorous model for clips or a fast approximation (boundary-layer or edge-shifted Kirchhoff models with a thin-mask kernel plus corrections). The shadowing bias is partly compensated by biasing mask features by orientation, but the focus shift cannot be fixed by bias alone, requiring source optimization.`,
deep:`### Physics: why thickness matters
Wafer-side image is formed from diffraction orders of a mask whose near field is $E(x)=r(x)\\,e^{i\\phi(x)}$ with complex reflection coefficient that depends on the path: through the absorber twice (attenuation $e^{-2\\mu t_{abs}}$ and phase $e^{i\\,4\\pi \\delta t_{abs}/\\lambda}$) versus bare multilayer. For oblique incidence $\\theta$, the shadow length $\\Delta=2t_{abs}\\tan\\theta\\approx2\\times65\\times0.105\\approx14$ nm on a 4x mask, i.e., ~3.4 nm at wafer scale, a significant fraction of a 16 nm-pitch feature. Orientation dependence arises because shadowing acts only along the plane of incidence.

### Phase and non-telecentricity
The phase difference between the through-absorber path and the bare multilayer path deviates from the ideal $\\pi$ and varies with pitch and angle. This makes best focus depend on pitch and orientation (shifts of tens of nm at 0.33 NA, comparable to a large part of DOF) and the effect is relatively worse at 0.55 NA, where DOF is smaller.

### Absorber materials
Need high extinction $k$ with small $n$ difference: TaBN ($n\\approx0.95$, $k\\approx0.03$) versus Ni ($k\\approx0.07$) or Co ($k\\approx0.07$). Thinner absorbers (30 nm) have greater transmission leakage, but alloys (e.g., Ta-Co, Ru-Ta) are in test. Etch of new absorbers is a challenge ([[etch]]).

### Frontier
ML surrogates for rigorous simulation, curvilinear masks with mask 3D-aware ILT ([[curvilinear-masks]]), phase-shift EUV masks with 30% attenuation, and low-n absorbers; open: manufacturing with defect-free blanks and new absorber etch/repair.

### Wafer-level signatures
Mask 3D effects appear on wafers as differences in CD between horizontal and vertical lines (the 'H-V bias'), asymmetric line-end pull-back, and best-focus shifts by orientation that reduce the overlapping process window to a fraction of each pattern's own window. Engineers quantify the impact as the 'telecentricity error', the angular offset of the best-focus plane, and plot Bossung curves for each orientation. Counter-measures often combine thinner absorber stacks, orientation-specific mask bias and source shape changes (e.g. asymmetric sources compensating the 6 degree illumination).`}
});

N({id:'mask-blanks-defects', parent:'euvmask', ord:12, title:'EUV mask blanks and multilayer defects', short:'A blank is a 152 mm ULE plate with 40 Mo/Si bilayers; a 1 nm bump buried in the stack can print.', tags:'EUV mask blank multilayer defect buried phase defect ULE substrate Hoya AGC 6025 flatness defect mitigation compensational repair',
levels:{
simple:`An EUV mask starts as a slab of special glass that barely expands when heated, coated with about 80 ultra-thin layers of molybdenum and silicon so it acts as a mirror. Any speck or bump hidden in those layers, even a single nanometre high, will print on the wafer.

There are very few firms that can make blanks clean enough, and checking them takes specialized tools that use EUV light itself.`,
grad:`### Structure
- **Substrate:** 6025 format (152 x 152 x 6.35 mm) low-thermal-expansion material (ULE from Corning, or AGC's glass-ceramic), polished to <0.1 nm roughness and ~30 nm flatness (peak-to-valley, front side).
- **Multilayer:** 40 Mo/Si bilayers (period ~6.9 nm), Ru cap.
- **Absorber:** TaBN-based ~60-70 nm; antireflection layer for inspection (DUV, 193/257 nm).
- **Backside conductive coating** (CrN) for electrostatic chuck.
- **Resist/hard mask layers** on top for patterning.

### Defect types
1. **Pits and bumps in the substrate**, amplified or smoothed by multilayer deposition ("buried phase defects").
2. **Particles** during multilayer deposition (ion beam sputtering).
3. **Absorber pattern defects** (opaque/clear).

A phase defect of height ~1-2 nm and width ~50 nm can modulate reflected phase enough to print; EUV masks cannot be repaired by conventional means for multilayer defects.

### Mitigation
- Defect-free blank supply (the goal is zero printable defects per blank; actual specifications are proprietary).
- **Defect avoidance/compensation:** shift the pattern at write time so defects hide beneath absorber ([[maskwrite]]), or modify the absorber pattern around the defect.
- **Repair:** e-beam repair of absorber; compensational repair for multilayer defects.
- **Inspection:** actinic blank inspection ([[actinic-inspection]]).

### Supply
Hoya and AGC supply most EUV mask blanks (est.), with smaller players and in-house efforts; Corning supplies ULE glass. Photomask shops: Photronics, Toppan, DNP, plus captive shops at TSMC, Intel and Samsung. High-NA blanks need lower defectivity and flatness.

### Practical notes
A mask shop receives blanks with a defect map (position and size) from the blank maker, and the pattern is shifted or rotated to place defects under absorber. This requires the blank's fiducial marks and the writer to register to ~100 nm. Inspection after patterning checks for new defects, and the shop may choose repair or compensation. Mask life is limited by cleaning cycles, which erode the Ru capping layer.`,
deep:`### Phase defect physics
A bump of height $h$ in the multilayer, replicated through $N$ layers with some smoothing, causes a local reflected phase change $\\Delta\\phi\\approx\\frac{4\\pi h_{top}}{\\lambda}\\cos\\theta$ where $h_{top}$ is the surface height of the replicated defect. For $h_{top}=1$ nm: $\\Delta\\phi\\approx0.93$ rad ($\\sim53^\\circ$), significant. The bump FWHM $w$ matters through the optical transfer function: printability threshold is determined by $h_{top}$ and $w$, with smaller $w$ (<30 nm) filtered by the 4x demagnifying imaging (mask-side resolution cutoff).

### Smoothing
Ion-assisted deposition smooths small defects: $h_{top}\\approx h_0\\,e^{-N d/\\ell_s}$ for high spatial frequencies with smoothing length scale $\\ell_s$; therefore substrate pits of ~3 nm may be reduced to ~1 nm at the top, while large-width bumps persist.

### Inspection sensitivity
High-volume manufacturing requires zero printable defects across a ~104 x 132 mm pattern area, so blank defectivity and detection sensitivity limit mask yield and cost. Quantitative defect-density figures are proprietary and not stated here.

### Frontier
Substrate-level repair, in-line multilayer inspection (lightweight actinic scatterometry), High-NA blanks with thinner multilayers and new absorbers ([[mask-3d-effects]]), and AI-assisted defect classification. Open problem: reaching zero printable defects at 8x anamorphic masks for 0.55 NA with 600-800 W power.

### Cleaning and lifetime
EUV masks are cleaned repeatedly during production, and the Ru capping layer, only 2-3 nm thick, is gradually eroded by chemicals, hydrogen radicals and the EUV exposure itself. Contamination (carbon growth, oxidation) lowers reflectivity by up to a few percent over time and can be removed by hydrogen cleaning but with some cap loss. Mask lifetime is therefore tied to total exposure dose and number of cleaning cycles; expensive blanks make mask lifetime a cost-of-ownership factor. In a pellicle flow the pellicle protects against particle adders, and the mask is cleaned less often, extending lifetime.`,
},
policy:{who:`Hoya (Japan) and AGC (Japan) are the main EUV mask blank suppliers (est.; neither discloses shares); Corning (US) supplies ULE substrates; AGC also makes glass-ceramic substrates.`, choke:`Defect-free multilayer deposition (ion beam deposition) and ultra-flat substrates are concentrated in a few Japanese and US firms; blank qualification requires actinic inspection from a single vendor.`, china:`Domestic EUV blank supply is not publicly verified; some Chinese research groups report multilayer mirror deposition at lab scale.`, controls:`Japan and the Netherlands control EUV-related equipment; EUV blanks and related items may require licenses to China under Japanese METI and US EAR rules (scope changes over time).`}
});

N({id:'actinic-inspection', parent:'maskinsp', ord:10, title:'Actinic EUV mask and blank inspection', short:'Inspecting an EUV mask with 13.5 nm light is the only way to find buried multilayer defects; Lasertec dominates the tools.', tags:'actinic inspection EUV mask Lasertec ACTIS ABICS AIMS Zeiss KLA aerial image 13.5 nm defect',
levels:{
simple:`Most inspection tools shine ordinary ultraviolet light on a mask and look for flaws. But the worst EUV mask flaws are buried inside the mirror layers, and ordinary light barely sees them. Only inspecting with the same 13.5 nm light that the scanner uses reveals which flaws will actually print.

These tools are rare, expensive and difficult to build, and one Japanese company, Lasertec, has dominated them. Because each tool costs tens of millions of dollars, only a handful exist outside Japan, mostly at leading fabs and mask shops.`,
grad:`### Tool types
| Tool | Role | Notes |
|---|---|---|
| Actinic blank inspection (Lasertec ABICS) | Find buried defects in blanks before patterning | Dark-field at 13.5 nm |
| Actinic patterned mask inspection (Lasertec ACTIS A150) | Inspect the patterned mask and pellicle-covered mask | Introduced ~2023 for HVM; bright/dark-field imaging |
| Aerial image metrology (Zeiss AIMS EUV) | Emulates the scanner's illumination/NA to see what prints | Review/qualification tool |
| Non-actinic DUV (193/257 nm) inspection (KLA, Lasertec) | Fast patterned-mask inspection, e-beam review | Cannot see all multilayer defects |
| E-beam mask inspection (NuFlare, others) | High-resolution absorber defects | Slow |

### Why actinic
Multilayer defects are phase objects; their printability depends on wavelength-specific optics. Actinic light reveals phase defects directly and provides the repair/compensation data ([[mask-blanks-defects]]).

### Constraints
- Needs a 13.5 nm source with high brightness (compact LPP or plasma/EUV sources) and reflective (Schwarzschild or multilayer) optics ([[mosi-multilayer]]).
- Throughput: hours per mask.
- Pellicle-covered inspection requires transmission through the pellicle ([[euv-pellicle]]).
- Cost: tens of millions of dollars per tool.

### Context
Lasertec reached large market cap partly because actinic tools became needed for EUV volume production. Competitors: KLA's patterned-mask platform (non-actinic), Zeiss for aerial imaging. Related: [[maskinsp]], [[inspect]].

### Practical notes
Actinic patterned-mask inspection has two modes of use: during mask qualification (finding printable defects before shipment) and at periodic re-qualification in the fab (finding contamination, pellicle defects and haze). Review of flagged sites is done with an aerial-image tool like AIMS EUV, which emulates the scanner's NA and illumination, providing a printability verdict, and with SEM for absorber defects. The limiting factors for cycle time are source brightness and the number of review sites.`,
deep:`### Signal model
Dark-field actinic inspection images the light scattered by a defect. In the weak-defect limit the scattered amplitude is proportional to the phase perturbation $\\Delta\\phi=4\\pi h/\\lambda$, so scattered power scales as $\\Delta\\phi^2\\propto h^2$ times a size-dependent form factor:
$$S_{defect}\\propto\\left(\\frac{4\\pi h}{\\lambda}\\right)^2\\,|\\tilde g(w)|^2$$
where $\\tilde g$ is the Fourier transform of the defect's lateral profile. Detectability requires $S_{defect}$ to exceed the roughness-induced speckle background by a threshold. A 0.2 nm bump gives $\\Delta\\phi\\approx0.19$ rad, detectable by 13.5 nm light; at ~1 nm the defect is printable and scatters strongly.

### Source brightness
Throughput scales with brightness $B$ (W/mm$^2$/sr) at the inspection wavelength: needs $B\\sim$ 100s W/mm$^2$/sr within 2% bandwidth, delivered by laser-produced or discharge plasma sources, or synchrotron/HHG research tools.

### Frontier
Actinic inspection of high-NA anamorphic masks (different angles of incidence), pellicle-in-place inspection, high-harmonic-generation (HHG) lab sources, ptychographic imaging, and AI-based defect classification. Open: matching printability predictions to wafer results at sub-20 nm defect sizes.

### Optics and illumination of an actinic tool
An actinic inspection tool has an EUV light source (a compact plasma source, often discharge or laser produced, with a few watts of in-band power at most), an illuminator with multilayer mirrors, and a Schwarzschild-type or other reflective objective with magnification of 100x or more projecting the mask onto a detector (a back-thinned CCD or TDI sensor sensitive to EUV, or a scintillator coupled to a visible camera). Dark-field illumination blocks the specular reflection so that only scattered light from defects reaches the detector. The system runs in vacuum with the mask held in an electrostatic chuck, much like the scanner. Because there is no demagnification of the optical train comparable to the scanner's 4x, the resolution of the actinic tool is set by its objective NA and is adequate for detecting phase defects a few nm high and tens of nm wide, not for reproducing the pattern as the scanner sees it (that is the job of aerial-image tools such as AIMS EUV).`,
},
policy:{who:`Lasertec (Japan) is the leading and, for blanks, effectively sole commercial supplier of actinic EUV mask inspection (ABICS for blanks, ACTIS for patterned masks); Zeiss (AIMS EUV) and KLA play adjacent roles. Exact shares are not published.`, choke:`A single vendor supplies tools needed to qualify EUV masks and blanks; source brightness and 13.5 nm optics are specialized.`, china:`No verified Chinese actinic mask inspection tool in production; research efforts exist in Chinese labs, and domestic fabs rely on imports (as of 2026, est.).`, controls:`Japanese METI controls cover EUV-related inspection equipment under its 2023 additions; the US EAR also controls related mask inspection and metrology.`}
});

// ---------- Mask writing and computational lithography ----------
N({id:'mask-error-enhancement', parent:'masks', ord:10, title:'Mask error enhancement factor (MEEF)', short:'At low k1 a 1 nm mask CD error becomes 2-4 nm on the wafer (after demagnification), tightening mask specs.', tags:'MEEF mask error enhancement factor CD uniformity demagnification low k1 mask specification',
levels:{
simple:`A mask is a four-times-enlarged stencil of the chip pattern, so a 4 nm error on the mask should become only a 1 nm error on the wafer. At the smallest feature sizes, though, the optics amplify mask errors instead of shrinking them: a 4 nm mask error may become 3 nm on the wafer, not 1.

That amplification, the mask error enhancement factor, means masks must be made with atomic-scale accuracy, which is why mask writing is expensive.`,
grad:`### Definition
$$\\mathrm{MEEF}=\\frac{\\partial\\,\\mathrm{CD}_{wafer}}{\\partial\\,(\\mathrm{CD}_{mask}/M)}$$ where $M$ is the reduction (4 for most; 8 in one axis for high NA).
For large features, MEEF $\\approx1$. For isolated lines and contacts at low $k_1$, MEEF reaches 2-4; dense line-space at $k_1\\sim0.3$ typically ~1.5-2.

### Why it exceeds 1
Image blur: when feature size nears $\\lambda/\\mathrm{NA}$, the aerial image is a smoothed version of the mask where the mask edge position changes the integrated intensity near the threshold nonlinearly. Features smaller than the resolution limit (contacts, line ends) are especially affected, as corners round and the image slope is small.

### Consequences
- **Mask CD uniformity** spec of ~1 nm (4x scale) 3σ for advanced layers.
- **Mask write** precision, MRC (mask rule checks), and repair/inspection capability ([[maskwrite]], [[maskinsp]]).
- **Mask cost:** more beams, more shots, slower writes ([[multibeam-mask-writer]]).
- **OPC** deliberately reduces MEEF where possible via assist features ([[sraf-assist-features]]).
- At EUV, MEEF plus mask 3D adds pattern-dependent bias ([[mask-3d-effects]]).

### Budget
Wafer CDU = $\\sqrt{(\\mathrm{MEEF}\\cdot\\sigma_{mask}/M)^2+\\sigma_{dose}^2+\\sigma_{focus}^2+\\sigma_{resist}^2}$ in quadrature. Typical $\\sigma_{mask}/M$ ~0.2-0.3 nm in the best case. High-NA 8x scaling in y helps the y-direction.

### Practical notes
MEEF is measured with a mask CD series (typically ±2-4 nm steps in mask CD) printed through focus and dose, and fitted as the slope of wafer CD versus mask CD/M. Fabs record MEEF for each critical pattern class and feed it into the mask specification: a pattern with MEEF 3 and a wafer CD budget of 0.5 nm requires mask CD uniformity of 0.17 nm x M (about 0.7 nm at 4x), which drives write, etch and metrology requirements.`,
deep:`### Relation to image slope
Assume resist threshold. A mask edge shift $\\delta m$ (wafer scale) shifts the position of the iso-intensity contour by $\\delta x=\\delta I/ (dI/dx)$ with $\\delta I$ the intensity change at the old edge. For a dense grating at best focus the amplitude change from the edge shift is proportional to the first-order diffraction coefficient, so
$$\\mathrm{MEEF}\\propto\\frac{1}{\\mathrm{NILS}}\\cdot\\frac{\\partial\\ln I}{\\partial\\ln w_{mask}}$$
and as NILS (normalized image log-slope) drops with $k_1$, MEEF rises. Empirically MEEF rises steeply as $k_1$ falls below ~0.35.

### Linear and nonlinear regimes
For contacts MEEF is quadratic in the area: area $\\propto w^2$ so $d\\ln A/d\\ln w=2$, plus nonlinear thresholding, giving MEEF $>2$ typical. Line ends and tips have 2D MEEF >4 in worst cases.

### Frontier
Statistical MEEF-aware OPC and mask data preparation; mask-process correction (MPC) to cancel e-beam proximity, fogging and etch loading effects; curvilinear masks reduce MEEF hotspots through smoother shapes ([[curvilinear-masks]]). Open: mask CD metrology below 0.5 nm accuracy.

### MEEF for different pattern types
Approximate MEEF at k1 ~ 0.3-0.35: dense lines 1.2-1.8; isolated lines 1.5-2.5; line ends 3-6 in the longitudinal direction; contact holes 2-4 (higher for isolated holes). These values are pattern-specific, so OPC engineers monitor the distribution of MEEF across a design and treat patterns with MEEF > 3 as hotspots. Mask-side variation includes mask CD error (global and local), line edge roughness on the mask (random, transferred with MEEF), and the effect of mask corner rounding. In EUV, mask roughness at the absorber edge scales into wafer LER by roughly MEEF/4 with additional contributions from the multilayer, which is a driver for improving the quality of mask patterning and etch.`}
});

N({id:'sraf-assist-features', parent:'opc', ord:10, title:'Sub-resolution assist features (SRAF)', short:'Thin non-printing lines next to isolated features make them diffract like dense ones, widening focus latitude.', tags:'SRAF assist features scattering bars OPC isolated dense bias focus latitude forbidden pitch inverse',
levels:{
simple:`Isolated lines print worse than lines in a crowd, because a crowd's regular spacing helps the optics. Designers therefore add thin helper lines next to isolated shapes on the mask. The helpers are too thin to print themselves but they trick the light into treating the line as part of a crowd.

Today, software places these helpers automatically, and they now look more like smooth, flowing shapes than simple bars.`,
grad:`### Principle
An isolated feature has a broad diffraction spectrum, so little energy lands within the lens pupil at off-axis illumination, giving low NILS and small DOF. SRAFs placed at ~the pitch where diffraction is constructive effectively restore periodicity. Width is kept below the print threshold (~0.2-0.3x the main feature, or ~50-60 nm at 4x on masks for ArF; <10 nm at wafer scale for EUV).

### Rules and models
- **Rule-based SRAF** (scatter bars): placed by lookup tables vs. distance to neighbors.
- **Model-based SRAF:** use image-based guidance (inverse lithography derived "SRAF guidance maps", Synopsys, Siemens, ASML-Brion).
- **ILT-generated SRAF:** freeform, curvilinear ([[ilt-computational]], [[curvilinear-masks]]).

### Trade-offs
- **Printability risk:** SRAFs close to threshold print as defects; must stay robust through focus/dose.
- **Mask complexity:** SRAF slivers raise MEEF and mask writing/inspection burden ([[mask-error-enhancement]], [[maskwrite]]).
- **Forbidden pitches:** certain pitches cannot have SRAFs placed consistently, creating process-window holes.
- **EUV:** SRAF benefit is smaller because EUV pitches are relaxed and mask 3D effects intervene; used mainly on contact and via layers and at high NA ([[mask-3d-effects]]).

Works together with illumination ([[illumination-shapes]]) and SMO ([[source-mask-opt]]).

### Practical notes
SRAF width is limited by mask manufacturing (typically 30-50 nm at 4x for DUV/EUV), which translates to wafer sizes of ~8-12 nm at 4x reduction: a hard limit that is reached when the pitch demands thinner assists. Assist features are also inspected, and any assist that prints (a "SRAF print") is a killer defect, so the process window is verified with SRAF-printing checks over the full focus-dose range.`,
deep:`### Fourier view
For an isolated space of width $w$ the mask spectrum is $\\tilde m(f)\\propto\\mathrm{sinc}(\\pi w f)$, continuous in $f$, with low amplitude at the off-axis pupil points chosen for dense lines. Adding SRAFs at spacing $p$ and width $s$ makes
$$\\tilde m(f)\\to\\tilde m_{main}(f)+\\sum_k\\tilde m_{SRAF}(f)\\,e^{-2\\pi i k p f}$$ whose lattice sum concentrates energy at $f=n/p$, the same pupil points as a dense grating, enhancing the intermediate-frequency components and giving DOF similar to the dense case.

### Optimization
The SRAF placement can be derived from the inverse-lithography solution ("SRAF guidance map"): the gradient of the cost with respect to mask transmission shows where adding clear/opaque area improves the image, and the optimum is extracted as ridges in that map. Constraints: width above MRC minimum, spacing, SRAF-to-main distance, non-printing margin $\\ge$ x% dose/focus.

### Frontier
Curvilinear freeform SRAFs, AI placement (fast, hotspot-aware), EUV-specific SRAF placement with a stochastic-defect penalty in the cost function, and interplay with negative-tone development. Open: SRAF repeatability across mask writers at <20 nm mask features ([[multibeam-mask-writer]]).

### Placement rules and printing margin
For a main feature of CD $w$ and an isolated environment, first assist placed at roughly the distance where its first-order diffraction is in phase with the main feature's, i.e. near $\\lambda/[2\\,\\mathrm{NA}(1+\\sigma)]$ for the illumination in use, with second and third assists at multiples of that. The assist width $s$ must satisfy $s<s_{print}$, where $s_{print}$ is the width at which the assist begins to print under the worst dose and focus (typically $\\sim0.3\\,\\lambda/\\mathrm{NA}\\times k$ with $k\\approx0.2$-$0.25$), and above the mask manufacturing minimum $s_{MRC}$. The window between $s_{MRC}$ and $s_{print}$ narrows with tighter pitch and with EUV's low contrast tolerance; when it closes, SRAFs are dropped and the design moves to relaxed layouts or multiple exposure. At EUV the assist budget is also limited by the stochastic dose: SRAFs that steal light from the main feature reduce the useful image slope and raise stochastic failure probability.`}
});

N({id:'ilt-computational', parent:'opc', ord:11, title:'Inverse lithography technology (ILT)', short:'Treat the mask as millions of free pixels and optimize them by gradient descent to print the target through the whole process window.', tags:'ILT inverse lithography OPC pixel optimization gradient Hopkins SOCS curvilinear mask computational lithography full chip',
levels:{
simple:`Conventional correction nudges the edges of shapes on the mask until the printed result looks right. Inverse lithography does something more radical: it starts from the wafer pattern wanted and works backwards, asking a computer which mask, even one with odd curved shapes, would produce it best.

The calculation is enormous, because a chip has billions of shapes and every pixel counts, so it took cheap, massively parallel computing (GPUs) to make this practical for whole chips.`,
grad:`### The inverse problem
Imaging is $I=\\mathcal{A}(M)$ (a nonlinear map from mask to aerial image, with resist model $R$). ILT solves
$$\\min_{M}\\;\\big\\|R(\\mathcal{A}(M))-T\\big\\|^2+\\lambda_{reg}\\,\\mathcal{R}(M)$$ (T = target; $\\mathcal{R}$ regularizes for mask manufacturability and smoothness), over a pixelated mask (~1-2 nm pixels at wafer scale), typically with a sigmoid resist model to make it differentiable, evaluated over several focus/dose conditions.

### How it differs from OPC
| | Rule/model-based OPC | ILT |
|---|---|---|
| Degrees of freedom | edge fragments movement | free pixels |
| Output | Manhattan polygons | curvilinear shapes + SRAFs |
| Compute | moderate | 10-100x higher |
| Quality | good | best process window |
| Mask | VSB e-beam writable | requires multibeam / mask rules |

### History
Brion Technologies (acquired by ASML in 2007) and Luminescent were early ILT pioneers; Siemens EDA (formerly Mentor), Synopsys and ASML-Brion currently sell ILT. Early ILT was limited to hotspots because of compute and mask write times.

### Enablers
- GPU acceleration ([[culitho-gpu]]).
- Multibeam mask writers ([[multibeam-mask-writer]]) and curvilinear mask rule checking ([[curvilinear-masks]]).
- Machine-learning initialization and surrogate models.

### Uses
Full ILT on critical layers (contacts, vias, DRAM cell arrays, cut layers) at 7 nm and below, mask 3D-aware ILT for EUV ([[mask-3d-effects]]), SMO ([[source-mask-opt]]).

### Practical notes
Production ILT is rarely "pure": flows start from OPC results or rule-based SRAF seeds, run constrained ILT iterations, and then run verification (lithography rule checks, process-window analysis, mask rule checks). A major cost is verification and mask data volume; curvilinear shapes require new MRC, mask inspection and mask-process correction ([[curvilinear-masks]]). EDA vendors report 10-30% better process windows on hard layers.`,
deep:`### Fast imaging model
The SOCS (sum of coherent systems) expansion of the Hopkins TCC gives $I(\\mathbf r)=\\sum_{k=1}^{K}\\sigma_k\\,|h_k\\otimes M|^2$ with $K\\sim10$-$30$ kernels. The gradient of a cost $\\mathcal{C}=\\sum_{\\mathbf r}(Z-T)^2$ with $Z=\\mathrm{sig}(a(I-I_{th}))$ is
$$\\frac{\\partial\\mathcal{C}}{\\partial M}=\\sum_k\\sigma_k\\,2\\,\\mathrm{Re}\\!\\left\\{h_k^{\\star}\\otimes\\!\\left[\\frac{\\partial\\mathcal{C}}{\\partial I}\\,(h_k\\otimes M)\\right]\\right\\}$$ requiring $2K$ FFT convolutions per iteration, per process corner. Tens to hundreds of iterations are used, making the cost scale as $O(K\\,N\\log N\\cdot\\mathrm{iter})$ per tile.

### Constraints
Mask manufacturability enters as constraints (MRC): minimum width/space/curvature radius, and write time; ILT initial guess from OPC results prevents local minima. Nonconvexity yields local solutions, with sensitivity to initialization.

### Frontier
- Neural-network ILT (learned mask generators, e.g., "GAN-OPC", flow-based), differentiable resist+etch models.
- Co-optimization of mask 3D, stochastics, and OPC.
- Full-chip curvilinear ILT as production flow at leading fabs by 2025-2027 (adoption varies by company; limited public information).
Open problems: verification of curvilinear masks, mask data volume (hundreds of GB to TB), and runtime guarantees ([[opc]]).

### Local minima, regularization and mask rules
The ILT cost surface is non-convex. Gradient descent with a good initialization (e.g. from OPC output or from a rule-based SRAF seed) converges to a local minimum acceptable for manufacturing. Regularizers enforce smooth boundaries (total variation, curvature penalties), minimum feature and space (mask rule check) and limited complexity. Multi-objective cost functions weigh the target edge placement, process window (focus-exposure) and contrast, and the mask manufacturability. Heuristics then clean up the pixel result into a polygon or spline description with limited vertices. In practice the final product is often a compromise between lithographic optimum and mask-data feasibility, and the margin between them has shrunk as mask writers and MRC engines improved.`}
});

N({id:'culitho-gpu', parent:'ilt-computational', ord:0, title:'GPU-accelerated computational lithography (cuLitho)', short:'NVIDIA cuLitho moves OPC and ILT onto GPUs, claiming ~40x speedups so fabs can afford curvilinear masks.', tags:'cuLitho NVIDIA GPU computational lithography TSMC ASML Synopsys OPC ILT speedup mask synthesis',
levels:{
simple:`Preparing the mask for a modern chip is a giant calculation. TSMC used to need tens of thousands of ordinary computer processors to do it for each new design.

In 2023 NVIDIA released software called cuLitho, which runs those calculations on graphics processors (the same kind used for AI). NVIDIA says a few hundred GPU systems can do the work of tens of thousands of CPU systems, using much less electricity, so chipmakers can try more advanced mask shapes in reasonable time.`,
grad:`### What it is
cuLitho is a CUDA library for computational lithography primitives (FFT-based imaging, ILT, OPC iterations, mask rule checks), announced at GTC in March 2023 with TSMC, ASML and Synopsys as launch partners. Subsequent integration: Synopsys Proteus (OPC/ILT), ASML Brion's Tachyon, TSMC production deployment (reported 2024), and later collaborations with others (reported).

### Claims (NVIDIA, 2023-2025; vendor claims, not independently audited)
- ~40x faster for curvilinear flows and ~10-20x for OPC vs CPU.
- ~350 H100 GPU systems (or 500 DGX H100) could replace ~40,000 CPU systems at a fab, cutting power from ~35 MW to ~5 MW.
- Enables full-chip curvilinear ILT within feasible turnaround (days to hours).

### Why GPUs suit this
Lithography simulation = batched 2D FFTs of mask tiles with many kernels, ideal for GPU throughput and memory bandwidth. Cost shifts from CPU farms (hundreds of racks) to a smaller GPU cluster ([[cluster]], [[power]]). Mask synthesis ("tape-out to mask data") is on the critical path to fab cycle time.

### Implications
- Makes ILT and curvilinear masks economically viable ([[curvilinear-masks]]).
- Allows rigorous (slow) mask 3D and stochastic models in the loop ([[mask-3d-effects]], [[stochastic-defects]]).
- Strengthens NVIDIA's position in fab infrastructure and ties EDA vendors to GPU architectures.

Related: [[opc]], [[ilt-computational]].

### Practical notes
GPU adoption in OPC flows also changes the economics of mask-data prep: tape-out to mask-data turnaround drops from weeks to days, which affects the cost of respins. Foundries have also used the freed compute for more accurate (rigorous) models. Vendors other than NVIDIA (AMD, in-house accelerators) are less visible in this domain; software lock-in to CUDA is a consideration.`,
deep:`### Computational cost model
Full-chip tile count $N_t=A_{chip}/A_{tile}$; per tile per iteration cost $\\approx2K\\,\\mathcal{F}(n_{px})$ FFTs where $\\mathcal{F}(n)\\sim5n\\log_2 n$ flops. For a 600 mm$^2$ die at 1 nm pixels, one layer has ~$6\\times10^{14}$ pixels. With $K=20$ kernels (forward and adjoint FFTs, ~40 transforms), ~100 flops per pixel per transform, 100 iterations and 3 process corners, the total is of order $10^{21}$ flops, i.e. ~$10^3$ GPU-hours per layer at ~$10^{14}$ effective flop/s (order of magnitude). Hundreds of layers and repeated design iterations explain fab-scale GPU clusters. FFTs are usually memory-bandwidth bound, so algorithmic changes (tile fusion, mixed precision, kernel pruning) matter as much as raw flops.

### Accuracy vs speed
Mixed precision (FP16/FP32) requires care: resist thresholding is sensitive near edges; validation compares to CPU golden models with sub-0.1 nm CD agreement.

### Frontier
Neural surrogate models of mask 3D and resist inside GPU loops; differentiable full-stack lithography (from layout to etched profile); multi-GPU domain decomposition across tiles; EDA vendors porting ILT kernels to GPU. Open: reproducibility and sign-off qualification when the compute stack changes (tape-out criteria must be re-qualified), and vendor lock-in.

### What is accelerated, and what is not
The FFT-heavy convolutions in model-based OPC, ILT and SMO accelerate well, as does large-scale simulation of aerial images. Less amenable are the irregular tasks of geometric processing (fragmentation, polygon Boolean operations, mask rule checking on complex shapes, layout hierarchies), and I/O of multi-terabyte layouts. Vendors therefore split flows: GPUs handle the dense numerical kernels, and CPUs handle geometry and orchestration, with data movement as a bottleneck. Speedups reported by users thus depend on the fraction of runtime in accelerated kernels (Amdahl's law), which explains why headline factors for ILT (40x) are larger than overall flow speedups (often several times).`},
policy:{who:`NVIDIA (cuLitho) works with TSMC, ASML (Brion) and Synopsys; Siemens EDA (Calibre) and others run their own GPU ports. Computational lithography is concentrated in ASML-Brion, Synopsys, and Siemens EDA.`, choke:`High-end GPU hardware and mask synthesis software are both export-controlled in different forms; EDA/OPC software encodes decades of foundry-specific models.`, china:`Chinese foundries use imported EDA OPC tools or domestic developments (e.g., Empyrean, Primarius; OPC-specific domestic tools less mature, est.); access to advanced GPUs is restricted.`, controls:`Advanced GPUs and some EDA software are subject to US EAR controls (e.g., ECCN 3A090/4A090 for GPUs; EDA controls introduced 2025, later modified).`}
});

N({id:'curvilinear-masks', parent:'maskwrite', ord:10, title:'Curvilinear masks', short:'Smooth, curved mask shapes from ILT print better than Manhattan polygons but need multibeam writers and new data formats.', tags:'curvilinear mask ILT multibeam writer MRC data volume OASIS.MASK mask data prep freeform',
levels:{
simple:`Mask patterns have long been built from straight horizontal and vertical edges because that is what the mask-writing machines could draw. But the light itself does not think in right angles, so the best possible mask has smooth, curved outlines, like a blob with flowing edges.

Computing such masks became feasible with GPUs, and writing them became feasible with new multi-beam machines, so curvilinear masks are now entering production for the hardest layers.`,
grad:`### Why curves
Inverse lithography yields freeform shapes with 5-20% larger process windows than Manhattan OPC. Curved edges reduce corner rounding losses, reduce the need for many tiny jogs, and make SRAFs more efficient ([[ilt-computational]], [[sraf-assist-features]]).

### Challenges
1. **Writing:** variable-shaped-beam (VSB) writers approximate curves with many rectangles/trapezoids (shot count explodes, write times of days). Multibeam writers write pixel-based dose maps independent of shape complexity ([[multibeam-mask-writer]]).
2. **Data volume and formats:** Manhattan masks use OASIS/MEBES; curvilinear data (splines, piecewise polygons) can reach TB; SEMI standardization effort for curvilinear representation (OASIS.MASK, 2020s).
3. **Mask rule checking (MRC):** curvature radius, minimum width/space for curves.
4. **Inspection and metrology:** defect inspection and CD-SEM on curved edges, mask-to-wafer verification ([[maskinsp]]).
5. **Mask process correction:** pattern-dependent e-beam proximity, fogging and etch loading corrections.
6. **Verification:** lithography checking on non-Manhattan layouts.

### Adoption
Leading logic/DRAM fabs use curvilinear masks on selected critical layers (contacts/vias, EUV layers) since ~2022-24 with growing share; reports from TSMC, Samsung, Intel and photomask shops (Photronics, Toppan, DNP). EDA: Synopsys, Siemens, ASML-Brion, NVIDIA cuLitho ([[culitho-gpu]]).

### Why it matters
Curvilinear masks plus freeform sources extend EUV and DUV by lowering $k_1$ effectively at modest cost, relieving some need for High-NA or multiple patterning ([[rayleigh-k1]]).

### Practical notes
Fabs have begun adopting curvilinear OPC on EUV contact and via layers because of the strong benefit in process window, and mask shops have invested in multibeam writers and MPC. The industry also developed standards for curvilinear data (OASIS-based extensions) and inspection recipes tolerant of curved features, though adoption is still maturing. Cost per mask is higher when data volume and write time rise.`,
deep:`### Why curvature reduces MEEF-induced loss
A near-optimal mask for a contact under partially coherent imaging is a smooth blob surrounded by faint rings (an assist halo), because the optimum maximizes image slope at the target edge. Approximating such shapes by polygons requires small chord (sagitta) deviations: at 4x scaling a ~1 nm wafer-scale accuracy means ~4 nm on the mask, so segments must be short and vertex counts balloon, with full-chip layers reaching of order $10^{11}$-$10^{12}$ vertices (est.).

### Representation
Curvilinear data represented as polygons with fine segmentation (~$10^{11}$-$10^{12}$ vertices), as splines (compact but computation-heavy), or as rasterized pixel maps: the multibeam writers consume pixel dose maps natively, so rasters of ~10-20 nm mask-scale pixels become the native data (with 4x area scaling, wafer pixel 2.5-5 nm).

### Mask process correction (MPC)
The blurred e-beam point-spread function (forward scattering ~ 10-20 nm, backscatter 10 µm) is deconvolved to correct dose per pixel; MPC for curved shapes is solved by iterative dose modulation:
$$D_{opt}=\\arg\\min_D\\left\\|\\mathrm{PSF}\\otimes D-\\mathrm{target}\\right\\|^2$$

### Frontier
Standardized curvilinear formats, GPU-based MRC and inspection, ML-based mask-to-wafer simulation, high-NA anamorphic curvilinear ILT. Open: mask repair for curved features and reliable CD metrology.

### Verification and inspection of curved shapes
Mask inspection tools compare the mask image against a simulated or database image; curved shapes require rendering from spline or fine polygon data, which needs more computation, and tolerance bands must follow the pattern's curvature. Mask CD-SEM metrology measures edge placement along contours rather than at a few gauges, producing contour-based comparisons to the design (edge placement error maps). Mask repair is also harder: repair rules assume rectilinear defects, whereas curvilinear patterns need contour-based repair recipes. These supporting tools matured slowly relative to ILT software, which explains the lag between ILT's availability and its use in volume production.`}
});

N({id:'multibeam-mask-writer', parent:'maskwrite', ord:11, title:'Multibeam mask writers', short:'Hundreds of thousands of parallel e-beamlets write the mask pixel by pixel in roughly constant time regardless of complexity.', tags:'multibeam mask writer IMS Nanofabrication NuFlare MBM e-beam 262144 beamlets write time VSB Intel TSMC',
levels:{
simple:`Writing a mask used to be like drawing with a single fine pen, one shape at a time, and curvy, complicated patterns took days. A multibeam writer is like a printer with 260,000 pens that draw at once, each pen turned on or off by a tiny electrode.

Because it paints pixel by pixel, a complex pattern takes about as long as a simple one, around ten hours, which is why it unlocked curved mask shapes.`,
grad:`### Architecture (IMS Nanofabrication MBMW)
An electron source illuminates an aperture plate array (APA) with 512 x 512 = 262,144 holes; a blanking array (a CMOS chip with an electrostatic blanker per beamlet) turns each beamlet on/off; a ~200x demagnifying column at 50 keV images the beamlets onto the mask with beamlet sizes of order 10-20 nm. The stage scans the mask under the beam in swathes while each pixel is dosed with a specified gray level (a few discrete gray levels per pixel). Total current is of order a microampere (est.).

### Competitors
- **IMS Nanofabrication** (Vienna, Austria): MBMW-101, Gen 3 for EUV; owned majority by Intel (Intel sold minority stakes to Bain Capital and TSMC in 2023).
- **NuFlare (Japan, Toshiba group):** MBM-1000/2000 multibeam writers, using different beam arrays ([[maskwrite]]).
- Legacy VSB writers (NuFlare EBM, JEOL) remain used for less critical layers.

### Advantages
- **Write time** roughly independent of pattern complexity (~10 h for EUV masks).
- **Better CD uniformity/LER** due to ~10 nm beam blur and dose gray levels.
- Enables curvilinear masks ([[curvilinear-masks]]).
- Reduces MEEF-related errors via accurate sub-5 nm placement ([[mask-error-enhancement]]).

### Limits
Throughput vs resolution trade-off, resist sensitivity, data transfer rate (Tbit/s pixel data streaming to the blanker array), mask heating, and cost (tens of millions each). Related policy items below.

### Practical notes
Write time is roughly constant per mask (about 10 h for advanced EUV masks) at fixed dose, and increases with resist dose for sub-resolution accuracy. Multibeam write also enables a single-pass writing scheme with multiple overlapping passes to average out beam errors, which improves CD uniformity and placement. Data throughput is substantial: the pixel data stream has Tbit/s class bandwidth to the blanker chip.`,
deep:`### Throughput and dose
Write time is
$$t=\\frac{A_{mask}\\,D}{I_{tot}}$$
with patterned area $A\\approx104\\times132$ mm$^2\\approx137$ cm$^2$, resist dose $D\\sim100\\ \\mu$C/cm$^2$ (chemically amplified e-beam resist) and total beam current $I_{tot}$. The required charge is ~13.7 mC; writing in 10 h (36,000 s) needs an average current of ~0.4 $\\mu$A, i.e. only a few pA per beamlet across 262,144 beamlets. Because the beamlets are individually weak, electron-electron (Coulomb) interactions within each beam are small, which is a major reason multibeam writers achieve low blur at 50 keV; total column current still limits blur at the crossovers, favoring short columns and high energy.

### Gray-level dosing
Edge positions finer than the pixel grid are set by dose weighting of overlapping pixels: with a resist/beam point-spread width $\\beta$, a dose change $\\delta D/D$ moves the edge by roughly $\\beta\\,\\delta D/D$ times a factor of order one, so sub-nm edge placement needs dose accuracy near 1%.

### Frontier
Larger beamlet arrays (>1 million), higher current for lower write time on High-NA masks (larger patterned areas and more complex shapes), and better stitching. Open: write time is nearly constant, but data preparation (MPC, fracturing) becomes the dominant turnaround cost ([[culitho-gpu]]).

### Beam placement, overlap passes and error averaging
Each beamlet has an individual placement error (typically sub-nm after calibration) and a dose error; to average them out, the mask is written with multiple interleaved passes in which each pixel is exposed by different beamlets, so the effective dose error scales as $\\sigma_D/\\sqrt{n_{pass}}$ at a cost of write time proportional to passes only if the total dose is fixed. Typical writers use 4-8 passes. Mask heating from the 50 keV electron dose raises substrate temperature by tens of mK to a few K, causing pattern placement drift; the system uses fast thermal compensation and temperature-controlled stages. Finally, writer accuracy has to match the 8x anamorphic scaling of high-NA masks, where mask-scale features in the scan direction are larger but the field is bigger (132 mm), so pattern placement accuracy over the long axis is specified to ~1-2 nm 3σ at the mask, requiring stage metrology comparable to that of a scanner ([[wafer-stage-metrology]]).`},
policy:{who:`IMS Nanofabrication (Vienna; majority-owned by Intel with Bain Capital and TSMC holding minority stakes since 2023) and NuFlare Technology (Japan) supply multibeam mask writers; only these two vendors make production multibeam machines for advanced EUV masks.`, choke:`Production-class multibeam e-beam columns with CMOS blanking arrays are a duopoly; writer performance gates mask quality for curvilinear/EUV layers.`, china:`No verified Chinese multibeam mask writer in production; domestic mask shops rely on imported VSB/multibeam tools (est.).`, controls:`E-beam mask writers fall under US EAR (ECCN 3B001/3B991 family), Austrian/EU dual-use rules and Japan METI lists; licenses are needed for advanced systems to China.`}
});

// ---------- Resists and stochastics ----------
N({id:'car-resist', parent:'resist', ord:10, title:'Chemically amplified resists (CAR)', short:'One photon releases one acid that then triggers hundreds of chemical reactions during a bake; the workhorse resist from KrF to EUV.', tags:'chemically amplified resist CAR photoacid generator PAG PEB deprotection TMAH quencher NTD tBOC acid',
levels:{
simple:`Light alone is too weak to change a resist film quickly. Chemically amplified resists use a trick: a photon creates a single molecule of acid, and during a gentle bake that one acid molecule acts as a catalyst, snipping hundreds of chemical bonds in the surrounding polymer. The snipped polymer dissolves in the developer, forming the pattern.

That amplification makes the resist very sensitive, which is vital because EUV light is scarce, but the acid wanders a little, which blurs the final pattern.`,
grad:`### Components
- **Polymer** with acid-labile protecting groups (tBOC, acetal, adamantyl esters) that make it insoluble; deprotected form is soluble in aqueous base (TMAH 2.38%) or, in negative-tone development (NTD), the protected form dissolves in an organic solvent.
- **Photoacid generator (PAG):** sulfonium/iodonium salts; photolysis yields a strong acid (e.g., triflic or perfluoro-sulfonic).
- **Quencher (base):** neutralizes stray acid, controls diffusion and contrast.
- Surfactant, solvent, sometimes photodecomposable base.

### Process
Spin coat (20-60 nm for EUV, ~80-100 nm for ArF) → soft bake → expose → **post-exposure bake (PEB, 90-130 °C, 60 s)** where acid diffuses and catalyzes ~100-1000 deprotection events → develop → rinse.

### EUV differences
Photon energy 92 eV ionizes the polymer, releasing secondary electrons (low-energy, 10-80 eV, ranges ~2-5 nm) that excite PAG; acid yield per absorbed photon is ~2-4. Resist absorption is low (~4-5 µm$^{-1}$, so ~15% of photons absorbed in 30-40 nm), motivating higher-absorption designs ([[metal-oxide-resist]]).

### Trade-offs
Sensitivity vs blur vs line roughness: more amplification means more acid diffusion ([[acid-diffusion-blur]]) and larger LER ([[ler-lwr]]). See [[rlsd-tradeoff]] and [[photon-shot-noise]].

Historic: IBM invented CAR in the 1980s (Ito, Willson) for KrF; adopted for 248 nm DUV in the 1990s; ArF CAR uses acrylate polymers (no aromatic groups, which absorb 193 nm).

Typical EUV CAR formulations are based on hydroxystyrene or methacrylate polymers with PAGs at 5-15 wt%; dose-to-size is 30-60 mJ/cm$^2$ for 28-32 nm pitch lines.`,
deep:`### Reaction-diffusion model
Acid concentration $A(\\mathbf r,t)$ obeys
$$\\frac{\\partial A}{\\partial t}=\\nabla\\!\\cdot\\!\\big(D_A(P)\\nabla A\\big)-k_q\\,A\\,Q,$$ with quencher $Q$ and local polymer-dependent diffusivity $D_A$; deprotection extent $P$ obeys $\\partial P/\\partial t=-k_{amp}\\,A\\,P$ (first order in acid and protected sites). Acid diffusion length $L_d=\\sqrt{2D_At_{PEB}}\\approx5$-$10$ nm sets the blur. Catalytic chain length is limited by acid loss to quencher and trapping (~$10^2$ events).

### Stochastics
Photon absorption, PAG ionization and acid-site positions are Poissonian; local statistics matter: a 10 x 10 nm pixel absorbs only a few hundred photons at 30 mJ/cm$^2$, so relative fluctuations in deprotection are of order 6% or more ([[photon-shot-noise]]).

### Developer and dissolution
Dissolution rate $R(m)$ vs deprotected fraction $m$ is steeply nonlinear (Mack model) $R=R_{max}\\frac{(a+1)(1-m)^n}{a+(1-m)^n}+R_{min}$, so the contrast $\\gamma$ determines how much blur and noise converts into edge roughness.

### Frontier
Polymer-bound PAG (reduces acid diffusion, increases uniformity), photo-sensitized CAR (PSCAR), non-chemically amplified resists, metal-containing CAR hybrids, and thinner films for high NA. Open question: whether CAR can meet sub-12 nm HP at acceptable dose or whether metal-oxide and dry resists will take over ([[dry-resist]]).

### Why polymers, and sensitivity
Polymer-based resists offer film-forming quality, etch resistance via aromatic or alicyclic groups, and molecular-weight tunability. A hydroxystyrene (PHS) backbone gives good EUV absorption relative to acrylates because of its oxygen content, but acrylate-based platforms offer different dissolution and etch trade-offs. The dissolution step itself has molecular-scale randomness: polymer chain sizes of 5-10 nm are comparable to the printed features, so random chain dissolution contributes roughness, which motivates low-molecular-weight resists, molecular glasses and polymer-bound PAG formulations. Post-develop processing (rinse, thermal flow, smoothing etch) is used to cut roughness further, but each adds a CD shift that must be controlled.`}
});

N({id:'acid-diffusion-blur', parent:'car-resist', ord:0, title:'Acid diffusion and secondary-electron blur', short:'Acid diffusion (~5-10 nm) and secondary-electron scattering (~2-5 nm) blur EUV images and set a floor on resolution and roughness.', tags:'acid diffusion secondary electron blur resist resolution PEB quencher electron scattering EUV photoelectron',
levels:{
simple:`When EUV light hits the resist, it kicks out fast electrons that spray a few nanometres sideways and trigger chemistry where the light never hit. Afterwards, during baking, the acid molecules wander further, a few nanometres more.

Together these effects smear the edge of every line by a few nanometres, which is a big fraction of a 15 nm-wide line. So controlling this blur is as important as having good optics.`,
grad:`### Two blur mechanisms
1. **Photoelectron/secondary-electron blur.** An absorbed 92 eV photon ejects a photoelectron (~80 eV) that generates ~3-5 secondary electrons of 10-80 eV that excite or ionize PAG sites. Range in resist ~2-5 nm (thermalization length), giving an effective blur $\\sigma_e\\approx1.5$-$3$ nm that depends on resist composition and density.
2. **Acid diffusion in PEB.** Diffusion length $L_d\\approx5$-$10$ nm (CAR) controlled by bake temperature/time, polymer glass transition, quencher and PAG anion size (bulky anions diffuse less).

### Why it matters
The image is the optical aerial image convolved with the resist blur (Gaussian of $\\sigma_{blur}\\approx3$-$5$ nm). For a 16 nm pitch image, blur comparable to $p/4$ strongly reduces modulation. The effective NILS is reduced:
$$\\mathrm{NILS}_{eff}\\approx\\mathrm{NILS}_{opt}\\,e^{-2\\pi^2\\sigma_{blur}^2/p^2}$$ for a sinusoidal image of pitch $p$ (Gaussian blur attenuation).

### Control levers
Bulky or polymer-bound PAG, higher quencher loading (cost: sensitivity), lower PEB temperature, metal-oxide resists with less diffusion (no mobile acid, [[metal-oxide-resist]]), thinner films, higher resist density.

### Consequences
Blur ties resolution to dose ([[rlsd-tradeoff]]); line roughness correlation length is set by blur; stochastic defect probability rises as NILS falls ([[stochastic-defects]]).

### Measured values and trends
Reported effective blur values for EUV CAR are about 3-5 nm (Gaussian sigma, combining electron and acid effects), with metal-oxide resists at ~2-3 nm and the target for sub-16 nm pitch below ~2.5 nm. Higher quencher loading, lower PEB temperature and bulky PAG anions reduce blur but also reduce sensitivity, the RLS triangle again ([[rlsd-tradeoff]]). Blur is extracted by fitting measured CD versus pitch and dose to calibrated resist models.`,
deep:`### Convolution model
Effective latent image $L(x)=I(x)\\otimes G_e\\otimes G_{diff}$ where $G$ are blur kernels. For a grating of pitch $p$, a Gaussian blur $\\sigma$ multiplies the first-harmonic amplitude by $\\exp(-2\\pi^2\\sigma^2/p^2)$. Example: $p=32$ nm and $\\sigma=4$ nm gives $\\exp(-0.31)=0.73$ (27% contrast loss); at $p=16$ nm gives $\\exp(-1.23)=0.29$, a 71% loss. Hence the extreme dependence on blur at high NA.

### Electron physics
Photoelectron energy $E_{pe}=h\\nu-\\phi\\approx92-5$ eV; inelastic mean free path in organic material is of order 1 nm in the 30-100 eV range, so electrons thermalize within a few nm; secondary electrons below the ionization threshold (~8-10 eV) can still cause dissociative electron attachment to PAGs.

### Frontier
Direct measurements by scanning-probe, ptychographic and neutron reflectivity to resolve acid diffusion; molecular dynamics of polymer glasses at nanometre scale; blur-free resists (nanoparticle, molecular glass, inorganic). Open question: the fundamental limit on electron blur in carbon-rich vs metal-rich resists ([[dry-resist]]).

### Beyond a single Gaussian
Real blur is not Gaussian: secondary-electron deposition has a heavy tail (a few percent of energy deposited 5-10 nm from the absorption site), and acid diffusion in a glassy polymer is anomalous (position-dependent, dependent on local free volume). Two-component kernels ($\\sigma_1\\approx1.5$ nm, $\\sigma_2\\approx6$ nm with weights 0.8/0.2) fit data better, and the tail matters for contrast at low-modulation features such as isolated spaces and line ends. Reaction-diffusion simulators include the electron cascade (Monte Carlo of photoelectron and secondary-electron transport), PAG sensitization via electron attachment, acid diffusion with quencher neutralization, and deprotection kinetics; they predict LER and stochastic failure in addition to nominal CD. Calibration experiments use thin bilayer films, in which an acid-generating layer lies adjacent to a deprotectable layer, to measure diffusion length directly, and electron-beam or low-energy electron exposures to measure the electron-driven contribution.`}
});

N({id:'metal-oxide-resist', parent:'resist', ord:11, title:'Metal-oxide (tin-oxo) resists', short:'Tin-based inorganic resists absorb EUV several times better than polymers and permit thin, low-blur films for high-NA.', tags:'metal oxide resist MOR Inpria JSR tin oxo cluster EUV absorption negative tone high NA thin film',
levels:{
simple:`Ordinary resists are plastic, made of carbon, hydrogen and oxygen, which are nearly transparent to EUV. A metal-oxide resist contains tin atoms, which swallow EUV photons much more efficiently, so a very thin film can capture enough light and give a crisp, low-blur pattern.

This type was pioneered by a small company called Inpria, bought by Japan's JSR in 2021, and is now a leading candidate for the finest layers.`,
grad:`### Chemistry
Organotin oxo-hydroxo clusters (e.g., Sn$_{12}$ cages with organic ligands). EUV exposure cleaves Sn-C bonds (ligand loss via secondary electrons) and promotes condensation to a Sn-O-Sn network that is insoluble: **negative tone**. Develop in organic solvent or aqueous base (tuned by chemistry).

### Advantages
- **Absorption:** tin has a high cross-section at 13.5 nm; film absorption ~3-4x higher than CAR (est.) so a 15-20 nm film absorbs as much as 40-50 nm of CAR.
- **Thin films** enable high aspect ratio control and are compatible with ~40-45 nm DOF in high-NA ([[depth-of-focus]]).
- **Low blur:** no mobile acid; compact clusters (~1-2 nm), so edge roughness can be lower at a given dose.
- **Etch resistance** (hard mask-like) allows very thin resist and reduced pattern collapse.

### Challenges
- **Cost** and supply of organotin precursors; metal contamination control (tin in fabs).
- **Defects/microbridges** with solvent development.
- **Sensitivity vs LER** trade-off ([[rlsd-tradeoff]]).
- **Process integration:** new track chemistry, rinse, tin-containing waste, and tool (scanner/track) contamination controls.

### Adoption
Reported at leading memory/logic makers for EUV layers at ~28-30 nm pitch and below, and strong candidate for high-NA ([[anamorphic-highna]]). Competing: CAR ([[car-resist]]) and dry-deposited resists ([[dry-resist]]). Supplier landscape: [[japan-resist-suppliers]].

Typical film thickness is 15-25 nm and dose-to-size for ~28-32 nm pitch lines is 25-45 mJ/cm$^2$ in published results (company-dependent; est.), with development in a solvent that dissolves the unexposed organotin clusters.`,
deep:`### Absorption model
Dose absorbed fraction $\\eta=1-e^{-\\alpha t}$ where $\\alpha$ is the linear absorption coefficient. For CAR $\\alpha\\approx4.5\\ \\mu\\mathrm{m}^{-1}$ ($t=40$ nm: $\\eta\\approx16\\%$); for Sn-oxo $\\alpha\\approx15$-$20\\ \\mu\\mathrm{m}^{-1}$ (est.), $t=20$ nm gives $\\eta\\approx26$-$33\\%$. Absorbed photons per unit area determine shot noise: $\\sigma_N/N=1/\\sqrt{\\eta D A/E_{ph}}$ so higher $\\eta$ at fixed dose improves statistics ([[photon-shot-noise]]).

### Mechanism
Photoelectron-driven ligand loss, with each absorbed photon causing multiple Sn-C cleavages; condensation is thermally promoted during post-exposure bake. Because exposure chemistry is local (no diffusion), the edge position follows the electron energy-deposition profile ($\\sigma\\sim1$-$2$ nm).

### Frontier
Metal selection (Sn, Hf, Zr, Sb, Bi, Te) to tune absorption and sensitivity; positive-tone metal-oxide chemistries; mixed organic-inorganic hybrids; and fab-contamination mitigation. Open problem: reaching $<$ 20 mJ/cm$^2$ with $<$ 2 nm LWR at 16 nm pitch, which would meet high-NA targets.

### Why thin films matter
Thin resist films have three advantages beyond absorption: they reduce the aspect ratio of printed lines (a 16 nm line with 20 nm height has aspect ratio 1.25, versus 2.5 for 40 nm), which avoids capillary collapse during rinse-dry; they reduce the needed depth of focus; and they minimize standing waves and secondary-electron blur due to shorter path length. The price is lower etch budget: the resist must transfer its pattern into an underlayer or hard mask, requiring etch selectivity, which tin oxide offers through its inorganic nature (it etches slowly in fluorine and oxygen plasmas, but well in halogen chemistries). Another benefit is predictable absorption: metals have element-specific absorption at 13.5 nm; tin has an unusually high cross-section (several times that of carbon-rich polymers), so adding even modest metal content changes the photon budget. Research also explores hybrid films with tin or hafnium nanoparticles, and spin-on metal-containing underlayers that increase secondary-electron yield into the resist, a mechanism known as 'secondary electron enhancement'.`,
},
policy:{who:`Inpria (Corvallis, Oregon; acquired by JSR in 2021 for about $514M) pioneered commercial tin-oxo resists; Lam Research (dry deposition), Samsung/imec research and other chemical suppliers are active. JSR was taken private in 2024 by a Japan Investment Corporation-led consortium.`, choke:`High-purity organotin precursors and metal-contamination-free supply chains are limited; fab acceptance of tin-containing chemistry is a gating item.`, china:`Chinese resist makers focus on KrF/ArF; no verified production-grade EUV metal-oxide resist (as of 2026).`, controls:`EUV resist materials are not broadly controlled, but Japan has used export restrictions on photoresist in the past (2019 Korea case; see [[japan-resist-suppliers]]).`}
});

N({id:'dry-resist', parent:'resist', ord:12, title:'Dry (vapor-deposited) resist', short:'Lam Research deposits and develops a tin-based EUV resist in vacuum with no spin coating or wet developer.', tags:'dry resist Lam Research Aether vapor deposition dry develop EUV tin organometallic no solvent',
levels:{
simple:`Normal resist is a liquid spun onto a wafer and washed away with a liquid developer. A dry resist is instead laid down like a vapor coating inside a vacuum chamber, the way other thin films are made, and after exposure it is removed by a gas-phase etch rather than a liquid.

Lam Research, the equipment company, introduced it in 2020 with ASML and imec. It promises thinner, more uniform films, less chemical waste, and potentially lower EUV dose.`,
grad:`### Process
1. **Dry deposition:** a tin-containing organometallic precursor and a co-reactant (e.g., water vapor) react in a CVD/ALD-like chamber to deposit a thin film (~10-20 nm) of organotin oxide on the wafer ([[cvd]], [[ald]]).
2. **EUV exposure:** same patterning chemistry as metal-oxide resists: ligand loss and condensation.
3. **Dry develop:** a plasma/gas-phase chemistry (halide-based) removes unexposed (or exposed) regions selectively, with no liquid developer ([[etch]]).
Lam markets this as the "Aether" dry resist system.

### Claimed advantages (company/industry reports)
- Better thickness uniformity and conformality, tunable composition.
- Lower dose (sensitivity improvements reported up to ~2x at the same LER) and higher absorption ([[metal-oxide-resist]]).
- No spin-coat waste, lower material use and reduced solvent-related defectivity (no pattern collapse from capillary forces during wet development).
- Compatible with thin films for high-NA ([[depth-of-focus]]).

### Challenges
- New equipment and process flow inside the fab (not only a track chemistry swap).
- Throughput and cost of ownership of dry deposition and dry develop steps.
- Tin contamination and chamber cleaning.
- Competition from wet metal-oxide resists and incumbents.

### Industry status
Reported in development and qualification at leading DRAM and logic makers with ASML/imec collaboration; adoption timing for high-volume use is uncertain (check current announcements). Related: [[resist]], [[stochastic-defects]]. Because the film is deposited rather than spun, its thickness can be set to within a fraction of a nm and graded in composition, and film density can be tuned independently of solvent chemistry.`,
deep:`### Why no capillary collapse
Pattern collapse in wet development arises from capillary pressure $\\Delta P=2\\gamma\\cos\\theta/s$ between adjacent lines of space $s$; for water ($\\gamma=72$ mN/m) and $s=8$ nm, $\\Delta P\\sim18$ MPa for a perfectly wetting liquid, enough to bend high-aspect-ratio lines. Dry develop eliminates the liquid-vapor interface so aspect-ratio limits ($\\sim3$:1 for wet) can be relaxed.

### Chemistry
Deposition proceeds by ligand exchange/condensation: $\\mathrm{R}_n\\mathrm{SnX}_{4-n}+\\mathrm{H_2O}\\rightarrow$ Sn-O-Sn network with residual R groups providing EUV sensitivity. Dry develop uses a halogen-based gas chemistry that forms volatile tin halides from one tone of the film; the exact chemistry is proprietary, but the selectivity between exposed and unexposed regions sets the contrast, and ratios well above 10:1 are needed.

### Statistics
Tunable density and absorption allow $\\eta$ up to ~30% within 15-20 nm film; combined with lower blur this changes the shot-noise limit ([[photon-shot-noise]]).

### Frontier
In-situ monitoring, hybrid wet/dry flows, other metals, and integration with underlayer/hard-mask stacks. Open question: whether dry resist's cost per exposed wafer layer is competitive once tool count and cycle time are included.

### Process-flow comparison with wet resist
A wet flow uses a track tool (coat, bake, develop, rinse) with chemical delivery and waste streams, and a clean separation between litho and etch modules. A dry flow shifts coating and develop into vacuum clusters, closer to deposition and etch hardware, which changes fab layout and tool utilization; throughput per chamber must match scanner output (about 150-200 wafers/hour for EUV), which means multiple chambers per scanner. Integrated vacuum transfer from deposition to a dry develop chamber after exposure is not possible (the scanner sits between), so the film is exposed to ambient between steps; queue-time limits and film stability are therefore process parameters. Proponents expect lower total cost despite equipment investment because of reduced material use and defectivity; skeptics point to uncertain throughput and integration. Adoption decisions are made on a layer-by-layer basis.`},
policy:{who:`Lam Research is the primary developer of commercial dry resist (collaboration with ASML and imec); other equipment makers and resist vendors pursue related approaches.`, choke:`Requires unique deposition/dry-develop hardware plus tin precursor supply; few suppliers worldwide.`, china:`Chinese etch/deposition equipment makers (AMEC, Naura) develop general tools; no verified EUV-grade dry resist capability (as of 2026).`, controls:`Equipment is subject to US EAR and allied controls on advanced node tools; materials are mostly uncontrolled.`}
});

N({id:'japan-resist-suppliers', parent:'resist', ord:13, title:'Photoresist industry: JSR, TOK, Shin-Etsu and peers', short:'Japanese firms supply roughly 90% of advanced photoresist (est.), including nearly all EUV resist; this concentration became a policy lever in 2019.', tags:'photoresist JSR TOK Tokyo Ohka Shin-Etsu Sumitomo Fujifilm DuPont Dongjin market share Japan Korea export restriction 2019 EUV resist',
levels:{
simple:`Photoresist is the light-sensitive coating on every wafer, and a handful of Japanese companies make most of the advanced kinds: JSR, Tokyo Ohka Kogyo (TOK), Shin-Etsu Chemical, Sumitomo Chemical and Fujifilm. Nearly all EUV resist comes from them.

In 2019 Japan tightened exports of some chemicals to South Korea, including EUV photoresist, which rattled Korean chipmakers and showed how much the industry depends on a few suppliers. Resist is a small share of a wafer's cost, yet no wafer can be patterned without it.`,
grad:`### Market structure (estimates; shares are not audited)
- Japanese suppliers are commonly cited at ~90% of the global EUV photoresist market and a large majority of ArF/ArF-immersion resist (est.).
- **JSR** (Tokyo; taken private in 2024 by a JIC-led consortium; owns Inpria), **Tokyo Ohka Kogyo (TOK)**, **Shin-Etsu Chemical**, **Sumitomo Chemical**, **Fujifilm Electronic Materials**.
- Non-Japanese: **DuPont** (formerly Dow/Rohm and Haas, US), **Merck KGaA/EMD Electronics** (Germany), **Dongjin Semichem** and others in Korea (EUV and ArF efforts), **Samsung SDI**.
- China: Nata Opto, Jingrui, Xuzhou B&C and others make KrF/g-line/i-line resists; ArF qualification is partial; EUV not verified (est.).

### Why concentrated
Resist formulation is tightly coupled to each fab's process; qualification takes years; trace metal/purity control (ppt) and polymer synthesis know-how are barriers. Suppliers co-develop with ASML and imec.

### 2019 episode
In July 2019 Japan (METI) tightened export licensing of fluorinated polyimide, EUV photoresist and hydrogen fluoride to South Korea; shipments resumed on case-by-case license, Korean suppliers accelerated localization (Dongjin, SK Materials), and Japan restored Korea to its preferred trade list in 2023.

### Relevance
Resist underpins [[car-resist]] and [[metal-oxide-resist]]; the cost of resist per wafer is small but yield-critical. Supply disruptions would halt exposures regardless of scanner availability ([[euv-export-controls]]).

Typical supply contracts are long-term and qualified per fab and per layer; inventory buffers are measured in weeks to months, and fabs maintain dual qualification on some DUV layers to reduce risk.`,
deep:`### Technology moats
Polymer microstructure (molecular weight distribution, monomer sequence), PAG synthesis, residual metal ($\\lesssim$ 1 ppb) and particle specs, and lot-to-lot reproducibility within <1% sensitivity. Resist qualification covers sensitivity $E_{size}$, LWR, defectivity (counts per wafer), and shelf-life. A new vendor needs to demonstrate lithographic equivalence and yield parity at specific fabs, often co-optimized with track, underlayer and etch.

### Dynamics
Switching supplier is costly: yield learning on EUV layers is measured in months; so supply security requires multi-sourcing, which fabs pursue for DUV but less so for EUV.

### Economics
Resist is a few percent of materials cost per wafer but, at EUV, price per liter is far higher (est. thousands of dollars per liter) and usage is small (a few mL per wafer).

### Frontier
New entrants in metal-oxide resists (Inpria/JSR, Lam dry, others), AI-assisted resist design, and localization programs in Korea, Taiwan and China. Open question: whether metal-oxide and dry resists reshape the supplier landscape ([[dry-resist]]).

### Industry structure and entry barriers
The resist business is a specialty-chemicals business with 5-10% R&D intensity and close ties to the scanner and track makers. New EUV formulations are developed jointly with leading customers and with research consortia (imec, ASML), and learning is embedded in customer-specific formulations rather than catalog products, so the incumbents' knowledge of each fab's process is a competitive moat. Supply risk also covers raw materials: specialized monomers and PAGs are produced by a few fine-chemical firms, often in Japan, and photoresist solvents (PGMEA, PGME) and ultrapure chemicals have their own supply chains. A 2019 episode and later events, such as earthquakes affecting Japanese plants, showed the vulnerability of concentrated supply, and led customers and governments to encourage dual-sourcing and localization. In China, domestic KrF resists are produced in volume and ArF resists are qualifying, with national funds supporting resin and PAG synthesis; the gap is greatest in ArF immersion and EUV materials (est.).`,
},
policy:{who:`Japan dominates advanced photoresists (EUV ~90%, est.); JSR, TOK, Shin-Etsu, Sumitomo and Fujifilm are the leaders; DuPont and EMD are the main Western competitors; Dongjin and Chinese firms are localizing.`, choke:`Resist formulation know-how, ppt-level purity and fab co-qualification are hard to replicate quickly.`, china:`Domestic KrF resists are in volume; ArF resists are in qualification at SMIC and others; EUV resist is not verified (est., 2026).`, controls:`Japan used export restrictions on EUV resist to Korea in 2019 (lifted 2023); resists have not been subject to broad US EAR controls, but Japan's METI lists cover equipment and some materials; watch for additions.`}
});

N({id:'photon-shot-noise', parent:'stochastics', ord:10, title:'Photon shot noise in EUV exposure', short:'At 30 mJ/cm2 a 10 x 10 nm pixel absorbs only a few hundred EUV photons; Poisson fluctuations set the roughness floor.', tags:'photon shot noise Poisson EUV dose photon count absorbed photons statistical noise 92 eV',
levels:{
simple:`Light comes in lumps called photons. A deep-ultraviolet photon carries about 14 times less energy than an EUV photon, so for the same total exposure energy, EUV delivers 14 times fewer photons.

When you only have a few hundred photons landing on a spot a few nanometres across, the count varies randomly from spot to spot, like rain falling unevenly on paving stones. That randomness makes the printed edge rough and can create missing or merged features.`,
grad:`### Photon counting
$E_{ph}=hc/\\lambda$: 92 eV at 13.5 nm ($1.47\\times10^{-17}$ J) vs 6.4 eV at 193 nm. At dose $D$:
$$n=\\frac{D}{E_{ph}}\\ \\text{photons per unit area}$$ so $D=30$ mJ/cm$^2$ gives ~20 photons/nm$^2$ at EUV vs ~290 photons/nm$^2$ at 193 nm.

### Absorbed photons
Only the fraction $\\eta=1-e^{-\\alpha t}$ is absorbed: for a 30-40 nm CAR film, $\\eta\\approx13$-$16\\%$; so ~3 absorbed photons/nm$^2$. A 10 x 10 nm area (100 nm$^2$) absorbs $N\\approx300$ photons: Poisson $\\sigma_N/N=1/\\sqrt{N}\\approx5.8\\%$. For a 5 x 5 nm area ($N\\approx75$) it's ~12%.

### Consequences
- Relative dose noise maps through the image slope to edge position error: $\\sigma_{x}\\approx\\frac{w}{\\mathrm{NILS}}\\cdot\\frac{1}{\\sqrt N}$ for a feature of width $w$.
- Quadratic worsening with smaller feature size at fixed dose: halving pitch quarters the photons per feature.
- Higher dose reduces noise only as $\\sqrt D$: 4x dose (and 4x source cost) for 2x less noise.

### Remedies
Higher absorption resists ([[metal-oxide-resist]], [[dry-resist]]), higher NILS (optics, [[rayleigh-k1]]), larger target feature size (design-technology co-optimization), and averaging along lines (LER correlation length, [[ler-lwr]]). The result is the dose-resolution-roughness tradeoff ([[rlsd-tradeoff]]) and stochastic defects ([[stochastic-defects]]).

### Rule of thumb
Since $N_{abs}\\approx\\eta\\,D\\,A/E_{ph}$, a 10x reduction of printed area at fixed dose cuts absorbed photons 10x and worsens relative noise by about 3.2x. This is why half-pitch scaling at fixed dose steadily worsens stochastics, and why the industry needs both more absorbed photons (metal-containing resists) and more efficient use of them (steeper image slope). Production doses are set where the failure rate of the most sensitive pattern falls below the yield budget, not where the nominal CD is on target.`,
deep:`### Statistical model
Number of absorbed photons in an area $A$: $N\\sim\\mathrm{Poisson}(\\bar N)$ with $\\bar N=\\eta D A/E_{ph}$. Each absorbed photon then generates a random number of acid or active sites (secondary-electron cascade), so downstream chemical noise is added on top. Crucially, chemical amplification multiplies the signal and the shot noise together: the noise floor is set by the number of absorbed photons, not by the number of subsequent chemical events.

### Edge placement error
For image intensity $I(x)=I_0[1+\\ldots]$ with edge slope $\\mathrm{NILS}=w\\,\\frac{d\\ln I}{dx}$, a dose fluctuation $\\delta D/D=\\delta N/N$ displaces the edge by $\\delta x=\\frac{\\delta D/D}{d\\ln I/dx}=\\frac{w}{\\mathrm{NILS}}\\frac{\\delta N}{N}$. Averaging over the resist blur length $\\ell$ along the edge gives
$$\\sigma_{edge}\\approx\\frac{w}{\\mathrm{NILS}}\\frac{1}{\\sqrt{\\eta\\,(D/E_{ph})\\,\\ell\\,\\Delta}}$$ where $\\Delta$ is the lateral interaction width (blur) so $A_{eff}=\\ell\\Delta$.

### Numbers
With $D=30$ mJ/cm$^2$, $\\eta=0.15$, $\\ell\\Delta=5\\times5$ nm$^2$, $\\mathrm{NILS}=2$, $w=16$ nm: $N\\approx0.15\\times20.4\\times25=76$, $\\sigma_{edge}\\approx\\frac{16}{2}\\frac{1}{\\sqrt{76}}\\approx0.9$ nm, i.e. LWR(3σ) of order 4-5 nm before averaging and process smoothing, consistent with measured LWR of 3-4 nm.

### Frontier
Photon-counting-aware OPC, stochastic simulators (Monte Carlo of photon/electron/acid), and mean-field modeling of correlation. Open: whether higher-absorption materials plus lower blur can push noise below the required defect probability at 0.55 NA.

### Non-Poisson corrections and clustering
Real absorption is not perfectly Poissonian at the molecular scale: photons are absorbed by individual atoms, so the local absorption probability is proportional to local atomic composition, producing additional compositional noise when the film is a blend of polymer and PAG with nanometre-scale heterogeneity. Photoelectrons also deposit energy over nanometre ranges, so the effective number of independent events per pixel is greater than the number of absorbed photons (a Fano-type factor), partially averaging noise, while quencher and PAG clustering add noise. Measured LER therefore falls as $D^{-0.3}$ to $D^{-0.5}$ rather than the ideal $D^{-0.5}$. A simple correlation-length picture suggests that noise is averaged over an area set by blur $\\sigma_b$ times the length of line over which the developer smooths edges ($\\sim10$-$20$ nm); smaller $\\sigma_b$ makes roughness larger for fixed dose, an uncomfortable consequence of reducing blur that is compensated only by increasing absorbed photon density.`}
});

N({id:'ler-lwr', parent:'stochastics', ord:11, title:'Line-edge and line-width roughness (LER, LWR)', short:'Edge roughness of 1-3 nm (3 sigma) now consumes a large share of the CD budget; it follows from photon, chemical and polymer statistics.', tags:'LER LWR line edge roughness line width roughness PSD correlation length 3 sigma resist stochastic metrology',
levels:{
simple:`Under a microscope, printed lines do not have perfectly straight edges. They wobble, like a coastline, by about a nanometre or two. When the line itself is only 10 to 20 nanometres wide, that wobble is a large fraction of its width, and it makes transistors differ from one another and wires thinner in some places than others.

The wobble comes from randomness in the light, the resist chemistry and the resist's own molecules, so engineers can reduce it but not remove it.`,
grad:`### Definitions
- **LER:** standard deviation of one edge's position from its mean; reported as 3σ.
- **LWR:** std. deviation of line width. If the two edges are uncorrelated, $\\sigma_{LWR}=\\sqrt{2}\\,\\sigma_{LER}$; correlated (in-phase) edges give lower LWR.
- **Power spectral density (PSD):** $\\mathrm{PSD}(f)$ with correlation length $\\xi$ (typically 5-30 nm) and roughness exponent $\\alpha$ (0.5-1); low-frequency roughness is the most harmful for device variability, high-frequency for local CD.

### Typical values (EUV, 2024-26, approximate)
LWR 3σ ~3-4 nm at 28-32 nm pitch for CAR at 30-50 mJ/cm$^2$; best metal-oxide results ~2-3 nm at 20-24 nm pitch (lab). ITRS-era specs required LWR <10% of CD, i.e. ~1.5-2 nm for 16 nm lines.

### Sources
1. Photon shot noise ([[photon-shot-noise]]).
2. Resist chemistry: acid/quencher distribution, PAG clustering, deprotection stochastics ([[car-resist]]).
3. Polymer and development: molecule size, dissolution randomness.
4. Mask roughness transferred by high-NA optics, speckle from mirror roughness (flare).
5. Etch transfer: smoothing and amplification ([[etch]]).

### Effects
Device variability (threshold voltage, drive current), resistance of narrow interconnect, via-to-metal overlap margin, and the onset of stochastic defects ([[stochastic-defects]]). Correlated with [[rlsd-tradeoff]].

### Mitigation
Higher dose, better NILS, thinner films with higher absorption, post-develop smoothing, etch smoothing, design for relaxed tolerance.

Measurement is by top-down CD-SEM (with careful noise removal), AFM or scatterometry; LER values depend on the measured length and spectral window, so a consistent protocol (e.g. unbiased PSD with 2 µm line length) is needed to compare processes.`,
deep:`### Scaling relation
A widely used heuristic: $\\sigma_{LER}\\propto\\dfrac{1}{\\mathrm{NILS}}\\dfrac{1}{\\sqrt{\\eta\\,D/E_{ph}\\;\\xi_{blur}^2}}$, thus LER falls as $\\sqrt{D}$ and as $1/\\mathrm{NILS}$. Measured ratios often show weaker dose dependence ($D^{-0.3}$-$D^{-0.4}$) because chemical (not just photon) noise and polymer inhomogeneity contribute a dose-independent floor:
$$\\sigma_{LER}^2=\\sigma_{photon}^2(D)+\\sigma_{chem}^2+\\sigma_{poly}^2$$

### Spectral analysis
The roughness spectrum is often modeled as a self-affine form with correlation length $\\xi$ and roughness exponent $\\alpha$ (Palasantzas model),
$$\\mathrm{PSD}(f)\\propto\\frac{\\sigma_0^2\\,\\xi}{\\left[1+(2\\pi f\\xi)^2\\right]^{\\alpha+1/2}}$$
Unbiased measurement requires subtracting SEM noise (the measured PSD is the true PSD plus a flat noise floor) and accounting for finite line length, so reported LER values depend on measurement length and frequency window and cross-vendor comparisons are subtle.

### Device impact
Variation in effective gate length over a short channel $\\sigma_{L_{eff}}$ scales with LWR averaged over gate width; the effect on $V_T$ roll-off is $\\sigma_{V_T}\\propto\\sigma_{LWR}/\\sqrt{W}$-type averaging.

### Frontier
Low-LER chemistries, directed assembly rectification ([[dsa-directed-self-assembly]]), atomic-layer smoothing/ALE ([[ale]]), and computational measurement ([[metrology]]). Open: a consistent LER metric between SEM, scatterometry and device-electrical data.

### Correlation length and device relevance
Roughness has an amplitude (σ) and a spatial correlation length ξ that sets how fast the edge wanders along the line. Short-ξ roughness averages out within a transistor's channel (small effect on $L_{eff}$) but matters for line width at the narrowest points (via-line landing, resistance of wires); long-ξ roughness acts like a channel-length variation across devices and drives threshold-voltage variability. Resist roughness has ξ of 5-20 nm; etch smoothing reduces short-wavelength components while pattern transfer may amplify long-wavelength components, so net LER after etch is not simply LER in resist. Mask roughness also enters: EUV multilayer roughness creates speckle in the image that adds to LER at mid-spatial frequencies and is set by mirror quality, so the optics contribute a floor at the sub-nm level.`}
});

N({id:'stochastic-defects', parent:'stochastics', ord:12, title:'Stochastic printing defects', short:'Missing contacts, merged lines and broken wires occur randomly at rates that must stay below parts per trillion per feature.', tags:'stochastic defects missing contact bridge line break micro-bridge probability tail failure rate EUV yield',
levels:{
simple:`A modern chip has tens of billions of tiny holes and wires. Because EUV exposure is random at the scale of single photons and molecules, once in a very long while a hole fails to open or two wires fuse, even when the average pattern is perfect.

The chance of that must be below roughly one in a trillion per feature for the chip to work. That is why you cannot just look at average line sizes: engineers must control the extreme rare events.`,
grad:`### Defect types
- Missing or partially open contacts/vias.
- Line bridges (micro-bridges) and line breaks.
- Neck/merge of dense features, pinching.
- CD outliers on tails.

### Why rare
Printing fails when a local random fluctuation exceeds the available margin $m$ (the distance to failure). If edge position error is $\\sigma_{edge}$ and approximately Gaussian, failure probability per edge $\\approx Q(m/\\sigma)$; tails are often heavier than Gaussian because dose fluctuations, resist chemistry and correlation add up.

### Required rates
A chip has $\\sim10^{10}$-$10^{11}$ critical vias/contacts; the target failure per feature is $\\lesssim10^{-11}$-$10^{-12}$ (yield loss $<\\sim$ few %). Gaussian tail $Q(z)=10^{-12}$ needs $z\\approx7$: margin $=7\\sigma$, much larger than LER 3σ rules.

### Dependence
Log failure probability depends steeply on dose, NILS, resist thickness, and feature size:
$$\\ln P_{fail}\\approx-\\frac{m^2}{2\\sigma^2}\\ \\text{with}\\ \\sigma\\propto\\frac{1}{\\mathrm{NILS}\\sqrt{D}}$$ so small changes in dose or NILS change defect rates by orders of magnitude, producing a "stochastic cliff" at low dose.

### Management
- Higher dose (throughput cost), better resists ([[metal-oxide-resist]]), SMO/ILT to raise NILS on critical features ([[source-mask-opt]], [[ilt-computational]]), larger design rules (DTCO).
- **Stochastic-aware OPC** and verification (probabilistic models).
- Detection: large-area e-beam inspection, statistical sampling ([[inspect]], [[yield]]).
Metrics link to [[photon-shot-noise]], [[ler-lwr]], [[rlsd-tradeoff]].

Defect-density targets are layer dependent: for contact and via layers, which have the lowest margins, the stochastic yield budget is the dominant yield limiter at the tightest pitches.`,
deep:`### Probability model
For $n$ independent critical sites each with failure probability $p$, chip failure is $1-(1-p)^n\\approx np$ for small $np$; yield $Y=e^{-np}$. With $n=10^{11}$ and a yield loss budget of 1%, $p\\le10^{-13}$, i.e., $z\\approx7.4$ for a one-sided Gaussian tail.

### Stochastic cliff
Failure rate grows as the margin collapses. With edge noise $\\sigma^2=(w/\\mathrm{NILS})^2/N_{abs}$ and $N_{abs}\\propto D$, a Gaussian tail gives
$$\\ln P_{fail}\\approx-\\frac{m^2}{2\\sigma^2}=-\\frac{m^2\\,\\mathrm{NILS}^2}{2\\,w^2}\\,N_{abs}$$
so $\\ln P$ is linear in dose: a 20% drop in dose raises the exponent magnitude by 20%, which at $z\\approx7$ changes $P$ by a factor of order $10^{2}$-$10^{3}$. Real data show non-Gaussian tails and strong pitch/feature dependence; tight-pitch contact holes (missing or merged) are the worst case.

### Characterization
Defect rates of $10^{-12}$ cannot be measured directly. Methods: extrapolate from high-dose-relief measurements, use extreme-value statistics, or inspect very large areas (e.g. $10^9$ sites) with e-beam multi-column tools and fit models; imec and ASML have published defect-vs-dose curves at 28-36 nm pitch.

### Frontier
High-NA relief via lower-dose-per-feature; aerial image co-optimization; resist-etch co-designed smoothing; machine-learning defect prediction from SEM. Open: standard, accepted test structures and metrology that predict $<10^{-10}$ failure with confidence, and whether sub-16 nm pitch single-exposure can ever meet it at acceptable dose.

### Pitch and feature-type dependence
Measured failure rates rise sharply as pitch tightens: for 28-36 nm pitch lines and contacts, defect-free windows at 30-40 mJ/cm$^2$ were demonstrated, but at 24 nm pitch and below the dose needed for acceptable defect rates increases steeply, one reason for high-NA introduction. Contact and via holes are the most vulnerable (a missing or partially open hole is fatal and the hole area is small), followed by tip-to-tip line ends. Line-space patterns fail by bridging (merging of adjacent lines) or breaking (open), with a probability that depends on edge position noise at the narrowest point. Because failure probability is a tail of the distribution, deviations from Gaussian statistics (e.g. contributions from rare large PAG clusters or resist inhomogeneity) dominate; this is why average LER numbers are poor predictors of defect rates.`}
});

N({id:'rlsd-tradeoff', parent:'stochastics', ord:13, title:'The RLS trade-off (resolution, line roughness, sensitivity)', short:'Resist designers can improve any two of resolution, LER and sensitivity only at the expense of the third; Z = R^3 x LER^2 x S is roughly constant.', tags:'RLS tradeoff Z-factor resolution line edge roughness sensitivity dose resist triangle',
levels:{
simple:`Resist designers face a triangle: they want fine detail, smooth edges, and low exposure dose (so each wafer exposes quickly). Improving two of these usually worsens the third. A resist that reacts fast with little light gives rough, blurry edges; one that gives smooth, sharp edges needs a lot of light, which slows the scanner.

Because EUV light is expensive, the whole industry works to bend this triangle.`,
grad:`### The triad
- **Resolution (R):** smallest resolvable half-pitch.
- **LER/LWR:** edge roughness.
- **Sensitivity (S):** dose to size, mJ/cm$^2$ (lower = faster).

### Z-factor
$$Z=R^3\\cdot\\mathrm{LER}^2\\cdot S$$ (a figure of merit; the product tends to remain roughly constant across resist families at given conditions; lower Z is better). Photon-noise reasoning links the three: for fixed material and optics, LER$^2$ falls as dose rises and as features get larger.

### Why
Shot noise says fewer photons (low S) → more roughness; blur says amplification (high S) → more diffusion → worse resolution; tightening R reduces photons per feature → more noise. Chemical amplification buys sensitivity at the cost of blur ([[acid-diffusion-blur]]); metal-oxide resists buy absorption (more photons absorbed at same dose) ([[metal-oxide-resist]]).

### Production consequence
At 30-60 mJ/cm$^2$ dose, EUV throughput stays below ~220 wph on 250-400 W sources ([[stage-dynamics-wph]]); sacrificing dose for roughness is a direct cost, so source power and resist chemistry trade off at fab level ([[euv-optical-throughput-budget]]).

### Strategy to beat it
Higher absorption, lower blur, higher NILS (optics/SMO), smoothing in etch, and design co-optimization. See [[photon-shot-noise]], [[ler-lwr]], [[stochastic-defects]].

In practice, a resist is judged by plotting dose-to-size against LWR for a set of pitches; improvements move the curve toward the origin. A typical figure of merit is the dose needed for LWR of 3 nm at 28 nm pitch: leading CAR requires >40 mJ/cm$^2$, while advanced metal-oxide and dry resists report ~30 mJ/cm$^2$ or less in lab data.`,
deep:`### Heuristic derivation
Let LER be dominated by shot noise: $\\sigma_{LER}^2\\approx\\dfrac{w^2}{\\mathrm{NILS}^2\\,N_{abs}}$ with $N_{abs}=\\eta\\,(D/E_{ph})\\,A_{eff}$ and $A_{eff}\\sim R^2$. If the image slope is blur-limited, $\\mathrm{NILS}\\propto w\\propto R$, so $\\sigma_{LER}^2\\,D\\,R^{p}\\approx\\mathrm{const}$ with exponent $p$ between about 2 and 3 depending on the assumed scaling of blur and correlation length. The widely quoted Z-factor uses $p=3$:
$$Z=R^3\\,\\mathrm{LER}^2\\,S\\approx\\text{const}$$

### Beating the limit
Z decreases when absorption $\\eta$ increases (metal-oxide: ~2-4x), blur falls (inorganic), or NILS rises (better optics, high-NA). Because $\\mathrm{NILS}$ enters squared in LER but exponentially through blur, reducing blur at smaller pitch has the largest effect. Estimates for ideal absorbing resists suggest dose of ~20-30 mJ/cm$^2$ for LWR ~2 nm at 20 nm pitch.

### Frontier
Machine-learned resist design, direct measurements of RLS for new chemistries, and design-rule relaxation (DTCO, [[dtco]]). Open: whether fundamental physics allow $<$ 20 mJ/cm$^2$ at 16 nm pitch with sub-2 nm LWR at the needed defect rates.

### Reading the Z-factor
Because Z has $R^3$ dependence, shrinking resolution by 20% (e.g. 32 nm to 25.6 nm pitch) at the same LER tightens the dose/roughness product by a factor of two, so progress in resists must come from changing Z itself, not just optimization on a fixed material. The factor is empirical rather than a law: it mixes optical, chemical and process contributions. Typical values for EUV CAR resists lie in the $10^{-8}$-$10^{-7}$ mJ nm$^3$ range depending on units (R in nm, LER in nm, S in mJ/cm$^2$), and credible new materials cut Z by factors of 2-4. Improvements arise in three ways: better absorption (more photons per dose), lower blur (more image contrast at small pitch) and lower intrinsic chemical noise (better distribution of PAG, quencher and polymer). Current research includes resist-underlayer pairs that raise secondary-electron generation efficiency, and new exposure-mechanism chemistries using electron-attachment sensitization (photosensitized chemically amplified resists).`}
});

// ---------- Multi-patterning, alternatives, EUV policy ----------
N({id:'lele-litho-etch', parent:'multipat', ord:10, title:'LELE: litho-etch-litho-etch double patterning', short:'Split a dense layer into two coarser masks, exposing and etching each separately; overlay between them sets the final space width.', tags:'LELE double patterning litho-etch decomposition coloring conflict overlay LELELE 20nm',
levels:{
simple:`If lines are too close together for one exposure, print every other line first, etch them into a hard layer, then print the lines in between with a second mask and etch again. Each exposure sees a pitch twice as relaxed.

The catch is alignment: the second set of lines must fall exactly midway between the first, and any misalignment makes some gaps wider and others narrower. Chipmakers used it from about the 20 nm generation and mostly replaced it with spacer methods or EUV where possible.`,
grad:`### Flow
1. Coat hard mask; litho 1 (mask A) at pitch $2p$; etch pattern A into the hard mask.
2. Coat second resist; litho 2 (mask B) offset by $p$; etch into the same hard mask.
3. Transfer the combined pitch-$p$ pattern into the underlying film.
Variants: LLE (litho-litho-etch, freezing the first resist), LELELE (triple) for 20 nm-class metal.

### Design implications
- **Layout decomposition ("coloring"):** features closer than the single-exposure minimum space must be assigned different masks; odd cycles in the conflict graph make a layout undecomposable, so design rules forbid them ([[dtco]]).
- **Overlay dependence:** the space between a color-A and a color-B line equals $p-w\\pm\\mathrm{OVL}$. Space CD uniformity depends on overlay as well as CD, so overlay must be ≤ ~2-3 nm at 80 nm effective pitch ([[overlay-alignment]]).
- **Cost:** two litho + two etch passes (and extra deposition/clean) per layer.

### Usage
Introduced at 20-14 nm for metal and contact layers with ArF immersion; SAQP replaced LELE where 1D gridded patterns (fins, M1 at ≤40 nm pitch) benefit ([[saqp-spacer]]). LELE remains for 2D random layers (via, contact, tip-to-tip cuts). With EUV single exposure, many LELE layers collapsed back into one pass ([[euv-vs-multipat-cost]]).

### Other limits
Double patterning does not improve DOF or MEEF per exposure; stitching and line-end pullback require cut masks; and process variation between the two etches causes CD "bimodality".`,
deep:`### Error budget
Let the final pitch be $p$ and the line width $w$. For A-color and B-color lines with CD errors $\\Delta w_A,\\Delta w_B$ and relative overlay error $\\delta$, the two spaces flanking a B line differ, giving a bimodal space distribution with amplitude
$$\\Delta s=2\\,\\delta+\\Delta w_A-\\Delta w_B .$$
Overlay therefore translates one-to-one into a pitch-walking-like error: a 3 nm overlay (3σ) at 40 nm pitch gives a ~6 nm space difference, 30% of the nominal space, unacceptable for RC variation and shorting; hence EUV or SAQP at smaller pitch.

### Triple and quadruple extensions
LELELE: three colors; decomposition requires 3-colorability (NP-complete in general; heuristics used). With three masks overlay budgets shrink since each pairwise relation matters.

### Frontier
Self-aligned cuts, directed assembly rectification ([[dsa-directed-self-assembly]]), and computational decomposition with process-aware coloring. Open: EUV LELE at 0.33 NA for pitches ≤ 24 nm (needed for some N2/A14-class layers) vs High-NA single exposure ([[anamorphic-highna]]).

### Overlay on two-mask layers
Because pitch uniformity depends on the pairwise overlay between color A and color B, process engineers monitor 'intra-layer overlay' between the two exposures, which has to be much tighter than layer-to-layer overlay: at 64 nm pitch (typical for the 20 nm node M1) the specification was about 2-3 nm 3σ, and at 45 nm pitch below 2 nm. This is achieved by performing both exposures on the same scanner with the same chuck (dedicated chuck overlay), compensated by per-wafer corrections. Etch bias differences between the two etches add a CD asymmetry, so 'bimodal' CD distributions are routinely monitored. Because each split increases the number of masks (and mask cost), the number of layers using LELE was limited to the most critical ones; the industry used design-rule restrictions and decomposition-friendly standard cells to keep colorability.`}
});

N({id:'saqp-spacer', parent:'multipat', ord:11, title:'SADP and SAQP: spacer-based pitch multiplication', short:'Deposit a spacer on a mandrel and etch away the mandrel to halve (SADP) or quarter (SAQP) the lithographic pitch.', tags:'SADP SAQP spacer self-aligned pitch multiplication mandrel pitch walking fin 193i immersion cut mask',
levels:{
simple:`To make lines closer than a scanner can print, builders print a coarse set of fat lines, coat them with a thin even layer like a coat of paint, and remove the fat core. Each fat line leaves behind two thin walls, so the number of lines doubles. Doing it twice gives four lines for each original one.

Because the spacing comes from a layer thickness rather than from a light exposure, it is very precise. That trick is how 193 nm light made 7 nm chips.`,
grad:`### SADP (pitch / 2)
1. Print mandrels at pitch $p_0$ (lines w ≈ $p_0/4$).
2. Conformal ALD of spacer film (SiO$_2$ or SiN, thickness $=p_0/4$) ([[ald]]).
3. Etch back spacer (anisotropic), strip mandrel.
4. Spacers (pitch $p_0/2$) are the pattern (or transfer to hard mask).
**SAQP:** repeat once: first spacers become second-generation mandrels; final pitch $p_0/4$ (e.g., 120-128 nm → 30-32 nm; 80 nm → 20 nm).

### Why self-aligned
The line width is set by deposition thickness (Å-level control) rather than lithographic CD, and space/pitch uniformity arises from geometry, so overlay does not directly affect pitch (only mandrel CD and spacer thickness do).

### Issues
- **Pitch walking:** mandrel CD error $\\epsilon$ makes alternating spaces differ ($\\pm\\epsilon$); in SAQP, mandrel CD, first spacer and second spacer errors produce characteristic 4-line periodic errors.
- **Cuts/blocks:** patterns are 1D gratings; circuits require additional cut masks (litho-etch) to define line ends, with overlay-limited cut placement (EPE) ([[overlay-alignment]]).
- **Cost:** many deposition and etch steps per layer ([[etch]], [[ale]]).
- **Design restriction:** unidirectional gridded layouts.

### Uses
FinFET fins (all leading logic at 14/10/7 nm), metal layers M1-Mx at 40-48 nm pitch, DRAM and NAND (SAQP active areas, bit lines). EUV displaced SADP/SAQP at some layers (N5/N3 first metals) but not for fins ([[euv-vs-multipat-cost]]). SMIC and Huawei-class 7 nm flows rely on SAQP with immersion DUV ([[immersion-duv-china]]).`,
deep:`### Pitch walking formulation
Let the mandrel width be $m=p_0/4+\\epsilon_m$ and the spacer thickness $t=p_0/4+\\epsilon_t$. After mandrel removal the pattern consists of spacer lines of width $t$ separated alternately by the old mandrel footprint, of width $s_1=m$, and by the gap between neighboring spacers, of width $s_2=p_0-m-2t$. The difference is
$$\\Delta=s_1-s_2=2m+2t-p_0=2\\epsilon_m+2\\epsilon_t,$$
so alternating spaces differ by twice the combined error ("pitch walking"). SAQP adds a second spacer generation with its own thickness error, producing a period-4 error signature that depends on three quantities (mandrel CD, first and second spacer thickness); each must be controlled to a few tenths of a nm to keep pitch walk near 1 nm at 20 nm pitch.

### Spacer film physics
Spacer ALD conformality and low-temperature deposition (to avoid damaging organic mandrels (spin-on carbon) at <300 °C) set material limits ([[ald]]). Etch-back must not damage the spacer top profile (faceting causes CD asymmetry).

### Frontier
SAQP with EUV-printed mandrels (for ≤ 20 nm pitch memory or logic), selective-deposition-based self-aligned patterning, and high-NA mandrel patterning. Open: cumulative overlay of cut masks at ≤ 24 nm pitch and block-mask EPE.

### Cuts, blocks and edge-placement error
A spacer grating is continuous, so transistor fins and metal lines are cut by dedicated cut masks. Because cut features straddle two or more lines, they are printed with their own overlay and CD error relative to the underlying grid, giving edge-placement error that sets line-end spacing. At EUV-printed cuts the number of cut masks reduced from 3-4 immersion masks to 1-2. Self-aligned block techniques (using differential etch selectivity of materials in the grating) relax overlay by letting the grid define cut boundaries, which is widely used for M0-M2 and fins. DRAM uses SAQP for the tightest active-area and bitline layers where 1D gratings are natural; in 3D NAND, SAQP is less relevant because feature critical dimensions are relaxed and the challenge is etching high-aspect-ratio holes ([[hare]]).`}
});

N({id:'dsa-directed-self-assembly', parent:'multipat', ord:12, title:'Directed self-assembly (DSA) of block copolymers', short:'Block copolymers spontaneously form 10-30 nm lines and dots that guide pitch multiplication and rectification, but defectivity limits adoption.', tags:'DSA directed self-assembly block copolymer PS-b-PMMA chemoepitaxy graphoepitaxy chi N defectivity Arkema imec',
levels:{
simple:`Some plastics are made of two chains stuck end to end that dislike each other, like oil and water chained together. When spread in a thin film, they spontaneously arrange into neat stripes or dots whose width is set by the chain length, around 10 to 30 nanometres.

If you guide them with a coarse pattern, you can get precise, tightly packed lines for free. It is elegant, but making it free of defects across a whole wafer has proved very difficult, so it is used mostly in niches.`,
grad:`### Principle
Block copolymer (BCP) with blocks A and B (e.g., PS-b-PMMA) microphase separates when $\\chi N>10.5$ ($\\chi$ = Flory-Huggins parameter, $N$ = degree of polymerization). Lamellae pitch $L_0\\propto N^{2/3}\\chi^{1/6}$ (strong segregation: $L_0\\sim aN^{2/3}\\chi^{1/6}$). PS-b-PMMA gives $L_0\\gtrsim22$-$28$ nm; high-$\\chi$ BCPs (e.g., PS-b-PDMS, Si-containing, PMMA-free) reach $L_0\\lesssim16$ nm.

### Guiding
- **Graphoepitaxy:** topographic guide walls confine the BCP.
- **Chemoepitaxy:** a lithographically defined chemical prepattern (e.g., 3x pitch) directs alignment; produces pitch multiplication (3x-4x), as in imec's LiNe flow.
- After annealing, one block is removed (wet/dry) and the remaining block acts as an etch mask.

### Applications
Pitch multiplication (line/space, e.g., 193i 84 nm → 28 nm), **contact hole shrink and rectification** (making holes round, uniform), **LER smoothing**, and potentially EUV pattern repair.

### Challenges
- **Defects:** dislocations/disclinations; target <0.01/cm$^2$ for HVM, approached in some lab demonstrations but not shown in production ([[stochastic-defects]]).
- **Placement and overlay**, line-end definition (cuts needed), design restrictions to regular grids.
- **Integration cost:** BCP materials, annealing, selective block removal.
- **Competition:** SAQP and EUV.

### Status
R&D by imec, Arkema, Brewer Science, TEL (tracks), Samsung, and others; some memory production trials; not used for logic critical layers as of 2026. See [[multipat]], [[ler-lwr]].

Industrial interest is strongest for contact-hole shrink and pitch multiplication in memory, where regular patterns and relaxed overlay suit DSA.`,
deep:`### Thermodynamics
In strong segregation, balancing interfacial tension against chain stretching gives the lamellar period (Semenov)
$$L_0\\approx1.03\\,a\\,N^{2/3}\\chi^{1/6}$$
with $a$ the statistical segment length. A thermal-equilibrium estimate shows the defectivity challenge: a target of $10^{-2}$ cm$^{-2}$ is ~$10^{-16}$ defects/nm$^2$, and a Boltzmann factor $e^{-E/k_BT}$ would need a defect formation energy $E\\gtrsim37\\,k_BT$ per site-sized region. Real defect cores cost far less, so low defectivity relies on kinetics (dislocation glide and annihilation during anneal) and on guiding templates with sub-nm precision rather than on thermodynamics alone.

### High-$\\chi$ materials
$\\chi\\sim0.04$ for PS-PMMA (at 150 °C); Si-containing or fluorinated or oligosaccharide-based BCPs reach $\\chi>0.2$, enabling $L_0\\sim10$ nm, but require neutral-surface brushes and solvent-vapor annealing, with etch contrast challenges.

### Frontier
DSA-enabled rectification of EUV contact holes (lower stochastic defect rate), ML-based defect inspection; hybrid DSA + EUV or SAQP flows. Open: whether defect densities and design-rule cost allow DSA to complement EUV for stochastic relief ([[stochastic-defects]]).

### Process window and variability
DSA process windows are defined by the match between template pitch and natural BCP period: a commensurability mismatch of a few percent produces stretched or compressed domains and defects, so the BCP period must be controlled to ~1% batch to batch (set by molecular weight dispersity and composition). Film thickness must be uniform to ~1 nm because it affects domain orientation (perpendicular lamellae need a neutral surface and thickness near $L_0$), and the anneal (150-250 °C, minutes) must be controlled. Block removal etches (PMMA removal over PS) leave roughness and thickness loss that limit pattern transfer. DSA's LER can be low (below 1.5 nm 3σ), because molecular-scale periodic self-assembly rectifies edge roughness, which is why interest persists for LER rectification of EUV patterns despite difficulties in defect-free line-space and hole patterning.`}
});

N({id:'nanoimprint-canon', parent:'multipat', ord:13, title:'Nanoimprint lithography (Canon NIL)', short:'Canon stamps resist with a 1x template; the FPA-1200NZ2C, delivered to a Texas institute in 2024, targets 5 nm-class patterns without EUV optics.', tags:'nanoimprint NIL Canon FPA-1200NZ2C J-FIL template inkjet resist Kioxia DNP Texas Institute for Electronics Molecular Imprints',
levels:{
simple:`Instead of projecting light, nanoimprint lithography works like a rubber stamp. A quartz template with the circuit pattern, made at the same size as the real chip features, is pressed into tiny drops of liquid resist on the wafer. Ultraviolet light then hardens the resist and the template is lifted off.

Canon says this can reach 5 nanometre-class patterns with far less electricity than EUV. Its main weaknesses are particles, template wear and alignment accuracy.`,
grad:`### Process (Canon J-FIL)
1. Inkjet dispenses picolitre drops of UV-curable resist on the wafer, positioned according to pattern density.
2. The 1x template (quartz with relief pattern) is lowered; capillary action fills template features in seconds.
3. UV cure, then separation.
4. Residual layer is etched ([[etch]]).
Technology originated at UT Austin (Willson, Sreenivasan) and Molecular Imprints (acquired by Canon, 2014).

### Systems and status (as reported)
- **FPA-1200NZ2C:** shipped to the Texas Institute for Electronics (TIE), Austin, in Sept 2024, as reported by Canon; claims 14 nm half-pitch (5 nm node class) with prospects for 2 nm node with improved masks.
- Kioxia has piloted NIL for NAND, and Canon targets memory first.
- Claims of ~90% lower power vs. EUV and lower cost (company claims, not independently verified).

### Strengths
No complex projection optics or EUV source; simple, 1x template with high resolution and low LER (molecular-scale replication); low power.

### Limitations
- **Defectivity:** particles trapped under the template, template wear; target defect density ~<0.1/cm$^2$ for logic is difficult.
- **Overlay:** ~3-4 nm in Canon's reports vs ~1 nm for scanners; thermal and distortion issues with 1x templates ([[overlay-alignment]]).
- **Template cost and replication:** 1x masters made by e-beam; replicas needed ([[multibeam-mask-writer]]).
- **Throughput:** ~tens of wafers/hour per module (multi-head cluster options).
Best fit: layers with relaxed overlay and regular patterns (NAND, possibly DRAM); not yet proven for leading logic.

Overlay between template and wafer is corrected by tuning magnification and distortion with thermal and mechanical actuators on the template.`,
deep:`### Fluid mechanics of filling
Fill time is set by capillary-driven flow in nanochannels and squeeze-film dynamics between template and wafer. For a template of gap $h$ and lateral extent $L$, squeeze-film (Stefan) flow time scales as $t\\sim\\dfrac{3\\mu L^2}{4Ph^2}$ shows strong dependence on gap thickness; drop-on-demand dispensing sets local volume to minimize residual layer thickness (RLT, 10-20 nm) nonuniformity. Gas dissolution (helium purge) accelerates filling since trapped gas dissolves in the resist.

### Resolution limit
Replication fidelity is limited by template feature size and resist shrinkage (3-8% on cure) instead of optics: sub-10 nm features have been demonstrated in lab. However, line edge roughness arises from the template (which is e-beam written, e.g., 1.5-2 nm LWR) and transfers 1:1, lacking the smoothing of optical blur; the 1x template inherits full-size mask error (MEEF$\\equiv1$ but no 4x demagnification relief) so template CD uniformity must be $<$ 1 nm at wafer scale.

### Overlay
Alignment moiré marks are read through the template; wafer and template thermal distortion corrected by actuators (magnification control ~ppm) and heating the template; reported overlay is ~3-4 nm (est.), several times worse than a scanner.

### Frontier
Multi-field simultaneous imprint, in-situ defect inspection and cleaning, template replica economics, and NIL for high-volume DRAM/NAND at Kioxia. Open: demonstrating logic-class defect rates (<0.01/cm$^2$) and overlay <2 nm at HVM throughput.

### Defect mechanisms
Imprint defects fall into four families: (i) particles between template and wafer, which embed in or damage the template and cause repeated defects on every subsequent field (the template is 1x, so one damaged feature prints everywhere, an effect similar to a mask defect without the 4x forgiveness); (ii) non-fill defects from trapped gas or insufficient resist volume; (iii) separation defects (resist tearing, pattern collapse) as the template is lifted, related to template surface energy and anti-stick coatings; and (iv) template wear. Mitigation is a combination of cleanroom-grade particle control, in-situ template cleaning, periodic inspection of imprinted wafers, and replica-template exchange. A pragmatic consequence is that nanoimprint's first applications favor memory, in which redundancy can mask low defect densities.`},
policy:{who:`Canon is the only commercial vendor of production nanoimprint steppers for semiconductors; template suppliers include DNP and Toppan; users include Kioxia and the Texas Institute for Electronics (research).`, choke:`Template replication infrastructure and defect-free imprinting are vendor-specific; adoption would offer an alternative to ASML for some layers but is unproven for logic.`, china:`Chinese sales of Canon NIL tools are not publicly documented; any export would depend on Japanese licensing of lithography equipment; domestic nanoimprint R&D exists (e.g., in universities and some start-ups).`, controls:`Nanoimprint tools capable of advanced patterns may be treated as lithography equipment under Japan METI/US EAR rules (ECCN 3B001 family); applicability to NIL specifically is not widely documented.`}
});

N({id:'euv-vs-multipat-cost', parent:'multipat', ord:14, title:'EUV versus multi-patterning: cost per layer', short:'One EUV exposure costs several times an immersion pass but replaces 2-4 litho-etch loops; the crossover set the adoption pace.', tags:'cost per layer EUV vs multipatterning cost of ownership tool price wafer pass crossover economics SAQP LELE',
levels:{
simple:`An EUV scanner costs roughly three to six times as much as the best deep-ultraviolet scanner, and each wafer pass is more expensive. But a single EUV pass can replace three or four rounds of exposing and etching with older tools.

Whether EUV is cheaper depends on how many rounds it replaces and how fast the machine runs. At the tightest layers EUV wins; for relaxed layers the older tools stay cheaper.`,
grad:`### Cost-per-pass model
$$C_{pass}=\\frac{C_{tool}\\,f_{fix}+C_{opex}}{\\mathrm{wph}\\times u\\times 8760}$$ with $f_{fix}$ the annual fixed-charge rate (depreciation, ~15-25%/yr), $u$ uptime/utilization.

### Rough numbers (est.; public estimates, not vendor quotes)
| | ArF immersion NXT | EUV 0.33 NA | High-NA EUV |
|---|---|---|---|
| Tool price | ~$60-90M | ~$200M+ | ~$380-400M (reported) |
| Throughput | ~250-295 wph | ~160-220 wph | ~110-175 wph |
| Power | ~0.1-0.2 MW | ~1+ MW | higher |
| Relative cost per pass | 1x | ~3-5x | ~5-8x |

### Layer substitution
One EUV exposure at ~28-36 nm pitch replaces LELE or SAQP + cuts (2-4 litho/etch loops each with deposition, etch, clean), saving process steps, cycle time and yield loss from overlay accumulation ([[lele-litho-etch]], [[saqp-spacer]]). TSMC's N7+ and N5 and Samsung's 7LPP adopted EUV where this crossover held.

### Variables
- Dose/resist sensitivity ([[rlsd-tradeoff]]), pellicle transmission ([[euv-pellicle]]).
- Source uptime, mask cost and defect risk ([[mask-blanks-defects]]).
- Stochastic defect yield ([[stochastic-defects]]).
- For High-NA: single exposure vs 0.33 NA double patterning at pitches below ~26 nm; Intel and others evaluate 0.55 NA at ~2027-28 timelines ([[anamorphic-highna]]).

### Result
EUV adoption spread layer by layer. Costs are tracked inside foundry proprietary models; vendors' only public figures are tool prices and throughput specs ([[stage-dynamics-wph]]). Cost per layer is also sensitive to defect-driven rework and mask counts, which the simple per-pass formula ignores. Fabs therefore compare complete layer flows (litho, etch, deposition, clean, metrology) rather than exposure steps alone.`,
deep:`### Crossover condition
Replace $k$ immersion litho-etch loops (each with cost $C_{LE}$ including litho, etch, deposition, clean) by one EUV loop costing $C_{EUV}$. EUV wins when
$$C_{EUV}<k\\,C_{LE}\\ \\text{(after yield and cycle-time credits)}.$$ Yield: each extra loop introduces overlay and defect risk $y_{loop}$; the effective yield factor $Y=y_{loop}^{\\,k}$ vs $y_{EUV}$ (with stochastic losses). In an illustrative case with $C_{EUV}\\approx3.5C_{lit,193i}$ and $C_{LE}\\approx1.7C_{lit,193i}$ (litho being ~60% of loop cost), crossover is $k\\approx2$, consistent with EUV being first used where $k\\geq2$-$3$.

### Sensitivity
Throughput 200 → 300 wph reduces EUV cost per pass by ~1/3; source uptime 85% → 95% by ~10%. Dose 30 → 50 mJ/cm$^2$ reduces effective throughput by ~30% on source-limited tools ([[stage-dynamics-wph]]). Cost of energy (~1 MW tool) is a few percent of pass cost at typical power prices, but sustainability metrics (kWh/wafer layer) are rising.

### Frontier
High-NA vs 0.33 NA multi-patterning decisions at A14/A10-class nodes; DRAM adoption of EUV on 5+ layers; Hyper-NA economics ([[hyper-na]]). Open: independent, audited cost data; most estimates come from consultancies and analysts.

### What the crossover looks like in practice
Early adopters used EUV on a few layers per node (e.g., 4-5 layers at 7 nm, 14-20 at 3 nm and below; est.), selecting layers where a single EUV pass replaced three or more immersion passes. Memory (DRAM) came later because overlay and defect budgets are different and pitches are still printable with SAQP, but 1-alpha and 1-beta DRAM nodes use EUV for several layers. A second consideration is cycle time: removing 2-3 litho-etch loops shortens a layer's flow by days, which affects work-in-progress cost and learning rate. The cost comparison is also dynamic: EUV tool productivity improves yearly (throughput, uptime), while the multi-patterning cost is mostly static, so the crossover moves toward EUV, but each new layer or node has to be justified by stochastic yield at the needed dose.`}
});

N({id:'euv-export-controls', parent:'euv', ord:11, title:'EUV export controls and the Dutch licensing regime', short:'No EUV scanner has been shipped to China; ASML needs Dutch licenses, backed by US pressure, for EUV and advanced DUV.', tags:'EUV export control ASML Netherlands license China EAR Wassenaar 2019 EUV Chinese prototype Huawei SiCarrier Zeiss Cymer Trumpf',
levels:{
simple:`ASML of the Netherlands is the only company in the world that makes EUV scanners, and the Dutch government, under US pressure, has not allowed any to be sold to China since 2019. Without EUV, Chinese chipmakers must use older deep-ultraviolet tools with many extra steps to reach advanced nodes.

China is trying to build its own EUV technology, but reports suggest only early prototypes exist, and the supply chain of mirrors, lasers and masks behind EUV is enormously difficult to replicate.`,
grad:`### Regime
- **ASML monopoly:** 100% of EUV scanners; no second supplier. Subsystems: Zeiss (optics), Cymer (source, owned by ASML) with Trumpf (CO$_2$ laser), VDL, plus mask blanks (Hoya, AGC), actinic inspection (Lasertec) and resist (JSR, TOK).
- **Netherlands:** exports of EUV need a Dutch license (EU dual-use law, with national measures); ASML's license for China was not renewed after 2019 and no EUV tool has been shipped to a Chinese customer.
- **United States:** EAR (3B001.f lithography, 3D/3E technology) plus foreign direct product rules; US persons restrictions; pressure on allies to align; 2024-25 expansions to servicing, parts and metrology.
- **Japan:** METI controls related items (mask inspection, resist-related equipment, coaters/developers for EUV).

### What is covered
EUV scanners and their critical parts (collector, source, optics), EUV-specific masks/blanks/inspection tools, technology and software, and servicing. Immersion DUV is controlled separately ([[duv-export-controls-nl]]).

### China's response (status as of late 2026; many claims unverified)
- Domestic programs (state labs at CIOMP, SIOM; companies reported to include Huawei-affiliated SiCarrier and SwaySure) pursue LPP/DPP sources, multilayer optics and masks.
- Reports (e.g. Reuters, late 2025) of a prototype EUV system in Shenzhen assembled with former ASML engineers' help; reported targets of working chip production around 2028-2030; no independent verification.
- Meanwhile, SMIC and Huawei use multi-patterning with immersion DUV ([[saqp-spacer]], [[immersion-duv-china]]).

### Strategic reading
EUV denial raises cost and cycle time for Chinese 5 nm-class chips, but does not eliminate production. Rebuilding EUV requires co-developed light source, optics, mask blank/inspection and resist ecosystems ([[lpp-tin-plasma]], [[zeiss-euv-optics]], [[mask-blanks-defects]], [[actinic-inspection]], [[japan-resist-suppliers]]).`,
deep:`### Why the chokepoint is multi-layered
The EUV ecosystem has several single-point-of-failure suppliers: Zeiss (optics), Trumpf (CO$_2$ laser), Cymer/ASML (source), Lasertec (actinic inspection), JSR/TOK/Shin-Etsu (resist), Hoya/AGC (blanks), Corning/Schott (substrates). Denying one is not necessary if end-to-end integration knowledge is the barrier. The relevant question is the time to replicate each at production-grade: e.g., EUV sources took ~20 years and >$ billions from first LPP experiments to HVM-grade 250 W.

### Enforcement economics
Controls are enforced mainly through (i) licensing of ASML's complete tools, (ii) restrictions on subsystem sales (lasers, optics, stages), (iii) service/parts denial, and (iv) pressure on Japanese suppliers. Because the final tool is only sellable by one company, enforcement is concentrated and effective for sales, though less so for technology diffusion via personnel and second-hand components.

### Technical gap indicators
Public indicators: source power at IF (≥250 W in production vs. lab tens of watts reported elsewhere, est.), mirror reflectance uniformity, overlay (≤1.1 nm), dose stability, uptime (>80%). A first-gen domestic tool with, e.g., 50 W-class source and <100 wph could still serve pilot lines for 7-5 nm-class layers but at high cost per wafer ([[euv-vs-multipat-cost]]).

### Open questions
Alternative approaches (e.g., BEUV, FEL sources, synchrotron-based, e-beam direct write, nanoimprint [[nanoimprint-canon]]) as ways to bypass the EUV supply chain; evolution of controls on components; and ASML's China revenue trajectory.

### Timeline and revenue effects
ASML reports sales by region; China accounted for roughly a quarter to over a third of total systems sales in 2023-2025 (mostly DUV), with the share projected to fall as controls and stock-building run their course (est.). EUV systems themselves have never been part of that, so the revenue effect arises from DUV, servicing and installed base management. This affects ASML's outlook for 2026 and beyond, and also shifts the market in favor of domestic suppliers in China and of Japanese vendors (Canon, Nikon) selling lower-end tools that are not controlled.`,
},
policy:{who:`ASML (Netherlands) is the sole EUV scanner vendor (~100% share); key suppliers: Zeiss SMT (optics), Trumpf (laser), Cymer (ASML, source); Lasertec (inspection), Hoya/AGC (blanks), JSR/TOK/Shin-Etsu (resists).`, choke:`Every major subsystem has one or two qualified suppliers; integration and software know-how are as critical as hardware.`, china:`No EUV tool installed; reported prototype efforts (Huawei-linked SiCarrier and others) with unverified performance; China relies on immersion DUV multi-patterning for advanced nodes.`, controls:`Dutch export license requirement for EUV (since 2019 effectively denied for China); US EAR ECCN 3B001.f and related parts/technology controls with FDPR; Japan METI controls on EUV-related inspection and resist-coating equipment (2023 additions); Chinese countermeasures include export controls on gallium, germanium, antimony, graphite and rare earths.`}
});
