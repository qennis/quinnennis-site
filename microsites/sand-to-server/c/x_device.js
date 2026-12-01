// x_device.js — device physics, interconnect, memory subtrees
N({id:'dennard-scaling',parent:'device',ord:10,title:'Dennard scaling and why it ended',short:'Shrink everything by 1/k and power density stays flat. That bargain broke around 2005 when voltage stopped scaling.',tags:'Dennard scaling power density leakage Vdd dark silicon',
levels:{
simple:`In 1974 Robert Dennard noticed a lucky rule. If you shrink a transistor in every direction by the same factor, and also lower its voltage by that factor, it gets faster and uses less energy, and a square millimetre of chip stays just as cool. For three decades each new generation was therefore a free lunch: faster, cheaper, no hotter.

Around 2005 the lunch ended. Voltage could not keep falling, because transistors cannot switch fully off below a certain voltage without leaking. Chips kept getting more transistors, but clock speeds stalled near 4 to 5 GHz and designers had to turn to many cores and specialised accelerators.`,
grad:`### The scaling rules
Scale all linear dimensions and the supply voltage by $1/\\kappa$, and raise doping by $\\kappa$:

| Quantity | Factor |
|---|---|
| Gate length, width, oxide thickness | $1/\\kappa$ |
| $V_{dd}$, $V_T$ | $1/\\kappa$ |
| Gate delay | $1/\\kappa$ |
| Capacitance per device | $1/\\kappa$ |
| Power per device ($CV^2f$) | $1/\\kappa^2$ |
| Devices per area | $\\kappa^2$ |
| **Power density** | **1** |

### Why it broke
- **$V_T$ cannot follow $V_{dd}$.** Subthreshold leakage grows as $10^{-V_T/S}$ with $S\\gtrsim 60$ mV/dec (see [[subthreshold-swing]]). Each 100 mV of $V_T$ cut costs roughly 10–30x off-state current. Supply voltage stalled near 1.0–1.2 V at 90 nm (2004) and is ~0.65–0.75 V today.
- **Gate leakage.** SiO₂ reached ~1.2 nm, where direct tunnelling gave >100 A/cm². This forced [[hkmg|high-k/metal gate]] (Intel 45 nm, 2007).
- **Wire RC** stopped scaling (see [[rc]]).

### What replaced it
- **Multicore** (2005 onward), then heterogeneity: GPUs, NPUs, specialised accelerators.
- **Dark silicon:** at fixed power, only a fraction of a die can switch at once.
- **Design-technology co-optimisation** ([[dtco]]) and new device architectures ([[archs]]) to improve electrostatics rather than just shrink.
- **Power delivery as the new bottleneck:** at ~0.7 V and >1 A/mm², IR drop matters more than gate delay ([[bspdn]]).

Dennard scaling is distinct from Moore's law, which continued as a transistor-count trend. Energy per switching event still falls, but only ~20–30% per node rather than the ideal 2x.

### Numbers to remember
Intel's 90 nm node (2003–04) had a 1.2 V supply; the 22 nm FinFET (2011) ran near 0.9 V, and leading nodes now operate around 0.65–0.75 V. A simple scaling from 1.2 V would have predicted ~0.2 V.`,
deep:`### Constant-field derivation
Under constant-field scaling the field in the gate oxide $E = V/t_{ox}$ and the channel field are unchanged. The long-channel drive current is
$$I_D \\approx \\frac{\\mu C_{ox}}{2}\\frac{W}{L}(V_{dd}-V_T)^2$$
With $W,L,t_{ox}\\to 1/\\kappa$ and $V\\to 1/\\kappa$: $C_{ox}\\to\\kappa$, $W/L$ constant, so $I_D\\to 1/\\kappa$. Gate delay $\\tau = CV/I \\to 1/\\kappa$. Dynamic power per gate $P=\\alpha C V^2 f$ falls as $1/\\kappa^2$ at $f\\to\\kappa f$ gives $1/\\kappa^2$, and density rises as $\\kappa^2$, so $P/A$ is constant.

### The leakage wall
Static power per device is $I_{off}V_{dd}$ with
$$I_{off}\\propto 10^{-V_T/S},\\qquad S=\\frac{kT}{q}\\ln 10\\,\\Big(1+\\frac{C_d}{C_{ox}}\\Big)$$
$S$ has a thermal floor (~60 mV/dec at 300 K) that does not scale. Holding $I_{off}$ fixed therefore pins $V_T$ at several hundred mV, and since $I_D\\propto (V_{dd}-V_T)^{\\sim1.3}$ in the velocity-saturated regime ([[velocity-saturation]]), $V_{dd}$ cannot fall far below ~0.6–0.7 V without a collapse in drive current. In practice, $V_{dd}$ scaling gave way to the "power-limited scaling" regime: $P/A$ rises as $1/\\kappa$ per generation unless activity factor falls.

### Post-Dennard frontier
- Energy per operation is now improved by capacitance reduction (DTCO, smaller track height, BSPDN) more than by voltage.
- Steep-slope devices (tunnel FETs, negative-capacitance FETs) aimed to break the $S$ floor; none reached manufacturing in 2026 due to low on-current or hysteresis/reliability issues.
- Cryogenic CMOS exploits the $kT/q$ term directly: at 77 K, $S\\approx 15$ mV/dec in ideal devices, though dopant freeze-out and mobility changes complicate this.

**Open problem:** sustaining >2x/node energy-efficiency gains for AI accelerators when device-level gains are ~1.2–1.3x. The gap is being filled by architecture (lower precision, sparsity), packaging and memory-bandwidth density rather than the transistor.

### Energy bookkeeping today
Switching energy per gate scales as $CV^2$. Since $V$ is nearly frozen, energy per operation now falls only as capacitance falls (roughly 10–25% per node), and the dominant lever is switching less: clock gating, near-threshold islands, lower-precision arithmetic. Leakage is managed by multi-$V_T$ libraries ([[multi-vt-nanosheet]]) and power gating. For a 700 W accelerator at 0.75 V the die draws ~1 kA, so power delivery and thermal design, not transistor speed, set the useful operating point.`}
});

N({id:'node-naming',parent:'device',ord:11,title:'Node naming vs real dimensions',short:'"3 nm", "2 nm", "18A" are marketing labels. No feature on the chip measures that size.',tags:'node naming marketing 3nm 2nm 18A N2 gate length pitch',
levels:{
simple:`A "3 nm chip" does not contain anything 3 nm wide. Until about 1997 the node name really was the transistor's gate length. After that the name drifted away from the physical sizes, and since roughly 2010 it has simply been a label for "the next generation", each roughly 0.7x the previous one, regardless of what shrank.

The real measures are things like how far apart the gates are (contacted gate pitch), how far apart the finest wires are (metal pitch), and how many transistors fit in a square millimetre. Intel, TSMC and Samsung use different names and different methods, so the same label does not mean the same thing across companies.`,
grad:`### What the labels mean now
- **TSMC N7/N5/N3/N2**, **Samsung SF4/SF3/SF2**, **Intel 7/4/3/20A/18A** are brand names. Intel dropped "nm" in 2021 and moved to angstrom names (20A, 18A) for the GAA generations.
- Physical gate length at the "3 nm" node is ~12–20 nm; fin or sheet width ~5–7 nm; the smallest *pitch* is ~22–24 nm metal pitch.

### Real metrics
| Metric | What it is | Typical leading-edge value (2025–26, est.) |
|---|---|---|
| CPP (contacted poly pitch) | gate-to-gate pitch incl. contact | 45–50 nm |
| MP (minimum metal pitch) | tightest wire pitch (M0/M1) | 21–24 nm |
| Cell height | track count x MP | ~150–180 nm |
| Logic density | transistors/mm², NAND2-weighted | ~200–320 MTr/mm² |

See [[cpp-mp-density]] for how these combine, and [[dtco]] for how cell height shrank without CPP/MP shrinking.

### Why names diverged
1. **Gate length stopped tracking pitch** at ~20–30 nm because of electrostatics and parasitics ([[short-channel-dibl]]).
2. **Scaling boosters** (track-height reduction, single-diffusion-break, contact-over-active-gate, buried rails) deliver density without pitch shrinks.
3. **Marketing incentive:** a competitor that rounds down first gains perceived leadership.

### Comparing honestly
Compare same-metric numbers: Mark Bohr's 2017 proposal was a weighted NAND2 + scan-flip-flop transistor density. In practice, analysts (TechInsights, WikiChip) reverse-engineer CPP, MP and cell height from die photos. Density also depends on the SRAM bit-cell size, which has stalled: TSMC N3E SRAM cells are ~0.021 µm², essentially no shrink from N5's ~0.021, and N2 shrinks them only to ~0.0175 µm² (ISSCC 2025), so mixed logic+SRAM chips scale worse than logic alone.

Performance claims ("+15% speed or -30% power at iso-power/speed") are measured on a vendor-selected ring oscillator or Arm core, not comparable across vendors.`,
deep:`### An honest scaling model
A standard-cell's area is
$$A_{cell}= (n_{CPP}\\cdot \\mathrm{CPP})\\times(n_{T}\\cdot \\mathrm{MP}),$$
where $n_T$ is the track count (height in metal pitches) and $n_{CPP}$ the cell width in gate pitches. Density $\\rho \\approx N_{tr}/A_{cell}$. Between FinFET N7 (CPP 57 nm, MP 40 nm, 6-track) and N3 (CPP ~45, MP ~23, ~5-track equivalent, est.), the ideal model gives $(57/45)(40/23)(6/5)\\approx 2.6\\times$ area shrink, while observed logic density gain is ~1.7x because cells also contain fixed overhead, diffusion breaks and routing congestion. The residual is why density per "node" now rises ~1.15–1.6x rather than 2x.

### Where the nm label came from
ITRS defined the node as the DRAM half-pitch, then (for logic) approximated it by $\\sim 0.7\\times$ per two years. Gate length $L_g$ tracked this until ~2000, then $L_g/\\text{node}$ fell below 0.5 as short-channel limits (the natural length $\\lambda$) forced $L_g \\gtrsim 6\\lambda$.

### Frontier
- **Metrics beyond pitch:** IRDS now uses "equivalent" node labels plus explicit CPP/MP/cell-height tables. Reverse-engineering teams publish per-node estimates but vendors do not confirm them.
- **System-level density:** with chiplets, 3D stacking ([[hybrid]]) and backside power, the useful unit shifts to "transistors per package volume" or performance per watt per mm².
- **Open question:** whether CFET ([[cfet]]) restores a true area shrink by stacking n over p, since lateral pitch scaling at M0 is ~exhausted (EUV single-patterned limit ~28–30 nm; High-NA ~ 20 nm class, see [[highna]]).

**Unverified in this entry:** exact N3/N2 CPP/MP values are third-party estimates; vendor-disclosed figures differ.

### Historical timeline of the name
- Through ~1997 the node equalled printed gate length (e.g., 0.35 µm).
- 2000s: ITRS fixed names on a 0.7x cadence tied to DRAM half-pitch, while physical gate length ran ahead of it (the "90 nm" node had ~50 nm gates).
- 2011 onward: FinFET nodes (22 nm, 16/14 nm) kept the pitch roughly constant across names while changing the architecture.
- 2018+: names advance by marketing convention; a "3 nm" gate pitch is ~45 nm.
Regulators now also write rules in terms of architecture (non-planar, GAA) and performance, not node labels, partly because of this ambiguity.`}
});

N({id:'cpp-mp-density',parent:'node-naming',ord:0,title:'CPP, metal pitch and transistor density',short:'Gate pitch, wire pitch and cell height together set how many transistors fit per mm².',tags:'CPP MMP cell height track MTr/mm2 density SRAM',
levels:{
simple:`Think of a city block grid. Transistor gates run in parallel stripes, and the distance from one stripe to the next is the contacted gate pitch (CPP). Wires run across them, and the distance between neighbouring wires is the metal pitch (MP). A standard logic cell is a rectangle whose width is a few gate pitches and whose height is a few wire pitches. Multiply the two and you get how big one logic gate is.

So density improves in three ways: tighter gate pitch, tighter wire pitch, or fewer wire tracks per cell. Modern nodes gain mostly from the third.`,
grad:`### The three levers
- **CPP:** gate length + 2x spacer + contact width. Limited by $L_g$, spacer thickness and the S/D contact. 57 nm (TSMC N7) -> ~51 (N5) -> ~45–48 (N3) -> ~45 (N2), est.
- **Minimum metal pitch (MMP):** set by patterning: EUV single exposure ~28–30 nm; below that, SALELE/multi-pitch or High-NA ([[highna]]). ~40 -> 28 -> 23 -> ~21–23 nm.
- **Track height:** cell height = $n_T\\times$ MP. 7.5T -> 6T -> 5T -> ~4.5T equivalents using fewer fins/sheets per device and buried power rails or BSPDN ([[bspdn]]).

### Typical figures (est., from third-party teardown/vendor decks)
| Node | CPP | MMP | Logic density |
|---|---|---|---|
| Intel 10 nm (2018) | 54 | 36 | ~100 MTr/mm² |
| TSMC N7 | 57 | 40 | ~90–96 |
| TSMC N5 | 51 | 28 | ~130–170 (metric dependent) |
| TSMC N3E | 48 | 23–24 | ~200–215 |
| TSMC N2 | ~45 | ~21–23 | ~300+ (claimed ~1.15x N3E) |

### Non-logic content
SRAM bit-cell area barely shrank from N5 to N3E (~0.021 µm²) and falls only ~17% at N2 (~0.0175 µm²); analog/IO don't scale. A real SoC sees ~1.2–1.4x density per node rather than logic-only 1.6–1.7x. This pushes designers toward chiplet partitioning.

### How density is quoted
Weighted transistor count: $0.6\\,N_{NAND2}/A_{NAND2}+0.4\\,N_{SFF}/A_{SFF}$. Vendors with high-density libraries quote that; mobile and HPC libraries differ by ~15–25%.

### Reading a spec sheet
When a foundry says "N2 is 15% faster or 30% lower power with 1.15x density", the density figure refers to a logic-only blend, the speed figure to a specific Arm core or ring-oscillator, and all three are quoted against its previous node, not a competitor. Cross-vendor comparison needs the same cell library (high-density vs high-performance) and the same weighting.`,
deep:`### Pitch limits
**Gate pitch.** $\\mathrm{CPP}= L_g + 2 t_{sp} + W_{c}$ with $W_c$ the contact. Reducing $L_g$ to 12 nm and $t_{sp}$ to ~5 nm leaves ~20 nm for the contact, whose parasitic resistance rises as $\\rho_c/A_c$ ([[contact-silicides]]). Capacitance $C_{gc}$ between gate and contact also grows as spacing shrinks (low-k spacers such as SiOCN, k ~5–6, help).

**Metal pitch.** Line resistance per length $R' = \\rho_{eff}/(w\\,h)$, with $\\rho_{eff}$ rising as width falls ([[resistivity-size-effect]]). Aspect ratio is capped (~2:1 for gap-fill and low-k mechanical strength), so $R'$ rises approximately as $1/w^{2}\\times$ size-effect factor. Lowest-level metal pitch is thus bounded by RC delay and electromigration ([[blacks-equation]]) as much as by lithography.

### Area formula and the shrink budget
For the standard cell: $A = n_{CPP}\\,\\mathrm{CPP}\\; n_T\\,\\mathrm{MP}$. Differentiating, density gain per node
$$\\frac{\\rho'}{\\rho}= \\frac{\\mathrm{CPP}}{\\mathrm{CPP}'}\\cdot\\frac{\\mathrm{MP}}{\\mathrm{MP}'}\\cdot\\frac{n_T}{n_T'}\\cdot\\frac{n_{CPP}}{n'_{CPP}}$$
The product of the first two has fallen from ~1.4 (N7->N5) to ~1.1 (N3->N2). Track-height and cell-architecture changes (diffusion break, COAG) supply the rest.

### Frontier
- **Forksheet and CFET** ([[forksheet]], [[cfet]]) reduce effective $n_T$ by tightening n-p spacing or stacking n over p, giving ~1.3–1.5x area on logic cells.
- **Backside power** frees front-side tracks and permits ~5–10% density gain ([[powervia]]).
- **Open problem:** SRAM, whose six-transistor cell does not benefit from track-height tricks; 3D-stacked SRAM and eDRAM-like alternatives are being explored.

**Unverified:** all pitch values for N3E/N2 are estimates (TechInsights and vendor decks differ by 1–3 nm).

### Cross-check against SRAM
A 6T SRAM bit-cell spans several gate pitches by a few metal pitches, and its area has stalled: roughly 0.021 µm² at N5 and N3E, with N2 reported around 0.018–0.021 µm². With bit-cells flat, caches that hold 30–50% of an AI or CPU die no longer shrink with logic, which motivates 3D-stacked SRAM (hybrid-bonded cache dies), larger cache chiplets, and denser non-SRAM alternatives ([[emerging-memory]]).

### Caveat on pitch numbers
Pitch figures are sometimes quoted at different layers (M0 vs M1 vs the minimum anywhere), so always check which metal level is meant.`}
});

N({id:'vt-equation',parent:'mosfet',ord:10,title:'Threshold voltage',short:'The gate voltage at which a channel forms: flat-band shift plus the band bending needed to invert the surface.',tags:'threshold voltage Vt flat band body effect inversion work function',
levels:{
simple:`A transistor is a switch controlled by the voltage on its gate. The threshold voltage is the gate voltage where the switch starts to turn on. Below it, almost no current flows; above it, the gate pulls enough electrons (in an n-type transistor) up against the insulator to form a thin conducting layer, the channel.

Chip designers choose this number carefully. A low threshold makes the transistor fast but leaky, like a door that swings open at a breath of wind. A high threshold saves power but slows everything down. Modern chips include several versions with different thresholds so each circuit block can pick its trade-off.`,
grad:`### The long-channel result
For an n-MOSFET on p-type substrate with doping $N_A$:
$$V_T = V_{FB} + 2\\phi_F + \\frac{\\sqrt{2q\\varepsilon_{Si}N_A(2\\phi_F)}}{C_{ox}}$$
- $V_{FB}=\\Phi_{M}-\\Phi_{S}-Q_{ox}/C_{ox}$ is the flat-band voltage: the gate work function minus the semiconductor work function, minus fixed oxide charge. **This is the term [[work-function-metals]] set.**
- $2\\phi_F = 2(kT/q)\\ln(N_A/n_i)\\approx 0.8$–$0.9$ V at $N_A\\sim10^{18}$ cm⁻³ is the band bending to reach strong inversion.
- The last term is the depletion charge over $C_{ox}$. It is zero-ish in undoped-channel FinFET/nanosheet devices.

### How modern devices set $V_T$
- **Planar bulk:** channel doping and halo implants. Costly: random dopant fluctuation ([[variability-pelgrom]]).
- **FinFET / GAA:** channels are nominally undoped, $V_T$ is set by gate-metal work function and dipoles ([[multi-vt-nanosheet]]). Several flavours: uLVT, LVT, SVT, HVT spaced ~50–80 mV.
- **Body bias (FD-SOI):** back-gate voltage shifts $V_T$ by ~85 mV/V in thin BOX devices.

### Practical definitions
Measured $V_T$ is not unique: constant-current ($V_G$ at $I_D = 100$ nA x W/L), linear-extrapolation (max $g_m$), and $V_{T,sat}$ at high $V_D$ differ by tens of mV; the difference is the DIBL ([[short-channel-dibl]]).

### Temperature
$dV_T/dT\\approx -1$ to $-2$ mV/K because $\\phi_F$ and $E_g$ shrink. At high temperature, leakage rises exponentially; at cryogenic temperature $V_T$ rises by ~100-200 mV unless re-engineered.

### Why it matters
$I_{off}\\propto10^{-V_T/S}$ ([[subthreshold-swing]]) and $I_{on}\\propto(V_{dd}-V_T)^{\\alpha}$ ([[velocity-saturation]]), so $V_T$ choice is the central power-performance knob and the reason for multi-$V_T$ libraries.

### Worked number
For $N_A=10^{18}$ cm⁻³ ($\\phi_F\\approx0.47$ V) and EOT = 1 nm ($C_{ox}\\approx3.5\\ \\mu$F/cm²), the depletion term is $\\sqrt{2q\\varepsilon_{Si}N_A(2\\phi_F)}/C_{ox}\\approx0.16$ V. Together with $2\\phi_F\\approx0.94$ V and a flat-band term near −0.6 to −1 V for an n⁺ gate, that lands $V_T$ at a few tenths of a volt. Undoped FinFET/GAA channels remove the depletion term entirely, leaving the gate work function as the dominant knob.`,
deep:`### Derivation sketch
Inversion starts when surface potential $\\psi_s=2\\phi_F$ (the intrinsic Fermi level crosses the Fermi level on the other side). Gate charge balance:
$$V_G = V_{FB} + \\psi_s + \\frac{Q_{dep}}{C_{ox}},\\quad Q_{dep}=\\sqrt{2q\\varepsilon_{Si}N_A\\psi_s}.$$
Setting $\\psi_s = 2\\phi_F$ gives the formula above; adding source-body bias $V_{SB}$ changes $Q_{dep}$ to $\\sqrt{2q\\varepsilon N_A(2\\phi_F+V_{SB})}$, the *body effect*.

### Thin-body devices
For a fully depleted film with thickness $t_{Si}$ and negligible doping, there is no depletion-charge term, and $V_T\\approx V_{FB}+\\psi_s^{\\text{(quantum)}}$. Quantum confinement raises the effective band gap: for a rectangular sheet of thickness $t$, subband energy $\\Delta E \\approx \\hbar^2\\pi^2/(2m^*t^2)$, so $V_T$ rises by ~30–100 mV when $t$ drops from 8 to 5 nm. This couples $V_T$ to sheet-thickness variation, an important variability source ([[variability-pelgrom]]).

### Work-function-to-$V_T$ transfer
Ideally $dV_T/d\\Phi_M = 1$. With high-k stacks it is typically 0.6–0.9 because of Fermi-level pinning and interface dipoles. Fixed charge at the HfO₂/IL interface and oxygen-vacancy dipoles shift $V_{FB}$ by tens to hundreds of mV: the origin of the "$V_T$ roll-off" at ultrathin EOT ([[eot-scaling]]).

### Frontier
- **Ferroelectric gate stacks** with switchable $V_T$ (FeFET, see [[ferroelectric-memory]]).
- **Cryo-CMOS:** band-tail states cap $S$ near 15–20 mV/dec at 4 K rather than the ideal 1 mV/dec.
- **Open problems:** $V_T$ tuning in 10-nm-spaced stacked nanosheets without thick WFM films; sub-0.65 V $V_{dd}$ operation with $V_T\\approx 0.2$ V.

### Variation and temperature handling in design
Library characterisation covers $V_T$ spread across process corners (slow/typical/fast, roughly ±3σ global) plus local mismatch ([[variability-pelgrom]]). Because $V_T$ falls ~1–2 mV/K, high-temperature leakage corners dominate standby power while low-temperature corners expose a temperature inversion in which delay is worst when cold at low $V_{dd}$. Adaptive body bias (FD-SOI) and adaptive voltage scaling trim the spread after fabrication, trading complexity for efficiency.

### Further reading in this subtree
The short-channel correction to $V_T$ is treated under [[short-channel-dibl]], and its reliability drift under [[bti]]; together these set the guard-banded threshold used in timing sign-off.`}
});

N({id:'subthreshold-swing',parent:'mosfet',ord:11,title:'Subthreshold swing and the 60 mV/decade limit',short:'Thermal physics sets a floor: ~60 mV of gate voltage per 10x of current at room temperature.',tags:'subthreshold swing SS 60 mV/dec Boltzmann thermionic leakage off current tunnel FET',
levels:{
simple:`To switch a transistor from "off" to "on" you must raise its gate voltage. How fast the current rises tells you how good the switch is. At room temperature, electrons crossing the barrier in the transistor follow a thermal energy spread, which means that you need at least about 60 millivolts of gate voltage to raise the current tenfold. No clever design gets below that in an ordinary transistor.

That floor is why chips cannot just lower their voltage and keep going. To cut off-state leakage by 1,000x you need at least 180 mV of extra threshold, which costs speed and sets a minimum supply voltage around 0.6 to 0.7 volts.`,
grad:`### Definition and limit
$$S=\\left(\\frac{d\\log_{10} I_D}{dV_G}\\right)^{-1}=\\frac{kT}{q}\\ln 10\\,\\Big(1+\\frac{C_{d}}{C_{ox}}\\Big)=m\\cdot 59.5\\ \\mathrm{mV/dec}\\ (300\\ \\mathrm{K})$$
where $m=1+C_d/C_{ox}\\ge1$ is the body factor: the capacitive divider between gate and surface potential.

### Where the 60 mV comes from
Carriers injected over a source barrier follow Boltzmann statistics: current $\\propto e^{q\\psi_s/kT}$. A change of $\\psi_s$ of $(kT/q)\\ln 10$ = 59.5 mV changes current 10x. The gate can at best move $\\psi_s$ one-for-one ($m=1$).

### Real devices
| Device | Typical S (mV/dec) |
|---|---|
| Planar bulk 28 nm | 90–100 |
| FinFET | 65–72 |
| GAA nanosheet | 63–70 |
| FD-SOI thin-body | 65–75 |

GAA's electrostatic control brings $C_d/C_{ox}\\to0$, hence $m\\to1.0$–$1.1$. Interface traps add $C_{it}$ to $m$.

### Consequences
- **Off-current floor:** for $V_T = 0.3$ V and $S = 65$ mV/dec, $I_{off}/I_{V_T}\\approx10^{-4.6}$. Data-center parts that must leak <1 nA/µm can't lower $V_T$ much.
- **Minimum $V_{dd}$:** ~$V_T + $ several $S$ for a usable on/off ratio.
- **Hot chips:** $kT/q$ rises with temperature, so leakage worsens at 100 °C.

### Steep-slope devices
- **Tunnel FETs** use band-to-band tunnelling: sub-60 slope possible but only over a few decades and with low on-current.
- **Negative-capacitance FETs** (ferroelectric gate stack, $m<1$) showed sub-60 swings in lab devices but suffer hysteresis; no production use.
- **Impact-ionisation and nanoelectromechanical** switches: unreliability.

See also [[dennard-scaling]] for why the floor ended voltage scaling.

### Why 60 mV matters in numbers
To get a 10⁵ on/off ratio you need at least 300 mV of gate swing at 60 mV/dec, and in practice ~400 mV at 70–80 mV/dec. Add the margin for $V_T$ variability (~±50–100 mV) and a drive overdrive of a few hundred mV, and the minimum useful $V_{dd}$ lands near 0.5–0.6 V. This is the quantitative reason supply voltage has stalled while transistor count has kept growing.`,
deep:`### Derivation
In weak inversion the drift current is negligible, diffusion dominates. With surface potential $\\psi_s$ and gate bias $V_G$:
$$I_D \\propto \\exp\\!\\Big(\\frac{q\\psi_s}{kT}\\Big),\\qquad \\frac{d\\psi_s}{dV_G}=\\frac{C_{ox}}{C_{ox}+C_{d}+C_{it}}=\\frac{1}{m}$$
so $S = m\\,(kT/q)\\ln 10$. For a GAA nanowire with perfect gate control, $C_d\\to 0$ and $m\\to1$.

### Short-channel degradation
At short $L_g$, the drain field lowers the source barrier (see [[short-channel-dibl]]), adding a $V_D$-dependent term and $m$ rises with $\\exp(-L_g/\\lambda)$. The rule $L_g\\gtrsim6\\lambda$ yields $S<75$ mV/dec.

### Band tails
Real semiconductors have band-tail states with Urbach energy $E_U$; below ~$E_U$ the effective temperature $T_{eff}=\\sqrt{T^2+T_0^2}$ saturates, so at 4 K devices show $S\\approx$ 10–20 mV/dec, not 1 mV/dec. $T_0\\sim$ 30–40 K from disorder in the oxide and interface.

### Tunnel FET trade-offs
Tunnelling probability (WKB): $T\\sim\\exp\\!\\big[-\\tfrac{4\\sqrt{2m^*}E_g^{3/2}}{3q\\hbar F}\\big]$ with field $F$. Steep slopes need high $F$ and small $E_g$ (III-V, Ge-heterojunction), at the cost of ambipolar leakage and trap-assisted tunnelling that restores ~60+ mV/dec. Best experimental line-TFETs reach ~30–40 mV/dec over 2–3 decades at nA current, far below the $\\mu$A/$\\mu$m needed.

### Frontier
Cryo-CMOS for quantum control, 2D-material channels (MoS₂, WSe₂) for ultra-thin-body $m\\to1$, and ferroelectric-gate "stabilised NC" devices remain research as of 2026.

### Measured at the system level
Standby leakage of a billion-transistor chip is $I_{off}$ per device times count, with $I_{off}\\approx I_0\\,10^{-V_T/S}$. At $S=65$ mV/dec and $V_T=0.30$ V the off-current is ~$10^{-4.6}$ of the reference; at 90 mV/dec it would be ~$10^{-3.3}$, a 20x increase. This is the quantitative payoff of electrostatics improvements from planar to FinFET to GAA ([[short-channel-dibl]]), and why even small body-factor gains have large leakage effects.

### Ideal limits, restated
$S_{min}=\\ln10\\,kT/q$: 59.5 mV/dec at 300 K, 69 mV/dec at 350 K, 51 mV/dec at 250 K. Temperature coefficient: 0.2 mV/dec per kelvin. Data-centre devices running at ~85–100 °C therefore sit near 68–70 mV/dec even in an ideal device, so swing measured at room temperature overstates what the chip sees in operation. Interface-trap density $D_{it}$ of $10^{11}$ cm⁻²eV⁻¹ adds only ~1–2 mV/dec in a thin-body device, but $10^{12}$ adds ~10 mV/dec, so interface quality remains a first-order concern.`}
});

N({id:'short-channel-dibl',parent:'mosfet',ord:12,title:'Short-channel effects and DIBL',short:'When the drain starts to control the channel, the transistor leaks and its threshold depends on drain voltage.',tags:'short channel effects DIBL Vt roll-off punch-through natural length electrostatics',
levels:{
simple:`In a long transistor the gate alone decides whether current flows. As the channel gets very short, the drain voltage starts reaching across and helping to pull the barrier down, so the transistor leaks even when the gate says "off". Engineers call this drain-induced barrier lowering, or DIBL.

The fix is to wrap the gate around more sides of the channel. A planar gate touches one face; a fin touches three; a nanosheet is wrapped on all four. The more the gate surrounds the channel, the less the drain can interfere, which is the whole reason the industry went from planar to FinFET to gate-all-around.`,
grad:`### Symptoms of a short channel
- **$V_T$ roll-off:** $V_T$ falls as $L_g$ shrinks because source/drain depletion regions share charge with the gate.
- **DIBL:** $\\mathrm{DIBL}=\\big(V_{T,lin}-V_{T,sat}\\big)/\\big(V_{DD}-V_{D,lin}\\big)$, in mV/V. Targets: <30 mV/V for FinFET/GAA logic; planar bulk at 28 nm: 100+ mV/V.
- **Subthreshold swing degradation** ([[subthreshold-swing]]).
- **Punch-through:** sub-surface leakage between source and drain.

### Electrostatic natural length
Solving 2D Poisson gives potential decaying from the drain as $e^{-x/\\lambda}$ with
$$\\lambda \\approx \\sqrt{\\frac{\\varepsilon_{Si}}{N_g\\,\\varepsilon_{ox}}\\,t_{Si}\\,t_{ox}}$$
where $N_g$ = effective number of gates (1 planar, 2 double-gate/fin-like, ~4 GAA, with a corrections for geometry). A design rule is $L_g\\gtrsim 6\\lambda$ for DIBL <~50 mV/V.

### Levers to shrink $\\lambda$
| Lever | Effect |
|---|---|
| Thin body ($t_{Si}$ 5–6 nm sheets) | $\\lambda\\propto\\sqrt{t_{Si}}$ |
| Thin EOT | $\\lambda\\propto\\sqrt{t_{ox}}$ ([[eot-scaling]]) |
| More gates (fin $\\to$ GAA) | $N_g$ 3 $\\to$ 4 |
| Retrograde/halo doping (bulk) | adds RDF ([[variability-pelgrom]]) |
| Source/drain junction abruptness | spike anneal $\\to$ laser/ms anneal |

### Why GAA and not "more fins"
Fin width cannot go below ~5–6 nm due to LER and mobility, and fin pitch is limited. Stacked nanosheets deliver 3–4 channel layers with $N_g\\approx4$ in the same footprint ([[gaa-nanosheet-arch]]). Sheet *thickness* is the lever; thinner means better electrostatics but lower mobility and higher $V_T$ variability.

### Practical $L_g$
Physical $L_g$ at "3 nm" ~ 12–18 nm; GAA allows ~12 nm at DIBL ~30 mV/V. CFET and 2D-channel proposals aim for $L_g$ < 10 nm.

### Design implication
Because DIBL couples the drain bias into the threshold, SRAM cells and sense amplifiers (which see large $V_{DS}$ swings) show asymmetric margins, and designers lengthen gates slightly in those blocks.`,
deep:`### Quasi-2D potential
Consider a fully depleted film (thickness $t_{Si}$) with double gates. Poisson in the body without free charge:
$$\\frac{\\partial^2\\psi}{\\partial x^2}+\\frac{\\partial^2\\psi}{\\partial y^2}=0.$$
Using a parabolic approximation across the film and matching displacement at the oxide interfaces gives
$$\\frac{d^2\\psi_c}{dx^2}-\\frac{\\psi_c-(V_G-V_{FB})}{\\lambda^2}=0,\\qquad \\lambda=\\sqrt{\\frac{\\varepsilon_{Si}t_{Si}t_{ox}}{2\\varepsilon_{ox}}}.$$
The solution is a sum of exponentials; the source-barrier lowering induced by the drain scales as
$$\\Delta V_T \\propto (V_{bi}+V_D)\\,e^{-L_g/2\\lambda},$$
so DIBL $\\propto e^{-L_g/2\\lambda}$ (prefactor of order unity, geometry dependent). For GAA nanowire, $\\lambda$ is obtained from the cylindrical Bessel solution; for sheets use effective $N_g$.

### Beyond silicon oxides
$\\lambda$ depends on $\\varepsilon_{ox}$ only via $t_{ox}/\\varepsilon_{ox}$, but a *physically thick* high-k with low EOT has fringing fields penetrating into the spacer; spacer k sets $C_{gs}$ vs DIBL trade-offs. Using high-k spacers improves gate control (fringe-induced barrier lowering benefits) but raises $C_{gc}$.

### Quantum effects
At $t_{Si}$<5 nm, subband quantisation raises $V_T$ and source-to-drain tunnelling appears at $L_g<8$ nm: $T\\sim\\exp(-2\\int\\kappa\\,dx)$ with $\\kappa=\\sqrt{2m^*(E_b-E)}/\\hbar$. Tunnelling limits Si scaling around $L_g\\approx 6$–7 nm regardless of electrostatics; heavier-mass channels (e.g., higher $m^*$ in transport direction) or 2D materials with large effective mass in the tunnelling direction are proposed fixes.

### Frontier
Imec/TSMC/Intel IEDM papers 2023–25 show nanosheet with $L_g\\approx 12$ nm at DIBL ~25–40 mV/V and CFET at $L_g$ ~ 15 nm; monolayer MoS₂ and WSe₂ devices with $L_g$ down to 1 nm are demonstrated in labs, but with contact resistance orders above silicon.

### Measuring and budgeting DIBL
DIBL is extracted from $I_D$–$V_G$ curves at low and high $V_D$ using a constant-current $V_T$ definition. A leading-edge budget is 25–40 mV/V for logic ($V_{dd}\\sim0.7$ V gives a 20–30 mV $V_T$ shift between cell input conditions); SRAM and analog blocks use longer gates to cut it further. Because DIBL raises off-current exponentially, a 10 mV/V improvement at $S=65$ mV/dec cuts worst-case leakage by ~25–30%.

### Quantum-limited scaling
For $L_g<8$ nm direct source-to-drain tunnelling adds a gate-independent leakage floor that no electrostatic trick removes, so silicon logic is expected to stop at roughly 10–12 nm gate length for economic reasons.`}
});

N({id:'mobility-strain',parent:'mosfet',ord:13,title:'Carrier mobility and strain engineering',short:'Squeezing or stretching silicon rearranges its bands so electrons or holes move with less scattering.',tags:'mobility strain SiGe stress liner uniaxial piezoresistance effective mass',
levels:{
simple:`How quickly electrons or holes move through silicon sets how much current a transistor can carry. Engineers found they could raise this by physically squeezing or stretching the silicon crystal. Pull the lattice apart along the direction of current and electrons move more freely; squeeze it and holes move better.

Since 2003 every leading chip has used this trick. For p-type transistors, the source and drain are grown from silicon-germanium, whose bigger atoms push inward on the channel. For n-type transistors, stressed silicon-nitride films stretch the channel. Strain has been part of nearly every node since.`,
grad:`### Why strain helps
Mobility $\\mu = q\\tau/m^*$. Strain changes the band structure:
- **Electrons (n-FET):** tensile strain along the channel splits the six conduction-band valleys ($\\Delta_2$ lowered, $\\Delta_4$ raised), so fewer inter-valley scatterings and lower conductivity mass.
- **Holes (p-FET):** compressive uniaxial strain warps the valence bands, reducing the density-of-states effective mass and inter-band scattering. Hole mobility gains are large: +50-100% at 1–2 GPa.

### Industrial techniques
| Technique | Where | First |
|---|---|---|
| Embedded SiGe S/D (compressive, p-FET) | S/D epitaxy ([[epi]]) | Intel 90 nm, 2003 |
| Tensile nitride contact-etch-stop liner (n-FET) | post-silicide | 90 nm era |
| Stress memorisation (SMT) | anneal | 65 nm |
| Si:C S/D (tensile, n-FET) | epi | 28-20 nm (limited) |
| Replacement gate / HKMG stress | gate-last | 45 nm |
| SiGe channel (p-FinFET) | fin | 10-7 nm (Intel/IBM) |
| Si-Ge S/D with high Ge% (50-60%) | FinFET/GAA | 14 nm+ |

### Nanosheet strain
Sheet suspended between source/drain: strain originates in the epitaxial S/D. Relaxation after release of the SiGe sacrificial layers ([[inner-spacer-release]]) can reduce channel strain: Si:P (n) gives only small compressive-or-neutral strain; SiGe:B (p) keeps a compressive strain. Strain in GAA is a key focus for performance parity vs FinFET.

### Mobility numbers
Bulk Si: electrons ~1,400, holes ~450 cm²/V·s. In an inversion layer at high field: ~200–250 (n), ~80–100 (p) (universal mobility). At the ~5 nm sheet scale, surface-roughness and phonon scattering reduce mobility further, so *thickness* is a trade-off against electrostatics ([[short-channel-dibl]]).

### But does mobility matter at short $L_g$?
At $L_g<20$ nm transport is quasi-ballistic: drive depends on injection velocity $v_{inj}$ and the back-scattering ratio, not low-field mobility ([[velocity-saturation]]). Strain still helps by lowering $m^*$ and raising $v_{inj}$.`,
deep:`### Piezoresistance
Under small strain the relative change in conductivity is linear in the stress tensor $\\sigma$:
$$\\frac{\\Delta\\mu}{\\mu}\\approx -\\,\\pi_{\\parallel}\\sigma_{\\parallel}-\\pi_{\\perp}\\sigma_{\\perp}.$$
For silicon at <110> channels, the piezoresistance coefficients are $\\pi_{\\parallel}\\approx -31\\times10^{-11}$ Pa⁻¹ (n) and $+72\\times10^{-11}$ Pa⁻¹ (p) (approx. bulk values; high-field/inversion layers show smaller coefficients), which implies +10% mobility per ~300 MPa for electrons in the linear regime, saturating at ~1.5 GPa.

### Band-structure mechanism for holes
Compressive uniaxial stress along <110> lifts the heavy-hole/light-hole degeneracy, making the top band light in the transport direction. The Hamiltonian: $H=H_{k\\cdot p}+H_{strain}$ with deformation potentials $a, b, d$ (for Si: $b\\approx-2.1$ eV, $d\\approx-4.85$ eV). Light effective mass drops by ~30-50% at 2 GPa.

### Ballistic view
Drain current ~ $Q_{inv}\\,v_{inj}\\,\\frac{1-r}{1+r}$ with back-scattering coefficient $r=L_{crit}/(L_{crit}+\\lambda_0)$. Strain boosts $v_{inj}$ via lower $m^*$ (thermal velocity $v_T\\sim\\sqrt{2kT/\\pi m^*}$) and reduces $r$ via less phonon scattering. Reported gains: +10–25% $I_{on}$ in 20 nm devices, consistent with $v_{inj}$ growth rather than low-field $\\mu$.

### Frontier
- **Ge-rich p-channel in GAA** (SiGe or Ge sheets, compressively strained 25-40% Ge) for pFET; imec and Intel IEDM 2023–25 demonstrated Si/SiGe-sheet pFET/ nFET co-integration.
- **Strain in CFET** where the top device's S/D relaxes the bottom.
- **Open problem:** retaining >1 GPa strain through release and spacer steps in sub-6 nm sheets; new S/D epitaxy at <300 °C to avoid strain relaxation.

### Strain versus scaling
As pitch tightens, stress sources shrink faster than the channel: a SiGe source/drain epitaxial pocket in a 45 nm CPP cell is much smaller in volume than at 80 nm, and the strain it transmits falls. Contact-etch-stop nitride liners no longer fit between gates. These trends explain why modern nodes rely on high-Ge-fraction epitaxy and compressive-strained SiGe channels for p-type devices, while n-type devices see small incremental benefit and rely more on better electrostatics and lower access resistance.`}
});

N({id:'velocity-saturation',parent:'mosfet',ord:14,title:'Velocity saturation and drive current',short:'In short channels carriers hit a speed limit near 10^7 cm/s, so current grows linearly, not quadratically, with gate overdrive.',tags:'velocity saturation drive current alpha-power Ion injection velocity ballistic',
levels:{
simple:`Cars on a motorway cannot go faster than the speed limit however hard the drivers press the pedal. Electrons in silicon are like that too. When the electric field along a short channel is strong, carriers collide with the crystal lattice so often that their speed tops out at roughly 100 kilometres per second (10 million centimetres per second).

Once this happens, boosting the gate voltage adds current only in proportion, not with the square. Modern transistor design therefore focuses less on raw mobility and more on how fast carriers are injected at the source and how much parasitic resistance sits in the way.`,
grad:`### The saturation effect
Drift velocity follows
$$v = \\frac{\\mu E}{1+E/E_c},\\qquad E_c=\\frac{2v_{sat}}{\\mu}$$
with $v_{sat}\\approx 1\\times10^7$ cm/s for electrons in Si at 300 K (holes ~0.8–0.9x10⁷). Critical field $E_c\\approx$ 4–5 V/µm for electrons; with $L_g$ ~15 nm and $V_{DD}\\sim0.7$ V the average field is ~ 40 V/µm, far above $E_c$.

### Drive current
Long-channel square law $I_D\\propto(V_{GS}-V_T)^2$ becomes (Sakurai–Newton alpha-power law)
$$I_{D,sat}\\approx W\\,C_{ox}\\,v_{sat}\\,(V_{GS}-V_T)\\quad(\\alpha\\to1)$$
Fitted $\\alpha$ ~1.1–1.3 in modern nodes. Typical: **~1.0–1.3 mA/µm** in FinFET for $V_{dd}=0.75$ V; GAA reports ~1.5+ mA/µm normalised to footprint.

### Implications
- **Gate delay** $\\tau\\approx C V/I\\to L_g/v$: scales with channel length but not with mobility.
- **Mobility enhancement** ([[mobility-strain]]) helps less than hoped; instead raise the injection velocity at the virtual source.
- **Parasitic resistance** ($R_{sd}$, [[contact-silicides]]) steals drive: $I_{eff}\\approx I_0/(1+I_0R_{sd}/V_{DD})$. At <1 kΩ·µm total, it already costs >30% of $I_{on}$.
- **Self-heating:** high $J$ and thin channels increase local temperature, lowering mobility and degrading reliability ([[bti]], [[hci]]).

### Ballistic transport
At $L_g$ below the mean free path (~10–20 nm for Si at inversion), carriers see few scatterings. Modern devices are 40–60% of the ballistic limit; the limit depends on source injection velocity $v_{inj}\\approx 1.0$–$1.5\\times10^7$ cm/s (can exceed bulk $v_{sat}$ via velocity overshoot) and the density-of-states bottleneck in 1D/2D channels.

See [[dennard-scaling]] for how this changed voltage scaling.

### Practical consequence for design
Because current saturates in the high-field region near the drain end, designers focus on the *source-side* injection region and on series resistance. That is why contact engineering ([[contact-silicides]]), epitaxial raised source/drain, and spacer scaling deliver as much performance per node as intrinsic channel improvements. It is also why gate-all-around devices, with more width per footprint, are valued more for current density than for any mobility gain.`,
deep:`### Ballistic / quasi-ballistic model (Lundstrom)
Current at the top of the source-channel barrier:
$$I_{D} = W\\,Q_{inv}(x_0)\\,v_{inj}\\,\\frac{1-r_{sat}}{1+r_{sat}}$$
with the saturation back-scattering coefficient $r_{sat}=\\frac{\\ell}{\\ell+\\lambda_0}$, $\\ell$ the critical length over which the potential drops by $kT/q$ near the source, $\\lambda_0$ the mean free path for back-scattering. As $L_g$ drops, $r$ falls only when $\\ell$ shrinks, which requires better electrostatics.

$v_{inj}$ for non-degenerate carriers: $v_T=\\sqrt{2kT/\\pi m^*}$; for degenerate inversion layers $v_{inj}$ increases with $Q_{inv}$ (Fermi velocity). Typical measured ballistic ratio $B=I_D/I_{ballistic}\\approx0.5$–$0.7$.

### Density-of-states bottleneck
$Q_{inv}=C_{inv}(V_{GS}-V_T)$ where $C_{inv}^{-1}=C_{ox}^{-1}+C_{q}^{-1}$ and the quantum capacitance $C_q=q^2 g_{2D}$ with $g_{2D}=m_d/\\pi\\hbar^2$ per valley for 2D; in ultra-thin 1D-like sheets $C_q$ reduces to a lower value, so $C_{inv}$ is less than $C_{ox}$ and the inversion thickness adds ~0.3-0.5 nm to the EOT. Scaling EOT further gives diminishing returns ([[eot-scaling]]).

### Velocity overshoot and heating
Non-stationary transport allows $v>v_{sat}$ over $\\sim$ energy-relaxation lengths ~10–30 nm, giving 10–30% overshoot in devices <30 nm. Self-heating in SOI/GAA with confined phonons (boundary scattering reduces thermal conductivity of 5-nm Si to ~10–30 W/m·K from 150 bulk) raises channel temperature by 10s of K under worst-case switching.

### Frontier
- **2D materials** (MoS₂, WS₂) have $v_{sat}\\sim$ 3–5x10⁶ cm/s and lower; their appeal is $L_g$ scaling, not speed.
- **III-V and Ge channels** for $v_{inj}$ ~2–3x10⁷ cm/s but at the cost of higher leakage via small $E_g$ and low DOS ($C_q$ penalty).
- **Open problem:** extracting true $v_{inj}$ and $r$ on sub-20 nm devices where series resistance and self-heating confound the analysis.

### Quantum capacitance and inversion charge
At sub-6-nm sheet thickness, the 2D density of states limits how much charge the gate can induce: $Q_{inv}=C_{inv}(V_{GS}-V_T)$ with $C_{inv}<C_{ox}$. Because current is $Q_{inv}v_{inj}$ at the virtual source, thinner sheets raise $V_T$ and change $v_{inj}$ via confinement-induced mass changes, while improving electrostatics. The optimum sheet thickness (~5–6 nm for silicon) is thus set by a three-way trade-off among $S$, $v_{inj}$ and variability.`}
});

N({id:'variability-pelgrom',parent:'mosfet',ord:15,title:'Variability: RDF, LER and Pelgrom scaling',short:'No two nanometre-scale transistors are identical; random mismatch scales as 1/sqrt(area) and now dictates SRAM voltage.',tags:'variability Pelgrom random dopant fluctuation line edge roughness work function granularity mismatch Vmin SRAM',
levels:{
simple:`At today's sizes a transistor channel contains only a few thousand silicon atoms across its width. Tiny random differences, such as a few dopant atoms too many, a slightly wavy edge, or a grain of metal pointing the wrong way, make each transistor behave a little differently from its neighbour.

This matters most for memory cells and analog circuits that need two transistors to match. The rule of thumb, named after Marcel Pelgrom, is that mismatch shrinks only as the square root of the transistor's area. Smaller transistors are therefore always noisier, and designers have to add voltage margin to cope, which costs power.`,
grad:`### Sources
| Source | Mechanism | Status |
|---|---|---|
| Random dopant fluctuation (RDF) | number/position of dopants in the depletion region | Dominant in planar bulk; removed by undoped-channel FinFET/GAA |
| Line-edge roughness (LER/LWR) | resist/etch roughness changes fin/gate dimensions | Significant (EUV stochastics, [[stochastics]]) |
| Metal-gate work-function granularity (WFG) | grains with different orientation have different $\\Phi_M$ | Dominant in HKMG FinFET ([[work-function-metals]]) |
| Fin/sheet thickness variation | quantum confinement shifts $V_T$ | Significant in GAA |
| Oxide/interface traps | discrete charges | Key at low $V_{dd}$; [[bti]] |
| Contact/S-D variation | $R_{sd}$ spread | Increasing |

### Pelgrom's law
$$\\sigma(\\Delta V_T)=\\frac{A_{VT}}{\\sqrt{W L}}$$
with $A_{VT}$ in mV·µm. Typical: planar 28 nm HKMG ~1.5–2; FinFET ~1.0–1.5; GAA ~ 0.8–1.2 (est.). A rule of thumb from the planar era: $A_{VT}\\approx 1$ mV·µm per nm of $t_{ox}$.

### Why it controls products
- **SRAM $V_{min}$:** a 6T cell with min-size devices ($WL\\sim$ 0.001-0.003 µm²) has $\\sigma_{VT}\\sim$ 20–40 mV; chips with $10^9$ bits need $6\\sigma$ margin, so $V_{min}$ is ~0.55–0.7 V. This is why logic runs at 0.6 V but SRAM needs assist circuits.
- **Parametric yield and binning** ([[ymodel]]).
- **Analog** circuits use larger devices precisely for matching.

### Mitigation
- Undoped channels, EUV with LER control, metal-gate with thin, small-grain WFMs (TiN, amorphous-like), ALD-deposited films.
- Design: sizing, assist circuits, adaptive voltage scaling, ECC for memory.
- Process monitoring with in-line test structures ([[metrology]]).

### Scale of the problem
A leading-edge SoC contains >10¹⁰ transistors, so rare 5–6σ events occur on every die; yield therefore depends on margin and redundancy, not only on the mean device.`,
deep:`### RDF scaling
In a bulk device with depletion depth $W_{dep}$ and doping $N_A$, the number of dopants is $\\bar N=N_AWLW_{dep}$, with Poisson $\\sigma_N=\\sqrt{\\bar N}$. The resulting threshold-voltage spread (Stolk, Taur):
$$\\sigma_{V_T}\\approx\\frac{q\\,t_{ox}}{\\varepsilon_{ox}}\\sqrt{\\frac{N_A W_{dep}}{3WL}}$$
which has the Pelgrom $1/\\sqrt{WL}$ form with $A_{VT}\\propto t_{ox}N_A^{1/2}W_{dep}^{1/2}$. In an undoped FinFET, $N_A\\to0$ and the term vanishes, yielding order-of-magnitude lower $\\sigma_{V_T}$ at the same area.

### Work-function granularity
A metal gate has grains of size $d_g$ (~3–10 nm, TiN) with two or more orientation-dependent work functions differing by $\\Delta\\Phi\\approx$ 0.1–0.2 eV and probability $p$. The gate area $A$ contains $A/d_g^2$ grains, giving
$$\\sigma_{V_T}\\approx\\Delta\\Phi\\sqrt{p(1-p)}\\,\\frac{d_g}{\\sqrt{A}}\\cdot c,$$
with a geometry-dependent factor $c<1$ because the channel screens fields from grain boundaries. Smaller grains help: a 25-nm-gate-length FinFET with 5 nm grains has $\\sigma_{V_T}\\approx$ 15–25 mV from WFG alone, comparable to RDF in planar. Amorphous metal gates and ALD TiAlC thin films aim to reduce $d_g$.

### LER
Edge roughness with amplitude $\\sigma_{LER}$ (~1.0–1.5 nm 3$\\sigma$ at EUV) and correlation length $\\xi$ introduces $L_g$ variation $\\delta L$ that maps to $V_T$ via short-channel roll-off: $\\delta V_T=(\\partial V_T/\\partial L)\\,\\delta L$, which is large exactly because $V_T$ roll-off is steep at short $L_g$ ([[short-channel-dibl]]).

### Frontier
- **Statistical compact models** (TCAD atomistic + measurement) are now standard in PDKs, as are on-chip variation (OCV/POCV) flows in signoff ([[signoff]]).
- **Cryogenic variability:** mismatch rises at low temperature for quantum-control circuits.
- **Open problem:** nanosheet variability from sheet-thickness and width variation ($\\sigma_t$ of ~0.3 nm maps to $\\sigma_{V_T}$ of ~10 mV) and WFM fill non-uniformity in 10-nm-spaced stacks ([[multi-vt-nanosheet]]).

### Design consequences
Statistical timing (POCV/SOCV) replaces flat derates with per-cell sigma tables, trimming pessimism by a few percent of cycle time. SRAM yield analysis uses importance sampling to reach 6–7σ failure rates efficiently, and read/write-assist circuits (negative bit-line, wordline underdrive) recover $V_{min}$. Large AI accelerators with ~10¹¹ transistors must also screen rare tails with redundancy and in-field repair, so variability is as much a system-architecture issue as a process one.`}
});

N({id:'bti',parent:'mosfet',ord:16,title:'Bias temperature instability (BTI)',short:'Under sustained gate bias, threshold voltage creeps by tens of mV over years; the main aging limit on supply voltage.',tags:'BTI NBTI PBTI reliability aging threshold shift reaction diffusion trap',
levels:{
simple:`If you leave a transistor switched on for a long time while hot, its threshold voltage slowly drifts, like a spring that stays slightly bent after being held. The cause is charge getting trapped in, or defects forming at, the thin insulating layer under the gate. A chip that passes at birth can therefore become slower over several years.

Designers handle this by building in margin (a slightly higher voltage or lower clock speed at the start), and the chip's allowed lifetime voltage is set by how much drift can be tolerated. Aging gets worse for thinner gate insulators and higher voltages.`,
grad:`### Two flavours
- **NBTI** (negative BTI): p-FET with negative gate bias; classic Si/SiO₂ problem. Mechanism: holes tunnel into the interface and break Si–H bonds, creating interface traps $N_{it}$ and positive oxide charge.
- **PBTI** (positive BTI): n-FET with positive gate bias; became important with HfO₂: electrons trapped in pre-existing bulk traps of the high-k layer ([[eot-scaling]]).

### Observables
$\\Delta V_T\\propto t^{n}\\exp(\\gamma E_{ox})\\exp(-E_a/kT)$ with power-law exponent $n\\approx0.1$–$0.25$, field acceleration and Arrhenius $E_a$ ~0.1–0.2 eV. Acceptable end-of-life shift ~30–50 mV at 10 years, 105-125 °C.

### Recovery
When bias is removed, part of $\\Delta V_T$ relaxes within microseconds to seconds, so measurement delay (the "measure-stress-measure" delay) strongly affects extracted lifetime. Fast on-the-fly and ultrafast pulsed techniques are used.

### What matters at advanced nodes
- Lower $V_{dd}$ reduces $E_{ox}$ but thin EOT ([[eot-scaling]]) keeps field high.
- FinFET sidewall (110) orientation and the nanosheet corners have different $N_{it}$ densities and field crowding at corners.
- Nitrogen incorporation (plasma nitridation, TiN/TaN) worsens NBTI; fluorine, deuterium annealing helps.
- Self-heating in GAA accelerates BTI.
- Circuit impact: SRAM read margin, ring-oscillator frequency decay ~1–5% over 10 years, aging-aware timing in [[signoff]].

### Mitigation
Material optimisation of the interfacial layer and high-k, deuterium anneals, guardbands, adaptive voltage and frequency scaling, in-field monitors (replica paths).

### Typical circuit-level numbers
A 10-year, 105 °C stress at nominal voltage commonly yields $\\Delta V_T\\sim$ 20–40 mV for FinFET logic transistors (est.), translating to roughly 2–4% slower ring oscillators. Designers compensate with timing guardbands (a few percent) or adaptive voltage margins, which is why AI chips running at high duty cycle and elevated voltage are more exposed than phone SoCs that idle much of the time. Burn-in screening and stress-aware PDK aging models are standard in qualification flows.`,
deep:`### Reaction-diffusion (R-D) model
Interface trap generation by Si–H dissociation:
$$\\frac{dN_{it}}{dt}=k_F(N_0-N_{it})-k_R N_H N_{it},\\qquad \\frac{\\partial N_H}{\\partial t}=D_H\\frac{\\partial^2 N_H}{\\partial x^2}$$
In the diffusion-limited regime the solution $N_{it}\\propto (D_Ht)^{1/6}$ for $H_2$ diffusion, giving $n\\approx1/6$; $n=1/4$ for atomic H. The R-D model predicts slow recovery but fails to explain the fast, logarithmic recovery and the weak $T$ dependence.

### Two-stage / four-state defect model (Grasser)
Holes are captured by oxide defects in a multi-state process: an initial thermally-activated hole capture followed by a structural relaxation to a metastable state, with non-radiative multiphonon (NMP) transitions rates $k_{12}\\propto\\exp[-(E_R+\\Delta E)^2/(4E_R kT)]$ (Marcus form). The distribution of time constants across traps spanning decades produces the log-time behaviour and the broad recovery spectrum. Individual defects appear as discrete steps in nanoscale devices (random telegraph noise, RTN), connecting BTI to [[variability-pelgrom]].

### High-k specifics
In HfO₂ the electron traps (oxygen vacancies, $V_O$) at $\\sim$1.0-1.5 eV below the conduction band are pre-existing; PBTI is therefore dominated by charge trapping, not interface-state creation, and shows greater recovery. The bandgap-offset Si/HfO₂ and interfacial layer thickness determine the tunnelling probability $T\\propto e^{-2\\kappa t_{IL}}$, so thicker IL decreases trap access but raises EOT.

### Frontier
- **Gate-all-around** and CFET: BTI in stacked devices and bottom-device heating.
- **Ferroelectric HfO₂** devices combine trapping with polarisation, producing wake-up and fatigue ([[ferroelectric-memory]]).
- **Aging-aware design:** ML-assisted lifetime prediction and in-field monitoring in data-centre chips, where 5–7 year 24/7 duty is the norm.
- **Open problem:** a predictive physical model valid across the full stress/recovery time range and across material stacks.

### Relation to other aging modes
BTI is a *DC-stress* mode and partially self-heals during off periods; HCI is *switching-activity* driven; TDDB ([[tddb]]) is a catastrophic end state of the same defect-generation processes. Product models combine them: a degraded $V_T$ lowers drive current, raising delay, while the higher supply used to compensate speed loss accelerates all three. Reliability teams therefore set the maximum voltage–time profile (e.g., boost-mode duty cycle) rather than a single static limit.`}
});

N({id:'hci',parent:'mosfet',ord:17,title:'Hot-carrier injection (HCI)',short:'Carriers accelerated by the drain field gain enough energy to damage the gate oxide interface and shift device parameters.',tags:'HCI hot carrier injection lucky electron substrate current impact ionization reliability',
levels:{
simple:`Near the drain end of a switched-on transistor, the electric field is very strong. A few electrons gather so much energy that they become "hot", meaning their energy is far above the thermal norm. Some of them smash into the interface under the gate and break chemical bonds, leaving permanent damage that slowly makes the transistor weaker.

This happens mostly when the transistor is switching quickly under high voltage. Chip designers use it to set the maximum safe supply voltage and chip lifetime. As voltages dropped below about 1 V, the problem diminished for core logic, but it persists for high-voltage I/O devices and has come back in a different form in thin-body devices that heat themselves.`,
grad:`### Mechanism
Channel carriers gain energy $qE\\lambda$ between collisions. The tail of the energy distribution exceeds ~3.1 eV (Si–SiO₂ barrier for electrons) or ~1.5–1.8 eV (interface-state creation threshold, Si–H bond). Consequences:
- Interface trap creation ($N_{it}$) → $V_T$ and $g_m$ degradation.
- Oxide charge trapping.
- Impact ionisation generating substrate current $I_{sub}$, a convenient monitor.

### Worst-case conditions
- n-MOS: $V_G\\approx V_D/2$ (peak $I_{sub}$); lifetime $\\tau\\propto I_{sub}^{-m}$, $m\\approx3$ in lucky-electron models.
- At low $V_{dd}$, a different mechanism dominates: *channel-hot-electron / energy-driven* damage where multiple-carrier interactions (electron–electron scattering) matter: lifetime depends on $V_D$ rather than field: $\\tau\\propto\\exp(a/V_D)$.
- Temperature: HCI is typically *worse at low temperature* (longer mean free path), the opposite of BTI.

### Technology trends
| Node era | HCI status |
|---|---|
| 0.25–0.13 µm | key limit; LDD introduced |
| 65–28 nm | minor for core logic ($V_{dd}\\le1$ V); I/O devices still limited |
| FinFET/GAA | revived: self-heating and mixed BTI-HCI ("hot carrier + BTI" coupling) |

### Design-level handling
- Limit $V_{ds}$ across devices (stacking in I/O, cascode).
- LDD/extension engineering, spacer design.
- Reliability simulation (e.g., BERT, Ngspice reliability models, foundry aging models) for 10-year lifetime at 125 °C and 1.1x $V_{dd}$ max.
- In AI accelerators run near $V_{max}$ continuously, so HCI plus BTI limits boost voltages.

### Where it still matters
- **High-voltage I/O and power devices** (1.8–3.3 V on thick oxide) see the classical lucky-electron regime.
- **Analog and RF** circuits run at constant bias, so duty cycle is 100%.
- **Cryogenic electronics** for quantum control, where reduced phonon scattering raises carrier energies at a given field.
Product qualification includes HCI stress at maximum $V_{ds}$, with a lifetime criterion of ~10% change in drive current or a fixed $V_T$ shift.`,
deep:`### Lucky-electron model
A carrier injects over a barrier $\\Phi_b$ if it travels without scattering across a distance $\\ell=\\Phi_b/(qE_m)$ at the peak field $E_m$ near the drain. The probability is $\\exp(-\\ell/\\lambda_r)$, with $\\lambda_r$ the energy-relaxation mean free path (~7–10 nm for electrons in Si). Therefore gate current
$$I_G\\propto I_D\\exp\\!\\Big(-\\frac{\\Phi_b}{qE_m\\lambda_r}\\Big),\\qquad I_{sub}\\propto I_D\\exp\\!\\Big(-\\frac{\\Phi_i}{qE_m\\lambda_i}\\Big)$$
where $\\Phi_i\\approx1.3$ eV is the impact-ionisation threshold. Degradation $\\Delta V_T\\propto (I_D\\,t)^{n}(I_{sub}/I_D)^{m}$, giving lifetime scaling with $I_{sub}/W$.

### Energy-driven model (Rauch–LaRosa)
For deeply scaled devices where $qV_D<\\Phi_b$ the lucky-electron picture fails; carriers reach high energy through electron-electron scattering, and defect creation rate is a function of $V_D$ via a multi-vibrational excitation of Si–H bonds: the Si–H bond dissociation proceeds via incremental vibrational excitation by many low-energy carriers (~0.3 eV each) rather than a single hot carrier. The result is a lifetime dependence on current density and on carrier-energy distribution $f(E)$:
$$\\Delta N_{it}\\propto\\int f(E)\\,\\sigma(E)\\,v\\,dE\\cdot t$$
where $\\sigma(E)$ is the reaction cross-section, which has both single-carrier and multi-carrier terms.

### Frontier
- **GAA nanosheets:** quantum confinement and spacer proximity change the energy distribution near the drain; FinFET to GAA data show similar or slightly better HCI at iso-$V_{dd}$, but thermal runaway risk is higher.
- **Cryo operation:** HCI worse at 4–77 K, relevant to quantum-computing control chips.
- **Open problem:** unified aging models that couple BTI, HCI, and self-heating across duty cycles for time-varying workloads.

### Modelling and monitoring
Compact aging models integrate $\\Delta V_T$ and $\\Delta g_m$ over a workload's switching activity: for each transistor, $\\Delta D \\propto \\int (I_{sub}(t)/W)^{m}\\,dt$ with $m\\approx 2$–3. In-field monitors (ring oscillators, critical-path replicas) feed adaptive voltage scaling so chips raise supply gradually as they age rather than carrying the worst-case margin from day one. For long-lived data-centre processors this recovers a few percent of performance over the product life.

### Note on mixed stress
In FinFET and GAA devices HCI and BTI act simultaneously during switching: the gate sees a positive bias while the drain field is high, so reliability simulators use combined stress models rather than separate budgets.`}
});

N({id:'tddb',parent:'mosfet',ord:18,title:'Time-dependent dielectric breakdown (TDDB)',short:'Defects accumulate in the gate oxide until a conductive path forms; the failure law sets maximum gate voltage.',tags:'TDDB dielectric breakdown percolation Weibull SILC gate oxide reliability E-model',
levels:{
simple:`The insulator under the gate is only a couple of nanometres thick, and it must hold off a strong electric field for ten years or more. Over time, electric stress creates tiny defects inside it. When enough of them line up to bridge the insulator from top to bottom, a leakage path forms and the transistor fails.

Because the failure is a statistical, chain-of-defects event, one part in a billion might fail in the first year while another lasts decades. Engineers test chips at higher voltage and temperature, then extrapolate to normal conditions to guarantee that the failure rate over ten years is below a very small threshold.`,
grad:`### Physics
Under field stress, traps are generated randomly in the dielectric. Breakdown occurs when a connected path of traps (percolation) spans the thickness. For thin oxides the critical trap density needed is low, so breakdown is **soft** (gradual increase in leakage) and then **hard**.

### Statistics
Time to failure follows a Weibull distribution
$$F(t)=1-\\exp\\!\\big[-(t/\\eta)^{\\beta}\\big],\\qquad \\beta\\propto t_{ox}$$
Shape factor $\\beta$ decreases for thinner oxides (~1–1.5 at 1 nm EOT), which is the problem: thinner films have *flatter* distributions, so early failures at low percentile are much earlier than the median. Area scaling: $\\eta\\propto A^{-1/\\beta}$, relevant for chip-wide gate area of 1 m²-equivalents.

### Voltage/temperature acceleration
| Model | Law | Where used |
|---|---|---|
| E-model (thermochemical) | $t_{BD}\\propto\\exp(-\\gamma E_{ox})$ | thick SiO₂, high-k at moderate field |
| 1/E-model (anode hole injection) | $t_{BD}\\propto\\exp(G/E_{ox})$ | classic thin SiO₂ at high fields |
| Power-law | $t_{BD}\\propto V^{-n}$, $n\\approx 40$–$50$ | thin oxides, ~1-2 nm; most-used by foundries |

### High-k/metal-gate
Dual-layer stack (IL SiO₂ + HfO₂): the interfacial layer often breaks first, then the high-k. Typical rated field: $E_{ox}$ ~5–6 MV/cm in the IL; 10-year, 0.01–0.1% failure at 0.75–0.85 V for logic devices, with maximum allowed $V_{dd}$ some 10–20% below the TDDB limit.

### Other dielectric breakdown
- **Intermetal (BEOL) TDDB:** Cu ions and low-k breakdown between lines. Governed by the $\\sqrt E$ model; relevant at tight pitch and with [[air-gaps]] ([[lowk]]).
- **MIM/DRAM capacitor** dielectric: see [[dram-capacitor-aspect-ratio]].

### Detection
Ramped voltage (VRDB), constant voltage stress with step increases in gate leakage (SILC: stress-induced leakage current). Screening by burn-in at 125 °C and elevated voltage.`,
deep:`### Percolation model
Consider a dielectric of thickness $t$ divided into cells of size $a^3$ (trap size ~ 0.5-0.7 nm, so $t/a$ layers). Each cell is defective with probability $p$ (areal trap density $N_{trap}\\propto$ stress). Breakdown occurs when a column of defective cells spans the oxide. The number of traps at breakdown $N_{BD}$ scales as $N_{BD}\\propto t^{\\,\\sim1.3}$ (for $t/a$ ~2–4 in ultrathin films) so *fewer* traps are needed in thinner films; combined with random generation (Poissonian), Weibull $\\beta=(t/a)\\,b$, $b\\approx 1.2$-$1.5$.

### Acceleration physics
Trap generation rate $g\\propto\\exp(\\gamma E_{ox})$ for thermochemical bond breakage with dipole moment $\\mu$: $\\gamma=\\mu/kT\\cdot$ (local field factor). For high-k, polar Hf–O bonds with dipole ~ 10 e·Å give $\\gamma$ ~ 4–6 cm/MV at 125 °C. The activation energy $E_a\\sim0.5$–$0.7$ eV (SiO₂) and ~0.3 eV (HfO₂-based). The *power-law* form $t\\propto V^{-n}$ arises when the voltage dependence flattens at low $E$: equivalent to a local $\\gamma\\propto 1/V$ and generalises across the E and 1/E regimes.

### Low-voltage extrapolation
Operating at $V_{dd}$~0.75 V vs test at ~2–2.5x, extrapolation over six orders of magnitude of time is the risk: if the exponent changes in the low-field regime (e.g., a dominant trap-assisted-tunnelling component) the lifetime might be over- or under-estimated by 10²–10⁵. Foundries mitigate by testing at multiple temperatures and by large-area devices.

### BEOL
Intermetal TDDB: $t_{BD}\\propto\\exp(-\\gamma\\sqrt{E})$; Cu diffusion into low-k under field and heat, with barrier integrity determining the leakage path; at M1 pitch ~21–23 nm, line-to-line spacing ~10 nm and field ~2–3 MV/cm ([[barrier-liner]]).

### Frontier
- Time-dependent breakdown of **ferroelectric HfO₂** capacitors and of **hybrid-bond** interfaces ([[hybrid]]) between Cu pads, where Cu migration and dielectric leakage must be controlled.
- **Self-heating-aware** TDDB for GAA.
- **Open problem:** a unified, physics-based model bridging soft breakdown, hard breakdown and extrapolation to 10-year, ppm-level reliability.

### Product-level lifetime math
For $10^{10}$ transistors each with gate area $A_i$, chip-level failure probability is $1-\\exp[-\\sum(t/\\eta_i)^{\\beta}]$. With $\\beta\\sim1.2$ and a target of <100 ppm failures at 10 years, the per-device characteristic life must exceed the chip lifetime by a very large factor (of order $(10^{10}/10^{-4})^{1/\\beta}$, i.e. many orders of magnitude) in the low-percentile tail. This area-scaling is why thin, low-β dielectrics are unforgiving and why high-voltage I/O devices use thicker oxides.`}
});

N({id:'finfet-arch',parent:'archs',ord:10,title:'FinFET',short:'A vertical silicon fin wrapped by the gate on three sides; the industry workhorse from 22 nm (2011) to 3 nm.',tags:'FinFET tri-gate fin pitch fin quantization Intel 22nm TSMC 16nm',
levels:{
simple:`In a FinFET the channel is a thin vertical blade of silicon, like a fin on a shark. The gate drapes over the top and both sides of the blade, so it controls the channel from three directions instead of just one. That tighter grip stops current leaking when the transistor is off, which lets the gate be shorter.

Intel shipped the first FinFET chips in 2011 at the 22 nm node, and TSMC and Samsung followed around 2014 to 2015. Almost every high-end chip made between 2012 and 2024 used them. Their weakness is that you can only have a whole number of fins, so you cannot fine-tune a transistor's strength.`,
grad:`### Structure
- Fin: width $W_{fin}$ ~5–8 nm, height $H_{fin}$ ~40–55 nm, pitch ~25–30 nm at N5/N3; formed by SADP/SAQP or EUV.
- Gate wraps three sides; effective width per fin $W_{eff}=2H_{fin}+W_{fin}$.
- Shallow-trench isolation oxide recessed to expose fins; punch-through stopper (PTS) doping below the fin in bulk-Si versions.
- Epitaxial raised S/D with SiGe:B (p) / Si:P (n) merged or unmerged.

### Why it won over planar
- Better electrostatics: $S$ 65–70 mV/dec vs 90–100 for planar 28 nm ([[subthreshold-swing]]).
- Lower $\\sigma_{V_T}$: undoped channel removes RDF ([[variability-pelgrom]]).
- More current per footprint because fin height is vertical.

### Limits that ended it
1. **Fin quantisation:** width comes in multiples of $2H+W$; fine-grained sizing impossible; designs use 1–3 fins, so efficiency/density can't be tuned.
2. **Electrostatics at $L_g$<16 nm:** fin width cannot go below ~5 nm because of LER and mobility; $N_g\\approx3$ is not enough.
3. **Fin aspect ratio** (>8:1) bends/collapses in wet processes, and tall fins increase $C_{gs}$.
4. **Pitch:** fin pitch ~ 25 nm limited by EUV single patterning and epi merging.
5. **Parasitics:** $C_{par}$ and $R_{sd}$ in the narrowing CPP window.

### Variants
- **Intel Tri-gate (22 nm, 2011)**, **14 nm** with tall fins and taller aspect.
- **TSMC N16/N7/N5/N3**, Samsung 14/10/7/5 LPE; **Samsung** using FinFET until 4 nm.
- **N3 FinFlex** (TSMC): mix 3-2, 2-2, 2-1 fin cells (2-1 means 2 fins on n, 1 fin on p) to regain tunability.
- **SOI FinFET** (IBM) and GaN/III-V variants are minor.

Successor: [[gaa-nanosheet-arch]].

### Where FinFET remains competitive
FinFET still wins on maturity, cost and design-ecosystem depth, so N3-class FinFET variants continue to ship in volume alongside the first GAA nodes.`,
deep:`### Electrostatics
Using the tri-gate natural length, $\\lambda\\approx\\sqrt{\\varepsilon_{Si}W_{fin}t_{ox}/(N_g\\varepsilon_{ox})}$ with $N_g$ between 2 and 3 for a fin with top/bottom field contributions. For $\\lambda\\approx 2$ nm and $L_g\\gtrsim6\\lambda=12$ nm one gets $W_{fin}\\lesssim 6$ nm at EOT 0.8 nm ([[short-channel-dibl]]). The fin-top contribution depends on $W_{fin}/H_{fin}$; for $H\\gg W$ it behaves like a double-gate.

### Width and drive
$$I_{on}= n_{fin}\\,(2H_{fin}+W_{fin})\\,J_{on}$$
Drive per fin is quantised, so tuning needs multiple fins; each additional fin consumes ~ fin pitch $\\times$ (n+p transistors) area. For a 2-fin n, 2-fin p cell vs 1-1, area penalty ~ 1.2-1.3x but speed +20-25%.

### Mobility orientation
Fin sidewalls are (110) planes: hole mobility high on (110) but electron mobility lower (~0.6x of (100)), so n-FinFET and p-FinFET have different optimum geometries ([[mobility-strain]]). Strain from epitaxial S/D is transferred axially; contributes to the improvement in $I_{on}$.

### Parasitics
Gate-to-contact capacitance $C_{gc}$ and gate-to-epi $C_{gs,ov}$ are 50–60% of total gate capacitance in 7 nm FinFETs, far above the intrinsic $C_{gg}$. Thus *pitch scaling increasingly raises parasitic share*, and energy per switch improvement relies on lowering this (low-k spacers, COAG, air spacer).

### Frontier
FinFET persists for cost-sensitive nodes (TSMC N3 family, Samsung SF4, Intel 3) through 2026+. Research stretches FinFET with Ge-rich channels, 2-layer fins (stacked fin) and thinner EOT; but all new leading-edge logic flows have moved to GAA nanosheet ([[gaa-nanosheet-arch]]).

### Process-integration highlights
Fin formation by SADP/SAQP sets a fin pitch of ~25–30 nm; a cut mask removes unneeded fins; STI fill and recess define fin height; dummy gates and spacers follow the replacement-metal-gate flow. Self-aligned double diffusion break (SDB) and contact-over-active-gate (COAG) were added at 10–7 nm to reduce cell width. Gate-last HKMG on three-dimensional fin surfaces required ALD conformality over high-aspect-ratio gaps, a key early challenge ([[hkmg]], [[ald]]).

### Fin shape and corners
Real fins are tapered (wider at the base, ~1–3° sidewall angle), and tip/corner rounding changes local field and $V_T$ around the perimeter, which is why fin profile control by etch and anneal is a primary yield lever.`}
});

N({id:'gaa-nanosheet-arch',parent:'archs',ord:11,title:'Gate-all-around nanosheet transistors',short:'Stacked horizontal silicon ribbons fully wrapped by the gate: the 2-3 nm-class architecture from Samsung, TSMC and Intel.',tags:'GAA nanosheet RibbonFET MBCFET nanowire stack Samsung SF3 TSMC N2 Intel 18A',
levels:{
simple:`A gate-all-around transistor replaces the single fin with several thin, flat ribbons of silicon stacked like floors, with the gate material wrapping completely around each ribbon. Surrounding the channel on all four sides gives the best possible control, so the transistor leaks less and can be made shorter.

Another advantage is that the ribbons can be made wider or narrower in a single design, so engineers can tune a transistor's strength smoothly, which a fixed number of fins did not allow. Samsung shipped the first GAA chips in 2022; TSMC and Intel followed with volume production of their GAA nodes (N2 and 18A) around late 2025.`,
grad:`### Structure
- 3 (TSMC N2, Samsung) or 3–4 (Intel RibbonFET, est.) stacked Si sheets, each ~5–6 nm thick, 10–12 nm vertical spacing, width $W_{NS}$ ~15–45+ nm (adjustable by layout).
- Gate dielectric and WFM wrap each sheet ([[hkmg]]), gate metal fills between sheets.
- Source/drain epi grows from the sheet ends; inner spacers isolate the gate from S/D ([[inner-spacer-release]]).
- Effective width per sheet: $W_{eff}=2(W_{NS}+T_{NS})$.

### Advantages over FinFET
| Property | Benefit |
|---|---|
| $N_g\\approx4$ | lower $\\lambda$, DIBL ~25–40 mV/V, $S$ ~65 mV/dec ([[short-channel-dibl]]) |
| Sheet width tunable | continuous drive/leakage knob, area-optimised cells; Samsung and Intel emphasise this; TSMC N2 "NanoFlex" mixes cell heights |
| Footprint stacking | more $W_{eff}$ per area; ~+15% speed or −25–30% power vs N3E claims (TSMC N2) |
| Lower $V_{min}$ | better SRAM at low $V_{dd}$ |

### Challenges
- Superlattice epitaxy of Si/SiGe with thickness control at the ±0.2 nm level ([[epi]]).
- Selective SiGe release etch (>100:1 vs Si) and inner-spacer formation.
- Multi-$V_T$ with 10-nm-spaced sheets ([[multi-vt-nanosheet]]).
- Bottom-sheet parasitic channel (sub-fin leakage), requiring isolation (bottom dielectric isolation).
- S/D epi strain and contact resistance ([[contact-silicides]]).
- Self-heating and the BTI/HCI coupling.

### Timeline (as of 2026)
- Samsung SF3 (3GAE) 2022; SF3 → SF2 (2025), SF2P/SF2Z (BSPDN) later.
- TSMC N2: volume production started in the second half of 2025 (est.), N2P and A16 (with backside power, [[tsmc-a16-spr]]) following.
- Intel 18A (RibbonFET + [[powervia]]): production in Arizona from late 2025, first products (Panther Lake) launched around early 2026.

Next steps: [[forksheet]], [[cfet]].`,
deep:`### Drive-current model
$$I_{on}= N_{sheet}\\,2(W_{NS}+T_{NS})\\,Q_{inv}\\,v_{inj}\\,\\frac{1-r}{1+r}$$
For a stack of 3 sheets with $W=30$ nm and $T=5$ nm the effective width ~210 nm in a footprint of ~30 nm x 45 nm — about 1.6x that of a 2-fin FinFET at the same footprint (est.). Corner regions have enhanced field and non-uniform $Q_{inv}$, so the cross-section is better described by a rounded rectangle.

### Electrostatics
For a rectangular wire with gate on all faces the natural length (Colinge approximation) $\\lambda\\approx\\sqrt{\\dfrac{\\varepsilon_{Si}}{4\\varepsilon_{ox}}\\,t_{Si}\\,t_{ox}}$ is a factor $\\sqrt2$ smaller than double-gate, but real devices see $N_g<4$ because adjacent-sheet coupling and the bottom-sheet leakage path reduce the effective control. At $t_{Si}$=5 nm, $t_{ox}$(EOT)=0.9 nm, $\\lambda\\approx 1.5$ nm.

### Capacitance trade-off
Sheets stacked at 10–12 nm spacing have inter-sheet gate-metal volume ~5 nm after dielectric and WFM films, which limits WFM thickness. Parasitic $C_{gg}$ includes the inner-spacer capacitance $C_{is}$, with a spacer of $k\\approx$ 5–7 and thickness 4–6 nm. A trade-off between $C_{is}$ and S/D access resistance (since inner-spacer length lengthens the extension) sets energy-delay.

### Width vs thickness variation
Sheet thickness $t$ affects $V_T$ via confinement ($\\partial V_T/\\partial t\\approx 20$–30 mV/nm near 5 nm, est.). Control to $\\sigma_t<0.3$ nm requires epitaxial growth precision and atomic-layer etch trimming ([[ale]]).

### Frontier
- 4-sheet stacks and wider sheets with improved drive at fixed footprint, plus backside power and backside contacts.
- Channel-material substitution: Ge-rich sheets for p ([[mobility-strain]]), 2D channel materials beyond ~2030.
- Open problem: $<$12 nm gate length with adequate $R_{sd}$ and manageable parasitic capacitance, and thermal management for stacked-sheet self-heating.

### Direction of travel
Roadmaps (Intel, TSMC, Samsung, imec) show nanosheets lasting roughly three to four nodes, with sheet count, width and spacing co-optimised and backside power added. The sheet-height budget (about 10 nm per layer pair) is largely fixed by the metal-stack thickness needed in the gate; adding a fourth sheet raises stack height, etch aspect ratio and parasitic capacitance. Further area gains therefore shift to cell architecture, via forksheet or CFET ([[forksheet]], [[cfet]]).`},
policy:{who:`Leading-edge GAA logic is made by three firms: TSMC (N2 family, volume from late 2025), Samsung Foundry (SF3/SF2, first GAA shipment 2022) and Intel Foundry (18A, 2025-26). TSMC holds the large majority of leading-edge foundry revenue (est. >60% of total foundry revenue overall; far higher at the leading edge). Epitaxial superlattice, selective SiGe etch and ALD tools come from Applied Materials, Lam Research, Tokyo Electron and ASM International.`,choke:`Selective isotropic SiGe-vs-Si etch, superlattice epitaxy and sub-nm ALD uniformity are tool-and-know-how chokepoints, not single-material ones. EUV lithography ([[euv]]) remains the shared bottleneck.`,china:`SMIC and Huawei produce 7 nm-class (N+2) and, per teardown reports, an N+3 variant marketed as 5 nm-class but, per TechInsights, much less dense than TSMC or Samsung 5 nm, all with DUV multipatterning and still FinFET-class. No GAA nanosheet logic is in volume production in China as of 2026 (est.); the missing pieces are EUV access and advanced epitaxy/etch equipment.`,controls:`US EAR rules since October 2022 (updated Oct 2023, Dec 2024) restrict tools and technology for logic at or below 16/14 nm non-planar (FinFET/GAA) transistor architectures for China-headquartered fabs, including license requirements for advanced SME under ECCN 3B001/3B090 and the foreign direct product rules. Nanosheet-specific epitaxy and etch tools fall under these.`}
});

N({id:'forksheet',parent:'archs',ord:12,title:'Forksheet transistors',short:'Nanosheets with a dielectric wall between n and p devices, letting them sit closer together and shrinking the cell.',tags:'forksheet imec dielectric wall n-p spacing nanosheet',
levels:{
simple:`In an ordinary chip, the n-type and p-type transistors in a logic gate sit side by side and have to be kept well apart so their gates do not interfere. A forksheet builds a thin insulating wall in the gap first, then puts a nanosheet on each side of the wall. The gate wraps around three sides of each sheet, like a fork with two prongs separated by the wall.

Because the wall allows the n and p devices to sit much closer, the logic cell gets shorter, which means more transistors per area. The idea came from the research institute imec in 2017 and was a candidate step between today's nanosheets and stacked transistors, but as of 2026 no company has announced a forksheet product.`,
grad:`### Structure
- A **dielectric wall** (SiN/SiO₂ composite, ~8–15 nm wide) is patterned before the superlattice and gate; n and p sheet stacks are formed on either side.
- Gate is shared across the wall (single gate patterning) or split; each sheet is wrapped on three sides (the wall side is not gated).
- N-to-P spacing falls from ~25–30 nm (standard GAA) to ~10–15 nm, with the wall absorbing the process-variability margin.

### Benefits (imec simulation/experiments, 2019–2024)
| Metric | vs nanosheet |
|---|---|
| Cell height | 5T → 4.3T or so, ~10–20% area |
| Speed at iso-power | ~10% (reduced parasitic C, wider sheets in same pitch) |
| SRAM bit cell | ~20% area gain |

### Challenges
- Wall formation and self-aligned gate patterning at tight pitch (litho/etch overlay).
- Three-sided gate on each sheet gives slightly worse electrostatics than full GAA.
- Superlattice epitaxy on one side of the wall and etching of the wall without damage to sheets.
- Multi-$V_T$ dipole engineering on narrow sides ([[multi-vt-nanosheet]]).

### Status (as of 2026)
Forksheet remained a research option at imec (A10/A7 logic nodes); neither TSMC, Samsung nor Intel disclosed a forksheet product. Industry attention has shifted to [[cfet]] as the next structural step, with forksheet viewed as a risk-reduction intermediate. Intel and imec have shown fabricated forksheet test chips at VLSI/IEDM.

### Comparison with the alternatives
Relative to standard nanosheets, a forksheet trades electrostatic purity (three-sided gate) for density. Relative to a CFET, it needs no vertical stacking, no sequential or dual-sided process and fewer exotic steps, so its development risk is lower but its ultimate area benefit is smaller. That middle position explains why it attracted early attention from imec's roadmap (A14/A10 era) yet struggled to win a foundry commitment once CFET prototypes appeared.`,
deep:`### Why the wall helps
In GAA the n-p separation $S_{np}$ is set by the need to prevent work-function-metal and gate-fill cross-contamination and to allow patterning (lithographic tip-to-tip and overlay margins) when two different WFMs must be separated: $S_{np}\\approx 2\\,\\text{(overlay)}+\\text{(WFM thickness)}+\\text{(margins)}$. A pre-defined dielectric wall removes the lithographic dependence: n and p sheets are *self-aligned* to the wall, so the n-p distance is set by the wall width (~10 nm) not by litho margins.

### Cell height model
Cell height $= n_{T}\\,\\mathrm{MP}$ with devices of width $W$ stacked per row. Two rows (n,p) plus separation: $H_{cell}\\approx 2W_{dev}+S_{np}+\\text{rails}$. Reducing $S_{np}$ by ~15 nm at $\\mathrm{MP}\\approx 21$ nm lowers cell height by ~0.7 tracks, i.e., from 5T to ~4.3T (est.).

### Electrostatic penalty
A three-sided-gate sheet with the wall-side adjacent to a dielectric of permittivity $\\varepsilon_w$ rather than gate metal reduces control: effective $N_g\\approx 3.5$ rather than 4, with the natural length increasing by ~7%. Wide sheets (>30 nm) reduce this penalty, and the wall's high-k option (k~7–9) improves fringe coupling.

### Frontier
- Forksheet with backside power (BSPDN), where the wall supports buried power rails.
- Integration with [[cfet]] concepts: some CFET flows resemble a vertical forksheet.
- Open problems: wall-edge defectivity, gate fill voiding at ~10 nm between wall and sheet, and economic benefit relative to the extra process module.

### Why industry interest cooled
Studies at imec found the forksheet benefit largest when n-p spacing is the dominant cell-height component; as backside power removes rails and routing becomes limiting, the fraction of cell height attributable to n-p spacing shrinks. Combined with the added wall module, asymmetric three-sided gating and uncertain SRAM benefit, the cost-benefit analysis tilted toward moving directly from nanosheet to CFET for the next area step (this is an interpretation of public roadmap trends, not a vendor statement).`}
});

N({id:'cfet',parent:'archs',ord:13,title:'Complementary FET (CFET)',short:'Stacking n-type and p-type nanosheet transistors vertically, to roughly halve logic cell area; still pre-production in 2026.',tags:'CFET complementary FET stacked n over p monolithic sequential imec 3D transistor',
levels:{
simple:`Every logic gate needs a pair of opposite-type transistors, n and p, which today sit side by side. A complementary FET (CFET) stacks one on top of the other, like a bunk bed, so each pair takes up about half the floor area.

Making this is hard. The upper transistor must be built over the lower one without damaging it, and wires have to reach both levels. Research groups at imec, TSMC, Intel and Samsung have shown working stacked devices in the lab since 2020 or so, and industry roadmaps place CFET in production in the early 2030s, as the likely successor to nanosheets.`,
grad:`### Two integration routes
| Route | How | Pros / cons |
|---|---|---|
| **Monolithic** | grow Si/SiGe superlattice with 6+ layers; pattern n and p sheets from one stack; gate separated by a dielectric mid-layer | self-aligned, one stack; but dual WFM, dual S/D epi and contacts at different heights, tall aspect ratios |
| **Sequential** | build bottom device, bond a second wafer (or layer transfer), build top device at low temperature | independent optimisation of materials; top must be processed <~500 °C, so poor dopant activation, higher $R_{sd}$ |

### Benefits
- Cell footprint reduction ~1.5–2x (single cell 4T at the same pitches); reduces M0 pitch demands (design-limited by routing, not litho).
- Equal or better $I_{on}$ per area; shorter local interconnect.
- Pairs naturally with [[bspdn|backside power]]: bottom devices contact the backside, top contact the frontside.

### Challenges
- Selective epi for n and p S/D in a vertical stack; "middle dielectric isolation".
- Vertical routing between stack levels; a contact must land on the lower S/D through a narrow gap.
- Gate patterning with two different WFMs at different heights.
- Thermal: top device acts as heat insulator; self-heating worse.
- Process complexity: >20% more masks est.; yield and cost.

### Status (as of 2026)
- IEDM 2024: TSMC showed a CFET with 48 nm gate pitch and 60+ nm stack, with functional inverters; Intel presented a stacked 3D devices with backside contacts; imec shows monolithic CFET at ~ 48 nm CPP.
- Imec's 2022-2025 roadmaps put CFET at about the A7/A5 logic node, ~2032+ (est.).
- Samsung has CFET in its long-range roadmap (post-2030).

Related: [[forksheet]], [[gaa-nanosheet-arch]].`,
deep:`### Cell-area model
For a CMOS inverter with the n and p devices side by side, cell height is $H=2W_{dev}+S_{np}+2\\,\\text{rail}$. In a CFET, the footprint contains both devices: the cell height becomes $H'= W_{dev}+\\text{rails}+\\text{routing}$, bounded by the poly-pitch and the need to wire gates and S/D between levels, giving ~0.55–0.65 of the original (not 0.5), est.

### Electrical issues
The lower device's S/D and contacts sit beneath the upper's; a **buried or backside contact** gives the lower stack access. The mid-dielectric thickness $t_{mid}$ (~10–20 nm) tradeoff: thicker reduces coupling capacitance $C_{n-p}$ but increases aspect ratio.

Parasitic capacitance between top and bottom gate: for shared gates $C_{gg,top-bot}$ is small relative; but S/D-to-gate overlaps across levels add $\\sim$ 10% $C$.

### Thermal
Heat from the bottom device must escape through the substrate or through the top device and BEOL. Thin dielectrics ($\\kappa\\sim$1–2 W/m·K) and confined 5-nm sheets have low thermal conductivity, so a stacked device sees higher peak temperature than a single GAA layer at equal power; published self-heating simulations report increases of order tens of kelvin (est.). BSPDN wafer thinning compounds this ([[powervia]]).

### Frontier
- **Sequential 3D with low-temperature Si or poly channel**; hybrid bonding with Cu-Cu or oxide (sub-100 nm alignment) as in [[hybrid]].
- **Alternative channels** (Ge for p-top) with Si for n.
- **Layout and EDA:** CFET requires new standard-cell libraries and routing; DTCO ([[dtco]]) is required to show any net gain after wire-limited bounds.
- **Open problem:** reducing the cost per transistor; monolithic CFET adds > 2x in epitaxy and etch aspect ratio (up to ~ 10+ layers), where yield is uncertain.

### Cost and layout view
A CFET inverter pair uses one footprint for two transistors, but real cells need gate-to-gate and source/drain cross-couples (e.g., NAND2) routed vertically, adding "vertical via" and contact complexity. Published design studies of CFET libraries report block-level area savings well below the 50% device-level figure once routing is considered. Added mask count, epitaxy cycles, and aspect ratio mean cost per wafer rises substantially (est.), so the benefit must be paid for by density.`}
});

N({id:'work-function-metals',parent:'hkmg',ord:10,title:'Work-function metals (TiN, TiAl, TaN)',short:'Ultra-thin metal films, each only a few angstroms to nanometres thick, set the transistor threshold voltage through their work function.',tags:'work function metal TiN TiAlC TaN ALD gate metal Vt tuning effective work function',
levels:{
simple:`In today's transistors the gate is not polysilicon but a stack of metals. The first few nanometres, called the work-function metal, are chosen because their ability to hold on to electrons (the work function) shifts the voltage at which the transistor turns on. One type of metal film sets n-type transistors to switch on at a low voltage; a different film sets p-type transistors.

These films are laid down one atomic layer at a time and are only about 1 to 3 nanometres thick. Changing the thickness or composition by a tiny amount shifts the threshold by tens of millivolts, which is how foundries make low-, standard- and high-threshold versions of the same transistor.`,
grad:`### Role
Effective work function (EWF) of the gate sets $V_{FB}$ and thus $V_T$ ([[vt-equation]]). Band-edge targets for undoped-channel devices: **n-FET ~4.1–4.3 eV** (near Si conduction band), **p-FET ~5.0–5.2 eV** (valence band). Midgap Si is ~4.6 eV.

### Materials
| Material | EWF (eV, on HfO₂) | Use |
|---|---|---|
| TiN | 4.5–4.9 (thickness, N/Ti ratio, oxidation tunable) | p-FET WFM; barrier; midgap |
| TaN | ~4.2–4.5 | p/n tuning, cap |
| TiAl, TiAlC (via TEAl, TMA ALD) | 4.1–4.4 | n-FET; also oxygen scavenger |
| TiSiN, TiAlN | tunable | variants |
| Mo, W-based (research) | 4.6–5.1 | |
Capping layers like La₂O₃ (n) or Al₂O₃ (p) create interface dipoles that shift EWF by ±100–300 mV without changing metal thickness.

### Deposition
ALD (TiCl₄/NH₃ for TiN; TiCl₄/TEAl for TiAlC) at 350–450 °C with thickness uniformity <3% across 300 mm and across 3D structures ([[ald]]). Conformal in 10 nm gaps between sheets, where overall metal budget is ~2–4 nm per film. Gate fill with W or Co (low-resistance).

### Challenges
- **Fermi-level pinning** at HfO₂/metal (oxygen vacancy dipoles) reduces EWF tunability.
- **Thickness** budget in nanosheets ([[multi-vt-nanosheet]]) forces thinner films, and then EWF depends on film thickness (non-bulk).
- **Metal-gate granularity** ([[variability-pelgrom]]).
- **Oxygen/Al diffusion** through the stack into the interfacial layer changes EOT ([[eot-scaling]]).
- **Gate-last etch/fill** reliability in narrow geometries.

### Practical process notes
A typical n-FET stack, from the dielectric outward: HfO₂ (~1.5 nm), a TiN cap (~1 nm) that protects the oxide during annealing, a TiAlC n-WFM (~2 nm), and a thin TiN glue layer before the fill metal. For p-FETs the TiAlC is removed (selective etch) or replaced by thicker TiN. Every selective removal in a 10 nm gap risks damaging the dielectric below it, so the number of metal patterning steps per flavour is a major cost and yield driver.`,
deep:`### Physics of EWF
EWF differs from vacuum work function $\\Phi_M$ due to the interface dipole $\\delta$:
$$\\Phi_{eff}=\\Phi_M+\\delta,\\qquad \\delta= S\\,(\\Phi_{CNL}-\\Phi_M)\\ \\text{(Schottky-barrier slope } S\\text{ <1 for pinning)}.$$
For SiO₂ gates $S\\approx0.9$; for HfO₂ $S\\approx 0.6$–$0.7$, meaning a 1 eV change in metal $\\Phi_M$ moves EWF by 0.6–0.7 eV. Dipoles come from charge transfer at the oxide–metal interface (oxygen-vacancy and Hf–metal bonding states) and from the HfO₂/SiO₂ interface (the oxygen-density mismatch dipole, ~0.2–0.4 eV, which moves oxygen from SiO₂ to HfO₂).

### Dipole engineering
Lanthanum diffuses to the HfO₂/IL interface during anneal and creates a dipole by forming La–O–Si bonds with higher oxygen density in the silicate; Al diffuses similarly with opposite polarity. Typical magnitudes: La₂O₃ 5–10 Å yields a $-100$ to $-250$ mV shift for n-FET; Al₂O₃ yields +100 to +200 mV for p-FET. Dipole thickness scaling gives continuous $V_T$ steps with a few ångström width: crucial in stacks where metal thickness is capped.

### TiAlC chemistry
The ALD of Ti–Al–C from TiCl₄ + TEAl: carbide and Al content tune EWF down to ~4.2 eV by reducing the oxygen content in the metal film. The film's role as an oxygen scavenger can also *thin the interfacial layer* (remote IL scavenging), lowering EOT by ~0.1–0.2 nm, but in excess increases oxygen vacancy density and BTI ([[bti]]).

### Frontier
- **Thickness-limited WFM:** films down to 1 nm with continuous coverage; Mo-based and Ru-based gate fills to reduce $R_g$ (gate resistance with 10 nm-gaps).
- **Fluorine-free W** (WCl₅, WCl₆ ALD) to avoid F diffusion into the oxide.
- **Dipole-first multi-$V_T$** replaced metal-thickness approach at N2-class nodes.
- **Open problem:** less than 20 mV total variation across $>$ 5 $V_T$ flavours in 10 nm-spaced stacks.

### Reliability links
Work-function metals influence BTI, TDDB and variability beyond $V_T$: aluminium and carbon from TiAlC can diffuse to the interface and create dipoles or traps; TiN N-content affects oxygen diffusion into the stack; film stress and crystallinity affect grain-driven $V_T$ spread. Qualification therefore treats the WFM chemistry as part of the dielectric reliability system, and any change of precursor or anneal requires re-qualification of the full gate stack.`}
});

N({id:'eot-scaling',parent:'hkmg',ord:11,title:'Equivalent oxide thickness (EOT)',short:'The thickness of SiO2 that would give the same gate capacitance; high-k gets it to about 0.7-1 nm at 1.5-2 nm physical thickness.',tags:'EOT equivalent oxide thickness high-k HfO2 interfacial layer gate leakage tinv quantum',
levels:{
simple:`A transistor gate acts like one plate of a capacitor, with the silicon channel as the other plate. A thinner insulator between them means a stronger grip on the channel. The trouble is that when the insulator gets to about a nanometre, electrons start tunnelling straight through it.

The fix is to use a material with a higher dielectric constant (hafnium oxide). It can be physically thicker, which blocks the tunnelling, yet still behaves electrically as if it were only about a nanometre of silicon dioxide. That electrical equivalent is called the equivalent oxide thickness, or EOT.`,
grad:`### Definition
$$\\mathrm{EOT}=t_{hk}\\,\\frac{\\varepsilon_{SiO_2}}{\\varepsilon_{hk}}+t_{IL}=t_{hk}\\frac{3.9}{\\kappa}+t_{IL}$$
HfO₂: $\\kappa\\approx 18$–$25$ (amorphous ~20; crystalline tetragonal up to ~35–40 with dopants). A 1.5 nm HfO₂ film (κ≈20) is 0.29 nm EOT; with a 0.4–0.5 nm SiO₂ interfacial layer (IL), total EOT ≈ 0.7–0.8 nm.

### Why high-k replaced SiO₂
Direct-tunnelling current rises roughly 10x for every 0.2–0.3 nm of oxide thinning; at 1.2 nm SiO₂ gate leakage reached >100 A/cm². HfO₂ at same EOT cuts it by 10²–10⁴ ([[hkmg]]). Intel 45 nm (2007), then everyone by 32/28 nm.

### Inversion thickness
Electrical thickness in inversion, $T_{inv}$, adds *poly depletion* (gone with metal gates) and *quantum-mechanical* centroid shift (~0.3–0.4 nm). Today's $T_{inv}\\approx1.0$–$1.3$ nm (EOT ~0.7–0.9 nm).

### Scaling floor
- **IL thickness** is the limit: ~0.4 nm minimum for good mobility and interface quality. Techniques: oxygen scavenging by TiAl/Ti/La, remote scavenging, chemical oxide with nitrogen, "IL-less" stacks.
- **High-k thickness:** HfO₂ crystallises <~2 nm and its leakage paths follow grain boundaries; Zr or Si doping stabilise phases.
- **Mobility** falls with remote phonon and Coulomb scattering from soft optical phonons in HfO₂.
- **Reliability:** thinner IL changes [[bti]] and [[tddb]] margins.
- **Nanosheets:** only ~2–3 nm room for IL + high-k + WFM in 10 nm gaps ([[multi-vt-nanosheet]]).

### Beyond HfO₂
La-doped HfO₂, HfZrO₄, higher-κ (SrTiO₃, TiO₂) have worse leakage or band offsets; ferroelectric/negative-capacitance concepts exploit the same material class ([[ferroelectric-memory]]).

### Typical numbers by era
| Era | Gate dielectric | EOT |
|---|---|---|
| 90 nm | SiON | ~1.2 nm |
| 45 nm (Intel, 2007) | HfO₂ + SiO₂ IL | ~1.0 nm |
| 14–7 nm FinFET | HfO₂ + IL | ~0.8–0.9 nm |
| 3 nm / GAA | HfO₂ + IL, scavenged | ~0.7–0.8 nm (est.) |
EOT has scaled by only ~25% in 15 years, compared with a ~4x shrink in gate length: geometry, not dielectric thickness, now carries electrostatic scaling.`,
deep:`### Tunnelling and band offsets
Direct-tunnelling probability (WKB) through a barrier of height $\\Phi_B$ and thickness $t$:
$$T\\sim\\exp\\!\\Big(-\\frac{2t}{\\hbar}\\sqrt{2m^*\\Phi_B}\\Big).$$
For SiO₂ ($\\Phi_B\\approx3.1$ eV, $m^*\\approx0.5m_0$): amplitude decay length ~0.1 nm, giving roughly 10x per 0.2–0.3 nm. HfO₂ has a smaller conduction-band offset ($\\sim$1.5 eV on Si) and lower $m^*$ (~0.1–0.2 $m_0$), so per-nm attenuation is weaker; the net gain from thicker film at the same EOT ($t_{hk}=\\kappa/3.9\\times t_{eq}$, a factor ~5 thicker) outweighs it, leading to a 10²–10⁴ drop in $J_G$.

### Capacitance stack
$$\\frac{1}{C_{inv}}=\\frac{1}{C_{IL}}+\\frac{1}{C_{hk}}+\\frac{1}{C_{q}}+\\frac{1}{C_{dep,gate}}$$
In the low-EOT regime the 'tail' terms ($C_q$, centroid) are comparable to the oxide terms. Scaling $T_{inv}$ from 1.2 to 0.9 nm needs **both** IL elimination and metal-gate scavenging.

### Remote scavenging
Placing a reactive metal (Ti, TiAl, Hf-rich) over HfO₂ removes oxygen from the IL by diffusion through HfO₂: $\\mathrm{SiO_2 + \\text{scavenger}\\to Si + \\text{oxide}}$. EOT reduction demonstrated down to ~0.5 nm (research) at the cost of increased gate leakage and loss of mobility from IL thinning to <3 Å.

### Frontier
- **Doped HfO₂ with $\\kappa$ >30** (Si/Al/Y-doped tetragonal phases) at cost of ferroelectric/anti-ferroelectric instability.
- **Ferroelectric HZO** gate stacks as negative-capacitance boosters ([[subthreshold-swing]]).
- **Open question:** whether EOT scaling continues at all after ~0.7 nm; most roadmaps (IRDS) hold EOT roughly flat after 2025, shifting gains to geometry (GAA) instead.

### A back-of-envelope check
For a gate dielectric of $t_{hk}=1.6$ nm HfO₂ with $\\kappa=20$ plus 0.5 nm SiO₂: EOT $=1.6\\times3.9/20+0.5=0.81$ nm. Removing the IL entirely would give 0.31 nm, which is why IL scavenging is so tempting; but the IL also provides the low interface-state density that sets mobility and BTI, so a floor around 0.3–0.4 nm of IL (EOT ~0.65 nm) is currently regarded as the practical limit.

### Relevance to nanosheets
In nanosheet stacks the dielectric thickness is not only a capacitance parameter; it also consumes the vertical gap shared with WFM and fill, tying EOT scaling directly to $V_T$ tuning and gate resistance.`}
});

N({id:'multi-vt-nanosheet',parent:'hkmg',ord:12,title:'Multi-threshold flavours in nanosheets',short:'Stacked sheets leave ~10 nm gaps, too little room for thick work-function metals; dipoles now set different thresholds.',tags:'multi-Vt dipole La2O3 nanosheet threshold flavors uLVT HVT work function gap fill',
levels:{
simple:`Chips use several versions of the same transistor: fast-but-leaky for critical paths, slow-and-frugal for everything else. In older designs, foundries made these by laying down a thicker or thinner metal film in the gate.

In a nanosheet stack, though, the gaps between sheets are only about 10 nanometres, and every film (insulator, work-function metal, fill) has to fit inside that gap. There is no room for variable-thickness metal. So engineers instead add atom-thin layers of elements such as lanthanum or aluminium next to the insulator, which create tiny electric dipoles that shift the threshold by the required amount.`,
grad:`### The problem
Gap between vertically adjacent sheets $G\\approx$ 10–12 nm. Film budget: IL (0.4–0.6 nm) + HfO₂ (1.2–1.6 nm) on each of the two faces + WFM (each face) + fill. After 2x2 nm dielectric and 2x2 nm metal, there is only ~2 nm for WFM thickness variation — insufficient for >3 flavours with metal thickness alone, and pinch-off prevents gate fill (high $R_g$, voids).

### Solutions
| Method | Shift range | Notes |
|---|---|---|
| WFM thickness (TiN/TiAlC) | ±100 mV | limited by gap |
| **Dipole**: La₂O₃ (n-shift) / Al₂O₃ (p-shift) / Mg, Y variants | ±100–300 mV | few Å, drive-in anneal ([[work-function-metals]]) |
| **Gate-length / sheet-width** | minor | design-based |
| **Doped channel / halo** | unavailable (variability) | |
| **Selective Ti/TiN removal** (etch-back in gaps) | tunes WFM | needs isotropic etch in 10 nm gaps |
| **Sheet spacing increase** | increases area | |

### What foundries do
- 4–6 $V_T$ flavours (uLVT … HVT) spaced ~40–80 mV, in both n and p; with dipole/WFM combos; a known need for SRAM, logic and I/O.
- Intel RibbonFET and TSMC N2 describe multi-Vt via dipole engineering ("NanoFlex" refers to cell-height flexibility rather than $V_T$).
- Samsung mixes WFM thickness with dipole films.

### Integration challenges
1. Patterning selective dipole layers: lithography + etch to open some devices while masking others, each requiring selective strip inside 10 nm gaps without residue.
2. Dipole diffusion across the IL/HfO₂ and into neighbours (lateral spread, device-to-device).
3. Control of $T_{inv}$: dipoles add oxygen vacancies → worse [[bti]]; extra thermal budget.
4. Cost: each flavour adds 1–2 mask layers.
5. Variability: dipole dose control across ~10⁹ devices ([[variability-pelgrom]]).`,
deep:`### Dipole physics
A La₂O₃ cap on HfO₂, after a 900–1000 °C spike anneal, drives La into the HfO₂/SiO₂ interface. La³⁺ substitutes at Hf⁴⁺ sites, creating negatively charged oxygen-deficient dipoles. The model (Kita–Toriumi, oxygen-density) says the dipole $\\delta$ arises from different areal oxygen densities $\\Delta n_O$ across the boundary:
$$\\Delta V_{dip}=\\frac{q\\,\\Delta n_O\\,d_{O}}{\\varepsilon_0\\varepsilon_{int}}$$
where $d_O$ is the displacement of oxygen ions. Al₂O₃ capping increases oxygen density on the Al side, giving the opposite dipole.

### Metal volume budget
Total thickness needed per face for $N$ flavours with WFM steps $\\Delta t_{WFM}$ giving $\\Delta V_T=(d\\Phi/dt)\\,\\Delta t$ with slope ~ 100–150 mV/nm for TiN near 1–3 nm (est.): for a ±150 mV window the variation $\\Delta t\\approx$ 2 nm per face, i.e., 4 nm of the 10 nm gap, leaving <3 nm for the high-k and fill: infeasible, hence dipoles.

### Dipole-induced reliability costs
Dipole films add fixed charge and trap density; typical results show higher PBTI/NBTI sensitivity and slight mobility degradation (3–5%) for the highest shifts; IL regrowth can add 0.05–0.1 nm EOT.

### Frontier
- **Single-gate-stack multi-Vt** via *ferroelectric polarisation* or *dopant implant into the dielectric* (plasma/gas-cluster doping).
- **Area-selective ALD** (inhibitors) to place dipole layers only where needed without litho.
- **Gate-fill with Ru/Mo** to reduce $R_g$ since only ~1–2 nm remains for conduction.
- **Open problem:** uniform deposition of ~5 Å films on 4–6 stacked surfaces including bottom sheets, with <0.5 Å variation.

### Why this matters economically
A modern SoC library typically ships four to six $V_T$ flavours per polarity; each flavour allows leakage–speed trades across blocks. Losing flavours at the process level forces designers into a coarser choice, costing a few percent of power or frequency. That makes multi-$V_T$ capability a direct competitive metric for foundries at the nanosheet transition, and it explains public emphasis on dipole and sheet-width tuning options.`}
});

N({id:'contact-silicides',parent:'mol',ord:10,title:'Contacts, silicides and contact resistivity',short:'Metal-semiconductor contacts to source/drain now contribute as much resistance as the channel itself.',tags:'contact silicide TiSi NiSi Schottky barrier contact resistivity source drain Ru Co W trench contact',
levels:{
simple:`Between the metal wire above and the silicon source or drain below, the current has to cross a metal-semiconductor boundary, which behaves like a small speed bump. As transistors shrank, the contact area dropped to only a few hundred square nanometres, so even a tiny resistance per unit area becomes a large total resistance.

Engineers react the silicon with a metal such as titanium to form a conductive compound, a silicide, and dope the silicon extremely heavily right under it. This thins the barrier so that electrons can tunnel through. Today, contact resistance is one of the largest single contributors to slowing down a transistor.`,
grad:`### Resistance stack
Total external resistance per device: $R_{ext}=R_{ctc}+R_{sd,epi}+R_{ext,ovl}+R_{spreading}$; at 3-nm-class nodes $R_{sd}\\gtrsim$ 40–50% of channel resistance ([[velocity-saturation]]).

Contact resistance $R_c=\\rho_c/A_c$. With $A_c$ ~ 15 nm x 40 nm, a target of $R_c<$ 150 Ω per contact demands $\\rho_c\\lesssim 1\\times10^{-9}\\ \\Omega\\,\\mathrm{cm^2}$.

### Silicide evolution
| Era | Silicide | Notes |
|---|---|---|
| ≥ 0.25 µm | TiSi₂ → CoSi₂ | salicide |
| 90–14 nm | NiSi, Ni(Pt)Si | low T, low Si consumption |
| 10 nm → present | **TiSi (Ti/TiN)** on Si:P/SiGe:B S/D | Applied Materials PVD/CVD "Ti-Si" contact modules; Pt-free |
| Contact plug | W (CVD), Co (Intel 10 nm), **Ru** | Lam, AMAT, TEL |

### Physics levers
1. **Schottky barrier height (SBH):** Ti on p-SiGe has low SBH ($\\sim$0.4–0.5 eV hole barrier for Si but much lower on high-Ge% SiGe), so pFET contacts improved with Ge content (>50%), while nFET Si:P suffers from Fermi-level pinning.
2. **Active doping:** Si:P >3x10²¹ cm⁻³ achieved via in-situ epi + millisecond/laser anneal (nanosecond melt).
3. **Wrap-around contact (WAC):** contact on top *and* sidewalls of the S/D epi increases area.
4. **Interfacial dipole/Insertion layers** (Ti, Zn, Sn, Mg in research).

### Integration challenges
- Void-free fill in aspect ratios >10:1 in ~12–16 nm trenches; liner/barrier consumes cross-section ([[barrier-liner]]).
- Contact over active gate (COAG) to reduce cell width.
- Backside contacts (BSPDN) require a *new* contact on the S/D bottom ([[powervia]]).
- Thermal limit: <~500 °C after silicide to avoid agglomeration.

### Related
[[mol]] is the module in which these are built.`,
deep:`### Tunnelling contact model
For a metal–heavily doped-semiconductor junction, the specific contact resistivity in the field-emission regime:
$$\\rho_c\\propto\\exp\\!\\Big(\\frac{2\\sqrt{\\varepsilon_s m^*}}{\\hbar}\\,\\frac{\\Phi_B}{\\sqrt{N_D}}\\Big)$$
with barrier height $\\Phi_B$, permittivity $\\varepsilon_s$, effective mass $m^*$ and active doping $N_D$. To reach $10^{-9}\\ \\Omega\\,\\mathrm{cm^2}$ with $\\Phi_B\\approx 0.5$ eV one needs $N_D>10^{21}$ cm⁻³, near the solid solubility limit of P in Si (~3x10²⁰ cm⁻³ equilibrium; metastable activation to ~10²¹ by laser melt). Reducing $\\Phi_B$ to ~0.2 eV relaxes the doping requirement by a factor ~6 in exponent.

### Fermi-level pinning
n-Si contacts have a pinned SBH at ~0.5–0.6 eV regardless of metal work function, from metal-induced gap states. Insertion of ultrathin dielectric or the use of Ti/Si-heavy interfaces (de-pinning) reduces it; in research, semimetal contacts (Sb, Bi) on 2D channels reach near-zero SBH.

### Transmission-line and current crowding
Contact resistance for a finite-length contact: $R_c=\\frac{\\sqrt{\\rho_c R_{sh}}}{W}\\coth(L_c/L_T)$ with transfer length $L_T=\\sqrt{\\rho_c/R_{sh}}$. For $\\rho_c=10^{-9}$ and epi sheet resistance 100 Ω/sq, $L_T\\approx$ 30 nm, comparable to $L_c$, so the contact is *current crowded*, making effective area less than geometric.

### Frontier
- **Ru and Mo contact metals** for lower resistivity in narrow vias.
- **Selective deposition** (bottom-up W/Ru fill) to eliminate liner volume.
- **2D-channel contacts:** $\\rho_c$ for MoS₂ ~10⁻⁷–10⁻⁸ Ω·cm² is the main barrier to adoption.
- **Open problem:** sub-$10^{-9}$ $\\Omega$·cm² for both n and p in a gate-all-around wrap-around geometry with thermal budget <500 °C, which is also a challenge for CFET top devices ([[cfet]]).

### Contact scaling in numbers
At a ~45 nm CPP the source/drain contact is ~15 nm x ~40 nm; a 1×10⁻⁹ Ω·cm² contact gives ~170 Ω per contact, and with epi and spreading resistance added the external resistance is a significant fraction of the channel resistance at 0.7 V. Each factor of 2 in $\\rho_c$ gains a few percent of drive current (est.), which is why the contact module receives so much R&D.`}
});

N({id:'inner-spacer-release',parent:'gaaflow',ord:10,title:'Sheet release and inner spacers',short:'Selectively removing SiGe between silicon sheets and plugging the ends with dielectric: the critical new modules of nanosheet flow.',tags:'inner spacer SiGe release selective etch nanosheet dry etch cavity ALD',
levels:{
simple:`A nanosheet transistor starts as a tall stack of alternating silicon and silicon-germanium layers, like a club sandwich. To make the sheets float, the germanium-containing layers are etched away, leaving gaps for the gate to fill.

Before that happens, though, the ends of the silicon-germanium layers are nibbled back a few nanometres, and the little dents are filled with insulating material, the inner spacers. Without them the gate metal would touch the source and drain and short out. Making these dents uniform across all layers, billions of times, is among the hardest etching jobs in the whole flow.`,
grad:`### Sequence (see [[gaaflow]])
1. Si/SiGe superlattice epitaxy: SiGe ~25–30% Ge between Si channel layers ([[epi]]).
2. Fin patterning, STI, dummy gate, outer spacer.
3. **S/D recess** exposes stack sides.
4. **Lateral SiGe recess ("cavity etch"):** selectively removes ~5–8 nm of each SiGe layer under the dummy gate edge. Selectivity SiGe:Si >30–100:1; options: vapour-phase HCl/gas-phase etch, remote-plasma NF₃/ CF₄, wet (H₂O₂/ NH₄OH), or ALE-type cyclic oxidation + removal ([[ale]]).
5. **Inner spacer fill:** conformal ALD (SiN, SiCO, SiOCN, k~5–7), then isotropic etch-back to clear sheet ends but keep cavities filled.
6. Source/drain epi grows from exposed Si sheet tips.
7. Dummy gate removal, then **SiGe release** (selectivity >100:1, ideally ∞) leaves suspended Si sheets ready for HKMG ([[hkmg]]).

### Why tough
- **Profile uniformity** across the 3–4 SiGe layers (top vs bottom), and across the wafer; recess depth control within ±0.5 nm.
- **Spacer** thickness and shape ("concave/convex") set $C_{gs}$ and S/D access resistance ([[contact-silicides]]).
- **Si sheet loss and surface roughness** during release degrade mobility ([[mobility-strain]]).
- **Strain relaxation** after release.
- **Ge diffusion** during thermal steps blurs interfaces.

### Equipment
Selective isotropic etch: Applied Materials (Selectra), Lam (Argus/ Akara-class), TEL; ALD: ASM, TEL, Applied. Cycle metrology: CD-SEM, TEM sampling, scatterometry ([[metrology]]).

### Yield and control considerations
- Inner-spacer fill must be void-free in a cavity only 5–8 nm deep and 10 nm tall; incomplete fill leaves gate-to-source/drain leakage paths.
- A recess that differs by 1 nm between the top and bottom SiGe layers changes the effective gate length of each sheet, creating threshold-voltage spread within a single device ([[variability-pelgrom]]).
- Release etch must leave sheet thickness uniform to a few tenths of a nanometre, since quantum confinement makes threshold voltage sensitive to thickness ([[vt-equation]]).
Inline control relies on TEM sampling, optical CD with machine learning, and electrical test structures.`,
deep:`### Selectivity chemistry
Si₁₋ₓGeₓ oxidises faster than Si. In wet or radical chemistry, rate $r\\propto \\exp(-E_a/kT)$ with lower $E_a$ for Ge–Ge/Si–Ge bond breakage; selectivity improves exponentially with $x$ (Ge) at fixed temperature:
$$S=\\frac{r_{SiGe}}{r_{Si}}\\approx\\exp\\!\\Big[\\frac{\\Delta E_a(x)}{kT}\\Big].$$
Higher Ge% (35–40%) raises selectivity but increases the epitaxial strain energy/critical thickness limit, causing dislocations in superlattices (critical thickness for 30% SiGe ~ 10+ nm, with multiple 5–6 nm Si layers still stable). Vapour-phase HCl etches SiGe selectively by forming volatile GeCl₄; high selectivity (>100) at 500–600 °C reported.

### Cycle-based approach
Atomic-layer-etch style: (i) low-damage oxidation (plasma O₂/O₃) of SiGe, converting a self-limited ~1 nm to GeO/SiO₂; (ii) selective removal of the oxide (HF vapour, or thermal). Self-limiting oxidation yields sub-Å control: etch/cycle ~0.5 nm.

### Spacer capacitance model
Inner spacer of thickness $t_{is}$, permittivity $k_{is}$, gate-sheet overlap length: 
$$C_{is}\\approx \\varepsilon_0 k_{is}\\frac{2(W+T)\\,N_{sheet}\\,\\times G}{t_{is}}$$
(G ≈ gap height) so reducing $k_{is}$ (SiOCN k~5 → porous or air-gap ~ 3) cuts $C_{gs}$ ~20-30%; but fill and etch integrity degrade. 

### Frontier
- **Air-gap inner spacer** and low-k inner spacers (k<4).
- **Dry plasma-free (ClF₃ / F₂ gas) etch** for damage-free release; high-aspect-ratio profile and sticking.
- **Dry selective epitaxy** with in-situ etch.
- **Open problems:** zero-defect release across 4+ layers in CFET stacks with 6–8 layers, and metrology of buried cavities.

### Cost drivers
The nanosheet flow adds roughly a dozen or more process steps relative to FinFET (epitaxial superlattice, inner spacer, release, extra WFM steps). Selective etches are performed in single-wafer chambers with long cycle times, adding to cost per wafer pass. Throughput and defect control for these steps are significant factors in the higher wafer prices reported for 2 nm-class nodes compared with 3 nm.

### Metrology
Cross-section TEM, 3D-AFM, and X-ray scatterometry are used to verify cavity depth and spacer shape; machine-learning models connect optical CD to hidden profile parameters.`}
});

N({id:'resistivity-size-effect',parent:'rc',ord:10,title:'Resistivity size effect in nanoscale wires',short:'Copper wires narrower than its 39 nm electron mean free path get 3-5x more resistive than bulk.',tags:'resistivity size effect copper wire width electron mean free path grain boundary surface scattering RC delay',
levels:{
simple:`Copper is a superb conductor in large wires because electrons can travel on average about 39 nanometres before bumping into something. But the finest wires on a chip are now narrower than that distance. Electrons keep scattering off the wire's walls and off the boundaries between tiny copper crystals, so the wire's resistance rises far above the textbook value.

At a width of 10 to 15 nanometres, copper's effective resistivity is several times higher than bulk. On top of that, the wire needs a barrier lining that is no use for carrying current. The result is that the thinnest wires have become the slowest part of the chip, which pushes the industry toward other metals such as ruthenium and molybdenum.`,
grad:`### What happens
Bulk Cu resistivity $\\rho_0=1.68$ µΩ·cm at 20 °C with electron mean free path $\\lambda\\approx 39$ nm at room temperature. For line width $w\\lesssim\\lambda$, extra scattering raises resistivity:
- **Surface (sidewall/top/bottom) scattering** — Fuchs–Sondheimer.
- **Grain-boundary scattering** — Mayadas–Shatzkes; grains ~ line width.
- **Barrier/liner** reduces the conductive cross-section: TaN/Ta ≈ 2–4 nm per side.
- **Interface roughness** and impurities.

See [[fs-ms-scattering]] for the models.

### Numbers
| Line width | Cu effective $\\rho$ (µΩ·cm, with barrier excluded) | Notes |
|---|---|---|
| >100 nm | ~1.8–2.0 | near bulk |
| 40 nm | ~2.5–3 | |
| 20 nm | ~4–6 | |
| 10 nm | ~8–12 | measured, imec/IBM |

### RC consequence
Line resistance $R'=\\rho_{eff}/(w\\,h)$ rises faster than $1/w^2$. With capacitance roughly constant per length, RC delay of local wires grows ~ $\\propto L^2$ and *worsens each node* ([[rc]]). In modern designs the lower metal levels (M0–M3) dominate critical-path delay.

### Figure of merit: $\\rho\\lambda$
The product $\\rho_0\\lambda$ is nearly material-independent for a free-electron-like metal, and **lower $\\rho_0\\lambda$** metals outperform Cu below a crossover width: Ru, Co, Rh, Ir, Mo, W (bulk resistivity higher but $\\lambda$ shorter: Ru ~6–7 nm, Mo ~11 nm, Co ~8 nm, W ~19 nm). Hence [[ruthenium-interconnect]] and [[molybdenum-interconnect]], plus barrierless integration.

### Mitigation
- Grain growth by anneal; thinner barrier (ALD TaN <2 nm), Co/Ru liner.
- Subtractive etched metal; selective deposition.
- Larger aspect ratio (taller lines) to restore cross-section; limited by capacitance and low-k mechanical strength.`,
deep:`### Size effect scaling
Surface scattering (Fuchs–Sondheimer, with specularity $p$; the rectangular-wire form is a geometric sum over the four faces) adds, to first order,
$$\\frac{\\rho}{\\rho_0}\\approx 1+\\frac{3}{8}\\,\\frac{\\lambda}{w}\\Big(1-p\\Big)\\Big(1+\\frac{w}{h}\\Big)\\quad(\\text{valid for }w\\gtrsim\\lambda\\text{, qualitative below})$$
and the grain-boundary contribution (MS) with grain size $D\\approx w$ is, for small $\\alpha$,
$$\\frac{\\rho}{\\rho_0}\\approx 1+\\frac{3}{2}\\,\\frac{\\lambda}{D}\\,\\frac{R}{1-R}.$$
(See [[fs-ms-scattering]] for exact forms.) The linearised form fails once $\\alpha\\gtrsim1$: for Cu with $R\\approx0.4$, $D$ = 15 nm, $\\alpha\\approx1.7$ and the exact MS expression gives $\\rho/\\rho_0\\approx3.3$, in line with measured 3–4x enhancements once surface scattering is added.

### Total line resistance with barrier
$$R'=\\frac{\\rho_{eff}(w-2t_b,\\,h-t_b)}{(w-2t_b)(h-t_b)}$$
For $w$=20 nm, $t_b$=2.5 nm (TaN/Ta liner), the conducting width is 15 nm, a 44% loss of area. This alone costs more than the intrinsic size effect, which is why barrier thinning matters as much as the metal choice.

### Alternatives and crossover
Condition for metal X to beat Cu at width $w$ (barrier-less assumed vs Cu with $t_b$): $\\rho_X(w)<\\rho_{Cu}(w)\\,\\frac{A_X}{A_{Cu}}$. Calculation shows crossover for Ru near $w\\approx$ 10–14 nm when Cu has barrier ≥1.5 nm; for Mo, near 10–12 nm with thin liner.

### Frontier
- **Topological semimetals** (NbP, CoSi) and **intercalated graphene** with predicted weak size effects—lab stage only.
- **Alloys** (Cu-Mn, Cu-Al) that reduce grain boundary reflection coefficient.
- **Temperature dependence:** $\\rho\\lambda$ stays larger at 100 °C operating temperature; size effects partially attenuate as phonon scattering increases at high $T$.
- **Open problem:** quantifying $p$ and $R$ for real surfaces after CMP, and electromigration/ reliability in barrierless metals ([[blacks-equation]]).

### Impact on chip-level design
Low-level wires, with sub-100 µm lengths, are largely RC-limited rather than gate-limited at advanced nodes; buffer insertion and layer promotion (using thick upper-metal for critical nets) are standard. Clock distribution and power grids use wide, tall upper metals to avoid the size effect. Backside power moves long, high-current routing to thick metals unaffected by the size effect, which complements front-side use of Ru or Mo at the tightest levels.`}
});

N({id:'fs-ms-scattering',parent:'resistivity-size-effect',ord:0,title:'Fuchs-Sondheimer and Mayadas-Shatzkes models',short:'The two classic models for how surface and grain-boundary scattering raise a thin metal wire resistivity.',tags:'Fuchs-Sondheimer Mayadas-Shatzkes surface scattering specularity grain boundary reflection coefficient Matthiessen',
levels:{
simple:`Two classic physics models explain why thin wires resist current more than thick ones. The first, from Fuchs and Sondheimer in the late 1930s, says electrons bounce off the surface of the wire, and rough walls make them lose their forward momentum. The second, from Mayadas and Shatzkes in 1970, says electrons also reflect partly off the boundaries between tiny crystal grains inside the wire.

Each model has one adjustable number: how mirror-like the surface is (p) and how reflective the grain boundaries are (R). Fitting those to measurements of real wires lets engineers predict how resistance will climb as widths shrink, and test other metals against copper.`,
grad:`### Fuchs–Sondheimer (FS, 1938/1952)
Boltzmann transport with boundary condition: a fraction $p$ of electrons reflect specularly (momentum along the wire preserved), $1-p$ diffusely. For a film of thickness $d$, thin-film limit and thick-film limit:
$$\\frac{\\rho_{film}}{\\rho_0}\\approx 1+\\frac{3}{8}\\frac{\\lambda}{d}(1-p)\\quad (d\\gg\\lambda)$$
and for $d\\ll\\lambda$ (Sondheimer): $\\sigma/\\sigma_0\\approx\\frac{3}{4}\\frac{d}{\\lambda}\\frac{1+2p}{1+p}\\big[\\ln(\\lambda/d)+0.42\\big]$, i.e. resistivity rises faster than $1/d$.
For a rectangular wire, Chambers' and Soffer's extensions (and Chambers' for 4 surfaces) apply, giving the Rossnagel-Kuan approximation.

### Mayadas–Shatzkes (MS, 1970)
Add planar grain boundaries separated by mean grain diameter $D$, with reflection coefficient $R$. Define $\\alpha=\\dfrac{\\lambda}{D}\\dfrac{R}{1-R}$:
$$\\frac{\\rho_{MS}}{\\rho_0}=\\Big[1-\\tfrac{3}{2}\\alpha+3\\alpha^2-3\\alpha^3\\ln(1+1/\\alpha)\\Big]^{-1}\\approx 1+\\tfrac{3}{2}\\alpha\\ (\\alpha\\ll1)$$

### Combined (Matthiessen-like) practical model
$$\\rho\\approx\\rho_0\\Big[1+\\frac{3}{8}\\frac{\\lambda(1-p)}{w}\\,(1+\\tfrac{w}{h})+\\frac{3}{2}\\,\\frac{\\lambda}{D}\\frac{R}{1-R}\\Big]$$
Both effects are comparable at $w$ ~ 20 nm for Cu.

### Typical fit parameters (Cu)
| Parameter | Value |
|---|---|
| $\\lambda$ (300 K) | 39 nm |
| $p$ | 0–0.5 (diffuse at barrier interfaces) |
| $R$ | 0.25–0.45 |
| $D$ | ≈ line width, ≤ 40 nm |
| Ru: $\\lambda$ ≈ 6–7 nm; Mo ≈ 11 nm; Co ≈ 8 nm | |

### Limitations
- Free-electron assumption fails for anisotropic metals (Ru hcp, Co hcp): Fermi surface averaged $\\rho\\lambda$ instead ([[ruthenium-interconnect]]).
- Doesn't capture quantum confinement for $w<$ 5 nm.
- $p$ and $R$ are fit parameters, not predictive.

### Using the models in practice
Process engineers fit measured resistivity versus line width and temperature to the combined FS+MS expression to extract $p$ and $R$. Typical results for damascene Cu: $p\\approx0$–$0.3$ (rough, barrier-lined surfaces) and $R\\approx0.3$–$0.5$. The temperature dependence helps separate the two contributions, since surface and grain-boundary terms are nearly temperature independent while phonon scattering raises $\\rho_0$. Predictions are then used to compare candidate metals and barrier schemes before committing to expensive pitch-scaling experiments.`,
deep:`### Boltzmann formulation
Distribution function $f=f_0+g(\\mathbf r,\\mathbf v)$ obeys
$$\\mathbf v\\cdot\\nabla g+\\frac{g}{\\tau}=\\frac{e\\mathbf E\\cdot\\mathbf v}{\\hbar}\\,\\frac{\\partial f_0}{\\partial k}.$$
FS solution for a thin film with $p$-boundary condition at $z=0,d$ gives conductivity as an integral over angle:
$$\\frac{\\sigma}{\\sigma_0}=1-\\frac{3}{2\\kappa}(1-p)\\int_1^\\infty\\Big(\\frac1{t^3}-\\frac1{t^5}\\Big)\\frac{1-e^{-\\kappa t}}{1-pe^{-\\kappa t}}\\,dt,\\quad\\kappa=\\frac{d}{\\lambda}.$$
Limits: $\\kappa\\gg1$: $\\rho/\\rho_0\\approx1+\\tfrac{3}{8\\kappa}(1-p)$; $\\kappa\\ll1$: the Sondheimer form with a $\\kappa\\ln(1/\\kappa)$ conductivity.

MS treat each grain boundary as a delta-function potential array $V=\\sum S\\,\\delta(x-nD)$, adding a grain-boundary scattering rate; the reflection coefficient $R$ is related to the barrier strength $S$ and is in practice a fit parameter. Physically, grain-boundary scattering acts like a relaxation time $\\tau_{GB}\\sim (D/v_F)\\,(1-R)/R$ (order of magnitude).

### Failure of the isotropic picture
First-principles work (Gall, 2016–2020) showed that $\\rho_0\\lambda$ is set by the Fermi surface rather than by scattering details: $\\rho_0\\lambda=\\dfrac{12\\pi^3\\hbar}{e^2 S_{FS}}$ with $S_{FS}$ the Fermi-surface area. Ranking metals by $\\rho_0\\lambda$ (lowest = best at small width) identified Rh, Ir, Ru, Co, Ni, Mo as candidates relative to Cu ($6.7\\times10^{-16}\\ \\Omega\\mathrm{m^2}$); with measured values for e.g. Rh, Ir, Ru the smaller $\\lambda$ outweighs bulk $\\rho_0$ for $w<10$–$15$ nm.

### Frontier
- **Ab-initio transport** (NEGF-DFT) for grain boundaries and rough surfaces (Imec, Applied).
- **Alternative metals with anisotropy**: orientation-controlled epitaxial films and textured wires.
- Open problem: reconciling FS/MS fits with measured data for barrier-clad lines where interface scattering depends on the barrier species.

### Beyond the classical models
Additional contributions include interface roughness correlation lengths, impurity scattering, and quantum size effects in sub-5 nm wires where discrete transverse subbands appear; first-principles NEGF calculations on realistic grain-boundary structures give reflection values that vary widely by boundary type, with coherent twin boundaries scattering little and random high-angle boundaries scattering strongly. Hence grain-boundary engineering (anneal-induced twinning) can lower effective resistivity without changing the metal.

### Practical takeaway
The FS+MS pair predicts a 3–4x resistivity penalty for sub-15 nm Cu; measured data agree within a factor of ~1.3 once interface and barrier effects are fitted, so the models are trustworthy for ranking options but not for absolute design numbers.`}
});

N({id:'cu-dual-damascene',parent:'damascene',ord:10,title:'Copper dual-damascene flow',short:'Etch trench and via in one dielectric stack, line it, fill with plated copper, and polish flat: the way every Cu layer is made.',tags:'dual damascene copper electroplating via first trench first PVD seed CMP cap etch stop',
levels:{
simple:`Copper cannot easily be etched into wires, so chipmakers do the reverse. They etch the wire pattern as trenches into an insulating layer, line the trenches with a thin barrier so copper cannot leak into the insulator, fill them with copper by electroplating, and polish off the excess until the surface is flat.

The dual-damascene version etches both the horizontal trench and the vertical hole (via) down to the layer below, then fills them together in a single plating step. A modern chip repeats this 10 to 15 times, once for each wiring level, which is why the back end of a chip fab is a repetitive, high-volume process.`,
grad:`### Flow (via-first/trench-first, self-aligned variants)
1. Deposit dielectric stack: etch-stop/cap (SiCN, AlOx/AlN), low-k SiOCH ([[lowk]]), hard mask (TiN or metal hard mask).
2. **Pattern** trench and via with 193i/EUV; litho-etch-litho-etch (LELE) or SADP/EUV at M0–M3 ([[multipat]]).
3. **Etch** trench/via with fluorocarbon plasma ([[etch]]); strip resist while minimising low-k damage ([[air-gaps]]).
4. **Barrier/liner:** ALD/PVD TaN/Ta or TaN/Co, Ru; ~1.5–3 nm ([[barrier-liner]]).
5. **Cu seed:** PVD; plus Co or Ru for ultrathin lines.
6. **Electrochemical deposition (ECD):** acid CuSO₄ bath with accelerator, suppressor and leveller additives → **bottom-up (superfilling)** so voids do not form.
7. **Anneal** to grow grains (~200–350 °C).
8. **CMP** to remove overburden and barrier ([[cmp]]); then dielectric/metal cap (SiCN, CoWP selective Co) to improve EM ([[blacks-equation]]).

### Why dual?
Fills via and line in one metal deposit; fewer CMP steps and no via-line interface. Cost per metal level ~ 5–7% of wafer cost.

### Key issues
- **Gap-fill** at 20 nm trenches with aspect ratio ~2–4:1 for lines and 3–6:1 for vias.
- **Via resistance** dominates at tight pitch because liner is thick relative to via size; Cu in a ~15 nm via has $R$ in the 100s Ω ([[resistivity-size-effect]]).
- **Overlay/edge-placement error:** misaligned vias short to neighbours; self-aligned via (SAV) schemes with selective etch.
- **Pattern collapse and dielectric damage.**
- **Metals per layer:** Cu for M3+, with Co/Ru at lower levels in some foundries; the tightest levels (M0/M1) are the first to leave Cu ([[ruthenium-interconnect]]).

### Equipment
Plating: Lam (SABRE), Applied; PVD/ALD barrier: Applied (Endura), TEL, ASM; CMP: Applied, Ebara.`,
deep:`### Superfilling kinetics
The bath contains suppressor (PEG–Cl⁻ complex, large, slow diffusion), accelerator (SPS/MPSA, small, fast) and leveller. In a trench, suppressor adsorbs on the field and sidewalls; accelerator accumulates on concave bottom surfaces as area *shrinks* (curvature-enhanced accelerator coverage, CEAC model), raising local deposition rate:
$$\\frac{d\\theta_{acc}}{dt}=k_{ads}C_{acc}(1-\\theta_{acc})+\\theta_{acc}\\,\\kappa\\,v_n,$$
where $\\kappa$ is local curvature and $v_n$ the normal growth velocity. Where $\\theta_{acc}$ builds fastest (the bottom of the feature) the growth rate $v\\propto i_0(\\theta)\\exp(-\\alpha\\eta F/RT)$ is highest, giving V-shaped bottom-up fill and void-free metal if the additives are in balance. At sub-20 nm CD, liner-seed continuity (<1 nm Cu seed on Ru/Co) is the limiting factor: seed discontinuities cause voids.

### Resistance budget
Line $R$ per length is set by $\\rho_{eff}$, area; via resistance $R_v=\\rho_{eff}h_v/A_v+R_{liner}$. With a liner of $\\rho$=200 µΩ·cm and thickness 1.5 nm at bottom of a 15 nm-diameter via ($A\\approx$ 177 nm²): $R_{liner}\\approx\\rho t/A=200\\times10^{-8}\\Omega\\mathrm{m}\\times1.5\\times10^{-9}/1.77\\times10^{-16}\\approx 17$ Ω... small relative to Cu path (~50–100 Ω for 30 nm tall) but the TaN barrier-to-Cu interface adds bottom-contact resistance. At pitch <24 nm via $R$ approaches that of ~10 µm of line.

### Reliability
Electromigration is governed by the Cu/cap interface and via bottom (flux divergence), so cap engineering matters ([[blacks-equation]]); stress migration from CTE mismatch between Cu and low-k. Time-dependent dielectric breakdown between adjacent lines depends on barrier coverage and CMP residues ([[tddb]]).

### Frontier
- **Subtractive Ru** and semi-damascene for M0–M2 ([[subtractive-ru-patterning]]).
- **Barrierless/ selective** (area-selective deposition) integration.
- **Fully self-aligned vias** with EUV and tone-inversion selectivity.
- **Open problem:** Cu seed continuity, void-free fill, and reliability below 18 nm pitch lines.

### Cost and process control
BEOL accounts for a large share of wafer processing cost at advanced nodes, with each lithography-defined metal level costing several hundred dollars per wafer (est.). Key in-line controls include trench depth and CD by scatterometry, void detection by e-beam inspection after CMP, and via-chain/comb structures for electrical resistance and leakage. Because defects at via bottoms rarely fail until stress, burn-in and EM test structures remain central to qualification.`}
});

N({id:'barrier-liner',parent:'damascene',ord:11,title:'Diffusion barriers and liners',short:'A 1.5-3 nm TaN/Ta (or Co/Ru) lining keeps copper out of silicon and dielectrics but eats the wire cross-section.',tags:'barrier liner TaN Ta Co Ru ALD copper diffusion adhesion self-forming CuMn',
levels:{
simple:`Copper atoms drift easily through insulators and into silicon, where they ruin transistors. Each copper wire is therefore wrapped in a thin liner that blocks diffusion and helps the copper stick. The liner is typically tantalum nitride plus a layer of tantalum, cobalt or ruthenium.

The problem is that liners carry current poorly, yet the wire gets narrower while the liner thickness barely shrinks. In the narrowest wires, the liner can take up a third or more of the trench, leaving less copper to conduct. Shrinking or eliminating the liner is therefore one of the most important levers left for interconnect performance.`,
grad:`### Requirements
- Block Cu diffusion (and Cu ion drift under field) into low-k and Si.
- Adhere to dielectric and Cu; wettable for seed/plating.
- Thin: ≤2 nm; conformal in aspect ratios up to 5:1.
- Low resistivity; chemically stable with CMP slurries.

### Materials
| Layer | Material | Deposition | Notes |
|---|---|---|---|
| Barrier | TaN (~1–2 nm) | ALD or PVD | Blocks Cu; amorphous |
| Liner/wetting | Ta, Co, Ru (~1–2 nm) | PVD/CVD/ALD | promotes Cu adhesion and seed |
| Self-forming | CuMn → MnSiOx at the dielectric | PVD alloy seed + anneal | demonstrated, adopted in some flows |
| Cap | SiCN, Co, CoWP, AlN | CVD/selective | EM and diffusion block on top |

### Problem
Barrier thickness doesn't scale below ~1.5 nm because crystalline defects and grain boundaries allow Cu to penetrate at thinner films; TaN is also resistive ($\\rho\\sim$ 200–1000 µΩ·cm). At line width 20 nm, 2 × 2 nm barrier consumes 40% of width, and aspect ratio of the remaining slot is worse for Cu fill.

### Strategies
1. **Thin ALD TaN** + thin Co/Ru liner (~1 nm).
2. **Barrierless Ru, Mo** (Ru as its own diffusion barrier; Mo adhesion on dielectric needs a thin adhesion layer or nitride) ([[ruthenium-interconnect]], [[molybdenum-interconnect]]).
3. **Selective barrier:** deposit only on dielectric (area-selective ALD), leaving via bottom Cu-to-Cu direct.
4. **Plasma/ treatment of porous low-k** to seal pores before barrier deposition (prevent barrier precursor penetration) ([[air-gaps]]).

### Reliability
Barrier integrity affects intermetal TDDB ([[tddb]]) and EM ([[blacks-equation]]); via-bottom barrier removal ("punch-through") reduces via resistance but weakens EM.`,
deep:`### Diffusion physics
Cu diffusion through a barrier of thickness $t$ at temperature $T$: $J\\propto D_0 e^{-E_a/kT}\\,\\Delta C/t$. For bulk TaN diffusion is negligible ($E_a>2$ eV), so failures are dominated by *fast paths*: grain boundaries and defects in thin barriers. At thickness below ~1.5 nm TaN films become discontinuous (islanding on SiOCH). Additionally, under electric field Cu⁺ drift in the dielectric $v=\\mu_{Cu}E$ with $\\mu\\propto D/kT$ drives TDDB when barrier is breached ([[tddb]]).

### Resistance contributions
For a line of width $w$ and height $h$ with barrier of thickness $t_b$ on three sides, conducting area $A=(w-2t_b)(h-t_b)$, so 
$$\\frac{R'_{barrier}}{R'_{ideal}}=\\frac{wh}{(w-2t_b)(h-t_b)}.$$
At $w=18$ nm, $h=36$ nm, $t_b=1.5$ nm: ratio = $648/(15\\times34.5)=1.25$; with $t_b=3$ nm: $648/(12\\times33)=1.64$. This alone is a 25–64% resistance penalty before size effects.

### Selective and area-selective processes
Self-assembled monolayers or inhibitor molecules passivate Cu or dielectric surfaces so that TaN or Ru deposit only on desired areas ([[ald]]). Challenges: selectivity window (a few nm of growth) and defectivity. Ru ALD on Cu is selective, then Cu fills; on low-k, requires seeds.

### Frontier
- **Thin Mn-based self-forming barrier** and **graphene/h-BN/2D barriers** (monolayer barriers ~0.3–0.6 nm) with demonstrations in research.
- **Barrierless Ru** removes this entire issue at small pitch but needs adhesion to the dielectric and reliability evidence.
- **Open problem:** a ≤1 nm barrier with proven 10-year TDDB/EM at 105–125 °C, and tolerance of via-bottom resistance.

### Bottom-of-via engineering
At the via bottom the barrier sits between the Cu below and above, adding contact resistance. Processes remove ("punch") the barrier at the via bottom by resputtering, or deposit a thin Ru or Co contact liner that is conductive and wettable by Cu. The trade-off: a bare Cu–Cu via bottom is lowest resistance but opens an electromigration path, so engineered caps (selective Co) and Mn-doped seeds are used to restore reliability.`}
});

N({id:'ruthenium-interconnect',parent:'beol',ord:10,title:'Ruthenium interconnects',short:'Ru has a short electron mean free path and needs no barrier, so it beats Cu below roughly 10-15 nm line width.',tags:'ruthenium Ru interconnect barrierless subtractive electromigration PGM supply',
levels:{
simple:`Ruthenium is a hard, silvery metal from the platinum family. In bulk it conducts worse than copper. But its electrons travel only a few nanometres before scattering, so shrinking the wire hurts it far less. And, crucially, ruthenium does not leak into insulators, so it needs no barrier lining. At widths around ten to fifteen nanometres, a barrier-free ruthenium wire carries more current than a lined copper one.

For this reason ruthenium is the leading candidate for the first and tightest wiring levels. It is already used in some contacts and in memory capacitor electrodes.`,
grad:`### Properties vs Cu
| Property | Cu | Ru |
|---|---|---|
| Bulk $\\rho$ (µΩ·cm, 300 K) | 1.7 | 7.1 |
| Mean free path $\\lambda$ (300 K) | ~39 nm | ~6–7 nm |
| Barrier required | TaN/Ta (1.5–3 nm) | none (or ~0 nm) |
| Melting point | 1085 °C | 2334 °C |
| Electromigration | Ea ~0.8–1.0 eV | much more robust (est. Ea >2 eV; several-fold higher $J_{max}$) |
| Etchable | no (damascene) | yes (O₂/Cl₂ plasma, volatile RuO₄) |

### Why it wins at small width
Resistivity size-effect is weaker ([[fs-ms-scattering]]): Ru films 10 nm wide show $\\rho\\approx$ 8–10 µΩ·cm vs Cu ~8–12 µΩ·cm *including* barrier-induced area loss; crossover ~ 10–14 nm width, so Ru wins at M0–M2 pitch ≤ 28 nm. Gains include cross-section recovered from no barrier.

### Integration routes
1. **Damascene Ru:** ALD/CVD Ru fill in trenches; grain growth by anneal. Difficult: void-free fill, adhesion to SiOCH needs a thin liner.
2. **Subtractive Ru** ([[subtractive-ru-patterning]]): blanket Ru film, pattern, etch, then dielectric gap fill → enables air-gap.
3. **Ru as liner** for Cu (Cu on Ru wets well), now in volume.
4. **Ru via/ contact** fill.

### Challenges
- Cost (Ru price volatile, ~$400–600/oz range in 2022–25 and rising in 2025), but material per wafer is tiny.
- Tool: ALD precursors (Ru(Cp)₂ derivatives, Ru₃(CO)₁₂, Ru(EtCp)₂), O₂-based CVD, low-resistivity film requires large grains.
- Plasma etch process with RuO₄ gas (toxic) handling.

### Status (as of 2026)
Ru in the tightest metal levels was on foundry roadmaps for the 1.4 nm-class (A14) node and beyond; imec showed Ru semi-damascene and subtractive 18–20 nm pitch with air gaps at IEDM/IITC 2023–25. First volume use likely at M0/M1 and middle-of-line contacts in the 2027–29 timeframe (est.).`,
deep:`### Transport comparison
The product $\\rho_0\\lambda=\\dfrac{12\\pi^3\\hbar}{e^2 S_{FS}}$ depends only on the Fermi-surface area $S_{FS}$ (not on purity), so it is a material constant; a metal with a smaller $\\rho_0\\lambda$ degrades less as width shrinks. A metal X beats Cu at width $w$ when
$$\\frac{\\rho_X(w)}{A_X}<\\frac{\\rho_{Cu}(w)}{A_{Cu}},$$
where $A$ is the conducting cross-section ($A_X$ is the full trench for barrierless Ru; $A_{Cu}$ loses the barrier). For Ru ($\\rho_0=7.1$ µΩ·cm, $\\lambda\\approx6.6$ nm) against Cu ($1.7$, $39$ nm) at $w\\approx12$ nm with a 2 nm Cu barrier, the Cu area is ~60% of the trench, so the two are roughly equal and Ru wins below this width (est.).

### Anisotropy
Ru is hcp; resistivity is anisotropic ($\\rho_c/\\rho_a\\approx$ 1.3-ish at 300 K). Texture (c-axis normal vs in-plane) influences resistivity: films with (002) texture have lower in-plane $\\rho$ by ~10%, and annealing grows grains laterally up to ~ the film thickness.

### Electromigration
Activation energy for Ru EM is controlled by grain boundary and Ru/dielectric interface diffusion with $E_a\\approx 1.5$–$2.5$ eV (reports vary) because of the high melting point (lattice self-diffusion energy scales with $T_m$, $Q\\approx 17 kT_m\\approx 3.8$ eV for Ru; grain-boundary and interface paths are roughly half of that). Black's equation ([[blacks-equation]]) therefore gives much longer MTTF at the same $J$, so 5–10x $J_{max}$ reported.

### Etching Ru
RuO₄ formation: $\\mathrm{Ru}+2\\mathrm{O_2}\\to\\mathrm{RuO_4}\\uparrow$ (boiling point ~40 °C) in $\\mathrm{O_2/Cl_2}$ plasma, giving near-vertical sidewalls; selectivity to hard mask (SiO₂, TiN) ~3–10:1, and re-deposition control is key.

### Frontier
- Epitaxial and nanolaminated Ru with sub-5 µΩ·cm at 10 nm thickness (imec 2024–25 reports ~ 8 µΩ·cm at 6–7 nm).
- **Other platinum-group candidates:** Rh, Ir (cost prohibitive), and intermetallics (NiAl, CoAl, Al-Ni).
- **Open problem:** wafer-scale uniformity and defectivity of Ru subtractive etch at 18 nm pitch; integrated cost; precise EM at via interface.

### Integration risks
Beyond etch, Ru's thermal expansion and film stress differ from Cu; adhesion to SiO₂ and low-k is poor without a liner; CMP of Ru is slow and chemically demanding because Ru is noble, so polishing slurries and selective capping are still being developed. A hybrid approach, Ru for M0–M2 and Cu with thin liners above, is the likeliest first use in high-volume manufacturing.`},
policy:{who:`Ru is a platinum-group metal recovered mainly as a by-product of platinum mining. South Africa supplies the large majority (est. ~80-90%) of mined ruthenium, with Russia a smaller source. Semiconductor use is small versus hard-disk, chemical and electronics-resistor demand, but growing. Precursor makers include Merck/EMD, Entegris, Air Liquide and Japanese suppliers (est.).`,choke:`Primary supply concentration (South Africa) and the high, volatile price are the principal concerns; wafer-level Ru consumption is grams per thousand wafers. Process know-how for subtractive Ru etch is concentrated in Applied Materials, Lam Research and TEL.`,china:`China has Ru recycling/refining capacity and domestic ALD precursor development, but advanced Ru-based BEOL at logic nodes below 7 nm is not in volume in China (est.).`,controls:`No Ru-specific export controls identified (as of 2026). Advanced ALD/etch tools for sub-14/16 nm logic fall under US EAR controls on semiconductor manufacturing equipment (ECCN 3B001/3B090 and related).`}
});

N({id:'molybdenum-interconnect',parent:'beol',ord:11,title:'Molybdenum interconnects',short:'Mo has a ~11 nm mean free path, a high melting point and cheap supply, making it the leading low-cost challenger to Ru and Cu.',tags:'molybdenum Mo interconnect via contact fill MoCl5 ALD Lam gap fill',
levels:{
simple:`Molybdenum is a hard grey metal best known as an additive in steel. Like ruthenium, it conducts poorly in bulk compared with copper, but its electrons scatter over very short distances, so it holds up when the wire becomes tiny. It is also far cheaper than ruthenium and its supply is much broader.

Chip equipment makers are now developing ways to deposit molybdenum by ALD and CVD into the narrowest contacts and vias, where it replaces tungsten. Because it does not need a bulky barrier layer, a molybdenum plug can have noticeably lower resistance than tungsten at the same size.`,
grad:`### Properties
| Property | Cu | W | Mo | Ru |
|---|---|---|---|---|
| Bulk $\\rho$ (µΩ·cm) | 1.7 | 5.3 | 5.3 | 7.1 |
| $\\lambda$ at 300 K (nm) | 39 | ~19 | ~11 | ~6–7 |
| Melting point (°C) | 1085 | 3422 | 2623 | 2334 |
| Barrier needed | yes | TiN (~2–3 nm) | none or thin (nitride/adhesion) | none |

### Why Mo
- Mo's $\\rho_0\\lambda$ product is lower than W and comparable to Ru, and its bulk resistivity is the same as W, but **no TiN barrier** is required: more conducting cross-section than W at the same via diameter.
- Better electromigration than Cu; very high melting point.
- Lower cost and broader supply than Ru/Rh/Ir.

### Where it is going
1. **Contacts and middle-of-line** (replacing W) — Lam's ALD Mo (ALTUS Halo, 2024–25) and Applied/TEL/ASM for MoCl₅ / MoO₂Cl₂ / MoOCl₄ chemistries. 
2. **NAND wordlines:** Mo replaces W in 3D NAND with thinner or no barrier (reported adoption by Micron/ Samsung/ others, est.), reducing wordline resistance for ~300+ layer stacks ([[nand-layer-count]]).
3. **Metal lines at M0–M2**, damascene or subtractive ([[subtractive-ru-patterning]]).
4. **Backside power rails and buried rails.**

### Deposition
Precursors: MoCl₅ (solid), MoO₂Cl₂, Mo(CO)₆ with H₂ reduction at 400–600 °C. ALD at 400–500 °C; nucleation on dielectrics needs an ultra-thin nucleation layer (TiN/ MoN, ~1 nm) — an adhesion/seed challenge.

### Challenges
Oxidation (MoO₃ volatile above 600 °C), chlorine residue attack on underlying films, adhesion to SiO₂/low-k, grain-size control to reach ~10 µΩ·cm in 10-nm lines.`,
deep:`### Resistivity vs thickness
Reported ALD/CVD Mo films reach ~ 10 µΩ·cm at 10 nm thickness and ~ 7–8 µΩ·cm at 20 nm after anneal, outperforming W at <10 nm because $\\lambda_{Mo}\\approx 11$ nm vs $\\lambda_W\\approx19$ nm. Using the FS+MS framework ([[fs-ms-scattering]]), for $w$ = 10 nm with $p=0$ and $R$ = 0.4, grain $D$ ≈ 10 nm: 
$$\\frac{\\rho}{\\rho_0}\\approx 1+\\frac{3}{8}\\frac{11}{10}+\\frac32\\frac{11}{10}\\frac{0.4}{0.6}\\approx 1+0.41+1.1= 2.5,$$
(i.e. ~13 µΩ·cm, qualitatively consistent with reports of ~10–15). Nominal numbers are illustrative; texture and grain engineering are the free parameters.

### Phase and texture
Mo is bcc; (110) texture normal to the film minimises resistivity. Post-deposition anneal at 600–900 °C is commonly used in research to drive large grains, but BEOL-compatible anneals (<450 °C) limit the practical grain size, so the 600+ °C anneal is restricted to MOL/contact or NAND (before BEOL) applications.

### Reliability considerations
Mo-oxide formation at interfaces ($\\mathrm{MoO_x}$ resistivity high) and Cl residue; diffusion into SiO₂ is low ($E_a$ high), but adhesion layers (TiN, MoN, Ru) may be needed. Electromigration strong thanks to the bcc structure and high $T_m$ (lattice self-diffusion $Q\\sim17kT_m$ heuristic).

### Frontier
- **Mo-based semi-damascene** with air gaps at imec.
- **Mo as gate-fill** in nanosheet gaps: lower resistivity than W and no F-contamination (MoCl-based).
- **MoS₂ vs Mo:** don't confuse; 2D MoS₂ is a *channel* candidate while elemental Mo is the metal.
- **Open problem:** low-temperature (<400 °C) deposition with large-grain, low-ρ Mo for BEOL lines; controlled nucleation on SiO₂ and low-k.

### Why NAND leads adoption
In 3D NAND the wordline is a thin planar sheet (tens of nm) where tungsten with TiN barrier has high resistance; replacing it with barrier-less Mo can cut sheet resistance substantially (vendor claims), which speeds access and enables thinner layers for more tiers. This is an area where Mo's benefits are immediate and the deposition occurs at a stage compatible with high temperatures, so it is likely the first high-volume Mo application ahead of logic interconnects.`}
});

N({id:'subtractive-ru-patterning',parent:'beol',ord:12,title:'Subtractive metal patterning and semi-damascene',short:'Etch the metal instead of the dielectric: enables Ru/Mo lines, air gaps, and a different cost-pitch trade-off than damascene.',tags:'subtractive etch semi-damascene Ru air gap EUV metal etch self-aligned via imec',
levels:{
simple:`Copper wiring is made by carving trenches and filling them. That works poorly when the metal itself has to be thin and barrier-free. The alternative is the way aluminium wires were made decades ago: lay down a flat sheet of metal first, print the wire pattern on it, then etch away everything except the wires.

Ruthenium and molybdenum can be etched this way. Afterwards insulation (or even plain air) is deposited between the wires. Because there is no liner, the wires carry more current, and leaving air in the gaps reduces capacitance too. The catch is that metal etching must be extremely clean and precise at wire widths of around 10 nanometres.`,
grad:`### Flow
1. Deposit **blanket metal** (Ru, Mo, or Co, ~30–40 nm) by PVD/CVD/ALD on a dielectric.
2. Pattern a hard mask (SiO₂/TiN/carbon) with EUV, or SAQP.
3. **Etch metal** (Ru: O₂/Cl₂ plasma; Mo: Cl₂/O₂ or ALE variants) ([[etch]], [[ale]]).
4. **Gap-fill** with dielectric (flowable oxide, low-k) or deposit a non-conformal dielectric to trap **air gaps** ([[air-gaps]]).
5. CMP to planarise ([[cmp]]).
6. Via: **semi-damascene** — vias are formed by damascene (trench in dielectric, fill) and the line above by subtractive; or fully self-aligned.

### Why
| Benefit | Detail |
|---|---|
| No barrier/liner | more conductor volume; relevant for Ru/Mo ([[barrier-liner]]) |
| Aspect ratio control | lines can be 2–4:1 without gap-fill constraints |
| Air gaps | natural integration: dielectric deposited after metal definition; $k_{eff}$ cut up to ~30% on line-to-line capacitance |
| Tip-to-tip control | metal etch gives sharp line ends |
| Cost | fewer CMP/liner steps vs damascene at some pitches (research claim) |

### Challenges
- **Etch residues and redeposition;** RuO₄ and MoO₃ byproducts; line-edge roughness ([[variability-pelgrom]]).
- **Profile and CD uniformity** at 18–22 nm pitch; sidewall tilt changes resistance.
- **Dielectric gap-fill** in 8–10 nm spaces without voids (except intended air gaps).
- **Mechanical integrity** of tall thin lines; pattern collapse.
- **Via alignment** (EPE) when landing on narrow lines; self-aligned via techniques.

### Status (as of 2026)
imec has demonstrated Ru subtractive 2-level (M0/M1) with air gaps at ~18–21 nm pitch (IEDM/ IITC 2023–25), with 25–30% RC improvement predicted vs Cu damascene. Foundry insertion points are expected around the 1.4 nm-class node and beyond (est.). See [[ruthenium-interconnect]], [[molybdenum-interconnect]].`,
deep:`### RC benefit model
Line-to-line capacitance per length $C'\\approx\\varepsilon_0k_{eff}\\Big(\\dfrac{2h}{s}+C_{fringe}\\Big)$ with spacing $s$ and height $h$. At pitch 20 nm ($w=s=10$ nm) the aspect ratio $h/w$ = 3 means $h$ = 30 nm; $2h/s=6$ — lateral capacitance dominates. Reducing $k_{eff}$ by air gaps from ~3.0 to ~2.2 cuts $C'$ by ~25%. For a barrierless Ru line with $\\rho_{eff}\\approx$ 9 µΩ·cm vs Cu ~ 12 µΩ·cm (effective area including liner), $R'$ falls ~25%, so $R'C'$ improves ~45–50% (est., single-level, imec simulation range 30–50%).

### Etch physics
Ru etch: $\\mathrm{Ru + 2O_2\\to RuO_4}$ ($T_b\\approx 40$ °C); with Cl₂ addition forming RuO₂Cl₂ — volatile, increasing etch rate. Anisotropy from ion bombardment on the sidewall passivation by RuO₂ film and hard mask; typical etch rate 30–80 nm/min. Mo etch via MoO₂Cl₂/MoOCl₄ volatile products (>150 °C wafer). Hard mask selectivity and critical dimension bias (taper ~87–89°) set the resistance variation: for trapezoidal cross-section $A=\\tfrac12(w_{top}+w_{bot})h$.

### Air-gap formation
Non-conformal dielectric (PECVD oxide) pinches off at the top of an 8–10 nm gap, leaving a void; the gap's extent depends on aspect ratio $h/s\\ge3$. Risks: the void extends into via landing zones (needs "keep-out" mask), and mechanical weakness under CMP and packaging stress.

### Frontier
- **Selective-ALD dielectric caps** and **area-selective metal growth** to bypass etching.
- **Dry-etch-free approaches:** metal-assisted/atomic-layer etching, metal "lift-in".
- **Integration with BSPDN:** backside metal levels (thicker, relaxed pitch) might use damascene Cu, while frontside tight levels go subtractive ([[bspdn]]).
- **Open problem:** CD/LER control <1.2 nm at 18 nm pitch and defect density comparable to damascene.

### Cost view
Subtractive flows require an expensive metal etch and a high-quality hard mask, but skip barrier deposition, copper plating, and the associated anneal and CMP overburden removal. Whether net cost per level is lower than damascene depends on whether the line pitch needs EUV double patterning (then subtractive may win) or single exposure (damascene may win). Published cost models from imec and others point to a crossover somewhere near 18–22 nm pitch (est.).`}
});

N({id:'air-gaps',parent:'lowk',ord:10,title:'Air gaps and low-k damage',short:'The ultimate low-k is vacuum (k = 1): engineered voids between wires cut capacitance up to 30%, at a mechanical cost.',tags:'air gap airgap low-k damage porous SiOCH ultra low-k plasma damage k value capacitance',
levels:{
simple:`Capacitance between neighbouring wires slows signals and wastes energy. The smaller the dielectric constant of the insulator between them, the better. Chipmakers have already moved from silicon dioxide (k about 4) to carbon-doped glass full of tiny pores (k about 2.5), but pores make the glass weak and easy to damage during etching.

The ultimate low-k material is nothing at all. An air gap is a sealed void left between wires, with k of 1. Intel put them in selected layers at 14 nm. Air gaps are tricky, because voids can break through at vias and must survive polishing and packaging, so they are used only where needed.`,
grad:`### Dielectric ladder
| Material | $k$ | Used |
|---|---|---|
| SiO₂ (TEOS) | 4.0–4.2 | ≥ 0.25 µm; still for upper levels |
| FSG | 3.5–3.7 | 180–130 nm |
| SiOCH (dense, CVD) | 2.7–3.0 | 90–45 nm |
| Porous SiOCH (ULK) | 2.2–2.5 | 32 nm → present at lower levels |
| Air gap | ~1.0 (effective $k_{eff}$ line-to-line ~ 1.8–2.4) | selected layers |

### The porosity trade-off
Porosity (20–40%) lowers $k$ but: Young's modulus falls (E ~ 3–8 GPa vs 70 for SiO₂), hardness drops, and **pores connect**, letting plasma radicals, moisture and barrier precursors penetrate.

### Plasma damage
Etch/strip with O₂ or H₂ removes carbon (Si–CH₃ → Si–OH), forming a hydrophilic damaged layer 5–20 nm thick with higher $k$ (4+), moisture uptake and leakage. Mitigations:
- Mild strip chemistries (CO₂, NH₃, H₂/N₂ at low T), cryo etch, 
- **Pore sealing** (ALD, plasma-polymerised films, SAM) before barrier, 
- UV/thermal cure (carbon restoration), silylation repair,
- Metal hardmask (TiN) to reduce strip exposure.

### Air-gap integration
1. **Sacrificial material:** deposit carbon/ polymer/oxide between lines, remove through porous cap by thermal decomposition or selective etch, leave void.
2. **Non-conformal deposition:** PECVD dielectric pinches off over narrow gaps at the top ([[subtractive-ru-patterning]] favours this).
3. **Self-aligned** to lines (only line-to-line gaps; keep dielectric near vias).

### Costs/benefits
Line-to-line capacitance reduction ~20–35%; mechanical/thermal fragility; via misalignment landing into void; TDDB/leakage ([[tddb]]); heat dissipation worse (air κ≈0.03 W/m·K). Intel introduced air gaps on 14 nm (selective layers) and Samsung/TSMC/others use them in selected layers of advanced nodes (est.).`,
deep:`### Effective permittivity
Capacitance is shared between line-to-line (lateral), line-to-line vertical (via layers) and fringing. A weighted effective $k$ for lateral coupling with an air gap of fractional width $f$ (void width/space):
$$k_{eff}\\approx\\frac{k_{d}}{1+f\\,(k_d-1)}\\ \\text{(series model across the gap)}.$$
For $k_d=2.5$, $f=0.6$: $k_{eff}\\approx 2.5/(1+0.9)=1.32$ in the central region but the *fringing* fields through liner/cap dielectric limit the benefit to ~1.8–2.2, i.e., ~20–30% reduction.

### Mechanical model
Chip-packaging stresses (CPI) and CMP shear impose load on the stack. Equivalent modulus of porous films $E\\propto E_0(1-\\phi)^{n}$ with $n\\approx2$–$3$ for $\\phi$ the porosity. At $\\phi=40\\%$: $E\\approx 0.2$–$0.36\\,E_0$. Cohesive fracture energy $G_c$ drops from ~10 J/m² (dense) to 3–5 J/m² (ULK) — near the limit for dicing and wire-bond or flip-chip stress ([[pkg]]).

### Damage physics
Radical reaction: $\\equiv\\mathrm{Si{-}CH_3}+\\mathrm{O}^{*}\\to\\equiv\\mathrm{Si{-}OH}+\\ldots$; depth $\\delta\\propto\\sqrt{D_{rad}\\,t}$ for diffusion of radicals through pores (Knudsen regime). The $k$ of a damaged layer rises with $-$OH content (water $k$=80).

### Frontier
- **k<2.0 porous materials** and **metal-organic-framework** or **2D** dielectrics (h-BN, k~3.5 no) — largely research.
- **Hybrid approaches:** air gaps only at M1–M2 where capacitance dominates, with ULK above.
- **Cryogenic etch + ALD pore-seal** (Lam, TEL) in development.
- **Open problem:** mechanical integrity at k<2.2 and TDDB with line spacing <10 nm.

### Where air gaps pay off
Air gaps benefit levels where line-to-line capacitance dominates, typically the tightest-pitch lower metals, but they are risky at via locations, where landing on a void causes poor contact. Thus a "keep-out" mask or self-aligned approach is used so voids exist only between line tips. Energy gains are often modest overall (a few percent of dynamic power) because interconnect capacitance is only part of switching energy, but delay improvements on critical nets can be larger (est.).

### Reliability note
Voids concentrate electric field at their edges and can trap moisture if the cap leaks, so intermetal TDDB qualification for air-gapped layers uses tighter spacing margins than conventional low-k stacks.`}
});

N({id:'blacks-equation',parent:'em',ord:10,title:"Black's equation and electromigration lifetime",short:'Mean time to failure of a metal line falls as a power of current density and exponentially with temperature.',tags:"Black's equation electromigration MTTF activation energy current density void hillock Cu cap Ea n exponent",
levels:{
simple:`When a lot of current flows through a thin wire, the moving electrons push on the metal atoms, like a river pushing sand. Over months or years atoms migrate away from one spot, leaving a void that eventually breaks the wire, and pile up elsewhere. This is electromigration.

In 1969 James Black wrote down a formula that fits the lifetime: it falls rapidly as current density rises and as the chip gets hotter. Wire widths shrink while chip currents stay the same, so current density keeps rising and engineers must test lifetimes carefully. Chips are rated to survive ten years at a stated temperature.`,
grad:`### The equation
$$\\mathrm{MTTF}=\\frac{A}{j^{\\,n}}\\exp\\!\\Big(\\frac{E_a}{kT}\\Big)$$
- $j$: current density (MA/cm²); $A$: constant including geometry/microstructure.
- $n\\approx1$–$2$: $n=1$ void-growth limited, $n=2$ void-nucleation limited.
- $E_a$: activation energy for the dominant diffusion path: Cu **~0.8–1.0 eV** at the Cu/cap-dielectric interface (SiCN), >1.2–1.5 eV with Co or CoWP cap; grain boundary ~1.0–1.2 eV; bulk ~2 eV. Al(Cu) ~0.6–0.8.

### Failure modes
- **Void at the via bottom/cathode** (resistance jump or open),
- **Void in line** under the via,
- **Hillock / extrusion** at anode, shorting neighbours.
Failure criterion: typically resistance increase of 10–20%.

### Using it
Accelerated tests at 300–350 °C and 2–5x use current, extrapolate to 105–125 °C and use $j$. Spec: <0.1% cumulative failure at 10 years. Use lognormal fits ($\\sigma$ ~0.2–0.5).

### Scaling trend
Max allowed Cu $j_{max}$ ≈ 1–2 MA/cm² at 105 °C for lowest levels, flat or falling per node while required $j$ rises; "EM-limited" nets get wider wires, parallel vias, shorter segments, or [[blech-length|Blech]] benefits. Cap/barrier engineering (Co cap, Ru liner, CuMn) is the main lever.

### AI chip relevance
Power density and constant high utilisation push near-limit currents; BSPDN's thicker, wider power rails remove the high-$j$ power-delivery stress on thin front-side metals ([[bspdn]]). Self-heating raises $T$ locally, with the exponential term dominating.

### Alternative metals
Ru, Co, Mo: higher melting points imply higher $E_a$ and 5–10x higher $j_{max}$ at the same temperature ([[ruthenium-interconnect]]).

### A numeric example
Suppose a test at 300 °C and 2 MA/cm² gives a median lifetime of 100 h with $n=1.5$ and $E_a=0.9$ eV. Extrapolating to 105 °C and 0.8 MA/cm² multiplies the lifetime by $(2/0.8)^{1.5}\\approx4$ for current and $\\exp\\big[\\tfrac{0.9}{k}(\\tfrac1{378}-\\tfrac1{573})\\big]\\approx1.2\\times10^{4}$ for temperature, i.e. ~5×10⁶ h. The exponential sensitivity to $E_a$ is why a 0.1 eV change from cap-layer chemistry shifts qualified current limits several-fold.`,
deep:`### Physical basis
The atomic flux driven by the electron wind and stress gradient:
$$J_a=\\frac{N D}{kT}\\Big(Z^*e\\rho j-\\Omega\\frac{\\partial\\sigma}{\\partial x}\\Big),\\qquad D=D_0e^{-E_a/kT}$$
with $Z^*$ the effective charge number (negative for Cu: atoms move with electrons, toward the anode), $\\rho$ resistivity, $\\Omega$ atomic volume, $\\sigma$ hydrostatic stress, $N$ atom density. In a confined Cu line, stress builds at the cathode (tensile) and anode (compressive) until a nucleation threshold $\\sigma_{crit}$ for a void is reached (nucleation time $t_n\\propto1/j^2$ via the diffusion-kinetics of stress growth: $\\sigma(t)\\propto\\sqrt{t}\\,j$ so $t_n\\propto j^{-2}$), then a void grows at rate $\\propto j$, so total TTF = $t_n+t_g$ with exponent $n$ shifting from 2 to 1 depending on which dominates. That is the origin of $n$ in Black's equation.

### Blech limit
The back-stress gradient $\\partial\\sigma/\\partial x$ balances the wind at steady state when
$$j\\,L<\\frac{\\Omega\\,\\Delta\\sigma_{crit}}{|Z^*|e\\rho}\\equiv(jL)_c,$$
so short lines are immune ([[blech-length]]).

### Interface vs bulk path
In damascene Cu, the top Cu/cap interface has the lowest $E_a$ (~0.8–0.9 eV), so cap material dominates lifetime. Typical fixes: CoWP selective cap raises $E_a$ to ~1.5 eV; Co cap and Mn doping; via-bottom engineering (barrier-to-Cu bottom contacts and Cu "voiding" under via).

### Impact of finite sizes
As width shrinks below grain size, bamboo microstructure forms (no through-line grain boundaries), suppressing grain-boundary diffusion; but the interface fraction increases, and the total cross-section declines, so $j$ rises: the net MTTF scales roughly as $w^{2}$ at fixed current.

### Frontier
- **Statistical EM** (physics-based Monte-Carlo of void nucleation in networks), power-grid EM sign-off (self-consistent current + thermal).
- **EM in advanced packaging:** microbumps and hybrid-bond Cu pads in 3D stacks ([[hybrid]], [[hbm]]), where $j$ and temperature gradient (thermomigration) are issues.
- **Open problem:** accurate lifetime prediction for barrierless Ru/Mo lines in complex via topologies and for solder/microbump structures.

### Beyond the equation
Real lifetime data show a lognormal distribution and bimodal behaviour when two failure modes coexist (void at via bottom versus void in line). Modern sign-off uses statistical EM budgets with temperature maps from thermal simulation, because a 10 °C rise in a local hot spot can cut lifetime by 2–3x. Self-heating of narrow lines (which raises the wire temperature above the substrate) feeds back, so EM analysis is coupled with thermal analysis.`}
});

N({id:'blech-length',parent:'em',ord:11,title:'Blech effect and the immortal line length',short:'Below a critical current-density-times-length product, back-stress cancels electromigration and the line never fails.',tags:"Blech length jL product immortality electromigration back stress short line via stub",
levels:{
simple:`Electromigration pushes metal atoms along a wire, building up squeezing stress at one end and pulling stress at the other. In a short enough wire, the stress difference pushes back and exactly cancels the electron push, so the atoms stop moving. Ilan Blech discovered this in 1976.

The effect means very short wire segments are effectively immortal, no matter how much current passes through them within limits. Chip designers exploit this by breaking long wires into short pieces joined at vias, as long as the product of current density and length stays under a threshold, which for copper is of order a few thousand amps per centimetre.`,
grad:`### The criterion
$$(jL)_c=\\frac{\\Omega\\,\\Delta\\sigma_{crit}}{Z^*e\\rho}$$
where $L$ is segment length between blocking boundaries (vias with refractory barriers), $\\Delta\\sigma_{crit}$ the stress difference to nucleate a void (cathode) or extrusion (anode). Typical values: Cu damascene $(jL)_c\\sim$ 1,000–3,000 A/cm (range 500–7,000 depending on cap, barrier and low-k stiffness); Al ~ 1,000–2,000 A/cm.

### Conditions
- Both ends must be **blocked** (atoms cannot leave): refractory barrier at via ends. In Cu damascene the vias are blocked at the line bottom (barrier) but the *via-to-line* boundary may not be fully blocking.
- Stress must rise below the void nucleation stress.

### Design use
- **Short-line immunity:** local signal wires, power-grid stubs.
- **Via-limited:** the critical $jL$ includes via and line conditions; modern EM sign-off tools (Cadence Voltus, Synopsys RedHawk/PrimeTime) treat 'immortal' segments by checking $jL$ product.
- **Current-density rules:** distinguish *average, RMS and peak* currents (bidirectional/AC signal currents show self-healing).

### Limitations
- Low-k dielectrics are mechanically softer than SiO₂ so back-stress builds less, shifting $(jL)_c$ down.
- Cu damascene lines are not perfectly blocked.
- At nanoscale, void nucleation can be at the interface and via bottom for which Blech-type analysis becomes per-structure.
- Joule heating and thermal gradients (thermomigration) add flux.

### Typical design consequences
- A 10 µm stub carrying 20 µA through a 50 x 100 nm wire has $j\\approx0.4$ MA/cm² and $jL\\approx400$ A/cm, below typical critical products (immortal); a 100 µm run at the same $j$ gives ~4,000 A/cm and is not protected.
- Signal wires, whose RMS current densities are low and bidirectional, are rarely EM-limited.
- Vias are the usual weak point, since flux divergence concentrates at the via/line junction and the barrier blocks atom flow.
EDA tools therefore report "EM violations" per segment, then waive those whose $jL$ is below the critical product, while flagging via arrays that carry unbalanced current.`,
deep:`### Steady-state derivation
At steady state, net flux is zero: $Z^*e\\rho j=\\Omega\\,\\partial\\sigma/\\partial x$. Integrating over the line of length $L$ with linear stress profile gives $\\Delta\\sigma=Z^*e\\rho j L/\\Omega$. Immortality requires $\\Delta\\sigma<\\Delta\\sigma_{crit}=\\sigma_{crit}-\\sigma_{0}$ (difference between nucleation stress and residual thermal stress). Therefore
$$j L<\\frac{\\Omega(\\sigma_{crit}-\\sigma_0)}{|Z^*|e\\rho}.$$
For Cu: $\\Omega=1.18\\times10^{-29}$ m³, $|Z^*|\\approx 1$–$5$, $\\rho=2\\times10^{-8}$ Ω·m, $\\sigma_{crit}-\\sigma_0\\sim$ 300–500 MPa → $(jL)_c = \\Omega\\Delta\\sigma/(Z^*e\\rho)\\approx\\frac{1.18\\times10^{-29}\\times4\\times10^{8}}{3\\times1.6\\times10^{-19}\\times2\\times10^{-8}}=\\frac{4.7\\times10^{-21}}{9.6\\times10^{-27}}\\approx4.9\\times10^{5}$ A/m $=$ 4,900 A/cm, consistent with measured thousands of A/cm.

### Time-dependent version
Before steady state, stress diffuses: $\\partial\\sigma/\\partial t=\\kappa\\,\\partial^2\\sigma/\\partial x^2$ with $\\kappa=D B\\Omega/kT$ ($B$ effective bulk modulus). Characteristic time $\\tau=L^2/(\\pi^2\\kappa)$; lines shorter than $\\sqrt{\\kappa t_{life}}$ approach steady state within life, so the Blech criterion is meaningful only if $\\tau<t_{life}$.

### Extension: finite networks
In multi-terminal interconnect trees, stress is determined by mass conservation at nodes (Korhonen model): a tree is immortal if the maximum steady-state stress over the *whole tree* is below $\\sigma_{crit}$, not each segment individually. Recent EDA flows (2018–2025) adopt the Korhonen approach for power-grid sign-off, giving 20–50% more allowable current than the per-segment $jL$ rule.

### Frontier
- **Short-length benefit in nanoscale** lines where $\\Delta\\sigma_{crit}$ shrinks (smaller volume → void nucleation easier).
- **EM on backside power rails** (wide, long, high $j$ at low-level contacts).
- **Open problem:** accurate $(jL)_c$ extraction for barrierless metals and for hybrid-bond/microbump structures.

### Practical limits of the effect
Experiments on damascene Cu show that $(jL)_c$ depends on line width, cap material, and the stiffness of the surrounding dielectric; soft low-k lowers the immortal limit. At very small dimensions void nucleation may become easier due to low volumes, but short segments also have fewer atoms to migrate. Blech structures remain a standard test vehicle: test lines of varying length measure $(jL)_c$ and guide design rules, with typical qualification data covering segments from a few to a hundred micrometres.

### Summary rule of thumb
Segments below a few tens of micrometres at ordinary signal current densities are effectively immune; long power rails are not, and are sized by the Black's-equation limit instead of the Blech product.`}
});

N({id:'powervia',parent:'bspdn',ord:10,title:'Intel PowerVia',short:'Intel first backside power network: nano-TSVs from the wafer back contact the lowest metal; shipped with 18A.',tags:'PowerVia Intel 18A backside power nano-TSV wafer thinning carrier bonding IR drop Blue Sky Creek',
levels:{
simple:`On a normal chip, power and data wires share the same crowded wiring stack above the transistors. Power has to wend its way down through ten or more layers to reach the transistors, losing voltage on the way, and it takes up routing space that signals could use.

Intel's PowerVia moves the power wiring to the back of the wafer. The wafer is flipped, glued to a carrier, ground down to a sliver of silicon, and power is fed from underneath through tiny vertical connectors. Signals keep the front side to themselves. Intel reports the result as less voltage droop and tighter cell packing, and this is first used in the 18A process.`,
grad:`### Concept
Standard: all metal on the front; power delivered through M1…Mx stack to cells' VDD/VSS rails. **BSPDN:** the front side hosts transistors and signal routing only; power comes from a separate metal stack on the back, reaching devices through connectors.

### PowerVia implementation
- Frontside processing completed (FEOL + signal BEOL).
- Wafer flipped, **oxide-bonded** to a carrier wafer.
- Original Si substrate **thinned** to sub-µm (hundreds of nm) from ~775 µm, exposing the device layer.
- **Nano-TSVs (nTSV)** ~ tens to ~100 nm in diameter, ~ few hundred nm deep, formed through remaining Si to land on the **buried power/ M0 contacts** near the transistor; backside metal layers (Cu, relaxed pitch) route VDD/VSS.
- Carrier removed or retained depending on integration; bumps then on the backside.

### Reported benefits (Intel Blue Sky Creek test chip on Intel 4, VLSI 2023)
- Cell utilisation >90% in parts of the core.
- ~6% frequency gain (ISO power), up to ~30% reduction of voltage droop (IR drop).
- Easier signal routing; ~5–10% area gains (est.).

### Trade-offs
- **Thermal:** thinned Si no longer spreads heat; hot spots rise; need new thermal design (heat extraction now through front or by thermal bonded carrier).
- **Alignment/overlay:** nTSV to front-side contact requires wafer-bonding alignment <~20–30 nm.
- **Cost:** extra bond/thin/backside-metal steps; wafer handling for 300 mm ultrathin wafers.
- **Yield and test:** probing and ESD on backside.
- **Decoupling caps:** backside restricts front-side capacitors.

### Roadmap
Intel 18A (RibbonFET + PowerVia) entered high-volume manufacturing in Arizona (Fab 52) in late 2025 (est.); Core Ultra series 3 (Panther Lake) first product (early 2026). Intel 14A adds PowerDirect (direct backside contact to S/D). Intel dropped 20A in favour of 18A in 2024.`,
deep:`### IR-drop model
Front-side PDN resistance from the bump to the cell: $R_{PDN}=\\sum_i\\rho_i\\ell_i/A_i$ across thin local layers (M1–M3, $\\rho_{eff}$ >5 µΩ·cm). Supply droop $\\Delta V=I\\,R_{PDN}+L\\,dI/dt$. BSPDN removes ~10+ levels of path, offering low-resistance thick (relaxed-pitch) backside Cu, so $R_{PDN}$ falls substantially (reports of 5–10x). Intel measured droop reduction ~30% on a system level. With supply $V_{dd}=0.7$ V and droop budget 5–10% (35–70 mV), recovering 30 mV improves $f$ by $\\Delta f/f\\approx\\alpha\\,\\Delta V/(V-V_T)\\approx1.2\\times0.03/0.45\\approx 8\\%$, consistent with the quoted ~6%.

### Cell-area gain
Without power rails in M1/M2, the cell can use **fewer tracks** (e.g., 6T → 5T) and signal routing congestion falls: total area benefit
$$\\frac{A_{BSPDN}}{A_{FS}}\\approx 1-\\Delta n_T/n_T\\approx 0.85\\text{–}0.9.$$

### Thermal modelling
Thermal resistance from channel to heat sink increases because the thick Si substrate is removed. With ~0.5 µm Si and a bonded oxide interface, $\\kappa_{ox}\\approx1.4$ W/m·K gives $R_{th}=t/(\\kappa A)$ — significant for a bonding oxide of ~ 1 µm: $R_{th,area}=10^{-6}/1.4\\approx 7\\times10^{-7}$ m²K/W; at heat flux 100 W/cm² ($10^{6}$ W/m²) $\\Delta T\\approx 0.7$ K per µm. Moderate; the larger penalty arises from loss of lateral spreading in bulk Si, raising hot-spot temperatures by several °C to >10 °C (est., design-dependent).

### Frontier
- **Backside contacts direct to S/D (PowerDirect):** removes nTSV and its resistance (~ tens of Ω).
- **Backside signal routing** and clock distribution; **backside-side devices** (decoupling caps, ESD).
- **Hybrid-bonded** carrier replaced by active wafers (3D stacking, see [[hybrid]]).
- **Open problems:** thermal design for 1000 W-class accelerators; wafer-bonding yield; test.

### What was learned
From Intel's test chip and later disclosures the main lessons were: wafer-level thinning to sub-micron thickness with tight alignment is feasible at volume; nTSV resistance is manageable; thermal hot-spot management needs design co-optimisation (power density maps, thermal vias); and standard-cell libraries must be re-optimised because rails move. These tasks account for the extra development effort versus a conventional node and fit the 2024 decision to focus on 18A in place of 20A.`},
policy:{who:`Intel was first to ship BSPDN (PowerVia on 18A). TSMC is next (A16 Super Power Rail, [[tsmc-a16-spr]]); Samsung plans SF2Z with BSPDN (around 2027). imec developed the buried-power-rail and backside concepts that all three build on.`,choke:`Key enablers are ultrathin-wafer handling, wafer-to-wafer bonding with tens-of-nm overlay, and backside via/metal etch and deposition. Suppliers: EV Group and Tokyo Electron (bonding), Applied/Lam/TEL (etch, deposition), Disco (thinning/grinding), ASML (litho for backside alignment).`,china:`No Chinese foundry has announced production BSPDN (as of 2026, est.); research groups (e.g., IMECAS, Peking and Fudan universities) publish on buried power and backside contacts. Chinese bonding tools exist but are not matched to sub-30 nm overlay at wafer scale for logic (est.).`,controls:`Wafer bonding and thinning tools used in advanced logic fall under EAR controls where they meet 3B001/3B090 parameters; Dec 2024 BIS rules added controls on additional SME and technology related to advanced packaging and hybrid bonding (see [[hybrid]]). Details of BSPDN-specific tool classification vary by tool.`}
});

N({id:'tsmc-a16-spr',parent:'bspdn',ord:11,title:'TSMC A16 and Super Power Rail',short:'TSMC backside power: Super Power Rail connects directly to source/drain, TSMC says production-ready in 2026, with volume in 2027 (April 2026 roadmap update).',tags:'TSMC A16 Super Power Rail SPR backside contact N2P A14 BSPDN direct contact',
levels:{
simple:`TSMC's version of backside power is called Super Power Rail and is built into its A16 process, the one after N2. Like Intel's PowerVia, it moves power wiring to the wafer's back. The difference is the last step: instead of ending at the wiring near the transistor, the backside connections land directly on each transistor's source and drain.

That shortcut is harder to manufacture but removes more resistance and frees more space. TSMC said in 2025 that A16 would start production in the second half of 2026; at its April 2026 symposium it described A16 as ready for production in 2026 with volume in 2027. It claims the chips can run 8 to 10 percent faster or use 15 to 20 percent less power than its N2P process.`,
grad:`### What TSMC announced (April 2024; updated 2025)
- **A16** = N2P-class nanosheet transistors + **Super Power Rail (SPR)**.
- Vs N2P at same design: **+8–10% speed at same $V_{dd}$** or **−15–20% power at same speed**, **+7–10% chip density** (TSMC claims).
- Targeted for volume production in **2H 2026** (TSMC statements; ramp timing to be confirmed in 2026 reporting).
- Best suited for HPC chips with complex signal routes and dense power (AI accelerators).

### SPR vs PowerVia
| | Intel PowerVia (18A) | TSMC SPR (A16) |
|---|---|---|
| Backside connect | nano-TSV to front-side contacts/M0 | **direct backside contact to S/D** |
| Complexity | lower | higher (backside contact etch to epi, alignment) |
| Benefit | IR drop, utilisation | highest RC and area gains |
| Intel analog | PowerVia now, PowerDirect on 14A | |

### Fabrication challenges
- Wafer thinning to expose S/D epi *selectively* and etch backside contact openings with nm alignment.
- Backside silicide/contact on epi from the bottom ([[contact-silicides]]).
- Dielectric isolation to prevent shorts between adjacent S/D.
- Thermal and mechanical stress with ultrathin Si.
- Cost: TSMC prices high; use is limited to premium HPC.

### Roadmap
A14 (production 2028) is TSMC's next node, using front-side power; the second-generation Super Power Rail arrives with A12 (2029), per TSMC's April 2026 roadmap. Samsung targets SF2Z (BSPDN) ~2027 ([[powervia]]).

### What to watch
Three observables will indicate whether SPR meets its claims: measured sheet and contact resistance of the backside contact to S/D epi, the thermal resistance penalty of thinned silicon on hot-spot temperature, and yield after wafer bonding and thinning. TSMC has presented A16 as aimed at the highest-performance, power-hungry designs, so early adoption is likely in AI and HPC accelerators rather than mobile.`,
deep:`### Resistance model
Contact path: front-side S/D contact resistance $R_{c,f}=\\rho_c/A$ plus via stack to M1. With SPR, the power path from backside metal to S/D has resistance
$$R_{BS}=\\frac{\\rho_{c,bs}}{A_{bs}}+R_{wire,bs}$$
with backside contact area enlarged by the exposed epi bottom surface. Power-rail resistance falls since the backside metal pitch (~50–100 nm class) is relaxed, thick ($h\\sim$ 100–200 nm).

### Why direct contact beats nTSV
nTSV adds series resistance: a Cu or W nTSV ~ 50 nm x 200 nm height with $\\rho$ ≈ 8–12 µΩ·cm: $R\\approx\\rho\\ell/A=10^{-7}\\,\\Omega\\mathrm{m}\\times 2\\times10^{-7}/(2\\times10^{-15})\\approx 10$ Ω (est. order), comparable to a front-side via. Eliminating it also lets the MOL region be thinner and reduces the capacitance of the buried rail.

### Cell-level gain
Elimination of front-side M1/M2 power rails and buried rail allows reduction of cell height and relaxes the lowest signal layers' pitch, enabling ~7–10% density and better routing; the *wire-RC* benefits scale with how much signal metal is relieved from power duty.

### Technical risk
Backside contact formation demands alignment between the frontside S/D and backside contact in the ~5–10 nm range after bonding/thinning, set by overlay metrology through the (now transparent-ish) thin Si using IR or backside fiducials ([[metrology]]). Overlay error forces contact enlargement and raises $C_{par}$.

### Frontier
- BSPDN combined with **CFET** ([[cfet]]) for natural top/bottom device access.
- **Backside clock/signal** metals.
- **Thermal TSV** or backside heat-spreader layers.
- **Open questions:** schedule (TSMC moved A16 volume from 2H 2026 to 2027; further shifts depend on customer demand), yield learning, and cost premium over N2P.

### Why the contact is hard
Landing a contact on the bottom of a source/drain epitaxy requires etching through thinned silicon and an isolation layer with selective stops, within an overlay budget of a few nanometres. The contact must make low-resistivity contact to epi that was grown for front-side contact (surface preparation, dopant segregation, and thermal budget are constrained since FEOL is complete). Process-control maturity, rather than physics, is therefore the main schedule risk.`},
policy:{who:`TSMC is the sole announced volume source of direct-contact backside power at this level in 2026 (est.). Target customers are AI/HPC accelerator designers; named lead customers are not confirmed by TSMC.`,choke:`Same as [[powervia]]: bonding/thinning/backside alignment tools and TSMC process know-how.`,china:`Not available to Chinese fabs; Chinese design houses have no access to N2/A16 under US foundry rules for advanced AI chips (see export-control framework for 16/14 nm and below with HPC use).`,controls:`US BIS foundry due-diligence rule (Jan 2025) requires approved OSAT/IC designers for 16/14 nm and below logic when produced for certain customers; TSMC halted shipments of advanced chips to certain Chinese customers in 2024-25. Taiwan also applies its own export-control list (updated 2025 to include Huawei and SMIC).`}
});

N({id:'dram-1t1c',parent:'dram',ord:10,title:'The 1T1C DRAM cell',short:'One access transistor and one capacitor store a bit as charge; reading destroys it, so every read is followed by a write-back.',tags:'DRAM 1T1C cell sense amplifier bitline wordline charge sharing buried wordline destructive read 1a 1b 1c node',
levels:{
simple:`A DRAM bit is a microscopic bucket (a capacitor) holding either a few thousand electrons or almost none, with a transistor acting as the tap. To read the bit, the tap opens and the bucket's charge spills onto a long wire that is far bigger than the bucket. A sensitive amplifier detects the tiny nudge in voltage, then pushes the full value back into the bucket.

Because the bucket slowly leaks and reading drains it, DRAM must constantly rewrite itself. That simple design is why DRAM is cheap and dense: one transistor and one capacitor per bit, packed in a regular grid of billions.`,
grad:`### Cell and array
- **Access transistor:** n-channel, with **buried word line (bWL)** gate in a trench (saddle-fin / recessed-channel) to get long effective channel in a small footprint (short-channel leakage must be below ~fA).
- **Capacitor:** stacked cylinder/pillar, ~10 fF-class (est.; tens of fF at older nodes) with TiN electrodes and high-k dielectric ([[dram-capacitor-aspect-ratio]]).
- **Bit line (BL)** connects ~512–1,024 cells per sense amp, with capacitance $C_{BL}\\approx$ 50–100 fF (est.).
- Cell area: **6F²** today (F = minimum half-pitch); [[dram-4f2-vct]] next.

### Read operation
1. Precharge BL pair to $V_{dd}/2$.
2. Activate wordline → transistor on → **charge sharing**: 
$$\\Delta V_{BL}=\\frac{V_{dd}}{2}\\,\\frac{C_S}{C_S+C_{BL}}\\ \\approx 50\\text{–}100\\ \\mathrm{mV}$$
3. **Sense amplifier** (cross-coupled latch) amplifies and restores the full level in the cell (destructive read → restore).
4. Column select sends data to I/O; precharge.
Timing: tRCD ≈ tRP ≈ 13–16 ns; tRAS ≈ 32 ns (DDR5), set by RC of word/bit lines, not transistor speed.

### Why scaling is hard
- $C_S$ must stay ≥ ~8–10 fF for sense margin, retention and soft-error immunity, so capacitors grow taller as the footprint shrinks ([[dram-capacitor-aspect-ratio]]).
- Access-transistor leakage at ~15 nm half-pitch with $V_T$ high enough for ms–s retention; **row hammer** ([[row-hammer]]).
- Bit-line and word-line RC and coupling capacitance (BL-BL) lower margin.
- Peripheral circuitry uses planar HKMG logic at lower speed than leading logic.

### Node names
Half-pitch generations: 1x (~18 nm) → 1y → 1z → **1a (1α) → 1b (1β) → 1c (1γ, ~11–12 nm class) → 1d**. Gains per generation ~10–20% density; cadence has slowed to ~1.5–2 years ([[memory]]). EUV used on 1–5 layers at 1a–1c ([[euv]]).

### Interface to the system
DDR5, LPDDR5X, GDDR7 and HBM all use the same core cell; differing only in I/O, banking and packaging ([[hbm-dram-die]]).`,
deep:`### Signal and noise
Sense margin must exceed offset and noise:
$$\\Delta V_{BL}=\\frac{V_{dd}}{2}\\frac{C_S}{C_S+C_{BL}}\\gtrsim \\sigma_{off}+\\sigma_{noise}+\\Delta V_{leak}.$$
Sense amplifier $V_T$ mismatch $\\sigma_{V_T}\\sim 10$–$30$ mV ([[variability-pelgrom]]) with margin budget requiring $\\Delta V_{BL}\\approx$ 60–80 mV at $V_{dd}$=1.1 V (DDR5). Storage charge $Q=C_SV_{dd}/2\\approx 10\\ \\mathrm{fF}\\times0.55\\ \\mathrm V=5.5$ fC $\\approx$ 34,000 electrons.

### Retention physics
Stored charge decays through: (i) junction leakage (SRH, trap-assisted tunnelling at the storage node, dominated by electric field at the n⁺/p-well junction under gate-induced drain leakage GIDL), (ii) sub-threshold conduction of the off access transistor, (iii) capacitor dielectric leakage. Retention time $t_{ret}=C_S\\Delta V/I_{leak}$; for $\\Delta V=$ 0.2 V and $I_{leak}\\approx$ 30 fA (target ~ at 85 °C), $t_{ret}\\approx 10\\ \\mathrm{fF}\\times0.2/30\\ \\mathrm{fA}=67$ ms: matching the 64 ms refresh window, which explains why average cells retain for seconds but **tail cells** (variable retention time defects) set the spec ([[dram-refresh]]).

### Transistor engineering
bWL recess cell with negative-bias wordline (−0.5 V) reduces GIDL and off-leakage; work-function metal with high $\\Phi_M$ (TiN) gate and a **HKMG** periphery since 1z/1a. Channel engineered via buried-channel array transistor (BCAT) and **cell-poly-Si contact (DPC)** landing pads.

### Frontier
- **4F² vertical-channel** and **3D DRAM** to restart scaling ([[dram-4f2-vct]], [[dram-3d]]).
- **IGZO / oxide-semiconductor access transistors** with ultra-low leakage for capacitor-less (2T0C) and long-retention cells; enabling sub-fF storage.
- **Open problem:** keep $C_S$ ≥ 8 fF as half-pitch approaches 10 nm without capacitor collapse.

### Periphery and architecture
DRAM arrays are subdivided into subarrays of 512–1,024 rows with local sense-amp stripes; the "mat" structure, bank groups (DDR5 16 Gb parts have 8 bank groups of 4 banks), and prefetch (16n in DDR5) set the external bandwidth even though the core cycle time (~45–50 ns tRC) has hardly improved in two decades. Throughput scaled by more banks, wider prefetch, and faster I/O, not by faster cells; this is why latency stagnates while bandwidth rises.`}
});

N({id:'dram-refresh',parent:'dram',ord:11,title:'DRAM refresh',short:'Every cell must be rewritten about every 32-64 ms; as capacity grows, refresh steals bandwidth and power.',tags:'DRAM refresh tREFI tRFC retention same-bank refresh VRT temperature DDR5 refresh overhead',
levels:{
simple:`DRAM cells are leaky buckets. Left alone, a cell loses its charge within a fraction of a second, so the chip must read every row and write it back before the data fades. The standard schedule refreshes every row once every 64 milliseconds (32 ms when hot).

That chore has a cost. While a row is being refreshed, it cannot be used for normal reads and writes, and refreshing consumes power even when the computer is idle. The bigger the memory chip, the more rows there are to refresh each time. Designers are therefore always looking for ways to hide refresh, skip it where cells hold data longer, or make the cells leak less.`,
grad:`### Standard timing
- **tREFW:** DDR4: 64 ms (≤85 °C), 32 ms (85–95 °C); DDR5: 32 ms (normal), 16 ms at high temperature.
- **REF commands:** 8,192 per window → **tREFI** 7.8 µs (DDR4), **3.9 µs** (DDR5 normal; 1.95 µs at high temperature).
- **tRFC:** time per REF during which the bank(s) are unavailable: DDR4 8Gb ~350 ns; DDR5 16 Gb tRFC1 ≈ 295 ns, 32 Gb ≈ 410 ns, up to 48–64 Gb higher (JEDEC DDR5, est.).
- **Refresh overhead** (bandwidth lost) $\\approx t_{RFC}/t_{REFI}$: DDR5 16 Gb: 295/3,900 ≈ 7.6%; 32 Gb: 410/3,900 ≈ 10.5%.

### Mitigations
| Technique | Idea |
|---|---|
| **Same-bank refresh (REFsb)** (DDR5, LPDDR) | refresh one bank per command; others stay available |
| **Fine-granularity refresh (FGR)** | 2x/4x modes with shorter tRFC |
| **Refresh management (RFM)** | extra refresh for hammered rows ([[row-hammer]]) |
| Per-bank/ per-row **retention-aware** refresh | refresh strong rows rarely (RAIDR; limited by variable retention time) |
| On-die ECC | corrects single-bit retention failures; allows longer intervals |
| Controller scheduling | postponing/pulling-in up to 8 REFs |

### Power
Refresh ≈ 10–20% of DRAM power in idle servers/phones; **self-refresh** modes in LPDDR with temperature-compensated refresh rates reduce standby to ~mW.

### Why worse with scaling
Cell capacitance and the number of rows per bank increase; leakage per cell and retention-tail fraction grow with smaller geometry; temperature in HBM stacks (>95 °C operation) drives refresh rate ×2.

### Reliability coupling
Higher refresh rate lowers retention-error risk but increases row activation count and heat. HBM3E/HBM4 add temperature sensors per die and adaptive refresh.`,
deep:`### Retention statistics
Per-cell retention time $t_r$ is lognormal-ish with a **main** population (seconds) and a **tail** (leaky bits from random-telegraph-like defects, VRT). The refresh interval is set so that the weakest ~$10^{-9}$ fraction are covered (with ECC taking the rest):
$$P(t_r<t_{REFW})\\lesssim \\frac{\\text{ECC-correctable}}{N_{bits/word}}.$$
Temperature dependence: leakage $I\\propto \\exp(-E_a/kT)$ with $E_a\\approx0.5$–$0.65$ eV (junction/GIDL), so retention halves every ~12–15 °C (hence the shorter refresh window above 85 °C).

### Bandwidth model
Fraction of time a bank is unavailable: $f=\\dfrac{t_{RFC}}{t_{REFI}}$, with tRFC scaling approximately as $\\sqrt{\\text{rows per bank}}$ or linearly with rows refreshed per command (determined by current limits: refresh activates many rows in parallel; peak current $I_{DD5}$ caps parallelism). Because rows per REF scales with density/8,192 and current is constrained, $t_{RFC}$ grows with density ($\\approx$ 110 ns at 1 Gb → 410 ns at 32 Gb). That is the structural reason density scaling raises refresh overhead.

### Energy
Refresh power is the number of rows times the energy per row activation (charge the bit lines, restore the cells) divided by the refresh window, so it scales with rows per die and with temperature (the window halves above 85 °C). It is a double-digit percentage of idle DRAM power in dense servers (est.).

### Frontier
- **Retention-aware refresh with ML-based prediction**, **processing-in-memory refresh hiding**.
- **IGZO-based cells** with seconds-hours retention (research) eliminating most refresh ([[dram-3d]]).
- **Cryogenic DRAM** (77 K) with >10³× retention improvement for quantum/ HPC.
- Open problem: ensuring reliability when refresh and row-hammer mitigation consume >15–20% of bandwidth in 32–64 Gb dies.

### System-level mitigation
Memory controllers schedule refreshes opportunistically during idle periods, batching up to 8 postponed commands; DDR5's same-bank refresh lets other banks stay active; and 3D-stacked HBM uses per-channel refresh with independent scheduling. Operating systems and hypervisors also reduce refresh exposure by migrating cold pages to low-power modes. For latency-critical workloads the tail-latency spike when a rank is refreshing (a few hundred ns) is a known source of jitter.`}
});

N({id:'dram-capacitor-aspect-ratio',parent:'dram',ord:12,title:'DRAM capacitor and aspect ratio',short:'To keep ~10 fF while shrinking footprint, capacitors became sub-20-nm-wide pillars over 1 micron tall with aspect ratio of 50-100.',tags:'DRAM capacitor aspect ratio ZAZ ZrO2 TiN pillar cylinder collapse supercritical drying high-k SrTiO3 mold oxide HAR etch',
levels:{
simple:`A DRAM capacitor has to store enough charge to be sensed, and capacitance depends on area and insulator quality. As cells shrank sideways, the only way to keep the area was to build the capacitor upward, so each one is now a skinny tower about a micron tall and only a few tens of nanometres wide, like a chimney or a drinking straw.

Billions of these towers stand side by side. Etching such deep, narrow holes straight, coating the inside with atomically thin layers, and keeping the towers from toppling during wet cleaning are among the hardest steps in all of chipmaking.`,
grad:`### Why height
Capacitance $C_S=\\varepsilon_0\\kappa\\,A/t_{EOT}$. With cell area ~ $6F^2\\approx 800$ nm² at F=11.5 nm, a flat capacitor is hopeless, so area comes from sidewalls: $A_{sidewall}\\approx\\pi D_{cyl}\\,H$ (cylinder). With $D$ ~ 25–30 nm and $H$ ~ 1.2–1.8 µm (est.), aspect ratio $H/D\\approx$ 50–70, trending to 100 in next generations.

### Stack
| Layer | Material | Deposition |
|---|---|---|
| Bottom electrode | TiN (CVD/ALD), ~5 nm; Ru/RuO₂ research | ALD |
| Dielectric | **ZAZ** ZrO₂/Al₂O₃/ZrO₂, ~ 5–7 nm total, κ≈ 30–40 | ALD |
| Top electrode | TiN + poly-SiGe / W fill | ALD/CVD |
| Mold | SiO₂ / SiN support layers | CVD |

### Fabrication flow
1. Deposit thick mold oxide with SiN support layers (tens of layers).
2. **High-aspect-ratio (HAR) etch** of the holes ([[hare]]); tilt <0.1°, CD 20–30 nm.
3. ALD TiN bottom electrode ([[ald]]).
4. **Wet strip mold oxide** (HF) leaving freestanding TiN cylinders held by SiN support lattices.
5. **Dry (supercritical CO₂) drying** to avoid capillary collapse.
6. ALD ZAZ, ALD TiN top, fill.

### Challenges
- **Leaning/collapse**: capillary force during drying; countered with multi-level SiN support and supercritical drying.
- Etch profile: bowing, twisting, bottom CD < top CD.
- **Leakage vs EOT:** EOT ~ 0.45–0.6 nm; leakage target <1 fA/cell: a trade between dielectric κ and band gap ([[tddb]]).
- **Hot spots:** thermal budget of ZrO₂ crystallisation (tetragonal phase, κ ~ 40).
- Cap height raises total stack height, complicating peripheral contacts and CMP.

### Beyond ZAZ
HZO/ doped ZrO₂, TiO₂/ZrO₂ rutile stacks with RuO₂ electrodes (κ>60), SrTiO₃ (κ>100 but leakage) all targeted.`,
deep:`### Capacitance and geometry
For a cylinder capacitor using inner+outer walls (double-sided) with dielectric of EOT $t$:
$$C_S\\approx\\frac{\\varepsilon_0\\,3.9}{\\mathrm{EOT}}\\Big[\\pi (D_{in}+D_{out})H\\Big]+\\text{fringe}.$$
Example: $D_{in}=22$ nm, $D_{out}=36$ nm (shared pitch), $H=1.5$ µm, EOT = 0.55 nm: $A=\\pi\\times58\\times10^{-9}\\times1.5\\times10^{-6}=2.7\\times10^{-13}$ m²; $C=8.85\\times10^{-12}\\times3.9\\times2.7\\times10^{-13}/(0.55\\times10^{-9})\\approx 17$ fF (upper bound; inner-only pillars ~ half; support layers and electrode depletion reduce). So ~10 fF is attainable at $H$ ≈ 1 µm for pillars (est.).

### Dielectric physics
ZrO₂ stabilised in tetragonal phase (κ≈ 35–45) by 1–3 nm Al₂O₃ interlayer and annealing; the Al₂O₃ layer (κ≈9, band gap 8.8 eV) blocks Poole–Frenkel conduction. Leakage governed by band offset at TiN/ZrO₂ interface: $\\Phi_B\\approx 1.5$–$2$ eV. Scaling EOT below 0.5 nm with leakage <10⁻⁷ A/cm² demands higher work-function electrode (Ru, RuO₂, $\\Phi\\approx5.0$–$5.3$ eV) to raise the barrier: trade-off $\\kappa\\uparrow \\Rightarrow E_g\\downarrow\\Rightarrow\\Phi_B\\downarrow$ (inverse correlation of κ and $E_g$).

### Mechanics
Capillary collapse: during drying, the liquid meniscus pulls adjacent pillars together with a force set by the surface tension $\\gamma$; the pillars deflect elastically with stiffness $\\propto E D^4/L^3$ for unsupported length $L$. Collapse occurs when the capillary pull exceeds that restoring force, so the critical aspect ratio falls with smaller $D$ and lower modulus. Inserting SiN support lattices at one or two heights cuts the unsupported length to roughly $H/2$–$H/3$, raising stiffness by $\\sim8$–$27\\times$ (since stiffness $\\propto L^{-3}$). Supercritical CO₂ drying removes $\\gamma$ altogether.

### Frontier
- **Cell-capacitor-less 3D DRAM** to escape the 100:1 limit ([[dram-3d]]).
- **Metal-insulator-metal with ferroelectric/anti-ferroelectric ZrO₂ (AFE) for charge boost.**
- **Open problem:** a κ>60 dielectric with leakage <10⁻⁸ A/cm² and conformal ALD at AR>100.

### Scaling outlook
Halving the cell footprint while holding $C_S$ constant requires either doubling the capacitor height (aspect ratio past 100:1), doubling dielectric κ, or both. ALD ZAZ is near its limit (κ~40, leakage floor), and etch ARs of 100:1 require new hard-mask and high-bias etch technology. This arithmetic, more than lithography, is why vendors are pushing 4F² vertical cells and 3D DRAM with different capacitor geometries.`}
});

N({id:'dram-4f2-vct',parent:'dram',ord:13,title:'4F2 cells and vertical-channel transistors',short:'Standing the access transistor on end shrinks the DRAM cell from 6F2 to 4F2, about 33% denser at the same half-pitch.',tags:'4F2 VCT vertical channel transistor DRAM cell area Samsung SK hynix next-generation DRAM 3D',
levels:{
simple:`The area of a DRAM cell is measured in units of F², where F is the smallest feature size. Today's cells take 6 of those units, because the access transistor lies sideways in the silicon. The smallest conceivable cell in a simple grid takes 4.

To get there, the transistor is stood upright, with the current flowing vertically through a silicon pillar and the capacitor stacked on top or the bit line buried beneath. The cell then needs only the crossing point of a wire and a wire, nothing more. That gives roughly one third more bits on the same area, and is a first step toward fully stacked three-dimensional DRAM.`,
grad:`### Geometry
- **8F² (folded BL)** → **6F² (open BL with bWL and diagonal active)**, in use since ~2008 (buried wordline).
- **4F²:** each cell sits at the crossing of a WL (pitch 2F) and BL (pitch 2F): area $2F\\times2F$.
- Needs **vertical channel transistor (VCT):** source at bottom (connected to buried bit line), channel is a pillar, drain at top contacts capacitor; **vertical gate-all-around** wordline wraps the pillar.

### Benefits
| | 6F² | 4F² VCT |
|---|---|---|
| Cell area | 6F² | 4F² (−33%) |
| Die for same bits | 1.0 | ~0.7–0.8 (periphery fixed) |
| BL capacitance | reference | lower (shorter BL per cell) |
| Gate control | saddle fin | GAA, better $S$ |

### Challenges
- **Pillar patterning** at 2F pitch in both directions: needs EUV/ SAQP.
- **Buried bit line** (low-resistance, e.g., W/ CoSi) beneath the transistor with a floating-body or **body-contact** issue: the pillar body is isolated; floating body effects and need for a back-bias.
- **Source/drain junction formation** in-situ doped epi pillars.
- **Capacitor landing** on 20 nm wide drain of each pillar with overlay <~2 nm; aspect ratio of capacitors constant.
- **Row hammer worse?** Closer neighbours (gate–gate coupling) need extra shielding ([[row-hammer]]).
- Reliability and yield for new transistor architecture.

### Status (as of 2026)
Samsung and SK hynix publicly described VCT DRAM research (VLSI/IEDM 2020–25), and roadmap statements place 4F² around the 10 nm-class successors (0a / 1d–0b) before 3D DRAM, but no 4F² VCT DRAM is reported in volume production (est.). CXMT and Micron have related patents. Related: [[dram-3d]], [[dram-1t1c]].`,
deep:`### Area bound
Cell area is lower-bounded by $\\left(\\text{WL pitch}\\right)\\times\\left(\\text{BL pitch}\\right)=2F\\times2F=4F^2$ when each line has half-pitch $F$ ($F$: litho half-pitch). The 6F² cell is $3F\\times2F$ since the active area and bit-line contact need a $3F$ pitch along the bit line (shared BL contact between two cells).

### Vertical transistor electrostatics
Take a cylindrical pillar of diameter $D\\approx20$ nm. For a gate-all-around cylinder the natural length is of order $D/\\sqrt{8}$ (a few nm), so even a 40–60 nm channel height has negligible short-channel effects. Because the channel length is set by deposition and etch height rather than lithography, the gate can be long for low leakage while the cell area stays minimal.

### Floating-body problem
In a fully isolated pillar the body charge is not tied to a potential; impact ionisation at the drain and GIDL charge the body, shifting $V_T$ and degrading retention (floating-body effect). Remedies: thin-body fully depleted pillars (<20 nm), or **back-gate/body contact**; IGZO channels have no such body.

### Vertical stacking
Putting the BL under the pillar and capacitor on top gives full 3D stack access; next step replicates the pillar layers vertically (3D DRAM). The access transistor can move to **oxide semiconductors** (IGZO, $E_g\\approx3.2$ eV, off-current <10⁻²⁰ A/µm) with long retention.

### Frontier
- **VCT with stacked or "partial 3D" capacitors**.
- Alternatives: **Samsung's VS-FET**, SK hynix 4F² with SiGe pillars; **Micron** 3D concept.
- **Open problems:** pillar-top contact overlay, buried BL resistance (increase from small cross section), and process cost > scaling benefit.

### Comparison to 3D NAND history
NAND moved to vertical stacking because the planar floating-gate cell hit electrostatic limits. DRAM's equivalent hurdle is capacitor scaling. 4F² VCT is therefore an incremental path (one layer, vertical transistor), while true 3D DRAM replicates the cell in many layers. Companies discuss both because VCT could deliver roughly a third more density in a single generation at lower integration risk than full 3D, extending the 2D roadmap by a few years.`}
});

N({id:'dram-3d',parent:'dram',ord:14,title:'3D DRAM',short:'Stacking DRAM cells in layers, as 3D NAND did, to escape the 2D capacitor/lithography limits; still pre-production in 2026.',tags:'3D DRAM stacked DRAM IGZO 2T0C vertical stacking Si/SiGe epitaxy hybrid bonding Samsung SK hynix Micron imec NEO X-DRAM',
levels:{
simple:`NAND flash escaped its shrinking limits by building upward. DRAM is trying to do the same, but it is harder: each DRAM cell needs both a transistor and a capacitor, and the memory must be fast and nearly endless in endurance.

Companies and researchers are working on several ways to stack DRAM cells in layers. One grows alternating layers of silicon and silicon-germanium, then carves cells sideways into the stack. Another uses new oxide semiconductors whose transistors leak so little that the capacitor can be almost eliminated. As of 2026, 3D DRAM remains in the lab, with first products not expected until about the end of the decade.`,
grad:`### Why
2D DRAM scaling is limited by (a) lithography (half-pitch ~11 nm class), (b) capacitor aspect ratio ~60–100:1 ([[dram-capacitor-aspect-ratio]]), (c) rising refresh cost ([[dram-refresh]]). Going vertical raises bits per area without further pitch scaling.

### Approaches
| Approach | Idea | Players (public) |
|---|---|---|
| **Stacked-horizontal 1T1C** | Si/SiGe superlattice epitaxy (e.g., 100+ pairs), lateral cell etch; horizontal capacitors | imec (Si/SiGe 120-layer 300 mm epi, 2024), Samsung, SK hynix, Micron |
| **2T0C (IGZO)** | two oxide-semiconductor transistors with gate storage node; no capacitor; long retention | imec, Samsung, SK hynix, Kioxia |
| **Vertical channel + stack layers** | 4F² pillar replicated vertically | Samsung (VS-DRAM) |
| **Wafer-bonded stacking** | build cell layers separately, join with hybrid bonding ([[hybrid]]) | Samsung, SK hynix |
| **Floating-body (capacitorless 1T)** | NEO Semiconductor "3D X-DRAM" | start-up/IP licensor |

### Hurdles
- Epitaxial defects across 100+ pairs ( stress/strain, thickness control), bowing.
- Lateral etch (selective SiGe removal) and lateral capacitor/bit-line formation.
- Staircase contacts for word lines; many lithography-aligned steps.
- Thermal budget and ability to match cell capacitance with horizontal capacitor geometry.
- **Cost:** DRAM wafers need ~> $\\sim$ 100+ layers to out-compete 2D economics.
- Speed: IGZO transistors mobility ~10–40 cm²/V·s vs Si, which may slow access (acceptable for capacity tiers).

### Timeline (as of 2026)
Conference demonstrations 2024–26 (VLSI/IEDM: 16-layer stacked DRAM by Samsung/SK hynix, 3D arrays by imec). Public statements place commercial 3D DRAM at around 2028–2030+ (est.), with 4F² VCT bridging. Related: [[dram-4f2-vct]], [[hbm-dram-die]].`,
deep:`### Economics of stacking
Bit cost scales as wafer cost over bits per wafer. In 3D, bits per area grow with the layer count $N_L$, while process cost grows as $C_0+N_L c_L$ (per-layer epitaxy and deposition) plus *shared* steps whose cost does not scale with $N_L$. 3D NAND wins because its dominant step, the channel-hole etch, is shared across all layers. In 3D DRAM the lateral cell formation (selective SiGe removal, capacitor and bit-line formation) is per-layer, not shared, so the cost advantage appears only at high layer counts (order 100, est.).

### Charge budget for horizontal cell
Horizontal capacitor in the layer plane has limited area (layer pitch ~ 30–50 nm): capacitance $C\\approx\\varepsilon_0\\kappa A/t$ with lateral length $\\sim$ 100–200 nm and height $\\sim$ 30 nm gives only $\\approx$1–3 fF at EOT 0.5 nm; sense margin $\\Delta V\\propto C_S/(C_S+C_{BL})$ requires reducing $C_{BL}$ via short bit lines (vertical BL pillars). Therefore many 3D concepts use **capacitor-less** gain cells or high-κ + vertical BL shortening.

### 2T0C gain cell
Write transistor W charges storage node SN (gate of read transistor R). Readout: the current through R depends on stored $V_{SN}$ (non-destructive, with gain), with IGZO $I_{off}\\sim10^{-19}$–$10^{-21}$ A/µm so retention of $>10^3$ s with SN capacitance of ~0.5 fF: $t=C\\Delta V/I=0.5\\times10^{-15}\\times0.3/10^{-20}\\approx 1.5\\times10^{4}$ s (with ideal off-current). BEOL-compatible temperatures (<400 °C) allow monolithic layering over logic or periphery.

### Frontier
- **IGZO/ ITO / IWO channel** materials: instability (hydrogen, oxygen vacancy), BTI-like reliability.
- **DRAM-on-logic hybrid-bonded** (e.g., SK hynix/ Samsung "3D DRAM on base logic") for HBM successors.
- **Open problem:** reaching 16 Gb/mm²-class density at yields that match 2D DRAM in cost-per-bit by ~2030.

### Players and statements (public, as of 2026)
Samsung described stacked "VS-DRAM" and IGZO concepts at VLSI/IEDM; SK hynix published vertical-gate 3D DRAM results with an IGZO transistor; Micron has patents on 3D DRAM with horizontal cells; imec grew 120-layer Si/SiGe epitaxial stacks on 300 mm wafers (2024). Start-ups such as NEO Semiconductor propose floating-body 3D cells. Timelines are deliberately cautious, consistent with commercial availability late in the decade (est.).`}
});

N({id:'row-hammer',parent:'dram',ord:15,title:'Row hammer and DRAM disturbance',short:'Repeatedly opening one DRAM row flips bits in adjacent rows; a physical consequence of scaling that is now mitigated in silicon.',tags:'Rowhammer row hammer TRR RFM PRAC DDR5 disturbance victim row security ECC',
levels:{
simple:`In DRAM, rows of cells sit very close together. If a program opens and closes one row thousands of times in a row, electrical disturbance leaks into the neighbouring rows and can flip bits there, even though the program never touched them. In 2014 researchers showed this could be used to break into computers, which turned a reliability quirk into a security issue called Rowhammer.

As DRAM shrank, the number of hammerings needed dropped from hundreds of thousands to tens of thousands. Memory makers now add counters and extra refresh to catch hammered rows, and the newest DDR5 standard includes explicit support for it.`,
grad:`### Mechanism
Activating (ACT) a row toggles its wordline. The neighbours (victims) experience: 
- **Capacitive/ electromagnetic coupling** between adjacent wordlines,
- **Carrier injection and trapping** at the access-transistor channel/ isolation edges (electrons injected by the active gate into the substrate then drift into neighbours' junctions), 
- **Passing-gate** coupling to the storage node.
Charge in a victim cell leaks faster, so a bit flips *before* the next refresh.

### Thresholds
**HC_first** (activations to first flip): DDR3 ~ 139 k (2014); DDR4 ~ 20–50 k; LPDDR4 ~ 4.8–10 k; newer sub-20 nm parts <5 k (studies by ETH/SAFARI, Google, est.). Double-sided hammering (aggressors on both sides) halves counts.

### Mitigations
| Level | Mechanism |
|---|---|
| DDR4 | **TRR** (target row refresh), proprietary, defeated by TRRespass, Blacksmith |
| DDR5 | **RFM** (refresh management commands), on-die ECC |
| DDR5 JESD79-5C (2024) | **PRAC** (per-row activation counting) with **Alert Back-Off** |
| Controller | probabilistic neighbour refresh (PARA), Graphene/Hydra counters |
| System | ECC (does not stop multi-bit flips: ECCploit), higher refresh rate |

### Attack and impact
Privilege escalation (Project Zero 2015), JavaScript attacks, cloud co-tenant attacks, GPU DRAM (GPUHammer 2025), and ML model bit-flip attacks.

### Scaling connection
Disturbance grows as cell spacing shrinks, cell vertical dimension and gate-to-gate coupling increase (e.g., [[dram-4f2-vct]]). Vendors tune isolation (gate-to-gate shield, work function), but mitigation is fundamentally a refresh-bandwidth cost ([[dram-refresh]]).

### Why it is hard to fix
Mitigations either spend refresh bandwidth, spend area on counters, or lengthen row-cycle timings, all of which cost performance. Because DRAM vendors treat trackers as proprietary, researchers repeatedly broke TRR with new access patterns (TRRespass 2020, Blacksmith 2021, half-double 2021). The standardised DDR5 counters aim to give guarantees that do not depend on secret designs.`,
deep:`### Physical model
Victim storage-node charge loss during $N$ aggressor activations. Each ACT couples a pulse of amplitude $\\Delta V_{wl}$ (from $V_{PP}$ ~ 2.5–3 V to negative $V_{BB}$) with rise/fall transitions. Electron injection from the aggressor channel region (when the aggressor wordline is high and its channel is inverted, electrons exist in the neighbour region) drifts in the substrate: probability of capture by the victim's n⁺ node $p_{cap}$; per-activation charge loss $\\delta Q=p_{cap}q\\,N_e$. Flip when 
$$N\\,\\delta Q\\ge C_S\\,\\Delta V_{margin}\\,-\\,I_{leak}\\,t,$$
so $HC_{first}\\propto C_S/\\delta Q$, decreasing with scaling as $C_S$ (and margin) shrink while $\\delta Q$ per ACT does not fall equally, and when rows are closer. Data show $HC_{first}$ ~ halving each node (DRAM generation) 2014–2020, then partially recovering due to design changes.

### PRAC
Each row has a counter incremented during precharge (read-modify-write inside the array: increases tRP/tRC by ~ 15–20%); when count exceeds threshold $N_{BO}$, device asserts ALERT, controller issues RFM commands to refresh victims. Security argument: guaranteed bound on activations with threshold ~ 1 k–4 k. Performance cost from lengthened timings ≈ 5–10% on average (study estimates).

### Frontier
- **In-DRAM trackers with provable guarantees** (e.g., MINT, ProTRR).
- **Row-press** (long row open time) and **combined** attacks reduce thresholds further.
- **3D/4F² designs** may worsen coupling; IGZO cells have no substrate injection and are potentially hammer-free.
- Open problem: ever-lower thresholds (<1 k) vs refresh budget.

### Cross-links to system security
Row hammer exploits require knowledge of physical address-to-row mapping, which memory controllers obscure with hashing, but reverse-engineering tools recover it. ECC memory makes exploitation harder but not impossible. Cloud providers mitigate by isolating tenants and using hardware with PRAC support; GPU-memory variants (GPUHammer) showed the issue extends to GDDR6, and HBM stacks require equivalent protection in their base-die logic.

### Outlook
Future DRAM generations will likely integrate per-row counters and hardware-managed refresh as standard, adding a few percent of area and a small performance cost as the price of keeping disturbance errors in check.`}
});

N({id:'hbm-dram-die',parent:'hbm',ord:10,title:'HBM DRAM core dies and TSV stacks',short:'A very wide, slow interface built from 8-16 thinned DRAM dies joined by thousands of through-silicon vias.',tags:'HBM3E HBM4 DRAM die TSV stack 12-high 16-high MR-MUF TC-NCF bandwidth channels pseudo-channel',
levels:{
simple:`High-bandwidth memory is ordinary DRAM re-engineered for width instead of speed. Instead of a narrow, fast 64-bit bus, an HBM stack offers a 1,024-bit (HBM3E) or 2,048-bit (HBM4) interface running at moderate speed, which delivers over a terabyte per second from one stack.

To achieve that, 8 to 16 DRAM dies are thinned to a fraction of a hair's width and stacked, connected by thousands of vertical copper-filled holes called through-silicon vias. The stack sits right next to the AI processor on a silicon interposer. HBM is the most profitable and hardest-to-make memory product today, and each stack uses far more silicon than the same capacity of ordinary DRAM.`,
grad:`### Structure
- **Core DRAM dies:** 8-high (HBM3E 24 GB), 12-high (36 GB), **16-high** (HBM4/4E, up to 64 GB with 32 Gb dies). Each die made on the leading DRAM node (1b/1c-class).
- **TSVs:** thousands of Cu-filled vias, a few µm diameter at ~40–55 µm pitch (est.), through ~30–50 µm-thin dies.
- **Microbumps / bonding** between dies; **base (logic) die** at the bottom ([[hbm-base-die]]).
- **Interface:** HBM3E: 1,024 I/O, 9.2–9.8 Gb/s/pin → ~1.2 TB/s; **HBM4 (JEDEC 2025): 2,048 I/O, up to 8 Gb/s spec, ~2 TB/s**, 32 channels; vendors sampled faster pin speeds (10 Gb/s+; est.).

### Why HBM costs more per bit
- **Die size:** wide I/O, many TSVs and redundancy → larger area per Gb than DDR5 (est. ~1.5–2x die area per bit).
- **Yield stack:** multiply known-good-die yield across 8–16 dies + bonding; stack yield est. 60–80%.
- **Thinning, TSV and test:** adds steps; **trade ratio** ~3x wafer capacity per bit vs DDR5 (est., industry/analyst estimates).
- **Height limit:** JEDEC package height 720 µm (HBM3) → 775 µm (HBM4), forcing thinner dies/gaps for 12–16 high.

### Bonding technologies
| | Method | Used by |
|---|---|---|
| **MR-MUF** (mass reflow molded underfill) | reflow bump join then liquid epoxy mould fill; better thermal dissipation, high yield | SK hynix |
| **TC-NCF** (thermo-compression + non-conductive film) | each die pressed with film; very thin gaps | Samsung, Micron |
| **Hybrid bonding** (Cu-Cu, no bumps) | thinner stacks, lower thermal resistance; expected from 16-high / HBM4E–HBM5 | all three, in development ([[hybrid]]) |

### Thermal and power
Stack heat from upper dies must conduct through lower ones; ~ 100–110 °C junction limits; refresh doubles at >85 °C ([[dram-refresh]]). Memory power ~ 30–40 W/stack at HBM3E speeds (est.).

### Role in AI accelerators
Accelerators such as NVIDIA Blackwell/Rubin and AMD MI3xx attach 6–12 HBM stacks via CoWoS ([[cowos]], [[hbm]]).`,
deep:`### Bandwidth and energy
Peak bandwidth per stack $BW=N_{IO}\\cdot f_{pin}/8$. For HBM3E: $1024\\times9.6\\ \\mathrm{Gb/s}/8=1.23$ TB/s; HBM4: $2048\\times8/8=2.05$ TB/s (spec rate). I/O energy per bit scales with $C_{wire}V^2$; HBM's short interposer links (~1–3 mm) and low swing give ~ 3–4 pJ/bit (vs ~ 6–10 for DDR5 over PCB, est.). Core array access energy (~ 1–2 pJ/bit) is a growing share.

### Thermal-mechanical model
Heat flux through a stack of $N$ dies each with thermal resistance $R_{die}+R_{bond}$: $\\Delta T_{top}\\approx P\\,N\\,(R_{die}+R_{bond})$ per unit area. Underfill and bond line with $\\kappa\\approx 0.5$–$1$ W/m·K and 20–30 µm gaps (bumps) dominate: $R_{bond}\\approx t/\\kappa=25\\ \\mu\\mathrm m/1$ → $2.5\\times10^{-5}$ m²K/W per interface, so 12 interfaces ≈ $3\\times10^{-4}$ m²K/W; at 20 W/cm² (2×10⁵ W/m²) ΔT ≈ 60 K — explaining why bond-line thinning (hybrid bonding with ~1 µm interface, $\\kappa$≈1.4 oxide + Cu pillars) is critical, and why MR-MUF's thermally enhanced fill (higher κ) helped SK hynix.

### TSV stress and keep-out
Cu expands more than Si, so after the ~250 °C fill/anneal cycle the thermal-mismatch stress near a TSV is $\\sigma\\sim E\\,\\Delta\\alpha\\,\\Delta T/(1-\\nu)$, of order a few hundred MPa for $\\Delta\\alpha\\approx13$ ppm/K. That stress shifts nearby transistor mobility and $V_T$ ([[mobility-strain]]) and forces keep-out zones of a few µm around each TSV, reducing usable die area.

### Test and repair
Each die has redundancy (TSV spare lanes, row/column repair); stacks use built-in self-test and "known-good-stack" screening; interface margining at high speeds is limited by interposer channel loss and crosstalk.

### Frontier
- **HBM4E/HBM5**: 16–20-high stacks with hybrid bonding, custom base dies, 3D logic-on-memory.
- **Wider "HBM-like" LPDDR (SOCAMM, HBF high-bandwidth flash)** for capacity tiers.
- **Open problem:** removing heat from 16+ high stacks, maintaining yield and meeting height limits.

### Supply-side implications
Each HBM3E 12-high stack contains 12 DRAM dies plus a base die and uses roughly 3x the wafer area per bit as DDR5 (est.), so HBM growth reduces commodity DRAM output. Advanced packaging capacity (CoWoS) and TC-bonder availability were bottlenecks through 2024–25. Because qualification with accelerators takes 6–12 months, supplier share shifts slowly, and yield learning in bonding is a competitive advantage.`}
});

N({id:'hbm-export-controls',parent:'hbm',ord:12,title:'HBM and advanced-memory export controls',short:'US rules since Dec 2024 restrict HBM sales to China and the tools to make advanced DRAM and 3D NAND there.',tags:'HBM export controls BIS 3A090 memory bandwidth density China CXMT YMTC 18nm DRAM 128 layer NAND VEU Samsung SK hynix',
levels:{
simple:`High-bandwidth memory is a key ingredient in AI accelerators, so the US government treats it as a strategic export. Since December 2024, selling top-end HBM to China requires a licence. Earlier rules, from October 2022, already limited the equipment that could be used in China to make advanced DRAM and many-layer flash memory.

The goal is to slow China's AI chip supply and its memory makers' progress. The effects fall on both sides: Korean and American memory companies have large China fabs and customers, so exemptions and licences get negotiated year by year, and Chinese firms such as CXMT race to build HBM of their own.`,
grad:`### Rule timeline (US BIS, EAR)
- **Oct 7, 2022:** controls on tools and US-person support for: advanced logic (≤16/14 nm non-planar), **DRAM ≤18 nm half-pitch**, and **NAND with ≥128 layers**; YMTC added to the Entity List in Dec 2022.
- **Oct 17, 2023:** tightened; expanded to more countries, revised performance thresholds for AI chips.
- **Dec 2, 2024:** new controls on **HBM** (new ECCN **3A090.c**): HBM with memory bandwidth density above 2 GB/s/mm² (covers HBM2E and above) requires a licence for China and arms-embargoed destinations; plus 24 types of SME, 3 software tools, ~140 entity-list additions, expanded FDPRs. Exceptions cover HBM already integrated in permitted chips.
- **2025:** status of **Validated End User (VEU)** authorisations for Samsung (Xi'an NAND) and SK hynix (Wuxi DRAM, Dalian NAND) was revoked effective end-2025 (announced Aug 2025); BIS then moved to annual licensing allowing maintenance but not capacity/technology upgrades (reported).
- **Jan 2025 foundry due diligence rule** (adds scrutiny of 16/14 nm and below logic for AI), and AI diffusion rule (rescinded May 2025).

### Who is affected
| Actor | Impact |
|---|---|
| SK hynix, Samsung, Micron | cannot ship HBM3+/HBM4 to Chinese AI firms; Chinese fabs of Korean firms limited to existing node/tools |
| Chinese AI chip makers (Huawei, Cambricon, etc.) | stockpiled HBM2E/HBM3 in 2024; rely on domestic HBM efforts |
| CXMT | developing HBM3 (target ~2026); constrained by tool access (3D stacking/TSV and EUV-free 1z-ish DRAM) |
| Tool vendors (AMAT, Lam, KLA, TEL, ASML) | China sales declines in memory segments |

### China's response
Domestic substitution drive (Big Fund III, 2024: ~RMB 344 bn), HBM development at CXMT and packaging by Tongfu/ JCET/ Huawei; claims of domestic HBM announced by Huawei (2025; specifics not independently confirmed).

### Open issues
Enforcement (smuggling, shell-company stockpiling), allied alignment (Netherlands, Japan), and the definition thresholds, since memory bandwidth density can be reached by unregulated products.`,
deep:`### Control parameter
Memory bandwidth density is bandwidth divided by package area, with a threshold of 2 GB/s/mm² chosen to capture HBM2E and above while excluding DDR, LPDDR and GDDR. Rough check (package areas est.): an HBM3E stack gives ~1.2 TB/s over ~100–120 mm², i.e. ~10 GB/s/mm², well above the threshold; a GDDR7 chip at ~0.1–0.15 TB/s over ~150 mm² is below 1 GB/s/mm².

### Technology thresholds as chokepoints
- **Advanced DRAM tools:** EUV for 1b/1c layers is already blocked by Dutch rules; DUV immersion multipatterning allows ~ 16–18 nm (1y/1z-class) so CXMT's G3/G4 (16–17 nm class) was achieved with DUV and stockpiled tools; bits-per-wafer penalty vs EUV flows, yields unknown.
- **HBM-specific tools:** TSV etch, wafer thinning/ temporary bonding, TC bonders (Hanmi, ASMPT, Hanwha, Shinkawa; Korean/Japanese/Singaporean), and test equipment (Advantest, Teradyne). Controls on these 'non-US' tools depend on FDPR and national controls.
- **Packaging:** advanced packaging of HBM2E+ stack at Chinese OSATs depends on imported TC bonders.

### Strategic dynamics
HBM supply tightness in 2024–26 (all three vendors sold-out; 2026 allocations) means the licence regime interacts with market allocation: China-based buyers can get older HBM2E/HBM3 pre-ban inventory or domestic parts. Over time, Chinese HBM3-class output (CXMT/Huawei/ Tongfu) with lower yield and bandwidth is expected to supply domestic accelerators (est.).

### Open questions
Whether VEU-style exemptions persist for Korean fabs; whether controls extend to HBM4-class base-die logic foundry services; US–China trade negotiations periodically adjust the regime (e.g., 2025 truce items).

### What to monitor
(1) Whether BIS revises the memory-bandwidth-density threshold or adds HBM4-specific definitions; (2) the licence terms for Korean fabs in China; (3) Chinese HBM3 volumes and quality; (4) allied alignment on bonding and thinning tools; (5) enforcement actions on transshipment of HBM through third countries. Each can change effective supply for Chinese AI accelerators, which today depend on pre-ban inventory and limited domestic output.`},
policy:{who:`HBM supply: SK hynix (largest: 57–64% through 2025, ~50% in 2Q26, per Counterpoint), Samsung (~33%) and Micron (~18%) in 2Q26 (shares vary by source). HBM is sold out through 2026 per company statements.`,choke:`HBM requires leading-edge DRAM (1b/1c), TSV and thinning, thermo-compression bonding, a logic base die (TSMC/Samsung) and CoWoS-class interposer packaging; each step is concentrated in a few firms.`,china:`CXMT is developing HBM3 (reported targets for 2026); Huawei announced in-house HBM (HiBL 1.0, HiZQ 2.0) in Sept 2025 (performance claims not independently confirmed). Chinese packaging houses (Tongfu, JCET) and equipment makers are building TSV and bonding capability.`,controls:`US EAR ECCN 3A090.c (HBM, Dec 2024), 3B001/3B090 SME controls, Entity List (YMTC since Dec 2022; CXMT status see [[cxmt]]); foreign direct product rules; Korean fabs in China operated under VEU until end-2025, then licence arrangements.`}
});

N({id:'nand-charge-trap',parent:'nand',ord:10,title:'Charge-trap flash cell',short:'3D NAND stores bits as electrons trapped in a silicon-nitride layer wrapped around a vertical channel.',tags:'charge trap flash CTF SiN ONO floating gate 3D NAND TLC QLC PLC cell threshold voltage read disturb retention',
levels:{
simple:`A flash cell is a transistor with an extra, electrically isolated place to park electrons. Parked electrons shift the voltage needed to turn the transistor on, and that shift records the bit. Old flash used a conducting plate (floating gate) as the parking spot. In 3D NAND the spot is a thin insulating layer of silicon nitride that holds electrons in tiny defects, called traps, spread through the layer.

Because the electrons are held in separate traps, a pinhole in the surrounding insulator does not drain everything at once, and the layer wraps neatly around a vertical tube, which is how hundreds of cells can be stacked in a column.`,
grad:`### Cell structure
Vertical channel hole, concentric layers outward from the centre:
**poly-Si channel (macaroni, ~ 8–10 nm) → tunnel oxide (SiO₂ or ONO, ~ 3–6 nm) → charge-trap SiN (~5–6 nm) → blocking oxide (SiO₂/Al₂O₃) → metal control gate (W; Mo emerging; [[molybdenum-interconnect]])**. Wordlines are the horizontal metal plates between oxide layers; the cell is the intersection.

### Operation
- **Program:** Fowler–Nordheim tunnelling of electrons from channel into SiN traps at +18–25 V (ISPP in 0.2–0.5 V steps).
- **Erase:** hole injection (GIDL-assisted) or reverse tunnelling, block-level.
- **Read:** apply reference voltages to select WL, pass voltage (~6–8 V) on others; sense current (page = 16 KB).
- **Bits per cell:** SLC 1, MLC 2, **TLC 3 (8 levels)**, **QLC 4 (16)**, PLC 5 (32, research/early product). Each added bit halves the margin and cuts endurance (TLC ~ 3 k, QLC ~ 1 k P/E cycles, est.).

### Why CTF replaced floating gate
- Thin, vertical, easily conformal, ALD-formable; no gate-to-gate coupling between neighbouring floating gates.
- Lower program voltage; scalable at small cell volume.
- Drawbacks: **charge loss/lateral spreading** of trapped electrons along the SiN (retention), **de-trapping** at high temperature, worse program/erase window drift, read disturb.
(Micron/ Intel used floating gate in 32–96-layer generations; Micron moved to CTF with 176-layer. YMTC/Samsung/SK hynix/Kioxia: CTF.)

### Reliability and controller
Raw bit error rate (RBER) 10⁻³–10⁻² for QLC; LDPC ECC, read-retry, read-offset tables, wear levelling; controller design is part of the product ([[nand-layer-count]]).

### Typical figures
Page size is ~16 KB, block size tens of MB, program time ~0.4–0.7 ms and block erase a few ms (est., TLC); these ratios shape controller firmware and write amplification.`,
deep:`### Electrostatics
Threshold shift from trapped areal charge $N_t$ in the nitride, to first order,
$$\\Delta V_T\\approx -\\,q\\,N_t\\Big(\\frac{t_{blk}}{\\varepsilon_{blk}}+\\frac{t_{N}}{2\\varepsilon_{N}}\\Big)$$
for a charge sheet at mid-nitride. With $N_t\\sim10^{12}$ cm⁻² this gives a few volts, enough for 8–16 well-separated states. In a cylindrical geometry, the field at the channel is amplified (curvature), which improves program efficiency and reduces blocking-oxide field, a key advantage of gate-all-around cell geometry.

### Trap physics
SiN has bulk traps at ~1.0–1.6 eV below the conduction band (Si-dangling bonds, $\\equiv$Si• centres; N–Si bonds). Retention loss through trap-to-band thermal emission (Poole–Frenkel; rate $\\propto\\exp(-E_t/kT)$), trap-to-trap hopping (lateral spread), and back-tunnelling through thin tunnel oxide: each contributes to charge loss; high-temperature storage tests at 85–125 °C for years.

### Window closure at high layer count
With tier thickness shrinking (wordline thickness ~ 20–30 nm), the cell-to-cell interference and fringing increase; channel current falls due to long polysilicon strings (series resistance of ~300+ cells; channel mobility in poly-Si only ~ 10–50 cm²/V·s and with grain boundary scattering) — read current $I_{cell}\\sim$ 50–100 nA, so sensing time increases. Strings are thus split into decks and use ([[nand-string-stacking]]) with high-mobility channel research (single-crystal-like, laser-annealed poly, oxide semiconductors).

### Frontier
- **PLC (5 bit/cell) and QLC for AI storage**; margin requires finer ISPP, cell-level compensation.
- **Ferroelectric NAND** (HZO FeFET, low program voltage ≤ 5–6 V) [[ferroelectric-memory]].
- **Open problems:** trap-density engineering, high-κ blocking dielectrics (Al₂O₃ → HfO₂/La₂O₃), and ever-longer channel strings.

### Cell-level benefits recap
The cylindrical charge-trap geometry increases the electric field at the channel and lowers it at the blocking oxide, allowing lower program voltages and good erase efficiency. It also enables replacing the control gate with metal (W or Mo) via replacement-gate processing and avoids the interference between neighbouring floating gates, which was a limiting factor at 15–20 nm planar nodes. These advantages sustained the 3D NAND scaling from 24 to 300+ layers.`}
});

N({id:'nand-layer-count',parent:'nand',ord:11,title:'3D NAND layer count race',short:'From 24 layers in 2013 to over 300 in 2025: wordline pitch, aspect-ratio and stress limit how tall a stack can go.',tags:'3D NAND layers 321 layer 286 332 BiCS10 V9 V10 hole etch aspect ratio wordline pitch cryogenic etch Mo wordline',
levels:{
simple:`Planar flash ran out of shrinking room around 2013, so makers started stacking memory cells vertically, like floors in a skyscraper. Samsung's first 3D NAND had 24 layers. Today the leading chips have well over 300, with 400-plus layers announced for the next generation.

Each added layer raises the density, but making them gets harder: the holes etched through the stack are like needles pushed through a book 15 microns tall, and the stack wants to bend and crack from built-in stress. Every few years the layer count jumps, and each jump pushes new etch tools, new metals and new ways of stacking.`,
grad:`### Timeline (vendor claims; layer counts and dates are as announced)
| Year | Milestone |
|---|---|
| 2013 | Samsung V-NAND 24 layers |
| 2016–17 | 48 → 64 layers; QLC |
| 2019–20 | 96 → 128 layers (US BIS threshold of 128 in 2022 rule) |
| 2022 | 176 → 232/238 layers (Micron, YMTC, SK hynix) |
| 2023–24 | 218 (Kioxia BiCS8), 236, 276 (Micron G9), 286 (Samsung V9), 321 (SK hynix, announced Nov 2024) |
| 2025 | Kioxia BiCS10 332 layers; SK hynix 321-layer in production; Samsung V10 (~400+) planned; YMTC reported ~ 270–300+ layers (est.) |

### Physical limits
- **Stack height:** layer pitch ~ 40–60 nm per tier (SiO₂ ~ 25–30 nm + WL ~ 20–30 nm, est.); 300 tiers ≈ 12–18 µm. Wafer bow and cracking from stress.
- **Channel-hole etch:** aspect ratio >60:1 per deck, hole diameter ~ 100 nm at the top to 70 nm at the bottom; profile bow, twist and CD control ([[hare]]; Lam Cryo, TEL cryogenic etch ~ −60 °C, HBr-based chemistries).
- **Wordline resistance:** thinner WL with W barrier; **Mo** ALD reduces resistance ([[molybdenum-interconnect]]).
- **Poly-Si channel conductivity** limit with 300+ cells in series.
- **Staircase** contact area and **periphery** area penalty.
- **Lateral cell scaling:** hole pitch shrinking and X/Y.

### How to go taller
1. **Reduce tier pitch** (thinner oxide and WL; costs reliability).
2. **String stacking** (decks) ([[nand-string-stacking]]).
3. **Shift periphery** off the array ([[nand-cmos-bonding]]).
4. **Increase bits/cell** (QLC/PLC).
5. **Lateral scaling** with 4+ planes and more hole density.

### Economics
Bit-cost per generation falls 20–30%, but capital intensity per wafer rises sharply with etch and deposition steps; **layer count alone is no longer the metric**, but density in Gb/mm² (e.g., ~ 20–28 Gb/mm² in 2025 products, est.) and I/O speed matter.`,
deep:`### Etch physics of the channel hole
Ion-enhanced etching in HAR features: etch rate falls with aspect ratio $AR$ due to Knudsen transport of neutrals and ion shadowing/charging: $ER\\propto (1+AR/AR_0)^{-1}$ (ARDE). Differential charging of the mask and sidewalls deflects ions, producing hole twisting; higher-energy ions (~ 10 kV pulsed bias in Lam's Vantex-class) and cryogenic wafer temperature improve passivation, and etch of ONON/OPOP mold (oxide/nitride or oxide/poly) with $C_4F_8$/HBr/NF₃ mixtures. A **hole of AR 80** at 100 nm top CD means ~ 8 µm depth per etch step; at 15–18 µm total stack, either one etch of AR~150 (research) or two decks.

### Stress and wafer bow
Film stress accumulates: oxide (compressive) and nitride/W (tensile) alternate. Bow $\\propto \\sigma_{film}\\,t_{film}/(E\\,t_{wafer}^2)$; with ~15 µm of stack and σ ~ ±300 MPa wafer bow reaches hundreds of µm; mitigations include backside films, stress-balanced mold, and **wafer bonding of two half-wafers** (cell-on-periphery).

### Channel and sensing
String resistance $R_{str}\\approx N_{cell}\\,\\rho_{ch}L_{cell}/A_{ch}$ with poly-Si thin film $\\rho$ high (hundreds of Ω·cm effective at low carrier density); typical cell current ~ 100 nA at ~ 300 layers, sensing integration time ∝ $C_{BL}\\Delta V/I_{cell}$; bit-line capacitance adds. Hence bit-line count (plane parallelism) and page size scale, and read latency stays ~ 40–60 µs (TLC).

### Frontier
- **400–1,000-layer roadmaps** (Samsung's stated ambition: 1,000 layers by ~2030; est.), requiring: single-crystalline-like channels, Mo-WL, thinner dielectrics, and hybrid-bond stacking of multiple cell wafers (Kioxia/SanDisk, Samsung).
- **Open problems:** cumulative stress/defectivity yield, string current, and the cost curve beyond 400 layers.

### Layers are not the whole story
Two vendors with equal layer counts can differ by tens of percent in bit density because of hole pitch, staircase area, bits per cell and plane count. Reported 2025 densities ranged from roughly 20 to 28+ Gb/mm² for TLC/QLC products (est.). Performance metrics also differ: interface speeds of 3.6–4.8 GT/s, program times of several hundred µs, and read latencies of tens of µs. Customers choose by cost per bit, reliability, and controller ecosystem, as well as layer counts.`}
});

N({id:'nand-string-stacking',parent:'nand',ord:12,title:'String stacking (multi-deck NAND)',short:'Building the NAND stack in two or three decks, each with its own channel-hole etch, to keep the hole aspect ratio manageable.',tags:'string stacking deck dual-deck triple-deck plug interdeck alignment channel hole 3D NAND',
levels:{
simple:`Etching a single hole through 300 layers of material is nearly impossible, since a hole that deep and narrow wanders off course. So makers build the stack in sections called decks. They deposit about 100 layers, etch holes through them and fill them with a temporary plug, then deposit the next deck on top, etch again, and finally clear the plugs so the channel runs continuously through all decks.

The trick is lining up each deck's holes with the one below to within a few nanometres. Two decks became the norm at 128 to 200 layers, and three decks appear at 300 or so.`,
grad:`### Process (e.g., dual-deck)
1. Deposit lower mold stack (ONON alternating SiO₂/SiN, ~ 100–150 pairs).
2. Etch lower channel holes ([[hare]]); fill with **sacrificial plug** (poly-Si or carbon) and planarise (CMP).
3. Deposit upper deck stack.
4. Etch upper holes aligned to the plugs (overlay ≲ 10–20 nm).
5. Remove plugs, deposit memory layers (blocking, SiN trap, tunnel oxide, channel) through the full hole by ALD/CVD.
6. Slit etch, replace SiN with W/Mo wordlines (replacement gate), staircase, contacts.

### Typical decks (public, approximate)
| Vendor | Layers | Decks |
|---|---|---|
| Micron | 176 → 232 → 276 | dual deck |
| SK hynix | 238 → 321 | 3 plugs (triple) at 321 |
| Samsung | V8 236 / V9 286 | double stack |
| Kioxia | 218 (BiCS8), 332 (BiCS10) | multi-deck + CBA |
| YMTC | 128 (single-deck 64+64) → 232 | dual deck + Xtacking |

### Trade-offs
| | Single deck | Multi-deck |
|---|---|---|
| Hole aspect ratio | high | per-deck lower |
| Alignment | none | critical |
| Cell uniformity | gradient | step at interface |
| Cost | fewer steps | extra deposition/etch/CMP cycle |
| Interdeck channel resistance | none | junction resistance and defects |

### Interdeck issues
- **Bowing/offset** at the junction produces constricted channel; bad for read current.
- **Interface cells** (dummy layers) wasted at each deck join.
- **Vt profile** varies per deck; controllers calibrate by WL group.
- **Stress** at interface causes cracking.

Layer-count context: [[nand-layer-count]]. Alternative: wafer bonding ([[nand-cmos-bonding]]).`,
deep:`### Overlay budget
Top-deck hole must land on the plug top with offset $\\delta$; the effective channel cross-section at the junction is the lens-shaped overlap of two circles of diameter $D_{j}$:
$$A_{overlap}=\\frac{D_j^2}{2}\\Big[\\cos^{-1}\\!\\Big(\\frac{\\delta}{D_j}\\Big)-\\frac{\\delta}{D_j}\\sqrt{1-\\Big(\\frac{\\delta}{D_j}\\Big)^2}\\Big]$$
For $\\delta/D_j=0.1$ the overlap area falls ~13% below the circle area $\\pi D_j^2/4$ (for a 65 nm junction diameter, $\\delta$ = 6.5 nm). Because string current is limited by the narrowest section in series, a few percent area loss translates into a measurable read-current decrease, hence overlay specs of ≲ 10 nm 3σ across 300 mm — a strong requirement for lithography (DUV immersion at ~ 2–3 nm overlay capability, but substantial added error from wafer stress distortion) ([[scanner]]).

### Wafer distortion
Deposited deck stress warps the wafer; the lithographic scanner must correct high-order distortions (CPE/ GridMapper); post-deck CMP planarity also affects focus.

### Thermal budget
Each deck repeats high-temperature steps (hole liner, poly crystallisation ~ 600–900 °C), subjecting lower deck structures to cumulative annealing; dopant diffusion in the junction/ SSL/GSL transistors is constrained.

### Frontier
- **Single-deck 300+ layers** with improved etch (cryo, pulsed high-voltage bias) lowers cost; the path chosen differs by vendor.
- **Wafer-bonded decks** (cell wafer 1 + cell wafer 2 + periphery wafer) with hybrid bonding eliminating plug/interdeck alignment from etch: bonding overlay ~ 100–200 nm tolerance with large pads.
- **Open problem:** cost-optimal deck count vs layer count; high-yield 3+ deck stacks with uniform cell current.

### Competitive choices
Samsung and SK hynix stay with in-line multi-deck on a single wafer, accepting overlay and etch complexity; Kioxia/SanDisk and YMTC use bonded wafers and thus multiple smaller stacks; Micron sits between. As layer counts pass ~400, a combination (two or three decks plus bonding of two array wafers) appears likely, with each vendor's mix reflecting etch tool capability, bonding yield, and capital intensity.`}
});

N({id:'nand-cmos-bonding',parent:'nand',ord:13,title:'CMOS under array and wafer-bonded NAND',short:'Moving NAND periphery under or bonded to the cell array: CuA, 4D PUC, Xtacking and CBA recover area and decouple process temperature.',tags:'CMOS under array CuA PUC COP Xtacking CBA wafer bonding hybrid bonding periphery NAND YMTC Kioxia Samsung',
levels:{
simple:`A NAND chip has two parts: the stacked memory cells and the control circuitry (decoders, page buffers, sensing) around them. At first the circuitry sat beside the cells, wasting up to a third of the chip. Micron and Intel put it underneath the cells instead, then others followed.

China's YMTC went further in 2018 with Xtacking: make the memory wafer and the circuitry wafer separately, each on its own best process, then glue them face to face with thousands of tiny copper joints. Kioxia and SanDisk later used a similar method, and Samsung is reported to follow for its next generation. It saves area and lets the control circuitry use more modern, faster transistors.`,
grad:`### Evolution
| Scheme | Name | First | Idea |
|---|---|---|---|
| Periphery beside array | planar peri | ≤ 2015 | array efficiency ~ 60–70% |
| Periphery under array | **CuA** (Micron/Intel 2016–17), **PUC / 4D NAND** (SK hynix 2018), **COP** (Samsung V6 +) | 64–96 layers | array efficiency ~ 80–90%; same wafer, periphery first then array |
| Separate wafers bonded | **Xtacking** (YMTC, 2018; 3.0 in 2022, 4.0 in 2024) | 64-layer | array wafer + periphery wafer joined by hybrid bonding |
| Bonded (Kioxia/SanDisk) | **CBA** (CMOS directly Bonded to Array), BiCS8 | 2023 | like Xtacking; array and CMOS on separate wafers |
| Samsung | reported adoption of bonding in V10 (2026) | | |

### Why bond?
- **Thermal budget:** array needs ≥ 800 °C steps that damage advanced periphery transistors in CuA; with separate wafers, periphery can use HKMG, FinFET-like or faster nodes (YMTC claim of ≥ 2.4–3.6 Gb/s interface).
- **Area:** array no longer partly shadowed by periphery → higher bit density.
- **Parallel manufacturing** cuts cycle time by ~ 20% (YMTC claim).
- **I/O speed** higher (up to 4.8 GT/s ONFI/Toggle).

### Hybrid bonding details
Cu pads in SiO₂ at ~ 1–3 µm pitch (est.), wafer-to-wafer bonding at room temperature (oxide) then 200–300 °C anneal for Cu expansion/ fusion ([[hybrid]]); alignment ~ 100–200 nm. Tens of thousands of bonds per die connect bit lines to page buffers, wordline drivers; the finished 3D NAND bonded wafer requires yield of both wafers (matching known-good-die mapping is impossible in W2W, so yield multiplication).

### Challenges
Bonding void defects, Cu dishing, wafer bow from the thick array stack (Si substrate thinning), contact and TSV formation, stress; high-density test and repair.

### Strategic angle
Hybrid bonding gave YMTC an edge (its bonding know-how) *and* a limited path around advanced tools constraints by mixing 128+ layer arrays with less-advanced periphery ([[ymtc]]).`,
deep:`### Array efficiency
Die area $A_{die}=A_{array}+A_{peri}+A_{staircase}+A_{pad}$. Array efficiency $\\eta=A_{array}/A_{die}$. For CuA, periphery lies below the array so $A_{peri}$ is hidden if $A_{peri}\\le A_{array}$; $\\eta$ rises from ~ 0.65 to 0.9; for wafer-bonded designs $\\eta$ is limited by the array itself and staircase (~ 5–10%). Bit density gain $\\approx\\eta_{new}/\\eta_{old}$ = 1.2–1.4x.

### Periphery transistor design
Page buffers/sense amps need low leakage at moderate voltage; high-voltage (20–25 V) pump and decoders need thick-oxide transistors (HV devices big, ~ 30–40% periphery area). In CuA, periphery must survive array thermal steps (so tungsten salicide, no low-k, limited dopant); in bonded schemes the periphery wafer is made *after* the array's thermal budget is done, allowing standard logic flows (28 nm HKMG-class), where analog/ HV options matter more than speed.

### Bonding interface
Bond strength from oxide covalent bonding ~ 1–2 J/m² after anneal. Cu–Cu diffusion bonding requires Cu pad recess ~ 3–6 nm (dishing) such that at anneal temperature Cu expands (CTE 17 ppm/K) to close the gap: $\\Delta h=\\alpha\\,h_{Cu}\\,\\Delta T\\approx17\\times10^{-6}\\times 500\\ \\mathrm{nm}\\times 250\\approx 2$ nm… with recess tolerance a few nm, tight CMP control (±1 nm) required.

### Frontier
- **Triple-wafer bonding** (2 arrays + 1 periphery, Kioxia/SanDisk roadmaps), **array-array bonding** for >1,000 layers.
- **Fine-pitch (sub-µm) hybrid bonding** for per-bit-line connections at 3D.
- **Open problem:** yield compounding in W2W bonding; handling stress at 300+ layers; supply chain for bonders (EV Group, TEL, Applied-Besi, SUSS).

### Cost and capital implications
Wafer bonding requires separate cell and periphery wafer flows, adding a bonding step to wafer cost. Because the periphery can use a mature node, capital intensity of the periphery falls, while array capacity is the limiting investment. Bonded designs also allow reuse of one periphery design across several array generations, easing time to market.

### Outlook
Expect nearly all high-end 3D NAND to use bonded or periphery-under-array designs, with bonding pitch scaling to enable page-buffer-per-bit-line architectures that raise bandwidth without raising power.`}
});

N({id:'emerging-memory',parent:'memory',ord:10,title:'Emerging non-volatile memories',short:'MRAM, ReRAM, FeRAM/FeFET and phase-change memory: embedded and storage-class alternatives to flash and DRAM.',tags:'emerging memory MRAM ReRAM FeRAM FeFET PCM storage-class memory eNVM embedded Optane',
levels:{
simple:`DRAM forgets without power and flash wears out and is slow to write. Researchers have spent decades trying to invent a memory that is fast, dense, durable and non-volatile. The leading candidates store a bit not as charge but as something else: the magnetic direction of a tiny magnet (MRAM), a conductive filament (ReRAM), the electric polarisation of a crystal (ferroelectric memory), or a crystalline versus glassy state of a material (phase-change memory).

None has replaced DRAM or flash at scale. But several are used today as embedded memory in microcontrollers, automotive chips and industrial devices, and some may find roles inside AI accelerators.`,
grad:`### Why they exist
- **Embedded flash stops scaling** below ~28 nm (high voltage, extra masks); eNVM replacements are needed for MCUs, automotive, IoT.
- **DRAM/NAND gap:** storage-class memory (Optane) was tried and discontinued.
- **In-memory compute** needs analog, resistive states.

### Comparison (typical, est.)
| | STT-MRAM | ReRAM | FeRAM / FeFET (HfO₂) | PCM |
|---|---|---|---|---|
| State | magnetic tunnel junction resistance | filament resistance | polarisation | amorphous/crystalline resistance |
| Write | ~10–50 ns, ~ 0.3–1 V | 10–100 ns, ~ 2–3 V | ~ 10–100 ns, 2–4 V | 50–500 ns, higher current |
| Endurance | 10¹⁰–10¹⁵ | 10⁵–10⁶ (up to 10⁹) | 10⁹–10¹² | 10⁶–10⁹ |
| Retention | 10 yr @ 125 °C (embedded) | 10 yr (85–125 °C) | 10 yr (limits) | 10 yr, drift |
| Cell | 1T1MTJ | 1T1R / 1S1R | 1T1C / 1T (FeFET) | 1T1R / 1S1R |
| Products | Everspin, Samsung/TSMC/GF eMRAM | TSMC, Weebit, Panasonic | Fujitsu, TI FRAM, GF FeFET | Micron/Intel 3D XPoint (ended 2022), ST ePCM |

### Where they fit
Embedded last-level cache/code storage (MRAM ≥ 22 nm), analog compute (ReRAM/PCM), ultra-low-power MCUs (FRAM), high-density storage-class memory (none surviving). Each is BEOL-integrable (low thermal budget) which is essential for logic integration.

### Obstacles
Competing with a $100B+ commodity (DRAM/NAND) cost curve; variability and selector devices for crossbar arrays; material integration (new elements in fab), and compatibility.

See [[stt-mram]], [[reram]], [[ferroelectric-memory]], [[pcm]].

### Selection rule of thumb
For embedded code storage choose MRAM or ReRAM; for ultra-low-power logging choose FRAM; for analog compute choose ReRAM or PCM; for cache replacement choose SOT-MRAM (research).`,
deep:`### Figures of merit
Required by application: **cell area** (DRAM 6F², NAND ~ 4F²/ bit-equivalent), **write energy** $E_w$, **endurance** $N_{cyc}$, **retention** $t_{ret}$, and **read margin**. A universal-memory candidate must satisfy: $E_w<$ 1 pJ/bit, $N_{cyc}>10^{15}$, $t_{ret}>10$ yr, area ≤ 6F² *and* a cheap selector — no candidate achieves all; trade-offs follow from the physics of switching: thermally assisted barrier crossing with $\\Delta=E_b/kT$:
$$t_{ret}\\sim\\tau_0\\,e^{\\Delta},\\qquad \\tau_0\\approx 1\\ \\mathrm{ns}$$
For 10 years ($3\\times10^8$ s) at 10⁻⁹ failure per bit, $\\Delta\\gtrsim 60$–$70$; but a barrier high enough for retention makes writing costlier (switching current ∝ Δ): the **retention–write trade-off**, central to MRAM and PCM. Ferroelectrics and ReRAM face different bottlenecks (depolarisation field; filament stochasticity).

### Crossbar and sneak paths
In a passive array of $N\\times N$ resistive cells, read margin falls as sneak currents rise; with a selector of nonlinearity $K=I(V)/I(V/2)$, the maximum array size $N_{max}\\propto K$ (roughly). Selector candidates: ovonic threshold switches (OTS, chalcogenide), MIEC, Schottky/oxide diodes; the Optane selector was an OTS.

### Frontier
- **MRAM:** SOT/VCMA-assisted switching, back-end-of-line cache replacement at 14–5 nm. 
- **FeFET/HZO** for high-density, low-voltage logic-compatible memory and 3D NAND replacement.
- **ReRAM/PCM analog in-memory computing** for inference.
- **Open problem:** a selector–memory pair with scalable 3D stackability (cross-point) at DRAM-class cost.

### Why adoption is slow
Replacing an incumbent memory requires not just superior physics but an order-of-magnitude cost advantage or a new function. DRAM and NAND are on steep learning curves with enormous installed capital; any new memory starts at tiny volume with high cost per bit. Niche adoption (embedded, radiation-hard, automotive, in-memory compute) provides the volume to improve, and the field's history (bubble memory, FeRAM, Optane) shows that technical success alone is insufficient.

### Outlook
Over 2026–2030 the likely sequence is wider eMRAM/ReRAM use in MCUs, SOT-MRAM or relaxed-retention STT as cache pilots, ferroelectric FeCap/FeFET in specialised memory, and PCM/ReRAM confined to analog accelerators; none is expected to displace mainstream DRAM or NAND in that window.`}
});

N({id:'stt-mram',parent:'emerging-memory',ord:0,title:'STT-MRAM and SOT-MRAM',short:'A magnetic tunnel junction whose resistance depends on relative magnetisation of two CoFeB layers; the leading eNVM in 22-28 nm.',tags:'MRAM STT SOT MTJ CoFeB MgO tunnel magnetoresistance TMR spin torque Everspin TSMC Samsung eMRAM',
levels:{
simple:`MRAM stores a bit in a magnet. A cell contains two tiny magnetic layers separated by a very thin insulating barrier. If both layers point the same way, electrons tunnel through easily and the cell has low resistance. If they point in opposite directions, tunnelling is harder and resistance is high. A current pulse can flip one of the layers, which writes the bit.

MRAM keeps data without power, writes fast and wears out very slowly. Foundries including TSMC, Samsung and GlobalFoundries offer it as embedded memory in chips built at 22 to 28 nanometres, replacing embedded flash.`,
grad:`### Cell
**Magnetic tunnel junction (MTJ):** reference (pinned) layer / MgO barrier (~1 nm) / free layer (CoFeB ~1.2–1.5 nm), perpendicular magnetic anisotropy (pMTJ) from CoFeB/MgO interface; synthetic antiferromagnet pinning. Pillar diameter 20–50 nm. Access transistor under the stack in BEOL (between metal 4–5).

### Read/Write
- **Read:** tunnel magnetoresistance $\\mathrm{TMR}=(R_{AP}-R_P)/R_P$ ~ 100–200+% at RT; sense current < write threshold.
- **Write (STT):** spin-polarised current through the MTJ exerts torque; critical current density $J_{c0}\\propto \\alpha\\,M_s\\,t_F\\,(H_k^{eff})/\\eta$; ~ 1–5 MA/cm², ~ 50–100 µA, 10–30 ns. 
- **SOT:** current in an adjacent heavy-metal/topological layer (W, Pt, Ta, BiSb) switches the free layer; 3-terminal; separates read/write path; sub-ns, endurance >10¹²; needs in-plane field assist or built-in asymmetry.

### Retention vs write
Thermal stability factor $\\Delta=E_b/k_BT=K_uV/k_BT$ must be ≥ 60 (10 year, embedded), ≥ 40 for cache-like relaxed-retention variants (lower write current).

### Industry
- **Everspin:** discrete 4–16 Gb-class (to 1 Gb perpendicular), 28 nm (GF).
- **eMRAM:** Samsung 28FDS (2019), 14 nm eMRAM; TSMC 22ULL (MRAM + RRAM), GlobalFoundries 22FDX, Intel 22FFL (STT-MRAM in production, 2018); automotive grade (-40 to 150 °C) challenging.
- **Challenges:** MTJ etch damage (ion-beam etch, IBE), sub-nm uniformity, 400 °C BEOL compatibility, magnetic immunity, large cell size (~ 25–40F²-class embedded), array yield and process cost.

### Future
Last-level cache replacement for SRAM (density 3–5× higher in some nodes), AI accelerators with non-volatile weights/activations.

### Where MRAM is used now
- Discrete: Everspin's industrial/aerospace parts and buffer memories in some enterprise SSD controllers.
- Embedded: automotive and IoT microcontrollers replacing embedded flash (28 nm and 22 nm), including wearable chips.
- Cache research: relaxed-retention STT or SOT variants as denser substitutes for part of the last-level SRAM cache at advanced nodes.`,
deep:`### Spin-transfer torque physics
Landau–Lifshitz–Gilbert–Slonczewski equation:
$$\\frac{d\\mathbf m}{dt}=-\\gamma\\,\\mathbf m\\times\\mathbf H_{eff}+\\alpha\\,\\mathbf m\\times\\frac{d\\mathbf m}{dt}+\\gamma\\,\\frac{\\hbar P\\,J}{2e\\,\\mu_0 M_s t_F}\\;\\mathbf m\\times(\\mathbf m\\times\\mathbf p)$$
with Gilbert damping $\\alpha\\approx0.005$–$0.01$ for CoFeB, spin polarisation $P\\sim0.5$–$0.7$, free layer thickness $t_F$, and polariser direction $\\mathbf p$. Precessional switching time $\\tau\\propto 1/(J/J_{c0}-1)$ — fast writes need $J\\gg J_{c0}$, stressing MgO (breakdown ~ 1.2–1.5 V, [[tddb]]). Thermally-assisted regime: switching probability $P_{sw}=1-\\exp[-t/\\tau_0\\exp(-\\Delta(1-I/I_{c0}))]$.

### Perpendicular anisotropy
CoFeB/MgO interface anisotropy $K_i\\approx 1$–$2$ mJ/m²: $K_{eff}=K_i/t_F-\\tfrac12\\mu_0M_s^2$; for $t_F\\lesssim1.5$ nm perpendicular easy axis. $\\Delta=K_{eff}t_FA/k_BT$ with $A$ the pillar area. Reported pMTJs reach $\\Delta\\sim40$–$70$ at 20–30 nm diameters (est.), so scaling below ~ 20 nm requires double-MgO free layers or new materials.

### TMR
Coherent tunnelling through crystalline MgO(001) filters $\\Delta_1$ Bloch states: TMR up to ~ 600% at RT in lab, ~ 150–250% in manufacturable pMTJ after 400 °C anneal.

### Frontier
- **SOT-MRAM** & **VCMA** (voltage-controlled magnetic anisotropy) for fJ writes.
- **Cache-class MRAM** at 5–14 nm logic (TSMC, Intel, Samsung research).
- **Open problems:** write error rate <10⁻⁹ at ns pulses, MTJ shrink below 20 nm with Δ ≥ 60, and process cost relative to SRAM.

### Process and integration details
The MTJ stack comprises ~30 films totalling ~20–30 nm deposited by PVD in cluster tools (Applied Materials, Canon Anelva), then patterned by ion-beam etch to avoid chemical corrosion of magnetic layers; encapsulation by SiN prevents oxidation; a ~400 °C anneal sets the crystalline MgO/CoFeB texture needed for high TMR. MTJ pillars are inserted between two metal levels, so back-end thermal budget and advanced-logic compatibility must be managed. Sensing margins are small: TMR of ~150% gives only a 2.5:1 resistance ratio before variability is subtracted.

### Write-error rate and ECC
Because switching is stochastic, the write-error rate follows $WER\\approx\\exp[-(t_p/\\tau)(I/I_{c0}-1)]$ for pulse width $t_p$; reaching $10^{-9}$ needs either long pulses or higher current, and on-die ECC absorbs residual errors. Energy per write is $E\\approx I^2R\\,t_p$, about 0.1–1 pJ for 10–30 ns pulses at ~50–100 µA and ~5 kΩ, which is an order of magnitude below flash but above SRAM. Magnetic-field immunity is a practical qualification item: embedded MRAM is specified to tolerate external fields of order 1,000 Oe-class with shielding, and thermal stability varies with temperature as $\\Delta(T)\\propto K_{eff}(T)V/kT$.`}
});

N({id:'reram',parent:'emerging-memory',ord:1,title:'Resistive RAM (ReRAM)',short:'A metal-oxide film switches between high and low resistance by forming and dissolving a conductive filament of oxygen vacancies.',tags:'ReRAM RRAM memristor HfOx TaOx filament forming set reset Weebit TSMC analog in-memory compute',
levels:{
simple:`A ReRAM cell is a thin metal-oxide film between two electrodes. When a voltage is applied, oxygen atoms shift and form a thread of defects that conducts electricity, switching the cell to low resistance. A reverse voltage breaks the thread and restores high resistance. The state stays until changed, so it is non-volatile.

ReRAM is simple, uses few extra masks and is cheap to add to a chip, so foundries offer it as embedded memory. Its drawbacks are variability from one cell to the next and limited endurance. Researchers like its analog behaviour for computing directly in memory arrays.`,
grad:`### Types
- **Valence-change (VCM/OxRAM):** HfOₓ, TaOₓ, TiOₓ; oxygen-vacancy filaments (most industrial).
- **Electrochemical metallisation (CBRAM):** Ag/Cu active electrode; metal filaments in SiO₂/GeS.
- **Interfacial / area-switching** (analog; PCMO).

### Operation
Pristine oxide is insulating. **Forming:** first high-voltage pulse (2–4 V) creates a vacancy filament (soft breakdown). **SET:** voltage moves oxygen to the anode, extending the filament (low-resistance state, LRS ~ 1–10 kΩ). **RESET:** reverse polarity (bipolar) or thermal ( unipolar) ruptures it near the electrode (HRS ~ 10–100 kΩ–MΩ).

### Properties
| Metric | Value (typical, est.) |
|---|---|
| Cell | 1T1R embedded (≥ 22–40 nm) ; 1S1R crossbar research |
| Voltage | 1–3 V |
| Speed | 10–100 ns |
| Endurance | 10⁴–10⁶ typical, 10⁹–10¹² in demo |
| Retention | 10 yr @ 85–125 °C (requires margin) |
| Extra masks | 2–3 |

### Industry
- **TSMC:** RRAM at 40/28/22 nm (22ULL) for IoT/automotive; **Weebit Nano** licensing ReRAM at SkyWater, onsemi, GF 22FDX, DB HiTek; **Panasonic/ Fujitsu/ Crossbar** earlier; **Intel** 22FFL RRAM; **CXMT/ SMIC** local.
- **AI:** analog multiplication in crossbars (Ohm's/Kirchhoff's law), multi-level conductance; used in research accelerators (Tsinghua, IBM, Stanford).

### Challenges
Cycle-to-cycle and device-to-device variability (filament randomness), forming step, read disturb, temperature drift, selector requirement, non-linear conductance updates for training ([[emerging-memory]]).

### Why embedded ReRAM is attractive
Compared with embedded flash it needs only two or three extra masks, operates at low voltage, and sits in the back-end metal layers, so it scales to 22 nm and below where embedded flash does not. Compared with MRAM it has simpler materials but lower endurance. These advantages made it a favoured option for IoT and automotive microcontrollers from several foundries.`,
deep:`### Filament dynamics
Vacancy drift-diffusion in field $E$ and temperature $T$ (Joule heating in filament): ion hopping rate
$$v=a\\,\\nu_0\\exp\\!\\Big(-\\frac{E_a-q\\,a\\,E/2}{kT}\\Big)\\ \\ (\\text{Mott–Gurney}),$$
with hopping distance $a\\sim0.25$ nm, $E_a\\approx 0.6$–$1.2$ eV. Strong nonlinearity (exponential in $V$ and $T$) gives the **voltage–time dilemma**: fast switching at 1–2 V while retaining for 10 years at ~ 0.1–0.3 V read bias and elevated temperature. Temperature runaway from Joule heating sharpens SET (abrupt) and makes reset gradual.

### Conduction models
LRS: metallic-like or quantum point contact (conductance in units of $G_0=2e^2/h\\approx 77.5\\ \\mu$S); HRS: trap-assisted tunnelling/ Poole–Frenkel through the gap. A filament of ~ 1–3 atoms diameter gives multi-level states (~ n·G₀). Variability follows from discrete gap-length statistics: $\\ln R\\propto g/\\lambda$ with gap $g$ and decay length $\\lambda\\sim$ 0.2 nm, so a 0.1 nm fluctuation changes $R$ by ~ 1.6×.

### Scaling
Filament is nano-scale (< 10 nm), so devices scale to ≤ 5 nm; the limit is peripheral cost and variability. 3D VRRAM cross-point stacking possible, but selector current density (10⁷ A/cm²) and sneak currents limit array size.

### Frontier
- **Analog in-memory compute** with compensated nonidealities (drift, noise);
- **Neuromorphic**/ spiking synapses; **stochastic computing** using intrinsic randomness (true random number generators, PUFs).
- **Open problem:** endurance ≥ 10¹² with multi-level precision, and BEOL integration at 7 nm and below.

### Analog computing perspective
In a crossbar, applying input voltages $V_i$ on rows produces column currents $I_j=\\sum_iG_{ij}V_i$, performing a vector–matrix multiplication in one step with energy of a few fJ per multiply–accumulate in demonstrations. Accuracy is limited by conductance variability (a few %), wire IR drop, and drift, so research focuses on programming algorithms (write-verify), differential pairs, and hardware-aware training. Compared to digital SRAM-based compute-in-memory, ReRAM offers higher density and non-volatility but lower precision.

### Selector requirement
Crossbar arrays need a selector with high nonlinearity to suppress sneak current; candidate devices are Ovonic threshold switches, mixed ionic-electronic conductors and tunnel-based diodes, each with trade-offs in leakage, endurance and thermal budget.`}
});

N({id:'ferroelectric-memory',parent:'emerging-memory',ord:2,title:'Ferroelectric memory: FeRAM, FeFET and HfO2',short:'Doped hafnium oxide, discovered ferroelectric in 2011, brought polarisation-based memory into CMOS-compatible processes.',tags:'ferroelectric HfO2 HZO FeRAM FeFET FeCap wake-up orthorhombic Pca2_1 Boscke PZT NVDRAM FMC',
levels:{
simple:`A ferroelectric material has an internal electric polarisation that can point up or down and stays put without power, like the magnetisation of a fridge magnet but electrical. Memory cells can read the direction of polarisation as a stored bit.

For decades ferroelectric memory used exotic oxides that did not fit well in modern chip factories. In 2011 researchers found that hafnium oxide, the same insulator already in every advanced transistor, becomes ferroelectric when doped with silicon or zirconium. Since then, ferroelectric hafnia has been explored for embedded memory, for denser non-volatile DRAM-like memory, and for NAND-like stacks.`,
grad:`### Materials
- **Legacy perovskites** (PZT, SBT): thick (>70 nm), contaminants (Pb, Bi), hard to scale; used in FRAM (TI, Infineon/Cypress, Fujitsu) for niche low-power, high-endurance MCUs.
- **Doped HfO₂ / Hf₀.₅Zr₀.₅O₂ (HZO):** 5–10 nm films; polar orthorhombic phase (Pca2₁); remanent polarisation $2P_r\\approx 20$–$50$ µC/cm²; coercive field ~ 1–1.5 MV/cm; CMOS-compatible ALD/anneal at ≤ 400–500 °C.

### Device types
| Device | Structure | Notes |
|---|---|---|
| **FeRAM (1T1C FeCap)** | ferroelectric capacitor like DRAM; destructive read | endurance 10¹⁰–10¹²; scalable 3D; Micron's 32 Gb NVDRAM (IEDM 2023), FMC DRAM+ |
| **FeFET** | FE layer in transistor gate stack; $V_T$ shift = bit | single-transistor; 28 nm/22 nm (GF, FMC); non-destructive read; endurance 10⁵–10⁹ |
| **FTJ** | tunnel junction with FE barrier | crossbar/ analog |
| **FeNAND** | FE channel/ gate in vertical string | low program voltage; replaces charge trap in some research |

### Key challenges
- **Wake-up and fatigue:** polarisation grows over first 10³ cycles, then degrades from oxygen vacancy redistribution.
- **Endurance of FeFET** limited by interfacial layer breakdown (high field in IL) and charge trapping ([[bti]]).
- **Imprint/retention** from depolarisation field and vacancy dipoles.
- **Variability** in polycrystalline domain structure at < 20 nm ([[variability-pelgrom]]).
- **Orthorhombic phase control:** requires TiN capping and rapid anneal (strain).

### Interest
Low-voltage (≤ 1.8–3 V) writing, fast (10 ns), high-density 3D (stacked FeCap). Also **negative capacitance** FET concepts (stable negative capacitance remains contested; see [[subthreshold-swing]]) and ferroelectric gate dielectrics for analog compute.

### Status in one line
FeRAM/FeFET with doped HfO₂ is at the prototype-to-early-product stage in 2026; no large-volume replacement of DRAM or NAND has been announced.`,
deep:`### Origin of ferroelectricity in HfO₂
HfO₂ is monoclinic ($P2_1/c$) in bulk; thin-film confinement, dopants (Zr, Si, Y, Al, La), oxygen vacancies and mechanical constraint from the electrodes during crystallisation stabilise the metastable non-centrosymmetric orthorhombic $Pca2_1$ phase, a kinetic rather than equilibrium effect. Surface-energy argument: the tetragonal (and orthorhombic) phases have lower surface energy than monoclinic, so for grain sizes below ~ 10 nm they are favoured; sizing $\\propto$ film thickness.

### Landau description
Free energy $F=\\alpha P^2+\\beta P^4+\\gamma P^6-EP$ with first-order character ($\\beta<0$); the coercive field $E_c\\sim$ 1 MV/cm — 10–20× higher than PZT — so films must be thin (~10 nm) for ~1–2 V operation: the **thin-film/large-$E_c$ trade-off** results in $V_c=E_ct\\approx$ 1–1.5 V. Switching occurs by nucleation-limited domain reversal (NLS model) with distribution of local fields explaining broad switching-time distribution:
$$P(t)=2P_s\\int \\left[1-\\exp\\!\\big(-(t/t_0)^n\\big)\\right]\\,F(\\log t_0)\\,d\\log t_0.$$

### FeFET window and endurance
The memory window is bounded by the coercive voltage, $MW\\lesssim 2E_ct_{FE}$ (~ 1–3 V). In a metal–FE–IL–Si stack, the IL voltage divider means much of the applied voltage falls over IL when $C_{IL}$ ≪ $C_{FE}$, generating high IL fields (> 8–10 MV/cm), which cause charge trapping and breakdown at 10⁵–10⁹ cycles. Remedies: MFMIS (internal metal gate), thicker IL with high-k, or the use of FE-integrated *capacitor over gate*.

### Frontier
- **Ferroelectric DRAM-like NVDRAM (Micron/ SK hynix/ FMC):** non-volatile with DRAM-like speed (reported demos).
- **3D FeNAND/ FeFET NAND** with ≤ 5 V program.
- **Open problem:** wake-up-free, ≥ 10¹² endurance films with uniform domains below 20 nm; understanding oxygen-vacancy dynamics.

### Industrial interest
In FeFET-based embedded memory, GlobalFoundries and partners (e.g., Fraunhofer, FMC) demonstrated 22 nm FDSOI and 28 nm arrays; FeCap-based DRAM-like memory by Micron and others reached ~32 Gb densities in research, using a 3D capacitor structure and non-volatile retention. The appeal is a CMOS-friendly materials set (HfO₂, ZrO₂, TiN) that is already in fabs, though fatigue, imprint and wake-up issues demand tight control of dopant distribution and thermal history.`}
});

N({id:'pcm',parent:'emerging-memory',ord:3,title:'Phase-change memory (PCM) and 3D XPoint',short:'Chalcogenide glass heated into a crystalline or amorphous state: the physics behind Optane (discontinued 2022) and some embedded memories.',tags:'PCM phase change memory GST Ge2Sb2Te5 chalcogenide OTS selector 3D XPoint Optane resistance drift melt quench',
levels:{
simple:`Rewritable DVDs work by melting a tiny spot of a special glass-like alloy with a laser. Melt it and cool it quickly, and it freezes into a disordered state that reflects light poorly. Heat it more gently and it crystallises into an ordered state that reflects well. Phase-change memory uses the same alloys but with electric current instead of a laser, and reads the difference as electrical resistance.

Intel and Micron built a large product on this idea, called 3D XPoint and sold as Optane, but Intel wound it down in 2022. Phase-change memory survives in some embedded memories for automotive microcontrollers and in research for AI chips.`,
grad:`### Material and states
Ge₂Sb₂Te₅ (GST225) and doped variants (N, C doped GST, GeSbTe-rich; Ge–Sb alloys for automotive thermal stability).
- **Crystalline (SET):** low resistance (~ kΩ), metastable fcc → hexagonal.
- **Amorphous (RESET):** 100–1000x higher resistance; melt (~ 600 °C) then quench in ~ 1–10 ns.
- Crystallisation: heat above ~ 150–200 °C (Tg/Tx) for ~ 10–100 ns (nucleation + growth).

### Cell
Mushroom or confined/ pore cell, with heater (TiN) contact (~ 10–30 nm); **1T1R** for embedded, **1S1R cross-point** with **ovonic threshold switch (OTS)** selector for 3D XPoint.

### Properties
| | Value |
|---|---|
| Write | 50–200 ns, 100–300 µA (RESET) |
| Endurance | 10⁶–10⁹ |
| Retention | 10 yr at ~ 85–125 °C, limited by crystallisation of amorphous region |
| Cell area | 4F² crossbar (XPoint), 2 layers |

### Challenges
- **Resistance drift** of the amorphous state ($R\\propto t^{\\nu}$, $\\nu\\approx0.05$–$0.1$), complicates multi-level.
- **High RESET current/ power** limits array size and energy.
- **Thermal crosstalk** between adjacent cells at < 20 nm.
- **Thermal budget:** GST composition is sensitive to BEOL & soldering temperature (automotive 150–165 °C, reflow 260 °C → needs Ge-rich alloy).

### Industry history
Intel/Micron 3D XPoint (2015 announce, 2017 Optane SSD, 2019 DIMM); Intel wound down Optane in July 2022; Micron sold the Lehi fab. ST uses ePCM (28 nm FD-SOI) in Stellar automotive MCUs; IBM Research uses PCM for analog AI inference chips.

### Legacy
Optane showed that a storage-class tier between DRAM and NAND is technically achievable (latency ~100–350 ns, endurance ~10⁶–10⁷) but economically hard: the cost per bit stayed well above NAND while volumes were too small to descend the learning curve. CXL-attached DRAM and HBM-class memory have since taken over most of the use cases that Optane targeted.`,
deep:`### Thermal design
Joule heating: $T_{peak}\\approx T_0+I^2R\\,R_{th}$ with effective thermal resistance $R_{th}\\sim 10^{5}$–$10^{6}$ K/W for 20 nm devices. Amorphisation needs $T>T_m\\approx620$ °C within ~ ns then quench rate >10⁹–10¹⁰ K/s: for confined cells with high $\\kappa$ electrodes this is easy; crystallisation needs $T$ between $T_x$ and $T_m$ for ~ 10–100 ns. Scaling reduces programming current ∝ cross-section $A$ (RESET current ∝ $\\sqrt{A}$ to $A$) — a rare memory that gets *better* with scale.

### Crystallisation kinetics
Fragile liquid with fragility $m\\sim 90$; growth-dominated (GST) vs nucleation-dominated (AIST): Johnson–Mehl–Avrami $X(t)=1-\\exp[-(kt)^n]$, with $k=k_0\\exp(-E_a/kT)$, $E_a\\approx 2.2$–$3$ eV for retention-limiting crystallisation: 10-yr retention at 85 °C requires $E_a\\ge 2.3$ eV and stable amorphous structure.

### Threshold switching
Amorphous cells show electronic threshold switching at $V_{th}\\approx 1$–$1.5$ V (field ~ 50–100 V/µm), the basis of OTS selectors: negative differential resistance via carrier generation/ trapping in localised states. In 3D XPoint, memory and selector were separate layers; OTS $I_{on}/I_{off}>10^{3}$–10⁴, $I_{leak}$ ~ nA.

### Drift
Structural relaxation of the amorphous network increases bandgap/Fermi-level pinning: $R(t)=R_0(t/t_0)^\\nu$. Drift coefficient $\\nu$ can be reduced with doping, projected-memory cell (parallel liner conductor), enabling multi-bit analog AI.

### Frontier
- **Projected PCM** for analog in-memory compute with low drift (IBM).
- **Ge-rich GST** for automotive 28 nm eMemory, 18 nm FD-SOI (ST).
- **Superlattice (interfacial PCM, iPCM)** with lower RESET energy.
- **Open problem:** cost-competitive high-density cross-point at <20 nm after Optane's market failure; selector reliability.

### Remaining niches
PCM is still shipping in embedded form for automotive MCUs (e.g., ST's 28 nm FD-SOI ePCM) and as analog synapses in IBM's inference research chips (14 nm, tens of millions of devices demonstrated). The key technical themes are drift compensation, multi-level control and endurance extension through material engineering.

### Scaling and 3D
Programming volume shrinks with feature size, so energy falls, and stacked cross-point layers scale bit density, but each added layer needs its own selector and lithography, limiting cost advantage.`}
});

N({id:'memory-market-structure',parent:'memory',ord:11,title:'Memory industry: who makes what',short:'DRAM is a three-player oligopoly plus CXMT; NAND has six suppliers; HBM is the profit centre of the AI boom.',tags:'DRAM NAND market share Samsung SK hynix Micron Kioxia SanDisk Solidigm CXMT YMTC Nanya Winbond HBM cycle capex',
levels:{
simple:`Memory chips are commodities in which a handful of companies compete mostly on cost per bit. In DRAM, Samsung, SK hynix and Micron make nearly all of the world's supply, with China's CXMT growing as a fourth. In flash (NAND), the suppliers are Samsung, SK hynix with its Solidigm unit, Kioxia and SanDisk (who share factories), Micron and China's YMTC.

Prices swing wildly with supply and demand. The AI build-out turned HBM into a high-margin specialty that pulled capacity from ordinary DRAM, and tightened supply and prices for both DRAM and NAND in 2025 and 2026.`,
grad:`### DRAM (est. revenue share, 2025)
| Company | HQ | Notes |
|---|---|---|
| **SK hynix** | Korea | HBM leader (~57–64% of HBM through 2025, ~50% in 2Q26, Counterpoint), overtook Samsung in DRAM revenue in 2025 by some trackers |
| **Samsung** | Korea | largest by capacity; HBM share recovering with HBM3E 12-high/ HBM4 qualification |
| **Micron** | US | ~ 25% of DRAM revenue (3Q25); Boise, Idaho/ Manassas; Japan (Hiroshima), Taiwan; new US fabs under CHIPS Act |
| **CXMT** | China | ~ 5–8% bit share (est.), ~10% of DRAM revenue in 2Q26 (Counterpoint); DDR5/LPDDR5 ([[cxmt]]) |
| Nanya, Winbond, others | Taiwan | niche/ legacy DRAM |
Top three ≈ 90%+ of revenue.

### NAND (est. 2025 revenue share)
| Company | Share (est.) | Notes |
|---|---|---|
| Samsung | ~ 30–35% | V-NAND; Xi'an China fab |
| SK hynix + Solidigm | ~ 20% | 321-layer; Dalian fab (ex-Intel) |
| Kioxia | ~ 15% | BiCS; IPO Dec 2024 on TSE; JV with SanDisk (Yokkaichi/ Kitakami) |
| Micron | ~ 12–14% | G9; Singapore, Japan |
| SanDisk (spun from WD, Feb 2025) | ~ 12% | JV partner of Kioxia |
| YMTC | ~ 14% of NAND bit shipments in 2Q26 (Counterpoint), lower revenue share | Wuhan; Xtacking ([[ymtc]]) |

### Structure of the business
- **Capital intensity:** $15–20B for a new DRAM fab shell + tools; ~ 30–40% of revenue as capex.
- **Cyclicality:** oversupply → price crash (2019, 2023: −50% in some quarters) → capex cuts → shortage → rebound. 2024–26: AI-driven up-cycle with HBM absorbing wafers (HBM uses ~3x wafer per bit vs DDR5, est.).
- **Technology cadence:** DRAM ~ 1.5–2 years/node; NAND ~ 1.5–2 years/ generation.
- **Vertical dependencies:** HBM requires foundry base die (TSMC) and CoWoS packaging ([[hbm-base-die]], [[cowos]]).
- **Countries:** Korea (DRAM/HBM, NAND), US (Micron), Japan (Kioxia, equipment/materials), Taiwan (Nanya, Winbond), China (CXMT, YMTC).`,
deep:`### Cycle dynamics
Price $P$ follows inventory/supply–demand imbalance: with price elasticity of bit demand ~ 1 in the short run (many devices need fixed GB) but supply inelastic for ~ 18–24 months (fab lead time), shocks amplify (bullwhip). Simple stock-flow model: $\\dot I=S-D$, $P=P_0\\,(I/I_0)^{-\\varepsilon}$ with supply responding to price with delay $\\tau$ gives oscillation of period $\\sim 4\\tau\\approx$ 3–4 years, matching historical cycles.

### Cost-per-bit economics
DRAM: bit growth ~ 15–20%/yr in 2020s vs ~ 40%+ in the 2000s; cost per bit falling ~ 5–10%/yr, versus 25–30% historically. NAND: bit-cost fall ~ 15–25%/yr. When cost declines slow, price discipline and capex restraint increase profits but encourage entry by state-supported players ([[cxmt]], [[ymtc]]).

### HBM's effect
HBM3E/HBM4 consumes ~ 3× wafer area per bit, yields < conventional DRAM and is sold under multi-year agreements at ~ 5× DDR5 price per GB (est.), so shifting wafers to HBM reduces commodity bit supply growth by several percentage points, a structural change to the cycle. Memory content per AI server (HBM + DDR5 + SSD) is 5–10× a conventional server, so demand growth outruns supply.

### Frontier / risks
- **Capex discipline vs. China** capacity entering DDR4/DDR5 and low-end NAND;
- **Technology transitions:** 4F², 3D DRAM, HBM4E/HBM5 hybrid bonding, 400+ layer NAND;
- **Policy:** export controls and tariffs, CHIPS Act grants (Micron up to ~ $6.1–6.4B; SK hynix Indiana packaging; Samsung Texas logic).
- **Open question:** whether AI demand creates a durable structural shift (no downcycle) or a deeper bust after capacity additions in 2027–28.

### Overlap note
The business-cycle and capacity side of memory is also covered elsewhere in the industry branch; here the focus is on how technology and supplier structure interact. Technology leadership in DRAM node transitions and HBM, and in NAND layer count and bonding, translates directly into cost per bit and therefore profitability across the cycle, with only the top suppliers earning their cost of capital through a full cycle in most years.`},
policy:{who:`DRAM: Samsung, SK hynix and Micron supply roughly 90–95% of revenue; CXMT is the fourth (~10% of revenue in 2Q26 per Counterpoint). NAND: Samsung, SK hynix/Solidigm, Kioxia, Micron, SanDisk, YMTC. HBM: SK hynix, Samsung, Micron only. All shares are estimates from industry trackers (TrendForce, Counterpoint, Omdia) and vary by quarter.`,choke:`Memory-specific chokepoints: HAR etch (Lam, TEL), ALD (ASM, TEL), EUV (ASML) for 1b/1c DRAM layers, TSV/TC bonding (Hanmi, ASMPT, Hanwha), and DRAM/NAND test (Advantest, Teradyne). Korean companies depend on Japan for some photoresists and fluorinated polyimide/HF (the 2019 Japanese restrictions on Korea showed this).`,china:`CXMT (DRAM) and YMTC (NAND) are China's national champions, supported by the Big Fund and local governments; together they are the main route to reducing import dependence, but both are constrained by tool access and, for YMTC, the Entity List.`,controls:`US BIS rules from Oct 2022 restrict tools for DRAM ≤18 nm half-pitch and NAND ≥128 layers in China; YMTC on the Entity List (Dec 2022); HBM controls (Dec 2024, see [[hbm-export-controls]]). China restricted Micron's sales to critical-infrastructure operators (CAC, 2023) and uses its own export controls on Ga/Ge/Sb/graphite/rare earths that can affect memory supply chains.`}
});

N({id:'cxmt',parent:'memory-market-structure',ord:0,title:'CXMT (ChangXin Memory Technologies)',short:'China DRAM champion in Hefei; DDR5/LPDDR5 at a 16-nm-class DUV node, building HBM3, and a growing share of global DRAM bits.',tags:'CXMT ChangXin Hefei DRAM DDR5 LPDDR5X G4 DUV HBM3 IPO entity list Big Fund',
levels:{
simple:`ChangXin Memory Technologies, based in Hefei, is China's main maker of DRAM. Founded in 2016 with state and local funding, it started from almost nothing, and acquired a portfolio of patents and designs from the collapsed German company Qimonda (reported), and now sells DDR4, DDR5 and phone-class LPDDR5 chips.

Because the US restricts the tools that make advanced DRAM in China, CXMT builds with older ultraviolet (DUV) machines instead of extreme-ultraviolet ones. That makes its chips less dense and more costly to make than those of Samsung, SK hynix and Micron, but it has grown to a meaningful fraction of the world's memory output and is developing HBM.`,
grad:`### Profile (as of 2026; est. where noted)
- **Founded** 2016, Hefei, Anhui; investors: Hefei municipal funds, Big Fund, and reportedly Alibaba, Tencent and others; STAR Market IPO filed Dec 2025; shares began trading in Shanghai on Jul 27, 2026.
- **Capacity:** ~ 250–300k wafers/month (est.), ~ 5–7% of global DRAM wafer capacity; bit share ~ 5–8% est. with strong presence in DDR4 and LPDDR4/5.
- **Technology:** G1–G4 generation naming; G3 ≈ 17 nm half-pitch class, G4 ≈ 16 nm class — roughly Samsung/SK hynix 1y/1z (2018–2020 era) in density, using DUV multipatterning, **no EUV**. DDR5 (up to ~ 8,000 MT/s) and LPDDR5X (up to 10,667 MT/s announced late 2025).
- **HBM:** developing HBM3 with target ~ 2026 (reports); packaging with domestic OSATs; constrained by HBM export controls ([[hbm-export-controls]]).

### Technology constraints
- 4F²/EUV not available; DUV SAQP/SAOP raises mask count and cost; yields lagging est.
- Capacitor ALD/etch tools: partly domestic (Naura, AMEC, Piotech), still dependent on US/Japan/Dutch equipment.
- Patents and talent: CXMT reportedly recruited engineers from Elpida, Qimonda and Samsung, and its IP position is a recurring point of dispute (specifics reported, not adjudicated).

### Regulatory status
- Not on the US Entity List as of the latest reports found (mid-2026): reportedly omitted from the Dec 2024 package, and later reportedly cleared for listing by an interagency committee without publication. On DoD's 1260H "Chinese military companies" list since Jan 2025 and retained in the Jun 8, 2026 update (a February 2026 version that appeared to remove it was withdrawn).
- Oct 2022 BIS rules restrict tools for DRAM ≤18 nm half-pitch, relevant to expansion at CXMT.

### Impact
Pressure on DDR4 and low-end DDR5 and LPDDR pricing; supplies major Chinese OEMs (Huawei, Lenovo, Xiaomi); government and OEM procurement preference for domestic memory; possibility of overseas sales under scrutiny.`,
deep:`### Competitiveness model
Die cost $\\approx C_{wafer}/(N_{die}\\,Y)$ with $N_{die}\\propto A_{wafer}/A_{die}$. Without EUV, CXMT's cell density at ~ 16 nm is ~ 0.6–0.7× that of 1b/1c leaders (6F² with F=16 vs 12 nm: ratio $(12/16)^2=0.56$); so for equal wafer cost, cost per bit is ~ 1.8× unless yield/ wafer cost lower (state subsidies, cheaper labour and capital). Chinese procurement preference and subsidies close part of the gap. Selling price in 2024–25 DDR4 market reportedly undercut incumbents by 10–30% (est.).

### Process route
DUV immersion (ASML NXT:1980/2000i-class legacy tools purchased pre-2023 and servicing), SAQP for active area and storage-node patterning, high-AR capacitor etch/ALD with ZAZ-type dielectric ([[dram-capacitor-aspect-ratio]]), buried-wordline cell (6F²). The step to ≤ 14 nm half-pitch without EUV multiplies masks and strains overlay; the realistic path: improved overlay/ mask-count and the domestic lithography programme (SMEE; ~ 28 nm DUV class, immersion nodes not yet competitive).

### HBM path
HBM3 requires 1y/1z-class DRAM (OK), TSVs (~ 5 µm dia.), wafer thinning, TC bonding (domestic bonders limited), base die on logic node (SMIC N+1/N+2 possible), and CoWoS-like interposer (domestic OSATs). Bandwidth-density threshold controls (3A090.c) bar exports of HBM into China, but not domestic production. Expect low-volume, lower-yield HBM3 output in 2026–27 (est.).

### Frontier
- DDR5/LPDDR5X volume ramp; server DIMMs; certification with Intel/AMD platforms.
- IPO funding for capacity and R&D.
- **Open question:** whether CXMT can reach 1b-class density without EUV or access to EUV-class domestic tools.

### Strategic questions
Key unknowns include actual yield and cost of CXMT's latest DDR5, the pace of HBM3 qualification, and the effect of Western restrictions on spare parts and service for installed tools. If CXMT continues to scale DUV-based output, it will put pressure on legacy DRAM pricing worldwide, but it likely remains one or more technology generations behind the leaders in density, unless domestic EUV alternatives mature.`},
policy:{who:`China's largest DRAM maker; roughly 5–8% of global DRAM bits (est.) and ~10% of DRAM revenue in 2Q26 (Counterpoint), higher in DDR4/LPDDR4, with Hefei and Beijing fabs.`,choke:`EUV lithography, advanced etch/ALD for high-aspect-ratio capacitors, TSV/TC bonding tools and HBM-grade test equipment.`,china:`National champion supported by the Big Fund and local governments; part of China's memory self-sufficiency goal. Develops HBM3 and DDR5/LPDDR5X.`,controls:`BIS Oct 2022: licence needed for tools for DRAM ≤18 nm half-pitch; HBM controls Dec 2024; Entity List status contested (may have changed). Dutch/Japanese controls restrict EUV and advanced DUV immersion tools.`}
});

N({id:'ymtc',parent:'memory-market-structure',ord:1,title:'YMTC (Yangtze Memory Technologies)',short:'China 3D NAND leader in Wuhan; Xtacking wafer-bonded architecture, 232+ layers; on the US Entity List since December 2022.',tags:'YMTC Yangtze Memory Wuhan Xtacking 3D NAND Entity List 128-layer 232-layer Tsinghua Unigroup',
levels:{
simple:`Yangtze Memory Technologies, in Wuhan, is China's leading maker of 3D flash memory. It stood out by inventing Xtacking, a way of building the memory cells and the control circuits on separate wafers and then bonding them together face to face, which allowed fast chips and denser designs.

In December 2022 the United States added YMTC to its Entity List, cutting it off from American chipmaking tools. The company has kept advancing, using domestic tools and stockpiled equipment, and reached over 230 layers, though it remains smaller and less cost-competitive than Samsung, SK hynix, Kioxia and Micron.`,
grad:`### Profile (as of 2026; est. where noted)
- Founded 2016 (Tsinghua Unigroup; later Big Fund, Hubei funds); Wuhan fab(s), phase 2 under construction.
- **Xtacking:** 1.0 (64-layer 2018), 2.0 (128-layer, 2020), 3.0 (232-layer, 2022: X3-9070 1 Tb TLC, 2,400 MT/s), 4.0 (2024; ~ 270–300 layers reported, est.) ([[nand-cmos-bonding]]).
- **Capacity/ share:** ~ 130–150k wafers/month at peak (est.); ~ 14% of NAND bit shipments in 2Q26 (Counterpoint), lower revenue share.
- Products: consumer SSDs (Zhitai/ Zhiti brand), enterprise, UFS for phones (Chinese OEMs); ban/phase-out of Micron in Chinese government CII encouraged domestic adoption.

### Export-control impact
- **Dec 2022 Entity List**; Oct 2022 rule banned US tools and personnel for NAND ≥128 layers in China without licence. 
- Effects: US tool vendors (Lam, KLA, Applied) pulled personnel; YMTC reportedly slowed 2023 expansion; but it launched a 232-layer product in 2023 with stockpiled and domestic tools (TechInsights teardown, reported 2023–24).
- Domestic substitution: Naura (etch, deposition), AMEC (etch), Piotech, and others (Hubei).
- Legal: YMTC sued Micron for patent infringement (2023); US DoD 1260H listing (2024; retained in the Jun 8, 2026 update).

### Competitive position
Strengths: Xtacking, ability to match 232-layer technology on its own; Weaknesses: tool dependence (HAR etch, wafer-level metrology), cost (smaller die density per wafer vs 286–321-layer competition), restricted markets (cannot sell to US customers under FDPR controls; Apple talks collapsed in 2022).

### Outlook
Domestic NAND demand (smartphones, SSD, servers) supports growth; with 300-layer-class goals around 2026–27 dependent on domestic HAR etch and bonding tools; reports of YMTC entering DRAM/HBM-related packaging (reported).

### Why it matters beyond China
YMTC's existence caps NAND price inflation globally and shows how far a restricted producer can advance with a differentiated architecture and stockpiled tools.`,
deep:`### Density and cost model
Bit density $\\rho\\propto \\dfrac{N_{layers}\\cdot b}{A_{cell}}\\eta_{array}$ ($b$ bits/cell, $A_{cell}$ hole pitch area). YMTC's bonded Xtacking achieves $\\eta\\approx 90\\%$, comparable to CuA competitors. With 232 layers vs the 2025 leaders' 286–321, layer disadvantage is ~ 20–27% in bits per area, with partial offset from higher array efficiency; cost per bit is higher by ~ 20–40% (est.), narrowed by subsidy and captive demand.

### Equipment dependence
Channel-hole etch at AR > 60 per deck needs HAR etchers (Lam Vantex/Cryo, TEL); Chinese AMEC and Naura are qualified for some dielectric etch steps; cryogenic HAR etching has been demonstrated domestically (reports). ALD for ONO/ SiN, W/Mo ALD for wordline and metrology (KLA, Hitachi) have limited domestic alternatives. The *lag* is therefore driven by equipment qualification rather than design capability.

### Policy interactions
Chinese policy: local-content preferences, subsidies (Big Fund III RMB 344bn, May 2024), government procurement. US policy: Entity List, FDPR, 128-layer rule; allied alignment (Japan, Netherlands) restricts also non-US tools for advanced memory.

### Frontier
- **Triple-wafer bonding and array stacking** as a route to taller stacks without single-deck etch;
- **Domestic HAR etch** for 300+ layers.
- Open question: reaching cost parity with global leaders under restrictions; potential spin to DRAM/ HBM adjacencies ([[cxmt]], [[hbm-export-controls]]).

### Strategic questions
The central question is whether domestic equipment can support 300-layer-class production at competitive yield; reports suggest YMTC is increasing local tools for etch, deposition and cleaning while improving Xtacking. Customers outside China are largely closed to it, so growth depends on the domestic market, which is large for smartphones, PCs and servers. Whether its Xtacking IP position proves defensible, given patent disputes with Micron, is another open issue.

### Packaging and diversification
Reports indicate YMTC is also exploring DRAM and advanced-packaging adjacencies, but no volume DRAM product is confirmed, and its main revenue remains TLC/QLC NAND for domestic SSD and mobile storage.`},
policy:{who:`China's only large 3D NAND maker (Wuhan); ~14% of global NAND bit shipments in 2Q26 (Counterpoint estimate), with lower revenue share.`,choke:`High-aspect-ratio dielectric etch, ALD/CVD for layer stacks, metrology and inspection; wafer-bonding tools are partly available domestically.`,china:`Core of China's NAND self-sufficiency strategy, supported by state funds; reported to have reached 232 layers (X3-9070) and be pursuing ~300 layers.`,controls:`US Entity List (Dec 2022); BIS Oct 2022 licence requirement for NAND ≥128 layers equipment in China; FDPR on US-origin tools; Dutch and Japanese national controls limit non-US equivalents.`}
});
