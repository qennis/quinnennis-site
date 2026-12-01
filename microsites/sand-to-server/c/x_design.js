// x_design.js — design-subtree expansion nodes
N({id:'isa-riscv', parent:'arch', ord:10, title:'Instruction set architectures', short:'The contract between software and silicon: x86, Arm, RISC-V, and why the ISA is a business as much as a design choice.', tags:'ISA x86 Arm RISC-V CISC RISC instruction set',
levels:{
simple:`An instruction set is the vocabulary a processor understands: "add these two numbers", "load that value from memory". Software is written in that vocabulary, so changing it means rewriting or translating every program. That is why a few vocabularies dominate: x86 (most PCs and servers), Arm (phones, increasingly servers and laptops) and the newer, open RISC-V. Two chips can speak the same vocabulary and be built completely differently inside, like two cars that both have a steering wheel and pedals.`,
grad:`### What an ISA fixes
- Architectural state: registers, flags, memory model, privilege levels.
- Instruction encoding and semantics, and the memory-ordering rules that multithreaded code relies on.
- It does **not** fix the microarchitecture: pipeline depth, issue width, caches and predictors are free to change between generations.

### The main families
- **x86-64:** variable-length CISC encoding (1 to 15 bytes) decoded into internal micro-ops. Intel and AMD only, because licensing is closed. Strong software moat.
- **Arm (AArch64):** fixed 32-bit RISC encoding, licensed as architecture or as ready cores (Cortex, Neoverse). Dominant in mobile; a growing share of cloud CPUs (Graviton, Axion, Cobalt, Grace).
- **RISC-V:** open specification managed by RISC-V International. Modular: a small base (RV64I) plus standard extensions (M, A, F/D, C, V for vectors). Lets a company build a core with no license fee, but ecosystem maturity (OS, compilers, firmware, validation IP) is the real cost.

### Why RISC vs CISC matters less than it used to
Modern x86 cores crack instructions into RISC-like micro-ops, so the back end looks similar across ISAs. The ISA difference shows up in decoder cost and complexity, code density, and above all in who is allowed to build what.

### Design-flow consequences
The ISA choice sets which core IP to license, which verification suites to run (compliance tests, random instruction generators), and which software stack to bring up. For accelerators, custom ISAs are common but the compiler stack becomes the product.

### Software and ecosystem effects
Binary compatibility is the real lock-in. x86 carries decades of installed software, which is why server and PC share stay sticky; Arm broke in through mobile, then won the cloud by shipping first-class Linux and compiler support. RISC-V gets traction where the buyer controls the whole software stack: embedded controllers, storage and network microcontrollers (several billion cores ship inside GPUs and SSDs as management processors), and accelerator host cores.`,
deep:`### Performance equation
$$\\text{Time} = \\frac{\\text{instructions}}{\\text{program}} \\times \\frac{\\text{cycles}}{\\text{instruction}} \\times \\frac{\\text{seconds}}{\\text{cycle}}$$ the "iron law": the ISA mostly sets the first term, microarchitecture sets CPI, and process sets cycle time.

### Memory models
Arm and RISC-V (RVWMO by default) use weak memory models; x86 uses TSO (total store order). Weaker models permit more reordering in the load/store queue and so cheaper hardware, but shift fences onto software. Apple's M-series exposes a TSO mode in hardware to run translated x86 code efficiently, an example of ISA semantics costing real silicon.

### Vector and matrix extensions
Fixed-width SIMD (AVX-512, NEON) gave way to length-agnostic designs (Arm SVE/SVE2, RISC-V V), which let the same binary run on 128-bit and 512-bit hardware. Matrix extensions (Intel AMX tiles, Arm SME, RISC-V proposals) move small GEMM tiles into the ISA, converging toward what [[tensor-cores|tensor cores]] do on GPUs.

### Frontier (2024 to 2026)
- RISC-V profiles (RVA22, RVA23) aim to stop fragmentation by defining mandatory extension sets for application processors; RVA23 makes vectors mandatory.
- Server-class RISC-V cores and AI-accelerator host cores are the growth segment; mobile and automotive uptake continues.
- Open problems: software ecosystem depth, security of custom extensions, and verification of an unbounded space of vendor-specific instructions.

### Code density and decode cost
Variable-length x86 encodings make parallel decode hard because instruction boundaries are unknown until previous instructions are parsed; designers use predecode bits, micro-op caches, or recent clustered decoders (Intel Skymont/Lion Cove, AMD Zen 5 dual decoders). Fixed-width AArch64 allows trivially wide decode (Apple cores decode 8-9 per cycle). RISC-V's compressed (C) extension gives 16-bit encodings with roughly 25 to 30 percent smaller code than uncompressed RV64 at modest decode cost.

### Energy per instruction
Studies comparing x86 and Arm cores at matched microarchitecture generally find the ISA contributes only a few percent in power or performance; differences are dominated by design effort, process and target frequency. The ISA matters more at the low end, where a decoder or microcode ROM is a large share of a tiny core's area.`,
},
policy:{
who:`x86 is a duopoly (Intel, AMD). Arm Holdings licenses architecture and cores to most mobile and a growing share of data-center designs. RISC-V is an open standard with commercial core vendors (SiFive, Andes, Ventana and others) and in-house designs.`,
choke:`Not the ISA itself but the software ecosystem and the licensing regime: x86 cannot be built without a license from its owners, and Arm's licensing terms can change commercial outcomes.`,
china:`China has treated RISC-V as a route to ISA independence (Alibaba T-Head XuanTie cores, the XiangShan open-source project, many SoC vendors). Loongson uses its own LoongArch.`,
controls:`The ISA specification is open and published, so it is not controllable as such. Controls attach to advanced-node manufacturing, EDA and specific high-performance chips instead. Policy discussions in the US around RISC-V participation have been debated but, as of 2026, no binding restriction on the open standard had been adopted (unverified).`}
});

N({id:'pipeline-hazards', parent:'arch', ord:11, title:'Pipelines and hazards', short:'Overlapping instruction stages raises throughput, but dependencies and branches force stalls and flushes.', tags:'pipeline hazard stall forwarding bypass CPI',
levels:{
simple:`A pipeline is an assembly line for instructions. While one instruction is being executed, the next is being decoded and the one after that is being fetched, so a new instruction can finish every clock tick even though each takes several ticks from start to end. The trouble is dependency: if instruction 2 needs the result of instruction 1, it must wait. If the line guesses wrong at a fork in the program, the half-built work is thrown away. Every extra stage lets the clock run faster, but every wrong guess then wastes more work.`,
grad:`### Classic five stages
Fetch, decode, execute, memory, write-back. Throughput approaches one instruction per cycle if nothing stalls; deeper pipelines (10 to 20+ stages in high-frequency cores) allow shorter cycles but pay more per stall.

### Hazards
- **Structural:** two instructions need the same unit. Fixed by duplicating resources (separate I and D caches, multiple ports).
- **Data (RAW, WAR, WAW):** read-after-write is the true dependency. Fixed by **forwarding** (bypassing) results directly between stages, and by register renaming for the false WAR/WAW cases.
- **Control:** a branch outcome is not known until late. Fixed by [[branch-prediction|prediction]] and speculative execution; a miss flushes the pipe.

### Cost of depth
Effective CPI is roughly $\\text{CPI}_{ideal} + \\text{stall rate} \\times \\text{penalty}$. Branch mispredict penalty is about 12 to 20 cycles in modern big cores. Deeper pipelines also add latch overhead and clock-distribution power, which is why the frequency race ended in the mid-2000s.

### Why it matters for physical design
Pipeline stage boundaries define the register-to-register paths that [[sta-setup-hold|static timing analysis]] checks. Retiming and pipelining are the main RTL-level tools for closing timing at a target clock, trading latency for frequency.

### Numbers to remember
A 5-stage in-order core reaches CPI near 1.2 to 1.5 on integer code. A modern out-of-order flagship sustains IPC of 3 to 6 on friendly code but 1 to 2 on pointer-chasing workloads, because load-to-use latency (4 to 5 cycles) and cache misses serialize dependent chains. Pipelines for GPUs are shallow in the front end but have long, multithreaded execution latencies (4 to 8 cycles for FMA) that warps hide.`,
deep:`### Frequency vs depth
Let total logic delay be $T_{logic}$ and per-stage overhead (clock-to-Q, setup, skew, jitter) be $t_o$. With $n$ stages, $T_{clk} = T_{logic}/n + t_o$. Frequency gain saturates as $n$ grows, while hazard penalties grow roughly linearly in $n$. Optimal depth minimizes $T_{clk}\\cdot\\text{CPI}(n)$, which for typical workloads lands near 15 to 25 FO4 per stage; process scaling and power density pushed products to the shorter-pipeline end.

### Forwarding network cost
An $w$-wide machine with $d$ pipeline stages after execute needs on the order of $w^2 d$ bypass paths. Bypass wires are among the longest, most timing-critical in the core, so wire RC at advanced nodes (see [[rc|RC delay]]) is a limiter on issue width independent of logic.

### Out-of-order and in-order
See [[ooo-execution|out-of-order execution]] for how hardware reorders to hide latency. In-order designs (many GPU lanes, small embedded cores) recover throughput with multithreading instead, which hides latency at the cost of register-file size.

### Frontier
Wide-front-end cores (Apple, Arm Cortex-X, AMD Zen 5, Intel Lion Cove) pair 8-wide or wider decode with large micro-op caches to feed very deep reorder windows; the limiter is increasingly the front end and branch accuracy rather than execution units. Open problem: security (Spectre-class speculation leaks) constrains how aggressively speculative state can be shared.

### Retiming
Retiming moves registers across combinational logic without changing function, subject to the invariant that the register count around every cycle is preserved (Leiserson and Saxe). It minimizes the clock period by solving a shortest-path / min-cost-flow problem on the circuit graph. Synthesis tools apply it automatically, but it complicates equivalence checking and DFT because register names change.

### Clock period decomposition
$T_{clk} = t_{c2q} + t_{logic} + t_{setup} + t_{skew} + t_{jitter}$. At 4 to 5 GHz with FO4 of about 8 to 10 ps in advanced nodes, a stage has roughly 20 to 30 FO4, of which 3 to 5 FO4 is the sequencing overhead, so deeper pipelining quickly saturates. Hence designs pursue IPC (wider issue, bigger windows) rather than frequency, and pay in area and power for the supporting structures.`}
});

N({id:'cache-hierarchy', parent:'arch', ord:12, title:'Cache hierarchy', short:'Small fast SRAM near the core hides slow DRAM; hit rate and bandwidth at each level set real performance.', tags:'cache L1 L2 L3 SRAM AMAT coherence 3D V-Cache',
levels:{
simple:`Main memory is huge but slow, like a warehouse across town. A cache is a small shelf right next to the worker that holds what was used recently. Chips stack several shelves: a tiny very fast one (L1), a bigger one (L2), and a large shared one (L3). Most of the time the thing you need is already on a nearby shelf, so the processor rarely waits for the warehouse. Cache memory often takes up half the area of a modern chip.`,
grad:`### Levels (typical big CPU, 2025)
- **L1:** 32 to 64 KB per core each for instruction and data, 4 to 5 cycle latency.
- **L2:** 1 to 3 MB per core (up to 4 MB+ in recent designs), roughly 12 to 16 cycles.
- **L3 / last-level:** tens to hundreds of MB shared, 40+ cycles; AMD's 3D V-Cache stacks extra SRAM on top of the compute die via [[hybrid|hybrid bonding]].
- DRAM: 80 to 100+ ns, about 300+ cycles.

### Key concepts
- Locality: temporal and spatial; lines are 64 B (128 B on some).
- Associativity, replacement policy (LRU approximations), write-back vs write-through.
- **Coherence** (MESI/MOESI, directory-based at scale) keeps copies consistent across cores; its traffic can dominate on many-core parts.
- Prefetchers detect strides and streams to hide misses.

### Average memory access time
$$\\text{AMAT} = t_{L1} + m_{L1}\\left(t_{L2} + m_{L2}\\, t_{mem}\\right)$$ a miss at the last level costs hundreds of cycles, so a few percent of misses dominate runtime.

### Process connection
SRAM bitcells scale worse than logic (see [[sram-bitcell|SRAM bitcells]]), so cache area share grows each node. This pushes designs toward chiplets with a dedicated cache die and toward large on-package SRAM in AI accelerators.

### Inclusion and sharing policy
Last-level caches may be inclusive (simplifies coherence, wastes capacity), exclusive/victim (AMD, Apple: effective capacity is the sum of levels) or non-inclusive. Intel server parts moved to non-inclusive L3 with large private L2s. Chiplet CPUs make the L3 a per-die resource, so cross-die sharing costs tens of nanoseconds; software placement (NUMA-aware scheduling) matters even inside one socket.

### Area and energy
An L1 hit costs roughly 10 pJ per 64-byte line and a DRAM access hundreds of times more; this energy ratio, not latency alone, is why a few percent of miss-rate improvement shows up as large efficiency gains.`,
deep:`### Miss-rate scaling
Empirically, miss rate falls as a power law in capacity, $m \\propto C^{-\\alpha}$ with $\\alpha \\approx 0.3$ to $0.7$ (the "square-root rule" is $\\alpha = 0.5$), so each doubling of cache buys diminishing returns while area and latency grow (latency roughly $\\propto \\sqrt{C}$ from wire length). Hierarchies exist because no single capacity optimizes both hit time and miss rate.

### Bandwidth, not only latency
Peak L1 bandwidth (two to three loads and one to two stores per cycle, 32 to 64 B each) is orders of magnitude above DRAM. Algorithms that block data to fit in a level move from the memory-bound to compute-bound side of the [[roofline-model|roofline]].

### Coherence at scale
Snooping saturates beyond a few dozen agents; directories add storage (sparse directories, tracking only cached lines). Chiplet CPUs add a second hop: coherence over die-to-die links ([[ucie|UCIe]]-class or proprietary), raising remote-hit latency and making NUMA effects visible within one package.

### Frontier
- 3D-stacked SRAM caches (V-Cache) boost gaming and some HPC workloads by tripling L3 capacity at modest latency cost.
- AI accelerators replace caches with software-managed scratchpads, because tensor access patterns are statically known; compilers tile to the scratchpad.
- Side channels (cache-timing attacks) force partitioning and randomization in LLC designs.

### Wire-limited latency
Cache access time has a fixed array component plus wire delay that scales with the physical span; a 32 MB slice at 5 nm-class nodes takes 10 to 20 ns to cross. Large caches are divided into non-uniform banks (NUCA), with migration of hot lines toward the requesting core. Because SRAM density scales poorly ([[sram-bitcell|SRAM]]), cache capacity per mm$^2$ grows only ~5 percent per node while demand grows faster, a central argument for stacking.

### Replacement and prefetch
Optimal replacement (Belady's) evicts the line reused furthest in the future; practical policies (RRIP, Hawkeye-style learned policies, perceptron reuse predictors) approximate it, closing roughly half the gap between LRU and the oracle on typical benchmarks. Prefetch accuracy and timeliness trade against bandwidth pollution, which matters when memory is already near the [[roofline-model|bandwidth roof]].`}
});

N({id:'branch-prediction', parent:'arch', ord:13, title:'Branch prediction', short:'Guessing which way a branch goes before it is known. Accuracy above 95 percent is what keeps deep pipelines busy.', tags:'branch predictor TAGE speculation BTB mispredict Spectre',
levels:{
simple:`Programs are full of forks: "if this, do that, otherwise do something else". The processor has already started working on the next instructions before it knows which way the fork goes, so it guesses. A good guess saves time; a bad guess means throwing away the work and starting over. The guesser looks at the history of that fork and of the forks before it, and spots patterns. Modern predictors are right more than 95 percent of the time, which is a surprising amount of silicon spent on predicting.`,
grad:`### Why prediction is mandatory
A branch resolves 10 to 20 cycles after fetch in a deep core. Branches occur every 5 to 7 instructions, so without prediction the pipeline would idle most of the time.

### Components
- **Direction predictor:** from 2-bit saturating counters to gshare (global history XORed with PC) to **TAGE** (tagged geometric history lengths, the state of the art for years) and perceptron predictors used in AMD and Samsung designs.
- **Branch target buffer (BTB):** predicts the target address; multi-level BTBs hold thousands to tens of thousands of entries.
- **Return address stack** for calls and returns, and an indirect-target predictor for virtual calls and switch statements.

### Numbers
Mispredict rates are about 1 to 5 percent on typical code. Cost: with 1 branch per 6 instructions, a 2 percent miss rate and 15-cycle penalty adds about $0.05$ CPI, several percent of performance; on a 6-wide core that wastes up to 90 issue slots per miss.

### Security
Spectre exploits speculative execution and predictor state sharing; mitigations (flush on context switch, retpolines, partitioned predictors) cost area and some performance. Predictors are now a security-reviewed block.

### Design flow note
Predictor tables are large SRAMs on timing-critical paths in the front end, so floorplanning places them next to fetch logic and the [[cache-hierarchy|L1 instruction cache]].

### Front-end organization
Modern cores decouple prediction from fetch: a branch-prediction unit runs ahead of the instruction cache and fills a fetch-target queue, which also enables instruction prefetch. A micro-op cache (thousands of entries) bypasses decode on hot loops, and a loop stream detector holds tiny loops. These structures consume a significant share of core area and power, and the front end commonly accounts for 20 to 30 percent of core energy.`,
deep:`### TAGE in brief
Predict using the longest-history table whose tag matches. Tables use history lengths in a geometric series $L_i = \\lfloor \\alpha^{i-1} L_1 + 0.5 \\rfloor$ (e.g. from 4 to over 1000 branches), folded into indices by hashing. A tagged hit overrides a shorter-history or base bimodal prediction; allocation on mispredict goes to a longer table. The geometric series covers both short and very long correlations with logarithmic storage.

### Why accuracy matters nonlinearly
If a mispredict flushes $P$ cycles and the machine would otherwise sustain $W$ instructions per cycle, lost throughput per branch is about $m \\cdot P \\cdot W$ slots. As $W$ and $P$ both grow with core aggressiveness, the benefit of halving $m$ rises faster than linearly, which is why top cores invest tens to hundreds of KB in predictors.

### Limits
Some branches are data-dependent and effectively random (hard-to-predict, "H2P"); neural predictors capture some, but unpredictable branches remain, motivating predication, branch-free coding and runahead/precomputation research.

### Frontier
Large-capacity, long-history predictors with decoupled front ends (Apple, Zen, Golden/Lion Cove cores) and ML-assisted predictors in research. Open problems: closing H2P branches and eliminating Spectre-class leakage without losing prediction benefit.

### Information-theoretic view
A branch with taken-probability $q$ has entropy $H(q) = -q\\log_2 q - (1-q)\\log_2(1-q)$ bits; a predictor with perfect knowledge of the global pattern can do better than $\\min(q,1-q)$ only by exploiting correlation. TAGE's gain comes from conditional entropy given long history being much lower than the marginal entropy for real programs. Hard-to-predict branches typically depend on data loaded from memory, so no history captures them.

### Security cost
Spectre variants force flushing or tagging of predictor state by privilege domain (IBPB, STIBP, eIBRS, and Arm's CSV2). Partitioning shrinks effective capacity per thread, a measurable few-percent performance cost in multi-tenant clouds.

### Storage budget
A high-end predictor (TAGE-SC-L class plus BTB hierarchy) spends 64 to 256 KB of SRAM and consumes a few percent of core power; because lookups happen every cycle on the critical front-end loop, the design uses banked, partially pipelined tables with overriding predictors (a fast small one, then a slower accurate one that can re-steer fetch after 1 to 3 cycles).`}
});

N({id:'ooo-execution', parent:'arch', ord:14, title:'Out-of-order execution', short:'Hardware reorders instructions around stalls using renaming, reservation stations and a reorder buffer.', tags:'out of order ROB register renaming Tomasulo superscalar issue width',
levels:{
simple:`If instruction 5 is waiting for slow memory, instruction 6 may not need it at all. An out-of-order core looks ahead at dozens or hundreds of upcoming instructions, runs whichever ones are ready, and quietly puts results back in the original order so the program never notices. It is like a kitchen cooking several dishes at once but plating them in the order the customers sat down. The result is that one core keeps many of its units busy even when individual instructions stall.`,
grad:`### Pipeline of an OoO core
1. Fetch and decode several instructions per cycle (6 to 10 wide in 2025 flagship cores).
2. **Rename** architectural registers onto a larger physical register file, removing false dependencies.
3. Insert into the scheduler / reservation stations and the **reorder buffer** (ROB).
4. Issue to execution ports when operands are ready.
5. **Retire** in program order, which makes exceptions and mispredicts precise.

### Sizing
Reorder buffers hold roughly 200 to 600+ entries in current high-performance cores; load/store queues of 100+ entries. Window size sets how much memory latency can be hidden: to tolerate a 100 ns miss at 4 GHz (400 cycles) with IPC 4 you would need about 1600 in-flight instructions, so large windows only partly cover DRAM and the rest relies on prefetch and parallel misses (MLP).

### Cost
The scheduler's wake-up/select logic is a CAM-like structure that scales roughly quadratically with window and issue width in area and delay, and it is often the cycle-time-limiting loop. Power per instruction is higher than in-order, which is why efficiency cores in phones and servers are in-order or narrow OoO.

### Design implications
These blocks are custom or heavily hand-tuned datapaths with multi-ported register files, among the hardest blocks for [[placement|placement]] and for closing timing in [[sta-setup-hold|STA]].

### Memory disambiguation
Loads may issue before older stores whose addresses are unknown; a predictor guesses independence and a violation triggers a flush. Store-to-load forwarding, memory-dependence prediction and large load queues are central, and they interact with memory-ordering rules of the [[isa-riscv|ISA]]. A 2025 flagship core has 3 to 4 load ports and 2 store ports, each with address-generation and TLB lookups on the critical path.`,
deep:`### Instruction-level parallelism limits
Throughput is bounded by dependency chains (critical path of the dataflow graph) and by window size. Little's law applies: sustained IPC $\\approx$ window occupancy / average latency. With average instruction latency $\\bar\\ell$ and window $W_{ROB}$, $\\text{IPC} \\lesssim W_{ROB}/\\bar\\ell$. Empirically IPC scales roughly as the square root of window size, the "Pollack-like" diminishing return: doubling the window yields maybe 40 percent more IPC at 2x or more area and power.

### Register file physics
A $2w$-read, $w$-write register file has area growing about as the square of port count because every bit cell needs wordlines and bitlines per port. This is why clustering (split schedulers and register-file banks) and port-limited designs are used.

### Frontier
- Cores with ROBs approaching 600 entries and very wide front ends; micro-op caches and loop buffers to save decode power.
- Value prediction and criticality-aware scheduling research.
- The trend toward heterogeneous big/little cores in one die and chiplet-based core clusters trades per-thread performance against throughput per watt.
- Open problem: efficient hiding of DRAM latency beyond what ROB scaling can achieve, motivating HBM-class bandwidth and larger caches.

### Why wake-up/select scales badly
Each scheduler entry compares its source tags to every result tag broadcast per cycle: $O(W\\cdot w)$ comparators for window $W$ and issue width $w$, with broadcast wire length growing with $\\sqrt{W}$. Designs split schedulers per port group and use age matrices for select. The result is that doubling issue width roughly triples scheduler energy, while IPC grows sublinearly (empirically $\\propto w^{0.4}$ to $w^{0.6}$ on general-purpose code), explaining the diminishing returns of ever-wider cores.

### Memory-level parallelism
Miss-handling resources bound how much latency a big window can hide: with $M$ miss-status registers and DRAM latency $L$, sustained bandwidth is at most $M\\cdot 64\\,\\text{B}/L$; 48 MSHRs at 90 ns give about 34 GB/s per core. Cores therefore pair large windows with deep MSHR queues and hardware prefetchers, and AI-focused designs add dedicated bulk-copy engines.`}
});
N({id:'gpu-arch', parent:'arch', ord:20, title:'GPU architecture (SIMT)', short:'Thousands of simple lanes grouped into warps, hiding memory latency with massive multithreading.', tags:'GPU SIMT warp SM streaming multiprocessor CUDA occupancy',
levels:{
simple:`A CPU is a few brilliant workers; a GPU is thousands of workers who all follow the same instruction at once, each on different data, like a stadium doing "the wave" in lockstep. This is perfect for graphics and for the matrix math in AI, where the same operation repeats billions of times. Instead of making any one task fast, the GPU keeps so many tasks in flight that when some wait for memory, others are always ready to run.`,
grad:`### Organization (NVIDIA terms; AMD and others are analogous)
- A GPU has many **streaming multiprocessors (SMs)**, e.g. 132 enabled SMs on H100 SXM, each with 4 sub-partitions.
- Threads execute in **warps** of 32 in lockstep (**SIMT**). Divergent branches serialize paths within a warp.
- Each SM has a large register file (256 KB), shared memory/L1 (up to ~228 KB on H100), schedulers, FP32/INT32 units, special-function units and [[tensor-cores|tensor cores]].
- A large shared L2 (50 MB on H100, larger on newer parts) and HBM stacks ([[hbm|HBM]]) behind it.

### Latency hiding
A global-memory access takes hundreds of cycles. The SM keeps up to 64 warps resident (**occupancy**) and switches between them every cycle at zero cost, since each warp's registers stay resident. This is why register-file size is as important as ALU count.

### Memory hierarchy rules
Coalesced accesses (a warp reading 128 contiguous bytes) use full HBM bursts; strided access wastes bandwidth. Shared memory is software-managed, bank-conflict-sensitive.

### Trends
Newer generations add asynchronous copy engines (TMA), thread-block clusters with distributed shared memory, and lower-precision formats (FP8, FP4). Performance is then limited by the balance in the [[roofline-model|roofline]] between math and bandwidth.

### Design flow note
GPUs are regular, replicated tiles, which is friendly to hierarchical [[floorplanning|floorplanning]] but stresses power delivery (kW-class packages; see [[ir-drop-signoff|IR drop]]) and yield (partitioned SMs allow harvesting defective units).

### Programming model link
CUDA (and HIP, SYCL) expose grids of thread blocks mapped to SMs; blocks stay resident until completion. Libraries (cuBLAS, cuDNN, CUTLASS, FlashAttention kernels) are tuned per generation, and the compiler stack (PTX to SASS) is the moat that lets NVIDIA ship new hardware with immediately usable software.`,
deep:`### Throughput model
Peak FLOPs $= N_{SM} \\times (\\text{FMA lanes per SM}) \\times 2 \\times f$. Sustained throughput depends on Little's law for memory: to saturate bandwidth $B$ with latency $L$ you need $B \\cdot L$ bytes in flight. With $B = 3.35$ TB/s and a loaded latency near 1 $\\mu$s, $B \\cdot L \\approx 3$ MB must be in flight across the chip, which is why thousands of outstanding requests (and TMA bulk copies) are needed.

### Divergence and utilization
Efficiency for a branch with fraction $p$ of lanes active is $\\approx p$ (both paths execute). Newer architectures give each thread an independent program counter (Volta onward) for correctness, but throughput still favors converged execution.

### Tradeoff: registers vs occupancy
Per-thread register use $r$ limits resident warps: $\\text{warps} \\le \\lfloor R_{SM} / (32\\, r) \\rfloor$. High-ILP kernels (large GEMM tiles) use many registers and low occupancy, relying on software pipelining and async copy instead of thread-level parallelism.

### Frontier (2024 to 2026)
- Blackwell-class designs combine two reticle-limit dies in one package through a ~10 TB/s die-to-die link, a form of the [[chiplets-packaging|chiplet]] approach used for scale-up.
- Rack-scale designs (NVL72) treat 72 GPUs as one NVLink domain ([[scaleup|scale-up]]).
- Open problems: sparse and irregular workloads, power delivery, and programming models that expose locality without CUDA-style manual tuning.

### Scheduling and power
Warp schedulers issue one or two instructions per cycle per sub-partition; dual-issue and operand-collector structures hide register-bank conflicts. Power per SM is dominated by register file and tensor core activity; clock and voltage are managed per GPU with boost algorithms reacting to power and thermal limits within milliseconds, so sustained throughput on dense tensor kernels is power-limited rather than clock-limited.

### Yield and binning
Large dies (800 mm$^2$ class) have low raw yield, so a fraction of SMs are fused off from the start: H100 SXM enables 132 of 144 SMs on the full GH100 die. This turns defects into binning rather than scrap, an architectural form of redundancy comparable to SRAM spare rows ([[bist-mbist|BISR]]).`}
});

N({id:'systolic-array', parent:'arch', ord:21, title:'Systolic arrays', short:'A grid of multiply-accumulate cells passing data neighbor to neighbor so each value fetched is reused many times.', tags:'systolic array TPU matrix multiply MAC dataflow weight stationary',
levels:{
simple:`Matrix multiplication needs the same numbers over and over. A systolic array is a grid of tiny calculators wired to their neighbors. Numbers flow through the grid like a bucket brigade, and each calculator multiplies what passes by and adds it to a running total. Because data moves only to the next cell, and is reused dozens or hundreds of times before it is thrown away, very little energy is wasted on fetching from memory. Google's TPU is the famous example, with a 256 by 256 grid in its first generations.`,
grad:`### Idea
Kung and Leiserson (1978). For $C = A B$, an $N \\times N$ array of **MAC** cells computes one output per cell. Rows of $A$ stream in from the left, columns of $B$ from the top, each skewed in time; partial sums accumulate in place or flow down.

### Dataflow styles
- **Weight-stationary** (TPUv1): weights are preloaded in cells, activations stream through. Good when weights are reused across a batch.
- **Output-stationary:** partial sums stay put; inputs stream.
- **Row-stationary** (Eyeriss) and others optimize total movement energy.

### Numbers
TPUv1 used a 256x256 8-bit array: 65,536 MACs at 700 MHz is about 92 TOPS. Later TPUs use 128x128 bfloat16 arrays per core (multiple per chip). Energy argument: a 8-bit MAC costs of order 0.2 pJ at 7 nm-class nodes, but a DRAM access costs ~100x or more per operand, so reuse is everything.

### Trade-offs
- Utilization: shapes that don't tile the array (small batch, depthwise conv, sparse) waste cells.
- Fill/drain latency of about $2N$ cycles per tile.
- Fixed wiring makes it very area-efficient but inflexible, versus GPU [[tensor-cores|tensor cores]], which are small matrix units inside a flexible thread model.

### Physical design
Perfect regularity makes it ideal for tiled place and route and for DTCO ([[std-cell-architecture|cell-level]] optimization of MAC cells). Clock distribution across a large array is a skew/power challenge handled by [[clock-tree-synthesis|CTS]].

### Beyond matrix multiply
Systolic structures also implement convolution, FIR filters, sorting and dynamic-programming alignment (Smith-Waterman accelerators). The principle in each case is local communication and high reuse. Google's MXUs are fed by large on-chip vector memory and followed by vector units for activation functions, so a TPU core is an array plus supporting engines rather than the array alone.`,
deep:`### Scaling analysis
For tile size $N$, compute per cycle is $N^2$ MACs, while the I/O per cycle at the array boundary is $2N$ operands. Arithmetic intensity at the boundary is therefore $\\sim N/2$ MACs per operand loaded per cycle, which scales linearly with $N$. Doubling $N$ quadruples throughput but only doubles required input bandwidth. Hence large arrays are bandwidth-efficient but suffer utilization loss for matrices whose dimensions are not multiples of $N$ (expected utilization is $\\prod \\lceil d / N \\rceil^{-1} d/N$ per dimension).

### Energy model
Total energy per MAC is $E_{MAC} + E_{move}/R$ where $R$ is the reuse factor (MACs per fetch). In a systolic array $R \\sim N$ for the streamed operand and $R \\sim$ batch for the stationary operand, so energy approaches the bare MAC cost for large $N$ and batch. Precision reduction (INT8, FP8, FP4) cuts $E_{MAC}$ roughly quadratically in bit width for multipliers.

### Frontier
- Higher-dimension arrays with sparsity support (2:4 structured sparsity) and block-floating-point/microscaling formats (MX) for 4-bit inference.
- Wafer-scale and reticle-scale spatial architectures (Cerebras, Groq, Tenstorrent, Google TPU v5/v6/v7) explore dataflow beyond one array.
- Open problems: efficient irregular sparsity, attention (softmax) mapped onto arrays optimized for GEMM, and fault tolerance in giant arrays (spare rows/columns).

### Latency and tile scheduling
For an $N\\times N$ array computing a $K$-deep reduction, a tile takes $K + 2N - 2$ cycles including fill and drain, so efficiency is $K/(K+2N-2)$; double buffering of weights hides load time ($N$ cycles) when $K\\ge N$. Compilers (XLA) choose tile shapes and loop orders to keep $K$ large, which is why small-batch and depthwise convolutions underperform.

### Clock and power distribution
Because data moves only to neighbors, the design tolerates long global-wire latency, and local interconnect stays short (a few cell pitches), which reduces wire energy relative to a crossbar-based GPU datapath. Physical design can use an abutted tile with a regular power grid, simplifying [[ir-drop-signoff|IR-drop]] closure.`}
});

N({id:'tensor-cores', parent:'arch', ord:22, title:'Tensor cores and low-precision math', short:'Matrix-multiply units inside GPU SMs, running FP16 down to FP4 at multiples of ordinary FLOPs.', tags:'tensor core FP8 FP4 bfloat16 MX microscaling mixed precision MMA',
levels:{
simple:`AI mostly multiplies enormous grids of numbers. A tensor core is a special unit in a GPU that multiplies two small blocks of numbers and adds a third block in a single step, instead of one number at a time. It also works with shorter, rougher numbers (16, 8, even 4 bits) because neural networks tolerate that. Fewer bits per number means more calculations per second and per watt, which is why newer GPUs advertise ever-lower precision. Doing a small matrix at once is far cheaper in energy than doing the same multiplications one at a time.`,
grad:`### What it does
A tensor core executes a small matrix multiply-accumulate, $D = A B + C$, on a tile (e.g. 16x8x16 per warp-level instruction), with inputs in low precision and accumulation in higher precision (FP32). Introduced in NVIDIA Volta (2017); AMD has matrix cores, Intel has XMX/AMX.

### Precision ladder
- FP16/BF16: training workhorse; BF16 keeps FP32's 8-bit exponent range.
- TF32, FP8 (E4M3/E5M2) from Hopper (2022), FP4 and block-scaled formats (MXFP4, NVFP4) from Blackwell (2024/25).
- INT8/INT4 for inference.

Each halving of width roughly doubles peak throughput on the same silicon, e.g. H100 about 989 TFLOPS dense BF16 and about 1979 TFLOPS dense FP8 (spec figures, sparsity excluded).

### Why low precision works
Networks have wide statistical redundancy; noise from rounding is small relative to the weight/activation distribution if scale factors are managed. **Block scaling** assigns a shared exponent to 16 to 32 values, giving the dynamic range a tiny element format cannot.

### Cost model
A multiplier's area and energy scale roughly with the square of mantissa width, so FP4 mantissas are ~1/10 or less of the area of BF16 ones; accumulators and data movement then dominate.

### Link to design
Tensor cores are a large share of GPU die area and power density. They are heavily datapath-optimized (custom compressors and carry-save adders), a place where [[dtco|DTCO]] and [[ai-assisted-eda|AI-assisted EDA]] are applied.

### Data movement inside the SM
Tensor cores read operands from registers (older generations) or shared memory/tensor memory directly (Hopper's warpgroup MMA, Blackwell's TMEM), avoiding register-file bandwidth limits. Asynchronous copies (TMA) feed shared memory while math runs, which is why peak FLOPs require carefully pipelined kernels. A GEMM kernel at 80 percent of peak is the product of years of library tuning.`,
deep:`### Number formats
A floating-point value is $(-1)^s \\times 2^{e - b} \\times (1.m)$. E4M3 has 4 exponent and 3 mantissa bits (range to ~448); E5M2 has more range, less precision. Relative rounding error is $\\epsilon = 2^{-(p)}$ with $p$ the mantissa bits, so FP8 E4M3 gives $\\sim 6\\%$ relative step size; accumulation in FP32 prevents error growth with the reduction length $K$.

### Error accumulation
With round-to-nearest in a precision with unit roundoff $u$, a naive sum of $K$ terms has error bound $\\sim K u$ (typical growth $\\sqrt{K} u$). Tensor cores accumulate in at least about 22 to 32 bits internally with truncation and alignment details that differ by vendor, which can make results bitwise non-identical across hardware.

### Microscaling
MX formats attach an 8-bit shared scale (power of two) per block of 32 elements to 4/6/8-bit elements. NVFP4 uses blocks of 16 with an FP8 scale, trading metadata overhead (about 0.5 bit per element) for lower quantization error on outlier-prone tensors.

### Frontier
- Training in FP8 is established at scale; FP4 training recipes (stochastic rounding, Hadamard transforms, high-precision outlier handling) are active research in 2025 to 2026.
- Hardware sparsity (2:4) offers a further 2x on paper; real model uptake is partial.
- Open problem: numerical reproducibility and loss-spike stability at low precision in trillion-token runs.

### Energy scaling with precision
Multiplier energy scales approximately with the product of operand mantissa widths; going BF16 (8-bit mantissa incl. hidden bit) to FP4 (2 to 3 bit) cuts multiplier energy by roughly an order of magnitude, but accumulation in 32-bit adders, alignment shifters, and operand movement set a floor, so measured end-to-end gain from FP8 to FP4 is closer to 1.5 to 2x per operation than 4x.

### Accuracy management
Per-tensor scaling for FP8 requires amax history to avoid overflow in E4M3; transformer layers with outliers in activations (channels with magnitudes 100x median) motivate rotation or smoothing transforms (SmoothQuant, Hadamard) before quantization. The effective bits per value of microscaled formats is $b_{elem} + b_{scale}/k$, e.g. 4 + 8/32 = 4.25 for MXFP4.`}
});

N({id:'roofline-model', parent:'arch', ord:23, title:'Roofline model and memory bandwidth', short:'Attainable performance is the minimum of peak compute and arithmetic intensity times memory bandwidth.', tags:'roofline arithmetic intensity memory wall bandwidth HBM ridge point',
levels:{
simple:`A kitchen can only cook as fast as the stove allows, and only as fast as ingredients arrive from the fridge. A chip is the same: it has a peak speed for arithmetic and a peak speed for fetching data. The roofline model asks how many calculations your program does for every byte it fetches. Few calculations per byte means you are waiting on memory; many means you are waiting on the math units. Most AI inference sits on the memory side, which is why high-bandwidth memory matters so much.`,
grad:`### The model
With peak compute $P_{peak}$ (FLOP/s) and memory bandwidth $B$ (byte/s), a kernel with arithmetic intensity $I$ (FLOP per byte moved) can reach
$$P = \\min\\left(P_{peak},\\; I \\cdot B\\right)$$ the sloped "roof" is bandwidth-bound, the flat roof compute-bound. The **ridge point** is $I^* = P_{peak}/B$.

### Example numbers
H100 SXM: about 989 TFLOPS dense BF16, 3.35 TB/s HBM3, so $I^* \\approx 295$ FLOP/byte. A large GEMM has $I \\sim$ hundreds to thousands (compute-bound). LLM **decoding** at small batch multiplies a weight matrix by a vector: each weight (2 bytes in BF16) is used for 2 FLOPs, so $I \\approx 1$ and performance is $\\sim B$ times 1: about 3 TFLOPS of 989, under 1 percent utilization. Batching raises $I$ roughly in proportion to batch size.

### Raising the roof
- **Bandwidth:** more HBM stacks and faster pins ([[hbm|HBM]] 3E/4), larger caches/SRAM, lower precision (fewer bytes per weight).
- **Intensity:** tiling, operator fusion (FlashAttention), batching, speculative decoding.
- **Compute:** more units, lower precision ([[tensor-cores|tensor cores]]).

### Why it shapes design
Architects pick the ridge point deliberately: a GPU balanced for GEMM-heavy training is bandwidth-starved for serving. The same equation explains the push to [[cowos|2.5D packaging]] and [[hybrid|3D integration]], which raise bandwidth per package edge and lower energy per bit.

### Reading a roofline chart
Plot log-log: x-axis intensity, y-axis performance; the diagonal is bandwidth, the horizontal line compute. Distance below the roof shows headroom (poor utilization, latency exposure, bank conflicts), and moving right needs algorithmic change (tiling, fusion). Named kernels land predictably: element-wise ops and layernorm near $I\\approx 0.1$ to 1; attention without fusion around 10 to 50; large GEMM at hundreds.`,
deep:`### Extensions
Add additional ceilings: cache bandwidth $B_{L2}$ (higher), network bandwidth $B_{net}$ for distributed workloads, and instruction-mix limits (non-tensor FLOPs run at roughly $1/16$ to $1/30$ of tensor peak, relevant to softmax and layernorm). Performance is bounded by the min over all resources: $P \\le \\min_i (I_i B_i)$, where $I_i$ is intensity with respect to the traffic at level $i$.

### Energy roofline
Energy per operation: $E = E_{flop} + E_{byte}/I$. Energy balance point $I_E = E_{byte}/E_{flop}$ is typically higher than the time-balance point because data movement energy (about 10 to 20 pJ/byte from HBM, 100+ pJ/byte for off-package) exceeds the cost of a low-precision FLOP (sub-pJ), so even compute-bound kernels burn most of their energy on movement.

### Memory wall trend
Over two decades peak compute has grown roughly 3x per two years while DRAM bandwidth grew about 1.6x and latency barely improved (Gholami et al. documented this for AI). HBM stacks (1024-bit interface; HBM3E ~1.2 TB/s per stack, HBM4 targeting about 2 TB/s per stack with a 2048-bit interface) are the response, but bandwidth per package is capped by shoreline (edge length) and thermal limits.

### Frontier
- Compute-in-memory and near-memory processing to move $I$ from the software to the hardware.
- KV-cache compression and offload to attack decode-phase intensity.
- Open problem: balancing memory capacity (not just bandwidth) for trillion-parameter models, driving disaggregated memory and CXL pooling.

### Latency-bound regime
The simple roofline ignores latency. Little's law adds a third constraint: achieved bandwidth $\\le N_{inflight}\\cdot s/L$ (bytes in flight per request size per latency). Small kernels, pointer chasing and kernel-launch overheads (~5 to 10 $\\mu$s) fall under a latency roof, which drives CUDA graphs and persistent kernels.

### Multi-chip extension
For distributed training the network adds a ceiling: with all-reduce of $M$ bytes over $p$ devices, time $\\approx 2\\frac{p-1}{p} M / B_{link}$ (ring), so scale-up bandwidth ([[scaleup|NVLink-class]], 0.9 to 1.8 TB/s per GPU) sets the communication roof. Compute-communication overlap is the optimization; mixture-of-experts adds all-to-all traffic with different scaling.`}
});

N({id:'ai-asic-dataflow', parent:'arch', ord:24, title:'AI accelerators beyond GPUs', short:'TPUs, Trainium, MTIA, Ascend and dataflow chips trade GPU flexibility for efficiency on a known workload.', tags:'TPU Trainium MTIA Ascend Groq Cerebras ASIC accelerator custom silicon',
levels:{
simple:`GPUs are general tools that happen to be great at AI. Big cloud companies now also build chips shaped specifically for their own AI workloads, which can do the same job with less power and cost. Google has its TPUs, Amazon has Trainium, Meta has MTIA, and Huawei has Ascend. Other startups go further: one builds a chip the size of a whole wafer, another keeps all the model weights in on-chip memory. The price is flexibility: a chip tuned for today's models may suit tomorrow's less well.`,
grad:`### Design points
- **Matrix-centric with scratchpads:** Google TPU (systolic MXUs plus vector and scalar units, large on-chip memory, software-managed), AWS Trainium/Inferentia, Meta MTIA.
- **Spatial/dataflow:** Cerebras WSE (a wafer-scale engine, ~900,000 cores on WSE-3), Groq LPU (deterministic, SRAM-only weights, compiler-scheduled), SambaNova, Tenstorrent.
- **Chinese designs:** Huawei Ascend 910-series with its CloudMatrix rack-scale systems, Cambricon, Hygon and others.

### Why ASICs win (when they do)
Eliminating general-purpose features (graphics, caches, thread schedulers) buys perhaps 1.5 to 3x efficiency on target workloads. The economics need a large internal volume to amortize [[design-cost-economics|design cost]], so mainly hyperscalers do it, often with a design partner (Broadcom, Marvell, Alchip, GUC, MediaTek).

### Interconnect is the product
Scale-up and scale-out fabrics (TPU's 3D torus with optical circuit switching, Trainium's NeuronLink) matter as much as the die; see [[scaleup|scale-up networking]].

### Software moat
Compiler stacks (XLA, Neuron, PyTorch/Triton backends) determine utilization. NVIDIA's advantage is largely CUDA's ecosystem, not only silicon.

### Supply chain
Almost all leading-edge accelerators are fabricated at TSMC and use HBM and [[cowos|CoWoS]] packaging; availability of these, not design capacity, is the common bottleneck.

### Case studies
Google TPU: roughly one generation per year, scaled via pods of thousands of chips on optical circuit-switched torus; Ironwood (TPU v7, 2025) targeted inference with large HBM capacity. AWS Trainium2/3 targets cost-per-token with NeuronLink all-to-all pods. Meta MTIA focuses on recommendation inference. Cerebras uses wafer-scale integration with 44 GB on-wafer SRAM to avoid HBM. Each makes a different bet on where the roofline bottleneck lies ([[roofline-model|roofline]]).`,
deep:`### Efficiency decomposition
Energy per useful operation: $E_{op} = E_{arith} + E_{sram}/R_{s} + E_{hbm}/R_{h} + E_{net}/R_{n}$, with reuse factors $R$ at each level. ASIC advantage comes from raising the reuse factors via workload-specific tiling and from deleting control overhead (instruction fetch/decode and scheduling can consume tens of percent of GPU energy for small kernels).

### Spatial architectures
A spatial chip maps the model graph onto physical tiles with static routing; latency is deterministic and utilization high at batch 1, which suits low-latency inference. Limits: model size versus on-chip SRAM (tens of MB to ~GB total at wafer scale) forces pipelining across many chips, and the compiler must solve placement and routing of a dataflow graph, a problem mirroring [[placement|chip placement]].

### Frontier (2024 to 2026)
- Hyperscaler silicon share growth; custom accelerators reported to be a rapidly rising portion of AI capex, though NVIDIA remains the majority of merchant spend (est.).
- Inference-specialized parts that trade HBM for SRAM or LPDDR plus large capacity, and disaggregated prefill/decode hardware.
- Open problems: designing for model-architecture uncertainty (MoE, state-space, long-context) with 2 to 3 year chip cycles; and software portability across vendors.

### Why design partners matter
Hyperscalers supply architecture and software while partners (Broadcom, Marvell, Alchip, GUC, MediaTek) provide SerDes, HBM PHY, packaging and physical design, plus access to foundry capacity. This split shifts margin and risk: the partner's IP and physical design expertise ([[serdes|SerDes]], [[ucie|die-to-die]]) is a gating resource, and the partner earns a share of per-unit revenue on top of NRE.

### Economic threshold
If a custom chip delivers cost-per-token advantage $\\eta$ versus merchant GPUs and the buyer consumes $N$ accelerators, break-even requires $N\\,c_{GPU}\\,\\eta > C_{NRE}+C_{SW}$ (software costs), so with NRE of USD 500M to 1B (est.) and per-GPU prices of USD 25-40k, a 20 to 30 percent advantage needs on the order of 100,000 or more units over the product life, consistent with only the largest cloud providers doing this at scale.`,
},
policy:{
who:`Merchant GPUs are dominated by NVIDIA, with AMD second. Custom accelerators are designed by hyperscalers with partners such as Broadcom and Marvell. All leading designs are manufactured by TSMC (est. nearly all).`,
choke:`Leading-edge foundry capacity, HBM supply (SK hynix, Samsung, Micron) and advanced packaging (CoWoS), not the design itself.`,
china:`Huawei Ascend, Cambricon, Hygon, Moore Threads, MetaX and Biren are the main domestic designers. Limits on leading-edge foundry access (SMIC N+2/N+3 yields) and HBM are the binding constraints as of 2026.`,
controls:`US EAR controls on advanced computing ICs (ECCN 3A090, 4A090) with performance-density and TPP thresholds introduced Oct 2022 and revised Oct 2023 and Dec 2024; HBM controls added in Dec 2024. Foundry due-diligence rules apply to designs sent to TSMC for sub-16/14 nm parts. Policy toward specific chips (such as H20-class) has shifted several times during 2025; check current BIS guidance.`}
});

N({id:'chiplets-packaging', parent:'arch', ord:30, title:'Chiplet architecture', short:'Splitting one big die into smaller dies on an interposer or substrate raises yield and lets you mix process nodes.', tags:'chiplet disaggregation multi-die yield reticle EMIB Foveros MCM',
levels:{
simple:`Making one giant chip is risky: a single speck of dust ruins the whole thing, and the biggest chip a factory can print is limited by the size of its mask window. Chiplets break one big design into several small chips, test each one, and assemble the good ones in a single package. It is like building a house out of tested prefabricated rooms instead of pouring everything at once. You can also make each room with the best technique for it: cutting-edge process for the processor cores, cheaper process for input and output.`,
grad:`### Why chiplets
1. **Yield:** die cost grows faster than area; small known-good dies recover yield (see [[ymodel|yield models]]).
2. **Reticle limit:** a scanner field is ~26 x 33 mm = 858 mm$^2$; multi-die packages exceed it.
3. **Heterogeneous nodes:** analog, I/O and SRAM don't scale like logic, so keep them on mature nodes.
4. **Reuse:** one compute tile, many SKUs (AMD EPYC, Ryzen; Intel Meteor/Arrow Lake tiles).

### Packaging styles
- Organic substrate multi-chip module (AMD Zen CCDs, ~50 to 130 $\\mu$m bump pitch, lower bandwidth density).
- 2.5D with silicon interposer or bridge ([[cowos|CoWoS-S/L]], Intel EMIB), bump pitch ~25 to 55 $\\mu$m.
- 3D stacking with micro-bumps (Intel Foveros) or [[hybrid|hybrid bonding]] (AMD V-Cache, TSMC SoIC) at below 10 $\\mu$m pitch.

### Costs
Die-to-die interfaces take area and power (roughly 0.25 to 1 pJ/bit in advanced packaging, versus well under 0.1 pJ/bit for short on-die wires), added test complexity (known-good-die, [[ftest|final test]]), thermal coupling, and packaging yield: a bad assembly wastes all the good dies.

### Interoperability
Standards like [[ucie|UCIe]] aim at an open chiplet ecosystem; so far most chiplet products are within one company's portfolio.

### Design flow impact
Needs system-level floorplanning, die-to-die timing, multi-die power/thermal and signoff, and new EDA flows (Synopsys 3DIC Compiler, Cadence Integrity 3D-IC, Siemens Innovator3D).

### Examples
AMD EPYC (up to 16 compute dies plus I/O die), Intel Meteor/Arrow/Lunar Lake tiles on Foveros, Apple M-series Ultra (two dies fused via UltraFusion silicon bridge, ~2.5 TB/s), NVIDIA Blackwell (two reticle-sized dies via NV-HBI at 10 TB/s), and AMD MI300 (3D-stacked compute on I/O dies with HBM). The pattern is a few big modular building blocks reused across a product line.`,
deep:`### Yield economics
With a Poisson-style yield $Y = e^{-A D_0}$ (for simplicity; real models cluster defects) and defect density $D_0 = 0.1/\\text{cm}^2$, an 800 mm$^2$ monolithic die yields about 45 percent, while four 200 mm$^2$ dies yield 82 percent each. Cost per good die: monolithic $\\propto A/Y$. Assuming known-good-die testing and negligible assembly loss, splitting reduces silicon cost by roughly 2x in this example; assembly yield $Y_{asm}$ and interface overhead (typically 5 to 15 percent area) erode the benefit.

### Interface figure of merit
Bandwidth density per shoreline mm: $\\beta = \\text{lanes/mm} \\times \\text{rate}$. Advanced-package UCIe at 32 GT/s with 25 $\\mu$m bump pitch reaches over 1 TB/s/mm in some configurations (spec-level figure), while standard packaging is about an order of magnitude lower. Energy per bit scales with wire capacitance, i.e. with reach, so closeness is the dominant lever.

### Thermal and power
A 3D stack puts hot logic over cache/other logic; heat must pass through bond interfaces and thinned silicon. Power delivery through TSVs and backside rails ([[bspdn|BSPDN]]) is co-designed. Mismatch of CTE between dies and substrate produces warpage and bump fatigue, a reliability limit for large interposers.

### Frontier
- Reticle-multiple interposers (CoWoS-L with bridges to over 5x reticle by 2026, est.) and panel-level packaging.
- Glass substrates and co-packaged optics to extend beyond copper links.
- Open problems: standard known-good-die test, chiplet security/provenance, and shared EDA models for multi-vendor chiplet integration.

### Partitioning theory
Splitting a design with Rent exponent $p$ into $k$ dies yields cut terminals $T \\approx k\\,t_0 (G/k)^p$ per die; with $p\\approx0.6$ the interface count grows slowly with $k$, so partition into 2 to 4 dies is cheap but into hundreds is not. Latency and energy per crossing (a few ns, ~0.5 pJ/b) favor cutting where bandwidth demands are modest: caches from cores is bad, I/O from compute good, memory-side cache dies acceptable.

### Thermals
3D stacking of logic on logic raises power density because heat from the lower die must traverse the upper; stack temperature rise $\\Delta T = P\\, R_{th}$ with $R_{th}$ of 0.1 to 0.3 K/W per cm$^2$-equivalent layer, so compute-over-cache stacking (cool die on top) is the viable pattern.`}
});

N({id:'ucie', parent:'chiplets-packaging', ord:0, title:'UCIe: chiplet interconnect standard', short:'An open die-to-die interface spec (PHY, link layer, protocols) for mixing chiplets from different vendors.', tags:'UCIe die-to-die D2D interface chiplet standard PCIe CXL',
levels:{
simple:`If every chiplet maker invents its own way for dies to talk to each other, you cannot mix parts from different companies. UCIe, Universal Chiplet Interconnect Express, is an agreed "plug standard" between chiplets, a bit like USB for the inside of a package. It defines the electrical wires, how data is packaged into messages, and which higher-level protocols (PCIe, CXL, or raw streaming) ride on top. It aims to let a company buy a good memory or I/O chiplet from one vendor and combine it with its own cores.`,
grad:`### Origin and versions
Launched March 2022 by Intel, AMD, Arm, Google, Meta, Microsoft, Qualcomm, Samsung, TSMC and ASE, with a consortium that has since grown to well over 100 members. UCIe 1.0 (2022), 1.1 (2023), 2.0 (Aug 2024, adds manageability and 3D support), 3.0 (2025, raises data rates to 48 and 64 GT/s per the consortium).

### Layers
1. **Physical layer:** analog TX/RX plus clocking; lane counts 16 (standard) or 64 (advanced) per module; speeds from 4 to 32 GT/s in 1.x/2.0.
2. **Die-to-die adapter:** link state, CRC and retry, arbitration of protocols.
3. **Protocol layer:** PCIe, CXL, or streaming for custom use.

### Package types
- **Standard package** (organic substrate): larger bump pitch (100 to 130 $\\mu$m), longer reach (up to ~25 mm).
- **Advanced package** (silicon bridge/interposer): pitch 25 to 55 $\\mu$m, shorter reach, much higher density and lower pJ/bit (low fractions of a pJ per bit per spec targets).
- **UCIe-3D:** hybrid-bond pitches for stacked dies.

### Reality check
Interoperability is largely demonstrated in testchips; most shipping chiplet products use proprietary interfaces (AMD Infinity Fabric, Intel's own, NVIDIA's NV-HBI). Competing options: BoW (OCP), Arm's CSA, AIB. Differences in bump maps, reset, sideband and test make multi-vendor plug-and-play hard.

See also [[chiplets-packaging|chiplet architecture]].

### Performance figures (per spec)
At 32 GT/s, a 64-lane advanced-package module delivers about 256 GB/s per direction, over 1 TB/s per mm of shoreline in the densest configurations. Latency target is under 2 ns for the PHY plus adapter round trip in advanced packages. Energy targets are about 0.25 pJ/b for advanced and 0.5 pJ/b for standard packages (spec-level goals; silicon results vary).`,
deep:`### Energy and bandwidth
Link energy $E_b \\approx \\tfrac{1}{2} C_{wire} V_{swing}^2 / \\eta$ plus clocking and SerDes overhead. For short-reach parallel links with forwarded clock, no equalization and low swing, the PHY reaches below 0.5 pJ/bit; long-reach serial links ([[serdes|SerDes]]) with DSP are 3 to 10 pJ/bit. UCIe trades many slow wires (parallel, ~16 to 32 GT/s per lane) for density, which is why it needs advanced packaging for best figures.

### Reliability
Raw BER target is about $10^{-15}$ for standard link before retry; with flit-mode CRC and replay the effective error is far lower. Lane repair (spare lanes remapped using sideband control) addresses bump defects, a necessity given the 100k+ micro-bump counts in large packages.

### Test and manufacturing
Known-good-die testing requires access to D2D pads before assembly; UCIe defines test and debug hooks (DFx) and a sideband path. Yield modeling at the package level: $Y_{pkg} = Y_{asm} \\prod_i Y_{die,i}$ with lane repair raising $Y_{asm}$.

### Frontier
Optical UCIe (co-packaged optical chiplets), UCIe-3D for hybrid bonded stacks, and chiplet marketplace efforts (including Arm, Intel Foundry and Cadence/Synopsys IP). Open issues: sustained multi-vendor validation, standard thermal and power-delivery interfaces and IP security/authentication between dies.

### Layered protocol detail
The die-to-die adapter implements link training (sideband with a low-speed clocked channel), CRC protection of 256B flits, and replay on error, giving reliable transport over a parallel link with raw BER up to about $10^{-15}$. Streaming mode lets non-PCIe/CXL protocols such as AXI, CHI C2C or proprietary coherence ride on the same PHY, which is how Arm-based and GPU vendors use it. UCIe also defines security (authenticated chiplet identity) and manageability (UMAP) in 2.0.

### Gaps
Unlike PCIe, UCIe leaves package-level choices (bump map, routing, power delivery, thermal) to integrators, so interoperability requires agreed reference implementations; early adopters use it between dies co-designed by one party (e.g. Intel tile-to-tile, Ayar Labs optical chiplets, Synopsys/Cadence IP demos).`}
});
N({id:'hdl-systemverilog', parent:'rtl', ord:0, title:'Hardware description languages', short:'SystemVerilog, VHDL and newer generators (Chisel, HLS) describe concurrent hardware, not sequential programs.', tags:'Verilog SystemVerilog VHDL Chisel HLS RTL always_ff HDL',
levels:{
simple:`A hardware description language looks like code but describes wires and circuits, not steps. Everything in it happens at the same time, every clock tick, like a real circuit. Designers write at the "register-transfer" level: what values sit in registers and what logic turns them into next-cycle values. A tool then turns that text into actual gates. Newer tools let people write in higher-level styles, such as C++ or Scala, and generate this text for them. That is why the same text can describe a simple counter or a processor with billions of gates.`,
grad:`### The abstraction: RTL
Register-transfer level describes registers (state) and combinational logic between them. In SystemVerilog the idiom is clocked blocks (\`always_ff\`) for state and \`always_comb\` for logic; synthesizable subsets are defined by tool vendors and IEEE 1364.1 / 1800.

### Languages
- **Verilog/SystemVerilog (IEEE 1800):** dominant in industry; same language is used for testbenches (classes, constraints, assertions).
- **VHDL:** strong typing, common in aerospace/defense and in Europe.
- **Generators/HCLs:** Chisel (Scala, used for RISC-V Rocket/BOOM), SpinalHDL, Amaranth (Python), PyMTL; they emit Verilog through the FIRRTL/CIRCT compiler infrastructure.
- **High-level synthesis (HLS):** C/C++/SystemC to RTL (Siemens Catapult, Cadence Stratus, Synopsys, AMD Vitis HLS). Productive for datapaths and DSP, less for control-heavy logic.

### Pitfalls
Latches from incomplete \`if\`, simulation/synthesis mismatch (blocking vs nonblocking assignment), race conditions, unsynthesizable constructs, and X-propagation differences between simulator and silicon.

### Lint and CDC
Static checks (Synopsys SpyGlass, Cadence HAL, Siemens Questa Lint) catch structural errors early; [[cdc-rdc|clock-domain-crossing]] checks are mandatory.

### Flow context
RTL is the golden source: [[uvm-verification|simulation]] and [[formal-verification|formal]] check it, [[tech-mapping|synthesis]] consumes it. Frozen RTL that passes verification is the main input to physical design.

### Coding for synthesis and timing
Good RTL is structured for the physical flow: registered outputs on block boundaries, explicit pipeline stages, no combinational loops, parameterized widths, and consistent reset strategy (synchronous vs asynchronous). Reset trees, enable-heavy flops and wide muxes are the usual culprits in power and congestion. Designers also annotate intent with attributes that downstream tools read, such as clock-gating enables and multicycle assumptions.`,
deep:`### Semantics
Verilog's event-driven simulation defines scheduling regions (active, inactive, NBA); nonblocking assignments (\`<=\`) update in the NBA region so flops sample pre-edge values, matching hardware. Synthesis tools instead infer structure: a clocked process becomes a register bank with next-state logic $s^+ = f(s, x)$, i.e. a Mealy/Moore finite-state machine.

### Productivity
Classic estimates: verification consumes about half or more of project effort; RTL designers write on the order of tens of lines of finished, verified code per day. Generators and parametrization (SystemVerilog interfaces, packages, Chisel) raise leverage, and HLS lets exploring micro-architecture by changing pragmas rather than rewriting RTL.

### MLIR/CIRCT
CIRCT (LLVM project) provides intermediate dialects for hardware (FIRRTL, HW, Comb, Seq), aiming at a shared open compiler infrastructure analogous to LLVM; Yosys with open synthesis flows (OpenROAD) use Verilog front ends.

### Frontier
LLMs generating RTL (benchmarks such as VerilogEval, RTLLM) show good results on small blocks but weak reliability on complex, timing-sensitive designs; verified-by-construction flows (LLM plus formal equivalence) are a research thread. See [[ai-assisted-eda|AI-assisted EDA]]. Open problem: a language that makes concurrency, timing and verification intent first-class without tool-specific dialects.

### Concurrency semantics and pitfalls in depth
A synthesizable always_ff block with nonblocking assignments models $s_{t+1}=f(s_t,x_t)$ where all right-hand sides are sampled before any update, which matches edge-triggered hardware. Blocking assignments in clocked blocks create order dependence that simulators resolve in code order while hardware does not; this is the classic simulation/synthesis mismatch. X-pessimism (if-statements treating X as false) and X-optimism hide reset bugs, so gate-level simulation with X-propagation and formal X checks complement RTL simulation.

### Productivity trend
Industry surveys show design teams growing but RTL and verification size growing faster; module-level reuse and IP integration (interconnect fabrics, standard bus protocols AXI/CHI) mean most SoC RTL is assembled, not written. Chisel- and HLS-based flows lowered effort for accelerators (tens of person-months rather than hundreds) at the price of less predictable timing.`}
});

N({id:'uvm-verification', parent:'rtl', ord:1, title:'Simulation and UVM', short:'Constrained-random testbenches, coverage and scoreboards check RTL against a reference before tapeout.', tags:'UVM testbench constrained random coverage simulation VCS Xcelium Questa',
levels:{
simple:`Before building a chip, engineers run its design in a simulator and throw millions of test situations at it, then check that the answers are right. Writing every test by hand is impossible, so they write rules for random tests (a "random but legal" generator) and measure how much of the design's behavior has been exercised. The standard recipe for this is called UVM. The goal is to find bugs while they cost a keyboard stroke, not a USD 20 million respin of the masks. The test side mirrors the design side in size.`,
grad:`### Why
A single bug in silicon can force a respin (new masks; leading-edge mask sets cost in the tens of millions of dollars, see [[design-cost-economics|design cost]]). Functional verification typically consumes 50 to 70 percent of design effort; verification engineers outnumber designers on large SoCs (industry surveys report ratios of roughly 1:1 to 2:1).

### UVM (Universal Verification Methodology, IEEE 1800.2)
A SystemVerilog class library defining a testbench architecture:
- **Agent** per interface: sequencer + driver + monitor.
- **Sequences** generate transactions with **constraints** (constrained-random).
- **Scoreboard** compares DUT outputs to a reference model.
- **Functional coverage** (covergroups) measures which scenarios were hit; **code coverage** measures lines, branches, toggles.
- **Assertions (SVA)** check temporal properties continuously.

### Closure
Done means coverage goals are met, bug discovery rate has flattened, and regressions (thousands of tests, run nightly on large farms) pass. Constraint solving, seed management and triage consume much of the work.

### Simulators
Synopsys VCS, Cadence Xcelium, Siemens Questa; roughly 45/40-ish split between VCS and Xcelium at advanced nodes by some analyst estimates. Open-source: Verilator (cycle-based, very fast), Icarus.

### Limits
Simulation speed: RTL runs at kHz to low-MHz for a full SoC versus GHz in silicon, so software and long scenarios need [[emulation-prototyping|emulation]]. Corner cases can still escape; [[formal-verification|formal]] complements.

### Regression infrastructure
A large SoC regression runs hundreds of thousands of seeds per week on compute farms of thousands of cores, with results triaged automatically by failure signature. Emulation or FPGA farms take over for software-heavy scenarios. Metrics tracked: bug discovery rate, coverage holes, regression pass rate, and the age of open critical bugs. Verification teams reuse UVM verification IP (VIP) for standard protocols (PCIe, DDR, AMBA, HBM) licensed from Synopsys, Cadence and Siemens.`,
deep:`### Coverage statistics
If a scenario has probability $p$ per random test of being hit, the chance of missing it after $N$ independent tests is $(1-p)^N \\approx e^{-pN}$; to reach 99 percent confidence you need $N \\approx 4.6/p$. Rare scenarios ($p \\sim 10^{-9}$) cannot be reached by uniform random stimulus, hence constraint biasing, coverage-driven generation and formal.

### Bug-rate model
Cumulative bugs found often follows a saturating curve $B(t) = B_\\infty(1 - e^{-t/\\tau})$; the residual $B_\\infty - B(t)$ is the estimation target. Escape probability to silicon is not measurable directly, so teams use multi-metric signoff criteria.

### Reference models and checking
Processor verification compares architectural state against an ISS (instruction set simulator) at each retirement (e.g. RISC-V Spike, or Arm/Intel internal models), combined with random instruction streams (RISCV-DV, Arm AEMv8 tests) and post-silicon fuzzing.

### Frontier
- Portable Stimulus (PSS, Accellera) for reuse across simulation, emulation and silicon bring-up.
- ML-guided stimulus/coverage closure (Synopsys VSO.ai, Cadence Verisium) reporting runtime and coverage improvements in vendor case studies, which are hard to independently verify.
- Open problems: verifying AI accelerators with numerics-dependent correctness, and system-level verification of chiplet-based multi-die designs.

### Constraint solving
Randomization with constraints is a satisfiability problem over bit-vectors; simulators use BDD/SAT-based solvers to pick uniformly among legal solutions (or biased by distribution constraints). Poor constraint modelling yields clustering that misses corners, so engineers add directed sequences and coverage-feedback loops. Solving time matters when thousands of randomized objects are generated per cycle.

### Gate-level and power-aware simulation
After synthesis and again after layout, gate-level simulation with SDF back-annotation checks reset, initialization and clock-domain behavior that RTL simulation hides; it is orders of magnitude slower, so only critical sequences are run, supplemented by static checks and [[formal-verification|formal equivalence]] for logic correctness.

### Cost of respins
Industry surveys have repeatedly found that a large share of first silicon needs at least one respin, with functional logic bugs and analog/mixed-signal issues leading the causes; this is why teams budget verification as the largest single schedule item and why emulation, formal and silicon-like validation platforms are all in the same flow.`}
});

N({id:'formal-verification', parent:'rtl', ord:2, title:'Formal verification', short:'Mathematically proving a property holds for all inputs, or that two designs are logically identical.', tags:'formal model checking SAT BDD equivalence checking assertion property Jasper VC Formal',
levels:{
simple:`Simulation checks the situations you thought of. Formal verification checks all of them at once, using mathematical proof. You state a rule, such as "the bus never grants access to two users at the same time", and the tool either proves it can never be violated or hands you the exact sequence of events that breaks it. Another formal job is to prove that the gate-level netlist produced by synthesis does the same thing as the original design text. It is less like testing and more like a mathematical proof.`,
grad:`### Two main uses
1. **Property checking (model checking):** prove SystemVerilog Assertions (SVA) or PSL properties on RTL. Outcomes: proven, falsified with a counterexample waveform, or bounded/inconclusive.
2. **Equivalence checking (LEC/EC):** prove two descriptions are logically equal: RTL vs post-synthesis netlist, netlist vs ECO'd netlist. This is a routine signoff step, not optional.

### Engines
BDDs, SAT/SMT solvers, bounded model checking (BMC), induction (k-induction, IC3/PDR). Abstraction (blackboxing, cut-points, assumptions) tames state explosion.

### Where it excels
Control-heavy logic: arbiters, cache coherence protocols, FIFOs, power-management FSMs, security properties (no secret leakage), and absence of deadlock. Weak on wide datapaths (multipliers have exponential BDDs), though specialized datapath equivalence (Synopsys DPV, Cadence Jasper) handles arithmetic.

### Tools
Cadence Jasper, Synopsys VC Formal and Formality, Siemens Questa Formal and Conformal (Cadence). Equivalence checkers sit in every synthesis flow.

### Practice
Constraints must be correct: over-constrained assumptions yield vacuous proofs. Coverage/vacuity checks and cone-of-influence analysis ensure properties mean something. Formal complements [[uvm-verification|simulation]] and is often used early on blocks before testbenches exist.

### Practical workflow
Teams write a few dozen to a few hundred properties for a block, add environment assumptions about legal inputs, run engines in parallel, and iterate on counterexamples. Proof convergence is measured by proof depth and cone size; unproven properties report a bounded depth (for example "no failure within 40 cycles"), which gives bug-hunting value even without a full proof. Formal sign-off is accepted for security (secure-boot FSMs), arbitration fairness and protocol compliance, supplementing simulation coverage rather than replacing it.

### Limits in practice
Capacity is typically a block of up to a few hundred thousand flops after abstraction, so formal sits beside simulation rather than replacing it.`,
deep:`### Model checking formally
Given a transition system $M = (S, I, T)$ with initial states $I$ and transition relation $T$, check that safety property $P$ holds in all reachable states: $\\forall s \\in \\text{Reach}(M),\\ s \\models P$. BMC unrolls $k$ steps and asks a SAT solver for $I(s_0) \\wedge \\bigwedge_{i<k} T(s_i,s_{i+1}) \\wedge \\neg P(s_k)$; satisfiable gives a counterexample. **IC3/PDR** instead builds an inductive invariant incrementally, avoiding unrolling depth limits.

### Complexity
State space is $2^n$ for $n$ flops; SAT is NP-complete but industrial instances solve with CDCL heuristics. Equivalence of two combinational circuits is co-NP-complete; sequential equivalence with matching state encoding reduces to combinational through register correspondence, which is why synthesis tools preserve flop names or provide guidance files.

### Liveness and security
Liveness ("eventually grants") needs fairness assumptions and loop detection. Information-flow properties (non-interference) are hyperproperties over pairs of traces, tractable via self-composition of the design: two copies with identical public input and differing secrets, asserting equal public outputs.

### Frontier
- Formal apps (connectivity, register map, X-propagation) productized for non-experts.
- LLM-generated assertions, with proofs as the reliability filter, a promising use because the formal engine rejects wrong claims.
- Unbounded proofs for neural-network accelerators are limited by arithmetic complexity.
- Open problems: scalable datapath/floating-point proofs and compositional reasoning across chiplet boundaries.

### Equivalence checking mechanics
Combinational equivalence maps flops between two designs by name/structure, then proves for each compare point that the logic cones match using BDD/SAT hybrid engines with structural hashing and simulation-guided candidates (the "fraig" approach). Retiming, clock-gating insertion, constant propagation and sequential optimization break one-to-one flop correspondence, requiring sequential equivalence or tool-specific hints. Datapath-heavy cones (multipliers, dividers) are handled by word-level rewriting and algebraic methods because SAT struggles on multipliers beyond ~16 bits.

### Limits
Properties are only as good as their specification. A proof that "grant is never asserted twice" says nothing about liveness or data integrity, and an over-constrained environment silently excludes real bugs. Coverage metrics for formal (cover points, mutation-based checks) quantify what the property set actually exercises.`}
});

N({id:'emulation-prototyping', parent:'rtl', ord:3, title:'Emulation and FPGA prototyping', short:'Running the whole chip design at MHz speeds on custom hardware, long before silicon, to boot software and measure power.', tags:'emulation FPGA prototype Palladium Veloce ZeBu Protium hardware acceleration',
levels:{
simple:`A simulator is too slow to run a whole chip: booting an operating system could take months. So companies build a giant computer purely to imitate the chip. An emulator is a refrigerator-sized machine full of custom processors or FPGAs that mimics the design at around a million ticks a second, thousands of times faster than simulation, though still much slower than real silicon. Software teams use it to get their code working before the chip exists. The trade is cost: such machines are big, rare and expensive to use.`,
grad:`### The speed ladder
- RTL simulation: ~1 Hz to kHz for a full SoC.
- Emulation: ~0.5 to 5 MHz for the whole design.
- FPGA prototype: ~5 to 50+ MHz, partitioned across many FPGAs.
- Silicon: GHz.

### Emulators
Hardware-assisted verification platforms: Cadence Palladium (custom processors; Z3/Z4 generation) and Protium (FPGA-based), Synopsys ZeBu (FPGA-based; ZeBu EP series) and HAPS (FPGA prototype), Siemens Veloce (custom chips; CS generation). Capacities now reach many billions of gates (10+ billion gate configurations in recent systems).

### Use cases
- OS and firmware bring-up, driver development ("shift-left").
- Running realistic workloads for **power analysis** (switching activity to feed [[dvfs-dynamic-power|dynamic power]] estimates), using billions of cycles of real traffic.
- In-circuit emulation with real peripherals, and virtual models for others (hybrid emulation with Arm Fast Models).
- Performance validation of AI accelerators using actual neural-network inference.

### Cost
Tens of millions of dollars for a data-center-scale emulator; typically leased or accessed through cloud. Compile times of many hours for large designs, so debug iteration is slower than simulation.

### Companion flows
Formal ([[formal-verification|formal]]) and [[uvm-verification|UVM simulation]] find block-level bugs; emulation finds system-level and software-hardware integration bugs.

### Flow
Compile the RTL (hours to a day for 10-billion-gate designs), map memories, partition across boards, and run with transactors connecting to host software or traffic generators. Debug uses full-visibility trace in custom-processor emulators or selective probes plus re-compilation in FPGA systems. Typical campaign: boot Linux in minutes, then run benchmark suites or MLPerf-style inference for performance and power signoff.`,
deep:`### Partitioning problem
A design of $G$ gates mapped to $F$ FPGAs of $g$ gates each needs $F \\gtrsim G/g$ devices, but pin count limits cut size: Rent's rule $T = k\\,g^{p}$ ($p \\approx 0.5$ to $0.75$) gives terminals per partition, and inter-FPGA signal counts quickly exceed available I/O. Prototyping systems time-multiplex many signals onto each physical pin (pin multiplexing, e.g. 16:1 to 64:1), lowering the achievable clock: $f_{proto} \\approx f_{IO} / (m \\cdot n_{hops})$.

### Custom-processor emulators
Palladium/Veloce compile logic into a netlist evaluated by arrays of simple Boolean processors executing a fixed schedule each emulated cycle; this gives fast, deterministic compile and rich visibility (full signal waveform capture) at lower raw speed than FPGA prototypes.

### Power at scale
Dynamic power analysis requires toggle data over long windows; emulation provides it (e.g. Cadence Dynamic Power Analysis, Synopsys ZeBu Empower). Accuracy vs gate-level power is typically within a few to 10 percent after calibration.

### Frontier
- Data-center AI accelerators with hundreds of billions of transistors push emulation to multi-rack configurations and chiplet-aware partitioning (each die emulated separately, then linked).
- Cloud-based emulation access and AI-driven compile/debug.
- Open problem: capacity growth lags design growth, so modeling by abstracting blocks (virtual prototyping, mixed-fidelity) is the practical path.

### Capacity and economics
Cost per emulated gate has fallen slowly while designs grew faster, so the largest AI chips need multi-chassis configurations costing tens of millions of dollars and consuming hundreds of kW. Utilization is high because compile and run slots are queued across projects; vendors offer cloud-hosted capacity. An emulated cycle count of $10^{10}$ to $10^{12}$ for software boot and workloads needs 1 MHz or faster: at 1 MHz, $10^{11}$ cycles takes 28 hours, which is why speed per dollar dominates purchasing.

### Hybrid and virtual
Virtual platforms (SystemC/TLM, Arm Fast Models) run software at hundreds of MIPS before RTL exists; hybrid emulation runs the CPU subsystem as a fast model and the new IP in the emulator, getting near-native software speed with cycle-accurate IP behavior.`}
});

N({id:'cdc-rdc', parent:'rtl', ord:4, title:'Clock-domain and reset-domain crossings', short:'Signals that cross between clocks risk metastability; synchronizers and CDC checks make crossings safe.', tags:'CDC metastability synchronizer MTBF reset domain crossing async FIFO',
levels:{
simple:`Large chips use many clocks that tick at different speeds and are not aligned. When a signal jumps from one clock's world to another, it might change at the exact moment the receiving circuit is looking at it. The result can be a flip-flop stuck halfway between 0 and 1 for a moment, called metastability. Designers add small "two-stage waiting rooms" so that any indecision settles before anyone uses the value, and tools check every crossing in the design. A tiny, well-known circuit fixes it, but only if it is used everywhere it is needed.`,
grad:`### Problem
A flop sampling an input that changes inside its setup/hold window can enter a metastable state with output voltage between logic levels and resolution time that is unbounded in principle.

### Standard fixes
- **Two-flop synchronizer** for single-bit level signals (three flops for very high frequency or very high reliability).
- **Pulse/handshake synchronizers** for events.
- **Gray-coded pointers** + **asynchronous FIFO** for multi-bit data (only one bit changes at a time).
- **MCP (multi-cycle path) formulation:** hold data stable and sync a control signal.
- Never synchronize multi-bit buses bitwise (skew produces invalid combinations).

### Reliability
MTBF is a design target (e.g. > 100 years across the product volume). Faster clocks and lower-voltage operation (slower resolution at near-threshold) shrink MTBF; hence advanced-node libraries include dedicated synchronizer flops with high gain.

### Tools and checks
Structural CDC (Synopsys SpyGlass CDC / VC SpyGlass, Cadence Conformal CDC, Siemens Questa CDC) find missing synchronizers, reconvergence, and glitchy combinational logic at crossings; **reset-domain crossing** (RDC) checks handle asynchronous resets and power-domain sequencing ([[upf-power-intent|UPF]] domains add more crossings). Static timing treats these paths as false/async and relies on CDC signoff instead of [[sta-setup-hold|STA]].

### Common failure modes
Passing a multi-bit bus through independent synchronizers (bits arrive in different cycles), a pulse shorter than the destination clock period (missed event), reconvergence of two synchronized versions of related signals, and combinational logic between a source flop and its synchronizer (glitch capture). Fixes: gray coding, handshake with data held stable, pulse stretching, and registering at the source. CDC bugs rarely appear in RTL simulation, which makes static CDC signoff a hard requirement before tapeout.`,
deep:`### Metastability model
A flop's resolution time constant $\\tau$ is set by the regenerative gain of its latch loop: $\\tau \\approx C/g_m$. If data arrives within the aperture window $T_0$ and the available settle time is $t_r$, failure probability per event is $e^{-t_r/\\tau}$. With sampling clock $f_c$ and data toggle rate $f_d$:
$$\\text{MTBF} = \\frac{e^{\\,t_r/\\tau}}{T_0\\, f_c\\, f_d}$$ each extra synchronizer stage adds almost a full clock period to $t_r$, increasing MTBF by $e^{T/\\tau}$ (many orders of magnitude).

### Process dependence
$\\tau$ is ~10 to 30 ps in modern nodes at nominal voltage but grows rapidly at low $V_{dd}$ and in the cold or slow corner, since $g_m$ drops. Designs with DVFS must check MTBF at the lowest-voltage operating point.

### Pitfalls
Reconvergence (two synchronized signals recombined), data-coherence violations, and glitches produced by combinational logic before the synchronizer; all are structural and found by CDC tools, not by simulation (which doesn't model metastability, aside from randomized X-injection models).

### Frontier
Multi-die and chiplet systems add mesochronous and plesiochronous interfaces ([[ucie|UCIe]] forwarded clocks); formal CDC proofs and netlist-level CDC are used post-synthesis because tools can restructure logic. Open problem: signoff of CDC at the physical level, where skew and routing delay can invalidate assumptions made at RTL.

### Asynchronous FIFO analysis
With depth $2^n$, pointers are $n+1$ bits, gray-coded so only one bit changes per increment; synchronized across domains with two-flop stages, giving conservative (never-overflowing) full/empty flags at the cost of latency of 2 to 3 destination cycles. Throughput and depth must cover the worst-case burst: depth $\\ge B\\,(1 - f_r/f_w) + \\text{sync latency}$ for burst length $B$ at write and read frequencies $f_w$, $f_r$.

### Reset domain crossings
Asynchronous reset assertion is safe, but deassertion must be synchronized to each domain's clock (reset synchronizer) to meet recovery/removal timing. Different reset domains that power up or reset at different times can cause one side to see partially reset data; RDC tools model reset ordering and flag unintended reset-to-data paths, an increasingly important check with many power domains.`}
});

N({id:'tech-mapping', parent:'synth', ord:0, title:'Logic synthesis and technology mapping', short:'Optimize Boolean logic, then cover it with real library cells to meet timing, area and power targets.', tags:'logic synthesis technology mapping Design Compiler Genus Yosys ABC AIG standard cell library liberty',
levels:{
simple:`RTL says what the circuit does in abstract terms. Synthesis turns that into a netlist: an actual list of logic gates from the factory's library, and how they connect. It is like a compiler for hardware. First it simplifies the logic as much as possible, then it picks real gates (a fast big one here, a small slow one there) so that every path finishes in time with the least area and power. Different choices of gates trade speed against area and power, so the tool is constantly balancing.`,
grad:`### Stages
1. **Elaboration:** RTL to a generic netlist (registers, adders, muxes).
2. **Technology-independent optimization:** Boolean minimization, factoring, resource sharing, constant propagation, retiming; internal forms such as And-Inverter Graphs (AIGs) enable fast structural rewriting (the ABC engine in open-source Yosys).
3. **Technology mapping:** cover the optimized logic with cells from the Liberty (\`.lib\`) library, choosing among drive strengths, threshold voltages ($V_t$ flavors: uLVT/LVT/SVT/HVT) and cell heights.
4. **Post-map optimization:** buffering, sizing, restructuring, clock gating insertion, and [[dft-scan|DFT]] scan insertion.

### Timing-driven synthesis
Synthesis uses [[sta-setup-hold|static timing]] estimates with a wire-load model or, in modern flows, physical-aware estimates (Synopsys DC Topographical / Fusion Compiler, Cadence Genus iSpatial) that use rough placement to predict wire delay. Without physical awareness, synthesis timing correlates poorly with post-route timing at advanced nodes.

### Objective
Minimize $\\text{area} + \\lambda \\cdot \\text{power}$ subject to worst negative slack (WNS) $\\ge 0$ and total negative slack (TNS) $= 0$ at all scenarios ([[pvt-corners|corners and modes]]). Typical designs spend most area on a minority of critical paths; $V_t$ swapping of non-critical paths to HVT is the main leakage lever.

### Market
Synopsys Design Compiler/Fusion Compiler dominated advanced-node synthesis (analyst-cited ~80%+ share, est.); Cadence Genus is the main alternative.

### Practical QoR levers
Designers influence results through constraints (clock uncertainty, input/output delays), area-vs-timing effort settings, library choice (multi-Vt, low-power cells, multi-height), retiming enablement and hierarchy decisions (flattening improves optimization but costs runtime and ECO flexibility). Typical runtime for a 10-million-instance block is many hours; the output netlist plus SDC and UPF are handed to place and route. Synthesis also inserts clock-gating cells and ties off scan chains per the [[dft-scan|DFT]] plan.`,
deep:`### Mapping as covering
Represent logic as a subject DAG of 2-input NAND and inverters. Each library cell has pattern graphs; **tree covering** with dynamic programming finds a minimum-cost cover optimal on trees (Keutzer, DAGON). For delay-optimal mapping with load-dependent delay, one uses the **logical effort** model: delay of a gate $d = g h + p$, with $g$ logical effort, $h = C_{out}/C_{in}$ electrical effort and $p$ parasitic delay. Along a path of $N$ stages with total path effort $F = G B H$, minimum delay is $D = N F^{1/N} + P$, achieved when each stage bears effort $f = F^{1/N}$; optimal $N \\approx \\log_4 F$ guides buffer insertion and sizing.

### Complexity
Exact two-level minimization is NP-hard; practical tools use heuristics (ESPRESSO, MIS/SIS lineage, then ABC's DAG-aware rewriting and choice nodes). Synthesis QoR varies several percent between runs, and designers iterate with constraints and floorplan hints.

### Frontier
- Machine-learning guided synthesis (reinforcement learning to select optimization sequences, e.g. DRiLLS, ABC-RL; Cadence Cerebrus and Synopsys DSO.ai wrap whole-flow search; see [[ai-assisted-eda|AI-assisted EDA]]).
- Datapath synthesis for multipliers and compressor trees (e.g. RL-designed adders reported in research, with some commercial features).
- Open problems: accurate pre-placement wire prediction at sub-3 nm where interconnect dominates ([[rc|RC]]), and ensuring equivalence is preserved through aggressive restructuring ([[formal-verification|equivalence checking]]).

### Cut-based mapping
Modern mappers enumerate $k$-feasible cuts of the AIG (typically $k\\le6$) at each node, match each cut's truth table to library cells by Boolean matching (P/NPN equivalence), and select by dynamic programming with area-flow and delay-optimal passes, then recover area on non-critical paths. Supergates (precombined cell pairs) enlarge the match space. The approach produces much better delay than tree mapping because it ignores the original structure, but needs structural choices to avoid committing early to a poor decomposition.

### Physical-aware effects
Because wire RC dominates at advanced nodes, synthesis estimates net capacitance from a coarse placement and adds buffering. The mismatch between logical and physical optimum is reduced by running global placement inside the synthesis tool; remaining miscorrelation versus final route is typically 5 to 10 percent of cycle time without such integration.`,
},
policy:{
who:`Synopsys (Design Compiler / Fusion Compiler) and Cadence (Genus) dominate commercial logic synthesis, with Synopsys holding the larger share at advanced nodes (est. 80%+). Open-source: Yosys with ABC.`,
choke:`Synthesis and place-and-route engines are tuned against foundry-certified libraries and PDKs; switching vendors at 3 nm and below needs re-qualification and flow rebuild.`,
china:`Domestic vendors (Empyrean, Primarius, X-Epic, Semitronix and others) are strongest in analog/custom and some verification; digital synthesis and place-and-route flows for advanced nodes remain largely dependent on foreign tools as of 2026 (est.).`,
controls:`The Aug 2022 BIS rule introduced ECCN 3D006 on EDA software for GAAFET-structure design; see [[eda-export-controls|EDA export controls]].`}
});

N({id:'sta-setup-hold', parent:'synth', ord:1, title:'Static timing analysis: setup and hold', short:'Check every register-to-register path against the clock without simulation. Setup limits frequency, hold is frequency-independent.', tags:'STA static timing analysis setup hold slack PrimeTime Tempus clock skew',
levels:{
simple:`A chip runs correctly only if every signal finishes its journey between two registers before the next clock tick, and doesn't arrive so early that it corrupts the previous value. Static timing analysis adds up the delays along every possible path with a calculator rather than by running test patterns, and reports how much margin each path has. Too slow is a "setup" violation, fixed by speeding up the path. Too fast is a "hold" violation, fixed by adding a small delay. Hold problems can't be fixed by slowing the clock.`,
grad:`### The two checks
For a launch flop L and capture flop C with clock period $T$, skew $t_{skew} = t_{C} - t_{L}$ (capture clock arrival minus launch):

$$\\text{Setup: } t_{c2q} + t_{logic,max} + t_{setup} \\le T + t_{skew} - t_{unc}$$
$$\\text{Hold: } t_{c2q} + t_{logic,min} \\ge t_{hold} + t_{skew} + t_{unc,h}$$ slack is the difference. $t_{unc}$ collects jitter and margin.

### Key properties
- Setup scales with $T$: slow the clock and violations go away. **Hold does not depend on $T$**; a hold violation in silicon is fatal at any frequency, so hold is fixed before tapeout by inserting delay buffers.
- Both are checked for all paths using worst-case delays for one check and best-case for the other, per corner and mode ([[pvt-corners|MCMM]]).
- Other checks: clock gating, recovery/removal (async resets), min pulse width, max transition/capacitance, and time borrowing for latches.

### Constraints
SDC files define clocks, I/O delays, false paths and multicycle paths. Incorrect or missing exceptions are a leading cause of escapes; constraint verification tools exist for this.

### Variation
On-chip variation is modeled by derates ([[ocv-pocv|OCV, AOCV, POCV]]) because cells on the same die are not identical.

### Tools and use
Synopsys PrimeTime (signoff standard; est. 90%+ at advanced nodes), Cadence Tempus. Timing closure drives [[placement|placement]], [[clock-tree-synthesis|CTS]], routing and [[eco-closure|ECO]] iterations for weeks near tapeout.

### Common exceptions and mistakes
Multicycle paths (data valid for N cycles), false paths (never sensitized or asynchronous), generated clocks, clock gating checks, and case analysis for static modes. Over-constraining wastes power, under-constraining ships failures; the number of exceptions in a large SoC runs to hundreds of thousands, so constraint checking and hierarchy-aware budgeting (ETMs, interface logic models) are part of signoff discipline.`,
deep:`### Path delay and slack
A path of $N$ stages has delay $\\sum_i d_i(\\text{slew}_i, C_{load,i})$ with slews propagated stage to stage; slack $=$ required time $-$ arrival time. Arrival times are propagated through the timing graph in topological order, so the analysis is linear in design size (millions to billions of arcs), which is what makes full-chip STA tractable without enumerating paths. For a setup check at period $T$:
$$\\text{slack}_{setup} = T + t_{C} - t_{setup} - \\left(t_{L} + t_{c2q} + \\sum_i d_i\\right)$$

### Delay models
NLDM (lookup tables of delay vs input slew and load), CCS/ECSM (current-source models) that capture waveform shape and the nonlinear Miller effect, critical at low $V_{dd}$ and with resistive wires where the load looks like an RC pi-network, requiring effective capacitance. Crosstalk: SI analysis adds delta delay from coupling, with aggressors' timing windows overlapping the victim's (min/max switching windows).

### Fundamental limit
Frequency also depends on $V_{dd}$ via alpha-power law $t_d \\propto C V/(V - V_t)^{\\alpha}$ with $\\alpha \\approx 1.3$ in short-channel devices, so near-threshold timing is far more variation-sensitive.

### Frontier
- GPU-accelerated STA and cloud-scale distributed STA (PrimeTime and Tempus on many cores), plus ML-based delay and slack predictors for early closure.
- Statistical STA never replaced corners in signoff: [[ocv-pocv|POCV]] is the practical compromise.
- Open problems: modeling aging (BTI, HCI) and dynamic voltage droop in timing, and 3D-stacked timing across dies.

### Hold at advanced nodes
Hold slack $=t_{c2q}+t_{logic,min}-t_{hold}-t_{skew}-t_{unc}$. At low voltage and fast-cold corners, clock skew and local variation can exceed minimum logic delay on direct flop-to-flop (or scan) paths, producing thousands of violations fixed by delay cells; hold buffers can account for several percent of total cell area and leakage. Reduced skew via CTS and useful-skew awareness lowers this overhead.

### Latch and time borrowing
For latch-based design, a path can borrow time from the next stage up to the transparency window; STA models this with iterative borrowing, enabling smoother balancing of unequal stages (used in some custom CPU datapaths). Statistical issues (correlated delay shifts from common supply droop) tie into [[ir-drop-signoff|power integrity]].`}
});

N({id:'ocv-pocv', parent:'sta-setup-hold', ord:0, title:'On-chip variation: OCV, AOCV, POCV', short:'Flat derates are too pessimistic; depth- and statistics-aware derates recover margin lost to variation.', tags:'OCV AOCV POCV LVF variation derate statistical timing margin',
levels:{
simple:`Even two identical gates next to each other behave slightly differently, because atoms and lines are never exactly the same. Timing tools must assume the launching clock path is a bit slow and the capturing clock path a bit fast (or the reverse) to stay safe. The simplest approach adds a fixed percentage of margin to everything, which wastes speed. Smarter methods notice that a long chain of gates averages out its random errors, so it needs relatively less margin than a single gate does.`,
grad:`### Variation sources
Global (die-to-die, process corner), and **local/on-chip**: random dopant and line-edge fluctuation, work-function and gate-length variation, voltage and temperature gradients across the die.

### Three generations of derating
1. **Flat OCV:** a single derate (e.g. +/-5 to 10 percent) on late and early paths. Simple, very pessimistic for long paths.
2. **AOCV (advanced):** derate as a table versus logic depth and cell/wire distance. Longer paths average out random variation, so derate shrinks with depth.
3. **POCV / SOCV (parametric/statistical):** each cell arc has a mean and a sigma; path delay is sum of means with sigma combined root-sum-square; margin is $n\\sigma$ (typically 3). **LVF** (Liberty Variation Format) carries per-arc sigma tables in the library.

### Pessimism
Common-path pessimism removal (CPPR) avoids double-penalizing shared clock-path segments between launch and capture.

### Impact
Moving from OCV to POCV recovers several percent of cycle time, typically worth a few percent in power or frequency; at advanced nodes, variation margins of 10 to 20 percent of the clock period are common, so POCV is standard at 7 nm and below.

### Related
Feeds the corner definitions in [[pvt-corners|PVT/MCMM]] and the library characterization in [[std-cell-architecture|standard cells]].

### Practical settings
Foundries supply derate tables or LVF sigma data; typical POCV signoff is at 3 sigma with additional margins for aging and IR drop. Clock paths use separate derates because they have fewer stages and high sensitivity. The industry also applies 'timing margin recovery' via path-based analysis (PBA) vs graph-based analysis (GBA): GBA is pessimistic because it uses worst slew merging, and PBA recomputes the exact path to recover a few percent of slack at signoff.`,
deep:`### Statistical basis
Let stage delays be independent with mean $\\mu_i$ and variance $\\sigma_i^2$. Path delay: $\\mu_p = \\sum \\mu_i$, $\\sigma_p^2 = \\sum \\sigma_i^2$. For $N$ identical stages $\\sigma_p/\\mu_p = (\\sigma/\\mu)/\\sqrt{N}$. The $n\\sigma$ margin is $n\\sigma_p \\propto \\sqrt{N}$ whereas a flat derate gives margin $\\propto N$; hence AOCV/POCV advantage grows with depth. Spatial correlation (nearby cells share systematic variation) makes the sum between independent and fully correlated, handled by distance-dependent terms.

### Non-Gaussian delay at low voltage
Near threshold, delay is exponential in $V_t$ so delay distribution is skewed (log-normal-like); LVF's mean/sigma/skew (moment-based) tables capture asymmetry. A Gaussian assumption mis-estimates the 3-sigma tail by large factors at low $V_{dd}$.

### Margin accounting
Total margin comprises POCV sigma, clock uncertainty (jitter and skew), IR-drop derate, aging, and temperature; over-stacking these independent margins (rather than combining in quadrature) is a known source of pessimism worth several percent of frequency.

### Frontier
Statistical timing based on Monte Carlo SPICE for critical paths and ML surrogate models for sigma; unified voltage-droop-aware timing and worst-case signoff reduction by on-die adaptive voltage and frequency scaling (monitors that trim margin at runtime). Open problem: a standardized, trustworthy methodology for nonlinear, correlated variation at 2 nm and below with gate-all-around devices.

### Spatial correlation
Variation is not fully independent between neighbors. Modelling delay of stage $i$ as $d_i=\\mu_i+\\sigma_g g+\\sigma_s s_{r(i)}+\\sigma_r r_i$ with global factor $g$, spatially correlated factor $s$ over region $r(i)$, and independent term $r_i$, the path variance is $\\sigma_p^2 = (\\sum\\sigma_{g,i})^2 + \\sum_r(\\sum_{i\\in r}\\sigma_{s,i})^2 + \\sum\\sigma_{r,i}^2$. Only the last term averages as $\\sqrt{N}$, so POCV with purely independent sigma is optimistic when correlation exists, which is why foundries add distance-based or fixed derates on top.

### Tail behavior
At 3 sigma the Gaussian assumption claims 0.13 percent one-sided failure probability per path; with $10^{8}$ near-critical paths, some will fail unless the tail is controlled by margin (4 to 5 sigma effective) or by on-silicon voltage/frequency trim. Hence signoff margin is also set by statistical yield targets, not purely path-wise sigma.`}
});

N({id:'pvt-corners', parent:'sta-setup-hold', ord:1, title:'PVT corners and multi-mode multi-corner analysis', short:'Chips must work across process, voltage and temperature extremes and across operating modes; MCMM checks them all.', tags:'PVT corners MCMM temperature inversion process corner SS FF TT modes scenarios',
levels:{
simple:`A chip must work in a freezing car on a winter morning and a hot data center, on a unlucky wafer that came out slow and on a lucky one that came out fast, and at a slightly low or high supply voltage. Engineers call each combination a corner. They also have different modes: normal run, sleep, test. The design is checked against every important combination of corner and mode, which can mean dozens to hundreds of separate timing runs.`,
grad:`### Corners
- **Process:** SS (slow-slow), TT, FF (fast-fast), plus skewed SF/FS for N versus P devices. Defined by the foundry from statistical device models.
- **Voltage:** nominal $\\pm$ 5 to 10 percent, including expected IR drop.
- **Temperature:** typically -40, 25, 125 $^{\\circ}$C (some with 0 or 105).
- **Interconnect (RC) corners:** Cworst, Cbest, RCworst, RCbest, depending on metal and dielectric thickness variation.

### Why many are needed
Worst setup is usually SS / low voltage / hot (or **cold** at low $V_{dd}$: *temperature inversion*, where carrier mobility gain is outweighed by $V_t$ increase). Worst hold is usually FF / high voltage / cold. Wire-dominated paths have different worst RC corners than gate-dominated ones.

### Modes
Functional at several frequencies, scan shift, scan capture, MBIST, low-power states, each with its own SDC constraints.

### MCMM
The number of scenarios $= \\text{modes} \\times \\text{corners}$, often 20 to 100+ for signoff. Optimization tools (synthesis, [[placement|placement]], [[clock-tree-synthesis|CTS]], [[eco-closure|ECO]]) fix violations across all scenarios at once, because a fix for one (a hold buffer) can break another (setup).

### Link to variation
Corners capture global variation; local variation is layered on via [[ocv-pocv|OCV/POCV]]. With the move to statistical methods, number of required corners is partly traded for sigma tables, though corner-based signoff remains.

### Corner naming and signoff sets
Typical signoff includes setup corners (SSG at low voltage and max or min temperature, with RC worst for wire-dominated and Cworst for coupling-limited), hold corners (FFG at high voltage, with RC best/Cbest), leakage (FFG hot) and dynamic power (TT/FF). Foundries define 'G' (global) corners with a defined sigma level for process variation. Hundreds of timing views are common for products with several DVFS states and many modes; run-time and licenses become practical limits, so tools merge and prune scenarios.`,
deep:`### Temperature inversion
Delay $t_d \\propto C V / I_{on}$, with $I_{on} \\propto \\mu(T)(V - V_t(T))^{\\alpha}$. Mobility falls with temperature ($\\mu \\propto T^{-1.5}$) which slows hot devices; threshold voltage falls by roughly 1 to 2 mV/K, which speeds hot devices. At high $V - V_t$ the mobility term wins (hot is slow); at low overdrive the $V_t$ term wins (cold is slow). The crossover (temperature-inversion point) lies near $V_{dd} \\approx 0.8$ to 0.9 V at advanced nodes, so low-voltage domains must be signed off at cold.

### Corner reduction
Full cross-product of PVT is expensive; **dominance analysis** removes corners that are always less severe than others. Because RC corner and device corner are only weakly correlated, signoff uses the correlated pairing that characterization supports (typical-based corner derived from 3-sigma extreme).

### DVFS interplay
Each DVFS point ([[dvfs-dynamic-power|DVFS]]) multiplies the corner count: a design with 5 voltage states and 3 temperatures and 3 RC corners has dozens of scenarios per mode.

### Frontier
Machine-learned corner selection and analysis of "virtual corners" using interpolation between characterized libraries; native handling of aging (end-of-life corner including BTI shift) and in-field monitoring that tightens margin. Open problem: guarding against over-margining that costs frequency and power while still meeting product-lifetime quality targets.

### Aging and end-of-life corners
BTI shifts $V_t$ by tens of mV over a decade at high temperature and voltage ($\\Delta V_t \\propto t^{n}$, $n\\approx 0.15$ to 0.25); HCI affects NMOS in high-activity circuits. Signoff includes an aged library (end-of-life derate, often 3 to 8 percent delay) or a margin fold-in. For automotive (15+ years at 150 $^{\\circ}$C junction) aging dominates, and mission-profile-based analysis replaces worst-case-everywhere assumptions.

### Parametric yield
Corner signoff guarantees function at the extremes of a defined sigma level; actual parametric yield also depends on how much of the product population falls beyond. Speed binning splits parts by measured performance and leakage, so the corner definition and the binning strategy together determine revenue per wafer.`}
});

N({id:'clock-tree-synthesis', parent:'pnr', ord:0, title:'Clock tree synthesis', short:'Distributing one clock to billions of flops with picosecond skew and low power; the clock is often 30% or more of dynamic power.', tags:'CTS clock tree skew useful skew clock mesh H-tree clock gating jitter',
levels:{
simple:`Every flip-flop on a chip needs to hear the same "tick" at almost the same instant, across a die about a thumbnail wide, with signals travelling at a fraction of light speed through resistive wire. The clock network is built like a tree of buffers that branch out and are balanced so that every leaf receives the tick within a few picoseconds of the others. Because the clock switches every cycle and touches every register, it is one of the biggest power consumers on the chip.`,
grad:`### Goals
Minimize skew (arrival-time difference between flops), insertion delay, power and area; control transition times and jitter; meet duty-cycle and min pulse width.

### Structures
- **Balanced tree (H-tree / buffer tree):** standard for synthesized blocks; CTS tools (Synopsys Fusion Compiler/ICC2, Cadence Innovus CCOpt) build and optimize concurrently with placement.
- **Clock mesh:** a shorted grid driven by many buffers; very low skew and variation tolerance but 2x or more clock power; used in high-performance CPUs and some GPUs.
- **Hybrid:** tree to a mesh, or multi-source CTS.
- **Useful skew:** deliberately skew the clock to borrow time from a slack-rich neighbor stage, recovering timing without logic changes.

### Power
Clock networks plus sequential cells commonly account for 20 to 40 percent of dynamic power. **Clock gating** (integrated clock gate cells, ICG) disables clocks to idle registers; **multi-bit flops** merge several flops to share clock buffers.

### Variation
Skew budgets at 5 nm-class nodes are of order 10 to 30 ps, comparable to 1 to 2 gate delays; [[ocv-pocv|OCV]] on the clock network (the non-common portion after CPPR) is a major timing margin component.

### Interactions
CTS relies on [[placement|placement]] quality, interacts with [[ir-drop-signoff|IR drop]] (clock buffers cause current spikes), and clock-network [[em-signoff|EM]] limits. Post-CTS hold fixing inserts many delay cells.

### Clock structure in practice
A CPU core uses a PLL output distributed by a top-level H-tree or mesh to regional buffers (spines), then local leaf buffers driving 20 to 40 flops each. Dividers and clock muxes create multiple domains; DVFS changes frequency on the fly. Duty-cycle distortion from rise/fall asymmetry is controlled by using balanced inverters rather than buffers in clock paths. Gating cells are placed near the root to prune large subtrees.`,
deep:`### Wire delay in clock distribution
For a distributed RC wire of length $L$ with per-length resistance $r$ and capacitance $c$, the Elmore delay is $\\tfrac{1}{2} r c L^2$, quadratic in length, so buffering ($n$ repeaters) reduces delay to $\\propto L$. Clock tree depth $\\sim\\log_k N_{sinks}$ for fanout $k$ buffer levels; sinks of $10^8$ flops need about 8 to 12 buffer levels with fanout of 4 to 8 per level.

### Skew sources
Static: unbalanced loading, wire length mismatch, within-die process variation. Dynamic: power-supply noise modulating buffer delay (sensitivity $\\partial t_d/\\partial V \\approx -t_d \\alpha/(V - V_t)$ so about 1 to 2 percent delay per 10 mV droop), coupling, and temperature gradients. Jitter budget includes PLL jitter (sub-ps to few ps RMS) and supply-induced jitter.

### Power
Dynamic power of the clock network is $P = C_{clk} V^2 f$ with activity factor 1 (it makes a full transition every cycle, so energy per cycle is about $C V^2$). Reducing $V_{dd}$ quadratically cuts it, as do gating and resonant clocking (inductor-capacitor tank recycling charge, used in some research and a few products).

### Frontier
- Useful-skew and concurrent clock-data optimization as default in commercial flows.
- AI-driven CTS tuning for hundreds of corners.
- Optical clock distribution (research), and adaptive clocking that stretches the period during voltage droops (as in Intel, AMD, IBM designs) to reduce margin.
- Open problem: clock distribution across 3D stacks and chiplets with different clock domains (see [[cdc-rdc|CDC]]).

### Skew-power optimization as a problem
Minimizing total clock capacitance subject to a skew bound is a constrained Steiner/buffering problem; zero-skew merging uses the Elmore model to choose merge points so subtree delays equalize (DME algorithm). With $N$ sinks and wire cap per length $c$, total clock-wire capacitance of an H-tree scales as $c\\,L\\sqrt{N}$ for a chip of side $L$, which is why shrinking sink count (multi-bit flops, clock gating) and die side cut power directly.

### Mesh trade-off
A mesh gives skew insensitivity to local variation because shorted wires average arrival times, but consumes roughly 1.5 to 3x tree power and large via/metal resources; mesh stability under droop depends on drive-strength matching. Hybrid designs (tree plus local mesh at leaf level) recover most of the variation benefit at lower power.`}
});
N({id:'upf-power-intent', parent:'synth', ord:2, title:'Power intent and UPF', short:'A side file that tells tools which regions can be switched off, at what voltages, and how signals cross between them.', tags:'UPF CPF power domain isolation level shifter retention always-on IEEE 1801',
levels:{
simple:`Modern chips are divided into regions that can be powered at different voltages, or switched off completely when not needed, like turning off the lights in empty rooms of a building. RTL describes what the circuit does but not how its power is managed. A separate file, written in a standard called UPF, lists the power regions, their supply rails, and the special cells needed where signals cross from a live region into a dead or differently-powered one. Without that file, tools would not know where voltage boundaries lie.`,
grad:`### Why a separate spec
RTL has no concept of supply nets. **UPF** (IEEE 1801; Cadence's older CPF is largely retired) describes the power architecture and is consumed by simulation, synthesis, P&R, STA, formal and signoff, so every tool sees the same intent.

### Main constructs
- **Power domains** and **supply nets/ports/sets**; power state tables (PST) enumerate legal combinations.
- **Isolation cells:** clamp outputs of a powered-down domain to 0/1 so floating signals don't corrupt live logic.
- **Level shifters:** translate between voltage domains (low-to-high ones need dual-supply cells).
- **Retention registers:** balloon latch on an always-on supply to keep state through shutdown.
- **Power switches:** header (PMOS) or footer (NMOS) transistors; see [[power-gating|power gating]].
- **Always-on** cells (buffers on persistent supply).

### Verification
Static low-power checks (Synopsys VC LP, Cadence Conformal Low Power, Siemens Questa PowerAware) catch missing isolation/level shifting. Power-aware simulation corrupts powered-down regions with X's to test sequencing.

### Physical implications
Multi-voltage and power-gated designs need separate power grids, [[floorplanning|floorplan]] regions, power-switch arrays with controlled rush current, and more [[pvt-corners|corners]]. Low-power architecture is mandatory for mobile and increasingly for data-center AI parts ([[dvfs-dynamic-power|DVFS]]).

### Cost
Power intent adds area (retention, isolation) and timing paths, plus verification effort and bugs in power sequencing, a common silicon escape class.

### Flow integration
In synthesis, UPF drives insertion of isolation, level shifters and retention flops and maps them to special library cells; in P&R it defines voltage areas and power switch placement; in STA it determines which supply a cell sees per scenario (via multi-voltage analysis); in LP verification it checks structure and sequencing. Because each tool must interpret UPF consistently, UPF versions (2.x/3.x) and their supported subsets are an interoperability concern, and vendors issue 'golden' UPF (from the architecture) versus 'implementation' UPF (post-synthesis netlist-aware).`,
deep:`### Power-state formalism
Let domains $D_i$ have supply states $s_i \\in \\{\\text{on}(V_j), \\text{off}\\}$. The PST is a relation $\\mathcal{L} \\subseteq \\prod_i S_i$ of allowed joint states. Static verification enumerates all legal states and, per signal crossing from domain $a$ to $b$, requires: if $s_a = \\text{off}$ and $s_b = \\text{on}$ then an isolation clamp is active; if $V_a \\ne V_b$ a level shifter of the right direction exists; if retention is declared, save/restore sequencing is respected ($\\text{save} \\rightarrow \\text{power off} \\rightarrow \\text{power on} \\rightarrow \\text{restore}$). Most power bugs arise from sequencing, not structure.

### Rush current and wake-up
Turning on a power-gated domain of capacitance $C_{dom}$ draws charge $Q = C_{dom} V$; peak current $I_{rush} \\approx Q/t_{wake}$ is limited by daisy-chaining switch enables to avoid $L\\,\\mathrm{d}i/\\mathrm{d}t$ droop on the neighbors. Typical wake-up of 10 to 1000 $\\mu$s for large blocks.

### Frontier
- UPF 4.0 / IEEE 1801-2024 improves system-level power modeling and hierarchical reuse.
- Fine-grained power management at per-core or per-tile level in AI chips, and **backside power delivery** ([[bspdn|BSPDN]]) that frees front-side routing and enables new switch-cell placement.
- Open problems: automated generation and formal proof of power sequences across chiplets, and thermal-aware power-state control.

### Verification coverage
Dynamic verification runs the design with power-aware simulation: powered-down domains corrupt to X, retention and isolation are modeled, and assertions check sequencing (isolation enabled before power down, reset released after power up and clocks stable). Coverage includes power-state transitions: with $n$ domains each in up to 3 states the product space is large, so verification targets the PST legal transitions (typically tens to hundreds). Power-gated-domain wake-up while neighbours are active is a frequent source of silicon bugs (glitches on always-on interfaces and unexpected bus hangs).

### Hierarchy and reuse
UPF supports hierarchical composition: an IP block ships with its own power-intent file describing ports and supply expectations, and the SoC-level file connects them. Supply sets abstract the pair of power and ground nets, and successive refinement (architecture, then implementation, then post-layout) must stay consistent; checking that the implemented netlist still matches the original intent is itself a verification step.`}
});

N({id:'power-gating', parent:'upf-power-intent', ord:0, title:'Power gating and leakage control', short:'Header or footer switches cut supply to idle blocks, removing leakage that clock gating can’t touch.', tags:'power gating header footer sleep transistor leakage MTCMOS retention subthreshold',
levels:{
simple:`Even a transistor that's "off" leaks a tiny current, like a dripping tap, and billions of them add up to a lot of wasted power. Switching off the clock stops the tap for the part of the chip that is busy flipping, but not the drip. To stop the drip, the design puts a big power switch in series with each idle region and turns off its supply entirely. The cost is that restarting takes time and energy, and the region forgets everything unless key values were saved first.`,
grad:`### Leakage sources
- Subthreshold: $I_{sub} \\propto e^{(V_{gs}-V_t)/(n V_T)}$ with $V_T = kT/q \\approx 26$ mV; roughly a 10x increase per ~70 to 100 mV of $V_t$ drop.
- Gate tunneling (mostly tamed by high-k, see [[hkmg|HKMG]]), junction and GIDL.
Leakage can be 20 to 40 percent of total power in idle-heavy mobile parts and rises exponentially with temperature.

### Techniques
- **Multi-$V_t$ libraries:** use HVT on non-critical paths, LVT/ULVT only where needed (a few percent of cells).
- **Power gating (MTCMOS):** high-$V_t$ header (PMOS) or footer (NMOS) switches. Header gating is favored for easier grounding; ring or grid switch arrays, sized for IR drop: switch on-resistance adds to supply resistance ($\\Delta V = I R_{sw}$, targeting a few percent of $V_{dd}$).
- **Retention flops, state save** to SRAM for deep sleep.
- **Body biasing** (FD-SOI) and **SRAM sleep/shutdown modes** ([[sram-bitcell|SRAM]] arrays dominate idle leakage).

### Trade-offs
Break-even time: energy to save/restore and recharge $\\approx$ leakage saved over the sleep duration, so gating helps only for sleeps longer than microseconds to milliseconds. The switch area adds 3 to 10 percent to a domain.

### Flow
Specified in [[upf-power-intent|UPF]], placed during [[floorplanning|floorplanning]], verified in [[ir-drop-signoff|IR-drop analysis]] (including wake-up transients).

### Design checklist
Always-on controller, ordered switch turn-on (daisy chain of enable signals with acknowledges), isolation enable before power-down, retention save/restore handshake, wake-up reset policy, and clock gating during transition. Verification and silicon bring-up allocate considerable effort to this sequencing; a mis-ordered sequence typically causes hangs or data corruption that appear only in specific power-state transitions.`,
deep:`### Sleep transistor sizing
The virtual supply droop at current $I_{act}$ is $\\Delta V = I_{act} R_{sw}$ with $R_{sw} = 1/(\\mu C_{ox} (W/L)(V_{dd} - V_t))$; delay penalty $\\approx \\alpha\\,\\Delta V/(V_{dd} - V_t)$. For 5 percent delay loss with $\\alpha = 1.3$ and $V_{dd} - V_t = 0.4$ V, $\\Delta V \\approx 15$ mV, which sets switch width. Larger switches also leak more when off, so the switch is high-$V_t$ and often stacked.

### Energy break-even
Saved leakage power $P_{leak}$ over sleep time $t_s$ must exceed overhead energy $E_{ovh} = E_{save/restore} + C_{dom}V^2$-order recharge: $t_{BE} = E_{ovh}/P_{leak}$. For a 10 nF-equivalent domain at 0.8 V, recharge energy about 6 nJ; at 50 mW leakage that is $\\sim 0.1$ $\\mu$s, but with state restore through SRAM and PLL/cache warm-up realistic break-even is microseconds to milliseconds.

### FinFET and GAA effects
FinFET and nanosheet devices cut subthreshold swing to about 65 to 70 mV/dec (near ideal 60), reducing leakage per unit drive, so leakage fraction has fallen relative to planar 28 nm, but wide $V_t$ ranges and higher temperatures in AI chips keep it significant. [[mosfet|Device physics]] limits ($S \\ge (kT/q)\\ln 10$) set a floor on leakage per $V_t$.

### Frontier
Fine-grained, per-block power gating with on-die integrated voltage regulators (IVR), and backside power delivery with embedded switches. Open problem: reliable and fast state retention at tens of thousands of power domains in a data-center processor.

### Leakage vs temperature
Subthreshold current rises exponentially with temperature; roughly doubling every 10 to 15 $^{\\circ}$C near 100 $^{\\circ}$C in typical processes, creating thermal runaway risk when leakage heats the die further. In AI accelerators at 100 to 125 $^{\\circ}$C junction, static power can reach 20 to 30 percent of total, justifying low-leakage cells in non-critical logic and aggressive power gating of idle SMs or tiles.

### Alternative: adaptive body bias
In FD-SOI (GlobalFoundries 22FDX, Samsung 28FDS) back-gate biasing shifts $V_t$ by about 85 mV per volt of bias, enabling run-time trade between speed and leakage without extra switches; bulk FinFET/GAA nodes lack this knob, relying on multi-Vt and power switches.`}
});

N({id:'dvfs-dynamic-power', parent:'upf-power-intent', ord:1, title:'Dynamic power and DVFS', short:'P = alpha C V^2 f: voltage enters squared, so voltage-frequency scaling is the strongest power lever in a chip.', tags:'dynamic power CV2f DVFS voltage frequency scaling activity factor clock gating energy',
levels:{
simple:`Every time a wire in the chip flips from 0 to 1 it must be charged, and that costs a little energy. Power is that energy per flip times how many flips happen each second. The cost per flip grows with the square of the voltage, so lowering the voltage a bit saves a lot. But lower voltage also makes transistors slower, so designs slow the clock whenever there's less work to do. This trick, called DVFS, is why a phone can sprint when needed and sip power otherwise.`,
grad:`### The equation
$$P_{dyn} = \\alpha\\, C\\, V_{dd}^2\\, f$$ where $\\alpha$ is the activity factor (average transitions per cycle per node), $C$ is switched capacitance, $V_{dd}$ the supply and $f$ the clock. Total power adds leakage ([[power-gating|leakage]]) and short-circuit power (~10 percent):
$$P = \\alpha C V^2 f + V I_{leak} + P_{sc}$$

### Levers
- Reduce $\\alpha$: **clock gating** (largest, often saving 20 to 50 percent), operand isolation, data gating.
- Reduce $C$: smaller devices, shorter wires, [[hybrid|3D integration]], less switching capacitance per op.
- Reduce $V$: quadratic. But frequency falls roughly linearly with $V - V_t$ so energy per operation falls while performance falls.
- Reduce $f$ when throughput is not needed.

### DVFS
Since $f \\propto (V - V_t)^{\\alpha}/V$ and $P \\propto V^2 f$, power scales roughly as $f^2$ to $f^3$ near nominal voltage: a 20 percent frequency reduction can cut dynamic power roughly 40 to 50 percent. Implementation: voltage regulators (on-board PMICs, on-die LDOs or IVRs), PLLs, and OS/firmware governors with transition latencies of microseconds to tens of microseconds. Each DVFS point needs signoff at its own [[pvt-corners|corner]].

### Scaling context
Dennard scaling ended around 2005, so power density rather than transistor count limits frequency and drives "dark silicon" and accelerator specialization ([[tensor-cores|tensor cores]]). Data-center AI parts run at 700 W to 1.2 kW per package, with power delivery and [[cooling|cooling]] as first-order design problems.

### Where dynamic power goes (typical SoC)
Clock network and sequential elements 30 to 50 percent, combinational logic 20 to 30 percent, memories 15 to 30 percent, interconnect/I-O the rest. Reducing activity in the clock tree via gating is the single largest design lever, and architecture-level choices (precision reduction, data reuse in [[systolic-array|systolic arrays]]) beat circuit tricks. Power estimation proceeds from RTL (early, +/-20 percent) to gate-level with activity (+/-10 percent) to post-layout with extracted parasitics (+/-5 percent).`,
deep:`### Energy-delay tradeoffs
Energy per op $E = \\alpha C V^2$, delay $t_d \\propto V/(V - V_t)^{\\alpha_s}$ with $\\alpha_s \\approx 1.3$ to 2. Minimizing the energy-delay product $E\\cdot t_d$ yields an optimum at $V$ about $2$ to $3\\,V_t$; the minimum-energy point lies near or below $V_t$ (subthreshold), where leakage energy per operation, $\\propto V\\, I_{leak}\\, t_d$, grows as delay explodes. Practical minimum-energy voltage for logic is 0.3 to 0.5 V, but variation and [[cdc-rdc|metastability]] worsen there.

### Race to idle
For workloads with deadline, running fast then power gating can beat slow-and-steady when leakage is large. The optimal frequency $f^*$ for minimizing total energy per task satisfies $\\mathrm{d}E/\\mathrm{d}f = 0$ with $E = (P_{dyn}(f) + P_{leak})\\,\\text{work}/f$, giving a "critical frequency" above which dynamic power dominates.

### Power delivery dynamics
Fast load steps cause $L\\,\\mathrm{d}i/\\mathrm{d}t$ and $IR$ droop; adaptive clocking and on-die decoupling capacitance buffer these, and more voltage margin ($\\sim$ 50 to 100 mV guard-band) costs about 10 to 20 percent power through the $V^2$ term. Reducing guardband is a prime optimization: per-core adaptive voltage scaling with droop detectors.

### Frontier
- Machine-learned power management policies and per-layer DVFS for AI inference.
- Voltage stacking and on-package 48 V to 1 V conversion with vertical power delivery ([[power|data-center power]]).
- Open problem: closing the gap between simulated activity (emulation) and real-silicon workloads to tighten power signoff.

### Closed-form scaling exponents
Using the alpha-power law $f\\propto (V-V_t)^{\\alpha}/V$ with $\\alpha=1.3$, $V_t=0.3$ V and nominal 0.75 V, the elasticity $\\mathrm{d}\\ln f/\\mathrm{d}\\ln V = \\alpha V/(V-V_t) - 1 \\approx 1.17$; with $P_{dyn}\\propto V^2 f$ the exponent is $\\mathrm{d}\\ln P/\\mathrm{d}\\ln V \\approx 3.17$, so $P \\propto f^{2.7}$. Hence a 10 percent frequency reduction yields roughly 25 percent lower dynamic power in the nominal region, and little more benefit as $V$ approaches $V_{min}$, where the voltage floor stops further savings.

### Thermal feedback
Lower power reduces temperature and therefore leakage, compounding savings; conversely, boosting with high $V$ raises temperature and leakage superlinearly. Modern controllers use model-predictive control with on-die sensors to push right to thermal and electrical limits (Intel Thermal Velocity Boost, AMD Precision Boost, NVIDIA GPU Boost).`}
});

N({id:'dft-scan', parent:'synth', ord:3, title:'Design for test and scan', short:'Scan chains turn every flop into a controllable, observable point so manufacturing defects can be found at wafer sort.', tags:'DFT scan chain scan compression JTAG IJTAG testability Tessent DFTMAX',
levels:{
simple:`After a chip is manufactured, how do you know every one of its billions of transistors works? You can't probe them. Designers add a second hidden mode where all the memory elements are linked into long chains, like beads on a string. In test mode, the tester can push any pattern in along the chain and read the results back out, which gives it control and visibility over the inside of the chip. Test patterns are then generated by software to catch as many possible defects as possible.`,
grad:`### Scan design
Replace each flop with a **scan flop** (mux at D selecting functional data or scan-in). In test mode flops form shift registers; the tester loads a state (shift), pulses a capture clock to apply logic response, then shifts out (and loads the next pattern). This makes sequential test combinational. Cost: 5 to 15 percent flop area, small timing impact.

### Compression
Full scan data volume is huge, so on-chip **compression** (Synopsys DFTMAX, Siemens Tessent TestKompress/Streaming Scan Network, Cadence Modus) uses decompressor and compactor around many short internal chains, 10x to 100x+ reduction in test time and data. Tessent's streaming network packetizes scan data for hierarchy-friendly delivery.

### Other DFT structures
- **JTAG (IEEE 1149.1)** boundary scan for board test, **IJTAG (1687)** for embedded instruments, and 1838 for 3D stacks/chiplets die-level test access.
- **[[bist-mbist|MBIST]]** and **LBIST** for memories and logic.
- Test points, X-blocking, on-chip clock control for at-speed tests, and on-chip monitors.

### Where in the flow
Scan insertion occurs at synthesis ([[tech-mapping|mapping]]); scan chains are reordered in [[placement|placement]] to minimize wirelength; patterns come from [[atpg-fault-models|ATPG]]. Timing for shift and capture modes is a separate [[pvt-corners|mode]], with hold fixing on scan paths a notorious source of buffer inflation.

### Economics
Test time is a direct cost (USD 0.01 to USD 0.10 per second of tester time, depends on equipment) and pattern quality sets DPPM, so DFT quality is a business metric, not only technical (see [[sort|wafer sort]] and [[ftest|final test]]).

### Scan architecture choices
Muxed-flop scan is simplest; LSSD (level-sensitive) is used in some high-performance designs. Test modes need isolation of analog macros and memories (wrappers), separation of clock domains (lockup latches between domains), and test-control of resets and PLLs. At-speed testing uses on-chip PLL pulses for launch/capture with programmable timing. IEEE 1500 wrappers provide standard access to embedded cores.`,
deep:`### Quality model
Defect level (escapes) from the Williams-Brown relation for yield $Y$ and fault coverage $FC$:
$$DL = 1 - Y^{\\,1 - FC}$$ for $Y = 0.8$ and $FC = 0.99$, $DL \\approx 0.22\\%$ (2,200 DPM); to reach 100 DPM at the same yield requires $FC \\approx 99.95\\%$ (since $1 - Y^{1-FC} \\approx (1-FC)\\ln(1/Y)$). Automotive targets of <1 DPM require additional tests (cell-aware, small-delay, stress) and in-system test (functional safety, ISO 26262).

### Compression ratio limits
With $s$ specified (care) bits per pattern and $n$ scan cells, ideal compression is limited by $n/s$; real designs have care-bit density 0.1 to 5 percent. Encoding is linear (XOR networks and LFSR-like decompressors) so the pattern set is generated by solving linear equations over GF(2) for each test cube; X's from uninitialized memories require blocking.

### Power during test
Shift and capture toggle far more nodes than functional mode (switching activity 30 to 50 percent), risking IR-drop-induced false failures and thermal damage; power-aware ATPG limits toggles and staggers clocks (see [[ir-drop-signoff|IR drop]]).

### Frontier
- Hierarchical DFT enabling die-level (chiplet) test with 1838 and UCIe test hooks, and in-field/self-test for aging in automotive and AI data centers (silent data corruption mitigation).
- ML-based pattern reduction and diagnosis.
- Open problem: test access to the interior of 3D stacks and detecting subtle defects causing silent data errors at scale.

### Test time and cost model
Tester time $T_{test} = (N_{patterns}\\times L_{chain}/f_{shift}) + N_{patterns}\\,t_{capture}$ with chain length $L=n/c$ for $n$ scan cells in $c$ chains; compression multiplies effective chain count by the compression ratio $r$, so $T\\propto 1/r$. With $n=5\\times10^8$ cells, $c=2000$ internal chains, 100 MHz shift and $10^{5}$ patterns, shift time is $\\approx 2.5\\times10^{5}\\times10^{5}/10^{8}=250$ s, which compression and parallelism reduce to seconds. For multi-die packages, test of each die before assembly (known good die) and after (system-level test) multiplies cost.

### Silent data corruption
Hyperscalers reported CPU and accelerator defects that escape manufacturing test and cause silent errors in production (Meta, Google 2021 to 2023 papers). Responses: in-field scan tests during idle time, structural and functional stress tests, and better cell-aware coverage.`}
});

N({id:'atpg-fault-models', parent:'dft-scan', ord:0, title:'ATPG and fault models', short:'Automatic test pattern generation targets abstract fault models (stuck-at, transition, bridging) to cover real defects.', tags:'ATPG stuck-at transition delay fault bridging cell-aware fault coverage D-algorithm',
levels:{
simple:`Real defects are messy: a tiny metal bridge here, a cracked wire there. Test engineers simplify them into model faults, like "this wire is stuck at 0 forever". Software then searches for a pattern of inputs that would reveal each such fault at an output. When millions of patterns are found that expose nearly every possible fault, a chip that passes them all is very likely good. The tests are generated automatically, usually in minutes to hours for each block.`,
grad:`### Fault models
- **Stuck-at (SAF):** a node stuck at 0 or 1. The workhorse; coverage targets >99 percent.
- **Transition delay (TDF) / path delay:** a node too slow to rise/fall within a cycle; needs at-speed capture with launch-on-shift or launch-on-capture.
- **Bridging:** two nets shorted (wired-AND/OR or dominant).
- **Cell-aware:** faults inside the standard cell (transistor-level opens/shorts) from layout analysis; finds defects SAF patterns miss. Standard for automotive.
- **IDDQ / small delay:** quiescent-current and small-delay-defect tests for subtle failures.
- **Open/via defects** matter increasingly because via resistance variation dominates at advanced nodes ([[rc|resistance]]).

### ATPG
Algorithms: **D-algorithm**, PODEM, FAN, and SAT-based engines, which activate a fault (set the faulty node opposite its stuck value) and propagate its effect to an observable point (scan flop or output), with justification of required values. Tools: Synopsys TetraMAX/TestMAX ATPG, Siemens Tessent TestKompress, Cadence Modus.

### Metrics
Fault coverage = detected / total faults; test coverage excludes untestable (redundant) ones. Pattern counts reach hundreds of thousands to millions after compression.

### Diagnosis
Failing patterns are mapped back to physical locations (volume diagnosis), feeding yield learning in the fab ([[yd|yield learning]]).

### Pattern types and ordering
Static (stuck-at) patterns apply values and capture once; dynamic patterns for transition faults use launch-on-capture (two fast capture pulses) or launch-on-shift. Patterns are ordered to maximize early coverage so a failing chip can be rejected quickly (test-time optimization). Fault simulation grades pattern sets; unobserved faults are traced to X-sources or untestable redundancy, which design changes (test points) can fix. Diagnosis uses the failing-pattern signature to locate the defect, giving a candidate net list for physical failure analysis.`,
deep:`### Fault activation and propagation
For stuck-at-0 on node $n$, an input vector must set $n = 1$ (activation) and sensitize a path from $n$ to an observable point by setting side inputs to non-controlling values; the signal becomes $D$ (good 1/faulty 0) in five-valued logic $\\{0, 1, X, D, \\bar{D}\\}$. ATPG is NP-complete; implication and learning plus backtracking limit search. Fault collapsing (equivalence and dominance) reduces the fault list by roughly half.

### Delay faults
Transition fault detection requires two vectors $(V_1, V_2)$: $V_1$ initializes, $V_2$ launches and captures after one at-speed period $T$. Small-delay defects of size $\\delta$ escape unless the test path slack $< \\delta$; detecting them demands testing along the longest sensitizable path through each site, with timing-aware ATPG using STA slacks ([[sta-setup-hold|STA]]).

### Defect-to-fault mapping
Cell-aware ATPG extracts the SPICE netlist and layout of each cell, injects defects (open, short, resistive via) and simulates analogically to derive a defect-detection truth table, which then drives ATPG; vendors report 0.5 to 2 percent additional defect detection over SAF/TDF alone.

### Frontier
- Machine-learning guidance for ATPG decisions and for pattern prioritization; test of AI-accelerator systolic arrays ([[systolic-array|systolic arrays]]) with specialized structural checks.
- In-field detection of silent data corruption through periodic scan tests.
- Open problem: modelling defects in FinFET/GAA structures (fin-level opens, nanosheet cavity spacer defects) that don't correspond to classic faults.

### Why coverage and quality are connected
Equation: $DL = 1 - Y^{1-FC}$ assumes random defect-to-fault mapping; real defects (bridges, resistive opens) correlate with layout features and some escape stuck-at tests, so effective defect coverage is lower than fault coverage and must be calibrated by field return data. N-detect (detecting each fault by $n$ different patterns) and layout-aware bridging tests increase the chance of catching unmodeled defects.

### Complexity numbers
Typical stuck-at fault list is $2\\times$ number of pins (collapsed to roughly 60 percent); a 1-billion-gate design has ~$10^{9}$ faults; ATPG processes them in parallel using fault-simulation parallelism (word-level bit-parallel), keeping runtime to hours on hundreds of cores. Pattern counts scale sublinearly with gates thanks to test compression and fault dropping.`}
});

N({id:'bist-mbist', parent:'dft-scan', ord:1, title:'Built-in self-test and memory BIST', short:'On-chip engines generate patterns and check memory and logic at speed, with repair using spare rows and columns.', tags:'MBIST LBIST BIST memory test March algorithm redundancy repair BISR',
levels:{
simple:`Large chips are mostly memory, and testing millions of bits from outside the chip would take far too long. So engineers build a tiny tester inside the chip itself: a circuit that writes patterns into memory, reads them back, and flags any mismatch. If a few bits are bad, the chip can swap in spare rows or columns and carry on, like a theatre with a few spare seats to replace a broken one. This repair is a major reason big chips with huge caches can be manufactured at all.`,
grad:`### MBIST
A controller drives address, data and control into each SRAM, running **March algorithms** such as March C- (sequence of read/write element sweeps up and down the address space) that detect stuck-at, transition, coupling, and address-decoder faults in about $10N$ operations for $N$ words. Runs at-speed, with programmable algorithms for process-specific faults (read-disturb, retention).

### Repair
SRAMs include **redundant rows and columns**. Built-in self-repair (BISR) analyses failing addresses, allocates spares (a bipartite covering problem) and records fuses or e-fuses/non-volatile registers; repair can be done at sort, final test or in field. Redundancy typically raises SRAM yield from poor to >95 percent for large arrays, at 1 to 5 percent area.

### LBIST
Logic BIST uses pseudo-random pattern generators (LFSRs) and signature analyzers (MISR) for in-system test; coverage below ATPG but useful for automotive power-on test.

### Memory compilers
[[sram-bitcell|Memory compilers]] generate the arrays with matching MBIST wrappers; tool vendors (Synopsys STAR Memory System, Siemens Tessent MemoryBIST, Cadence Modus) automate insertion.

### Importance
Embedded SRAM is 30 to 70 percent of die area in SoCs and GPUs; HBM stacks also have built-in repair and test (see [[hbm|HBM]]). MBIST runs at wafer sort ([[sort|sort]]) and is used for burn-in and in-field aging detection.

### Memory fault models
Beyond stuck-at: transition faults, address-decoder faults, coupling faults (a write to one cell flips another), neighborhood pattern-sensitive faults, read-disturb, data retention and stability faults at low voltage. March algorithms of varying length (March C- 10N, March SS 22N) cover growing fault classes at test time cost; production flows run short marches at all conditions and longer ones at corners (low $V_{dd}$, hot/cold).`,
deep:`### Why SRAM needs redundancy
Bit-cell failure probability $p_{bit}$ at $V_{min}$ is small but arrays have $>10^{9}$ bits. Without repair, array yield $Y = (1-p)^{N}$; for $N = 10^9$ even $p = 10^{-9}$ gives $Y \\approx 37\\%$. With $R$ spare rows covering up to $R$ defects, yield becomes the Poisson tail $Y_R = \\sum_{k=0}^{R} e^{-\\lambda}\\lambda^k/k!$ with $\\lambda = N p$; a couple of spares per sub-array raise $Y$ above 99 percent for $\\lambda \\sim 0.5$.

### Vmin and variation
Read/write stability (SNM, WM) degrade at low $V_{dd}$ because of local variation in $V_t$ (Pelgrom's law $\\sigma_{V_t} = A_{V_t}/\\sqrt{WL}$), so minimum functional voltage $V_{min}$ of SRAM is typically the limit for the chip's DVFS floor, often at 0.5 to 0.7 V. MBIST screens $V_{min}$ and uses assist circuits (negative bitline, wordline boost).

### Test-time economics
Memory test time $T \\propto N \\times (\\text{ops per cell}) / f$: for 1 Gb at 1 GHz with March C- this is about 10 s serial, so tests are parallelized across banks and macros; sharing controllers saves area but limits parallelism and power.

### Frontier
- Fault models for advanced bitcells and 3D NAND/DRAM (row hammer testing), and in-field memory scrubbing for AI accelerators.
- Dedicated aging monitors and predictive repair (replace lanes before failing).
- Open problem: testing and repairing massive SRAM caches stacked with hybrid bonding, where the memory die is tested separately from logic.

### Redundancy allocation
Repair analysis chooses spare rows and columns to cover a failure bitmap: a bipartite vertex-cover problem, NP-hard in general but solved by heuristics (must-repair, branch-and-bound) in on-chip BIRA hardware or off-chip in the tester. Allocation of spares ($R$ rows, $C$ columns) per sub-array optimizes yield per area; typical choices are 2 to 4 spare rows and 1 to 2 spare columns per 256 to 1024-row bank.

### In-field role
MBIST is also run at boot to screen aging and soft failures; error-correcting code (SECDED, DECTED) protects large arrays from transient soft errors (neutron-induced) with 12 to 25 percent bit overhead. HBM and DRAM add on-die ECC and repair (post-package repair), and AI cluster operators rely on ECC telemetry to retire failing devices.`}
});
N({id:'floorplanning', parent:'pnr', ord:1, title:'Floorplanning', short:'Deciding die size, macro positions, I/O, power grid and hierarchy before any standard cell is placed.', tags:'floorplan macro placement die size power grid pad ring hierarchy partition',
levels:{
simple:`Before laying out individual cells, designers draw the city map: where the big blocks (memories, processor cores, analog blocks) go, where the pins and power pads are, and how much room to leave for wiring between them. A good floorplan makes the rest of the work easy; a bad one makes timing impossible no matter how clever the later tools are. It is mostly done by experienced engineers, with tools increasingly assisting. It is the biggest single influence on how the finished chip performs.`,
grad:`### Inputs and outputs
Inputs: netlist, block sizes, timing/power goals, package pinout. Outputs: die outline, macro locations and orientations, pin/bump assignment, power domains and grid, blockages, hierarchy partitions (for parallel work), and utilization targets.

### Key decisions
- **Utilization:** 60 to 80 percent of core area for standard cells in routable designs; congestion sets the cap.
- **Macros** (SRAM, PLL, analog): placed at the periphery or in channels, oriented so pins face logic, with halos to keep cells away. Large SRAM counts can dominate floorplan quality (see [[sram-bitcell|SRAM]]).
- **Power grid:** top-level straps, rings, via arrays sized for [[ir-drop-signoff|IR drop]] and [[em-signoff|EM]]; bump placement for flip-chip and [[bspdn|backside power]].
- **I/O and bump planning** coordinated with package/interposer design ([[cowos|CoWoS]] and [[chiplets-packaging|chiplets]]).
- **Hierarchy:** partitions with budgeted timing (feedthroughs, pin assignments), allowing hundreds of engineers to work in parallel.

### Dataflow awareness
In AI accelerators, regular arrays of tiles ([[systolic-array|systolic]], [[gpu-arch|SM]]) are floorplanned as abutted repeated modules for symmetric clocks and power; die-to-die edges located at the die perimeter.

### Tools and automation
Cadence Innovus and Synopsys Fusion Compiler/IC Compiler II have automatic macro placers; ML-based macro placement (Google's AlphaChip, DSO.ai/Cerebrus) is an area of active adoption (see [[ai-assisted-eda|AI-assisted EDA]]).

### Design flow touchpoints
Floorplan early (from RTL, with estimated cell areas) to explore feasibility, then refine after synthesis. Typical exploration cycles try several aspect ratios and macro arrangements, evaluated by quick global placement and congestion maps. Floorplan decisions feed [[pdk-contents|PDK]] choices (metal stack options), package design (bump pitch, escape routing), and thermal analysis (hot-spot spreading).`,
deep:`### Wirelength and congestion estimation
Half-perimeter wirelength (HPWL) for a net with bounding box $w \\times h$ is $w+h$; total HPWL is the standard objective. Rent's rule $T = k G^{p}$ predicts terminals for a block of $G$ gates, with typical $p \\approx 0.6$ to 0.7 for logic, implying average wire length grows like $G^{p-1/2}$ for $p > 1/2$, and thus global wiring demand rises with block size, making channel and routing-layer budgeting central.

### Aspect ratio and area
For total cell area $A_c$ and utilization $u$, die core area is $A_c/u$. Routing demand per unit area $\\approx \\bar{L}\\,\\rho_{net} / (\\text{tracks per layer} \\times n_{layers})$; congestion appears where demand exceeds supply locally, i.e. around macros and at narrow channels.

### Analytical macro placement
Mixed-size placement formulations treat macros as large movable rectangles with density penalties (electrostatic analogies as in ePlace/RePlAce), then legalize. Reinforcement learning (AlphaChip) frames macro placement as a sequential decision problem; independent evaluations have been debated, with later work (including Google's 2024 addendum and the independent studies) showing mixed results versus strong analytical baselines.

### Frontier
- Early power-thermal-aware floorplanning for 3D ICs; die-to-die bump maps co-designed with interposer routing.
- Open problem: floorplanning with structured dataflow in the loop (mapping of neural-network layers to physical tiles) and bridging architecture exploration to physical feasibility early.

### Analytical estimate of channel width
For macros arranged around routing channels, routing demand across a channel of length $\\ell$ scales with the number of nets crossing $n_x$; required tracks $n_x/\\eta$ for routing efficiency $\\eta\\approx 0.6$ to 0.8, and channel width $w = (n_x/\\eta)\\,p/n_{layers}$ for track pitch $p$. This explains why wide buses between big SRAM banks require explicit space, and why feedthrough through macros (via over-the-macro routing in upper metals) is valuable.

### Power-grid planning
Grid resistance is set by metal sheet resistance $R_s$ and strap geometry: for uniform current density $J$ (per unit area) over a region of width $W$ fed from both edges, worst-case drop is $\\Delta V\\approx J R_s W^2/8$. At 0.7 V and 1 W/mm$^2$, $J\\approx 1.4$ A/mm$^2$; with an effective $R_s$ of 10 m$\\Omega$/sq and $W=2$ mm this gives about 7 mV. The $W^2$ scaling is the point: halving the distance to supply sources quarters the drop, which is why dense bump arrays and [[bspdn|backside delivery]] matter.`}
});

N({id:'placement', parent:'pnr', ord:2, title:'Placement', short:'Assigning each of millions to billions of standard cells an exact legal location to minimize wirelength and congestion.', tags:'placement global placement legalization detailed placement analytical RePlAce congestion wirelength',
levels:{
simple:`Once the big blocks are fixed, placement puts every small logic gate in its spot, billions of them on a modern chip. Gates that talk to each other should sit close together to keep wires short, but you can't pile them up in one place or the wires get jammed. It's like arranging a stadium's seating so friends sit near each other without overcrowding any one aisle. Modern placers treat cells like charged particles that repel each other while attached to springs.`,
grad:`### Phases
1. **Global placement:** spread cells to reduce wirelength and density overflow without legality. Analytical methods dominate (quadratic placement, then nonlinear/electrostatic like ePlace and RePlAce; see OpenROAD).
2. **Legalization:** snap cells to rows and sites, remove overlaps with minimal displacement.
3. **Detailed placement:** local swaps and shifts to reduce wirelength and fix timing.
Followed by in-place optimization (resizing, buffering) and [[clock-tree-synthesis|CTS]].

### Objectives
Total (weighted) HPWL, congestion (estimated routing overflow), timing (net weights from slack), power (shorter wires on high-activity nets), and density/thermal constraints. Placement is **timing-driven** and **physically aware** using STA.

### Scale
Modern placers handle 10 to 100+ million instances per block flat (hierarchical designs sum to billions). Runtime: hours on many cores; GPU-accelerated placement (DREAMPlace, vendor GPU modes) provides large speedups.

### Constraints specific to advanced nodes
Fixed row height and **cell-height families**, minimum implant/Vt-island rules, double-patterning/color and pin-access constraints, and cell orientation flip rules. [[std-cell-architecture|Standard-cell]] pin accessibility dictates how densely cells can be packed before routing fails, so placement and [[routing|routing]] are tightly coupled.

### Metrics
Utilization, HPWL, overflow (congestion), worst negative slack, leakage and dynamic power; QoR differences of a few percent in wirelength propagate to larger timing and power effects.

### Practical heuristics
Placement guidance includes region constraints (fences) for hierarchy, soft and hard blockages for congestion, bounds for memories, spacing rules around tap cells and decaps, and multi-bit flop banking. Pre-placed cells (clock gates, power switches, spare cells) and scan reordering follow. Common QoR checks: cell density map, pin density, congestion hot spots, and path-level timing from estimated routes.`,
deep:`### Electrostatic placement
ePlace models cells as charged particles; density is the charge distribution $\\rho(x,y)$, potential $\\psi$ solves Poisson's equation $\\nabla^2 \\psi = -\\rho$ (with Neumann boundary), and the density penalty is the system's potential energy $N = \\tfrac{1}{2}\\int \\rho\\,\\psi\\,\\mathrm{d}A$. The objective is
$$\\min_{x,y}\\ W(x,y) + \\lambda\\, N(x,y)$$ with smoothed wirelength $W$ (weighted-average or log-sum-exp approximation of HPWL) and multiplier $\\lambda$ increased during optimization; solved by Nesterov gradient with FFT-based Poisson solves ($O(n\\log n)$ per step). This formulation is GPU-friendly, as in DREAMPlace.

### Why placement quality matters
Interconnect delay is a growing fraction of path delay at advanced nodes ([[rc|RC]]), so placement determines wire RC, buffer count (power) and congestion. A 5 percent wirelength change often shifts achievable frequency by one to a few percent and power by a similar amount.

### Complexity and heuristics
Even min-cut partitioning is NP-hard; multi-level partitioning (hMETIS lineage) and analytical solvers work at scale. Detailed placement uses dynamic programming per row and independent set matching.

### Frontier
- Learning-based placement predictors for congestion and timing before routing; reinforcement learning for mixed-size placement ([[floorplanning|floorplanning]]).
- Co-optimization with backside power and buried-rail standard cells in sub-2 nm nodes.
- Open problem: unified, differentiable flows that optimize placement, [[routing|routing]] and timing jointly rather than sequentially.

### Wirelength models
HPWL underestimates multi-pin nets; the rectilinear Steiner minimum tree (RSMT) is exact but NP-hard, so placers use weighted-average smooth approximations: $W_{WA}=\\sum_e\\left(\\frac{\\sum_i x_i e^{x_i/\\gamma}}{\\sum_i e^{x_i/\\gamma}}-\\frac{\\sum_i x_i e^{-x_i/\\gamma}}{\\sum_i e^{-x_i/\\gamma}}\\right)$, which approaches HPWL as $\\gamma\\to0$ and is differentiable. Timing-driven weights increase the effective $\\lambda$ on critical nets, while routability-driven inflation enlarges cells in congested bins.

### Mixed-height and 3D placement
Multi-height cells (flops spanning two rows) complicate legalization; 3D placement for hybrid-bonded stacks adds a die-assignment variable with via cost, solved by extending the analytical objective with a z-coordinate or by partition-then-place. [[std-cell-architecture|Cell architecture]] interactions with power rails drive row alternation (flip every row).`}
});

N({id:'routing', parent:'pnr', ord:3, title:'Routing', short:'Connecting every pin with wires and vias across a dozen metal layers under thousands of design rules.', tags:'routing global routing detailed routing track assignment via pin access DRC clean antenna',
levels:{
simple:`Routing draws all the wires. Every connection must run along the preset lanes of the metal layers, hop between layers through vias, avoid touching other wires and obey thousands of rules about spacing and shapes. It is a gigantic puzzle, like designing the road network of a megacity where every road must also meet exact spacing requirements and the first attempt always leaves a few thousand jams to clean up by hand. Software handles most of it, but the last few percent take the most effort.`,
grad:`### Stages
1. **Global routing:** assigns nets to coarse grid cells (GCells) and estimates congestion.
2. **Track assignment:** assigns segments to routing tracks in each panel.
3. **Detailed routing:** exact geometry, respecting design rules; iterative rip-up and reroute until DRC-clean.
4. **Post-route optimization:** timing repair, via doubling, wire spreading, antenna fixing (diode insertion or jumpers), crosstalk fixes.

### Layers and constraints
Lower layers (M1 to M4) are tight pitch, unidirectional, often multi-patterned ([[multipat|multipatterning]]) with ~20 to 30 nm pitch at leading-edge nodes; upper layers are wider, lower resistance for clock and long nets. Rules include minimum area, end-of-line spacing, via enclosure, color/mask assignment, and tip-to-tip rules. Non-default rules (wider/more spaced wires) for clock and critical nets.

### Pin access
At 5 nm and below, cell pins on M1/M0 are small and few: inaccessible pins cause unroutable congestion even at moderate utilization, so cells are co-designed for access ([[std-cell-architecture|standard cells]], [[dtco|DTCO]]).

### Via and resistance
Via resistance rises sharply as via size shrinks ([[rc|resistance scaling]]); double vias and via pillars (stacked vias across layers) fix timing on critical nets at the cost of routing resources.

### Tools
Cadence Innovus/NanoRoute, Synopsys Fusion Compiler/IC Compiler II, open-source TritonRoute (OpenROAD). Runtime is days on large blocks; commonly tens of thousands of DRC violations after first pass, resolved iteratively.

### Design-rule complexity
Advanced-node routing must respect tens of thousands of rule instances: via-to-via spacing, minimum metal area, cut-mask rules for self-aligned multi-patterning, EUV-related tip-to-tip limits, forbidden pitch regions, and coloring for litho-etch multi-patterning. Unidirectional routing plus regular track grids (restricted design rules) reduce complexity, which is a DTCO consequence ([[dtco|DTCO]]). Runtime and DRC-clean convergence are the practical metrics.`,
deep:`### Algorithms
Maze (Lee) routing and A* search on grid graphs with costs for wirelength, vias, and congestion; negotiation-based rip-up and reroute (PathFinder) iteratively raises costs on over-subscribed edges until a legal solution emerges. Global routing congestion is measured as overflow $\\sum_e \\max(0, d_e - c_e)$ with demand $d_e$ and capacity $c_e$ per edge.

### Capacity model
Tracks per GCell edge $= W_{cell} / p$ for pitch $p$; with 12+ layers of alternating directions, the usable fraction is reduced by power grid, clock, blockages and via keep-out. Typical overall routing resource utilization at signoff is 60 to 80 percent. Via stacks and direction constraints turn the problem into a three-dimensional with preferred direction.

### Antenna effect
During plasma processing, metal exposed to charge before being connected to a diode can raise gate-oxide voltage. The antenna ratio (metal area / gate area) must stay below a process limit; fixes: jump to a higher layer (bridging), or add protection diodes. This ties layout to fab plasma physics ([[plasma|plasma etch]]).

### Crosstalk and noise
Coupled capacitance $C_c$ between neighbors causes delay change (Miller factor 0 to 2 on $C_c$) and glitches $\\Delta V \\approx V_{dd}\\,C_c/(C_c + C_g)$. Spacing, shielding and layer assignment reduce it; see [[parasitic-extraction|extraction]].

### Frontier
GPU-accelerated global routing, learning-based DRC prediction and routability prediction before routing starts, and routing in 3D IC for hybrid-bonded stacks. Open problem: handling backside-routed power and signal tracks, and complex via-in-pad rules in sub-2 nm nodes.

### Congestion math
For a GCell edge with track capacity $c_e$ and demand $d_e$, overflow is $\\max(0,d_e-c_e)$; global routers minimize total overflow weighted by a history cost $h_e$ updated each iteration, $\\text{cost}_e=(b_e+h_e)p_e$ (PathFinder). Because via count drives resistance and yield (via failure probability $\\sim10^{-9}$ to $10^{-8}$ per via, so $10^{10}$ vias imply tens of expected failures without redundancy), routers add redundant vias where room exists.

### Advanced options
Non-tree routing (shielding, differential pairs), layer promotion to thick upper metals for critical or clock nets, and bus routing with matched length (for DDR/HBM interface). In chiplet systems, interposer routing (RDL, 0.4 to 2 $\\mu$m lines) is done with separate package-level tools, often with similar router algorithms but different rules ([[cowos|CoWoS]]).`}
});

N({id:'eco-closure', parent:'pnr', ord:4, title:'ECOs and timing closure', short:'Late engineering changes: fixing timing, power and functional bugs with minimal edits to a nearly final layout.', tags:'ECO engineering change order timing closure metal-only spare cells tapeout',
levels:{
simple:`In the last weeks before a chip goes to the factory, bugs and timing failures still appear. Redoing the whole layout would take too long and break everything that already works, so engineers make small targeted edits: swap one gate for a bigger one, insert a delay, move a wire. These are called ECOs, engineering change orders. After tapeout, "metal-only" ECOs use spare unused gates placed in advance, so a fix needs only a few new masks instead of all of them.`,
grad:`### Timing ECOs
Closing the last 1 to 3 percent: gate sizing, $V_t$ swapping, buffer insertion/removal, useful-skew tweaks, layer promotion of critical nets, via-pillar insertion, hold buffering. Tools: Synopsys PrimeECO / Tweaker and Fusion ECO, Cadence Tempus ECO/Innovus ECO. These run over all [[pvt-corners|scenarios]], with thousands of changes applied in a legal manner (no new DRC).

### Functional ECOs
A bug is fixed by altering a few gates. Logic ECO tools (Cadence Conformal ECO, Synopsys Formality ECO) compute minimal netlist patches from RTL changes and prove them with [[formal-verification|equivalence checking]].

### Pre- and post-silicon
- **Pre-tapeout:** full-layer ECOs reuse placement/routing databases.
- **Post-tapeout (silicon bug):** **metal-only ECO** reuses spare cells (scattered spare gates and flops) and reconnects them using the top metal layers, so only some masks change, saving cost and weeks compared with a full re-spin (mask set cost reported at tens of millions of dollars at leading edge, see [[design-cost-economics|design economics]]).

### Closure criteria
Signoff: WNS/TNS >= 0 at all corners, hold clean, DRC/LVS clean, IR/EM clean, noise clean. Each ECO iteration requires re-extraction and re-timing, taking hours to a day on big blocks.

### Trend
ECO convergence now uses automation and ML-driven fix prediction to reduce the number of loops ([[ai-assisted-eda|AI-assisted EDA]]).

### Practical concerns
Late-stage ECOs must respect freeze-lines: after a given date only specific classes of change are permitted (metal-only, spare-cell). Documentation of every change, re-running signoff for impacted views, and re-verifying equivalence against the frozen RTL are mandatory. Programs track 'ECO count' as a risk indicator; high counts late in the schedule often signal design-quality or constraint problems upstream.`,
deep:`### Closure as an optimization
Minimize changes subject to constraints: choose a set of cell changes $\\Delta$ such that for all paths $p$ and scenarios $s$, slack$_{p,s}(\\Delta) \\ge 0$. Gate upsizing reduces delay of its own stage but increases input capacitance, slowing the driver: delay with logical effort $d = g h + p$ shows an optimum size per stage. Hold fixes trade against setup because buffers lie on shared fan-in cones, so ECO engines solve joint setup/hold problems using sensitivity-based or LP formulations.

### Spare-cell strategy
Spare density of about 0.5 to 2 percent of cells distributed uniformly, with a mix of NAND/NOR/inverter/flop types and tied-off inputs; metal-only ECO success depends on proximity of spares to the failing logic, which is why spares are scattered. Probability of a spare being within reach $r$ rises with density as $1 - e^{-\\rho \\pi r^2}$ for random distribution.

### Convergence risk
Late ECOs can invalidate earlier signoff (e.g. increased current into an already stressed power strap); closure flows therefore re-run [[ir-drop-signoff|IR]], [[em-signoff|EM]] and [[parasitic-extraction|extraction]] after changes. Final signoff is a full-chip run, with checks that nothing outside the intended ECO region changed.

### Frontier
- Machine-learned timing predictors guiding ECO moves and automated multi-corner convergence; GPU-accelerated signoff for faster ECO loops.
- Open problem: post-silicon patching for 3D stacks and chiplet-level ECO where only some dies can change.

### Hold-fix inflation
At low-voltage fast corners, hold fixing can add millions of delay cells (several percent of area and power). Minimizing it needs useful-skew awareness, better CTS balancing and avoiding over-optimized setup paths that make scan/short paths too fast. Formulated as a linear program: minimize total delay added $\\sum_i \\delta_i$ subject to $\\text{slack}_{hold,p}+\\sum_{i\\in p}\\delta_i\\ge 0$ and $\\text{slack}_{setup,p}-\\sum_{i\\in p}\\delta_i\\ge 0$; pushing delay to shared upstream points helps many paths at once.

### Post-silicon fix economics
A metal-only respin touches a subset of metal and via masks, typically costing a fraction (10 to 30 percent) of a full mask set and shortening turnaround by weeks, but only if spares are near and the fix is logically small. This shapes spare-cell strategy and the preference for programmable logic or firmware workarounds for late bugs.`}
});

N({id:'parasitic-extraction', parent:'signoff', ord:0, title:'Parasitic extraction', short:'Turning layout geometry into resistor and capacitor networks so timing and power analysis see the real wires.', tags:'RC extraction parasitics StarRC Quantus xACT field solver SPEF coupling capacitance',
levels:{
simple:`Wires aren't ideal. Every one has resistance that slows signals and capacitance, both to the layers around it and to its neighbors, that must be charged. Extraction software reads the finished layout and computes these hidden "parasitic" resistors and capacitors for every wire, so the timing tools can predict how slow each path really is. At advanced nodes this wiring delay is now as important as the transistor delay. Without this step, timing predictions would be badly optimistic. It is the step that turns a drawing into a timing model.`,
grad:`### What is extracted
Resistance of wires and vias, ground capacitance, and coupling capacitance between neighboring wires (and layers), plus device parasitics (S/D, contacts, MOL/local interconnect in [[mol|middle-of-line]]). Output: SPEF/DSPF netlists with RC networks per net, fed to [[sta-setup-hold|STA]], power and noise analysis.

### Methods
- **Pattern/table-based** extraction: precomputed 2D/3D capacitance models for common geometry patterns. Fast, accurate within a few percent for regular structures.
- **Field solvers** (3D finite-difference or boundary element, random-walk methods) for golden accuracy on critical nets and for generating the models.
- Tools: Synopsys StarRC, Cadence Quantus, Siemens Calibre xACT.

### Corners and variation
Technology files provide interconnect corners (Cworst/Cbest/RCworst/RCbest) and sensitivity to etch bias, CMP dishing and dielectric thickness (see [[cmp|CMP]]), plus temperature dependence of resistivity. Accuracy requirement vs foundry golden is typically within 1 to 2 percent.

### Why harder now
- Wire resistance grows rapidly as pitch shrinks and barrier fraction rises ([[rc|RC delay]]); resistivity and via resistance modeling is critical.
- Coupling capacitance fraction of total exceeds half in tight-pitch layers; low-k ([[lowk|low-k]]) and air gaps cut it.
- 3D structures: FinFET/nanosheet contact geometries, backside metal, TSVs and hybrid-bond pads.

### Scale
Billions of nodes after extraction; reduction (model order reduction) and massive parallelism are necessary. Extraction and STA correlation across tools is a persistent source of margin.

### Accuracy tiers
Signoff extraction runs in field-solver-calibrated mode with foundry-qualified tech files; implementation tools (during P&R) use faster, slightly less accurate engines, with correlation margin of a few percent. For critical analog nets or custom blocks, 3D field solving verifies key couplings. Parasitic back-annotation formats: SPEF (standard parasitic exchange), DSPF, and more compact binary databases for billions of nodes.`,
deep:`### Capacitance as a Laplace problem
For conductors in a dielectric of permittivity $\\varepsilon$, potential satisfies $\\nabla\\cdot(\\varepsilon\\nabla\\phi)=0$. The capacitance matrix $C_{ij} = \\oint_{S_i} \\varepsilon\\,\\partial_n\\phi_j\\,\\mathrm{d}S$ comes from solving for unit potential on each conductor $j$ with others grounded. Parallel-plate approximation $C = \\varepsilon A/d$ underestimates because of fringing; for narrow wires, fringing dominates (a wire of width $w$ over a plane at height $h$ has $C/\\ell \\approx \\varepsilon(1.15\\,w/h + 2.8\\,(t/h)^{0.222})$, the Sakurai-Tamaru form).

### Resistance
$R = \\rho_{eff}\\,\\ell/(w\\,t_{eff})$ where $t_{eff}$ and $w_{eff}$ exclude barrier and where $\\rho_{eff}$ includes size effects (Fuchs-Sondheimer surface and Mayadas-Shatzkes grain-boundary scattering), giving effective resistivity of Cu rising from 1.7 to 5 or more $\\mu\\Omega\\cdot$cm below ~20 nm width; this motivates Ru and Mo alternatives ([[em|EM]] and [[beol|BEOL]]).

### Random-walk solvers
Floating random walk gives capacitance with statistical error $\\propto 1/\\sqrt{N}$, scaling well across cores and avoiding matrix assembly, so it's used for golden references and for the largest nets.

### Model order reduction
Large RC networks are reduced by moment matching (PRIMA, AWE) preserving a few poles; delay metrics use the Elmore delay $\\tau_i = \\sum_k R_{ik} C_k$, or higher moments (D2M) for accuracy with resistive shielding.

### Frontier
GPU/ML extraction accelerators and pattern-library auto-generation with ML for new nodes (including backside), and coupling extraction for hybrid-bonded 3D. Open problem: consistent extraction accuracy under process-induced non-idealities (liner/barrier variations, air-gap shapes) with feedback from fab metrology ([[metrology|metrology]]).

### Temperature and layout-dependent effects
Wire resistivity increases with temperature: $\\rho(T)=\\rho_0[1+\\alpha(T-T_0)]$ with $\\alpha\\approx 0.0039$/K for Cu, so 100 $^{\\circ}$C adds ~30 percent to resistance, while device-level parasitics (contact resistance, S/D) in MOL have their own temperature dependence. Layout-dependent effects (stress from shallow-trench isolation, well proximity, gate-pitch-dependent strain) enter the device models rather than extraction but need layout annotation in analog flows.

### Hierarchy and speed
Extraction of large designs is hierarchical with abstracted block interfaces for top-level assembly; parasitic reduction (e.g., via merging, small-capacitor pruning) reduces STA runtime with error control under 1 percent. GPU extraction acceleration reached production in 2024 to 2025 releases from major vendors (claims of several-fold speedup).`}
});

N({id:'ir-drop-signoff', parent:'signoff', ord:1, title:'IR drop and power integrity signoff', short:'Checking that every cell sees enough supply voltage despite resistive grids and fast current surges.', tags:'IR drop power integrity RedHawk Voltus static dynamic voltage droop decap power grid',
levels:{
simple:`The power grid that feeds a chip is made of real metal wires with resistance. When billions of transistors suddenly demand current, the voltage at the far corners sags, like water pressure dropping at the end of a long hose when everyone turns on a tap. If the voltage dips too far, gates slow down or fail. Signoff simulates the power grid with realistic activity, finds weak spots and tells designers where to add wires, capacitors or spacing. It's the voltage equivalent of making sure every house on the street gets enough water pressure.`,
grad:`### Two kinds
- **Static IR drop:** average current times grid resistance, $V_{drop} = I R$. Typical budget: a few percent of $V_{dd}$ (e.g. 3 to 5 percent).
- **Dynamic voltage drop (DVD):** transient droop from switching bursts including $L\\,\\mathrm{d}i/\\mathrm{d}t$ in package and bumps and resonance between package inductance and on-die capacitance (first/second droop). Needs vector-based or vectorless activity.

### Both rails
Droop of $V_{dd}$ plus ground bounce reduces effective supply; at 0.7 V nominal a 70 mV combined drop is 10 percent, which can slow circuits by 15+ percent ([[dvfs-dynamic-power|power/delay trade]]).

### Mitigation
Wider/denser straps and more via arrays, more bumps, decoupling capacitors (MOS caps, MIM caps in [[beol|BEOL]]), cell spreading, staggered clocking, power-switch sizing, and [[bspdn|backside power delivery]] that cuts IR drop substantially (reported 10s of mV benefit).

### Tools
Synopsys RedHawk-SC (from Ansys, now part of Synopsys after its 2025 acquisition) and Cadence Voltus; both include electromigration and thermal analysis. Ansys RedHawk was the de-facto foundry-reference signoff for power integrity, one reason Synopsys bought Ansys ([[eda-market|EDA market]]).

### Scale and hot spots
Whole-chip dynamic analysis of multi-billion-instance designs requires distributed compute (cloud-scale). AI accelerators with kilowatt power and current surges of hundreds to thousands of amps stress chip-package-board co-analysis; see also [[power|data-center power]].

### Methodology
Early (RTL/floorplan stage): vectorless estimates for grid sizing. Late: vector-based dynamic analysis on peak-power windows identified by emulation, with package model (S-parameters or RLC) in the loop for droop. Signoff criteria: static drop < ~3 to 5 percent, dynamic < ~8 to 10 percent, with cells below a voltage threshold flagged for timing-impact analysis. Reports show per-instance voltage and 'worst-instance' maps that drive grid and decap fixes.`,
deep:`### Grid as a resistive network
Node voltages satisfy $G\\,\\mathbf{v} = \\mathbf{i}$ with conductance matrix $G$ (sparse, SPD) from mesh metal and via resistances; solved with preconditioned conjugate gradient or multigrid for $10^{8}$ to $10^{9}$ nodes. Dynamic analysis adds capacitance and inductance, $C\\,\\dot{\\mathbf{v}} + G\\mathbf{v} = \\mathbf{i}(t)$, integrated in time with current waveforms per cell derived from characterization (CCS power models).

### Droop and resonance
Package inductance $L_{pkg}$ and die capacitance $C_{die}$ resonate at $f_r = 1/(2\\pi\\sqrt{L C})$, typically tens of MHz to ~200 MHz depending on the die, package or board stage; a load step $\\Delta I$ produces peak droop $\\approx \\Delta I\\sqrt{L/C}$ (characteristic impedance). With $L = 5$ pH and $C = 50$ $\\mu$F, $\\sqrt{L/C} = 0.32$ m$\\Omega$ (resonance near 10 MHz); a 500 A step gives 160 mV, which explains the need for guardbands, adaptive clocking and on-package/IVR decoupling in AI accelerators.

### Cross-coupling with timing
IR-drop-aware STA uses per-instance voltage to scale delay (voltage-aware timing, "dynamic IR-aware signoff") rather than a uniform margin, recovering power and frequency.

### Frontier
- Chiplet/3D co-analysis: current through hybrid bonds and TSVs, thermal-electrical coupling (resistivity rises with temperature).
- Backside power plus on-die IVRs; vertical power delivery from the package backside for AI parts.
- ML surrogate models for rapid hot-spot prediction. Open problem: signoff-quality dynamic analysis with real workload vectors at full-chip scale in reasonable turnaround.

### Package-die co-analysis
A chip-package-system view includes bump inductance (tens of pH each), package plane resonance and board VRM response. Multi-stage droop: first droop ($\\sim$ 1 to 10 ns, die/package LC), second droop (tens to hundreds of ns, package/board), third droop (microseconds, VRM loop). Mitigation spans on-die decap (NW and MIM, ~nF/mm$^2$ scale), on-package capacitors, IVR, and clock adaptation.

### Current-density concerns
At kilowatt levels, the current into a 800 mm$^2$ die at 0.75 V is above 1,300 A; delivered through thousands of bumps, each carries 0.1 to 0.5 A, near micro-bump EM limits ([[em-signoff|EM]]). This drives vertical power delivery, 48 V intermediate buses and higher bump counts.`}
});

N({id:'em-signoff', parent:'signoff', ord:2, title:'Electromigration signoff', short:'Verifying that current density in wires and vias stays low enough for the chip to survive its lifetime at temperature.', tags:'electromigration EM Black equation current density signoff lifetime reliability self-heat',
levels:{
simple:`When a wire carries a large current for years, the flowing electrons gradually push the metal atoms along with them, like a river slowly carrying sand. Over time a gap opens in the wire (an open) or a bump forms and shorts to its neighbor. Engineers compute the current in every wire and via across the chip, compare it to a limit set for ten years at operating temperature, and widen or add parallel wires where the margin is too thin.`,
grad:`### Mechanism
Electron wind and a stress gradient drive atomic diffusion in Cu, strongest along the Cu/dielectric-cap interface and at grain boundaries and vias. Voids at the cathode end cause resistance rise or opens; hillocks at the anode cause shorts. Physics background in [[em|electromigration]].

### Limits in practice
- Foundry provides per-layer **current-density limits** (average/DC for power nets; RMS and peak for signal nets) as a function of temperature, wire width/length, pulse shape and target lifetime (typically 10 years at 100 to 125 $^{\\circ}$C junction).
- Short wires below the **Blech length** have back-stress that stops migration (jL product threshold); the 'Blech effect' gives relief for short segments.
- **Self-heating** (Joule + FinFET/GAA channel heat) raises local wire temperature and therefore lowers EM life; analysis couples temperature maps.

### Flow
After [[parasitic-extraction|extraction]] and power analysis, tools compute current in every wire/via segment (Synopsys RedHawk-SC, Cadence Voltus, Siemens Calibre) and flag violations; fixes: widen, add vias, reroute or spread cells, or reduce frequency/voltage. Clock nets and power rails (high $\\alpha$ and large current) dominate violations. EM on signal nets is checked with RMS-average currents.

### Scaling trend
Current per unit area rises each generation while wire cross-sections shrink; barrier thickness and Cu grain structure worsen EM, pushing the switch to Co/Ru liners and caps ([[lowk|interconnect materials]]) and to alternative metals (Ru, Mo) in the tightest layers, plus [[bspdn|backside power]] where wide rails reduce current density.

### Reliability scope
EM is one of several wearout mechanisms checked: also BTI, HCI, TDDB (gate-oxide breakdown), stress migration. Foundries give lifetime-based rules assuming a power-on duty cycle and temperature profile (mission profiles for automotive). Designs for data-center AI chips run near continuously at high temperature, so the datasheet-level assumption (e.g., 100 k power-on hours) can be the binding constraint on current density.`,
deep:`### Black's equation
Median time to failure:
$$\\text{MTTF} = A\\, J^{-n}\\, \\exp\\!\\left(\\frac{E_a}{k_B T}\\right)$$ with current density $J$, exponent $n \\approx 1$ to 2 (1 for void-growth-limited, 2 for nucleation-limited), activation energy $E_a \\approx 0.7$ to 0.9 eV for Cu interface diffusion (lower for grain boundary 0.7, higher for improved caps), and process constant $A$. Failures follow a lognormal distribution $\\sigma \\approx 0.3$ to 0.6; chip-level lifetime considers $10^{9}$ to $10^{10}$ segments, so the target is a failure fraction below ~$10^{-6}$ to $10^{-9}$ per segment, requiring limits far below median.

### Blech condition
No net drift occurs for $jL < (jL)_c = \\Omega\\,\\Delta\\sigma_c/(e Z^* \\rho)$, where $\\Omega$ is atomic volume, $\\Delta\\sigma_c$ critical stress for void nucleation, $Z^*$ effective charge, $\\rho$ resistivity. Typical $(jL)_c$ about 3000 to 6000 A/cm for Cu; short vias to long lines exceed this only for long segments.

### Temperature
Each 10 $^{\\circ}$C temperature increase near 110 $^{\\circ}$C cuts MTTF by about 1.6x for $E_a = 0.8$ eV, so hot spots in AI chips (power density of 100+ W/cm$^2$ locally) drive EM limits.

### Frontier
- Self-consistent electro-thermal-mechanical EM analysis (stress-aware, 'physics-based' tools replacing Black's equation with void-growth models).
- EM in hybrid-bond pads and TSVs; Ru/Mo interconnect EM behavior at <20 nm width; in-field EM monitoring. Open problem: validated EM models for new metals and 3D interconnect that predict ten-year lifetime from short accelerated tests.

### Statistics at chip scale
Chip lifetime for a weakest-link system of $N$ independent segments with lognormal lifetimes is governed by the lower tail: $F_{chip}(t)=1-\\prod(1-F_i(t))\\approx NF(t)$ for small $F$. With $N=10^{9}$ segments and target failure fraction $10^{-3}$ over life, per-segment failure probability must be $10^{-12}$, i.e. about 7 sigma below the median for lognormal. This extreme-tail requirement is why limits derived from median lifetime are set conservatively, and why narrow-distribution (small $\\sigma$) processes win.

### Bamboo and grain structure
When wire width falls below the grain size, grains span the width ('bamboo' structure), eliminating grain-boundary diffusion paths and improving EM; but interface diffusion and via-bottom voiding dominate, and barrier/cap engineering (Co cap, selective metal) determines $E_a$ of the interface path ([[lowk|interconnect dielectrics]]).`}
});

N({id:'drc-lvs', parent:'signoff', ord:3, title:'DRC and LVS', short:'Design rule checking and layout-versus-schematic: do the polygons obey the fab rules and implement the intended circuit?', tags:'DRC LVS Calibre IC Validator Pegasus PVS design rules physical verification antenna ERC',
levels:{
simple:`Two final checks decide whether a layout can go to the factory. The first, DRC, is like a building inspector: it checks that every polygon obeys thousands of spacing, width and shape rules of the factory's process. The second, LVS, compares the layout against the intended circuit diagram, confirming that the layout wires up exactly the same transistors and connections. A chip can't be taped out until both are clean. Foundries will not accept a layout that fails these tests.`,
grad:`### DRC (design rule check)
Checks geometry on every layer: minimum width, spacing, enclosure, density, area, end-of-line and via rules, multi-patterning color conflicts, antenna ratios, and advanced-node pattern rules. Advanced nodes have many thousands of rule checks in a deck (~5,000+ at N5-class; counts grow each node) from the foundry.
- **Density rules** (metal fill) for CMP uniformity ([[cmp|CMP]]).
- **DFM rules** (recommended) and litho/hotspot checks ([[opc|OPC]]-aware).

### LVS (layout versus schematic)
Extracts a transistor-level netlist from layout (devices recognized from geometric layer combinations, connectivity from metal/via) and compares to the source netlist, a graph isomorphism problem solved by hashing and refinement with hierarchy matching. Detects shorts, opens, wrong device sizes, missing devices. Other checks: ERC, ESD/latch-up, voltage-dependent spacing, electrical rule checks.

### Tools
Siemens Calibre (the de-facto foundry-qualified signoff standard; est. 85%+ at advanced nodes), Synopsys IC Validator, Cadence Pegasus (all must be foundry-certified for each node). Rule decks are issued by the foundry as part of the [[pdk-contents|PDK]].

### Runtime and iteration
Full-chip DRC at 5 nm and below takes many hours to days on thousands of cores; hierarchical and incremental methods are used. Waivers need foundry approval. 

### Link to manufacturing
Rules encode lithography and etch capability ([[multipat|multipatterning]], [[euv|EUV]]); passing DRC means the layout is manufacturable in principle, while [[opc|OPC]] and mask data prep follow after tapeout.

### Related checks
Electrical rule checks (ERC), latch-up and ESD verification (e.g. checking discharge paths), reliability verification (point-to-point resistance, current density) and 'LVL' (layout versus layout) for ECOs. Fill insertion is a physical-verification task for density rules. Final signoff includes DRC on the merged top-level GDS/OASIS file with seal ring, fill, dummy structures and test keys.`,
deep:`### Geometry processing
Layouts are sets of rectilinear polygons; DRC uses Boolean operations (AND, NOT, size, interact) and edge-based measurement (width, space, enclosure) by sweep-line algorithms with $O(n \\log n)$ cost, with hierarchical processing to avoid flattening repeated cells. Pattern matching (marking known-bad topologies using libraries of litho hotspots) supplements rule-based checks where rules can't capture 2D effects.

### LVS as graph matching
Layout and schematic netlists are bipartite graphs of devices and nets; matching is graph isomorphism (no known polynomial algorithm in general but practical with partition refinement, using initial invariants like device type, terminal degrees). Symmetries (parallel/series devices, permutable pins) are handled by merging and canonical forms, and by hierarchical anchors from cell boundaries.

### Why rule counts explode
Each node adds rules for multi-patterning color rules, EUV stochastic-related restrictions, MOL/gate pitch constraints, and mask-layer interactions (cut/end-cap rules). The deck size grows faster than transistor density; design rule complexity is a cost of Moore's law, motivating [[dtco|DTCO]] restricted design rules.

### Frontier
- GPU/cloud-scale DRC and AI-assisted DRC fixing (auto-repair of violations in-flow).
- Rules and checks for 3D (hybrid bonding keep-outs, TSV/bond-pad alignment) and backside metal layers; DRC and LVS across multi-die assemblies (3Dblox and similar standards).
- Open problem: unified rule description languages that both foundries and EDA vendors can validate for equivalence.

### Hierarchy and scale
Layout databases with $10^{10}$ to $10^{11}$ polygon edges are processed using hierarchical cell caching (check each unique cell once and treat interactions at boundaries), distributing work over spatial tiles. Cloud-scale runs use thousands of cores; GPU-accelerated engines reached production. Rule-deck bugs are rare but costly; foundries validate decks against test layouts with known violations ('DRC regression').

### Equation-based and DFM-style rules
Beyond simple geometric rules, advanced decks include equation-based rules (spacing as a function of width and parallel run length: $s_{min}=f(w,\\ell)$), density gradient limits for CMP, and via-density rules for plasma etch. Litho-aware checks use fast aerial-image models to flag hotspots, linking to [[opc|OPC]] verification; designers receive recommended-rule 'scores' for yield.`}
});
N({id:'pdk-contents', parent:'dtco', ord:0, title:'The PDK: what a foundry hands the designer', short:'Device models, design rules, libraries and tech files: the foundry’s complete, versioned description of a process.', tags:'PDK process design kit SPICE BSIM-CMG rule deck tech file Liberty foundry IP',
levels:{
simple:`A fab can't hand customers its secrets, but designers need to know how the process behaves. The process design kit, PDK, is the package of information that bridges them: the rules about what shapes are allowed, mathematical models of how the transistors and wires behave, and ready-made building blocks like standard logic gates and memories. It is versioned and certified so that a design that passes the kit's checks is expected to work when manufactured. Think of it as the process's instruction manual for the designer.`,
grad:`### Contents
- **Device models:** SPICE models (BSIM-CMG for FinFET/GAA, BSIM-BULK, plus resistor/capacitor/diode/ESD models) with process corners and **Monte Carlo/mismatch** statistics.
- **Design rules:** DRC/LVS decks, antenna, density and DFM rules ([[drc-lvs|DRC and LVS]]).
- **Technology files:** layer maps, parasitic extraction ([[parasitic-extraction|extraction]]) tech files with RC corners, and place-and-route tech/LEF.
- **Libraries:** standard cells ([[std-cell-architecture|standard cells]]), I/O, memory compilers ([[sram-bitcell|SRAM]]), with Liberty timing/power (NLDM/CCS/LVF), LEF/GDS views.
- **Reliability and aging models:** BTI, HCI, TDDB, [[em-signoff|EM]] rules.
- **Foundation IP** (often from third parties): PLLs, [[serdes|SerDes]], [[ucie|UCIe]], DDR/HBM PHYs.

### Maturity levels
PDKs are released as 0.1, 0.5 and 1.0 as silicon data accumulates; leading customers (Apple, NVIDIA, AMD, Qualcomm) design on pre-1.0 versions in parallel with process development ("risk production").

### Foundry-EDA coupling
Foundries certify EDA flows per node (reference flows from TSMC, Samsung, Intel Foundry); an EDA tool must be certified to be used for signoff. This is a barrier for new entrants and relevant for [[chinese-eda|Chinese EDA vendors]] and for foundry-EDA co-development ([[dtco|DTCO]]).

### Confidentiality
PDKs are under NDA; exports are controlled for advanced nodes as technical data. Open PDKs exist for education/research (SkyWater 130 nm, GlobalFoundries 180 nm, IHP SG13G2; ASAP7 as a predictive academic 7 nm kit).

### Who builds what
The foundry writes the rule decks and device models; EDA vendors write the tools; third parties (Arm, Synopsys, Cadence, Alphawave, Rambus, Silicon Creations) supply IP built on the PDK. Co-development is continuous: a new node's EDA flows are qualified through reference designs and test chips. For multi-die integration, foundries also publish 3D design kits covering interposer rules, TSV/hybrid-bond pad specs, thermal and stress models.`,
deep:`### Compact models
BSIM-CMG describes multi-gate MOSFETs with surface-potential-based core equations and parameters for quantum confinement, series resistance and parasitic capacitance. Nanosheet (GAA) variants add geometry parameters for stacked sheets and inner spacers. Models are calibrated to wafer-measured I-V and C-V ([[idvg|I-V curves]]) across geometries; fit error targets are around 1 to 3 percent in drive current.

### Variation models
Global corners (SS, FF) come from lot-to-lot distributions; local mismatch uses Pelgrom scaling $\\sigma_{\\Delta V_t} = A_{V_t}/\\sqrt{W L}$ with $A_{V_t} \\approx 1$ to 2 mV$\\cdot\\mu$m in modern nodes. Libraries are characterized at tens of corners and produce multi-GB database sets per node. LVF (Liberty Variation Format) stores per-arc sigma for [[ocv-pocv|POCV]].

### Design enablement quality
Mismatch between PDK abstractions and silicon shows up as timing/power miscorrelation, so foundries compare ring-oscillator and critical-path replicas (monitors) to library predictions and adjust. Foundry yield learning feeds back rule changes (e.g. via redundancy requirements).

### Frontier
- Early (pre-silicon) PDK 'pathfinding' with TCAD-derived models for new device types (CFET, backside power) to run [[dtco|DTCO]] before fab data.
- Chiplet/3D PDKs (3Dblox, TSMC 3DFabric kits) that describe interposers, bond pads and thermal models.
- Open problem: extending open PDKs to advanced nodes and making AI tools safe to use on confidential PDK data (local models, partitioned training).

### TCAD to compact model pipeline
Process simulation (Sentaurus, Victory) and device TCAD predict I-V and C-V characteristics for a proposed node before silicon; compact-model parameters are extracted by fitting to TCAD and then refit to silicon. Statistical corners are derived from the measured distributions of key electrical parameters (Idsat, Vtsat, Ioff) at wafer-level and lot-level. Model accuracy is often specified as RMS error below 1 to 3 percent for I-V across the bias/geometry range; poor fits at low $V_{dd}$ are a major risk for [[dvfs-dynamic-power|DVFS]] design.

### Version risk
Because customers start designs on early PDK versions (0.5 to 0.9), late changes to rules or models ripple into redesign; foundries issue notices (and sometimes 'ECO-style' library updates). The trade-off between early access and stability is a recurring negotiation at the leading edge.`},
policy:{
who:`Foundry-provided: TSMC, Samsung Foundry, Intel Foundry, GlobalFoundries, SMIC, UMC each publish PDKs to qualified customers under NDA. Leading-edge PDK access is effectively limited to customers with approved NDAs.`,
choke:`The PDK links process IP to design; it embeds foundry IP and requires certified EDA flows. Without access to a leading-edge PDK and certified tools a designer cannot use the node.`,
china:`SMIC and Hua Hong offer PDKs for mature and 14/7 nm-class processes to domestic and some foreign customers; domestic EDA vendors work with SMIC/Hua Hong to qualify flows (est.).`,
controls:`Technical data for advanced-node production may fall under EAR controls (e.g. ECCN 3E001/3E002-type technology) and foundry due-diligence requirements apply to sub-16/14 nm designs; confirm current rules with counsel.`}
});

N({id:'std-cell-architecture', parent:'dtco', ord:1, title:'Standard cells: tracks, CPP and metal pitch', short:'A cell’s footprint is set by its height (metal tracks times pitch) and width (multiples of contacted poly pitch).', tags:'standard cell track height CPP contacted poly pitch metal pitch MP 6T cell height scaling boosters',
levels:{
simple:`Standard cells are the Lego bricks of digital chips: small pre-designed blocks such as inverters, NAND gates and flip-flops that the design software snaps into rows. All bricks in a row share the same height, and their width depends on how many transistor "fingers" they need. Shrinking the bricks, by moving wires closer, using fewer wire tracks per row, or tucking the power rails underneath, is how each new chip generation fits more logic per square millimetre. The result is that logic density depends on a few simple numbers.`,
grad:`### Geometry
- **Cell height** $= N_{tracks} \\times MP$ where $MP$ is the minimum (M2) metal pitch and $N_{tracks}$ the number of horizontal routing tracks per row (e.g. 9T, 7.5T, 6T, 5T).
- **Cell width** $=$ multiple of **CPP** (contacted poly/gate pitch), the pitch of gate plus contact (gate length + spacer + contact).
- **Logic density** scales as $1/(CPP \\times \\text{cell height})$ = $1/(CPP \\times N_{tracks} \\times MP)$.

### Typical values (approximate; vary by foundry)
TSMC N5: CPP 51 nm, M2 pitch 28 nm; N3E: CPP ~45 nm, M2 pitch ~23 nm; Intel 18A: CPP ~50 nm and M2 pitch ~32 nm in the high-density cell (marketing node names do not map to dimensions). Cell heights of ~150 to 240 nm at leading edge.

### Why tracks shrank
Early scaling shrank CPP and MP ("dimensional scaling"). From FinFET era onward, track count fell (9T to 7.5T to 6T) using **design-technology co-optimization** ([[dtco|DTCO]]) boosters rather than pitch alone:
- **Single diffusion break** (SDB) instead of double.
- **Contact over active gate** (COAG).
- **Fin depopulation** and fewer fins per device; nanosheet width tuning in [[gaaflow|GAA]].
- **Buried power rails** and [[bspdn|backside power]], which frees M1 tracks used for rails.
- **FlexCell/flex height** mixing cells of different drive in same row.

### Trade-offs
Fewer tracks means less drive current per cell and harder [[routing|pin access]], limiting speed (high-performance libraries stay taller). Multi-height libraries mix HD, HP, ULP cells; Vt flavors per cell.

### Design-level effect
Cell choice sets area, speed and power for [[tech-mapping|synthesis]] and [[placement|placement]]. TSMC cited roughly 1.6x logic density for N5 to N3E but only about 1.15x for N2 over N3E, well below the historic 2x per node.

### Library composition
A modern library has 1,000 to 3,000+ cells across several drive strengths, three to six threshold-voltage flavors, and one or more track heights; multi-bit flops, scan flops, clock gates, level shifters, isolation cells, retention flops, decaps, fillers, tap cells, and spare/ECO cells. Characterization at all PVT corners (hundreds of liberty files) is a large compute task. Foundry-provided libraries are complemented by third-party libraries (Arm physical IP, Synopsys, Cadence) tuned for power or density.`,
deep:`### Density scaling model
Area of a NAND2 (2 CPP wide) is $A \\approx 2\\,CPP \\times (N_{tracks}\\,MP)$. At N5: $2 \\times 51 \\times 6 \\times 28 \\approx 17{,}136$ nm$^2$ $\\approx 0.017$ $\\mu$m$^2$ for a 6T cell approximation, giving ~58 M gates per mm$^2$ raw; practical reported logic density in MTr/mm$^2$ uses a 60/40 weighted mix of NAND2 and flop cells (the TSMC-style metric, ~170 MTr/mm$^2$ at N5 per analyst/TechInsights-type estimates) lower than the raw NAND2-only figure because of utilization and cell-mix effects. (Numbers est.)

### Drive current vs footprint
Drive current of a FinFET cell is $I \\propto N_{fin}(2 H_{fin} + W_{fin})\\,J_{on}$; reduced tracks reduce available fins ($N_{fin} = 2$ to 3 at 6T versus 4 at 9T), so frequency falls per cell unless mitigated, e.g. by raising $J_{on}$ with strain or by the nanosheet's flexible width: $I \\propto N_{sheet}(2 H_{sheet} + W_{sheet})\\,J_{on}$ with tunable $W_{sheet}$ per cell.

### Metal pitch limits
Pitch of Cu lines under ~20 nm explodes resistivity and RC ([[rc|RC]]); the MP floor and EUV single-patterning capability (~28 to 30 nm single exposure for Low-NA, see [[highna|High-NA]] for ~20 nm) bound track pitch, which is why cell height can't shrink by MP alone.

### Frontier
- **CFET** (complementary FET, stacked n over p) halves footprint (cell height scaling to ~4T equivalent) and is on roadmaps (imec, Intel, TSMC research) for sub-1 nm-class nodes in the 2030s.
- Backside power with 'zero-M0' cells and direct backside contacts.
- Open problems: pin-access in sub-5T cells, parasitic capacitance of stacked devices and thermal/variation.

### Why the gate pitch is where it is
CPP $=L_g+2L_{sp}+W_c$ (gate length, two spacers, contact width) plus overlay margins; gate lengths of ~12 to 16 nm and spacer thickness of ~5 nm give CPP of 40 to 50 nm. Cutting any term damages electrostatics ($L_g$), parasitic capacitance (spacer) or contact resistance ($W_c$), so CPP scaling has slowed (from 54 nm at 10 nm class to roughly 45 nm at 3 nm class), and density gains now come from track-height reduction and from process changes ([[gaaflow|GAA]], backside power) instead of pitch.

### Cell-level power-delay tradeoff
Drive current per footprint area in GAA is set by sheet count $N_s$ and sheet dimensions, $I_{on}\\propto N_s(2H+W)$; a 3-sheet device with $W=25$ nm and $H=5$ nm yields effective width per footprint above fin-based cells at equal area, but extra capacitance from inner spacers and source/drain epi increases delay at low drive.`}
});

N({id:'sram-bitcell', parent:'dtco', ord:2, title:'SRAM bitcells and memory compilers', short:'The six-transistor SRAM cell is the densest on-chip memory, but it has stopped scaling as fast as logic.', tags:'SRAM 6T bitcell compiler cache static noise margin Vmin 0.021 N2 38 Mb/mm2 read assist',
levels:{
simple:`On-chip memory (caches, buffers) is built from SRAM cells: six transistors wired as two inverters that hold each other's value, plus two access switches. It is fast and needs no refresh, but it takes much more area than DRAM. Chip designers don't draw each memory by hand: a "memory compiler" generates arrays of any size from a single, pre-qualified cell design. SRAM no longer shrinks as fast as logic, so on modern chips memory takes a growing share of the area and cost. Each bit is stored by a tiny pair of inverters that hold each other in place.`,
grad:`### The 6T cell
Cross-coupled inverters (2 PMOS pull-ups, 2 NMOS pull-downs) store a bit; two NMOS pass gates connect to complementary bitlines under wordline control. Read: precharged bitlines; the stored 0 side discharges its bitline slightly, which a sense amp detects. Write: drive the bitlines to overpower the cell.

### Design stability
Read stability requires strong pull-downs relative to pass gates (cell ratio); writability requires pass-gate stronger than pull-up (pull-up ratio). Conflicts get worse at low $V_{dd}$ and with variation: the cell must meet static noise margin (SNM) and write margin at $V_{min}$. Assist circuits (negative bitline, wordline underdrive/boost, collapsed supply) widen margins; 8T cells with a separate read port help at the cost of area.

### Density trend
TSMC reported 6T high-density bitcell area of ~0.021 $\\mu$m$^2$ at N3E (~31.8 Mb/mm$^2$ including periphery per TSMC/ISSCC-reported figures; N3B was 0.0199 $\\mu$m$^2$) and ~0.0175 $\\mu$m$^2$ (~38 Mb/mm$^2$) at N2 using nanosheets (ISSCC 2025). The 5 nm to 3 nm step shrank SRAM by only about 5 percent versus ~1.7x for logic, a key reason for chiplet cache dies and stacked cache ([[cache-hierarchy|cache hierarchy]]).

### Memory compilers
Generate banks, decoders, sense amps, IO and redundancy/BIST ([[bist-mbist|MBIST]]) from a bitcell and periphery kit: vendors Synopsys, Arm (physical IP), Cadence/Siemens (via foundry) and foundry-provided. Options: high-density, high-speed, low-leakage, dual-port, register-file variants. Output: timing (Liberty), LEF/GDS, Verilog models.

### Impact
SRAM macros are the largest blocks in [[floorplanning|floorplans]] and set the minimum voltage ([[dvfs-dynamic-power|DVFS floor]]).

### Variants
High-density (HD) cells use minimum devices; high-current (HC) cells use larger pull-downs for speed; low-voltage cells add assists; dual-port and 2-read-1-write register files use 8T/10T cells at larger area. Foundries offer HD, HC and ultra-high-density variants; cell area differences are 20 to 40 percent. SRAM macros include periphery (decoder, sense amps, write drivers, timing control) that contributes 30 to 50 percent of macro area, so macro density is lower than the bitcell-only number.`,
deep:`### Stability metrics
SNM is the largest square that fits in the butterfly curves of the two inverters' voltage transfer characteristics; with local $V_t$ mismatch $\\sigma_{V_t} = A_{V_t}/\\sqrt{WL}$ and cell devices near minimum size, $\\text{SNM} \\approx \\text{SNM}_0 - k\\,\\sigma_{V_t}$ with $k \\approx 6$ for $10^{9}$-bit arrays (6-sigma yield target). Because $\\sigma_{V_t} \\propto 1/\\sqrt{WL}$ and bitcells are minimum-size, variation sets $V_{min}$; this is why SRAM scaling stalls, and why larger devices or assists are required.

### Bitline dynamics
Read access time $\\approx C_{BL}\\,\\Delta V_{sense}/I_{read}$; with $C_{BL}$ proportional to cells per bitline (wire plus junction), and $I_{read}$ the series current of access and pull-down, which is only about 20 to 40 $\\mu$A per cell. Splitting arrays into short bitlines (16 to 128 cells) trades periphery area for speed.

### Alternatives
- 3D-stacked SRAM (bonded cache die, [[hybrid|hybrid bonding]]).
- Gain-cell eDRAM and MRAM-based caches (research/limited).
- Nanosheet and CFET SRAM exploring fewer fins/larger effective width; backside bitline routing.

### Frontier
- Large on-chip SRAM scaling in AI accelerators (hundreds of MB, e.g. Groq, Cerebras 44 GB across a wafer), where SRAM area is the economic limit.
- Open problem: low-$V_{min}$, high-density SRAM at GAA/CFET nodes with 6-sigma yield without area-hungry assists; alternatives like compute-in-SRAM for AI.

### Why SRAM density scaling stalled
Bitcell area $A\\approx 6$ to 8 CPP$\\times$ fin-pitch units; the fin or sheet pitch and CPP set the footprint, but the pull-down/pass-gate/pull-up strength ratios must be preserved with quantized fin counts (1-1-1 fin cells in HD), limiting design freedom, and $V_t$ variation ($\\propto 1/\\sqrt{WL}$) grows as devices shrink, forcing assists whose periphery area offsets array gains. Together with metal-pitch limits for the bitline and wordline routing in M1/M2 ([[rc|RC]]), array scaling per node fell to under 10 percent at N3E and N3B vs N5.

### Alternatives under study
CFET SRAM (stacking N over P to reduce footprint ~30 to 40 percent in simulations), backside wordlines/bitlines, MRAM or eDRAM last-level caches, and SRAM-on-separate-die in older nodes through 3D bonding to reclaim leading-edge area for logic ([[hybrid|hybrid bonding]]).`}
});

N({id:'analog-mixed-signal', parent:'dtco', ord:3, title:'Analog and mixed-signal design', short:'PLLs, ADCs, regulators and I/O circuits don’t scale like logic and are drawn largely by hand.', tags:'analog mixed-signal PLL ADC DAC LDO bandgap layout matching Cadence Virtuoso custom',
levels:{
simple:`Digital circuits only care whether a signal is a 1 or a 0. Analog circuits care about exact voltages and timing, like the clock generator that makes a billion ticks a second, converters between real-world signals and numbers, and power regulators. They are sensitive to tiny mismatches between transistors and to noise from neighbors, so they are designed carefully, mostly by hand, by a small number of very experienced engineers. Even in a giant digital processor, these small analog blocks can decide whether the chip works.`,
grad:`### Typical blocks
PLLs/DLLs (clock generation), ADCs/DACs, [[serdes|SerDes]] and DDR/HBM PHYs, voltage regulators (LDO, switched-capacitor, IVR), bandgap references, temperature sensors, oscillators, RF front-ends.

### Design flow
Schematic capture and SPICE simulation (Cadence Virtuoso/Spectre dominates custom design; Synopsys Custom Compiler/HSPICE/PrimeSim; Siemens Analog FastSPICE; Empyrean Aether in China, see [[chinese-eda|Chinese EDA]]), manual or semi-automated layout with matching techniques (common centroid, dummy devices, guard rings), extraction ([[parasitic-extraction|post-layout parasitics]]) and re-simulation across PVT and Monte Carlo.

### Why it scales poorly
- Lower $V_{dd}$ cuts headroom and signal swing; noise ($kT/C$) doesn't scale.
- Matching improves with device area (Pelgrom), but advanced-node minimum devices are small and quantized (fins, sheets).
- Layout-dependent effects (stress, well proximity, LDE) and wire parasitics dominate.
Hence analog/I/O blocks often remain on older nodes in [[chiplets-packaging|chiplets]]; AMD's I/O die on 6/7 nm and Intel tiles with mature-node base dies are examples.

### Mixed-signal verification
Co-simulation of analog and digital models (real-number modelling, AMS/UVM-AMS), but silicon respins from analog issues remain frequent.

### Productivity
Analog automation is partial: tools synthesize layouts (Cadence Virtuoso ADE/ML-assisted placers, ALIGN research) and ML helps sizing, but analog design remains labor-intensive and a talent bottleneck.

### Typical team structure
A flagship SoC may have 10 to 30 analog/mixed-signal blocks designed by a small group (tens of engineers) in parallel with hundreds of digital engineers; analog IP often defines the critical path for schedule because layout, extraction and re-simulation loops are lengthy and each node requires re-design rather than porting. This is why IP vendors (Synopsys, Cadence, Alphawave, Silicon Creations) exist and why they keep high margins.`,
deep:`### Noise limits
Sampling noise $\\overline{v_n^2} = kT/C$; for $C = 1$ pF at 300 K, $v_n \\approx 64$ $\\mu$V rms. A $b$-bit ADC with full scale $V_{FS}$ has quantization noise $\\Delta^2/12$ with $\\Delta = V_{FS}/2^b$; thermal noise matches quantization at $C \\approx 12\\,kT\\,2^{2b}/V_{FS}^2$, so each additional bit needs 4x capacitance, hence ~4x power in the thermal-noise-limited regime. The ADC figure of merit (Walden) $FOM = P/(2^{ENOB} f_s)$ has improved to ~1 to 10 fJ/conversion-step in the best published designs.

### PLL jitter
Output phase noise integrates VCO and reference contributions; for a ring VCO $\\sigma_{\\Delta t} \\propto \\sqrt{kT/(P)}$, so jitter-power trade-offs force LC-VCO or digital PLL for low jitter. Clock jitter of ~100 fs RMS is needed for 112G+ links; supply-noise rejection and PSRR matter as in [[ir-drop-signoff|power integrity]].

### Digital-assisted analog
At advanced nodes, calibration and DSP correct analog nonidealities (digital PLLs, time-interleaved ADCs with background calibration, digital LDOs), converting analog problems into digital ones that scale.

### Frontier
- Reinforcement-learning/BO-based transistor sizing; LLM-generated netlists benchmarked on small circuits (limited reliability).
- Analog in-memory computing with ADC overhead as the limiting factor.
- Open problem: end-to-end automated analog layout achieving performance equal to expert layouts with parasitic-aware optimization.

### Matching and layout
Pelgrom's law: $\\sigma(\\Delta V_t)=A_{V_t}/\\sqrt{WL}$ and $\\sigma(\\Delta\\beta/\\beta)=A_\\beta/\\sqrt{WL}$ set the area needed for a target accuracy: an 8-bit-accurate current mirror (0.2 percent) with $A_\\beta=1\\%\\cdot\\mu$m needs $WL\\approx 25$ $\\mu$m$^2$. Common-centroid placement cancels linear gradients; dummies equalize etch and stress loading. At FinFET/GAA nodes, quantization of width and strong layout-dependent effects make analog layout more constrained, and voltage headroom with 0.75 V supply requires cascode-less topologies or higher-voltage I/O devices.

### Power-supply rejection and isolation
Digital switching injects noise into shared substrate and supplies; guard rings, deep n-well isolation and separate supply domains limit coupling. Noise coupling from a 1 A/ns digital current step through 100 pH of package inductance is 100 mV, huge compared with sub-mV analog signals, motivating on-die LDOs and careful floorplanning ([[floorplanning|floorplan]]).`}
});

N({id:'serdes', parent:'analog-mixed-signal', ord:0, title:'SerDes and high-speed I/O', short:'Serial links at 112 to 224 Gb/s per lane use PAM4, equalization and DSP to push data through lossy channels.', tags:'SerDes PAM4 112G 224G equalization CDR DSP NRZ SERDES chip-to-chip Ethernet PCIe',
levels:{
simple:`To move data between chips or across a board, it's cheaper to send bits one after another down a pair of wires very fast than to run hundreds of parallel wires. A SerDes (serializer/deserializer) squeezes many parallel bits into one fast stream and rebuilds them at the other end. At today's speeds the wire smears the signal badly, like shouting across a noisy room, so the receiver uses sophisticated digital signal processing to clean it up. These circuits are among the hardest and most valuable pieces of chip IP. Faster serial links are how GPUs talk to each other and to memory.`,
grad:`### Why serial
Skew between parallel wires limits speed; a single differential pair with an embedded clock (CDR) avoids it. Pin and shoreline efficiency: bandwidth per mm of die edge is key for AI chips.

### Signaling
- **NRZ:** 1 bit per symbol (up to ~56G).
- **PAM4:** 4 levels, 2 bits per symbol, halving the baud rate (112G per lane uses ~56 GBd PAM4), at the cost of ~9.5 dB lower signal-to-noise per eye.
- 224G per lane (PAM4 at 112 GBd) is being deployed in 2025 to 2026 for Ethernet/IB and scale-up links; PCIe 6 uses PAM4 at 64 GT/s, PCIe 7 targets 128 GT/s.

### Receiver chain
CTLE and VGA, ADC-based DSP receivers (7 to 8 bit, time-interleaved, GS/s), FFE/DFE equalization, CDR/PLL, and forward error correction (e.g. RS(544,514) for 100G/lane Ethernet) to turn a raw BER of $10^{-4}$ to $10^{-6}$ into $<10^{-12}$ after FEC.

### Energy and reach
Long-reach 112G links consume ~3 to 6 pJ/bit; short reach (XSR, [[ucie|UCIe]]-class) much less. For rack-scale AI, copper reach at 224G shrinks to ~1 m or less, driving co-packaged optics ([[scaleup|scale-up]], [[network|network]]).

### Business
SerDes IP vendors: Synopsys, Cadence, Alphawave Semi (acquired by Qualcomm; closed Dec 2025), Marvell, Broadcom (in-house), and in-house at NVIDIA.

### Standards landscape
Ethernet (IEEE 802.3ck 100G/lane, 802.3df/dj 200G/lane), PCI Express (Gen5 32 GT/s, Gen6 64 GT/s PAM4, Gen7 128 GT/s), InfiniBand NDR/XDR, NVLink (proprietary, 100G+/lane PAM4), UALink and Ultra Ethernet (open scale-up and scale-out initiatives announced 2024 to 2025), CXL over PCIe PHY. HBM uses wide parallel interfaces rather than SerDes.`,
deep:`### Channel loss and capacity
Insertion loss of PCB/cable channels rises with frequency roughly as $\\alpha\\sqrt{f} + \\beta f$ (skin effect and dielectric loss). For a 112G PAM4 link the Nyquist frequency is ~28 GHz and total channel loss budgets reach 28 to 35 dB at Nyquist for long reach. The Shannon limit $C = B\\log_2(1+\\text{SNR})$ shows trade: signal-to-noise falls with loss, so for fixed bandwidth, more levels (higher $M$) need higher SNR: PAM-$M$ requires $\\text{SNR} \\approx (M^2-1)\\,\\ldots$ with per-eye penalty $20\\log_{10}(M-1)$ dB: for $M=4$, 9.5 dB.

### Equalization
Linear FFE inverts channel with noise amplification; DFE cancels post-cursor ISI without amplifying noise but suffers error propagation and limited speed (loop-unrolled). ADC-based DSP receivers allow MLSE/sequence detection with more complexity and power but extend reach.

### Jitter and BER
Total jitter budget at 56 GBd is $\\sim$ 1 ps rms; BER $= Q$-function of eye opening to noise: $\\text{BER} \\approx \\tfrac{3}{8}\\,\\mathrm{erfc}\\!\\left(\\tfrac{\\text{eye height}/2}{\\sqrt{2}\\sigma}\\right)$ for PAM4.

### Frontier
- 448G/lane development (IEEE 802.3dj targets 200G to 1.6T Ethernet; 448G electrical research reported), probabilistic shaping and optical I/O chiplets.
- Linear-drive optics and CPO eliminating DSP on the pluggable module.
- Open problem: energy per bit below ~2 pJ at >200G per lane over channels with 30+ dB loss.

### DSP-based receiver cost
A 112G PAM4 ADC-DSP receiver contains an 8-bit time-interleaved ADC sampling at 56 to 112 GS/s, a 16 to 32-tap FFE and DFE implemented in digital logic at 7 nm-class nodes, and clock recovery loops; power is dominated by the ADC and the DSP (each roughly a third), with total on the order of 200 to 400 mW per lane at long reach. Lane count per chip (e.g., 512 lanes for a 51.2T switch) means SerDes can take 40 to 50 percent of switch ASIC power, which drives co-packaged optics and short-reach electrical designs.

### BER and FEC
Raw pre-FEC BER near $2\\times10^{-4}$ is tolerated with RS-FEC adding about 100 to 200 ns latency at 100G/lane Ethernet; lightweight FEC or no FEC is used inside scale-up domains where latency matters, which requires cleaner channels (lower loss, e.g. copper cables under 2 m, or optics).`},
policy:{
who:`High-speed SerDes IP and silicon are concentrated in Broadcom, Marvell, NVIDIA/Mellanox, Synopsys, Cadence and Alphawave Semi (acquired by Qualcomm; the deal closed Dec 18, 2025).`,
choke:`Leading-edge SerDes needs foundry-qualified analog IP at the newest node plus years of silicon learning; this IP is often the gating item for AI chip tape-outs.`,
china:`Domestic vendors and in-house teams (Huawei HiSilicon, Alibaba T-Head, Innosilicon, others) provide 56G/112G-class IP; 224G-class is reported in development (est.).`,
controls:`Not separately controlled as IP, but high-performance interconnect chips and optical transceivers fall into evolving export and import-ban debates (see [[eda-export-controls|EDA and tool controls]]).`}
});
N({id:'eda-market', parent:'design', ord:10, title:'The EDA industry', short:'Three firms (Synopsys, Cadence, Siemens EDA) supply nearly all advanced-node chip design software; ~USD 18B market with IP.', tags:'EDA market Synopsys Cadence Siemens EDA Ansys Keysight oligopoly license revenue',
levels:{
simple:`Chips with billions of transistors can't be drawn by hand; engineers rely on software called EDA, electronic design automation. Three companies sell almost all of the programs used for the most advanced chips: Synopsys, Cadence, and Siemens EDA. Their tools are tied into the chip factories' own rule books and are used by almost every chip designer on Earth. That makes a small software industry, worth about the cost of one fab, a chokepoint for the whole semiconductor industry. That makes them a quiet choke point for the whole chip industry.`,
grad:`### Size and structure
- EDA plus semiconductor IP: roughly USD 18B in 2025 (analyst est.), with the big three above 85 percent of revenue; including Ansys simulation the addressable market is quoted at USD 28B to USD 31B.
- **Synopsys:** FY2025 revenue about USD 7.1B (reported), and it **completed its ~USD 35B acquisition of Ansys in July 2025**, adding simulation (multiphysics, power-integrity RedHawk) and widening into systems design; FY2026 guidance near USD 9.6B. Also big in IP (interface, processor IP).
- **Cadence:** about USD 5.3B in 2025 revenue (est./reported); strong in analog/custom (Virtuoso/Spectre), digital implementation (Innovus), emulation (Palladium), and system analysis.
- **Siemens EDA** (formerly Mentor): est. USD 2.2 to 2.5B; Calibre physical verification, Tessent DFT, Veloce emulation.
- Others: Keysight (RF/EM, ~USD 1.5B scale), Zuken (PCB), Empyrean and Primarius in China ([[chinese-eda|Chinese EDA]]).

### Where the moat is
Tool-level share at advanced nodes (analyst est.): synthesis (Synopsys DC) ~85 percent, signoff timing (PrimeTime) 90%+, physical verification (Calibre) 85%+, simulation split between VCS and Xcelium, emulation split among Palladium, ZeBu and Veloce. Moats: foundry certification ([[pdk-contents|PDK]]), decades of accumulated algorithms, designer training and flow lock-in, and the cost of re-verifying anything.

### Business model
Time-based licenses (3 to 5 year, term subscription) renewed annually and growing 10 to 15 percent; revenue tracks R&D budgets of chip companies. EDA is ~9 to 12 percent of semiconductor R&D spending (est.), ~12 to 15 percent including IP; see [[design-cost-economics|design cost]].

### Dynamics
AI-driven demand (AI chip design starts, [[chiplets-packaging|multi-die]] complexity), hyperscalers designing own silicon, and China decoupling ([[eda-export-controls|2025 controls episode]]). Mergers: Synopsys-Ansys; Siemens bought Altair (2025) and others.

### Cadence and Synopsys positioning
Synopsys leads in digital implementation and signoff (Fusion Compiler, PrimeTime), IP and, since Ansys, multiphysics. Cadence leads in custom/analog (Virtuoso), emulation (Palladium) and system analysis (Clarity, Celsius). Siemens EDA leads in physical verification (Calibre) and has strong DFT (Tessent), and benefits from Siemens's industrial software portfolio. Competitive reshuffles occur at the margins: Cadence's Cerebrus AI, and Cadence gains in place-and-route since 2015 (est. 10 to 15 points at some customers).`,
deep:`### Why an oligopoly is stable
Switching costs: chip projects cost $10^8$ to $10^9$, so any tool risk is priced as a multiple of its license saving. If a tool seat costs $c$ and affects a probability $\\Delta p$ of a respin costing $R$ (say USD 10 to 50M mask and schedule, much more in lost market window), customers rationally pay while $c < \\Delta p\\,R$ for incumbents: with $R = 100$ million dollars, even a 1 percent risk difference exceeds a USD 1M license premium. Signoff-grade tools additionally need foundry certification which is endogenous to who the foundry's own team uses.

### Cycle and consolidation
Large vendors acquire point tools (Synopsys: Magma, Ansys; Cadence: Cooper, Pointwise; Siemens: Mentor, Altair) and integrate into a platform; Chinese regulators extracted conditions in the Synopsys-Ansys approval (SAMR; reported commitments around continued supply and not bundling, est.). Antitrust interest in EDA exists but has not produced a blocked deal in the 2020s.

### Revenue sensitivity to geopolitics
Synopsys reported China revenue down roughly a fifth ex-Ansys in FY25 with China share falling from ~16 to ~12 percent of revenue (analyst-reported); a durable reduction would be a 3 to 5 point drag on growth, whereas AI-led demand elsewhere offset it.

### Frontier
Agentic AI "design assistants" bundled in suites ([[ai-assisted-eda|AI-assisted EDA]]), cloud EDA and pay-per-use licensing, and system-level multiphysics for [[chiplets-packaging|3D ICs]] where Ansys simulation and EDA converge. Open question: whether open-source flows (OpenROAD, Yosys, CIRCT) or AI-native entrants (ChipAgents and others) can erode incumbents at mature nodes.

### Customer power
The top customers (TSMC, Apple, NVIDIA, Samsung, Intel, AMD, Qualcomm, Broadcom, Google, Amazon, Microsoft, Meta) negotiate multi-year enterprise agreements; hyperscaler in-house silicon expands EDA seat demand. Foundries have strong influence over which EDA tools are certified and thus which flows customers use at a node. EDA revenue lags design starts by 1 to 2 years, making it less cyclical than semiconductors but sensitive to R&D budgets and geopolitical restrictions.

### Valuation logic
Recurring revenue (more than 90 percent of Synopsys and Cadence revenue is recurring or backlog-based), gross margins of 80+ percent and operating margins in the 30s to 40s, with R&D intensity of ~30 percent: a structure typical of software oligopolies, explaining their persistent premium valuations and the strategic desire to bundle simulation and IP.`,
},
policy:{
who:`Synopsys (including Ansys since July 2025), Cadence and Siemens EDA hold over 85 percent of the EDA+IP market (analyst est.), with near-monopoly shares in individual advanced-node signoff steps.`,
choke:`Foundry-certified signoff tools (STA, physical verification, extraction, power integrity) and full-flow digital implementation have no mature substitutes at 7 nm and below; all three leaders are US- or Germany-owned, with deep US R&D.`,
china:`Domestic EDA (Empyrean, Primarius, X-Epic, Semitronix and others) covers parts of the flow, mainly analog/custom, flat panel display and some digital signoff; the full digital flow at advanced nodes is not yet available domestically as of 2026 (est.).`,
controls:`BIS 2022 rule (ECCN 3D006, GAAFET EDA); May to July 2025 license requirement imposed and rescinded. See [[eda-export-controls|EDA export controls]].`}
});

N({id:'chinese-eda', parent:'eda-market', ord:0, title:'Chinese EDA: Empyrean, Primarius and others', short:'Domestic vendors have strong analog/custom and verification niches; the full advanced-node digital flow is still foreign.', tags:'Empyrean Huada Jiutian Primarius Gailun X-Epic Semitronix Chinese EDA domestic substitution',
levels:{
simple:`After US restrictions made access to chip-design software a risk, China pushed to build its own. A handful of companies now supply tools that cover parts of the job, especially for analog circuits and for checking and simulating designs, but no Chinese vendor yet offers the complete set of programs needed to design the most advanced digital chips. Closing that gap is a state priority, so the sector is heavily funded and consolidating through acquisitions. Progress is real but uneven.`,
grad:`### Main players
- **Empyrean Technology (Huada Jiutian, 华大九天):** the largest domestic vendor; spun out of China Electronics Corp (CEC); listed on Shenzhen ChiNext (2022). Strengths: analog/custom full flow (Aether schematic/layout, simulators), flat panel display design, and growing digital signoff (timing, power) and foundry-flow tools. Acquired Xpeedic (RF/package EDA; 2025, reported).
- **Primarius Technologies (Gailun, 概伦电子):** STAR Market; device modeling and SPICE/FastSPICE simulation (memory and analog), DFM and yield tools; announced consolidation with Honghe Technology (digital/verification; reported 2025).
- **X-Epic (Xinhuazhang, 芯华章):** digital verification (simulation, emulation, formal).
- **Semitronix, Empyrean peers, Cadence-ex teams:** yield/test-structure and DFM tools; many start-ups.
- **Huawei** internal EDA tools developed in-house (reported 2023 to 2025, with partnerships) for 14 nm and above.

### Capability map (est., as of 2026)
Analog/custom: close to production-ready for mature nodes. Digital implementation (synthesis, P&R, signoff STA): partial coverage with 28 nm and larger maturity, but not certified for the most advanced nodes. Verification: simulators OK, emulation/FPGA prototyping developing. Domestic EDA market share often cited in the low-teens percent range (est.).

### Barrier
Not code but ecosystem: foundry-certified signoff, 30 years of correlation with silicon data and customers' flow lock-in ([[eda-market|EDA industry]], [[pdk-contents|PDK]]). SMIC/Hua Hong collaboration provides the needed silicon data at mature nodes, but leading-edge data is scarce.

### Policy support
National programs (Big Fund, procurement preferences in state-owned enterprises, localization targets) accelerated adoption after 2022 and again after the 2025 license episode ([[eda-export-controls|controls]]).

### Funding and talent
State-backed funds (Big Fund II/III), local governments, and STAR-market capital raises support the sector; EDA R&D spending of leading Chinese vendors is on the order of hundreds of millions of RMB per year each (est.) versus billions of dollars at the leaders. Talent is scarce because senior EDA developers are concentrated at US/European incumbents; recruitment from former employees of foreign vendors and university programs (Peking, Tsinghua, Fudan, Southeast University) is ongoing.`,
deep:`### Competitive economics
A new entrant faces a data and calibration problem: a signoff engine's value is its correlation with foundry golden results across process corners and design styles. If correlation error is $\\epsilon$ relative to golden, customers must carry extra margin $\\approx \\epsilon$ in timing, costing roughly $\\epsilon$ of frequency or equivalent power; a 3 percent miscorrelation on a flagship part is worth more than the license cost. Hence entrants win first where tolerance is large (mature nodes, analog with ample margin, display) and where substitution is mandated.

### Technical gaps
Full-chip place-and-route at $>10^7$ cells with multi-corner timing closure ([[placement|placement]], [[routing|routing]], [[clock-tree-synthesis|CTS]]), advanced-node DRC rule support (multi-patterning, [[euv|EUV]] rules) and golden extraction ([[parasitic-extraction|extraction]]) are the hardest; Chinese vendors have demonstrated timing/power signoff and analog tools at 7 nm-class in limited deployments (claims by vendors, hard to verify independently).

### Strategic dynamics
Substitution rate depends on policy credibility: the May-July 2025 episode (see [[eda-export-controls|export controls]]) reinforced localization incentives even after the rescission. Estimates of domestic EDA share vary widely by definition (by revenue vs by tool-seat use).

### Frontier
AI-native design tools, bundled with domestic foundry PDKs, and open-source EDA push (OpenROAD-derived flows; Chinese 'ECOS' open-source chip design platform). Open question: whether domestic vendors can reach foundry-certified signoff at 7 nm-class for SMIC N+2 customers before the economics of mature-node-only design stall growth.

### Why analog came first
Analog and custom flows are relatively self-contained: schematic capture, SPICE simulation and layout editors rely on mature algorithms and fewer foundry-specific certifications than digital signoff, and designs tolerate ample margin. Empyrean's strength in display (FPD) design EDA also reflects a domestic market (BOE and others) willing to adopt. Digital implementation needs large-scale optimization engines, massively parallel signoff and years of tuning with foundry data; each of these is capital- and data-intensive.

### Indicators to watch (as of late 2026)
Foundry certifications at SMIC N+1/N+2 for domestic digital tools, adoption by Huawei/HiSilicon on new tape-outs, announcements of full-flow digital tools for 14 nm and below, M&A closings (Empyrean-Xpeedic, Primarius-Honghe), and progress of open-source-derived tools. Independent verification of vendor claims is limited.`,
},
policy:{
who:`Empyrean (largest), Primarius, X-Epic and a long tail; combined domestic share est. in the low-to-mid teens percent of China's EDA market, with Synopsys, Cadence and Siemens still holding the large majority.`,
choke:`Foundry-certified advanced-node signoff, and the accumulated correlation data behind it.`,
china:`Strongest in analog/custom, display and mature-node digital; weakest in advanced-node digital implementation and signoff.`,
controls:`US entity-list actions and BIS rules affect transactions with some Chinese chip firms; China itself uses procurement guidance and subsidy to favor domestic EDA. Entity List and licensing status changes over time; consult the current Federal Register and BIS notices.`}
});

N({id:'eda-export-controls', parent:'eda-market', ord:1, title:'EDA export controls: the 2025 episode', short:'In May 2025 the US required licenses for EDA sales to China, then rescinded the requirement in early July.', tags:'EDA export controls BIS license China May 2025 July 2025 rescinded ECCN 3D006 Synopsys Cadence Siemens rare earths',
levels:{
simple:`Chip-design software is a strategic tool: without it, a country can't design modern chips. In late May 2025 the US government told the big three EDA companies they needed a licence to sell to China, effectively cutting off a major customer. Barely six weeks later, in early July, it withdrew the requirement as part of a wider trade truce. The episode showed both how much leverage EDA provides and how quickly that leverage can be turned on and off, which in turn pushed China to speed up its own EDA programmes. It also showed that software can be a bargaining chip.`,
grad:`### Background
- **Aug 2022:** BIS interim final rule added ECCN **3D006** (software for GAAFET-structure ICs) and related technology controls, the first EDA-specific control, aimed at 3 nm-class GAA design. It was applied through license requirements for China and other destinations.
- Oct 2022 and later rules controlled advanced computing chips and chipmaking tools; EDA remained a lever not fully used.

### May to July 2025
- **~May 23, 2025:** BIS informed Synopsys, Cadence and Siemens EDA (via 'is informed' letters) that licenses were required for exports of EDA software, technology and some related items to China. The move came amid trade tension (rare-earth magnet export restrictions by China, chip-tool disputes) and was reported alongside similar actions on other goods.
- Companies reported suspension of some sales and support to Chinese customers; Siemens EDA publicly confirmed the notice. China-related revenue was disclosed as at risk.
- **July 2, 2025:** BIS withdrew the requirements by letter to the companies (Synopsys and Siemens confirmed; Cadence reportedly similar). The withdrawal followed US-China talks (London framework in June) that included China easing rare-earth export restrictions.
- Duration: fewer than six weeks.
- **July 17, 2025:** Synopsys closed its Ansys acquisition after China's SAMR approval with conditions; the timing was widely read as part of the broader bargain.

### Why it matters
EDA licenses are remote and software-delivered, so controls can bite quickly on design starts (new tape-outs) but not on chips already designed; effect on China's current production is slow, effect on its next generation designs is large. The episode also showed linkage between EDA controls and China's critical-mineral controls ([[chinese-eda|Chinese EDA]], [[eda-market|EDA industry]]).

### Status as of late 2026
The 2022 3D006 control remains in the EAR; the May 2025 licence requirement on EDA exports to China was withdrawn on July 2, 2025 and could be reimposed; consult current BIS notices.

### Related controls
Foundry-focused rules (2025 foundry due-diligence, Jan 2025) require approved designers or OSATs for sub-16/14 nm logic to prevent leakage of advanced designs to restricted parties; the advanced-computing chip rules restrict AI accelerators; the Entity List restricts named Chinese firms from receiving items including software and technology subject to the EAR. EDA licensing is therefore one lever in a layered framework, with enforcement leveraged through the dominance of the three US/German vendors.`,
deep:`### Leverage model
Let the Chinese design-start rate on process node $n$ be $S_n$ per year and the substitute probability of domestic tools be $q_n$. An EDA cutoff reduces advanced-node design starts by $S_n(1 - q_n)$ over the lag until domestic tools reach parity. Because $q_n$ is high for mature nodes and analog but near zero for leading-edge digital signoff, the cutoff's bite concentrates on designs at 7 nm-class and below, the designs of AI accelerators, which also depend on foundry access (see [[ai-asic-dataflow|AI accelerators]]). However, existing perpetual or term licenses, cloud/older versions and service channels create leakage and time buffers.

### Enforcement mechanics
EDA tools are 'software and technology' under EAR with the ECCN classification (3D001/3D006, 3E001 for technology); licenses are managed at the vendor level, and enforcement involves license-server controls, customer screening and support restrictions (without license server revocation, tools continue to function until term expiry). End-use controls (military, advanced-node fabs, Entity List parties) apply separately.

### Strategic interactions
China's countermoves ([[chinese-eda|domestic substitution]], investigations of US firms, rare-earth and gallium/germanium controls) turn EDA into a bargaining chip: US controls on software exchanged for Chinese relaxation of critical-mineral controls in mid-2025. Analysts disagree on whether this reveals the US's perception of EDA as a negotiable lever or the risk of "using up" an asset by threatening it.

### Frontier
- Questions on whether future controls will target cloud-hosted EDA, specific features (chiplet/3D flows, AI-driven design), or entities; debates on foundry-level design-service controls and on closing remote-design loopholes ([[pdk-contents|PDK]] access).
- Open problem: designing controls that degrade adversary leading-edge design capability without accelerating their substitution.

### Why EDA is both powerful and fragile as a lever
Power: design starts at advanced nodes need certified full-flow tools; the transition cost to unproven tools is large ([[eda-market|EDA market]]). Fragility: restrictions are visible and reversible within weeks (as in 2025), they reduce US vendor revenue (China was roughly 12 to 16 percent of Synopsys revenue pre-2025, reported), and they incentivize domestic substitution; counter-leverage by China (rare earths, gallium and germanium controls) can be brought to bear. Legal form matters: 'is-informed' letters create license requirements without a published rule, giving flexibility but less predictability.

### Questions analysts debate
Whether to restrict particular capabilities (chiplet/3D flows, AI-enabled optimization), cloud access and updates rather than blanket sales; whether controls on EDA should be tied to specific entities (Huawei, SMIC) or to node and application (advanced AI/military); how to treat third-country subsidiaries. These choices determine whether EDA controls slow the next generation of Chinese AI accelerators or merely signal intent.`,
},
policy:{
who:`Synopsys, Cadence and Siemens EDA (Germany) are the exporters; BIS (US Commerce Dept.) administers licenses.`,
choke:`Advanced-node signoff and full-flow digital tools, where no domestic Chinese alternative is certified. Mature-node and analog flows can be substituted in part.`,
china:`Reaction: accelerated localization (Empyrean, Primarius and others), state procurement preference; SAMR leverage over the Synopsys-Ansys deal.`,
controls:`ECCN 3D006 (Aug 2022, GAAFET EDA); May 2025 license requirement (letters ~May 23); rescinded July 2, 2025. Consult the current BIS Federal Register notices and the Entity List; the 2025 letters were informal 'is-informed' notices, not a codified rule.`}
});

N({id:'design-cost-economics', parent:'design', ord:11, title:'Design cost economics', short:'A leading-edge SoC costs hundreds of millions of dollars to design; masks, verification and software dominate.', tags:'design cost NRE mask set tape-out IBS verification cost respin 3nm 2nm economics',
levels:{
simple:`Building a chip that has never existed before is expensive before a single one is sold. Engineers' salaries, software licences, test chips, the factory's mask set and months of verification all add up. For a cutting-edge chip the total runs to hundreds of millions of dollars, which is why only companies that will sell millions of chips (or have a captive buyer like a cloud) can afford the newest processes. If the chip has a bug the factory must make new masks, which can cost millions more and months of delay. Only products with huge volumes or huge prices can justify it.`,
grad:`### Cost components
- **Engineering labor:** teams of hundreds to thousands, 2 to 3 years for flagship SoCs.
- **EDA tools and IP licenses:** ~10 to 15 percent of R&D (est.).
- **Verification and validation:** more than half of effort ([[uvm-verification|UVM]], [[emulation-prototyping|emulation]], [[formal-verification|formal]]).
- **Software** (drivers, compilers, firmware): ~40+ percent of total at 7 nm and below in IBS-style breakdowns.
- **Masks:** a leading-edge set (EUV) costs tens of millions of dollars (~USD 10M to USD 30M+ est.; see [[masks|masks]]).
- **Prototyping:** MPW/shuttle runs, test chips, packaging, qualification.

### Industry estimates (IBS-type)
Full SoC design cost rises sharply with node: roughly USD 50M for 28 nm, ~USD 300M for 7 nm, ~USD 540M for 5 nm and around USD 0.6B to 1.5B for 3 nm, depending on complexity (IBS-style est.; typically cited, hard to verify and sensitive to what is included). 2 nm figures near or above USD 700M are also quoted.

### Why costs grow
More transistors per chip, multi-patterning/EUV rules ([[drc-lvs|rule counts]]), more corners ([[pvt-corners|MCMM]]), [[chiplets-packaging|multi-die]] system design, security and power features, and software scale.

### Break-even
Required volume to amortize NRE: $N \\ge \\text{NRE}/(p - c)$ where $p$ is price and $c$ unit cost. A USD 500M design with USD 100 margin per chip needs ~5 M units. This pushes small firms to older nodes, chiplets and reuse, and consolidates leading-edge design among a few firms.

### Mitigations
IP reuse, chiplet reuse ([[ucie|UCIe]]), FPGA/structured ASIC, shuttle programs, [[ai-assisted-eda|AI-assisted flows]], and design-service firms (Alchip, GUC, Broadcom, Marvell).

### Where the money goes (illustrative)
For a 5 nm-class SoC (IBS-style breakdown, est.): architecture and IP qualification ~10 to 15 percent, verification ~20 to 25 percent, physical design ~15 percent, software ~30 to 40 percent, prototype/validation ~10 to 15 percent, with IP licensing and EDA included in each category. Large AI accelerators add packaging and HBM integration NRE, and need thousands of engineer-years in total.`,
deep:`### Cost model
Total cost $C_{tot} = C_{NRE} + N\\,c_{unit}$ with $c_{unit} = c_{wafer}/(n_{die} Y)$, where $n_{die} \\approx \\pi (D/2)^2/A - \\pi D/\\sqrt{2A}$ for wafer diameter $D$ and die area $A$ and $Y$ the yield ([[ymodel|yield models]]). Wafer prices (est.): N5 about USD 16k, N3 about USD 18 to 20k, N2 about USD 30k (reported estimates). A 600 mm$^2$ die at 60 percent yield on a 300 mm wafer gives ~45 good dice, so ~USD 400 to 700 per die at N3-class before packaging; HBM and advanced packaging add several times more for AI accelerators.

### Verification cost scaling
Verification effort grows superlinearly with design size: state space grows as $2^n$, and test and coverage space scales faster than gates, so empirical effort grows roughly as gates$^{1.2}$ to gates$^{1.5}$ unless reuse is high. Respin probability for first-time-right SoCs historically about 30 to 50 percent (industry surveys by Wilson Research Group report that a majority of projects need at least one respin for functional or analog reasons, with substantial variation by year).

### Option value and chiplets
Splitting a monolithic design into dies of different nodes lets the 'long pole' reuse mature dies: reuse fraction $r$ reduces NRE by $r\\,C_{reused}$, and mixed-node design reduces wafer cost; offset by packaging NRE and interface IP.

### Frontier
- AI agents compressing design schedules and headcount: vendors report productivity multiples (hard to verify); the main risk is verification confidence.
- Cloud-based tape-out, open-source PDK and MPW programs for educational and startup use.
- Open problem: bending the cost curve at 2 nm and below where mask, EDA and verification costs outpace density benefits; a main driver for [[dtco|DTCO]] and chiplet strategies.

### Mask cost scaling
Mask sets at N5/N3 contain 70 to 90 layers, of which ~20 to 25 use EUV; a EUV mask blank-plus-write costs several times a DUV mask ([[euvmask|EUV masks]], [[maskwrite|mask writing]]). Respin cost depends on layer changes: a metal-only respin may touch 10 to 20 masks. Multi-project wafer (shuttle) services split mask costs across customers for prototypes (e.g. TSMC CyberShuttle, imec, Europractice), making low-volume leading-edge test chips feasible.

### Economics of reuse and chiplets
If a fraction $r$ of silicon area is reused from earlier designs and verified, effective NRE falls by about $r\\,(1-\\epsilon)$ with $\\epsilon$ the integration overhead. Chiplets let a firm change one die per product refresh. The break-even volume can fall by half or more for derivative products, a main reason AMD and Intel use tiles and why standards like [[ucie|UCIe]] attract investment.`}
});

N({id:'ai-assisted-eda', parent:'design', ord:12, title:'AI-assisted EDA', short:'Reinforcement learning, ML predictors and LLM agents are entering placement, optimization, verification and RTL coding.', tags:'AI EDA DSO.ai Cerebrus AlphaChip LLM agent reinforcement learning Synopsys.ai ChipAgents RTL generation',
levels:{
simple:`Chip design software has long used clever search algorithms. Now machine learning is being added: programs that try thousands of design variations and learn which work (like a game-playing AI), models that predict problems early, and chat-style assistants that write or debug the hardware code. Vendors claim big gains in speed and power and report hundreds of real chips designed with these tools. The human still has to check the result, because a wrong chip is extremely expensive. The tools suggest, search and check, but engineers still sign off.`,
grad:`### Categories
1. **Design-space optimization with RL/Bayesian search:** Synopsys **DSO.ai** (reported use in hundreds of production tape-outs per the vendor), Cadence **Cerebrus** (reinforcement learning across the digital flow), Siemens Solido and Aprisa AI. They tune flow parameters and constraints across thousands of runs, typically reporting 5 to 20 percent PPA gains or time savings (vendor claims).
2. **Predictive models:** congestion, timing, IR-drop and power predictors that let designers act before running slow tools; ML surrogate models in STA and extraction ([[sta-setup-hold|STA]], [[parasitic-extraction|extraction]]).
3. **Macro placement with RL:** Google's AlphaChip (Nature, 2021; used in TPU floorplans; 2024 follow-up). Independent reproductions contested the claimed advantage over simulated-annealing and analytical baselines; the debate is unresolved ([[floorplanning|floorplanning]]).
4. **LLM and agentic assistants:** Synopsys.ai Copilot and AgentEngineer, Cadence JedAI and agentic verification/ChipStack-style products, startups (ChipAgents, Bronco and others). Tasks: RTL generation, testbench and assertion writing, log triage, script generation, documentation.
5. **Verification:** coverage-closure ML (VSO.ai, Verisium) and LLM-generated [[formal-verification|assertions]].

### What works and what doesn't
Strong where outcomes are measurable and verification is automated (parameter tuning, test selection, scripts). Weak on first-principles RTL for complex, timing-aware blocks, where benchmark success on small modules (VerilogEval) overstates real capability.

### Data problem
Training data is proprietary (PDK and IP confidential), so commercial tools use on-premise or per-customer fine-tuning, and few open datasets exist.

### Reported results (vendor claims)
Synopsys describes DSO.ai results of up to 25 percent power reduction or double-digit frequency improvements in customer designs and reports 100+ publicly cited tape-outs; Cadence Cerebrus reports up to 10x productivity and 20 percent power gains on customer blocks; independent academic evaluation is limited because data is proprietary. Reported benefits are strongest on blocks where manual tuning iteration would otherwise be exhaustive.`,
deep:`### RL formulation
Placement or flow tuning as a Markov decision process: state $s_t$ (partial placement or flow state), action $a_t$ (macro location or parameter choice), reward $r$ (negative weighted sum of wirelength, congestion, timing slack and power, available only at episode end). Policy gradient maximizes $J(\\theta) = \\mathbb{E}_{\\pi_\\theta}[R]$. Rewards are expensive (hours to evaluate), so proxy models (fast placers, estimated wirelength) and pre-training on past designs are used; sample efficiency and generalization across netlists are the key technical issues, and a comparison with well-tuned classical methods needs equal compute.

### Verified generation
For LLM-based RTL, correctness is established by external checkers: functional pass@$k$ on test suites and formal equivalence against a spec. The coverage problem: with probability $p$ of a generated block being correct and $n$ independent blocks, system correctness $p^n$ collapses unless each block is verified (e.g. $p = 0.95$ and $n = 20$ gives 36 percent), so tool-in-the-loop verification, not raw model accuracy, determines usefulness. See [[hdl-systemverilog|HDLs]], [[uvm-verification|verification]].

### Economics
If AI tools reduce the engineering headcount or schedule by fraction $f$, the effect on [[design-cost-economics|NRE]] is up to $f \\times$ labor share (~50 to 60 percent), so a 20 percent productivity gain cuts total NRE by ~10 percent; larger effects would require compressing verification, which is bound by confidence not by compute.

### Frontier (2025 to 2026)
- Agentic flows that run synthesis, STA and ECO loops autonomously with human sign-off ([[eco-closure|ECO]] automation), and multi-agent verification.
- Foundation models trained on netlists/layout; GPU-accelerated EDA kernels (placement, STA, SPICE) sharing hardware with the AI chips they help design.
- Open problems: benchmarking honest comparisons, IP leakage risk, and trusting machine-designed circuits in safety-critical products.

### Learned cost models in the loop
Surrogate models predict post-route timing from placement features (graph neural networks over netlist graphs, with node features of fanout, slack estimates, location) with correlation $R^2$ of 0.8 to 0.95 on held-out blocks; these enable fast what-if exploration inside optimizers. Generalization across technology nodes and design styles is limited, and models trained on one customer's data cannot leave that customer's environment, so vendors rely on federated or per-customer fine-tuning.

### Safety and trust
Agentic flows operate with scripts calling licensed tools, creating risks of hallucinated commands or misconfigured constraints that silently loosen signoff. Mitigations: restricted tool permissions, mandatory deterministic checks (equivalence, DRC, LVS, STA) at each gate, and audit logs. Hardware IP confidentiality governs whether cloud-hosted LLMs may be used at all, so on-premise models predominate.`}
});
