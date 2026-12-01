N({id:'yield',parent:'root',ord:6,title:'Metrology, inspection & yield',short:'Measuring everything, finding defects among billions of features, and turning wafers into money.',glyph:GLYPH.yield,tags:'metrology inspection yield defect density process control',
levels:{
simple:`A fab can't see its transistors with the naked eye, or even an ordinary microscope, so it measures constantly. Light-based and electron-beam tools check the sizes of features, the thickness of films, and how well layers line up. Inspection machines scan wafers for defects such as particles, scratches, bridges, and missing patterns. All that data feeds back to keep hundreds of processes on target.

"Yield" is the fraction of chips on a wafer that work. It decides whether a fab makes money. New processes start with poor yields and climb as engineers hunt down the causes of each kind of failure.`,
grad:`### Categories
- **Metrology** (measure dimensions and properties): CD-SEM, optical critical-dimension scatterometry (OCD), ellipsometry, X-ray (XRF, XRR, XPS, SAXS), AFM, overlay metrology (image-based and diffraction-based), wafer geometry.
- **Inspection** (find anomalies): optical brightfield and darkfield patterned-wafer inspection, e-beam inspection (voltage contrast), unpatterned-wafer particle inspection, macro inspection, edge and bevel inspection.
- **Review and classification:** SEM review of inspection hits, automatic defect classification (now ML-based).
- **Electrical test:** in-line parametric test structures in scribe lines, then wafer sort.

### Yield learning
Yield = line yield (wafers surviving) × die yield. Die yield combines random defects (particles, stochastics) and systematic failures (layout-dependent litho or CMP hotspots, parametric outliers).

The learning cycle runs: inspect → classify → correlate to electrical fails → root cause → fix. A new node typically goes from ~defect density D₀ ≈ 1–2 cm⁻² at risk production to ≲ 0.1 cm⁻² in mature high volume. TSMC's speed on that curve is a core competitive advantage.`,
deep:`### The process-control loop as information theory
A leading fab generates petabytes of tool sensor data (FDC) and metrology data. Virtual metrology predicts wafer outcomes from tool sensors, and statistical learning finds the knobs. The limiting factor is often **sampling**: inline metrology measures a few sites on a few wafers per lot, and inspection covers a fraction of wafer area at full sensitivity. Optimal sampling and measurement allocation (where to spend metrology budget) is a decision-theoretic problem. Hybrid metrology fuses several tools' measurements with physical models (Bayesian).

### Detecting defects smaller than the wavelength
Optical inspection detects sub-resolution defects by their scattering perturbation against a highly periodic background. Rayleigh scattering ∝ d⁶/λ⁴ makes 10 nm defects very faint. Tools push to DUV/broadband plasma light (KLA), high-NA collection, polarization filtering, and massive die-to-die comparison. Below that, e-beam inspection with voltage contrast detects electrically open or shorted contacts. Its throughput is low, which motivates multibeam e-beam (ASML HMI's eScan, ~25 beams).`},
policy:{who:`KLA dominates (roughly three-quarters of metrology and inspection by one 2025 analyst estimate), followed by Applied Materials (e-beam, CD-SEM), Hitachi High-Tech (CD-SEM leader), ASML HMI (e-beam inspection, YieldStar), Onto Innovation, Nova (OCD, Israel), Camtek, Lasertec, Thermo Fisher (TEM/FA).`,choke:`- **Broadband plasma patterned inspection:** KLA.
- **CD-SEM:** Hitachi High-Tech.
- **Actinic mask inspection:** Lasertec.`,china:`Domestic process control is the least localized SME categories (very low domestic share). Players: Skyverse (中科飞测), RSIC (睿励), Shanghai Precision Measurement (精测电子), Dongfang Jingyuan (e-beam). Some are on the Entity List. Without good metrology, yield learning at advanced nodes is slow.`,controls:`US Oct 2022 and Dec 2024 rules cover metrology and inspection for advanced fabs. The US is particularly well positioned because of KLA's share.`}});

N({id:'metrology',parent:'yield',title:'Inline metrology',short:'Scatterometry, CD-SEM, ellipsometry and X-ray: measuring nm features without touching them.',tags:'OCD scatterometry CD-SEM ellipsometry XPS overlay metrology',
levels:{
simple:`Inline metrology checks that each step hit its target. Electron microscopes (CD-SEMs) photograph features from above to measure their width. Optical tools shine light on repeating patterns and analyse the reflected colours and polarization. Matching that signature against computer models reveals the 3D shape of the features. Ellipsometers measure film thicknesses to a fraction of an atom's width. Each measurement takes seconds and is repeated millions of times a month.`,
grad:`### Optical critical dimension (OCD / scatterometry)
Broadband spectroscopic ellipsometry or reflectometry on a periodic target gives a spectrum. Rigorous coupled-wave analysis (RCWA) simulates spectra for a parameterized profile (CD, height, sidewall angle, layer thicknesses), and regression or library matching extracts the parameters. OCD is fast, non-destructive, and gives 3D information, but it is *model-dependent*: parameter correlations can make different profiles fit equally well. ML-based OCD trained on reference metrology is increasingly common.

### CD-SEM
Low-voltage (~300–800 eV) SEM images. Edge detection on the secondary-electron signal gives CD and line-edge roughness. Shrinkage of resists under the e-beam and charging are error sources. Precision is ~0.1–0.2 nm (3σ) for repeated measurements. Accuracy relative to true CD is harder.

### Ellipsometry
Measures the change in polarization state, $ρ = r_p/r_s = tanΨ e^{iΔ}$, vs wavelength and angle. Inverts layer thicknesses and optical constants through a model. Sub-Å thickness precision on gate stacks.

### Overlay metrology
- **Image-based (IBO):** box-in-box and AIM targets.
- **Diffraction-based (DBO, µDBO):** asymmetry between ±1 orders of overlapping gratings is linear in the offset.

Both use targets in scribe lines or in-die. "On-device" overlay by e-beam is used to calibrate target-to-device offsets.`,
deep:`### RCWA in brief
The periodic permittivity is expanded in Fourier harmonics. Maxwell's equations are solved as an eigenproblem in each layer, and boundaries are matched with S-matrices. Convergence requires enough harmonics, and metals need many. The sensitivity matrix $J = ∂S/∂p$ and its conditioning determine which parameters are measurable. Fisher information sets precision limits:

$$ Cov(p̂) ≥ (J^TΣ^{−1}J)^{−1} $$ Hybrid metrology adds priors from other tools to break correlations.

### X-ray methods for 3D
- **CD-SAXS** (transmission small-angle X-ray scattering): measures 3D profiles of HAR structures (3D NAND holes) with model-based inversion. Lab sources are dim, so throughput is a challenge.
- **XPS:** composition of ultrathin films.
- **XRF:** metal thickness.

As structures become 3D (GAA, CFET, 3D NAND), buried-feature metrology, e.g. inner spacer recess depth between nanosheets, is a primary unsolved problem.`},
policy:{who:`KLA (SpectraShape OCD, Archer overlay), Nova (Israel, OCD), Onto Innovation (US), Hitachi High-Tech (CD-SEM), Applied (VeritySEM), ASML (YieldStar), Thermo Fisher, Bruker (X-ray/AFM).`,choke:`Hitachi's CD-SEM and KLA/Nova OCD at leading edge.`,china:`Domestic OCD and film metrology (RSIC, Skyverse) exist at mature-node performance.`,controls:`Within the US SME controls for advanced nodes. Some metrology was explicitly added in the Dec 2024 package.`}});

N({id:'inspect',parent:'yield',title:'Defect inspection & review',short:'Scanning a whole wafer for a 10 nm flaw, then deciding if it matters.',tags:'brightfield darkfield e-beam inspection voltage contrast defect review ADC',
levels:{
simple:`Inspection tools scan whole wafers at high speed looking for anything that differs from neighbouring identical chips: a particle, a bridge between lines, a missing via. They flag thousands of candidates. A slower, sharper electron microscope then reviews samples, and software (now mostly machine learning) classifies them so engineers can trace each defect type to the process step that causes it.`,
grad:`### Optical patterned-wafer inspection
- **Brightfield:** specular imaging with broadband DUV light. Most sensitive to pattern defects.
- **Darkfield / laser scattering:** high throughput, good for particles.
- **Die-to-die comparison:** pixel-level difference images, thresholded against noise. Process variation (color, grain) is the main noise.
- **Care areas and design-aware inspection:** focus sensitivity on critical regions using the layout.

### E-beam inspection
Higher resolution plus **voltage contrast**. A floating (open) contact charges differently from a grounded one and appears bright or dark, revealing buried electrical defects. Multi-beam tools raise throughput.

### Review and classification
SEM review at higher magnification with EDX for composition. Automatic defect classification (ADC) uses CNNs. "Nuisance" defects that never kill a die must be filtered out to keep data actionable.

### Kill ratio
Not every defect kills. Kill probability depends on size relative to the critical area of the layout at that layer. **Critical area analysis** computes, for each defect size, the area where a defect's center would cause a short or open.`,
deep:`### Critical area and yield
For defect size distribution $f(x) ∝ x^{−p}$ (p ≈ 3 typical) above a minimum size, and layout critical area $A_c(x)$:

$$ λ = D_0 ∫ A_c(x) f(x) dx ,  Y = e^{−λ} (Poisson) $$

$A_c(x)$ grows with $x$ once $x$ exceeds the minimum spacing. Integrating against $x^{−3}$ makes small defects at or just above the feature scale dominate. Each shrink therefore makes a previously harmless particle class lethal.

### Signal detection limits
Detection is a hypothesis test: defect signal vs process noise. Sensitivity improves with resolution (shorter λ, higher NA), but process noise also becomes more visible. KLA and Applied invest heavily in algorithms that learn the noise distribution per region (segmented auto-thresholding). In the stochastic era, defect rates of ~1 per 10^12 features require sampling strategies that guarantee detection of rare events. Inspecting enough area at e-beam resolution is impossible, so stochastic-defect prediction from metrology (LCDU, NILS) plus targeted inspection is the frontier.`},
policy:{who:`KLA (29xx/39xx brightfield, Surfscan for unpatterned), Applied (UVision, SEMVision), Hitachi, ASML HMI (e-beam), Lasertec, Camtek (packaging).`,choke:`KLA's broadband plasma brightfield inspection is near-monopoly at leading edge.`,china:`Skyverse and Dongfang Jingyuan are developing patterned inspection. Gaps are largest in brightfield sensitivity.`,controls:`- **US Dec 2024:** added inspection tools and FDPR scope.
- **Entity List:** some Chinese metrology firms are on it.`}});

N({id:'ymodel',parent:'yield',title:'Yield models & die economics',short:'Poisson, clustering, dies per wafer, binning, and what a good die actually costs.',tags:'yield model Poisson negative binomial Murphy dies per wafer cost per die binning',
levels:{
simple:`If defects land randomly on a wafer, a bigger chip is more likely to catch one. So yield falls quickly as chips get larger. A giant AI chip near the maximum printable size might have only about half its dies come out perfect, even in a very good fab.

Chipmakers fight back by designing in spares: extra cores or memory that can be switched off if they're broken. They also sell partly working chips as cheaper models, which is called "binning".`,
grad:`### Dies per wafer
For a die of area $A$ on a wafer of diameter $d$ (edge exclusion ignored):

$$ DPW ≈ π(d/2)^2/A − πd/\sqrt{2A} $$

### Yield models
- **Poisson:** $Y = e^{−AD_0}$. Pessimistic, because real defects cluster.
- **Murphy:** $Y = ((1−e^{−AD_0})/(AD_0))^2$.
- **Negative binomial (industry standard):**

$$ Y = (1 + AD_0/α)^{−α} $$ α is the clustering parameter, ~1–5. Poisson is recovered as α → ∞.

### Economics
Cost per good die ≈ wafer cost / (DPW × Y). With N3/N2 wafers at ~$20–30k, an ~800 mm² die gets ~65 candidates per wafer. At 50% yield that's ~$600–900 per good die before test and packaging. A ~100 mm² mobile SoC gets ~600 candidates and ~90% yield, ~$40–50 each. Big-die economics push toward chiplets, redundancy, and repair (SRAM row/column redundancy, disabled SMs).

### Parametric yield
Beyond functional defects, dies must meet frequency and power specs. Process variation produces a distribution of $F_{max}$ and leakage, binned into SKUs. Adaptive voltage scaling per die trims power for fast and leaky parts.`,
deep:`### Where negative binomial comes from
If defect density varies across the population (wafers, regions) as a gamma distribution with mean $D_0$ and shape α, then compounding Poisson over the gamma prior gives the negative binomial. Physically, α captures spatial clustering. Small α (heavy clustering) means more dies with zero defects, because defects concentrate in a few dies. Yield is then *higher* than Poisson at the same mean density, which favours large dies.

### Redundancy math
With $k$ spare units out of $n$ (e.g. 144 SMs on a die, 132 enabled), each failing independently with probability $q$:

$$ Y_{logic} = Σ_{i=0}^{k} C(n,i) q^i (1−q)^{n−i} $$

The overall die yield then multiplies by the yield of the non-redundant area (I/O, NoC, control) under the area model. That is why big AI dies are architected as arrays of identical tiles.

### Learning curves and competitiveness
Defect density falls roughly exponentially with cumulative wafer volume during ramp: experience curves. Being first to volume and having the most wafers compounds into structural yield leadership. Policy implication: denying a competitor volume at the leading edge (customer access, equipment for scale) slows its learning curve, not just its capacity.`},
widget:(h)=>{const w=S.wid(h,'Yield and cost per good die','300 mm wafer, negative-binomial yield. Try an 800 mm² AI die at D₀ = 0.1 (TSMC-like) vs 0.35 cm⁻² (an assumed 3–4× higher density).');const o=S.out(w);let v;
 const dpw=A=>Math.floor(Math.PI*150*150/A-Math.PI*300/Math.sqrt(2*A));
 const Y=(A,D,a)=>Math.pow(1+A/100*D/a,-a);
 const d=S.plot(w,{id:'yd',x:[20,858],y:[0,1],xl:'Die area (mm²)',yl:'Die yield',legend:1,series:()=>[{pts:S.fn(A=>Y(A,v.D,v.a),20,858),label:'negative binomial'},{pts:S.fn(A=>Math.exp(-A/100*v.D),20,858),label:'Poisson',dash:1}],marks:()=>[{x:v.A,label:'your die'}]});
 v=S.ctl(w,[{k:'A',label:'Die area',min:20,max:858,step:2,value:800,unit:'mm²'},{k:'D',label:'Defect density D₀',min:0.02,max:1,step:0.01,value:0.1,unit:'cm⁻²'},{k:'a',label:'Clustering α',min:0.5,max:10,step:0.5,value:2},{k:'c',label:'Wafer price',min:3,max:35,step:1,value:22,unit:'k$'}],x=>{v=x;const n=dpw(x.A),y=Y(x.A,x.D,x.a);o.innerHTML=`$${(x.c*1000/(n*y)).toFixed(0)} <small>per good die · ${n} dies/wafer · yield ${(y*100).toFixed(0)}% · ${(n*y).toFixed(0)} good</small>`;d()})},
policy:{who:`Yield management software: KLA (Klarity), PDF Solutions (Exensio), Synopsys (Yield Explorer), Onto (Discover). Foundry yield teams are the core capability.`,choke:`Volume and learning-curve advantage concentrate in TSMC.`,china:`SMIC's 7 nm-class yields are reported far below TSMC's equivalents. Huawei's Ascend dies (~600–700 mm² class) are especially yield-sensitive.`,controls:`Controls on metrology and inspection, and on US persons supporting advanced fabs, directly slow yield learning.`,
match:`- **Reported Ascend yields** are low (figures of 20–40% circulate in press reports, unconfirmed), and whether overlay or defects dominate is not public.
- **Open question:** which shipped Ascend 910B/C dies are SMIC-made and which are banked TSMC dies. One analyst estimate had the TSMC die bank lasting about nine months (single-sourced).`}});
