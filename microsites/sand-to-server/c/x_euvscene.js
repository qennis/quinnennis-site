// Sand to Server: EUV scanner scene — whole-machine overview + one node per component sub-scene
(function () {
const E = window.NODES && window.NODES.euv;
if (E) {
E.short = 'A ~180-tonne vacuum machine that makes 13.5 nm light from exploding tin, shapes it, bounces it off a reflective mask and shrinks the pattern 4× onto the wafer, about 200 wafers an hour.';
E.levels = {
simple: `An EUV scanner prints a chip's finest patterns. Follow one pulse of light through the machine from left to right:

1. **[[euvsource|Source]].** Tin droplets fly through a chamber 50,000 times a second. A powerful laser flattens each one, then blasts it into a plasma that glows at 13.5 nm. A curved mirror (the collector) gathers that glow into a focus.
2. **[[euv-illuminator|Illuminator]].** Two mirrors made of hundreds of tiny tiles reshape the light into an even stripe. They also choose the angles it arrives from, which matters for printing different patterns.
3. **[[euv-reticle-stage|Mask (reticle) stage]].** The light hits the mask: a mirror with the chip's pattern drawn on it in light-absorbing metal. The mask races back and forth while the stripe of light sweeps across it.
4. **[[euv-pob|Projection optics]].** Six ultra-smooth mirrors shrink the image 4× and focus it.
5. **[[euv-wafer-stage|Wafer stages]].** The wafer, coated in light-sensitive resist, moves in lockstep with the mask so the shrunken pattern lands in exactly the right place. A second stage measures the next wafer meanwhile.

At 13.5 nm nothing is transparent, not even air. So there are no lenses, only mirrors, and the whole light path is in a vacuum. Each mirror reflects about 70% of the light, so only a couple of percent of what the plasma makes ever reaches the wafer.`,
grad: `### One exposure, end to end
1. **[[euvsource|Source]] (left).**
   - A CO₂ laser fires a pre-pulse, then a main pulse, at ~50 kHz tin droplets.
   - The resulting plasma emits in a 2% band around 13.5 nm.
   - A Mo/Si-coated ellipsoidal **collector** images it to the *intermediate focus* (IF), where the source hands off to the scanner.
   - ~500 W in band at IF on current tools.
2. **[[euv-illuminator|Illuminator]].**
   - A *field facet mirror* (hundreds of small mirrors) chops the IF beam into beamlets and overlaps them into a uniform arc-shaped slit.
   - A *pupil facet mirror* sets the angular distribution (dipole, quadrupole, freeform) used for [[source-mask-opt|source-mask optimisation]].
3. **[[euv-reticle-stage|Reticle stage]].**
   - The reflective mask is a Mo/Si multilayer with a patterned absorber.
   - It is lit off-axis (chief ray ~6°) and scanned at ~4× wafer speed.
4. **[[euv-pob|Projection optics box]].**
   - Six aspheric multilayer mirrors at NA 0.33.
   - 4× reduction gives a 26 × 33 mm field from a 104 × 132 mm mask area.
5. **[[euv-wafer-stage|Twin wafer stages]].**
   - *Measure side:* one chuck maps wafer height and alignment marks.
   - *Expose side:* the other chuck scans under the slit, synchronised to the reticle stage at the nanometre level.

### The numbers that matter
| Spec | Value |
|---|---|
| Throughput | ~200+ wph at ~30 mJ/cm² (NXE:3800E) |
| Overlay | ~1 nm machine-to-itself |
| Resolution | ~13 nm half-pitch single exposure |
| Optical transmission (source → wafer) | ~2% |
| Mass | ~150–180 t, shipped in ~40 containers |

### Why the parts are what they are
Three constraints set the design:
- **No transparent materials at 92 eV.** Everything reflective: no lenses, no transmissive mask.
- **~70% per bounce.** Few mirrors, and every percent of reflectivity is throughput.
- **Few photons per feature.** Dose cannot be cut freely ([[stochastics|stochastics]]), so source power and resist sensitivity limit wafers per hour.

Next generation: [[highna|High-NA]] (NA 0.55, anamorphic 4×/8× optics, half-field).`,
deep: `### Imaging budget
Resolution follows $\\mathrm{HP}=k_1\\lambda/\\mathrm{NA}$. With $\\lambda$=13.5 nm, NA=0.33 and production $k_1$≈0.32–0.35, the result is HP≈13–14 nm. Depth of focus scales as $\\lambda/\\mathrm{NA}^2$ ≈ 120 nm before process margins. The wafer focus budget therefore needs leveling to a few nm, which is why the measure-side height map exists.

### Throughput model
Wafer throughput is roughly
$$\\mathrm{wph}\\approx \\frac{3600}{t_\\text{expose}+t_\\text{overhead}},\\qquad t_\\text{expose}\\propto \\frac{D\\,A_\\text{wafer}}{P_\\text{IF}\\,T_\\text{optics}}$$
- $D$: dose.
- $P_\\text{IF}$: source power at intermediate focus.
- $T_\\text{optics}$: illuminator × mask × projection-optics transmission (~0.02–0.03).

Stage acceleration and the measure/expose split reduce overhead. Above ~400 W, dose-limited time dominates.

### Off-axis mask illumination and 3D effects
The mask must be lit at an angle to separate incident and reflected beams. Combined with an absorber ~50–60 nm thick (≈4λ), this causes shadowing and pattern-dependent best-focus shifts ([[mask-3d-effects|mask 3D effects]]). It also explains why high-NA moved to anamorphic optics: 8× in the scan direction keeps the mask-side angles manageable.

### Contamination and lifetime
Each optic sits in ~1–5 Pa of H₂. EUV photo-ionisation creates hydrogen radicals and plasma that clean carbon and tin from surfaces ([[debris-h2-mitigation|debris mitigation]]). The trade-off is hydrogen-induced blistering and Sn redeposition, which limit collector lifetime to months.`
};
}

const comp = (o) => N(o);

comp({id:'euv-illuminator', parent:'euv', ord:2, title:'EUV illuminator', short:'Two facet mirrors turn the raw focus into a uniform slit of light and choose the angles it arrives from.', tags:'illuminator field facet mirror pupil facet FlexPupil EUV illumination',
levels:{
simple:`The light leaving the source is lumpy and comes from one spot. The illuminator makes it even and controls the directions it hits the mask from.

It does this with two special mirrors, each a mosaic of hundreds of tiny tilted tiles.
- **Field facet mirror:** each tile on the first mirror grabs a piece of the beam and sends it to the second mirror.
- **Pupil facet mirror:** the second mirror's tiles stack all those pieces on top of each other on the mask. Lumps average out into a smooth stripe of light.

Which tiles are switched on decides the angles of the light. Different chip patterns print best with different lighting angles, like a photographer moving lamps around a subject.`,
grad:`### Field and pupil facets
The illuminator is a *fly's-eye integrator* built from mirrors.
- **Field facet mirror (FFM):** a few hundred facets, each shaped like the arc-shaped exposure slit, sit in a plane conjugate to the **field**. Each facet makes an image of the slit, and those images are superimposed on the reticle. Non-uniformity in the source therefore averages out.
- **Pupil facet mirror (PFM):** sits in a plane conjugate to the **pupil**. Each FFM facet is paired with one PFM facet, which sets the angle at which that beamlet arrives at the mask.

### Programmable illumination
Tilting FFM facets reassigns them to different PFM facets. This sets the pupil shape without moving parts in the beam path: dipole for dense lines, quasar or annular for contacts, freeform shapes from [[source-mask-opt|source-mask optimisation]]. Unused pupil positions cost light, so tight pupil fills reduce throughput.

### Losses
After the collector, about four reflections at ~65–70% each sit between the IF and the mask. The illuminator alone passes only ~20–25% of IF power ([[euv-optical-throughput-budget|throughput budget]]).`,
deep:`### Etendue and partial coherence
- **Pupil fill:** the source's etendue at IF, about $10^{-3}$ mm²·sr class, is smaller than the projection optics accept. The partial-coherence factor σ can therefore be set freely within the NA. Pupil fill ratio (the fraction of the pupil lit) trades imaging contrast against throughput. Low-fill dipoles improve NILS for the tightest pitches but waste source power unless the facets are re-mapped rather than masked.
- **Slit shape:** the slit is arc-shaped because the off-axis reflective projection optics are corrected over a ring field. The illuminator also adjusts uniformity across the slit, to ~0.1–0.2%, with movable "fingers" (UNICOM-type correction).`}});

comp({id:'euv-reticle-stage', parent:'euv', ord:3, title:'Reticle stage & reflective mask', short:'The pattern lives on a mirror. The mask scans at ~4× the wafer speed, lit at a 6° slant.', tags:'reticle stage reflective mask absorber multilayer chief ray angle pellicle scan',
levels:{
simple:`In older machines light shone *through* a glass mask like a slide projector. At 13.5 nm glass is opaque, so an EUV mask is a mirror instead. It has about 40 pairs of molybdenum and silicon layers, with the chip pattern drawn on top in a dark metal that soaks up the light.

The light hits the mask at a slight slant so the reflection can head off toward the projection mirrors. Only a thin stripe of the mask is lit at once, so the mask slides past at high speed. The wafer slides in step at a quarter of the speed, because the image is shrunk 4×.`,
grad:`### The mask
For the detailed stack, see [[euvmask|EUV masks]].
- **Substrate:** ultra-low-expansion glass, 152 mm square, 6.35 mm thick.
- **Reflector:** a ~40-pair Mo/Si multilayer, about 70% reflective at 13.5 nm.
- **Capping:** a Ru capping layer.
- **Absorber:** a patterned Ta-based absorber, ~50–60 nm thick.
- **Defects:** a single buried defect in the multilayer prints on every die, so [[mask-blanks-defects|blank defects]] are a yield problem of their own.

### Illumination geometry
Incident and reflected beams must be separated, so the mask is lit off-axis with a chief ray angle of ~6°. Thick absorber plus slanted light gives [[mask-3d-effects|mask 3D effects]]:
- shadowing that depends on line orientation;
- best-focus shifts with pitch;
- telecentricity errors, which OPC must correct.

### The stage
The reticle stage scans at 4× the wafer-stage speed with high acceleration, and its position is measured interferometrically or by encoders at the nm level. It works in vacuum and holds the mask electrostatically on its backside, since there is no glass to clamp through. Particles are kept off the patterned face by a [[euv-pellicle|pellicle]] (a ~50 nm membrane) on some layers, or by hydrogen flow and strict handling on others.`,
deep:`### Why 4× and 6°
- **Why 4×:** a 4× reduction keeps mask features (~50 nm for a 13 nm half-pitch) writable and inspectable.
- **Why 6°:** the maximum mask-side angle is $\\mathrm{NA}/4$ ≈ 0.08 rad at NA 0.33. A chief ray of ~6° (0.105 rad) keeps incident and reflected cones apart.

### The high-NA problem
At NA 0.55 the mask-side cone grows to ~0.14 rad. A 4× isomorphic design would need a chief ray angle too steep for the multilayer, whose angular bandwidth is limited. High-NA instead uses **anamorphic** 4×/8× optics, and the field halves in the scan direction ([[anamorphic-highna|anamorphic high-NA]], [[highna-field-stitching|stitching]]).

### Mask heating and overlay
The mask absorbs ~30% of incident EUV plus out-of-band IR. Its thermal expansion maps directly to overlay through the 4× demagnification. Reticle heating models and scan-dependent corrections feed the overlay budget.`}});

comp({id:'euv-pob', parent:'euv', ord:4, title:'Projection optics (6 mirrors)', short:'Six Zeiss mirrors, each polished to tens of picometres, shrink the mask image 4× at NA 0.33.', tags:'projection optics box POB Zeiss aspheric mirror NA 0.33 wavefront picometre',
levels:{
simple:`After the mask, the light carries the chip's pattern, four times too big. The projection optics shrink it and focus it sharply onto the wafer.

They are six curved mirrors made by Zeiss in Germany. They are among the smoothest objects humans make. If one mirror were scaled up to the size of Germany, its biggest bump would be well under a millimetre high. Any roughness scatters light and blurs the pattern. Every surface also carries the same ~40-layer coating as the other mirrors, so each bounce still loses about 30% of the light.`,
grad:`### Design
- **Mirrors:** six aspheric normal-incidence mirrors in an off-axis, all-reflective layout.
- **Performance:** NA 0.33, 4× reduction, an arc-shaped image field 26 mm wide, and a wavefront error at the ~0.2–0.3 nm rms level across the field.
- **Coatings:** graded Mo/Si [[mosi-multilayer|multilayer coatings]] vary in period across each mirror, so every point satisfies the [[bragg-condition-euv|Bragg condition]] at its local angle of incidence.

### Why six
Each extra mirror adds design freedom to correct aberrations but costs ~30% transmission. Six is the compromise for NA 0.33. High-NA optics use eight mirrors with a central obscuration, and the largest is over a metre across ([[zeiss-euv-optics|Zeiss SMT]]).

### Keeping it stable
- **Mounting:** mirrors sit on actively controlled, thermally stabilised mounts in H₂ gas.
- **Thermal correction:** EUV and IR absorption heat the mirrors. Manipulators and heating models correct the resulting aberrations during a lot ([[lens-aberrations-heating|aberrations and heating]]).`,
deep:`### Figure, mid-frequency and roughness
Errors split by spatial frequency:
- **Low frequency (figure):** causes aberrations, measured as Zernike terms.
- **Mid frequency:** scatters into flare, which lowers contrast across microns. EUV flare is several % and pattern-density dependent.
- **High frequency (roughness):** lowers reflectance as $R \\propto \\exp[-(4\\pi\\sigma\\cos\\theta/\\lambda)^2]$. To keep loss below 1% at λ=13.5 nm, σ must be under ~0.1 nm rms.

### Interferometry
Wavefronts are qualified with at-wavelength or visible-light interferometers referenced to computer-generated holograms. Absolute accuracy reaches tens of pm. The metrology chain that certifies the optics is itself a chokepoint.`}});

comp({id:'euv-wafer-stage', parent:'euv', ord:5, title:'Twin wafer stages & metrology', short:'One chuck measures the next wafer while the other exposes, synchronised to the mask at the nanometre level.', tags:'wafer stage twinscan dual stage measure expose leveling alignment overlay maglev planar motor',
levels:{
simple:`The wafer has to sit in exactly the right spot, in focus, while racing under the light at high speed. Each new layer must land on top of the last one to within about a nanometre: a few atoms.

The machine has two wafer tables. While one wafer is being exposed, the other table maps the next wafer:
- how flat it is;
- where the marks from earlier layers are.

When the exposure finishes, the tables swap. The magnetically levitated tables float on magnets and are tracked by sensors, so the moving wafer and moving mask stay perfectly in step.`,
grad:`### Measure side
**Leveling.**
- Before exposure, a [[level-sensing-focus|level sensor]] maps wafer height across the whole wafer.
- The map lets the expose side keep each point within the ~100 nm EUV depth of focus while scanning.

**Alignment.**
- Alignment sensors locate marks from earlier layers.
- A high-order model of wafer distortion (grid deformation, expansion, chuck effects) is fitted per wafer.

See [[wafer-stage-metrology|stage metrology]].

### Expose side
**Scanning.**
- The chuck scans under the slit while the reticle stage scans at 4× speed.
- Synchronisation errors (moving average and moving standard deviation) blur and shift the image.
- Both are held to ~nm levels.

**Throughput.**
- Stage acceleration and settling set the overhead between fields ([[stage-dynamics-wph|stage dynamics and wph]]).

### Overlay
Machine-to-itself overlay is ~1 nm on current NXE tools. Matched-machine overlay (EUV layer on a DUV layer) is larger and drives [[overlay-alignment|overlay control]] loops.`,
deep:`### Vacuum stages
In vacuum, air bearings and the cooling they provide are gone. The stages use magnetic levitation with planar motors, and heat management becomes a precision problem: a 1 mK gradient over a 300 mm chuck can distort the wafer by nm.

### Error budget
At the ~1 nm overlay level, the contributors are:
- encoder grid calibration;
- chuck flatness and clamping;
- wafer-heating expansion during exposure;
- reticle heating;
- lens distortion drift;
- alignment-model residuals.

High-order per-exposure corrections feed back from metrology on product wafers.

### Dose and noise
Each field receives a dose (~30–60 mJ/cm²) that photon [[photon-shot-noise|shot noise]] cannot reduce much further. Stage speed and source power therefore trade directly against stochastic defect rates.`}});
})();
