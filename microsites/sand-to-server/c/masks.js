N({id:'masks',parent:'root',ord:2,title:'Photomasks',short:'The layout is pre-distorted by physics simulation, then written with electron beams onto quartz or EUV mirror blanks.',seq:true,glyph:GLYPH.masks,tags:'reticle mask OPC',
levels:{
simple:`A photomask (or "reticle") is the stencil for one layer of the chip. Light shines through it, or reflects off it for EUV, and the pattern is shrunk four times onto the wafer.

The surprise is that the mask doesn't look like the chip. Features on the wafer are smaller than the wavelength of light, so light bends and blurs. The mask has to be deliberately distorted with serifs, bumps, and tiny "assist" shapes that never print, so the blur produces the right shape. Computing those distortions takes some of the largest computer jobs in industry. The masks are then drawn with electron beams and inspected for defects smaller than a virus.`,
grad:`### Mask types
- **DUV (193 nm):** fused silica with a patterned absorber. Older masks use binary chrome-on-glass; leading-edge DUV masks use attenuated phase shift (MoSi, ~6% transmission, 180° phase), which improves image contrast.
- **EUV (13.5 nm):** *reflective*, because no material is transparent at 13.5 nm. An ultra-low-expansion glass substrate carries ~40 Mo/Si bilayers (a Bragg mirror, ~67% peak reflectance), a Ru capping layer, and a TaBN-based absorber. Illumination is off-axis at ~6°.

### Flow
1. **OPC/ILT:** computational correction of the layout ([[opc|computational lithography]]).
2. **Fracture** into writer shapes; mask data prep.
3. **Write:** variable-shaped e-beam or multi-beam writers ([[maskwrite|mask writing]]).
4. **Develop, etch absorber, strip, clean.**
5. **Inspect, review, and repair** ([[maskinsp|inspection]]).
6. **Pellicle mount** where used.

A leading-edge mask set has ~70–100 masks, of which ~20–30 are EUV at N3/N2. Critical-mask cost is ~$0.5–1M+ each, so a full set runs to tens of millions of dollars.

### Why 4×?
Projection optics reduce 4× (8× along one axis for high-NA's anamorphic design), which relaxes mask CD and defect requirements by the same factor. A 26×33 mm wafer field is a 104×132 mm pattern on a 6-inch (152 mm) mask blank.`,
deep:`### MEEF: masks don't scale linearly
Near the resolution limit, mask CD errors are *amplified* on the wafer. The mask error enhancement factor is

$$ MEEF = ∂CD_{wafer}/∂(CD_{mask}/M) $$

It reaches 2–4 at low $k_1$. A 1 nm mask error (wafer scale) can thus become 3 nm on the wafer, and mask CD uniformity specs end up at ~1 nm (3σ, wafer scale).

### EUV mask 3D effects
The absorber is ~50–70 nm thick, several wavelengths. With 6° oblique incidence that causes:
- **shadowing:** orientation-dependent CD bias
- **telecentricity errors and pattern shift through focus**
- **best-focus shifts that depend on pitch**

All of these must be modeled with rigorous EMF solvers (RCWA/FDTD), not thin-mask Kirchhoff. Low-n absorbers (Ru-, Ta-, or Pt-based alloys with refractive index n < 0.95) act as phase-shifting absorbers and partially cancel these effects. They are the frontier for high-NA.

### Multilayer physics
The Mo/Si stack is a 1D photonic crystal. Bragg's condition with refraction correction:

$$ 2d\sqrt{n̄^2 − cos^2θ} = mλ,  d ≈ 6.9 nm $$

Reflectivity is limited by absorption in Mo and interface roughness and interdiffusion. Interface roughness reduces reflectance through a Debye–Waller-type factor, $R ∝ exp(−(4πσ\cosθ/λ)^2)$. Sub-0.2 nm interface quality therefore matters, and B₄C diffusion barriers can push peak R from ~67% toward 70%.`},
policy:{who:`- **Mask shops:** captive at TSMC, Samsung, and Intel; merchant shops Toppan/Tekscend, DNP, and Photronics.
- **Blanks:** HOYA (dominant) and AGC (EUV), S&S Tech (Korea), Shin-Etsu (DUV).
- **Writers:** NuFlare (Toshiba) and IMS Nanofabrication (multi-beam).
- **Inspection:** KLA, Lasertec (actinic EUV), Zeiss (AIMS, repair).
- **Pellicles:** Mitsui Chemicals; CNT pellicles in development.`,
choke:`Every link is one or two firms:
- EUV blanks: HOYA and AGC.
- Actinic patterned-mask inspection: Lasertec.
- Multi-beam writers: IMS.
- AIMS EUV and mask repair: Zeiss.`,
china:`- **Mask shops:** domestic shops (SMIC captive, China Resources/CR Micro, Qingyi) serve mature and some advanced DUV.
- **EUV:** no EUV mask ecosystem exists, and none is needed without EUV scanners.
- **Inputs:** blanks and writers for advanced masks are imported.`,
controls:`- **Mask equipment:** mask writers and EUV mask-blank and patterned-mask inspection tools are controlled (US licence for China since Oct 2023; Japan since July 2023 for the inspection tools).
- **US Dec 2024 rule:** expanded control coverage of tools and software used in mask making and computational lithography.`}});

N({id:'opc',parent:'masks',title:'Computational lithography (OPC, ILT, SMO)',short:'Inverting the imaging physics so the printed pattern matches the design.',tags:'optical proximity correction inverse lithography source mask optimization',
fig:()=>S.fig(S.svg('0 0 660 220',`
${S.t(110,20,'Design intent','b')}${S.r(60,40,100,30,'res')}${S.r(60,90,30,90,'res')}
${S.t(330,20,'OPC-corrected mask','b')}${S.p('M270 38h110v6h8v26h-8v6h-82v62h4v34h-38v-34h4v-68h-6v-26z','res')}${S.r(232,100,6,70,'res')}${S.r(318,100,6,70,'res')}${S.t(330,200,'serifs, hammerheads, sub-resolution assists','s')}
${S.t(550,20,'Printed on wafer','b')}${S.p('M502 52q0-12 12-12h86q12 0 12 12v6q0 12-12 12h-62q-6 0-6 8v82q0 12-12 12h-6q-12 0-12-12z','res')}
${S.a(172,110,222,110)}${S.a(400,110,480,110)}`),'OPC adds features that look wrong on the mask so that the diffraction-blurred image comes out right.'),
levels:{
simple:`Because light blurs at these tiny sizes, corners round off, line-ends pull back, and isolated lines print differently from dense ones. Optical proximity correction (OPC) is software that predicts this blur and pre-distorts the mask to cancel it. It adds little hammerheads on line-ends, serifs on corners, and skinny "assist" lines that are too thin to print but steer the light. The most advanced version solves the full inverse problem, "what mask gives exactly this wafer image?", using GPU farms.`,
grad:`### The forward model
Aerial image formation under partially coherent illumination follows Hopkins' formulation:

$$ I(x) = ∬ TCC(f_1,f_2) M(f_1) M^*(f_2) e^{2πi(f_1−f_2)x} df_1 df_2 $$ TCC is the transmission cross-coefficient: illumination source × pupil, including aberrations and polarization.

Computationally, the TCC is decomposed into a sum of coherent kernels (SOCS, the sum of coherent systems). The image is then $Σ_k λ_k |h_k ⊗ M|^2$.

A **resist model** maps aerial intensity to printed edges. It includes acid diffusion blur, threshold, and empirical terms. It is calibrated against thousands of CD-SEM measurements.

### OPC
Model-based OPC fragments edges into segments. It iteratively moves each segment to drive edge-placement error (EPE) to zero at evaluation points, with ~10^10–10^11 edges per layer. Sub-resolution assist features (SRAFs) are placed by rules or models to make isolated features behave like dense ones, which improves the process window.

### ILT and SMO
- **ILT:** treats the mask as a continuous image and solves an optimization, minimizing $‖I(M) − target‖$ plus regularizers, by gradient descent. It yields curvilinear masks with better process windows. Full-chip ILT became practical with GPUs and curvilinear multi-beam writers around 2020–23.
- **SMO:** optimizes the illumination source shape (freeform pupils on ASML FlexRay) jointly with the mask, for the critical patterns.`,
deep:`### Why the inverse problem is hard
Imaging is a band-limited, nonlinear (|·|²) map. Many masks produce similar images, so the problem is ill-posed. Regularization encodes manufacturability: curvature limits, minimum width and space, mask-rule checks. Gradients come from the adjoint method. For SOCS imaging:

$$ ∂I/∂M = 2Σ_k λ_k h_k^* ⊗ [ (h_k ⊗ M)^* ] $$

GPUs handle the FFT-heavy convolutions. NVIDIA's cuLitho (adopted by TSMC and Synopsys) claims ~40×+ speedups, turning weeks of CPU-cluster time into overnight jobs.

### Stochastic-aware OPC
At EUV, photon shot noise and resist chemistry noise produce **stochastic defects**: missing contacts and microbridges. Their probability depends on local image log-slope (ILS) and dose. Modern OPC/ILT therefore optimizes the *probability of failure*, not just mean EPE. It maximizes NILS (normalized image log-slope),

$$ NILS = w·(∂\ln I/∂x)|_{edge} $$

at the stochastically weakest sites. See [[stochastics|EUV stochastics]].

### ML surrogates
Neural network models now accelerate rigorous 3D mask and resist simulation, and initialize ILT. Accuracy demands (sub-nm EPE) keep physics models in the final loop.`},
policy:{who:`Synopsys (Proteus), Siemens EDA (Calibre OPC/nmOPC), ASML Brion (Tachyon, closely tied to scanner data), and NVIDIA cuLitho on the acceleration side.`,choke:`Brion's scanner-aware models and full-chip ILT are deeply integrated with ASML tooling and foundry data.`,china:`- **Tools:** domestic computational-lithography efforts exist (e.g. Dongfang Jingyuan/东方晶源, Yuweitek), but leading-edge OPC still relies on foreign software where it can be obtained.
- **Hardware:** GPU access affects throughput.`,controls:`- **Dec 2024 US rule:** added controls on software for computational lithography and on related ECCNs (3D992/3D001-type entries).
- **Other software:** EDA and TCAD controls for GAA apply separately.`}});

N({id:'maskwrite',parent:'masks',title:'Mask writing',short:'Electron beams draw the pattern; multi-beam writers paint 262,000 beamlets at once.',tags:'e-beam variable shaped beam multi-beam MBMW',
levels:{
simple:`Masks are drawn with electron beams, because electrons have a far shorter wavelength than light and can draw features of a few nanometres. Older machines draw one rectangle at a time. The newest use a quarter-million tiny beams switched on and off together, like a printer head. That is what makes complex curvy mask patterns affordable to write in about ten hours.`,
grad:`### Writers
- **VSB (variable shaped beam):** NuFlare EBM series, 50 keV. Writes rectangles and triangles shot by shot. Write time scales with shot count, which explodes for curvilinear or ILT patterns.
- **MBMW (multi-beam):** IMS Nanofabrication. An aperture plate creates 512×512 = 262,144 beamlets, each individually blanked, raster-scanning in a pixel grid at ~10 nm pixel with gray-level dose. Write time is roughly independent of pattern complexity, which enabled curvilinear ILT.

### Resist and process
Chemically amplified or non-CA e-beam resists, post-exposure bake, development, and dry etch of the absorber (Cr: Cl₂/O₂; TaBN: Cl- and F-based chemistries).

### Error sources
- **Proximity effect:** backscattered electrons from the substrate spread exposure over ~10 µm at 50 keV. Writers correct it by dose modulation.
- **Fogging:** electrons scattered back from the column re-expose the mask.
- **Resist heating, charging, and placement drift.**

Image-placement (registration) specs at N3 are ~1–1.5 nm (3σ, wafer scale).`,
deep:`### Electron-optics trade-offs
Resolution is limited by the beam's spot size, which is set by aberrations (∝ $C_sα^3$) and by space-charge Coulomb interactions. Coulomb blur grows with total beam current, which is why VSB current density is capped and throughput falls. Multi-beam spreads the current across many beamlets, so it can run high total current at modest per-beam blur.

### Proximity-effect model
Energy deposition is often modeled as a double Gaussian point-spread function:

$$ f(r) = 1/(π(1+η)) [ e^{−r^2/α^2}/α^2 + η e^{−r^2/β^2}/β^2 ] $$ Forward-scatter width α ~ tens of nm, backscatter width β ~ 10 µm at 50 keV, η ≈ 0.5–0.7 on quartz.

Correction solves for a dose map that equalizes deposited energy at pattern edges, which amounts to deconvolution under positivity constraints.

### Shot noise again
For EUV-era masks, e-beam resist sensitivity (~50–100 µC/cm²) is a trade between throughput and electron shot noise. The same Poisson physics as [[stochastics|EUV stochastics]] applies, but at 4× scale and with a much larger dose budget.`},
policy:{who:`NuFlare Technology (Japan, VSB and multi-beam). IMS Nanofabrication (Austria, multi-beam), majority-owned by Intel, with stakes sold to Bain Capital (2023) and TSMC (2023).`,choke:`IMS multi-beam writers made over 98% of production EUV masks (2022 analyst estimate), though NuFlare also sells multi-beam tools.`,china:`Domestic e-beam writer development is at an early stage. Chinese mask shops use older imported writers.`,controls:`Mask writers are controlled under US and Wassenaar lithography-equipment entries, and the Dec 2024 package tightened coverage. Writers are also covered by Japanese and Austrian/EU dual-use rules.`}});

N({id:'euvmask',parent:'masks',title:'EUV mask blanks & pellicles',short:'A mirror made of 80 alternating atom-thin layers, with a defect budget of almost zero.',tags:'Mo/Si multilayer blank pellicle phase defect',
fig:()=>S.fig(S.svg('0 0 600 260',`
${S.r(60,200,480,40,'ox')}${S.t(300,225,'LTEM substrate (ultra-low expansion glass)','b')}
${Array.from({length:14},(_,i)=>S.r(60,194-i*8,480,4,i%2?'si':'w')).join('')}${S.t(570,150,'40× Mo/Si','s','end')}
${S.r(60,84,480,6,'nit')}${S.t(570,82,'Ru cap','s','end')}
${[80,190,330,440].map(x=>S.r(x,46,80,38,'poly')).join('')}${S.t(300,36,'Absorber (TaBN / low-n)','s')}
${S.p('M120 0L160 84','uvs')}${S.p('M160 84L200 0','uvs')}${S.t(220,16,'6° incidence','s','start')}`,520),'An EUV reflective mask in cross-section. A buried bump in the multilayer becomes a printable phase defect.'),
levels:{
simple:`EUV light is absorbed by everything, including air and glass, so EUV masks are mirrors, not stencils. Each one is a glass block coated with about 80 alternating layers of molybdenum and silicon, each just a few atoms thick, which together reflect 13.5 nm light. A speck of dust buried under the layers can warp them and print a defect on every chip, so these blanks are among the most defect-free objects ever made. A thin "pellicle" film can be stretched above the mask to keep particles off, but it must survive intense EUV light and let most of it through twice.`,
grad:`### Blank specs
- **Substrate:** low-thermal-expansion glass (CTE ~0 ± 5 ppb/K).
- **Coating:** ion-beam deposition of Mo/Si bilayers.
- **Defects:** the target is zero printable defects. A ~1–2 nm high, ~30–50 nm wide bump in the multilayer can shift phase enough to print.
- **Defect handling:** blanks are inspected actinically (Lasertec ABICS) and binned by defect map. Mask writers then place patterns so that absorber covers the remaining defects ("defect mitigation by pattern shift").

### Pellicles
- **Purpose:** keep particles out of the focal plane, a few mm away, so they blur out instead of printing.
- **First generation:** polysilicon-based, ~83–88% single-pass transmission. Light passes twice, so ~70–77% net, a direct throughput hit.
- **Next generation:** carbon-nanotube membranes target ≥90–95% single-pass transmission and survive ~600+ W source powers, where membrane temperatures reach ~600–1,000 °C.

Some layers run pellicle-less to save dose, at higher particle risk managed by reticle inspection.`,
deep:`### Phase-defect physics
A bump of height $h$ in the multilayer changes the reflected phase by about

$$ Δφ ≈ 4πh\cosθ/λ ≈ 0.9 rad/nm $$ This applies if the bump propagates conformally through the stack.

A 1.5 nm bump thus yields a phase error of ~π/2, enough to darken a spot in the aerial image. Smoothing deposition strategies (ion-assisted planarization) reduce propagation of substrate pits and bumps.

### Pellicle thermal limits
Absorbed power per area $P_{abs}=α·I$ with ~10–15% absorption at 600 W source power gives several W/cm². Cooling is only radiative, $εσT^4$, because the pellicle is in vacuum with no conduction path. Equilibrium temperature therefore scales as $(P/ε)^{1/4}$, and high-emissivity coatings are essential. The membrane must also survive hydrogen plasma from the scanner environment.

### Why high-NA changes the mask
At NA 0.55, keeping 6° incidence would force angular overlap between incident and reflected cones. ASML's answer is anamorphic 4×/8× demagnification, which halves the wafer field to 26×16.5 mm. Large dies then need **stitching** across two exposures, a design and overlay problem.`},
policy:{who:`- **EUV blanks:** HOYA (estimated above 75%) and AGC.
- **Blank inspection:** Lasertec.
- **Pellicles:** Mitsui Chemicals (ASML-licensed polysilicon); CNT pellicles from Canatu (Finland, with Mitsui) and imec partners.`,choke:`EUV blanks are dominated by HOYA, and actinic blank inspection was reported in 2019 to have a single supplier, Lasertec. Both are Japanese.`,china:`No EUV blank or pellicle production at commercial scale.`,controls:`EUV mask-blank inspection tools are licensed by the US (China) and Japan (all destinations).`}});

N({id:'maskinsp',parent:'masks',title:'Mask inspection & repair',short:'Finding and fixing nanometre defects on a pattern that will be printed millions of times.',tags:'actinic inspection Lasertec AIMS repair',
levels:{
simple:`A defect on a mask repeats on every chip it prints, so masks are inspected exhaustively. Machines compare the mask to the design or to a neighbouring identical die. When they find a defect, an electron-beam tool can deposit or etch away material with nanometre precision to repair it. For EUV masks, the most reliable inspection uses EUV light itself, which, as publicly reported, only one company (Lasertec) builds tools for.`,
grad:`### Inspection modes
- **Die-to-die or die-to-database:** high-resolution imaging of the pattern, flagging differences above threshold. DUV-wavelength (193 nm) inspectors (KLA Teron) handle most DUV and many EUV masks.
- **Actinic, at 13.5 nm** (Lasertec ACTIS for patterned masks): sees multilayer phase defects that are invisible at DUV and images the mask as the scanner will.
- **E-beam inspection:** very high resolution, slow, used for sampling.

### Review and repair
- **AIMS** (aerial image measurement, Zeiss) emulates scanner optics to judge whether a defect *prints*.
- **Repair** uses e-beam-induced deposition or etch with precursor gases (Zeiss MeRiT). Etch removes absorber; deposition fills missing absorber.
- **Particles** are removed by cleans. Each clean slightly erodes the absorber, so the number of cleans is limited.

### Requalification in the fab
EUV reticles without pellicles are re-inspected periodically, often by printing wafers and inspecting them ("wafer-based reticle requalification"), because particles can be added in the scanner.`,
deep:`### Detection limits
Defect signal-to-noise scales with optical resolution and the defect's scattering cross-section. For a sub-resolution particle, Rayleigh scattering gives $σ ∝ d^6/λ^4$, which is brutally steep. Inspection at λ = 193 nm for a ~10–20 nm defect is fighting both terms. Actinic EUV inspection gains $(193/13.5)^4 ≈ 4×10^4$ in scattering. Defect phase is also directly visible because the imaging physics matches the scanner's.

### Repair chemistry
Electron-beam-induced deposition (EBID) dissociates adsorbed precursor molecules (organometallics or halides) in the focal spot through secondary electrons. Resolution is limited by the secondary-electron range (~nm) and by surface diffusion of the precursor. Etch uses XeF₂-type chemistries for selective absorber removal. Halo control (stray deposition) matters at EUV, where nm of stray material is phase-significant.`},
policy:{who:`KLA (DUV-based mask inspection), Lasertec (actinic EUV: reported sole supplier), Zeiss (AIMS, MeRiT repair), NuFlare (mask inspection in Japan), Applied Materials (e-beam).`,choke:`Lasertec's ACTIS is the only commercial actinic patterned-mask inspection tool.`,china:`Domestic mask inspection exists for mature nodes. Advanced inspection is imported.`,controls:`Mask inspection equipment is controlled under 3B001/3B991 entries and Japanese METI rules.`}});
