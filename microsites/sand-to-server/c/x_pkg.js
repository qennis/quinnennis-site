// Sand to Server: packaging & test expansion nodes
N({id:'probe-cards',parent:'sort',ord:10,title:'Probe cards',short:'The consumable "bed of nails" that touches thousands of pads on a wafer at once, at temperature, without scratching them.',tags:'probe card wafer sort MEMS vertical cantilever FormFactor Technoprobe prober contact resistance',
levels:{
simple:`To test a chip before it is cut out of its wafer, you have to touch its tiny metal pads with electrical contacts. A probe card is a circuit board with thousands of hair-thin springs on it, pressed down onto the wafer like a bed of nails. Each spring has to land on a pad only tens of microns wide, make a clean low-resistance contact, and not leave a crater. It must do this millions of times, and also work when the wafer is heated to 125 °C or cooled well below freezing. Probe cards wear out and are replaced regularly.`,
grad:`### Architecture
A probe card has three layers: a PCB that routes tester channels, a space transformer (ceramic or organic) that fans out to the fine probe pitch, and the probe needles themselves.

| Type | Typical use | Pitch capability | Notes |
|---|---|---|---|
| Cantilever (epoxy ring) | Legacy logic, analog, peripheral pads | ~60–100 µm | Cheap, compliant, poor for high pin counts |
| Vertical (buckling beam) | Flip-chip bumps, big SoCs, AI | ~80–130 µm bumps; finer for pads | Dominant for HPC; 10,000s of probes |
| MEMS spring | DRAM, fine-pitch logic | ~40–50 µm and below | Lithographic uniformity, high parallelism |

### What matters
- **Contact resistance:** target well under 1 ohm. Oxide on Al pads is broken by scrub; Cu pillars and solder bumps need different tip metallurgy.
- **Force and planarity:** each probe needs a few grams of force. Thousands of probes sum to tens of kgf (est.), which can flex the wafer, chuck and card. Planarity of the tip plane must be within a few µm.
- **Temperature:** hot/cold sort needs thermal expansion matching between the card and the wafer, or the tips walk off the pads.
- **Current and power:** AI dies at wafer sort draw hundreds of amps, so power probes need high-current alloys and low inductance.
- **Parallelism:** DRAM cards touch a full wafer or large fractions of it in one touchdown. Logic is limited by tester channel count.

### Economics
A card for a large SoC can cost hundreds of thousands of dollars and wears out after a few hundred thousand to ~a million touchdowns. Cleaning, tip re-planarization and refurbishment are routine. Probe cost per die is part of why wafer sort is a meaningful share of test cost.`,
deep:`### Contact mechanics
A tip pressed on a metal pad deforms plastically. The real contact area is set by hardness $H$ and force $F$:

$$A_c = \\frac{F}{H}, \\qquad R_c \\approx \\frac{\\rho}{2a}\\ \\ \\text{with}\\ \\ a=\\sqrt{A_c/\\pi}$$ Holm constriction resistance plus film resistance of the native oxide.

For Al pads with a ~5 nm native oxide, scrub of several µm cracks the film. For Cu pillars, the oxide is thinner and softer, and Sn-based bumps oxidize quickly, so tips must tolerate Sn transfer. Too much force causes pad cratering, which damages the low-k stack underneath (a key reason low-k BEOL pushed probing onto bumps and pads over active circuitry only with care).

### Thermal and mechanical budgets
For a card of diameter $D$ and temperature step $\\Delta T$, mismatch between the Si wafer ($\\alpha \\approx 2.6$ ppm/K) and the space transformer shifts pad-to-tip alignment by $\\delta = D\\,\\Delta\\alpha\\,\\Delta T$. A 300 mm wafer with 1 ppm/K mismatch and $\\Delta T=100$ K moves edge probes by ~30 µm, comparable to a fine pad. Hence the use of CTE-tuned ceramics (low-CTE glass-ceramic or Si-like) and thermal soak before touchdown.

### Frontier
- **Wafer-level for chiplets:** microbump arrays at 40–55 µm pitch need MEMS cards or sacrificial test pads, since probing the bumps themselves damages them. Hybrid-bond dies cannot be probed on the final pads at all, so dedicated test structures or DFT is used. See [[known-good-die]].
- **High-power sort:** power-hungry AI dies are probed with thermal chucks plus liquid-cooled probe heads to avoid self-heating artifacts.
- **Parallel sort of HBM:** known good stack testing requires probing the base die interface through the stack's microbump face.

Open problems include probing sub-30 µm pads without damage, and keeping contact resistance stable over >1M touchdowns with Cu and Sn mixtures.`,},
policy:{who:`Probe cards: FormFactor (US), Technoprobe (Italy; TrendForce expects it to overtake FormFactor as top supplier in 2026), MJC (Micronics Japan), Japan Electronic Materials, plus Korean and Chinese suppliers. Probers: Tokyo Electron, Tokyo Seimitsu (Accretech). Market shares vary by source; the top few vendors hold the majority of the advanced segment.`,choke:`Advanced MEMS probe cards need specialized MEMS fabs, alloys and ceramic space transformers. Few firms can build cards for >50,000-probe AI dies.`,china:`Domestic card makers (e.g. Shanghai-based vendors) serve mature nodes and memory. High-end vertical and MEMS cards for leading-edge SoCs largely rely on foreign suppliers (est.).`,controls:`Probe cards are not individually controlled at the headline level. Test equipment for advanced logic and memory falls under ECCN 3B992 and related entries, and the Dec 2024 US rules added more SME categories. Check current BIS lists for any probe-station coverage.`}});

N({id:'known-good-die',parent:'sort',ord:11,title:'Known-good die (KGD)',short:'In multi-die packages, one bad die scraps the whole assembly, so each die must be proven good before it is bonded.',tags:'KGD known good die wafer sort DFT BIST chiplet yield compound yield test coverage',
levels:{
simple:`If you glue eight expensive chips into one package and one of them is bad, you throw away all eight. So chiplet-based products only work if every chip is tested and certified good first. That certification is called "known-good die". The difficulty is that the tiny connection points on a chip are fragile and too small to poke with probes. Engineers build special test circuits and testing modes into each die so it can prove itself good through a few larger pads, and then they accept that some bad chips will still slip through.`,
grad:`### Why KGD dominates chiplet economics
Package yield is the product of every die's yield and every bond's yield:
$$Y_{\\text{pkg}} = Y_{\\text{asm}}\\prod_i (Y_{d,i}\\,\\eta_i)^{n_i}$$ where $\\eta_i$ is the test escape factor (probability a die passing sort is truly good).
A package with a 700 mm² GPU die, 8 HBM stacks and an interposer can hold well over 10,000 USD of silicon, so a 1% escape rate has real cost.

### What "good" has to cover
- **Structural coverage:** scan, memory BIST and PHY loopback at sort. Typical ATPG coverage targets exceed 99%.
- **Speed binning at sort:** frequency/leakage measurements correlate with final bin, but not perfectly. Final bins are decided after assembly.
- **Interface tests without probing the fine bumps:** many chiplets expose a few probe pads for power, JTAG and boundary scan. Die-to-die PHYs are tested with on-die loopback and IEEE 1838 style test access for stacks.
- **Stress at sort:** hot sort with voltage stress, and burn-in at wafer level for memory, can remove infant mortality before bonding.

### Stack-specific
HBM test uses the base die as an access point. Repair resources (spare rows, spare TSVs) are fused at wafer sort and again after stacking.

### Economics
There is a tradeoff: more test at sort increases test time and cost, but lowers scrapped assemblies. Optimum shifts toward more thorough sort as assembly cost per package rises. This is a central reason why wafer sort, once cheap, is getting longer for AI parts.`,
deep:`### Optimal test depth
Let a die have cost $c$, yield $y$, sort cost $t$, and fault coverage $f$. Each good die ships. A bad die slips through with probability $(1-f)$. Expected loss per assembly from escapes with $n$ dies:

$$L = n\\,(1-y)(1-f)\\,\\big(C_{\\text{asm}} + (n-1)\\,c\\big)$$ approximate, treating other dies as good.

Raising $f$ costs more test time. The optimum satisfies $\\partial t/\\partial f = -\\partial L/\\partial f$. As $C_{\\text{asm}}$ and $c$ grow with 2.5D/3D, the optimal $f$ approaches 1 and test time per die rises.

### Failure modes missed at sort
- **Interconnect-dependent faults:** marginal PHY timing only appears once the channel exists. Test needs margining after assembly.
- **Thermal and power-delivery interactions:** a die can pass at sort and fail when co-packaged with a hot neighbor.
- **Latent defects:** weak oxide or TSV liner defects that appear after thermal cycling. Burn-in (see [[burn-in-bathtub]]) targets them.
- **Bond defects:** voids, misalignment, opens in microbump or hybrid bond arrays. Redundant bumps and repair lanes mitigate but cost area.

### Standards and frontier
IEEE 1838 defines test access for 3D stacks (die wrapper, flexible parallel port). UCIe includes sideband and test/repair features (see [[ucie]]). Research frontier: in-package monitors (ring oscillators, thermal sensors) to predict marginality, and hybrid-bond-compatible test with no external pads except through the stack. Open problem: a standard KGD guarantee between die suppliers and integrators when dies come from different companies. Chiplet marketplaces depend on solving this contractually and technically.`,}});

N({id:'wafer-thinning',parent:'sort',ord:12,title:'Backgrinding, thinning & carrier wafers',short:'Grinding a 775 µm wafer down to 30–100 µm and handling it like wet tissue paper.',tags:'backgrind thinning TAIKO carrier wafer temporary bonding debonding CMP stress relief Disco TSV reveal',
levels:{
simple:`A silicon wafer starts out about 0.775 mm thick, which is far too fat for stacking. To stack memory dies or fit thin packages, the back of the wafer is ground down to as little as 30 microns, thinner than a human hair. At that thickness it curls and cracks, so the wafer is first glued face-down to a thick support (a carrier). After grinding, the damaged surface is polished or etched, the chips are processed on the back, then the glue is released and the wafer lifted off.`,
grad:`### Process
1. **Tape or temporary bonding:** protect the front (BG tape for thick targets; glass or Si carrier with adhesive for <100 µm).
2. **Coarse then fine grind:** a wheel with diamond abrasive removes most of the material (coarse #320-ish), then a fine wheel (#2000+) finishes. Disco dominates grinders.
3. **Stress relief:** dry polish, CMP, or plasma/wet etch removes the subsurface damage layer (several µm) that would otherwise limit strength.
4. **Backside processing:** TSV reveal (CMP/etch to expose Cu), backside metal, RDL, microbumps.
5. **Debond and dice:** thermal slide, laser release (UV/IR on a release layer) or mechanical peel; clean; mount on dicing tape.

### Why thinness matters
- TSV length (and so capacitance and aspect ratio) scales with die thickness.
- HBM stack height limit (~720–775 µm for 12–16 high) forces each DRAM die to ~30–50 µm.
- Thermal resistance through the die falls with thickness, but thin dies spread heat laterally less.

### Key trade-offs
| Variable | Effect |
|---|---|
| Thickness | Strength drops (warp and chipping risk) below ~50 µm |
| TAIKO ring (leave ~3 mm rim) | Keeps wafer stiff, grind center only |
| Carrier choice | Glass for laser debond, Si for thermal match; CTE and TTV matter |
| Adhesive | Must survive 250–300 °C (bonding, bumping), then release cleanly |

Total thickness variation after grind is held to ~1–2 µm for TSV reveal and hybrid bonding.`,
deep:`### Strength of thin silicon
Flexural strength is controlled by the largest flaw. With fracture toughness $K_{IC}\\approx 0.9$ MPa m$^{1/2}$ for Si, flaw depth $c$ and geometry factor $Y\\approx1.12$:

$$\\sigma_f = \\frac{K_{IC}}{Y\\sqrt{\\pi c}}$$

A grind-damage layer of $c\\sim 1$–$3$ µm gives $\\sigma_f$ of a few hundred MPa. Removing it by CMP or plasma etch brings the strength back toward the ~1 GPa range for polished silicon. Thin dies also deflect more under load: plate stiffness scales as $t^3$, so halving thickness cuts stiffness 8×. This is why dies in the 20–30 µm range need support at every step.

### Warpage and stress
Backside films (metal, oxide, polymer) bend a thin wafer by Stoney's relation:
$$\\kappa = \\frac{6\\,\\sigma_f\\, h_f}{\\bar E_s\\, h_s^2}$$
with $\\sigma_f,h_f$ film stress and thickness, and $h_s$ substrate thickness, $\\bar E_s$ biaxial modulus. Curvature rises as $1/h_s^2$, so thin wafers curl strongly. Carriers must be stiff and CTE-matched.

### Failure modes
- **Edge chipping:** thin edge of a ground wafer cracks (edge trimming before bonding avoids knife-edge profile).
- **Bubbles/voids in the adhesive:** local delamination and thickness variation.
- **Debond damage:** thin wafers crack during separation; laser release is gentler than thermal slide.
- **Cu smear and contamination** in TSV reveal.

### Frontier
Carrierless thinning for hybrid-bond stacks: the bonded stack is its own support (thinning after W2W bonding). Dielectric-on-glass release layers. Backside power (see [[bspdn]]) pushes thinning to the extreme: after bonding to a carrier, the device wafer is thinned to roughly a micron or less beneath the transistors. Open problems: thin dies at 16-high HBM, and low-damage grinding without extra stress-relief steps.`,},
policy:{who:`Grinders and polishers: Disco (Japan, dominant; no audited share is published), Tokyo Seimitsu (Accretech), Okamoto. Temporary bonding/debonding: EV Group, SUSS MicroTec, TEL, Brewer Science (materials), Shin-Etsu and Nissan Chemical (adhesives).`,choke:`Disco in grinders and dicers, with long customer qualification cycles for 3D-stack and HBM lines.`,china:`Domestic grinders (e.g. Hunan-based and Shanghai vendors) are qualified for mature nodes. Ultra-thin grinders and debond tools for HBM remain import-dependent (est.).`,controls:`Grinders are generally 3B991/3B992 items. The US Dec 2024 SME rule added several packaging-adjacent categories. Check the latest EAR and Japan METI lists since Japan added items in 2023–2025.`}});

N({id:'stealth-dicing',parent:'sort',ord:13,title:'Stealth dicing',short:'A laser focused inside the silicon makes a hidden crack plane, so the wafer separates cleanly with no kerf and no water.',tags:'stealth dicing laser Hamamatsu Disco modified layer die singulation DAF kerfless',
levels:{
simple:`The traditional way to cut chips apart is a thin spinning diamond saw, which creates dust and tiny cracks. Stealth dicing instead uses an infrared laser that passes straight through silicon and focuses on a point deep inside. There it makes a thin layer of damaged crystal, like scoring glass but inside the material. When the tape under the wafer is stretched, the wafer snaps apart along those hidden lines. It makes almost no debris, which is ideal for fragile thin dies.`,
grad:`### How it works
- A pulsed infrared laser (~1064 or 1342 nm, ns pulses, above the Si bandgap's transparency window) is focused inside the wafer. Nonlinear absorption at the focus forms a **modified layer** (polycrystal, voids, stress) a few tens of µm tall.
- Cracks propagate up and down from this layer. One or several layers are written depending on thickness.
- **Tape expansion** (or a light mechanical break) separates the dies. A die attach film (DAF) on the back is split by the cold expansion.

### Advantages
| Feature | Stealth | Blade |
|---|---|---|
| Kerf | Essentially zero (street width can shrink to ~20–30 µm or less) | 30–60 µm |
| Debris and water | None (dry) | Slurry, requires cleaning |
| Chipping | Minimal backside chipping | Chipping, especially on thin dies |
| Throughput | High for thin wafers (200–600 mm/s) | Limited by blade feed |

### Limits
- Needs IR-transparent silicon: heavily doped wafers absorb IR. Front-side metal test structures in the street block front-side entry, so laser enters from the backside through tape (or the front for patterned streets).
- Thick wafers need many layers.
- Dies below ~50 µm need careful expansion to avoid cracking. For low-k structures near the edge, a laser groove or seal ring design is still required.

Used heavily for NAND stacks, memory, image sensors and thin power devices. Hamamatsu invented it (SD technology) and Disco has its own "SDBG" (stealth dicing before grinding) flow where the modified layer is written before the wafer is ground, and the grinding itself separates the dies.`,
deep:`### Physics of internal modification
For a Gaussian beam focused with numerical aperture NA in a medium with refractive index $n$ (Si, $n\\approx 3.5$), spherical aberration at depth $z$ is severe and must be corrected with a correction collar or SLM. The spot waist is
$$w_0 \\approx \\frac{\\lambda}{\\pi\\,\\mathrm{NA}}$$
Absorption of sub-bandgap photons (1064 nm is below Si's 1.12 eV bandgap, so linear absorption is weak) requires intensity high enough for two-photon and free-carrier absorption. Free carriers generated by multiphoton absorption raise absorption in a runaway (avalanche-like) fashion, localizing deposition at the focus. The deposited energy melts and rapidly resolidifies, leaving a stressed polycrystalline layer with expansion.

The resulting stress field propagates cracks along crystal cleavage planes (110 and 111), so die edges follow crystal orientation, which dicing tapes and street alignment must respect.

### Process window
- Pulse energy: a few µJ. Too low gives no modification, too high produces uncontrolled cracks reaching the surface and damaging active layers.
- Pulse pitch (spacing along scan) ~ tens of µm of focus overlap.
- Layer count $N\\approx t/h$, with $h$ the layer height (~ tens of µm).

### Frontier
- **Thin-die chiplets and 3D stacks:** hybrid-bond stacks need dicing with no particles. Stealth dicing before bonding reduces contamination of bond surfaces. Plasma dicing is a competitor (see [[plasma-dicing]]).
- **Glass and compound semiconductors:** SiC and glass cores need different laser regimes. SiC is much harder and slower to cut.
- **Very narrow streets** to gain die per wafer, and residual stress control to avoid latent cracks that grow during thermal cycling.

Open problem: quantifying subsurface damage and its reliability impact in <50 µm dies without destructive tests.`,},
policy:{who:`Disco (Japan, SDBG and SDE series), Hamamatsu Photonics (originator of Stealth Dicing technology, also supplies lasers), Tokyo Seimitsu (Accretech, own stealth dicing line), plus 3D-Micromac, Han's Laser and domestic Chinese players.`,choke:`Disco and Accretech for fabs with high-volume thin-die flows. Process know-how and laser/optics integration matter more than raw laser power.`,china:`Chinese laser-dicing tool makers (e.g. Han's Laser, Delong) are growing in domestic OSATs, especially for LED, SiC and mature nodes (est.).`,controls:`Dicing saws and lasers for semiconductors typically fall under ECCN 3B991/3B992 unless specially designed. Japan lists some laser tools. Check current rules.`}});

N({id:'plasma-dicing',parent:'sort',ord:14,title:'Plasma dicing',short:'Etching the streets with a Bosch-type plasma instead of cutting: no mechanical stress, narrow kerf, all dies at once.',tags:'plasma dicing DRIE Bosch singulation street etch thin die kerf Panasonic Plasma-Therm SPTS Disco',
levels:{
simple:`Instead of sawing between chips, plasma dicing etches the streets away with the same kind of reactive plasma used to make deep holes in silicon. The plasma eats straight down through the street everywhere on the wafer at the same time, leaving chips with smooth side walls and no mechanical damage. It is slower than a saw for thick wafers, but for thin and fragile dies, or tiny dies, or odd shapes, it gives higher strength, tighter spacing and no chipping.`,
grad:`### Process
- Mask the dies (resist or a dielectric) so only the streets are exposed.
- **Bosch process:** alternate fast SF6 isotropic etch with C4F8 passivation steps. Gives vertical walls with ~100-nm "scalloping."
- The wafer is mounted on tape on a frame, so the plasma tool must handle taped wafers and keep the tape cool (<100 °C) to avoid burning the adhesive.
- Etch rates of ~10–30 µm/min. A 50 µm street takes a few minutes, and does not depend on die count.

### Why choose it
| Metric | Plasma | Blade | Stealth |
|---|---|---|---|
| Kerf | ~5–20 µm | 30–60 µm | ~0 |
| Sidewall damage | Very low | Chipping | Modified layer |
| Die strength | Highest | Lowest | Intermediate |
| Cost/throughput | Batch, independent of die count | Per-street | Per-street |
| Shape freedom | Any (curves, round dies) | Straight only | Mostly straight |

### Fit
- Thin and ultra-thin dies (HBM DRAM, sensors, mobile).
- Very small dies (microLED, IoT) where street count per wafer is enormous: plasma time is the same.
- Stacked chiplets needing very clean edges.

### Limits
- Street width must be clear of metal. Test pads and metal PCMs in the street block etching, so laser grooving or removal first. Low-k stacks often require a laser groove or a dielectric etch pre-step.
- Loading effects and aspect-ratio dependent etching (ARDE): narrow streets etch slower. 
- Cost of tool and process development.`,
deep:`### Etch physics
Bosch etching alternates deposition and etch. In each cycle the sidewall stays protected by the fluorocarbon film, while directional ions sputter that film from the trench bottom and expose Si to fluorine radicals. The etch rate in a high-aspect-ratio trench is limited by neutral transport (Knudsen flow):

$$\\mathrm{ER}(\\mathrm{AR}) \\approx \\mathrm{ER}_0\\,\\big/\\,(1 + \\beta\\,\\mathrm{AR})$$ with $\\mathrm{AR}$ the aspect ratio and $\\beta$ a transport constant.

A 20 µm street through a 50 µm wafer has AR 2.5, still mild. Through 775 µm silicon, AR>30 makes it slow, so plasma dicing is largely a thin-wafer technology, or follows a partial backgrind (DBG, dicing before grinding).

### Thermal and tape issues
Ion bombardment deposits heat. Dicing tape must be cooled (He backside cooling through a frame chuck) and remain below its glass transition to prevent bubbling. Fluorine-based plasma attacks some tape materials, so special tapes are used.

### Scalloping and strength
Scallops of depth $s$ act as flaws: $\\sigma_f \\propto 1/\\sqrt{s}$ (see Griffith relation in [[wafer-thinning]]). Post-etch smoothing (an isotropic last step) lifts strength.

### Frontier
- Combining plasma dicing with stealth modification or laser groove for low-k.
- Plasma dicing in panel-level and fan-out reconstituted wafers with mold compound (needs O2-rich chemistry).
- Dicing hybrid-bond-ready wafers: low particle generation matters because a single 100 nm particle can create a bond void tens of µm wide (see [[hybrid-pitch-scaling]]).

Open problems: process integration with pre-processed streets full of metal and low-k, throughput for 300 mm wafers with 775 µm thickness, and cost per wafer.`,},
policy:{who:`Plasma dicing tools: Panasonic (pioneer), Plasma-Therm, SPTS/KLA (Orbotech), Lam Research (some products), Disco (laser+grind hybrids), and Chinese entrants (e.g. Naura, AMEC adaptations).`,choke:`Not a hard chokepoint: dicing alternatives exist, but plasma is gaining for ultra-thin and chiplet dies.`,china:`Domestic etch vendors can build Bosch-class tools, so plasma dicing is among the more localizable packaging steps (est.).`,controls:`Etch equipment is generally controlled under ECCN 3B001/3B991 depending on capability. Deep silicon etchers for TSV were included in some Dec 2024 additions (check exact entries).`}});

N({id:'c4-bumps',parent:'substrate',ord:10,title:'C4 solder bumps',short:'Controlled-collapse solder balls, invented at IBM in the 1960s, still connect most large chips to their substrates.',tags:'C4 solder bump SnAg flip chip UBM reflow intermetallic Cu6Sn5 collapse pitch',
levels:{
simple:`A flip-chip die is turned upside down and joined to its package by hundreds to tens of thousands of tiny solder balls. When heated, each ball melts and, thanks to surface tension, pulls the chip into alignment on its pads, then sets as it cools. "Controlled collapse" means the ball sags a controlled amount, held up by a wettable pad that stops the solder from spreading. The idea dates from IBM in the 1960s and still carries the power and signals for processors and GPUs.`,
grad:`### Structure
- **Under-bump metallurgy (UBM):** Ti/Cu/Ni or Ti/Cu stack on the Al or Cu pad. It adheres, blocks diffusion and is wettable.
- **Solder:** historically Pb-rich (high-lead still survives in exempt uses); now Sn-Ag (1–2.5% Ag) or SAC. Melting point ~217–221 °C, reflow peak ~245–260 °C.
- **Pitch and size:** classic C4 ~150–200 µm pitch; advanced "fine-pitch C4" ~110–130 µm, bump diameter ~60–90 µm; below that, Cu pillars take over (see [[microbumps-cu-pillars]]).

### Processing
1. UBM sputter, photoresist pattern.
2. Electroplate Cu/Ni and solder (or print paste/ball drop).
3. Strip resist and etch the seed layer.
4. Reflow to form spheres.
5. Dice, flip, align and reflow on the substrate (mass reflow or TCB), then underfill (see [[flip-chip-underfill]]).

### Self-alignment
Liquid solder minimizes surface energy, so a chip misaligned by up to ~25% of the bump diameter is pulled back into registration. This is why flip-chip assembly tolerates ±10 µm placement.

### Reliability issues
- **Intermetallics:** Cu6Sn5 and Cu3Sn grow at the interface. Brittle when thick. Ni barriers slow Cu consumption.
- **Electromigration:** current crowding at the bump entry (see [[bump-electromigration]]).
- **Thermomechanical fatigue:** CTE mismatch between Si (2.6 ppm/K) and organic substrate (~15–17 ppm/K) shears bumps in thermal cycling. Underfill redistributes the strain.
- **Low-k cracking:** stress from bumps can crack the BEOL low-k (see [[lowk]]), which is why chip-package interaction (CPI) analysis is part of tapeout.`,
deep:`### Solder shape and collapse
The joint height is set by solder volume $V$ and pad area. A sphere on a circular wettable pad of radius $r_p$ forms a truncated sphere. Equilibrium shape comes from minimizing surface energy plus gravity (gravity negligible below mm scale, Bond number $\\mathrm{Bo}=\\rho g R^2/\\gamma \\ll 1$). The restoring force for lateral misalignment $x$ is approximately

$$F_x \\approx k\\,x,\\qquad k \\sim \\frac{\\pi\\,\\gamma\\,r_p}{h}$$ with $\\gamma\\approx 0.5$ N/m for molten SAC and $h$ joint height.

At 100 µm bump scale this is micronewtons per micron, enough to pull a thin die into place against flux viscosity.

### Fatigue
Thermal cycling life follows Coffin–Manson:
$$N_f = C\\,(\\Delta\\gamma_{\\text{pl}})^{-n},\\quad n\\approx 1.5\\text{–}2.2$$ with $\\Delta\\gamma$ the plastic shear strain range. For a die of half-diagonal $L$ and neutral-point distance, shear strain $\\gamma \\approx L\\,\\Delta\\alpha\\,\\Delta T / h$. Larger die (AI packages ~ 800 mm² or reticle-sized) and smaller joint height are punished linearly. Underfill reduces strain concentration by about an order of magnitude.

### Frontier
- **Larger packages** (>70×70 mm) push warpage and bump bridging/non-contact opens during reflow.
- **Cu pillar + thin solder cap** replace spheres for pitch <130 µm.
- **Lower-temperature solder (Sn-Bi)** to reduce warpage, at the price of lower fatigue and drop performance.
- **Open problems:** voiding in large-area power/ground joints, and the need for Ag-lean solders to reduce cost while preserving drop performance.`,},
policy:{who:`Bumping is done by foundries (TSMC), OSATs (ASE, Amkor, JCET, Tongfu, PTI) and by Intel Foundry in house. Materials: solder alloys from Senju (Japan), Indium Corp, Alpha/MacDermid, Tamura; plating chemistry from MacDermid, Atotech (MKS), DuPont.`,choke:`Not a hard single-source chokepoint. Tin and silver supply chains matter at the margin. Indonesia, China and Myanmar dominate tin mining/smelting.`,china:`China's OSATs (JCET, Tongfu, Huatian) bump at scale. China controls the largest share of refined tin and indium (est.).`,controls:`No semiconductor-specific controls on bumping per se. China added export controls on bismuth, tellurium and some indium compounds (indium phosphide and precursors, not indium metal) in Feb 2025; bismuth is relevant to low-melt solders and TIMs. Status may have changed.`}});

N({id:'microbumps-cu-pillars',parent:'substrate',ord:11,title:'Microbumps & Cu pillars',short:'Tiny copper posts with a solder cap give 10–55 µm pitch connections, between solder balls and hybrid bonds.',tags:'microbump Cu pillar pitch solder cap TCB thermocompression 40 µm interposer HBM IMC',
levels:{
simple:`Ordinary solder balls get too fat and sloppy when you pack them closer than about a tenth of a millimetre, because the melted solder bridges to the neighbour. The fix is a thin copper post, a pillar, with only a thimbleful of solder on top. The post keeps its shape, so posts can sit about 40 to 55 microns apart, as in HBM memory stacks and interposers. The post also carries current better and keeps the gap between chips uniform.`,
grad:`### Dimensions
| Type | Pitch | Cu height | Solder | Use |
|---|---|---|---|---|
| C4 | 130–200 µm | none | full ball | Package to substrate |
| Cu pillar | 80–130 µm | 30–50 µm | 15–30 µm cap | Flip-chip on organic |
| Microbump | 25–55 µm | 5–15 µm | 3–8 µm cap (Sn or SnAg) | Die to interposer, HBM stacks |
| Hybrid bond | <10 µm | none (direct Cu-Cu) | none | See [[hybrid-pitch-scaling]] |

### Why pillars scale
The pillar sets standoff and diameter; the solder cap just wets it. Pitch limit comes from solder volume control (bridging) and placement accuracy, not from surface tension shape.

### Joining
- **Mass reflow** at ~250 °C works to ~100 µm pitch.
- **Thermocompression bonding (TCB)** applies force and heat per die, often with a non-conductive film (see [[tcb-bonding]]). Needed below ~50 µm because warpage and coplanarity must be controlled die by die.
- **Fluxless/formic acid** or plasma oxide removal at fine pitch where flux residue can't be cleaned.

### Reliability
With only 3–8 µm of solder, the cap converts fully to intermetallic (Cu6Sn5, then Cu3Sn or Ni3Sn4) after assembly and thermal storage. Fully IMC joints are stiff and brittle but resist electromigration better than solder. Kirkendall voids at Cu-Cu3Sn interfaces are a concern. Current-carrying capacity limits power delivery through microbumps (see [[bump-electromigration]]).`,
deep:`### Pitch scaling limits
Bump density per area scales as $1/p^2$. HBM stacks use ~2,000 signal bumps plus power and ground in an 11×~9 mm footprint, so pitch ~48–55 µm. Tolerances: placement accuracy $\\sigma_{pl}$ must satisfy approximately

$$3\\sigma_{pl} + \\text{(thermal drift)} + \\text{(warpage-induced shift)} < \\frac{p - d_{\\text{pillar}}}{2}$$

to avoid shorts, while keeping $d_{\\text{pillar}}$ big enough for current density. With $p=40$ µm and $d=25$ µm, the margin is 7.5 µm total. Warpage creates non-coplanarity: at 100 µm die, a few µm of bow already exceeds the solder cap height of ~5 µm, hence TCB with force feedback.

### Intermetallic growth
Thickness follows parabolic diffusion $x^2 = D\\,t$ with $D=D_0\\exp(-E_a/kT)$, $E_a\\approx 0.8$–$1.0$ eV for Cu-Sn. A 5 µm cap is consumed within hours at 250 °C and over a few hundred hours at 125–150 °C. The final IMC fraction determines stiffness and fatigue life.

### Frontier
- **Cu-Cu TCB / solderless thermocompression** at 20–30 µm pitch as a bridge to hybrid bonding.
- **Nanotwinned Cu** and Cu-Ni caps for lower bonding temperature.
- **HBM4/HBM4E:** 16-high stacks tighten microbump height and stack height budgets, accelerating the shift to hybrid bonding for HBM4E/HBM5 (vendors' roadmaps differ; JEDEC relaxed the stack height limit for HBM4 partly to delay the move).
- Open problems: yield of >100,000 microbumps per package, repairable joints, and thermal resistance added by the bump layer and underfill.`,}});

N({id:'flip-chip-underfill',parent:'substrate',ord:12,title:'Flip-chip assembly & underfill',short:'Epoxy flowed into the gap under a chip turns a fragile solder joint array into a robust composite.',tags:'underfill capillary CUF MUF NUF NCF flip chip epoxy filler CTE Washburn voids',
levels:{
simple:`After a chip is soldered face-down onto its package, there is a gap about the thickness of a hair under it, with solder balls standing in it. Without protection, the chip and package expand by different amounts when heated and quickly tear the joints apart. So a runny epoxy is wicked into the gap, like water between two glass slides, and cured hard. It locks the chip to the package and shares out the stress. It is a boring-sounding material that has a huge say in whether a chip lasts.`,
grad:`### Types
| Type | How applied | Used for |
|---|---|---|
| Capillary underfill (CUF) | Dispensed along an edge after reflow, wicks in | Most flip-chip packages |
| Molded underfill (MUF) | Mold compound fills gap and overmolds in one step | Fan-out, mobile, HBM MR-MUF |
| No-flow / NCF / NCP | Applied before placement, cured during bonding | Fine-pitch TCB (HBM TC-NCF) |
| Wafer-level underfill | Film laminated on wafer | Stacked dies |

### Material design
Epoxy resin with 50–70 wt% silica filler (0.5–5 µm, finer for narrow gaps). Targets: CTE ~25–35 ppm/K (between Si and substrate), modulus 5–10 GPa, Tg 100–140 °C, low ionic content, low moisture uptake, and good adhesion.

### Flow
Capillary flow in a gap $h$: time to flow distance $L$ scales as $L^2$, so big dies (30 mm) take minutes and need heated substrates. Narrow gaps (<30 µm), tight bump pitch and fine filler constraints slow flow and cause voids or filler separation.

### Failure modes
- **Voids** between bumps trap air and produce popcorn or solder extrusion.
- **Delamination** at the die/underfill interface (moisture, contamination).
- **Filler settling** changes local CTE.
- **Fillet cracks** at the die corner, where stress concentrates.
- **Stress on low-k** transmitted by high-modulus underfill. Trade-off: stiffer underfill protects bumps but loads the BEOL.`,
deep:`### Flow physics
For a slit of gap $h$ with contact angle $\\theta$, surface tension $\\gamma$ and viscosity $\\mu$ (Washburn in a slit):

$$L(t)=\\sqrt{\\frac{h\\,\\gamma\\cos\\theta}{3\\mu}\\,t}$$

Bumps add flow resistance (a porous-media effect) and the lateral pressure gradient develops flow fronts of unequal speed, trapping voids. Underfill viscosity drops with temperature but cure kinetics start to raise it, so dispense at 70–110 °C and cure at ~150 °C. Fine filler raises viscosity strongly, so filler loading is traded against CTE.

### Stress sharing
A bump array without underfill sees shear strain $\\gamma \\approx L\\,\\Delta\\alpha\\,\\Delta T/h$. With a stiff underfill, the die, underfill and substrate act as a composite whose neutral axis shifts, lowering the bump strain by roughly 5–10× at the cost of raising stress in the die and at the underfill corner fillet. Fracture at the corner follows

$$G = \\frac{\\sigma^2 \\ell}{E'} \\ge G_c$$ with interface toughness $G_c$ of order 5–20 J/m² for good adhesion.

### Frontier
- **Chiplet gaps of 10–20 µm** with microbump pitch below 50 µm: capillary flow is too slow and prone to voids, hence NCF, MUF and "pre-applied" materials.
- **Thermally conductive underfill** (alumina/AlN/BN fillers) to lower stack thermal resistance (see [[pkg-thermal-network]]).
- **Low-stress, low-CTE underfill** for large AI packages. Open problems: ensuring void-free fill at 10 µm gaps, and predicting corner delamination from first principles.`,}});

N({id:'abf-film',parent:'substrate',ord:13,title:'ABF build-up film',short:'A silica-filled epoxy film from Ajinomoto that forms the insulating layers of nearly every high-end package substrate.',tags:'ABF Ajinomoto build-up film substrate dielectric epoxy silica filler laminate ABF GX GZ',
levels:{
simple:`Behind every big processor is a small circuit board called a substrate, built layer by layer. The insulating layers between its copper wiring are made from a thin film of epoxy packed with microscopic glass beads, and one company, Ajinomoto of Japan, has long made the version everyone uses. Yes, the same company known for seasoning: ABF started as a by-product of its amino-acid chemistry business. When AI demand exploded, the supply of this film and the substrates built from it became a quiet bottleneck.`,
grad:`### What it is
**Ajinomoto Build-up Film (ABF)** is a thermoset epoxy resin film, ~15–40 µm thick, highly filled with sub-micron silica (~70–85 wt%) on a PET carrier. It is vacuum-laminated onto a core or previous layer, thermally cured, laser-drilled (CO2 or UV) for microvias, desmeared, seeded with electroless Cu, and plated using semi-additive processes (SAP).

### Properties that matter
| Property | Typical | Why |
|---|---|---|
| Dielectric constant | ~3.2–3.5 | Signal speed and impedance |
| Loss tangent | ~0.004–0.01 (low-loss grades lower) | High-speed SerDes loss |
| CTE (below Tg) | ~10–20 ppm/K | Warpage with Si (2.6) (see [[substrate-warpage]]) |
| Surface roughness | very low after desmear | Fine Cu lines (see [[substrate-line-space]]) |
| Via formation | laser-drillable | Microvias ~40–60 µm and shrinking |

High filler loading lowers CTE and raises modulus but makes lamination, via drilling and adhesion harder. Ajinomoto sells grades (GX series, GL, GZ and low-loss variants) for different generations.

### Why it is the substrate of choice
It combines laser-drillable resin, low roughness that allows fine SAP lines, and compatibility with fabs' lamination lines. The big substrate makers (Ibiden, Unimicron, Shinko, AT&S, SEMCO and others) have decades of qualification on it.

### Demand
Large AI/HPC substrates (say 100×100 mm, 20+ layers) use far more ABF area per package than PCs. Shortages in 2021–2022 and again around AI ramp times raised lead times. Ajinomoto has been expanding capacity.`,
deep:`### Resin and filler design
The film is an epoxy-phenolic or active-ester-cured network with a rubbery or core-shell toughener and silica filler of $d\\approx 0.2$–$1$ µm. Effective modulus and CTE follow mixture rules bounded by Voigt and Reuss, with Turner's model for CTE:

$$\\alpha_c = \\frac{\\alpha_m K_m V_m + \\alpha_f K_f V_f}{K_m V_m + K_f V_f}$$ with bulk moduli $K$ and volume fractions $V$ (subscripts m, f for matrix and filler).

Silica ($\\alpha\\approx 0.5$ ppm/K, $K\\approx 36$ GPa) against epoxy ($\\alpha\\approx 60$ ppm/K, $K\\approx 3$ GPa) at 55 vol% gives $\\alpha_c \\sim 10$–$20$ ppm/K, consistent with datasheets.

### Electrical
High-speed links (112G/224G PAM4) need low dielectric loss. Loss per unit length from the dielectric scales as $\\alpha_d \\approx \\pi f \\sqrt{\\epsilon_r}\\tan\\delta/c$, so lowering $\\tan\\delta$ from 0.01 to 0.003 cuts dielectric loss by ~3×. Active-ester curing agents lower polarity and loss. Conductor loss from copper roughness adds on top (hence smooth-surface adhesion chemistry).

### Laser via and SAP
Microvia diameter shrinks toward 20–30 µm with UV lasers. Stack-up reliability depends on adhesion of electroless Cu to the smooth epoxy surface without roughening, a perennial tension with fine line formation.

### Frontier and alternatives
- Lower-loss, lower-CTE grades for large packages.
- Competing films from Sekisui Chemical, Resonac and others that are being qualified (est.).
- **Glass cores** and **panel RDL** reduce dependence on thick organic layers (see [[glass-core]]).
- Open problems: simultaneous low CTE, low loss, smooth adhesion and laser drillability at <10 µm vias.`,},
policy:{who:`Ajinomoto Fine-Techno (Japan) has historically held a dominant share of build-up dielectric film for high-end flip-chip substrates (commonly cited as well above 90%, est.). Challengers include Sekisui Chemical and Resonac, plus Chinese and Korean developers.`,choke:`Single-supplier dependence for qualified high-end film; qualification of a second source takes 1–3 years because the substrate makers' lines and customer qualifications are tuned to ABF. Glass cloth (T-glass from Nittobo) in core materials is a separate chokepoint.`,china:`Chinese substrate makers (e.g. Shennan Circuits, Zhen Ding, Fastprint) are scaling flip-chip BGA substrates, but depend heavily on imported ABF. Domestic film programs are in development or early qualification (est.).`,controls:`No export controls specific to ABF as of 2026 (to my knowledge). Japan's METI has used export controls on photoresists in 2019 vs Korea as precedent, so Japanese materials are a watched lever. Lists change over time.`}});

N({id:'substrate-line-space',parent:'substrate',ord:14,title:'Substrate line/space & SAP',short:'How organic substrates now pattern copper lines of 5 µm or less with semi-additive plating.',tags:'line space L/S SAP mSAP semi-additive process substrate fine line copper roughness seed layer laser direct imaging',
levels:{
simple:`Wires on a circuit board used to be made by printing a pattern and etching away the unwanted copper, which undercuts the lines and limits how thin they can be. High-end package substrates now work the other way: add a very thin copper seed, print a pattern in photoresist, then plate new copper only where wires belong, and etch away the seed. This "semi-additive" method makes straight-sided lines only a few microns wide and a few microns apart, packing far more wiring into the package.`,
grad:`### Terms
- **Line/space (L/S):** conductor width / gap, e.g. 10/10 µm. Pitch = L+S.
- **Subtractive:** laminate thick Cu, etch. Undercut ~ the Cu thickness, so L/S bottoms out at ~25/25 µm.
- **mSAP (modified SAP):** thin Cu foil as seed; ~10–15 µm L/S.
- **SAP:** electroless Cu seed (~0.5–1 µm) on smooth ABF; plate in resist openings; strip and flash etch. 5–8 µm L/S in volume for FC-BGA; 2–3 µm demonstrated for advanced organic RDL.

### Enablers
- **Smooth dielectric:** low roughness (Ra of tens of nm) allows thin seed and fine lines, but needs adhesion promoted chemically (see [[abf-film]]).
- **Lithography:** laser direct imaging (LDI) or stepper-type projection for <10 µm. Overlay across large panels (510×515 mm) is the challenge.
- **Plating uniformity:** pulse plating, flatness within a few percent.
- **Via-to-pad alignment:** microvia capture pad diameter limits routing density more than line width.

### Why it matters
Routing density sets how many layers are needed. Each layer adds cost and warpage. High-end AI substrates already carry 20+ layers and ~100 mm sides. Going from 10/10 to 5/5 can halve the layer count for a given routing task.

### Beyond organic
Below ~2 µm L/S, silicon interposers and bridges (see [[cowos-s]], [[emib]]) or glass cores take over. Organic RDL "interposers" (see [[cowos-r]]) are pushing toward 2/2 µm.`,
deep:`### Resistance, electromigration and loss
A line of width $w$, thickness $t$ and length $\\ell$ has $R=\\rho \\ell/(wt)$. For $w=t=5$ µm Cu ($\\rho\\approx 1.8\\times10^{-8}$ ohm m), $R\\approx 0.72$ ohm/mm. This is fine for substrate-scale lengths, but loss at tens of GHz rises with skin effect when $t>\\delta=\\sqrt{\\rho/\\pi f \\mu_0}$ ($\\delta\\approx 0.47$ µm at 20 GHz), so the signal flows in an outer shell and rough surfaces add loss.

### Aspect ratio and plating
Plating in a resist opening needs aspect ratio $t/w\\lesssim 1$–$1.5$ to avoid voids and resist collapse. For 2 µm lines, thickness ~2–3 µm, so the series resistance per mm rises ~6× relative to 5 µm lines. Designers use wider lines on power and critical nets.

### Seed etch
Flash etch of the seed undercuts the plated line by about the seed thickness; with 0.5 µm seed, undercut is minor against a 5 µm line but significant against 1 µm. A key limit for sub-2 µm organic is adhesion, seed etch and dielectric surface integrity.

### Routing capacity
Tracks per layer across a width $W$:
$$N_{\\text{tracks}}\\approx \\frac{W}{p},\\qquad p=L+S$$ so going from 10/10 to 5/5 µm doubles tracks per layer, while via capture pads (not lines) often limit real density.

### Frontier
- **Dual-damascene on organic** (polymer dielectric + CMP of Cu), offering fab-like <2 µm L/S on panels.
- **Photosensitive polyimide/PBO RDL** at 1–2 µm.
- **Panel-level lithography** with large-field steppers (Canon, Ushio) for stitching. See [[panel-level-pkg]].
- Open problems: yield on large substrates at fine L/S (defect density × area), and registration across panels that expand and shrink with temperature and humidity.`,}});

N({id:'substrate-warpage',parent:'substrate',ord:15,title:'Package warpage',short:'Silicon, copper and epoxy shrink by different amounts on cooling, and large packages curl like potato chips.',tags:'warpage CTE mismatch coplanarity reflow bow Timoshenko non-wet open head-in-pillow large package',
levels:{
simple:`Every material expands when heated, but by different amounts. A package is a sandwich of silicon, copper, epoxy and glass fibre, bonded together at high temperature. As it cools, the layers shrink by different amounts and the whole sandwich bends, just as a strip of two bonded metals curls in a toaster. A bowl of even a tenth of a millimetre across a big AI package can leave some solder balls not touching their pads. Controlling this curl is one of the main limits on making larger packages.`,
grad:`### Why packages warp
Warpage comes from the CTE and modulus mismatch between layers, plus cure shrinkage and the residual stress frozen in at the stress-free temperature (near the underfill cure or solder solidification). At reflow (~250 °C) the package flips between smile and frown shapes as materials pass through their glass transitions.

| Layer | CTE (ppm/K) | Modulus |
|---|---|---|
| Silicon | 2.6 | ~130–170 GPa |
| Copper | 17 | ~120 GPa |
| ABF dielectric | 10–20 | ~5–10 GPa |
| Core (glass-cloth BT/epoxy) | 8–15 | 20–30 GPa |
| Mold compound | 8–10 (<Tg) | 15–25 GPa |
| Glass core (see [[glass-core]]) | 3–10 (tunable) | ~70–80 GPa |

### What it breaks
- **Opens ("non-wet", head-in-pillow)** at corners where the die bows away from substrate.
- **Bridging** where it bows toward.
- Cracked bumps and dielectric delamination.
- Poor lid and TIM contact (see [[tim-materials]]).
- Board-level second-level (BGA) opens at SMT reflow.

### Levers
- Stiffer core (thicker, high-modulus, low-CTE materials such as T-glass cloth).
- Symmetric stack-up and copper density balance.
- Stiffeners and lids that constrain the package.
- Low-temperature solder and process.
- Simulation (FEM with viscoelastic cure models) in the design loop.

Large AI packages (>70 mm sides, 100 mm with HBM) and reticle-multiple interposers push into this regime, which is part of the interest in glass cores.`,
deep:`### Bimetal curvature
Two bonded layers (thicknesses $h_1,h_2$; moduli $E_1,E_2$; CTE difference $\\Delta\\alpha$; temperature change $\\Delta T$) curve with Timoshenko's result. With $m=h_1/h_2$ and $n=E_1/E_2$:

$$\\kappa = \\frac{6\\,\\Delta\\alpha\\,\\Delta T\\,(1+m)^2}{h\\,\\Big[3(1+m)^2+(1+mn)\\big(m^2+\\tfrac{1}{mn}\\big)\\Big]},\\quad h=h_1+h_2$$

Warpage (bow) over a span $L$ is $w \\approx \\kappa L^2/8$. Curvature scales with $\\Delta\\alpha\\Delta T/h$ and bow with $L^2$, so doubling package side multiplies bow by 4 at fixed stack. Example: $\\Delta\\alpha=10$ ppm/K, $\\Delta T=200$ K gives a strain mismatch of 0.2%. For $h=1$ mm and a stiff layer pair, $\\kappa\\sim 10^{-3}$ per mm in the unfavorable ratio and $L=80$ mm gives a bow of several hundred µm without constraint. In reality the real stack is tuned to a few tens of µm at reflow.

### Time and temperature dependence
Epoxies are viscoelastic: their modulus drops 10–100× above $T_g$, so warpage reverses sign near Tg. Cure shrinkage adds an isothermal component. Moisture swelling adds hygroscopic strain. Design uses chemical-shrinkage and viscoelastic FEM, and measures with shadow moiré or digital image correlation over temperature profile.

### Frontier
- **Reduce $\\Delta\\alpha$:** glass cores, Si-like fillers, low-CTE ABF.
- **Dynamic warpage control:** reflow with applied pressure (TCB, constrained reflow).
- **Panel-level substrate warpage**, with 510×515 mm panels whose bow is far larger than wafer-scale.
- Open problems: predictive models of residual stress through the full cure and reflow history, and warpage coupling to hybrid-bond-ready flatness (<nm) in 3D stacks.`,}});

N({id:'glass-core',parent:'substrate',ord:16,title:'Glass core substrates',short:'Replacing the organic core with glass for flatness, low CTE and finer vias, still pre-production in 2026.',tags:'glass core substrate TGV through glass via Absolics Intel Samsung Electro-Mechanics warpage panel LIDE',
levels:{
simple:`Today's chip packages sit on a core made of glass-fibre-reinforced plastic. As packages grow to the size of a coaster, plastic cores warp and limit how finely you can wire. A sheet of actual glass is far flatter and stiffer, can be made to expand like silicon does, and can be drilled with tiny conductive holes. The drawback is that glass is brittle and hard to drill and plate without cracking, so after years of announcements it was still working its way into production as of 2026.`,
grad:`### Why glass
- **Flat and rigid:** low warpage on large panels (see [[substrate-warpage]]).
- **CTE tunable to ~3–10 ppm/K**, close to Si (2.6) so bumps and microbumps see less strain.
- **Smooth surface** allows finer lines (see [[substrate-line-space]]), possibly below 2 µm.
- **Low dielectric loss** (tan δ of order 0.001–0.005) for 100+ GHz or 224G links.
- Possible **optical waveguides** and integrated passives for co-packaged optics.
- High via density: through-glass vias (TGV) ~10 µm diameter or smaller, pitch below 100 µm.

### Hard parts
- **Via formation:** laser-induced deep etching (LIDE, Corning/LPKF-style: laser modification then wet etch) or laser drilling.
- **Metallization:** TGV fill with Cu; adhesion of Cu to glass; void-free fill in high-aspect-ratio vias (aspect ratio above 15:1 has been shown at ~6 µm diameter).
- **Cracking and edge chipping** in drilling, dicing and handling; stress from Cu fill.
- **Flatness at panel scale** and handling large panels.
- Standard test, inspection and supply chain.

### Status (as of 2026)
- **Absolics** (SK Group, Covington, Georgia) in customer qualification, mass production targeted around end-2026 after slips from 2024. Phase-1 capacity reported at ~12,000 m² per year.
- **Intel** pioneered the concept, demonstrated glass-core test vehicles in 2025, and now emphasizes licensing; commercial deployment is commonly put near 2030.
- **Samsung Electro-Mechanics** pilot line since 2024 and a joint venture with Dongwoo Fine-Chem for 2H 2027 production (reported). LG Innotek, DNP, Toppan, BOE and others are developing.
- **TSMC** is evaluating glass for panel packaging (see [[panel-level-pkg]]).`,
deep:`### Mechanics
Glass has a high modulus (~70–85 GPa) but is far more brittle than organic: fracture toughness $K_{IC}\\approx 0.7$–$0.9$ MPa m$^{1/2}$. Stress from Cu-filled TGVs (Cu CTE 17 against glass ~3–8) scales as

$$\\sigma \\approx \\frac{E_{\\text{eff}}\\,\\Delta\\alpha\\,\\Delta T}{1-\\nu}$$

which for $\\Delta\\alpha=10$ ppm/K, $\\Delta T=200$ K gives ~100–200 MPa locally, comparable to the glass flaw strength, so via-edge microcracks are central to reliability. Tuning Cu fill (conformal vs bottom-up), liner choice and anneal schedule all matter.

### Electrical advantage
For a TGV of radius $a$ with oxide-free glass, capacitance to a surrounding ground at distance $b$ is $C\\approx 2\\pi\\epsilon_0\\epsilon_r \\ell/\\ln(b/a)$. Glass's lack of free carriers removes the TSV-in-silicon depletion/loss mechanisms, giving low insertion loss at tens of GHz. No substrate-coupled noise as in Si.

### Process path
Build-up layers (ABF, or polymer RDL) are laminated on both sides of the glass core, keeping familiar flows. Alternatively a **glass interposer** carries fine RDL for chiplets in place of silicon (cost-down vs CoWoS-S, see [[cowos-s]]).

### Frontier and open problems
- **Panel-scale TGV metallization** with high yield at sub-10 µm and below.
- **Edge strength:** laser-cut edges with defect-free edges via laser plus etch.
- **Reliability under thermal cycling** with large dies and mixed CTE.
- **Cost:** panel economics only pay if yield approaches organic. Some industry observers think commercial volume stays after 2028 (est.).`,},
policy:{who:`Absolics (SK Group, Georgia, with a CHIPS grant of up to 75 million dollars, reported), Intel (IP and licensing), Samsung Electro-Mechanics (with Dongwoo Fine-Chem JV), LG Innotek, Corning, AGC, Schott, NEG (glass makers), LPKF (laser), DNP, Toppan, BOE.`,choke:`High-quality thin glass (Corning, AGC, Schott, NEG) and TGV metallization know-how. Equipment for panel plating, TGV and inspection is still maturing.`,china:`BOE, Tongfu, JCET and other firms report TGV or glass-interposer pilots. China has large glass-panel capacity from display makers, a potential cost advantage if yield is solved (est.).`,controls:`No glass-specific controls. Funding through the US CHIPS Act NAPMP substrate track supports the US supply chain (see [[napmp-us]]).`}});

N({id:'mold-compound-emc',parent:'substrate',ord:17,title:'Epoxy mold compound',short:'Silica-filled epoxy that seals dies from moisture and shock, and increasingly acts as a structural and thermal layer.',tags:'EMC epoxy mold compound transfer molding compression molding fan-out Sumitomo Bakelite Resonac filler warpage granular liquid',
levels:{
simple:`Most chips you hold are wrapped in black plastic. That plastic is epoxy mixed with ground-up glass, melted and squeezed around the chip in a mould, then baked hard. It protects against moisture, light and knocks, and it holds everything flat. In advanced packages, the plastic does more: it is the filler between the stacked memory dies that carries heat away, and it forms the "wafer" in fan-out packaging, in which dies are embedded in plastic and wired up on top.`,
grad:`### Composition
Epoxy resin (cresol novolac, biphenyl), phenolic hardener, 80–90 wt% fused silica filler, catalyst, flame retardant (now mostly halogen-free), carbon black, release agents and adhesion promoters.

### Forms and processes
| Form | Process | Use |
|---|---|---|
| Pellet/tablet | Transfer molding | Conventional leadframe and BGA |
| Granular | Compression molding | Wafer-/panel-level, fan-out, thick packages |
| Liquid | Compression/ dispense | Fan-out, MUF |
| Molded underfill | Fills gap and overmolds | Flip-chip, MR-MUF in HBM (see [[hbm-tcncf-mrmuf]]) |

### Key parameters
CTE below Tg (~8–10 ppm/K for high-filler grades), above Tg (30–50), Tg, modulus (10–25 GPa), spiral flow and viscosity, thermal conductivity (~0.7–1 W/mK standard; higher with alumina or BN), moisture uptake and adhesion, and cure shrinkage.

### Why it matters in advanced packaging
- **Warpage:** the single biggest contributor in fan-out and panel formats (see [[substrate-warpage]]). Cure shrinkage causes die shift in chip-first flows.
- **Filler size** must be smaller than the gap to be filled (10–30 µm in HBM), pushing to sub-5 µm filler.
- **Thermal:** conductive grades help lateral heat spreading.
- **Reliability:** moisture sensitivity level (MSL), HAST.

### Qualification notes
A new compound needs adhesion to every surface it touches (silicon, solder mask, copper oxide, polyimide), proven by moisture-soak plus reflow preconditioning (MSL 1–3), HAST and temperature cycling. Because mold chemistry interacts with substrate and underfill, packaging houses requalify the whole stack when changing any member, one reason suppliers hold their positions for years.`,
deep:`### Mixture physics
CTE and modulus follow filler mixture rules (see Turner expression in [[abf-film]]). Thermal conductivity of a particulate composite with filler fraction $\\phi$ and conductivity ratio $\\beta=k_f/k_m$ follows the Maxwell model:

$$k_c = k_m\\,\\frac{k_f + 2k_m + 2\\phi(k_f-k_m)}{k_f+2k_m-\\phi(k_f-k_m)}$$

With silica ($k_f\\approx 1.4$ W/mK) in epoxy ($0.2$), even 85 wt% fill only reaches ~0.7–1 W/mK. Using alumina ($\\sim$30) or boron nitride ($\\sim$30–300 anisotropic) raises it to 2–5 W/mK, but viscosity and abrasion limits cap loading. Interfacial thermal resistance (Kapitza) between filler and matrix limits gains, so coupling agents matter.

### Flow in thin gaps
Filler particles clog gaps when $d_{\\text{filler}}\\gtrsim h/5$. Gap fill thus requires a narrow particle size distribution and a low top-cut. This drives thermal conductivity down in gaps since fine fillers have high interface density.

### Fan-out specifics
In reconstituted wafers, shrinkage during cure displaces dies, giving die-shift errors of several to tens of µm that must be compensated by adaptive lithography. Compression-molded wafers also warp strongly (CTE mismatch to Si carrier), motivating low-shrinkage materials.

### Frontier
- **Thermally conductive MUF** (>3 W/mK) for HBM and 3D stacks.
- **Low-dielectric-loss molds** for antenna-in-package and mmWave.
- **Panel-scale compression molding** with sub-10 µm die-shift.
- Open problems: simultaneously fine filler, high conductivity, low viscosity, and low stress.`,},
policy:{who:`Sumitomo Bakelite and Resonac (Showa Denko Materials) are the largest EMC suppliers, with Shin-Etsu, Nagase ChemteX, Panasonic, Henkel and Korean/Chinese challengers (e.g. KCC, Hua Hai Cheng Ke). Liquid/underfill: Namics, Henkel, Resonac, Shin-Etsu. SK hynix's MR-MUF material has been reported to come from Namics (Japan).`,choke:`Japanese suppliers dominate the high-end (low-warpage, fine-filler, high-thermal) grades. Qualification time at OSATs and HBM makers is long.`,china:`Chinese EMC makers have grown in leadframe and standard BGA segments. Advanced fan-out and MUF grades are still largely imported (est.).`,controls:`No semiconductor-specific export controls on EMC, but Japanese materials export policy is a recognized lever.`}});

N({id:'bump-electromigration',parent:'substrate',ord:18,title:'Bump electromigration & current limits',short:'Hundreds of amps must cross thousands of bumps, and each bump has a hard current-density ceiling.',tags:'electromigration bump current density Black equation thermomigration power delivery C4 microbump Cu pillar',
levels:{
simple:`When a lot of current is forced through a tiny metal joint, the flowing electrons slowly push the metal atoms along, like a river carrying sand. Over years this opens a void at one end of the joint and a pile-up at the other, and the connection fails. A modern AI chip draws hundreds of amps, and it all has to cross the solder bumps. Each bump can safely carry only a limited current, so designers need many power bumps in parallel and must watch for hot spots.`,
grad:`### Why bumps are worse than on-chip wires
Solder has a low melting point (~220 °C), so it is homologously hot at 100 °C, and atoms move readily. Current crowds at the corner where the thin on-chip trace enters the bump, raising local current density several-fold above the average. Joule heating adds a temperature rise, and thermal gradients drive thermomigration too.

### Typical limits (order of magnitude)
| Joint | Average current-density limit | Per-bump current |
|---|---|---|
| C4 SnAg, ~100 µm dia | ~1×10⁴ A/cm² | ~0.5–1 A |
| Cu pillar w/ solder cap | ~1–2×10⁴ | ~0.3–0.5 A |
| 25 µm microbump | ~5×10³–1×10⁴ | tens of mA |
| Hybrid Cu-Cu bond (see [[hybrid-pitch-scaling]]) | much higher (Cu) | n/a |

### Consequences for architecture
- A 1,000 A GPU rail at 0.75 V needs >1,000 power bumps at ~1 A each, plus matching ground, which consumes a large share of the C4 array.
- Microbump power delivery to stacked dies (HBM, 3D cache) is current-limited, so such dies are low-power or need dedicated power TSVs. This is a reason [[bspdn]] and vertical power delivery are being pursued.
- Design rules specify bump current limits by temperature, and EM sign-off covers package as well as die (see [[em]] for on-chip EM).

### Mitigations
Cu pillars and Ni layers (slower IMC and Cu dissolution), fully IMC joints, more bumps, larger UBM, current-spreading thick redistribution metal, and thermal management (see [[pkg-thermal-network]]).`,
deep:`### Black's equation
Median time to failure:

$$\\mathrm{MTTF} = A\\,j^{-n}\\exp\\!\\Big(\\frac{E_a}{k_B T}\\Big)$$

with $j$ the local current density, $n\\approx 1$–$2$ (void nucleation dominated: 1; growth dominated: 2), and activation energy $E_a\\approx 0.8$–$1.1$ eV for Cu6Sn5-dominated joints (lower, ~0.6–0.8 eV for Sn grain boundary in solder). Because of $j^{-2}$, current crowding by a factor $c$ lowers lifetime by $c^2$. A 3× crowding factor costs about 9× life.

### Atomic flux
The EM atomic flux is $J_a=\\frac{N D}{k_B T}\\,Z^* e \\rho j$ where $Z^*$ is the effective charge number, $\\rho$ resistivity and $D$ diffusivity. Back-stress builds as atoms deplete or pile up (Blech effect). Short segments with $j L$ below a threshold product are immune; in bumps, the Blech product is not relevant since lengths are tens of µm and current crowding dominates, but the idea shows why pillars (thicker, shorter diffusion paths) behave differently.

### Joule heating
Local temperature rise: $\\Delta T\\approx j^2\\rho\\,\\ell^2/(2k)$ for a line, but in bumps the dominant heating is the narrow trace entering the bump. A small T rise changes lifetime exponentially.

### Frontier
- **IMC-dominated joints** in microbumps: EM lifetimes are governed by Cu6Sn5/Cu3Sn growth and Kirkendall voiding rather than Sn migration.
- **Thermomigration** in stacked packages with large gradients (tens of K across a few µm).
- **Test structures** (Kelvin daisy chains with controlled heating) to extract $n$ and $E_a$ per technology.
- Open problems: validated EM models for 10–25 µm microbumps under realistic power maps, and Cu-Cu bond EM limits.`,}});

N({id:'tcb-bonding',parent:'substrate',ord:19,title:'Thermocompression bonding (TCB)',short:'Pressing and heating one die at a time, with micron placement accuracy, to join fine-pitch microbumps.',tags:'TCB thermocompression bonder Hanmi ASMPT Hanwha Semes Shinkawa NCF microbump HBM die attach throughput',
levels:{
simple:`Normal chip soldering heats a whole stack in an oven, but fragile thin dies bow in the heat and the solder balls miss their pads. A thermocompression bonder instead picks up one die, aligns it to within a couple of microns, presses it down with controlled force, and heats just that die for a few seconds while the bumps fuse, then cools. It is slow and precise, like laying one tile at a time rather than shaking the whole floor flat, and these machines are what builds HBM memory stacks.`,
grad:`### Process
1. Pick die from tape/wafer and flip (or pick from a tray).
2. Align die to substrate/stack with optical vision, placement accuracy ±1–2 µm (3σ) for fine pitch.
3. Heated bond head presses (force ~10–100 N, controlled) at 230–300 °C for ~1–3 s with a nonconductive film (NCF) or paste (NCP) pre-applied; solder melts and the film flows out of the joint.
4. Cure and cool under pressure; head temperature ramps >100 °C/s by pulse heating.

### Why not mass reflow
Thin dies (30–50 µm) and large packages warp. TCB applies force to flatten the die onto the bumps and heats only briefly, preventing differential expansion mismatch. It also suppresses solder bridging at ≤50 µm pitch.

### Throughput and cost
Per-die bond time of several seconds leads to ~1,000–2,000 UPH per tool for HBM class (est., depending on bond count and dwell). 12-high and 16-high HBM stacks need 12–16 sequential bonds (or gang bonding variants), so TCB capacity constrains HBM output. Fluxless TCB with formic acid or plasma cleaning avoids flux residue in narrow gaps.

### Where it competes
- **MR-MUF** mass reflow (SK hynix) uses TCB tack bonding, then batch reflow (see [[hbm-tcncf-mrmuf]]).
- **Hybrid bonding** replaces TCB at <10–20 µm pitch (see [[w2w-vs-d2w]]).
- **Advanced packaging for AI GPUs:** chip-on-wafer attach for CoWoS uses TCB for fine microbumps.`,
deep:`### Process physics
Bond quality needs simultaneous oxide breakup, solder wetting and gap closure. Force per bump $F_b=F/N$ must exceed the threshold to squeeze the film from the joint while staying below pillar deformation. For $N=10{,}000$ bumps and $F=50$ N, $F_b=5$ mN per bump, a pressure of $F_b/A\\approx 5\\text{ mN}/(\\pi(10\\,\\mu\\text{m})^2)\\approx 16$ MPa on a 20 µm pillar, enough to plastically flatten solder caps and potentially stress Cu pads on low-k.

Heating-rate/dwell tradeoff: IMC growth $x^2=Dt$ at 250–300 °C consumes the thin cap within seconds, so fast ramp and short dwell are crucial. Film cure kinetics (autocatalytic epoxy, Kamal model) must finish during the dwell or in a later batch cure.

### Alignment error budget
$$\\varepsilon_{\\text{total}} = \\sqrt{\\varepsilon_{\\text{vision}}^2+\\varepsilon_{\\text{stage}}^2+\\varepsilon_{\\text{thermal}}^2+\\varepsilon_{\\text{slip}}^2}$$
Thermal expansion of the head and die during heating ($\\sim\\alpha L \\Delta T$ = 2.6 ppm/K × 10 mm × 250 K ≈ 6.5 µm) must be compensated or limited by quick cycles. Float and slip of the die on liquid solder add error that self-alignment partially corrects.

### Frontier
- **Gang/mass TCB** (several dies per head) and **laser-assisted TCB** (laser heats the die in ms) for throughput.
- **Fluxless Cu-Cu TCB** for <20 µm pitch.
- **Hybrid bonder displacement:** for HBM4E/HBM5, hybrid bonding reduces stack height and thermal resistance, but yield and cost of D2W bonding at HBM volume are unproven as of 2026.
- Open problems: placement accuracy at 16 bonds sequentially without cumulative stack tilt, and lower-cost bonders.`,},
policy:{who:`Hanmi Semiconductor (Korea, ~71% of HBM thermocompression-bonder revenue through Q3 2025 per TechInsights as cited by Hanmi; SK hynix has begun sourcing HBM4 bonders from ASMPT), Hanwha Semitech (Korea), ASMPT (Hong Kong/Singapore), Semes (Samsung subsidiary), Shinkawa/Yamaha Robotics and Toray (Japan), K&S (US/Singapore), plus BESI (TCB and hybrid). Market shares vary by year and are not firmly public.`,choke:`A handful of vendors with qualification at the three HBM makers. TCB capacity is a gating item for HBM output (2024–26).`,china:`Chinese bonder makers (e.g. Wuhan-based and Shenzhen vendors) are building TCB prototypes. Reported HBM efforts at CXMT and others rely on imported or older bonders (est.).`,controls:`US Dec 2024 rules added controls on certain advanced-packaging-related equipment and HBM. Export of TCB and die-attach tools to China is subject to licensing in specific classifications. Check ECCN 3B001/3B993 updates.`}});

N({id:'cowos-s',parent:'cowos',ord:10,title:'CoWoS-S (silicon interposer)',short:'A large passive silicon wafer with TSVs and fine copper wiring carries GPU and HBM dies side by side.',tags:'CoWoS-S silicon interposer TSV reticle stitching chip-on-wafer-on-substrate TSMC 3.3x',
levels:{
simple:`CoWoS stands for Chip-on-Wafer-on-Substrate. In the "S" version, the GPU die and the memory stacks are placed side by side on a slab of plain silicon, like houses on a plot of land. The slab is a mini chip containing only wires, thinner than the ones inside chips but far denser than a circuit board. It lets thousands of connections run between GPU and memory at short length and low energy. The slab is then mounted on the package. Its size, larger than any single chip can be made, is the main limit.`,
grad:`### Structure
- **Silicon interposer** (passive) with 3–4 Cu RDL layers, line/space ~0.4–1 µm, TSVs (~10 µm diameter, ~100 µm deep) to the underside, C4 bumps to the substrate.
- **Microbumps** (~40–55 µm pitch) attach the logic die and HBM stacks (see [[microbumps-cu-pillars]]).
- **Process flow (chip-on-wafer):** attach known-good dies to the interposer wafer, underfill, mold, thin the interposer wafer and reveal TSVs, bump, dice, then attach to the organic substrate (CoW then oW).

### Reticle size
One lithography field is 26×33 = 858 mm². A larger interposer needs **stitching** of multiple exposures (stitch adds yield and overlay constraints). TSMC increased the interposer size over generations: ~1× reticle (2012), 2× (~1,700 mm²), then ~3.3× for H100/A100-era parts, with roadmap numbers beyond (TSMC has stated ~5.5× and ~9.5× reticle-size platforms for 2026 and 2027, mostly via CoWoS-L).

### Pros and cons
| Pro | Con |
|---|---|
| Finest wiring density of production 2.5D | Cost (fab-grade wafers and TSV) |
| Excellent signal integrity (see [[d2d-signal-integrity]]) | Interposer warpage, fragility, thin-wafer handling |
| Proven at volume (A100/H100) | Size limited by stitching and wafer area |
| Shared thermal path | Yield loss on big interposers; reticle stitch |

CoWoS-S powered A100, H100/H200 and many accelerators. Newer products moved to CoWoS-L for size.`,
deep:`### Wiring RC and energy
Interposer lines are RC-limited: a distributed RC line of length $\\ell$ has delay
$$\\tau \\approx 0.38\\,r\\,c\\,\\ell^2$$
with $r$, $c$ per length. For 1 µm wide, 1 µm thick Cu, $r\\approx 18$ ohm/mm ($\\rho_{\\text{eff}}\\approx 1.8\\times10^{-8}$ ohm m), $c\\approx 0.2$ pF/mm, a 10 mm line gives $\\tau\\approx 0.38\\times 18\\times 0.2\\text{ pF/mm}\\times 100\\text{ mm}^2\\approx 137$ ps, tolerable for ~10 Gb/s with a repeaterless link, which is why HBM PHY at 10 Gb/s reaches ~5–8 mm across the interposer. Longer die-to-die spans need wider lines or equalization.

### TSV and parasitics
Interposer TSVs are larger and longer than HBM ones, with capacitance of tens of fF (see [[tsv]]).

### Thermal–mechanical
Interposer thickness ~50–100 µm after thinning, with ~3× reticle area (~2,500 mm²). The CTE mismatch to the organic substrate (2.6 vs 15) leads to C4 and microbump stress. Underfill and a rigid lid manage it. Warpage during CoW attach (<10 µm bow requirement) uses carriers.

### Frontier
- Moving to CoWoS-L (bridges) for sizes beyond 3.3× reticle (see [[cowos-l]]) at lower cost per area.
- Deep-trench capacitors (eDTC) integrated in the interposer for power integrity.
- Integrated voltage regulation and photonic engines on interposer.
- Open problems: yield of full-reticle-multiple interposers, handling of thin big wafers, and inspection of >10⁶ interconnects.`,}});

N({id:'cowos-r',parent:'cowos',ord:11,title:'CoWoS-R (RDL interposer)',short:'A polymer-and-copper wiring layer instead of silicon: cheaper, flexible, no TSVs, but coarser wires.',tags:'CoWoS-R RDL interposer organic polymer InFO_oS chiplet HBM network SerDes',
levels:{
simple:`CoWoS-R swaps the slab of silicon for a stack of copper wiring layers set in plastic. Without silicon vias to drill and without a huge silicon slab, it costs less and flexes slightly, which helps reliability. The price is wires that are somewhat thicker and farther apart than on silicon, so it carries fewer connections per millimetre. That is fine for networking chips, or chiplet products that do not need the densest possible links to memory.`,
grad:`### Structure
- Multi-layer **RDL interposer** built on a carrier wafer using polymer dielectric (PI/PBO) and plated Cu, no silicon interposer, no TSVs.
- Line/space ~2 µm (vs ~0.4–1 µm for CoWoS-S). Typically 4–6 RDL layers.
- Dies attached by microbumps (~40 µm class), then molded, carrier removed, and the RDL assembly is attached to an organic substrate.
- Built on the same family as InFO_oS (see [[info-fanout]]).

### Properties
| Property | CoWoS-R | CoWoS-S |
|---|---|---|
| Wiring pitch | coarser | finer |
| TSV | none | yes |
| Interposer cost | lower | higher |
| Mechanical compliance | better (polymers) | brittle silicon |
| Max routing density | ~lower | highest |
| Loss at high frequency | low | RC-limited fine lines |

### Use cases
Network and SerDes-heavy chiplets, ASICs with a few HBMs, and designs where signal integrity at 56–112G die-to-die matters more than the densest memory interface. Examples reported include Broadcom and MediaTek designs with HBM stacks, plus chiplet integrations for networking. HBM's 1,024-wide (HBM3E) or 2,048-wide (HBM4) buses can be accommodated with few layers, but at HBM4 the wire count and 2 TB/s class bandwidth push toward silicon or bridges.

### Role
CoWoS-R fills the cost gap between organic flip-chip and full silicon, and is one of the lines shared with OSATs (see [[osats]]).`,
deep:`### Why RDL is less dense but lower loss
Organic RDL lines are thicker (2–3 µm Cu) with thicker dielectric (5–10 µm), giving lower resistance per mm and lower capacitance per mm than 0.5 µm silicon-BEOL lines. For a line with width $w$, thickness $t$:
$$r=\\frac{\\rho}{wt}$$
2 µm × 2 µm gives $r \\approx 4.5$ ohm/mm, about 4× lower than 1 × 1 µm. Wire count per cross-section however scales as $1/p$, so a 4 µm pitch carries 2.5× fewer wires per mm per layer than 1.6 µm pitch. To get the same total channel bandwidth you either add layers (cost and warpage) or run faster per wire (SI problem).

### Polymer mechanics
PI/PBO modulus ~3–5 GPa, CTE ~35–60 ppm/K, cure at 200–350 °C. Residual stress from cure shrinkage warps the carrier wafer. Cumulative layer stack warpage must be managed before debonding the carrier (see [[wafer-thinning]] for carrier concepts).

### Reliability
Cu migration and delamination at polymer–Cu interfaces are the main failure modes. Humidity (HAST) and thermal cycling define qualification (see [[jedec-qualification]]).

### Frontier
- Pushing L/S toward 1 µm with improved lithography and dual damascene polymer processes.
- Hybrid use: RDL interposer plus embedded silicon bridges is CoWoS-L (see [[cowos-l]]).
- Open problems: yield for large RDL sizes (>2,000 mm²), die shift tolerance, and fine L/S yield versus cost compared with bridges.`,}});

N({id:'cowos-l',parent:'cowos',ord:12,title:'CoWoS-L (local silicon interconnect)',short:'Small silicon bridges embedded in an RDL interposer, giving big-package size with dense links where needed.',tags:'CoWoS-L LSI local silicon interconnect bridge Blackwell NV-HBI RDL interposer reticle',
levels:{
simple:`A full slab of silicon the size of a big package is expensive and fragile. CoWoS-L uses a cheaper plastic-and-copper wiring base and drops tiny silicon "bridges" into it only where chips need very dense connections, for example between two big GPU dies or between a GPU and a memory stack. It gives most of the density of a silicon slab with a much larger area and lower cost. Nvidia's Blackwell GPUs use this to join two reticle-sized dies into one chip.`,
grad:`### Structure
- **RDL interposer** (organic, like CoWoS-R) provides power, ground and coarse signals over a large area.
- **LSI (local silicon interconnect)** bridge dies are embedded in it; each carries fine multi-layer wiring and connects adjacent dies via microbumps.
- Chip-last flow: build the RDL, place bridges, add dies on top, then attach to the substrate.

### Why it exists
Silicon interposers are limited to ~3.3× reticle area by stitching, cost and fragility. CoWoS-L can scale beyond (TSMC roadmaps ~5.5× in 2026 and ~9.5× reticle-size platforms from 2027), allowing 8–12 HBM stacks and multiple compute dies.

### Example
Nvidia Blackwell (B200) joins two reticle-limited GPU dies with a 10 TB/s on-package link (NV-HBI), via LSI bridges, and surrounds them with 8 HBM3E stacks. The connection acts as one logical GPU.

### Challenges
- **CTE and modulus mismatch** between bridge, RDL, mold: the first Blackwell ramp reportedly suffered from warpage and misalignment issues, delaying volume in 2024.
- **Bridge placement accuracy** to a few µm, die shift in reconstituted structure.
- **Capacity:** CoWoS-L became the main growth line, and CoWoS-S capacity is being converted (see [[cowos-capacity]]).

### Compared with EMIB
Same concept class (local silicon bridge), with EMIB embedding bridges in the organic substrate (chip-first bridge in substrate, see [[emib]]) while CoWoS-L embeds in an RDL layer above the substrate.`,
deep:`### Link budget
A bridge region provides bump density at 25–45 µm pitch over a shoreline length $\\ell_s$. Aggregate bandwidth:
$$B = \\ell_s\\cdot \\rho_{\\text{IO}}\\cdot r$$
with $\\rho_{\\text{IO}}$ wires per mm of edge (e.g. ~1000 per mm across several rows) and $r$ per-wire rate. NV-HBI at 10 TB/s over a ~25–30 mm edge implies ~350–400 GB/s per mm, i.e. a few Gb/s per wire over several thousand wires, a wide-and-slow design at <1 pJ/bit.

### Mechanical model
The bridge (Si, 2.6 ppm/K, 130+ GPa) sits in a matrix of mold/RDL (CTE ~ 10–30 ppm/K, GPa-scale modulus). On cooling from the cure temperature, local stress near bridge corners scales as $E'\\Delta\\alpha\\Delta T$ and concentrates at corners. Misfit also shifts the bridge pad positions relative to the RDL by $\\delta\\approx \\Delta\\alpha\\Delta T L$ where $L$ is distance from the neutral point. With $\\Delta\\alpha=10$ ppm/K, $\\Delta T=150$ K and $L=5$ mm, $\\delta\\approx 7.5$ µm, comparable to bump half-pitch at 40 µm pitch. Hence compensation in lithography and in the placement.

### Frontier
- **Active bridges** (with SerDes, buffers or caches) rather than passive.
- **Bridge with TSVs (EMIB-T, LSI with through-via)** for power delivery.
- **Panel-level versions** (see [[panel-level-pkg]]).
- Open problems: stack-level warpage with 12 HBM and 2+ reticle dies, bridge-to-RDL overlay yield, and testing bridges before embedding.`,}});

N({id:'emib',parent:'cowos',ord:13,title:'EMIB (embedded bridge)',short:'Intel packages a small silicon bridge inside the organic substrate to link neighbouring dies.',tags:'EMIB EMIB-T Intel Foundry embedded multi-die interconnect bridge silicon bridge organic substrate',
levels:{
simple:`Intel's answer to the silicon slab is to cut a small pocket in the organic package base and bury a sliver of silicon in it, only as big as the gap between two neighbouring chips. That sliver has fine, dense wiring, so the two chips talk through it at high speed. Everything else, power and slower signals, goes through the ordinary substrate. It is cheaper than a full silicon slab and lets packages grow big. Intel now offers it to outside customers.`,
grad:`### Structure
- A silicon **bridge** (~ few mm × ~10 mm, 4–5 metal layers, ~2 µm L/S or finer) embedded in a cavity of the **organic substrate**, topped by build-up layers.
- Dies attach by microbumps with the bump pitch of the bridge region (originally ~55 µm, scaling to ~45 µm and below), while other bumps on the die connect at normal C4 pitch.
- Introduced in Intel products around 2018 (Kaby Lake G), at volume in Stratix 10 FPGAs, Ponte Vecchio, Sapphire Rapids, Gaudi, and later Intel's Foundry packaging services.

### Variants
- **EMIB-M:** MIM capacitors in bridge for power integrity.
- **EMIB-T:** adds TSVs through the bridge, enabling direct power delivery from the substrate through the bridge region and better signal integrity.
- **Foveros + EMIB** ("Co-EMIB"): 3D stacks tiled by bridges.

### Advantages and limits
| Aspect | Notes |
|---|---|
| Cost | No large interposer; bridge cost scales with bridge area |
| Size | Scales with substrate (organic) size |
| Constraint | Substrate must hold bridge alignment and flatness (see [[substrate-warpage]]) |
| Yield | Embedded bridge must be good before lamination; no rework |
| Customers | Intel Foundry offers EMIB to third parties as advanced packaging (e.g. reported interest from hyperscalers and others) |

EMIB is the template for the broader class of "bridge" approaches: CoWoS-L (see [[cowos-l]]), Samsung's I-Cube E, and ASE's FOCoS-Bridge.`,
deep:`### Bridge bandwidth
Beachfront density depends on bump pitch $p$, rows $R$ and per-wire rate. With $p=45$ µm, 4 rows, edge density $\\rho=R/p\\approx 89$ per mm. At 16 Gb/s per wire (UCIe-like), that gives $\\approx 178$ GB/s per mm per direction... For source-synchronous links with clock and sideband overhead ~25%, effective is ~130 GB/s/mm. Lower-pitch microbumps and additional rows increase density, which is why bump pitch scaling matters (see [[microbumps-cu-pillars]]).

### Mechanical integration
The bridge is positioned with ~±10 µm accuracy in the cavity, and the build-up layer routes to the bridge pads with laser-drilled vias to ~15 µm capture pads. Placement accuracy and the thermal shift budget set the minimum bump pitch at the bridge. The substrate's glass-cloth core can shift ±tens of µm during lamination, requiring local fiducials and compensation.

### Power delivery
Without TSVs, bridge area is not usable for power. EMIB-T adds TSVs through bridge and allows vertical power into dies above, recovering bump area. This echoes the CoWoS-S argument (see [[tsv]]).

### Shoreline bandwidth
$$\\frac{\\mathrm{BW}}{\\text{mm}}=\\frac{R}{p}\\cdot\\frac{r}{8}\\cdot\\eta$$ with $R$ bump rows along the edge, pitch $p$, per-wire rate $r$ and protocol efficiency $\\eta$ (~0.75).

### Frontier
- **Fine-pitch EMIB** (≤25 µm) via hybrid bond-compatible surfaces.
- **Mixed ABF/glass substrates** to hold bridges more precisely (see [[glass-core]]).
- **Large-package EMIB** with 8+ bridges in 100+ mm packages; stack-up warpage and yield.
- Open problems: known-good bridge yield, EMIB placement accuracy over large panels, and third-party ecosystem adoption.`,},
policy:{who:`Intel Foundry (EMIB, EMIB-T, Foveros), with external customers announced or reported. Similar bridge technologies: TSMC CoWoS-L, Samsung I-Cube E, ASE FOCoS-Bridge, Amkor S-Connect/S-SWIFT variants.`,choke:`Intel's US/Malaysia packaging capacity is positioned as a non-Taiwan alternative to CoWoS capacity.`,china:`Chinese OSATs have bridge-based programs (e.g. JCET XDFOI variants) but with limited high-volume AI deployment (est.).`,controls:`Advanced packaging is covered in US export rules mainly through the controlled end products (3A090 chips) and some tools; EMIB itself is not a controlled item.`}});

N({id:'info-fanout',parent:'cowos',ord:14,title:'InFO and fan-out wafer-level packaging',short:'Embed dies in a plastic wafer and build wiring on top, with no substrate and no interposer.',tags:'InFO fan-out FOWLP eWLB RDL-first chip-first chip-last InFO-PoP InFO-LSI mold wafer Apple',
levels:{
simple:`Normally a chip is attached to a substrate that fans the wiring out to a bigger pitch. Fan-out packaging skips the substrate: chips are laid face-down on a temporary tray, covered in liquid plastic to make a new artificial wafer, and wiring is built right on top, spreading outward past the chip edges. The package ends up thin and cheap. Apple's iPhone processor adopted TSMC's version (InFO) in 2016, and memory could be stacked on top.`,
grad:`### Flow families
| Flow | Sequence | Notes |
|---|---|---|
| Chip-first, face-down | Place dies on carrier, mold, build RDL on top | Cheapest; die-shift errors |
| Chip-first, face-up | Dies face-up, RDL after thinning | Needs through-mold vias |
| RDL-first / chip-last | Build RDL on carrier, test it, attach dies | Higher yield for big, expensive dies; used for chiplets |

TSMC **InFO_PoP** carried A10 (iPhone 7, 2016) with DRAM stacked above through through-InFO vias (TIVs). **InFO_oS** and **InFO-LSI** extend the family to large chiplet products and embedded bridges. ASE (FOCoS), Amkor (SWIFT, S-SWIFT) and JCET (XDFOI) have comparable lines.

### Properties
- No substrate: thinner profile (<1 mm), lower inductance, better electrical and thermal performance.
- **L/S** ~2/2 µm in leading versions, 1-1.5 µm in development.
- Reconstituted wafer is 300 mm now, with panel formats in development (see [[panel-level-pkg]]).

### Challenges
- **Die shift** during mold cure (several µm to tens of µm) requires adaptive patterning (e.g. Deca's M-Series, Applied/Orbotech tools).
- **Warpage** of the reconstituted wafer (see [[mold-compound-emc]]).
- **Known-good-die requirement** in chip-first flows (see [[known-good-die]]).
- Heat from stacked memory on top of the logic die.`,
deep:`### Die shift budget
Cure shrinkage of mold compound over distance $L$ from the wafer centre gives displacement $\\delta\\approx \\varepsilon\\,L$ with $\\varepsilon$ the net strain (CTE and chemical shrinkage; typical $10^{-4}$–$10^{-3}$). At $L=100$ mm, $\\varepsilon=2\\times 10^{-4}$ gives 20 µm shift. Dies landing 20 µm from nominal need RDL alignment with via-to-pad ratios of >30 µm capture or per-die adaptive exposure, so lithography overlay becomes per-die:

$$\\text{Via capture margin} \\ge 3\\sigma_{\\text{shift}} + \\text{overlay} + \\text{via diameter}/2$$

### Electrical benefit
With no substrate and with RDL directly on the die, interconnect length from die pad to package ball can drop by an order of magnitude, with inductance in the tens of pH, enabling mobile-class bandwidth to stacked DRAM.

### Frontier
- **High-density fan-out** for HBM+logic as an alternative to interposers (as in CoWoS-R, see [[cowos-r]]) and for AI edge/inference ASICs.
- **Face-to-face 3D fan-out** and hybrid bonding in fan-out (SoIC+InFO).
- **Large-area tiling beyond reticle** via stitching in RDL.
- Open problems: yield in chip-first for expensive logic, panel-level adoption, and coarse die shift compensation in large packages.`,}});

N({id:'panel-level-pkg',parent:'cowos',ord:15,title:'Panel-level packaging (CoPoS, PLP)',short:'Switching from 300 mm round wafers to square panels of 510 mm and up for larger, cheaper AI packages.',tags:'panel level packaging PLP CoPoS FOPLP 510x515 600x600 TSMC ASE PowerTech Samsung glass panel interposer',
levels:{
simple:`Round 300 mm wafers waste their corners when you cut out big rectangular packages, and a giant AI package needs a lot of silicon-like area. So the industry is moving to rectangular panels, like the sheets used for circuit boards or flat-screen TVs. A panel 600 mm on a side has about five times the area of a wafer. That makes big packages cheaper and lets more of them fit, but flat and accurate wiring on such a big sheet is hard, and the tools are new.`,
grad:`### Why panels
Area comparison: a 300 mm wafer has ~70,700 mm². A 510×515 mm panel has ~262,650 mm² (3.7×), a 600×600 mm panel 360,000 mm² (5.1×), a 310×310 mm panel ~96,100 mm² (1.4×). For large rectangular packages (e.g. 100×100 mm), a round wafer wastes much of the edge; a panel yields several times more good area.

### Programs
- **TSMC CoPoS** (CoWoS on panel): pilot line in Chiayi reported for completion around mid-2026, with a volume ramp eyed for 2028-29 (reported). Initial panel size reported near 310×310 mm.
- **ASE, PTI (Powertech), Samsung Electro-Mechanics, Innolux** pursue FOPLP at 510×515, 600×600 mm formats.
- **Intel/Absolics/SEMCO** glass-panel substrates (see [[glass-core]]).

### Challenges
| Challenge | Why |
|---|---|
| Lithography | Large-field exposure and stitching; overlay across 600 mm |
| Plating uniformity | Large-area thickness uniformity |
| Warpage and handling | See [[substrate-warpage]]; panels are flexible |
| Tools | Not standardized (panel sizes vary), few vendors |
| Die placement | Accuracy at high throughput, die shift (see [[info-fanout]]) |

### Economics
Mature at low density (power devices, RF), but at fine L/S (<5 µm) yield is the open question: defect density × much larger area.`,
deep:`### Cost model
Cost per good package:
$$C_g = \\frac{C_{\\text{panel}}}{N_{\\text{pkg}}\\,Y},\\quad N_{\\text{pkg}}\\approx \\frac{A_{\\text{panel}}\\,\\eta_{\\text{util}}}{A_{\\text{pkg}}}$$
Utilization $\\eta$ is high on panels (~90%) for large rectangular packages and lower on round wafers (~60–70% for 100 mm square packages). But panel yield $Y=\\exp(-D_0 A_{\\text{pkg}})$ for the package area; the panel scale does not directly change per-package Poisson yield but does alter systematic yield: errors across panels (overlay, warp) matter.

### Exposure limits
Steppers cover ~50×50 mm to 100×100 mm fields (e.g. Canon, Ushio, Rudolph/Onto digital lithography) with stitching across the panel. Overlay budget for 2 µm lines is ~±1 µm, so panel dimensional change from temperature and humidity (polymer CTE ~15–50 ppm/K: 500 mm × 20 ppm/K × 1 K = 10 µm) must be compensated with per-panel scaling and local alignment marks.

### Frontier
- Direct-imaging/maskless lithography for adaptive patterns.
- Glass panels with stiffness to hold flatness (see [[glass-core]]).
- Panel-level TSV-less interposers (RDL or glass) for CoPoS.
- Open problems: standardizing the panel size across the supply chain (310×310, 510×515, 600×600), defect inspection at 3 µm on panels, and equipment maturity (est. high-volume AI production not before 2028).`,},
policy:{who:`TSMC (CoPoS), ASE, Powertech Technology, Samsung (panel-level fan-out for Exynos and wearables), Nepes, Innolux, Deca. Equipment: Canon, Ushio, Orbotech/KLA, Applied Materials, Atotech/MKS, Manz, Besi/others.`,choke:`Panel tooling is immature; first movers set de-facto standards.`,china:`Chinese panel makers (BOE, Tianma, Innolux-equivalent) have large panel infrastructure from displays, and OSATs such as Tongfu and Huatian are exploring FOPLP (est.).`,controls:`No specific controls on panel format. Equipment categories (lithography, plating) follow normal ECCN rules.`}});

N({id:'cpo',parent:'cowos',ord:16,title:'Co-packaged optics (CPO)',short:'Moving the optical engine from a pluggable module next to the chip onto the package itself, to cut power per bit.',tags:'co-packaged optics CPO silicon photonics COUPE EIC PIC pluggable switch Broadcom Nvidia Quantum-X Spectrum-X TSMC micro-ring',
levels:{
simple:`Today, data leaves a switch chip as electrical signals, travels several inches across the board, then is converted to light in a pluggable module at the panel. Pushing high-speed electrical signals that far wastes a lot of power. Co-packaged optics puts the light-converting chips right next to the switch chip on the same package, so the electrical path is only millimetres long. This can cut the power for moving data by a factor of 3 or more, and reduces failure points, but it makes the package much harder to build and repair.`,
grad:`### Why
Electrical SerDes reach (112G/224G PAM4) across package, PCB and connector burns ~10–20 pJ/bit in total for a pluggable optical link. Placing **photonic and electronic ICs (PIC and EIC)** next to the ASIC enables ~3–5 pJ/bit and very high bandwidth density along the package edge. Vendors claim ~3–3.5× power savings and better resiliency (fewer lasers and transceivers).

### Architecture
- **ASIC** in center, surrounded by **optical engines** (PIC+EIC), each 1.6 Tb/s class and rising.
- **External laser source** (pluggable, ELS) or integrated lasers. Lasers are kept out of the hot package to stay reliable.
- **Fiber attach** to PIC edge or surface (grating coupler), with detachable fiber connectors.
- Integration: EIC stacked on PIC using microbumps or hybrid bonding (TSMC's **COUPE** uses SoIC-X bonding of EIC onto PIC, see [[soic]]), then placed on the substrate or interposer.

### Products and timeline
- **Broadcom** Bailly (TH5-based, 51.2T) and Davisson (TH6, 102.4T) CPO switches.
- **Nvidia** Quantum-X Photonics (InfiniBand, shipping from late 2025) and Spectrum-X Photonics (Ethernet, 2026), with TSMC COUPE engines.
- Hyperscaler pilots (Meta, Microsoft) and optical I/O chiplets from Ayar Labs, Lightmatter, Celestial AI.

### Challenges
Thermal: the optical engine needs <85 °C while the ASIC runs hot. Serviceability (a failed laser cannot be swapped without replacing a module), test (optical wafer probe, known-good PIC), standards and cost. See [[network]] and [[scaleup]] for how the fabric uses it.`,
deep:`### Link energy and reach
Energy per bit: $E_b = P_{\\text{TX}} + P_{\\text{RX}} + P_{\\text{laser}}$ divided by data rate. For a pluggable: DSP + driver + TIA + laser ~15 pJ/bit. CPO removes the long electrical path, so DSP can be relaxed (linear or low-power retimed) and drive power scales with trace capacitance: $P\\propto C V^2 f$, so a 50 mm trace replaced by a 1–2 mm connection reduces drive energy by 10–25×.

### Photonic device physics
Micro-ring modulators (MRM, used in COUPE) have resonance
$$\\lambda_{\\text{res}} = \\frac{n_{\\text{eff}}\\,L}{m}$$
with ring circumference $L$ and mode order $m$. Thermo-optic shift $dn/dT\\approx 1.8\\times10^{-4}$/K in Si moves resonance ~0.08 nm/K, so rings need integrated heaters and wavelength locking; a 10 °C swing across the ASIC edge is a significant problem. Mach–Zehnder modulators are more tolerant but larger and more power-hungry. Wavelength-division multiplexing (4–8 λ per fibre) multiplies bandwidth per fibre, further motivated by the shoreline limit.

### Packaging implications
Shoreline density: electrical SerDes at 224 Gb/s per lane over 1 mm ~ several Tb/s per mm at best, while optical engines with WDM can reach 10+ Tb/s/mm of die edge (est.). Fibre attach must be aligned to ~1 µm; alignment tolerance of edge couplers is relaxed by spot-size converters. Thermal expansion mismatch between fibre arrays (glass), PIC and substrate causes drift.

### Frontier
- **Optical I/O for GPU-to-GPU scale-up** (replacing copper NVLink), eventually on interposer and 3D-stacked optics.
- **Integrated lasers** (quantum-dot, heterogeneous III-V) for reliability.
- **Standards:** OIF CPO, external laser (ELSFP).
- Open problems: field serviceability, ~1 million-hour reliability of optical engine, test cost, and thermal isolation.`,},
policy:{who:`Switch ASIC and system vendors: Broadcom, Nvidia, Marvell, Cisco. Silicon photonics foundries: TSMC (COUPE), GlobalFoundries (Fotonix), Tower, Intel. Optical engines: Fabrinet, Lumentum, Coherent, InnoLight, Eoptolink (plus Chinese module makers). Lasers: Lumentum, Coherent, Sumitomo.`,choke:`Laser supply (InP) and precision fibre attach. Test capacity for optical wafers.`,china:`China's optical module makers (InnoLight, Eoptolink) are leaders in pluggables, and domestic CPO/silicon photonics efforts are underway at Huawei and others. Pluggables remain the dominant volume through 2026.`,controls:`Silicon photonics and 800G+ optical modules appear in discussions of controls; the FCC's proposed restrictions on Chinese optical transceivers are a separate policy track. The Dec 2024 BIS rules did not broadly control transceivers.`}});

N({id:'cowos-capacity',parent:'cowos',ord:17,title:'CoWoS capacity as AI bottleneck',short:'TSMC CoWoS wafer starts per month gated Nvidia, AMD and ASIC shipments through 2023–26.',tags:'CoWoS capacity wafers per month Nvidia allocation bottleneck AP7 AP8 Chiayi Arizona OSAT CoWoP supply demand gap',
levels:{
simple:`Making an AI accelerator takes two big steps: manufacture the chips, then assemble them with their memory onto a shared carrier. For several years the second step, TSMC's CoWoS packaging, has been the tighter squeeze. TSMC has been building new packaging plants as fast as it can, and other companies such as ASE and Amkor are adding capacity, but demand has grown even faster. How many CoWoS "wafer starts" exist each month is a rough measure of how many top AI chips the world can make.`,
grad:`### Why packaging became the bottleneck
- CoWoS requires interposer fab, TSV process, chip-on-wafer attach, molding, thinning and test, with different tool sets from front-end wafer fab and long lead times for equipment (TCB bonders, grinders, test).
- HBM supply and ABF substrate supply must be matched to the same package volume (see [[hbm-bandwidth-math]], [[abf-film]]).
- Package size per accelerator keeps rising, so each wafer yields fewer packages.

### Capacity (estimates)
Press and analyst estimates vary. Figures cited in 2026 reporting: TSMC CoWoS capacity reaching ~120,000–140,000 wafers per month during 2026 (est.), roughly doubling from end-2025 levels, plus ~50,000–60,000 per month from OSAT partners (ASE/SPIL, Amkor), approaching ~200,000 wpm industry-wide (est.). A reported supply-demand gap near 20% in mid-2026 was expected to narrow to ~10% by year-end. Treat all as estimates; TSMC does not publish wpm.

### Allocation
Nvidia is reported to take the majority of CoWoS capacity (est. 50–60%), followed by Broadcom (Google TPU, Meta, OpenAI-related ASICs), AMD, Marvell/Alchip/GUC (AWS Trainium and others). CoWoS-L share rises with Blackwell and Rubin.

### Response
- TSMC: AP7 (Chiayi) and AP8 (Tainan) expansions; Arizona advanced packaging plans; CoWoP/CoPoS (see [[panel-level-pkg]]).
- OSATs: ASE's CoWoS-like (oS) steps and Amkor Arizona (see [[osats]], [[napmp-us]]).
- Non-TSMC options: Intel EMIB (see [[emib]]), Samsung I-Cube.`,
deep:`### Bottleneck arithmetic
Packages per month $\\approx \\dfrac{W\\cdot \\eta\\,A_{\\text{wafer}}}{A_{\\text{interposer}}}$ with $W$ interposer wafer starts per month, $\\eta$ utilization/yield, and $A_{\\text{wafer}}=70{,}686$ mm². For a ~3.3× reticle CoWoS-S interposer (~2,830 mm², but with edge loss) a 300 mm wafer yields roughly 16–20 candidates; for 5.5× reticle (~4,700 mm²) about 9–12. At 100,000 wpm and 14 interposers per wafer and 85% yield, that is ~1.2 million packages/month at best, but the number of accelerators shipped is fewer given mix and larger sizes, with per-year accelerators at several million. The size growth (each generation increasing interposer area ~1.5–2×) means capacity in wafers must grow faster than unit demand.

### Constraints beyond interposer
HBM: 8 stacks per B200, 8 per Rubin (HBM4), so HBM capacity (TSV, stacking) sets package count. Test: long test per package (see [[system-level-test]]). Substrate capacity (see [[abf-film]]) and the CoW bonder capacity (TCB, see [[tcb-bonding]]).

### Key relation
$$N_{\\text{pkg/month}}\\approx W\\,Y\\,\\frac{A_{\\text{wafer}}\\,\\eta_{\\text{util}}}{A_{\\text{interposer}}}$$ shows why growing interposer area per generation consumes wafer starts faster than unit demand grows.

### Frontier
- Shifting the CoWoS-S → CoWoS-L mix means more wafers go to organic RDL lines instead of TSV lines, raising capacity per dollar.
- **Capacity as a policy lever:** CoWoS allocation is a commercial and geopolitical decision (e.g. US-based packaging of TSMC dies to meet onshoring policies).
- Open problems: forecasting demand and risk of overbuild in 2027–28 if AI capex slows.`,},
policy:{who:`TSMC (the large majority of AI 2.5D, CoWoS-S/R/L), with ASE/SPIL, Amkor and others taking overflow (oS steps) and Intel offering EMIB. Customers: Nvidia (largest), Broadcom, AMD, Marvell, Alchip, GUC, AWS, Google.`,choke:`CoWoS (particularly CoWoS-L) is the principal volume path for leading AI accelerators; alternatives exist but have limited proven volume at this size.`,china:`Chinese AI chip designers (Huawei and others) cannot legitimately access TSMC CoWoS since 2024-25 restrictions. Reports of Huawei chips with TSMC dies and CoWoS-S packaging (via Sophgo and others) triggered enforcement actions. Domestic alternatives are JCET XDFOI and SMIC/Huawei lines of limited capacity (est.).`,controls:`Jan 2025 BIS foundry due-diligence rule created presumptions and approved-OSAT routes for advanced logic (16/14 nm and below) going to certain customers. Chips above the 3A090 thresholds require licenses for export. Rules may have been revised since.`}});

N({id:'tsv',parent:'hybrid',ord:10,title:'Through-silicon vias (TSV)',short:'Copper-filled vertical holes through thinned silicon: the elevators of every 3D stack.',tags:'TSV through silicon via Bosch etch liner barrier seed Cu fill via-middle via-last keep-out zone pumping capacitance',
levels:{
simple:`A through-silicon via is a microscopic hole drilled straight through a thinned chip and filled with copper, so that an electrical signal can pass from the front face to the back. Stack chips and line the holes up, and you have a vertical highway between them: that is how HBM memory stacks and silicon interposers are wired. The challenge is that the holes are ten times deeper than wide, copper expands more than silicon when heated, and each via takes up space that transistors could have used.`,
grad:`### Types
| Type | When made | Use |
|---|---|---|
| Via-first | Before transistors | Rare |
| Via-middle | After FEOL, before BEOL | HBM DRAM, logic 3D stacks |
| Via-last (backside) | After BEOL, from the back | Image sensors, interposers |

### Process
1. **Deep etch** (Bosch DRIE, see [[plasma-dicing]] for the process): ~5–10 µm diameter, 50–100 µm deep (aspect ratio 5:1–10:1; 20:1 in development).
2. **Liner:** SiO2 by SA-CVD, ~0.1–0.5 µm, for isolation.
3. **Barrier/seed:** Ta/TaN + Cu PVD (or ALD for high AR).
4. **Cu fill:** bottom-up electroplating with accelerator/suppressor chemistry (superfilling), then anneal.
5. **CMP** overburden (see [[cmp]]), then **reveal** from the backside after thinning (see [[wafer-thinning]]).

### Electrical and mechanical numbers
- Resistance ~20–50 mΩ per via, capacitance ~20–50 fF (silicon interposer) or smaller for HBM TSV with thinner dies. 
- **Keep-out zone** (KOZ): stress from Cu (CTE 17 ppm/K vs Si 2.6) shifts transistor mobility within ~ few µm, so no devices nearby. This costs ~5–10% die area in DRAM.
- **Cu pumping:** during anneal, Cu extrudes from the via, which can crack BEOL layers; control via anneal, grain structure, and thickness.

### Roles
HBM stacks (~thousands of signal and power TSVs per die), silicon interposers in CoWoS-S (see [[cowos-s]]), 3D logic stacking and CMOS image sensors. Backside power delivery uses nanoTSVs of much smaller size (see [[bspdn]]).`,
deep:`### Electrical model
Coaxial approximation for a via of radius $a$, liner thickness $t_{ox}$, and height $h$:
$$C_{ox}=\\frac{2\\pi\\epsilon_0\\epsilon_{ox}\\,h}{\\ln\\!\\big(1+t_{ox}/a\\big)},\\qquad R=\\frac{\\rho\\,h}{\\pi a^2}$$
For $a=2.5$ µm, $t_{ox}=0.2$ µm, $h=50$ µm: $C_{ox}\\approx 2\\pi\\times 8.85\\times10^{-12}\\times 3.9\\times 50\\times10^{-6}/\\ln(1.08)\\approx 140$ fF in series with the depletion capacitance in silicon (MOS-like), which lowers the total to ~tens of fF. $R\\approx 1.8\\times10^{-8}\\times 5\\times10^{-5}/(1.96\\times10^{-11})\\approx 46$ mΩ.

### Thermomechanical stress
Cu fill cooled from the anneal temperature $T_a\\approx 250$–$400$ °C builds a biaxial stress in Si near the via. Order of magnitude:
$$\\sigma \\approx \\frac{E_{\\text{Cu}}\\,\\Delta\\alpha\\,\\Delta T}{1-\\nu}$$ capped by Cu yield (hundreds of MPa). With Cu grain growth under anneal producing extrusion of hundreds of nm. Piezoresistive coefficients of Si turn this stress into a ±several-% shift in carrier mobility within ~2–5 µm of the via, defining the KOZ.

### Reliability
Liner defects lead to Cu diffusion into Si (lifetime killer), void formation in high-aspect fills, and thermal cycling fatigue at the via-to-RDL interface. TSV EM is rarely limiting (vias are thick), but via-microbump joint can be.

### Frontier
- **High-aspect-ratio (20:1+) TSVs** for thicker interposers or via-last in thick wafers.
- **Backside nano-TSV (~200 nm) and buried power rails** in BSPDN.
- **Glass TGVs** (see [[glass-core]]) as TSV alternatives.
- **Hybrid bonding** reduces TSV count per signal by direct stacking, but power and clock still need TSVs.
- Open problems: Cu pumping control without costly anneal, void-free fill at >15:1, and stress-aware design tools.`,},
policy:{who:`TSV process equipment: Lam Research (etch/plating), Applied Materials (PVD/CVD), TEL (etch, deposition), SPTS/KLA (DRIE), Ebara/Ebara-like and Lam/Novellus (plating), Disco/EVG (thinning/bond). Users: SK hynix, Samsung, Micron (HBM), TSMC (CoWoS interposers), Sony, Intel.`,choke:`TSV capacity (deep etch, plating) at HBM makers is part of the HBM supply constraint.`,china:`YMTC, CXMT, JCET and others have TSV lines. CXMT's HBM effort depends on TSV and stacking yields (see [[hbm-tcncf-mrmuf]]).`,controls:`Dec 2024 US rules added controls on advanced DRAM-related tools and HBM; deep silicon etch and TSV plating tools are covered in some ECCN entries. Check the current Federal Register text.`}});

N({id:'soic',parent:'hybrid',ord:11,title:'TSMC SoIC',short:'TSMC\'s hybrid-bond 3D stacking platform: logic on logic, or cache on logic, with no solder at all.',tags:'SoIC SoIC-X SoIC-P TSMC 3D V-Cache hybrid bonding bumpless chip on wafer AMD MI300 pitch 9 µm',
levels:{
simple:`System on Integrated Chips, SoIC, is TSMC's way of stacking one chip directly on another, face to face, like two tiles glued by a perfectly smooth surface. There is no solder in between: copper pads on each chip fuse directly and the surrounding glass surfaces bond together. The connections are so tiny and dense that data passes between the chips almost as if it were on a single die. AMD uses it to put a big cache chip on top of its processors and to build the MI300 AI accelerators.`,
grad:`### Variants
- **SoIC-X:** bumpless hybrid bonding, pad pitch ~9 µm in current products, scaling toward ~6 µm and ~4.5 µm (TSMC roadmap, company-stated).
- **SoIC-P:** microbump-based (~25 µm pitch) lower-cost variant.
- Bonding modes: chip-on-wafer (die-to-wafer, D2W) and wafer-on-wafer (W2W, see [[w2w-vs-d2w]]).

### Products
- **AMD** Ryzen X3D (3D V-Cache, 64 MB SRAM die on CCD, since 2022), EPYC X, and **MI300** (CDNA3 compute dies on I/O dies, 3D, then on CoWoS-S).
- Apple, Nvidia, Broadcom, Intel (as TSMC customer) have announced or reported SoIC use in coming generations (est.).
- **TSMC COUPE:** photonic engine EIC-on-PIC bonding via SoIC-X (see [[cpo]]).

### What it buys
| Metric | Microbump (40 µm) | SoIC-X at 9 µm |
|---|---|---|
| Interconnect density | ~625/mm² | ~12,300/mm² |
| Energy per bit | ~0.5–1 pJ | <0.1 pJ (est.) |
| Bond-layer thermal path | underfill gap | Cu/oxide, better |
| Stack thickness | thicker | thinner |

### Integration flow
Known-good dies from a thinned logic wafer are aligned to a base wafer or die, bonded, annealed (~200–300 °C), then gap-filled with oxide and planarized, and optionally continued with TSV reveal and further layers. The stack sits in a CoWoS or InFO package (see [[cowos-s]]).`,
deep:`### Density and energy
Number of connections per mm² for pitch $p$: $\\rho=1/p^2$. At $p=9$ µm: 12,346/mm². Dynamic energy per bit on a short bond: $E=\\tfrac{1}{2}C V^2$ with $C\\approx$ few fF (pad + wire): for $C=3$ fF, $V=0.75$ V gives ~0.84 fJ/bit. With driver and clocking overhead the total is of order 0.05 pJ/bit in practice, roughly 10× below microbump links.

### Thermal behaviour
A stacked die on a hot logic die adds series thermal resistance: $\\theta\\approx t_{Si}/(k_{Si}A)$ with silicon conductivity falling at high temperature (~100 W/mK at 100 °C). A 50 µm top die over 80 mm² adds only ~0.006 K/W, but the hot spot of the lower die is covered by an insulating oxide/pad layer with ~1–2 W/mK, so cache-on-logic stacks moved cache on top (cool) and cores below, with structural silicon fill around. Heat flux from the lower die must pass up through the bond interface (see [[pkg-thermal-network]]).

### Alignment and yield
Pad overlay must be < ~1/4 pitch, so 9 µm needs ±1 µm (D2W accuracy), with sub-µm needed at 3–4 µm pitch. Contamination (see [[hybrid-pitch-scaling]]) and Cu recess (see [[hybrid-cu-physics]]) control yield.

### Key relations
$$\\rho=\\frac{1}{p^2},\\qquad E_b\\approx\\tfrac12 C\\,V^2$$ pad density rises as $1/p^2$ while energy per bit tracks the (femtofarad-scale) bond capacitance.

### Frontier
- **SoIC with backside power and 3D logic-on-logic** at A16/A14.
- **Multi-tier (3+) stacks and HBM on logic** (3D HBM-on-GPU is proposed).
- **Open problems:** repair of bond defects (no rework), thermal limits, and test access.`,},
policy:{who:`TSMC is the volume leader for D2W/W2W logic hybrid bonding (SoIC). Intel Foundry (Foveros Direct), Samsung (X-Cube), and Sony/Samsung (image sensors) are others. Equipment: BESI (with Applied Materials), EVG, SUSS, TEL, Shibaura, ASMPT.`,choke:`TSMC capacity and BESI D2W bonders. Intellectual property from Adeia (formerly Xperi/Ziptronix, DBI licensing) covers much hybrid bonding.`,china:`China-based HBM and 3D efforts (YMTC Xtacking W2W, JCET, Huawei R&D) cannot access TSMC SoIC for restricted designs. Domestic hybrid bonders (e.g. Wuhan, Shanghai start-ups) are under development (est.).`,controls:`US controls on advanced logic (3A090) and on certain 3D integration/advanced packaging tools; Dec 2024 rules include some hybrid-bonding-related tooling. ECCN scope has shifted over time.`}});

N({id:'foveros',parent:'hybrid',ord:12,title:'Intel Foveros',short:'Intel\'s 3D stacking family: from microbump logic-on-base-tile to Foveros Direct hybrid bonding.',tags:'Foveros Foveros Direct Lakefield Meteor Lake Clearwater Forest base tile Intel 18A 3D stacking hybrid bonding 9 µm',
levels:{
simple:`Intel's version of stacking: instead of laying chips side by side, put the compute chip on top of a "base tile", a chip that holds the connections, cache and input/output circuits, like a house on a foundation. First-generation Foveros joined tiles with tiny solder bumps (used in Lakefield and Meteor Lake laptop chips). The newer Foveros Direct skips solder and bonds copper to copper, as in Intel's Clearwater Forest server processors.`,
grad:`### Generations
| Variant | Link | Pitch | Products |
|---|---|---|---|
| Foveros (microbump) | face-to-face µbump | ~50 µm (Lakefield), ~36 µm (Meteor Lake) | Lakefield (2020), Meteor Lake (2023) |
| Foveros-S/R/B | Variants with Si interposer, RDL or bridge base | 25–36 µm | Roadmap |
| **Foveros Direct** | Cu-Cu hybrid bond | ≤ ~9 µm, sub-5 µm roadmap | Clearwater Forest (Xeon 6+, Intel 18A compute tiles on Intel 3 base tiles) |

### Structure
- **Base tile** (e.g. Intel 3 or 22FFL) with SRAM, fabric, I/O, power delivery; **compute tiles** (Intel 18A, or TSMC N3/N5 for GPU and SoC tiles) bonded on top. Mixed-foundry tiles are normal.
- Placed on organic substrate with **EMIB** bridges for lateral links (Co-EMIB, see [[emib]]).

### Why Intel built it
Disaggregation: use the best node per function, and reuse base tiles. For Intel Foundry, packaging is a service line, including EMIB and Foveros for external customers (e.g. offered alongside TSMC-fabbed dies).

### Challenges
- Thermal coupling of stacked tiles.
- Test and known-good-die strategy for tiles (see [[known-good-die]]).
- Power delivery to the top die through base tile TSVs (see [[tsv]]).
- Yield learning on Foveros Direct, which Intel reported as ramping in 2025–26.`,
deep:`### Power delivery through the base tile
All power for the top tiles passes through the base tile's TSVs and hybrid bonds. With a total current $I$ and per-via current limit $I_v$ (limited by EM and resistance), the number of power TSVs $N\\ge I/I_v$. For a 300 A top die with 50 mA per via, $N=6{,}000$ power plus equal ground vias, requiring a pitch which sets the TSV area overhead. The IR drop budget $\\Delta V = I\\,R_{\\text{eff}} = I\\,R_v/N_p$ drives dense TSV arrays under the top die.

### Thermal
The top die is on the heat path to the lid only if the base is below, or else the heat of the compute tile flows into the base tile (heat sink on top; base die is heated from above and has poor conduction to the board). Intel places compute on top (closer to cooler), with the base die below. Low-k oxide-gap fills and metal dummy structures aid vertical conduction. With total power $P$ and 3D thermal resistance, junction rise is $\\Delta T = P\\,\\theta_{\\text{stack}}$ (see [[pkg-thermal-network]]).

### Compared with SoIC
Foveros Direct and SoIC-X use similar principles (see [[soic]], [[hybrid-cu-physics]]); differences lie in tool vendors, dielectric (Intel uses SiO2/SiCN), anneal budgets and planarity control. IP and licensing: Adeia holds DBI patents licensed to several vendors.

### IR-drop budget
$$\\Delta V=\\frac{I\\,R_v}{N_p}\\le \\Delta V_{\\max}$$ for $N_p$ parallel power vias of resistance $R_v$ each, which sets the minimum TSV count under the top tile.

### Frontier
- Foveros Direct 3D with 18A + backside power: bond layer on the front side with power from the back (see [[bspdn]]).
- Moving to <5 µm pitch.
- Open problems: managing bond stress on thin low-k, repair, and cost/yield of 3D-stacked 18A tiles.`,}});

N({id:'hybrid-cu-physics',parent:'hybrid',ord:13,title:'Cu–Cu hybrid bonding physics',short:'Copper pads recessed by nanometres expand on annealing, meet, and diffuse into a single metal joint.',tags:'hybrid bonding copper diffusion recess dishing anneal CTE grain growth nanotwinned Cu (111) surface diffusion contact',
levels:{
simple:`In hybrid bonding, two chips are pressed face to face. Each face has a smooth glass surface studded with copper pads sitting a few atoms-thickness below the glass. First the glass surfaces stick together, like two very clean glass plates. Then the pair is baked. Copper expands more than glass, so the pads rise up, touch, and atoms diffuse across the boundary, welding them into one continuous piece of metal. The trick is making the recess just right: too deep, no contact; too shallow, the pads crush or the glass doesn't bond.`,
grad:`### Sequence
1. **CMP:** planarize the oxide/dielectric and Cu pads, with Cu **recess (dishing)** of ~2–10 nm below the dielectric. Roughness of the dielectric <0.5 nm RMS.
2. **Surface activation:** plasma (N2/O2/Ar) activation and rinse, producing hydrophilic OH-terminated dielectric (see [[hybrid-dielectric]]).
3. **Alignment and contact at room temperature:** dielectrics bond spontaneously (weak, ~0.1–0.3 J/m²).
4. **Anneal:** ~150–300 °C for minutes to hours. Dielectric bonds strengthen (water leaves, covalent Si–O–Si forms), Cu pads expand to close the recess, press into each other and **interdiffuse**.

### Why anneal closes the gap
Cu (CTE ~17 ppm/K) expands far more than oxide (~0.5 ppm/K) so a pad of height $t$ gains $\\Delta h=(\\alpha_{Cu}-\\alpha_{ox})\\,t\\,\\Delta T$ relative to the dielectric. For $t=1$ µm, $\\Delta T=250$ K: ~4 nm. So the design recess must be less than ~4 nm, with pad-to-pad variation controlled to ~1 nm. Pads mating with a 3 nm gap need strong expansion; unaccounted CMP variation makes open joints.

### Bond formation
- Surface diffusion on Cu(111) is fast, so (111)-textured or **nanotwinned Cu** bonds at 150–200 °C.
- Grain growth across the interface removes the original boundary and gives low resistance.
- Native oxide (Cu2O) and organic contamination must be removed or suppressed; storage windows and Cu cleaning chemistry matter.

### Failure modes
Voids from particles, pad opens from excess recess, Cu protrusion or bond-line cracks from over-expansion, misalignment shorts, and moisture-driven corrosion.`,
deep:`### Contact mechanics
When pads with recess $d$ expand by $\\Delta h$, the net gap $g=d-\\Delta h$ becomes negative (interference) and elastic–plastic contact pressure builds. The compressive stress in the pad is bounded by Cu yield and by constraint of the surrounding oxide, giving contact pressures of tens to hundreds of MPa. Diffusion bonding rate follows

$$\\frac{dA}{dt}\\propto D_s\\,\\exp\\!\\Big(-\\frac{Q}{k_BT}\\Big)\\,\\Delta\\mu$$

with surface diffusion activation energy $Q\\approx 0.5$–$0.8$ eV on Cu(111), versus ~1.0 eV for (100)-oriented or grain-boundary-limited paths. Hence a (111) texture can lower the anneal by 50–100 °C. Interfacial grain boundary migration needs an energy driving force from stored strain and grain-size gradient.

### Cu in dielectric: barrier
Pad sidewalls have a Ta/TaN barrier or none, since diffusion of Cu into SiO2 under bias is a reliability risk (TDDB). SiCN layers act as diffusion barrier and as bond dielectric (see [[hybrid-dielectric]]). Misaligned pads contact dielectric, with Cu extrusion under bias being a lifetime issue at small pitch.

### Measures
Cu recess is measured by AFM or optical profilometry on wafer to ~0.5 nm accuracy. Bond interface voiding by scanning acoustic microscopy; Cu interface by TEM.

### Frontier
- **Low-temperature (<200 °C) Cu bonding** using nanotwinned Cu, Cu-Cu with passivation (Au, Ag, Pd, Ni cap) or surface-activated bonding (SAB) in vacuum.
- **Metal–dielectric hybrids using alternative metals (Co, Ni) or solderless.**
- **Hybrid bonding with polymer dielectrics** for heterogeneous stacks, and with thin-film bonding for panels.
- Open problems: sub-nm recess control across 300 mm, and bond-interface reliability at <3 µm pitch with TDDB and EM under realistic bias.`,}});

N({id:'hybrid-dielectric',parent:'hybrid',ord:14,title:'Dielectric bonding: SiO2, SiCN and plasma activation',short:'The surrounding glass layer does most of the mechanical bonding: a chemistry problem as much as a copper one.',tags:'oxide bonding SiO2 SiCN plasma activation Si-O-Si silanol bond energy water outgassing hydrophilic fusion bonding',
levels:{
simple:`In hybrid bonding the copper pads are tiny dots in a sea of glass, and it is the glass that holds the two chips together. Clean glass surfaces are coated with water-attracting molecules; when two such surfaces touch, they cling like wet glass slides. Heating drives out the water and turns the weak attraction into strong chemical bonds, atom to atom. The trouble is that the water has to escape somewhere, and any dust particle or roughness can leave a bubble that kills the connections there.`,
grad:`### Mechanism
1. Activate (O2/N2 plasma, or wet chemistry): surface Si–OH (silanol) groups, wetted by monolayer water.
2. Contact: hydrogen bonds between Si–OH groups; bond energy ~0.1–0.2 J/m² at room temperature.
3. Anneal (~100–300 °C): condensation reaction, $\\text{Si–OH + HO–Si}\\rightarrow\\text{Si–O–Si + H}_2\\text{O}$. Bond energy rises to >1–2 J/m², approaching bulk fracture toughness.
4. Water/hydrogen must diffuse away through the oxide or out through the edge. Thick, dense oxides trap it as bubbles.

### Materials
- **SiO2 (TEOS/PECVD):** standard, hydrophilic.
- **SiCN / SiCO:** stronger bonds at lower anneal temperature, better Cu diffusion barrier and lower moisture permeability; used in advanced D2W and W2W flows.
- **Polymer hybrids** (PBO, polyimide, BCB) for lower-temperature, lower-cost bonding, with higher CTE and outgassing.

### Requirements
| Parameter | Target |
|---|---|
| Surface roughness | <0.5 nm RMS |
| Dielectric planarity | Few nm across die, Cu recess controlled |
| Particles | <0.1 µm; Class 1 or better cleanrooms and dedicated bond cleanrooms |
| Plasma damage | Minimal (avoid charging and Cu oxide growth) |
| Hold time between activation and bonding | Minutes to hours |

### Edge and moisture
Wafer edges are rolled off, so pre-bond edge trim is needed, and sealing the edge of bonded stacks matters for moisture reliability (HAST).`,
deep:`### Particle-induced voids
A particle of height $h$ between two plates of thickness $t$ and plane-strain modulus $E'$ creates a debonded area of radius $R$ set by the balance of elastic bending energy against the surface (bonding) energy $\\gamma$:

$$R^4 \\sim \\frac{3\\,E'\\,t^3\\,h^2}{16\\,\\gamma}$$ (to order unity, Tong–Gösele plate model).

For two 775 µm wafers with $E'\\approx 180$ GPa, $\\gamma=0.1$ J/m² (room temperature), and $h=1$ µm: $R^4\\approx 3\\times1.8\\times10^{11}\\times(7.75\\times10^{-4})^3\\times 10^{-12}/(16\\times0.1)\\approx 1.6\\times10^{-10}$ m⁴, so $R\\approx 3.5$ mm. Thin wafers (thickness $t$ smaller) give much smaller voids since $R\\propto t^{3/4}$: at 50 µm, void radius shrinks by $(775/50)^{3/4}\\approx 7.7$×. This is why die-to-wafer bonding of thinned dies tolerates particles better, while W2W requires very clean thick wafers. A void radius much bigger than pad pitch kills many pads.

### Outgassing and annealing
Water released obeys a diffusion limit; for oxide thickness $\\ell$ the escape time scales as $\\ell^2/D_{H_2O}$. Using SiCN (low H2O diffusion) can trap water, so porous or thinner layers and vent paths are designed.

### Frontier
- **Low-temperature bonding (<200 °C)** with advanced plasma and SiCN; compatibility with DRAM thermal budgets (~<400 °C BEOL, <250 °C after capacitor).
- **Edge-bevel engineering** to reduce edge voids.
- **Bonding of dissimilar materials** (Si to glass or SiC) with hydrophilic oxide layers.
- Open problems: in-line metrology of bond energy and voids at wafer scale, and long-term moisture reliability of bonded interfaces.`,}});

N({id:'hybrid-pitch-scaling',parent:'hybrid',ord:15,title:'Hybrid bond pitch scaling',short:'From 9 µm today toward 1 µm: bond density grows as 1/p², but overlay and particles set the limits.',tags:'hybrid bond pitch scaling overlay alignment D2W accuracy particles interconnect density BESI Applied imec sub-micron',
levels:{
simple:`The smaller the spacing between copper bond pads, the more connections fit between two stacked chips, and the count rises with the square of the shrink: halve the spacing and you get four times as many links. Today's stacks use pads about 9 microns apart. Researchers have shown spacings under one micron. But as pads shrink, the two chips have to be lined up ever more precisely and kept free of even microscopic dust, so progress is limited by machines and cleanliness more than by chemistry.`,
grad:`### Density
Pad count per area $\\propto 1/p^2$.

| Pitch | Pads/mm² | Status |
|---|---|---|
| 40 µm (microbump) | ~625 | Production |
| 9 µm | ~12,300 | Production (SoIC-X, Foveros Direct, V-Cache) |
| 6 µm | ~27,800 | Roadmap (2025–27) |
| 3–4.5 µm | ~50,000–110,000 | Roadmap |
| 1 µm | ~1,000,000 | Research, W2W demos; sub-µm shown by imec |

### What limits scaling
- **Overlay/alignment:** misalignment must be <~25–30% of the pitch (pad size ~ half pitch). W2W achieves ~100–200 nm; D2W placement accuracy ±0.2–0.5 µm (3σ) today, so ~1–2 µm pitch is the D2W floor without new hardware.
- **Particles:** void size from a particle (see [[hybrid-dielectric]]). D2W needs singulated dies with clean edges (see [[stealth-dicing]], [[plasma-dicing]]).
- **Cu recess and dishing uniformity** (see [[hybrid-cu-physics]]).
- **Thermal and mechanical distortion** of thin dies and wafers during bonding and anneal (run-out; wafer W2W correction by nm-level distortion modelling).
- **Throughput:** D2W is serial; W2W batch.
- **Electromigration and TDDB** at tight dielectric spacing (Cu-to-Cu distance <1 µm).

### Why finer pitch matters
Lower capacitance and energy, more bandwidth per mm², and the ability to treat the stack as a "3D SoC" with partitioning at block level (not just memory-on-logic). It also reduces the need for TSVs for signals.`,
deep:`### Overlay budget
Total pad overlay error $\\varepsilon=\\sqrt{\\varepsilon_{\\text{align}}^2+\\varepsilon_{\\text{run-out}}^2+\\varepsilon_{\\text{thermal}}^2+\\varepsilon_{\\text{CMP shift}}^2}$ must satisfy $3\\varepsilon < (p-d)/2$ for pad diameter $d$ to avoid shorts and keep overlap (contact area) above a threshold. With $d=p/2$, $3\\varepsilon<p/4$, i.e. $\\varepsilon < p/12$. At $p=9$ µm, $\\varepsilon<0.75$ µm; at $p=1$ µm, $\\varepsilon<80$ nm (3σ ~ 250 nm). D2W bonders with ±200 nm (3σ) cover $p\\gtrsim 3$ µm; W2W bonders (EVG, TEL, SUSS) already approach 50–100 nm alignment.

### Thermal run-out
Anneal expansion mismatch between two dies of different CTE, or even equal-CTE dies at different temperatures: $\\delta=\\alpha L\\,\\Delta T_{\\text{mismatch}}$; for 20 mm dies at $\\alpha=2.6$ ppm/K and a 5 K mismatch gives 0.26 µm, which is comparable to the 3 µm pitch budget. Hence thermal control of bond heads and symmetric anneal profiles.

### Reliability at fine pitch
Dielectric spacing between adjacent pads $s=p-d$ shrinks with pitch; leakage and TDDB follow $E=V/s$. Bias V=0.8 V across 0.5 µm gives 16 kV/cm, low, but misaligned Cu to adjacent dielectric increases Cu drift risk. Electromigration in a Cu–Cu bond stays low (Cu-Cu limit >10⁶ A/cm²) compared with solder joints (see [[bump-electromigration]]).

### Overlay rule of thumb
$$3\\varepsilon<\\frac{p-d}{2}\\ \\Rightarrow\\ \\varepsilon<\\frac{p}{12}\\quad (d=p/2)$$ so overlay must tighten linearly with pitch.

### Frontier
- **Self-alignment in hybrid bonding** with capillary water droplets (sub-µm self-alignment demonstrated in research).
- **Sub-micron W2W (0.4–0.7 µm pitch) demonstrations** (imec, reported) toward CFET/3D logic partitioning.
- **Open problems:** D2W accuracy below 200 nm at productive throughput, particle control in die handling, test/repair for >10⁶ links.`,},
policy:{who:`D2W hybrid bonders: BESI (leading supplier, with Applied Materials holding a ~9% stake and joint development as of 2025), ASMPT, Hanmi, Shibaura, EVG (W2W/D2W), SUSS, TEL, Canon. IP: Adeia.`,choke:`BESI dominates production D2W hybrid bonders for logic and HBM pilot lines (est. majority share). Qualification cycles are long and the installed base small, so lead times are 6–12+ months.`,china:`Chinese firms (e.g. Hwatsing and Shanghai/Shenzhen start-ups, and Wuhan Hongxin) have announced W2W and D2W hybrid bonder development; production-grade accuracy at <5 µm pitch is unverified (est.).`,controls:`Hybrid bonders appear in Dutch (BESI is Dutch) and US export-control discussions; check the national implementing rules for any license needs. As of 2026, treat classification as case-by-case.`}});

N({id:'w2w-vs-d2w',parent:'hybrid',ord:16,title:'Wafer-to-wafer vs die-to-wafer bonding',short:'Bonding whole wafers is fast and precise but needs matched dies; bonding single dies allows mix-and-match at a cost.',tags:'W2W D2W wafer-to-wafer die-to-wafer collective bonding throughput yield Xtacking image sensor EVG BESI',
levels:{
simple:`There are two ways to join chips by hybrid bonding. Wafer-to-wafer presses two whole wafers together at once, so thousands of chips are bonded in one go, quickly and with very precise alignment, but the chips on both wafers must be the same size and every bad chip gets glued to a good one. Die-to-wafer picks only good chips, places them one at a time on a wafer, and allows chips of different sizes and kinds, but it is slower and costlier per chip.`,
grad:`### Comparison
| Aspect | W2W | D2W |
|---|---|---|
| Alignment | ~50–200 nm (best) | ~200–500 nm (3σ) |
| Throughput | A whole wafer per bond (minutes) | Serial, ~1,000–2,000 dies/hr class (est.) |
| Die matching | Same size and pitch | Any size; heterogeneous |
| Yield | Product of both wafers' yields (random matching; bad die on good) | KGD on KGD (see [[known-good-die]]) |
| Particles | Voids on full-wafer scale | Local, thin-die more tolerant |
| Cost | Low per chip when yield is high | Higher per chip, better when yields are low or die sizes differ |

### W2W users
- **CMOS image sensors** (Sony since 2016, then Samsung, OmniVision): pixel wafer bonded to logic wafer.
- **3D NAND:** YMTC Xtacking (CMOS wafer + array wafer), Kioxia/SanDisk CBA, and Samsung/SK hynix moving to CMOS-bonded-array in newer generations.
- DRAM cache/logic stacks in research. Matching yield is high for mature, small dies with very high yield.

### D2W users
- **Logic/cache stacking** (AMD 3D V-Cache, MI300, Intel Foveros Direct, see [[soic]], [[foveros]]), where dies differ in size and node.
- HBM roadmap (HBM4E/HBM5) with hybrid-bonded DRAM stacks.

### Hybrid approach
**Collective D2W:** place many dies on a carrier, bond them to the wafer in one step (collective die-to-wafer), which combines a high throughput with KGD. Equipment from EVG, TEL, Applied/BESI and others is in development.`,
deep:`### Yield equation
For W2W, with random matching and die yields $y_1$, $y_2$ the good-stack fraction is $y_1y_2\\,y_b$ ($y_b$ bond yield) and the cost per good stack:
$$C_{W2W}=\\frac{C_1+C_2+C_b}{y_1\\,y_2\\,y_b}$$
For D2W with known-good dies, only screened-good dies are bonded, so the bond step wastes no good silicon:
$$C_{D2W}=\\frac{C_1/y_1 + C_2/y_2 + c_t + C_b^{D2W}}{y_b}$$
with test cost $c_t$ per die pair. The price is a bond cost $C_b^{D2W}$ several times to ~10× higher per die than $C_b^{W2W}$ (est.). Break-even yield: if $y_1y_2$ is high (>85–90%), W2W wins; for large AI dies with $y\\sim 60$–$80$%, D2W wins. For 3D NAND at high yield and uniform die size, W2W wins strongly.

### Wafer distortion
W2W requires nm-level wafer run-out matching; wafers bow by tens of µm and have non-uniform in-plane distortion from film stress, corrected with pre-bond metrology (distortion maps) and bonding-induced strain control, with feed-forward lithography correction (ASML/Nikon "wafer-to-wafer overlay" scanners).

### Frontier
- **Collective D2W** and **self-assembly** (capillary).
- **W2W with partial known-good wafer pairing:** binning wafers by yield maps and matching good regions.
- Open problems: dimensional matching at >1 µm throughput, D2W particle control, and high-throughput inspection.`,}});

N({id:'hbm-tcncf-mrmuf',parent:'hbm',ord:10,title:'HBM stacking: TC-NCF vs MR-MUF',short:'Two competing ways to glue 12–16 thin DRAM dies into a stack: film-and-press versus batch reflow and flow-in mould.',tags:'HBM TC-NCF MR-MUF Samsung SK hynix Micron stacking underfill NCF mass reflow molded underfill thermal gap fill',
levels:{
simple:`To build a memory stack you need to join a dozen paper-thin chips one on top of another, each connected by thousands of microscopic solder dots, and fill the tiny gaps between them. Samsung and Micron put a thin glue film on each chip and press-and-heat each one into place in turn (NCF). SK hynix tacks the chips lightly, heats the whole stack at once so all solder melts together, then flows a liquid plastic through every gap (MUF). The second route conducts heat better and was a key reason SK hynix led HBM.`,
grad:`### The two flows
| | TC-NCF | MR-MUF |
|---|---|---|
| Step | Thermocompression with pre-applied non-conductive film per die | Light tack with flux, then mass reflow of the entire stack, then molded underfill |
| Used by | Samsung, Micron (variants) | SK hynix |
| Throughput | Serial per die: each bond is 2–10 s (see [[tcb-bonding]]) | Reflow is batch; molding fills all gaps at once |
| Gap-fill | NCF film flows out under force; voids/fillet risk | Liquid epoxy mould compound flows through 10–30 µm gaps (needs fine filler) |
| Thermal | Film conductivity ~0.3–0.5 W/mK (est.) | Higher-conductivity mould filler (~1–3 W/mK, est.) plus bump-rich thermal dummies |
| Warpage | Per-die force corrects | Needs good warpage control during reflow |

### Why the thermal difference matters
Heat from the base die and the lower DRAMs must pass through every layer. With 12–16 interfaces each having Cu bumps plus gap material, the underfill dominates stack thermal resistance (see [[pkg-thermal-network]]). A material with 3–5× the conductivity can lower the hottest die temperature by several degrees, which matters since DRAM refresh rate doubles above 85 °C.

### Evolution
- All three vendors adapt: Samsung has pursued MUF-type processes and thermal dummy bumps; Micron uses NCF variants with higher conductivity; SK hynix developed advanced MR-MUF for 12-high and 16-high HBM3E/HBM4.
- Stack height limit (720–775 µm) forces thinner dies and smaller gaps, so gap fill gets harder (see [[flip-chip-underfill]]).
- Next step: hybrid bonding for HBM4E/HBM5 at 16–20 high to remove gaps (see [[hybrid-pitch-scaling]]).`,
deep:`### Thermal resistance of the stack
Heat generated in the DRAM dies flows up and out through the stack to the lid (or down into the base die and interposer). For a vertical 1D path with $n$ dies each of thickness $t_d$ and bond layers of thickness $t_g$:

$$\\theta_{\\text{stack}} = n\\Big(\\frac{t_d}{k_{Si}A}+\\frac{t_g}{k_{\\text{eff}}A}\\Big)$$

with $A\\approx 100$ mm² $=10^{-4}$ m². Silicon contributes $t_d/(k_{Si}A)=4\\times10^{-5}/(120\\times10^{-4})\\approx 3.3\\times10^{-3}$ K/W per die. A 15 µm gap of pure NCF at $k=0.5$ W/mK gives $1.5\\times10^{-5}/(0.5\\times10^{-4})=0.3$ K/W, nearly 100× the silicon term. Cu bumps in parallel (say 15% area fraction, $k=400$) lift the effective gap conductivity to roughly $0.15\\times400+0.85\\times0.5\\approx 60$ W/mK, about 0.0025 K/W, so bump count and thermal dummy bumps dominate the vertical path, and the gap fill matters mostly for lateral spreading and the bump-free regions. This is why the MUF vs NCF difference shows up as a few degrees rather than a factor of several.

### Gap fill hydrodynamics
Molded underfill must flow through gaps ($h\\sim 15$–$30$ µm) around bump arrays. Flow resistance scales as $\\mu/h^2$ (see Washburn in [[flip-chip-underfill]]), requiring filler diameter $\\lesssim h/5$ to avoid clogging. Void formation at the stack periphery raises delamination risk.

### Yield accounting
Stack yield is $y_d^n y_b^{n}$ (see [[hbm]]); each process tolerates different failure modes: TCB serial processes have high per-bond control but a full re-bond is impossible; mass reflow stacks can fail collectively if alignment drifts.

### Frontier
- **Hybrid-bonded HBM4E/HBM5** (see [[w2w-vs-d2w]]): no gap fill, ~10 K lower thermal resistance, thinner stacks; yields and costs are the unknown. Reported timeline puts first hybrid-bonded HBM no earlier than ~2027–2029 (est.).
- **Thermally conductive MUF/NCF fillers** (alumina, BN, AlN).
- **Open problems:** thermal management of 16–20-high stacks and process cost.`},
policy:{who:`SK hynix (MR-MUF), Samsung (TC-NCF, with MUF-style variants), Micron (TC-NCF variants). Materials: Namics (reported MUF supplier to SK hynix), Resonac, Nagase, Henkel, Samsung SDI (NCF). Tools: Hanmi, Hanwha Semitech, ASMPT, Semes, Shinkawa/Yamaha, BESI.`,choke:`Stack-level thermal/yield know-how plus Korean/Japanese tool and material ecosystems. Three producers worldwide.`,china:`CXMT is developing HBM and began small-scale HBM3E production in 2026 (reported, see [[hbm]]); stacking yield and TSV/bonding tools are limiting. Tongfu and others offer packaging services.`,controls:`US Dec 2024 rule controls HBM above bandwidth-density thresholds (3A090.c). Equipment for HBM stacking, TCB and HBM test is increasingly in scope of licensing for Chinese end users (check current ECCNs). South Korea and Japan are aligned with parts of the US controls.`}});

N({id:'hbm-bandwidth-math',parent:'hbm',ord:11,title:'HBM bandwidth and capacity math',short:'Bandwidth = bus width × pin rate / 8; here is how HBM3E becomes HBM4 and what that means for a GPU.',tags:'HBM3E HBM4 JESD270-4 bandwidth bus width 2048 pin rate TB/s roofline decode tokens per second shoreline capacity',
levels:{
simple:`The speed of a memory stack is simple arithmetic: how many wires carry data in parallel, times how fast each wire runs. HBM3E has 1,024 wires, each at roughly 9 billion bits a second, giving about 1.2 terabytes per second per stack. HBM4 doubles the wires to 2,048, which gives roughly twice the speed even at slightly lower per-wire rates. A GPU with eight stacks then reaches several terabytes per second, which matters because running a large language model is mostly waiting for data to arrive from memory.`,
grad:`### The formula
$$\\mathrm{BW}_{\\text{stack}}=\\frac{W\\times r}{8}$$
with width $W$ in bits and pin rate $r$ in Gb/s, giving GB/s.

| Gen | $W$ | $r$ (Gb/s) | Per stack | Notes |
|---|---|---|---|---|
| HBM3 | 1,024 | 6.4 | 819 GB/s | |
| HBM3E | 1,024 | 9.2–9.8 | 1.18–1.25 TB/s | 12-hi 36 GB |
| HBM4 (JEDEC JESD270-4) | 2,048 | 6.4–8 spec; vendors 10–11 | 1.6–2.05 TB/s spec; ~2.5–2.8 TB/s shipping targets | Up to 16-hi, 24 or 32 Gb dies, 64 GB per stack |

HBM4 uses 32 channels (vs 16) with 2 pseudo-channels each.

### GPU examples (approximate)
- 8 × HBM3E at ~9.6 Gb/s → ~9.8 TB/s peak (B200-class parts report ~8 TB/s at lower pin rates).
- 8 × HBM4 at ~2.75 TB/s → ~22 TB/s (Nvidia has quoted ~22 TB/s for Rubin, est.).

### Why bandwidth sets LLM speed
In decoding at batch size 1, each token needs all active weights streamed from memory. Tokens per second $\\le \\mathrm{BW}/(\\text{bytes of weights})$. For a 70B model in FP8 (70 GB) on 8 TB/s: ~114 tokens/s upper bound, regardless of FLOPs. Batching raises arithmetic intensity until compute-bound.

### Shoreline
A stack's footprint is ~11 mm wide so with 1.2 TB/s over 11 mm that is ~110 GB/s per mm of die edge; HBM4's width doubles the wires per edge or requires narrower pitch. The die edge available for HBM limits the stack count: an 800 mm² reticle-limited die has ~ 4 usable sides of ~26–33 mm, with 2 sides for HBM (see [[cowos-l]] for beyond-reticle designs).`,
deep:`### Capacity and area
Capacity per stack $=n_{\\text{die}}\\times D$ where $D$ is the die density. 16-hi × 32 Gb = 512 Gb = 64 GB. DRAM bit density at ~1b/1c node is ~0.3–0.4 Gb/mm², so a 24 Gb die is ~65–80 mm² including TSV and periphery penalty, and a 32 Gb die ~90–100 mm² (est.).

### Energy
Interface energy per bit $E_b=\\tfrac12 C_{\\text{link}}V^2\\,\\alpha + E_{\\text{static}}$. HBM3E links at ~3–4 pJ/bit total (including DRAM core access ~2 pJ). Moving a byte at 3.5 pJ/bit: 28 pJ. A GPU pulling 8 TB/s consumes $8\\times10^{12}\\times 8\\times 3.5\\times10^{-12}\\approx 224$ W in the memory system alone, a significant slice of total power; this is why memory energy per bit dominates efficiency roadmaps and why hybrid-bonded wide-and-slow interfaces are attractive.

### Roofline
Attainable throughput $P=\\min(P_{\\text{peak}},\\,I\\cdot \\mathrm{BW})$ with arithmetic intensity $I$ (FLOP/byte). The ridge point $I^*=P_{\\text{peak}}/\\mathrm{BW}$ rises each generation: e.g. 10 PFLOPS FP8 with 8 TB/s gives $I^*=1250$ FLOP/byte, far above the intensity of decode. KV-cache reads scale with context length, further pressing bandwidth and capacity.

### Core relations
$$\\mathrm{BW}_{\\text{stack}}=\\frac{W\\,r}{8},\\qquad P_{\\text{mem}}=\\mathrm{BW}\\times 8\\times E_b$$ with $E_b$ in J/bit.

### Frontier
- **HBM4E, HBM5:** per-pin rate toward 12–16 Gb/s, 20-high stacks, hybrid bonding.
- **Custom base dies** (see [[hbm-base-die]]) offloading logic and caches.
- **Memory-centric alternatives:** SRAM-heavy designs and high-bandwidth flash (reported proposals).
- Open problems: thermal limits on speed at fixed power, signal integrity at >10 Gb/s per pin (see [[d2d-signal-integrity]]), and cost per GB.`,}});

N({id:'hbm-base-die',parent:'hbm',ord:12,title:'HBM4 base die and custom HBM',short:'The logic die at the bottom of the stack becomes a foundry-made chip, opening the door to customer-specific memory.',tags:'HBM4 base die logic die TSMC N12 N5 custom HBM cHBM PHY Samsung 4nm buffer die hyperscaler',
levels:{
simple:`At the bottom of every HBM stack sits one chip that does not store anything: it talks to the GPU, runs tests and manages the DRAM layers above. Until now it was made with the memory maker's own, fairly old, process. In HBM4 that bottom chip is built in a real logic factory, so it can be faster and more capable, and buyers such as Google or Nvidia can ask for custom features on it. That also ties the memory maker to a foundry, such as TSMC, and changes who controls the supply chain.`,
grad:`### Role of the base die
- Hosts the interface PHY to the processor (2,048-bit in HBM4), with TSV entry from the DRAM stack.
- Contains channel controllers, repair logic, DFT/BIST, power distribution and sensors.
- In HBM3E it is made on a DRAM-type process; the PHY at ~9 Gb/s is the speed limiter.

### HBM4 change
- Logic-process base dies: SK hynix with TSMC (N12FFC+ for the mainstream version and N5-class for the high-end, reported); Samsung with its own 4 nm foundry; Micron initially using its in-house CMOS base die with plans for TSMC-made base dies in HBM4E (reported, est.).
- Benefits: higher pin speed, lower PHY power, and capacity for custom functions.

### Custom HBM (cHBM)
Hyperscalers and GPU vendors want logic in the base die: protocol changes, in-memory compute assists, caches, or even moving the processor's memory controller/PHY into the base die to free area on the compute die. The base die is then co-designed with the customer, effectively a chiplet.

### Consequences
| Effect | Detail |
|---|---|
| Supply chain | HBM now depends on foundry capacity and the memory maker-foundry pairing |
| Competition | Samsung's integrated foundry+memory+packaging pitch |
| Test | Base-die known-good test before stacking (see [[known-good-die]]) |
| Standard | JEDEC interface remains, but base die options diversify |`,
deep:`### PHY and power
Pin rate is limited by channel loss and jitter. Moving the PHY to a logic node cuts the transistor delay and allows equalization (CTLE, DFE) at 10+ Gb/s. Power per bit for the interface $E_b\\approx C_{\\text{ch}}V_{dd}^2/2$: with $V_{dd}$ dropping from 1.1 V toward 0.75 V (core logic voltage) energy falls by $(0.75/1.1)^2\\approx 0.46$. HBM4 specifies lower I/O voltage options (e.g. VDDQ 0.7–0.9 V reported) for this reason.

### Area and TSV
The base die area equals the stack footprint (~110–120 mm²). TSV and bump area uses a large fraction. Logic functions compete with PHY and TSV landing areas. At 2,048 bits plus ECC, command, and power, the interface bump count approaches ~5,000–7,000 per stack (est.), requiring microbump pitch ~35–50 µm to fit (see [[microbumps-cu-pillars]]).

### Thermal
The base die sits between the hot GPU and the cooler DRAMs; logic dissipation within the base die adds heat in the stack (see [[hbm-tcncf-mrmuf]], [[pkg-thermal-network]]). Custom logic must have a power budget of a few watts per stack.

### Interface energy
$$E_b\\approx\\tfrac12 C_{\\text{ch}}V_{dd}^2$$ so moving the PHY to a logic process that supports lower $V_{dd}$ cuts energy quadratically.

### Frontier
- **Logic-on-memory 3D integration**, with hybrid-bonded base die and DRAM.
- **Base-die compute (PIM) and memory-side caches** as reported by hyperscaler designs.
- **Open problems:** standardization vs customization (cHBM breaks multi-source supply), test and security of customer logic inside a memory vendor's package, and thermal limits on added logic.`,},
policy:{who:`SK hynix (with TSMC base dies), Samsung (internal 4 nm foundry), Micron. Customers: Nvidia, AMD, Broadcom/Google, AWS, Meta, Microsoft. Foundry: TSMC for most third-party base dies.`,choke:`TSMC's role as the base-die foundry adds a dependency; Samsung offers an integrated alternative.`,china:`Chinese HBM developers (CXMT with Huawei) lack access to leading logic base-die foundry capacity at TSMC, and SMIC capacity is limited (est.). Huawei's in-house HBM-class memory reportedly uses a different architecture (see [[hbm]]).`,controls:`HBM under 3A090.c (Dec 2024). Foundry due-diligence rule affects base-die manufacturing for Chinese customers. TSMC and Korean makers are restricted from shipping advanced HBM to China.`}});

N({id:'pkg-thermal-network',parent:'pkg',ord:10,title:'Package thermal resistance network',short:'Junction temperature = ambient + power × the sum of every thermal resistance between silicon and air or coolant.',tags:'thermal resistance junction temperature theta jc TIM lid cold plate heat flux hot spot Tj power density Fourier',
levels:{
simple:`Heat from a chip has to travel through a series of layers to escape: the silicon itself, a thin thermal paste or solder, a metal lid, more paste, then a cooler with flowing air or liquid. Each layer resists the flow of heat a bit, just like resistors in series resist current. Add them up, multiply by the power, and you know how much hotter the chip is than the coolant. With a 1,000 W GPU in a space the size of a stamp, even a thin layer of poor paste adds tens of degrees.`,
grad:`### The network
$$T_j = T_{\\text{coolant}} + P\\,\\big(\\theta_{\\text{die}}+\\theta_{\\text{TIM1}}+\\theta_{\\text{lid}}+\\theta_{\\text{TIM2}}+\\theta_{\\text{cold plate}}+\\theta_{\\text{conv}}\\big)$$
Each conduction layer: $\\theta = t/(kA)$. Convection: $\\theta=1/(hA)$. Spreading resistance appears when heat flows from a small source to a larger area.

### Worked example (1,000 W, die 800 mm² = $8\\times10^{-4}$ m²)
| Layer | $t$ | $k$ (W/mK) | $\\theta$ (K/W) | $\\Delta T$ at 1 kW |
|---|---|---|---|---|
| Si die (775 µm) | 0.775 mm | ~120 | ~0.008 | ~8 K |
| TIM1 indium solder | 100 µm | ~86 | ~0.0015 | ~1.5 K |
| TIM1 polymer/grease alternative | 50 µm | ~3–5 | ~0.013–0.021 | ~13–21 K |
| Cu lid (2 mm), with spreading | 2 mm | ~390 | ~0.006 (plus spreading) | ~6 K |
| TIM2 (grease/pad) | 50–100 µm | 3–8 | larger area, ~0.005–0.01 | ~5–10 K |
| Cold plate + coolant | | | ~0.01–0.02 (est.) | ~10–20 K |

Total of the order 40–70 K above coolant. With 30–45 °C coolant, $T_j\\approx 85$–$110$ °C, near the limit.

### Heat flux
A 1 kW chip on 800 mm² is 125 W/cm². Hot spots (cores, tensor units) reach 300–500+ W/cm² locally, so spreading in the die and lid matters. Chiplet and 3D designs concentrate power further and add layers (see [[soic]]).

### Package-level levers
Direct-die cooling (lidless), indium or sintered metal TIM1 (see [[tim-materials]]), thinner and higher-k dies, vapor chambers, microchannel cold plates (see [[cooling]]), and thermal-aware floorplanning. For HBM, the stack's internal resistance dominates (see [[hbm-tcncf-mrmuf]]).`,
deep:`### Transient and spreading
For a source of area $A_s$ on a slab of conductivity $k$ spreading into area $A_p$, the spreading resistance of a circular source of radius $a$ on a semi-infinite medium is $\\theta_{sp}=1/(4ka)$. For $a=16$ mm Cu: $1/(4\\times390\\times0.016)=0.04$ K/W, large relative to the 1D terms, hence vapor chambers (effective k of thousands W/mK) and thick lids.

Transient response follows a thermal RC network, with die and lid thermal capacitance $C_{th}=\\rho c_p V$. The time constant of silicon die: $\\tau\\approx t^2/\\alpha_{th}$, with $\\alpha_{th}\\approx 8.8\\times10^{-5}$ m²/s: for 0.775 mm, $\\tau\\approx 7$ ms. Workload swings (AI training iterations at 100 ms–seconds, with power steps of hundreds of W) therefore produce thermal cycling at the package scale, a fatigue driver (see [[jedec-qualification]]). Fast transients appear as die-level hotspots at µs–ms.

### Temperature-dependent effects
Leakage power rises with $T$ (roughly doubling per 10–20 °C), so a positive feedback exists: $P(T)=P_{dyn}+P_{leak}(T)$. Thermal runaway threshold when $d P/dT\\cdot\\theta\\ge 1$. Silicon conductivity falls as ~$T^{-1.3}$: 148 W/mK at 300 K, ~100 at 373 K.

### 3D stacks
For stacked dies, interface thermal resistance per bond layer (oxide, 1–2 W/mK) is of order 1–2 K·mm²/W for a few-µm oxide layer (a 2 µm layer at 1.5 W/mK gives ~1.3 K·mm²/W), i.e. ~1–2 K per layer at 100 W/cm² (1 W/mm²). With power in the bottom die and cooling from the top, junction rise adds $\\sim\\sum \\theta_i P$. Backside power and thinning change this (see [[bspdn]]).

### Junction temperature equation
$$T_j=T_{\\text{cool}}+P\\sum_i\\theta_i,\\qquad \\theta_i=\\frac{t_i}{k_iA}$$ repeated here because every design choice in this node reduces to shrinking one term of this sum.

### Frontier
- Embedded cooling in silicon (microfluidics in the lid or interposer), jet impingement, two-phase.
- Diamond or graphite spreaders, and high-k TIMs (liquid metal, sintered Ag).
- Co-design of power, floorplan and cooling: thermal-aware DVFS.
- Open problems: reliable large-area TIM1 under warpage (see [[substrate-warpage]]), and thermal models for 3D-stacked logic with 1 µm-thick bond layers.`,}});

N({id:'tim-materials',parent:'pkg',ord:11,title:'Thermal interface materials',short:'Greases, solders, liquid metals and sintered films that bridge the microscopic gaps between die, lid and heat sink.',tags:'TIM thermal interface material indium solder liquid metal gallium grease pad phase change sintered silver graphite TIM1 TIM2 pump-out',
levels:{
simple:`Two metal surfaces never touch perfectly: at the microscopic level they meet on a few peaks, and the gaps are filled with air, which carries heat poorly. Thermal interface materials fill those gaps. They range from grey paste like toothpaste, through soft pads, to sheets of indium metal that actually melt and wet both sides, and liquid metals that behave like a silvery fluid. The better the material conducts heat and the thinner it can be squeezed, the cooler the chip runs.`,
grad:`### Classes
| TIM | $k$ (W/mK) | Typical bond line | Notes |
|---|---|---|---|
| Grease / gel (filled silicone) | 2–8 | 20–60 µm | Pump-out and dry-out under thermal cycling |
| Gap pad | 3–10 | 0.3–2 mm | Used for components, HBM and VRM |
| Phase-change | 3–8 | 20–40 µm | Softens above ~50 °C |
| **Solder (indium, In-Sn)** | ~50–86 | 50–200 µm | TIM1 for high-power; needs metallized die backside (Ti/Ni/Au) and lid |
| **Liquid metal (Ga alloys)** | ~15–70 claimed | 20–50 µm | Electrically conductive; corrosion of Al; leakage risk |
| Sintered Ag / Cu | 100+ | 20–50 µm | High-temp, high cost |
| Graphite/graphene sheets | 10–50 through-plane; 500–1500 in-plane | 25–100 µm | Spreading |
| Diamond-filled | research | | |

### TIM1 vs TIM2
**TIM1** sits between die and lid (or heat spreader); **TIM2** between lid and cold plate. TIM1 sees the highest flux and highest strain (die vs lid CTE mismatch and warpage).

### Selection factors
Bulk conductivity matters less than **bond line thickness (BLT)** and **contact resistance**: $\\theta=\\mathrm{BLT}/k+2R_c$. Reliability under thermal cycling (voids, delamination), outgassing, pump-out, cost, and compatibility with assembly (lid attach, reflow). AI packages with kilowatt power increasingly use indium or metal TIM1 (see [[pkg-thermal-network]]).`,
deep:`### Contact and filler physics
Filled polymer conductivity follows the Maxwell/Bruggeman models (see [[mold-compound-emc]] for the Maxwell form), but at high fill the percolating network and filler-matrix boundary resistance (Kapitza $R_K\\sim 10^{-8}$–$10^{-9}$ m²K/W) cap performance at about 5–10 W/mK for practical greases. Filler particle size distribution defines minimum BLT: BLT$\\gtrsim 3\\,d_{\\max}$.

### Solder TIM
Indium wets the die backside metallization to form a true metallurgical bond: contact resistance ~$10^{-7}$–$10^{-6}$ m²K/W. Bulk $k\\approx 86$ W/mK. At 100 µm BLT and 800 mm²: $\\theta=10^{-4}/(86\\times8\\times10^{-4})=1.45\\times10^{-3}$ K/W. Fatigue under cycling: indium is soft (low yield strength) so it tolerates CTE mismatch but creeps; voiding during reflow and warpage-induced thin spots are failure modes.

### Liquid metal
Ga-In-Sn alloys ($k$ ~ 16–40 W/mK bulk; some vendors claim higher) have low contact resistance because they wet. Risks: gallium reacts with aluminium (embrittlement), migrates under pumping, electrical shorting. Containment designs (dams, sponge carriers) are in use in consumer devices, with limited data-centre use.

### Bond-line resistance
$$\\theta_{\\text{TIM}}=\\frac{\\mathrm{BLT}}{k\\,A}+\\frac{2R_c}{A}$$ with $R_c$ the contact resistance per interface (m²K/W).

### Frontier
- **Sintered nano-Ag TIM1** at high power with 10–30 µm BLT.
- **Vertically aligned carbon-nanotube or graphite fibre TIMs** aiming for >50 W/mK through-plane with compliance.
- **Direct-to-die liquid cooling** that removes TIM2 altogether.
- Open problems: TIM1 that survives >1,000 cycles of 100+ K swings at 1 kW with thin BLT, and lead-free, low-cost alternatives to indium.`,},
policy:{who:`Materials: Indium Corp (US), Henkel, Parker Chomerics, Shin-Etsu, Dow, Laird/DuPont, Fujipoly, Honeywell, 3M (reduced), Panasonic (graphite). Indium is mostly a by-product of zinc smelting, with China the dominant refiner (est. well over half of global supply).`,choke:`Indium: concentrated refining and small market; price spikes affect TIM1 and also solder, ITO and compound semis.`,china:`China is the largest producer of refined indium, and in Feb 2025 put licensing on some indium compounds (indium phosphide and two precursors, not indium metal) alongside bismuth, tellurium, tungsten and molybdenum items. Domestic TIM makers are scaling.`,controls:`China's Feb 2025 list covers indium phosphide and precursors but not indium metal, so TIM supply is not directly licensed; users source from Korea, Japan, Canada and Peru. Check current license status given trade-truce suspensions of other Chinese controls (Ga, Ge, Sb).`}});

N({id:'d2d-signal-integrity',parent:'pkg',ord:12,title:'Die-to-die signal integrity',short:'Short wires between chiplets are cheap to drive, but crosstalk, loss and skew still set what speed is possible.',tags:'die-to-die D2D signal integrity SI crosstalk insertion loss eye diagram skew SSN forwarded clock RC interposer NRZ UCIe BER',
levels:{
simple:`When two chiplets talk across a package, the wires between them are only a few millimetres long, so the signals are clean and the circuits that drive them can be small and frugal. But thousands of wires run side by side and tiny, so a wire can interfere with its neighbours (crosstalk), the signal slowly smears out, and all the wires must arrive at nearly the same moment. Designers lay out the wires, add shielding, and pick speeds and circuits so that the received "eye" stays open.`,
grad:`### Link types
| Link | Reach | Rate/lane | Energy | Example |
|---|---|---|---|---|
| Parallel, wide-and-slow, forwarded clock | 1–5 mm on interposer/bridge | 2–16 Gb/s (to 32+) | 0.2–0.5 pJ/bit | HBM, UCIe advanced, NV-HBI, AMD Infinity Fabric on-package |
| Serial SerDes, NRZ/PAM4 | 10–50+ mm on substrate | 32–224 Gb/s | 1–5 pJ/bit | Long-reach D2D, chiplet to SerDes tile |

### Impairments
- **Loss:** skin effect ($\\propto\\sqrt f$) and dielectric loss ($\\propto f\\tan\\delta$). On silicon interposers, thin lines add RC delay (see [[cowos-s]]).
- **Crosstalk:** near-end and far-end coupling between adjacent lines, with ground shielding rows to reduce it. Wire pitch of 1–2 µm brings high coupling capacitance.
- **Simultaneous switching noise (SSN) and PDN noise:** thousands of drivers switching together.
- **Skew and jitter:** matching within a lane group; clock forwarding cancels common-mode jitter.
- **Reflections** from bump and via discontinuities; ESD capacitance kept minimal (<50 fF).

### Design techniques
Forwarded clock per ~16–64 data lanes, per-lane deskew, low-swing drivers (~0.4–0.8 V), termination, lane repair (spare lanes), CRC and retry for BER. See [[ucie]] for the standard.

### Channel by technology
Silicon interposer or bridge channels are short and have fine pitch, giving high density but RC loss; organic RDL channels are lower loss but less dense (see [[cowos-r]]); organic substrate channels reach longer. Hybrid bond links have almost no channel (a few fF) and use simple CMOS inverters.`,
deep:`### Distributed RC line
Silicon interposer lines behave as RC lines (inductance negligible at these lengths): delay $\\tau\\approx 0.38\\,r\\,c\\,\\ell^2$ with $r$ and $c$ per unit length. For $r=18$ ohm/mm and $c=0.2$ pF/mm, $rc=3.6$ ps/mm². At $\\ell=5$ mm: $\\tau=0.38\\times3.6\\times25\\approx 34$ ps. Bandwidth supports ~10 Gb/s unequalized (UI = 100 ps). At 10 mm, $\\tau=137$ ps, which exceeds a 10 Gb/s UI and needs equalization or lower rate.

### Crosstalk
For two coupled lines, far-end crosstalk coefficient $K_{FE}\\propto (C_m/C - L_m/L)\\,\\ell/v$. In homogeneous dielectric the two terms cancel, but silicon interposer with oxide and substrate plane produces net capacitive coupling. A shield (ground) line between signal pairs reduces $C_m$ by ~5–10× at a 30–50% density cost. Eye height: $V_{eye}=V_{swing}-\\sum_k |h_k| - \\text{noise}$.

### BER and margin
For Gaussian noise with eye half-height $A$ and noise standard deviation $\\sigma$: $\\mathrm{BER}=Q(A/\\sigma)$, with $Q(7.0)\\approx 10^{-12}$ and $Q(8.0)\\approx 6\\times10^{-16}$. With $10^3$ lanes at 16 Gb/s the aggregate bit rate is $1.6\\times10^{13}$/s, so BER $10^{-15}$ yields an error every ~60 s without CRC/retry; links therefore target $<10^{-27}$ effective BER with FEC or retry. See [[ucie]].

### Error probability
$$\\mathrm{BER}=Q\\!\\left(\\frac{A}{\\sigma}\\right)=\\tfrac12\\,\\mathrm{erfc}\\!\\left(\\frac{A}{\\sigma\\sqrt2}\\right)$$ where $A$ is the eye half-height and $\\sigma$ the RMS noise.

### Frontier
- **Higher speeds on advanced packages** (UCIe 3.0: up to 64 GT/s) requiring equalization, which raises power.
- **3D links** (hybrid bond) needing only low-power CMOS and test access.
- **Power integrity co-simulation** with thousands of bumps and deep-trench capacitors.
- Open problems: signal integrity sign-off at the package level with multi-die electromagnetic modelling; marginality only visible in system test (see [[system-level-test]]).`,}});

N({id:'burn-in-bathtub',parent:'ftest',ord:10,title:'Burn-in and the bathtub curve',short:'Stress chips hot and overvolted so the weak ones fail in the factory, not in the customer\'s data centre.',tags:'burn-in bathtub curve infant mortality Arrhenius acceleration factor HTOL FIT Weibull wafer-level burn-in activation energy',
levels:{
simple:`Failure rates for electronics follow a bathtub shape: a spike of early failures, a long flat quiet stretch, and a rise at end of life. The early spike comes from chips with hidden flaws. Burn-in cooks the chips at high temperature and voltage for hours, which ages them far faster than normal use, so the flawed ones fail in the factory. The survivors have already passed the dangerous early phase. Heat speeds up chemistry, so a day at 125 °C can mimic weeks of normal use.`,
grad:`### Bathtub curve
Three regions: **infant mortality** (decreasing hazard, Weibull shape $\\beta<1$) from latent defects, **useful life** (constant hazard, random), **wear-out** ($\\beta>1$, electromigration, TDDB, NBTI, fatigue).

### Acceleration
Arrhenius model for temperature:
$$AF_T=\\exp\\!\\Big[\\frac{E_a}{k_B}\\Big(\\frac{1}{T_{use}}-\\frac{1}{T_{stress}}\\Big)\\Big]$$
With $E_a=0.7$ eV, $T_{use}=55$ °C (328 K), $T_{stress}=125$ °C (398 K): $AF_T\\approx 78$. Add voltage acceleration (e.g. $\\exp[\\gamma(V_s-V_u)]$). So 24 hours at stress emulates ~ 78 days of use.

### Formats
- **Package-level burn-in (BI):** boards with sockets in ovens (hours, typical 6–48 h historically; now often shortened).
- **Wafer-level burn-in (WLBI):** probe whole wafers under stress (memory).
- **Dynamic burn-in** with exercised patterns; **monitored burn-in** with test.
- **HTOL (qualification):** JEDEC JESD22-A108, 1,000 h at 125 °C (see [[jedec-qualification]]).

### Trends
Burn-in is costly (ovens, boards, power, handling, days of yield). AI processors at 1 kW make package burn-in power-hungry and difficult; vendors reduce burn-in via better screening (voltage stress at sort, IDDQ, outlier detection, adaptive test) while system-level test finds the remaining escapes (see [[system-level-test]]). For HBM, stacked-die burn-in has a high cost since a stack failure scraps many dies.`,
deep:`### Failure statistics
Weibull hazard: $h(t)=\\dfrac{\\beta}{\\eta}\\big(\\tfrac t\\eta\\big)^{\\beta-1}$; for infant mortality $\\beta\\approx 0.3$–$0.8$. The cumulative failure after burn-in of duration $t_{bi}$ at acceleration $AF$: $F(AF\\,t_{bi})$. Burn-in efficacy is the fraction of the latent-defect population removed.

FIT: failures per $10^9$ device-hours. For a zero-failure qualification test with $N$ devices at $h$ hours and acceleration $AF$, the 60%-confidence upper bound is
$$\\lambda_{60}=\\frac{\\chi^2_{60\\%}(2r+2)}{2\\,N\\,h\\,AF}$$ with $r$ failures; for $r=0$, $\\chi^2=1.83$. With $N=231$, $h=1000$ h, $AF=78$: $\\lambda=0.92/(231\\times1000\\times78)\\approx 5.1\\times 10^{-8}$/h $=51$ FIT (numerator is $\\chi^2/2=0.92$). Qualification lots typically need larger samples to demonstrate <10 FIT.

### Physics limits of Arrhenius
Single $E_a$ models fail where multiple mechanisms with different $E_a$ compete (e.g. TDDB 0.3–0.7 eV, EM 0.8–1.0 eV, corrosion with humidity), and burn-in at excessive voltage can create defects or accelerate wear-out in good parts, a "burn-in-induced" failure. For thin gate oxides, voltage acceleration is exponential in field $E_{ox}$ (E-model) or power-law (1/E).

### Frontier
- **Adaptive burn-in and "burn-in free"** via test-time and statistical outlier screens (part average testing, Z-PAT).
- **In-situ monitors** (ring oscillators, aging sensors) for predicting early failure.
- **Wafer-level burn-in for logic and HBM** using contactors with fine pitch.
- Open problems: validating screening efficacy against escapes at ~1 DPPM targets for AI parts, and power/cooling for burn-in of kilowatt packages.`,}});

N({id:'system-level-test',parent:'ftest',ord:11,title:'System-level test (SLT)',short:'Booting the chip in a mock-up of its real system to catch failures that structural test cannot see.',tags:'SLT system level test structural test escapes DPPM thermal head socket handler Advantest Teradyne Cohu workload bins AI accelerator',
levels:{
simple:`Factory test machines check that every transistor and wire works using patterns designed for testing, not for real life. But a chip can pass all of those and still crash when it runs a real program, because of tiny timing marginalities or odd interactions between blocks. System-level test plugs the chip into a socket on a board that looks like its final home, and runs real software for minutes. It is slow and expensive, but it catches the last bad chips, and AI processors, being so costly, get a lot of it.`,
grad:`### Why SLT exists
Structural (scan/ATPG) tests target modelled faults at specified conditions. Remaining escapes include:
- **Speed-path and voltage marginalities** under realistic activity (di/dt droops, thermal gradients).
- **Interactions** between blocks, firmware, power management and I/O.
- **Cross-die effects** in multi-chiplet packages (see [[d2d-signal-integrity]]).
- **Analog/mixed-signal and PHY** behaviour with real traffic.

### Practices
- Boot OS/firmware or run stress workloads for 1–30 minutes per device, on multi-site test boards ("SLT cells") with socket, thermal head, and power/I-O fixtures.
- **Thermal control:** active heads to hold junction temperature or cycle it. Kilowatt parts need liquid-cooled heads.
- **Binning:** frequency/voltage/power grades are decided on SLT results.
- **Data feedback:** failing patterns feed back to ATPG and screening.

### Economics
SLT is slow (minutes vs seconds for ATE) and needs many testers for volume. Cost per device in AI packages is a significant portion of test cost (est.). Capacity: SLT for large AI GPUs and HBM-stacked parts has been a capacity constraint alongside CoWoS (see [[cowos-capacity]]).

### Who
Advantest (SLT systems, Essai sockets), Teradyne, Cohu, Chroma, Aehr, Techwing, plus in-house handlers/boards at Nvidia, Apple, Intel and others. See [[ate-vendors]].`,
deep:`### Escape economics
Let $f$ be fraction of devices with defects missed by structural test (DPPM before SLT), and $c_s$ SLT cost per device, $c_x$ cost of an escape (field return, RMA, system downtime), with SLT coverage $q$ of those escapes. SLT is justified when
$$c_s < f\\,q\\,c_x$$
For data-centre accelerators with $c_x$ potentially thousands of dollars (device + node downtime), and $f\\sim 10^{-3}$ (1,000 DPPM), $q\\sim 0.8$: $f q c_x\\approx 0.8\\times 10^{-3}\\times 10{,}000= 8$ USD per device, in the regime of the per-device SLT cost, so engineering effort goes into shortening SLT and increasing its yield of escapes (test-time optimization, adaptive SLT on risky bins).

### Workload coverage
Real workloads exercise critical paths structural patterns don't, but coverage is statistical. Stress tests generate worst-case di/dt (resonance of PDN at tens to hundreds of MHz) to find voltage droop marginality. Silent data corruption (SDC) in AI chips drives interest in more rigorous screening.

### Frontier
- **On-die monitors and telemetry** to cut SLT time (use of sensors to predict marginal parts).
- **Concurrent test and in-field test (scan-in-field, BIST)** for ageing.
- **AI-driven test selection** and adaptive flows.
- Open problems: standardizing SLT, detecting silent data corruption at scale, and scaling thermal head power to >2 kW.`,}});

N({id:'jedec-qualification',parent:'ftest',ord:12,title:'JEDEC reliability qualification',short:'The standard stress battery (temperature cycling, humidity, high-temperature life) that a package must survive before shipping.',tags:'JEDEC JESD47 JESD22 temperature cycling HAST THB HTOL HTSL MSL J-STD-020 Coffin-Manson Norris-Landzberg AEC-Q100 qualification',
levels:{
simple:`Before a new chip or package is sold, it is put through a standard gauntlet that squeezes years of wear into weeks: repeated hot-cold swings to stress the solder joints, steamy humidity to test for corrosion, long baking at high temperature while powered, and drops and bends for the board connections. A fixed number of parts from several production lots must pass with zero failures. The tests are defined by the industry body JEDEC so everyone's pass/fail claims mean the same thing.`,
grad:`### Core tests (representative)
| Test | Standard | Condition | Failure mechanism |
|---|---|---|---|
| Temperature cycling (TC) | JESD22-A104 | −55 to +125 °C (or −65/+150), 500–1,000+ cycles | Solder fatigue, delamination, die cracks |
| HTOL | JESD22-A108 | 125 °C, powered, 1,000 h | EM, TDDB, NBTI, HCI |
| HTSL | JESD22-A103 | 150 °C, unbiased, 1,000 h | IMC growth, Cu-Al, mold degradation |
| THB / HAST | JESD22-A101 / A110 | 85 °C/85% RH (1,000 h) or 130 °C/85% RH (96–264 h) | Corrosion, ionic migration |
| MSL preconditioning | J-STD-020, JESD22-A113 | Moisture soak + 3× reflow | Popcorn cracking, delamination |
| ESD / latch-up | JS-001, JESD78 | HBM, CDM | Oxide damage |
| Board-level reliability | JESD22-B111/B113 | Drop, bend, board TC | BGA joint failure |

Qualification flows (JESD47) commonly require 3 lots × 77 units, zero failures. Automotive (AEC-Q100) uses stricter grades (−40 to 150 °C, 1,000–2,000 cycles).

### Advanced packaging
- Large interposer packages show new failure modes: microbump and TSV fatigue, underfill delamination, warpage-induced non-wets, die-edge cracking (see [[substrate-warpage]]).
- HBM and stacked parts need multi-die, post-stack reliability beyond standards.
- AI power-cycling (rapid workload swings) is a field-use stress more severe than lab TC; vendors add power-cycling tests.

### Reading it
Qualification demonstrates a failure rate below an acceptable FIT at stated confidence (see [[burn-in-bathtub]]), not that the device will last forever.`,
deep:`### Acceleration models
Temperature cycling life for solder follows Coffin–Manson. The Norris–Landzberg correction extrapolates lab to field:
$$AF=\\Big(\\frac{\\Delta T_{\\text{test}}}{\\Delta T_{\\text{use}}}\\Big)^{m}\\Big(\\frac{f_{\\text{use}}}{f_{\\text{test}}}\\Big)^{n}\\exp\\!\\Big[\\frac{E_a}{k_B}\\Big(\\frac{1}{T_{\\max,\\text{use}}}-\\frac{1}{T_{\\max,\\text{test}}}\\Big)\\Big]$$
with $m\\approx 1.9$–$2.7$ for SnAgCu, $n\\approx 0.33$, $E_a\\approx 0.12$ eV (Norris–Landzberg for SnPb: $m=1.9$, $n=1/3$, $E_a/k=1414$ K). For $\\Delta T_{test}=180$ K, $\\Delta T_{use}=60$ K, $m=2$: factor 9 from range alone.

Humidity (Peck): $AF=(\\mathrm{RH}_u/\\mathrm{RH}_s)^{-n}\\exp[E_a/k\\,(1/T_u-1/T_s)]$, with $n\\approx 2.7$, $E_a\\approx 0.79$ eV.

### Lifetime statistics
Use Weibull analysis; qualification with zero failures from $N$ samples gives reliability $R$ at confidence $C$: $N\\ge \\ln(1-C)/\\ln R$. For $R=0.99$ at $C=0.9$: $N=230$.

### Limits for advanced packages
- Standards were written for wire-bond and flip-chip: stack-specific mechanisms (hybrid-bond interface fatigue, TSV Cu extrusion, microbump EM, mold-underfill delamination) need bespoke tests.
- Power cycling versus temperature cycling: rapid ΔT of 60–80 K in seconds creates a thermal gradient fatigue not captured by slow chamber cycling.
- Mission profiles: 5–7 year hyperscale lifetimes at high utilization imply high stress (see [[pkg-thermal-network]]).

### Frontier
- **Physics-of-failure simulation** (FEM + damage models) to reduce qualification time.
- **Accelerated test for hybrid bonding** (stress, humidity, TDDB across Cu/dielectric).
- Open problems: defining acceptance criteria for chiplet products with mixed vendors, and extrapolating accelerated results to multi-failure-mechanism systems.`,}});

N({id:'ate-vendors',parent:'ftest',ord:13,title:'ATE: Advantest and Teradyne',short:'Two companies sell almost all of the automated test equipment for advanced chips, and AI has made test a growth business.',tags:'ATE Advantest Teradyne V93000 UltraFLEX T5xxx memory tester HBM test Cohu FormFactor handler prober load board test cell',
levels:{
simple:`Every chip is tested by a machine called ATE: a huge tester wired to the chip through a custom board, firing patterns and measuring responses. Two firms dominate it. Advantest of Japan and Teradyne of the US share most of the market for processors and memory. Advanced AI chips and HBM memory made testing slower and more complex, since each chip is bigger, hotter and has more connections, so test machines became a bottleneck and a highly profitable corner of the industry.`,
grad:`### Landscape
| Segment | Main vendors |
|---|---|
| SoC / logic ATE | **Advantest** (V93000 platform), **Teradyne** (UltraFLEX, UltraFLEX-HC/-Plus) |
| Memory ATE | **Advantest** (T5xxx series incl. HBM/DRAM), Teradyne (Magnum), Chinese challengers |
| Handlers | Cohu, Advantest, Seiko Epson, Techwing, Hon Precision, ASMPT |
| Probers | Tokyo Electron, Tokyo Seimitsu |
| Probe cards | FormFactor, Technoprobe, MJC (see [[probe-cards]]) |
| SLT | Advantest, Teradyne, Cohu, Chroma and in-house (see [[system-level-test]]) |
| OSAT test | KYEC, ASE, Amkor, JCET |

Advantest is the leader (it reports about 58% of the tester market for 2024) and especially strong in AI/HPC and memory. Teradyne leads in some mobile and analog segments, and has pushed into AI compute test and SLT.

### Why AI changes test
- **Test time:** bigger dies with more scan patterns and huge HBM stacks: longer per-device time, more testers.
- **Power:** devices draw hundreds to 1,000+ A; test boards need high-current supplies and cooling.
- **High-speed I/O:** 112–224G SerDes, HBM4 PHY at 8–11 Gb/s need instrument bandwidth and signal-quality.
- **Multi-die insertions:** KGD (wafer sort), post-stack, post-assembly, SLT: more touchpoints (see [[known-good-die]]).
- **Memory test:** HBM stack test at wafer, stack and package levels.

### Business
Test is cyclical but AI-driven (Advantest reported record earnings in FY2025–26; Teradyne's compute segment grew strongly). Revenue is a sliver of capex but test cost per good die is rising.`,
deep:`### Test cost model
Cost per tested device: $c=\\dfrac{C_{\\text{ATE}}\\,\\kappa\\,t_{\\text{test}}}{N_{\\text{sites}}\\,U\\,T_{\\text{life}}}+c_{\\text{handler}}+c_{\\text{consumables}}$ with capital cost $C_{ATE}$, amortization factor $\\kappa$, test time $t_{test}$, sites per touchdown, utilization $U$ and lifetime $T_{life}$ in seconds. For a 3 USD million tester and ~5-year life at 80% utilization (~$1.3\\times10^8$ s used), a 60 s test with 1 site costs about $3\\times10^6\\times 60/(1.3\\times10^8)\\approx 1.4$ USD per device in capital alone. Doubling the test time doubles the cost, hence investment in scan compression, test-time reduction and multi-site.

### Test data
Structural test uses scan chains with compression ratio $R_c$. Test data volume $\\propto G\\,/R_c$ with $G$ gate count; for multi-billion-transistor dies test patterns reach 10–100 Gb, and test time is limited by scan shift rate ($\\sim$100–400 MHz) and power during shift (a limit on parallelism: shift power must stay under the supply capability).

### Capital cost per device
$$c_{\\text{cap}}=\\frac{C_{\\text{ATE}}\\,t_{\\text{test}}}{N_{\\text{sites}}\\,U\\,T_{\\text{life}}}$$ so doubling test time doubles cost unless sites double.

### Frontier
- **Test-time and power reduction:** adaptive test, fault diagnosis using ML, on-chip test fabrics (IEEE 1687, 1838).
- **Wafer-level test of whole HBM stacks and chiplets** with fine-pitch probing.
- **Optical test** for CPO engines (see [[cpo]]).
- Open problems: capacity vs demand and test-cell power/cooling limits for 2 kW devices, and a path for emerging Chinese vendors on advanced nodes.`},
policy:{who:`Advantest (Japan; leader in SoC/AI and memory test, ~58% of testers by its own 2024 figure), Teradyne (US), then Cohu, FormFactor, Chroma, Aehr, KYEC (test services). China: Huafeng Test, Changchuan Technology, Beijing Huafeng, Hangzhou Changchuan (digital/analog), Wuhan Jingce.`,choke:`ATE duopoly at the leading edge. Advantest's memory and HBM test is dominant for high-speed HBM.`,china:`Domestic ATE is competitive at mature nodes and in analog/power; leading-edge digital and HBM test remain dominated by Advantest and Teradyne (est.). Domestic substitution is a priority.`,controls:`Advanced ATE falls under ECCN 3B992 and, with high-speed capabilities, 3B001/3B991 and country-specific provisions. Japanese METI controls apply to Advantest products. The Dec 2024 rule extended controls to some test equipment related to advanced memory. Text has been revised over time.`}});

N({id:'pkg-yield-cost',parent:'yield',ord:10,title:'Advanced-package yield and cost',short:'Why assembling expensive known-good dies into one package makes yield, not silicon, the dominant risk.',tags:'package yield cost compound yield assembly yield KGD scrap CoWoS cost bump failure Poisson chiplet cost model',
levels:{
simple:`In a normal chip, a flaw ruins one chip's worth of silicon. In an AI package, the finished product combines a very expensive GPU die, several memory stacks, a silicon base and a substrate, and joins them with hundreds of thousands of tiny connections. If any one fails, the whole assembly may be scrapped, and all the good, expensive parts in it are lost. So package yield has to be extraordinarily high, and the cost of a bad assembly grows with each expensive piece you add.`,
grad:`### Compound yield
$$Y_{\\text{pkg}}=Y_{\\text{interposer}}\\times Y_{\\text{attach}}\\times Y_{\\text{mold/thin/bump}}\\times Y_{\\text{substrate}}\\times Y_{\\text{test}}$$
with $Y_{\\text{attach}}=\\prod_i y_{b,i}^{N_i}$ for $N_i$ joints of type $i$. If a package has $N=10^6$ joints, each at per-joint reliability $1-p$: $Y\\approx e^{-Np}$. For $Y=99\\%$ you need $p<10^{-8}$; for 99.9%, $p<10^{-9}$ (ppb-level, hence redundancy and repair).

### Cost of a bad package
Value at risk grows as dies are added:
$$C_{\\text{scrap}}=\\sum_i C_i + C_{\\text{asm}}$$
Dies (GPU, HBM stacks, interposer, substrate) total thousands of dollars. Even a 2% assembly loss is a large cost, so supply chains stress KGD (see [[known-good-die]]), rework options (some flows allow rework before underfill), and sequencing so that the least reliable steps come first (chip-last for expensive dies).

### Yield sinks
| Step | Typical failure | Mitigation |
|---|---|---|
| Interposer fab | Stitching defects, TSV voids, RDL shorts | Redundant routes; test before attach |
| Chip-on-wafer attach | Non-wets, misalignment, bridging | TCB, process control (see [[tcb-bonding]]) |
| Underfill/mold | Voids, delamination | See [[flip-chip-underfill]] |
| Thinning/handling | Cracks | See [[wafer-thinning]] |
| Substrate attach | Warpage opens | See [[substrate-warpage]] |
| Final test | Link margin, thermal | SLT (see [[system-level-test]]) |

### Cost structure
For AI GPUs the package (CoWoS + HBM + substrate + test) is a large share of the bill of materials: HBM alone is a large fraction (est. 30–50%+ of the accelerator's cost in 2025–26 for high-end parts). Margins for TSMC's advanced packaging are reported lower than front-end but rising.`,
deep:`### Optimal sequencing with test points
Suppose a flow with steps $s_1\\dots s_n$ each adds cost $c_k$ and has yield $y_k$. Inserting a test after step $k$ with cost $t_k$ and coverage $q_k$ scraps bad assemblies early. Expected cost per good unit:
$$E[C_{\\text{good}}]=\\frac{1}{Y_{\\text{final}}}\\sum_k c_k\\,S_{k-1}$$ where $S_{k-1}$ is the fraction of starts that survive to step $k$ (bad units caught by earlier tests with coverage $q_j$ are removed, so $S_{k-1}=\\prod_{j<k}[1-(1-y_j)q_j]$) and $Y_{\\text{final}}$ is the fraction of starts that end as good units. Moving expensive steps after high-coverage tests reduces wasted value. The rule of thumb: test before adding any component whose value exceeds the test cost divided by the probability of catching a failure.

### Defect clustering
Defects cluster across wafers and panels (negative binomial rather than Poisson). With clustering parameter $\\alpha$: $Y=(1+D_0A/\\alpha)^{-\\alpha}$ (see [[ymodel]]). For large interposers the clustering reduces the expected loss relative to Poisson, but for many-joint arrays, systematic failures (warpage, contamination) correlate across joints, so a single bad lot shifts yield dramatically.

### Redundancy
Spare lanes, TSVs and bumps convert hard failures into repairable ones. Repair probability for $n$ lanes with $s$ spares per group of $g$: yield rises from $(1-p)^{n}$ to the binomial tail $\\sum_{k\\le s}\\binom{g}{k}p^{k}(1-p)^{g-k}$ per group. Cost: area and power, but at $p\\sim 10^{-6}$ it is worth it.

### Frontier
- **Chiplet-granularity yield models** that include bonding and test (cost per good system).
- **Reworkable stacks** (temporary bonding, removable underfill).
- Open problems: yield learning curves for CoWoS-L at 5.5×+ reticle, and economics of 3D hybrid-bond at HBM volume.`,}});

N({id:'osats',parent:'pkg',ord:13,title:'OSATs: ASE, Amkor, JCET, Tongfu',short:'Outsourced assembly and test firms, now moving up into 2.5D/3D packaging as capacity relief for TSMC.',tags:'OSAT ASE SPIL Amkor JCET Tongfu Huatian PTI KYEC outsourced semiconductor assembly and test fan-out FOCoS-Bridge VIPack Arizona',
levels:{
simple:`Most chip designers don't put their own chips in packages. They send them to outsourced assembly and test companies, or OSATs, which cut, wire, package and test them. The biggest are ASE in Taiwan, Amkor (American, with plants across Asia), and JCET in China, with Tongfu and Huatian close behind. For years it was low-margin work. With AI, the packaging has become the hard part, and OSATs have been racing to offer advanced packages as capacity relief to TSMC's CoWoS.`,
grad:`### Ranking and scale
By revenue, the top OSATs (annual, order of magnitude): **ASE Technology** (including SPIL; the largest, with ~18–20 billion USD revenue), **Amkor** (~6–7 billion USD), **JCET** (China, ~5 billion USD), **Tongfu Microelectronics** (~3 billion USD), **Huatian Technology**, **Powertech (PTI)**, **KYEC** (test), UTAC and Chipbond/ChipMOS (display drivers, memory). Figures vary by year and source (est.).

### Advanced platforms
| OSAT | Platforms |
|---|---|
| ASE/SPIL | VIPack (FOCoS, FOCoS-Bridge, FOPoP), CoWoS-like oS and bumping/test steps for TSMC, Co-packaged optics |
| Amkor | S-SWIFT, SWIFT (fan-out), S-Connect, 2.5D bridge; Arizona campus (see [[napmp-us]]) |
| JCET | XDFOI (2.5D/3D fan-out) |
| Tongfu | Packaging for AMD (Chiplets, MI300 related), FCBGA, 2.5D |
| PTI | FOPLP (panel) |
| KYEC | Advanced test (wafer sort, final test, SLT) |

### Role in the AI supply chain
- **Back-end of CoWoS:** TSMC outsources the oS (on-substrate) step, some bumping and test to ASE/SPIL and Amkor, freeing its capacity for CoW (see [[cowos-capacity]]).
- **Test capacity:** KYEC, ASE and others expand SLT (see [[system-level-test]]).
- **Substrate dependence:** OSATs buy ABF substrates (see [[abf-film]]).
- **Geography:** Taiwan, Malaysia, Vietnam, Korea, China; Amkor Arizona is the main planned US advanced OSAT.

### Margin shift
Advanced packaging has higher margins than conventional assembly. ASE guided growing "leading-edge advanced packaging and test" (LEAP) revenue, with figures in the low billions of USD in 2025–26 (company guidance).`,
deep:`### Business logic
Packaging value per wafer: a CoWoS-class package may represent hundreds to over a thousand dollars of assembly+interposer value on a package with 5,000–10,000+ USD of silicon, so the OSAT's cost of yield loss is a function of the silicon value it holds. Contracts increasingly specify who bears known-good-die scrap, and consignment of expensive dies. This is a risk-allocation problem; see [[pkg-yield-cost]]. A shift of flow from foundry to OSAT happens when the foundry's packaging line is capacity-constrained and the OSAT can process "oS" steps (assembling the interposer-attached CoW module onto a substrate) with competence.

### Capital intensity
Fan-out and 2.5D lines need lithography-like steps (steppers/stepper-type tools, plating, CMP) at 1–3 µm scale, raising capex per unit of output toward front-end norms. Equipment: TCB bonders, hybrid bonders, grinders (Disco), molding systems (Towa), probers and test.

### Cost of yield loss at the OSAT
$$C_{\\text{loss}}=(1-Y)\\Big(\\sum_i C_i+C_{\\text{asm}}\\Big)$$ where $C_i$ are the die and substrate values it holds, which is why consignment and scrap-liability terms dominate contracts.

### Frontier
- **OSATs with in-house hybrid bonding and TSV** (ASE, Amkor investments) to offer 3D options.
- **Panel-level lines** (see [[panel-level-pkg]]).
- **Chiplet integration services** (turnkey packaging with KGD sourcing).
- Open problems: whether OSATs can capture 2.5D/3D leading-edge business or remain overflow capacity for foundry-run flows, and the geopolitical siting (Arizona, Malaysia, Vietnam).`,},
policy:{who:`ASE/SPIL (Taiwan), Amkor (US-HQ; ops in Korea, Vietnam, Japan, Taiwan, Portugal; Arizona campus planned), JCET (China), Tongfu (China, with ties to AMD), Huatian (China), PTI and KYEC (Taiwan). OSAT market is top-heavy (top 3 hold roughly half of revenue, est.).`,choke:`Few OSATs can run leading-edge 2.5D at scale; Taiwanese concentration mirrors the foundry risk. Southeast Asia (Malaysia, Vietnam) hosts conventional back-end diversification.`,china:`JCET, Tongfu and Huatian are #3–#5 globally and continue to expand domestic capacity; JCET's XDFOI offers 2.5D/3D fan-out. See [[china-packaging]].`,controls:`The Jan 2025 foundry due-diligence rule includes approved OSAT lists and conditions for packaging advanced logic from specific customers. US Entity List additions have touched some Chinese packaging-related firms. Amkor Arizona received up to 407 million USD in CHIPS Act direct funding (announced Dec 2024).`}});

N({id:'china-packaging',parent:'pkg',ord:14,title:'China\'s packaging position and HBM controls',short:'China is strong in conventional back-end and advancing in 2.5D, but depends on imports for HBM, substrates and tools.',tags:'China advanced packaging JCET XDFOI Tongfu Huatian HBM controls CXMT Huawei Ascend CoWoS substrate ABF Naura domestic tools Entity List',
levels:{
simple:`China has a huge conventional chip packaging industry and three of the world's biggest packaging companies. But the new, hard kind of packaging that AI chips need depends on things China cannot easily make or buy: very high-speed memory stacks (HBM), the specialised film used in the best package bases, and the precision bonding machines. US rules now block the best HBM and related equipment from going to China, so the country is racing to build its own memory and packaging lines.`,
grad:`### Strengths
- **OSAT scale:** JCET, Tongfu and Huatian are top-10 globally (see [[osats]]). JCET's **XDFOI** is a 2.5D/3D fan-out platform. Tongfu has a long relationship with AMD (e.g. chiplet products).
- **Fan-out, flip-chip, SiP** at volume; **panel-level** ambitions using display-industry know-how (see [[panel-level-pkg]]).
- **SMIC/Huawei** have used advanced packaging and chiplet methods to compensate for node limits.

### Dependencies
| Area | Dependence |
|---|---|
| HBM | Western/Korean supply until 2024 controls; domestic CXMT HBM3 ramp is early and low-yield (reported) |
| ABF film and glass cloth | Japan (Ajinomoto, Nittobo): see [[abf-film]] |
| Substrates | Growing domestic supply (Shennan, Zhen Ding, others) but top-end ABF substrates from Ibiden, Unimicron, etc. |
| Tools | Disco (thinning/dicing), TCB/hybrid bonders (Hanmi, BESI, ASMPT), test (Advantest, Teradyne): see [[tcb-bonding]], [[ate-vendors]] |
| 2.5D interposers | TSMC CoWoS used by Chinese designers via third parties until restrictions; domestic TSV interposers at JCET/SMIC |

### HBM
- **CXMT:** HBM3 sampling reported in late 2025; small-scale HBM3E in 2026 (reported), with low yields. IPO in July 2026 raised funds for expansion.
- **Huawei:** self-developed HBM for Ascend 950-series (announced Sept 2025).
- **Stockpiling:** large purchases of Samsung HBM before the Dec 2024 controls.
- **Key question:** can China stack 12-high with adequate yield and thermal control (see [[hbm-tcncf-mrmuf]])?

### Domestic equipment
Naura, AMEC, Piotech, Hwatsing, Shanghai Micro Electronics, Wuhan-based bonders and others are growing share; packaging tools at mature nodes are largely localised, while thinning/dicing precision, bonders and ATE trail.`,
deep:`### What export controls actually bite
- **Chips:** 3A090/4A090 thresholds on compute and, since Dec 2024, **HBM** (3A090.c, memory bandwidth density above ~2 GB/s/mm² of package area). This effectively blocks HBM2E and above to China, with licence or exemption routes for some uses.
- **Foundry rule (Jan 2025):** for ≤16/14 nm logic, front-end fabs and OSATs must verify customers; approved-OSAT and approved-IC-designer routes. Enforced after reports of TSMC dies in Huawei Ascend 910B/C via intermediaries.
- **Tools:** Dec 2024 additions covered certain advanced-packaging-adjacent and memory tools, and added Chinese entities (equipment makers) to the Entity List. Allied alignment (Netherlands, Japan, Korea) is partial.
- **Chinese counter-controls:** Ga/Ge/Sb/graphite/rare earths, and indium/bismuth/tellurium (Feb 2025), partly suspended under the late-2025 US–China trade truce. The status of suspensions as of late 2026 should be checked at source.

### Physics of the HBM gap
HBM bandwidth density needs (i) a DRAM at ≤1b-class (≈14–16 nm half-pitch), (ii) TSV yield, (iii) stack thermal control, (iv) base die with a fast PHY (see [[hbm-base-die]]). For a 12-high stack, $Y=(y_dy_b)^{12}$; for CXMT's reported 20–30% overall yield, a combined per-step yield $y_dy_b$ of ~0.88–0.90 is implied. For bandwidth, China can partially compensate by more stacks per package or wider but slower memory. A key consideration: accelerators are memory-bandwidth-bound in decode (see [[hbm-bandwidth-math]]), so HBM capacity limits both training and inference volume, not just peak speed.

### Substitution paths
- **LPDDR-class or GDDR memory** in wide configurations (Huawei reported to use alternatives for some inference parts).
- **Hybrid-bond 3D stacking** (YMTC's Xtacking W2W experience) as a route to a different memory architecture.
- **Domestic 2.5D** interposers using fan-out RDL (see [[cowos-r]]) rather than TSV silicon.

### Open questions (as of late 2026)
CXMT yield trajectory, advanced-node DRAM tool access (stockpiles, domestic tools), Huawei HBM architecture, the share of stockpiled foreign HBM remaining, and whether domestic ABF alternatives qualify.

### Stack yield
$$Y_{12}=(y_d\\,y_b)^{12}$$ for 12 dies with per-die yield $y_d$ and per-bond yield $y_b$; $(0.9)^{12}\\approx 0.28$.`,},
policy:{who:`OSATs: JCET, Tongfu, Huatian. Memory: CXMT (DRAM/HBM), YMTC (NAND, Xtacking). Designers: Huawei HiSilicon, Cambricon, Hygon and others. Foundry: SMIC. Substrates: Shennan Circuits, Zhen Ding, Fastprint, Kinwong.`,choke:`HBM, ABF film, high-end bonders and ATE, and access to TSMC CoWoS.`,china:`See panel body: strong in conventional packaging; early in HBM; reliant on imports for key materials and tools. Domestic substitution is a stated national priority (est. progress is uneven).`,controls:`US: 3A090.c HBM controls (Dec 2024), Entity List additions, foundry due-diligence rule (Jan 2025), license requirements for advanced-node tools. Allies: Japan, Netherlands and Korea have partially aligned. China: export controls on Ga, Ge, Sb, graphite, rare earths and indium-related materials, with some suspended under a truce (status may have changed).`}});

N({id:'napmp-us',parent:'pkg',ord:15,title:'US advanced packaging programs (NAPMP)',short:'CHIPS Act money for packaging R&D and plants, intended to bring the back end of AI chips onshore.',tags:'NAPMP National Advanced Packaging Manufacturing Program CHIPS Act NIST Amkor Arizona SK hynix Indiana Absolics TSMC Arizona Intel New Mexico onshoring',
levels:{
simple:`The US built a lot of the world's chip designs but very little of its advanced packaging: the final assembly of AI chips mostly happens in Taiwan, Korea and Southeast Asia. The CHIPS Act put money toward changing that, both by funding research through a National Advanced Packaging Manufacturing Program, and by granting money to companies building packaging plants in the United States. Making the chips in Arizona still requires shipping them to Taiwan for packaging unless packaging capacity gets built nearby too.`,
grad:`### NAPMP
The **National Advanced Packaging Manufacturing Program**, run by NIST/CHIPS R&D, set priority areas:
1. **Equipment, tools, processes**
2. **Substrates and materials** (e.g. glass, organic substrates)
3. **Power delivery and thermal management**
4. **Photonics and connectivity (CPO)**
5. **Chiplet ecosystem** (standards, design/test)
Plus a pilot facility ("Advanced Packaging Piloting Facility") and a materials-and-substrates R&D awards track. Funding on the order of 3 billion USD was earmarked (company/agency statements; the amounts disbursed changed with the 2025 administration's review of CHIPS awards, status uncertain).

### Plant incentives (examples)
| Company | Project | Award (announced) |
|---|---|---|
| Amkor | Peoria, Arizona advanced packaging and test, serving Apple, Nvidia, others (reported); investment later raised | Up to 407 million USD direct funding (Dec 2024); original ~2 billion USD investment |
| SK hynix | West Lafayette, Indiana HBM packaging plant | Up to ~458 million USD announced (announced Dec 2024) |
| Absolics (SK Group) | Covington, Georgia glass-substrate plant (see [[glass-core]]) | ~75 million USD (announced Dec 2024) |
| TSMC | Arizona fabs; plans for two advanced packaging fabs there | Announced in expanded 165 billion USD plan (2025) |
| Intel | New Mexico (Fab 9) Foveros | Part of Intel's CHIPS award |

### Why it matters
- Without US packaging, Arizona-made wafers go to Taiwan and back, undermining the supply-chain-resilience rationale (see [[cowos-capacity]]).
- Packaging needs materials and equipment ecosystems (substrates, ABF, bonders, test) mostly abroad (see [[abf-film]]).
- Timelines: Amkor Arizona production targeted around 2027–28 (reported).`,
deep:`### Capacity arithmetic
For onshoring, the relevant metric is share of advanced-packaged AI accelerators finished in the US: roughly (CoWoS-equivalent capacity in US)/(global). If TSMC's global CoWoS is ~120–140k wpm in 2026 (est.) and the first US lines are tens of thousands of wpm at best by 2028, US share remains in the single-digit to low-double-digit percent range (est.). HBM is another dependency: SK hynix's Indiana plant aims at HBM stacking, but DRAM wafers and base dies still come from Korea/Taiwan.

### Policy design issues
- **Subsidy form:** direct grants vs tax credits (25% advanced manufacturing investment credit, raised to 35% in 2025 legislation for projects starting before 2027), equity stakes.
- **Tariffs and Section 232** (semiconductors) interact with where final packaging occurs; "country of origin" for chips is determined by diffusion (wafer fab) in current customs practice, but proposals have considered packaging location.
- **Workforce and ecosystem:** substrate suppliers, materials, and test houses cluster in Asia; packaging plants in the US lack local ABF substrates (see [[substrate-line-space]]).
- **R&D:** NAPMP funds hybrid bonding, thermal, glass and optical R&D, e.g. at universities and national labs (award lists are published by NIST).

### Onshore share
$$s_{US}=\\frac{W_{US}}{W_{\\text{global}}}$$ for advanced-package wafer starts, which stays small unless US lines reach tens of thousands of wafers per month.

### Frontier
- Whether federal programs shift from grants to equity/tariff-based incentives, and whether Taiwan-US trade arrangements place packaging in the US.
- Open question: can the US build substrate/ABF/test supply chains, not just OSAT assembly plants?`,},
policy:{who:`Agencies: Commerce/NIST CHIPS Program Office (now overseen under the US Investment Accelerator in 2025), DoD. Companies: Amkor, SK hynix, Intel, TSMC Arizona, Absolics, GlobalFoundries, Micron (HBM packaging planned in US, reported), universities (Georgia Tech, ASU, etc.).`,choke:`Missing US ecosystem for substrates, ABF, glass cloth, TCB/hybrid bonders (Netherlands/Korea/Japan) and test.`,china:`Policy rationale includes reducing dependence on Taiwan and countering China's packaging scale.`,controls:`Linked to US export controls for HBM and tools (see [[china-packaging]]) and to tariffs/Section 232. Awards under the CHIPS Act carry guardrails restricting expansion of advanced-node capacity in China for 10 years.`}});
