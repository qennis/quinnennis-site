// Sand to Server: node-specific explainer chapters, set B (x_nodesB.js)
N({id:'nd-tglass', parent:'substrate', ord:50, title:'T-glass cloth: the fabric inside AI substrates', short:'A woven glass fabric with unusually low thermal expansion keeps big AI package substrates flat, and one Japanese mill makes nearly all of it.', tags:'T-glass glass cloth glass fiber Nittobo low CTE substrate warpage prepreg ABF BT NE-glass',
levels:{
simple:`Inside the circuit board that an AI chip is soldered to, there is a layer of woven glass cloth soaked in resin, much like fibreglass but far finer. The glass gives the board its stiffness and, more importantly, controls how much the board grows when it heats up.

That matters because a modern AI package is huge, with a silicon chip and memory stacks mounted on a board-like carrier. Silicon barely expands when heated; ordinary glass cloth and resin expand much more. When the package goes through the soldering oven, the mismatch bends it like a bimetal strip, and a bent package can break thousands of tiny solder joints.

"T-glass" is a special glass recipe that expands about half as much as ordinary glass, so the package stays flatter. It is hard to make, and one company in Japan, Nittobo, supplies roughly 90 percent of it (Tom's Hardware, 2026). Rivals have struggled with yield, so when AI demand jumped, T-glass became a shortage item. New capacity is being built but is not expected to arrive before mid-2027.`,
grad:`### Why the glass matters: CTE mismatch and warpage
A package substrate is a laminate: copper circuitry, resin, and woven glass reinforcement. The glass dominates the in-plane thermal expansion (CTE) of the core. Standard E-glass fabric has a CTE of roughly 5 to 6 ppm per kelvin; silicon is about 2.6. T-glass sits near 3 ppm/K. During reflow, the die and the substrate cool from solder-melt temperature at different rates of contraction, and any CTE difference produces a bending moment, exactly as in a bimetal strip. For a package with a large die and several HBM stacks, even small residual warpage opens bump joints (non-wet opens) or crushes them (bridging). Lower-CTE glass raises the stiffness-to-expansion ratio of the core and is the cheapest lever on warpage short of changing to glass or silicon cores.

### What T-glass is
It is an alumino-silicate glass richer in silica and alumina, and poorer in alkali and boron oxide, than E-glass. That gives a lower CTE, a higher modulus, and in some variants a lower dielectric constant. The same composition flexibility is why the fibre is hard to make:
- The melt is hotter and more viscous, so fibre draws through platinum-alloy bushings more slowly and breaks more often.
- Yarn for substrate cloth is extremely fine, so weaving defects (slubs, broken filaments) show up as laser-drilling and plating failures.
- Cloth must be heat-cleaned, treated with a silane coupling agent, and held to tight thickness tolerances.

### Why supply is concentrated
Nittobo (Fukushima) holds about 90% of T-glass supply by reported estimates, with TrendForce describing a near-monopoly. Competitors' yields are too low and capacity expansions arrive mid-2027. A glass-fibre line is a furnace that runs continuously for years; adding capacity means a new furnace, new bushings and a long qualification with each substrate and laminate customer, because a change of cloth changes warpage behaviour.

### Where it sits in the chain
T-glass cloth goes into prepreg and core laminates made by the laminate makers (see [[nd-ccl]]), which are then used to build substrates alongside ABF film ([[abf-film]]). It is a small cost item that gates a very expensive part.`,
deep:`### Material physics
E-glass is roughly 54% SiO2, 14% Al2O3, 22% CaO plus MgO and 7-10% B2O3. Low-CTE glasses move toward higher SiO2/Al2O3 and remove most alkali, which raises the softening point and strain point. The consequences are all in processing: fibre forming happens at a higher bushing temperature, viscosity at the draw point is higher, and the process window between a continuous filament and a break narrows. This is a case where the product spec (CTE near 3 ppm/K and a higher modulus than E-glass) and the process yield are fighting each other.

### Why a laminate needs it
In a coreless or thin-core substrate the CTE of the laminate in x-y is approximately the volume-weighted average of resin (tens of ppm/K, and much more above its glass transition) and glass, adjusted by the elastic moduli. Because resin is both more expansive and much softer, the effective CTE is set mostly by the glass fraction and the glass modulus. Dropping the glass CTE by 40% therefore lowers the composite CTE by a comparable fraction, which can be enough to keep a 70 to 100 mm package within the coplanarity budget during mass reflow and thermocompression attach. Warpage has two parts: static (room temperature, flatness) and dynamic (shape at peak reflow); the latter is why T-glass is valued even if room-temperature flatness is fine.

### Cloth parameters that matter
- Yarn count and weave style (thin styles for build-up and for thin cores) set thickness and resin pocket size.
- Low-profile finishing minimises resin-rich areas that cause micro-voids around laser vias.
- Dielectric properties matter for high-speed boards as well; low-Dk glass variants are related but separate products used in laminates for 224G channels.

### Supply dynamics
Output is reported to be tripling at Nittobo's Fukushima site, but not before mid-2027, because the constraint is furnace and bushing construction plus customer qualification, not demand visibility. Alternative suppliers (including Taiwanese and Chinese glass-fibre makers) are in qualification with yields reported as too low. Unlike a wafer commodity, the product is judged by lot-to-lot consistency across thousands of metres of cloth, so substitution cannot happen quickly; each substrate maker (Ibiden, Unimicron, Shinko and others) and each laminate maker must re-run reliability testing. The long-run technical alternative is to remove glass fibre from the core entirely (glass-core substrates, see [[glass-core]]), which is an industry R&D direction, not a supply fix for 2026-27.`}
});

N({id:'nd-ip', parent:'design', ord:50, title:'Processor IP: Arm, RISC-V and licensed cores', short:'Most chips reuse licensed CPU cores and instruction sets rather than designing them from scratch; Arm is the dominant licensor.', tags:'Arm RISC-V IP core licence royalty Neoverse Cortex SoftBank instruction set design IP Synopsys Cadence',
levels:{
simple:`Few companies design every part of a chip from scratch. A modern chip is assembled from blocks, and many blocks are licensed: a company that has already designed and verified a processor core, a memory controller or a high-speed link sells the right to use that design. This is "IP", intellectual property.

The most important licensed block is the CPU core and the instruction set it runs (the basic commands a processor understands). Arm, based in Cambridge, UK, licenses its instruction set and core designs to nearly everyone. Arm says its technology is in more than 99 percent of smartphones. Nvidia's server CPUs, Apple's chips, and Amazon's and Google's cloud CPUs are all Arm-based in one way or another. A free, open alternative called RISC-V is growing, especially for small controllers and in China.

The business is lucrative and sticky: customers pay a licence fee up front plus a small royalty on every chip shipped. Switching away means re-writing and re-testing all the software that runs on the chip.`,
grad:`### What is being licensed
Two different things get called "CPU IP":
1. **The instruction set architecture (ISA)**: the contract between software and hardware (Arm v9, x86, RISC-V). Licensing an ISA lets a company design its own core. Apple and Qualcomm do this with Arm architecture licences.
2. **A finished core or core cluster** (Arm Cortex, Neoverse): a verified design delivered as synthesizable RTL or hardened layout, which the customer integrates with its own caches, fabric and accelerators.

### Business model and why it persists
Arm charges a licence fee for access and a per-chip royalty, so its income scales with unit volume rather than with chip price. For the buyer the economics are clear: a competitive CPU core costs hundreds of engineer-years to design and verify, and the software ecosystem (compilers, operating systems, drivers) is the real asset. A licensed ISA brings the ecosystem with it. This is the same logic as [[ind-fabless]]: reuse what is not your differentiator.

### Scale
Design IP revenue reached about $8.5 billion in 2024, up 20% (IPnest), with the top four vendors, Arm, Synopsys, Cadence and Alphawave, together holding about 75% of the market. Arm's server share has grown from near zero: IDC projected Arm-based servers at 21.1% of global server shipments in 2025 (reported by The Register), which was well below the goal Arm's infrastructure chief voiced in April 2025 of half of data-centre CPU sales by the end of 2025; the two metrics (shipments versus CPU sales) differ.

### RISC-V
RISC-V is an open ISA with no royalty, governed by RISC-V International. It lets companies, especially in China, build cores without a Western licence, and is widespread in embedded controllers inside larger chips (including inside GPUs). No sourced global market share for RISC-V cores is available. For high-performance server CPUs the software ecosystem and verified, high-clock cores are still the barrier (see [[isa-riscv]]).

### Why it matters for the supply web
Arm's headquarters in Cambridge and its majority owner SoftBank (about 90% after its 2023 IPO, Fortune, 2024) sit outside the fab and equipment geography, but the licensing relationship is a control point: it is the CPU half of almost every non-x86 AI server.`,
deep:`### Anatomy of a licence
An Arm licensee typically receives (a) technology access, (b) RTL for the chosen core, (c) verification collateral, and (d) physical implementation kits for specific foundry nodes (POPs, "processor optimization packs"). Royalties are a percentage of the selling price of the chip, a small percentage but rising with newer cores and with "Compute Subsystems" that bundle more design. An architectural licence gives the right to create a new microarchitecture implementing the ISA: Apple's cores and Qualcomm's Oryon-class cores are of this kind. For servers, Arm's Neoverse line is licensed as cores or as full subsystems, and Nvidia's Grace CPU is a Neoverse-based design paired with its GPUs through NVLink.

### Why it is hard to replicate
The ISA is the smaller part. The durable asset is the software base: operating-system ports, compilers, hypervisors, firmware standards (SBSA/SBBR for servers), performance libraries, and cloud images. For servers it took roughly a decade for the Arm software stack to be good enough that cloud providers could migrate workloads without developer effort. RISC-V is following the same arc; the architecture is cleaner, but profile standardisation (RVA23) and server-class platform specifications matured later. A second barrier is verified, hardened IP at advanced nodes: a core that works in RTL is not the same as one with known power, performance and area on a specific 3 nm process, with test and debug hooks.

### Adjacent IP
Besides CPU cores the licensed-IP market covers interface IP (SerDes, PCIe, HBM PHY, UCIe, see [[serdes]]), memory compilers and foundation libraries, and processor families other than Arm. Synopsys and Cadence supply interface and foundation IP, which is increasingly the dominant growth segment as chiplet and AI interconnect demand rise. Market reports indicate consolidation: Alphawave now belongs to Qualcomm, and Synopsys has sold its ARC processor IP line.

### Risks and levers
Concentration is in the instruction set and in a single licensor, not in manufacturing. The levers are therefore contractual and legal (licence terms, royalty structure, disputes between licensor and licensees) and the open alternative is RISC-V. For export-controlled markets, IP licensing is a separate channel from tool and chip exports; Chinese vendors lean on older Arm licences, on x86 licences held through joint ventures, and increasingly on RISC-V and their own ISAs.`}
});

N({id:'nd-bonders', parent:'hybrid', ord:50, title:'Die bonders: thermocompression and hybrid bonding tools', short:'The machines that stack HBM dies and place chips onto interposers; Hanmi leads HBM thermocompression bonding and hybrid bonding is the next step.', tags:'bonder thermocompression TCB Hanmi ASMPT BESI hybrid bonding HBM stacking die attach SEMES Hanwha',
levels:{
simple:`An HBM memory stack is a tower of thin DRAM chips glued and soldered together, 8 to 12 layers high today and more later. Building that tower takes a machine that picks up each die, aligns it to a few micrometres, presses it onto the stack with heat and force, and joins thousands of tiny connections in one go. This is a thermocompression bonder (TCB).

A single HBM stack has to work in all of its layers: if one bond is bad, the whole stack is scrapped. So the machine has to be fast (to be economic), precise (for alignment) and very gentle and uniform (to avoid cracking thin silicon).

South Korea's Hanmi supplied about 71 percent of the world's HBM thermocompression bonder revenue through the third quarter of 2025 (TechInsights, as cited by Hanmi). Rivals are catching up, and a more advanced technique, hybrid bonding, which joins copper to copper with no solder at all, is being developed for taller stacks.`,
grad:`### What the tool does
A thermocompression bonder aligns a die to a substrate or to another die, applies controlled force and temperature through a heated bond head, and forms solder micro-bump joints. In HBM the process is run once per layer (or with mass reflow variants, once per stack). The critical specifications are placement accuracy (a few micrometres or better), temperature uniformity across the die, force control, and cycle time, because throughput directly sets cost per stack.

### Market structure
In HBM thermocompression bonding, Hanmi held 71.2% of revenue through Q3 2025, ahead of SEMES (13.1%), ASMPT (5.6%) and Yamaha Robotics (5.6%) (TechInsights 2025 TC Bonder Market Report as cited by Hanmi). That is the HBM TC segment only. Across all IC die-attach tools the picture is different: in TechInsights' 2025 data as analysed by CSET, Besi has 26.4%, Hanmi 23.6%, ASM Pacific 16.4%, and China-based makers 0.5%. SK hynix has reportedly begun sourcing HBM4 bonders from ASMPT, so the lead is narrowing (TrendForce, Dec 2025).

### Why concentration happens
Bonder qualification is tied to one memory maker's process: the film (non-conductive film or molded underfill, see [[hbm-tcncf-mrmuf]]), the stack height, the die thickness. A customer qualifies a tool on its line over many months, then buys in volume; once a tool set is in production, the memory maker is reluctant to switch. That makes early qualification with the lead HBM maker decisive.

### Hybrid bonding
At 16-high stacks and beyond, solder micro-bumps and the gaps between dies get in the way, so industry is exploring hybrid bonding, which joins copper pads to copper pads through directly bonded dielectric (see [[hybrid-cu-physics]]). The tools, from Besi and Applied Materials and others, must place dies with sub-micrometre accuracy in a very clean environment, which looks more like a wafer-fab tool than a back-end tool.

### China
No domestic thermocompression bonder or HBM-grade grinder has yet been qualified on an HBM line: Quick's bonder is sampling and Hwatsing's thinning tool is in validation. Hanmi said in June 2025 that CXMT is not its customer.`,
deep:`### Process physics
TCB for micro-bumps (copper pillars with a solder cap) needs the solder to melt and wet while the die is pressed. The bond head is heated, often to well above the solder's melting point for a second or two, then cooled under force to freeze the joint. Heating and cooling the head quickly limits throughput; the thermal mass of the head and the die set cycle times of several seconds per die. Two main flavours dominate HBM:
- **TC-NCF**: a non-conductive film is laminated on each die; the bonder squeezes the film aside and solders through it. It needs high force and long dwell, and the squeeze-out of film is a yield factor.
- **MR-MUF**: dies are tacked with a bonder at lower force, then the whole stack is reflowed (mass reflow) and filled with a molded underfill. This shifts effort from the bonder to the molding step (see [[hbm-tcncf-mrmuf]]).

### Specifications that define a competitive tool
- Placement accuracy of roughly a few micrometres or better, post-bond, with thermal drift compensation, since a thin die expands as it is heated.
- Warpage handling: DRAM dies are thinned to tens of micrometres, and as the stack grows, accumulated warpage must be compensated by force profile and head flatness.
- Flux or fluxless operation (formic acid or plasma to clean oxide) to keep voids low.
- Uptime and units per hour: HBM is sold as stacks, and the bonder is the pacing step of the stack line.

### Why replacement is slow
Because the tool and the film-and-underfill process are co-developed, a new entrant needs a partner memory maker willing to run it in HBM ramps while yields are still low. Patent disputes between rivals (Hanmi and Hanwha) are also reported. Chinese equipment makers are building bonders, and one public Chinese filing for a packaging plant lists five thermocompression bonders in a 100-tool, 36,000-wafer-a-year line, but no domestic unit is yet qualified.

### Hybrid bonding market
Hybrid bonders are a separate, smaller segment that Korean makers are racing to qualify for the next HBM generation; no audited market size is available. The tool needs very tight particle control, plasma activation, and anneal after bonding; the vendor base is Besi (with Applied Materials as partner), plus Korean entrants such as Hanmi and Semes and the Japanese players. Whether HBM will adopt hybrid bonding at 16-high or stay with TCB longer is a live technical debate.`}
});
N({id:'nd-psu', parent:'module', ord:50, title:'Rack power supplies: PSUs, 800 V DC and SiC/GaN', short:'Power shelves turn grid-style AC into DC for the rack; Delta leads AI server supplies, and 800 V DC with SiC and GaN devices is the next architecture.', tags:'PSU power shelf Delta Lite-On 800 VDC SiC GaN rectifier VRM Kyber busbar',
levels:{
simple:`Before electricity can reach an AI chip, it has to be converted several times. A rack of AI servers receives alternating current (AC) from the building, and the chips need direct current (DC) at a very low voltage. The first step is the power supply unit (PSU), which in AI racks are big "power shelves" that convert AC to DC and feed a metal bar running down the back of the rack. Voltage regulators on each board then do the last steps down to about one volt.

Taiwan's Delta supplies an estimated 60 to 65 percent of AI-server power supplies (KGI Securities, 2025), with Lite-On a second-tier supplier.

As racks climb toward a megawatt, the current at today's voltages becomes enormous, and copper bars would be absurdly thick. NVIDIA has said it will move to 800-volt DC distribution from 2027, which needs fewer, smaller conductors. New transistors made of silicon carbide and gallium nitride make that conversion efficient enough to be practical.`,
grad:`### The conversion chain
Grid-side power arrives as medium-voltage AC, is stepped down to 415/480 V AC at the data hall, and enters the rack as AC. In today's racks, a power shelf rectifies it to roughly 48-54 V DC on a busbar; board-level converters (see [[ibc-vrm-chain]]) take it to the core voltage near 1 V. Every stage loses a few percent, and the heat from the shelf itself is a thermal load.

### Why 800 V DC
Conductor losses scale with current squared. For a fixed power, raising the distribution voltage lowers current in proportion and the copper cross-section needed. NVIDIA says 800 VDC will support 1 MW IT racks and beyond from 2027, with Kyber rack-scale systems, and claims up to 5% better end-to-end efficiency and about 45% less copper than 415 VAC distribution (NVIDIA claims). Moving AC-to-DC conversion out of the rack to the edge of the hall also frees space in the rack, which otherwise fills with power shelves. See [[hvdc-800v]] for the architecture.

### Why silicon carbide and gallium nitride
At 800 V, conventional silicon MOSFETs have too much switching loss. SiC handles high voltage and temperature with low conduction loss; GaN switches faster at lower voltages, shrinking magnetics. NVIDIA's named silicon partners include Infineon, onsemi, ROHM, STMicroelectronics, Navitas, Innoscience (a Chinese GaN maker), Analog Devices, MPS, Renesas and Texas Instruments; power-system partners include Delta, Flex Power, Lead Wealth, LiteOn and Megmeet.

### Market structure
Delta's reported 60-65% share of AI-server PSUs (KGI Securities, Sep 2025) rests on qualification with the big server builders and on its ability to ship at volume with high efficiency (Titanium class). Delta planned mass production of +/-400 V and 800 V products in Q3 2026 with small Q4 shipments, and Lite-On expected small-volume 800 VDC shipments from Nov 2026 and a ramp after Q1 2027 (TechNews, Oct 2026). Barclays forecasts 800 VDC at about 30% of new data-centre capacity by 2029; these are forecasts.`,
deep:`### Power shelf design
A modern shelf is a bank of hot-swappable rectifier modules, each several kilowatts, in N+N redundancy, with a power-factor-correcting front end, an isolated DC-DC stage (typically LLC resonant), and a controller that shares load between modules. Efficiency at partial load matters because racks do not run flat: synchronous training swings load by large factors within seconds (see [[load-swings]]), so shelves often include energy storage (capacitor banks or battery backup units) to flatten what the grid sees.

### The case for a different architecture
At 1 MW per rack and 54 V, current is about 18,500 A, which is not feasible in a rack-width busbar without prohibitive copper and I2R loss. At 800 V the same power is about 1,250 A. A solid-state transformer or a centralised rectifier at the row or hall edge could then supply DC directly, removing the AC-DC shelf, and the UPS and distribution stages can be partly merged (see [[switchgear-ups]]). The remaining per-rack conversion is DC-DC from 800 V to an intermediate bus (for instance 12 V or 48 V) and then to the core, so the VRM chain is not eliminated, it is re-ordered.

### Device physics
- **SiC MOSFET**: wide bandgap (about 3.3 eV) gives roughly ten times the breakdown field of silicon, so for 1,200 V-class parts drift regions can be thin with low on-resistance. Substrate quality and defect density (see [[sic-substrates]]) determine yield.
- **GaN HEMT**: lateral devices with a 2D electron gas, very low gate charge and zero reverse recovery, suited to 650 V and below and to high-frequency resonant stages. Higher switching frequency shrinks inductors and transformers, the heaviest components on a shelf.
- Both bring thermal and reliability questions: short-circuit withstand, gate-drive design, and long-term qualification for mission-critical use.

### Who makes what
Shelves and PSUs: Delta, Lite-On, Flex, Megmeet and others in Taiwan and mainland China. Power semiconductors: the Western and Japanese IDMs above plus Chinese GaN and SiC producers. The scarce item is not any one device; it is a qualified shelf that fits a specific rack, which is why NVIDIA's partner list is tied to its rack designs. Both PSU and VRM production depend on magnetics, capacitors (see [[nd-mlcc]]) and PCBs (see [[nd-ccl]]).`}
});

N({id:'nd-grid', parent:'power', ord:50, title:'Electricity: the grid constraint on AI data centres', short:'Interconnection, generation and equipment availability, not chips alone, increasingly decide where AI campuses can be built and how fast.', tags:'electricity grid power demand interconnection generation capacity PJM Northern Virginia load growth firm power',
levels:{
simple:`A data centre is a very large electricity customer. A single large AI campus can need as much power as a mid-sized city, and it needs it all day, every day. Building one is no longer just a matter of buying land and chips; the site has to have a way to get that electricity.

There are three hurdles. First, the local utility has to agree to connect the campus, which means studies, new power lines and a substation, and in busy regions a wait of years. Second, there has to be enough generation: power plants that can actually produce that energy when needed. Third, the heavy equipment, such as transformers and gas turbines, has long delivery times.

That is why developers now chase locations with spare grid capacity, build their own power plants beside the data centre, or sign long deals with nuclear and gas generators. Northern Virginia is the largest US data-centre cluster, and it has run into exactly these limits.`,
grad:`### Why power is the binding input
A hyperscale AI campus is measured in hundreds of megawatts to gigawatts. At roughly 1.2 to 1.5 kW per accelerator all-in (including CPUs, networking, cooling share), a gigawatt supports on the order of several hundred thousand current-generation GPUs (see [[gw-campus]]). Unlike chips, power cannot be shipped from elsewhere: it must be generated, transmitted and delivered to a specific substation. Each link has its own timeline.

### The chain of constraints
1. **Interconnection**: A large load must be studied by the utility and the regional grid operator, and upgrades (lines, breakers, transformers) must be built. In congested regions the process takes years (see [[utility-interconnection]] and [[interconnection-queues]]).
2. **Generation adequacy**: Adding hundreds of megawatts of constant load to a grid built for slowly growing demand tightens reserve margins and raises capacity prices. Firm sources (gas, nuclear, hydro) are valued because AI load is flat and high, whereas wind and solar need storage or backup.
3. **Equipment**: Large power transformers, switchgear and gas turbines have multi-year queues (see [[substations-transformers]], [[nd-turbines]]).
4. **Local politics and permitting**: Water, noise, tax treatment, and tariffs that make large loads pay for the upgrades they cause.

### Responses
Developers respond by (a) siting where grid capacity or cheap energy exists, including Texas and the Midwest (see [[dc-siting]]); (b) generating on site, with gas turbines, engines or fuel cells (see [[onsite-generation]]); (c) signing long-term contracts with nuclear plants, including restarts and uprates (see [[nd-nuclear]]); (d) accepting flexible operation, which allows a campus to curtail at peak times in exchange for faster connection; and (e) pushing toward more efficient racks and power architectures.

### Why this matters for the chip supply web
Chips are installed only where there is energy to run them. Power availability determines the pace at which accelerators shipped from fabs become productive compute, which is why power equipment appears in this supply web beside the semiconductors.`,
deep:`### Load characteristics that grid operators care about
Conventional data centres ramped slowly. AI training clusters run closer to constant at high utilisation, but synchronous jobs produce fast steps: tens to hundreds of megawatts can rise or fall in seconds at the start and end of compute phases and checkpoints (see [[load-swings]]). This creates stability questions for nearby generation (turbine shaft torsional interaction, frequency response) and for protection schemes, and is why interconnection studies for large loads are now more detailed than for ordinary industrial customers.

### Where the time goes
- Utility studies and cost allocation: months to years.
- Transmission and substation construction: often several years for new high-voltage work, shorter for upgrades.
- Equipment: power transformers with lead times above two years (see [[goes-steel]] for the steel that limits them).
- Generation: new gas plants are limited by turbine slots; new nuclear is a 2030s proposition except for restarts and uprates.
Developers therefore take earlier, smaller blocks of power and add as upgrades land, or build "bridge" generation behind the meter.

### Market design
In capacity markets such as PJM's, large load growth shows up as higher capacity prices, which raises the political stakes of who pays. Regulators and utilities have introduced large-load tariffs with minimum-take or take-or-pay provisions so that stranded costs are not passed to other customers. Interconnection queue reforms are aimed at generation, which is a different queue from large-load requests (see [[interconnection-queues]]).

### Geography
Concentration (Northern Virginia, around Ashburn, is the largest US cluster) means local limits bite first. The cluster's growth has pushed developers to other regions with land, gas supply or spare transmission, including Texas, the Midwest and the Southeast.

### Technical levers
Efficiency inside the building (liquid cooling, higher-voltage distribution, see [[hvdc-800v]]) lowers facility energy per unit of compute. Storage and flexible loads trim peak demand. None of these remove the underlying need for firm supply in the tens of gigawatts, so the pace of power buildout remains a gating factor for AI capacity.

### Why forecasts differ
Public projections of data-centre electricity demand vary widely because they depend on assumed chip shipments, utilisation, efficiency gains and how much planned capacity is actually built; many requests in utility queues are speculative duplicates. Readers should treat any single national figure as scenario-dependent, and rely instead on concrete signals such as signed interconnection agreements and equipment orders.`}
});

N({id:'nd-powergear', parent:'power', ord:51, title:'Data-center power and cooling equipment makers', short:'Schneider, Vertiv, Eaton and others supply the UPS, switchgear, transformers and liquid-cooling hardware that dense AI racks depend on.', tags:'Schneider Vertiv Eaton UPS switchgear transformers CDU liquid cooling data center infrastructure DCIM lead times',
levels:{
simple:`Between the power line and the AI chip sits a lot of heavy equipment: transformers that step down the voltage, switchgear that routes and protects the circuits, uninterruptible power supplies (UPS) that bridge outages, and, on the cooling side, pumps, heat exchangers and chillers that carry the heat away. Dense AI racks put far more stress on all of it.

A handful of industrial companies lead this market. Schneider Electric (France), Vertiv (US) and Eaton (Ireland-headquartered) sell integrated power and cooling systems to data-centre builders, often as prefabricated modules that can be dropped on site.

The tightest piece is the power transformer. Wood Mackenzie put US lead times at about 128 weeks in the second quarter of 2025, with a supply shortfall of roughly 30 percent in 2025 and about 80 percent of units imported. Long delivery times for such equipment can pace how fast a campus can be energised, whatever the chip supply.`,
grad:`### What the equipment does
- **Transformers** step grid voltage (hundreds of kV) down through several stages to the 415/480 V used in the hall (see [[substations-transformers]]).
- **Switchgear and UPS** route power, interrupt faults, and ride through short outages using batteries or flywheels (see [[switchgear-ups]]).
- **Busways, PDUs and rack power shelves** distribute it to racks.
- **Cooling**: coolant distribution units (CDUs), cold plates, chillers and dry coolers (see [[cdu-loops]] and [[cooling]]).
- **Backup generation**: diesel or gas generators (see [[backup-gensets]]).

### Industry structure
Large diversified electrical companies (Schneider, Eaton, ABB, Siemens, Hitachi Energy, Mitsubishi Electric) make power distribution and some transformers; Vertiv focuses on data-centre power and thermal systems. Cooling-specialist firms and Taiwanese component suppliers add cold plates, manifolds and pumps. Because customers are hyperscalers with large, multi-year build programmes, suppliers pre-sell capacity, and vendors have been adding factories.

### Why lead times are long
The equipment is built to order with large steel, copper and insulation content, and tested individually. For power transformers the core steel, grain-oriented electrical steel (see [[goes-steel]]), comes from a small number of mills, and winding and testing capacity is limited. US demand for transformers was already rising before AI because of grid replacement and electrification, and domestic production is a minority share.

### The constraint
The Wood Mackenzie figures (about 128 weeks, roughly 30% supply deficit in 2025, about 80% imported) refer to power transformers specifically. Switchgear and cooling equipment lead times are shorter but have also lengthened. For developers this means equipment reservations placed long before a campus is finished.`,
deep:`### Integration trend
Schneider, Vertiv, Eaton and Siemens increasingly sell prefabricated "power skids" or e-houses (switchgear, UPS, transformers in a single enclosure) and prefabricated liquid-cooling modules, because on-site assembly labour and commissioning time are the practical limits to campus speed. For liquid cooling, vendors offer CDUs sized for the 130 kW racks of the current generation and planning for several hundred kilowatts; the product is pumps, plate heat exchangers, controls and fluid handling, with warranty and leak detection as selling points (see [[cdu-loops]], [[cold-plates]]).

### Power chain interactions
High rack density changes what gear is needed. At 130 kW per rack and above, busway ratings and cabling rise, and the UPS must handle fast load swings (see [[load-swings]]). Architectures with 800 V DC distribution merge several AC stages into solid-state conversion, potentially reshaping the traditional UPS and PDU business (see [[hvdc-800v]]).

### Transformer detail
Power transformers for data-centre substations are typically 100 MVA-class and above, oil-filled, custom-designed to the site's voltage and impedance requirements. The long lead comes from three places: the electrical steel for cores, which is supplied by a few mills; skilled winding labour and bushing and tap-changer components; and factory test capacity (the high-voltage test bays). Capacity additions have been announced by several transformer makers, but ramp-up takes years.

### Who is exposed
The US imports most power transformers (about 80% according to Wood Mackenzie), so lead times depend on foreign factory output as well as domestic capacity. Distribution transformers and switchgear are more regionally manufactured. For hyperscalers, the practical hedge is to standardise designs, reserve factory slots early, and, where possible, use modular on-site power plants that avoid some interconnection equipment.

### Verification note
The shortage metrics available are a single consultancy's estimates (Wood Mackenzie) and refer to the US market in 2025; the picture differs by voltage class and by country, and has been moving as new factories open.

### Cooling hardware
On the thermal side the scarce items are less the heat exchangers than the cold plates, manifolds and quick-disconnect couplings that must be leak-free across tens of thousands of connections, and the pumps and controls in CDUs; vendors compete on reliability data and on validation with the rack designs of NVIDIA and the hyperscalers.`}
});

N({id:'nd-odm', parent:'rack', ord:50, title:'AI server integrators and ODMs', short:'Taiwanese ODMs such as Foxconn and Quanta build the rack-scale AI systems that hyperscalers buy, increasingly assembling them in Mexico and the US.', tags:'ODM Foxconn Hon Hai Quanta Wistron Wiwynn Supermicro Dell server integration rack assembly Mexico Guadalajara',
levels:{
simple:`Chip designers such as NVIDIA sell GPUs, but customers do not buy bare chips; they buy servers and whole racks. Turning chips into a working rack is a manufacturing job of its own: mounting accelerators, memory and network cards on boards, fitting cooling plates, cabling hundreds of connections, loading firmware, testing everything under load and shipping the result, which can weigh over a tonne per rack.

Most of this is done by Taiwanese contract manufacturers known as ODMs (original design manufacturers). Foxconn (Hon Hai), based in New Taipei, and Quanta, in Taoyuan, are among the largest. They build to designs from NVIDIA and from the cloud companies, and ship to customers around the world. Some assembly has moved to Guadalajara, Mexico, to serve US-bound orders under the USMCA trade agreement.

Brand-name server companies such as Dell and Supermicro do similar work and sell to enterprises and governments.`,
grad:`### What an integrator does
Rack-scale AI systems such as NVL72-class racks (see [[nvl72-anatomy]]) combine compute trays, switch trays, power shelves, cooling manifolds and thousands of cables. Integrators handle:
- board assembly and tray integration (often with the GPU vendor's reference design),
- mechanical and liquid-cooling integration, including leak and pressure testing,
- burn-in and system-level test of full racks,
- logistics to a data-centre site, sometimes including on-site commissioning.

### Business model
ODMs earn thin margins on high volume, sell directly to hyperscalers (bypassing brand vendors), and compete on speed to market and on yield during early ramps. For NVIDIA's rack designs, the ODMs' role has grown because more of the build (the compute tray and the rack) is specified by NVIDIA and then executed by partners.

### Geography
The main ODMs are Taiwanese: Foxconn (HQ New Taipei) designs and builds AI servers, Quanta (Taoyuan) is another leading builder, with Wistron and Wiwynn also prominent. Assembly sites in Mexico (Guadalajara), the United States and Southeast Asia supply local markets; USMCA rules of origin make Mexico attractive for US-bound shipments.

### Exposure points
Integration depends on upstream component supply (accelerators, HBM, optics, power supplies, boards) and on trade rules. In China the integration step is also a control point for licensed accelerators: U.S. licences specify which integrators may install licensed systems. BIS also granted Lenovo licences covering chips including the H200 that do not authorise delivery to China, so Lenovo can build servers and develop products outside China.`,
deep:`### Why integration is a real bottleneck
A rack like NVL72 weighs on the order of a tonne and a half, draws about 130 kW and contains thousands of copper cables, quick-disconnect coolant couplings and several thousand components per tray. First-pass yield during a ramp is poor because defects span mechanics, thermal interfaces, high-speed signal integrity (see [[si-224g-channel]]) and firmware. The integrator carries the working-capital burden of components worth many times the assembly value, so a small group of well-capitalised firms with deep relationships to chip vendors dominates.

### Design flow
For HGX-style servers, NVIDIA supplies a baseboard with GPUs and NVSwitch, and ODMs design the chassis, cooling and host CPU board. For rack-scale systems, more of the architecture is prescribed: compute tray, NVLink spine, power shelves and liquid cooling follow reference designs, which shortens time to market but narrows differentiation. Hyperscalers that design their own accelerators (see [[custom-asics]]) use ODMs for rack builds to their own specifications.

### Where the value and constraint sit
The ODMs add a small share of the total system cost but pace deliveries: if a rack-level component (cold plates, quick disconnects, busbars, power shelves, cables) is short, whole racks wait. They also decide how quickly a new generation reaches volume, since each new rack architecture requires new tooling, test fixtures and supplier qualification.

### Trade geography
Taiwan hosts the design and much of the assembly; US-bound systems are increasingly finished in Mexico and, to a smaller degree, in the US. Tariff and rules-of-origin treatment affects where final assembly is placed, and component sourcing from China (cables, enclosures, thermal parts) is a continuing issue for integrators.

### China-bound systems
Licences for advanced accelerators bound for China specify which integrators may install the systems, which makes integration one of the last controllable steps between chip and cluster.
They illustrate that integrators are the last controllable step between chip and cluster.`}
});
N({id:'nd-cn-memory', parent:'memory-market-structure', ord:50, title:'Chinese memory: CXMT, YMTC and the foreign fabs in China', short:'CXMT makes DRAM and is trying HBM3E; YMTC makes NAND; Samsung, SK hynix and TSMC also run fabs in China under annual US licences.', tags:'CXMT YMTC China memory DRAM NAND HBM3E Wuhan Hefei Xi\'an Wuxi Dalian Entity List VEU',
levels:{
simple:`Memory chips come in two main kinds: DRAM, the fast working memory in every computer, and NAND flash, the long-term storage in phones and servers. China makes both.

ChangXin Memory Technologies (CXMT), in Hefei, is China's main DRAM maker and was listed on the Shanghai market in July 2026. Yangtze Memory Technologies (YMTC), in Wuhan, makes NAND flash and shipped about 14 percent of the world's NAND chips in the second quarter of 2026 (Counterpoint), putting it third by units but fifth by revenue.

Foreign memory makers also operate in China: Samsung (NAND, Xi'an), SK hynix (DRAM in Wuxi, NAND in Dalian), and TSMC runs a logic fab in Nanjing. Since the end of 2025 they depend on yearly US licences.

The big open question is HBM, the stacked memory AI chips need. CXMT is developing a version, reportedly with low yields so far.`,
grad:`### Two different industries
**DRAM**: CXMT is the domestic champion. Counterpoint put it at roughly 10% of global DRAM revenue in Q2 2026. Its capacity utilisation was 95.7% in 2025, up from 87.1% in 2023, per its listing documents. Its product mix in the prospectus is DDR and LPDDR, with no mention of HBM or through-silicon vias (TSVs); earlier drafts say packaging is outsourced.

**NAND**: YMTC, on the US Entity List since December 2022, held about 14% of global NAND shipments in Q2 2026 (Counterpoint estimate), third by units behind Samsung and SK hynix, fifth by revenue. The gap between share by units and rank by revenue implies lower average selling prices.

### Foreign fabs in China
Samsung's Xi'an NAND fab, SK hynix's Wuxi DRAM and Dalian NAND fabs (the latter acquired from Intel), and TSMC's Nanjing logic fab all lost Validated End-User status on 31 December 2025 and now operate under annual US licences, granted for 2026 (Reuters, TSMC statement). These fabs produce mostly older-generation memory and logic for the Chinese market.

### HBM
CXMT's HBM3E is reportedly at 20-30% yield compared with about 70% at SK hynix, with samples sent to Chinese AI chip designers. Reuters reported on 28 October 2026 that limited production would start within two months; no start had been reported as of 26 November 2026. Reuters-reported performance is closer to older HBM3 than current HBM3E. Volume estimates come from outside analysts: one SemiAnalysis path has about 5,000 HBM wafer starts a month at the end of 2025, 30,000 at the end of 2026 and 100,000 by the end of 2028 (a single forecast; other reports are unconfirmed). Other Chinese players include SwaySure, a Shenzhen Huawei-linked DRAM maker on the Entity List since December 2024.

### Control status
CXMT is not on the US Entity List as of 26 November 2026, although Reuters reported in June 2026 that an interagency committee had approved adding it, with publication held back. The Pentagon named CXMT to its 1260H list in January 2025, and CXMT sued the Defense Department on 28 August 2026 (no ruling reported). The back-end gap (bonders, thinning tools; see [[nd-bonders]]) is a key limit on HBM, as is access to advanced DRAM process tools.`,
deep:`### Why DRAM is hard for a latecomer
DRAM scaling is driven by the capacitor aspect ratio, cell layout, and lithography at the 1x-nm class (see [[dram-capacitor-aspect-ratio]] and [[dram-4f2-vct]]). CXMT works without EUV and trails the leaders on density and speed. A 95.7% utilisation figure suggests that output is selling, but also that capacity is tight rather than empty. The company's Beijing second site is unofficially estimated near 100,000 wafers a month, with an equipment table left blank in its environmental filing, and a planned Shanghai Lingang fab is not expected to reach volume before 2027.

### Why HBM is a different problem
HBM needs four technologies at once: a high-bandwidth DRAM die, TSVs (see [[tsv]]), die thinning and stacking with bonders (see [[hbm-tcncf-mrmuf]]), and a base die with PHY (see [[hbm-base-die]]). Reported yield of 20 to 30% means a large share of stacks are scrapped; because a stack is only as good as its worst layer, yields compound across layers. Chinese packaging filings (Tongfu Nantong, XMC Wuhan, a planned Shanghai Pudong plant) describe lines with thermocompression bonders and temporary-bonding tools, but unconfirmed in volume and without a qualified domestic bonder (see [[china-packaging]], [[hbm-export-controls]]).

### NAND: the more mature case
YMTC's Xtacking architecture bonds a CMOS wafer to a separate memory-array wafer (see [[nand-cmos-bonding]]), allowing fast peripheral logic. Layer-count competition (see [[nand-layer-count]]) depends on high-aspect-ratio etch and deposition tools, which are the main target of export controls on tools, and YMTC has pursued domestic equipment.

### Control landscape
YMTC has been on the Entity List since December 2022. For foreign-owned fabs, the loss of VEU status converted a standing authorisation into a yearly licence, so upgrades are possible only with approval. The US interagency process on CXMT shows that listing is a live question; the outcome would affect its access to tools and parts, not its ability to sell inside China.

### Why it matters for the supply web
Memory is the one chip category where China has a credible domestic producer of volume parts at scale. Whether Chinese AI accelerators can use domestic HBM, rather than stockpiled foreign HBM, depends on the yield and volume milestones above (see [[cxmt]] and [[ymtc]]).`}
});

N({id:'nd-cn-design', parent:'ind-china-counter', ord:50, title:'Chinese AI-chip designers: Huawei, Cambricon, Hygon and others', short:'Huawei HiSilicon, Cambricon, Hygon, Moore Threads, Biren and MetaX design the chips replacing NVIDIA in China; most still rely on foreign foundry, HBM and EDA.', tags:'HiSilicon Huawei Cambricon Hygon Moore Threads Biren MetaX Kunlunxin T-Head Ascend Entity List IDC China AI chips',
levels:{
simple:`China's AI chip designers are a group of companies, large and small, that each make their own processors for training and running AI models. The best known is Huawei, whose chip arm HiSilicon designs the Ascend line. Others include Cambricon, Hygon (which also makes server CPUs), Moore Threads, Biren and MetaX, plus chip units inside Alibaba (T-Head) and Baidu (Kunlunxin).

In 2025 about 4 million AI accelerator cards were shipped in China, of which Chinese vendors made roughly 1.65 million, or 41 percent. NVIDIA was 55 percent and AMD 4 percent (IDC via Reuters, April 2026). Huawei alone was about 20 percent of all cards.

Designing a chip is only part of the job. These companies still need factories (mostly SMIC, since TSMC is off-limits for the most advanced chips), memory (HBM, which China cannot yet make in volume) and design software. Several of the firms are on the US Entity List, the US government's list of companies that need special licences to receive American technology.`,
grad:`### The market, by IDC's 2025 numbers
About 4 million accelerator cards shipped in China in 2025 (IDC via Reuters, 1 Apr 2026). Chinese vendors accounted for 1.65 million (41%); Huawei about 812,000; Alibaba T-Head about 265,000; Baidu Kunlunxin and Cambricon about 116,000 each. Hygon, MetaX and Iluvatar made up 5%, 4% and 3% of Chinese-vendor shipments. NVIDIA had 55% and AMD 4%. IDC reports 28% for Huawei in H1 2026.

### Financial picture
Cambricon's nine-month 2026 revenue was RMB 9.526bn (+106.8%) with net profit RMB 3.715bn (TechNews, Oct 2026); its 2025 annual report shows 117,436 chips and boards sold, with the top five customers taking 88.7%, which signals concentration in a few large buyers. In H1 2026, Hygon's revenue was RMB 9.1bn, Cambricon's RMB 6bn, and Moore Threads' RMB 1.7bn (+147.4%) with a small net loss (Caixin). MetaX sold 38,595 GPU boards in 2025.

### Business models
- **Huawei**: vertically integrated, with its own system-level answer (see [[ascend-clusters]]).
- **Cambricon and Biren**: independent AI-chip companies, tied to large internet customers.
- **Hygon**: x86-licensed CPUs and the DCU GPU-like accelerator, with a software stack compatible with common GPU programming.
- **Moore Threads, MetaX, Iluvatar**: GPU startups with a mix of graphics and AI products.
- **Internet-company units** (T-Head, Kunlunxin): chips for in-house workloads.

### Dependencies
Designs rely on foreign or domestic EDA (see [[chinese-eda]]), on SMIC-class foundry nodes (see [[players-smic]]), and on HBM. The US Entity List covers Huawei and HiSilicon affiliates (2019), Hygon (June 2019), Cambricon (December 2022), and Biren and Moore Threads (October 2023).`,
deep:`### Why design is the less constrained layer
A chip design can be developed with a small team and licensed IP, while manufacturing and memory need decades of cumulative equipment and process know-how. So China's design sector has scaled quickly while fabrication remains the limit. The designers' architectural choices reveal the constraints: they emphasise rack-scale or cluster-scale performance rather than per-chip leadership (see [[ascend-clusters]]), use older process nodes with larger dies, and accept lower power efficiency.

### Software ecosystems
The deeper barrier is software. NVIDIA's CUDA has a large library ecosystem; Chinese vendors provide their own frameworks (Huawei's CANN, Cambricon's Neuware, Hygon's DTK, Moore Threads' MUSA) and invest in compatibility layers and in porting major frameworks. Customer adoption depends on how much model code works unmodified, so vendors work closely with the largest buyers (the top five customers account for 88.7% of Cambricon's volume). That concentration helps early revenue but makes the business sensitive to a small set of procurement decisions.

### Concentration and customers
IDC shows Huawei at about 20% of all cards in 2025, which makes it by far the largest domestic vendor, followed by T-Head, Kunlunxin and Cambricon. Because two of the large players (T-Head and Kunlunxin) are captive to their parent companies, the independent pool of buyers is smaller than the headline shipment numbers suggest.

### Foundry and memory dependence
Leading designs are reported to rely on SMIC's advanced process (see [[players-smic]]), whose yield and capacity are limited, or on earlier-stockpiled foreign-made dies. HBM is either stockpiled foreign supply or emerging CXMT parts (see [[nd-cn-memory]]). Packaging is done at Chinese OSATs (see [[china-packaging]]).

### Policy position
Entity List listing restricts the export to these companies of US-origin items, including EDA and equipment. The dates in the grad section show that listings cover most major names; the practical effect is on advanced foundry access and on foreign tools and components, not on the domestic market for their chips, which Beijing is steering toward domestic suppliers.

### What to watch
The metrics that discriminate between vendors are not headline shipments but sustained delivery volumes, the fraction made on domestic foundry capacity, and whether HBM supply moves from stockpile to domestic production (see [[nd-cn-memory]]). Revenue growth at Cambricon and Moore Threads shows demand, but their customer concentration and Entity List status mean those revenues can move sharply on a few decisions.`}
});

N({id:'nd-offshore', parent:'ind-china-counter', ord:51, title:'Offshore compute: Chinese firms renting AI chips abroad', short:'Chinese AI companies rent NVIDIA-based capacity in Malaysia, Singapore and elsewhere to reach chips they cannot import, a route the rules now target.', tags:'offshore compute cloud Malaysia Johor Singapore ByteDance Alibaba Tencent remote access rental data centre DayOne',
levels:{
simple:`Export rules mostly control chips: they stop certain advanced AI chips being shipped to China. But a chip sitting in a data centre in another country can be rented out, and a Chinese company can run its AI training there over the internet without ever importing the hardware.

That is what has been reported. ByteDance, Alibaba and Tencent are reported to use NVIDIA-based capacity in Southeast Asia, mostly in Malaysia (Johor, next to Singapore) and in Singapore, and ByteDance also in Norway through its Singapore subsidiary. Public reports are often anonymous or single-sourced, so how much compute this adds up to is not known.

Governments have started to respond. Malaysia has required a trade permit for US-origin high-end AI chips since July 2025. The US introduced a rule effective 19 November 2026 that targets access to advanced chips from data centres serving Chinese-headquartered customers.`,
grad:`### The mechanism
US controls attached to the shipment of chips to certain destinations and users. Cloud rental avoids that: a foreign company can buy chips, host them in a third country, and rent compute to anybody who is not itself restricted. Nvidia's stated position is that, by design, the export rules allow clouds to be built and operated outside controlled countries (Tom's Hardware, March 2026).

### Reported usage
Reported lessees include ByteDance (a Johor complex, a Malaysian Blackwell-class cluster reported by the WSJ in March 2026 operated by Aolani Cloud, and Norway through its Singapore subsidiary), Alibaba (training in Southeast Asia, FT, November 2025), and Tencent, which the FT reported in October 2026 is leasing NVIDIA chips from Oracle data centres across Southeast Asia without naming the countries. DayOne, a Singapore-based operator and formerly a GDS subsidiary until the end of 2024, runs campuses at Nusajaya and Kempas in Johor. Singapore operators told the FT that demand from Chinese firms has grown. No sourced case of Chinese AI firms renting frontier compute in the Gulf was found.

### Rules in force
1. **United States**: the BIS interim final rule "Addressing Remote Access to Advanced Semiconductors" (effective 19 November 2026) requires a licence to ship advanced chips to Indonesia, Malaysia, Singapore, Thailand and Brazil, exempts US-headquartered end users that file reports, and requires a licence when a data centre will give companies headquartered in Macau or in Country Group D:5 (which includes China) access above a compute threshold of 12,000,000 aggregate total processing performance. Providers already serving such customers must obtain a licence within 90 days. It also rescinds the earlier AI Diffusion Rule.
2. **Malaysia**: since 14 July 2025, a Strategic Trade Permit is needed to export, tranship or transit US-origin high-performance AI chips.

### What is not known
The quantity of compute rented is not sized in public sources. Reports are mostly single-source or anonymous, so any total would be an estimate. The effect of the new US rule on existing contracts is only beginning to show.`,
deep:`### Why this gap exists
Hardware controls are enforceable at borders because chips are physical, whereas compute is a service delivered over networks. A control regime based on end-use (who is running the workload) requires visibility into customers' identity and workload at the cloud provider, plus know-your-customer obligations that reach through resellers. The cloud industry's structure, with layers of operators, resellers and brokers, makes this hard: a Malaysian operator may rent to a Singapore reseller that serves a Chinese-owned subsidiary.

### Operators and footprint
Johor, adjacent to Singapore, has become a large data-centre cluster because Singapore's own capacity is constrained and Johor offers land and power. The operators named in reports include DayOne (campuses at Nusajaya and Kempas), Aolani Cloud (the Malaysian operator of the Blackwell cluster the WSJ associated with ByteDance), and Oracle's regional data centres (which the FT linked with Tencent's leasing). Some of this capacity predates controls and uses older NVIDIA parts; the reports about Blackwell are the ones that raised policy attention.

### The rule structure
The US interim final rule effective 19 November 2026 moves the control from shipments to the user's identity: a licence is required when a data centre will give companies headquartered in Macau or in D:5 countries access above a large compute threshold, regardless of where the data centre is. Providers with existing Chinese customers have a 90-day window to obtain a licence. The exemption for US-headquartered end users that file reports reflects the large US cloud footprint abroad. Rescinding the earlier AI Diffusion Rule removes a tiered country framework.

### Enforcement problems
- Identifying beneficial ownership of lessees, which can be Chinese-owned entities incorporated elsewhere.
- Monitoring workloads, as training runs look similar regardless of the ultimate customer.
- Local regimes: Malaysia's permit covers hardware export and transit rather than compute rental as such.
- Contractual remedies and audits depend on provider cooperation.

### Why it matters
Offshore rental provides Chinese labs access to frontier-class hardware that domestic supply cannot match (see [[china-compute-buildout]], [[nd-cn-design]]), while also placing demand in third countries and routing traffic over submarine and terrestrial links. The accessible public evidence concerns sites, operators and rules; the volume of rented compute is unsized.`}
});
N({id:'nd-gaas', parent:'critical-minerals', ord:50, title:'Gallium arsenide wafers', short:'GaAs wafers underpin VCSEL lasers, RF amplifiers and space solar cells, and depend on gallium, which China mostly produces.', tags:'GaAs gallium arsenide wafer VCSEL RF power amplifier AXT Tongmei Sumitomo Freiberger export licence',
levels:{
simple:`Gallium arsenide, GaAs, is a crystal made from two elements, gallium and arsenic. Unlike silicon it gives off light efficiently and works at very high frequencies, so it is the base material for the small lasers called VCSELs that send data between AI servers over short fibre links, for the power amplifiers in phones, and for solar cells on satellites.

The wafers are thinner and much smaller-volume than silicon wafers. Producers include Sumitomo Electric (Japan), Freiberger Compound Materials (Germany) and AXT, a US-listed company whose products are all made in China. Mordor Intelligence valued the GaAs wafer market at $1.46 billion in 2026.

The raw material, gallium, is a by-product of making aluminium, and China produces nearly all of it. China has restricted gallium compounds, including GaAs, since August 2023, and AXT says its growth in GaAs is gated by its ability to obtain export permits.`,
grad:`### Why GaAs
GaAs has a direct bandgap of about 1.42 eV, so electrons and holes recombine by emitting light, which silicon (indirect gap) cannot do efficiently. Its electron mobility is several times that of silicon, giving fast transistors for radio-frequency circuits, and it can be grown as a semi-insulating substrate that isolates devices electrically. Applications:
- **VCSELs** at around 850 nm for short-reach optical links in AI clusters (multimode fibre).
- **RF power amplifiers** in phones and base stations.
- **Multi-junction solar cells** for satellites.

### How the wafers are made
Gallium and arsenic are synthesised into polycrystalline GaAs, then grown into single crystals by vertical gradient freeze or liquid-encapsulated Czochralski, sliced, polished, and cleaned to epi-ready quality. Epitaxial layers (by MOCVD or MBE) are then grown on the wafer by device makers or by epi foundries.

### The gallium dependency
Gallium has no primary mines; it is recovered from the Bayer-process liquor used to refine bauxite into alumina, and China produces most of it. USGS estimates the US has had no primary gallium output since 1987, and US GaAs wafer imports fell from 306,000 kg in 2021 to 110,000 kg in 2025 (USGS, 2026). China restricted gallium and GaAs exports in August 2023 (the notice also lists gallium phosphide and indium gallium arsenide, the photodiode material), and its ban on gallium exports to the US was suspended for a year in November 2025; an extension to 27 January 2027 was reported on 25 November 2026, with licences still required (see [[gallium]] and [[china-export-controls-timeline]]).

### Market structure
Mordor Intelligence (September 2026) calls supply moderately concentrated around Sumitomo Electric, Freiberger and AXT. AXT's 10-K states that all its products are manufactured in China (its Tongmei subsidiary in Beijing) and that each GaAs customer order needs a Chinese export permit; its Q4 2025 revenue was $23.0 million, of which GaAs was $7 million, and its CEO said GaAs growth is "gated primarily by our ability to obtain export permits".`,
deep:`### Crystal growth physics and economics
GaAs melts at about 1,238 C, and arsenic has a high vapour pressure at the melt temperature. Crystals are therefore grown either in a sealed ampoule with a controlled arsenic atmosphere (VGF, giving low-dislocation 4- and 6-inch crystals) or under a boric oxide encapsulant (LEC, higher dislocation density). Dislocation density and residual-impurity control matter more for lasers and RF than for LEDs. For semi-insulating substrates, carbon doping or compensation of native defects gives high resistivity. Wafer sizes are 4 to 6 inches, a small fraction of silicon's 300 mm, so per-wafer prices are high, while the total market remains small (Mordor Intelligence estimates $1.46 billion in 2026, forecasting $2.48 billion by 2031).

### Producers and sites
- Freiberger Compound Materials (Freiberg, Germany): grows GaAs, InP and GaN crystals and polishes wafers.
- Sumitomo Electric Semiconductor Materials (Hillsboro, Oregon, for final processing and inspection of GaAs and InP substrates; crystal growth in Japan).
- AXT (Beijing, via Tongmei): produces in China; the permit requirement is for each GaAs customer order.

### Raw material chain
Gallium is recovered from alumina refining by electrolysis or ion exchange from Bayer liquor, then purified to 6N-7N for compound semiconductors. Because it is a by-product, supply rises with aluminium output, not demand for GaAs, and the cheapest production is where large alumina refineries already are, which is China. Western production outside China is small and restarting (recycling and refinery projects), and takes years to qualify.

### Control mechanics
China's August 2023 notice covered gallium metal and compounds including GaAs, gallium phosphide and indium gallium arsenide. A licence system means each exporter must apply for each order, with processing time that is hard to forecast. For AXT, with all products manufactured in China, the licensing applies to the company's whole output of GaAs, and the Q4 2025 shortfall was attributed to fewer permits than expected. The suspended ban on exports to the US shows how the lever is adjusted with trade talks, extending only to 27 January 2027.

### Substitution
GaAs-based VCSELs are particular to short-reach optics, while longer-reach lasers use indium phosphide (see [[nd-inp]]). For RF amplifiers, GaN-on-SiC and silicon alternatives exist for some bands, but GaAs remains the reference for handset power amplifiers. For lasers there is no drop-in alternative at 850 nm.`}
});

N({id:'nd-inp', parent:'critical-minerals', ord:51, title:'Indium phosphide wafers', short:'InP is the substrate for the lasers and photodiodes in long-reach optical transceivers; supply is concentrated and China has licensed its export since 2025.', tags:'InP indium phosphide wafer EML CW laser photodetector AXT Sumitomo JX Advanced Metals export licence Lumentum Coherent',
levels:{
simple:`Light travels best through optical fibre at wavelengths around 1,310 and 1,550 nanometres. The semiconductor that makes lasers and light detectors for those wavelengths is indium phosphide, InP. Every long-reach optical transceiver (the module that turns electrical signals into light for fibre) in an AI data centre contains lasers or photodiodes built on an InP wafer.

InP wafers are made by only a handful of companies. AXT (a US-listed company that makes everything in China) and Sumitomo Electric (Japan) are reported to supply almost 80 percent together, with JX Advanced Metals about 10 percent (Reuters via Mining Weekly, June 2026), though other published splits disagree.

In February 2025 China began requiring export licences for indium phosphide and related chemicals. AXT says licences have taken about 60 business days, roughly three months. Because demand is growing, laser makers such as Lumentum and Coherent have reserved wafer capacity years ahead.`,
grad:`### Why InP
InP has a direct bandgap of about 1.34 eV, matching the low-loss windows of silica fibre. Alloys lattice-matched to InP (InGaAs, InGaAsP, InAlGaAs) cover 1,300-1,600 nm, so lasers (EMLs and continuous-wave lasers) and receiver photodiodes are grown epitaxially on InP substrates. Silicon photonics does not remove this: silicon cannot emit light efficiently, so its continuous-wave lasers are still InP-based, and co-packaged optics relocates lasers rather than eliminating them (see [[lasers-sip]] and [[cpo]]).

### Supply
- Reuters (via Mining Weekly, June 2026): AXT and Sumitomo Electric together about 80% of InP substrate output, JX Advanced Metals about 10%.
- Toyo Keizai (September 2026) credits JX and Sumitomo with about 40% each. Published splits disagree and no producer publishes its own, so both should be treated as unverified.
- Yunnan Germanium (Kunming) is expanding to 450,000 wafers a year, and its 2025 shipments rose 74% (Mining.com/Reuters, June 2026).
- JX Advanced Metals plans JPY 120 billion through FY2030 to raise InP substrate capacity 7 to 10 times its FY2025 level at two Ibaraki plants (TrendForce, June 2026).

### Export controls
China's Ministry of Commerce put indium phosphide, trimethylindium and triethylindium under export licensing on 4 February 2025 (Announcement No. 10 of 2025). The 2023 gallium and germanium controls did not cover InP, though they listed indium gallium arsenide. AXT's licence portal opened in March 2025; processing took about 45 business days in July 2025, then about 60 on its October 2025 and February 2026 calls; it blamed fewer permits than expected for a Q4 2025 revenue shortfall. Photodiodes are also grown on InP, so licensing reaches the receive side as well.

### Why switching is slow
Wafer-supplier changes require long qualification cycles at laser makers, and new substrate and epi plants take two to three years. AXT reserved InP capacity for Lumentum through 31 December 2031 against two $43.5 million deposits (July 2026); Coherent calls InP its main internal supply constraint.`,
deep:`### Crystal growth
InP melts at about 1,062 C and phosphorus dissociates strongly there, with a vapour pressure of tens of atmospheres. Crystals are therefore grown by liquid-encapsulated Czochralski in high-pressure puller (or by vertical gradient freeze or vapour-controlled variants) under boric oxide encapsulation. Mechanically, InP is softer and more brittle than GaAs or silicon, so wafers are smaller (2 to 4 inches dominate, 6-inch is emerging) and yield loss from cracking and dislocations is significant. Semi-insulating substrates (iron-doped) serve high-speed electronics and photodiodes, while n- and p-type (sulphur- and zinc-doped) serve lasers. A published price of about $5,000 for an average 6-inch wafer, after a 250% rise, comes from an unattributed line in Mining.com and has not been confirmed by producers.

### Device chain
Epi houses grow InGaAsP/InGaAlAs quantum wells by MOCVD for EMLs (electro-absorption modulated lasers: DFB laser plus integrated modulator) and for CW lasers feeding silicon-photonic modulators. Lasers are the scarce part of a 1.6T optical module, which needs several per module, so wafer area per transceiver is not trivial. Photodetectors for 200G/lane receivers are also InP-based (InGaAs absorbing layers).

### Chokepoints and responses
The concentration is in substrate making (few firms, high-purity indium and phosphorus, specialist crystal growth) rather than in raw indium alone. The licensing regime applies to the wafer itself and its precursors, TMI and TEI, used in MOCVD. AXT's operations sit in Beijing, with licence portal and timelines as described above; its 10-Q (August 2026) says it can reasonably expect US permits to be granted eventually but timing is uncertain. Sumitomo says China's controls had no production impact and uses much of its output internally; Japan's JX is scaling. Chinese challengers are seeking export approvals, but overseas shipments are expected to be limited.

### Substitution and architecture
Alternatives (silicon photonics with heterogeneously integrated lasers, GaAs lasers at 850 nm for short reach, quantum-dot lasers on silicon) shift or reduce InP use but none eliminate it for 1.3/1.55 micrometre sources in the near term. CPO changes where lasers are placed and typically adds external laser sources, which still need InP.`}
});

N({id:'nd-fiber', parent:'network', ord:50, title:'Optical fibre for AI data centres', short:'Glass fibre is drawn from germanium-doped silica preforms; AI clusters need far more of it per rack, and a global shortage is forecast to last to 2028.', tags:'optical fibre fiber preform germanium Corning YOFC Fujikura shortage hollow-core ribbon single-mode multimode',
levels:{
simple:`Optical fibre is a hair-thin strand of glass that carries light over distance. Inside an AI data centre it connects switches to switches and racks to racks, and an AI cluster uses many times more fibre than an ordinary rack of CPU servers.

To make it, a manufacturer builds a glass rod called a preform, whose centre is silica doped with a little germanium so that light stays trapped in the core. The preform is heated to about 2,000 degrees Celsius and stretched into fibre kilometres long, coated with plastic, and cabled.

AI demand has caught the industry short. TrendForce (October 2026) estimates 2026 demand at 577 million fibre-kilometres with a shortfall of 180 million, factories at 92 percent utilisation and inventory down to a month; it expects shortage until at least 2028. Chinese state media say China holds about 70 percent of global preform and fibre capacity (not independently verified).`,
grad:`### How fibre guides light
A single-mode fibre has a core about 9 micrometres across surrounded by cladding with slightly lower refractive index. Germanium dioxide raises the core's index, so light is totally internally reflected and propagates with loss near 0.2 dB/km at 1,550 nm. Multimode fibre, with a 50 micrometre core, is used for short links with VCSELs (see [[nd-gaas]]); single-mode serves longer links with InP lasers (see [[nd-inp]]).

### Manufacturing
Fibre starts with a preform made by vapour deposition (OVD, VAD, MCVD or PCVD), in which silicon tetrachloride and germanium tetrachloride react to deposit glass layers. The preform is drawn in a tower at about 2,000 C into 125 micrometre fibre, coated, and tested. Preform capacity is the bottleneck, and new preform capacity takes 18 to 24 months to build (TrendForce).

### Why AI uses more
AI back-end networks use a high port count per GPU and dense two- and three-tier topologies (see [[fat-tree-rail]]); optical transceivers, patch panels and building-to-building links add up. Ribbon and high-density cable needs rose, with ribbon fibre lead times above 60 weeks according to reporting around Corning's January 2026 comments, although Corning's CEO said there is enough fibre in the world to meet demand.

### Supply picture
TrendForce estimates 2026 spot prices at 2.8x to 5x above 2025 (an estimate). Corning plans to expand its Hickory, North Carolina plant under its Meta deal (up to $6 billion, January 2026); NVIDIA-backed plants in North Carolina and Texas are not expected before 2027. YOFC in Wuhan is reported by state media to hold 80% to 90% of high-end G.654.E fibre. Fujikura committed 300 billion yen to raise high-density cable capacity up to threefold, with no schedule (March 2026).

### Germanium
The Fiber Broadband Association (October 2026) says preform making uses about 35% of world germanium and that China supplies an estimated 60% to 68%. China has licensed germanium exports, including germanium tetrachloride, since 1 August 2023; its December 2024 US ban is suspended.`,
deep:`### Process detail
In OVD (outside vapour deposition, Corning) soot is deposited on a rotating target rod and sintered to dense glass; VAD (Japanese manufacturers) deposits axially; MCVD and PCVD deposit inside a tube. Germanium is added as GeCl4 and fluorine (or boron) can be added to lower the index of the cladding. Glass purity must keep hydroxyl (OH) levels at the ppb level to avoid the water absorption peak near 1,383 nm, which is why modern fibres are "low water peak". Draw towers control diameter to about 0.1 micrometre and apply dual-layer acrylate coatings cured with UV.

### Product classes
Standard single-mode (G.652.D), bend-insensitive (G.657) for dense cabling, large-effective-area ultra-low-loss (G.654.E) for long-haul terrestrial routes, multimode OM3/OM4/OM5 for short intra-rack links, and multi-core or hollow-core as emerging options. For data centres the changes are density (more fibres per duct, 200-micrometre coatings) and connectors (MPO, very-small-form-factor).

### Capacity economics
Preform capacity is capital-intensive and its output is flexible only slowly; fibre draw can be added faster than preform lines, but it is preform output that sets global fibre-km. Plants running at 92% utilisation and a month of inventory leave no buffer for demand shocks (TrendForce). Additions announced by Corning, Fujikura and Chinese makers (YOFC, others) bring new supply in 2027 and beyond.

### Hollow-core fibre
Chinese companies showed a hollow-core fibre at OFC in March 2026 reporting 31% lower latency (state media). Light in air travels about 47% faster than in glass, which matters for latency-sensitive links, but industry views it as too niche to challenge standard fibre near term (CRU, OFC 2026).

### Trade and mineral exposure
China holds a large share of preform and fibre capacity (about 70% according to state media, not independently verified) and of germanium supply, so fibre supply chains have a dual exposure: product and the dopant precursor. Corning's CEO said in January 2026 that there is enough fibre in the world to meet demand even as ribbon lead times stretched, which highlights that the shortage is partly a mix and format issue.`}
});

N({id:'nd-switchasic', parent:'network', ord:51, title:'Switch chips for AI networks', short:'The Ethernet and InfiniBand switch ASICs from Broadcom, NVIDIA, Marvell and Cisco now reach 102.4 Tbps, and Ethernet has overtaken InfiniBand in AI back-end networks.', tags:'switch ASIC Tomahawk Jericho Spectrum-X Quantum Silicon One 102.4 Tbps Ethernet InfiniBand radix SerDes',
levels:{
simple:`A network switch is a traffic controller that takes in data on many ports and sends each packet out the right one. In an AI cluster, thousands of GPUs must exchange data constantly, so the switches' speed decides how fast the whole cluster trains.

The brains of a switch is a single chip, the switch ASIC. Broadcom's Tomahawk 6 handles 102.4 terabits per second on one 3-nanometre chip; NVIDIA's Spectrum-X Ethernet and Quantum-X InfiniBand (Ethernet and InfiniBand are the two main networking standards for AI clusters), Cisco's Silicon One G300 (announced February 2026) and Marvell's chips are all in the same class.

Ethernet has now overtaken InfiniBand in AI back-end networks, according to Dell'Oro analyst estimates (The Register, June 2025). All the leading vendors design in the United States and have the chips made at foundries.`,
grad:`### What the chip does
A switch ASIC receives packets, looks up the destination, buffers when ports contend, and forwards. Capacity is the total bandwidth across ports; the number of ports (radix) is capacity divided by per-port speed. 102.4 Tbps can be 64 ports of 1.6 Tbps or 512 lanes of 200 Gb/s, so the chip's SerDes dominate its area and power (see [[serdes]]). A higher radix flattens the network: fewer tiers, fewer switches and optics, and lower latency (see [[bisection-bandwidth]] and [[fat-tree-rail]]).

### Vendors and generations
- Broadcom: Tomahawk 6 (BCM78910, 102.4 Tbps, 3 nm) for scale-out; Jericho-3AI for AI fabrics.
- NVIDIA: Spectrum-X Ethernet and Quantum-X InfiniBand; Spectrum SN6810 is a single-ASIC 102.4 Tbps design.
- Cisco: Silicon One G300, 102.4 Tbps, announced 10 February 2026.
- Marvell: also in this class.
All of the leading vendors design in the US and fabricate at foundries.

### Ethernet versus InfiniBand
InfiniBand offered a lossless, credit-based fabric from NVIDIA (Mellanox), while Ethernet with RoCE and adaptive routing, and the Ultra Ethernet transport (see [[ultra-ethernet]]), now offers comparable performance with a multi-vendor ecosystem (see [[infiniband-vs-ethernet]]). Dell'Oro's Sameh Boujelbene estimated that Ethernet overtook InfiniBand in AI back-end networks in 2025. Ethernet data-centre switch sales exceeded $8 billion in 3Q25, more than twice three years earlier, with Arista the overall leader and NVIDIA, Accton and Celestica gaining share (Dell'Oro, December 2025).

### Dependencies
A switch chip needs leading-edge foundry capacity, advanced packaging for large dies, high-speed SerDes IP, and optics for the front panel (see [[nd-fiber]], [[transceivers-800g-1p6t]]). Co-packaged optics integrates optical engines beside the ASIC (see [[cpo]]).`,
deep:`### Architecture
Modern switch ASICs are shared-buffer, cut-through devices with a programmable or fixed-function pipeline, hardware load balancing (dynamic or per-packet spraying), congestion signalling (ECN, PFC and newer telemetry) and on-chip collective offload in some designs. Tomahawk-class silicon prioritises raw bandwidth and radix, Jericho-class adds deep buffers and routing scale, and NVIDIA's designs integrate with its NICs, in-network compute and its software stack. Tile- or chiplet-based layouts separate SerDes tiles from the core; at 102.4 Tbps designers use 200 Gb/s PAM4 lanes (see [[si-224g-channel]]), and next-generation 400G-per-lane SerDes is the following step.

### Why leadership concentrates
Developing a 100 Tbps-class ASIC requires teams that master SerDes, packet processing, and large-die physical design on 3 nm or beyond, at design costs that reward large volumes (see [[design-cost-economics]]). Hyperscalers buy merchant silicon in volume, with Broadcom the leading Ethernet merchant vendor and NVIDIA bundling switches with GPUs.

### System implications
Chip bandwidth sets rack-level topology: a 102.4 Tbps chip can replace several 51.2 Tbps switches in a two-tier cluster and reduces optics count per GPU. But front-panel bandwidth at this level raises power density and cooling demands, and pushes towards CPO (see [[cpo]]) and linear-drive optics (see [[dsp-vs-lpo]]).

### Supply notes
These chips are fabricated at TSMC and similar foundries on leading-edge nodes and are packaged with advanced technologies when die size demands it. They compete for the same foundry and packaging capacity as accelerators. Because all leading vendors are US designers, the pinch points are foundry access, SerDes and optics rather than a specific material.

### Radix, tiers and cost
Because each doubling of switch capacity roughly halves the number of boxes needed for a given cluster, the generation of ASIC in use shapes the optics bill: a 51.2 Tbps chip supports 64 ports at 800G, while a 102.4 Tbps chip supports 64 ports at 1.6T or 128 at 800G, so a cluster of a given size can drop a tier. Moving to the new generation depends on 1.6T optics being available in volume (see [[nd-inp]] for the laser substrate those modules rely on), which is why switch silicon, SerDes and transceivers must ramp together.`}
});
N({id:'nd-nuclear', parent:'power', ord:52, title:'Nuclear power for data centres', short:'Hyperscalers are contracting existing plants, restarts, uprates and future reactors for firm carbon-free power; restarts and uprates come first, new reactors mostly after 2030.', tags:'nuclear power data centre PPA Constellation Vistra Talen TerraPower Oklo Kairos X-energy SMR restart uprate Crane Meta Microsoft Amazon Google',
levels:{
simple:`AI campuses need electricity around the clock. Nuclear plants produce a steady output day and night without burning fossil fuel, which makes them attractive to data-centre builders who want reliable, carbon-free power.

Deals so far come in three kinds. First, existing plants sell power directly: Talen's Susquehanna plant in Pennsylvania to Amazon (up to 1.92 gigawatts through 2042) and Constellation's Clinton plant in Illinois to Meta (1,121 megawatts from June 2027). Second, shut-down reactors are restarted: Three Mile Island Unit 1, renamed Crane, 835 megawatts, with a 20-year Microsoft contract and a 2027 restart target. Third, new reactors are ordered ahead of time: Meta's January 2026 package is up to 6.6 gigawatts by 2035, including TerraPower and Oklo; Google signed with Kairos and Amazon with X-energy.

Restarts and uprates (squeezing extra output from existing reactors) arrive first. New reactors mostly arrive after 2030.`,
grad:`### Why nuclear suits data centres
A reactor runs at capacity factors above 90%, matching the flat, high load of AI training and inference. It is carbon-free, and a site already has transmission. Intermittent sources need storage or backup to match that profile; gas is firm but emits and has a turbine queue (see [[nd-turbines]]).

### The deal types
1. **Power purchase agreements from existing plants.** Talen's Susquehanna (Berwick, PA) has an Amazon PPA for up to 1.92 GW through 2042, full volume by 2032 (Talen, June 2025). Constellation's Clinton (IL) has a 20-year Meta agreement for 1,121 MW from June 2027 plus a 30 MW uprate (Constellation, June 2025).
2. **Restarts.** Crane Clean Energy Center (Three Mile Island Unit 1, Middletown PA), 835 MW, has a 20-year Microsoft PPA with Constellation; restart is targeted for 2027, although the grid operator's studies may push timing.
3. **Uprates and extensions.** Meta's January 2026 package includes Vistra (over 2.1 GW from Perry and Davis-Besse plus 433 MW of uprates across both plants and Beaver Valley).
4. **New reactors.** TerraPower (two Natrium units of up to 690 MW from as early as 2032, with rights to up to six more producing 2.1 GW by 2035) and Oklo (up to 1.2 GW from as early as 2030) in Meta's package, totalling up to 6.6 GW by 2035; Google-Kairos for up to 500 MW through 2035 with a first reactor targeted for 2030 (Google, October 2024); Amazon's October 2024 commitment to help deploy up to 5 GW of X-energy SMR capacity by 2039.

### What constrains it
Existing capacity is limited; restarts are finite; uprates add tens to hundreds of megawatts; and new designs must complete licensing and construction and secure fuel, including high-assay low-enriched uranium for many advanced designs (see [[nd-enrich]]). Many deals are "front-of-meter" arrangements that change how the plant's output is allocated on the grid, which is why regulators examine whether co-located load shifts costs onto other customers.`,
deep:`### Why timing differs by deal type
An existing plant's PPA changes who receives its output rather than adding supply, so it helps the buyer's carbon accounting and price certainty but not the grid's adequacy; restarts and uprates add actual megawatts quickly because the license and site exist. New reactor designs (high-temperature gas, sodium-cooled, light-water SMRs) face first-of-a-kind construction risk, NRC licensing, supply-chain build-out and, for many, fuel not yet in commercial production at scale. The deals' dates (2030 for Oklo and Kairos at earliest, 2032 for TerraPower's first units) are targets, and the shared pattern is "restarts and uprates first, new reactors mostly after 2030".

### Technology contrasts
- **Large light-water reactors** (the existing fleet) use 3 to 5% enriched uranium, and have the deepest supply chain.
- **Sodium-cooled Natrium (TerraPower)** pairs a fast reactor with molten-salt thermal storage to flex output; it needs HALEU.
- **Kairos (fluoride-salt-cooled, pebble fuel)** and **X-energy (high-temperature gas, TRISO pebbles)** also need HALEU-class fuel.
- **Oklo** proposes compact fast reactors using HALEU and recycled fuel.
The fuel dependence ties these projects to the enrichment bottleneck (see [[nd-enrich]]).

### Grid interaction
Siting a data centre at a plant ("co-location") avoids some transmission but takes the plant's output away from the grid, and regulators have scrutinised such arrangements. A reactor can also back up a campus connected to the grid. In PJM and elsewhere, interconnection studies for restarts and large loads set the real timing (see [[interconnection-queues]]).

### Scale
Meta's package of up to 6.6 GW by 2035 is large against a single gigawatt campus (see [[gw-campus]]), but small against projected AI demand; nuclear is a contributor to the firm supply needed, alongside gas and storage (see [[onsite-generation]], [[nd-grid]]).

### Where this sits in the supply web
Nuclear power is bounded upstream by fuel (conversion, enrichment, fabrication), by large forgings and components for new builds, and by licensing and skilled labour. The fuel step is covered in the next node, because enrichment, not mining, is currently the concentrated link.`}
});

N({id:'nd-enrich', parent:'power', ord:53, title:'Uranium enrichment', short:'Enrichment raises U-235 from 0.7% to 3-5% for power reactors and up to 20% for advanced reactors; Rosatom holds about 43% of world capacity.', tags:'uranium enrichment SWU centrifuge Rosatom Urenco Orano CNNC HALEU LEU Centrus General Matter UF6',
levels:{
simple:`Natural uranium is mostly U-238, which does not sustain a chain reaction well. Only 0.7 percent is U-235, the useful form. Most power reactors need fuel with 3 to 5 percent U-235, and many advanced reactors planned for data centres need up to 20 percent, known as HALEU. Raising the U-235 share is enrichment.

The job is done by spinning uranium hexafluoride gas in thousands of fast centrifuges that slightly separate the lighter U-235 from the heavier U-238. Capacity is measured in separative work units (SWU).

Four operators hold nearly all the world's capacity. Russia's Rosatom has about 43 percent (WNA, 2025, computed), Urenco (UK, Netherlands, Germany, US) about 25 percent, China's CNNC about 20 percent and France's Orano about 11 percent. Russia supplied 26 percent of US enrichment purchases in 2025. Western expansion is under way but slow.`,
grad:`### The physics and the unit
Natural uranium contains 0.711% U-235. In a gas centrifuge, UF6 gas is spun so that the heavier U-238 molecules concentrate toward the wall; the mass difference between 235UF6 and 238UF6 is under 1%, so each machine produces a very small separation and many are chained in cascades. The work is measured in SWU. As a rule of thumb, producing 1 kg of 4.5% enriched fuel with 0.25% tails takes about 7 SWU and about 9 kg of natural uranium feed (a calculation from the standard separative-work formula).

### Capacity (2025, WNA table)
Of about 68 million SWU a year of world capacity, Rosatom has 29,133 thousand (42.8%), Urenco 25.4%, CNNC 20.3% (an assumption that China's capacity matches its domestic reactor fleet; WNA's text puts CNNC nearer 9 million SWU a year), Orano 11.0%, others 0.5%.

### US dependence
US reactor operators bought about 13 million SWU in 2025, of which 23% was US-origin, 26% Russian, 18% French, 14% British and 8% Dutch (EIA, August 2026). The US banned Russian low-enriched uranium imports from 11 August 2024, with DOE waivers until 1 January 2028 and the prohibition running to 31 December 2040. Russia in turn restricted enriched-uranium exports to the US in November 2024, exempting one-off licences, and extended the restriction to 31 December 2027 (Decree No. 1516, October 2025).

### Expansion
- Urenco USA (Eunice, New Mexico): 4.3 million SWU a year with about 700,000 SWU being added (sixth of eight cascades online October 2026, completion 2027); authorised in September 2025 to enrich up to 10% (LEU+). A larger expansion has first output in 2032.
- Orano: Tricastin extension from 2028 (+2.5 million SWU, complete by 2030); Oak Ridge project (DOE $900 million, January 2026; NRC application accepted May 2026).
- General Matter at Paducah (licence application September 2026).
- Urenco Capenhurst, UK: a HALEU facility planned, up to 27 tonnes a year.

### HALEU
Russia was the only commercial HALEU source as of 2022 (Columbia CGEP). Centrus now produces it at small scale and signed supply contracts with X-energy (August 2026), Radiant and Antares (September 2026).`,
deep:`### Why enrichment is concentrated
A centrifuge plant is capital-intensive, uses long-lived rotating machinery (carbon-fibre rotors spinning at several hundred metres per second at the tip), and has historically been tightly tied to nuclear-weapons nonproliferation controls, so only a few states and consortia built it. Cascades take years to build and commission, and a plant needs a long-term offtake contract before investors fund it. Russia kept investing in capacity while Western expansion was modest after the Cold War, leaving Rosatom with the largest share (about 43% of 2025 world capacity). Urenco is a UK-Dutch-German consortium with a US plant; Orano's Georges Besse II (Tricastin, France) has about 7,500 thousand SWU a year, about 11% of world capacity.

### Product tiers
- **LEU** (below 5%): the fuel for the existing light-water fleet.
- **LEU+** (5 to 10%): lets reactors run longer cycles or accept accident-tolerant fuels; Urenco USA was authorised up to 10% in September 2025.
- **HALEU** (above 5% and below 20%): needed by many advanced designs, including those in data-centre deals (see [[nd-nuclear]]). HALEU needs different cascade configurations, different transport packaging and criticality-safety licensing, and a separate fuel-fabrication step (TRISO or metallic fuel), so supply is a chain of new facilities rather than a single plant.

### Sanctions mechanics
US restrictions on Russian LEU run to 2040 with waivers through 2027; Russia's counter-restriction runs to the end of 2027 with one-off licences. The net effect is a market where Russian supply is declining in the US but not in Europe or Asia, and where Western capacity growth is back-loaded: much of the new Western capacity (Orano 2028, Urenco US larger expansion 2032, General Matter) lands after the window in which today's contracts will be filled.

### Uncertainty
CNNC's share is computed on an assumption (capacity equal to domestic reactor fleet needs), while WNA's text suggests lower declared capacity, so the 20% figure is an upper estimate. Share-of-capacity and share-of-US-purchases (26% Russian) are different measures.

### The SWU arithmetic of expansion
Because a cascade's output scales with the number of machines, adding capacity is predictable but slow: a 1 million SWU a year expansion is thousands of centrifuges plus buildings, UF6 handling, and a licence. With US reactors buying about 13 million SWU in 2025, even a 700,000 SWU addition is about 5% of annual US need, which is why the supply plans that matter are the larger ones due in 2028-32.`}
});

N({id:'nd-turbines', parent:'power', ord:54, title:'Large gas turbines for AI power', short:'Three makers control about two-thirds of global gas-turbine capacity, and delivery slots are booked into 2029-31, making turbines a key limit on new firm power.', tags:'gas turbine GE Vernova Siemens Energy Mitsubishi Heavy combined cycle backlog slot reservations frame turbine Brayton',
levels:{
simple:`A gas turbine is a jet engine bolted to a generator. It burns natural gas to spin a shaft and make electricity, and if its hot exhaust is used to make steam for a second turbine, the combined plant converts a high share of the gas energy into power. Gas plants are the main way to add large amounts of firm (always-available) power quickly, so AI campuses and utilities are ordering them.

The big machines are made by just three companies: GE Vernova (US), Siemens Energy (Germany) and Mitsubishi Heavy Industries (Japan). Together they hold about two-thirds of global gas-turbine manufacturing capacity, rising to about 70 percent by 2030 (BNEF, September 2026).

Delivery slots for large machines already stretch to 2029-2030 (Turbomachinery, September 2026), and suppliers ask for advance, non-refundable reservation payments. A turbine ordered today may be several years from running.`,
grad:`### How the machine works
A gas turbine is a Brayton-cycle engine: a compressor raises air pressure, fuel burns in the combustor, and hot gas expands through turbine stages that drive both the compressor and a generator. Efficiency rises with turbine inlet temperature, which in modern H- and J-class machines exceeds the temperature at which the blade alloys would melt, so blades are cooled with internal air passages and coated with ceramic thermal barriers. In combined-cycle mode the exhaust heat drives a steam turbine, giving plant efficiencies above 60%.

### Supply
GE Vernova (Greenville, South Carolina): 116 GW of gas equipment backlog and slot reservations at Q2 2026 (53 GW backlog plus 63 GW of slot reservations that are not firm orders), capacity about 20 GW a year from Q3 2026, planned to reach 24 GW in 2028 and 30 GW by 2030. Siemens Energy: 69 GW gas-turbine backlog, expanding blade and vane production in Tampa and combustion systems in Budapest. Mitsubishi Heavy (Takasago): 35 GW backlog, most slots booked for 2027-28, with a plan to double capacity (Bloomberg, 2025). Dividing GE's 116 GW by 20 GW a year gives about 5.8 years of output (derived).

### Why capacity is hard to add
The binding constraint is hot-section parts, the cast blades and vanes (see [[nd-turbine-castings]]), plus large forgings, skilled assembly and test cells. A manufacturer expanding capacity must also expand its supplier base in step. Delivery slots reach 2029-30 and customers book four to five years ahead; the suppliers now require non-refundable reservation payments.

### What buyers do
Developers use smaller aeroderivative turbines and reciprocating engines, fuel cells, or refurbished units to bridge, accepting lower efficiency for earlier power (see [[onsite-generation]] and [[backup-gensets]]). Some turbines face their own issues with AI load swings (see [[load-swings]]).`,
deep:`### Technical drivers of concentration
Large frame turbines (roughly 300 to 500 MW in combined cycle blocks) have decades of accumulated design, test and field data. The core know-how is aerothermal design of the hot section, combustion systems (low NOx at high firing temperature), materials and coatings, and validated control software. Qualification of a new frame needs full-scale test beds and accumulated operating hours; reliability expectations are for decades of service with interval maintenance. These barriers explain why three companies (with about two-thirds of capacity per BNEF) dominate and why new entrants are small or limited to smaller classes.

### The supply chain beneath
- **Castings**: single-crystal and directionally solidified nickel-superalloy blades and vanes, ceramic cores, thermal barrier coatings (yttria-stabilised zirconia). Few foundries can cast them at the required precision (see [[nd-turbine-castings]]).
- **Forgings**: discs and shafts of large turbines.
- **Controls and combustion**: proprietary to each maker.
- **Heat-recovery steam generators and steam turbines** for combined cycle.

### Reservations versus orders
GE Vernova's 116 GW figure mixes a firm backlog with slot reservations, which are not firm orders; the distinction matters because reservations can fall away if projects stall, while the same turbines can then be re-allocated to others. Output growth (20 GW/yr to 30 GW/yr by 2030) is the pacing variable for new gas capacity worldwide, not only for data centres.

### Interactions with AI load
AI training generates fast load swings of hundreds of megawatts, and onsite plants must handle them without tripping or torsional damage; operators use batteries or other smoothing (see [[load-swings]], [[bess-storage]]). Behind-the-meter gas plants may be built without grid interconnection but face air-permit constraints and gas supply logistics (see [[onsite-generation]]).

### Limits of the public data
Backlog numbers are company-reported, use different definitions, and mix categories (new units, upgrades, reservations). Developers' accounts of reservation requirements are anecdotal. The aggregate conclusion that large-frame capacity is booked into the 2029-31 range is consistent across sources.

### Efficiency and fuel flexibility
Larger frames reach combined-cycle efficiency above 60%, while smaller aeroderivative units are less efficient but ship sooner and start faster. Modern combustors can burn some hydrogen blend, though most AI-campus plans assume natural gas, so pipeline capacity and air permits join the turbine as practical limits.`}
});

N({id:'nd-turbine-castings', parent:'power', ord:55, title:'Turbine blade and vane castings', short:'Hot-section airfoils are investment-cast from nickel and cobalt superalloys by a few foundries; casting capacity limits how fast turbine makers can raise output.', tags:'turbine blades vanes investment casting superalloy single crystal Howmet Precision Castparts Doncasters hot section thermal barrier coating',
levels:{
simple:`Inside a gas turbine, the first rows of blades sit in gas hotter than the melting point of the metal they are made from. They survive because they are cast as a single crystal of a nickel-based superalloy, riddled with tiny internal cooling channels, and coated with a ceramic layer. Making them is a specialised craft called investment casting: a wax model is coated in ceramic, the wax is melted out, and molten metal is poured into the shell.

Only a few foundries in the world can make these parts at the required precision (Turbomachinery, September 2026). Howmet says it holds more than half of the global market for industrial gas-turbine blades (company statement, August 2026).

These foundries have become the tightest point in the turbine supply chain. Howmet's CEO said a casting machine committed in August 2026 would arrive in August 2028 at the earliest.`,
grad:`### Why castings are special
Turbine inlet temperatures in modern machines exceed the melting range of nickel superalloys. Blades survive through three things working together: the alloy (nickel- and cobalt-based, with rhenium and other elements in advanced grades), internal and film cooling through intricate passages produced by ceramic cores in the casting, and thermal-barrier coatings. First-stage blades and vanes in the hot section are cast as directionally solidified or single-crystal parts, which removes grain boundaries that creep at high temperature.

### The process
1. A wax pattern of the blade, including core, is made.
2. The pattern is dipped repeatedly in ceramic slurry to form a shell.
3. Wax is melted out, the shell fired.
4. Molten superalloy is poured under vacuum and withdrawn from a heated furnace in a controlled way, so that a single crystal grows.
5. Shell and core are removed, the part inspected (X-ray, dimensional scan), machined and coated.
Yield loss from casting defects is a major cost factor, which is why capacity is measured in qualified machines and trained workers, not just furnaces.

### Concentration
Howmet states it holds more than 50% of the global market for industrial gas-turbine blades (Q2 2026 earnings call, 13 August 2026); this is a company claim and a lower bound. Chinese broker research puts Precision Castparts and Howmet together above 70%, relayed second-hand. Turbomachinery Magazine (September 2026) calls hot-section blades and vanes "one of the tightest constraints in the gas turbine supply chain" and says only three or four foundries worldwide have historically cast them to the precision required. Other names include Doncasters, with industrial airfoil sites in the UK, Germany and Alabama. Sites listed by Howmet for industrial gas-turbine and aerospace castings include Hampton, Virginia and Nomi, Japan.

### Capacity mismatch
GE Vernova reported 116 GW of gas-equipment backlog and slot reservations at Q2 2026 and plans output rising from 20 GW a year to 30 GW in 2030 (see [[nd-turbines]]); a casting machine ordered in August 2026 arrives in 2028 at the earliest.`,
deep:`### Metallurgy and why replication is hard
Single-crystal superalloys such as the later-generation rhenium-containing grades rely on a gamma-prime precipitate-strengthened nickel matrix. Strength and creep life depend on grain structure, composition, and heat treatment, and the casting furnace must hold steep thermal gradients to grow one crystal without stray grains, freckles or slivers. Large industrial turbine blades are bigger than aerospace airfoils, so growing defect-free crystals in the furnace is more difficult and yields are lower. The ceramic cores that form cooling channels must survive casting and then be leached out, with dimensional accuracy of tens of micrometres.

### Who casts
Howmet (including sites at Hampton, Virginia and Nomi, Ishikawa), PCC Airfoils (Precision Castparts, Bedford Heights, Ohio), Doncasters (UK, Germany, Alabama) and smaller foundries; Chinese casters such as Anhui Yingliu (Hefei), whose reports name Siemens Energy, Baker Hughes and Ansaldo among customers, are reported to be taking more Western casting work, though the direct import share is small. China supplied 4.3% of the value of US imports of HS 841199 (parts of gas turbines and turbojets) in 2025 (UN Comtrade; $182.9m of $4,227m), a mixed code including aerospace, and it says nothing about Chinese content inside goods from other countries.

### Capacity lead times
The relevant units are vacuum casting furnaces and the people to run them. Howmet's CEO said a machine committed in August 2026 would arrive in August 2028 at the earliest. Capacity expansion at the turbine makers (GE from 20 GW to 24 GW in 2028 and 30 GW in 2030) thus depends on foundries adding machines two years in advance. SpaceX is building a blade-and-vane foundry in Bastrop, Texas; the start date is not public and Elon Musk's claim that it could bring turbines online sooner is his own.

### Materials dependencies
Superalloys use nickel, cobalt, chromium, tungsten, tantalum and rhenium, and thermal-barrier coatings use yttria-stabilised zirconia. Yttrium is on China's April 2025 rare-earth export list; whether this is a hidden dependency for turbine makers has not been checked here.

### Interpretation
Capacity, not share, is the constraint: the figures that exist are claims about share and anecdotes about delivery time, so the right inference is "a few foundries, long expansion time" rather than a precise bottleneck estimate.`}
});

N({id:'nd-ccl', parent:'pcb-laminates-layers', ord:50, title:'Copper-clad laminate: the board stock for AI servers', short:'Glass-and-resin sheets clad in copper foil are etched into the boards of AI servers and switches; Elite Material leads, and the top low-loss grades are mostly non-Chinese.', tags:'CCL copper clad laminate Elite Material Shengyi Kingboard Nan Ya ITEQ TUC Panasonic Doosan M7 M8 M9 low loss PCB Prismark',
levels:{
simple:`A printed circuit board starts as a flat sheet called copper-clad laminate, or CCL: layers of woven glass cloth soaked in resin, pressed together with a thin copper foil on one or both sides. The copper is then etched into wires. Almost all electronics begins this way.

For ordinary boards the resin is common epoxy. But signals inside AI servers and switches run at tens of gigahertz, and ordinary resin absorbs too much of the signal. So AI boards use special low-loss laminates, sold in industry classes called M7, M8 and now M9, with NVIDIA certifying the suppliers of the newest class.

The market was about $18.7 billion in 2025 (Prismark via Commercial Times). Elite Material (Taiwan) was the largest with 16.2 percent, then Shengyi (China) at 13.2 percent and Kingboard (Hong Kong) at 12.4 percent. But for the top AI grades, Taiwanese, Japanese and Korean firms dominate and the three leading mainland makers hold only 8.3 percent.`,
grad:`### Structure
CCL is a composite: glass cloth (see [[nd-tglass]] for the low-expansion variety), resin, fillers and copper foil. The dielectric properties of resin and glass set signal loss; the foil's surface roughness sets additional loss at high frequency, which is why rough copper is replaced by very smooth foils (see [[pcb-laminates-layers]]). Resin families range from epoxy (FR-4) to modified polyphenylene ether and hydrocarbon systems for M7-M8-class, and PTFE for the highest frequencies.

### Market size and shares
Prismark's 2025 ranking, as reported by Commercial Times (August 2026): Elite Material 16.2% (up 3 points), Shengyi 13.2%, Kingboard 12.4%, on a market of $18.7 billion in 2025 (up 24.4%), excluding mass laminate. In 2023 the top ten held 75% and the top four (Kingboard, Shengyi, EMC, Nan Ya) about 48%. Four Taiwanese firms (EMC, Nan Ya, ITEQ, TUC) held 34.4% in 2025. The paywalled Prismark data is seen only through press reports.

### The high end
For AI-grade high-frequency, high-speed laminate, the three leading mainland makers together hold 8.3% (Prismark via 36Kr), while TUC, ITEQ, Taiwan's EMC, Panasonic and Doosan together exceed 60%. SemiVision names EMC, TUC, ITEQ, Doosan and Panasonic as the M8-generation core group. Shengyi is the only mainland maker reported through NVIDIA's M9 certification.

### Why concentration at the top
Qualification with board makers and system vendors is slow because laminate affects loss, reliability and manufacturability across layers. Customers specify the material in the reference design, so qualified materials are effectively locked in for a platform generation.

### Southeast Asia link
Board plants in Southeast Asia take much of their laminate from China (ChinaTalk research on UN Comtrade HS 741021, 2025: China was 60% of Thailand's laminate imports and 29% of Malaysia's).`,
deep:`### Electrical physics
Insertion loss in a stripline has two main terms: dielectric loss (proportional to frequency times the dissipation factor Df and the square root of the dielectric constant) and conductor loss (set by skin depth, about 0.66 micrometres in copper at 10 GHz and about 0.3 micrometres near 50 GHz, so surface roughness of a micrometre or more matters). A 224 Gb/s PAM4 lane has a Nyquist frequency near 56 GHz, which is why dissipation factor and foil profile are specified together (see [[si-224g-channel]]). Standard FR-4 has Df around 0.02; top low-loss grades are roughly an order of magnitude lower. Foil grades progress from standard to very-low-profile (VLP), hyper-very-low-profile (HVLP1-4), with reverse-treated and carrier foils.

### Resin and glass
M7/M8-class laminates replace epoxy with PPE blends, hydrocarbon resins or BMI-modified systems, with low-Dk glass cloth styles (such as NE-glass or quartz fibre for the most demanding uses) and filled with low-loss silica. Thermal performance (high glass transition, low z-axis expansion) matters for 20- to 40-layer boards with many reflow cycles. The resin and glass chemistries are proprietary and tuned to each maker's press and cure cycles.

### Industry structure
Volume-grade laminate is a large Chinese industry (Kingboard, Shengyi, with Nan Ya in Taiwan); AI-grade laminate is a different, smaller market where Taiwanese (EMC, TUC, ITEQ), Japanese (Panasonic) and Korean (Doosan) firms have the qualifications. Prismark shows EMC gained three points of total share in 2025 as AI board demand rose. The figures come via secondary reporting; the 2024 ranking reported in a brokerage repost is consistent with the 2025 figures.

### Dependencies
Laminates depend on glass cloth (a Nittobo-dominated segment for the most demanding grades), copper foil, resin chemicals and fillers. A shortage of one of these affects the entire board chain, including boards for switches (see [[nd-switchasic]]) and compute trays (see [[nd-odm]]).

### Interpretation caution
Because shares come from industry-research summaries and differ by definition (volume versus AI-grade, revenue versus area), the claim "non-Chinese concentration at the top" is robust in direction but not in the exact percentages.`}
});

N({id:'nd-mlcc', parent:'module', ord:51, title:'MLCC capacitors for AI boards', short:'Hundreds of thousands of multilayer ceramic capacitors decouple the power rails of one AI rack; Murata and Samsung Electro-Mechanics supply most AI-grade parts.', tags:'MLCC multilayer ceramic capacitor Murata Samsung Electro-Mechanics Yageo TDK decoupling barium titanate nickel lead time',
levels:{
simple:`Chips draw power in sudden bursts: a GPU can swing its current demand in microseconds. If the supply wires had to deliver every burst, the voltage would sag and the chip would fail. The fix is a tiny local reservoir of charge placed right next to the chip: a capacitor. Multilayer ceramic capacitors (MLCCs) are the standard choice. They are the size of a grain of sand and built from hundreds of alternating layers of ceramic and metal.

One NVL72 rack carries roughly 440,000 of them. Japan's Murata and South Korea's Samsung Electro-Mechanics together make an estimated 80 to 85 percent of AI-grade MLCCs (Passive Components, Q2 2026).

Demand has overrun supply. Lead times for key codes stretched from 8-10 weeks to 20-26 weeks or more, and 26-40 weeks for high-capacitance parts used near GPUs and HBM in Q2 2026. Channel inventory fell below 30 days by August 2026 (TrendForce).`,
grad:`### Why decoupling is needed
The power delivery network has inductance, so a step in current demand produces a voltage droop (V = L di/dt). The aim is to keep the impedance seen by the chip below a target value, roughly allowed droop divided by the current step, across a wide frequency band. Capacitors close to the chip supply charge at frequencies the voltage regulator cannot follow. Smaller case sizes give lower parasitic inductance, so many small MLCCs are used instead of a few large ones.

### Construction
An MLCC is a stack of thin barium-titanate dielectric layers interleaved with nickel electrodes, co-fired and terminated with copper or silver. Capacitance rises with layer count and dielectric constant; the highest-capacitance parts have hundreds of layers each only about a micrometre thick. Class II dielectrics (X5R, X7R) lose some capacitance under DC bias, so effective capacitance in a 0.8 V rail can differ from the nominal value.

### Market structure
Across all MLCCs, Murata has about 40% and Samsung Electro-Mechanics 18-24% in differing estimates; for AI-grade MLCCs the two together hold an estimated 80-85% (Passive Components, Q2 2026). Murata is about 45% of AI-server MLCCs and Samsung Electro-Mechanics about 40% (estimates). Chinese makers (Fenghua, Three-Circle, Eyang) held about 10% of global revenue in H2 2024. The share tables in sources do not sum consistently, so all shares are estimates.

### Supply response
Murata plans about JPY 1 trillion of investment in FY2026-30 and aims to at least double MLCC sales; it is adding capacity at Izumo (Shimane) and a new site at Okayama. Yageo is adding high-end capacity in Kaohsiung. Samsung Electro-Mechanics raised all MLCC prices 30% from 1 August 2026.`,
deep:`### Why high-capacitance small parts are hard
The leading parts, such as 0402 or 0201 case sizes with tens of microfarads, require dielectric layers under a micrometre thick built from barium titanate powders with grain sizes of a few tens of nanometres, with tight control of dopants and microstructure so that the dielectric constant and reliability hold up under field. Nickel electrodes are co-fired with the ceramic in a reducing atmosphere, which requires careful control of oxygen vacancies to avoid insulation degradation. Printing and stacking hundreds of layers with thousands of cycles of alignment and lamination, then dicing and sintering without delamination or cracks, is a process that matured over decades at Murata and a few peers.

### Why concentration is stable
Process know-how sits in powder synthesis (sometimes in-house), paste formulation, stacking and firing; the equipment is largely proprietary. Qualification for GPU and HBM decoupling is lengthy, because failure of a capacitor on a power rail can short a board. Even if Chinese vendors grow their share of general MLCCs, AI-grade high-capacitance parts are a smaller niche where the leading Japanese and Korean firms hold most output.

### Lead times and prices
Lead times for key AI and automotive codes stretched from 8-10 weeks to 20-26 weeks or more, and 26-40 weeks for high-capacitance GPU and HBM decoupling parts in Q2 2026; channel inventory fell below 30 days by August 2026 (TrendForce). Samsung Electro-Mechanics's price increase of 30% on all MLCCs from 1 August 2026 reflects a seller's market.

### Capacity additions
Murata's JPY 1 trillion plan for FY2026-30 and new Okayama plant (aiming for 1,500-2,000 employees by 2030) are multi-year projects; MLCC output depends on kilns, printers and trained staff as well as materials. New capacity thus arrives gradually against demand that grows with each rack generation (see [[nvl72-anatomy]], [[ibc-vrm-chain]]).

### Dependencies
Nickel and barium titanate (barium and titanium raw materials) are supplied globally; palladium-silver terminations are being replaced. The supply risk lies more in specific high-capacitance parts than in the raw materials, and in the equipment and know-how that reside in a handful of firms.`}
});
