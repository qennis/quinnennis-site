N({id:'oam-sxm-modules', parent:'module', ord:0, title:"Accelerator modules: SXM, OAM and baseboards", short:"The socketed GPU module and 8-way baseboard: where HBM, package and 1 kW of power meet the server.", tags:"SXM OAM UBB HGX baseboard accelerator module socket mezzanine",
levels:{
simple:`An AI chip is not plugged into a motherboard the way a PC graphics card is. It is built as a small, flat module with hundreds of pins underneath, and that module drops into a socket on a large baseboard holding eight of them. The module carries the processor, its stacked memory, and the power and signal connections. The baseboard wires the eight modules to each other with very fast links, so they can behave like one big processor. Standardizing the module shape lets server makers swap one vendor's chips for another's without redesigning everything.`,
grad:`### Two form factors
- **SXM (NVIDIA):** a proprietary mezzanine module. SXM5 (H100/H200) is rated ~700 W; Blackwell B200 SXM ~1 kW and B300 ~1.1 kW (est., vendor-stated ranges vary). The module has high-density connectors for power, PCIe, NVLink and sideband.
- **OAM (OCP Accelerator Module):** an open spec from the Open Compute Project, designed so different accelerators share one mechanical and electrical footprint. AMD Instinct (MI300X ~750 W, MI355X ~1.4 kW liquid-cooled) and Intel Gaudi use it.

### Baseboards
- **HGX / UBB (universal baseboard):** 8 modules plus, for NVIDIA, 4 NVSwitch chips on the same board giving all-to-all NVLink inside the 8-GPU node. The board is the densest, most expensive PCB in the server (see [[pcb-laminates-layers|PCB technology]]).
- **Rack-scale variants:** in GB200/GB300 the GPU is no longer a socketed module. Two Blackwell GPUs and a Grace CPU sit on a "Bianca" superchip board, because the NVLink-C2C CPU link and the power density make a socket impractical. See [[nvl72-anatomy]].

### Design constraints
- **Power in:** 1 kW at ~0.75 V is >1,300 A, so power delivery dominates the module's pin map; the majority of connector pins are power and ground. See [[ibc-vrm-chain]].
- **Mechanical:** a 100+ mm package with HBM stacks warps with temperature; the socket must hold co-planarity and a cold-plate load of tens of kgf.
- **Serviceability vs signal integrity:** sockets and connectors add loss at 112G/224G lanes, so each new generation reconsiders whether the module is still socketed.

### Why standards matter
OAM lets a hyperscaler qualify a second source without a new chassis. In practice, NVIDIA's HGX defines the de facto server design and ODMs build around it.`,
deep:`### Pin budget and current density
For a module delivering $P$ at core voltage $V_{core}$ the supply current is $I=P/V_{core}$. For $P=1$ kW, $V_{core}=0.75$ V:

$$ I \\approx 1.33\\ \\mathrm{kA} $$

A land-grid or spring-pin contact carries ~0.5–1 A continuous, so >1,500 power/ground contacts are needed; a module has typically 5,000–8,000 contacts overall, which explains why the connector is a large share of module area and why contact resistance (milliohm-scale per pin, in parallel) matters: $P_{loss}=I^2R_{path}$.

### Thermal-mechanical coupling
The package (die + CoWoS interposer + organic substrate, see [[cowos]]) has a coefficient of thermal expansion mismatch between Si (~2.6 ppm/K) and substrate (~10–15 ppm/K). With ΔT of ~60–80 K from idle to full load, warpage of order 100 µm appears over the package. The cold-plate and socket load must keep the thermal interface material (TIM) bond line thin (~20–50 µm) without cracking underfill or bumps. Thermal resistance is the sum

$$ R_{ja} = R_{die} + R_{TIM1} + R_{lid} + R_{TIM2} + R_{plate} + R_{conv} $$

and at 1 kW with junction limit ~100 °C and coolant ~40 °C, the total budget is under ~0.06 K/W, which forces liquid cooling (see [[cold-plates]]).

### Frontier
- **Removing the socket:** soldering or compressive-attach modules (LGA with load frames) and "superchip" boards trade serviceability for lower loss.
- **Power-in-package:** vertical power modules beneath the substrate (see [[vertical-power]]).
- **Beyond 2 kW per module:** rumored/roadmapped Rubin-Ultra-class parts approach 2–3.6 kW per package (est.), which moves the board design toward liquid-only and 800 V distribution ([[hvdc-800v]]).

### Why modules are not pure commodities
Even with a shared mechanical spec, the pin map, power-sequencing and management firmware differ per vendor, so a "second source" still needs a re-validated baseboard. OCP's OAM spec fixes the connector footprint and a 48 V input rail, but accelerator vendors extend it with proprietary links (Infinity Fabric on AMD's UBB, NVLink on HGX), so interchangeability in practice stops at the mechanical envelope.`},
policy:{who:`NVIDIA defines SXM/HGX; the OAM ecosystem is led by AMD with Intel and a few others. Baseboard and server assembly sits with Foxconn (Hon Hai), Quanta, Wistron, Inventec; Supermicro, Dell, HPE sell integrated servers.`,choke:`High-layer-count baseboards, sockets/connectors (Amphenol, Foxconn Interconnect, TE) and ODM rack integration capacity, rather than the module concept itself.`,china:`Chinese accelerators (Huawei Ascend, Hygon, Cambricon) ship mostly as OAM-like or proprietary modules and PCIe cards. Huawei builds its own boards; Inspur, H3C and Sugon integrate.`,controls:`Servers and boards containing controlled ICs are covered under ECCN 3A090/4A090 and 5A992/ 4A994 variants, so baseboards are controlled by what they carry, not by form factor.`}});

N({id:'ibc-vrm-chain', parent:'module', ord:1, title:"48 V to core voltage: the VRM chain", short:"Busbar to intermediate bus to multiphase buck: where 5-10% of GPU power turns into heat before any math is done.", tags:"VRM 48V 54V intermediate bus converter IBC buck DrMOS efficiency I2R conversion loss",
levels:{
simple:`A modern AI chip needs well under one volt but more than a thousand amps. Moving a thousand amps is wasteful: wires heat up in proportion to current squared. So electricity enters the server at 48 to 54 volts, where the same power needs about 60 times less current. Then a chain of converters steps it down in stages, the last ones sitting right next to the chip. Every stage wastes a little as heat. Added up, the conversion losses of a GPU board are comparable to a space heater, so making each stage even 1% better is worth real money at data-center scale.`,
grad:`### The chain
1. **Rack busbar:** 48–54 V DC from power shelves (AC to DC, ~97.5% efficient, 80 PLUS Titanium-class).
2. **Intermediate bus converter (IBC):** 48 V to ~12 V (fixed-ratio 4:1, sometimes LLC resonant or switched-capacitor), 97–98% efficient. Some designs skip the stage and go 48 V to core directly.
3. **Multiphase buck VRMs:** 12 V (or 48 V) to ~0.7–0.85 V core and separate rails for HBM (~1.1 V), SerDes, and I/O. 20–40+ phases, each a DrMOS stage (MOSFET pair plus driver) and an inductor, 40–70 A per phase.

### Losses (typical)
- Power shelf: ~2–3%
- IBC: ~2–3%
- Core VRM: ~5–8% at high load, worse at light load
- Board and package distribution: ~2–5% ($I^2R$ in planes and vias)

So 8–15% of delivered energy is lost before computing, and the heat must be removed from the board too.

### Design trade-offs
- **Higher input voltage** shrinks busbar current but raises the conversion ratio; a 48 V to 0.8 V buck must run at very low duty cycle (~1.7%), which forces low switching frequency or multi-stage topologies.
- **Switching frequency** (500 kHz–2 MHz) vs inductor size vs switching loss.
- **GaN and trench MOSFETs** at the 48 V stage reduce $Q_g$ and $R_{ds,on}Q_g$ figure of merit.
- **Transient response:** GPU current slews of hundreds of A/µs need load-line control and distributed capacitance; see [[load-swings]].

### Why 800 V DC changes this
Moving the rack to 800 V DC removes the AC-DC shelves from the rack and puts a single DC-DC stage (800 V to 48/12 V) near the compute tray. See [[hvdc-800v]].`,
deep:`### Duty-cycle and loss model
A buck converter with input $V_{in}$, output $V_{out}$ has ideal duty $D=V_{out}/V_{in}$. For 48 V to 0.8 V, $D\\approx 0.017$: with a switching period of 1 µs, the high-side FET is on for only ~17 ns, close to the practical minimum on-time and dead-time budgets. Hence two-stage solutions (48 V to 6–12 V, then to 0.8 V, $D\\approx 0.07$–$0.13$) or hybrid topologies (Vicor's Factorized Power, switched-tank converters, 48 V-to-1 V "sigma" converters) dominate.

Total loss in one phase:

$$ P_{loss} = I^2 R_{ds(on)} + \\tfrac12 V_{in} I (t_r+t_f) f_s + Q_g V_g f_s + P_{L,core} + I^2 R_{DCR} $$

The first term scales with load, the second and third with frequency. At light load, fixed (frequency-proportional) losses dominate, so phase shedding is used to hold efficiency.

### Distribution loss
Resistive loss over a path of resistance $R$ delivering power $P$ at voltage $V$:

$$ P_{loss} = \\left(\\frac{P}{V}\\right)^2 R $$

Moving from 54 V to 800 V cuts current $\\sim 15\\times$ and conduction loss $\\sim 220\\times$ for equal copper, or lets the same loss be reached with ~15× less copper cross-section (NVIDIA's stated motivation for 800 V; vendor claims of ~45% less copper for a 1 MW rack are marketing-adjacent and should be treated as est.).

### Open problems
- **Efficiency at the last inch:** see [[vertical-power]].
- **Ripple vs dynamic droop:** a fast GPU step can drop the core rail by tens of mV, which the chip guard-bands with extra voltage; 10 mV of margin is ~1.3% of voltage and ~2.6% of dynamic power ($P\\propto V^2$). Better regulation directly raises delivered performance per watt.
- **Standards:** OCP Open Rack v3 (ORv3) and the 800 V DC ecosystem are being specified in 2025–26.

### Bus voltage choice
Intermediate-bus voltage is a trade between conversion ratio and switch ratings: 12 V buses allow 25-30 V MOSFETs with very low $R_{ds(on)}$, while 48 V direct conversion needs 60-80 V parts with ~2-3x worse figure of merit.`},
policy:{who:`Power stages and controllers: Infineon, MPS (Monolithic Power Systems), Renesas, Texas Instruments, onsemi, Vicor, Navitas (GaN), Delta, Lite-On (power shelves).`,choke:`Not a hard chokepoint, but GaN/SiC capacity and high-current magnetics are tight at the 800 V transition.`,china:`Chinese suppliers (Inovance, Huawei Digital Power, Silergy, Innoscience GaN) are strong in power conversion; Huawei supplies rack power for its own SuperPoDs.`,controls:`Largely uncontrolled as commodities. Chinese export controls on gallium (2023) touch GaN supply chains.`}});

N({id:'vertical-power', parent:'ibc-vrm-chain', ord:0, title:"Vertical power delivery", short:"Putting the last voltage conversion under the package to cut the final inch of resistance.", tags:"vertical power delivery VPD Vicor Infineon backside power module current multiplier",
levels:{
simple:`The final stretch of wire between the power converter and the chip is small but carries enormous current, so even a tiny resistance wastes serious power and makes the voltage sag. Traditional boards place converters beside the chip. Vertical power delivery tucks them directly beneath the chip, on the underside of the board, so current flows straight up through the package like water from a tap rather than sideways through a long pipe. This shortens the path from centimeters to millimeters.`,
grad:`### Lateral vs vertical
- **Lateral:** VRM phases ring the package; current travels through board power planes, typically 10–30 mm to the package pins. At 1,500 A even ~50–100 µΩ costs 100+ W and ~75–150 mV.
- **Vertical:** a current-multiplier module (a final-stage converter taking ~6–12 V and outputting ~0.8 V at 1,000+ A) sits on the backside under the GPU. The path is a few mm through vias.

### Implementations
- **Vicor:** Gearbox/current multipliers and Factorized Power Architecture used on several AI accelerators and Google's TPU boards.
- **Infineon, MPS, Renesas:** vertical power modules, trans-inductor voltage regulators (TLVR) and stacked power-stage designs for 1–2 kW GPUs.
- **Empower Semiconductor:** integrated silicon capacitor+IVR modules (silicon capacitors on the package for high-frequency decoupling).
- **In-package:** integrated voltage regulators (IVRs) in the package or interposer remain a research/limited-product area (Intel FIVR historically).

### Trade-offs
- **Pros:** lower $I^2R$, lower droop, can lower guard-band voltage.
- **Cons:** thermal—the backside module sits under the hottest part of the board and fights the cold plate for heat path; BGA/via routing congestion; the backside must also hold decoupling capacitors; serviceability.
- **Board impact:** reduced lateral planes lets the baseboard shed copper layers, but needs many high-current vias and thicker core.

### Who ships it
Vicor's current-multiplier modules and Infineon's vertical power stages are in production on AI accelerator boards. The design effort is mostly board-level: dozens of backside power modules, each needing its own bulk capacitance, and a cold-plate cutout that does not starve the GPU's thermal path.`,
deep:`### Why distance dominates
Plane resistance scales as $R = \\rho L/(w t)$. For a 70 µm (2 oz) copper plane with width $w=50$ mm and path $L=20$ mm: $R=1.7\\times10^{-8}\\times0.02/(0.05\\times7\\times10^{-5})\\approx 97\\ \\mu\\Omega$. At $I=1.5$ kA:

$$ P = I^2R \\approx 218\\ \\mathrm{W}, \\quad \\Delta V = IR \\approx 146\\ \\mathrm{mV} $$

which is ~20% of a 0.75 V rail, an unacceptable droop that would need much heavier copper or a much shorter path. Since $R\\propto L$, cutting the path from 20 mm to 3 mm reduces loss ~6× at fixed geometry (vias improve effective cross-section further).

### Inductance and dynamic response
Lateral path inductance of ~100 pH with $dI/dt$ of 500 A/µs produces $L\\,dI/dt \\approx 50$ mV of transient droop. Vertical delivery reduces loop inductance to a few pH–tens of pH, reducing the first-droop magnitude and the capacitance required.

### Thermal limit
Backside modules at ~95–98% efficiency still dissipate 30–60 W under a 1 kW load, directly below the GPU. Heat must exit sideways or through the board; some designs add a second cold plate on the board backside.

### Research frontier (2024–26)
- Package-integrated regulators with magnetic-core inductors on interposer/substrate.
- Silicon-capacitor and deep-trench capacitor arrays under the die.
- Integration with backside power ([[bspdn]]) at the die level: BSPDN reduces on-die IR drop, vertical power reduces board-to-package IR drop; together they aim to bring 48 V-class power within millimeters of the transistor.

### Metrics to watch
Figures of merit are current density (A/mm² of board area), peak efficiency, and transient response (droop per A/µs). Because a backside module adds a second heat source, vendors quote combined board-level efficiency including the extra heat-removal burden, not module efficiency alone, which is the number to compare when evaluating vendor claims.

The practical limit is thermal: a 1 kW GPU with 40-60 W of backside conversion loss needs both faces of the board managed, which is why vertical power appears first on liquid-cooled designs.`}});

N({id:'pcb-laminates-layers', parent:'module', ord:2, title:"PCB technology for AI systems", short:"20-40 layer boards, ultra-low-loss laminates and copper foil roughness set what 224G lanes can do.", tags:"PCB laminate Megtron M8 M9 glass cloth Nittobo copper foil HVLP backdrill layer count HDI",
levels:{
simple:`A circuit board is a sandwich of thin copper wiring layers separated by insulating sheets. AI boards are among the most extreme: 20 to 40 layers of wiring, thick copper for power, and special insulation that barely absorbs high-frequency signals. At the speeds used between GPUs, the choice of insulating material and how smooth the copper surface is can decide whether a signal survives ten inches of trace. A small number of Japanese and Taiwanese firms make the specialty laminate and glass cloth, so board materials have become a quiet bottleneck.`,
grad:`### Layer counts and board types
- **Accelerator baseboard / compute tray:** ~20–30+ layers, HDI regions around the module, thick power planes.
- **Switch line cards and NVLink switch boards:** ~28–38+ layers, large panels (500 mm+), tight impedance control.
- **Midplanes/backplanes:** 30–50 layers, thickness >5 mm, high aspect-ratio vias that need backdrilling.

### Materials
- **Laminate loss:** dissipation factor $\\tan\\delta$ ~0.002–0.004 for Megtron 6/7-class; ~0.001–0.002 for Megtron 8, EM-896K-class; next-gen "M9" class <0.001 uses quartz or low-Dk glass cloth and hydrocarbon/PPO resins (est., vendor-dependent).
- **Copper foil:** HVLP (hyper very low profile) foil with Rz of ~1–2 µm (HVLP4); roughness raises loss at high frequency via skin effect (surface current path lengthens).
- **Glass cloth:** low-Dk (NE/T-glass), and quartz fiber for the lowest loss. Nittobo is the dominant supplier of low-CTE/low-Dk glass cloth, which has been supply-constrained since 2024.

### Signal integrity features
- **Backdrilling:** removes unused via stubs, which resonate in band.
- **Via design:** antipad shaping, ground-via fences.
- **Skew control:** glass-weave skew (fiber weave effect) addressed with spread-glass or rotated routing.
- **Flyover cables:** twinax over the board to bypass PCB loss; see [[si-224g-channel]].

### Supply
Chinese-owned PCB firms (Victory Giant, Shennan Circuits, WUS) are a large share of global output; Taiwanese (Gold Circuit, Unimicron, Compeq, Tripod) and TTM (US) are key AI-board suppliers.

### Cost drivers
Board cost scales with layer count, panel size, lamination cycles and laminate price; ultra-low-loss laminate can cost 3-5x standard FR-4-class material, and a 30+ layer baseboard can cost several thousand dollars, a small fraction of the accelerator package but a gating item for volume.`,
deep:`### Loss mechanisms
Insertion loss of a stripline of length $\\ell$:

$$ \\alpha_{total} = \\alpha_c + \\alpha_d, \\quad \\alpha_d \\approx 27.3\\, f \\sqrt{\\varepsilon_{eff}}\\, \\tan\\delta / c \\ \\ (\\mathrm{dB/m}), \\quad \\alpha_c \\propto \\sqrt{f}\\, K_r(\\Delta/\\delta_s) $$

where $\\delta_s=\\sqrt{2/(\\omega\\mu\\sigma)}$ is skin depth and $K_r$ is the Huray/Hammerstad roughness correction, which rises toward ~2 as rms roughness $\\Delta$ exceeds $\\delta_s$. At 56 GHz $\\delta_s\\approx0.28$ µm in copper, so even "very low profile" foil (Rz ~1 µm) has $\\Delta\\gtrsim\\delta_s$ and the conductor loss rises by tens of percent. This is why HVLP4 and now HVLP5 (Rz sub-µm) are specified for 224G boards.

### Via stub resonance
A quarter-wave stub of length $L_s$ resonates at

$$ f_{res} = \\frac{c}{4 L_s \\sqrt{\\varepsilon_r}} $$

A 1.6 mm unbackdrilled stub in $\\varepsilon_r\\approx3.6$ resonates at ~25 GHz, inside the 56 GHz Nyquist band; after backdrilling to ~0.25 mm it moves to ~160 GHz. Therefore backdrill depth control (±50 µm) is a yield driver.

### Mechanical/process limits
- High-layer boards have registration error accumulating across lamination cycles; sequential lamination (HDI) improves via density but multiplies cost.
- Aspect ratio (thickness/drill diameter) for plated through-holes beyond ~20:1 risks plating voids.
- Thermal cycling CTE mismatch (z-axis ~40–60 ppm/K) cracks barrel plating.

### Frontier (2025–26)
- Quartz-cloth laminates (Df<0.001) for midplanes; some reports that NVIDIA's Rubin generation replaces cable cartridges in compute trays with a high-spec midplane PCB (reported, not confirmed in full detail).
- Glass-core and panel-level substrates ([[substrate]]) pull some interconnect upstream into the package.
- Shift from copper-clad PCB flyover to co-packaged optics ([[co-packaged-optics]]) is the long-run threat to PCB content per system.

### Test and yield
Impedance coupons, time-domain reflectometry, and S-parameter verification of sample channels are standard for AI boards. A single out-of-spec backdrill or plating void can break a 224G link margin, so yield loss compounds across the board's thousands of differential pairs.`},
policy:{who:`- **Laminates:** Panasonic (Megtron), EMC (Elite Material), ITEQ, TUC, Doosan, Shengyi (China), Isola, Rogers.
- **Glass cloth:** Nittobo (Japan) dominates low-CTE/low-Dk cloth; Taiwan's Taiwan Glass and Chinese makers (Grace, CTG) ramping.
- **Copper foil:** Mitsui Kinzoku, Furukawa, Doosan, Circuit Foil.
- **Boards:** Gold Circuit, Unimicron, Compeq, TTM, Victory Giant, WUS.`,choke:`Low-Dk/low-CTE glass cloth and HVLP foil capacity were constrained in 2024-26; qualification of new laminate takes 6-12 months at an OEM.`,china:`China hosts the largest PCB and laminate capacity (est. >50% of global PCB value) and Chinese firms are moving into AI-grade boards; the highest-loss-grade laminates and glass cloth still rely on Japanese/Taiwanese inputs.`,controls:`PCBs and laminates are not export-controlled in general; high-end US-bound supply is more exposed to tariffs (Section 301/IEEPA tariff changes 2025) than to export licensing.`}});

N({id:'si-224g-channel', parent:'pcb-laminates-layers', ord:0, title:"Signal integrity at 224 Gb/s", short:"Loss budgets, crosstalk and equalization: why every inch of board matters at 56 GHz Nyquist.", tags:"signal integrity 224G SerDes PAM4 DSP equalization crosstalk insertion loss COM channel operating margin",
levels:{
simple:`At 224 billion bits per second per wire pair, each bit lasts about 4.5 picoseconds. Over that time, the signal travels barely a millimeter. Any imperfection, such as a bend, a via, or a connector, creates small echoes that blur the next bits. The receiver chip runs a powerful signal-processing engine that undoes the blur, but only up to a limit. Engineers therefore treat the whole path, from chip package through board and cable to the far chip, as one budget of "allowed loss" and spend it carefully.`,
grad:`### What 224G means
- 224 Gb/s PAM4 = ~112 GBd, Nyquist ~56 GHz. (Some standards use ~226 Gb/s line rate including FEC overhead.)
- Standards: IEEE 802.3dj (200G/lane Ethernet), OIF CEI-224G, UALink 200G, NVLink 5/6.

### The channel budget
Reach classes (host-to-host insertion loss at Nyquist, approximate):
- **VSR/chip-to-module:** ~16 dB
- **MR (mid-reach):** ~28 dB
- **LR (long-reach):** ~35–40 dB incl. package and connector

Spend: package traces (~3–6 dB), PCB (~1 dB/in, est.), connector (~1–3 dB), cable (~5–8 dB/m for 26–30 AWG twinax).

### Impairments
- **Insertion loss and its ripple:** reflections from impedance steps at vias and connectors.
- **Crosstalk:** near-end (NEXT) and far-end (FEXT) between adjacent pairs, worsens with density.
- **Jitter and noise:** thermal noise, power-supply-induced jitter, clock phase noise.
- **PAM4 level mismatch and nonlinearity.**

### Equalization stack
- TX FFE (3–5 taps), RX CTLE, ADC-based DSP (6–8 bit) with long FFE and DFE, then FEC (RS(544,514) "KP4", stronger concatenated codes for optics).
- Power: a 224G SerDes burns ~3–5 pJ/bit at VSR and more at LR; a 51.2/102.4 Tb/s switch spends a large share of its power budget on SerDes.

### Design practice
Channel Operating Margin (COM) simulations in IEEE 802.3 methodology; ground-stitched via fences; backdrill; Megtron 8-class laminate; flyover cables ([[pcb-laminates-layers]]); retimers ([[active-copper-cables]]).

### Measurement
Channels are verified with vector network analyzers up to 110 GHz, with COM/ERL (effective return loss) pass criteria, plus BER testing on live silicon.

The practical rule of thumb: each connector costs 1-3 dB, each via transition 0.3-0.5 dB, and every dB of budget translates into SerDes power, so layout reviews count transitions as carefully as trace length.`,
deep:`### Why PAM4 and why it is hard
At a fixed symbol rate $R_s$, PAM4 carries $2R_s$ bits but divides the voltage swing into three eyes, a signal-to-noise loss of

$$ 20\\log_{10}(3)\\approx 9.5\\ \\mathrm{dB} $$

vs NRZ. At 224G the receiver SNR budget after equalization is slim: required pre-FEC BER ~$10^{-4}$–$10^{-3}$ relies on FEC to reach $10^{-12}$ post-FEC; the FEC adds latency (~100 ns for KP4) that scale-up fabrics try to avoid, motivating lighter FEC or no-FEC links for short channels.

### Equalization theory
For a channel pulse response with pre-cursor ISI $h_{-k}$ and post-cursor $h_{k}$, a DFE cancels post-cursors but propagates errors; the DSP-based receiver uses MLSE/feedforward to handle both. Noise enhancement from the CTLE/FFE is

$$ \\mathrm{NE}= \\frac{1}{T}\\int_{-1/2T}^{1/2T} |W(f)|^2 df $$

where $W(f)$ is the equalizer response; each dB of channel loss at Nyquist beyond what's flattened costs roughly a dB or more of SNR, so loss translates directly into FEC burden and power.

### Why 448G is hard
Doubling the rate to 448 Gb/s (PAM4 at ~224 GBd or PAM6/PAM8 at lower baud) pushes Nyquist to ~112 GHz in PAM4 where skin-effect loss rises $\\propto\\sqrt f$, dielectric $\\propto f$, and via/connector resonances move into band. Copper reach falls below roughly a half-metre without exotic materials, so 448G is expected to be mostly optical or very short-reach electrical, with standards work (IEEE 802.3, OIF) in 2025–26 debating modulation (PAM4 vs PAM6) and a lower-lane-count architecture.

### Frontier
- ML-assisted equalization (analog/DSP hybrid) to reduce power.
- Package-level improvements (low-loss substrates, [[substrate]]) as lane rates rise.
- Co-packaged optics ([[co-packaged-optics]]) removing the PCB channel for the switch ASIC to optical engine hop.

### Practical consequence
Every extra connector or via transition on a 224G lane must be justified against the budget; this is why architects prefer cables that bypass the board entirely ("flyover") and why rack designs minimize the number of board-to-board hops for scale-up lanes.`}});

N({id:'custom-asics', parent:'module', ord:3, title:"Hyperscaler custom accelerators (ASICs)", short:"TPU, Trainium, MTIA, Maia: when the buyer designs the chip and Broadcom or Marvell builds it.", tags:"TPU Trainium MTIA Maia ASIC XPU Broadcom Marvell custom silicon Ironwood OCS",
levels:{
simple:`The biggest AI buyers, such as Google, Amazon, Meta and Microsoft, spend so much on GPUs that it pays to design their own chips tuned for their own workloads. These chips skip general-purpose features, and cost less per unit of useful work, but they need years of software work to match what GPUs offer out of the box. Most hyperscalers do not do the whole job alone; they partner with chip-design firms such as Broadcom and Marvell, who supply the interconnect technology, packaging know-how, and the path to manufacturing at TSMC.`,
grad:`### Landscape (as of 2026)
- **Google TPU:** most mature program. TPU v7 "Ironwood" (2025) pairs HBM3E (192 GB per chip) with a 9,216-chip pod. TPUs connect via ICI links in a 3D torus, with **optical circuit switches (OCS)** to reconfigure topology and route around failures. Broadcom is the primary design partner (MediaTek on some variants). Anthropic announced access to up to 1M TPUs in 2025.
- **AWS Trainium:** Trainium2 (2024) and Trainium3 (3 nm, late 2025); design with Alchip/Marvell; Project Rainier cluster for Anthropic.
- **Meta MTIA:** inference/recsys focused; Broadcom partner.
- **Microsoft Maia:** Maia 100 (2023), Maia 200 (announced 2026); partners include Marvell/GUC.
- **OpenAI:** announced a Broadcom custom accelerator partnership (multi-GW, rollout from 2026).

### Why build ASICs
- 30–60% lower TCO on stable workloads (est., varies); remove NVIDIA gross margin (~70+%).
- Tailor the memory/compute ratio, and reduce unneeded precision/features.
- Control supply and roadmap.

### Why they haven't displaced GPUs
- Software: CUDA ecosystem and libraries; XLA/JAX, Neuron and others are narrower.
- Time-to-silicon: 18–24 months, so bets on model architecture can age badly.
- Scale-up/scale-out: need custom or Ethernet-based fabrics.

### Share
NVIDIA still holds the large majority of AI accelerator revenue (est. ~80%+); custom ASICs are growing faster off a smaller base, with Broadcom guiding to AI revenue of tens of billions and a custom-accelerator share of the ASIC market that many analysts put near 70% (est.).

### Model-fit risk
A custom chip embodies assumptions about model shapes (matrix sizes, sparsity, precision) fixed two years before deployment; the shift to mixture-of-experts and long-context reasoning has stressed several programs, which is why vendors keep general programmable cores alongside fixed-function units.`,
deep:`### Roofline and specialization
An accelerator's attainable throughput is bounded by

$$ P = \\min\\left(P_{peak},\\ I\\cdot B_{mem}\\right), \\quad I = \\frac{\\mathrm{FLOPs}}{\\mathrm{bytes}} $$

where $I$ is arithmetic intensity and $B_{mem}$ memory bandwidth. Custom silicon moves the "ridge point" $P_{peak}/B_{mem}$ to match target workloads: inference decode (low $I$) wants more bandwidth per FLOP; training wants higher $P_{peak}$ and scale-up bandwidth. A systolic-array design (TPU's MXU) spends silicon on dense matmul and omits GPU features such as graphics, large caches for irregular workloads, and wide thread scheduling.

### Cost structure
Hyperscaler ASIC cost = NRE (design, masks at N3/N2: $10^8$–$10^9$ USD range) + die + HBM + packaging (CoWoS) + board. Marvell/Broadcom/Alchip earn margin on design services, SerDes IP, and packaging coordination; the major remaining cost components, HBM and CoWoS, are the same as for NVIDIA, which explains why ASIC savings come mostly from removing vendor margin rather than silicon.

### Interconnect differences
TPU pods use direct chip-to-chip ICI links with OCS reconfiguration (MEMS mirrors steer light, lowering switch power and enabling topology changes without recabling); contrast with NVLink's switched crossbar ([[nvlink-nvswitch]]). Trainium3 uses NeuronLink; Meta and others look at Ethernet-based scale-up ([[ualink-esun]]).

### Frontier
- Rack-scale ASIC systems with liquid cooling and 800 V DC.
- HBM4 base-die customization: memory vendors (SK hynix, Samsung, Micron) offer custom base dies that move logic to the HBM stack, a lever for ASIC differentiation ([[hbm]]).
- Supply: TSMC N3/N2 and CoWoS-L allocation, since ASIC programs compete with NVIDIA for the same capacity.

### Economics of volume
Break-even against merchant GPUs typically needs hundreds of thousands of units per generation to amortize NRE, software teams and system design; that is why only the largest buyers, and a few labs partnering with them, run custom programs. Unit volumes of ~$10B+ annual accelerator spend are the rough scale at which in-house design pays back (est.).`},
policy:{who:`- **Design partners:** Broadcom (Google TPU, Meta, OpenAI, others), Marvell (AWS Trainium, Microsoft Maia), Alchip, GUC, MediaTek.
- **Buyers:** Google, Amazon, Meta, Microsoft, OpenAI, ByteDance.
- **Foundry/packaging:** TSMC for essentially all high-end programs.`,choke:`Same as GPUs: TSMC leading-edge nodes, CoWoS capacity and HBM supply; ASICs do not escape those chokepoints.`,china:`Chinese hyperscalers run domestic ASIC programs: Alibaba T-Head (PPU/Zhenwu), Baidu Kunlun, ByteDance reported custom chips, Tencent. Domestic fabs (SMIC N+2/N+3) and HBM access limit volumes. US rules limit TSMC/Samsung from fabbing them; the TSMC-Sophgo/Huawei die case drove the Jan 2025 foundry due-diligence rule.`,controls:`The Jan 2025 foundry rule requires "approved IC designer" or OSAT status for advanced-node (16/14 nm and below) logic dies with >30B transistors to avoid license requirements, targeting Chinese ASIC fabrication via third parties.`}});

N({id:'gpu-vendors-roadmaps', parent:'module', ord:4, title:"GPU vendors and platform roadmaps", short:"NVIDIA Blackwell to Rubin to Feynman, AMD Instinct and Helios: what each generation changes at system level.", tags:"NVIDIA Blackwell Rubin AMD MI355 MI400 Helios roadmap platform annual cadence",
levels:{
simple:`Two companies sell most merchant AI chips: NVIDIA, which dominates, and AMD, which is the main alternative. Both now release a new generation about every year, and each new generation increases memory, speed, power, and the size of the rack-sized system. The roadmap matters beyond the chip: every step forces data centers to upgrade power and cooling, so a chip announced today shapes buildings built two years from now. Each new generation also changes how data centers must be built, so a chip announcement is effectively a preview of power and cooling requirements.`,
grad:`### NVIDIA cadence
- **Hopper (2022-24):** H100/H200, 700 W SXM, HBM3/3E, NVLink 4 (900 GB/s).
- **Blackwell (2024-25):** B200/GB200 NVL72, two reticle-sized dies per GPU, HBM3E, NVLink 5 (1.8 TB/s). **Blackwell Ultra** (B300/GB300, 2H 2025) adds 288 GB HBM3E and higher power.
- **Rubin (2H 2026):** Vera CPU and Rubin GPU on HBM4, NVLink 6 (~3.6 TB/s per GPU), rack-scale "Vera Rubin NVL" systems; **Rubin CPX** targets long-context prefill with GDDR7.
- **Rubin Ultra (2027)** with the **Kyber** rack at ~600 kW and 800 V DC; **Feynman (2028)** announced.

### AMD
- **MI300X/MI325X (2023-24):** CDNA 3, 192/256 GB HBM3/3E, OAM.
- **MI350/MI355X (2025):** CDNA 4, 288 GB HBM3E, FP4/FP6 support, up to ~1.4 kW liquid-cooled.
- **MI400 / "Helios" rack (2026):** 72 GPUs in a double-wide rack, HBM4, with UALink-over-Ethernet scale-up. OpenAI agreed a multi-GW AMD deployment (2025) with warrants.

### Others
Intel Gaudi 3 (limited traction) and Jaguar Shores (future), Huawei Ascend ([[ascend-clusters]]), and hyperscaler ASICs ([[custom-asics]]).

### What changes each generation
- **Precision:** FP8 to FP4 (NVFP4/MXFP4) halves bytes per parameter and doubles nominal FLOPs.
- **Memory:** capacity and bandwidth (HBM3E ~8 TB/s per Blackwell; HBM4 ~20+ TB/s in Rubin: Nvidia raised its quoted figure from ~13 to ~22 TB/s in early 2026).
- **Power:** GPU 700 W to ~1.4–2.3 kW; rack 40 to 130 to 200+ kW to 600 kW.
- **Interconnect:** NVLink 2× per generation.

### Pricing and margins
NVIDIA's data-center gross margin has run in the mid-70% range; a GB200 NVL72 rack lists in the ~$3-4M range (est.), of which the GPUs and NVLink are the majority.`,
deep:`### Performance-per-watt scaling
Generational gains come from three sources: process (~1.2–1.3× efficiency per node), architecture (tensor cores, lower precision), and system scale. Peak dense FLOPs at a lower precision scale as $\\mathrm{FLOPs}\\propto 1/b$ for bit width $b$ in a fixed multiplier array, so FP8 to FP4 doubles throughput without new silicon area, but only helps if models tolerate it (microscaling formats with block scaling factors: MXFP4, NVFP4 with 16-element blocks).

### Reticle limit and multi-die
Blackwell uses two near-reticle (~800 mm²) dies connected by a 10 TB/s on-package link (NV-HBI) with CoWoS-L. Rubin continues with two reticle-class dies and HBM4 stacks (8 per package); die area is bounded by the ~858 mm² reticle ([[scanner]]), so growth comes from multi-die packaging ([[cowos]]).

### Memory-bound inference
Decode throughput per GPU for batch size $b$ is limited by loading the active weights $W$ per token step: tokens/s $\\lesssim B_{mem}\\,b / (W + b\\,\\mathrm{KV})$. Hence HBM bandwidth, not FLOPs, sets inference economics ([[training-vs-inference]]).

### Open problems and frontier
- **Annual cadence risk:** system re-qualification (liquid cooling, 800 V) every year strains supply chains.
- **Competitive pressure:** AMD's rack-scale entry in 2026 tests whether an open scale-up standard can substitute for NVLink.
- **Dependence on TSMC N3/N2, CoWoS-L and HBM4** is shared across all vendors.

### Supply-chain coupling
Each annual generation draws on the same few suppliers: TSMC N4P/N3 wafers, CoWoS-L capacity, HBM3E/HBM4 stacks from SK hynix, Samsung and Micron, ABF substrates, and rack ODMs. A delay at any one (for example HBM4 qualification or CoWoS-L yield) propagates to every vendor's launch schedule, so roadmap dates are best read as ranges rather than commitments.

### What to watch
Whether HBM4 customization (base-die logic) shifts value from GPU vendors to memory makers; whether UALink-class open fabrics achieve parity with NVLink at rack scale; and whether FP4 training becomes mainstream, which would change the effective compute per watt by ~2x without new silicon.`},
policy:{who:`NVIDIA holds the large majority (est. ~80-90%) of merchant AI accelerator revenue; AMD is the clear number two at low-teens billions annualized by 2026 (est.); Broadcom/Marvell lead custom silicon design.`,choke:`TSMC N4/N3 and CoWoS-L, HBM supply (SK hynix leads, then Samsung and Micron), and rack integration at Foxconn/Quanta/Wistron.`,china:`NVIDIA's China-compliant parts (H800, H20, and later license-gated H200) and AMD's MI308/MI325X variants have been the subject of shifting US licensing; Chinese regulators have at times discouraged purchases of NVIDIA parts. See [[export-controls-history]].`,controls:`Controlled under ECCN 3A090/4A090 with TPP and performance-density thresholds; see [[export-controls-history]].`}});

N({id:'nvlink-nvswitch', parent:'scaleup', ord:0, title:"NVLink and NVSwitch", short:"The proprietary scale-up fabric that makes 72 GPUs act like one: per-GPU bandwidth, switch topology, in-network compute.", tags:"NVLink NVSwitch SHARP NVLink Fusion C2C crossbar scale-up domain",
levels:{
simple:`Ordinary computers connect chips with links meant for keyboards, drives and network cards. NVIDIA built a dedicated high-speed road system for its GPUs called NVLink. Each GPU has many lanes into a set of switch chips (NVSwitch), and every GPU can reach every other at full speed at once, like a city where every house has a direct expressway to every other house. In the NVL72 rack this joins 72 GPUs. The bandwidth between them is many times that of the normal network, which lets the software split one giant AI model across all 72 chips.`,
grad:`### Generations (per-GPU, bidirectional)
| Gen | Product | Bandwidth | Domain |
|---|---|---|---|
| NVLink 3 | A100 | 600 GB/s | 8 |
| NVLink 4 | H100 | 900 GB/s | 8 (256 with external switches, little used) |
| NVLink 5 | B200 / GB200 | 1.8 TB/s | 72 |
| NVLink 6 | Rubin | ~3.6 TB/s | 72 (and larger with Kyber, 2027) |

### Structure of NVL72
- Each Blackwell GPU has 18 NVLink 5 ports (each ~100 GB/s bidirectional); one port goes to each of 18 NVSwitch chips (2 per switch tray, 9 trays).
- The fabric is a **single-stage non-blocking crossbar**: any GPU to any GPU is one switch hop. Aggregate GPU bandwidth is ~130 TB/s (bisection ~65 TB/s).
- The wiring between GPU trays and switch trays is a copper "backplane" of ~5,000 twinax cables (see [[copper-vs-optics-reach]]).

### What NVSwitch adds
- **SHARP in-network reduction:** switches perform reductions on data in flight, reducing all-reduce traffic.
- **Memory semantics:** NVLink supports load/store and atomics; GPUs can access peers' HBM directly, and unified-memory with the Grace CPU via **NVLink-C2C** (900 GB/s).
- **NVLink Fusion (2025):** licenses NVLink to third-party CPUs and custom XPUs (Qualcomm, Fujitsu, MediaTek, Marvell, Alchip, etc.), partly a response to open alternatives ([[ualink-esun]]).

### Why it matters for software
Tensor parallelism and expert-parallel all-to-all need ~TB/s per GPU and microsecond latency. At 72 GPUs, one NVLink domain holds multi-trillion-parameter MoE models with expert parallelism entirely in-domain. Inference throughput on large MoE models (DeepSeek-style) improves substantially from the larger domain (NVIDIA claims large generational speed-ups, vendor figures).`,
deep:`### Bandwidth arithmetic
Per-GPU NVLink 5 bandwidth: 18 links × 2 directions × 50 GB/s = 1.8 TB/s (each link: 2 lanes per direction at 200G-class signaling, ~400 Gb/s = 50 GB/s each way). Rack bisection bandwidth for a non-blocking fabric of $N$ endpoints each with injection bandwidth $B$:

$$ B_{bisect} = \\frac{N B}{2} \\approx \\frac{72 \\times 1.8\\ \\mathrm{TB/s}}{2} \\approx 65\\ \\mathrm{TB/s}\\ \\text{(bidirectional bisection; aggregate } N B\\approx 130\\ \\mathrm{TB/s})$$

### Switch silicon
An NVSwitch chip provides 72 NVLink5 ports (7.2 TB/s) in a monolithic die; 18 chips × 72 ports provides the 72 × 18 = 1,296 GPU-side ports with equal switch-side capacity. Because a single stage suffices, there is no oversubscription and no multi-hop congestion.

### Latency and protocol
NVLink uses fixed-size flits with CRC and link-level retry rather than a heavy FEC for short links; latency per hop is hundreds of ns, versus ~µs for Ethernet/IB through a switch plus NIC. This latency matters for fine-grained tensor-parallel all-reduce, where per-layer collective sizes may be only MBs; the bandwidth-latency crossover size is $n_{1/2}=\\alpha B$.

### Scaling beyond one rack
Copper limits the domain to ~1 rack ([[copper-vs-optics-reach]]). Kyber (Rubin Ultra, 2027) uses a vertical midplane with 144 GPU packages (576 dies) in one rack at ~600 kW. Larger domains require optical NVLink (co-packaged optics on the NVSwitch; NVIDIA has described 576-GPU concepts), which is where custom ASIC vendors and open standards compete.

### Frontier
- **Domain size vs yield and serviceability:** one failed GPU or cable in a 72-way copper domain can reduce effective capacity or force a tray swap.
- **Reliability at TB/s:** link-level error rates must stay near zero to avoid retransmit stalls in synchronous collectives.

### Reliability features
NVLink 5 includes link-level CRC with retry, lane-degrade modes (a link can run on fewer lanes after a lane failure) and per-link error counters exposed to fleet management; these let operators keep a tray in service with reduced bandwidth rather than draining the whole domain, which matters when 72 GPUs are tied to one failure domain.`},
policy:{who:`NVIDIA is the only non-Chinese vendor with a deployed rack-scale switched scale-up fabric at volume (as of 2026; Huawei's UB-based SuperPoDs are the Chinese counterpart); NVSwitch silicon is NVIDIA's own (TSMC). Cable assemblies: Amphenol, plus Chinese and Taiwanese suppliers.`,choke:`NVLink is an ecosystem lock: software (NCCL), hardware and cable spine are co-designed. Competitors depend on UALink/Ethernet silicon that was not shipping at scale until 2026.`,china:`China lacks an equivalent at 224G in volume. Huawei's UnifiedBus (UB) replaces copper with optics in CloudMatrix/SuperPoD ([[ascend-clusters]]), accepting higher power for a larger domain.`,controls:`Interconnect bandwidth was a parameter in the Oct 2022 3A090 definition (600 GB/s); later rules dropped it for TPP and density thresholds. NVLink-equipped systems fall under system-level controls.`}});

N({id:'ualink-esun', parent:'scaleup', ord:1, title:"UALink, SUE and ESUN: open scale-up", short:"Alternatives to NVLink: a memory-semantic open fabric and Ethernet-based scale-up proposals.", tags:"UALink ESUN SUE Ethernet scale-up open standard AMD Broadcom Helios memory semantics",
levels:{
simple:`NVLink belongs to one company. Everyone else wants an open version, so that chips from AMD, Google, Amazon or startups can be linked inside a rack using standard parts. There are two main approaches. One, called UALink, is a new link designed from scratch for chip-to-chip memory access. The other adapts Ethernet, the standard of the internet, to be fast and lean enough for the same job. If either wins, no single vendor controls the glue inside AI racks. Both are still early.`,
grad:`### UALink
- Consortium founded 2024 (AMD, AWS, Astera Labs, Cisco, Google, HPE, Intel, Meta, Microsoft and later more).
- **UALink 200G 1.0** spec (April 2025): 200 GT/s per lane, ports of x1/x2/x4 lanes (up to ~800 Gb/s per port), up to **1,024 accelerators** in a single-stage-or-two-level fabric, memory-semantic load/store and atomics, reusing Ethernet PHY (IEEE 802.3dj 200G) with a lighter protocol stack.
- Silicon (switches from Astera Labs, Marvell, others; accelerator IP) is expected from 2026; first production rack-scale users were slated for 2026-27.

### Ethernet-based scale-up
- **Broadcom SUE (Scale-Up Ethernet):** reduced-overhead Ethernet framing for low-latency GPU-to-GPU, built on Tomahawk Ultra (51.2 Tb/s, low-latency, lossless, in-network collectives, 2025).
- **ESUN (Ethernet for Scale-Up Networking):** OCP workstream launched Oct 2025 with a broad group (hyperscalers, NVIDIA, AMD, Broadcom and others) to standardize L2 framing for scale-up on Ethernet.
- **UALink over Ethernet** is used in AMD's MI450 "Helios" rack, tunneling UALink semantics over Ethernet silicon (Broadcom Tomahawk 6) as a pragmatic first step.

### Technical trade-offs
- **Native memory semantics (UALink)** vs **generic transport (Ethernet)**: lower latency and overhead vs availability of existing switch silicon and ecosystem.
- **Latency target:** ~hundreds of ns port-to-port vs ~1 µs for conventional Ethernet.
- **Reliability:** link-layer retry, credit-based flow control.

### Status caveat
As of late 2026 these are early; NVLink has a multi-year production lead, and the open fabrics' real-world performance, software maturity (RCCL, NCCL equivalents), and ability to reach 72-GPU copper racks are still being proven.

Key open question is software: collective libraries must be re-tuned for each fabric, and AMD's RCCL, plus framework support, must match NCCL's maturity.`,
deep:`### Why a thinner protocol helps
Scale-up traffic is dominated by small, latency-sensitive messages (collectives of 1–100 MB split across many peers). A fabric's effective bandwidth for message size $m$ is

$$ B_{eff}(m)=\\frac{m}{\\alpha + m/B} $$

with start-up latency $\\alpha$ and line rate $B$. Conventional Ethernet carries 64–128 B of header/preamble/IFG overhead and ~1 µs of switch+NIC latency per hop; reducing $\\alpha$ and header overhead raises $B_{eff}$ at small $m$, which is where tensor-parallel and MoE all-to-all operate. UALink's fixed-size flit format and credit-based flow control remove retry/pause overhead; SUE compresses headers and adds link-level retry.

### Memory model
Load/store semantics require ordering, coherence boundaries and atomics across accelerators; UALink defines a virtual-pod ID and address translation (up to 1,024 endpoints) with protection domains, whereas Ethernet-based approaches typically layer RDMA-like operations over a shared-memory model.

### Physical layer
Both approaches reuse 200G/lane SerDes (see [[si-224g-channel]]), so reach is the same copper-limited ~1–2 m ([[copper-vs-optics-reach]]); the open standards compete on protocol efficiency and ecosystem, not on physics.

### Frontier
- Whether a **multi-vendor** rack (e.g., AMD GPU + non-NVIDIA switch + third-party CPU) can match NVL72's effective utilization.
- Merging of efforts: overlap between UALink and ESUN suggests convergence; UEC is separately targeting scale-out ([[ultra-ethernet]]).

### Switch and endpoint economics
A scale-up switch must offer ~72-1,024 ports at 200 Gb/s per lane with sub-microsecond latency, which makes it a different product from a scale-out Ethernet switch: radix and latency matter more than total throughput. Endpoint IP (the UALink controller inside each accelerator) consumes die area and shoreline, so vendors weigh integration cost against interoperability.

### Adoption signals
Real adoption shows up in rack designs: AMD's Helios rack, hyperscaler custom accelerators adopting Ethernet-based scale-up, and switch silicon tape-outs from Astera Labs, Marvell and Broadcom. Absent shipping multi-vendor racks at volume, claims of parity with NVLink remain forward-looking.`},
policy:{who:`UALink promoters include AMD, Google, Meta, Microsoft, AWS, Cisco, HPE, Intel; silicon from Astera Labs, Marvell, Broadcom (via Ethernet route), Synopsys/Cadence IP. NVIDIA is a participant in ESUN while also pushing NVLink Fusion.`,choke:`Switch silicon at 200G/lane and mature software stacks; ecosystem timing (2026-27) is the constraint.`,china:`Chinese vendors are not part of UALink/ESUN leadership; domestic efforts (Huawei UB, Alibaba ALS, Tencent) follow their own standards, with Alibaba and others promoting open Ethernet scale-up variants.`,controls:`No specific controls on the standards; interconnect IP is generally uncontrolled, while advanced switch ASICs with 200G SerDes could be dual-use licensed under 3A001/5A002 depending on thresholds.`}});

N({id:'copper-vs-optics-reach', parent:'scaleup', ord:2, title:"Copper vs optics: reach, power, cost", short:"Why scale-up stays on copper for one rack, why scale-out is optical, and where the crossover is heading.", tags:"copper optics reach DAC AOC twinax power per bit cost crossover 224G 448G",
levels:{
simple:`Copper wire is cheap, reliable and needs no extra power, but fast signals fade quickly in it. Fiber carries light over kilometers with almost no loss, but each end needs a laser or modulator and electronics that cost money and burn power. So engineers use copper wherever distances are short, inside a rack, and fiber everywhere else. As signal speeds climb, the distance copper can cover shrinks, so the dividing line keeps moving inward: soon even some links inside racks may need optics.`,
grad:`### Reach by lane rate (passive copper, 26-30 AWG twinax, rough)
| Lane rate | Nyquist | Passive reach |
|---|---|---|
| 56G PAM4 | ~14 GHz | 3-5 m |
| 112G PAM4 | ~28 GHz | 2-3 m |
| 224G PAM4 | ~56 GHz | ~1-2 m |
| 448G (proposed) | ~112 GHz | <0.5-1 m |

### Power per link (800G-class, est.)
- Passive DAC: ~0 W
- Active electrical cable (AEC, retimed): ~10-15 W per end pair ([[active-copper-cables]])
- LPO pluggable: ~8-10 W per module
- DSP pluggable: ~14-16 W per module (800G); ~25-30 W for 1.6T
- CPO: ~3-6 W per 800G equivalent

### Cost and reliability
Copper cables cost an order of magnitude less per Gb/s than optics and have far lower failure rates (no lasers). Optical link flaps are a leading source of training-job interruptions at scale.

### Choosing the boundary
- **Scale-up (in-rack):** copper dominates. NVL72's ~5,000 cables avoid an estimated ~20 kW per rack of transceivers.
- **Rack to rack:** optical (AOC, transceivers); sometimes AEC within adjacent racks.
- **Long-term:** optical scale-up (Huawei CloudMatrix already; CPO-based designs for NVLink and TPU OCS) as domains exceed one rack.

### The real constraint
The copper reach limit forces physical density: GPUs must be within ~1-2 m, hence kilowatts-per-liter, hence liquid cooling and heavy racks ([[rack-power-density]]).

### Cable form factors
Passive DAC (direct-attach copper), AEC (retimed copper), AOC (active optical cable with fixed optics), and pluggable transceivers with structured fiber trace a ladder of reach (1 m, 5-7 m, 30-100 m, 500 m-2 km).`,
deep:`### Loss and reach model
Twinax insertion loss per unit length: $\\alpha(f)=a\\sqrt{f}+b f$ (dB/m), with skin-effect coefficient $a$ and dielectric coefficient $b$. With a cable loss budget $L_b$ after host PCB, packages and connectors, passive reach is

$$ \\ell_{max}=\\frac{L_b}{a\\sqrt{f_N}+b f_N},\\quad f_N=\\frac{R_{lane}}{4}\\ \\ (\\text{PAM4 Nyquist}) $$

Doubling the lane rate doubles $f_N$, so $\\ell_{max}$ falls by a factor between $\\sqrt2$ (skin-limited) and 2 (dielectric-limited) — in practice about 1.7-1.9× per generation, matching the ~3 m to ~2 m to ~1 m trend. The slider widget in [[scaleup]] illustrates this.

### Energy per bit: why optics lose at short range
Electrical SerDes energy is roughly constant in distance for short reach, ~2-5 pJ/bit at VSR. An optical link adds E/O and O/E conversion, a laser (wall-plug efficiency 10-30%), a modulator driver, TIA and, for DSP modules, ~5-6 pJ/bit of DSP:

$$ E_{opt}\\approx E_{SerDes}^{host} + E_{DSP} + E_{driver} + E_{laser} + E_{TIA} \\approx 12\\text{-}20\\ \\mathrm{pJ/bit}\\ \\text{(pluggable)} $$

versus ~3-6 pJ/bit for CPO. Hence the optics-vs-copper break-even is set where copper's required retimer/equalization energy (which rises roughly $\\propto$ loss in dB) exceeds the optics fixed energy, near 1-3 m at 224G for active cables, and shorter at 448G.

### Frontier
- **Flyover and near-chip copper** (cable directly from package) to remove PCB loss.
- **Microring/CPO scale-up:** Ayar Labs, Lightmatter, Celestial AI (acquired by Marvell, announced Dec 2025) and others target optical chiplets at 1+ Tb/s/mm shoreline.
- **Open problem:** whether optics' reliability and yield match copper at 10^5-10^6 links.

### Reliability angle
Link flap rates are typically far higher for optics than copper; at fleet scale this means more job interruptions and more operator work, a hidden cost that favors copper wherever the reach works. Hyperscalers report optical modules as a leading hardware cause of network incidents (qualitative, from published reliability studies).

Reach is also a thermal and mechanical issue: shorter cables mean tighter rack packing, thicker manifolds and higher weight density, so copper's advantage is paid for in facility design.`}});

N({id:'active-copper-cables', parent:'copper-vs-optics-reach', ord:0, title:"Retimers and active electrical cables", short:"Extending copper from 1 m to 5-7 m with DSP retimers in the connector: Credo, Astera Labs, Marvell.", tags:"AEC active electrical cable retimer Credo Astera Labs DSP copper PCIe CXL",
levels:{
simple:`A retimer is a small chip that listens to a faded, smeared signal, works out what bits were sent, and re-transmits them clean and sharp. Putting one in each end of a copper cable turns a one-meter passive cable into a five-to-seven-meter active one, still far cheaper and more reliable than fiber. The price is a few watts of heat and a bit of added delay. Active cables fill the gap between racks that are too far apart for plain copper but too close to justify lasers.`,
grad:`### What it is
An **active electrical cable (AEC)** embeds a retimer/DSP in each connector (OSFP/QSFP-DD, sometimes with gearbox). It equalizes and re-clocks both ends, giving **5-7 m** at 800G, with thinner (30-32 AWG) cable than a passive DAC of the same reach.

### Where used
- **Scale-out:** ToR-to-server and adjacent-rack links at 400G/800G Ethernet (hyperscale back-end networks, e.g., Amazon and others as the largest AEC buyers).
- **Scale-up:** retimers on PCIe/CXL and NVLink-class links; Astera Labs' Scorpio fabric and Aries retimers for PCIe 5/6 in GPU servers.

### Economics and trade-offs
- Power: ~10-15 W per 800G cable pair, below DSP optics but above passive copper.
- Latency: +~10-30 ns per retimer.
- Cost: about 1/2 to 1/3 of optics for equal reach.
- Reliability: no lasers; failure rates close to passive.
- Cable thickness/bend radius improvements relieve rack airflow and manifold space.

### Vendors
Credo (dominant AEC supplier at hyperscale), Marvell, Broadcom and MaxLinear (DSPs), Astera Labs; cable assemblers Amphenol, Luxshare, Molex, TE.

### Why it matters for the optics story
AEC lets operators put off optics at 1.6T (224G/lane) for short reach; the 448G generation likely closes the AEC gap again, accelerating CPO. This is a recurring theme in the debate over whether Chinese transceiver makers' growth is exposed to copper substitution ([[transceiver-supply]]).

### Who buys
Hyperscalers adopted AEC for in-row and adjacent-rack links because it saves 30-50% of power versus optics at ~1/2 the cost, and the cables are thin enough to ease rack airflow and manifold routing.`,
deep:`### Retimer signal chain
A retimer contains an RX analog front-end, ADC, DSP equalizer (FFE/DFE), CDR, and TX driver, splitting the channel into two shorter segments, each with its own equalization budget. If a channel of total loss $L$ would exceed the budget $L_{max}$, a retimer in the middle allows

$$ L_{total} \\le 2L_{max} - \\text{(retimer penalty)} $$

so reach nearly doubles per retimer per direction, minus a penalty from added jitter and residual noise. The noise is *reset* (not accumulated like an analog repeater) because the retimer slices symbols, so errors do not compound except at FEC boundaries; FEC can be terminated or passed through.

### Power and thermal
At 224G/lane, DSP retimers need ~1-2 W per lane; an 8-lane AEC end draws 8-15 W, mostly in the connector backshell, which has limited heat dissipation and sits in the airflow. Hence liquid-cooled racks need AEC end thermal design.

### Frontier
- Linear receive optics (LRO) and LPO eliminate DSPs in optics; AEC competes by retaining DSPs but within copper ([[dsp-vs-lpo]]).
- 448G-per-lane PHYs and **PAM6** (proposed) are research-stage; AEC reach at 448G may fall to ~2 m.
- Retimer-based **CXL/PCIe 6 over cable** to pool memory across racks.

### Standards and interoperability
AEC modules follow IEEE 802.3 electrical interfaces and MSA form factors (OSFP, QSFP-DD), so a switch port cannot tell AEC from optics. Interop issues arise from host SerDes equalization settings and from FEC termination: whether the retimer terminates FEC (adding ~100 ns) or passes it through changes both latency and error multiplication.

### Market shape
Credo's AEC revenue grew several-fold in 2024-26 on hyperscaler Ethernet back-end builds; competing entrants include Marvell, Broadcom-linked cable makers, and Chinese suppliers. The competitive moat is DSP power efficiency and cable-assembly quality rather than IP exclusivity.

### Where it stops
At 448G per lane the reach of passive copper shrinks below ~1 m and AEC reach to ~2-3 m, so the technology's long-run role depends on whether lane rates stay at 224G for several years.`},
policy:{who:`Credo leads AEC (largest customers hyperscalers, reported Amazon and others); Marvell, Broadcom, MaxLinear in DSP; Astera Labs in PCIe/CXL retimers.`,choke:`Mixed-signal 224G DSP talent and TSMC N5/N3 capacity.`,china:`Chinese cable assemblers (e.g., Luxshare) are major volume producers; domestic retimer DSP lags the 224G frontier.`,controls:`Not specifically controlled; tariffs apply to Chinese-assembled cables.`}});

N({id:'infiniband-vs-ethernet', parent:'network', ord:0, title:"InfiniBand vs Ethernet for AI back-end networks", short:"Lossless credit-based IB versus RoCE Ethernet with adaptive routing: why Ethernet is winning share.", tags:"InfiniBand Ethernet RoCE Spectrum-X Quantum Tomahawk lossless congestion control NCCL",
levels:{
simple:`AI training sends giant, bursty, perfectly synchronized waves of data between GPUs. Any packet that gets lost or delayed holds up thousands of chips. Two network families compete. InfiniBand was designed for supercomputers: it never drops packets, because senders wait until receivers have room. Ethernet was designed for the internet: it is cheap and universal, but drops packets under load. AI-tuned Ethernet adds tricks to behave like InfiniBand. For years NVIDIA's InfiniBand ruled AI clusters; since 2024-25, tuned Ethernet has taken most new deployments.`,
grad:`### InfiniBand
- Native lossless fabric: credit-based link-level flow control, hardware RDMA, a centralized subnet manager, adaptive routing, and **SHARP** in-network reduction.
- NVIDIA Quantum-2 (NDR, 400G, 64 ports) and Quantum-X800 (XDR, 800G, 144 ports in 115 Tb/s, with CPO versions).
- Strength: predictable latency, mature NCCL tuning; weakness: single vendor (NVIDIA/Mellanox), cost, and less general operational tooling.

### Ethernet for AI
- **RoCEv2** (RDMA over Converged Ethernet) with PFC/ECN/DCQCN for congestion control.
- **NVIDIA Spectrum-X** (Spectrum-4/5 switches + BlueField/SuperNIC): per-packet adaptive routing, congestion control, telemetry; NVIDIA claims ~95% effective bandwidth vs ~60% for plain Ethernet (vendor claim).
- **Broadcom Tomahawk 5 (51.2T) and 6 (102.4T), Jericho3-AI/4:** Arista, Cisco, Juniper (HPE) and white-box ODMs (Celestica, Accton). Meta, Oracle, xAI (Colossus on Spectrum-X) and many hyperscalers run Ethernet back-ends.
- **Ultra Ethernet** ([[ultra-ethernet]]) standardizes a new transport.

### Market
By 2025, analysts (Dell'Oro and others) reported Ethernet leading AI back-end switch revenue growth, with InfiniBand still large in NVIDIA-centered builds; NVIDIA's networking revenue itself includes both (and exceeded ~$10B/quarter in 2025-26).

### Choice drivers
Vendor diversity, operator skills, optics ecosystem and cost; for frontier scale-out, operators care about tail latency, congestion behavior under all-to-all, and failure recovery. See [[fat-tree-rail]] for topologies.

### Total cost angle
Ethernet's ecosystem advantage shows in optics and switch pricing: merchant silicon from several vendors, abundant 800G/1.6T optics, and mature management tooling. InfiniBand can be cheaper per effective bit when its SHARP and adaptive routing reduce the number of switch tiers or the required oversubscription, so TCO comparisons depend on workload and scale.`,
deep:`### Why loss matters: the all-reduce critical path
In a synchronous collective, the completion time is the *maximum* over participants. If the packet-drop probability per flow-chunk is $p$ and the retransmit timeout is $T_{rto}\\gg$ chunk time $t_c$, the expected delay per collective for $n$ concurrent flows is

$$ \\mathbb{E}[\\Delta t] \\approx \\left(1-(1-p)^{n}\\right) T_{rto} $$

With $n\\sim10^4$ flows and even $p=10^{-5}$, nearly 10% of collectives incur a timeout of hundreds of µs-ms. Hence lossless link-level flow control (IB credits, or Ethernet PFC with its deadlock and head-of-line hazards) or fast per-packet recovery.

### Load balancing
Classical ECMP hashes each flow to one path; AI traffic has few, very large (elephant) flows, producing hash collisions and hot links that cap effective bandwidth near 50-60% of line rate. Remedies: **adaptive routing / packet spraying** (per-packet or flowlet), requiring NIC reordering support; **rail-optimized topologies** that keep flows local ([[fat-tree-rail]]); and centralized scheduling.

### Congestion control
DCQCN reacts to ECN marks with rate cuts on millisecond control loops, too slow for µs-scale bursts. New approaches: receiver-driven credit (NDP/Homa-style), telemetry-based (Google Swift), and UEC's UET with selective retransmit and multipath.

### Frontier
- 102.4T switches with 200G SerDes allow 2-tier fabrics for ~16k-65k GPUs at 800G, cutting hops.
- Convergence: Ethernet gains IB-like features; IB gains Ethernet-like openness (Spectrum-X also supports other vendors' NICs partially).
- Scale-across Ethernet (Spectrum-XGS, Jericho4) for multi-campus training ([[gw-campus]]).

### Decision factors in 2026
Operators weigh (i) existing Ethernet operations skills, (ii) vendor concentration, (iii) tail-latency of collectives at scale, and (iv) roadmap alignment with NVIDIA's rack-scale systems. Frontier labs training on NVIDIA GPUs commonly use whichever NVIDIA-supported fabric their cloud partner provides; custom-silicon builders (Google, Amazon) use their own fabrics.

### Measurement
Published collective benchmarks (NCCL all-reduce and all-to-all busbw vs message size) are the standard comparison, with caveats about topology and tuning.`},
policy:{who:`NVIDIA (Mellanox) dominates InfiniBand and has a large Ethernet position; Broadcom leads merchant Ethernet silicon (Tomahawk/Jericho); Arista, Cisco, Juniper (HPE), Celestica, Accton as system makers; Marvell and Nokia in niches.`,choke:`51.2T/102.4T switch ASICs (TSMC N5/N3), 200G SerDes, and optics supply.`,china:`Huawei (CloudEngine, HiSilicon switch ASICs), H3C, Ruijie, ZTE and Centec build Ethernet fabrics; Huawei supports UB/RoCE; domestic switch ASICs lag 51.2T at volume.`,controls:`Switch ASICs over certain throughput/performance parameters fall under ECCN 5A002/3A001 license policies for some destinations; NVIDIA's InfiniBand adapters/switches were not generally controlled but large-scale shipments to restricted entities face end-use rules.`}});

N({id:'ultra-ethernet', parent:'infiniband-vs-ethernet', ord:0, title:"Ultra Ethernet (UEC) transport", short:"An open, packet-sprayed, selective-retransmit transport meant to replace RoCE for AI and HPC.", tags:"Ultra Ethernet Consortium UEC UET packet spraying selective retransmit congestion RoCE successor 1.0",
levels:{
simple:`Today's AI Ethernet networks reuse a protocol (RoCE) invented for storage that struggles when thousands of chips send at once. The Ultra Ethernet Consortium, a group including AMD, Arista, Broadcom, Cisco, HPE, Intel, Meta and Microsoft, wrote a replacement. It spreads each message across many network paths at once, resends only the pieces that got lost, and adjusts speed quickly when traffic jams appear. The result is meant to behave like a purpose-built supercomputer network while remaining standard, multi-vendor Ethernet.`,
grad:`### Status
UEC formed in 2023 under the Linux Foundation; the **1.0 specification was released in June 2025**, covering the full stack (physical, link, transport, software APIs such as libfabric).

### Core features
- **Ultra Ethernet Transport (UET):** connectionless, ordered and unordered delivery semantic options, up to ~1M endpoints.
- **Packet spraying:** each packet of a flow may take a different path (multipath), with out-of-order placement at the NIC.
- **Selective retransmit:** only lost packets retried (vs go-back-N in RoCE).
- **Congestion control:** sender- and receiver-based schemes, using telemetry/INT-like signals.
- **Link-level improvements:** Link-Level Retry (LLR), credit-based flow control (CBFC), and packet-trimming options to avoid timeouts.
- **Security:** in-network encryption/authentication for multi-tenant.

### Implementation reality
UET requires NICs with substantial packet-reordering logic and switches with multi-path support; first products (AMD Pollara 400 AI NIC; Broadcom Thor Ultra 800G NIC; others) appeared 2025-26. NVIDIA supports UEC-compatible features in Spectrum-X but pursues its own stack.

### Interaction with scale-up
UEC targets scale-out. Scale-up Ethernet efforts (ESUN, SUE) are separate but may share PHY and some link-layer ideas ([[ualink-esun]]).

### Open questions
Whether UEC achieves multi-vendor interoperability at 100k+ endpoints; how much of RoCE's installed base migrates; and real-world gains over tuned Spectrum-X.

### Business context
UEC members include AMD, Arista, Broadcom, Cisco, Eviden, HPE, Intel, Meta, Microsoft and Oracle, with membership well over 100 companies by 2025. NVIDIA joined later; its own Spectrum-X is evolving toward UEC-compatible features, a hedge that keeps the ecosystem from fragmenting.

Early deployments emphasize AI training back-ends and HPC; storage and front-end networks remain on conventional Ethernet.`,
deep:`### Why multipath and trimming work
For a fat-tree with $k$ equal-cost uplinks, per-flow ECMP hashing leads to a maximum link load that, for $n$ flows of equal rate onto $k$ links, grows like $\\sim n/k + \\sqrt{(n/k)\\ln k}$ balls-into-bins behavior; with few large flows the *relative* imbalance is large. Per-packet spraying makes the load across links statistically uniform with variance $O(1/\\sqrt{\\text{packets}})$, but reorders packets, so the receiver must place data by address (RDMA write semantics tolerate this; message completion is signaled when all bytes arrive).

### Trimming
When a switch buffer overflows, instead of dropping a packet it can *trim* the payload and forward only the header at high priority; the receiver then requests an immediate retransmit of exactly that packet, giving loss detection in one RTT (~µs) instead of a timeout ($\\gg$ RTT). Retransmit delay drops from $T_{rto}$ to $\\approx RTT$.

### Congestion-control stability
Control-loop stability requires feedback delay $\\tau$ smaller than the system time constant; for fabrics with ~2-5 µs RTT and message sizes of MBs, window-based receiver credit (like Homa/ExpressPass) gives near-zero queueing, which UET includes as an option.

### Frontier (2025-26)
- Interoperability plug-fests; endpoint scale and key management for encryption at line rate.
- Scale-across (inter-campus) transport extensions with long RTT.
- Integration with in-network compute (collectives offload) which UEC has put on its roadmap but not in 1.0.

### What to watch
Whether production-scale clusters (50k+ endpoints) run UET in 2026-27, how NIC reorder buffers scale, and how multi-vendor interoperability testing (plug-fests) goes. Real deployments will also reveal whether packet spraying plus selective retransmit beats tuned RoCE with adaptive routing by a margin that justifies migration.

### Encryption and multi-tenancy
UEC defines in-transport security domains so a shared fabric can isolate tenants without a separate IPsec layer; line-rate AES-GCM in the NIC costs die area and ~10-20% of NIC power (est.), one reason early NICs make security an option rather than default.

### Metrics
The consortium's performance goals are tail-latency of collectives at 100k+ endpoints and goodput under incast; reported benchmark methodology will matter as vendors publish results.`}});

N({id:'fat-tree-rail', parent:'network', ord:1, title:"Fat-tree and rail-optimized topologies", short:"Clos switch fabrics sized by radix: 2 tiers for ~10k GPUs, 3 for 100k+, wired by \"rail\" to cut hops.", tags:"fat tree Clos leaf spine rail-optimized topology radix oversubscription dragonfly multi-plane",
levels:{
simple:`To connect thousands of GPUs so that any pair can talk at full speed, networks are built in layers: GPUs plug into "leaf" switches, leaf switches plug into "spine" switches above them, and big clusters add a third layer. The shape is called a fat tree because links get thicker toward the top. In AI clusters, wiring is planned by "rail": the first GPU in every server connects to the same switch, the second to another, and so on, so that GPUs doing the same job talk through just one switch hop.`,
grad:`### Clos/fat-tree sizing
With switches of radix $k$ (ports) and non-blocking design:
- **2-tier (leaf-spine):** each leaf uses $k/2$ down, $k/2$ up: supports $k^2/2$ endpoints.
- **3-tier:** supports $k^3/4$ endpoints.

| Switch | Radix | 2-tier | 3-tier |
|---|---|---|---|
| 51.2T at 400G | 128 | 8,192 | 524,288 |
| 51.2T at 800G | 64 | 2,048 | 65,536 |
| 102.4T at 800G | 128 | 8,192 | 524,288 |
| 102.4T at 1.6T | 64 | 2,048 | 65,536 |

Using lower per-port speed with higher radix ("breakout") is how clusters reach 100k+ GPUs with 2-3 tiers.

### Rail-optimized
In an 8-GPU server, NIC $i$ of every server connects to leaf (rail) $i$. Traffic between same-index GPUs across servers (the pattern of data-parallel all-reduce when NCCL rings are mapped across rails) stays at one switch hop; intra-server traffic uses NVLink. This limits spine load. Variants: rail-only, multi-plane (separate independent fabrics per NIC to improve resilience and reduce switch tiers), and "rail-optimized + pods."

### Oversubscription
Training fabrics are usually 1:1 at the leaf-spine level inside a pod, with 2:1-8:1 oversubscription at higher tiers or between pods, relying on job placement and parallelism mapping.

### Alternatives
**Dragonfly(+)** and torus (Google TPU ICI) reduce switch count and cost but need adaptive routing and topology-aware scheduling.

### Transceiver count
A 3-tier non-blocking fabric needs 3 links per endpoint (NIC-leaf, leaf-spine, spine-superspine), i.e., ~6 transceivers per GPU if all optical (fewer if NIC-leaf links use copper). For 100k GPUs that is ~0.3-0.6M+ modules ([[transceivers-800g-1p6t]]).`,
deep:`### Counting
A non-blocking 3-level fat tree built from $k$-port switches has $k^3/4$ hosts, $5k^2/4$ switches, and $3k^3/4$ links (host-leaf + leaf-agg + agg-core). Switch count per host: $5/k$; cost per host scales as $\\propto 5/k$ in switches but each link needs two transceivers, so transceivers per host $\\approx 6\\times(1\\text{ if optical at all tiers})$. Higher radix lowers tiers and switch count dramatically, which is why SerDes speed and radix drive fabric economics: a 102.4 T switch can be 512×200G or 128×800G or 64×1.6T.

### Bisection and oversubscription
For oversubscription ratio $\\rho = B_{down}/B_{up}$ at a tier, worst-case all-to-all throughput per host is $B_{host}/\\rho$ across that tier. LLM training collectives mapped hierarchically (tensor parallel inside NVLink, pipeline across racks, data parallel across pods) need only $\\sim$ gradient sync bandwidth across higher tiers, so $\\rho>1$ above leaf is tolerable but MoE all-to-all across pods suffers ([[bisection-bandwidth]]).

### Failure and path diversity
With $n_{up}$ uplinks per leaf, a single link failure reduces leaf bandwidth by $1/n_{up}$; with multi-plane designs (e.g., 4 planes), one plane failure leaves 75% bandwidth rather than a total rail loss.

### Frontier
- **Multi-plane + 102.4T switches** to collapse 3-tier into 2-tier at ~16k+ GPUs.
- **Optical circuit switches** (Google Jupiter/TPU) for reconfigurable topology.
- Topology-aware scheduling and NCCL algorithm selection (tree, ring, NVLS) co-designed with the fabric.

### Worked example
A 100k-GPU cluster with 800G NICs and 64-port 800G switches needs a 3-tier fabric (64-port 3-tier supports 65,536 endpoints at 800G, so 128-port 400G breakout or 102.4T switches in 128 x 800G configuration are used). With 128-port switches at 800G: 2-tier supports 8,192 GPUs per pod; 3-tier supports 524,288, so ~100k GPUs fit with partial population, 3 links per GPU and ~5,000 switches. Each switch-to-switch link is two 800G optical modules, so the transceiver bill dominates fabric power: ~100k x 3 x 2 = 600k modules at ~15 W = ~9 MW, ~1% of a 1 GW campus but ~10-15% of its networking capex.`}});

N({id:'bisection-bandwidth', parent:'network', ord:2, title:"Bisection bandwidth and collective cost", short:"Min-cut bandwidth of a fabric and how all-reduce, all-to-all and pipeline traffic stress it.", tags:"bisection bandwidth all-reduce all-to-all collective cost alpha-beta model oversubscription ring tree",
levels:{
simple:`Imagine cutting a network into two equal halves and counting how much traffic can cross the cut at once. That number is the bisection bandwidth, the network's worst-case capacity when everyone in one half talks to someone in the other half. AI jobs create this kind of traffic: during training all GPUs must share their results with all others. If the bisection bandwidth is too low, GPUs sit idle waiting for the network. Network designers compare how much data each GPU generates against the bisection bandwidth available per GPU.`,
grad:`### Definition
Bisection bandwidth = minimum aggregate bandwidth across any cut dividing the endpoints into two equal sets. For a non-blocking network of $N$ endpoints each with injection bandwidth $B$: $B_{bis}=NB/2$.

### Collective patterns and demand
- **Data-parallel all-reduce:** each GPU sends/receives ~$2S(p-1)/p\\approx 2S$ for gradient size $S$ per step. Bandwidth per GPU $B$ governs time $\\approx 2S/B$, independent of cluster size (ring or tree). Gradients bf16 for a 70B-parameter model: ~140 GB per replica (sharded across the tensor/pipeline domain reduces per-GPU volume).
- **Tensor parallel:** all-reduce per layer, many small messages, very latency- and bandwidth-sensitive: kept inside NVLink.
- **Expert-parallel all-to-all (MoE):** each GPU exchanges data with all others; the demand crosses the bisection, so bisection bandwidth per GPU matters most.
- **Pipeline parallel:** point-to-point activations between adjacent stages, low volume.

### Practical numbers
- Back-end NIC per GPU: 400-800 Gb/s (50-100 GB/s) vs NVLink 1.8 TB/s, a ~18-36× gap; this ratio fixes which parallelism goes where.
- Overlap of communication with compute hides collectives if comm time < compute time per microbatch.

### Metric caution
Bisection bandwidth hides latency, congestion and failures; "effective" bandwidth under real collectives is typically 60-95% of nominal, depending on routing ([[infiniband-vs-ethernet]]).

### Worked example
Consider 64 GPUs per rail pod with 400 Gb/s NICs: injection per GPU is 50 GB/s; non-blocking bisection is $64 \\times 50/2=1.6$ TB/s. A data-parallel all-reduce of 10 GB of gradients per GPU takes about $2S/B=0.4$ s at full bandwidth; if the fabric is 2:1 oversubscribed at the spine, expect ~0.8 s for the cross-pod portion, which must hide behind the backward pass compute (often ~1-2 s per step).`,
deep:`### Alpha-beta cost model
For $p$ ranks and message size $S$ bytes with per-hop latency $\\alpha$ and inverse bandwidth $1/B$:

$$ t_{ring}=2(p-1)\\alpha + \\frac{2(p-1)}{p}\\frac{S}{B},\\qquad t_{tree}\\approx 2\\log_2 p\\,\\alpha + 2\\frac{S}{B} $$

(for pipelined binary trees). The ring is bandwidth-optimal but latency scales with $p$; trees are latency-optimal. NCCL chooses by size and topology. With in-network reduction (SHARP / NVLS), data traverses the network once up and once down, giving ~$S/B$ effective and halving traffic.

### All-to-all and the bisection bound
In all-to-all among $p$ ranks each sending $S/p$ to every other, the volume crossing a balanced bisection is $S p/4$ in each direction, so

$$ t_{a2a}\\ \\ge\\ \\frac{S p/4}{B_{bis}} = \\frac{S p/4}{pB/2}\\cdot\\frac{1}{\\rho} = \\frac{S}{2B}\\rho $$

per direction, where $\\rho$ is oversubscription. For MoE layers with top-$k$ routing across $E$ experts, volume per token is $k\\cdot d_{model}$ activations twice (dispatch and combine). Large expert-parallel degrees therefore demand NVLink-class bisection, a main justification for 72-GPU domains and for DeepSeek-style communication-efficient routing.

### Frontier
- Overlap and "communication-free" algorithms (DualPipe, zero-bubble pipelines).
- FP8/FP4 communication compression.
- Topology-aware expert placement; scale-across training using hierarchical all-reduce with low inter-site bandwidth ([[gw-campus]]).

### Practical heuristic
Designers target a communication-to-computation ratio below ~30% of step time, then overlap. Hierarchical collectives (reduce-scatter inside NVLink, all-reduce across rails, all-gather inside NVLink) cut cross-rail traffic by the NVLink domain size (8 or 72), which is why scale-up domain growth reduces scale-out bandwidth demand per GPU.

### Caveats on the metric
Bisection assumes uniform traffic and perfect routing. Real jobs are placed to keep heavy communicators close, so effective cut bandwidth seen by a job depends on placement algorithms and failures: a link-down event in a 1:1 fabric makes it effectively oversubscribed until repair.


### Link to topology choice
Torus and dragonfly topologies trade bisection per cost: a 3D torus of $N$ nodes has bisection $\\propto N^{2/3}$ links, much lower than a fat-tree's $\\propto N$, which is acceptable for stencil-like or nearest-neighbor traffic but poor for all-to-all MoE. Google's TPU pods accept this with optical reconfiguration and topology-aware sharding.`}});

N({id:'transceivers-800g-1p6t', parent:'network', ord:3, title:"800G and 1.6T optical transceivers", short:"Pluggable modules: lanes, form factors, power, and the shipments that make them the AI network bill of materials.", tags:"transceiver 800G 1.6T OSFP QSFP-DD DR8 FR4 VCSEL EML silicon photonics module shipments",
levels:{
simple:`A transceiver is a thumb-sized module that plugs into a switch or network card. Inside, a laser and a modulator turn the electrical signals into pulses of light for a fiber, and a detector at the other end turns them back. A 800G module carries eight lanes of 100 gigabits; a 1.6T module eight lanes of 200. Big AI clusters need hundreds of thousands of them, each drawing 15 to 30 watts, so they are a large cost and power item, and demand for them has grown faster than almost any other component.`,
grad:`### Module types
- **Form factors:** OSFP (preferred for 800G/1.6T, integrated heat sink for 15-30 W) and QSFP-DD (800G, backward-compatible with 400G); also OSFP-XD/other for 3.2T work.
- **800G:** 8 × 100G (SR8/DR8/2×FR4/2×DR4) or 4 × 200G.
- **1.6T:** 8 × 200G PAM4 (DR8, 2×FR4); the 2025-26 volume ramp; 3.2T (8×400G) in development (2027-28).

### Optics inside
- **Short reach (<100 m):** VCSEL multimode (SR8) at 50-100G/lane; power-efficient but limited reach and speed.
- **Parallel single-mode, 500 m (DR8):** 8 fibers, EML or silicon-photonics (SiPh) modulators with an external CW laser ([[lasers-sip]]).
- **2 km (FR4):** 4 wavelengths on duplex fiber (CWDM) with EMLs.
- **Electronics:** DSP retimer (~5-8 W at 1.6T) or linear drivers ([[dsp-vs-lpo]]).

### Power and thermal
~14-16 W for 800G DSP optics, 25-30 W for 1.6T; the cages are the hottest spot on air-cooled switches, which pushed switch makers to liquid-cooled faceplates for 1.6T.

### Volumes and market
- 800G+ module shipments grew roughly several-fold per year in 2024-26; 1.6T entered volume in 2026. Industry trackers (LightCounting, Cignal AI, Yole) reported datacom Ethernet transceiver sales growing >100% in 2025-26 (see forecasts as est.).
- Supply is concentrated: Innolight, Eoptolink, Coherent, Fabrinet-built modules for NVIDIA, Cisco/Acacia, Broadcom-linked, Source Photonics, Hisense, Accelink, plus Lumentum and Chinese laser suppliers ([[transceiver-supply]]).

### Key ratio
Roughly 1.5-3 optical modules per GPU in a 3-tier InfiniBand/Ethernet cluster, down toward ~1-2 with 2-tier fabrics and copper NIC links.

### Cost
Prices fell from ~$1,000+ per 800G module in 2023 to several hundred dollars at volume by 2026 (est.), with 1.6T modules at a premium of ~1.6-2x per module but a lower cost per bit.`,
deep:`### Link budget
For a DR8 link with launch power $P_{tx}$ (dBm), fiber/connector loss $L$, and receiver sensitivity $P_{sens}$ at required BER (pre-FEC ~$2\\times10^{-4}$):

$$ P_{tx} - L - \\mathrm{TDECQ}\\ \\ge\\ P_{sens} + M $$

with TDECQ (transmitter dispersion eye closure for PAM4) penalty ~2-3 dB and margin $M$; typical 500 m DR link loss budget ~3-4 dB. PAM4's three eyes impose both SNR and linearity requirements on the driver, modulator and TIA.

### Modulation physics
- **EML (electro-absorption modulated laser):** InP monolithic DFB + EAM; high output, ~100G-200G/lane at wavelengths 1310 nm; temperature-sensitive.
- **SiPh MZM:** carrier-depletion phase shifters, $V_\\pi L\\sim 1$-$2$ V·cm, requires 2-4 V drive at 200G with traveling-wave electrodes; bandwidth limited by RC and electrode loss, motivating thin-film lithium niobate (TFLN) and plasmonic/hybrid alternatives at 400G/lane.
- **Detection:** Ge-on-Si or InGaAs PIN photodiodes (~50 GHz+ bandwidth) with TIA.

### 400G/lane challenge
Doubling baud rate to ~226 GBd (PAM4) requires ~110+ GHz of electro-optic bandwidth. EML bandwidth tops out near ~110 GHz in research; TFLN modulators (>100 GHz, low $V_\\pi$) and InP/polymer hybrids are candidates; electronic DSP gets hotter. Parallelism (more fibers) or WDM (CWDM8/LWDM) offers the alternative path at 3.2T.

### Reliability
Laser failure (FIT rates ~10-100 per laser at operating temperature) and connector contamination dominate; with $10^6$ modules at 100 FIT, expected failures $\\approx 10^6\\times10^{-7}\\ \\mathrm{h^{-1}}\\approx 0.1$/h, i.e., a few per day, which is why checkpointing ([[checkpointing]]) and spares matter.

### Test and yield
High-speed module testing (eye diagrams, TDECQ, pre-FEC BER at temperature) dominates cost at 200G/lane; Chinese module makers' test automation is a competitive advantage. Burn-in and temperature cycling are used to screen early failures because field replacement at scale is operationally expensive.

### Thermal envelope
A 1.6T OSFP at ~25-30 W in a 32-port 1U switch means ~800-1,000 W of module heat in the faceplate alone, beyond what simple air cooling handles; switch vendors added heat-sink fin designs and liquid-cooled cages, and this thermal limit is a driver for LPO and CPO.`}});

N({id:'dsp-vs-lpo', parent:'transceivers-800g-1p6t', ord:0, title:"DSP optics vs linear drive (LPO/LRO)", short:"Drop the DSP to save 30-50% module power: what you give up in reach, interop and debuggability.", tags:"LPO LRO linear pluggable optics DSP retimed module power TIA driver host SerDes",
levels:{
simple:`Most optical modules contain a powerful signal-cleaning chip, a DSP, that makes sure the light signal arrives clean no matter how messy the electronics around it are. That chip uses a lot of the module's power. Linear-drive optics remove it and rely on the switch chip itself to do the cleaning. This saves much of the module's power and lowers cost and delay. The catch is that now the switch, the module and the cable all have to be carefully matched, and when a link misbehaves it is harder to say who is to blame.`,
grad:`### Architectures
- **DSP-retimed (standard):** module has a DSP that equalizes/re-clocks both electrical and optical sides; isolates host from line.
- **LRO (linear receive optics):** DSP only on the transmit path (or only the host-to-module direction); receive path linear.
- **LPO (linear pluggable optics):** no DSP; module has linear driver and TIA; host SerDes provides equalization for the entire electro-optical channel.
- **CPO** takes the linear idea further by shortening the electrical channel to millimeters ([[co-packaged-optics]]).

### Power
800G: DSP ~14-16 W vs LPO ~8-10 W; 1.6T: ~25-30 W vs ~12-15 W (est.). Latency drops by tens of ns.

### Constraints
- Host SerDes must have **long-reach** equalization capability, and the module's linearity and noise budget are tight (host-module-host interoperability is a spec burden; standards body MSA "LPO MSA" published specs in 2024-25).
- Short reach only: typically ≤ 500 m (DR), with lower margin in 224G.
- Debuggability: no module-level eye/diagnostics from a DSP; fault isolation is harder.
- Switch SerDes at 224G is more difficult and power-hungry when it must handle both PCB and optics.

### Adoption
Broadcom and Cisco/Arista promoted LPO/LRO for AI back-ends; hyperscaler adoption was cautious at 100G/lane and is revisited at 200G/lane, where DSP-free optics are much harder. NVIDIA chose CPO rather than LPO.

### Economics
Removing the DSP removes a ~$30-60 chip (est.) and its heat, but adds host SerDes complexity and interop validation costs borne by switch vendors.

In short: LPO trades 30-50% less module power and lower latency for interoperability risk, narrower reach, and a harder host SerDes, which is why adoption has been selective.`,
deep:`### Why 224G makes linear harder
A linear channel's total electrical-to-electrical loss and noise must be handled by the host DSP. With a channel SNR budget (see [[si-224g-channel]]), the module contributes TIA input-referred noise, driver nonlinearity (harmonic distortion), and modulator nonlinearity (sinusoidal MZM transfer). For PAM4 with an MZM biased at quadrature, the transfer is

$$ P_{out}=\\frac{P_0}{2}\\left[1+\\sin\\left(\\frac{\\pi V}{V_\\pi}\\right)\\right] $$

so nonlinear compression of outer levels requires either predistortion (a DSP function) or a small-signal swing ($V\\ll V_\\pi$) that sacrifices OMA. At 200G, bandwidth roll-offs of driver, modulator and TIA add ISI the host must equalize; each dB of added noise from a linear module costs host power through additional taps.

### System energy accounting
$$ E_{link} = E_{host\\,SerDes}(L_{total}) + E_{module} $$

Moving the DSP out saves $E_{DSP}\\approx5$-$6$ pJ/bit but raises $E_{host}$ since long-reach equalization rises faster than linearly in loss. Net saving at 100G/lane was ~30-50%; at 200G/lane estimates shrink to ~20-30% unless the optical channel is exceptionally clean.

### Frontier
- **Partial-DSP** and "half-retimed" modules.
- **LPO in scale-up** where reach is under 10 m.
- Silicon-photonic modulators with built-in linearization; TFLN.

### Standardization status
The LPO MSA published electrical and optical specifications for 100G/lane and discussed 200G/lane; OIF and IEEE 802.3dj consider linear receive interfaces. Hyperscalers ran LPO pilots in 2024-25, but most 800G deployment remained DSP-based because of interoperability and debuggability concerns.


### Where LPO fits best
Short, controlled links (within a data hall, <100 m) with a single vendor's switch and module pairing, e.g., scale-out leaf-to-server where the same operator controls both ends. For long reach and multi-vendor environments the DSP's isolation is worth its power.

### Research direction
Hybrid designs keep a lightweight, low-power DSP (partial equalization, reduced FEC) and adaptive equalization in the host, aiming for the middle of the power-versus-margin curve. At 400G/lane, analog-only linear paths are unlikely to close the link budget, so DSP-free designs may be confined to short reach or to co-packaged architectures.`}});

N({id:'co-packaged-optics', parent:'network', ord:4, title:"Co-packaged optics (CPO)", short:"Moving the optical engine next to the switch die: 3-5 pJ/bit, fewer lasers, new serviceability problems.", tags:"CPO co-packaged optics Quantum-X Photonics Spectrum-X Photonics Tomahawk 6 Davisson micro-ring COUPE external laser",
levels:{
simple:`Today a switch chip sends its signals across the circuit board to plug-in optical modules at the front panel, and that trip burns a lot of power. Co-packaged optics puts the light-making and light-detecting chips right beside the switch chip, inside the same package, so the electrical path is a few millimeters instead of tens of centimeters. That saves power and allows more fibers to fit. The trade-off is that a failed laser can no longer be hot-swapped by pulling out a module, so reliability has to be much higher.`,
grad:`### Concept
Optical engines (OEs) containing modulators and photodetectors (silicon photonics) plus drivers/TIAs are placed on the same substrate as the switch ASIC. Lasers are typically **external laser sources (ELS)**, pluggable and serviceable on the front panel, connected via polarization-maintaining fiber.

### Products
- **NVIDIA Quantum-X Photonics (InfiniBand)** and **Spectrum-X Photonics (Ethernet)**: announced GTC 2025; micro-ring modulator (MRM) engines built with TSMC's COUPE platform; Quantum-X targeted late 2025, Spectrum-X in 2026. NVIDIA claims ~3.5× power efficiency and ~10× resilience vs pluggables (vendor claims).
- **Broadcom:** Bailly (TH5-based 51.2T) and **Davisson** (TH6, 102.4T, 2025), using 200G/lane engines.
- **Others:** Marvell (acquired Celestial AI, announced Dec 2025), Ayar Labs, Lightmatter, Cisco, Intel.

### Why CPO
- **Power:** ~3-5 pJ/bit vs ~12-20 pJ/bit pluggable at 1.6T; a 102.4T switch saves hundreds of watts to kW.
- **Density:** shoreline limits of pluggable faceplates.
- **Signal integrity:** short electrical reach (XSR/USR SerDes).
- **Fewer lasers:** one laser can feed many channels.

### Obstacles
- Serviceability and yield: a bad OE inside a $50k+ switch is a field failure.
- Thermal: the optical engine must stay near-stable temperature (microring sensitivity) beside a 1 kW ASIC.
- Test: known-good-die testing for photonic chips; fiber attach (V-groove, edge/ grating couplers) at scale.
- Ecosystem: supply chain and operators' tooling are pluggable-based.

### Timeline
Early volume in 2026 for scale-out switches; scale-up CPO (NVLink) expected 2027-28; pluggables remain the bulk of the market through 2027+.

Reliability is the gating issue: operators accept pluggable failure rates because modules are swappable, whereas a failed CPO engine can take out a whole switch unless lanes are redundant.`,
deep:`### Microring modulators
A microring of radius $R$ resonates at $\\lambda_m=n_{eff}L/m$ with $L=2\\pi R$. Free spectral range $\\mathrm{FSR}=\\lambda^2/(n_gL)$. Thermo-optic shift $d\\lambda/dT\\approx 0.08$ nm/K (silicon); a 1 K error detunes by 0.08 nm vs a linewidth of ~0.1 nm at $Q\\sim10^4$, so heaters with feedback hold resonance (~mW per ring), and control power per channel competes with the savings. In exchange, microrings give ~10 µm footprints and drive voltage ~1-2 V enabling dense WDM (8+ λ per fiber) and lower pJ/bit.

### Link energy
$$ E_{CPO}=E_{XSR\\,SerDes}+E_{driver}+E_{TIA}+E_{laser}/\\eta_{link}+E_{thermal} $$

with XSR SerDes ~1-2 pJ/bit, driver/TIA ~1-1.5, laser wall-plug divided by link efficiency ~1-2, thermal tuning ~0.2-0.5. Sum ~3-6 pJ/bit.

### Packaging
Fiber array attach requires sub-micron alignment; edge coupling uses mode converters (spot-size converters) with ~1-2 dB loss per facet; vertical coupling via gratings has ~2-3 dB loss and tighter wavelength tolerance. TSMC COUPE stacks an electronic IC on a photonic IC (SoIC-X hybrid bonding) and interposes with CoWoS, using processes shared with advanced packaging ([[hybrid]], [[cowos]]).

### Reliability model
If the CPO switch has $n$ optical channels each with failure rate $\\lambda_c$, the switch failure rate scales as $n\\lambda_c$; with 1,024+ channels, field replaceable units must be sub-assemblies, or **redundant lanes** (spare channels, remapping) must hide failures; this is the core CPO design question.

### Frontier
- Optical I/O chiplets on XPU packages for scale-up (Ayar Labs, Lightmatter Passage, Celestial AI's photonic fabric).
- Multi-wavelength comb lasers and quantum-dot lasers for lower laser power.
- Standardization: OIF CPO specs, OCP ELSFP.

### Market outlook
Analysts expect CPO to be a small share of switch ports through 2027 but to grow quickly once 400G/lane and scale-up use cases arrive. The first adopters are NVIDIA-centric AI back-ends where power and port density justify serviceability trade-offs; Ethernet operators with pluggable-heavy operations are slower to move.`},
policy:{who:`NVIDIA, Broadcom, Marvell, Cisco/Acacia, Intel (PIC heritage), startups Ayar Labs, Lightmatter, Celestial AI (now Marvell). Foundry: TSMC (COUPE), GlobalFoundries (Fotonix), Tower, AIM Photonics.`,choke:`TSMC SiPh/COUPE capacity and advanced packaging, plus laser supply for ELS (InP).`,china:`Chinese players (Innolight, HGTech, Accelink, Sanan, Huawei's own optics) develop CPO/silicon photonics; domestic foundry SiPh lines (CSMC-class and others) are earlier-stage.`,controls:`Photonic ICs per se are not under dedicated advanced-computing rules, but optics packaged with controlled switches/GPUs follow system controls; China's Ga/Ge/In export licensing affects InP/Ge inputs ([[lasers-sip]]).`}});

N({id:'lasers-sip', parent:'network', ord:5, title:"Lasers and silicon photonics", short:"EMLs, CW DFB lasers and VCSELs on indium phosphide; modulators and detectors on silicon: how light is made and encoded.", tags:"EML DFB VCSEL indium phosphide InP silicon photonics modulator germanium photodetector TFLN laser supply",
levels:{
simple:`Every optical link starts with a laser, a tiny semiconductor chip that emits a precise color of infrared light. The best data-center lasers are made from indium phosphide, a crystal that is harder and more expensive to make than silicon. The light must be switched on and off, or modulated, billions of times a second. One way is to build that switch into the laser itself. Another is to use a separate silicon chip that acts as a fast shutter on a steady beam. Silicon photonics lets chip factories make those shutters cheaply, but the lasers still come from indium phosphide.`,
grad:`### Laser types
- **VCSEL (850 nm, GaAs):** cheap, low power, multimode fiber at 50-100G/lane, ≤50-100 m. Lumentum, Coherent, Broadcom, II-VI heritage; Chinese Vertilite, Hisense.
- **DFB laser (1310 nm, InP):** single-wavelength; used as **CW source** for SiPh modules and ELS in CPO.
- **EML (DFB + electro-absorption modulator, InP):** direct high-speed modulation at 100G and 200G/lane; dominant in DR/FR optics; supply-limited in 2025-26 with shortages reported in 100G/200G EMLs.
- **Quantum-dot lasers (GaAs-based):** better temperature tolerance; research/early products (Quintessent, Innolume).

### Silicon photonics
- Waveguides in SOI (220 nm Si over buried oxide), passive splitters, grating/edge couplers.
- **Modulators:** carrier-depletion Mach-Zehnder (MZM, ~mm long, traveling-wave) or microring (µm scale, wavelength-selective, thermally tuned).
- **Photodetectors:** Ge-on-Si PIN, ~50-70 GHz.
- Process: 200/300 mm CMOS-compatible lines at TSMC, GlobalFoundries, Tower, STMicro, IMEC and AIM; heterogeneous integration of III-V lasers (Intel, Juniper/HPE) works but is not mainstream.

### Substrate supply
InP substrates (2-4 inch, 6-inch emerging) from Sumitomo Electric, AXT (production in China), JX Advanced Metals, Xiamen Powerway; GaAs from Freiberger, AXT, Sumitomo.

### Trade-offs
EMLs: integrated, simpler module, but InP-limited and temperature-sensitive. SiPh + CW laser: one laser can feed 4-8 channels, and ELS design supports CPO; coupling/loss and cost of fiber alignment dominate.

### Why SiPh needs InP anyway
Silicon cannot lase efficiently because of its indirect bandgap, so every silicon-photonic link still depends on III-V lasers made elsewhere and attached by fiber, flip-chip bonding or wafer bonding. This is why laser supply, not silicon-photonic wafer capacity, is often the binding constraint.`,
deep:`### Laser physics bits
A semiconductor laser's threshold current and slope efficiency follow the rate equations

$$ \\frac{dN}{dt}=\\frac{\\eta_iI}{qV}-\\frac{N}{\\tau}-g(N-N_{tr})S,\\quad \\frac{dS}{dt}=\\Gamma g(N-N_{tr})S-\\frac{S}{\\tau_p}+\\beta\\frac{N}{\\tau} $$

with carrier density $N$ and photon density $S$. Direct-modulation bandwidth is limited by relaxation oscillation $f_r\\propto\\sqrt{S}$ and damping to ~30-40 GHz for DFBs, which is why 100G+ PAM4 uses EAMs (field-absorption modulation limited by RC and carrier sweep-out, ~50-100 GHz) or external modulators. Temperature affects wavelength (~0.1 nm/K for DFB) and gain; uncooled operation to 85 °C requires careful design (strained InGaAlAs multi-quantum wells).

### Modulation physics in Si
Silicon has no linear electro-optic effect; carrier depletion changes index weakly, $\\Delta n\\sim 10^{-4}$, so MZM phase shifters need ~mm lengths; efficiency $V_\\pi L\\sim1$-$2$ V·cm; loss ~1-2 dB/mm doping loss. TFLN (Pockels effect, $r_{33}\\approx30$ pm/V) gives $V_\\pi L\\sim 2$-$3$ V·cm with >100 GHz bandwidth and zero absorptive loss, hence candidate for 400G/lane (Lumentum/HyperLight, Lightium).

### Supply chain mechanics
InP wafers have high defect density relative to Si, are fragile (diameter 3-4 in, 6 in emerging), and epitaxy (MOCVD) tool capacity (Veeco, Aixtron) limits ramp; yield per EML die is the binding constraint. Scaling laser output to 1.6T ramps means ~8 EMLs per module or 2-4 CW lasers: ~10^7+ lasers per year.

### Frontier
- Heterogeneous III-V on Si wafer-scale bonding (TSMC, imec).
- 6-inch InP lines (Sumitomo, Coherent), GaAs and InP epitaxy capacity.
- Comb and quantum-dot sources to supply many wavelengths per laser (WDM CPO).

### Cost structure
At 800G DR8 a module's EMLs or CW lasers, with their test and packaging, can be 25-40% of the bill of materials (est.), motivating laser-count reduction (one CW laser feeding multiple channels) and higher-power single lasers.

### Packaging and alignment
Fiber-to-chip coupling dominates module assembly cost: edge couplers need sub-micron alignment, and active alignment is slow. Passive-alignment techniques (V-grooves, lithographic features) and wafer-level testing are the route to lower cost per channel; this is where automation advantage in module makers shows up.`},
policy:{who:`- **EML/DFB/VCSEL:** Lumentum, Coherent, Broadcom, Mitsubishi Electric, Sumitomo Electric, Chinese suppliers Source Photonics, Accelink, Yuanjie (CWDM lasers), Sanan.
- **Substrates:** Sumitomo Electric, AXT, JX.
- **SiPh foundry:** TSMC, GlobalFoundries, Tower.`,choke:`High-speed InP EML/CW laser capacity and InP substrates; Lumentum and Coherent indicated EML supply constraints through 2026 (est.).`,china:`China has strong InP substrate and laser packaging presence (AXT's production sits in China; Sanan, Yuanjie) but lags in 200G EMLs; China also licenses indium phosphide and indium precursor exports (not indium metal) and gallium exports, inputs for InP and GaAs.`,controls:`China's Aug 2023 Ga/Ge licensing, Feb 2025 additions including indium phosphide and precursors, and Dec 2024 bans on Ga/Ge/Sb exports to the US (suspended Nov 2025 for a year per the US-China truce) bear on III-V materials; US controls cover some GAAFET/ high-end photonic fab equipment but not datacom lasers.`}});

N({id:'transceiver-supply', parent:'transceivers-800g-1p6t', ord:1, title:"Transceiver supply chain and China exposure", short:"Innolight and Eoptolink lead 800G/1.6T volume; Thailand assembly, Nvidia/ hyperscaler demand and FCC action shape the policy picture.", tags:"Innolight Eoptolink Coherent Fabrinet Lumentum FCC transceiver ban Thailand supply chain China optical module",
levels:{
simple:`A few companies build almost all the optical modules that AI data centers use. Two of the biggest, Innolight and Eoptolink, are Chinese, and they sell mainly to US cloud companies and NVIDIA. Much of their assembly has moved to Thailand to blunt tariffs. Because these modules sit at the junction of the AI buildout and US-China rivalry, policymakers have started to ask whether depending on Chinese-made modules is a security risk. That debate matters because the chips inside, the lasers and the DSPs, come largely from US, Japanese and Taiwanese firms.`,
grad:`### Market structure (as of 2026, est.)
- Industry rankings (LightCounting-type) put Chinese suppliers in a majority of the top-10 datacom module vendors by revenue; **Innolight (Zhongji Innolight)** is the largest in 800G and early 1.6T (Counterpoint: ~27% of data-center transceiver revenue, against ~17% for Coherent), with **Eoptolink**, **Coherent**, **Fabrinet-built modules for NVIDIA**, **Cisco-Acacia**, **Source Photonics**, **Hisense Broadband**, **Accelink**, **HGTech** and others.
- Innolight and Eoptolink report multi-billion-dollar revenues with the large majority exported.
- Customers: NVIDIA, Google, Microsoft, Amazon, Meta, Oracle; Google is a major buyer given its fabric scale.

### Where the content comes from
Module bill of materials: lasers/EMLs (Lumentum, Coherent, Mitsubishi), DSPs (Broadcom, Marvell, MaxLinear, Credo), drivers/TIAs (Semtech, MACOM, Maxlinear, Ichor), SiPh dies (TSMC, GlobalFoundries or Chinese foundries), plus packaging and test (Innolight in-house). Chinese firms add value in optical sub-assembly, high-volume testing and cost.

### Manufacturing geography
Large plants in Suzhou/Chengdu/Wuhan plus Thailand (Innolight's Thai facility), Malaysia, Vietnam. Fabrinet (Thailand) assembles for NVIDIA, Cisco and others, a non-Chinese option.

### Policy
- **FCC:** moved in 2025-26 to restrict equipment authorization for certain Chinese-made optical modules deemed security risks (the "covered list"/equipment-authorization approach), the topic of ongoing debate ([[copper-vs-optics-reach]] discusses substitution).
- **Tariffs:** Section 301 and other tariffs on Chinese-origin modules; Thai assembly with Chinese ownership is a hedge.
- **Trade-offs:** diverse supply vs capacity; non-Chinese suppliers (Coherent, Cisco-Acacia, Fabrinet-built modules, Japanese and Taiwanese makers) would need to expand quickly.

Single-source risks remain at the component level: a small number of DSP vendors and EML suppliers serve nearly all module makers, so module-maker diversity does not equal component diversity.`,
deep:`### Why Chinese firms won
- **Scale and test automation:** optical modules are labor- and test-intensive; Chinese suppliers integrated optical sub-assembly, driver ICs and high-speed testing near large engineering pools.
- **Speed:** early to qualify 400G/800G at NVIDIA and hyperscalers; 1.6T adoption ahead of non-Chinese competition in 2025.
- **Capital:** Shenzhen/Shanghai-listed capital supported rapid capacity additions (Innolight and Eoptolink became very large listed companies).

### Dependence structure
The value chain is a *mixed* dependency: US/Japanese lasers and DSPs flow into Chinese modules, which flow to US buyers. Disruption could come from (a) US restrictions on Chinese modules, (b) Chinese retaliation via materials (Ga/Ge/In), or (c) US controls on component sales to Chinese module makers (e.g., Entity List additions, which would cut DSP/laser supply). Elasticities: modules are 5-10% of cluster capex; a 20-30% price rise from non-Chinese substitution adds ~1-2% to cluster cost, small relative to delays; the binding constraint is *capacity*, not price.

### Modeling capacity
If demand $D$ (modules/year) must be met with domestic capacity $K_d$ and foreign (Chinese-owned) $K_f$, shortfall after excluding $K_f$ is $\\max(0,D-K_d)$; with $D\\sim 60$M+ units of 800G and above in 2026 (TrendForce forecast ~63M) and non-Chinese capacity perhaps ~45% of that (TrendForce puts the Chinese share of 2026 contract capacity near 56%), a ban without ramp would idle a large fraction of orders, which explains regulatory phase-ins.

### Frontier
- **CPO and LPO shift value** to switch-ASIC vendors (Broadcom, NVIDIA) and foundries (TSMC) away from module makers, an indirect decoupling lever.
- Non-Chinese ramps: Coherent and Lumentum capacity expansions, Fabrinet, Jabil, Foxconn Interconnect, Taiwanese entrants.

### Practical watch-list
Items that would change the picture: FCC final rules and compliance dates; US Entity List actions on Chinese module suppliers or their component vendors; Chinese retaliation on indium, gallium or germanium; ramp rates for non-Chinese 1.6T supply (Coherent, Fabrinet-built NVIDIA modules, Cisco/Acacia); and any shift from pluggables to CPO that moves value to switch vendors.`},
policy:{who:`Chinese: Innolight, Eoptolink, Hisense Broadband, Accelink, Source Photonics, HGTech. Non-Chinese: Coherent, Cisco (Acacia), Fabrinet (contract manufacturer), Foxconn Interconnect Technology, Sumitomo; Lumentum supplies lasers.`,choke:`Capacity and qualification at hyperscalers, plus laser and DSP availability; Thai plants of Chinese firms blur "origin" for tariff and FCC purposes.`,china:`China supplies a majority of datacom transceiver volume by revenue (est.) and is expanding SiPh and InP capacity; it also controls Ga/Ge/In exports, upstream of lasers.`,controls:`FCC equipment-authorization action under consideration/adopted 2025-26; US tariffs; potential Entity List measures; China export licensing on Ga/Ge/In/antimony. Details evolving.`}});

N({id:'nic-dpu', parent:'network', ord:6, title:"NICs, DPUs and SuperNICs", short:"The network endpoint: 400-800G RDMA adapters with reorder buffers, congestion control and offload.", tags:"NIC DPU SuperNIC ConnectX-8 BlueField Pollara Thor RDMA PCIe offload",
levels:{
simple:`Each GPU server contains network cards that send data to other servers. In AI systems these cards are fast and smart: they move data directly between GPU memory and the network without bothering the main processor, and they manage traffic so that the network does not jam. Some cards, called DPUs, contain their own small computer to handle security and storage chores. As the network speeds up to 800 gigabits per second per GPU, these cards have become some of the most complex chips in the server.`,
grad:`### Role
A NIC provides RDMA (remote direct memory access): GPU-to-GPU transfers via **GPUDirect RDMA** across PCIe, with kernel bypass and low CPU overhead. In AI clusters, one NIC per GPU is common (8 per 8-GPU node).

### Products
- **NVIDIA ConnectX-7 (400G), ConnectX-8 (800G, PCIe Gen6-ready, integrated PCIe switch)**, **BlueField-3 DPU** (ARM cores, 400G) and **BlueField-4** (2026, 800G with Grace CPU cores).
- **Broadcom Thor 2** (400G) and **Thor Ultra** (800G, UEC-ready).
- **AMD Pensando Pollara 400** (UEC-ready programmable), Vulcano 800G.
- **Hyperscaler custom NICs:** AWS Nitro/EFA, Google Titanium/ Falcon transport, Microsoft Azure Boost/ MANA; Meta.

### Key functions
- RDMA queue-pair management and multipath/reordering buffers (UEC, Spectrum-X).
- Congestion-control engines; telemetry.
- Encryption (IPsec/MACsec/PSP) at line rate.
- Collective offload and in-NIC reductions (limited).

### Constraints
- **PCIe bandwidth:** Gen5 x16 = ~64 GB/s per direction (~512 Gb/s) caps 800G NICs, so Gen6 (128 GB/s) x16 is required for 800G.
- **Power:** 25-50 W per NIC.
- **Placement:** in NVL72, ConnectX-8 NICs sit on the compute trays with GPUs; ConnectX NICs and DPUs are in the liquid-cooled trays.

### Trend
The NIC is becoming part of the scale-out fabric architecture rather than an accessory: adaptive routing and spraying are NIC-assisted, and security/isolation for multi-tenant AI clouds is offloaded to DPUs.

### Cost and power
800G NICs cost ~$1-2k each (est.) and eight per node add ~$10k+ per server, small relative to GPUs but non-trivial in aggregate; 25-50 W per NIC adds ~200-400 W per 8-GPU node.

NICs now carry the congestion-control and reorder logic that the fabric depends on.`,
deep:`### PCIe/NIC bandwidth arithmetic
PCIe Gen5 raw rate 32 GT/s per lane with 128b/130b encoding: x16 gives $16\\times32\\times\\frac{128}{130}\\approx 504$ Gb/s per direction (~63 GB/s), before protocol overhead (TLP headers, ~85-90% efficiency), so ~430-450 Gb/s usable: a 400G NIC saturates Gen5 x16, and 800G NICs need Gen6 (64 GT/s PAM4, FLIT mode) x16 ≈ 1 Tb/s raw. ConnectX-8 integrates a PCIe switch so GPU-to-NIC traffic needs not traverse the CPU root complex.

### Reordering state
With packet spraying, the NIC reorders packets of an RDMA message arriving out-of-order via different paths. Reorder window must cover skew: with path latency variance $\\sigma_t\\sim 1$-$5$ µs and bandwidth $B=800$ Gb/s, the buffer requirement is

$$ M_{reorder}\\approx B\\,\\sigma_t \\approx 100\\ \\mathrm{GB/s}\\times 5\\ \\mu\\mathrm{s}= 0.5\\ \\mathrm{MB} $$

per active flow set, scaling with the number of concurrent queue pairs: on-chip SRAM-limited, which is why packets are placed directly into GPU memory via RDMA writes with bitmap tracking.

### Frontier
- **Scale-up NICs / switches** for UALink/ESUN, integrated into the XPU.
- Moving the NIC to be integrated on the GPU package (NVIDIA's CX-8 near the GPU; CPO-based NICs in Rubin-Ultra era).
- Programmable congestion control (P4-like) vs fixed pipelines.

### Why the NIC is strategic
The NIC is where congestion control, multipath, encryption, and telemetry live, so it determines which fabric features are available. Vendors therefore bundle NIC and switch (Spectrum-X, Pollara plus Tomahawk), and hyperscalers design their own NIC silicon to control transport behavior.


### Scale-up integration
In rack-scale systems the NIC connects over PCIe to the GPU or to the Grace CPU; designs for Rubin-class systems integrate a dedicated high-speed NIC (ConnectX-9, 1.6 Tb/s class) alongside the GPU to lift per-GPU scale-out bandwidth.

### Offload scope
Collective offload to the NIC remains limited; SHARP-like reductions live in switches, and most all-reduce algorithms run on GPUs with the NIC acting as a DMA and transport engine, so NIC compute matters mainly for transport state, telemetry and security.`}});

N({id:'nvl72-anatomy', parent:'rack', ord:0, title:"Anatomy of an NVL72-class rack", short:"18 compute trays, 9 switch trays, 8 power shelves and ~5,000 cables in one 1.4-tonne, ~130 kW liquid-cooled cabinet.", tags:"NVL72 GB200 GB300 MGX rack compute tray switch tray power shelf busbar cable cartridge",
levels:{
simple:`Think of the rack as one machine the size of a refrigerator. In the middle sit nine switch trays; above and below them, eighteen compute trays, each holding four GPUs and two CPUs. Power shelves at the top and bottom convert grid-style power into direct current for a metal bar running down the back, which feeds every tray. Water-based coolant runs through pipes on the back to cold plates on each chip. A woven bundle of thousands of copper cables on the back connects every GPU to every switch. It weighs well over a tonne, so it needs a reinforced floor.`,
grad:`### Contents (GB200 NVL72 reference, per NVIDIA/MGX/OCP materials)
- **18 compute trays (1U-2U-class liquid-cooled):** each has 2 Grace-Blackwell superchips (4 B200 GPUs + 2 Grace CPUs), 4 ConnectX-7/8 NICs, BlueField DPUs, and local NVMe.
- **9 NVLink switch trays:** 2 NVSwitch chips each ([[nvlink-nvswitch]]).
- **Power shelves:** ~8 shelves (each ~33 kW class) converting three-phase AC to ~48-54 V DC onto a vertical **busbar** (~2,400 A at ~130 kW); GB300 adds energy storage (capacitors) in shelves for power smoothing ([[load-swings]]).
- **Cooling manifolds:** supply/return manifolds along the rack with blind-mate quick disconnects to each tray ([[cold-plates]]); ~80-85% of heat to liquid, remainder (NICs, DIMMs, PSUs, optics) to air via rear door fans.
- **Cabling:** a backplane "cable cartridge" of ~5,000 twinax cables (~2 miles total, NVIDIA's figure) between GPU trays and switch trays ([[copper-vs-optics-reach]]).
- **Frame:** OCP ORv3-derived, ~1.36 t; floor loading ~1,500+ kg/m² concerns.

### Numbers
| Item | Value |
|---|---|
| GPUs / CPUs | 72 / 36 |
| HBM3E | ~13.5 TB (GB200), ~20 TB (GB300) |
| FP4 | ~1.4 EFLOP/s sparse (~0.7 dense) for GB200; higher for GB300 |
| NVLink | 1.8 TB/s per GPU, ~130 TB/s aggregate |
| Power | ~120-140 kW (GB200), up to ~135-160 kW (GB300, est.) |
| Coolant | ~25-45 °C supply, ~1.5-2 L/min per kW class |

### Evolution
Rubin (2026) keeps the NVL form with HBM4; **Kyber** (Rubin Ultra, 2027) turns trays vertical on a midplane for 576 dies, ~600 kW and 800 V DC ([[hvdc-800v]], [[rack-power-density]]).`,
deep:`### Thermal and electrical mass-balance
Rack power splits roughly: GPUs ~65%, CPUs ~8%, NIC/DPU/memory/storage ~12%, switches ~5%, conversion losses ~8-10%. With ~85% liquid capture, liquid load ≈ 110 kW and air load ≈ 20 kW per rack; air is then removed via rear-door or in-row coolers or by room CRAHs, which is why a "100% liquid" claim usually still needs some air handling (hence mixed-mode data halls).

### Mechanical engineering
Fully loaded 1.36 t on 600 mm × 1,200 mm footprint gives ~19 kPa (≈2,000 kg/m²) static load; raised floors rated ~1,000-1,500 kg/m² are insufficient, so slab-on-grade halls are typical for AI builds. Manifold design must balance flow among 18 parallel trays: each tray's pressure drop (cold plates + hoses) $\\Delta p\\propto \\dot V^{1.8}$ (turbulent), and a uniform manifold requires header pressure drop small versus tray drop, to keep flow imbalance <10%.

### Why 72 and why one rack
The domain size is set by (i) copper reach (~1-2 m for 224G), (ii) NVSwitch radix (single-stage 72 GPUs × 18 links), and (iii) power per rack that facilities can deliver and cool. All three are co-optimized, so scaling domain size beyond ~72 per rack requires changing at least one (Kyber: vertical midplane shortens cables and uses higher voltage).

### Frontier and failure modes
- Cable cartridge replacement vs PCB midplane for reliability.
- Leak events at quick disconnects, bursts, coolant contamination (particulate and biological) clog microchannels.
- Rack-level failure domains: a single failed GPU can leave the NVLink domain degraded; operators manage "72-minus-N" configurations.
- Integration yield at ODMs (2024-25 rack-ramp issues included leakage and cable/backplane problems reported in the press).

### Operations note
Because the whole rack is one NVLink domain, a rack is the unit of scheduling for large tensor/expert-parallel inference jobs, and the unit of failure for planning purposes. Operators keep spare trays and use health telemetry (NVLink error counters, GPU XID events) to proactively drain a tray before it takes down a job.`},
policy:{who:`NVIDIA designs; Foxconn, Quanta, Wistron/Wiwynn, Inventec, Dell, Supermicro, HPE assemble; Vertiv, Delta, Lite-On supply power/thermal; Amphenol supplies the NVLink cable spine.`,choke:`Rack-scale integration/test capacity, quick disconnects, and cable assemblies were bottlenecks in 2025.`,china:`China lacks access to NVL72; Huawei's CloudMatrix 384 offers a counter-design ([[ascend-clusters]]).`,controls:`Rack-scale systems with controlled GPUs fall under 4A090; license policy for China is restrictive for the Blackwell generation.`}});

N({id:'rack-power-density', parent:'rack', ord:1, title:"Rack power density trajectory", short:"From 5-10 kW air-cooled racks to 130 kW today and ~600 kW-1 MW planned: what changes at each step.", tags:"rack power density kW per rack air cooling limit liquid 600 kW 1 MW Kyber busbar",
levels:{
simple:`A typical rack in a cloud data center used to draw about as much power as a few home ovens, 5 to 10 kilowatts. A rack of the latest AI chips draws 130 kilowatts, and the next generation is planned at several hundred. Packing that much power into a cabinet means the old trick of blowing cool air through it stops working: you would need hurricane-force airflow. Liquid takes over, and the power wiring has to change too, because the current would otherwise melt ordinary cables.`,
grad:`### Trajectory
| Era | Typical rack | Cooling |
|---|---|---|
| Enterprise / cloud | 5-10 kW | air |
| Early GPU (DGX A100) | 15-30 kW | air, hot-aisle containment |
| H100 HGX racks | 30-40 kW (4 nodes) | air + rear door |
| GB200 NVL72 | ~120-140 kW | direct liquid + some air |
| Rubin-class NVL | ~190-230 kW (est.) | liquid |
| Kyber (Rubin Ultra, 2027) | ~600 kW | liquid, 800 V DC |
| Roadmap | ~1 MW | liquid |

### Why density keeps rising
- Copper-reach physics pins GPUs close ([[copper-vs-optics-reach]]).
- Cost: networking/space/cabling per GPU falls with density.
- Latency and bandwidth in scale-up domains.

### Air-cooling limit
Heat removed by air $q=\\rho\\dot V c_p\\Delta T$: 40 kW with $\\Delta T=15$ K needs ~2.2 m³/s (~4,700 CFM) per rack; fan power ∝ flow³ and noise/velocity limit practical air racks to ~40-50 kW. With rear-door heat exchangers ~60-80 kW.

### Distribution consequences
- **Busbar current** at 54 V: ~2,400 A for 130 kW; 600 kW would need >11,000 A, impractical, hence 800 V DC ([[hvdc-800v]]).
- **Floor space:** a 1 GW data center at 130 kW/rack hosts ~6,500 racks (IT ~85%).
- **Weight and plumbing:** 130 kW needs ~190 L/min (~50 gpm) of water at 10 K rise, so rack manifolds use 2-3 inch lines (see [[heat-transfer-basics]]).
- **Facility transition:** cooling plant, power skids and structural design change with each step; retrofits of legacy 10 kW halls are expensive.`,
deep:`### Scaling argument
Compute per rack grows with number of GPUs $n$ and per-GPU performance $f$; power per GPU $P_g$ grows with $f$ slowly (energy per FLOP improves ~1.4-2× per generation at the system level, but performance per package grows faster), so rack power $P_r=nP_g/\\eta$. Cluster performance targets of $\\sim10^{28}$ FLOP runs push total power to GW, and limited floor area and cable length push $n$ per rack up.

### Air-cooled limit derivation
Fan power for flow $\\dot V$ against system resistance: $P_{fan}=\\dot V\\Delta p/\\eta_f$ with $\\Delta p\\propto\\dot V^2$, so $P_{fan}\\propto\\dot V^3$. Since $\\dot V\\propto q$ at fixed $\\Delta T$, fan power $\\propto q^3$: tripling rack power to 120 kW multiplies fan power ~27× for the same $\\Delta T$, from ~2-3% of rack power at 30 kW to >50%, a non-starter. Liquid has $\\rho c_p$ ~3,500× air, so pumping power is negligible: $P_{pump}\\propto \\dot V^{2.8}$ but $\\dot V$ is ~10³× smaller.

### Busbar thermal design
Busbar loss $P=I^2R$ with $R=\\rho L/A$. For 2,400 A in a copper bar of cross-section 2,000 mm² and 2 m length: $R=1.7\\times10^{-8}\\times2/2\\times10^{-3}=17\\ \\mu\\Omega$, $P\\approx98$ W: modest, but at 11,000 A it is ~2 kW at the same bar, and mechanical forces ($F\\propto I^2$) and connectors become the limit. Hence higher voltage.

### Frontier
- 800 V DC with solid-state circuit breakers.
- Sidecar power (rack-adjacent power/battery cabinets) to hold power conversion outside the compute rack.
- 1 MW racks require facility-water ΔT and CDU capacity of order 15-20 m³/h per MW at 10-15 K ([[cdu-loops]]).

### Facility mismatch
Legacy 10-20 kW/rack halls cannot host these racks without new power skids, plumbing and floor reinforcement; most AI campuses are therefore purpose-built, with power feeds sized per row at 1-2 MW, liquid manifolds on the white-space floor, and 3-5 m clear heights for overhead busbar and piping.`}});

N({id:'cold-plates', parent:'rack', ord:2, title:"Direct-to-chip cold plates", short:"Copper microchannel plates over GPUs and CPUs carrying away ~1 kW each with ~40 °C water.", tags:"cold plate direct liquid cooling D2C microchannel TIM thermal resistance Jetcool CoolIT Auras 2-phase",
levels:{
simple:`A cold plate is a flat piece of copper mounted on top of the processor, with tiny channels cut inside it. Coolant, mostly water, flows through those channels and carries heat away, much as a radiator in a car does for the engine. Water absorbs heat far better than air, so a plate the size of a playing card can handle a thousand watts. Pipes then carry the warm coolant out of the server to be cooled elsewhere. The chip no longer needs powerful fans, which also saves electricity.`,
grad:`### Structure
- **Plate body:** copper (skived fin or microchannel, sometimes with jet impingement); channel widths 50-200 µm, fin pitch ~100-300 µm; Al or Cu manifold lid.
- **Interface:** thermal interface material (TIM, ~20-50 µm bond line; phase-change pads, thermal grease, or indium/liquid metal for the highest end) between the package lid and the plate.
- **Flow:** ~1-1.5 L/min per kW of chip power; inlet 25-45 °C; pressure drop 0.3-1 bar per plate.

### Thermal resistance path
Junction to coolant:
$$R_{j\\text{-}c}=R_{die}+R_{TIM1}+R_{lid}+R_{TIM2}+R_{spread}+R_{conv}$$
Typical total ~0.02-0.04 K/W for 1 kW parts; thus ΔT_junction-coolant ≈ 20-40 K at 1 kW; with 45 °C coolant and ~95-100 °C junction limit the budget closes.

### Single-phase vs two-phase
- **Single-phase water/PG25 (dominant):** simple and mature; PG25 (25% propylene glycol) gives freeze/microbial protection but c_p ~ 3.9 kJ/kg·K and higher viscosity.
- **Two-phase (refrigerant boiling in plate):** Accelsius, ZutaCore, Chemours Opteon; higher heat flux, lower flow, but pressure/regulatory (F-gas) complexity.
- **Microfluidics:** channels etched into the silicon/lid (Microsoft reported in-chip microfluidic cooling prototypes in 2025; Corintis, JetCool).

### Supply
CoolIT, Boyd, Auras, AVC, Cooler Master, Delta, Motivair (Schneider), Jentech, Taiwan ODM cold-plate suppliers; quick-disconnect couplers (Parker, Stäubli, CPC, Danfoss).

### Reliability concerns
Leaks (QD seals), corrosion (galvanic mixed Cu/Al), clogging (filter 25-50 µm), pump failure; flow monitoring per rack.

### Fluid and materials spec
Coolant is typically deionized water with inhibitors or PG25; wetted materials are restricted to copper, stainless, EPDM/FKM seals, to avoid galvanic corrosion and particle shedding. NVIDIA and OCP publish coolant quality specs (particle size, conductivity, pH).`,
deep:`### Microchannel heat transfer
For laminar flow in a rectangular microchannel (hydraulic diameter $D_h$), Nusselt number $\\mathrm{Nu}\\approx 4$-$6$ (fully developed, constant heat flux), so the convective coefficient

$$ h=\\frac{\\mathrm{Nu}\\,k_f}{D_h} $$

For water ($k_f=0.6$ W/m·K) and $D_h=100$ µm, $h\\approx 2.4\\times10^4$ W/m²·K at Nu=4. The fin efficiency and wetted area enhancement (channel perimeter per unit footprint ~10-20×) raise the effective footprint coefficient to $\\sim 2$-$5\\times10^5$ W/m²K. For a 800 mm² footprint, $R_{conv}=1/(h_{eff}A)\\approx 1/(3\\times10^5\\times8\\times10^{-4})\\approx 0.004$ K/W: small compared with TIM and spreading resistance, so the *package side* dominates.

### Dominant resistances
TIM: $R=t/(kA)$ with $t=30$ µm, $k=5$ W/m·K (good grease), $A=8\\times10^{-4}$ m² gives 0.0075 K/W; TIM1 inside the package (die to lid) similar: this is why liquid metal and thinner bond lines are pursued. Spreading in the lid and silicon: a 1 kW non-uniform power map with hotspots of >2 W/mm² requires high-conductivity lids (Cu, diamond-composite) or direct-die cooling ("lidless" cold plates).

### Pressure drop and flow
Laminar microchannel $\\Delta p=\\frac{f\\,\\rho v^2}{2}\\frac{L}{D_h}$ with $f\\mathrm{Re}\\approx 56$-$96$; narrowing channels from 200 to 100 µm raises $\\Delta p$ ~8× at fixed velocity. System design chooses channel size against pump power and filtration (particles > channel size clog).

### Frontier
- **Direct-to-silicon:** removing the lid and TIM2; embedded manifold microchannels in the back of the die (research from EPFL, Microsoft, Corintis).
- **Two-phase pumped refrigerant** at 1.5-2 kW+ per package.
- Cold plates for HBM and VRMs (full-board coverage).
- **Open problem:** coolant quality control, qualification of fluids across vendors (OCP guidelines).

### Cost and supply
A GPU cold plate costs tens to low hundreds of dollars at volume; the total liquid-cooling bill of materials per rack (plates, manifolds, QDs, CDU share) is roughly $30-60k for a 130 kW rack (est.). Taiwanese and Chinese suppliers (AVC, Auras, Cooler Master, Shenzhen firms) scaled capacity rapidly in 2024-26. Coolant velocity is typically 1-3 m/s in manifolds.`}});

N({id:'cdu-loops', parent:'rack', ord:3, title:"CDUs and the two liquid loops", short:"Coolant distribution units isolate the chip-side loop (TCS) from the facility water (FWS) via plate heat exchangers.", tags:"CDU coolant distribution unit TCS FWS plate heat exchanger approach temperature loop rack row facility Vertiv Motivair",
levels:{
simple:`The cooling liquid that touches the chips has to be extremely clean and carefully managed, so it never mixes with the large pipes of building water. A coolant distribution unit sits between the two. Inside, the clean chip loop runs past the building loop through a heat exchanger where heat passes through thin metal plates but the liquids never mix. Pumps in the unit keep the chip loop flowing, sensors watch for leaks and pressure drops, and filters catch particles. One unit can serve a whole row of racks or just one.`,
grad:`### Two loops
- **TCS (technology cooling system):** secondary loop to chips; treated water/PG25, tight filtration, 25-45 °C supply.
- **FWS (facility water system):** primary building loop to chillers, dry coolers or towers.
The **CDU** contains plate heat exchanger(s), redundant pumps, valves, filtration, expansion tank, sensors (flow, pressure, temperature, conductivity, leak detection), and controls.

### Formats
- **In-rack CDU:** 20-100 kW, ties to a single rack (older/lower-density).
- **In-row CDU:** 0.5-2.5 MW, serves a row of 8-20 racks.
- **Facility/central CDU:** multi-MW skid serving a hall; less modular.
- **Liquid-to-air CDU:** retrofit for air-cooled halls (rear-door heat exchangers or sidecars).

### Key specs
- **Approach temperature:** TCS supply – FWS supply of 2-5 K; each K of approach matters for free cooling hours.
- **Flow:** ~1.2-1.5 L/min/kW on TCS side.
- **Redundancy:** N+1 pumps, dual power feeds; ride-through during power events.
- **Filtration:** typically 25-50 µm strainers/filters; fluid chemistry (inhibitors, biocide) managed.

### Vendors
Vertiv, Schneider Electric (acquired majority of Motivair, 2024-25), nVent, CoolIT, Boyd (Eaton), Delta, Rittal, Stulz, Nidec, Munters.

### Operations
Commissioning requires flushing and filling procedures (particulates, air purge); NVIDIA and OCP publish water-quality and wetted-material specs. Controls integrate with the BMS and with GPU job schedulers for thermal events.

### Redundancy and failure modes
Pump failure, filter clogging, sensor drift and valve faults are the main CDU failure modes; hot-swappable pumps and N+1 heat exchangers keep racks running. Control strategies include constant-ΔP or constant-ΔT flow control, with setpoints coordinated with the facility loop.

Many sites also add secondary containment and leak detection under every manifold.`,
deep:`### Heat exchanger sizing
Plate heat exchanger duty $Q=UA\\,\\Delta T_{lm}$ with log-mean temperature difference

$$\\Delta T_{lm}=\\frac{\\Delta T_1-\\Delta T_2}{\\ln(\\Delta T_1/\\Delta T_2)}$$

For $Q=1$ MW with approach 3 K at the cold end and 5 K at the hot end, $\\Delta T_{lm}\\approx3.9$ K; with $U\\sim5{,}000$ W/m²K for plate exchangers, $A\\approx Q/(U\\Delta T_{lm})\\approx 51$ m² of plate area: a manageable skid, but each 1 K of approach shaved requires proportionally more area ($A\\propto1/\\Delta T_{lm}$).

### Flow and effectiveness
With TCS $\\Delta T$ of 10 K and $c_p\\approx 3.9$ kJ/kg·K (PG25), flow for 1 MW: $\\dot m=Q/(c_p\\Delta T)=1000/(3.9\\times10)\\approx 25.6$ kg/s ≈ 1,500 L/min. Raising ΔT lowers flow, pump power and pipe size but narrows margin at the hottest chip downstream in series flows; NVIDIA's designs target ~10-15 K rise per rack loop.

### Controls and transients
GPU load steps of hundreds of kW across a hall in milliseconds produce thermal transients on the liquid loop with time constant $\\tau=C/(\\dot m c_p)$ where $C$ is thermal mass (coolant volume + metal); for a rack with ~30 kg of coolant and 3 kg/s flow, the coolant-only residence time is $m/\\dot m\\approx 10$ s (metal mass adds more), so thermal inertia rides through short pauses; chillers lag by minutes, so controls use feed-forward from job schedulers.

### Frontier
- Rack-level and sidecar CDUs for 600 kW-1 MW racks.
- Integration with heat reuse and warm-water (≥45 °C) operation for dry cooling.
- Leak containment: negative-pressure (vacuum) loops, drip detection, quick-disconnect standards (OCP UQD, Blind-mate).

### Scale-up
Next-generation CDUs target 2-10 MW per unit for GW campuses, with facility loops of tens of thousands of liters; leak detection, secondary containment, and automated isolation valves become a safety system, not just an accessory.

### Fluid management
Water-treatment programs (inhibitors, biocide, conductivity and pH monitoring) and periodic sampling keep corrosion and biofilm out of microchannels; filtration size and replacement cadence are specified by the chip vendor and OCP guidelines, since a clogged cold plate throttles a $30k+ GPU.`}});

N({id:'immersion-cooling', parent:'rack', ord:4, title:"Immersion cooling", short:"Submerging servers in dielectric fluid: single-phase oil or two-phase fluorochemicals; why it remains niche for AI.", tags:"immersion cooling single-phase two-phase dielectric fluid Submer GRC LiquidStack PFAS Novec",
levels:{
simple:`Instead of attaching cooling plates to chips, immersion cooling dunks the entire server in a bath of liquid that does not conduct electricity, rather like cooking in oil but without the heat. The liquid absorbs heat from every part at once and is pumped through a heat exchanger. In a second variant, the liquid boils at a low temperature on the hot surfaces and condenses on a coil above, which is very effective. Immersion removes fans and can handle very dense equipment, but servers must be built for it, and maintenance is messy.`,
grad:`### Types
- **Single-phase:** servers in tanks of hydrocarbon oils or synthetic esters (Shell, Engineered Fluids, Castrol) circulated through a heat exchanger. Vendors: GRC, Submer, Asperitas, LiquidCool (rack-in-chassis), Iceotope (chassis-level precision).
- **Two-phase:** fluorinated liquids boil (~34-60 °C) at hot surfaces; vapor condenses on coils. Vendors: LiquidStack, Chemours (Opteon 2P50), Wiwynn/ODMs. 3M exited Novec/ PFAS manufacture by end-2025, and F-gas/PFAS regulation (EU, US states) makes two-phase fluids a policy risk.

### Pros
- Removes fans and hotspots across all components (not only chips).
- Strong heat capture ~100% to liquid; good for edge and for high ambient.
- Potential PUE ~1.03-1.1.

### Cons for AI
- GPU servers (GB200, etc.) are designed around cold plates; warranty and design cycles favor D2C.
- Fluid cost, weight (tanks are heavy), cable and optics compatibility (optical transceivers and connectors in dielectric fluid), spills and maintenance.
- Power density per tank is high but rack-scale NVLink copper spines and 800G optics complicate immersion.
- PFAS regulatory risk for two-phase.

### Adoption
Immersion is used in crypto mining and some HPC/enterprise; in 2025-26 mainstream AI deployments chose direct-to-chip liquid (NVIDIA's reference designs) with a minority of operators (Submer/ some neoclouds, Chinese operators including Alibaba, Baidu) deploying immersion or hybrid.

### Where it wins
Heterogeneous or legacy equipment, high ambient climates, noise-sensitive sites, and operators able to build custom servers around immersion (no fans, no cold plates) can reach lower total cost per kW; crypto mining and some HPC clusters pioneered this.

In practice, 2025-26 AI deployments favor cold plates because rack-scale designs standardize on them.`,
deep:`### Heat transfer regimes
Single-phase natural convection in oil has $h\\sim100$-$500$ W/m²K for natural convection, up to ~1,000-3,000 with forced flow, much lower than water microchannels, so immersion relies on large wetted heat-sink areas and forced flow across them; that is workable for ~700 W GPUs but marginal at 1.2-2 kW per package without forced-flow cold plates.

Two-phase pool boiling: heat flux up to critical heat flux (Zuber)

$$ q''_{CHF}=0.131\\,h_{fg}\\rho_v^{1/2}\\left[\\sigma g(\\rho_l-\\rho_v)\\right]^{1/4} $$

For fluorinated fluids with $h_{fg}\\approx100$ kJ/kg (far below water's 2,257), CHF is ~15-20 W/cm², versus ~100 W/cm² for water, so enhanced boiling surfaces (porous coatings, fins) are required at GPU hotspots (>100 W/cm²). Low $h_{fg}$ also implies large mass-flow of vapor.

### System limits
Dielectric fluid heat capacity per volume is ~1.5-2 MJ/m³K vs water 4.2, so fluid volume and pump power are larger. Facility water ΔT is similar to D2C.

### Frontier
- Hybrid: cold plates on GPUs plus immersion or air for the rest.
- Non-PFAS two-phase fluids and hydrocarbon alternatives; fluid-compatible optics.
- Environmental and regulatory: PFAS bans (EU REACH restriction proposals) can force fluid replacement.

### Maintenance reality
Servers must be lifted out, drained and wiped for service; tank footprints, crane/handling gear and fluid contamination management add operational cost. Optical transceivers need immersion-rated designs or sealed housings.

### Fluid properties that matter
Single-phase oils: viscosity (pumping power), flash point (fire code), specific heat ~1.8-2.0 kJ/kg·K (about half of water), dielectric strength (>30 kV/2.5 mm). Two-phase fluids: boiling point (34-60 °C), latent heat (~100 kJ/kg), global-warming potential and PFAS status.

### System energy
Pump energy for oil at 10-20 cSt is modest compared with server fans removed, giving a net IT power saving of 5-15% in fan-heavy designs; but for GPU servers already cold-plated, immersion's incremental saving is small, while its service cost is large.

### Heat reuse
Immersion at 50-60 °C bath temperature can feed district heating without heat pumps, a differentiator in cold climates, and fluids are chemically stable over long periods when contamination is controlled.

### Environmental note
PFAS-based two-phase fluids face regulation; hydrocarbon single-phase fluids are lower-risk but flammable, affecting fire-code treatment in buildings.`}});

N({id:'heat-transfer-basics', parent:'cooling', ord:0, title:"Heat transfer basics for data centers", short:"q = m-dot c_p dT: why water beats air by 3,500x per volume and how flow, delta-T and approach set the plant.", tags:"heat transfer q = m c_p deltaT flow rate water air specific heat conduction convection LMTD approach",
levels:{
simple:`Moving heat is like moving water in buckets: the amount carried depends on how much fluid flows, how much heat each kilogram of fluid can hold, and how much warmer it gets. Water holds about four times as much heat per kilogram as air, and a liter of water weighs about 800 times what a liter of air does. That works out to water carrying roughly 3,500 times more heat per liter. This is why a thin pipe can do the job of a huge air duct, and why data centers are changing from fans to liquid.`,
grad:`### The one equation
$$ q = \\dot m\\, c_p\\, \\Delta T = \\rho\\,\\dot V\\, c_p\\,\\Delta T $$
- Water: $c_p=4.18$ kJ/kg·K, $\\rho\\approx 1000$ kg/m³ → 4.18 MJ/m³K.
- PG25: $c_p\\approx3.9$, $\\rho\\approx1030$.
- Air: $c_p\\approx1.005$ kJ/kg·K, $\\rho\\approx1.2$ → 1.2 kJ/m³K.

### Worked example: a 132 kW rack
- **Water, ΔT = 10 K:** $\\dot m=132/(4.18\\times10)=3.2$ kg/s ≈ 190 L/min ≈ 50 gpm.
- **Air, ΔT = 15 K:** $\\dot m=132/(1.005\\times15)=8.8$ kg/s ≈ 7.3 m³/s ≈ 15,500 CFM, which is impractical through one cabinet.
- Rule of thumb: ~1.4 L/min per kW at 10 K.

### Other modes
- **Conduction:** $q=kA\\,\\Delta T/L$ (Cu 400 W/m·K; TIM 1-10; Si ~150).
- **Convection:** $q=hA\\,\\Delta T$; $h_{air}\\sim 25$-$250$, $h_{water}\\sim 10^3$-$10^5$ W/m²K.
- **Radiation:** negligible inside servers.
- **Latent heat:** water 2.26 MJ/kg for evaporation: the basis of cooling towers and two-phase cooling.

### Chip to atmosphere: the temperature stack
Junction ~90-100 °C → TIM/lid/plate (20-40 K) → coolant 40-45 °C → CDU approach (3-5 K) → facility water ~35-40 °C → heat rejection approach (dry cooler 5-10 K above ambient, tower 3-5 K above wet-bulb) → ambient. Higher coolant temperatures mean more hours where no chiller is needed ([[chillers-economizers]], [[towers-dry-coolers]]).

### Pipe sizing
At 3 m/s maximum velocity (erosion/noise limit) a 1 MW loop at 10 K rise carries ~24 L/s, needing ~100 mm (4 in) pipe; velocity limits and pressure drop ($\\Delta p\\propto v^{2}L/D$) set the manifold and header diameters throughout the hall.

Latent heat dominates when phase change is used: boiling water absorbs ~2,260 kJ/kg versus ~42 kJ/kg for a 10 K sensible rise, a 54x difference, which is why evaporative towers and two-phase cooling are so effective per unit mass.`,
deep:`### Number-ing the temperature stack
Total allowable junction-to-ambient difference is $\\Delta T_{tot}=T_j-T_{amb}$. For $T_j=95$ °C, ambient design 35 °C → 60 K to spend:

$$ \\Delta T_{tot}=\\underbrace{q R_{j\\text{-}c}}_{\\sim 30\\text{ K}}+\\underbrace{\\Delta T_{coolant}/2}_{\\sim 5}+\\underbrace{T_{CDU\\ approach}}_{3\\text{-}5}+\\underbrace{T_{HX\\ approach}}_{5\\text{-}10} $$

leaving ~10-20 K of margin on a hot day: a dry-cooler-only design is feasible for ambient up to ~35-40 °C, which is why ASHRAE W32-W45 classes and NVIDIA's ~45 °C inlet allow chiller-less designs in many climates. At hotter ambient or humid heat waves, trim chillers or evaporative assist are used.

### Effectiveness-NTU
For a heat exchanger, $Q=\\varepsilon\\,C_{min}(T_{h,in}-T_{c,in})$ with effectiveness $\\varepsilon=f(NTU,C_r)$, $NTU=UA/C_{min}$. For counterflow, $\\varepsilon=\\frac{1-e^{-NTU(1-C_r)}}{1-C_re^{-NTU(1-C_r)}}$. Pushing $\\varepsilon$ from 0.9 to 0.95 roughly doubles NTU, hence area/cost: approach temperature is bought with surface area.

### Pumping power vs heat
Hydraulic power $P_h=\\dot V\\Delta p$. For 190 L/min (3.2 L/s) at 2 bar: ~630 W per rack, <0.5% of rack power; the fraction of cooling power in liquid designs is dominated by heat rejection fans/compressors, not pumps.

### Frontier
- Increasing ΔT (15-20 K) to cut flow; limited by hottest-chip margins.
- Direct-to-silicon and two-phase to shrink $R_{j-c}$, raising allowable coolant temperature and reuse value of waste heat (60+ °C district heating).

### Density of the argument
The 3,500x volumetric-heat-capacity advantage of water over air lets a 150 mm water pipe replace several square meters of air ducts, but the water must be cleaner and the plumbing more reliable than any air path ever needed to be.

### Fluid selection summary
Water has the best thermal properties but freezes and supports biology; PG25 trades ~7% lower c_p and ~2x viscosity for freeze/biocide protection; dielectric oils and fluorocarbons trade 2-4x lower c_p for electrical safety. System choices follow from these properties.

### Effect of ΔT on pump energy
Hydraulic power at fixed duty scales as $\\dot V^{3}$ for turbulent system curves; doubling the coolant temperature rise from 10 to 20 K halves flow and cuts pump power ~8x in principle, but is limited by chip junction margin and by uniform flow distribution.

### Transient behavior
Thermal mass sets how long chips can ride through a cooling interruption: a rack with ~30 kg of coolant and ~100 kg of metal holds only a few seconds of full-power heat before junctions approach limits, so cooling pumps are on UPS power.`}});

N({id:'chillers-economizers', parent:'cooling', ord:1, title:"Chillers, economizers and free cooling", short:"Vapor-compression plants vs air/water-side economizers: COP, approach and why warm-water liquid cooling avoids most compressor hours.", tags:"chiller COP vapor compression free cooling economizer water-side air-side Carnot ASHRAE W45 refrigerant",
levels:{
simple:`A chiller is a big refrigerator: it uses a compressor to push heat uphill, from cool water to warmer outdoor air. That takes a lot of electricity. When the weather outside is cooler than the water you need to cool, you can skip the refrigerator and just let the outside air or cold water take the heat, which is called free cooling. Because liquid-cooled AI chips tolerate warm coolant, around 40 degrees Celsius, outdoor air is cool enough for free cooling almost everywhere for most of the year, so chillers do much less work.`,
grad:`### Chillers
- **Vapor-compression** (centrifugal, screw, scroll) using refrigerants (R-134a, R-1234ze, R-513A; low-GWP trends) producing 7-20 °C water.
- **COP** (cooling per electrical energy): air-cooled 3-4, water-cooled 5-7; magnetic-bearing centrifugal chillers reach 6-9 at part load.
- Carnot limit: $COP_{max}=T_c/(T_h-T_c)$, e.g., 288 K to 308 K gives 14.4; real machines achieve ~40-50% of Carnot.
- Vendors: Trane, Carrier, Johnson Controls (York), Daikin (McQuay), Mitsubishi, Vertiv, Stulz.

### Free cooling / economizers
- **Air-side economizer:** outside air directly (rare in AI halls due to contamination/humidity), or indirect with air-to-air exchanger.
- **Water-side economizer:** a plate exchanger or dry cooler/tower serves the chilled loop when ambient or wet-bulb is low enough.
- **Hybrid dry coolers with adiabatic assist.**

### Impact of liquid cooling
Air-cooled halls need supply air ~18-27 °C (ASHRAE A1-A2), thus 10-18 °C chilled water, forcing chillers for much of the year. Liquid-cooled GPU loops accept 30-45 °C supply (ASHRAE W32-W45), so facility water at ~35-40 °C is attainable with dry coolers at ambient up to ~30-35 °C. Typical designs keep a *trim chiller* for hot days and for the ~15-20% of heat still going to air (NICs, PSUs, memory, optics).

### Design numbers
Chiller plant electricity ~0.15-0.25 kW per kW of cooling (COP 4-6.5) vs dry cooler ~0.02-0.05 kW/kW: shifting heat from chillers to dry coolers cuts cooling overhead ~5×, taking PUE toward ~1.1-1.2 ([[pue-wue]]).

### Part-load behavior
Centrifugal chillers with variable-speed drives are most efficient at 50-80% load; AI halls run at high, flat load, so chillers are sized close to peak and may operate in a narrow band.`,
deep:`### Vapor-compression cycle
Cooling effect $Q_c=\\dot m_r(h_1-h_4)$, compressor work $W=\\dot m_r(h_2-h_1)$, so $COP=Q_c/W$. The lift (condenser temperature minus evaporator temperature) dominates: a reduction in lift of 10 K improves COP by ~20-25%, since compressor work $\\propto$ isentropic head $\\propto$ lift. Raising chilled-water temperature from 10 to 25 °C (the liquid-cooled regime) cuts lift roughly in half and lifts COP from ~5 to 8-10 for the same condenser conditions.

### Free-cooling hours
Fraction of hours when a water-side economizer fully carries load: those with $T_{amb,db}$ (dry cooler) or $T_{wb}$ (tower) + approach < required facility water supply. With 35-40 °C supply and 7 K dry-cooler approach, full free cooling covers ambient <28-33 °C: more than ~90-99% of hours in most of the US (excluding Phoenix-type climates, where maybe 70-85%). Raising TCS to 45 °C gives near-100% in many regions, with chillers only for peak shaving and redundancy.

### Refrigerant regulation
HFC phase-down (AIM Act in US, EU F-gas regulation 2024) pushes toward R-1234ze/ammonia/propane/CO₂ transcritical; PFAS regulation targeting some HFOs adds uncertainty for chillers and two-phase cooling.

### Frontier
- Chiller-less designs (Microsoft's zero-water designs rely on closed-loop chiller + economizer).
- Heat pumps to upgrade rejected heat to 60-80 °C for district heating ([[pue-wue]]).
- Thermal storage (chilled-water/ice tanks) to shave peak cooling power and provide ride-through.

### Reliability and redundancy
Typical designs use N+1 or N+2 chillers with thermal storage; during a chiller outage the liquid loop's thermal mass (minutes) must carry the load, so staged restarts and ride-through are designed explicitly.

### Chiller plant layout
Typical AI designs use primary-only variable-flow chilled-water loops with water-side economizer plate exchangers in series or parallel with chillers; controls stage from full free cooling to partial (integrated) to full mechanical cooling, with thermal storage tanks absorbing transients.

### Refrigerant and compressor technology
Oil-free magnetic-bearing centrifugal compressors reach 7-10 COP at the high chilled-water temperatures used in liquid cooling, while screw chillers dominate smaller sites. HFO refrigerants (R-1234ze) and natural refrigerants (ammonia, propane in small units) reduce GWP.

### Climate dependence
Hot-humid climates (Gulf, Southeast Asia) push toward chilled-water plants even with warm-water liquid cooling, because wet-bulb and dry-bulb approach limits reduce free-cooling hours; this is a real penalty for siting in those regions.`}});

N({id:'towers-dry-coolers', parent:'cooling', ord:2, title:"Cooling towers, dry coolers and water use", short:"Evaporation rejects heat cheaply but costs ~1.5-2 L of water per kWh; dry coolers trade water for fan power and temperature.", tags:"cooling tower dry cooler adiabatic evaporative water consumption blowdown wet-bulb closed-loop WUE",
levels:{
simple:`Heat has to end up in the outdoor air. The cheapest way is to let some water evaporate, much as sweat cools your skin. A cooling tower does this by letting warm water trickle down through a stream of air; a small part evaporates and carries off most of the heat. The price is water: a large AI campus can evaporate millions of liters a day. The alternative is a dry cooler, basically a giant car radiator with fans, which uses no water but needs more fan power and cannot cool below the outdoor air temperature.`,
grad:`### Options
- **Open (wet) cooling tower:** water in direct contact with air; rejects heat mostly by evaporation; water approaches within 3-5 K of wet-bulb; condenser-water supplies chillers or water-side economizers. Most water-hungry.
- **Closed-circuit (fluid) cooler, wet or adiabatic:** sealed coil, water sprayed on the outside when needed.
- **Dry cooler:** finned-tube coil, fans only; approach 5-10 K above dry-bulb; no water; fan power 1-3% of heat load.
- **Hybrid / adiabatic assist:** run dry most hours, spray water only on hot days.

### Water numbers
Latent heat $h_{fg}\\approx2.4$ MJ/kg → evaporating heat from 1 kWh (3.6 MJ) needs ≈1.5 kg ≈ 1.5 L; blowdown (to control scale) adds 20-50% → **~1.8-2 L/kWh** for wet-tower sites. A 100 MW heat load on wet towers evaporates ~180 m³/h, roughly 4 million L/day. Average US data-center WUE ~1.8 L/kWh (LBNL/industry est.), hyperscale fleets 0.1-0.5 on-site L/kWh after dry/adiabatic designs; off-site (electricity-generation) water is often larger than on-site use.

### Trade-offs
- **Wet:** lowest energy, highest water; legionella management, chemical treatment, blowdown discharge.
- **Dry:** zero water, higher capex and footprint, hotter supply temp, more fan energy; warm-water liquid cooling makes it viable.
- **Siting:** water-stressed regions (Arizona, Texas, Chile) push dry/closed-loop; Microsoft's newest designs claim zero-water cooling for cooling purposes.

### Policy
Local permits, reclaimed ("grey") water use, and community objections are active siting factors ([[dc-siting]]).

### Legionella and chemistry
Wet systems need biocide, scale and corrosion inhibitors, blowdown treatment and sampling programs; disposing of blowdown (high TDS) is a siting concern.`,
deep:`### Tower thermodynamics
Merkel's equation gives tower size via the integral

$$ \\mathrm{KaV/L}=\\int_{T_{c}}^{T_{h}}\\frac{c_{pw}\\,dT}{h_s-h_a} $$

where $h_s$ is the enthalpy of saturated air at water temperature and $h_a$ the bulk air enthalpy. The driving force is the enthalpy difference between the water surface and air; as approach to wet-bulb shrinks, required tower fill volume rises steeply (hyperbolically). Typical design: range 8-10 K, approach 4 K.

### Water balance
Make-up $M=E+B+D$ (evaporation, blowdown, drift). Evaporation is, by rule of thumb, ~1% of circulating flow per 5.5-6 K of range. Cycles of concentration $COC=M/B$ (dissolved solids ratio): $B=E/(COC-1)$ (neglecting drift); increasing COC from 3 to 6 reduces blowdown by 60% but increases scaling/corrosion risk.

### Dry cooler performance
Heat rejection $Q=UA\\,\\Delta T_{lm}$ with air-side coefficient limiting ($h\\sim 30$-$60$ W/m²K); air flow ∝ heat/ΔT; fan power rises with the cube of air flow, so oversizing coil area and slowing fans (EC fans, variable speed) is the efficient direction: capital for area substitutes for operating energy. Adiabatic pre-cooling lowers entering air dry-bulb toward wet-bulb with efficiency ~70-90%.

### Frontier
- Water-free designs with chiller trim (closed-loop refrigerant only) and thermal storage.
- Heat reuse: warm water (50-60 °C) to district heating (Nordics: Stockholm Data Parks, Finland).
- Reporting standards: WUE on-site vs source WUE, ISO/IEC 30134-9; rising regulation (EU EED reporting of energy/water for data centers >500 kW).

### Water-versus-energy trade
Dry cooling can raise annual cooling energy by 5-15% relative to evaporative systems in warm climates, but removes site water use. Hybrid designs aim to use water only during the hottest ~5% of hours, cutting water use by ~90% for ~1% extra energy.

### Fan and footprint comparison
A 100 MW heat load needs roughly 3,000-5,000 m² of dry-cooler face area (est.) versus ~1,000 m² for wet towers, plus 1-3 MW of fan power for dry versus ~0.5-1 MW for wet; on a gigawatt campus, dry-cooling yards become a dominant site feature and noise source.

### Make-up water sources
Municipal potable water, reclaimed wastewater ("purple pipe"), and on-site wells; policy increasingly pushes reclaimed water for cooling.`}});

N({id:'pue-wue', parent:'cooling', ord:3, title:"PUE, WUE and efficiency metrics", short:"PUE = total facility energy / IT energy; what it hides in AI halls, and the water and carbon metrics beside it.", tags:"PUE WUE CUE TUE ERE metric power usage effectiveness water usage effectiveness overhead",
levels:{
simple:`Power usage effectiveness, or PUE, is a simple ratio: all the electricity a data center uses divided by the electricity that reaches the computers. A perfect score is 1.0; a PUE of 1.2 means for every 10 units of computing power, 2 more go to cooling, lighting and power conversion. Older data centers scored 1.5 to 2; the best modern ones reach about 1.1. A matching figure for water, WUE, counts liters of water used per kilowatt-hour of computing. Both numbers help compare buildings but miss how efficiently the computers themselves work.`,
grad:`### Definitions (The Green Grid / ISO/IEC 30134)
$$ \\mathrm{PUE}=\\frac{E_{facility}}{E_{IT}},\\qquad \\mathrm{WUE}=\\frac{\\text{annual site water (L)}}{E_{IT}\\ (\\mathrm{kWh})} $$
- **CUE:** carbon emissions per IT kWh. **ERE:** energy reuse effectiveness (credits recovered heat). **TUE:** total-power usage effectiveness (also counts server-internal fans/PSU losses).

### Typical values
- Uptime Institute survey average ~1.55-1.56 (2024-25); Google fleet ~1.09 (2024); Meta ~1.08; best-in-class AI builds 1.1-1.2.
- WUE: US industry average ~1.8 L/kWh; hyperscalers report ~0.1-0.5 on-site.

### Where overhead goes
Cooling (chillers/fans/pumps), power conversion (UPS, transformers, PDUs: ~3-6%), lighting and miscellaneous. With liquid cooling and economizers, overhead falls to ~10-15%.

### Caveats in AI builds
- **IT boundary:** moving fans from the server (counted as IT) to the rack-level CDU or CRAH (counted as overhead) changes PUE without changing real energy; liquid-cooled GPU servers lower server fan power (~5-10% of server energy), which *worsens* PUE while improving total efficiency, hence TUE.
- **Partial load:** PUE is worse at low utilization.
- **Locational:** PUE ignores grid emissions and source water.

### Planning use
Facility power $=\\mathrm{PUE}\\times$ IT power: a 1 GW grid connection supports ~830 MW of IT at PUE 1.2 ([[gw-campus]]), so PUE directly sets how many GPUs fit under a power cap.

### Reading a PUE claim
Ask: measured or design? Annual average or best month? Which meter boundary (IT load at UPS output vs rack input)? Partial-load vs full-load? Self-reported PUEs for new AI halls (1.1-1.15) are usually design or best-case numbers.

Some operators also publish annualized figures by site and report them in sustainability disclosures, which allows comparison.`,
deep:`### PUE as a power-constrained resource ratio
At fixed grid capacity $P_{grid}$, IT capacity is $P_{IT}=P_{grid}/\\mathrm{PUE}$ and compute output $\\propto P_{IT}\\,\\eta_{FLOP/W}$. Reducing PUE from 1.4 to 1.15 raises IT capacity by 22%, equal to ~22% more GPUs at the same interconnection: because interconnection capacity is scarce, PUE is an economic lever beyond the electricity bill.

### Decomposition
$$ \\mathrm{PUE}=1+\\frac{P_{cool}+P_{dist\\,loss}+P_{other}}{P_{IT}} $$
With $P_{cool}\\approx\\frac{P_{IT}}{COP_{sys}}$ for chilled-water-only, $COP_{sys}$ of 4 gives +0.25; economizer-based $COP_{sys}\\approx 15$-$25$ gives +0.04-0.07; distribution losses (UPS ~2-4% at double conversion, transformers ~1%, PDU ~1%) add +0.03-0.06. Thus PUE ≈ 1.08-1.15 is the floor of current practice.

### Thermodynamic and practical floors
Lower PUE has diminishing returns: the remaining overhead is power conversion and the unavoidable 1-3% for pumps/fans. Beyond that, improvement comes from IT efficiency (energy per useful FLOP), not PUE.

### Frontier
- Source-aware metrics: hourly carbon-free energy matching; water-stress-weighted WUE.
- Workload-level energy accounting (J per token, J per FLOP-delivered) as better-aligned metrics ([[flop-mfu]]).
- **Regulation:** EU Energy Efficiency Directive (data-center reporting from 2024-26), Germany's EnEfG PUE limits (≤1.2 for new facilities from 2026), Singapore and others.

### Complementary indicators
Beyond PUE, operators track energy per token or per FLOP delivered, carbon-free energy percentage, and water stress-adjusted WUE. For AI campuses with liquid cooling, TUE (total-power usage effectiveness) and "IT-power-per-GPU-hour" metrics better capture the efficiency of the whole stack than PUE alone.

### Regulation
Germany's EnEfG, the EU Energy Efficiency Directive reporting, Singapore's green data center standards and similar rules start to impose PUE/WUE reporting or ceilings, so the metrics are becoming compliance items, not just engineering KPIs.

### Example
At 100 MW IT and PUE 1.15, facility draw is 115 MW, overhead 15 MW; cutting PUE to 1.10 saves 5 MW, equal to ~2,500 GPUs of capacity at 2 kW each, or about $10M/yr in electricity at $0.08/kWh (5 MW x 8,760 h x $0.08 = $3.5M; at $0.25 for premium sites = $11M). Overhead also scales cooling plant capex, so PUE improvements pay twice.

### Limits of the metric
PUE treats fan power inside servers as useful IT load. As liquid cooling removes server fans (5-10% of server power), measured PUE can worsen even though total energy per GPU falls, so comparisons across cooling architectures should use TUE or energy per delivered unit of compute.`}});

N({id:'utility-interconnection', parent:'power', ord:0, title:"Utility interconnection for large loads", short:"How a 100 MW-1 GW load gets a grid connection: studies, upgrades, tariffs and take-or-pay contracts.", tags:"utility interconnection large load tariff service agreement transmission study take-or-pay ERCOT PJM FERC",
levels:{
simple:`A data center asks the local electric utility for a connection the way a new town would. The utility must check whether its lines, substations and power plants can supply that much electricity without causing blackouts for others, and often has to build new equipment first. That process can take years. Utilities now commonly demand that the data center promise to pay for most of its requested power whether or not it uses it, so that other customers are not stuck with the bill if the project is cancelled.`,
grad:`### Process
1. **Request and screening:** load size (MW), ramp schedule, location, reliability (N-1, dual feed).
2. **Studies:** power flow, short-circuit, stability and transient studies; identification of network upgrades (new lines, substations, transformers).
3. **Agreements:** service/interconnection agreement, cost allocation (who pays for upgrades), collateral.
4. **Construction and energization:** often phased (e.g., 50-100 MW blocks) over 2-6 years.

### Scale
Hyperscale AI campuses now request 300 MW to multiple GW; a 1 GW load equals a large nuclear unit or the demand of ~750,000 US homes. LBNL's Dec 2024 report estimated data centers at ~4.4% of US electricity in 2023 and 6.7-12% by 2028.

### Tariff innovation
- **AEP Ohio data-center tariff (2025):** data centers must pay for a minimum share (85%) of contracted demand for up to ~12 years.
- Similar large-load tariffs in Georgia, Indiana, Virginia, Texas, with collateral and exit fees.
- **Texas SB 6 (2025):** requires large loads (≥75 MW) to disclose backup generation, share costs, and allows curtailment in emergencies.
- **FERC/DOE:** in 2025 DOE directed FERC to pursue a rule standardizing large-load interconnection; FERC rejected a co-location arrangement amendment at Talen's Susquehanna plant (Nov 2024), prompting further proceedings.

### Reliability questions
Large loads can trip offline on voltage dips (a ~1.5 GW Virginia data-center load drop in July 2024 reported by NERC) and swing quickly ([[load-swings]]), creating grid-stability concerns that interconnection rules now address (ride-through requirements).

### Bottlenecks
Transformer and breaker lead times ([[substations-transformers]]), transmission siting, and generation adequacy (capacity prices) rather than just the paperwork ([[interconnection-queues]]).`,
deep:`### Why the load is hard to interconnect
Grid planning assumed load growth of ~0.5-1%/yr; a single campus adds 1-5% to a balancing area's peak. The resource-adequacy condition is

$$ \\mathrm{LOLE}=\\sum_t P(\\text{available capacity}_t<\\text{load}_t)\\ \\le 0.1\\ \\text{days/yr} $$

and adding a flat, high-load-factor (~80-90%) demand erodes reserve margins in all hours, unlike peaky residential load. Thus the capacity cost allocated to flat loads is high; PJM's capacity auction prices rose sharply (to the cap in recent auctions) with data-center load forecasts as a major driver.

### Short-circuit and stability
Interconnecting 1 GW of power-electronic load (rectifier-fed) at a weak point (low short-circuit ratio $SCR=S_{sc}/P_{load}$ below ~3) risks control instability and voltage collapse after faults. Standards (NERC reliability guidelines for large loads, 2025) specify voltage and frequency ride-through, ramp limits, and oscillation damping. Because power-electronic loads draw constant power, a voltage dip induces higher current (negative-resistance behavior), aggravating collapse; hence ride-through setting choices (UPS transfer thresholds) matter: if UPS systems transfer to battery on a dip, the aggregate load vanishes in milliseconds, causing overfrequency/overvoltage events.

### Flexible interconnection
Studies (Duke Nicholas Institute 2025; others) suggest ~76-126 GW of new load could be added in the US with ~0.25-1% annual curtailment; hence "flexible" or curtailable interconnection and co-located storage/generation are proposed to accelerate connections ([[onsite-generation]]).

### Frontier
- Standardized large-load interconnection procedures at FERC (2026).
- Bring-your-own-capacity rules; clean transition tariffs.
- Open question: whether AI load forecasts (many duplicate or speculative requests, "phantom load") are overstated.

### Typical timeline benchmarks
For a new 100-300 MW campus: 6-12 months for load studies, 12-24 months for agreements and design, 24-48 months for substation and line construction; tight sites can reach energization in ~2-3 years only where the utility has spare transmission and equipment already ordered.

### Cost allocation
Who pays for upgrades is contested: "but-for" cost causation assigns network upgrades to the new load, while rate-basing spreads them across customers. Large-load tariffs increasingly require contributions in aid of construction and minimum-bill commitments.`}});

N({id:'substations-transformers', parent:'power', ord:1, title:"Substations and power transformers", short:"Stepping 230-500 kV down to 34.5-13.8 kV on site: 100+ MVA units with 2-4 year lead times.", tags:"substation transformer power transformer MVA step-down lead time GSU high voltage 345 kV 230 kV",
levels:{
simple:`Power arrives from the grid at very high voltage, hundreds of thousands of volts, because that wastes the least energy over long distances. Before it can be used, giant transformers at a substation step the voltage down in stages: first to tens of thousands of volts for distribution around the campus, then to hundreds of volts in the building. A single large transformer can weigh hundreds of tonnes, takes years to order and build, and there are not enough factories making them. Transformers have become one of the slowest parts of building a new data center.`,
grad:`### Chain from the grid
1. **Utility transmission** (115/230/345/500 kV AC) to the campus **high-side substation**.
2. **Main power transformers (MPTs):** 100-400 MVA, ~230/34.5 kV or 138/13.8 kV, oil-filled, with on-load tap changers; typically N+1 (two units each able to carry load).
3. **Medium-voltage (MV) distribution:** 34.5/13.8/12.47 kV switchgear and cables or overhead lines around the campus.
4. **Unit substations / step-down transformers:** 2-5 MVA, 13.8 kV to 480/415 V (or direct to DC rectifiers; see [[hvdc-800v]]).

### Why they are scarce
- **Lead times:** large power transformers ~2-4 years in 2025 (up from ~1 year pre-2020; est. from Wood Mackenzie/DOE ranges); distribution transformers ~1-2 years; prices up 60-80% since 2020.
- **Import dependence:** the US imports a large share (est. ~80%) of large power transformers and a major share of GOES inputs ([[goes-steel]]).
- **Factories:** Hitachi Energy, Siemens Energy, GE Vernova (incl. Prolec), Hyundai, HD Hyundai Electric, Hyosung, Mitsubishi Electric, Eaton, WEG, Chinese makers (TBEA, China XD, Sieyuan).
- Expansions announced 2024-26 (Hitachi, Siemens, GE Vernova, Hyundai, HD Hyundai in Alabama) take years.

### Physics and design
- Efficiency 99.5-99.8% at rated load; no-load (core) loss constant, load loss $\\propto I^2$.
- Cooling (ONAN/ONAF/OFAF), oil and paper insulation; dissolved-gas analysis for health.

### Workarounds
Standardized designs, spare strategic inventory, modular substations, refurbished/used units, and onsite generation bypassing the grid ([[onsite-generation]]); hyperscalers increasingly pre-order transformers and fund utility equipment.

### Market and capacity
Global large-power-transformer capacity expansions (Hitachi Energy, Siemens Energy, GE Vernova/Prolec, HD Hyundai) were announced in 2024-26 at ~$100M-$1B scale each, but add output only after 2-4 years.`,
deep:`### Transformer equation and core design
EMF of a winding with $N$ turns on a core of area $A_c$ with peak flux density $B_m$:

$$ V_{rms}=4.44\\,f\\,N\\,A_c\\,B_m $$

For fixed $V$ and $f$, the core cross-section $A_c\\propto V/(N B_m)$; higher $B_m$ (1.7-1.9 T in grain-oriented steel, near saturation ~2.0 T) means smaller, lighter cores. Hence the premium on high-permeability silicon steel.

### Losses
$P_{core}=P_h+P_e+P_{anom}$, where hysteresis $P_h=k_hfB_m^{n}$, classical eddy loss $P_e=\\pi^2t^2f^2B_m^2/(6\\rho_e)$ (lamination thickness $t$, resistivity $\\rho_e$), and anomalous loss from domain-wall motion. Thinner laminations (0.23-0.27 mm GOES), laser domain refining and higher silicon (3.2%) reduce $P_e$ and $P_{anom}$. Load loss: $P_{cu}=I^2R$ plus stray losses.

### Efficiency economics
A 100 MVA transformer at 99.7% still dissipates ~300 kW at full load, ~2.6 GWh/yr; loss capitalization (US$/kW) drives the choice of core grade.

### Thermal and short-circuit design
Short-circuit forces on windings scale as $F\\propto I_{sc}^2$; with per-unit impedance $z$, $I_{sc}=I_{rated}/z$. Designers pick $z\\approx8$-$15\\%$ to limit fault current while keeping voltage regulation: data-center campuses with heavy power-electronic loads need to coordinate impedance with ride-through.

### Frontier
- **Solid-state transformers (SST)** (Eaton, Schneider, Siemens, Hitachi, startups like DG Matrix, Amperesand) replacing MV/LV transformers and AC-DC stages with silicon-carbide converters for 800 V DC; efficiency ~98%, volume smaller, but still unproven at MV in AI fleets.
- Amorphous-metal core units and DOE efficiency standards pushing the core-steel mix.
- Digital twins and monitoring to extend life of aging fleets (>50% of US power transformers are >33 years old per DOE).

### Costs
A 100-300 MVA, 230 kV class unit costs several million dollars to ~$10M+ (est.) and weighs 150-400 tonnes; transport requires special rail or heavy-haul planning.

### Failure and spares
Large power transformers are seldom stocked; failure of one without a spare can mean a 12-24 month outage, so utilities and campuses with N+1 designs buy spares in advance, which aggravates scarcity. Monitoring (dissolved gas analysis, bushing sensors) extends life and flags faults early.

### Standards
IEEE C57 and IEC 60076 govern design, testing (impulse, temperature rise, short-circuit withstand), and efficiency; factory acceptance testing alone can take weeks.`},
policy:{who:`Large power transformers: Hitachi Energy, Siemens Energy, GE Vernova/Prolec, HD Hyundai Electric, Hyosung HICO, Hyundai, Mitsubishi Electric, Chinese (TBEA, China XD, Sieyuan), WEG, Virginia Transformer (US). Top 5 hold the bulk of global high-end capacity (est.).`,choke:`Core steel (GOES), copper, skilled winding labor, test capacity, and bushings/tap changers; each unit is custom engineered.`,china:`China is a large producer and exporter of transformers and the largest GOES maker; US imports from China fell with tariffs; Chinese data-center transformers serve domestic builds.`,controls:`US Section 232 steel/aluminum and derivative tariffs, anti-dumping on GOES; DOE efficiency rules; DPA/ Presidential interest in boosting domestic transformer output (2024-26).`}});

N({id:'goes-steel', parent:'substations-transformers', ord:0, title:"Grain-oriented electrical steel (GOES)", short:"The silicon-steel laminations in every transformer core: made by a handful of mills, one in the US.", tags:"GOES grain oriented electrical steel silicon steel Goss texture Cleveland-Cliffs Baowu Nippon Steel POSCO transformer core",
levels:{
simple:`Inside every large transformer is a stack of thin steel sheets that guide the magnetic field. This is not ordinary steel: it contains about 3% silicon and is processed so its crystals all line up in one direction, which makes magnetic energy flow through it with very little waste. Only a few mills in the world can make it, because it takes dozens of finely controlled heating and rolling steps. China's Baowu is generally cited as the world's largest producer. In the United States, a single company, Cleveland-Cliffs, makes it, which makes transformers, and therefore data centers and the grid, depend on that supply.`,
grad:`### What it is
- Fe-~3% Si steel, 0.18-0.35 mm thick, with a strong **Goss texture** {110}<001> so that the easy magnetization axis lies along the rolling direction, giving high permeability and low core loss (~0.7-1.1 W/kg at 1.7 T, 50 Hz for modern grades).
- Coated with an insulating glass film plus phosphate coating; laser or mechanical **domain refinement** cuts loss ~5-10%.

### Process (why it is hard)
Casting and hot rolling, with inhibitor precipitates (AlN, MnS) controlling secondary recrystallization; cold rolling to final thickness; decarburizing anneal; high-temperature box anneal (~1,200 °C for days) in which Goss grains grow abnormally; coating and flattening. Yield, chemistry and annealing know-how are closely guarded; new greenfield lines take 3-5 years and >$1B to reach full qualification.

### Supply (as of 2025-26, est.)
- Global GOES production ~3-4 Mt/yr; **Baowu (China)** is generally cited as the largest producer; also Shougang, TISCO/Ansteel (China), **Nippon Steel**, **JFE**, **POSCO**, **Aperam** (France), and Thyssenkrupp's former electrical-steel unit (now under Jindal Stainless, est.).
- **Cleveland-Cliffs** (Butler Works, PA, and Zanesville, OH) is the **only US producer**; it has announced investments (a reported ~$200M Butler Works expansion) and a reported ~$400M Pentagon contract for electrical steel.
- Grades: conventional (CGO), high-permeability (HiB), laser-scribed domain-refined.

### Policy and market effects
- Transformer lead times and prices are tied to GOES availability.
- Alternatives: **amorphous metal** cores (Hitachi/Metglas) for distribution units, but unsuitable for large power transformers at present; nanocrystalline; non-oriented steel is worse for transformers.
- US trade: tariffs and Section 232 measures on steel and derivative goods; antidumping duties on GOES from several countries; debates over DOE distribution-transformer efficiency rules that raise demand for GOES or amorphous alternatives.`,
deep:`### Physics of the texture
Magnetocrystalline anisotropy in bcc iron: easy axes <100>, hard <111>. Cutting the sheet so that <100> aligns with the rolling direction (Goss orientation {110}<001>) lets the field magnetize via 180° domain-wall motion with small anisotropy energy. The anisotropy energy density is

$$ E_a=K_1(\\alpha_1^2\\alpha_2^2+\\alpha_2^2\\alpha_3^2+\\alpha_3^2\\alpha_1^2)+K_2\\alpha_1^2\\alpha_2^2\\alpha_3^2,\\quad K_1\\approx 4.8\\times10^4\\ \\mathrm{J/m^3}\\ (\\text{Fe}) $$

Misorientation angle $\\beta$ from <001> increases loss and reduces permeability; HiB grades have ~3° mean misorientation vs ~7° for CGO.

### Secondary recrystallization
Fine inhibitor precipitates pin grain boundaries (Zener pinning pressure $P_Z=3f\\gamma_b/2r$, volume fraction $f$, radius $r$, boundary energy $\\gamma_b$). When inhibitors dissolve non-uniformly at high temperature, a few Goss-oriented grains with a mobility advantage break free and consume the matrix, growing to cm-scale. The window is narrow: temperature ramp, atmosphere and inhibitor chemistry must be controlled to within a few degrees, explaining low yield and few producers.

### Loss reduction
Eddy loss $P_e\\propto t^2$; going from 0.30 to 0.23 mm cuts classical eddy loss ~40%. Domain refinement lowers anomalous loss by shortening the domain-wall spacing. Silicon raises resistivity ($\\rho_e$ rises ~11 µΩ·cm per 1% Si) but embrittles steel above ~3.5% Si, limiting content (6.5% Si by CVD exists for high-frequency uses).

### Frontier
- **Low-cost, no-inhibitor routes** (thin-slab casting, new inhibitor chemistries) and thinner gauges 0.18 mm.
- **Amorphous/nanocrystalline** for distribution; **superconducting/HTS** transformer concepts.
- **Magnetization-induced noise** and loss at harmonics from rectifier loads (data centers) favor lower-loss grades.

### Supply-chain mechanics
Transformer makers qualify specific GOES grades and mills; switching suppliers requires re-testing loss and noise, so lead times for core steel are a hidden critical path. Domestic-origin GOES can only supply a fraction of US transformer demand, so most US-made transformers still depend on imported core steel or laminations cut abroad. Cleveland-Cliffs also supplies its own transformer-lamination business; expansion plans aim to raise output and move toward thinner, domain-refined grades, but ramps take multiple years.

### Why it matters for AI
Each GW-scale campus needs hundreds of MVA of transformation at multiple voltage levels, so core-steel supply indirectly gates data-center energization schedules, and is a plausible target of trade measures and industrial policy.`},
policy:{who:`Global: Baowu (usually cited as largest by volume), Nippon Steel, JFE, POSCO, Shougang, TISCO, Ansteel, Aperam, Jindal (ex-Thyssenkrupp). US: Cleveland-Cliffs only.`,choke:`Chemistry/annealing know-how and multi-year qualification; a single US supplier for domestic-origin cores; transformer makers also qualify imports from Japan, Korea and Europe.`,china:`Baowu is generally cited as the largest GOES producer; China is self-sufficient with high-grade capacity and a major exporter of transformers; high-end HiB output has risen.`,controls:`US Section 232 steel derivative tariffs and AD/CVD on GOES imports; Cleveland-Cliffs investments and defense contracts; DOE efficiency standards. No Chinese export controls on GOES (as of this writing; unverified).`}});

N({id:'switchgear-ups', parent:'power', ord:2, title:"Switchgear, UPS and power distribution", short:"Breakers, static switches and double-conversion UPS: how 99.999% availability is built and what it costs in efficiency.", tags:"switchgear UPS PDU static transfer switch double conversion eco mode lithium ion breaker arc flash busway",
levels:{
simple:`Between the substation and the racks sit electrical cabinets that route and protect power. Circuit breakers disconnect faults in a fraction of a second. Uninterruptible power supplies, or UPS units, hold batteries that keep the computers running for the few minutes it takes for backup generators to start. Redundant paths mean no single failure can shut a hall down. All this equipment wastes some power and fills much floor space, so designers keep looking for ways to simplify it without losing reliability.`,
grad:`### Typical chain (AC)
Utility MV → MV switchgear (13.8/34.5 kV vacuum breakers) → step-down transformer → LV switchgear (480/415 V) → **UPS** → output distribution → PDUs/busway → rack power shelves ([[ibc-vrm-chain]]).

### UPS
- **Double-conversion (online):** rectifier → DC bus (with batteries) → inverter, giving a clean output and zero transfer time; efficiency ~95-97%.
- **Eco/line-interactive modes:** ~98-99% efficiency, with fast static switch fallback.
- **Batteries:** VRLA (older) vs **Li-ion** (now majority for new builds): 5-15 min ride-through, smaller footprint.
- Sizes: 500 kW-1.5 MW modules, in parallel.

### Redundancy topologies
N+1, 2N (two independent paths, Tier IV), 2(N+1); "block redundant" and "distributed redundant" designs. AI training halls often use less redundancy at the rack level (checkpointing handles failures) while keeping utility-side redundancy.

### Efficiency and cost
Overall electrical losses 5-8% for traditional AC chains. UPS and generator-related equipment can be 15-30% of facility capex.

### Vendors
Eaton, Schneider Electric (APC), Vertiv, ABB, Siemens, Hitachi Energy, Mitsubishi Electric, Legrand, Delta; switchgear lead times 1-2 years for medium-voltage gear in 2025-26.

### Trend: rationalization
Hyperscalers use battery-in-rack (BBU) or distributed UPS concepts (OCP), reduced UPS where grid + onsite generation provide resilience, and DC distribution to remove rectifier/inverter stages ([[hvdc-800v]]). Safety challenges: arc-flash energy at 480 V and 100+ kA fault currents, and DC arc extinguishing.

### Typical sizes
A 100 MW hall may carry ~30-50 UPS modules (1-2.5 MW each) and 10-20 MV switchgear lineups; UPS plus battery rooms can occupy as much floor area as the white space they back up.`,
deep:`### Availability math
For a system with component availability $A_i$ in series, $A=\\prod A_i$; with parallel redundant paths $A_{2N}=1-(1-A_{path})^2$. If a single path is 99.9% (8.8 h/yr down), 2N gives 99.9999% in theory, but common-mode failures (shared control, maintenance errors) limit real availability to ~99.99-99.999%. For AI training, a different metric dominates: **effective training time** loss from failures, $\\mathrm{ETTR}=1-\\sum(\\text{downtime+lost work})/T$; because checkpointing bounds lost work, resilience investment shifts to ride-through of power events (to avoid job restarts) rather than 5-nines uptime ([[checkpointing]]).

### UPS energy sizing
Energy for $t$ minutes ride-through at power $P$: $E=Pt/\\eta_{inv}/\\mathrm{DoD}$; for 1 MW × 5 min = 83 kWh ÷ 0.95 ÷ 0.8 ≈ 110 kWh nominal. Li-ion's higher power density (C-rate 3-5C) matches short ride-through.

### Short-circuit and protection
Prospective fault current at LV bus $I_{sc}=S_{xfmr}/(\\sqrt3 V z)$; a 3 MVA, 480 V, 6% transformer gives ~60 kA; upstream clearing time sets incident energy $E_i\\propto I_{arc}\\,t$ (IEEE 1584). High-resistance grounding, zone-selective interlocking, and arc-flash relays reduce $t$. DC systems at 800 V have no current zero-crossings, so solid-state breakers or hybrid breakers (commutation + varistor) are needed, with energy to dissipate $\\tfrac12LI^2$ for system inductance $L$.

### Frontier
- Grid-forming UPS and BESS participating in grid services.
- Medium-voltage UPS and SSTs ([[substations-transformers]]).
- Supercapacitor/battery ride-through at rack level for load smoothing ([[load-swings]]).

### Lead times and cost
Medium-voltage switchgear and UPS lead times lengthened to 12-24+ months in 2024-26, adding to schedule risk; UPS/switchgear typically make up 10-20% of facility capex (est.).


### Alternatives under evaluation
Rack-level backup (BBU shelves), flywheels (niche), and grid-interactive UPS offering demand response; reduced-redundancy training halls rely on checkpointing instead of 2N distribution.

### Maintenance and concurrency
Tier III/IV designs allow maintenance without load interruption via redundant paths and tie breakers; training halls with checkpointing can relax this, but inference halls and shared clouds typically keep 2N or N+1 to meet SLAs.

### Standards
IEC 62040 (UPS), IEEE 1584 (arc flash), NFPA 70/70E, and UL 1778 govern design and safety; AI densities (hundreds of kA fault levels) raise arc-flash category and force remote racking and arc-resistant switchgear.`}});

N({id:'bess-storage', parent:'power', ord:3, title:"Batteries and BESS for data centers", short:"From rack-level BBUs to 100+ MW grid batteries: ride-through, peak shaving, load smoothing and grid services.", tags:"BESS battery energy storage LFP lithium Megapack peak shaving ride-through smoothing grid services flexibility",
levels:{
simple:`Batteries do three jobs for data centers. Small batteries in each rack or cabinet keep servers running for a few minutes if the grid blips. Larger batteries can soften the sharp rises and falls of AI power use so the electric grid does not feel them. And the largest batteries, as big as a warehouse, can store cheap or surplus power and release it when power is scarce, letting a campus connect to the grid sooner or draw less at peak hours. Battery cost has dropped enough that these uses are becoming practical.`,
grad:`### Battery roles
1. **Ride-through/backup (UPS):** 5-15 min, MW-scale, power-dense Li-ion (NMC/LFP).
2. **Load smoothing:** absorb/supply the training-load swings of ±20-50% at 0.1-10 Hz to protect grid and generators ([[load-swings]]). Needs high cycle life (millions of shallow cycles), so supercapacitors, LFP, or LTO batteries.
3. **Peak shaving and capacity:** 2-4 h storage shifts consumption off peak capacity-price hours, reducing demand charges and interconnection needs.
4. **Bridging power:** battery + onsite gas to cover until grid upgrades ([[onsite-generation]]).
5. **Grid services:** frequency response, flexible load.

### Technology
- **LFP (lithium iron phosphate)** dominates stationary storage (safe, ~6,000+ cycles); system cost ~$150-250/kWh for utility-scale in 2025-26 (est.), with Chinese suppliers (CATL, BYD, EVE, Hithium) dominant; US-based: Tesla Megapack, Fluence, Wärtsilä.
- **Sodium-ion**, flow, and iron-air (Form Energy) for long-duration (>8 h) in development.

### Examples
xAI's Colossus used Tesla Megapacks for smoothing (reported); NVIDIA GB300 shelves have onboard capacitors; Google/others sign flexible-load agreements (demand response) with utilities.

### Constraints
Fire safety (NFPA 855), siting, cell supply and tariffs on Chinese batteries (Section 301, AD/CVD), FEOC restrictions in tax credit rules, and interconnection of BESS as well.

### Safety and codes
Large lithium installations follow NFPA 855 and UL 9540; thermal-runaway propagation testing (UL 9540A) and spacing and ventilation rules apply, which constrain siting next to data halls.

### Modes of operation
Batteries in data-center service are commonly configured for fast-response stacking: UPS ride-through first, then smoothing, then peak-shaving, with a state-of-charge floor reserved for backup. Control software coordinates with the grid operator's signals and with the training scheduler so that batteries are charged when the cluster is idle.

### Supply chain and policy
Chinese cell makers dominate LFP supply; US tariffs, FEOC (foreign entity of concern) restrictions in tax credits and domestic cell plants (Tesla, LG, Ford/CATL license, AESC) shape costs and availability. Sodium-ion and iron-based chemistries offer non-lithium alternatives but are early in volume.`,
deep:`### Smoothing sizing
GPU load alternates between compute phase power $P_h$ and communication phase $P_l$ with period $T$. For a square-wave swing $\\Delta P=P_h-P_l$, a storage system supplying the AC component to hold grid draw constant needs energy swing

$$ \\Delta E=\\frac{\\Delta P\\,T}{4}\\ \\ (\\text{half-cycle},\\ 50\\%\\text{ duty}) $$

For $\\Delta P=300$ MW (30% of 1 GW) and $T=2$ s: $\\Delta E=150$ MJ ≈ 42 kWh, tiny energy but huge power (300 MW) and ~$1.6\\times10^{7}$ cycles/year, which far exceeds the deep-cycle life of Li-ion; this is why supercapacitors ($10^6$+ cycles) or power-electronics buffers do this job. Hence smoothing is a power-electronics/capacitor problem more than an energy problem.

### Peak shaving economics
Value $=\\Delta P\\times(\\text{capacity price})+\\text{energy arbitrage}$. For PJM capacity prices of ~$300/MW-day (≈$110k/MW-year), a 100 MW/400 MWh BESS earns ~$11M/yr from capacity alone vs capex ~$80-100M (at $200-250/kWh), within 8-10-year payback before arbitrage and avoided interconnection upgrades.

### Degradation
Capacity fade $\\propto \\sqrt{t}$ (calendar, SEI growth) plus cycle fade; high-rate shallow cycling at 25-35 °C is benign; thermal runaway propagation is the safety constraint.

### Frontier
- Rack-integrated supercapacitor/BBU smoothing (GB300 power shelves; reportedly up to ~30% peak reduction, NVIDIA figure).
- Grid-forming inverters for islanded campuses.
- Policy: tariffs on Chinese LFP cells and FEOC rules raise US costs.

### Cost trend
LFP cell prices fell below $60/kWh in China by 2025 (est.), with installed systems in the US ~$150-250/kWh including tariffs, enabling 4-hour BESS to compete with peaker plants for capacity value.

### Duration choices
Seconds (smoothing), minutes (UPS ride-through), hours (peak shaving, bridging), and days (resilience) require different chemistries and power/energy ratios; most data-center batteries are power-optimized (high C-rate), unlike grid batteries optimized for 2-4 h.


### Interaction with the grid
Co-located batteries can let a campus connect earlier under flexible-interconnection agreements, by promising to limit grid draw during stress hours, converting a hard capacity limit into a contract. Utilities and regulators are formalizing such arrangements.`}});

N({id:'backup-gensets', parent:'power', ord:4, title:"Backup generators and turbines", short:"Diesel gensets still anchor resilience; emissions permits, lead times and gas alternatives are changing that.", tags:"diesel generator genset backup Caterpillar Cummins Rolls-Royce MTU Tier 4 emissions fuel storage gas engines turbine",
levels:{
simple:`If the grid fails, big diesel engines connected to generators start within seconds and take over, running as long as there is fuel. Data centers keep rows of them outside the building, each about the size of a shipping container and producing a few megawatts. They rarely run, but must be tested, fueled and permitted. Demand for them has surged with AI, so there are waiting lists of a year or two, and air-quality rules limit how often they may run. Some operators are moving toward gas-fueled engines and turbines that can also supply power during normal operation.`,
grad:`### Standard design
- Diesel gensets 2-3.5 MW (e.g., Caterpillar 3516/C175, Cummins QSK95, Rolls-Royce/MTU 20V4000, Kohler/Generac), medium-voltage (13.8 kV) or LV, paralleled with switchgear; N+1 or 2N.
- On-site fuel for 24-72 h (hundreds of thousands of liters at campus scale); contracts for refueling.
- **Start time:** 10-15 s to load; UPS bridges.

### Scale
A 1 GW campus needs ~300-400 gensets at 2.5-3 MW with redundancy: serious capex ($0.5-1M per MW), site area, noise and emissions.

### Regulatory limits
- Air permits: **EPA Tier 2** is typical for emergency units; Tier 4 final (SCR) for units that run for non-emergency demand response; hours limited (~100 h/yr maintenance and testing).
- Local constraints (Northern Virginia, Ireland, Frankfurt) increasingly tighten permits for large diesel fleets.

### Alternatives
- **Natural-gas reciprocating engines** (Wärtsilä, Jenbacher/INNIO, Caterpillar, Cummins) and **gas turbines** for continuous onsite generation plus backup; **fuel cells** (Bloom) and **battery** solutions ([[bess-storage]]).
- Some operators eliminate diesel in favor of two independent grid feeds plus gas or batteries.

### Supply
Genset and large-engine capacity was tight in 2024-26 (lead times 12-30+ months), pushing costs up and extending schedules; Caterpillar, Cummins, Rolls-Royce expanded production.

### Fuel logistics
A 3 MW genset burns ~800 L/h at full load; 48 h at 300 units is ~11 million L, so storage tanks, refueling contracts, and spill regulations are significant.

### Reliability metrics
Start-on-demand reliability for well-maintained diesel fleets is 99%+ per unit, but common-mode risks (fuel contamination, controls) mean operators diversify fuel and maintenance.

### Cost
Installed cost of $0.5-1M per MW with ~$50-100/kW-yr O&M; for a GW campus this is a $0.5-1B line item that rarely runs.`,
deep:`### Reliability math
For $n$ gensets each with start-on-demand failure probability $p\\approx0.01$-$0.02$, an N+1 system carrying a load needing $n-1$ units fails if at least 2 fail: $P_f=1-\\sum_{k=0}^{1}\\binom{n}{k}p^k(1-p)^{n-k}$; for $n=10$, $p=0.015$: $P_f\\approx 0.009$. To reach 99.99% demand-start reliability, designers use 2N or add more spares, a heavy capital burden at GW scale and one reason operators weigh alternatives.

### Engine dynamics
A diesel genset accepts block loads of ~25-50% rated at once (frequency dip of ~5-8%), so UPS and staged load transfer are required; GPU loads (constant-power, rectifier-fed) with sharp swings ([[load-swings]]) can trigger genset instability (hunting) because genset governors and AVRs are tuned for conventional loads; operators over-size or derate generators (2-3× load factor) or add BESS buffers.

### Emissions physics
NOx formation (thermal Zeldovich) rises with peak flame temperature; Tier 4 uses SCR with urea (diesel exhaust fluid) to reduce NOx ~90%, adding supply and maintenance complexity. Hours-limited emergency units are exempt from the tightest limits but regulators review aggregate fleets (hundreds of units) as major sources.

### Frontier
- Hybrid power plants (gas engines + BESS + grid) operating continuously, backed by the grid rather than the reverse.
- Hydrogen-ready turbines (limited practical).
- Regulators allowing backup gensets to provide demand response (EPA guidance 2025) vs air-quality pushback.

### Testing regime
Monthly no-load and annual load-bank tests; reliability depends on maintenance, fuel quality and starting batteries. Black-start demonstrations are part of commissioning (integrated systems testing).


### Alternatives to diesel
Renewable diesel (HVO) can cut lifecycle emissions in existing engines; gas engines require pipeline gas or on-site storage (LNG/CNG), and have slower load acceptance than diesel unless paired with batteries.

### Alternatives to a full genset fleet
Some hyperscalers pair two independent utility feeds with battery ride-through and a smaller genset fleet covering only critical loads; others contract with local utilities for demand response to reduce capacity reserved for backup. The emissions permitting burden of hundreds of gensets (aggregate NOx and particulates) has made regulators scrutinize fleets as a single stationary source, so cumulative permitting is a siting risk.

### Notes on lead time
Large diesel engines (>2 MW) saw lead times lengthen from ~6 months to 12-24+ months in 2024-26 as data-center demand collided with limited foundry and turbocharger capacity, and OEMs added capacity.`}});

N({id:'onsite-generation', parent:'power', ord:5, title:"On-site and behind-the-meter generation", short:"Gas turbines, engines, fuel cells and nuclear deals: how AI campuses are bypassing the interconnection queue.", tags:"behind the meter onsite generation gas turbine fuel cell Bloom nuclear SMR xAI Stargate GE Vernova co-location bridging power",
levels:{
simple:`Waiting years for the grid to supply enough electricity is a luxury that AI companies feel they cannot afford, so many now build their own power plants next to the data center. Most use natural gas, in turbines like small jet engines or in engines like giant car motors. Others buy fuel cells, or sign deals to restart or buy power from nuclear plants. These "behind the meter" plants can be built faster than grid connections, but gas turbines themselves are sold out for years, and local residents sometimes object to the pollution.`,
grad:`### Why
Interconnection delays (3-7 years for large loads in some regions) and capacity shortages make **bring-your-own-power** attractive; tech firms accept higher cost per kWh for speed.

### Options (as of 2026)
- **Aeroderivative and industrial gas turbines:** GE Vernova (LM2500/LM6000, 7HA), Siemens Energy, Mitsubishi Power, Solar Turbines (Caterpillar), Baker Hughes (NovaLT). xAI's Memphis Colossus used mobile turbines (permit controversy); OpenAI/Oracle/Crusoe Stargate in Abilene, Texas uses onsite gas plus grid.
- **Reciprocating gas engines:** Wärtsilä, INNIO Jenbacher, Caterpillar, Cummins: faster to deploy in 10-20 MW blocks, good part-load, lower efficiency than combined cycle.
- **Fuel cells:** Bloom Energy SOFCs (agreements with Oracle, AEP, Brookfield 2025) deliver power in months with ~50-60% electrical efficiency and lower NOx.
- **Nuclear:** Microsoft-Constellation Crane (TMI-1) restart (target 2027-28), Amazon-Talen Susquehanna, Meta-Constellation Clinton, Google-Kairos/Elementl SMR deals; mostly for 2028+.
- **Solar+storage:** limited by land and low capacity factor (~25%).

### Constraints
- Turbine backlogs: GE Vernova, Siemens Energy and Mitsubishi reported order books extending to ~2028-2030 (est.).
- Gas supply/pipeline capacity, air permits, noise.
- Reliability: islanded plants need N+2 redundancy and grid backup; combined-cycle efficiency (~60%) requires steam plants not suited to short timelines.

### Costs
New gas generation $2,000-2,500/kW (up from ~$1,000 pre-2022, est.), LCOE roughly $80-120/MWh.

### Typical hybrid
A common 2025-26 pattern: grid connection for partial capacity, gas turbines or engines for "bridging" and backup, battery for smoothing, and a long-term plan for nuclear or renewable PPAs, with gas retained as firm capacity.

Permitting for new gas generation (air permits, pipeline laterals) is itself a multi-year path in some states.`,
deep:`### Efficiency and heat rate
Simple-cycle aeroderivative turbine electrical efficiency ~35-40% (heat rate ~9,000-9,500 Btu/kWh); recip engines 42-48%; CCGT 55-62%; SOFC 50-60%. Delivered power per cubic foot of gas scales as $\\eta$; the fuel cost at $4/MMBtu is $\\approx$ heat rate × price = $36-38/MWh for simple-cycle vs ~$25/MWh CCGT.

### Availability needed for islanding
To supply a load $L$ with units of size $u$ and forced outage rate $q\\approx0.03$-$0.05$ (turbines) without the grid, the number of units $n$ is chosen so that $P(\\text{available}<L)\\le\\epsilon$ via binomial: for $L=1$ GW built from 50 MW aeroderivatives (needs 20), N+4-5 gives $\\epsilon\\sim10^{-3}$; this overbuild (~25%) is a main cost of islanding. Grid backup reduces it dramatically, hence "hybrid" designs that keep a grid connection for backup.

### Grid interaction
Behind-the-meter co-location at a power plant (nuclear) still uses grid services; FERC's treatment of network-service charges and the Susquehanna decision (rejected expanded co-located load in Nov 2024) shows the regulatory friction ([[utility-interconnection]]).

### Emissions
Turbine NOx 15-25 ppm with dry low-NOx combustors; SCR to 2-5 ppm; plume impact and permitting (Title V, PSD) determine siting. CO₂ intensity ~0.4-0.55 t/MWh; claims of 24/7 carbon-free energy conflict with gas.

### Frontier
- Gas + CCS pilots; SMRs (Oklo, X-energy, Kairos, NuScale, TerraPower) with first-of-a-kind deliveries ~2030.
- Waste-heat use and combined heat-and-power.
- Policy: Federal permitting and emergency orders for data-center power (2025 executive actions).

### Fuel supply
At 9,000 Btu/kWh a 1 GW simple-cycle plant burns ~9,000 MMBtu/h, roughly 200 MMcf/d of gas, which needs a dedicated pipeline lateral and firm transport contract.

### Economics versus the grid
Onsite gas at $80-120/MWh is above typical industrial grid rates ($60-90/MWh) but cheap relative to the $/GPU-month of idle capital, so speed dominates. As the grid connects, many campuses plan to keep onsite plants for backup and flexibility.

### Environmental and community issues
Turbine NOx, noise, and local air-permit disputes (e.g., Memphis) have drawn litigation and regulatory scrutiny; some operators adopt SCR and battery hybridization to reduce emissions and permitting friction.

### Policy
Federal initiatives in 2025 on data-center permitting, federal-land siting, and gas-pipeline expansion aim to accelerate onsite and grid-adjacent generation; state responses vary.`}});

N({id:'interconnection-queues', parent:'power', ord:6, title:"Grid constraints and interconnection queues", short:"Why new generation takes ~5 years to connect, why capacity prices spiked, and how large-load queues compare.", tags:"interconnection queue FERC Order 2023 PJM capacity auction ERCOT large load transmission generation adequacy LBNL Queued Up",
levels:{
simple:`New power plants have to wait in line for permission to connect to the grid, and the line is long: studies find projects typically wait about five years from request to operation, and most never get built. Meanwhile data centers want enormous amounts of new power quickly. The mismatch pushes up electricity prices in some regions, strains transmission lines, and forces regulators and utilities to decide who goes first and who pays. It is a main reason that AI campuses look for sites with spare power and consider building their own.`,
grad:`### Generation queues
- LBNL "Queued Up": ~2,600 GW of generation and storage in US queues at end-2023 (mostly solar, storage, wind); median time from request to commercial operation ~5 years for projects built in 2023 (up from ~2 yrs in 2008); completion rates only ~14-20%.
- **FERC Order 2023 (2023)** moved to cluster studies and first-ready-first-served with penalties; implementation 2025-26.

### Large-load queues
- **ERCOT:** large-load interconnection requests surged to well over 200 GW by 2025 (many speculative); SB 6 adds curtailment rules.
- **PJM:** data-center load forecasts drove capacity auction prices to record levels (2025/26: ~$270/MW-day; 2026/27 and later at the price cap, ~$330/MW-day), raising retail bills in the mid-Atlantic; PJM proposed expedited processes and "bring your own generation".
- **Utilities in Georgia, Virginia, Arizona, Ohio, Indiana:** gigawatts of signed or requested data-center load.

### Transmission
New high-voltage lines take 7-10+ years (permitting, siting). Reconductoring, grid-enhancing technologies (dynamic line rating), and upgrades at substations are faster options. Transformers and breakers are material constraints ([[substations-transformers]]).

### Adequacy
NERC's long-term reliability assessments (2024-25) flagged elevated risk across many regions due to load growth from data centers and electrification vs retirements.

### Strategies
Colocate with generation (nuclear/gas), flexible interconnection with curtailment, siting in regions with spare transmission (Texas Panhandle, Midwest, Mountain West), and "speed to power" as a siting criterion ([[dc-siting]]).

### Reform measures
FERC Order 2023 (cluster studies, readiness deposits, penalties for withdrawals) and PJM's 2025 reforms (one-time fast-track for projects with firm backing) aim to cut speculative requests; state initiatives (Texas SB 6, Ohio, Georgia) target large loads specifically.`,
deep:`### Queue statistics and attrition
Let the cohort of requested projects be $N_0$; completion probability by time $t$ follows approximately $1-e^{-\\lambda t}$ with withdrawals concentrated after cost allocation from system-impact studies reveals upgrade costs. Cluster study reforms aim to reduce speculative requests via deposits scaling with MW. The overall median ~5-year timeline combines ~2-3 years of study and ~2 of construction/permitting.

### Capacity market mechanics
Capacity auctions clear $\\min$ cost resources to meet a demand curve (VRR); adding $\\Delta D$ MW of forecast peak shifts the demand curve right; with a steep supply curve near the margin (few new entrants, retirements), clearing price rises sharply. For PJM, a few GW of added forecast demand against a ~150 GW requirement, on a thin supply margin, moved prices up several-fold. The cap/floor settlement (~$325/MW-day) bounds prices but not costs, shifting them to rate payers; policy debate: whether data centers should bear cost-causation.

### Power-flow limits
Thermal ratings $S=\\sqrt3 VI$ cap line flows: a 345 kV, 2,000 A conductor carries ~1.2 GVA; N-1 contingency criteria halve usable capacity in meshed networks. Voltage stability limits (the "nose" of P-V curves) bind earlier in weak areas. Adding 1 GW constant-power load near the nose is destabilizing; hence required reactive support (STATCOMs) and generation siting.

### Frontier
- DOE/FERC 2025-26 large-load interconnection rulemaking.
- Dynamic line rating and advanced conductors increasing capacity of existing corridors by ~20-40%.
- Demand flexibility: studies (Duke, 2025) found ~76-126 GW of new load could connect with modest curtailment, which regulators are formalizing.

### What it implies for AI siting
Regions with surplus transmission and generation, or with existing retired-plant interconnection rights (brownfield coal/gas sites), receive disproportionate demand because they can connect faster than greenfield sites.

### Interaction with large loads
Because load and generation queues are separate processes, a utility can approve a data-center load before the generation needed to serve it exists, which is how regional capacity shortfalls arise; "bring-your-own-generation" rules aim to couple the two.`}});

N({id:'hvdc-800v', parent:'power', ord:7, title:"800 V DC data-center power architecture", short:"Rectify once at the edge of the hall and deliver ~800 V DC to racks: 15x less current than 54 V, fewer conversion stages.", tags:"800 VDC HVDC solid-state transformer SST Mt Diablo Kyber SiC GaN busbar DC distribution safety",
levels:{
simple:`Today, electricity reaches a rack as alternating current, which each rack converts to low-voltage direct current for its chips. As racks climb past 100 kilowatts, the low-voltage busbars become enormous. The new plan is to convert once, at the edge of the room, to direct current at 800 volts and send that to the rack, where a compact converter makes the low voltage. Higher voltage means much less current, thinner copper and fewer conversion steps. The challenge is safety and protection: direct current is harder to switch off than alternating current.`,
grad:`### Motivation
- At 54 V, a 600 kW rack needs >11 kA; at 800 V, ~750 A. Copper cross-section and busbar I²R scale down ~15×/200×.
- Removes AC power shelves from the rack, freeing space for compute (NVIDIA estimates rack space gains and efficiency improvements of up to ~5% end-to-end; vendor claim).
- Fewer stages: grid AC → SST/rectifier → 800 V DC → in-rack DC-DC (to 48/12 V) → VRM, instead of AC → UPS → PDU → PSU (AC-DC) → 54 V → VRM.

### Who and when
- **NVIDIA (May-Oct 2025):** announced an 800 V DC architecture for 2027 (Kyber racks, Rubin Ultra), with partners Infineon, Navitas, onsemi, ST, TI, Vertiv, Eaton, Schneider, ABB, Siemens, Delta, Flex, Lite-On, Heron Power and others.
- **OCP:** Mt Diablo (Meta, Microsoft, Google) ±400 V DC rack-power spec; Open Rack v3 HPR.
- Chinese players: Huawei Digital Power and others already deploy 240/336 V HVDC in telecom/DCs.

### Components
- **SiC and GaN power devices** (Infineon, Wolfspeed, onsemi, Navitas, ROHM, STMicro).
- **Solid-state transformers** (SSTs): MV AC to 800 V DC in one stage with isolation at high frequency.
- **Solid-state circuit breakers** and DC contactors.
- Isolated DC-DC at 800 V → 50 V (LLC/DAB resonant) in the rack (~98% efficiency).

### Challenges
Arc-flash and fault clearing without zero crossings, standards (UL/IEC for 800 V DC DCs, NEC), workforce training, grounding schemes (±400 V mid-point), and interoperability across vendors; first deployments 2026-27.

### Who needs it first
Rack power above ~200-300 kW; below that, 54 V remains workable.`,
deep:`### Loss scaling
For a bus of resistance $R$ delivering power $P$ at voltage $V$, $P_{loss}=P^2R/V^2$. Holding conductor cross-section fixed, going 54 V → 800 V reduces loss by $(800/54)^2\\approx 219\\times$; holding loss fixed, copper mass falls by the same factor (in practice limited by insulation and creepage requirements, so claims of ~45% less copper per rack are system-level, not conductor-level).

### Conversion efficiency
End-to-end efficiency $\\eta=\\prod\\eta_i$. AC chain to the 54 V bus: transformer 99.0 × UPS 97 × PDU 99.5 × PSU 97.5 ≈ 93%. 800 V DC: SST 98.5 × in-rack 800→50 V DC-DC 98 ≈ 96.5% to the same point; the gain of ~3-5 points on 1 GW of IT equals 30-50 MW, i.e., roughly 30-50 MW more compute from the same grid connection.

### DC protection physics
A DC fault current rises with $L/R$ time constant; interrupting requires dissipating $\\tfrac12LI^2$ and generating an opposing voltage exceeding the bus voltage. Mechanical breakers rely on arc stretching in air or magnetic blowout; at 800 V, arcs sustain for long durations unless chute design forces arc voltage >800 V. Solid-state breakers (SiC MOSFET/IGBT with MOV clamps) interrupt in microseconds, limiting peak fault current, but add ~0.1-0.3% conduction loss and cost.

### Frontier
- Standards: IEC 62040/UL updates; OCP specifications for ±400 V (2025).
- 1.5 kV DC distribution and "microgrid" designs integrating BESS and generation on the DC bus without inverters ([[bess-storage]]).
- Reliability of high-voltage GaN/SiC under cosmic-ray single-event burnout (derating).

### Staging
Industry roadmaps show a transition: AC to 54 V today, sidecar DC power racks at 400-800 V in 2026-27, and fully 800 V DC distribution with SSTs in 2027-28 for new campuses.

### Standards and workforce
Existing rules (NEC 2023, IEC 60364-7-710 for DC) cover up to 1.5 kV DC in limited contexts; AI data centers will need new guidance for ±400 V/800 V rack distribution and trained technicians, given the different shock and arc hazards from DC.

### Interaction with the grid
SST-fed 800 V DC buses can integrate BESS and on-site generation without extra inverters, improving round-trip efficiency and ride-through; conversely, SST failure modes concentrate risk into fewer, more complex units, so redundancy architecture is still being defined.`}});

N({id:'load-swings', parent:'power', ord:8, title:"AI load swings and power smoothing", short:"Synchronous training makes 100s of MW rise and fall in seconds; what that does to grids, turbines and what mitigates it.", tags:"load swing power oscillation synchronous training NERC ride-through GB300 power smoothing capacitors ramp rate subsynchronous",
levels:{
simple:`During AI training, thousands of chips compute at full power, then pause together to exchange results, then compute again. Since they are in lockstep, the building's electricity use rises and falls like a heartbeat, by tens or hundreds of megawatts within seconds. To the grid, this looks like a giant machine flicking on and off. That can shake nearby power plants and trip protective equipment. Fixes include batteries and capacitors that absorb the swings, software that keeps chips busy while waiting, and rules requiring data centers to ramp power gradually.`,
grad:`### Origin
Training steps alternate between compute-bound phases (GPUs near TDP) and communication or idle phases (GPUs at maybe 30-50% power). Checkpoint writes and job start/stop produce larger steps. With 10⁵ GPUs synchronized, aggregate swings reach 100s of MW at periods of ~0.1 s to 10 s.

### Grid and plant impacts
- **Frequency/voltage excursions** in weak grids; protection trips.
- **Torsional resonance** in turbine-generator shafts: oscillations near natural frequencies (sub-synchronous, ~5-50 Hz) can cause fatigue damage; utilities and OEMs have flagged risk.
- **Load loss events:** NERC reported a ~1.5 GW load drop in northern Virginia (July 2024) when data centers transferred to backup on a voltage dip; also ride-through requirements.
- **Genset/UPS hunting.**

### Mitigations
1. **Hardware smoothing:** NVIDIA GB300 power shelves with energy storage (capacitors) and ramp-rate limits (vendor claims of ~30% peak reduction); BESS, supercapacitors ([[bess-storage]]).
2. **Software power capping and "burn" modes:** dummy kernels to hold power flat during idle (costing energy), frequency/power-floor settings in firmware (NVIDIA power-smoothing features).
3. **Scheduling:** staggering jobs, ramping at start/stop; workload shaping.
4. **Grid-side:** STATCOMs/synchronous condensers, grid-forming BESS, interconnection requirements (ramp limits, ride-through) in utility tariffs and NERC guidelines.

### Quantification
A 300 MW swing at 1 Hz on a 5 GW balancing area is 6% of load, well outside normal variations (<1%/min). A 2025 Microsoft/OpenAI/NVIDIA paper on power stabilization for AI training data centers (est. citation) proposed combined software, GPU-firmware and energy-storage smoothing.

### Observed examples
Operators report facility-level power traces with ±10-30% swings on seconds timescales during large training runs, and sharp drops at checkpoints; utilities in Texas and Virginia have requested studies and ramp-limit commitments in service agreements.`,
deep:`### Oscillation model
Let aggregate power $P(t)=P_0+\\Delta P\\,s(t)$ with $s$ a square wave of period $T$ and duty $d$. Fourier harmonics at $f_k=k/T$ have amplitude $\\frac{2\\Delta P}{\\pi k}\\sin(\\pi k d)$. If a harmonic coincides with a torsional mode $f_n$ of a turbine-generator (typical 10-40 Hz for steam; lower for gas), the excitation torque $\\Delta T_e\\approx\\Delta P/\\omega_m$ drives shaft stress with amplification $Q\\sim\\frac{1}{2\\zeta}$ (damping ratio $\\zeta\\sim0.001$-$0.01$), so even a few-MW component can matter, which explains why OEMs ask for spectral limits on load. Training step periods (~1-10 s) lie below typical torsional frequencies, but fast kernels/communication patterns create harmonic content; grids with nearby thermal units are most at risk.

### Smoothing capacitor sizing
To limit ramp rate to $\\dot P_{max}$ against a step $\\Delta P$, energy buffer is $E=\\Delta P^2/(2\\dot P_{max})$. With $\\Delta P=30$ kW per rack and $\\dot P_{max}=10$ kW/s: $E=45$ kJ ≈ 12.5 Wh per rack, a few kilograms of capacitors (energy density ~5-10 Wh/kg for supercaps); for the 1 GW campus (~7,000 racks) a similar approach buffers ~85 kWh in total at the rack level, tiny energy but high power.

### Control-theory view
A constant-power load with a tightly regulated VRM presents negative incremental resistance $-V^2/P$ to the upstream converter; combined with LC filter resonances this can destabilize (Middlebrook criterion: source output impedance must be far below load input impedance magnitude), leading to oscillations at the 100s of Hz.

### Frontier
- Standards: NERC large-load task force reports (2025), IEEE and IEC ride-through definitions.
- Co-design across model training software (overlapping comms/compute reduces swings) and power (flatten load shape without wasting energy).
- Open problem: validated, shareable models of aggregated AI load for utilities.

### Cost of mitigation
Software floor-power ("burn") modes waste a few percent of energy; capacitor smoothing adds modest rack cost; BESS adds $/kW capex. The cheapest mitigation depends on where the constraint binds: rack, building, or grid.`}});

N({id:'gw-campus', parent:'cluster', ord:0, title:"The gigawatt campus", short:"What 1 GW buys in GPUs, floor space, FLOPs and capex, and the campuses being built to that scale.", tags:"gigawatt campus GW AI factory Stargate Colossus Hyperion Fairwater capex per GW GPUs per GW multi-site",
levels:{
simple:`A gigawatt is a billion watts, the output of a large power plant or the demand of a big city. AI companies are now building single data-center campuses of that size. One gigawatt can power several hundred thousand of the newest AI chips, in a complex of many buildings, cooled by enormous plumbing and fed by dedicated substations. Building one costs on the order of tens of billions of dollars, most of it for the chips, and takes a year or two for each phase. The scale is set less by what chips exist than by how much electricity can be delivered to one spot.`,
grad:`### How many GPUs per GW
Grid 1 GW → IT power = 1 GW / PUE (≈1.2) ≈ 830 MW. A GB200/GB300 NVL72 rack at ~130-140 kW is ~1.8-1.9 kW per GPU for the rack alone; add network, storage and head nodes (~10-15%) → ~2.0-2.2 kW per GPU all-in. So **1 GW ≈ 380-430k Blackwell-class GPUs** (est.); Hopper at ~1.4-1.6 kW all-in gave ~550k+.

### Cost (est.)
Total ~$40-60B per GW including facility ($10-15B shell, power, cooling) and IT (~$35B at NVIDIA-class prices: NVIDIA's CEO cited roughly $50-60B per GW overall in 2025). Financing via hyperscaler capex, neoclouds (CoreWeave, Crusoe, Nebius), and structured leases.

### Compute per GW
~400k GPUs × ~4.5 PFLOP/s dense FP8 ≈ 1.8×10²¹ FLOP/s peak. At ~35% MFU for 100 days: ≈ 5×10²⁷ FLOP ([[flop-mfu]]), roughly 100× the training compute of 2024 frontier models.

### Announced/under-construction examples (as of 2026)
- OpenAI/Oracle/SoftBank **Stargate** (Abilene, TX ~1.2 GW; multiple other sites; multi-GW commitments).
- **xAI Colossus** (Memphis; Colossus 2 targeting ~1 GW).
- **Meta** Prometheus (Ohio, ~1 GW 2026) and Hyperion (Louisiana, scaling toward 5 GW).
- **Microsoft Fairwater** (Wisconsin, Atlanta), **Amazon** Project Rainier (Indiana), **Google** and **Anthropic** multi-GW plans; Gulf states (UAE Stargate campus, Saudi Humain).

### Multi-site
Training across campuses linked by dedicated fiber (hundreds of km; 1 ms RTT per ~100 km) uses hierarchical parallelism and scale-across networking (Spectrum-XGS, Jericho4, DiLoCo-style low-communication methods). See [[infiniband-vs-ethernet]].

### Real constraints
Power delivery and equipment ([[substations-transformers]], [[onsite-generation]]), cooling water ([[towers-dry-coolers]]), skilled electricians and construction labor, and local permitting ([[dc-siting]]).`,
deep:`### Power-to-compute accounting
$$ N_{GPU}=\\frac{P_{grid}}{\\mathrm{PUE}\\cdot p_{GPU}^{all\\text{-}in}},\\qquad \\dot C=N_{GPU}\\,F_{peak}\\,\\mathrm{MFU} $$

With energy efficiency $\\epsilon=F_{peak}/p$ (FLOP/J): $\\dot C=\\frac{P_{grid}}{\\mathrm{PUE}}\\,\\epsilon\\,\\mathrm{MFU}$. For $\\epsilon_{FP8}\\approx 4.5\\times10^{15}/2100\\ \\mathrm{W}\\approx 2.1\\times10^{12}$ FLOP/J, $P_{grid}=1$ GW, PUE 1.2, MFU 0.35: $\\dot C\\approx 6\\times10^{20}$ FLOP/s. Training compute in a fixed time scales linearly with power, and each hardware generation raises $\\epsilon$ by ~1.5-2× (precision, process, system efficiency).

### Why GW-scale and not bigger
- Local grid: a single 1-5 GW node is near the limit of what a 345-765 kV substation complex can deliver without major new transmission.
- Synchronous training needs low latency: all-to-all and pipeline traffic require campus-scale networks (<~1 km, few µs).
- Reliability: failure rate scales with $N$; MTBF of a 100k-GPU job is ~tens of minutes to hours ([[checkpointing]]).

### Beyond one campus
Hierarchical optimization with low-frequency global sync (e.g., DiLoCo-style local steps then outer momentum) trades statistical efficiency for communication reduction by ~100-1000×; with $B_{inter}\\sim$ 10-100s of Tb/s across sites it becomes feasible to run a 2-5 GW "virtual cluster" at some efficiency loss. Latency $\\tau=L/(2\\times10^8\\ \\mathrm{m/s})$ (~5 µs/km one-way) sets minimum sync intervals.

### Frontier and open problems
- Whether returns to scale justify >5 GW single-model training (data, algorithmic limits).
- Energy sourcing: gas, nuclear, grid upgrades; cooling in dry climates.
- Capital intensity: depreciation of GPUs (4-6 years) vs obsolescence cycles (annual cadence).

### Cost breakdown
Rough split of a ~$50B/GW AI campus: ~$30-35B accelerators and systems, ~$5B networking and storage, ~$8-12B for power, cooling and shell (est.), emphasizing that chip costs, not buildings, dominate; the facility is a ~15-20 year asset while GPUs depreciate in ~5 years.

### Energy and emissions
At 1 GW and ~85% load factor, a campus uses ~7.4 TWh/yr, ~0.15-0.2% of total US electricity use (about 4,100 TWh); ten such campuses approach 2% of US demand. All of these figures are estimates and shift with each hardware generation.`}});

N({id:'flop-mfu', parent:'cluster', ord:1, title:"FLOP accounting and MFU", short:"6ND training FLOPs, peak vs delivered throughput, and the 35-45% model-FLOPs-utilization regime of frontier runs.", tags:"FLOP accounting 6ND MFU HFU model FLOPs utilization scaling law compute budget goodput tokens",
levels:{
simple:`To compare AI training runs, people count the total number of arithmetic operations performed, called FLOPs. A good rule of thumb: training a model costs about six operations per model parameter per training token. A big model trained on trillions of tokens needs tens of septillions of operations. But chips rarely run at their advertised peak speed, because they wait for data and for each other. The fraction of peak that a real training job achieves is called model FLOPs utilization, and 35% to 45% is considered good. Tracking it tells you whether you are wasting an expensive cluster.`,
grad:`### Training compute
For a dense transformer with $N$ parameters trained on $D$ tokens:
$$ C\\approx 6ND $$
2ND for the forward pass and 4ND for backward (gradients w.r.t. activations and weights). For MoE use active parameters $N_{act}$. Attention adds ~$12 L\\, d\\, s$ per token for sequence length $s$, significant at long context. Activation recomputation adds up to +33%.

### Example
Llama 3.1 405B: $6\\times405\\times10^9\\times15.6\\times10^{12}\\approx3.8\\times10^{25}$ FLOP (Meta's figure). On 16,384 H100s (989 TFLOP/s dense BF16 peak) at ~40% MFU, throughput 6.5×10¹⁸ FLOP/s → ~68 days of compute-time.

### MFU vs HFU
- **MFU** = model FLOPs (6ND-based, excluding recomputation) per second ÷ peak hardware FLOPs per second. Defined in the PaLM paper (46% for PaLM 540B).
- **HFU** counts actual hardware FLOPs including recomputation.
- **Goodput/ETTR** includes downtime from failures and restarts ([[checkpointing]]).

### Typical values
- Frontier dense training on H100: 35-45%; MoE and low-precision (FP8) runs are harder to keep high, ~25-40% (DeepSeek-V3 used FP8 and heavy communication overlap on H800s; its effective MFU is not directly comparable).
- Inference decode MFU is often <10% since it is memory-bound ([[training-vs-inference]]).

### Where MFU is lost
- Communication not overlapped (all-reduce, all-to-all), pipeline bubbles ($\\sim (p-1)/m$ for $p$ stages and $m$ microbatches).
- Memory-bound ops (norms, softmax, elementwise), kernel launch gaps.
- Stragglers and thermal/power throttling; data loading; checkpoint stalls.

### Why it matters
Cost of a run $=C/(F_{peak}\\cdot \\mathrm{MFU})\\times$ GPU-hour price: 10 points of MFU is ~25% of cost.

### Quick estimator
Time to train in days $\\approx C/(N_{GPU}F_{peak}\\,\\mathrm{MFU}\\cdot86{,}400)$; GPU-hours $=C/(F_{peak}\\,\\mathrm{MFU}\\cdot3600)$.`,
deep:`### Derivation of 6ND
A dense matmul layer with weight matrix $W\\in\\mathbb R^{d_{in}\\times d_{out}}$ applied to one token costs $2d_{in}d_{out}$ FLOPs (multiply-add) forward. Backward needs $\\partial L/\\partial x = W^T \\partial L/\\partial y$ ($2d_{in}d_{out}$) and $\\partial L/\\partial W = x^T\\partial L/\\partial y$ ($2d_{in}d_{out}$): total $6\\times$ parameters per token. Embedding lookups contribute no matmul FLOPs, hence $N$ excludes them in the strict count.

### Pipeline bubble and overlap
For 1F1B scheduling with $p$ stages and $m$ microbatches, bubble fraction $\\approx (p-1)/(m+p-1)$; interleaved schedules divide it by the number of virtual stages $v$. Tensor-parallel communication per layer: $\\sim 2\\times$ all-reduce of activations $b s d$ bytes; time $\\approx 2(t-1)/t\\cdot bsd\\cdot\\mathrm{bytes}/B_{NVLink}$, which is why $t$ is confined to NVLink domains.

### Roofline view of MFU
Per-layer arithmetic intensity $I=\\frac{2bs\\,d_{in}d_{out}}{(d_{in}d_{out}+bs(d_{in}+d_{out}))\\cdot\\mathrm{bytes}}$; for $T=bs$ tokens per microbatch much smaller than the layer width, $I\\approx T$ FLOP/B (BF16), so crossing the ridge point $F_{peak}/B_{HBM}\\approx 300$ FLOP/B needs at least ~300 tokens per GPU per matmul. Efficiency then depends on kernel quality (FlashAttention-3, FP8 GEMMs reaching ~70-80% of peak in isolation) and exposed communication.

### Scaling-law linkage
Loss $L(N,D)=E+AN^{-\\alpha}+BD^{-\\beta}$ (Chinchilla, $\\alpha\\approx0.34,\\beta\\approx0.28$) with compute-optimal $D\\approx20N$ at $C=6ND$; modern runs over-train (D/N ~ 100-2,000) to reduce inference cost. Hence FLOP accounting links hardware ($F_{peak}\\cdot$MFU·time) to model capability and to export-control thresholds expressed in FLOPs (e.g., the 10²⁶ FLOP reporting threshold in the 2023 US executive order, rescinded 2025; EU AI Act's 10²⁵ FLOP systemic-risk presumption).

### Frontier
- FP4/FP8 training numerics and their MFU accounting (MFU relative to which precision peak?).
- RL post-training workloads with low MFU due to generation phases ([[training-vs-inference]]).

### Accounting pitfalls
Report which precision's peak is used for MFU; whether MoE counts active or total parameters; whether FLOPs include attention, embeddings and recomputation; and whether multi-epoch data is counted once. These choices change reported MFU by tens of percent and complicate cross-lab comparison.`}});

N({id:'training-vs-inference', parent:'cluster', ord:2, title:"Training vs inference infrastructure", short:"Compute-bound vs memory-bound: why serving wants different chips, memory, networks and siting than training.", tags:"inference training prefill decode KV cache disaggregated serving memory bandwidth latency Rubin CPX MoE expert parallel",
levels:{
simple:`Training teaches a model and happens once, in a giant synchronized burst across a whole cluster. Inference is using the model for millions of users, one request at a time, all day. They stress hardware differently. Training mostly needs raw arithmetic speed and fast links between all chips. Answering a question first reads the entire prompt at once, which is arithmetic-heavy, then writes the reply word by word, which mostly waits on memory because the model's weights must be re-read for every word. So inference favors memory bandwidth and capacity, and it can run in many smaller sites near customers.`,
grad:`### Two phases of inference
- **Prefill:** processes the whole prompt in parallel; compute-bound (high arithmetic intensity); sets time-to-first-token.
- **Decode:** generates tokens one at a time; each step reads all active weights and the **KV cache**; memory-bandwidth-bound; sets tokens/s per user.

### Numbers
- Decode arithmetic intensity at batch $b$ ≈ $b$ FLOP/byte (BF16: 2 FLOPs per 2-byte weight per sequence), vs GPU ridge point ~300 FLOP/B (H100: 989 TFLOPs/3.35 TB/s). So batches of hundreds are needed to become compute-bound; latency SLOs limit batch size.
- KV cache per token = $2\\times L\\times n_{kv}\\times d_h\\times$bytes: Llama-3-70B (80 layers, 8 KV heads, 128 dim, BF16) = 0.33 MB/token → ~42 GB for a 128k-token context per sequence.

### Infrastructure implications
| | Training | Inference |
|---|---|---|
| Bound by | compute, scale-up/out bandwidth | HBM bandwidth/capacity, latency |
| Utilization | steady, synchronous | diurnal, bursty |
| Network | giant fabric, collectives | scale-up for MoE expert-parallel; smaller clusters |
| Location | wherever power is cheap | near users (latency), many regions |
| Metric | MFU, time-to-train | $/million tokens, tokens/s/W |

### Techniques
Continuous batching, paged KV caches, speculative decoding, quantization (FP8/FP4), **prefill/decode disaggregation** (separate GPU pools; Mooncake, DistServe, NVIDIA Dynamo), KV-cache offload to CPU/NVMe, and wide expert parallelism for MoE across NVLink domains. NVIDIA's **Rubin CPX** (announced 2025) is a prefill-oriented part with GDDR7; TPUs/Trainium/Groq/Cerebras target low-latency inference.

### Growth
Reasoning models and agentic workloads raise tokens per query by 10-100×, so inference now accounts for the majority of AI compute demand by many estimates (est.), reshaping capex toward serving capacity.`,
deep:`### Decode roofline
Per decode step with batch $b$, active parameter bytes $W$, per-sequence KV bytes $K$, HBM bandwidth $B$:

$$ t_{step}\\approx\\frac{W+bK}{B},\\qquad \\mathrm{throughput}=\\frac{b}{t_{step}}=\\frac{bB}{W+bK} $$

As $b\\to\\infty$, throughput saturates at $B/K$ (KV-bound), as the weights are amortized. For a 70B BF16 model ($W=140$ GB) on one GPU at $B=8$ TB/s: $t_{step}\\ge 17.5$ ms (57 tokens/s per sequence). Tensor parallelism across $t$ GPUs divides $W$ and multiplies $B$ at the cost of all-reduce latency ($\\alpha$ per layer): the scale-up latency term sets the floor on interactive speed, which is why NVL72-class domains give large gains for low-latency serving.

### MoE serving
With $E$ experts, top-$k$ routing, per-token compute drops but all expert weights must be resident: memory capacity and all-to-all bandwidth dominate. Wide expert parallelism (EP 32-256) across NVLink domains raises per-expert batch size ($b_{eff}=bk/E$ per expert) toward the ridge point. Efficiency demands NVLink-class bisection ([[bisection-bandwidth]]).

### Energy per token
$$ E_{token}\\approx\\frac{P_{GPU}\\cdot t_{step}}{b}=\\frac{P_{GPU}(W+bK)}{bB} $$

Large batches and high $B$ minimize energy: ~0.1-1 J/token for large models on current GPUs (est.).

### Frontier
- Memory-centric architectures (HBM4, HBM-PIM, SRAM-heavy Groq/Cerebras, 3D-stacked DRAM) aimed at the $B/K$ and $W/B$ terms.
- KV-cache compression, sparse attention (DeepSeek NSA/DSA) reducing $K$.
- Long-context prefill economics scale as $O(s^2)$ attention.
- Disaggregated and geo-distributed serving ([[dc-siting]]).

### Capex implications
Inference-optimized fleets weigh $/token and latency SLOs over peak FLOPs, favoring more HBM per FLOP, larger scale-up domains for MoE, and geographic spread; training fleets favor homogeneous mega-clusters. Many operators run both on the same GPUs, shifting capacity by time of day, but the economics increasingly justify dedicated inference hardware (custom ASICs, prefill-optimized parts).

### Utilization and economics
Training clusters are scheduled at near 100% utilization; inference fleets run at 30-60% average utilization to hold latency headroom, so inference cost per token depends heavily on traffic shaping, batching and request routing, and on pricing tiers (batch vs real-time).`}});

N({id:'dc-siting', parent:'dc', ord:0, title:"Data-center siting", short:"Power first, then fiber, water, land, tax and politics: why AI campuses are moving to Texas, the Midwest and the Gulf.", tags:"siting location Northern Virginia Texas Ohio Louisiana Gulf moratorium latency fiber tax incentives permitting community opposition",
levels:{
simple:`Where do you put a data center? The old answer was near cities and fiber, such as northern Virginia. The new answer is wherever you can get a gigawatt of power quickly. Training does not need to be close to users, so companies look for cheap, available electricity, big flat land, cooling water or cool climate, and local governments that welcome them. Communities increasingly push back over noise, water use, power bills and land, and some places have paused new projects. Reaching power fast has become the top siting criterion.`,
grad:`### Criteria (training campuses, rank order roughly)
1. **Power:** available MW and timeline, price, carbon intensity, transmission access; ability to co-locate generation.
2. **Land and permits:** 100-1,000+ acres, zoning, speed of approvals.
3. **Network:** long-haul fiber diversity; for inference, proximity to users (1 ms RTT ≈ 100 km of fiber).
4. **Cooling:** water availability, climate (dry-cooler hours, [[towers-dry-coolers]]).
5. **Cost:** electricity tariff, property/sales-tax abatements, construction labor.
6. **Risk:** seismic, flood, hurricane, political and grid stability, export-control jurisdiction.

### Geography
- **Established:** Northern Virginia (the largest market; grid-constrained, local pushback), Silicon Valley, Dallas, Chicago, Phoenix, Atlanta.
- **AI-driven new hubs:** Texas (Abilene, Amarillo/Panhandle, ERCOT), Ohio and Pennsylvania (Meta, Amazon, nuclear PPAs), Louisiana (Meta Hyperion), Wisconsin and Indiana (Microsoft, Amazon), Wyoming/North Dakota.
- **International:** Nordics (cool climate, hydro, heat reuse), Ireland (grid moratorium on Dublin), Netherlands, Malaysia (Johor, constrained), India, UAE and Saudi Arabia (sovereign AI, large licensed GPU deals), Japan, Brazil.

### Frictions
- Local opposition and moratoria (noise, water, rate impacts); state-level debates on tax breaks and who pays for grid upgrades ([[utility-interconnection]]).
- Water-stress (Arizona, Texas, Chile, Spain).
- National security and chips access: siting of GPUs in third countries is subject to US export license conditions ([[export-controls-history]]).

### Latency tiers
Training: tolerant (campus-scale sync). Inference: hundreds of regions near users. Batch/RL: flexible. This segmentation allows remote, power-rich sites for training.

### Decision workflow
Developers screen candidate sites on power timeline first, then run fiber, water, permitting and tax diligence; many deals are made by acquiring land with existing interconnection rights.`,
deep:`### A simple siting optimization
Choose site $s$ minimizing total levelized cost per delivered FLOP:

$$ c_s=\\frac{\\mathrm{CAPEX}_s\\,\\mathrm{CRF}+ \\mathrm{OPEX}_s + p_s\\,E_s}{F_s\\,u_s} + \\lambda\\,t_s $$

where $p_s$ is the power price, $E_s$ energy per FLOP-year (PUE-dependent), $u_s$ utilization, $t_s$ time-to-power and $\\lambda$ the cost of delay (GPU depreciation on idle assets: ~$0.5$-$1$M per MW per month of delay at $40-50B/GW, 5-year life ≈ $0.7M/MW-month). Because delay costs dominate (a 12-month delay ≈ $8-10M per MW, comparable to an electricity premium of ~$250/MWh over five years), developers pay premiums for speed-to-power: onsite gas, behind-the-meter, buying existing sites.

### Latency physics
Signal speed in silica fiber $v\\approx2\\times10^8$ m/s ⇒ 5 µs/km one-way; plus equipment. Interactive inference with 100-200 ms target latency tolerates distances up to ~1,000+ km; thus inference can be centralized more than intuition suggests; the binding factor is throughput/capacity rather than RTT. For synchronous training across sites, latency $\\tau$ adds to each all-reduce step: for step times ~1-5 s and 10-100 MB-class latency-sensitive exchanges, hundreds of km can be tolerated with overlap.

### Climate
Dry-cooler free-cooling hours depend on ambient dry-bulb $T_{db}$; sites with annual hours above ~35 °C <1% allow chiller-free designs; hot regions (Phoenix, Gulf) need trim chillers or evaporation, raising PUE 0.05-0.15.

### Frontier
- Space, ocean and polar concepts (marginal, speculative).
- Repurposed industrial sites (retired coal plants with existing transmission), bitcoin-mining sites converted to AI, and "power parks".
- Sovereign compute policies and data-localization laws shaping location.

### Political economy
State incentive programs (sales-tax exemptions) have grown costly; several states revisited them in 2025-26 as ratepayer concerns increased, and some utilities now require long-term minimum-demand contracts, which shapes where developers can economically build.

### Case examples
Abilene (TX) won early gigawatt campuses on abundant West Texas power and gas; Louisiana attracted Meta's Hyperion with utility-built generation; northern Virginia's constraint pushed growth to Ohio, Georgia and Arizona. Ireland effectively limits Dublin-area connections, driving builds to the regions and to other countries.`}});

N({id:'storage-tiers', parent:'dc', ord:1, title:"Storage and memory tiers in an AI data center", short:"HBM, LPDDR, local NVMe, parallel flash file systems, object stores and tape: bandwidth, capacity and who uses what.", tags:"storage tiers HBM DDR LPDDR NVMe parallel file system VAST WEKA DDN Lustre object store HDD checkpoint KV cache offload",
levels:{
simple:`AI systems use a ladder of memory and storage. At the top is memory stacked right next to the chip, extremely fast but small. Below it is ordinary computer memory, then fast flash drives in each server, then big shared flash storage across the building, then cheaper hard drives that hold the vast piles of training data, and finally tape for archives. Each step down gets slower but far larger and cheaper. Training reads data from the lower tiers and writes snapshots of its progress, called checkpoints; running a model keeps its working notes higher up the ladder.`,
grad:`### Tier table (approximate, per device or node)
| Tier | Example | Capacity | Bandwidth | Use |
|---|---|---|---|---|
| HBM | B200 HBM3E | 192 GB | ~8 TB/s | weights, activations, KV |
| CPU memory | Grace LPDDR5X | 480 GB | ~0.5 TB/s | offload, optimizer state, KV overflow |
| Local NVMe | 4-8 × PCIe 5 SSD | 30-120 TB | 50-100 GB/s per node | dataset cache, checkpoint staging |
| Shared flash | VAST, WEKA, DDN, Lustre/GPFS | PB | TB/s aggregate | datasets, checkpoints |
| Object/HDD | S3-class, HDD arrays | 10s of PB-EB | GB/s-100s GB/s | raw corpora, archives |
| Tape | LTO-9/10 | 18-30+ TB per cart | ~400 MB/s | cold archive |

### Training data
Text corpora ~tens of TB (15T tokens ≈ 60 TB at ~4 B/token); multimodal and video corpora reach multi-PB. Data loaders need high random-read throughput; sharded, compressed formats (WebDataset, Parquet, Mosaic).

### Checkpoints
State ≈ 14-16 bytes/parameter with Adam (BF16 weights + FP32 master + moments): 405B → ~6 TB; writes need ~100s GB/s bursts at scale; async multi-tier writes (GPU → CPU memory → local NVMe → shared flash) hide the cost ([[checkpointing]]).

### Inference
KV cache offload tiers (GPU → CPU → NVMe/remote) extend context and reuse prefixes; Storage vendors and BlueField-class DPUs (2025-26 announcements) target this. Memory-pooling via CXL and NVLink-C2C.

### Vendors and supply
HBM: SK hynix, Samsung, Micron ([[hbm]]); NAND: Samsung, SK hynix/Solidigm, Kioxia/SanDisk, Micron, YMTC; HDD: Seagate, Western Digital, Toshiba (HAMR ramp); storage software: VAST, WEKA, DDN, Pure, NetApp, Dell. NAND and HDD supply tightened with AI demand in 2025-26.`,
deep:`### Storage bandwidth sizing
For training with dataset read rate $r_d$ per GPU (bytes of input per second) and $N$ GPUs: aggregate read $=N r_d$. Text: for 3,000 tokens/s per GPU × 4 B = 12 kB/s per GPU, negligible (~1.2 GB/s for 100k GPUs); video/multimodal can be 100-1000× more. Hence data pipelines are CPU/decode-bound for multimodal, not storage-bound for text. Checkpoints dominate bursts: with state $S$ and acceptable stall $t_s$ the needed bandwidth is $B_{ck}=S/t_s$; $S=6$ TB, $t_s=30$ s ⇒ 200 GB/s into local tier, then drained asynchronously at $S/\\tau$ where $\\tau$ is checkpoint interval (10-30 min) ⇒ ~3-10 GB/s into shared storage per job.

### Why flash and not HDD for hot data
IOPS/GB and latency: NVMe ~$10^6$ IOPS, 100 µs; HDD ~200 IOPS, 5-10 ms. HDD cost per TB ~1/5-1/10 of NVMe but throughput per drive ~0.25 GB/s: an HDD array for 1 TB/s would need ~4,000 drives. $\\Rightarrow$ shared hot tier is flash, cold tier HDD/object with caching.

### KV-cache tiering economics
Reusing the KV cache of a long shared prefix saves prefill FLOPs $\\approx 2N_{act}\\,s$ per request vs. cost of fetching $K\\,s$ bytes: break-even transfer bandwidth is $B_{fetch}\\gtrsim K\\,s/t_{prefill}$. For 128k tokens at 0.33 MB/token (42 GB) and prefill time 10 s, fetching at ≥4.2 GB/s beats recompute: so NVMe/network flash tiers (10-100 GB/s) are viable, which is why storage vendors target KV offload.

### Frontier
- HBF (high-bandwidth flash, SanDisk/SK hynix), CXL memory pooling, 3D DRAM.
- Computational storage; NVMe-over-fabrics direct GPU access (GPUDirect Storage).
- Memory price/supply cycles: HBM crowding out DRAM wafers raised commodity DRAM and NAND prices in 2025-26 (est.).

### Economics
Per-GB cost ladder (approximate): HBM ~$15-25/GB, DDR5/LPDDR ~$3-8/GB, enterprise NVMe ~$0.08-0.15/GB, HDD ~$0.015/GB, tape ~$0.005/GB. This ~4,000x spread explains the tiered architecture.

### Reliability and security
Checkpoint integrity needs checksums and replication; training data governance (licensing, deduplication, PII filtering) influences how data is organized and which tiers it sits on.`}});

N({id:'checkpointing', parent:'cluster', ord:3, title:"Failures, checkpointing and goodput", short:"MTBF falls as 1/N: why a 100k-GPU job checkpoints every ~15-30 minutes and still loses ~5-10% of its time.", tags:"checkpoint failure MTBF Young-Daly goodput ETTR fault tolerance restart silent data corruption elastic training",
levels:{
simple:`With tens of thousands of chips, something is always breaking: a chip overheats, a cable flaps, memory errors. Because all chips work together on one job, one failure stops everything. The remedy is to save a snapshot of the model, a checkpoint, every few minutes, so a crash only costs the work since the last snapshot. There is a trade-off: saving too often wastes time on saving; saving too rarely wastes time redoing work. Engineers pick the interval that balances the two, and clusters still lose about a tenth of their time to this.`,
grad:`### Failure rates
Meta's Llama 3 405B run (16,384 H100s, 54 days) logged 419 unexpected interruptions, about one per 3 hours, roughly half attributed to GPUs or HBM; others from networking, hosts and software. Failure rate scales ~linearly with component count, so **MTBF ≈ MTBF_component / N**: at 100k GPUs, the interval between interruptions falls to roughly tens of minutes to an hour.

### Failure types
- Hard failures (GPU fall-off-bus, ECC uncorrectable, link down, PSU/host crash).
- **Stragglers** (thermal throttling, bad link) degrading synchronous steps.
- **Silent data corruption (SDC):** wrong results without error flags; requires detection (checks, redundant computation).
- Software/NCCL hangs and timeouts.

### Mitigations
1. **Frequent asynchronous checkpoints** (GPU → host RAM → NVMe → shared storage), in-memory checkpoint replication across nodes (Gemini, MegaScale, ByteCheckpoint).
2. **Fast detection and replacement:** health checks, hot spares (e.g., 1-5% spare nodes), automated drain/restart.
3. **Elastic/fault-tolerant training:** reconfigure with fewer replicas (e.g., Oobleck, resilient HSDP).
4. **Network resilience:** multi-plane fabrics ([[fat-tree-rail]]), fast link recovery.
5. **Rack-level design:** NVL72 failure domains; 'N-1' provisioning.

### Optimal interval (Young-Daly)
$\\tau_{opt}\\approx\\sqrt{2\\,\\delta\\,M}$ for checkpoint cost $\\delta$ and MTBF $M$. With $\\delta=60$ s and $M=3.1$ h: $\\tau\\approx19$ min; lost fraction ≈ $\\delta/\\tau+\\tau/2M\\approx 10\\%$.

### Reported effective efficiency
Meta reported >90% effective training time on Llama 3 after optimizations; larger clusters push toward more sophisticated schemes; goodput accounting is increasingly standard ([[flop-mfu]]).

### Practical tooling
PyTorch distributed checkpointing, NVIDIA NeMo, Megatron-LM, and in-house systems use sharded, asynchronous writes; resume speed depends on resharding support when cluster size changes.`,
deep:`### Derivation of the optimal interval
Let checkpoints be taken every $\\tau$ seconds at cost $\\delta$, failures Poisson with mean $M$, restart cost $R$. Expected waste per unit time (first order, $\\tau,\\delta\\ll M$):

$$ w(\\tau)=\\frac{\\delta}{\\tau}+\\frac{\\tau/2+R}{M} $$

Minimizing: $dw/d\\tau=-\\delta/\\tau^2+1/(2M)=0\\Rightarrow\\tau^*=\\sqrt{2\\delta M}$ and $w^*=\\sqrt{2\\delta/M}+R/M$. Waste scales as $\\sqrt{\\delta/M}$: since $M\\propto1/N$, waste grows as $\\sqrt N$ for fixed $\\delta$: doubling cluster size multiplies waste by 1.41 unless checkpoint cost $\\delta$ falls proportionally (hence in-memory/async checkpoints reducing effective $\\delta$ to seconds). With $\\delta=5$ s, $M=30$ min: $w^*\\approx 0.075+R/M$; adding $R=5$ min restart gives ~24%; reducing restart to 1 min (hot spares) gives ~10%: restart time is as important as checkpoint cost at scale.

### Reliability of components
With $n$ independent components each failing at rate $\\lambda$ the system rate is $n\\lambda$. For GPUs at annualized failure rate 1-3% (including HBM and boards) and 100k GPUs: 1,000-3,000 GPU failures/year = ~3-8 per day; plus optics, switches, hosts: total interruption rate is a few per hour for a monolithic job. Burn-in and early-life failures (bathtub curve; infant mortality in first weeks) matter for new clusters.

### Silent data corruption
SDC rates for GPUs in the field are on the order of 1 in $10^3$-$10^4$ devices (est., from hyperscaler reports on CPUs and GPUs) with defects triggered by voltage/frequency/temperature. Detection via redundant computation of random samples, gradient-norm anomaly checks, deterministic replays; costs 1-5% overhead.

### Frontier
- Checkpoint-free resilience via redundancy in parallelism (replicated shards), and asynchronous/decoupled training (DiLoCo-style) tolerating node loss.
- Reliability, availability and serviceability (RAS) features in HBM4 and NVLink links.
- Open problem: end-to-end measurement of lost work due to SDC and stragglers.

### Operations
Large operators use automatic fault diagnosis (health probes, NCCL watchdogs), job requeue with hot spares, and burn-in of new nodes to cut infant-mortality failures.

Because checkpoints are large and frequent, they also drive storage lifecycle policies: operators retain only the last few full checkpoints plus periodic milestones.`}});

N({id:'china-compute-buildout', parent:'cluster', ord:4, title:"China's AI compute buildout", short:"State-planned data-center hubs, domestic accelerators, abundant power and constrained chip supply as of 2026.", tags:"China AI compute data centers East Data West Computing Alibaba ByteDance Tencent Baidu domestic chips power SMIC HBM overbuild",
levels:{
simple:`China is building AI data centers at great speed. It has plentiful electricity, a government plan that steers new computing to western provinces with cheap energy, and big tech companies willing to spend heavily. What it lacks is easy access to the most advanced chips: American export rules limit what NVIDIA can sell, and Chinese factories cannot yet make the very best chips in large numbers. So Chinese labs mix imported NVIDIA chips (while they can get them), smuggled or rented offshore computing, and a growing supply of domestic chips led by Huawei.`,
grad:`### Policy frame
- **"East Data, West Computing" (2022):** eight national computing hubs and ten clusters (Inner Mongolia, Guizhou, Gansu, Ningxia, etc.) to put compute where energy is cheap.
- **MIIT targets:** 300 EFLOP/s of computing power by 2025 (2023 action plan), with ~35% intelligent computing share; local governments subsidize compute vouchers and electricity.
- **Domestic-chip steering:** reported guidance in 2025 that state-funded new data centers use domestic accelerators, and power subsidies for domestic-chip facilities.

### Actors
- **Hyperscalers:** Alibaba (announced RMB 380B+ AI/cloud capex plan over 3 years, Feb 2025, later increased), ByteDance (largest buyer of NVIDIA H20-class parts; reported 2026 capex of ~RMB 150B+, est.), Tencent, Baidu, Huawei Cloud, China Mobile/Telecom/Unicom.
- **Model labs:** DeepSeek, Moonshot, Zhipu, MiniMax, Alibaba Qwen, etc.
- **Neoclouds/IDC:** GDS/DayOne, VNET, Chindata, SenseTime.

### Hardware supply
- **NVIDIA:** H800/H20 → license-gated H20 (2025), H200 case-by-case approvals (Jan 2026 rule) with Beijing's own approval and procurement preferences shifting ([[export-controls-history]]).
- **Domestic:** Huawei Ascend ([[ascend-clusters]]), Cambricon, Hygon, Kunlunxin (Baidu), T-Head (Alibaba), Moore Threads, MetaX, Biren, Enflame. Moore Threads and MetaX listed on Shanghai's STAR market in Dec 2025.
- **Manufacturing:** SMIC N+2 (7 nm-class DUV multi-patterning) with limited yield and capacity; CXMT HBM efforts; HBM access limited by Dec 2024 US controls.

### Power advantage
China adds hundreds of GW of generation capacity per year (≈430 GW in 2024, mostly solar/wind, est.), so electricity is rarely the binding constraint for Chinese AI, unlike the US; efficiency per FLOP matters less, which supports power-hungry architectures ([[ascend-clusters]]).

### Mixed picture
Reports in 2024-25 documented underused new data centers (speculative builds in some provinces) alongside shortage of top-end accelerators; rental of offshore compute (Southeast Asia, Middle East) is a significant channel.`,
deep:`### Constraint model
Chinese frontier training capacity per year $\\approx \\sum_i n_i\\,F_i\\,u_i\\,T$, with chip counts $n_i$ by type: imported (limited by licenses and smuggling), domestic (limited by SMIC wafer capacity, packaging and HBM). If domestic AI-chip output is bounded by HBM supply $H$ (stacks/yr) with $h$ stacks per accelerator, $n_{dom}\\le H/h$. With SK hynix/Samsung/Micron HBM cut off after 2024-25 controls, domestic HBM (CXMT; Huawei's in-house HBM announced in 2025) sets the ceiling; estimates of 2025 Huawei Ascend output ranged ~100-200k+ dies (US officials: ≤200k in 2025; est.).

### Efficiency trade
For fixed compute $C$, power $P=C/\\epsilon$. If domestic $\\epsilon_{dom}=\\epsilon_{NV}/k$ with $k\\approx2$-$3$ (system-level), required power rises $k\\times$: for 1 EFLOP-year this is a modest cost if electricity is $\\sim\\$40$-$70$/MWh and cluster capex dominates; China's power surplus makes $k$ acceptable, and optical scale-up (higher power) is a deliberate substitution of power for process-node deficits.

### Software ecosystem
CANN (Huawei), Cambricon NeuWare, MindSpore/PyTorch adapters; DeepSeek's co-design (FP8, MoE, MLA) targets efficiency on constrained hardware; UE8M0 FP8 format adoption marketed for domestic chips (2025).

### Frontier and uncertainty
- Pace of SMIC N+3 (5 nm-class) and domestic EUV/DUV progress ([[scanner]]).
- Domestic HBM volume and yield; advanced packaging capacity ([[cowos]]).
- Whether Chinese frontier labs are compute-limited (interviews and statements suggest yes) vs algorithmic substitution.

### Indicators to watch
Chinese hyperscaler capex guidance, STAR-market AI-chip IPO proceeds, SMIC advanced-node capacity statements, customs data on NVIDIA imports, and utilization of western-province data-center hubs; each informs how much compute China actually adds per year and how much of it is domestic.

### Comparisons
US hyperscaler capex exceeded $300B in 2025 (est.) versus an estimated ~$60-100B for Chinese counterparts, a roughly 3-5x gap in spending that is amplified by the chip-quality gap, though China's power and construction speed partly offset it.

Local governments also offer power-price discounts and "computing vouchers" to cut renters' costs, sustaining demand for domestic chips even where performance trails.`},
policy:{who:`Demand: ByteDance, Alibaba, Tencent, Baidu, DeepSeek and state-linked clouds. Supply: NVIDIA (restricted), Huawei (leading domestic), Cambricon, Hygon, Kunlunxin, T-Head, Moore Threads, MetaX, Biren; fabs SMIC and Hua Hong; HBM CXMT (early); servers Inspur, H3C, Sugon, Huawei.`,choke:`Leading-edge logic capacity (SMIC N+2/N+3 yields), HBM supply, advanced packaging and EDA/tool access.`,china:`Strategy combines state-directed compute hubs, domestic-chip procurement guidance, abundant power and capital-market support (STAR listings). Frontier training remains partly dependent on NVIDIA parts (stock, smuggled and offshore rental).`,controls:`US ECCN 3A090/4A090, Dec 2024 HBM controls, Entity List additions (Huawei, SMIC, Sugon, Inspur subsidiaries, etc.), and the Jan 2026 license-review revision for H200/MI325X-class; China's own controls on rare earths, Ga/Ge and customs scrutiny of NVIDIA imports. See [[export-controls-history]].`}});

N({id:'ascend-clusters', parent:'china-compute-buildout', ord:0, title:"Huawei Ascend, CloudMatrix and SuperPoD", short:"Ascend 910C and CloudMatrix 384: matching rack-scale performance with more chips, optics and power.", tags:"Huawei Ascend 910B 910C 950 CloudMatrix 384 SuperPoD UnifiedBus UB-Mesh SMIC HBM Atlas",
levels:{
simple:`Huawei makes China's best home-grown AI chips, called Ascend. Because its chips are individually weaker than NVIDIA's newest, Huawei compensates by wiring many more of them together. Its CloudMatrix 384 system links 384 chips using optical fiber, where NVIDIA's rack uses 72 chips and copper. It reaches roughly the same total performance but uses several times the electricity and floor space. For a country with cheap, plentiful power, that can be a reasonable trade, and Huawei has announced even larger systems.`,
grad:`### Chips
- **Ascend 910B (2023):** SMIC N+2 (7 nm-class), HBM2E; roughly A100-class-plus.
- **Ascend 910C (2025):** two 910B-class dies in one package; ~800 TFLOP/s BF16 (est.), HBM2E/3-class (some using stockpiled TSMC-made dies and Samsung/SK hynix HBM per reports).
- **Roadmap (announced Sept 2025):** Ascend 950PR (Q1 2026), 950DT (Q4 2026) with self-developed HBM (HiBL 1.0, HiZQ 2.0). In Sept 2026 Huawei said the 960DT would arrive in Q1 2027 and the 960PR in Q3 2027, ahead of the earlier schedule, with the 970 in 2028. Delivery status of the 950 series is not independently confirmed.

### Systems
- **CloudMatrix 384 (April 2025):** 384 Ascend 910C across 16 racks (12 compute, 4 switching) in an all-to-all optical "UB" (UnifiedBus) fabric; ~300 PFLOP/s BF16 (≈1.7× a GB200 NVL72's ~180), ~49 TB HBM. SemiAnalysis estimated ~3.9× the power (~560 kW vs ~145 kW) and ~2.3× worse energy per FLOP.
- **Atlas 950 SuperPoD (Q4 2026):** 8,192 chips; **Atlas 960 SuperPoD (originally Q4 2027):** 15,488 chips; "SuperClusters" of 500k+ chips announced.
- **Interconnect:** UnifiedBus (UB) with optical links to extend scale-up beyond one rack, avoiding copper reach limits ([[copper-vs-optics-reach]]).

### Economics
Optics at every GPU port raise power and cost, but the architecture needs no 224G copper and relies on domestic optics supply. Reliability concerns (many optical links) are a known trade-off ([[transceivers-800g-1p6t]]).

### Software
CANN stack, MindSpore, PyTorch plug-ins; used by DeepSeek-class inference and Chinese cloud deployments.

### Constraints
SMIC N+2/N+3 yield and capacity, HBM (stockpiles from before Dec 2024 controls; domestic HBM ramp), advanced packaging, and US pressure (May 2025 BIS guidance that using Ascend chips anywhere risks violating US controls).

### Benchmarks
Huawei and Chinese labs report competitive inference throughput on CloudMatrix for MoE models; independent training-scale comparisons are scarce.`,
deep:`### System-level power arithmetic
Let a system have $n$ chips each delivering $F$ FLOP/s at power $p$ (including share of network): $\\epsilon=F/p$. CloudMatrix 384: $n=384$, $F\\approx0.8$ PFLOP/s ⇒ 307 PFLOP/s; power ~560 kW ⇒ $\\epsilon\\approx 0.55$ TFLOP/s/W vs GB200 NVL72: 180 PFLOP/s / 145 kW ⇒ 1.24 TFLOP/s/W, a factor of ~2.3. The gap arises from: (i) 7 nm-class vs 4NP-class process (~1.5-2× in energy/FLOP), (ii) older HBM generation (higher pJ/bit), (iii) optical links at every chip (~15-30 W per 800G-class transceiver pair vs near-zero for copper), (iv) lower integration (2 dies vs reticle-scale dual die).

### Optical scale-up cost
The system reportedly uses ~6,900 optical transceivers (SemiAnalysis count, ~6,912). At ~10-15 W each that is ~70-100 kW, 12-18% of system power, and each is a reliability risk: at $\\lambda\\sim100$ FIT the system sees ~0.7 transceiver failures per 1,000 h.

### Why it is viable
Cost per FLOP of installed capacity depends on capex (dominated by chips and facility, where the domestic price subsidies and available supply matter) and electricity (~$50/MWh): extra 400 kW per system costs ≈ $175k/yr, small relative to system capex of tens of millions. The binding constraints are chip supply and yield, not electricity.

### Frontier
- 950-series with in-house HBM (bandwidth ~1.6-4 TB/s per announcements) and support for FP8/FP4/MXFP formats.
- SuperPoD scale-up of thousands of chips on optics: unprecedented NVLink-domain size, with interesting implications for MoE serving.
- Quality: independent MFU benchmarks vs GPUs are scarce (DeepSeek and Huawei reports claim parity on inference throughput for specific models).

### Strategic reading
The system shows that scale-up domain size and power budgets can substitute for per-chip performance, which complicates export-control assumptions that focus on per-chip thresholds alone.

### Software maturity
Porting large MoE training to CANN required substantial engineering; reports from Chinese labs describe lower reliability and kernel-coverage gaps than CUDA, which is partly offset by Huawei engineers embedded at customers.`},
policy:{who:`Huawei (HiSilicon design, Ascend; Atlas systems), foundry SMIC (also pre-2024 TSMC dies obtained via Sophgo, per reports), packaging by domestic OSATs (JCET, Tongfu), HBM from pre-ban stock and CXMT/Huawei in-house development, optics from Innolight/Eoptolink-class domestic suppliers.`,choke:`Yield-limited SMIC capacity (est. 100-200k+ Ascend equivalents in 2025), HBM supply, and lithography (DUV multipatterning cost and yield).`,china:`Huawei is China's primary alternative to NVIDIA; customers are Chinese clouds and labs; offers to third countries drew US warnings.`,controls:`Huawei on the Entity List since 2019; the Foreign Direct Product Rule covers Huawei; May 2025 BIS guidance warned that using Huawei Ascend 910B/C/D anywhere may violate US export controls (GP10); Jan 2025 foundry due-diligence rule targets TSMC-for-Huawei routes.`}});

N({id:'export-controls-history', parent:'cluster', ord:5, title:"AI chip export controls: timeline and mechanics", short:"From the Oct 2022 rule to AI Diffusion (rescinded) and 2026 case-by-case H200 licensing: thresholds, tiers and shifts.", tags:"export controls 3A090 TPP BIS AI Diffusion Rule H20 H200 license Entity List HBM foundry rule timeline",
levels:{
simple:`Since 2022 the US government has restricted which AI chips American companies can sell to China. The rules first set a performance limit, then tightened it when NVIDIA sold slightly weaker versions, then added limits on memory chips and manufacturing equipment. A broader plan in January 2025 would have ranked every country into tiers, but it was cancelled that May. In 2025 and 2026 policy swung toward allowing some sales in exchange for payments to the US government. The rules are complex and keep changing, which makes it hard for companies, and for analysts, to know what is currently allowed.`,
grad:`### Technical mechanics
ECCN **3A090** (chips) and **4A090** (systems containing them). Performance measured by **Total Processing Performance**:
$$\\mathrm{TPP}=2\\times\\mathrm{MacTOPS}\\times\\text{bit length}\\ \\ (\\approx \\mathrm{TOPS}\\times\\text{bits})$$
Thresholds (Oct 2023): TPP ≥ 4,800, or TPP ≥ 1,600 with performance density ≥ 5.92 TPP/mm², with a lower tier for "gaming/consumer". H100 TPP ≈ 15,800; H20 ≈ 2,400 (below threshold).

### Timeline
- **Oct 7, 2022:** first controls (A100/H100 class; interconnect ≥ 600 GB/s plus compute threshold); semiconductor manufacturing equipment and US-person support rules.
- **Oct 17, 2023:** TPP/density thresholds replace the interconnect criterion; A800/H800 captured; license requirements extended to ~40 countries; NVIDIA responds with H20, L20, L2.
- **Dec 2, 2024:** HBM controls, 140 Entity List additions, more SME controls.
- **Jan 13-15, 2025:** **AI Diffusion Framework** (three country tiers; caps; model-weight controls for closed frontier models above 10²⁶ FLOP) and **Foundry Due Diligence rule**.
- **Apr 2025:** license requirement imposed on H20/MI308-class (NVIDIA took a ~$4.5B charge).
- **May 13, 2025:** AI Diffusion rescinded; BIS guidance on Huawei Ascend, diversion red flags and training of Chinese models.
- **Aug 2025:** licenses for H20 resumed with an unusual 15% revenue-sharing arrangement; Beijing discouraged purchases.
- **Dec 2025-Jan 2026:** administration approved H200-class sales to approved Chinese customers with a 25% government take; a BIS rule (Jan 2026) shifted license review to case-by-case for H200/MI325X-class chips to China and Macau under conditions (50% volume cap, third-party US testing, KYC).
- **2025-26:** Gulf licenses (UAE G42, Saudi Humain) tied to security commitments.

### Dynamics
Rule design is a **cat-and-mouse cycle** with compliant products (H800, H20), **loopholes** (cloud access: IaaS not controlled; remote access proposals), and trade-negotiation linkage.`,
deep:`### Why TPP and density
Early controls used interconnect bandwidth and peak FLOPs, easy to game by cutting NVLink while keeping compute (A800/H800). TPP aggregates bit-width-weighted ops, so FP8 TOPS counts 8/16 of BF16 TOPS per op but doubles in count: a chip with FP8 throughput 2× its BF16 gets the same TPP; thus TPP is roughly precision-invariant. The performance-density term $\\mathrm{PD}=\\mathrm{TPP}/A_{die}$ blocks chips that split compute across many small dies; it was later adapted for chiplet aggregation (applicable die area, interposer rules).

### Economic framing
Let $F(t)$ be Chinese accessible compute. Controls reduce the chip stock growth rate; but compute scales with chips × efficiency × time, and cloud rental or smuggling restore access ($F=F_{legal}+F_{smuggled}+F_{rented}+F_{domestic}$). Estimates of the performance gap (AI chips lagging by 1-3 years; compute stock a fraction of US) vary widely; the policy debate pits denial (slowing Chinese frontier AI and keeping the CUDA ecosystem as leverage) against market-share logic (selling lower-end chips to maintain dependence and revenue).

### Revenue-share mechanisms
A government cut on export sales (15% for H20; 25% for H200, structured through tariff or licensing fees; legality contested since the Constitution bars export taxes) changes the instrument from denial to taxation; critics argue it weakens national-security framing.

### Open issues
- Enforcement capacity at BIS vs volume of shipments.
- Remote-access/cloud controls and model-weight security.
- Control of SME and HBM vs chip sales: trade-offs in targeting different chokepoints ([[china-compute-buildout]]).
- Foundry/OSAT due diligence (TSMC–Sophgo–Huawei case).

### Allied alignment
Parallel controls on semiconductor manufacturing equipment by the Netherlands (ASML) and Japan, and Taiwan's own entity listings, complement chip controls; the rules also interact with US-China trade truces, under which some measures (for example the affiliates rule) were suspended in Nov 2025 and, in Nov 2026, extended to Jan 10, 2027.

Because rules changed roughly every 6-12 months, compliance and market forecasts have tended to be wrong about the regime two quarters later; treat every date here as a snapshot.`},
policy:{who:`Regulator: US BIS (Commerce). Affected: NVIDIA, AMD, Intel; TSMC, Samsung, SK hynix; Chinese buyers. Allies' parallel controls: Netherlands, Japan on SME; Taiwan Entity-style lists.`,choke:`Controls target compute (chips), memory (HBM), manufacturing equipment and design software; effectiveness depends on enforcement and third-country diversion.`,china:`China responds with domestic substitution, rare-earth/Ga/Ge/Sb export controls, antitrust/security probes (NVIDIA), customs scrutiny, and guidance to avoid H20/H200 purchases at times.`,controls:`Core: 15 CFR Part 774 Supp. 1 ECCN 3A090/4A090 (plus 3E001/4E001 technology controls); License Exception ACA/NAC (notification) and HBM controls (3A090.c); Entity List and FDPR; Jan 2026 license-review revision. Details evolve; check current BIS rules.`}});

N({id:'chip-smuggling', parent:'export-controls-history', ord:0, title:"Chip smuggling, diversion and verification", short:"How controlled GPUs reach China via third countries, enforcement cases, and location verification.", tags:"chip smuggling diversion transshipment Singapore Malaysia Thailand DOJ BIS location verification shell companies",
levels:{
simple:`When a government bans selling something to a country, some of it still gets through. Controlled AI chips can be bought legally by a company in a third country, then reshipped to China, or packed into servers and mislabeled. Governments respond with prosecutions, tighter rules on middlemen, and proposals for chips that report where they are. How many chips get through is hard to know; estimates range from tens of thousands to well over a hundred thousand in a year. Each case shows how much money is at stake: a single server can cost hundreds of thousands of dollars.`,
grad:`### Channels
- **Transshipment:** purchases through Singapore, Malaysia, Thailand, UAE, Hong Kong; shell companies and falsified end-user statements.
- **Server-level diversion:** Dell/Supermicro servers sold to a Southeast Asian reseller, then forwarded; a Singapore fraud case (2025) examined servers possibly bound for Chinese AI developers.
- **Component and gray market:** consumer GPUs (RTX 4090/5090 class), used boards, GPU chips desoldered and reballed (reported in Chinese markets).
- **Remote access:** renting cloud GPUs abroad, not controlled by current rules; a distinct channel ([[china-compute-buildout]]).

### Enforcement (selected, reported)
- **DOJ cases 2025:** arrests for exporting GPUs to China via Malaysia/Singapore (California ALX Solutions case, Aug 2025); a Florida/Alabama case with false-labeling; a Houston-area ring involving >$160M of H100/H200 (reported Dec 2025, "Operation Gatekeeper").
- **Malaysia (Jul 2025)** introduced a permit requirement for exports/transshipment of US-origin AI chips; Singapore prosecuted fraud.
- **BIS** red-flag guidance for distributors and cloud providers; increased Entity List additions of intermediaries.

### Magnitude
Estimates for 2024 range from "tens of thousands" up to >100k high-end GPUs diverted (CNAS and journalist estimates; very uncertain), compared with NVIDIA shipments of several million Hopper/Blackwell GPUs annually.

### Technical verification approaches
- NVIDIA publicly opposed hardware "kill switches" or backdoors, and (reported Dec 2025) offered opt-in fleet-management software with location estimation via latency.
- Approaches: latency-based geolocation (RTT to trusted servers), attestation and secure enclaves, license-bound firmware, server-level TPM/measured boot, and supply-chain audit.
- **Limits:** latency geolocation is spoofable; hardware locks add security risk and cost.`,
deep:`### Latency-based geolocation physics
A signal to a verifier at distance $d$ via fiber takes round-trip time $t\\ge 2d/v$ with $v\\approx 2\\times10^8$ m/s. A measured RTT $t_{meas}$ therefore bounds the chip's distance: $d\\le v\\,t_{meas}/2$ (≈100 km per ms). Triangulating against several landmarks gives a region constraint of order hundreds of km with realistic routing inflation (path stretch 1.5-3×), enough to distinguish continents but not close-by transshipment hubs (Singapore–Malaysia are <350 km); adversaries can add proxies that forward challenges to a nearby compliant location, but cannot make RTT shorter than light allows, so only *proximity* claims are unforgeable in principle.

### Cryptographic attestation
Hardware root of trust (e.g., NVIDIA confidential-computing attestation of GPU identity) can bind a GPU's identity to a license; verifying claims requires the GPU firmware to refuse operation without periodic valid tokens ("lease"). Threat model: physical attacker with possession of the device, who can tamper with firmware or interpose on network; secure but not tamper-proof against well-resourced adversaries. Any such mechanism creates a new target (a central switch or key compromise) which is the principal technical objection.

### Economics of smuggling
Expected profit per GPU $=p_{succ}(P_{CN}-P_{US}-c_{ship})-(1-p_{succ})L$; with Chinese market premiums of 10-50% over US prices, a $250k 8-GPU server yields $25-125k, easily funding intermediaries; detection probability and penalties (up to 20 years and $1M per violation) shape deterrence, but BIS enforcement resources are small relative to volumes.

### Frontier
- Industry-wide Know-Your-Customer for compute providers, distributor licensing.
- Verified-delivery regimes (security-conditioned export licenses, e.g., Gulf deals).
- Measuring leakage via serial-number tracking and unusual power draw/capacity in third countries.

### Enforcement limits
Enforcement is constrained by BIS staffing, the difficulty of tracing used and reconfigured servers, and the legal complexity of transshipment hubs. Public cases likely understate flows; analysts estimate only a small fraction of diversion is detected.`},
policy:{who:`Enforcers: DOJ National Security Division, BIS Office of Export Enforcement, Singapore and Malaysia authorities. Parties: NVIDIA and server OEMs (Dell, Supermicro), distributors and shell companies in Singapore, Malaysia, Hong Kong, UAE.`,choke:`Visibility into second-hand and distributor flows; chips lack tamper-proof location binding today.`,china:`Chinese buyers and intermediaries obtain controlled GPUs via gray-market channels; Beijing officially denies involvement; domestic substitution reduces dependence over time.`,controls:`EAR violations (Export Control Reform Act penalties: up to 20 years prison, $1M per violation), BIS Know-Your-Customer red flags, Entity List additions, Malaysian Strategic Trade Act permit rule (Jul 2025). Case details are reported figures from DOJ releases.`}});
