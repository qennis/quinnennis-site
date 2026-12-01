N({id:'design',parent:'root',ord:1,title:'Chip design',short:'From an architecture spec to a verified, manufacturable layout. Years of work before any silicon exists.',seq:true,glyph:GLYPH.design,tags:'EDA RTL tapeout',
levels:{
simple:`Designing a chip is like designing a city before anyone pours concrete, except the city has a hundred billion buildings and every street has to be timed to a trillionth of a second.

Engineers first decide what the chip should do and how its parts fit together (the *architecture*). They describe the behaviour in a hardware language that looks like code (*RTL*) and test it obsessively in simulation. Software then converts that description into real logic gates (*synthesis*) and places and wires them on a floorplan (*place and route*). After a final battery of checks (*signoff*), the finished layout is sent to the fab. This hand-off is still called "tapeout", from the days when designs went out on magnetic tape.`,
grad:`### Abstraction ladder
Design proceeds down a stack of abstractions. Each level is checked for equivalence with the one above it:
1. **Architecture / performance model:** C++ or Python simulators, roofline analysis, workload traces.
2. **Microarchitecture:** pipelines, caches, interconnect fabric, memory controllers.
3. **RTL** (SystemVerilog/VHDL, or Chisel generating Verilog): cycle-accurate behaviour.
4. **Gate-level netlist:** standard cells from the foundry library.
5. **Physical layout:** polygons on ~15–20 metal layers plus front-end layers, in GDSII/OASIS.

### Team and tools
A leading-edge accelerator involves roughly 500–1,500 engineers over 2–4 years. Verification usually takes *more* engineering effort than design.

The toolchain is EDA: Synopsys, Cadence, and Siemens EDA dominate. Design rules, device models, and standard-cell and SRAM libraries come from the foundry's **PDK** (process design kit). Third-party IP such as SerDes PHYs, HBM PHYs, and PCIe/UCIe controllers is licensed, mainly from Synopsys, Cadence, Alphawave, and Arm.

### The three-way trade
Every decision trades **PPA**: performance, power, area. Area is cost, because dies per wafer and yield both fall with area. Power is now the binding constraint for AI chips. A 1,000 W-class GPU is limited by what the package and rack can deliver and cool, not by how many transistors fit.`,
deep:`### Why design cost exploded
At 5 nm and below, physical design must handle several effects that used to be second-order:
- **Layout-dependent effects** (stress, well proximity) shift device parameters.
- **Wire resistance** rises steeply as pitch shrinks (see [[rc|interconnect RC]]), so wires dominate timing.
- **Multipatterning colouring** constraints apply from the lower metals upward.
- **IR drop and electromigration** limits tighten as current density rises.
- **Statistical variation** (random dopant fluctuation is gone with undoped channels, but work-function granularity and line-edge roughness remain) forces timing signoff with **POCV/LVF**, i.e. statistical on-chip variation tables. Flat derates are no longer accurate enough.

### Design-technology co-optimization (DTCO)
At these nodes the process is co-designed with the standard-cell architecture. Area scaling now comes as much from **cell-height reduction (track count)** as from pitch. Typical moves:
- fin depopulation (from 3–4 fins per device down to 2, then 1)
- contact-over-active-gate (COAG)
- single diffusion break
- buried or backside power rails

Moving from 6T to 5T cell heights is a DTCO win, not a lithography win. See [[dtco|PDK & DTCO]].

### System-technology co-optimization (STCO)
At the system level, the partition is itself a design variable. A monolithic die is capped at the ~858 mm² reticle limit. Chiplets trade die-to-die interface energy (~0.3–0.5 pJ/bit for advanced 2.5D links vs ≲0.1 pJ/bit on-die) against yield and reuse. That is why the design branch connects to [[pkg|packaging]].`},
policy:{
who:`- **EDA:** Synopsys (which acquired Ansys in 2025), Cadence, and Siemens EDA hold roughly three-quarters of the market (about 75% on one 2025 estimate) and nearly all leading-edge signoff flows.
- **Processor IP:** Arm.
- **Interface IP:** Synopsys, Cadence, Alphawave (being acquired by Qualcomm).
- **Design houses:** NVIDIA, AMD, Apple, Broadcom, Qualcomm, plus hyperscaler in-house teams (Google TPU, AWS Trainium, Microsoft Maia, Meta MTIA).`,
choke:`Leading-edge signoff requires foundry-certified EDA flows. A foundry certifies only tools it has co-developed rules with, so new entrants cannot get on to an advanced node without years of co-development.`,
china:`Domestic EDA vendors are Empyrean (华大九天), Primarius (概伦电子), and X-Epic. Each is strong in some point tools (analog, flat-panel, SPICE) but none has a full digital flow at advanced nodes. HiSilicon is a world-class design house. Many Chinese AI-chip firms (Cambricon, Biren, Moore Threads, MetaX) designed for TSMC before the 2022–24 controls cut off access.`,
controls:`- **EDA software for GAAFET design (ECCN 3D006)** was controlled in Aug 2022.
- **May 2025:** the US briefly required licenses for essentially all EDA sales to China. This was lifted in early July 2025 as part of the London trade framework.
- **Jan 2025 foundry due-diligence rule:** foundries must verify that advanced-node designs are not for restricted parties. It is keyed to ≤16/14 nm and a transistor-count threshold, and limits tape-outs from unapproved IC designers.`}});

N({id:'arch',parent:'design',title:'Architecture & microarchitecture',short:'Deciding what to compute, how data moves, and where the bottleneck will be.',tags:'roofline systolic tensor core',
fig:()=>S.fig(S.svg('0 0 640 280',`
${S.box(20,20,600,40,'HBM stacks (8 × ~1 TB/s each)','nd')}
${S.box(20,80,600,40,'L2 / last-level SRAM (~50–100 MB) + network-on-chip','ox')}
${[0,1,2,3,4,5].map(i=>S.r(20+i*102,140,90,70,'pan',8)+S.r(20+i*102,140,90,70,'k',8)+S.r(30+i*102,150,70,32,'res',4)+S.t(65+i*102,171,'MMA','b')+S.t(65+i*102,200,'regs · L1','s')).join('')}
${S.box(20,228,290,40,'NVLink / scale-up SerDes','nit')}${S.box(330,228,290,40,'PCIe / NIC / scale-out','nit')}
${S.a(320,60,320,80)}${S.a(320,120,320,140)}`),'A generic AI accelerator. Matrix-multiply arrays dominate the area, and everything else exists to keep them fed.'),
levels:{
simple:`Before any circuit is drawn, architects decide what kind of work the chip is for and how data will flow through it. An AI chip does huge numbers of multiply-and-add operations on big tables of numbers (matrices). The trick is keeping the math units busy. Most of the time they are waiting for data to arrive from memory, not doing math.

So architects make trade-offs. They ask how much fast on-chip memory to include and how many math units to add. They decide how wide to make the "highway" to the external memory chips (HBM). And they decide how the chip will talk to its neighbours, since thousands of these chips work together on one AI model.`,
grad:`### Roofline thinking
Achievable throughput is bounded by compute or by memory bandwidth:

$$ P = min( P_{peak}, I · B ) $$ $I$ is arithmetic intensity (FLOP per byte moved from DRAM). $B$ is memory bandwidth.

The "ridge point" $I^* = P_{peak}/B$ tells you how much data reuse a workload needs. A ~2.5 dense-PFLOP/s (FP8) accelerator with 8 TB/s of HBM has a ridge point of ~300 FLOP/B. Large-batch GEMMs in training sit far above it. Batch-1 autoregressive **decode** reads every weight once per token, so $I$ ≈ 1–2 FLOP/B at FP8 and decode is badly bandwidth-bound. That single fact drives HBM capacity and bandwidth, large SRAM caches (Groq, Cerebras), and speculative decoding.

### Microarchitectural blocks
- **Matrix engines:** systolic arrays (TPU) or warp-level MMA tensor cores (NVIDIA). Each operand fetched from a register or SRAM is reused across many MACs, which cuts energy per op.
- **Memory hierarchy:** register file → L1/shared → L2 → HBM. Each level costs roughly 10× more energy per bit than the one above it.
- **Interconnect:** on-die NoC; die-to-die links (NV-HBI on Blackwell); scale-up fabric (NVLink at ~1.8 TB/s per GPU on Blackwell); scale-out NIC.
- **Number formats:** FP8/FP6/FP4 with block scaling (MX formats) roughly double MAC density per halving of bit-width, because multiplier area scales ~quadratically with mantissa width.`,
deep:`### Energy is the real currency
Approximate 7–5 nm energies:
- 8-bit MAC: ~0.05–0.1 pJ
- 64-bit read from a small local SRAM: ~1–5 pJ
- Crossing the die: ~10s of pJ
- Reading from HBM: ~3–5 pJ/bit, i.e. ~200–300 pJ per 64-bit word

Moving data costs 10²–10³× more than computing on it. The whole microarchitecture is a data-reuse machine. The optimization problem is a *loop-nest scheduling* problem (tiling, dataflow choice: weight-stationary vs output-stationary). Tools like Timeloop/Accelergy formalize the search.

### Why Amdahl bites at scale
In a training cluster, per-chip FLOPs are only useful if the collective-communication fraction (all-reduce, all-to-all for MoE) is overlapped or small. With $f$ the non-overlapped communication fraction and $s$ the per-chip speedup:

$$ speedup = 1/((1−f) + f/s) $$

This is why scale-up domains (NVL72) and low-latency fabrics are architectural, not just system, decisions.

### Frontier
- **Disaggregated inference:** prefill and decode on different hardware.
- **Near-memory compute:** logic in the HBM base die.
- **Optical I/O / co-packaged optics:** pushes past electrical reach limits.
- **Sparsity and low-precision formats:** MXFP4 with microscaling, with accuracy maintained by per-block exponents.`},
widget:(h)=>{const w=S.wid(h,'Roofline model','Drag peak compute and memory bandwidth. The dot marks the workload intensity you choose; decode sits near the left edge, training GEMMs to the right.');
 const o=S.out(w);let v;
 const d=S.plot(w,{id:'rf',x:[0.1,10000],y:[1,10000],logx:1,logy:1,xl:'Arithmetic intensity (FLOP/byte)',yl:'TFLOP/s',
  series:()=>[{pts:S.fn(I=>Math.min(v.P,I*v.B),0.1,10000,200,1),label:'attainable'}],
  marks:()=>[{x:v.P/v.B,label:'ridge'},{pt:[v.I,Math.min(v.P,v.I*v.B)]}]});
 v=S.ctl(w,[{k:'P',label:'Peak compute',min:100,max:5000,step:50,value:2500,unit:'TFLOP/s'},{k:'B',label:'HBM bandwidth',min:1,max:20,step:.5,value:8,unit:'TB/s'},{k:'I',label:'Workload intensity',min:-1,max:4,step:.05,value:0.2,fmt:x=>S.fmt(10**x),unit:'FLOP/B'}],
  x=>{x.I=10**x.I;v=x;const a=Math.min(x.P,x.I*x.B);o.innerHTML=`${a.toFixed(0)} TFLOP/s <small>attained · ${(100*a/x.P).toFixed(1)}% of peak · ridge at ${(x.P/x.B).toFixed(0)} FLOP/B</small>`;d()});},
policy:{
who:`Merchant GPUs: NVIDIA (the large majority of AI accelerator revenue) and AMD. Custom ASICs: Google TPU (co-designed with Broadcom), AWS Trainium (Annapurna/Marvell/Alchip), Meta MTIA, Microsoft Maia, OpenAI with Broadcom. Startups: Cerebras, Groq, Tenstorrent, Etched.`,
choke:`Architecture talent and software ecosystems (CUDA) are the moat more than any single block. HBM bandwidth per chip is limited by HBM supply.`,
china:`- **Huawei Ascend 910B/910C:** Da Vinci cores; the 910C is two dies; CANN software stack.
- **Cambricon MLU series.**
- **Hygon DCU:** AMD-derived.
- **Biren, Moore Threads, MetaX, Enflame, Iluvatar.**

Architecture is not the gap. Process, HBM, and software maturity are.`,
controls:`- **ECCN 3A090 thresholds** are defined architecturally: Total Processing Performance (TPP = 2 × MacTOPS × bit length) ≥ 4800, or TPP ≥ 1600 with performance density ≥ 5.92. "Gray zone" bands catch chips just below. This is why export-compliant SKUs (A800, H800, then H20) were architected around the lines, e.g. cutting interconnect or FLOPs while keeping HBM.
- **Dec 2024:** HBM itself was controlled by memory-bandwidth density.
- **2025:** H20 sales to China were first licensed (April), then allowed under a revenue-share arrangement (August). Beijing in turn discouraged purchases.
- **2026:** H200 exports to China were approved case by case, with a reported 25% payment to the US government. As of a May 2026 summary, licences covering about a quarter of the volume requested had been approved and none had shipped, and Nvidia later said it had stopped shipping H200s to China. Blackwell and Rubin remain barred.`}});

N({id:'rtl',parent:'design',title:'RTL design & verification',short:'Writing hardware as code, then trying to prove it correct before it is frozen in silicon.',tags:'SystemVerilog UVM formal emulation',
levels:{
simple:`Hardware engineers describe the chip's behaviour in special languages like SystemVerilog. A line of hardware code doesn't run step by step like software. Everything in it happens at once, on every tick of the clock.

The scary part is that a bug can't be patched once silicon is made. A new mask set costs tens of millions of dollars and months of delay. So teams spend more time testing than designing. They run billions of simulated cycles, use mathematical proofs, and run the design on giant FPGA-based "emulators" that are fast enough to boot real software before the chip exists.`,
grad:`### RTL
Register-transfer level describes state (flip-flops) and the combinational logic between clock edges. Synthesizable constructs map to gates. Non-synthesizable ones (delays, file I/O) exist only for test benches. Designs are partitioned into clock domains; crossings need synchronizers and are checked by CDC tools.

### Verification methods
- **Simulation:** UVM test benches with constrained-random stimulus, scoreboards, and functional-coverage closure. Simulation runs at only ~10–1,000 Hz for a full SoC.
- **Formal verification:** model checking of SystemVerilog assertions, and *equivalence checking* between RTL and netlist at every transformation.
- **Emulation and prototyping:** Cadence Palladium, Synopsys ZeBu, Siemens Veloce, and FPGA prototypes run at MHz speeds, enough to boot an OS and run firmware and drivers pre-silicon.
- **Power intent:** UPF describes power domains, isolation, and retention, and is verified separately.

### Why verification dominates
State space grows exponentially with state bits. A large chip has ~10^9 state elements, so coverage is necessarily *sampled*. Escaped bugs are handled by *chicken bits* (configuration bits that disable features), microcode or firmware patches, and metal-only respins. Spare gates are sprinkled through the layout so fixes can be made by changing only a few upper metal masks.`,
deep:`### Formal methods at scale
Bounded model checking unrolls the transition relation $T(s,s')$ for $k$ cycles. It asks a SAT/SMT solver whether a property violation is reachable. Unbounded proofs use induction or IC3/PDR. They work well on control-heavy blocks (arbiters, coherence protocols, CDC) and poorly on datapaths. Floating-point units are verified with specialized theorem proving or decomposition. The famous 1994 Pentium FDIV bug made formal datapath verification standard practice.

### Silicon validation and test insertion
Design-for-test (DFT) adds scan chains, which turn every flip-flop into a shift register. Automatic test-pattern generation (ATPG) then targets stuck-at and transition-delay faults, usually reaching >99% fault coverage. Memory BIST covers SRAM arrays. Large designs add **in-field / in-system test**, because silent data corruption (SDC) from marginal cores is now a measured problem at hyperscale. Meta and Google have reported defect rates of order 1 in 1,000 machines.

### LLMs in the loop
As of 2025–26, LLM-assisted RTL generation, assertion writing, and debug triage are moving into production flows (Synopsys.ai, Cadence JedAI and Cerebrus, NVIDIA ChipNeMo). Verification closure, not RTL authorship, remains the bottleneck.`},
policy:{
who:`Simulation, formal, and emulation tools: Cadence, Synopsys, Siemens. Emulators are multi-$M boxes with a handful of vendors.`,
choke:`Hardware emulators are a near-triopoly, and leading-edge SoC teams cannot verify without them.`,
china:`- **Emulation:** X-Epic (芯华章) and others are building domestic emulators. Capacity and maturity lag.
- **Open source:** heavy use of open-source RISC-V and verification frameworks, e.g. Verilator and the OpenXiangShan project.`,
controls:`EDA restrictions apply here as in [[design|Design]]. RISC-V openness is a recurring policy debate. No broad US restriction on RISC-V work benefiting China had been adopted as of mid-2026.`}});

N({id:'synth',parent:'design',title:'Logic synthesis & timing',short:'Compiling RTL into a netlist of standard cells that meets the clock.',tags:'static timing analysis STA setup hold power',
fig:()=>S.fig(S.svg('0 0 640 200',`
${S.box(20,70,70,50,'FF','pan','launch')}${S.box(550,70,70,50,'FF','pan','capture')}
${[0,1,2,3].map(i=>S.r(120+i*105,75,80,40,'ox',8)+S.r(120+i*105,75,80,40,'k',8)+S.t(160+i*105,100,['NAND2','INV','AOI22','XOR2'][i],'b')+S.a(i?95+i*105:90,95,i?118+i*105:118,95)).join('')}${S.a(520,95,548,95)}
${S.p('M20 160h80v-20h120v20h400','cus')}${S.t(60,182,'t_clk→q','s mth')}${S.t(260,182,'Σ cell + wire delay','s')}${S.t(500,182,'t_setup + skew','s mth')}
${S.t(320,40,'Critical path: the slowest register-to-register route sets the maximum clock frequency','s')}`),'One timing path. Static timing analysis checks every such path in the design.'),
levels:{
simple:`Synthesis software takes the hardware code and turns it into a list of basic building blocks, the "standard cells" (AND, OR, flip-flops and so on) from the factory's catalogue. It wants the smallest, lowest-power set of blocks that does the job.

It then checks timing. A signal leaving one memory element must reach the next one before the next clock tick. The slowest route sets the top speed of the whole chip, so the tools hunt for those slow routes and fix them.`,
grad:`### What synthesis does
1. Elaborate RTL into a generic Boolean network.
2. Technology-independent optimization: two-level and multilevel logic minimization, retiming, and FSM re-encoding.
3. **Technology mapping** onto the foundry's standard-cell library, which typically has thousands of cells across drive strengths and threshold-voltage flavours (uLVT/LVT/SVT/HVT).
4. Timing- and power-driven restructuring: gate sizing, buffering, and multi-Vt swaps.

### Static timing analysis
For every register-to-register path, setup timing requires:

$$ t_{clk→q} + t_{logic} + t_{wire} + t_{setup} ≤ T_{clk} + t_{skew} $$

Hold timing requires that data not race through within the same edge:

$$ t_{clk→q} + t_{min path} ≥ t_{hold} + t_{skew} $$

Hold violations can't be fixed by slowing the clock, which makes them fatal in silicon. STA checks every path across **corners** (process: SS/TT/FF; voltage; temperature, including temperature inversion at low $V_{DD}$) and **modes**. Leading designs are signed off at dozens of MCMM scenarios.

### Power
Dynamic power is set by switching activity $α$, switched capacitance $C$, supply $V$, and frequency $f$:

$$ P_{dyn} = α C V^2 f,  P_{leak} = V·I_{off}(V_{th}, T) $$

Clock gating cuts $α$ for idle logic. Multi-Vt trades leakage against speed. Dynamic voltage and frequency scaling exploits the $V^2$ term.`,
deep:`### Cell delay models
Cell delay is characterized with **NLDM** tables (delay as a function of input slew and output load) or current-source models (CCS/ECSM). Current-source models capture Miller effects and waveform shape, which matter at sub-nm-scale slews. Variation is modeled per cell via **LVF** (Liberty Variation Format): σ of delay per arc. Path σ is then aggregated statistically:

$$ σ_{path} ≈ \sqrt{Σσ_i^2 + ρ-correlated terms} $$

The tool does not stack worst cases, which recovers a large share of the frequency headroom that flat derates would waste.

### Why near-threshold is hard
Gate delay scales roughly as $C V/(V−V_{th})^α$, with α≈1.3 for velocity-saturated devices (alpha-power law). Near $V_{th}$, delay and its *variability* blow up exponentially, because subthreshold current is exponential in $V_{th}$ variation. That is the physics behind both the efficiency gains and the timing pain of low-voltage AI inference parts.

### ML in synthesis
Reinforcement learning and Bayesian optimization now drive the flow knobs (Synopsys DSO.ai, Cadence Cerebrus), reportedly gaining several percent in PPA. Google's AlphaChip line of work applied RL to macro placement. Its claimed gains were contested in the literature.`},
widget:(h)=>{const w=S.wid(h,'Alpha-power delay vs voltage','Normalized gate delay ∝ V/(V−Vth)^α. Move Vth and watch the delay curve steepen as the supply nears threshold.');const o=S.out(w);let v;
 const d=S.plot(w,{id:'ap',x:[0.4,1.1],y:[0.5,50],logy:1,xl:'Supply voltage V_DD (V)',yl:'Delay (norm. to 0.75 V)',
 series:()=>{const f=V=>V/Math.pow(V-v.vt,v.a),n=f(0.75);return[{pts:S.fn(V=>V>v.vt+0.01?f(V)/n:NaN,0.4,1.1,300),label:'delay'},{pts:S.fn(V=>V>v.vt+0.01?(V*V/(0.75*0.75)):NaN,0.4,1.1,100),label:'energy per op (∝V²)',dash:1}]},marks:()=>[{x:v.vt,label:'V_th'}],legend:1});
 v=S.ctl(w,[{k:'vt',label:'Threshold voltage',min:0.2,max:0.4,step:0.01,value:0.3,unit:'V'},{k:'a',label:'α (velocity saturation)',min:1,max:2,step:0.05,value:1.3}],x=>{v=x;const f=V=>V/Math.pow(V-x.vt,x.a);o.innerHTML=`${(f(0.5)/f(0.75)).toFixed(1)}× <small>slower at 0.50 V than at 0.75 V, for ${(0.25/0.5625*100).toFixed(0)}% of the switching energy</small>`;d()})},
policy:{who:`- **Synthesis:** Synopsys Fusion Compiler/Design Compiler and Cadence Genus.
- **STA signoff:** Synopsys PrimeTime and Cadence Tempus.
- **Library characterization:** Synopsys SiliconSmart, Cadence Liberate.`,choke:`PrimeTime is the de facto signoff standard. Foundries correlate their models to it.`,china:`Empyrean and others offer point tools for timing and library characterization. Domestic synthesis and STA at advanced nodes is a known gap.`,controls:`Same EDA hooks as [[design|Design]]. Standard-cell libraries are foundry IP and are covered by the foundry's own export compliance.`}});

N({id:'pnr',parent:'design',title:'Physical design',short:'Floorplan, place, clock, route: turning a netlist into polygons.',tags:'place and route floorplan clock tree CTS IR drop',
fig:()=>S.fig(S.svg('0 0 640 305',`
${S.r(20,20,600,260,'pan',6)+S.r(20,20,600,260,'k',6)}
${S.r(36,36,160,100,'ox',4)+S.t(116,92,'SRAM macros','b')}${S.r(36,150,160,114,'ox',4)+S.t(116,212,'SRAM macros','b')}
${S.r(212,36,250,228,'res',4)}${S.t(337,150,'Standard-cell area','b')}${S.t(337,170,'(placed + routed logic)','s')}
${S.r(478,36,126,228,'nit',4)+S.t(541,140,'SerDes /','b')+S.t(541,158,'HBM PHY','b')}
${[0,1,2,3,4,5,6,7,8,9,10].map(i=>`<line x1="212" x2="462" y1="${46+i*21}" y2="${46+i*21}" stroke="var(--cu)" stroke-width="2" opacity=".5"/>`).join('')}
${S.p('M337 264V200M337 200H270M337 200H404M270 200V120M404 200V120M270 120H240M270 120H300M404 120H374M404 120H434','tl')}
${S.t(320,296,'Copper lines: power rails · Teal: H-tree clock','s')}`),'A simplified floorplan. Macros and I/O PHYs are placed first, logic fills the rest, the clock tree is synthesized, and then tens of kilometres of wire are routed.'),
levels:{
simple:`Physical design is where the abstract list of gates becomes a real drawing. First the floorplan: big blocks like memory arrays and the high-speed I/O circuits get placed. Then software places millions of standard cells, builds a tree of wires to deliver the clock signal everywhere at the same instant, and routes all the connections across a dozen or more metal layers.

A big AI chip contains tens of kilometres of wire, all of which have to fit, meet timing, avoid overheating, and obey thousands of manufacturing rules.`,
grad:`### Flow
1. **Floorplan:** die size, macro placement, I/O ring or bump map, power grid (straps on upper metals feeding rails on M0/M1).
2. **Placement:** global placement minimizes a smoothed wirelength (weighted-average or log-sum-exp approximations of half-perimeter wirelength, HPWL) subject to a density constraint. Modern placers (RePlAce/ePlace) treat cells as charges and density as an electrostatic potential solved with FFTs. Legalization then snaps cells onto rows.
3. **Clock tree synthesis:** a buffered tree or mesh targeting skew of a few ps across the die. Useful skew is exploited deliberately.
4. **Routing:** global routing on a coarse grid, then detailed routing obeying the design rules, including multipatterning colour rules on the tight metals.
5. **Optimization loops:** sizing, buffering, and rerouting until timing, power, and congestion converge.

### Power integrity
The supply grid must keep IR drop to a few percent of $V_{DD}$ under worst-case activity. A 1 kW die at 0.75 V draws ~1,300 A. Dynamic droop from $L·di/dt$ is handled by on-die decoupling capacitance and by package and board design. Electromigration limits set minimum wire widths for current-carrying nets.`,
deep:`### Why wires dominate now
Wire resistance per unit length scales as $ρ/(w·h)$. Copper's effective resistivity at ~10 nm linewidths is several times bulk, because of surface and grain-boundary scattering plus barrier volume (see [[rc|RC scaling]]). Distributed RC delay of an unbuffered wire scales as:

$$ t ≈ 0.38·r c L^2 $$

The optimal repeated wire's delay is linear in $L$ but costs repeater area and power. At N3/N2, local interconnect delay can exceed gate delay for paths longer than a few dozen cell pitches, so placement quality is now a first-order PPA lever.

### Backside power delivery changes the problem
With BSPDN (Intel PowerVia on 18A; TSMC Super Power Rail on A16), power moves to the wafer's back side. That frees ~10–20% of front-side routing tracks and cuts IR drop. It also creates new problems:
- thermal hot-spots, because the device layer is now sandwiched between two BEOL stacks
- debug access, since backside probing of the transistors is blocked
- new DRC classes

### Machine learning for routing
Congestion and DRC-hotspot prediction from early placement maps (CNNs, GNNs) is in production. Full learned routers are not, because detailed routing is a constraint-satisfaction problem where exactness matters.`},
widget:(h)=>{const w=S.wid(h,'Wire delay: unbuffered vs repeated','Distributed RC delay grows as L² unless you insert repeaters, which makes it roughly linear. Values approximate an intermediate-layer copper line at ~40 nm pitch.');let v;const o=S.out(w);
 const d=S.plot(w,{id:'wd',x:[0,2000],y:[0,400],xl:'Wire length (µm)',yl:'Delay (ps)',legend:1,series:()=>{const r=v.r,c=0.2;/*Ω/µm, fF/µm*/const R0=2000,C0=1;const ub=L=>0.38*r*c*L*L*1e-3+0.69*R0*c*L*1e-3;const kopt=Math.sqrt(0.4*r*c/(0.7*R0*C0));const rp=L=>L*2*Math.sqrt(0.7*R0*C0*0.4*r*c)*1e-3*1.2;return[{pts:S.fn(ub,0,2000),label:'unbuffered'},{pts:S.fn(rp,0,2000),label:'optimally repeated'}]}});
 v=S.ctl(w,[{k:'r',label:'Wire resistance',min:5,max:60,step:1,value:25,unit:'Ω/µm'}],x=>{v=x;const L=500,ub=0.38*x.r*0.2*L*L*1e-3+0.69*2000*0.2*L*1e-3;o.innerHTML=`${ub.toFixed(0)} ps <small>for a 500 µm unbuffered line, about ${(ub/12).toFixed(0)} FO4 gate delays at a ~12 ps FO4</small>`;d()})},
policy:{who:`- **Place-and-route:** Synopsys IC Compiler II / Fusion Compiler and Cadence Innovus.
- **Power integrity:** Ansys RedHawk (now part of Synopsys) and Cadence Voltus.
- **Implementation services:** often outsourced to design-service firms (Alchip, GUC, Socionext) close to the foundry.`,choke:`Foundry-qualified place-and-route at N3/N2 exists only from Synopsys and Cadence.`,china:`- **Tools:** domestic place-and-route is immature at advanced nodes. Open-source flows (OpenROAD) are used for research and mature nodes.
- **Design services:** Chinese design-service firms (VeriSilicon) are significant at mature nodes.`,controls:`EDA controls ([[design|Design]]). Taiwan's design-service houses fall under TSMC's own due-diligence screening and US rules on advanced-node tape-outs.`}});

N({id:'signoff',parent:'design',title:'Physical verification & signoff',short:'DRC, LVS, extraction, and the final go/no-go before masks are made.',tags:'DRC LVS parasitic extraction tapeout',
levels:{
simple:`Before a design goes to the factory, software checks it against the factory's rulebook. There can be thousands of rules, like "these two wires must be at least this far apart" or "this hole must be completely covered by metal". It also confirms the drawing matches the intended circuit exactly, and it estimates the hidden resistance and capacitance of every wire to re-check timing. Only when everything passes does the team "tape out".`,
grad:`### The checks
- **DRC (design-rule check):** geometric rules from the PDK, now numbering in the thousands at N3. They cover spacing, width, enclosure, density, end-of-line rules, multipatterning colouring, and via rules. Many are context-dependent ("spacing depends on parallel run length and width").
- **LVS (layout vs schematic):** extracts devices and connectivity from polygons and compares them with the netlist.
- **Parasitic extraction (PEX):** field-solver-calibrated R and C, including coupling caps, for every net. The output is SPEF, which feeds the final STA.
- **ERC, antenna, ESD, and reliability checks:** antenna rules prevent plasma charging from damaging gate oxides during [[etch|etch]].
- **Density fill:** dummy metal is inserted so that [[cmp|CMP]] removes material uniformly.

### Tapeout
The signed-off database goes to the foundry, which:
1. runs its own checks
2. applies [[opc|OPC]] and fracturing
3. writes masks

A "metal-only" respin, changing just some upper masks, is far cheaper than a full "base-layer" respin.`,
deep:`### Extraction physics
Capacitance extraction solves Laplace's equation, $∇·(ε∇φ)=0$, around 3D conductor geometry with layered dielectrics, including low-k and air gaps. Production tools use pattern-matched libraries calibrated to random-walk or boundary-element solvers (e.g. Raphael, QuickCap) to stay within ~1–2% of a golden reference.

At advanced nodes, resistance extraction must also capture:
- width-dependent resistivity (size effects)
- via resistance, which now dominates many short nets
- barrier and liner thickness

### Pattern-based yield signoff
Beyond rules, foundries ship **DFM pattern libraries** of "hotspots", 2D configurations known to fail in lithography or CMP even though they are DRC-clean. Lithography-friendly design checks run a fast litho simulation on the full chip. This blurs the boundary between design and [[opc|OPC]].

### Reticle-size economics
A full-reticle die (~26×33 mm) at a defect density of 0.1 cm⁻² has Poisson yield $e^{−8.6×0.1}≈42\%$ before repair or redundancy. This is why big chips carry spare SMs/cores and are sold in binned SKUs (see [[yield|yield]]).`},
policy:{who:`- **DRC/LVS:** Siemens Calibre dominates signoff, alongside Synopsys IC Validator and Cadence Pegasus.
- **Extraction:** Synopsys StarRC and Cadence Quantus.`,choke:`Calibre rule decks are the foundry's golden reference at many nodes.`,china:`Empyrean has physical-verification tools used at mature nodes.`,controls:`EDA controls. PDKs themselves embody controlled technology: foundries restrict access to advanced PDKs under their export-compliance programs.`}});

N({id:'dtco',parent:'design',title:'PDK & design–technology co-optimization',short:'The interface between fab and designer: rules, models, cells. Increasingly co-invented.',tags:'PDK SPICE BSIM standard cell track height',
fig:()=>S.fig(S.svg('0 0 640 220',`
${[6,5].map((t,j)=>{const x=40+j*300;let s=S.r(x,30,240,t*24,'pan',4)+S.r(x,30,240,t*24,'k',4);for(let i=0;i<t;i++)s+=`<line x1="${x}" x2="${x+240}" y1="${30+i*24+12}" y2="${30+i*24+12}" stroke="var(--cu)" stroke-width="5" opacity="${i===0||i===t-1?1:.45}"/>`;for(let g=0;g<5;g++)s+=`<line x1="${x+28+g*46}" x2="${x+28+g*46}" y1="30" y2="${30+t*24}" stroke="var(--poly)" stroke-width="8" opacity=".8"/>`;return s+S.t(x+120,30+t*24+22,t+'-track cell','b')}).join('')}
${S.t(320,206,'Same gates, fewer routing tracks: cell height shrinks without shrinking the minimum pitch','s')}`),'Track-height scaling: a DTCO lever that shrinks area without new lithography.'),
levels:{
simple:`The PDK (process design kit) is the factory's instruction manual for designers. It holds the rules, the computer models of how transistors behave, and the catalogue of ready-made building blocks. At today's tiny sizes, the factory and its biggest customers co-design these rules and blocks together, because squeezing out density is now as much clever arrangement as smaller printing.`,
grad:`### What's in a PDK
- **Design rules** and runsets (DRC/LVS/PEX decks).
- **Compact device models** (BSIM-CMG for FinFET and GAA) with corner and statistical variants.
- **Standard-cell, I/O, and SRAM libraries.**
- **Parasitic technology files.**
- **Reliability models:** EM, TDDB, BTI aging.

### The scaling metrics that matter
"N3" or "18A" are marketing labels and correspond to no physical feature. Real metrics:
- **CPP** (contacted poly pitch): ~48–51 nm at N3, ~45–48 at N2.
- **MMP** (minimum metal pitch): ~23 nm at N3 class.
- **Cell height** = track count × MMP.
- **SRAM bitcell area:** ~0.021 µm² at N3E/N2 (HD 6T). SRAM barely scaled from N5 to N3E.

The standard-cell footprint is roughly $CPP × cell height$, so area scaling comes from both pitches and track reduction.

### DTCO levers
- Fin depopulation.
- **Contact-over-active-gate:** saves area at cell boundaries.
- **Single diffusion break:** replaces double, saving a CPP between cells.
- **Buried power rail / backside power:** removes the power rails from the cell's tracks.
- GAA sheet-width flexibility.`,
deep:`### Compact modeling physics
BSIM-CMG computes the surface potential self-consistently for a multi-gate geometry and derives current with a drift–diffusion core corrected for:
- velocity saturation and quasi-ballistic transport
- quantum confinement, which shifts the threshold and the effective oxide thickness
- short-channel effects (DIBL, threshold roll-off)
- source/drain series resistance, which at N3 is a large fraction of total on-resistance

Statistical models attribute mismatch to sources such as metal-gate work-function granularity, fin/sheet width variation, and line-edge roughness. Pelgrom's law sets the mismatch-area trade:

$$ σ(ΔV_{th}) = A_{VT}/\sqrt{WL} $$

### SRAM: the canary of scaling
The 6T bitcell needs read stability (static noise margin), writability, and low leakage at minimum area. All three degrade with variation. SRAM density stalled N5→N3E (≈0.021 µm² in both), while logic still scaled ~1.6×. That pushes architects toward larger dies, SRAM chiplets (AMD 3D V-Cache), or alternative memories. GAA's continuous sheet width may give modest SRAM recovery at N2.

### Beyond 2 nm
- **CFET:** NMOS stacked on PMOS, which cuts cell height to ~4T.
- **2D-material channels:** MoS₂/WSe₂.
- **Forksheet:** a dielectric wall between N and P.

All three are DTCO-first innovations. The lithographic pitch barely moves.`},
policy:{who:`TSMC (N3/N2/A16), Samsung (SF3/SF2), Intel Foundry (18A/14A), and SMIC/Hua Hong in China. Device-research consortia: imec, plus university labs.`,choke:`Advanced PDKs are released under strict NDA and export compliance. Access is effectively a foundry relationship.`,china:`SMIC's N+2 (7 nm class) and N+3 processes are reached with DUV multipatterning. TechInsights found N+3, marketed as 5 nm-class, significantly less scaled than TSMC and Samsung 5 nm, and yields and costs are worse. SMIC is limited to customers it can legally serve, and Huawei/HiSilicon is a major one.`,controls:`- **US-person rule (Oct 2022):** US persons may not support development or production at Chinese fabs making logic at ≤16/14 nm (non-planar), DRAM at ≤18 nm half-pitch, or NAND at ≥128 layers. That covers DTCO and PDK work.
- **Entity List:** SMIC was added in Dec 2020, with a presumption of denial for 10 nm-and-below items.`}});
