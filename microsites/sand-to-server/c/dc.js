N({id:'dc',parent:'root',ord:9,title:'The data center',short:'Power, cooling and networking at the scale of a small city: where chips finally become compute.',glyph:GLYPH.dc,tags:'data center hyperscale power cooling PUE gigawatt',
fig:()=>S.fig(S.svg('0 0 700 230',`
${[['Grid / gen','115–500 kV'],['Substation','→ 13.8–34.5 kV'],['UPS','+ MV switchgear'],['Transformers','→ 415/480 V'],['Busway / PDU','→ power shelves'],['Rack','54 V → 0.8 V']].map(([a,b],i)=>S.box(10+i*115,80,105,70,a,['ox','nit','pan','w','pan','pd'][i],b)+(i<5?S.a(115+i*115,115,125+i*115,115):'')).join('')}
${S.t(350,50,'Each stage costs ~1–3% in losses; total facility overhead (cooling + power) is captured in PUE','s')}${S.t(350,190,'800 V DC architectures (2027+) collapse several AC stages into solid-state conversion','s')}`,660),'The power chain from grid to chip.'),
levels:{
simple:`A frontier AI data centre draws hundreds of megawatts, approaching gigawatts: as much as a city of hundreds of thousands of homes. It needs its own high-voltage substation, often on-site gas turbines or long-term power deals, banks of batteries to ride through grid glitches, and miles of cable. Almost every watt it draws ends up as heat that has to be removed, increasingly by liquid. Today the hardest constraint on building AI capacity is often not chips but getting power to a site fast enough.`,
grad:`### Scale
- **2015 hyperscale halls:** ~20–50 MW.
- **2024–26 AI campuses:** 300 MW to >1 GW.

At ~1.2–1.5 kW per GPU all-in (GPU, CPU, network, and cooling share), 1 GW supports roughly ~600k–800k Blackwell-class GPUs.

### Key systems
- **Power:** utility interconnection or on-site generation (gas turbines/engines, increasingly), substations, medium-voltage distribution, UPS (lithium-ion), and backup generators (diesel/gas).
- **Cooling:** chilled water or warm-water liquid loops, cooling towers or dry coolers, and heat rejection to the environment.
- **Network:** fibre plant, meet-me rooms, and long-haul dark fibre to other campuses (multi-site training).
- **Efficiency:** PUE = total facility energy / IT energy. ~1.1–1.2 for modern liquid-cooled builds vs ~1.5+ for older enterprise.

### Timelines
- Building shell and M&E: ~12–24 months.
- Grid interconnection: often 3–7+ years in constrained markets, hence behind-the-meter generation.
- Large power transformers: 2–4 years lead time.
- Gas turbines: multi-year backlogs.`,
deep:`### Energy and heat as the ultimate limits
All electrical energy becomes heat. A 1 GW campus rejects 1 GW thermal, comparable to a large power plant's waste heat. Evaporative cooling consumes water at ~1.8 L/kWh of heat rejected (latent heat ~2.4 MJ/kg), ~millions of litres per day at GW scale. Dry coolers avoid water but lose efficiency in hot weather. This trade drives siting.

### The compute-energy identity
Useful training compute = (FLOP/J of hardware) × (energy delivered to IT) × (utilization, MFU). Each term has its own physics and supply chain:
- **FLOP/J:** process node, architecture, number format.
- **Energy:** grid, generation, transformers, turbines.
- **Utilization:** network, reliability, software.

The site's binding constraint has shifted toward the second term since ~2024.`},
policy:{who:`- **Hyperscalers:** Microsoft, Google, Amazon, Meta, Oracle.
- **AI labs and builders:** OpenAI (Stargate with Oracle/SoftBank), xAI, Anthropic (with partners), CoreWeave, Crusoe, Nebius.
- **Electrical:** Schneider, Vertiv, Eaton, ABB, Siemens, Hitachi Energy.
- **Turbines:** GE Vernova, Siemens Energy, Mitsubishi Power.`,
choke:`- **Transformers:** large power transformers and grain-oriented electrical steel (GOES).
- **Gas turbines:** few makers.
- **Grid interconnection queues.**
- **Skilled electrical labour.**`,
china:`China adds far more generation capacity per year than the US (hundreds of GW, mostly solar, wind, and coal). Cheap, abundant power is China's structural advantage for compute, partly offsetting its chip disadvantage, as with CloudMatrix's power-hungry design. China also dominates battery-cell supply.`,
controls:`- **Remote access:** US controls on remote access to compute (IaaS) by Chinese entities are a long-running debate. Congress has taken up the issue, but no remote-access rule is settled.
- **US permitting and energy policy** (federal-land siting, NEPA reforms, nuclear restarts) is now AI-industrial policy.
- **China:** controls on graphite and battery technology affect UPS and BESS.`,
match:`- **US exposures to China:**
  - Finished grid gear: China supplied about 2% of US imports of >100 MVA transformers in 2025 (48 of 2,317 units), though imports of small units from China are rising.
  - Li-ion cells for battery storage and UPS: China supplied about two-thirds of US lithium-ion battery imports by weight in Q2 2026, down from 77% a year earlier.
  - Dy/Tb: China is the source of all US terbium compound and metal imports (USGS), and its April 2025 licensing of both elements remains in effect.
- **Calibration:** the 2025 magnet squeeze hit within weeks: US-bound magnet exports fell about 93% at the trough and a Ford line stopped.
- **Competing gates that China doesn't control:**
  - transformer lead times of 30–36 months;
  - GE Vernova's ~116 GW backlog against ~20 GW/yr output;
  - interconnection queues of 5+ years.`}});

N({id:'power',parent:'dc',title:'Power: grid to rack',short:'Substations, UPS, transformers, and the shift to 800 V DC.',tags:'substation UPS transformer 800V DC power distribution BESS',
levels:{
simple:`Power arrives from the grid at very high voltage, is stepped down in stages by transformers, passes through backup systems that keep the lights on for the seconds it takes generators to start, and is finally distributed to racks. Every conversion wastes a little energy as heat. AI racks are now so power-hungry that the industry is redesigning this chain around high-voltage direct current, which needs fewer conversions and much thinner cables.`,
grad:`### Conventional AC chain
Utility HV → substation transformer → MV (13.8–34.5 kV) → MV/LV transformer → 415/480 VAC → UPS (double-conversion or line-interactive with Li-ion) → busway/PDU → rack power shelf (AC→54 V DC) → board.

Efficiencies: transformer ~98–99%, double-conversion UPS ~94–97% (eco-mode ~99%), rectifier ~97–98%. End-to-end ~88–92% before board VRMs.

### Why 800 V DC
At ~1 MW per rack (roadmap), 54 V would need ~18,500 A, which is physically impractical. At 800 V the same power needs ~1,250 A. Solid-state transformers (SST) can go from MV AC directly to 800 V DC, removing a transformer and UPS stage. Batteries or supercapacitors on the DC bus buffer AI load transients. NVIDIA announced an 800 V HVDC architecture for 2027 with partners (Infineon, Navitas, Vertiv, Eaton, and others).

### AI-specific power issues
- **Load swings:** synchronous training steps make ~10–30% load swings at sub-second to second timescales, which can excite grid and generator oscillations.
- **Mitigations:** BESS smoothing, rack-level energy storage, and software ramp limits.
- **Grid codes:** utilities now impose ride-through and ramp-rate requirements on large data-center loads.`,
deep:`### DC protection physics
AC breakers exploit current zero-crossings to extinguish arcs. DC has none, so interrupting 800 V DC faults needs solid-state circuit breakers (SiC MOSFETs/IGBTs with energy absorbers) or hybrid breakers. Fault current rise rates (di/dt = V/L) are high in low-inductance busways, which demands µs-scale detection. This is the main engineering obstacle to HVDC in data halls.

### Transformer physics and supply
Transformer core loss (hysteresis plus eddy currents) depends on lamination steel. Grain-oriented electrical steel (GOES) with ~3% Si and Goss texture minimizes loss. GOES production is concentrated (in the US, essentially Cleveland-Cliffs). That is a key reason large-transformer supply can't scale quickly. Amorphous-metal cores cut no-load loss but are costlier and limited in size.`},
widget:(h)=>{const w=S.wid(h,'Busbar current and conduction loss','For a given rack power, compare distribution voltages. Loss assumes the same 0.1 mΩ path resistance.');const o=S.out(w);
 S.ctl(w,[{k:'P',label:'Rack power',min:20,max:1000,step:10,value:200,unit:'kW'},{k:'V',label:'Distribution voltage',min:0,max:3,step:1,value:0,fmt:i=>['54 V DC','415 V AC (3φ)','±400 V DC','800 V DC'][i]}],v=>{const V=[54,415*1.732,800,800][v.V];const I=v.P*1000/V;const loss=I*I*1e-4;o.innerHTML=`${I.toFixed(0)} A <small>· I²R loss ${(loss/1000).toFixed(2)} kW (${(100*loss/(v.P*1000)).toFixed(2)}% of rack power)</small>`})},
policy:{who:`Schneider, Vertiv, Eaton, ABB, Siemens, Delta, Hitachi Energy (transformers), Hyundai Electric, Prolec GE, Siemens Energy. GOES: Cleveland-Cliffs (US), Nippon Steel, POSCO, Baowu.`,choke:`Large power transformers (2–4 year lead times), GOES, MV switchgear, and skilled commissioning.`,china:`China manufactures large volumes of transformers (TBEA, China XD) and is a major GOES producer (Baowu). US imports of Chinese transformers are small but rising, and politically sensitive.`,controls:`- **US:** Section 232 actions on electrical steel and transformers; Defense Production Act interest in grid equipment; FERC and DOE large-load interconnection rules (2025–26).`,
match:`- **US exposures:**
  - Battery cells (UPS/BESS): about two-thirds of US lithium-ion imports are Chinese.
  - Mexican transformer steel (GOES) with Chinese inputs: China supplied about 55% of Mexico's GOES imports by value in 2025.
- **Already gating:** transformer lead times of 30–36 months bind before any China lever does.`}});

N({id:'cooling',parent:'dc',title:'Cooling & heat rejection',short:'From cold plates to cooling towers: moving gigawatts of heat out of the building.',tags:'cooling PUE WUE chiller cooling tower dry cooler heat reuse',
levels:{
simple:`Every watt a chip uses becomes heat. Data centres move it from chips into a liquid loop, then into the building's water system, and finally out to the air, either by evaporating water in cooling towers or by blowing air over giant radiators. Using warmer coolant lets facilities skip power-hungry chillers for most of the year. Evaporation saves electricity but uses lots of water, which is a growing local concern.`,
grad:`### Metrics
- **PUE** (power usage effectiveness): ideal 1.0. Liquid-cooled AI halls achieve ~1.1–1.25 depending on climate.
- **WUE** (water usage effectiveness, L/kWh): evaporative ~0.5–2; dry/closed-loop ~0 on site, with more energy used.

### Architecture
- **Facility water system:** CDUs to chillers (optional) to cooling towers or dry coolers.
- **Economizers:** warm-water cooling (supply ~30–40 °C) allows "free cooling" most of the year in many climates, with no compressor.
- **Hybrid adiabatic coolers** spray water only on hot days.

### Heat reuse
At ~45–60 °C return temperatures, heat can feed district heating (Nordics) or industrial processes, often with heat pumps. AI's high, steady heat load makes this more attractive than with legacy air-cooled data centres.`,
deep:`### Thermodynamic floor
Rejecting heat $Q$ at ambient $T_a$ from coolant at $T_c > T_a$ needs no work in principle. Pumps and fans pay for transport only. Chillers are needed when $T_c$ must be below $T_a$ (wet-bulb for evaporative). Their work is bounded by Carnot:

$$ W ≥ Q(T_a − T_c)/T_c $$

Allowing higher chip-coolant temperatures, enabled by better TIMs and cold plates, is the single biggest PUE lever, because it eliminates the compressor term.

### Evaporative physics
A cooling tower approaches the ambient *wet-bulb* temperature, which is set by humidity. Water consumption ≈ $Q/h_{fg}$ plus drift and blowdown (to control dissolved solids), ~1.5–2 L/kWh of heat. In humid hot climates the wet-bulb is high and tower effectiveness drops. In arid climates water scarcity binds. Siting therefore trades power price, water availability, climate, and grid access.`},
policy:{who:`Vertiv, Schneider, Johnson Controls, Trane, Carrier, Daikin, EVAPCO, Baltimore Aircoil, Munters, Stulz.`,choke:`CDUs and large heat-rejection equipment had 2024–25 lead-time issues.`,china:`Chinese HVAC makers (Midea, Gree, Envicool) are major global suppliers of components and compressors.`,controls:`- **US EPA:** HFC phase-down (AIM Act) affects refrigerants.
- **EU:** PFAS restrictions affect two-phase immersion fluids.`}});

N({id:'cluster',parent:'dc',title:'Cluster scale & multi-site training',short:'Topologies, failure rates and why frontier runs now span campuses.',tags:'cluster topology fat tree multi datacenter training reliability MFU',
levels:{
simple:`A frontier AI model is trained on tens or hundreds of thousands of GPUs at once, all working in lockstep. If one link or GPU fails, the whole job can stall. So engineers design networks with spare paths, save progress often, and swap failed parts quickly. When one site can't get enough power, the newest approach is to train across several data centres hundreds of kilometres apart, linked by dedicated fibre.`,
grad:`### Parallelism mapping
- **Tensor and expert parallel:** inside the NVLink domain.
- **Pipeline parallel:** across nearby racks.
- **Data parallel:** across the scale-out fabric, and potentially across sites.

The hierarchy matches traffic intensity to link bandwidth.

### Reliability
Meta's Llama 3 405B run reported ~419 unexpected interruptions over 54 days on 16k H100s. That is roughly one every ~3 hours, mostly GPU and HBM faults. At 100k+ GPUs, failures are near-continuous. The defences:
- fast checkpointing (in-memory, asynchronous),
- hot spares,
- automated fault detection and job restart,
- straggler mitigation.

### Utilization
Model FLOPs utilization (MFU) of ~35–50% is typical for large dense training on H100/B200. Communication, pipeline bubbles, memory stalls, and failures eat the rest.

### Multi-site
Google (Gemini) and Microsoft/OpenAI have described training across multiple data centres. Long-haul links (~100s of km) carry gradient synchronization with hierarchical or asynchronous algorithms (DiLoCo-style local SGD) that tolerate low inter-site bandwidth and higher latency.`,
deep:`### Failure math
If each of $N$ components has an independent mean time between failures (MTBF) $M$, the job MTBF is $M/N$. With per-GPU MTBF of ~5 years (~44,000 h), a 100k-GPU job fails every ~0.44 h. Optimal checkpoint interval (Young/Daly):

$$ τ_{opt} ≈ \sqrt{2δ·MTBF_{job}} $$ δ is the checkpoint write time.

Goodput loss is ~$\sqrt{2δ/MTBF}$. Driving δ toward seconds (in-memory snapshots) is what makes 100k+ GPU jobs viable.

### Light-speed limits across sites
Fibre propagation is ~5 µs/km, so 1,000 km is ~10 ms round-trip. That is too slow for synchronous per-step all-reduce at sub-second step times unless communication is overlapped or algorithms reduce sync frequency. Bandwidth across sites (tens of Tb/s with DWDM) is also small relative to intra-cluster bisection bandwidth (hundreds of Pb/s). This favours algorithms that communicate rarely, and that algorithmic flexibility increasingly decides where compute can be sited.`},
widget:(h)=>{const w=S.wid(h,'How often does a giant job fail?','Job MTBF = component MTBF / N, and the Young/Daly optimal checkpoint interval with your checkpoint write time.');const o=S.out(w);
 S.ctl(w,[{k:'N',label:'GPUs in the job',min:3,max:6,step:0.05,value:5,fmt:x=>S.fmt(Math.round(10**x))},{k:'m',label:'Per-GPU MTBF (incl. host/network share)',min:0.5,max:10,step:0.5,value:3,unit:'years'},{k:'d',label:'Checkpoint write time',min:5,max:600,step:5,value:60,unit:'s'}],v=>{const n=10**v.N;const job=v.m*8766*3600/n;const tau=Math.sqrt(2*v.d*job);const loss=Math.sqrt(2*v.d/job);o.innerHTML=`${(job/3600).toFixed(2)} h <small>between failures · checkpoint every ${(tau/60).toFixed(0)} min · ~${(100*loss).toFixed(1)}% goodput lost to checkpoints and rework</small>`})},
policy:{who:`Cluster operators: hyperscalers, xAI (Colossus, Memphis), OpenAI/Oracle (Stargate, Abilene TX), Meta (Hyperion, Prometheus), Anthropic (with AWS Rainier and others), CoreWeave.`,choke:`Power at a single site. Long-haul fibre and right-of-way. Skilled operations.`,china:`Chinese labs train on mixed domestic and imported fleets, with significant use of offshore rented compute, which is the target of remote-access proposals. DeepSeek's efficiency (V3/R1) showed algorithmic offsets to compute limits.`,controls:`- **US:** remote-access controls for IaaS and KYC rules for cloud providers (proposed 2024) target offshore compute rental.`}});
