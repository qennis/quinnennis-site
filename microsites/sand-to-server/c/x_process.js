// x_process.js — front-end process deep-dives, fab infrastructure, metrology, vendors
N({id:'fab-cleanroom',parent:'fab',ord:10,title:'Cleanrooms & ISO classes',short:'Why a fab is thousands of times cleaner than an operating theatre, and how ISO 14644 counts particles.',tags:'cleanroom ISO 14644 HEPA ULPA particles contamination class 1 laminar',
levels:{
simple:`A 5 nm-class transistor feature is smaller than a virus, so a single speck of dust landing on a wafer can kill a die. Fabs therefore filter the air to a standard far beyond a hospital: in the cleanest zones, a cubic metre of air holds only a handful of particles bigger than a fraction of a micron. People are the biggest source of dirt (skin flakes, fibres), which is why workers wear "bunny suits", and why most wafer handling is now done by robots in sealed boxes so humans barely touch the air near the wafer at all.`,
grad:`### The ISO 14644-1 scale
Class $N$ sets the maximum concentration of particles $\\ge 0.1\\,\\mu\\text{m}$ at $10^N$ per m³ (for the sizes the standard tabulates). Relevant points:

| ISO class | Old US Fed-Std-209 | Max particles/m³ | Typical use |
|---|---|---|---|
| 1 | n/a | 10 at $\\ge 0.1\\,\\mu$m | wafer-level inside minienvironment (aspirational) |
| 3 | Class 1 | 1,000 at $\\ge 0.1\\,\\mu$m | process-tool interior, FOUP-adjacent zones |
| 4 | Class 10 | 10,000 at $\\ge 0.1\\,\\mu$m | litho bays (historically) |
| 5 | Class 100 | 3,520 at $\\ge 0.5\\,\\mu$m | process bays / most of a modern fab |
| 7 | Class 10,000 | 352,000 at $\\ge 0.5\\,\\mu$m | gowning, back-end packaging |

### How it is achieved
- **Unidirectional (laminar) flow** from ceiling HEPA/ULPA filters to a perforated raised floor, at roughly 0.3–0.5 m/s, so particles are swept down and away rather than recirculating.
- **Filter media:** HEPA is $\\ge 99.97\\%$ efficient at 0.3 µm; ULPA is $\\ge 99.999\\%$ at the most-penetrating particle size (~0.1–0.2 µm).
- **Recirculation:** air is cycled through the room hundreds of times per hour, with make-up air conditioned to $\\sim 21\\,^\\circ$C and $\\sim 40\\text{–}45\\%$ RH (litho wants $\\pm0.1\\,^\\circ$C).
- **Pressure cascade:** cleanest zone at highest pressure so leaks go outward.
- **Gowning:** people shed $\\sim 10^5\\text{–}10^6$ particles/min (order of magnitude) when moving; coveralls, hoods, and gloves cut this by orders of magnitude.

### What moved the goalposts
Modern 300 mm fabs do not try to hold the *whole* hall at ISO 3. They keep the bay at ISO 5-ish and isolate the wafer inside FOUPs and equipment front-end modules ([[fab-foup|FOUPs & minienvironments]]). The leading contamination worry is no longer only particles but **airborne molecular contamination (AMC)**: acids, bases, organics and dopants (e.g. boron from HEPA glass fibre, ammonia from people) that cause haze, corrosion and threshold shifts.

Cost: HVAC and filtration are a large share of fab energy, and the cleanroom shell, raised floor, and sub-fab can be 15–20% of a greenfield fab's capex (est.).`,
deep:`### Particle statistics and why the standard looks the way it does
The ISO limit for a particle size $D$ in class $N$ is
$$C_n(D) = 10^N\\left(\\frac{0.1}{D[\\mu\\text{m}]}\\right)^{2.08}\\ \\text{particles/m}^3$$
the empirical size-distribution slope of ambient and cleanroom aerosols. The $-2.08$ exponent means one large particle is accompanied by orders of magnitude more small ones, but the *killer* size is set by the node: a defect is fatal when its diameter exceeds roughly 1/3–1/2 of the minimum half-pitch or gate length. As critical dimensions fell below 20 nm, the killer size dropped below the 0.1 µm floor of the standard's table, so fabs rely on in-situ and surface-scan monitoring rather than airborne counts alone.

### Filter physics
Fibre filters capture particles by diffusion (dominant below $\\sim 0.1\\,\\mu$m, efficiency rises as size falls), interception, and inertial impaction (dominant above $\\sim 0.5\\,\\mu$m). The most-penetrating particle size (MPPS) sits where both are weak, near 0.1–0.2 µm for typical face velocities, which is why HEPA/ULPA are rated at MPPS.

### Surface deposition
Airborne counts underestimate wafer risk. Deposition flux onto a horizontal surface is $J = C\\,v_d$, with $v_d$ the deposition velocity (settling + diffusion + electrostatic/thermophoretic). Charged wafers attract particles, so ionisers and static-dissipative materials matter. Fabs track *particles per wafer pass* ($\\ge 30$–$40$ nm adders) on bare monitor wafers as the real metric.

### Frontier
- **AMC control** at the ppt-to-ppb level with chemical filters and N₂/XCDA purged FOUPs, since copper, SiGe and EUV resist are sensitive to ppb-level acids/bases and moisture.
- **Fab airflow redesign** (non-unidirectional, high-clean minienvironment) to cut HVAC energy 20–40% at equal wafer cleanliness (reported by several fab operators; treat as vendor-claimed).
- **EUV mask and pellicle environments**, where hydrogen-containing ambient and tin debris control are separate contamination problems.

### Contamination budget
A useful design rule is that the yield loss from airborne and process-induced particles follows $Y=\\exp(-A_c D_0)$ ([[ymodel|yield models]]), so the cleanroom's job is to keep the killer-defect density $D_0$ per layer below $\\sim 0.01$ cm⁻². Each layer adds tens of wafer-pass particle adders, so with 80+ layers a per-pass adder rate of $<0.01$ cm⁻² is the effective cleanliness target.`
}
});

N({id:'fab-ffu-airflow',parent:'fab-cleanroom',ord:1,title:'FFUs, airflow & minienvironments',short:'Fan filter units, raised floors, and the shift from clean halls to clean boxes.',tags:'FFU fan filter unit laminar flow raised floor minienvironment SMIF EFEM AMC',
levels:{
simple:`Imagine a ceiling made of thousands of small fan-and-filter modules, each blowing clean air straight down, and a perforated floor that sucks it away. That steady, gentle curtain of air carries dust off to the filters rather than letting it settle on wafers. Newer fabs go a step further: instead of keeping a whole football-field-sized room spotless, they keep the wafers sealed inside small clean boxes and only open them inside the equipment, which saves energy and protects the wafers better.`,
grad:`### Fan filter units
An FFU is a self-contained fan plus HEPA/ULPA filter module (~1.2 × 0.6 m or 1.2 × 1.2 m) tiled into the ceiling grid. A typical bay has hundreds to thousands, each speed-controlled and networked so face velocity (~0.35–0.45 m/s) can be balanced and energy-trimmed by occupancy. Compared with central air-handler plus ducted HEPA, FFUs give redundancy (one failure is local) and modular zoning.

### The airflow loop
1. Ceiling FFUs push air down through the bay.
2. Air passes through grated raised floor into a sub-fab plenum.
3. Return risers bring it to dry-coil air handlers, which remove heat from tools and re-chill it.
4. Make-up air handlers add humidity-controlled, chemically scrubbed fresh air to maintain pressure.

### Minienvironments
Tools are fronted by an **EFEM** (equipment front-end module): a sealed ISO 1–3 mini-chamber with its own FFU, load ports for [[fab-foup|FOUPs]], and a wafer-handling robot. Because wafers are only exposed inside the EFEM, the bay itself can be ISO 5–6 without a yield penalty. Benefits: less air to filter, fewer people-related excursions, and the ability to purge with N₂ or ultra-clean dry air (XCDA) to control oxygen, humidity and AMC. The 200 mm generation used SMIF pods; 300 mm standardised on FOUPs.

### Failure modes
- Turbulence behind tool bulkheads and under overhead rails creates recirculation eddies where particles hang.
- Ripple from poorly balanced FFUs breaks laminarity.
- Vibration from fans/pumps affects litho and metrology, so floors are isolated and the sub-fab is structurally decoupled.

### Why it matters strategically
Cleanroom shell, HVAC and facility systems are why fab construction timelines (2–3 years) and cost (USD 15–25B for a leading-edge mega-fab, est.) are so large, and why "fab shells" are a policy lever (subsidies often fund shell + utilities first).`,
deep:`### Flow regimes
Unidirectional flow at face velocity $v \\approx 0.4$ m/s through a cross-section $A$ gives volumetric rate $Q = vA$; the air-change rate $\\mathrm{ACH} = 3600\\,Q/V$ for a 5 m tall bay is $\\sim 300$ per hour, orders above a hospital's ~20. The Reynolds number for the room scale is high ($\\mathrm{Re}\\gg10^4$) but the controlled bulk is kept laminar by flow straighteners; local obstacles shed vortices with Strouhal frequencies $f \\sim 0.2\\,v/L$.

### Contaminant removal
The time for a contamination source to clear a zone follows a well-mixed approximation
$$C(t)=C_0\\,e^{-t/\\tau},\\quad \\tau = \\frac{V}{Q\\,\\varepsilon}$$
with ventilation effectiveness $\\varepsilon$. Unidirectional designs maximise $\\varepsilon$ (clear-out times of seconds), and minienvironments shrink $V$ by two orders of magnitude, cutting $\\tau$ at no extra air.

### AMC physics
Gas-phase species adsorb on wafers at rates set by sticking probability and diffusion. Organics (e.g. DOP, siloxanes) cause oxide haze and gate-oxide integrity loss; bases (NH₃, amines) poison chemically amplified resists (T-topping) and cause haze growth on EUV and DUV reticles; acids corrode Al and Cu pads. Control targets are typically ppt–ppb per class (SEMI F21 classifies by species). Chemical filters use activated carbon or ion-exchange media with finite breakthrough times that must be monitored.

### Frontier
- Digital-twin CFD of bay airflow coupled to predictive FFU control.
- Fully closed-loop wafer transport: FOUP purge stations in stockers, EFEM with in-situ AMC sensors (cavity ring-down, ion-mobility).
- Hydrogen/forming-gas environments around EUV scanners add combustion-safety constraints that interact with airflow design.

### Energy trade
Fan power for a ceiling of FFUs scales as $P_f=\\dfrac{Q\\,\\Delta p}{\\eta_f}$, with $\\Delta p\\approx 100\\text{–}250$ Pa across HEPA/ULPA plus grille and plenum losses, and fan-motor efficiency $\\eta_f$ of 0.4–0.7 for conventional units (higher for EC motors). Because $Q\\propto v$ and the filter drop rises roughly linearly with $v$, power scales as $v^2$ to $v^3$, so cutting face velocity from 0.45 to 0.30 m/s can save more than half the fan energy. Fabs therefore run lower velocity in lightly loaded bays and rely on minienvironments for the wafer-level cleanliness.`
}
});

N({id:'fab-amhs',parent:'fab',ord:11,title:'Automated material handling (AMHS)',short:'The overhead rail network that moves FOUPs between hundreds of tools without a human touching them.',tags:'AMHS OHT overhead hoist transport stocker FOUP Daifuku Murata SEMI E84 dispatch cycle time',
levels:{
simple:`A modern chip fab is like an airport baggage system for silicon. Wafers ride 25 at a time in sealed plastic boxes, and an overhead rail network carries the boxes from machine to machine. Little robotic carriages lower each box onto a machine's loading port, then pick it up when it is done. A wafer may need 1,000+ process steps and visit the same tool type many times, so the software deciding "which box goes where, next" is as critical as any machine on the floor.`,
grad:`### Why automation is mandatory
A 300 mm FOUP holds 25 wafers and weighs ~8 kg loaded. Moving thousands per day by hand would introduce particles and ergonomic risk, so 300 mm fabs are automated per SEMI standards. Typical logic wafers take 2–3 months of calendar time through 1,000+ steps (cycle time), of which only a few weeks is actual process time; the rest is queueing. AMHS and dispatching determine how much.

### Hardware layers
- **Interbay:** long OHT (overhead hoist transport) loops connecting bays.
- **Intrabay:** shorter loops or AGV/OHT serving tools within a bay.
- **Stockers:** automated storage towers (hundreds to thousands of FOUPs) acting as buffer; cleanly purged.
- **OHT vehicle:** a rail-guided carriage with a hoist and gripper that lowers the FOUP onto a tool load port. Speeds are several m/s on straights; hundreds to thousands of vehicles per fab.
- **Load port handshake:** SEMI E84 parallel I/O between vehicle and tool; E15.1 defines load port; E47.1 the FOUP.

### Software
The Manufacturing Execution System (MES, e.g. Applied SmartFactory, Siemens Camstar) tracks lot state; a dispatcher assigns lots to tools (rules, e.g. critical ratio, batch formation, setup matching) and the AMHS controller routes vehicles and resolves deadlock and traffic. Queue-time limits ("Q-time", e.g. between wet clean and epi, or between etch and strip) force priority rules to prevent native oxide regrowth or corrosion.

### Vendors
OHT is a duopoly-ish market: Daifuku (Japan), Murata Machinery (Japan), plus Korean SFA and Semes (Samsung affiliate), Brooks/Azenta (stockers, from the PRI Automation lineage), Hirata, and some Chinese entrants. Fab-level orders are typically bundled with a facility build.

### Trade-offs
Rail congestion at hotspots (litho bays, furnaces) limits throughput; adding a rail loop is cheaper than adding a tool but not infinitely scalable. Vibration from vehicles must be isolated from litho and metrology tools.`,
deep:`### Queueing view
Fab flow is a re-entrant queueing network. For a single tool group with utilisation $\\rho$, the Kingman (VUT) approximation gives mean queueing delay
$$W_q \\approx \\left(\\frac{c_a^2 + c_s^2}{2}\\right)\\left(\\frac{\\rho}{1-\\rho}\\right) t_s$$
with $c_a, c_s$ the coefficients of variation of inter-arrival and service times, $t_s$ the mean process time. The $\\rho/(1-\\rho)$ term explains why pushing tools beyond $\\sim85\\%$ utilisation makes cycle time explode, and why [[ymodel|yield]] and cycle time interact: long queues raise defect exposure and Q-time violations.

Little's law links WIP, throughput $\\lambda$, and cycle time $CT$: $\\text{WIP}=\\lambda\\,CT$. A fab starting 100k wafers per month with 60-day cycle time carries about 200k wafers (~8,000 FOUPs) in process, which sets stocker capacity.

### OHT traffic
Vehicle routing on a graph with merge/diverge nodes is a dynamic shortest-path problem with collision-avoidance (zone control). Throughput of a merge is limited by headway $h$: $\\lambda_{max}\\approx v/h$. Real systems use reinforcement-learning or heuristic-based dynamic routing; ML dispatching is an active research area at TSMC, Samsung and Intel.

### Failure modes and frontier
- Hoist belt wear and particle generation from rail/wheel contact (clean grease, contactless power via inductive pickup).
- Single points of failure: a stuck vehicle blocks a loop; designs add bypass tracks.
- Frontier: AI-driven dispatching tied to real-time equipment state; "lights-out" bays; AMHS and tool-level EFEM co-design to remove load-port wait; handling of smaller-batch FOUP formats for advanced packaging and 450 mm remains shelved.

### Reliability and dispatching
For a ring of $N$ OHT vehicles with mean time between failures $\\text{MTBF}$ and mean time to repair $\\text{MTTR}$, fleet availability is $A=\\text{MTBF}/(\\text{MTBF}+\\text{MTTR})$ per vehicle, but a single blocked vehicle can halt a whole loop, so network reliability is dominated by the worst segment. Fabs design redundant paths and zone-based blocking, and size the fleet so that peak transport demand $\\lambda_\\text{peak}\\,t_\\text{move}$ stays below about 60–70% of fleet capacity; beyond that, transport queues (not process queues) start to lengthen wafer cycle time.`
},
policy:{who:`OHT/AMHS: Daifuku and Murata Machinery are the two largest suppliers globally (est. combined majority of 300 mm fab OHT); Korea's Semes and SFA serve Samsung/SK hynix; Chinese entrants serve domestic fabs (est.; small share). Stockers and MES: Brooks/Azenta, Applied Materials (SmartFactory), Siemens.`,choke:`Not a strict physical chokepoint: components are mostly commodity mechatronics, but software integration and reliability track record take years to qualify, so fabs rarely switch AMHS vendor mid-build.`,china:`Chinese fabs historically imported Japanese OHT; domestic alternatives are being qualified under localisation drives, while MES is an area of some domestic substitution (est.).`,controls:`Largely outside the semiconductor-manufacturing-equipment control lists unless bundled with controlled tools; not a primary focus of BIS rules as of 2026.`}
});

N({id:'fab-foup',parent:'fab-amhs',ord:1,title:'FOUPs & load ports',short:'The 300 mm wafer box: kinematic coupling, N2 purge, and the standards that make tools interoperable.',tags:'FOUP SMIF EFEM load port kinematic coupling purge SEMI E47 E57 Entegris Shin-Etsu Polymer Miraial',
levels:{
simple:`A FOUP is the sealed plastic "lunchbox" that carries 25 wafers through the fab. Its door only opens when it is clamped against a machine's loading port, so the wafers never meet room air. Three precision pins on the machine fit into three matching grooves on the bottom of the box, so every box lands in exactly the same position, no matter which factory made it or which tool it visits. Clean-air or nitrogen can be pumped through the box while it waits, to stop the wafers from reacting with moisture or oxygen.`,
grad:`### Function
FOUP = Front Opening Unified Pod, defined by SEMI E47.1 (pod), E57 (kinematic coupling), E15.1 (load port), E62 (front-opening interface). It stores 25 300 mm wafers on slotted shelves, with a door that opens toward the tool through the EFEM's port door.

### Features
- **Kinematic coupling pins** at the base (three V-grooves) give $\\sim$ sub-100 µm repeatable registration so robots find wafers blind.
- **Door latch & gasket** to keep ISO class inside.
- **RFID/ barcode tag** for lot identity.
- **Purge ports** for N₂ or XCDA to hold <1% RH and low O₂ for queue-time-sensitive layers.
- **Materials:** polycarbonate or polyetherimide bodies, low-outgassing; antistatic coatings.

### Problems solved and created
Outgassing from the plastic and from wafer-adsorbed contaminants gives *cross-contamination* inside closed pods: a wet-clean wafer releasing HF/HCl vapours corrodes neighbouring wafers' metal films. Hence process-specific FOUP classes and purge stations, and "FOUP cleaning" (washers) is a standing operation.

### Market
Entegris (US), Shin-Etsu Polymer, Miraial and Gudeng Precision (Taiwan) are the principal FOUP makers; Gudeng also makes EUV reticle pods. Load ports come from Brooks/Azenta, Hirata, Rorze, Sinfonia, Daifuku, and a few Chinese suppliers.

### Beyond 300 mm
The 450 mm program (Intel, TSMC, Samsung, 2008–2016) was shelved; FOUP/EFEM redesign, tool costs and the lack of a volume payoff killed it. Panel-level packaging is raising new "carrier" standards, and reticles use dual-pod systems (RSP/ EUV inner pod).

### Numbers
A loaded FOUP weighs ~8 kg and the OHT hoist cycle (lower, grip, lift) takes ~10–15 s; a purge station gives 10–50 L/min of N₂ or XCDA per pod; the load-port door-open and mapping sequence takes ~10–20 s per FOUP, so tool front-end overhead is a measurable part of cycle time.`,
deep:`### Kinematic coupling mechanics
A kinematic coupling constrains 6 degrees of freedom with 6 contact points (three ball-in-groove pairs). Repeatability is governed by Hertzian contact stiffness and friction hysteresis; for ball radius $R$ and load $F$ the contact radius scales as $a=(3FR/4E^*)^{1/3}$, and positional repeatability by $\\delta \\approx \\mu F/k_t$ where $k_t$ is tangential stiffness. Sub-10 µm repeatability is attainable but fab standards allow ~tens of µm, since robot teaching compensates.

### Mini-environment gas exchange
Purging a FOUP of volume $V\\approx 20\\ \\text{L}$ at flow $Q$ drives humidity as $\\mathrm{RH}(t)=\\mathrm{RH}_0e^{-Qt/V}$ (well-mixed), but real flow has dead zones between wafers. Typical purge: 10–50 L/min, 1–2 minutes to reach <1% RH. Desorption of water from polycarbonate walls creates a long tail, so low-humidity FOUPs use dry plastics or coatings.

### Wafer-to-wafer outgassing
Species with sticking coefficient and partial pressure $p$ deposit a surface concentration $\\Gamma \\sim p\\,t/\\sqrt{2\\pi m k_BT}$ (Hertz-Knudsen) times sticking probability. At ppb-level $p$ over hours, monolayer-fraction coverage of acids or amines is reached: enough to matter for copper pads and EUV resists.

### Frontier
Contamination-sensing FOUPs with embedded humidity/particle sensors; active purge during transport (OHT-compatible); coatings that bond-trap AMC; EUV pod designs holding reticles at <10⁻⁹ g/cm² hydrocarbon deposition; standards for hybrid-bonding wafer carriers where particle control must exceed front-end levels.

### Contact mechanics of the door seal
Door seals are elastomer gaskets; the leak conductance of a slit of gap $h$, width $w$ and seal length $L$ scales as $C\\propto h^3w/L$ in the viscous regime, so micron-scale gaps from particles or warped doors dominate leakage. Purge flow $Q$ then sets the ingress ratio: the steady-state fractional ingress of room humidity is $\\approx C\\,\\Delta p/Q$, so a leak of only $10^{-3}$ of the purge flow still limits the achievable RH. This is why purge stations monitor outlet humidity rather than just supply flow.

### Humidity relaxation with leakage
Including door-seal ingress of room air with humidity $\\mathrm{RH}_\\text{room}$ at volumetric rate $q$ (a small fraction of the purge flow $Q$), the well-mixed pod humidity relaxes as
$$\\mathrm{RH}(t)=\\mathrm{RH}_\\infty+(\\mathrm{RH}_0-\\mathrm{RH}_\\infty)\\,e^{-(Q+q)t/V},\\qquad \\mathrm{RH}_\\infty=\\frac{q}{Q+q}\\,\\mathrm{RH}_\\text{room}$$
so the achievable floor is set by the leak-to-purge ratio, not by the purge gas dryness alone.`
}
});

N({id:'fab-upw',parent:'fab',ord:12,title:'Ultrapure water',short:'18.2 MΩ·cm water, with sub-ppb organics and sub-ppt metals, in volumes of tens of thousands of cubic metres a day.',tags:'UPW ultrapure water reverse osmosis EDI TOC resistivity membrane degasifier water recycling',
levels:{
simple:`Chips are rinsed with water so pure that it is hard to find anywhere in nature: almost no dissolved salts, gases, microbes or organic traces. Pure water is, oddly, a strong solvent for charge and can even dissolve into surfaces, so it must be treated with care. A big fab uses as much water as a small city, and recycles most of it. Making it takes a long chain of filters, membranes, ion-exchange beds and ultraviolet lamps, and then a loop that keeps it moving so it never stagnates and grows bacteria.`,
grad:`### Specs (typical leading-edge UPW)
- Resistivity: 18.18 MΩ·cm at 25 °C (theoretical limit from water autoionisation).
- TOC: < 1 ppb (often 0.5 ppb).
- Dissolved O₂: < 1–10 ppb; silica < 0.5–1 ppb; metals individually < 1 ppt–10 ppt.
- Particles: effectively zero above ~10 nm; bacteria < 1 CFU/L.

### Treatment train
1. **Pretreatment:** multimedia filtration, activated carbon, softening.
2. **Reverse osmosis (often two passes) + EDI** (electrodeionisation) to remove ions.
3. **UV at 185 nm** oxidises organics to CO₂ and organic acids, which are then removed by polishing ion exchange.
4. **Degasification** with membrane contactors or vacuum to remove O₂, CO₂ and N₂ (oxygen causes unwanted native oxide on bare Si and Cu).
5. **Ultrafiltration** (~10 nm) at point-of-use; the main loop recirculates at high velocity.
6. **Heated UPW** (up to ~80 °C) for some cleans.

### Scale
A large fab can use tens of thousands of m³ of total water per day, of which UPW is a large fraction; advanced nodes need more water per wafer than mature ones because there are more clean/CMP steps (est. on order of 1.5–3 m³ UPW per 300 mm wafer-out at leading edge). Fabs now recycle 80–90%+ of process water and reclaim rinse water for scrubbers/cooling towers, driven by drought risk in Taiwan, Arizona, and Korea.

### Key risks
Silica is hard to remove and bleeds from cheap resins; TOC upsets from resin fines, or leachables from new piping (PVDF/PFA), can cause defect excursions. Water quality problems show up first as particle adders and haze.

### Vendors
Kurita, Organo (Japan), Veolia/Suez, Evoqua (Xylem), DuPont (resins/membranes), Toray/Nitto for RO, Pall/Entegris for filtration; Nomura Micro Science. Chinese domestic water-treatment and EPC firms are active in new fabs.`,
deep:`### Resistivity and ionic limit
Pure water autoionises: $K_w=[\\mathrm{H^+}][\\mathrm{OH^-}] = 10^{-14}\\ \\text{mol}^2/\\text{L}^2$ at 25 °C, so $[\\mathrm{H^+}]=10^{-7}$ M. With ionic mobilities $\\lambda_{\\mathrm{H^+}}=349.8$ and $\\lambda_{\\mathrm{OH^-}}=198$ S·cm²/mol, conductivity is $\\kappa = 10^{-10}(349.8+198)\\ \\text{S/cm} \\approx 0.0548\\ \\mu\\text{S/cm}$, i.e. $\\rho = 18.2\\ \\text{M}\\Omega\\text{·cm}$. Any measured resistivity below this indicates ions; at 80 °C the limit falls to a few MΩ·cm because $K_w$ rises ~25×.

### Reverse osmosis
Water flux $J_w=A(\\Delta P-\\Delta\\pi)$ and salt flux $J_s=B\\,\\Delta c$. Ion rejection by thin-film polyamide is 99.5–99.8% per pass; hence double-pass RO, and EDI continuously regenerated by splitting water at bipolar membranes.

### UV/TOC
185 nm photons photolyse water: $\\mathrm{H_2O}+h\\nu\\to \\mathrm{H}\\cdot+\\mathrm{OH}\\cdot$; $\\mathrm{OH}\\cdot$ oxidises organics. TOC at the ppb level requires kinetics $-d[\\text{TOC}]/dt=k\\,I\\,[\\text{TOC}]$ with dose set by lamp power and flow, followed by resin to scavenge ionic by-products.

### Degasification and Cu/Si interaction
Dissolved O₂ of 5 ppb oxidises bare Si and Cu during rinse; fabs drive it to $<1$ ppb with membrane contactors and N₂ sweeps, and sometimes use hydrogenated or ozonated UPW for specific clean steps ($\\mathrm{O_3}$ ppm-level for oxide growth; $\\mathrm{H_2}$ water for particle removal with megasonics).

### Frontier
- ppt-level metrology of UPW (ICP-MS online) and nanoparticle counting at 10 nm.
- Water reclamation to >95% and brine minimisation (zero liquid discharge), now a siting constraint in Arizona and Taiwan.
- Energy-efficient RO and UV-LED lamps replacing mercury.

### Reverse-osmosis recovery and scaling limit
For a RO stage with recovery $r$ (permeate/feed), the concentrate salinity rises as $C_c=C_f\\,\\dfrac{1-r(1-R_j)}{1-r}$ where $R_j$ is salt rejection. At 75–85% recovery, sparingly soluble salts (CaSO₄, silica) approach saturation, so antiscalants and pH control define the achievable recovery, and silica $\\lesssim 100$–$150$ ppm in the concentrate is a typical hard limit. This is the physical reason UPW plants recycle rinse water into earlier treatment stages rather than simply pushing recovery higher.

### Concentrate salinity in RO
For a membrane stage with recovery $r$ and salt rejection $R_j$, a salt balance gives the concentrate concentration
$$C_c=C_f\\,\\frac{1-r\\,(1-R_j)}{1-r}$$
so at $r=0.8$ and $R_j=0.995$ the concentrate is about 5× the feed, which is why antiscalants and pH control, not membrane area, set achievable recovery.`
}
});

N({id:'fab-specialty-gases',parent:'fab',ord:13,title:'Specialty & bulk gases',short:'Silane, WF6, NF3, HBr and the nitrogen, argon, helium and hydrogen that run the whole fab.',tags:'specialty gases bulk gases silane NF3 WF6 helium neon Air Liquide Linde purity cylinder GWP',
levels:{
simple:`Every deposition and etch step is driven by gases, many of them dangerous: silane burns on contact with air, fluorine-containing gases are toxic or corrosive, and hydrogen is explosive. A fab pipes in huge volumes of ordinary gases (nitrogen, argon, hydrogen, oxygen, helium) from on-site plants and tanks, and small volumes of exotic ones from cylinders, all purified to nine-nines levels. The gases are monitored by sensors that shut things off in seconds if anything leaks.

A single wrong gas or a trace of moisture can ruin millions of dollars of wafers, so every cylinder is tested on arrival.`,
grad:`### Two classes
- **Bulk gases:** N₂ (purge, tool ambient, ~the most consumed gas by far), O₂, Ar, H₂, He, produced in on-site air-separation units by Air Liquide, Linde, Air Products or Taiyo Nippon Sanso/Matheson. A megafab can consume thousands of tonnes per day of N₂ equivalent.
- **Specialty gases:** sold in cylinders, tube trailers or ISO tanks and distributed via gas cabinets and valve-manifold boxes.

### Typical specialty chemistry
| Process | Gas examples |
|---|---|
| CVD/ALD precursors | SiH₄, Si₂H₆, DCS (SiH₂Cl₂), TEOS (liquid), NH₃, N₂O, WF₆, GeH₄, B₂H₆, PH₃, AsH₃ |
| Etch | CF₄, C₄F₈, C₄F₆, CHF₃, SF₆, NF₃, Cl₂, HBr, BCl₃, O₂ |
| Chamber clean | NF₃ (remote plasma), C₂F₆ (legacy) |
| Implant | BF₃, PH₃, AsH₃, GeF₄ |
| EUV/DUV lasers | Ne/Ar/F₂/Kr mix, H₂ buffer in EUV |

### Purity and handling
Process-grade gas is typically 6N–9N (99.9999–99.9999999%), with moisture and oxygen in the low-ppb range, delivered through electropolished 316L stainless tubing and purifiers (getters or catalytic) at point of use. Toxic gases use gas cabinets with excess flow switches and scrubber purge (see [[fab-abatement|abatement]]).

### Supply-chain items
- **Helium:** wafer-backside cooling in etch/dep chambers; limited supply from a few countries (US, Qatar, Algeria, Russia).
- **Neon:** the 2022 Ukraine war exposed dependence on Ukrainian neon purification for excimer lasers; suppliers diversified.
- **NF₃, WF₆, C₄F₈, fluorine-based gases** depend on fluorspar supply chain (China and Mexico are the largest fluorspar producers).
- **Germane, arsine, phosphine** are low-volume, high-hazard.

### Environmental
NF₃ GWP$_{100}$ ~17,200; SF₆ ~22,800; CF₄ ~7,390 (IPCC AR4). Chamber clean and etch emit PFCs; replacing C₂F₆ with NF₃ remote-plasma clean cut emissions ~90% when properly abated.`,
deep:`### Why purity matters: surface kinetics
A gas at ppb-level H₂O or O₂ impurity of mole fraction $y$ at total pressure $P$ impinges on a surface at flux $\\Phi = yP/\\sqrt{2\\pi m k_B T}$. For $y=10^{-9}$, $P=1$ Torr, $T=300$ K, water ($m=18$ u), $\\Phi \\approx 3.5\\times10^{20}\\times10^{-9}\\times 1\\ \\text{cm}^{-2}\\text{s}^{-1}\\sim 4\\times10^{11}\\ \\text{cm}^{-2}\\text{s}^{-1}$: a monolayer ($10^{15}$ cm⁻²) forms in about an hour if the sticking probability is near unity. That's why ALD and epi (extremely oxygen/moisture-sensitive) demand sub-ppb impurity and bakeable tubing.

### Gas delivery as flow control
Mass flow controllers measure thermal conductance $\\dot m\\,c_p\\,\\Delta T$ across a bypass sensor. For corrosive gases pressure-based MFCs (Brooks, Horiba, MKS) and for ALD ultra-fast pulsing (<50 ms) with fast valves and ampoule-less delivery.

### Vapour pressure for liquid sources
Low-vapour precursors (TEOS, TMA, metal-organics) are delivered by bubbler: carrier flux $\\dot n_{prec}=\\dot n_c\\,P_v(T)/(P_{tot}-P_v)$ with $P_v=A\\,e^{-\\Delta H_{vap}/RT}$. Heated lines prevent condensation; temperature stability (±0.1 °C) is the control knob for dose.

### Failure modes
Particulates from regulator wear, moisture ingress (leaks at ppb on VCR fittings), cross-purge contamination, and cylinder-to-cylinder impurity variations (e.g. metal-organic precursor purity, trace hydrocarbons in He). Gas lots are qualified like process materials.

### Frontier
- On-site generation of NF₃/F₂ (less transport, less storage risk).
- NF₃/C₄F₈ replacements with lower GWP (e.g. C₄F₈ vs C₅F₈, COF₂, F₂ for chamber clean) driven by TSMC/Samsung/Intel emissions targets.
- Helium recycling and backside He substitutes.

### Cabinet safety as a design equation
The allowed release from a gas cabinet after an excess-flow shutoff is bounded by the inventory $V_\\text{line}$ between the cylinder valve and the flow restrictor: $m_\\text{rel}=\\dfrac{P\\,V_\\text{line}M}{RT}$. Using restrictive flow orifices (RFOs) of diameter $d_o$ caps the choked mass flow at $\\dot m=C_d A_o P_0\\sqrt{\\dfrac{\\gamma M}{RT}\\left(\\dfrac{2}{\\gamma+1}\\right)^{\\frac{\\gamma+1}{\\gamma-1}}}$, so for toxic gases such as AsH₃ and PH₃ the orifice is sized so the worst-case ventilated concentration stays below IDLH limits.

### Choked-flow release rate
With a restrictive flow orifice of area $A_o$ and discharge coefficient $C_d$, the maximum release from a cylinder at pressure $P_0$ is
$$\\dot m=C_dA_oP_0\\sqrt{\\frac{\\gamma M}{RT}}\\left(\\frac{2}{\\gamma+1}\\right)^{\\frac{\\gamma+1}{2(\\gamma-1)}}$$
which is the number that gas-cabinet safety cases for toxic gases are built on.`
},
policy:{who:`Industrial gases: Air Liquide, Linde, Air Products, Taiyo Nippon Sanso (Matheson) dominate bulk and many specialty gases. Fluorinated gases: Kanto Denka, Resonac (formerly Showa Denko), SK Specialty, Hyosung, Linde, and Chinese producers (e.g. Peric, Jinhong). Neon: purified in Ukraine historically, now more in China, US and elsewhere.`,choke:`Fluorspar-derived gases and high-purity neon/helium have regional concentration. Precursors for high-k/metal gates (Hf, Zr, Ru, Mo organometallics) are concentrated among a few Japanese, Korean, and European specialty-chemical firms.`,china:`China is the largest fluorspar producer and has rapidly built domestic electronic gas capacity (NF₃, WF₆, SiH₄, high-purity NH₃), claiming high localisation of mature-node gases (est.), but ultra-high-purity advanced-node specialty gases remain more import-reliant.`,controls:`Gas supply is not generally under export control, but China's 2023–2025 export licensing on gallium, germanium, antimony, graphite and some other critical minerals and the 2022–23 neon disruption show gas/materials supply can be a geopolitical lever; Japan's 2019 restrictions to Korea targeted HF, resist, and fluorinated polyimide.`}
});

N({id:'fab-bulk-chem',parent:'fab',ord:14,title:'Wet chemicals & slurries',short:'Sulfuric acid, HF, ammonia, peroxide and IPA at ppt-level metals, plus the abrasive slurries for CMP.',tags:'wet chemicals sulfuric acid hydrofluoric TMAH hydrogen peroxide IPA SEMI grade slurry Stella Chemifa Entegris point-of-use filtration',
levels:{
simple:`Fabs use lorry-loads of chemicals that are far purer than the "pure" grades in a chemistry lab. Acids that strip photoresist, bases that clean particles, hydrofluoric acid that removes oxide, and alcohol that dries wafers. For electronics, the usual warning labels are joined by a purity spec: individual metals measured in parts per trillion. A single metal atom in the wrong place in a transistor can shift its behaviour, so even tiny impurity levels get filtered, tested, and re-tested at every handoff.`,
grad:`### Core chemicals
| Chemical | Use |
|---|---|
| H₂SO₄ + H₂O₂ (SPM / piranha) | resist strip, organic removal |
| NH₄OH + H₂O₂ + H₂O (SC1/APM) | particle removal, light etching |
| HCl + H₂O₂ + H₂O (SC2/HPM) | metal removal |
| HF (dilute, buffered BOE) | oxide etch, native-oxide strip |
| H₃PO₄ (hot, ~160 °C) | Si₃N₄ selective etch |
| TMAH | resist developer, Si anisotropic etch |
| IPA, NMP | drying, solvent strip |
| Slurries | CMP abrasives (colloidal silica, ceria, alumina) + oxidiser/inhibitor chemistry |

### Purity grades
SEMI C12 (and related) grade the content of metals and particles. Grade 5 (ppt-level metals, particles at 0.05–0.1 µm) is standard for advanced logic. Packaging and the whole delivery chain (drums, totes, bulk tanks, filtration, PFA tubing) matters as much as manufacture: a ppt-clean acid can be re-contaminated by one bad valve.

### On-site blending
Many fabs blend H₂SO₄/H₂O₂, SC1, etc. at point-of-use from concentrated supplies, using inline sensors (conductivity, near-IR, ultrasound) for concentration control and recycled (reclaimed) acid loops, since sulfuric/peroxide mixtures are the largest chemical waste stream.

### Slurries and filtration
CMP slurries need tightly controlled abrasive size distributions (large-particle counts > 0.5 µm in ppm or ppb ranges) because scratches kill die. Point-of-use filters from Entegris/Pall/Nihon Pall/Cobetter reach ~3–10 nm ratings for chemicals.

### Players
Basic chemical producers: BASF, Merck KGaA (Versum), Stella Chemifa, Morita, Kanto Chemical, Soulbrain, Dongjin Semichem, Fujifilm, Mitsubishi Chemical, Technic. CMP slurries: CMC Materials (now part of Entegris), Fujimi, Resonac, DuPont, Anji (China). Chinese substitution of mature-grade wet chemicals is well advanced (G3–G4); G5 high-purity is more limited.`,
deep:`### Chemistry in context
**SPM** relies on Caro's acid: $\\mathrm{H_2SO_4+H_2O_2\\to H_2SO_5+H_2O}$, a strong oxidiser that carbonises and strips resist at 120–150 °C. **SC1** works by alternately oxidising Si ($\\mathrm{H_2O_2}$) and etching the oxide (NH₄OH), slowly undercutting particles; the surface zeta potential becomes negative for both wafer and particle, so electrostatic repulsion prevents re-deposition. **SC2** forms soluble metal chlorides from Fe, Cu, Al etc.

### Etch rates
The oxide etch rate in dilute HF follows $R=k\\,[\\mathrm{HF_2^-}]$ since $\\mathrm{HF_2^-}$ (not HF) is the active species; buffering with NH₄F stabilises pH and etch rate. Thermal oxide etches at ~1–3 nm/min in 100:1 HF; doped/deposited oxide etches faster, which is how selectivity between films is engineered. Hot phosphoric acid etches Si₃N₄ over SiO₂ at ~50:1 selectivity; selectivity depends on dissolved silica, so acid baths are "seasoned" and controlled.

### Contamination mechanisms
- **Metals:** Cu and Fe deposit on bare silicon from solutions via electrochemical redox (Cu²⁺ + Si → Cu + SiO₂ + H⁺), standard potentials making Cu plate out in dilute HF; hence HF chemistries have ppt specs.
- **Organic residues** after IPA drying leave watermarks unless Marangoni drying is used.
- **Particle generation by filter shedding**: chemical filters condition for hours.

### Statistical filtration
Removal efficiency of nanoparticles in membrane filters follows a log-removal value $\\mathrm{LRV}=\\log_{10}(C_\\text{in}/C_\\text{out})$; for 10 nm rated filters LRV $\\ge$ 6 at rated size but falls with flow and polymer chemistry. Slurry filters must retain "large-particle counts" (LPC) while passing nominal abrasives.

### Frontier
- Cleaner, lower-volume chemistries: ozone/DI water clean, dilute chemistries, single-wafer spin processing (see [[clean-single-wafer|single-wafer clean]]).
- ppt-level metrology (ICP-MS/ vapour-phase decomposition, VPD-ICP-MS) tied to supply-chain lot release.
- PFAS-free photoresist and etch chemistries under EU/US regulation; PFAS in filters and fluoropolymer tubing is a looming supply-chain issue (alternatives for PFA/PTFE are limited).

### Dilution and metal limits
Because wet-chemistry cleans are diluted at point of use, the incoming metal specification scales with the dilution factor $D_f$: a 100:1 dilute HF made from a 49% concentrate sees metal concentration $C_\\text{use}=C_\\text{conc}/D_f$ in solution, but surface deposition from the dilute bath is set by bath concentration and redox potential, not by the concentrate alone: $\\Gamma_\\text{surf}=K_\\text{ads}\\,C_\\text{bath}$ with $K_\\text{ads}$ strongly material dependent. This is why ppt specs matter even for strongly diluted chemicals.

### Wafer-surface metal deposition
Surface metal density after a dip is approximately $\\Gamma_\\text{surf}=K_\\text{ads}\\,C_\\text{bath}\\,\\delta_\\text{eff}$ with an effective adsorption depth $\\delta_\\text{eff}$ in nm and a strongly material-dependent constant; for Cu in dilute HF, tens of ppt can leave $10^{10}$ atoms/cm², the level at which gate-oxide integrity begins to degrade:
$$\\Gamma_\\text{surf}\\approx K_\\text{ads}\\,C_\\text{bath}\\,\\delta_\\text{eff}$$`
},
policy:{who:`High-purity chemicals are concentrated in Japan (Stella Chemifa, Morita, Kanto, Mitsubishi Chemical, Fujifilm), Korea (Soulbrain, Dongjin), Germany (BASF, Merck KGaA), and the US (Entegris, DuPont). CMP slurry: Entegris/CMC Materials, Fujimi, Resonac, DuPont, Anji Microelectronics.`,choke:`Ultra-high-purity HF and certain fluorinated chemicals have been the subject of trade friction (Japan–Korea 2019). PFAS regulation in the EU/US could squeeze fluoropolymer tubing, filters, and some etch chemicals.`,china:`Domestic Chinese suppliers cover a large fraction of mature-node (SEMI G3–G4) wet chemicals and growing G5; CMP slurries for 28 nm and above have significant local share via Anji and others (est.).`,controls:`Generally not controlled, but Japan's 2019 licence requirement for HF, EUV resist, and fluorinated polyimide to Korea shows these materials can become policy levers.`}
});

N({id:'fab-abatement',parent:'fab',ord:15,title:'Exhaust abatement & dry pumps',short:'Burning, scrubbing and neutralising toxic, pyrophoric and greenhouse process exhaust before it leaves the tool.',tags:'abatement scrubber POU burn wet dry pump Edwards Ebara PFC NF3 destruction removal efficiency silane powder',
levels:{
simple:`The gases that come out of a chipmaking tool are often worse than the ones going in: leftover silane that burns in air, corrosive acid vapours, and extremely powerful greenhouse gases. Each tool is connected to an abatement unit, a kind of afterburner and washer that burns or chemically destroys the harmful gases, then rinses the leftovers out. Vacuum pumps pull gas out of the tool, and these pumps must survive the corrosive, powdery exhaust.

Without such abatement, a single fab could release as much greenhouse-gas equivalent as tens of thousands of cars every year.`,
grad:`### Why abatement
Process exhaust includes toxic (AsH₃, PH₃, Cl₂), pyrophoric (SiH₄), corrosive (HF, HCl, HBr, WF₆) and high-GWP (CF₄, C₂F₆, SF₆, NF₃) species. Rules and company climate targets require destruction before release.

### Technologies
- **Burn/wet (combustion + water scrub):** a CH₄/H₂/O₂ flame (800–1,200 °C) oxidises silane/PH₃ and converts PFCs; acid gas is scrubbed. Typical destruction-removal efficiency (DRE) for CF₄ ~90–95%, higher for NF₃; stable PFCs like CF₄ are hardest.
- **Plasma abatement:** atmospheric plasma or a remote plasma/microwave cracks PFCs with high DRE (>95–99%) with lower fuel use.
- **Thermal oxidiser/electric heated:** for non-PFC flammables.
- **Dry (chemisorption):** solid media bed adsorbs acid gases / metal hydrides (low flow, no wastewater).
- **Wet scrubber (central):** packed tower neutralising HF/HCl, with water recycle.

### Dry pumps
Roots-claw and screw pumps replace oil-sealed units; Edwards (Atlas Copco), Ebara, Pfeiffer (Busch), Kashiyama and Ulvac dominate. Pump heating (100–200 °C) avoids condensation of NH₄Cl, (NH₄)₂SiF₆ and metal-halide by-products; N₂ purge protects bearings. Pump cost and uptime matter because fouled pumps cause tool downtime.

### Issues
- **Powder (SiO₂, NH₄Cl) clogs inlets**; hot-N₂ heated lines and periodic cleaning.
- **Energy:** abatement is a measurable share of fab emissions; NF₃/CF₄ use and fuel combustion add Scope 1.
- **Chamber clean trade-off:** remote-plasma NF₃ clean consumes >95% of NF₃ in-chamber, so little goes to abatement; in-situ plasma clean wastes more gas.

### Regulatory
Scope 1 emission rules (EU F-gas, Korea/Taiwan GHG regimes, US EPA reporting) and customer demands (Apple, etc.) push 95%+ abatement targets and low-GWP alternative gases. WSC (World Semiconductor Council) set voluntary PFC reduction goals.`,
deep:`### Destruction kinetics
Thermal PFC destruction follows Arrhenius kinetics with high activation energy because the C–F bond (~5.5 eV in CF₄) is strong. In a flame, H and OH radicals attack: $\\mathrm{CF_4+H\\to CF_3+HF}$ is the rate-limiting step. DRE is
$$\\mathrm{DRE}=1-\\exp\\!\\left(-\\int_0^{\\tau}k(T)\\,dt\\right)$$
with residence time $\\tau$ typically ~0.1–1 s; raising $T$ or $\\tau$ helps but also forms NOx. Plasma abatement instead relies on electron-impact dissociation with energy cost ~ eV per molecule destroyed; specific energy input (kWh/m³) sets DRE.

### Vacuum pump pumping speed
Effective speed at the chamber, $S_\\text{eff}^{-1}=S_p^{-1}+C^{-1}$, where $C$ is foreline conductance. In the viscous regime $C\\propto \\bar P d^4/L$; poor foreline design throttles pump speed and shifts process pressure, so pump and abatement impedance must be modelled together.

### By-product chemistry
Examples: $\\mathrm{SiH_4+2O_2\\to SiO_2+2H_2O}$ (exothermic, powder); $\\mathrm{NH_3+HCl\\to NH_4Cl}$ (sublimes at ~340 °C, forms below ~150 °C in cold lines); $\\mathrm{WF_6+3H_2\\to W+6HF}$ (HF in exhaust). Teaching cold-trap placement and heated foreline design is a core part of tool integration.

### Frontier
- Fully electric abatement (reduces fuel cost, Scope 1)
- Heated plasma with real-time exhaust FTIR for gas-by-gas DRE reporting (needed for emission reporting)
- Fluorine recapture and recycle (e.g. F₂ or HF recovery from effluent)
- Low-GWP replacements and process changes (e.g. transitioning from C₄F₈ to lower-GWP fluorocarbons, or non-fluorine chemistries like Cl₂/HBr only where feasible).

### Dry-pump heat balance
A dry pump pumping a gas load $\\dot n$ against a foreline pressure $p_f$ dissipates compression power $P=\\dot n R T\\ln(p_\\text{exh}/p_f)$ plus mechanical losses, and the case temperature settles where this equals conduction and N₂ purge cooling. Running warm (100–200 °C) is deliberate: the sublimation/condensation temperature of by-products such as NH₄Cl or (NH₄)₂SiF₆ sets the minimum wall temperature, and the stage design makes the *exhaust* hotter than the *inlet* so by-products are carried out rather than deposited. Powder accumulation reduces clearances until the rotors seize, which is the dominant pump failure mode.`
}
});

N({id:'fab-power',parent:'fab',ord:16,title:'Fab power & facilities',short:'Hundreds of megawatts, sub-cycle voltage sags that scrap wafers, and why a fab is a power plant client.',tags:'fab power electricity voltage sag UPS chiller sub-fab facility energy TSMC megafab grid',
levels:{
simple:`A leading-edge fab needs as much electricity as a mid-sized town, and it needs it perfectly steady. A power dip lasting a fraction of a second can ruin thousands of wafers mid-process. So fabs have their own substations, battery and flywheel ride-through systems, and big chillers and compressors in the basement to remove the heat. Most of the building's footprint is not the cleanroom itself but the "sub-fab" beneath it, packed with pumps, gas systems, and abatement units that support every tool above.`,
grad:`### Scale
A leading-edge megafab draws roughly 100–300+ MW at full ramp (est.); EUV-heavy fabs are more power-hungry, since an EUV scanner draws ~1 MW (est. ~1.0–1.5 MW for NXE:3600D/3800E class; High-NA higher). TSMC's total electricity use is on the order of 20+ TWh/year, near 8–9% of Taiwan's total (company/press reports, est. 2023–2025). Fabs in Arizona, Ohio, Texas, Dresden, Kumamoto, and Hsinchu add multi-hundred MW loads, a grid-planning issue.

### Where the power goes
- Process tools (EUV, etch, deposition, furnaces, with pumps and abatement): roughly half or more.
- HVAC/cleanroom air movement and chillers (heat removal): a third or so.
- Utilities (UPW, gases, compressed air, vacuum): remainder.
These shares vary by node and fab design.

### Power quality
Semiconductor tools are voltage-sag sensitive (SEMI F47 requires ride-through of defined sag profiles, e.g. 50% for 200 ms down to 70% for 500 ms), because motors, RF generators, and heaters trip. Fabs deploy dynamic voltage restorers, UPS (battery/flywheel), dual-feed substations, and onsite gas turbines or fuel cells where grid weakness exists. A one-cycle outage can scrap lots worth tens of millions of dollars.

### Cooling
Process cooling water loops at 17–25 °C for tools, chilled-water plants (often free-cooling in winter), and heat reclaim from compressors. Water-cooled tools reduce HVAC load vs air cooling.

### Sustainability
Renewable procurement (TSMC, Intel, Samsung targets), energy efficiency programmes, and water/energy cost per wafer. Since EUV doubles energy per layer versus DUV multipatterning, node migration raises kWh per wafer even when per-transistor energy falls.

### Strategic angle
Power reliability is a siting criterion and a national vulnerability (Taiwan grid, drought-limited hydro); US/EU subsidy packages include grid and water upgrades. AI-driven demand for advanced fabs compounds the load.`,
deep:`### Energy per wafer
Total fab electricity per 300 mm wafer-out at leading edge is on the order of 1–2+ MWh (est.), rising with EUV layer count. Energy per EUV exposure: source power ~250–600 W at intermediate focus requires $\\sim$ CO₂ laser input ~ 1 MW since conversion efficiency from drive-laser wall-plug to 13.5 nm in-band at IF is $\\sim 10^{-4}\\text{–}10^{-3}$ — roughly
$$\\eta_\\text{wall-plug} = \\frac{P_\\text{IF,13.5}}{P_\\text{wall}} \\sim 10^{-4}\\text{–}10^{-3}$$
which is why an EUV scanner draws ~1 MW to deliver a few hundred watts of in-band light at the intermediate focus, and far less reaches the wafer after the mirror train (see [[euvsource|EUV source]]).

### Sag ride-through
Tool power supplies hold up through DC-link capacitors: energy $E=\\tfrac12 C V^2$. For a load $P$, hold-up time $t=\\Delta E/P$, which for ~20 ms is typical. SEMI F47 sets the curve; real fab disturbance statistics (Weibull-distributed sag depth and duration) give an expected yearly scrap-event rate, driving investment in dynamic compensation. Cost model: expected annual loss $=\\lambda_\\text{sag}\\times P(\\text{sag exceeds tool tolerance})\\times\\text{WIP value}$.

### Thermal budget
Nearly all electrical power ends up as heat: a 200 MW fab must reject ~200 MW thermal via chillers (COP ~5–7, so ~30–40 MW electric) and cooling towers with ~0.5–1 L/kWh water evaporated; water-power nexus in Arizona is a design driver.

### Frontier
- On-site microgrids and fuel cells (Bloom) in US fabs; geothermal and nuclear PPAs under discussion.
- Wide-bandgap (SiC/GaN) rectifiers in tool power supplies to cut losses.
- Heat reclaim from vacuum pumps and chillers, and demand-flexible fab operation (idling non-critical utilities) as a grid service.

### Cost of a sag
With a mean time between harmful sags $T_s$ and wafer-in-process value $V_w$ exposed per event, with $T_s$ in years the annual expected loss is $L=\\dfrac{1}{T_s}\\,f_\\text{scrap}\\,V_w$. For $V_w\\sim$ USD 100M of exposed WIP, $f_\\text{scrap}=3\\%$ and $T_s=2$ years, $L\\approx$ USD 1.5M per year, which easily justifies a USD 5–10M ride-through system. This arithmetic explains why fabs in grid-weak regions invest in dynamic voltage restorers and on-site generation.`
}
});
// ---------- CVD ----------
N({id:'cvd-kinetics',parent:'cvd',ord:1,title:'CVD kinetics: reaction- vs transport-limited',short:'Why deposition rate follows Arrhenius at low T and flattens when gas supply to the surface takes over.',tags:'CVD Arrhenius activation energy mass transport limited surface reaction boundary layer Damkohler',
levels:{
simple:`A CVD film grows when gas molecules reach a hot wafer and react. Two things can be the slowest step: the chemical reaction itself, or the supply of gas to the surface. When the wafer is cool, the reaction is the bottleneck, and a few degrees of temperature change matter a lot, like cooking faster on a hotter stove. When it is hot, reactions are quick and the gas supply is the bottleneck, so the temperature hardly matters but gas flow and wafer geometry do. Engineers pick the regime on purpose: reaction-limited for even coverage on bumpy surfaces, supply-limited for fast, rugged high-throughput films.`,
grad:`### Two steps in series
The deposition flux is limited by the slower of (i) gas-phase transport across the boundary layer and (ii) the surface reaction:

$$\\frac{1}{R}\\propto \\frac{1}{h_g}+\\frac{1}{k_s}$$

with mass-transfer coefficient $h_g\\approx D/\\delta$ (weakly temperature-dependent, $D\\propto T^{1.5-1.8}/P$) and surface rate constant $k_s=k_0e^{-E_a/k_BT}$.

### The two regimes
| Regime | Temperature | Rate depends on | Uniformity set by | Conformality |
|---|---|---|---|---|
| Reaction (surface)-limited | low | $T$ strongly, $E_a\\sim 1.5\\text{–}2$ eV | wafer temperature | excellent |
| Transport-limited | high | gas flow, $P$, geometry, weakly $T$ | gas flow/ showerhead | worse (shadowing) |

An Arrhenius plot ($\\ln R$ vs $1/T$) shows a straight line (slope $-E_a/k_B$) that rolls over into a plateau; the knee shifts to higher temperature at low pressure because $D\\propto 1/P$ raises $h_g$.

### Practical consequences
- **LPCVD** ([[lpcvd-furnace|furnaces]]) runs at 0.1–1 Torr specifically to push the knee to high $T$, so batch furnaces can stay in the reaction-limited regime with wafers stacked a few mm apart.
- **APCVD / SACVD** operate at high pressure, closer to transport-limited, requiring careful gas distribution.
- **PECVD** ([[pecvd-physics|plasma-enhanced]]) provides radicals so reaction rates are high even at 300–400 °C, with moderate temperature sensitivity.
- Doping, loading effects (depletion along the furnace), and pattern-density dependence ("microloading") all arise from the transport side.

### Sticking coefficient and conformality
Step coverage in a feature of aspect ratio $AR$ depends on the sticking probability $s$: low $s$ (reaction-limited) gives near-100% conformality; $s\\to1$ (Knudsen-transport-limited) gives bread-loafing. ALD ([[ald-selflimiting|self-limiting ALD]]) is the limit of $s\\ll1$ per pulse with saturation.`,
deep:`### Boundary-layer model
For a stagnant layer of thickness $\\delta$, steady diffusion gives flux $J=D(C_\\infty-C_s)/\\delta$. A first-order surface reaction consumes $J=k_sC_s$. Eliminating $C_s$:
$$J=\\frac{C_\\infty}{1/h_g+1/k_s},\\qquad R=\\frac{J}{N_f}$$
where $N_f$ is atoms per unit volume of film ($\\approx 5\\times10^{22}$ cm⁻³ for Si). The Damköhler number $\\mathrm{Da}=k_s/h_g$ separates regimes ($\\mathrm{Da}\\ll1$ reaction-limited; $\\mathrm{Da}\\gg1$ transport-limited). In a horizontal cold-wall reactor $\\delta\\propto\\sqrt{\\nu x/u}$ grows downstream, giving thickness gradients; rotating-disk or showerhead geometries make $\\delta$ uniform.

### Knudsen regime inside features
For feature widths $w<\\lambda$ (mean free path), molecular flow governs; with sticking $s$ the steady-state concentration decays as $C(z)=C_0\\,\\cosh[(L-z)\\phi]/\\cosh(L\\phi)$, with Thiele modulus $\\phi=\\sqrt{(s\\bar v/(2D_K))\\cdot(2/w)}\\,$ (D_K: Knudsen diffusivity $=w\\bar v/3$). Step coverage is high when $\\phi L\\ll1$, i.e. $s\\,AR^2\\lesssim 1$. This quantifies why $s<10^{-3}$ precursors are needed for $AR>20$.

### Gas-phase chemistry and parasitic reactions
In silane CVD, homogeneous nucleation $\\mathrm{SiH_4\\to SiH_2+H_2}$ produces silylene and eventually particles above a critical pressure/temperature, imposing a ceiling on pressure for LPCVD poly ($\\sim 600$ °C, $<1$ Torr). Surface inhibition by hydrogen adsorption gives Langmuir–Hinshelwood rate laws $R\\propto k P/(1+KP_{H_2})$, with negative order in H₂.

### Frontier
- Computational flow + chemistry models (CHEMKIN, CFD) coupled to ML surrogates for recipe tuning.
- Low-temperature CVD (< 400 °C) for BEOL-compatible films and monolithic 3D.
- Pulsed/cyclic CVD hybrids that interpolate between CVD and ALD for gap-fill.

### Quick numerical check
For silane LPCVD of polysilicon with $E_a\\approx1.7$ eV, the rate rises by $\\exp\\!\\left[\\tfrac{E_a}{k_B}\\left(\\tfrac{1}{T_1}-\\tfrac{1}{T_2}\\right)\\right]$ between $T_1$ and $T_2$; from 600 to 630 °C ($873\\to903$ K) this is $\\approx e^{0.75}\\approx 2.1\\times$. Gas-phase diffusivity changes only by $(903/873)^{1.7}\\approx 1.06$. This asymmetry (a ~$2\\times$ change in reaction rate versus ~6% in transport) is what makes reaction-limited deposition thermally sensitive and transport-limited deposition thermally forgiving, and it is why furnace temperature control to $\\pm0.5$ °C is a core specification.

### Rate expression summary
Combining the two resistances in series, the film growth rate is
$$R=\\frac{C_\\infty}{N_f}\\,\\frac{h_g\\,k_0e^{-E_a/k_BT}}{h_g+k_0e^{-E_a/k_BT}}$$
which reduces to the Arrhenius form for $k_s\\ll h_g$ and to $h_gC_\\infty/N_f$ in the transport-limited limit; the temperature at which the two terms are equal marks the knee on an Arrhenius plot.`
}
});

N({id:'lpcvd-furnace',parent:'cvd',ord:2,title:'LPCVD & vertical furnaces',short:'Batch tubes holding 100+ wafers at 600–800 °C for poly-Si, silicon nitride and TEOS oxide.',tags:'LPCVD vertical furnace batch polysilicon silicon nitride DCS Kokusai TEL ASM Naura thermal',
levels:{
simple:`A vertical furnace is a tall quartz tube, like a thermos, loaded with a rack of 100 or more wafers standing in a stack. The tube is heated to several hundred degrees and filled with a low-pressure gas, and every wafer in the stack is coated at once. It is slow per wafer, but since it processes a whole batch together, it is cheap per wafer, and the films it makes are very uniform and clean. It is the workhorse for thick-ish, high-quality layers like polysilicon and silicon nitride.`,
grad:`### Process basics
LPCVD runs in hot-wall quartz or SiC tubes at ~0.1–1 Torr. Typical films:
| Film | Chemistry | Temperature |
|---|---|---|
| Poly-Si | SiH₄ (→ Si + 2H₂) | 580–650 °C |
| Si₃N₄ | SiH₂Cl₂ (DCS) + NH₃ | 750–800 °C |
| TEOS SiO₂ | Si(OC₂H₅)₄ | 650–750 °C |
| HTO (high-temp oxide) | SiH₂Cl₂ + N₂O | 800–900 °C |
| ALD-in-furnace SiN/SiO₂ | e.g. HCD (Si₂Cl₆) + NH₃ at lower T | 500–630 °C |

### Why furnaces still matter
- **Throughput per wafer:** 100–150 wafers/batch (A412-type tools ~ 100–150; Kokusai and TEL similar).
- **Excellent uniformity and step coverage** from reaction-limited operation ([[cvd-kinetics|see kinetics]]).
- **Thermal budget:** a long soak is a feature for SiN stress control and a limitation for dopant diffusion.
- 3D NAND and DRAM use furnace poly, nitride, and ALD-quality films by the hundreds of layers.

### Engineering details
Temperature ramp along the tube (a "ramped" profile) compensates for gas depletion along the load; dummy wafers at ends; boat rotation; loading-effect corrections; load-lock to minimise native oxide; particle control via periodic in-situ clean with ClF₃/NF₃ or HF. Low-temperature batch ALD (e.g. SiN by BTBAS, DIPAS or HCDS) is increasingly used for spacers and 3D NAND liners.

### Players
Kokusai Electric (vertical furnace and batch ALD leader, ex-Hitachi Kokusai), Tokyo Electron (TEL, Telius/Trias), ASM International (A412, high-end), Naura (Beijing, major supplier to SMIC/YMTC; reported to account for the majority of tools on SMIC's 28 nm furnace/oxidation steps), Centrotherm, Thermco/Amtech.

### Failure modes
Thickness taper along the boat, particle flaking from quartz (film accumulation), edge exclusion, and wafer bow/stress in nitride-poly stacks.`,
deep:`### Depletion model
Along a tube of length $L$ with plug flow velocity $u$ and wall/wafer sink, the reactant concentration decays as
$$C(z)=C_0\\exp\\!\\left(-\\frac{k_\\text{eff}\\,A_\\text{wafer}}{Q}\\,z\\right)$$
where $A_\\text{wafer}$ is surface per unit length of load. Without compensation the downstream wafers see lower rates. A temperature ramp $\\Delta T(z)$ raises $k_s$ downstream by $\\Delta R/R\\approx (E_a/k_BT^2)\\Delta T$; for $E_a=1.7$ eV at 900 K, $\\sim 2.4\\%$/K, so a 10 K ramp compensates $\\sim 25$% depletion.

### Inter-wafer diffusion
Wafers separated by gap $g$ (~5–10 mm) have reactant exchange via annular flow; wafer-edge enhancement ("fast edge") arises since edge atoms see gas first. Radial uniformity with $\\mathrm{Da}$-limited growth: $\\Delta t/t \\sim \\mathrm{Da}\\,(R_w/g)^2$-style penalties, so lowering $T$ or pressure widens the process window.

### Film physics
- **LPCVD poly:** amorphous below ~570 °C, crystalline columnar above; grain size and surface roughness are strongly temperature dependent, hence strict $\\pm0.5$ °C control. Boron-doped in-situ for gates historically, now for dummy gates and 3D NAND channels.
- **LPCVD nitride:** intrinsic tensile stress of ~1 GPa from hydrogen loss and densification; stress tuned by NH₃/DCS ratio. As geometry shrinks, the high thermal budget of LPCVD SiN (>700 °C) conflicts with GAA constraints, motivating plasma/thermal ALD nitrides.

### Frontier
- Low-temperature, high-conformality SiN ALD in batch tools (e.g. at 400–550 °C with halogen-free amine precursors) for spacers.
- Poly-Si channels for 3D NAND with deposition–grain-growth engineering (anneals, Ni-based crystallisation) to increase cell current at 200–300+ layers.
- Batch ALD of high-k for DRAM capacitors (ZrO₂-Al₂O₃-ZrO₂ stacks) in furnace-like tools.

### Stress and wafer bow
Film stress follows Stoney's relation $\\sigma_f=\\dfrac{E_s h_s^2}{6(1-\\nu_s)\\,h_f}\\,\\kappa$, so bow $\\kappa$ grows linearly with film thickness at fixed stress. A 100 nm LPCVD nitride at +1 GPa on a 775 µm wafer ($E_s/(1-\\nu_s)\\approx180$ GPa) gives a radius of curvature of roughly $R=1/\\kappa\\approx 180$ m (about 60 µm of bow across 300 mm). Furnace films are deposited on both sides of the wafer, which partly cancels the bow, so backside film removal is itself a process step to be controlled.`
},
policy:{who:`Vertical furnaces/batch: Kokusai Electric and TEL are the incumbents; ASM International for high-end; Naura leads China; ranking by share is est. as vendors do not segment furnace revenue.`,choke:`Moderate: furnace technology is mature, but advanced low-temperature batch ALD for nitride spacers and 3D NAND poly is concentrated in a few firms.`,china:`Naura's oxidation/diffusion furnaces are reported to be a majority of the installed tools on SMIC's 28 nm lines (CSIA/TrendForce reporting, 2025/26); Piotech and others are entering batch ALD.`,controls:`Certain advanced deposition tools and ALD with specific capabilities fall under ECCN 3B001/3B993 families after Oct 2022/Oct 2023/Dec 2024 BIS rules; basic furnaces for mature nodes are broadly licensable outside the Entity List. Exact thresholds are rule-specific; check the current CFR text.`}
});

N({id:'pecvd-physics',parent:'cvd',ord:3,title:'PECVD physics & film stress',short:'Plasma-generated radicals let you deposit nitride and oxide at 300–400 °C; dual-frequency RF tunes stress.',tags:'PECVD plasma enhanced CVD dual frequency RF stress hydrogen content silane nitride TEOS showerhead',
levels:{
simple:`Heating wafers to 700 degrees would damage the wiring already built. A plasma, an electrically charged gas, can break up the gas molecules at low temperature instead, supplying very reactive fragments called radicals that react at the surface. That lets a fab lay down insulating films at 300–400 degrees without hurting the copper or transistors below. By changing how hard ions hit the growing film, engineers also tune whether the film is stretched or squeezed, which matters because a film under too much stress can bend the whole wafer or crack.`,
grad:`### What the plasma does
A capacitively coupled RF plasma ([[plasma-ccp-icp|CCP]]) at 0.5–10 Torr dissociates SiH₄, NH₃, N₂O, TEOS or O₂ into radicals (SiH$_x$, NH$_x$, O, N), which adsorb and react on a 200–400 °C surface. Electron temperature $\\sim 2\\text{–}4$ eV drives dissociation while the gas stays near wall temperature.

### Typical films
- **PECVD SiO₂:** SiH₄+N₂O or TEOS+O₂ (better step coverage).
- **PECVD SiN:** SiH₄+NH₃(+N₂), with 15–25 at% H (N–H and Si–H bonds).
- **SiCN, SiOC (low-k), a-C hardmask, a-Si, SiON.**

### Dual-frequency stress control
Combining high-frequency (13.56/27/60 MHz) for plasma density with a low-frequency bias (~100–400 kHz) controls ion energy: stronger bombardment densifies the film and makes it compressive (up to −2 GPa); low bombardment gives tensile films (+1 GPa). This enabled stress-memorization and nitride liners for strained transistors, and stress balancing in 3D NAND oxide/nitride stacks that otherwise bow the wafer.

### Problems
- **Hydrogen:** incorporated H outgasses on anneal, causing blistering and affecting NBTI/hot-carrier in FEOL; BEOL tolerates it.
- **Poor step coverage** (typically 60–80%) vs LPCVD; fixed by TEOS chemistry or PEALD.
- **Uniformity:** edge effects, showerhead design; very large wafers are tolerant but 3D NAND films need nm-level uniformity across >100 layers.
- **Particles** from gas-phase nucleation and flaking chamber deposits, requiring NF₃ remote-plasma clean.

### Where it dominates
3D NAND oxide/nitride stack deposition (up to ~300+ pairs), BEOL dielectric barriers (SiCN), hardmasks, passivation, and pad-level packaging. Applied (Producer), Lam (VECTOR), TEL, ASM, Piotech and Naura/others supply tools.

### Process window in numbers
Typical PECVD nitride: SiH₄ 100–300 sccm, NH₃ 1–5 slm, N₂ 2–10 slm, 3–6 Torr, 300–400 °C, HF power 500–1500 W at 13.56 MHz plus 100–500 W LF, rate 5–15 nm/s with thickness uniformity better than 1% (1σ) on 300 mm.`,
deep:`### Radical flux vs ion flux
Deposition rate has a radical-limited component $R=s\\,\\Gamma_r/N_f$ and an ion-assisted component. The sheath voltage at the powered electrode with a bias at low frequency gives ion energies up to $\\sim e\\hat V_{LF}$. Film density $\\rho$ rises with ion energy $E_i$ via subplantation; compressive stress scales as
$$\\sigma_c \\approx k\\,\\Gamma_i\\,E_i^{1/2}\\ \\text{(Davis model, with saturation and relaxation at high T)}$$
so stress can be tuned smoothly from tensile to compressive by LF power fraction. At high fluence, stress relaxes by hot-spot thermal spikes. In SiN, stress couples to Si–H/N–H density: tensile films shrink on anneal as H leaves (Δ in the 100s of MPa).

### Plasma chemistry constraints
Silane dissociation by electron impact ($\\sim$ 8–10 eV threshold) yields SiH₃ as the main film precursor with low sticking probability (~0.1–0.3), giving smooth, conformal-ish growth; higher-order silanes/silylene have higher sticking, giving poor step coverage and, at high power, powder formation (dusty-plasma regime). Pulsing the RF (duty cycle 10–50%) reduces particle growth by letting negative particles escape in the afterglow.

### Wafer bow
Stress-thickness product $\\sigma h$ produces curvature via Stoney's equation $\\kappa=6\\sigma h/(E_sh_s^2)$ (with $E_s$ biaxial modulus). In 3D NAND, hundreds of layers accumulate a large total $\\sigma h$, so compensation by backside films and alternating compressive/tensile layers is required to stay within lithography chuck tolerance.

### Frontier
- **Low-temperature, hydrogen-free dielectrics** for monolithic stacking.
- **Cryogenic / low-T PECVD oxide** for high-aspect-ratio hole fill and stress-neutral 3D NAND stacks.
- Gas-chemistry changes to lower GWP (see [[fab-abatement|abatement]]), and ML-based chamber matching.

### Deposition model
A simple radical-limited model gives the rate $R=\\dfrac{s_r\\,\\Gamma_r}{N_f}$ with radical flux $\\Gamma_r=\\tfrac14 n_r\\bar v$, so $R$ scales with the radical density $n_r\\propto P_\\text{RF}\\,n_\\text{gas}$ until the gas is depleted. Typical SiH₃ densities of $10^{11}$–$10^{12}$ cm⁻³ and $\\bar v\\sim 5\\times10^4$ cm/s with $s_r\\approx0.2$ give $s_r\\Gamma_r\\sim10^{14}$–$10^{15}$ cm⁻²s⁻¹, i.e. ~0.05–0.5 nm/s from a single radical; the several-nm/s rates of production PECVD require higher radical densities and several depositing species.`
}
});

N({id:'cvd-gapfill',parent:'cvd',ord:4,title:'Gap-fill dielectrics: HDP, SACVD, flowable',short:'How to fill a 10 nm-wide, 300 nm-deep trench with oxide without leaving a void.',tags:'gap fill HDP-CVD SACVD flowable CVD FCVD STI void seam spin-on dielectric ozone TEOS',
levels:{
simple:`Between transistors, fabs dig narrow trenches and fill them with glass for electrical isolation. The trick is to fill them completely. If the trench mouth closes before the bottom is full, a hollow void forms, which later traps chemicals or shorts wires. Engineers use several tricks: bombarding the film so it is sputtered off the corners while depositing, using gas chemistry that flows like honey and settles to the bottom, or growing glass slowly at the surfaces with a chemical that spreads evenly.`,
grad:`### The problem
A conformal film grows equally on sidewalls and bottom, so the sidewalls pinch off, leaving a seam or void. Gap-fill methods fight pinch-off with bottom-up growth.

### Methods
- **HDP-CVD (high-density plasma, SiH₄/O₂/Ar):** simultaneous deposition and Ar sputter-etch. Sputter yield peaks at ~45–60° incidence, so the overhang at the trench corner is removed faster than the flat or bottom, keeping the opening wide ("dep/etch ratio" tuned). Used for STI down to ~ 50 nm gaps; limit around AR ~6–8. Applied Ultima is the reference tool.
- **SACVD (sub-atmospheric O₃/TEOS):** surface-reaction-limited, good conformality plus flow at ~400 °C, HARP process (Applied) for AR 7–12.
- **Flowable CVD (FCVD):** Si–N–H oligomers condense as a liquid-like film that flows into gaps, then are converted to oxide by steam/UV/anneal (Applied Eterna FCVD, Lam, TEL). Enabled FinFET-era STI and ILD0 fills at AR >10–20.
- **Spin-on dielectric (SOD):** polysilazane, cured to SiO₂; used in memory.
- **ALD/PEALD oxide + densification** for the narrowest fills.

### Trade-offs
Conversion shrinkage from FCVD/SOD (up to 15–20% volume change) causes stress and fin bending; film quality (wet-etch rate ratio vs thermal oxide) needs high-temp anneal that GAA thermal budgets may not allow. Seams often remain and become a problem on CMP and etch (the seam opens and pits).

### Why it matters at advanced nodes
GAA forks, dense FinFET pitch (< 30 nm) and 3D NAND slit/hole filling push AR so high that bottom-up fills (plasma-enhanced selective deposition, or inhibitor-assisted ALD) are under development.

### Quality metrics
Gap-fill films are judged by wet-etch-rate ratio (WERR) against thermal oxide (target <2 after anneal), seam position and width, film shrinkage, and density, because a porous seam etches orders of magnitude faster in dilute HF and becomes a defect during later clean steps.`,
deep:`### Why HDP works: angular sputter yield
Sputter yield varies with ion incidence angle $\\theta$ as $Y(\\theta)=Y_0\\cos^{-f}\\theta\\,\\exp[-\\Sigma(\\cos^{-1}\\theta-1)]$ (Yamamura), peaking at $\\theta\\sim 60$–70° for Ar$^+$ on SiO₂. At a trench corner the exposed surface has a 45° facet: the net rate there is $R_\\text{net}=R_\\text{dep}-Y(\\theta)\\Gamma_i/N_f$, which can go to zero or negative while the flat bottom still grows. The dep/sputter ratio $D/S\\approx 3\\text{–}8$ selects between full facet suppression and net deposition. Fundamental limit: sputtered material redeposits on opposite sidewalls, narrowing the neck.

### Flow physics for FCVD
The oligomer film is a viscous liquid of viscosity $\\eta(T)$ filling by capillary and gravity-driven flow into the gap. Penetration time scales like $t\\sim \\eta L^2/(\\gamma w)$ with surface tension $\\gamma$ and gap width $w$ (Washburn-like). The film must remain fluid until the bottom fills yet solidify after, so cure schedules (low-T fluid phase, then ramp) are engineered. Cross-linking shrinkage generates tensile stress $\\sigma\\approx E\\,\\varepsilon_\\text{shrink}/(1-\\nu)$ which can bend 5 nm-wide fins by nanometres.

### Seam formation and etch pits
A seam arises where two growth fronts meet; it carries lower density and a faster wet-etch rate. CMP and HF dips widen it. Seam-free fills via inhibitor/promoter chemistry (e.g. bottom-up growth by catalytic surfaces — "superconformal" SiO₂ using aminosilane + catalyst, as in Gordon's work) are research topics.

### Frontier
- Bottom-up and catalytic ALD oxide for sub-10 nm gaps.
- Gas-cluster ion/ low-T plasma densification to avoid >700 °C anneals.
- Area-selective fill (see [[asd-area-selective|ASD]]).

### Void criterion
For a trench of width $w$ and depth $d$ with a net deposition rate on the sidewall $R_s$ and bottom $R_b$, void-free fill requires the opening to remain open until the bottom reaches the top: $\\dfrac{d}{R_b}\\lesssim\\dfrac{w}{2R_s}$. Hence the required bottom-to-sidewall growth ratio is
$$\\dfrac{R_b}{R_s}\\gtrsim\\dfrac{2d}{w}=2\\,AR$$
For $AR=10$ the bottom must grow at least 20 times faster than the sidewall, which no conformal film achieves; HDP and flowable processes work by making $R_s$ small (sputtering back or viscous flow) rather than $R_b$ large.`
}
});

N({id:'cvd-tungsten',parent:'cvd',ord:5,title:'Tungsten and molybdenum fill',short:'WF6 CVD fills contacts and NAND word lines; molybdenum is displacing it as lines shrink.',tags:'tungsten CVD WF6 SiH4 nucleation contact fill word line molybdenum Mo MoCl5 resistivity size effect fluorine',
levels:{
simple:`Tungsten is a tough metal that can be deposited from a gas, so it is the traditional plug that fills tiny holes connecting transistors to wiring. It is also used to fill the huge stacks of horizontal layers in 3D NAND flash. But as the holes and gaps get smaller, a thin liner used to stop tungsten from sticking badly eats up an ever bigger share of the volume and raises resistance. That is pushing the industry toward molybdenum, which needs less liner and conducts better in tiny wires.`,
grad:`### Tungsten CVD
Two steps:
1. **Nucleation:** WF₆ is reduced by SiH₄ or B₂H₆ (and ALD pulses) to form a ~2–5 nm seed layer on TiN. $\\mathrm{2\\,WF_6+3\\,SiH_4\\to 2\\,W+3\\,SiF_4+6\\,H_2}$.
2. **Bulk fill:** WF₆ + H₂ at 300–450 °C, 10–100 Torr: $\\mathrm{WF_6+3H_2\\to W+6HF}$.
Conformal, reaction-limited, so it fills vias and contacts with AR >10. A TiN barrier is needed because WF₆ attacks Si and SiO₂ (fluorine penetration, "volcano" defects).

### Where W is used
- **MOL contacts and local interconnect** ([[mol|MOL]]).
- **3D NAND word lines** (fill of laterals through slits); the TiN/W stack makes the wordline, with a high-k blocking layer.
- **DRAM buried word lines / bit lines.**

### Why Mo and Ru?
Resistivity of narrow lines rises from surface and grain-boundary scattering. Figures of merit: bulk resistivity $\\rho_0$ times electron mean free path $\\lambda$ (lower is better in the scaling regime).
| Metal | $\\rho_0$ (µΩ·cm) | $\\lambda$ (nm) | $\\rho_0\\lambda$ (10⁻¹⁶ Ω·m²) |
|---|---|---|---|
| Cu | 1.7 | ~39 | ~6.7 |
| W | 5.6 | ~19 | ~10.7 |
| Mo | 5.3 | ~11 | ~5.9 |
| Ru | 7.1 | ~6.7 | ~4.8 |
Mo requires little or no TiN liner (bare dielectric adhesion with thin nucleation), cutting the "dead" volume, and lowers word-line resistance in 200+ layer NAND. Lam (ALTUS Halo) and others introduced Mo ALD for NAND; ASM, Applied, and TEL pursue Mo/Ru ALD/CVD (MoCl₅, MoO₂Cl₂, Mo(CO)₆ precursors with H₂).

### Issues
Mo precursor cost and oxide volatility (MoO₃ sublimes ~700 °C), Cl residue and corrosion, and adhesion; fluorine-free W (via WCl₅/WCl₆) to eliminate F attack; stress and wafer bow in thick metal-fill stacks.`,
deep:`### Resistivity scaling models
The Fuchs–Sondheimer (surface) and Mayadas–Shatzkes (grain boundary) models give
$$\\rho(w)\\approx\\rho_0\\left[1+\\frac{3}{8}\\frac{\\lambda}{w}(1-p)+\\frac{3}{2}\\frac{\\lambda}{d}\\frac{R}{1-R}\\right]$$
for line width $w$, grain diameter $d$, specular fraction $p$ and grain-boundary reflection $R$. A smaller $\\lambda$ cuts both penalties, so metals with $\\rho_0\\lambda$ small win below ~10 nm. In W, grain boundaries and the TiN liner (resistive, 3–5 nm of ~200 µΩ·cm material) dominate; Mo's shorter $\\lambda$ and lower-liner needs give crossover below ~15–20 nm critical dimension. First-principles calculations (e.g. Gall, Hegde) indicate even smaller-$\\rho_0\\lambda$ candidates (Rh, Ir, NiAl intermetallics, MAX phases) but few are manufacturable.

### Reaction kinetics
H₂ reduction of WF₆ is first order in WF₆ and half order in H₂ (dissociative adsorption), with $E_a\\approx 0.7\\text{–}1$ eV in the reaction-limited regime; HF byproduct inhibits (negative order), making pulsed processes valuable. Fill in lateral NAND structures requires low sticking and long diffusion times, so very high pressure and long dose or ALD cycles are used; the fill "pinch-off" causes seams that stress the metal.

### Failure modes
- **Fluorine attack** at TiN grain boundaries: forms TiF₃ and lifts metal.
- **Film stress** of ~1–2 GPa tensile (W) and wafer bow >100 µm.
- **Mo oxidation** in air: MoO₃ volatilises and attacks adjacent layers during anneal; passivation required.

### Frontier
Selective W/Mo bottom-up fills (inhibitors), liner-free ALD, Ru direct etch for subtractive metal patterning, and hybrid Mo-based approach for backside power rails ([[bspdn|BSPDN]]).

### Conformality in lateral NAND structures
Filling a lateral slot of height $h$ and depth $L$ through a vertical slit means the precursor must diffuse a distance $L$ in a gap of height $h$. The Knudsen diffusivity $D_K=\\tfrac13 h\\bar v$ and the characteristic fill time $t\\sim\\dfrac{N_f\\,L^2}{D_K\\,C_0\\,s}\\propto \\dfrac{L^2}{h}$ means halving the gap height *doubles* the fill time at fixed depth. With 20–30 nm gaps and tens of nm of TiN liner, the unfilled gap is only 10–20 nm, a quantitative reason for liner-free Mo.`
},
policy:{who:`W CVD/ALD tools: Applied Materials, Lam Research (largest in NAND W/Mo fill, ALTUS family), TEL, ASM; Mo/Ru ALD under development at all. Tungsten precursor WF₆ is made by a few gas companies (Kanto Denka, Linde, Air Liquide, Central Glass).`,choke:`Tungsten ore and ammonium paratungstate are China-dominated (>80% of global supply, USGS est.); China added tungsten to its export licensing list in Feb 2025 (tungsten, tellurium, bismuth, molybdenum, and indium phosphide plus two indium precursors; not indium metal).`,china:`China controls most tungsten and molybdenum mining/refining; Piotech and Naura are developing domestic W/Mo ALD/CVD for YMTC/CXMT.`,controls:`China's Feb 2025 export licensing on W, Te, Bi, Mo and indium phosphide/precursors affects precursor supply chains for non-Chinese fabs. US/allied controls cover advanced deposition tools via ECCN 3B001/3B993 (rule-specific).`}
});

// ---------- ALD ----------
N({id:'ald-selflimiting',parent:'ald',ord:1,title:'ALD self-limiting chemistry & the ALD window',short:'Why one pulse deposits at most a monolayer, and what sets growth per cycle.',tags:'ALD self-limiting saturation growth per cycle GPC ALD window purge steric hindrance conformality Langmuir',
levels:{
simple:`In atomic layer deposition, the wafer is exposed to one gas that sticks to the surface until every available spot is taken, then no more can stick. After a purge, a second gas reacts with that layer to rebuild the surface, again just once. Each full cycle adds a fraction of an atomic layer, perfectly even over the whole wafer and deep into pits and trenches. Repeating the cycle a few hundred times builds a film whose thickness you control just by counting cycles.`,
grad:`### Cycle logic
A binary ALD cycle: A pulse → purge → B pulse → purge. Self-limiting means the surface reaction stops when the reactive sites are consumed, so growth per cycle (GPC) saturates with dose rather than scaling with time. GPC is typically 0.3–1.5 Å, well below a monolayer, due to steric hindrance by ligands that block neighbouring sites.

### The ALD window
Temperature window where GPC is constant:
- **Too low:** precursor condenses (CVD-like excess growth) or reactions are incomplete.
- **Too high:** precursor decomposes (CVD-like) or desorbs (low GPC).
Typical windows: TMA/H₂O 150–300 °C; HfCl₄/H₂O 250–350 °C; TiCl₄/NH₃ 350–500 °C.

### Required dose and conformality
In a feature of aspect ratio $AR$, the exposure to saturate the bottom scales as $\\propto AR^2$ (Gordon model), so $AR=50$ needs ~2500× the flat-surface dose of the same chemistry. Practical requirement: high vapour pressure, high reactivity, thermal stability of the precursor.

### Precursor design checklist
Volatile, thermally stable up to the window, reactive with surface groups, non-reactive with itself, with clean, volatile by-products and no etchant byproducts; low cost and safe. Typical classes: metal halides (HfCl₄, TiCl₄, WF₆), alkyls (TMA, DEZ), alkylamides (TDMAH, TEMAH, TDMAT), cyclopentadienyls, β-diketonates, amidinates.

### Co-reactants
H₂O, O₃, O₂ plasma (oxides); NH₃, N₂/H₂ plasma (nitrides); H₂, plasma H₂, or silanes (metals).

### Throughput limits
A single-wafer ALD chamber might achieve ~1–5 nm/min, so films are thin (<10 nm) or run in batch/spatial/ multi-station tools. Hence ALD is used where conformality and thickness control justify the cost: gate dielectric, spacers, barriers, high-k capacitors, SiN liners.

See [[ald-al2o3-tma|TMA/H₂O]], [[ald-hfo2-highk|HfO₂]], [[ald-tin|TiN]], [[ald-peald|PEALD]], [[asd-area-selective|area-selective ALD]].`,
deep:`### Langmuir kinetics
For a precursor at partial pressure $p$, surface coverage of reactive sites $\\theta$ obeys
$$\\frac{d\\theta}{dt}=s_0\\,\\Phi\\,\\frac{(1-\\theta)}{N_s},\\quad \\Phi=\\frac{p}{\\sqrt{2\\pi m k_BT}}$$
with initial sticking $s_0$ and site density $N_s$. Solution: $\\theta=1-\\exp(-t/\\tau)$, $\\tau=N_s/(s_0\\Phi)$. For $p=0.1$ Torr TMA, $\\Phi\\approx 10^{20}$ cm⁻²s⁻¹ and $N_s\\sim 5\\times10^{14}$ cm⁻², so with $s_0\\sim10^{-2}\\text{–}10^{-1}$, $\\tau\\sim$ 50–500 µs on a flat wafer. Saturation within ms is fine on flat surfaces but inside AR $>$ 100 holes it takes seconds.

### Steric hindrance and GPC
If each chemisorbed ligand shadows $n$ sites, saturation coverage is $\\theta_\\text{sat}=1/n$ of the dense site density. E.g. TMA (CH₃ ligands) leaves ~ one Al per 2–3 OH sites, GPC ~ 1.0–1.2 Å. Larger amide ligands give smaller GPC (~0.5–0.8 Å for HfO₂ from TDMAH).

### Diffusion-reaction in a hole
With Knudsen diffusion and sticking $s$, the penetration profile is a front. Saturation time for depth $L$ and width $w$:
$$t_\\text{sat}\\approx \\frac{N_s L^2}{D_K\\,C_0}\\quad\\Rightarrow\\quad \\text{dose}\\propto \\frac{L^2}{w}\\ \\text{(Gordon et al. 2003)}$$
with $D_K=w\\bar v/3$, and extra pulse-time from byproduct back-diffusion (purge ~ also scales as $AR^2$). In 3D NAND (AR>60 slits) and DRAM capacitor holes (AR~50–100), ALD cycle time is dominated by diffusion, motivating higher pressure, reactive co-reactants and stop-flow modes.

### Non-ideal chemistry
Partial decomposition (CVD component), reaction with byproducts (HCl, NH₄Cl solid formation in TiCl₄/NH₃ at low T), nucleation delays (island growth on H-terminated Si, requiring ~10–20 cycles), and substrate-dependent growth ("inhibition").

### Frontier
Machine learning for precursor discovery; new low-temperature metals (Ru, Co, Mo, Cu ALD); area-selective ALD; and 2D materials (MoS₂, WS₂) by ALD/CVD hybrid.

### Cycle time budget
Total cycle time $t_c=t_A+t_{pA}+t_B+t_{pB}$ with $t_p$ purges; for AR 50 holes each term scales as $\\text{AR}^2$, so a cycle that takes 0.5 s on a flat wafer can take 10–25 s in deep holes. For a 20 nm film at 0.8 Å/cycle (250 cycles) this is an hour or more of processing, which explains why 3D memory uses batch furnaces or reduces the number of cycles by using high-GPC chemistries.`
}
});

N({id:'ald-al2o3-tma',parent:'ald-selflimiting',ord:1,title:'Al2O3 from TMA + water (the model ALD process)',short:'The textbook ALD reaction: trimethylaluminium and water, ~1 Å/cycle.',tags:'ALD Al2O3 trimethylaluminum TMA water methane surface hydroxyl aluminum oxide barrier passivation',
levels:{
simple:`If atomic layer deposition has a "hello world," it's aluminium oxide made from two ingredients: trimethylaluminium (TMA), a liquid that catches fire in air, and water vapour. TMA is pulsed in and bonds to hydroxyl groups on the surface, giving off methane. Then water reacts with the leftover methyl groups, making new hydroxyl groups and more methane. The surface is back to where it started, with one extra thin layer of aluminium oxide. Each cycle adds roughly one ångström.

Because this chemistry is so well behaved, it is used to teach the technique, and also to coat solar cells, protect displays, and line tiny holes.`,
grad:`### Surface chemistry
Half-reactions on an OH-terminated surface (* = surface species):
1. $\\mathrm{|-OH + Al(CH_3)_3 \\to |-O-Al(CH_3)_2 + CH_4}$
2. $\\mathrm{|-Al-CH_3 + H_2O \\to |-Al-OH + CH_4}$
Net: $\\mathrm{2\\,Al(CH_3)_3+3\\,H_2O\\to Al_2O_3+6\\,CH_4}$. TMA also reacts with Al–O–Al bridges and, at high dose, with 3-fold sites; GPC ~1.0–1.2 Å at 200–300 °C, falling at higher T due to dehydroxylation.

### Why it's the model system
- High vapour pressure (~10 Torr at 20 °C), thermally stable to ~350 °C.
- Highly reactive, so saturation in tens of ms.
- Clean by-product (CH₄).
- Excellent conformality on AR > 1000 test structures.

### Uses
- **High-k stacks:** Al₂O₃ interfacial and capping layers (threshold-voltage tuning in pMOS HKMG as dipole layers; Al-doped HfO₂).
- **DRAM capacitor** ZrO₂/Al₂O₃/ZrO₂ stacks (leakage barrier).
- **Passivation:** field-effect passivation of silicon solar cells (PERC, TOPCon via negative fixed charge ~$10^{12}$–$10^{13}$ cm⁻²) — a large industrial ALD application beyond logic.
- **Encapsulation** of OLEDs and gas-barrier thin films; spacer in pitch multiplication.

### Gotchas
- Water is hard to purge (sticks to walls), requiring long purges at low T.
- Hydroxyl density drives nucleation on Si–H or on graphene/2D materials; needs ozone or seed layers.
- Pyrophoric TMA requires careful gas-cabinet design (see [[fab-specialty-gases|gas handling]]).
- Film as-deposited is amorphous with slight H and C contamination; ~ 9 eV bandgap; $k\\approx 8$–9; breakdown $\\sim$ 8–10 MV/cm.

### Process window in numbers
Typical conditions: TMA pulse 20–100 ms, purge 1–5 s, H₂O pulse 20–100 ms, purge 2–10 s at 1 Torr and 200–250 °C, giving ~1.1 Å/cycle with thickness non-uniformity <1% on 300 mm wafers. Below 150 °C the water purge time rises steeply because H₂O desorbs slowly; above ~300 °C GPC falls as surface hydroxyl density drops.`,
deep:`### Mechanistic detail (DFT and in-situ FTIR/QCM)
TMA chemisorbs via a Lewis acid–base interaction at an O site (adsorption energy $\\sim-0.5$ to $-1$ eV), then eliminates CH₄ by proton transfer from the OH group over a barrier of ~0.3–0.6 eV. The reaction proceeds at room temperature but byproduct and water removal limit practical rates at <100 °C. During the water half-cycle, remaining Al–CH₃ groups are hydrolysed; barrier ~0.2–0.5 eV. The cycle's GPC is
$$\\mathrm{GPC}=\\frac{\\Delta m}{\\rho_{film}A}\\approx \\frac{N_\\text{Al}\\,M_{Al_2O_3}/2N_A}{\\rho}$$
where $N_\\text{Al}\\sim 4\\text{–}5\\times10^{14}$ cm⁻² per cycle gives ~1.0–1.2 Å for $\\rho\\approx 3.0\\text{–}3.1$ g/cm³ amorphous film. QCM data show mass gain of ~ 20–35 ng/cm² per cycle.

### Fixed charge
Negative fixed charge in ALD Al₂O₃ on Si arises from tetrahedrally coordinated Al (AlO₄⁻) at the interface and an interfacial SiOx layer; a post-deposition anneal (~400 °C, forming gas) activates charge and chemical passivation by H, yielding surface recombination velocities of a few cm/s on silicon.

### Non-ideal behaviour at low T
Below ~100 °C, residual –OH and CH₃ (2–5% carbon) and film density falls (2.7–2.9 g/cm³); wet etch rates rise. Plasma-enhanced (O₂ plasma) ALD or ozone are used for low-T and plasma ALD improves density but may damage sensitive layers.

### Frontier
- TMA-based **area-selective ALD** with inhibitor SAMs.
- **Spatial ALD** for solar/ display Al₂O₃ at >1 nm/s-equivalent effective rates.
- **Sequential infiltration synthesis (SIS):** TMA infiltrates polymers (PMMA) to harden resists for etch masks, an emerging patterning tool.

### Hydroxyl density and GPC
The GPC is controlled by the OH density on the surface after the water half-cycle, $N_{OH}(T)$, which falls with temperature by dehydroxylation (from roughly 5–10 nm⁻² near room temperature to about 2–3 nm⁻² near 300 °C; approximate). Combined with the steric limit of one TMA per ~2 sites, the Al atoms deposited per cycle are
$$N_{Al}\\approx\\min\\!\\left(\\frac{N_{OH}}{n_\\text{site}},\\ N_\\text{steric}\\right)$$
which reproduces the observed monotonic decline of GPC with temperature above ~200 °C.`
}
});

N({id:'ald-hfo2-highk',parent:'ald',ord:2,title:'HfO2 high-k by ALD',short:'The gate dielectric since 45 nm: HfO2 at ~1.5–2 nm over a ~0.5 nm SiO2-like interface, deposited by ALD.',tags:'HfO2 hafnium oxide high-k gate dielectric ALD HfCl4 TDMAH TEMAH EOT ferroelectric Hf0.5Zr0.5O2 interfacial layer',
levels:{
simple:`A transistor's gate is separated from the channel by a thin insulator. For decades that was silicon dioxide, until it got so thin (about five atoms) that electrons simply leaked through it. Replacing it with hafnium oxide, which stores more charge per thickness, allowed a thicker physical layer with the same electrical effect and far less leakage. It is grown one atomic layer at a time with ALD, because it must be pinhole-free and uniformly a nanometre or two thick over billions of transistors.`,
grad:`### Why high-k
Gate capacitance $C=\\varepsilon_0 k/t$. The equivalent oxide thickness (EOT) $=t\\cdot(3.9/k)$. HfO₂ ($k\\approx 20$–25 in the amorphous/monoclinic phase) gives EOT 0.8–1 nm at physical thickness ~1.5–2 nm, reducing tunnelling leakage by orders of magnitude. Intel introduced Hf-based HKMG at 45 nm (2007); the industry followed with gate-first (Samsung/IBM) and gate-last (RMG, [[hkmg|HKMG]]).

### Chemistry
| Precursor | Co-reactant | Window | Notes |
|---|---|---|---|
| HfCl₄ | H₂O | 250–350 °C | clean film, Cl residue, solid precursor |
| TDMAH, TEMAH (amides) | H₂O or O₃ | 200–300 °C | liquid, C/N residue possible |
| Hf(NMe₂)₄ + O₃ | | lower T | better density |
GPC ~0.5–1 Å; films amorphous as-deposited, crystallising at 400–500 °C (needs control: crystal grain boundaries are leakage paths).

### Gate stack
Typical: chemical SiO₂ interface (~0.5–0.8 nm, from SC1/ozone) → ALD HfO₂ (1.5–2 nm) → PDA (post-deposition anneal, 600–900 °C spike) → capping TiN → La₂O₃/Al₂O₃ dipole layers for $V_T$ tuning → WFM (TiN, TiAl, TaN) → fill. EOT scaling is limited by interfacial layer and by the dipole layers; sub-0.7 nm EOT approaches the scavenging limit.

### Reliability trade-offs
Bias temperature instability (PBTI in nMOS from electron trapping in HfO₂), charge trapping, TDDB. Hf-silicate (HfSiOx) and nitridation reduce crystallisation and boron penetration but lower $k$.

### Beyond logic
- **DRAM:** ZrO₂-based capacitor dielectrics (k~40 as tetragonal/ cubic) and now HfO₂/ZrO₂ nanolaminates.
- **Ferroelectric HfO₂** (Hf$_{0.5}$Zr$_{0.5}$O₂, orthorhombic phase, discovered 2011) for FeRAM/FeFET/ FTJ memory, CMOS-compatible.
- **RRAM and MIM** dielectrics.`,
deep:`### Why $k$ varies with phase
Dielectric constant: amorphous ~16–20, monoclinic ~16–20, tetragonal up to 70 (with Zr/Si/Y doping stabilisation), cubic ~29; orthorhombic polar phase (Pca2₁) $k\\sim 30$ and ferroelectric with remnant polarisation $P_r\\approx 10\\text{–}25\\ \\mu\\text{C/cm}^2$. Doping and capping (TiN) under thermal stress during anneal select the phase by surface/ strain energy competition: for crystallite size $d$, surface energy differences stabilise the metastable (t/o) phase when $d\\lesssim 10$ nm (Materlik, Künneth, Kersch).

### Tunnelling and EOT
Gate leakage: direct tunnelling $J\\propto \\exp[-\\tfrac{4}{3}\\tfrac{\\sqrt{2m^*}}{\\hbar}\\,\\tfrac{\\Phi_B^{3/2}}{F}]$ (Fowler–Nordheim at high field) with barrier $\\Phi_B$ (HfO₂ CBO to Si ~1.5 eV vs 3.1 eV for SiO₂). Despite the lower barrier, the thicker physical layer ($t_\\text{phys}\\sim k/3.9\\times t_\\mathrm{SiO_2}$) gives $\\sim 10^3\\text{–}10^5$ lower leakage at the same EOT.

### Interface and scavenging
The IL regrows during anneals by oxygen diffusion through HfO₂; scavenging with reactive metal (Ti, Hf, TiAl) in the metal-gate lowers IL thickness and EOT but raises interface states and mobility degradation (remote phonon scattering and soft-optical phonons in high-k reduce mobility; IL thinness exposes channel to remote Coulomb scattering).

### Defects
Oxygen vacancies $V_O^{2+}$ (formation energy ~ 6 eV in neutral state) trap electrons, causing threshold shifts and BTI. Defect engineering via fluorine passivation, lanthanum incorporation, and nitrogen. Ferroelectric wake-up/fatigue involves vacancy redistribution.

### Frontier
- Ferroelectric HZO FeFET/FeRAM scaled to < 10 nm with endurance $>10^{10}$ cycles (still limited), ALD and in-situ plasma/ thermal anneal optimisation.
- Higher-k (La, Y-doped HfO₂, TiO₂/ZrO₂ with k >40) for DRAM at sub-1 nm EOT, and 2D semiconductor integration where native-oxide-less deposition on van der Waals surfaces requires seed layers (see [[gaaflow|GAA flow]]).

### Capacitance equivalence
For a stack of interfacial layer (IL, $k_{IL}\\approx 3.9$–5, thickness $t_{IL}$) and HfO₂ ($k\\approx 20$, thickness $t_{hk}$) in series,
$$\\text{EOT}=t_{IL}\\frac{3.9}{k_{IL}}+t_{hk}\\frac{3.9}{k_{hk}}\\approx 0.6+1.5\\times\\frac{3.9}{20}=0.89\\ \\text{nm}$$
Because the IL contributes two-thirds of the EOT in this example, shaving 0.2 nm of IL does more than eliminating the entire HfO₂ layer would, which is why IL scavenging is a central EOT-scaling lever (and why it comes with mobility penalties).`
},
policy:{who:`ALD high-k tools: ASM International (largest in high-k/metal-gate ALD, est.), Applied Materials, Lam, TEL, Kokusai (batch), Naura, Piotech, and others. Precursors (HfCl₄, TDMAH/TEMAH, ZrCp-type): Merck/EMD (Versum), Air Liquide, Entegris, SK Trichem, DNF, UP Chemical, Soulbrain (many Korean suppliers).`,choke:`Precursors are specialised and produced by a handful of firms; hafnium/zirconium is a by-product of nuclear-grade zirconium refining (limited number of sources: France, US, Russia, China).`,china:`China's domestic ALD tool makers (Piotech, Naura, Kingsemi's high-k tool) are qualifying HfO₂ ALD on 28 nm and below, with growing share at mature nodes (est.).`,controls:`ALD of high-k and metals falls under US ECCN 3B001/3B993 controls (Oct 2022, Oct 2023, Dec 2024 rule updates), notably deposition of Co, Ru, W, and certain GAA-specific ALD steps.`}
});

N({id:'ald-tin',parent:'ald',ord:3,title:'TiN by ALD: barriers and work-function metals',short:'TiCl4 + NH3 gives conformal TiN, used for barriers, gate work-function tuning and capacitor electrodes.',tags:'TiN ALD TiCl4 NH3 TDMAT work function metal gate barrier electrode TiAl TaN resistivity chlorine',
levels:{
simple:`Titanium nitride is a tough, gold-coloured, electrically conductive ceramic. In chips it serves as a barrier that stops metals from diffusing into insulators, and as the metal in the gate that sets the threshold voltage of the transistor (essentially its "turn-on" point). Growing it with ALD, from titanium tetrachloride and ammonia, lets it coat the inside of tiny holes and stacked sheets evenly to within a fraction of a nanometre, which matters because adding or removing one atom's thickness can shift how the transistor behaves.`,
grad:`### Chemistry
$\\mathrm{TiCl_4 + \\tfrac43 NH_3 \\to TiN + 4HCl + \\tfrac16 N_2}$ (net) at 350–500 °C; NH₄Cl by-product can condense at <~300 °C, clogging lines and contaminating the film. Alternative: TDMAT/TEMAT (Ti amide) + NH₃ at ~200–350 °C, plasma-assisted, which lowers T but adds C/O impurities and raises resistivity.

### Properties
- Resistivity of thin ALD TiN: 200–500 µΩ·cm (bulk TiN ~ 25 µΩ·cm), rising for <3 nm films.
- Work function: ~4.5–4.7 eV (mid-gap), tunable by thickness, N/Ti ratio, oxygen, and Al incorporation (TiAl, TiAlC for nMOS ~4.1–4.3 eV).
- Conformal to AR > 40.

### Applications
- **WFM (work function metal)** in HKMG ([[hkmg|HKMG]]) and GAA ([[gaaflow|nanosheet]]) stacks: TiN for pMOS, TiAl(C) for nMOS, multi-$V_T$ via thickness variation. In nanosheets, the gaps are < 10 nm between sheets so WFM thickness (<~1.5 nm per layer) must be exquisitely controlled — a key ALD challenge.
- **Barrier/adhesion layer** for W (CVD W requires TiN) and Cu in some schemes.
- **DRAM capacitor electrodes** and **3D NAND** word-line liners.
- **Hard masks** (TiN) for patterning.

### Challenges
Chlorine residue corroding or etching underlying layers; thickness-dependent work function (the "$\\Delta\\Phi_m$ vs thickness" effect from interface dipole and oxygen incorporation); wafer-level uniformity of ±1 Å; mixed-metal cycles (TiN/TaN laminates).

### Players
Applied Materials (Endura Ioniq family, Olympia), ASM (Pulsar, XP8, Eagle), Lam (ALTUS), TEL (TELINDY), Kokusai batch ALD, Naura, Piotech.

### Process window in numbers
TiCl₄ pulse 0.1–0.5 s and NH₃ pulse 0.5–2 s at 400–450 °C and 1–5 Torr give 0.3–0.6 Å/cycle; fully dense, low-Cl films are obtained above ~400 °C, whereas 300 °C TiN has higher Cl and resistivity.`,
deep:`### Reaction pathway
TiCl₄ chemisorbs on NH-terminated TiN: $\\mathrm{|-NH_x + TiCl_4\\to |-N-TiCl_{3}+HCl}$; NH₃ then ammonolyses residual Ti–Cl: $\\mathrm{|-TiCl + NH_3\\to |-Ti-NH_2+HCl}$. Higher temperatures (>400 °C) reduce Cl content (<1 at%) and lower resistivity via crystallisation; NH₃ thermal chemistry has $E_a\\sim 0.6$ eV for Cl elimination. A post-treatment (NH₃ plasma, H₂ plasma, or a thermal anneal) densifies the film.

### Work-function physics
The effective metal work function $\\Phi_{m,eff}$ differs from the vacuum value by Fermi-level pinning and interface dipoles at the metal/HfO₂ interface. For TiN: $\\Phi_{m,eff}$ shifts with film thickness because oxygen from the high-k diffuses in (raising Φ), with a saturating dependence $\\Phi(t)=\\Phi_\\infty-\\Delta\\Phi\\,e^{-t/\\lambda}$ over ~2–3 nm. Al diffusion from TiAl to the interface lowers Φ via Al–O dipoles, forming the nMOS work function. The mixing ratio at the HfO₂/TiN interface sets $V_T$ to ~10 mV precision, requiring Å-level ALD control.

### Nanosheet gap-fill
The WFM must coat 360° around a sheet with inter-sheet gap ~ 8–12 nm (shrinking); with 2 × 1.5 nm TiN per surface, the remaining gap for the metal fill must still be open. Maximum permissible WFM thickness is a primary design constraint, and scaling to 3–4 nm gap (CFET) requires thinner, more efficient WFMs (e.g. Mo-based, dipole layers and WFM-free $V_T$ tuning).

### Frontier
- Ultra-thin 1 nm WFMs with tuned dipoles to remove metal thickness.
- Single-metal multi-$V_T$ via high-k dopant engineering (La, Mg, Zn).
- ALD of conductive nitrides (TaN, NbN) as superconducting films for quantum devices, and low-temperature TiN for monolithic 3D.

### Work-function dependence on thickness
Empirically, the effective work function of a TiN/HfO₂ stack follows
$$\\Phi_\\text{eff}(t)\\approx\\Phi_\\infty-\\Delta\\Phi\\,e^{-t/\\lambda}$$
with $\\Phi_\\infty\\approx4.8$ eV, $\\Delta\\Phi\\approx0.3$–$0.5$ eV and $\\lambda\\approx1$–$2$ nm, because oxygen diffusing from the high-k through thin TiN raises the Ti–O fraction at the interface. For a 1 nm change in TiN thickness this means a threshold shift of order 50–100 mV, large against a ~30 mV target for $V_T$ variation, so the WFM thickness must be controlled to better than ~0.1 nm.`
},
policy:{who:`Metal-gate ALD tools: Applied Materials (strong in WFM/ barrier PVD+ALD on Endura/ Ioniq), Lam, ASM, TEL; chlorides and amide precursors from Merck/EMD, Air Liquide, Dow, SK Trichem, Soulbrain.`,choke:`GAA-specific WFM ALD is a US-listed control target because few vendors can deliver sub-nm uniformity in 3 nm-class stacks.`,china:`SMIC FinFET stacks use ALD TiN from domestic and imported tools; GAA-WFM capability not demonstrated at scale as of 2026.`,controls:`The Oct 2023 BIS rule specifically controls ALD and related tools able to deposit Ti/Ta/Al-containing work-function and barrier materials in GAA-class stacks (see 3B001 entries); exact language should be read from the Federal Register text.`}
});

N({id:'ald-peald',parent:'ald',ord:4,title:'Plasma-enhanced and thermal ALD for nitride and oxide',short:'Radicals extend ALD to low temperature and to nitrides such as SiN spacers.',tags:'PEALD plasma enhanced ALD SiN spacer remote plasma radical low temperature SiO2 conformality',
levels:{
simple:`Some ALD reactions only proceed at temperatures that would harm the chip. Adding a plasma during the second half of the cycle supplies energetic, reactive fragments that complete the reaction at low temperature, say 300–400 degrees instead of 600. The price is that these fragments are quickly lost on contact with walls, so they struggle to reach deep into very narrow trenches, and the plasma can damage delicate surfaces. Engineers choose thermal ALD for deep, tight spots and plasma ALD where lower temperature matters most.`,
grad:`### Why plasma
Si–N and Si–O bonds need either ~600–750 °C (thermal NH₃/O₂ reactions with chlorosilanes) or energetic species. PEALD uses N₂, NH₃, N₂/H₂ or O₂ plasma for the co-reactant step:
- **SiN spacers (PEALD):** DSBAS, BDEAS, BTBAS, HCDS, or trisilylamine + N₂/H₂ plasma at 250–400 °C.
- **SiO₂:** aminosilane + O₂ plasma at 50–300 °C, used for SADP/SAQP spacers (pitch multiplication) and gap fills.
- **Metal nitrides/oxides** (TaN, TiN) with plasma densification.

### Remote vs direct plasma
Direct (CCP) gives high flux and ion bombardment (film densification, directional deposition, stress control) but risks damage. Remote (ICP/microwave) delivers mostly radicals, gentler. Radical flux decays inside features via recombination (recombination coefficient $\\gamma$): $\\gamma_N\\sim 10^{-3}$–$10^{-1}$ on surfaces, limiting conformality to $AR\\lesssim 10\\text{–}20$ for most PEALD processes.

### Typical metrics
GPC 0.3–1.0 Å; wet-etch rate in dilute HF 1–5× that of thermal SiN depending on H content; WER is the principal quality metric for spacers and liners.

### Trade-offs table
| | Thermal ALD | PEALD |
|---|---|---|
| Temperature | higher | lower (200–400 °C) |
| Conformality (high AR) | excellent | limited |
| Film quality (density, H) | good at high T | good (ion-assisted), plasma damage |
| Throughput | batch capable | single-wafer, chamber seasoning |

### Applications
FinFET and GAA spacers ([[gaaflow|inner spacer]]), self-aligned multiple patterning spacers, passivation liners, 3D NAND liners (thermal preferred), and low-T BEOL dielectrics. Vendors: ASM (XP8/Pulsar), Lam, TEL, Applied, Eugene Tech, Jusung, Wonik IPS, Piotech, Naura.

### Why wet-etch rate is the key metric
Dilute-HF wet etch rate (WER) is the standard proxy for spacer/liner quality because it is sensitive to density, hydrogen content and bonding; ALD SiN spacers target WER below ~1 nm/min in 100:1 HF.`,
deep:`### Radical loss in high-aspect-ratio features
Radicals (N, H, O) reaching depth $z$ in a hole obey the same Knudsen diffusion-reaction equation as above but with surface recombination probability $\\gamma$ (not sticking). The penetration depth (e-folding) is
$$\\ell \\approx w\\,\\sqrt{\\frac{4}{3\\gamma}}\\ \\ \\Rightarrow\\ \\ AR_\\text{max}\\sim \\sqrt{\\frac{4}{3\\gamma}}$$
which for $\\gamma=0.01$ is ~11 and for $\\gamma = 10^{-3}$ ~ 36. Surfaces with low $\\gamma$ (Teflon-like, SiO₂, some nitrides) permit deeper penetration; metals and defective surfaces recombine radicals fast. Pulse length cannot compensate beyond a point because radical flux at the bottom falls exponentially in $z/\\ell$, so films get thinner with depth ("loading effect") unless process uses hydrogen/ NH₃ neutral radicals with longer lifetime.

### Ion-assisted effects
Ion energy $E_i$ (tens of eV, controlled via RF bias on substrate or plasma potential) densifies SiN/SiO₂ and removes surface ligands, but beyond the sputter threshold damages sensitive channels (Si fin, Ge, III–V). With bias-controlled "directional PEALD", sidewall-versus-top selectivity is achieved for etch-resistant caps.

### Hydrogen and defects
H incorporation (10–25 at% for low-T PEALD SiN) drives high WER and poor reliability; hydrogen-free PEALD with N₂ plasma alone and fluorine- or chlorine-based silanes reaches ~5 at% H. Carbon incorporation in SiCN improves etch resistance and low-k behaviour.

### Frontier
- Cyclic dep/etch "PEALD + ALE" hybrid for bottom-up growth and void-free fill.
- Ion-energy-controlled, pulsed-RF PEALD for stress and damage control.
- Time-resolved optical emission, QMS and in-situ ellipsometry for real-time cycle monitoring.

### Directional growth
When ions strike the top and bottom surfaces but not the sidewalls, local densification and ligand removal make growth rate and film density anisotropic: $R_\\perp/R_\\parallel=1+\\beta\\,\\Gamma_i\\,g(E_i)$ with $\\beta$ a material constant. This lets PEALD cap the tops of fins while leaving sidewalls thin, and with a following wet etch (whose rate differs by 3–10× between dense and sparse film) produces spacers with controlled shape, at the cost of non-uniform step coverage in deep structures.`
}
});

N({id:'asd-area-selective',parent:'ald',ord:5,title:'Area-selective deposition',short:'Growing film only on chosen surfaces, so patterns align themselves instead of relying on lithography overlay.',tags:'area selective deposition ASD ALD inhibitor SAM self-aligned via edge placement error super-cycle deposit-etch Ru selective',
levels:{
simple:`Lithography has to place every wire over its via within a few nanometres, and any misalignment breaks the chip. Area-selective deposition is a way to avoid some of that precision: you coat the surface so a new film grows only on, say, the metal and not on the neighbouring glass, or vice versa. Then the new structure is automatically aligned to what is underneath, like a stencil that builds itself. It is hard because surfaces are not perfectly different; the film tends to creep onto the wrong places a little, which is why selectivity must be repeatedly reset.`,
grad:`### The idea
Use differences between two surfaces (e.g. metal vs dielectric, SiO₂ vs SiN, OH-terminated vs H-terminated) so that a film nucleates on the growth area (GA) but not on the non-growth area (NGA). Applications: self-aligned vias, self-aligned contacts, selective capping of Cu, selective dielectric-on-dielectric growth, and edge-placement-error (EPE) relief in sub-3 nm nodes.

### Mechanisms
- **Inhibitors:** self-assembled monolayers (SAMs: alkylsilanes, thiols, phosphonic acids) bind to NGA and block precursor adsorption; small-molecule inhibitors (acetylacetone, DMATMS) are vapour-deliverable and suited to production.
- **Intrinsic surface chemistry** differences (Ru ALD on metals vs oxides).
- **Super-cycles:** selective deposition with periodic etch or correction step to remove unwanted nuclei on NGA ("deposition–etch" / "correction").
- **Activation:** local surface treatments (plasma, UV, electron-beam).
Selectivity $S=(\\theta_{GA}-\\theta_{NGA})/(\\theta_{GA}+\\theta_{NGA})$; for 5 nm film typically need $>$99% selectivity.

### Limits
Selectivity degrades with film thickness as nuclei form on the NGA (defects, pinholes in SAM) and overgrowth spreads laterally (mushrooming), typically capping practical thickness at ~3–8 nm per cycle before a clean-up step. Inhibitor reapplication adds process steps and time; metal–dielectric corner effects and surface contamination (native oxides, residual polymer from etch) destroy selectivity.

### Industrial status (2026)
Applied Materials, ASM, TEL, Lam, Merck and imec all show ASD for Ru, Co, Mo, HfO₂, Al₂O₃, SiO₂ and SiN. Intel and TSMC have referenced ASD or selective deposition for fully self-aligned vias and MOL at 2 nm-class, but production use is limited and often proprietary.

See also [[ald-selflimiting|self-limiting ALD]], [[ale-chemistry|ALE]] for etch correction, and [[damascene|damascene]] for the via context.`,
deep:`### Nucleation theory
Selectivity loss follows classical nucleation: stable nuclei formation rate on the NGA $J\\propto \\exp(-\\Delta G^*/k_BT)$ with $\\Delta G^*=\\dfrac{16\\pi\\gamma^3}{3\\,\\Delta g^2}\\,f(\\theta)$; a high contact angle (hydrophobic SAM) raises $\\Delta G^*$ strongly. A defect density $n_d$ (pinholes) in a SAM provides low-barrier nucleation sites; selectivity is lost after $N_c$ cycles when the integrated nuclei count $n_d N_c$ times lateral growth $\\sim \\Delta r$ covers the NGA. Thus $N_{c,max}\\sim$ (spacing between defects / growth rate). Practical selectivity windows of 3–10 nm film thickness.

### Inhibitor chemistry
Alkylsilane SAM adsorption on –OH: $\\mathrm{|-OH + RSiCl_3\\to |-O-SiR+HCl}$; thiols on Cu/Ru bind through Au-S-like S–Cu bonds (~1.5–2 eV). Vapour-phase SAMs of 6–18 carbon chains show surface coverages of 3–5 molecules/nm² for packing, with thermal stability <~300 °C (limits ALD temperature) and require re-dose. Small-molecule inhibitors (SMIs) have fast adsorption/desorption kinetics so a steady-state coverage $\\theta=Kp/(1+Kp)$ must be maintained during the dose.

### Edge-placement budget
For a via landing on an M$_x$ line, $\\text{EPE}=\\sqrt{(\\text{CDU})^2+(\\text{overlay})^2+(\\text{LER/stochastic})^2}$ with budget a fraction of half-pitch (~3–4 nm at 20 nm pitch). ASD relieves overlay by letting growth define alignment; EPE reductions of 1–2 nm have been shown for fully self-aligned via flows.

### Frontier
Machine-learned inhibitor design; ASD on 2D materials; "bottom-up" gap fill by catalytic ASD; DSA-like (directed self-assembly) for block copolymer alignment combined with ASD; integrated tools with ASD + selective etch + in-situ metrology on one platform (Applied's Producer/Endura families, TEL's Tactras combined with ALE).

### Selectivity budget
Suppose the growth area (GA) deposits at a rate $r$ per cycle and the non-growth area (NGA) nucleates at a per-cycle probability $p$ per site. After $n$ cycles the NGA coverage is $\\theta_{NGA}\\approx1-(1-p)^n\\approx np$ for small $p$, while the GA thickness is $nr$. The selectivity at thickness $t=nr$ is therefore
$$S\\approx1-\\frac{p\\,t}{r}$$
so achieving $S>0.99$ at $t=5$ nm with $r=0.1$ nm/cycle requires $p<2\\times10^{-4}$ per site per cycle, which is why inhibitors must be nearly defect free and why periodic correction etches are needed beyond a few nanometres.`
}
});

// ---------- PVD ----------
N({id:'pvd-magnetron',parent:'pvd',ord:1,title:'Magnetron sputtering & HiPIMS',short:'Crossed E and B fields trap electrons above the target, giving dense plasma at mTorr and fast deposition.',tags:'magnetron sputtering HiPIMS DC RF target racetrack ExB electrons ionization plasma density erosion',
levels:{
simple:`In sputtering, argon ions are accelerated into a metal target and knock atoms off it, which land on the wafer. A magnet behind the target traps electrons in a looping path just above its surface, so they strike many more argon atoms before escaping. That makes a dense plasma at low pressure and speeds the deposition up by a factor of ten or more. The trapped electrons concentrate the bombardment into a ring, so the target wears into a groove, called the race track. Pulsing the power with huge peaks can ionise the sputtered metal itself, which then can be steered into deep holes.`,
grad:`### Principle
A DC (metals) or RF (insulators) cathode at −300 to −800 V in 1–10 mTorr Ar. Ions striking the target eject atoms (sputter yield $Y$, see [[pvd-sputter-yield|sputter yield]]) and secondary electrons. Behind the target, permanent magnets create a magnetic field parallel to the surface; secondary electrons gyrate in $\\mathbf E\\times\\mathbf B$ drift, forming a closed loop ("racetrack"), increasing ionisation probability per electron by 10–100×. This enables low pressure (long mean free path, less gas scattering of sputtered atoms) and high rates (1–10 nm/s for Al, Cu at 10–50 kW).

### Design points
- **Rotating/ moving magnet pack** for uniform erosion; target utilisation 30–60%.
- **Target-wafer distance** (≈ 50–300 mm); **long-throw** and collimated for fill.
- **Reactive sputtering:** add N₂/O₂ for TiN, TaN, AlN; hysteresis in rate vs reactive gas flow when the target "poisons".
- **Bias:** RF bias on the wafer for resputter, film densification.

### HiPIMS
High-power impulse magnetron sputtering: pulses of 10–200 µs at peak power densities 0.5–3 kW/cm² (duty ~1%), generating ~$10^{19}$ m⁻³ plasma density; the ionisation fraction of sputtered metal reaches 30–90%, allowing biased wafers to attract metal ions for directional, dense deposition. Drawback: lower deposition rate per average power (~30–80% of DC) due to ion back-attraction.

### Why PVD stays in the fab
Dense pure metal films and fast: Al-Cu pads, TaN/Ta barrier, Cu seed, Ti/TiN liners, NiPt silicides, magnetic stacks (MRAM), AlN/ScAlN piezo (RF filters), and ITO/ metals in packaging (UBM, redistribution seed). It has poor conformality (line-of-sight), which is why it is used for blanket or seed layers and ALD/CVD takes over for conformal needs.

### Vendors
Applied Materials (Endura, >80% PVD share est.), Ulvac, Evatec, Canon Anelva, Oerlikon, Naura, and sputter targets from JX Advanced Metals, Tosoh, Materion, Honeywell, Linde (Praxair) and Ningbo Jiangfeng.`,
deep:`### Magnetic confinement
Electron gyroradius $r_L=m_ev_\\perp/(eB)$: for 5 eV electrons ($v_\\perp\\approx 1.3\\times10^6$ m/s) and $B=0.03$ T, $r_L\\approx 0.25$ mm, much smaller than the 5–50 mm racetrack, while ions ($r_L\\sim$ metres) remain unmagnetised. Electrons drift at $v_{E\\times B}=E/B$ in the cathode fall: $E\\sim 10^5$ V/m gives $\\sim 3\\times10^6$ m/s, circulating the racetrack ~ ten-thousand times per electron lifetime and ionising Ar at a rate $\\nu_{ion}=n_g\\sigma_{ion}v_e$. The plasma is sustained when each ion yields secondary electrons $\\gamma_{se}\\sim 0.1$ that make $>1/\\gamma_{se}$ ionisations.

### Deposition rate
$$R=\\frac{Y\\,J_i\\,M}{e\\,\\rho\\,N_A}\\times T_\\text{transport}$$
where $J_i$ is ion current density at the racetrack and $T_\\text{transport}\\sim 0.1\\text{–}0.3$ is the geometric/gas-scattering transmission to the wafer. Sputtered atoms thermalise by collisions when $p\\,d\\gtrsim 0.5$ Pa·cm; the arrival energy falls from ~5–10 eV to ~0.1 eV, reducing film density and adhesion unless ionised and biased.

### HiPIMS physics
At peak power, the sputter wind rarefies the gas ("gas rarefaction") and the plasma becomes dominated by metal ions (self-sputtering). Self-sputtering requires $\\alpha\\beta\\pi Y_{ss}>1$, where $\\alpha$ is ionised fraction, $\\beta$ the fraction of ions returning, and $Y_{ss}$ the self-sputter yield; sustained for Cu ($Y_{ss}>1$) and Ag, and used for self-sustained sputtering. Back-attraction of ions to the target reduces net rate: $R_\\text{HiPIMS}=R_\\text{DC}(1-\\beta_\\text{back})$.

### Reactive hysteresis
In Berg's model the compound-covered target fraction $\\theta_t$ balances reactive-gas arrival against sputter removal of the compound, $\\alpha F_r(1-\\theta_t)=J_i Y_c\\theta_t/e$, which yields two stable branches (metallic and poisoned) over a range of reactive flow; mass-spec/ plasma-emission feedback or pulsed-DC avoids arcing from insulating patches.

### Frontier
- HiPIMS barrier/seed for sub-20 nm vias; 
- Large-area PVD for AlScN (15–30% Sc) in 5G filters and ferroelectric nitride memories;
- Ru and Mo PVD for subtractive metal patterning;
- Cryo-PVD, collimated ion beam deposition for magnetoresistive stacks and EUV mask blank multilayers (Mo/Si by ion beam deposition, Veeco).

### Process window
Typical Cu seed PVD: 1–5 mTorr Ar, 10–40 kW DC, 10–30 nm/s at the target-limited rate, but after losses and bias resputter, effective wafer-level rates are 1–5 nm/s. Pressure also controls film stress: low pressure gives compressive films (atomic peening), higher pressure tensile, so a deliberate low-pressure step is used for barriers.`
}
});

N({id:'pvd-sputter-yield',parent:'pvd',ord:2,title:'Sputter yield & angular distributions',short:'How many atoms leave per incident ion, how fast, and in which direction: Sigmund theory and its consequences.',tags:'sputter yield Sigmund Thompson distribution surface binding energy threshold angular dependence collision cascade resputter',
levels:{
simple:`When an argon ion crashes into a metal surface it sets off a chain of collisions among the atoms, like a break in a game of pool. Sometimes this chain pushes an atom out of the surface. The average number of atoms thrown out per ion is the sputter yield, typically between a fraction of one and a few. It depends on how heavy the ion is, how hard it hits, how tightly the surface atoms are held and, importantly, the angle: slanting hits eject many more atoms than head-on ones. Those facts also decide where atoms land and how the target erodes.`,
grad:`### Definitions
Sputter yield $Y$ = mean atoms ejected per incident ion, dependent on ion species and energy $E$, target material, and angle $\\theta$ from normal.

### Regimes
- **Threshold:** $E_{th}\\approx 20$–$40$ eV for Ar on most metals (4–8× surface binding energy $U_s$).
- **Linear-cascade regime** (100 eV–10 keV): $Y\\propto S_n(E)/U_s$ with $S_n$ the nuclear stopping power (Sigmund).
- **High energy (> tens of keV):** $Y$ falls as ions bury deeper than the cascade can reach the surface.

### Typical yields (Ar⁺, ~500 eV, normal incidence; order-of-magnitude, tabulated values vary by source)
| Material | Y (atoms/ion) |
|---|---|
| Cu | ~2–2.5 |
| Al | ~1.0–1.2 |
| Au, Ag | ~2–3 (Ag highest, ~3) |
| Ti | ~0.5–0.6 |
| Ta | ~0.5–0.6 |
| W | ~0.6–0.8 |
| Si | ~0.4–0.6 |
| SiO₂ | ~0.4–0.5 |

### Angular dependence
Yield rises as $Y(0)/\\cos^f\\theta$ up to a maximum at $\\theta\\approx 60$–$75°$ (3–4× normal incidence), then falls to zero at grazing. This explains faceting at trench corners (HDP, resputter, ion-beam etching).

### Energy and angle of ejected atoms
Thompson distribution: $f(E_a)\\propto E_a/(E_a+U_s)^3$, peak at $U_s/2$ (~2–3 eV), with a long tail ($\\propto E_a^{-2}$) and mean energy ~5–10 eV. Angular distribution is under-cosine to over-cosine depending on energy. Sputtered flux is not Lambertian from a polycrystalline target; texture and chemistry matter.

### Consequences
- **Alloy targets:** preferential sputtering of the high-yield element changes surface composition until steady state, where flux matches bulk composition.
- **Compound targets** are sputtered stoichiometrically but the lighter element can be lost (oxygen), causing film deficiency.
- **Resputtering:** wafer-bias energetic Ar/ metal ions remove deposited film at the field/bottom of vias, redistributing material to sidewalls (barrier/seed fill).`,
deep:`### Sigmund's linear cascade theory
For ions of mass $M_1$, atomic number $Z_1$ onto target $M_2,Z_2$:
$$Y(E)=\\frac{3}{4\\pi^2}\\,\\alpha\\!\\left(\\frac{M_2}{M_1}\\right)\\frac{4M_1M_2}{(M_1+M_2)^2}\\,\\frac{E}{U_s}\\quad (E\\text{ low, Born–Mayer cross-section})$$
and in the more general form $Y=\\Lambda\\,F_D(E,\\theta)/U_s$, with $F_D$ the energy deposited per unit depth at the surface in nuclear collisions and $\\Lambda\\approx 0.042\\ \\text{Å}\\,/\\,(N\\,\\text{eV}^{-1})$-type material constant (depends on the scattering law, $\\Lambda=3/(4\\pi^2 N C_0)$ with $C_0=1.81$ Å² for the Thomas–Fermi potential). $\\alpha$ is a dimensionless function of mass ratio ($\\sim0.2$–$1$). The $1/U_s$ dependence explains why high-binding-energy W and Ta have low yields while weakly bound Ag, Cu, Au yield more.

### Angular dependence
Obliquely incident ions deposit more energy near the surface; Sigmund: $Y(\\theta)=Y(0)\\cos^{-f}\\theta\\ \\exp[-\\Sigma(\\cos^{-1}\\theta-1)]$ with $f\\approx 1.5\\text{–}2$ for $M_2\\gg M_1$ — the Yamamura correction ($\\Sigma$ ≈ $f\\cos\\theta_{opt}$) captures the drop beyond $\\theta_{opt}$ due to ion reflection.

### Compounds and preferential sputtering
Steady-state surface composition ratio: $\\dfrac{c_A^s}{c_B^s}=\\dfrac{c_A^b}{c_B^b}\\dfrac{Y_B}{Y_A}$. Reactive, ion-bombardment-induced mixing and radiation-enhanced segregation modify this at elevated temperature.

### Molecular dynamics & frontier
MD (LAMMPS, TRIDYN, SRIM/TRIM) predicts yields to ~10–30% for pure elements, but fails for multi-element, chemically reactive surfaces; "chemical sputtering" with reactive ions (CF₃⁺ on SiO₂) is the basis of RIE (see [[etch-ion-enhanced|ion-enhanced etching]]). Cluster-ion (GCIB) sputtering gives yields with sub-eV/atom at the surface and smooth, damage-poor etching, and is used for ultra-smooth surface finishing and in EUV blank fabrication.

### Sticking, transport and film energy
The atom arrival rate at the substrate is $\\Gamma_a=\\dfrac{Y\\,J_i}{e}\\,T_t$, with transport factor $T_t$, while the energy per arriving atom is $\\langle E\\rangle\\approx E_\\text{Thompson}\\,e^{-L/\\lambda_\\text{th}}+k_BT_g(1-e^{-L/\\lambda_\\text{th}})$, where $\\lambda_\\text{th}$ is the thermalisation length ($\\propto1/p$). At 3 mTorr and 100 mm target distance the sputtered atoms undergo ~1–3 collisions, so films receive a mean energy of a few eV, which sets density, stress (compressive from atomic peening at low pressure, tensile at high pressure) and adhesion. The pressure-dependent stress switch of sputtered metals (Thornton zone model) is a direct outcome of this kinetics.`
}
});

N({id:'pvd-ipvd',parent:'pvd',ord:3,title:'Ionised PVD for barrier and seed layers',short:'Ionising the metal vapour so a bias can steer atoms down 20:1 vias with 1–2 nm barriers.',tags:'ionized PVD iPVD barrier seed Ta TaN Cu seed resputter Endura copper damascene sidewall coverage',
levels:{
simple:`Copper wires are made by cutting trenches and filling them by plating, but copper atoms diffuse through glass and poison transistors. So a barrier a couple of nanometres thick must first line the trench, then a thin copper "seed" so plating can start. In a narrow hole, ordinary sputtering mostly coats the top and bottom and barely touches the sidewalls. Ionising the metal vapour and then pulling it down with an electric field, while also knocking some metal off the bottom onto the sides, helps lay an even coat on all the surfaces.`,
grad:`### The problem
Dual-damascene trenches/vias are deep: AR 3–10 at advanced nodes. Neutral sputtered metal travels in straight lines at wide angles; overhang at the opening shadows the interior.

### The solution: ionise and bias
- Add inductive coil/ extra plasma or use HiPIMS to ionise 30–80% of sputtered metal.
- Apply RF substrate bias for directionality and resputtering.
- **Resputter:** bottom of the via is sputtered by Ar⁺ and the material redeposits on sidewalls, thinning the bottom (reducing via resistance) and thickening sidewall coverage.

### Stack
TaN (adhesion/barrier, reactive PVD) / Ta (wetting for Cu) — total 2–5 nm at 20–30 nm pitch — then Cu seed (10–40 nm) to carry plating current. At the smallest nodes the barrier is thinned toward 1–2 nm, and Ta/TaN is replaced by TaN + Co/Ru liners, or Mn-based self-forming barriers, or barrierless Ru or Mo metallisation ([[beol|BEOL]], [[damascene|damascene]]).

### Why it matters
Barrier/liner share of via cross-section: at 15 nm width, a 3 nm TaN + 2 nm Ta liner consumes >60% of cross-section, so effective resistance jumps; this "barrier tax" is one of the main drivers of BEOL resistance ([[rc|RC delay]]).

### Tool
Applied's Endura platform dominates, with variants such as Ioniq PVD and an integrated "Cu barrier/seed" cluster with degas, pre-clean, CVD Co/Ru in-vacuum (Endura Volta) to avoid air exposure. Alternative: ALD TaN + CVD Ru/Co liners (ASM, TEL, Lam).

### Limits
PVD cannot deposit into AR >10 with <2 nm at the neck; hence Cu seeds are enhanced by CVD/ALD Ru or by "Cu reflow" anneal; many fabs transition to CVD-Ru direct plating or hybrid approach.`,
deep:`### Ion transport to the wafer
For metal ion density $n_+$ and bias sheath voltage $V_b$, the ion flux is $\\Gamma_+=n_+u_B$ (Bohm velocity $\\sqrt{k_BT_e/M}$) with energy $E_+\\approx e V_b$ and angular spread set by sheath collisionality and ion thermal velocity: $\\Delta\\theta\\sim\\sqrt{k_BT_i/eV_b}$ (a few degrees at 100 V). The incoming flux fraction directed within the acceptance angle $\\alpha_\\text{acc}=\\arctan(w/L)$ of a feature determines bottom coverage: $\\text{BC}\\approx f_{ion}\\,T_{ang}+(1-f_{ion})\\,\\Omega_\\text{neutral}/\\pi$, with neutral view factor tiny ($<5\\%$ at AR 5).

### Resputter balance
At the via bottom, net deposition $R_b=R_\\text{dep}-Y_\\text{Ta}\\,\\Gamma_{Ar}/N_f$ and sidewall receives redeposited fraction $\\eta\\,Y\\Gamma_{Ar}$, $\\eta\\approx 0.3\\text{–}0.5$ landing on sidewalls (sticking ~1). With $Y\\approx 0.6$, this recycles material into corners with net sidewall gain while thinning the bottom, enabling "barrier thinning" at the via bottom to reduce via resistance by up to ~20–30%.

### Barrier physics
Diffusion barrier performance is set by grain-boundary diffusion of Cu: $J\\propto D_{GB}\\delta/d$ with $D_{GB}=D_0\\exp(-E_{GB}/k_BT)$; amorphous TaN (no grain boundaries) at ≥1.5 nm blocks Cu at 400 °C for 10 yr bias-temperature stress, while barrier failures appear as TDDB leakage via Cu⁺ drift in oxide under field. Self-forming barriers: Mn in Cu alloy seed segregates to SiO₂ forming MnSiO₃ (~2 nm).

### Frontier
- **Barrierless metallisation:** Ru (no Cu-diffusion into Ru; wetting), Mo, Co; subtractive etch of Ru/ Mo as alternative to damascene ([[rc|RC delay]]).
- **Topological semimetal wires** (NbP, CoSi) with reduced scattering (lab scale).
- In-vacuum integrated platforms (pre-clean, PVD, CVD, ALD, anneal) to avoid oxide/ moisture re-exposure.

### Copper cross-section lost to the liner
For a trench of width $w$ and height $h$ lined on the two sidewalls and floor by a barrier/liner of thickness $t_b$, the fraction of the cross-section left for copper is
$$f_\\text{Cu}=\\frac{(w-2t_b)(h-t_b)}{w\\,h}$$
For $w=20$ nm, $h=40$ nm and $t_b=3$ nm, $f_\\text{Cu}\\approx0.65$; thinning the liner to 1.5 nm raises it to $\\approx0.82$, which cuts line resistance by roughly a fifth *before* counting the lower resistivity of a less-scattered, larger-grain Cu core. Since diffusion-barrier lifetime is not the limit at these thicknesses, the practical floor on $t_b$ is continuity and adhesion of the film, not Cu penetration.`
},
policy:{who:`PVD for logic BEOL barrier/seed: Applied Materials dominates (est. >80–85% share of PVD globally); other makers: Ulvac, Canon Anelva, Evatec; China: Naura (PVD is Naura's strongest thin-film segment), Piotech, and others.`,choke:`Integrated in-vacuum platforms with Cu barrier-seed process-of-record at 5–7 nm design rules are largely single-sourced; Ta, Co, Ru supply: Ta from DRC/Rwanda, Ru is a by-product of platinum mining (South Africa, Russia) — price-volatile.`,china:`Naura has delivered PVD (Al pad, TiN, Ti/TaN, Cu barrier-seed) for 28 nm and has development at 14 nm; domestic share of PVD in Chinese fabs is among the highest among tool types (est. >30–50%).`,controls:`US BIS controls on PVD of Co, Ru and tungsten and "integrated vacuum platforms" were added in Oct 2022/Oct 2023; Ta, Co, Ru are not themselves export-restricted by China as of 2026, but Chinese licence regimes on W, Mo, Te, Bi and indium phosphide/precursors (Feb 2025), Ga, Ge (2023), Sb, graphite touch the supply chain.`}
});

// ---------- Epi ----------
N({id:'epi-sige',parent:'epi',ord:1,title:'SiGe epitaxy & selective growth',short:'In-situ boron-doped SiGe source/drains and Si/SiGe superlattices, grown selectively at ~550–650 °C.',tags:'SiGe epitaxy selective epitaxial growth HCl boron source drain superlattice nanosheet RPCVD critical thickness germane',
levels:{
simple:`Epitaxy grows new crystal on top of an existing crystal, so atoms line up perfectly with the layer below. Adding germanium to the silicon makes the new crystal slightly bigger. When it grows in the transistor's source and drain pockets, the bigger crystal squeezes the channel and makes holes (the positive charge carriers) move faster. Fabs also grow stacks of alternating silicon and silicon-germanium layers, then etch away one type to leave suspended silicon ribbons, the starting point for nanosheet transistors. Growth must happen only on exposed silicon and not on surrounding oxide, which engineers manage by adding HCl.`,
grad:`### Chemistry
Reduced-pressure CVD (RPCVD) with SiH₄/Si₂H₆/SiH₂Cl₂ + GeH₄ (or Ge₂H₆), H₂ carrier, B₂H₆ for in-situ doping, at 500–700 °C and 5–100 Torr. HCl (or Cl₂) added to etch nuclei on dielectric, giving **selective epitaxial growth (SEG)** on exposed Si only.

### Roles
1. **pMOS source/drain stressors:** Ge fraction 20–60%, B ≥ $10^{21}$ cm⁻³; compressive channel stress up to ~2–3 GPa (embedded SiGe, first at 90 nm by Intel; faceted "diamond" shapes in FinFETs).
2. **Superlattices for GAA:** alternating ~10–15 nm Si / ~10–12 nm Si$_{0.7}$Ge$_{0.3}$ layers (Ge 25–30%), later selectively removed ([[gaaflow|nanosheet release]]); thickness control ±0.2 nm, interface abruptness, no relaxation.
3. **SiGe channel pFETs** (Ge ~25–45%) for mobility and $V_T$ tuning in FinFET and GAA.

### Constraints
- **Critical thickness:** lattice mismatch $f\\approx 0.042\\,x$; strained layers relax by misfit dislocations beyond $h_c$ (~ tens of nm at 25% Ge); superlattice total thickness must stay below.
- **Selectivity loss:** lower T / higher Ge reduces etch efficiency of HCl, causing nucleation on dielectric; solved by cyclic deposition–etch (CDE).
- **Faceting and loading:** {111} facets vs {100}; growth rate depends on pattern density and on the open area.
- **Defect-free interfaces** in nanosheet: stacking-fault and strain relaxation near fin ends.
- **Dopant activation/ contact resistance:** B at $>10^{21}$ with Ge-rich cap for low $\\rho_c$ ($<10^{-9}$ Ω·cm²).

### Tools
Applied Materials (Centura Epi, Epi RP), ASM International (Intrepid XP, Epsilon), Kokusai (batch epi), and China's Naura and AMEC (epi tools introduced 2022–25). Total epi market ~USD 2–3B, dominated by AMAT and ASM.`,
deep:`### Strain and critical thickness
Lattice constants: $a_\\text{Si}=5.431$ Å, $a_\\text{Ge}=5.658$ Å; Vegard-like: $a_{Si_{1-x}Ge_x}\\approx 5.431+0.2x+0.027x^2$ Å. Biaxial strain in the fully strained layer $\\varepsilon=(a_s-a_f)/a_f\\approx -0.042x$. Matthews–Blakeslee critical thickness
$$h_c=\\frac{b\\,(1-\\nu\\cos^2\\alpha)}{4\\pi f(1+\\nu)\\cos\\lambda}\\left[\\ln\\!\\left(\\frac{h_c}{b}\\right)+1\\right]$$
with Burgers vector $b$, Poisson ratio $\\nu$, mismatch $f$; at 30% Ge $h_c\\sim 10\\text{–}20$ nm equilibrium, but metastable films grown at low T (< 600 °C) survive to several times $h_c$ until thermal budget triggers relaxation. In a superlattice the average Ge content matters: strain energy per area $\\propto \\sum \\varepsilon_i^2 h_i$.

### Selective growth kinetics
Net growth rate $R=R_\\text{dep}-R_\\text{etch}$ on each surface. On Si: HCl-assisted desorption of Cl-terminated surface sites leaves H-termination; on SiO₂: nuclei formation is incubation-limited (hundreds of seconds at 650 °C) but shortens as the Ge fraction rises. Selectivity is $S = (R_\\text{Si}-R_{ox})/R_\\text{Si}$; CDE ("cyclic deposition and etch") resets the NGA by periodically etching nuclei with Cl₂/HCl/GeH₄ cycles.

### Boron incorporation
In-situ B up to $3\\text{–}5\\times10^{21}$ cm⁻³ exceeds equilibrium solubility; boron clusters form on anneal ($B_nI_m$), lowering activation. Millisecond/laser anneals ([[anneal-rtp-laser|anneal]]) preserve activation and meet the ~0.5–1 nm junction abruptness at the channel edge.

### Frontier
- Ge-rich (>60%) and pure-Ge pFET channels; Ge:Ga or Ge:B at $>5\\times 10^{20}$ cm⁻³ with sub-$10^{-9}$ Ω·cm² contacts.
- Epitaxial **stacked SiGe/Si for CFET** with 2–3 tiers of sheets: SiGe sacrificial layers with ±0.1 nm tolerance and multi-Ge-content superlattices.
- **Cyclic-etch epi** to cut loading, and **low-temperature (<500 °C) epi** for BEOL-compatible 3D sequential integration.

### Growth model
In the surface-reaction-limited regime the SiGe rate depends on the Ge fraction because Ge hydrides desorb H more easily than Si: $R(x)=R_\\text{Si}\\,[1+(\\alpha-1)x]$ with $\\alpha\\approx3$–$10$ at 550–650 °C, so adding 30% Ge roughly doubles the growth rate. Since Ge incorporation efficiency depends on the GeH₄/SiH₄ ratio and temperature, a superlattice with sub-0.2 nm interface sharpness requires rapid gas switching (<0.5 s) and no memory in lines, which is why epi tools use dedicated, fast gas manifolds.`
},
policy:{who:`Applied Materials (Centura Epi, largest), ASM International (Epsilon, Intrepid; strong in leading-edge logic), Kokusai, TEL; Naura/AMEC in China. Combined AMAT+ASM share >80% in logic epi (est.).`,choke:`Superlattice SiGe epitaxy for GAA is a recognised chokepoint: tight uniformity at 300 mm, in-line metrology, and gas purity (GeH₄, SiH₂Cl₂ supplied by few firms; germanium supply is China-dominated).`,china:`Domestic epi tools (Naura, AMEC) are reported in qualification for 28–14 nm; Chinese SOEs also hold most primary germanium production.`,controls:`The Oct 2023 BIS rule added controls on epitaxial deposition tools for SiGe/Si superlattices and on epitaxy with specific uniformity/ temperature capabilities (ECCN 3B001 family; check current CFR text). China's Aug 2023 Ge/Ga licensing (and the Dec 2024 ban on Ga/Ge/Sb exports to the US, which was suspended under the late-2025 trade truce to 27 Nov 2026, with an extension to 27 Jan 2027 reported) can impact GeH₄ precursor supply chains.`}
});

N({id:'epi-sip',parent:'epi',ord:2,title:'Si:P and Si:C:P for nMOS source/drain',short:'Phosphorus-doped silicon with >3e21 active carriers, deposited selectively, with metastable doping above solubility.',tags:'Si:P epitaxy nMOS source drain phosphorus doping tensile strain Si:C:P contact resistivity cyclic deposition etch activation',
levels:{
simple:`The n-type transistors need their source and drain regions packed with an extremely high density of phosphorus, more than a normal crystal would hold in equilibrium. Growing the silicon in place with phosphorus included, at relatively low temperature, locks in more phosphorus than would naturally fit. Adding a little carbon makes the crystal slightly smaller, stretching the channel and making electrons faster. The whole point is a very low-resistance connection between the metal contact and the silicon, because as transistors shrink the contact itself becomes the dominant source of resistance.`,
grad:`### Why Si:P
nMOS S/D need: (1) very high active donor concentration to minimise contact resistivity $\\rho_c$, (2) selective growth in the source/drain cavity, (3) modest tensile strain on the channel. In-situ P-doped epitaxy at 600–700 °C with SiH₄ or Si₂H₆ + PH₃ (+ HCl or Cl₂ for selectivity) achieves $>3\\text{–}5\\times10^{21}$ cm⁻³ total phosphorus (chemical), with active ~$2\\text{–}3\\times10^{21}$ after anneal.

### Strain with carbon
Si:C (substitutional C 1–2%) shrinks lattice ($a$ decreases ~0.03 Å per at% C) and imparts tensile stress (up to ~1–1.5 GPa) on nMOS channels; Si:C:P hybrid keeps P in-situ. C must be substitutional (not interstitial or SiC precipitates), requiring low-T growth and low thermal budget afterwards.

### Contact resistance
$\\rho_c\\propto \\exp\\!\\big(\\tfrac{2\\sqrt{\\varepsilon_s m^*}\\,\\phi_B}{\\hbar\\sqrt{N_D}}\\big)$ for tunnelling contacts: higher $N_D$ and lower Schottky barrier $\\phi_B$ are exponential wins. Targets: $\\rho_c\\le 1\\times10^{-9}$ Ω·cm² (equivalent to ~$10^{-9}$–$10^{-10}$ with Ti/TiSi or Ti-silicide). Contact silicidation with Ti + advanced anneal forms TiSi$_x$ with low barrier on Si:P.

### Process challenges
- **Selectivity vs growth rate:** P poisons surface sites and suppresses growth; high PH₃ flows at low T slow deposition and selectivity, requiring cyclic deposition–etch with Cl₂/HCl/GeH₄ and tuning.
- **Phosphorus segregation and clustering** (P₂V, P₄V) deactivate.
- **Loading and facet** effects across density.
- **Thermal budget:** P diffuses and deactivates above ~700–800 °C; subsequent steps (e.g. gate-last anneals, MOL) need to be low-T.

### Activation techniques
Post-epi laser/ms anneal ([[anneal-rtp-laser|ms/laser anneal]]) to activate metastable dopants with minimal diffusion; Ge pre-amorphisation + implant + solid-phase epitaxial regrowth (SPER) as alternative.

### Players
Same epi vendors (Applied, ASM, Kokusai, Naura, AMEC); metrology by XRD (strain and composition), SIMS, Hall, and TEM.`,
deep:`### Metastable doping
Equilibrium solid solubility of P in Si at 700 °C is ~$2\\times10^{20}$ cm⁻³, yet epi achieves >10× more by kinetic trapping at the surface (growth faster than P redistribution). A surface-segregation model gives bulk concentration $C_b\\approx C_s/\\kappa$ with surface-to-bulk segregation ratio $\\kappa$ that falls as growth rate rises (less time to exchange with the surface). At the 3–5×10²¹ level, deactivation proceeds by formation of $P_nV$ clusters: $n\\,\\mathrm{P}+V\\to P_nV$ with binding energies of ~1–3 eV, with carrier activation limit $n_{act}\\approx N_P\\exp(-E_f/k_BT)$-like dependence; anneals above ~800 °C reduce active carriers (~30% loss).

### Active concentration and resistivity
Mobility of heavily doped Si $\\mu\\approx 40\\text{–}60$ cm²/V·s at $10^{21}$; sheet resistance of 30 nm layer at $n=3\\times10^{21}$: $\\rho=1/(q n\\mu)\\approx 4\\times10^{-5}$ Ω·cm (i.e. 0.04 mΩ·cm), good but contact barrier tunnelling dominates in the smallest devices.

### Strain from carbon
Lattice parameter change $\\Delta a/a=-0.0035\\,x_C$ (x_C in at%); combined with P (smaller atom, ~ −0.002 per 10²¹): P and C both give tensile strain. Total tensile stress ~1 GPa possible, but strain relaxes by Si:C precipitation at >800 °C.

### Frontier
- **Ultra-high P ($>5\\times10^{21}$) and As co-doping** with laser anneal for $\\rho_c\\approx 10^{-10}$ Ω·cm².
- **Dual S/D epi**: SiGe pFET and Si:P nFET with different cavities, in CFET stacks, requiring **selective, area-confined** epi for top/bottom tiers.
- Replacement of P with Sb/As (less diffusion) in highly scaled FinFET/GAA; Group-V and group-III dopants co-implant.

### Contact resistance budget
For a cylindrical contact of diameter $d$, the specific resistivity $\\rho_c$ gives a contact resistance $R_c=\\dfrac{4\\rho_c}{\\pi d^2}$. With $\\rho_c=10^{-9}$ Ω·cm² and $d=20$ nm: $R_c=\\dfrac{4\\times10^{-9}}{\\pi\\times4\\times10^{-12}}\\approx320$ Ω per contact. Two contacts per transistor then equal ~640 Ω, comparable to the channel resistance of a ~1 kΩ·µm device, which makes $\\rho_c$ the single largest series-resistance element.

### Activation and resistivity relation
The measured sheet resistance of an in-situ doped layer relates to carrier density and mobility by
$$R_s=\\frac{1}{q\\,t\\,n_\\text{act}\\,\\mu(n_\\text{act})}$$
so at $n_\\text{act}=3\\times10^{21}$ cm⁻³, $\\mu\\approx45$ cm²/V·s and $t=30$ nm, $R_s\\approx\\dfrac{1}{1.6\\times10^{-19}\\times3\\times10^{-6}\\times3\\times10^{21}\\times45}\\approx15$ Ω/□, so the epi sheet resistance is rarely the limit; the contact interface is.`
}
});

N({id:'epi-strain',parent:'epi',ord:3,title:'Strain engineering in transistors',short:'How compressive and tensile stress raise carrier mobility, and how epi, liners and stress memorization deliver it.',tags:'strain engineering mobility piezoresistance SiGe stressor CESL stress memorization uniaxial biaxial deformation potential channel',
levels:{
simple:`Stretching or squeezing the silicon crystal changes how easily electrons or holes move through it, a bit like adjusting how tightly packed a crowd is. With the right squeeze, charge carriers move up to 50% faster with no change in transistor size. Since 90 nm (2003-2004), chipmakers have deliberately strained transistors using bigger crystal pockets, stressed nitride films, and clever annealing tricks. In today's FinFETs and nanosheets, the strain comes mostly from the source and drain crystals pushing on the channel.`,
grad:`### Physics (short)
Strain splits and warps the band structure:
- **Holes (pMOS):** compressive uniaxial stress along channel lifts the degeneracy of heavy/light hole bands and reduces effective mass → mobility up 50–100% at ~1–2 GPa.
- **Electrons (nMOS):** tensile stress lowers the Δ₂ valleys relative to Δ₄, decreasing intervalley scattering and giving lighter in-plane mass → mobility +30–60% at ~1 GPa.
Uniaxial strain is more effective than biaxial in modern devices because it helps at high vertical field without the downsides.

### Methods
| Technique | Device | Principle |
|---|---|---|
| Embedded SiGe S/D (eSiGe) | pMOS | larger lattice pushes channel into compression |
| Embedded Si:C (eSi:C) | nMOS | smaller lattice pulls channel in tension |
| Contact etch stop liner (CESL) | both | tensile SiN for nMOS, compressive SiN for pMOS |
| Stress memorization (SMT) | nMOS | amorphise + cap + anneal; stress memorised in recrystallised poly |
| Dual stress liners | both | combination above |
| Strained SOI / SiGe channel | pMOS | biaxial |

### Strain in FinFET and GAA
In a fin, the S/D epi stress transfers through the fin sidewall; narrow fins relax strain at free surfaces, losing effectiveness; nanosheets face similar relaxation but retain uniaxial stress along the sheet if S/D epi is well matched ([[gaaflow|GAA flow]]). Inner spacers reduce stress transfer; Intel's RibbonFET and Samsung MBCFET use SiGe S/D for pMOS with high Ge to restore strain. Sheet-stack height and sheet width are tuned for stress.

### Metrics and measurement
Strain measured by nano-beam electron diffraction (NBED), Raman, X-ray diffraction, and precession diffraction in TEM. Piezoresistance coefficients $\\pi_{44}$ in Si: $138\\times10^{-11}$ Pa⁻¹ (p-type), $\\pi_{11}\\approx-102\\times10^{-11}$ Pa⁻¹ (n-type).

### Reliability and wafer-level effects
Stress affects dopant diffusion, gate-oxide integrity, and even layout-dependent effects: designers must model **LOD** (length of diffusion) and **well-proximity** effects in SPICE.`,
deep:`### Deformation potential picture
Conduction-band valley shifts under strain $\\epsilon$: $\\Delta E_c^{(i)}=\\Xi_d\\,\\mathrm{Tr}\\,\\epsilon+\\Xi_u\\,\\hat a_i\\cdot\\epsilon\\cdot\\hat a_i$, with $\\Xi_u\\approx 8.6$ eV. For uniaxial tension along [110], $\\Delta_2$ valleys fall relative to $\\Delta_4$ by $\\Delta E\\approx\\Xi_u(\\epsilon_{xx}-\\epsilon_{yy})/2$; at 1 GPa ($\\epsilon\\approx 0.6\\%$) $\\Delta E\\sim 25$–$40$ meV — comparable to $k_BT$, enough to redistribute carriers. Mobility: $\\mu=q\\tau/m^*$, with reduced $m^*_\\text{conduction}$ and reduced $1/\\tau$ from fewer intervalley scattering final states.

### Holes
The 6×6 $k\\cdot p$ valence-band Hamiltonian shows uniaxial compression along [110] raises the light-hole-like band to the top, giving $m^*_\\text{conductivity}$ drops to ~0.1–0.2 $m_0$ from ~0.55 $m_0$; hole mobility enhancement $\\Delta\\mu/\\mu\\approx|\\pi_{44}\\sigma|$ ≈ 14%/GPa-type linear regime, saturating at higher stress and at high carrier density due to confinement.

### Stress transfer
Finite-element: stress in the channel from an S/D stressor of lattice mismatch $f$ and geometry decays with distance; a stressor cavity of volume $V_s$ pushing on a channel of length $L_g$ yields $\\sigma_{ch}\\sim \\dfrac{E\\,f}{1-\\nu}\\cdot g(V_s/L_g)$ with geometry factor $g$ — shrinking $L_g$ increases stress for a fixed cavity (an effect that "scales for free"). But very narrow fin/sheet widths relax stress via free surfaces.

### Frontier
- Strain/crystal-orientation co-optimization (110 fins for pMOS; hybrid orientation).
- Ge channel FinFET/GAA at >1.5% compressive strain; SiGe-on-insulator.
- 2D channel materials where strain tunes valley splitting (MoS₂, WSe₂), and strain-engineered nanosheets via metastable SiGe-pedestal substrates.

### Stress transfer estimate
For a stressor of lattice mismatch $f=0.042x$ (SiGe at fraction $x$) embedded adjacent to a channel, a first-order estimate of channel stress is $\\sigma\\approx\\dfrac{E\\,f}{1-\\nu}\\,g$ with $E\\approx165$ GPa, $\\nu\\approx0.27$ and geometric transfer efficiency $g\\approx0.05$–$0.2$. For $x=0.4$: $\\dfrac{165\\times0.0168}{0.73}\\approx3.8$ GPa times $g$ gives 0.2–0.8 GPa in the channel, consistent with the 0.5–2 GPa reported for advanced pFETs, and showing why the stressor Ge fraction was raised from 20% to 40–60% across nodes.

### Piezoresistive mobility change
In the linear regime the relative mobility change under stress along the channel is
$$\\frac{\\Delta\\mu}{\\mu}\\approx-\\pi_L\\,\\sigma_L$$
with longitudinal piezoresistance coefficient $\\pi_L\\approx 7\\times10^{-10}$ Pa⁻¹ for holes under [110] stress (compressive stress increases mobility), giving $\\sim+70\\%$ at 1 GPa in the ideal linear picture, though saturation at higher fields and in confined fins reduces the realised gain to 30–50%.`
}
});
// ---------- Plasma ----------
N({id:'plasma-debye',parent:'plasma',ord:1,title:'Debye length, plasma frequency & quasi-neutrality',short:'The two length and time scales that define what a plasma is and why sheaths form at every wall.',tags:'Debye length plasma frequency quasi-neutrality electron temperature density Bohm criterion collisions mean free path',
levels:{
simple:`A plasma is a gas in which some atoms have lost electrons, so it contains free charges that respond to electric fields. If you put an extra charge inside, the surrounding electrons rearrange within a short distance, the Debye length, which cancels its field. That is why the bulk of a plasma stays neutral and why the electric field is only strong in a thin region next to any surface, the sheath. In a chip-etch plasma the Debye length is about the width of a human hair; the process is dominated by what happens within that thin layer at the wafer.`,
grad:`### Key scales
For electron density $n_e$ and temperature $T_e$:

$$\\lambda_D=\\sqrt{\\frac{\\varepsilon_0k_BT_e}{n_ee^2}}\\approx 743\\sqrt{\\frac{T_e[\\mathrm{eV}]}{n_e[\\mathrm{cm^{-3}}]}}\\ \\text{cm}$$

and electron plasma frequency $f_{pe}\\approx 8980\\sqrt{n_e[\\mathrm{cm^{-3}}]}$ Hz.

Typical etch plasma ($T_e=3$ eV, $n_e=10^{11}$ cm⁻³): $\\lambda_D\\approx 40\\ \\mu$m, $f_{pe}\\approx 2.8$ GHz. The electron plasma frequency far exceeds RF drive (13.56–100 MHz), so electrons follow the field instantaneously, while ions ($f_{pi}\\sim$ 5–10 MHz) respond only to time-averaged fields at high drive frequency.

### Quasi-neutrality and sheaths
Bulk: $n_e\\approx n_i$ over scales $\\gg\\lambda_D$. At any boundary, light, fast electrons escape faster than ions, charging the surface negative relative to the plasma until the electron and ion fluxes balance. The potential drop (sheath) of a few $T_e/e$ for floating surfaces, ~hundreds of volts for biased wafers, accelerates ions into the wafer ([[plasma|sheath physics]]).

### Parameters of a process plasma
| Quantity | CCP | ICP |
|---|---|---|
| Pressure | 10–500 mTorr | 1–50 mTorr |
| $n_e$ | $10^{9}$–$10^{11}$ cm⁻³ | $10^{10}$–$10^{12}$ cm⁻³ |
| $T_e$ | 2–5 eV | 2–4 eV |
| Ionisation fraction | $10^{-5}$–$10^{-3}$ | $10^{-4}$–$10^{-2}$ |
Ionisation fraction is tiny: the gas is neutrals with a minority of electrons/ions, and the neutrals supply radicals.

### Why it matters for process design
- Neutral radicals (F, Cl, O, CF$_x$) dominate chemistry; ions supply directionality and activation energy.
- The electron energy distribution (not just $T_e$) sets dissociation: Maxwellian tails vs bi-Maxwellian or non-Maxwellian EEDFs (low pressure) produce different radical mixes.
- Bohm criterion ($u_i\\ge u_B=\\sqrt{k_BT_e/M}$) gives ion flux $\\Gamma_i=0.61\\,n_0u_B$ to a wall ($n_0$ bulk density) — setting the ion flux that drives etch rate.`,
deep:`### Debye shielding
Poisson's equation with Boltzmann electrons: $\\nabla^2\\phi=\\dfrac{e n_0}{\\varepsilon_0}\\big(e^{e\\phi/k_BT_e}-1\\big)\\approx\\dfrac{\\phi}{\\lambda_D^2}$ for $e\\phi\\ll k_BT_e$ giving $\\phi(r)=\\dfrac{q}{4\\pi\\varepsilon_0 r}e^{-r/\\lambda_D}$. The Debye sphere contains $N_D=\\tfrac43\\pi n\\lambda_D^3\\sim 10^{5}\\text{–}10^{6}$ electrons for fab plasmas — comfortably $\\gg1$, the plasma-approximation criterion. Where $\\lambda_D$ becomes comparable to feature size (e.g. 20–100 nm holes), the continuum plasma picture fails inside features: potentials are set by charging of insulators, not by plasma shielding.

### Bohm criterion and sheath-edge velocity
Sheath formation requires ions entering at $u_i\\ge u_B$ (Bohm); the presheath accelerates ions across a quasi-neutral region of scale of the mean free path or system size, with presheath drop $k_BT_e/2e$ and edge density $n_s=n_0e^{-1/2}=0.61\\,n_0$.

### EEDF
Electron energy distribution: for collisional high-pressure CCP, Maxwellian-ish; for low-pressure ICP, Druyvesteyn or bi-Maxwellian (cold bulk + hot tail from stochastic heating). Rate coefficients $k=\\int\\sigma(\\varepsilon)\\sqrt{2\\varepsilon/m}f(\\varepsilon)\\,d\\varepsilon$ depend strongly on the high-energy tail since dissociation thresholds are 5–15 eV: modest changes in $T_e$ change radical densities exponentially, which is why pulsed plasmas and tailored waveform drives (to engineer $f(\\varepsilon)$) are active research areas.

### Electronegative plasmas
In Cl₂, O₂, SF₆, CF₄ discharges, negative ions ($\\alpha=n_-/n_e$ up to 10–100) form; Debye shielding is dominated by the hot electron fraction, negative ions are trapped in the bulk by sheath potentials. Ion–ion plasmas appear in afterglow (pulsed): when electrons are lost, negative ions can reach the wafer — a route to charge-free etching of insulators (reduces notching/ charging).

### Frontier
Kinetic PIC and hybrid models (e.g. HPEM, Particle-in-cell with Monte Carlo collisions), machine-learned reaction sets (e.g. Cl₂/HBr, fluorocarbons), and self-consistent feature-scale/ reactor-scale coupling for process-window prediction.

### Plasma parameters from a probe
A Langmuir probe gives $T_e$ and $n_e$ from the exponential region of the I–V curve: $I_e=I_{es}\\exp\\!\\left[\\dfrac{e(V-V_p)}{k_BT_e}\\right]$ for $V<V_p$, so $T_e=\\left(e\\,\\dfrac{d\\ln I_e}{dV}\\right)^{-1}$, and the ion saturation current gives $n_i=\\dfrac{I_{is}}{0.61\\,e\\,A_p\\,u_B}$. Fabs rarely use probes in production (they contaminate), so $n_e$ is inferred from microwave interferometers, optical emission, or floating-harmonic probes in chamber qualification.

### Plasma frequency and RF response
The electron plasma frequency and ion plasma frequency are
$$\\omega_{pe}=\\sqrt{\\frac{n_ee^2}{\\varepsilon_0m_e}},\\qquad \\omega_{pi}=\\sqrt{\\frac{n_ie^2}{\\varepsilon_0M}}$$
and the RF drive frequency sits between them in most CCPs ($\\omega_{pi}<\\omega_\\text{rf}\\ll\\omega_{pe}$), which is why electrons follow the field while ions see only the time-averaged sheath voltage.`
}
});

N({id:'plasma-sheath-ied',parent:'plasma',ord:2,title:'Ion energy & angle distributions (IEDF/IADF)',short:'The distribution of ion energies and arrival angles at the wafer is the process knob that sets etch anisotropy and damage.',tags:'ion energy distribution IEDF IADF sheath bimodal RF bias tailored waveform pulsed plasma ion angle collisions',
levels:{
simple:`Ions are the part of an etch plasma that give it direction. But they don't all arrive at the same speed or angle. Depending on how the voltage at the wafer is driven, the ions can arrive in a narrow band of energies or spread widely, and they are slightly deflected by collisions as they cross the sheath. Because etching, damage and selectivity all depend on how hard and how straight the ions strike, engineers shape the ion energy and angle distribution with the choice of RF frequency, bias waveform and pressure.`,
grad:`### What reaches the wafer
Ions cross the sheath (thickness $s\\sim 0.1$–$few$ mm) accelerated by the instantaneous sheath voltage. The ion energy distribution function (IEDF) depends on the ratio of ion transit time $\\tau_i$ to RF period:
- **$\\omega\\tau_i\\gg1$ (high-frequency drive, e.g. 60 MHz):** ions respond to the average sheath voltage → narrow peak at $e\\bar V_s$.
- **$\\omega\\tau_i\\ll1$ (low frequency, e.g. 400 kHz–2 MHz):** ions follow the instantaneous voltage → broad, **bimodal** (saddle) distribution with width $\\Delta E\\propto eV_s/(\\omega\\tau_i)$.
- **Intermediate:** multi-peak structures.

### Angle distribution
The ion angular distribution is narrow ($\\theta\\sim\\sqrt{k_BT_i/E_i}\\sim$ 1–3° for 500 eV Ar) in collisionless sheaths, widened by charge-exchange collisions at higher pressure. High-aspect-ratio etch needs $\\le 1°$; high bias (kV) and low pressure (<5 mTorr) are used.

### Control knobs
- **Dual/triple frequency:** high frequency sets plasma density (ion flux), low frequency sets energy ([[plasma-ccp-icp|CCP/ICP]]).
- **Pulsed bias** and pulsed source: reduces charging damage, allows control of radical/ion ratio.
- **Tailored voltage waveforms (TVW):** sawtooth/ multi-harmonic waveform generating near-monoenergetic IEDFs or specific energy windows.
- **DC-biased/ continuous bias with nanosecond pulses** (kV, 10–100 kHz) for HAR etch of oxide/nitride stacks.
- **Pressure and gas composition:** collisions broaden energies and angles.

### Why it matters
- **Threshold behaviour:** etch yields turn on at threshold energy (10–50 eV for SiO₂ in fluorocarbon, ~20 eV for Si in Cl₂), so narrow IEDF lets you operate just above threshold to maximise selectivity (e.g. ALE).
- **Damage:** ions above ~100 eV create subsurface amorphisation (1–3 nm); GAA channels tolerate less.
- **Charging:** differential charging of insulating trenches deflects ions, causing bowing, twisting, notching; pulsed or electronegative plasmas mitigate this.`,
deep:`### Sheath ion dynamics
In a collisionless RF sheath with thickness $s$ and mean voltage $\\bar V_s$, ion transit time $\\tau_i=3\\bar s\\,(M/2e\\bar V_s)^{1/2}$ (Child–Langmuir sheath). For low frequency ($\\omega\\tau_i\\ll1$), the ion energy at the wafer equals the instantaneous sheath potential, giving a distribution:
$$f(E)\\propto \\frac{1}{|dV_s/dt|}\\Big|_{V_s=E/e}$$
for sinusoidal $V_s(t)=\\bar V_s+\\tilde V\\sin\\omega t$ this has the characteristic bimodal peaks at $e(\\bar V_s\\pm\\tilde V)$ (arcsine law). For $\\omega\\tau_i\\gg1$ the width collapses to $\\Delta E\\approx (8/3)\\,e\\tilde V/(\\omega\\tau_i)$ (Benoit-Cattin and Bernard). 

### Collisional sheath
Charge exchange with cross-section $\\sigma_{cx}\\sim 5\\times10^{-15}$ cm² for Ar⁺/Ar gives mean free path $\\lambda_i=1/(n_g\\sigma_{cx})\\approx 0.5$ mm at 10 mTorr, comparable to sheath thickness: a fraction $s/\\lambda_i$ of ions suffer collisions, creating a low-energy tail $f(E)\\sim E^{-1}$ and angular broadening. For a total fraction collisionless $\\exp(-s/\\lambda_i)$, HAR etching requires $s\\ll\\lambda_i$, so low pressure and high bias.

### Feature-scale effects
Inside features, the incident IADF is modified by potential structure from charging of dielectric sidewalls; electron shading (electrons arrive isotropically and are lost on sidewalls near the mouth, whereas ions arrive vertically) charges the bottom of an insulating trench positive/negative depending on conditions, deflecting ions. The bottom potential $\\Delta\\phi\\sim$ tens to hundreds of volts at AR >30, degrading etch rate ARDE (see [[hare-arde|ARDE]]).

### Frontier
- **Tailored waveforms and nanosecond-pulsed kV bias** for monoenergetic ions and for charge neutralisation by negative ions in afterglow.
- **Real-time IEDF sensing** (RFEA, ion-energy sensors on wafer-like probes).
- **Machine-learned IEDF–etch-profile models**, enabling virtual metrology and recipe optimisation.

### Ion flux and energy from the plasma parameters
In the Child–Langmuir (collisionless, DC) model the ion current density across a sheath of thickness $s$ and voltage $V_s$ is
$$J_i=\\frac{4}{9}\\,\\varepsilon_0\\sqrt{\\frac{2e}{M}}\\;\\frac{V_s^{3/2}}{s^2}$$
which can be matched to the Bohm flux $J_B=0.61\\,e\\,n_0\\,u_B$ to give $s\\approx 0.8\\,\\lambda_D\\,(2V_s/T_e)^{3/4}$. For $T_e=3$ eV, $\\lambda_D=40$ µm and $V_s=500$ V this gives $s\\approx 2.5$ mm, so at 10 mTorr (ion mean free path ~0.5 mm) the sheath is collisional and the IEDF acquires its low-energy tail.`
}
});

N({id:'plasma-ccp-icp',parent:'plasma',ord:3,title:'CCP vs ICP vs remote plasma sources',short:'Capacitive, inductive and remote sources trade ion flux, ion energy independence, and radical selectivity.',tags:'CCP ICP capacitive inductively coupled plasma remote plasma helicon dual frequency E-H mode TCP Lam Kiyo Flex TEL',
levels:{
simple:`There are three common ways to light the plasma in an etch tool. In a capacitively coupled plasma, two metal plates act like a capacitor and a radio-frequency voltage between them sustains the glow, which gives high-energy ions and works well for hard materials like oxide. In an inductively coupled plasma, a coil above the chamber drives a current through the gas like a transformer, which makes a denser plasma with more independent control. A remote plasma makes radicals in a separate chamber and lets only the neutral reactive fragments drift onto the wafer, which is gentle and used for cleaning and isotropic etching.`,
grad:`### Comparison
| | CCP | ICP/TCP | Remote (RPS/ microwave) |
|---|---|---|---|
| Power coupling | RF voltage across sheaths | RF current in coil, induced E-field in skin depth | separate plasma, downstream |
| Pressure | 10–500 mTorr | 1–50 mTorr | 0.1–10 Torr |
| Density $n_e$ | $10^9$–$10^{11}$ cm⁻³ | $10^{11}$–$10^{12}$ | high at source, none at wafer |
| Ion energy | coupled with flux, tunable via dual-frequency | independent via wafer bias | ~0 (neutral radical only) |
| Typical use | dielectric etch (SiO₂, SiN, high-AR), PECVD | conductor etch (poly, metals, Si fins), mask open | chamber clean, isotropic etch, strip |
| Tools | Lam Flex, TEL Tactras/Triase, AMEC Primo | Lam Kiyo/Versys, AMAT Centura, Hitachi High-Tech, Naura | MKS Astron, many |

### Dual-frequency CCP
High frequency (27–100+ MHz) increases $n_e$ (power couples more to electrons because sheath impedance is lower: $P\\propto\\omega^2$ scaling for ion heating small) while low frequency (0.4–13 MHz) adds ion energy. This two-knob control enables stable oxide etch with controlled polymer chemistry.

### ICP details
Coil (planar or cylindrical) at 2–13.56 MHz induces azimuthal E-field within the skin depth $\\delta\\sim$ 1–3 cm; operates in capacitive mode (E-mode, low density) at low power, jumping to inductive mode (H-mode) above threshold. Faraday shield reduces capacitive coupling and sputtering of the dielectric window. Wafer bias (400 kHz–13.56 MHz) independent of source.

### Trade-offs and trends
- CCP: high ion energy, strong polymer control but limited density; less selectivity at extremes.
- ICP: independence of ion flux and energy; ion energy can be very low (good for damage), but lower control of radical chemistry (dissociation fractions large).
- Modern HAR etch uses **hybrid** high-power CCP with 10–60 kW of bias at low frequency (400 kHz–2 MHz) plus pulsed source.
- Pulsed plasma (1–100 kHz) in both types for charging and ion/radical ratio control.`,
deep:`### Power balance
Absorbed power $P_\\text{abs}=e\\,n_0u_BA_\\text{eff}\\,\\varepsilon_T$ with total energy loss per electron-ion pair $\\varepsilon_T=\\varepsilon_c+\\varepsilon_e+\\varepsilon_i$ (collisional, electron, ion kinetic). For argon $\\varepsilon_c\\sim$ 40–100 eV/ion-pair, so a plasma with $n_0=5\\times10^{11}$ cm⁻³ over $A_\\text{eff}=1000$ cm² needs ~1–2 kW. For molecular gases $\\varepsilon_c$ is larger due to vibrational/dissociative losses. Hence powers 100 W – 5 kW (ICP), up to 50+ kW (CCP bias).

### Inductive coupling
Skin depth for collisional plasma $\\delta=\\sqrt{2/(\\omega\\mu_0\\sigma_p)}$ with $\\sigma_p=n_ee^2/(m\\nu_m)$; collisionless ($\\nu_m\\ll\\omega$) anomalous skin effect gives $\\delta\\approx c/\\omega_{pe}\\approx 5$ mm at $10^{11}$ cm⁻³, with nonlocal heating at low pressure. The H-mode threshold: coil current above which power coupled inductively exceeds the capacitive channel. A Faraday shield and low coil voltage (low inter-turn capacitance) avoid sputtering contamination.

### CCP ion/flux coupling
In a symmetric single-frequency CCP, the sheath voltage scales as $\\bar V_s\\propto I_{rf}^2/(\\omega^2 n^2 A^2)$ (Lieberman), so at fixed power a higher drive frequency lowers the sheath voltage and raises plasma density, roughly $n\\propto\\omega^2$ (the "$\\omega^2$ scaling"). Higher frequencies (>60 MHz) bring standing-wave and skin-effect non-uniformities when wavelength $\\lambda=c/f$ approaches the electrode diameter (at 100 MHz, $\\lambda=3$ m, so $\\lambda/4\\sim 0.75$ m vs a 0.4 m electrode). Solutions: shaped electrodes, dielectric lenses, multi-zone showerheads.

### Electromagnetic design problems
Coupling between plasma and RF match networks: dynamic plasma impedance vs time (µs pulse), match settling, harmonic generation affecting IEDF; chamber-to-chamber matching demands very precise electrode geometry and RF path.

### Frontier
- **Very-high-bias CCP** (kW to tens of kW at 400 kHz–1 MHz) for 10 µm deep NAND holes, with hundreds-to-thousands of volts sheath drop.
- **ICP with multi-zone coils** and radial gas distribution for edge-to-centre CD control (<0.5 nm).
- **Electron-beam-sustained** and **pulsed microwave** sources for low $T_e$ plasmas that reduce damage.

### Skin-effect scaling
At fixed coil current the inductive power transferred to a plasma of conductivity $\\sigma_p$ scales as $P\\propto I_\\text{coil}^2\\,\\mathrm{Re}(Z_p)$, with the plasma acting as a one-turn secondary of resistance set by conductivity and skin depth; doubling the density reduces the collisionless skin depth by $\\sqrt2$ ($\\delta=c/\\omega_{pe}\\propto n_e^{-1/2}$). The resulting self-limiting behaviour is why ICP density saturates at $\\sim10^{12}$ cm⁻³ and why further power increases mostly raise dissociation and electron temperature rather than density.

### Collisionless skin depth
$$\\delta=\\frac{c}{\\omega_{pe}}=\\sqrt{\\frac{m_e}{\\mu_0 n_ee^2}}\\approx 5.3\\times10^{5}\\,n_e^{-1/2}\\ \\text{cm}\\quad(n_e\\text{ in cm}^{-3})$$
so for $n_e=10^{11}$ cm⁻³, $\\delta\\approx1.7$ cm, comparable to the dielectric window thickness plus the gap, which is why ICP coil-to-plasma distance and window thickness are such sensitive design parameters.`
}
});

// ---------- Etch ----------
N({id:'etch-ion-enhanced',parent:'etch',ord:1,title:'Ion-enhanced etching mechanisms',short:'Why plasma etch needs both reactive radicals and energetic ions, and why neither alone etches anything useful.',tags:'ion enhanced etching synergy chemical sputtering Coburn Winters XeF2 Ar+ RIE reactive ion etch yield energy threshold',
levels:{
simple:`In a famous 1979 experiment, a silicon surface in fluorine gas barely etched, and a beam of argon ions alone barely etched it either, but together they removed silicon many times faster than the two sums combined. Radicals chemically weaken or react with the surface, and ions supply the energy to make the products leave, only where they strike. Since ions travel straight down, bottoms of trenches etch and sidewalls mostly don't. That synergy is why reactive ion etching can cut vertical walls even though the chemistry on its own would etch in all directions.`,
grad:`### The Coburn–Winters experiment (1979)
Si at room temperature, XeF₂ (F source) alone: slow etch; Ar⁺ at 450 eV alone: slow physical sputter; both together: etch rate ~10× the sum. The same is true for SiO₂ in CF₄ and for Si in Cl₂. This is the foundational idea of RIE.

### Mechanisms (overlapping)
1. **Chemical sputtering:** ion impact promotes reaction/ desorption of volatile products (SiF₄, SiCl₄).
2. **Ion-induced damage:** ions create dangling bonds/ amorphous layer that increases reaction probability with neutral radicals.
3. **Ion-assisted desorption:** ions supply energy to remove adsorbed product (SiF₂, SiClx) which otherwise saturates the surface.
4. **Mixed layer / reaction layer:** a 1–3 nm fluorinated/chlorinated layer forms; ion energy determines depth of mixing.

### Etch yield
$Y=\\dfrac{\\text{atoms removed}}{\\text{ion}}$ depends on ion energy as $Y\\propto\\sqrt{E_i}-\\sqrt{E_{th}}$ with a threshold ($E_{th}$ ≈ 10–50 eV for Si/Cl, ≈ 35–50 eV for SiO₂/CF$_x$), and on the neutral-to-ion flux ratio $\\Gamma_n/\\Gamma_i$.

### Flux regimes
- **Ion-limited:** neutrals plentiful; rate $\\propto\\Gamma_iY_i$. Typical at low pressure/high bias.
- **Neutral-limited (or radical-starved):** surface bare; rate $\\propto\\Gamma_n s_n$.
- **Anisotropy:** ions arrive vertically so the bottom etches at ion-enhanced rate; sidewalls etch only by spontaneous reaction (low for Cl on Si, high for F on Si — hence F-based etch is isotropic unless passivated).

### Sidewall passivation
Fluorocarbon polymer (CF$_x$) or SiO$_x$Cl$_y$/ SiBrO layers deposit on sidewalls and protect them from radicals, giving vertical walls; ions remove them from horizontal surfaces ([[etch-profile-control|profile control]]).

### Chemistries
| Material | Chemistry |
|---|---|
| Si, poly | Cl₂/HBr/O₂, SF₆ (fast, isotropic) |
| SiO₂ | CF₄/CHF₃/C₄F₈ + Ar/O₂ |
| Si₃N₄ | CH₂F₂/CHF₃/ CF₄ + O₂ |
| Al | Cl₂/BCl₃ |
| Cu/Ru | not volatile chlorides → physical or O₂/Cl₂ (Ru) |
| Organics | O₂/H₂/N₂ |`,
deep:`### Etch yield model
A common semi-empirical form for yield on a reactive surface:
$$Y(E)=\\frac{\\Gamma_n\\,\\theta\\,Y_0\\,(\\sqrt{E}-\\sqrt{E_{th}})}{\\Gamma_i}+Y_\\text{phys}(E)$$
with $\\theta$ the coverage of reactant fragments. Surface coverage balance: $\\dfrac{d\\theta}{dt}=s\\Gamma_n(1-\\theta)-\\Gamma_i Y_\\text{des}\\theta-k_\\text{spont}\\theta$. Steady state gives the flux-ratio dependence: at low $\\Gamma_n/\\Gamma_i$ the surface is neutral-starved and rate $\\propto\\Gamma_n$; at high ratio saturates at the ion-limited rate $\\Gamma_i Y_\\text{max}$ — a "Langmuir–Hinshelwood-type" etch kinetics with ion-driven desorption, confirmed by beam experiments (Gray, Coburn; Oehrlein).

### Fluorocarbon steady-state film
In SiO₂ etch with CF$_x$: a steady-state fluorocarbon film of thickness $d_{FC}\\approx 1\\text{–}3$ nm forms; ions penetrate (range $\\sim 1$ nm at 100 eV) and drive reactions at the interface. The film thickness scales as $d\\propto \\Gamma_{CFx}/(\\Gamma_i Y_{FC})$; oxide etches because oxygen from SiO₂ consumes C (forming CO, CO₂), while Si and SiN (no oxygen source) accumulate polymer and etch slower: this gives SiO₂/Si selectivity of 10–50. Thus selectivity is a *surface-film* phenomenon, not purely a threshold effect.

### MD studies
Molecular dynamics (Graves, Humbird; Hamaguchi) show: F at 1–50 eV on Si forms SiF$_x$ mixed layers 1–2 nm deep; Ar⁺ at 100 eV sputters SiF$_x$ volatiles; yield at normal incidence peaks at ~45–60° for physical sputter but near-normal for chemically enhanced (due to ion channelling and mixing depth).

### Frontier
- **Atomistic-to-reactor multiscale simulation** with ML interatomic potentials (neural-network force fields) for CF$_x$/Si/SiO₂.
- **Etch with radicals + low-energy ions** (<20 eV), pulsed to enable ALE-like behaviour with high throughput ([[ale-chemistry|ALE]]).
- **Hydrogen-fluoride and HF/NH$_3$-based vapour etch** at cryogenic temperatures (see [[hare-cryo|cryo etch]]) using thermal chemistry and surface-adsorbed condensate rather than ion energy.

### Flux-ratio dependence in closed form
From the coverage balance, the steady-state coverage is $\\theta=\\dfrac{s\\Gamma_n}{s\\Gamma_n+\\Gamma_iY_\\text{des}+k_s}$ and the removal flux is $\\Gamma_iY_\\text{des}\\theta$ (atoms per area per time), giving
$$\\Gamma_\\text{etch}=\\frac{\\Gamma_i\\,Y_\\text{des}\\,s\\,\\Gamma_n}{s\\,\\Gamma_n+\\Gamma_iY_\\text{des}+k_s}$$
In the limit $\\Gamma_n\\to\\infty$ this tends to $\\Gamma_iY_\\text{des}$ (ion-limited), while for small $\\Gamma_n$ it is linear in $\\Gamma_n$ (neutral-limited). This hyperbolic form fits the Coburn–Winters data and explains why the radical-to-ion flux ratio, not the absolute power, tunes selectivity and profile.`
}
});

N({id:'etch-selectivity',parent:'etch',ord:2,title:'Etch selectivity & endpoint',short:'Selectivity ratios of 10:1 to >100:1 decide whether a 1 nm film survives a 100 nm etch.',tags:'etch selectivity mask loss overetch endpoint optical emission spectroscopy interferometry loading microloading polymer',
levels:{
simple:`Etching is only useful if it eats the thing you want removed and leaves the rest alone. Selectivity is the ratio between how fast the target film is removed and how fast the film below or the mask above is removed. If you etch through 100 nm of material and need to stop on a 1 nm layer beneath, you need a selectivity of over 100 to 1, because you also have to allow for uneven etch rates across the wafer. Fabs watch the colours of light the plasma glows to detect, in real time, the moment the film has been cut through.`,
grad:`### Definition
$S=R_\\text{target}/R_\\text{stop}$ for the underlayer (stop layer selectivity) and likewise to mask. Required value is set by overetch needs: with non-uniformity $u$ and step height $h$ to clear, the stop layer loses $\\approx h\\,u\\,(1+\\text{overetch})/S$.

### How selectivity arises
- **Chemistry:** different reaction products' volatility (SiO₂ in fluorocarbon vs Si; Si₃N₄ in CH$_x$F$_y$ + O₂).
- **Polymer deposition:** fluorocarbon film grows thicker on non-oxygen-bearing surfaces, protecting them ([[etch-ion-enhanced|ion-enhanced etching]]).
- **Threshold energy:** operating just above threshold of target but below stop layer.
- **Temperature:** adsorption and desorption of polymer or product.
- **Hard masks:** amorphous carbon, TiN, SiN, SiO₂ for HAR etch (mask selectivity ~ 5–10:1 for oxide:carbon in memory hole etch).

### Typical values
| Etch | Selectivity |
|---|---|
| Poly-Si to gate oxide (HBr/O₂ overetch) | >100:1 |
| SiO₂ to Si (C₄F₈/O₂/Ar) | 30–50:1 |
| SiO₂ to SiN (C₄F₆, CHF₃) | 10–30:1 |
| SiN to SiO₂ (CH₃F/O₂) | 20–50:1 |
| Si to SiGe (isotropic) | >100:1 (selective release for nanosheets) |
| ALE processes | >100:1 (self-limiting) |

### Loading effects
- **Macro-loading:** reactant depletion makes etch rate drop as open area increases.
- **Micro-loading / RIE lag:** narrow features etch slower than wide ones (see [[hare-arde|ARDE]]).

### Endpoint detection
- **OES (optical emission):** monitor a species' emission line (CN 388 nm, CO 483 nm) that changes when the film clears.
- **Laser interferometry** of film thickness (for thin films in open areas).
- **RF impedance / mass spectrometry.**
- In small open-area (<1%) layers (contacts) signals are tiny; ML/PCA on full-spectrum OES and time-based etches with APC ([[apc-r2r|run-to-run]]) are used.`,
deep:`### Tolerance calculation
Given film thickness $t_f$, thickness non-uniformity $\\sigma_t$, etch-rate non-uniformity $\\sigma_R/R$, the nominal overetch $\\text{OE}$ required to clear everywhere with 3σ confidence is $\\text{OE}\\approx 3\\sqrt{(\\sigma_t/t_f)^2+(\\sigma_R/R)^2}$. The stop-layer loss is $\\Delta h=\\dfrac{R_\\text{target}\\,\\text{OE}\\,t_f}{S\\,R_\\text{target}}=\\dfrac{\\text{OE}\\,t_f}{S}$. For $t_f=100$ nm, OE=15%: $\\Delta h=15/S$ nm; a 3 nm stop layer demands $S>10$ at minimum; with 1.5 nm, $S>20$. In self-aligned contact etch at GAA, stop layers are <2 nm, needing $S>50$.

### Surface kinetics of polymer-driven selectivity
Balance of polymer deposition $\\dot d_+=s_p\\Gamma_p$ and ion-assisted removal $\\dot d_-=Y_p\\Gamma_i d_0/d$ (in the thin-film regime), giving $d_\\text{ss}=\\sqrt{s_p\\Gamma_pd_0/(Y_p\\Gamma_i)}$ — a thick polymer on Si (no oxygen) quenches ion energy delivered to the Si interface: etch rate $\\propto \\exp(-d/\\lambda_\\text{ion})$. On SiO₂ oxygen release thins the film. Selectivity thus $S\\sim\\exp[(d_{Si}-d_{ox})/\\lambda]$, an exponentially sensitive function that justifies the steep dependence on $\\mathrm{CF_x}$ radical/ion balance and on chamber wall conditions (wall polymer reservoirs; seasoning).

### Endpoint theory
OES signal for species X at wavelength $\\lambda$: $I\\propto n_e\\,k_\\text{exc}(T_e)\\,n_X$. Etch-product density in the plasma $n_X=R\\,A_\\text{open}/(V_\\text{ch}/\\tau)$ so signal falls with open area (microwatt-level at <1% open area). Statistical detection of the step in noise: $\\Delta I/\\sigma_I>5$ required; derivative filtering and multivariate methods (PLS, kernel PCA) improve sensitivity.

### Frontier
- **Atomic-scale selective etch** (>1000:1 SiGe vs Si) by vapour-phase chemistry (HCl/F₂ plasma-free, ClF₃) for superlattice release;
- **ML-based endpoint** with full-spectrum fusion from OES + RF sensors;
- **In-situ metrology (OCD) in etch chambers** to stop on measured depth rather than a spectral event.

### Selectivity from yields
If ion-driven etch of the target and stop layers have yields $Y_t$ and $Y_s$ under the same flux, then
$$S=\\frac{Y_t\\,\\theta_t}{Y_s\\,\\theta_s}$$
where $\\theta$ are the steady-state reactive coverages on each surface. Operating at ion energy $E$ such that $E_{th,s}<E<E_{th,t}$ makes $Y_s\\to0$ and $S\\to\\infty$ in principle; in practice the finite width of the IEDF leaks ions above threshold, so $S\\approx\\left[\\int_{E_{th,s}}^\\infty f(E)\\,dE\\right]^{-1}$ at best, another reason narrow IEDFs are valuable ([[plasma-sheath-ied|IEDF control]]).`
}
});

N({id:'etch-profile-control',parent:'etch',ord:3,title:'Profile control: sidewall passivation, bowing, notching',short:'How etch engineers get vertical walls, and the failure modes when they do not.',tags:'etch profile sidewall passivation bowing notching microtrenching tapering twisting CD bias charging striations',
levels:{
simple:`An ideal etched hole has straight vertical walls and a flat bottom. In reality, holes can come out tapered like a funnel, bulging in the middle like a barrel (bowing), have little trenches at the corners of the floor (microtrenching), or even twist as they get deeper. Each is a trade-off between the chemistry, which wants to eat sideways, and ions, which hit straight down. Engineers tune the gas mix, pressure, power, and temperature to deposit just enough protective film on the sidewalls, and just enough ion energy to clear the floor.`,
grad:`### The balance
Profile = (vertical etch rate from ions + radicals) vs (lateral etch on sidewall, countered by passivation). Controls:
- **Passivant supply:** C$_x$F$_y$, SiO$_x$Cl$_y$ (from O₂ + SiCl$_4$), Si–Br–O films, BN, carbon.
- **Ion angle/energy:** narrow angular distributions limit sidewall bombardment ([[plasma-sheath-ied|IADF]]).
- **Temperature:** lower wafer T increases passivant sticking and reduces spontaneous chemical etch — the key to cryo etch ([[hare-cryo|cryo etch]]).

### Defects and causes
| Profile defect | Cause | Fix |
|---|---|---|
| Tapering | excess passivation / polymer | reduce deposition gas, more bias |
| Re-entrant / undercut | too little passivation, isotropic radicals | add passivant, lower T |
| Bowing (mid-depth bulge) | ions scattered off sidewall/mask, charging | lower pressure, improve mask, shape pulse |
| Notching (at insulator interface) | positive charge on insulator deflects ions | pulsed plasma, low frequency bias |
| Microtrenching | ions reflecting from sidewall to corner | lower bias, more passivation |
| Twisting/ tilting (HAR) | asymmetric charging, mask asymmetry | symmetrical mask, bias optimisation |
| Line-edge roughness (LER) transfer | resist roughness, ion-induced striations | smoother mask, hydrogen cure |
| Mask faceting | angular sputter yield peak at ~60° | thicker/harder mask |

### Critical dimension (CD) control
CD bias = difference between mask CD and etched CD; goal ≤ 1 nm across wafer and wafer-to-wafer. Control by zone temperature (multi-zone ESC), gas injection zones, and RF coil tuning. EUV-resist thinness (<30 nm) demands etch transfer through multilayer masks.

### Multi-step recipes
Modern processes alternate steps: **break-through** (native oxide), **main etch**, **soft landing**, **overetch**, and **in-situ clean**; each step has tuned bias, gas mix, and pulse.

### Pattern-dependent effects
Isolated vs dense lines differ in neutral/ion flux (micro-loading); OPC-like **etch-bias correction** is added in mask data ([[opc|OPC]]).`,
deep:`### Bowing mechanism
Bowing arises when ions scatter off the mask edge or upper sidewall at near-grazing angles and strike the sidewall at depth $z_b$. For reflection from a surface with scattering probability $p_r(\\theta)$ rising toward grazing: ions with angle $\\delta$ from vertical hit the sidewall at depth $z\\approx w/(2\\tan\\delta)$ for a hole of width $w$; with $\\delta\\sim$ 2–3°, $z\\sim 10\\text{–}15\\,w$ — i.e. at AR 10–15, the typical bow location. Increased angular spread (collisions) or mask faceting moves it shallower; narrowing the ion angle distribution below 1° and reducing sidewall passivation oxidation removes it.

### Charging and ion deflection
Electron shading charges the top of an insulating trench negative (electrons arrive isotropically and are collected by the mask/ sidewall near the mouth), while ions reach the floor and charge it positive. Potential $\\phi_b$ at the bottom: ions with energy $E_i$ are deflected when $e\\phi_b$ becomes comparable to $E_i\\sin^2\\theta$. Notching at poly-Si/SiO₂ interface arises as the charged oxide deflects ions into the sidewall at the poly base. Solutions: afterglow ion-ion plasma etching ($\\alpha\\gg1$) and pulsed bias.

### Line edge roughness
LER transferring through etch has a spatial correlation set by ion-induced striation wavelength (~tens of nm). For resist with 3σ LER = 2.5 nm, etch smoothing via passivation deposit (smoothing of high frequency) vs amplification of low-frequency components in thicker mask; PSD analysis separates frequency bands: $\\sigma_\\text{post}^2=\\int T(f)^2\\,S_\\text{pre}(f)\\,df$ with transfer function $T(f)$ for etch/smoothing.

### Frontier
- **Digital twin of etch profile** (level-set/Monte-Carlo feature-scale models, e.g. Coventor SEMulator3D, Lam's Semiverse) integrated with reactor-scale plasma models to predict profile from tool settings.
- **Multi-level pulsing** and **bias-waveform engineering**.
- **Hydrogen-based etch for EUV resist** hardening (LER reduction).

### Vertical vs lateral balance
Let $R_v$ be the vertical (ion-driven) etch rate and $R_l$ the lateral rate through the sidewall passivation of thickness $d_p$. The sidewall angle from vertical is
$$\\tan\\theta_{sw}\\approx\\frac{R_l}{R_v}$$
so for 1° ($\\tan=0.0175$) in a 5 µm-deep etch the net lateral recession is only $\\approx 90$ nm, but across a 20 nm CD process it is already unacceptable, which is why high-bias, low-pressure, high-passivation regimes with $R_l/R_v<10^{-3}$ are needed in HAR etch.`
}
});

N({id:'hare-arde',parent:'hare',ord:1,title:'Aspect-ratio-dependent etching (ARDE)',short:'Why deep, narrow holes etch slower: Knudsen transport, ion shadowing and charging in a 100:1 hole.',tags:'ARDE RIE lag aspect ratio dependent etch Knudsen transport neutral shadowing differential charging etch stop 3D NAND channel hole',
levels:{
simple:`In a narrow deep hole, everything the etch needs has to travel down a long, thin straw. Neutral chemical fragments bounce off the walls and many never make it to the bottom, ions that arrive slightly off-angle hit the walls instead, and the dielectric walls collect electrical charge that pushes ions away. As a result the etch gets slower the deeper it goes, and narrow holes etch slower than wide ones in the same wafer. In memory chips with holes 100 times deeper than wide, that slowdown can stall the etch altogether.`,
grad:`### Definition
ARDE (RIE lag): etch rate decreases with increasing aspect ratio $AR=d/w$. At $AR=60$–100 (3D NAND channel holes, DRAM capacitor holes) rates can fall by 3–10× versus open area.

### Contributing mechanisms
1. **Neutral Knudsen transport:** radicals reaching the bottom are limited by the Clausing transmission probability of a long tube, $K\\approx 8/(3\\,AR)$ (AR defined as length/diameter), before any wall loss.
2. **Ion shadowing & scattering:** off-axis ions strike sidewalls; the geometrically allowed angle is $\\arctan(1/AR)$ — at AR 50, $\\le 1.1°$.
3. **Differential charging:** positive charging at the bottom and negative at the mask top decelerates/deflects ions: potential of tens to hundreds V.
4. **Byproduct re-deposition and polymer clogging**: volatile product removal limited by same Knudsen conductance.
5. **Surface-reaction energy loss:** ion energy loss in the polymer/ mixed layer.

### Metric
Etch depth vs time, $d(t)$: for diffusion-limited neutral supply, $d\\propto\\sqrt{t}$ rather than linear; for ion-limited at high AR the rate decreases roughly as $1/AR$.

### Mitigation
- **High-voltage low-frequency bias** (kV) plus pulsing to give ions energy and straight trajectories.
- **Pulsed plasma with electronegative gases** to neutralise charging.
- **Cryogenic temperature** (-60 to -120 °C) to improve neutral sticking/ condensation and sidewall protection ([[hare-cryo|cryo etch]]).
- **Mask engineering:** thicker, high-selectivity carbon or metal-doped masks (e.g. W-doped carbon, TiN) to survive ~10 µm total etch.
- **Multi-stack ("string-stacking" / "tier") integration:** split 200+ layers into two/three decks, etched and aligned separately.

### Why it matters
Hole depth of 6–10 µm for 200–300+ layer NAND at <100 nm diameters; each additional 10% of rate loss costs throughput on the costliest step; hence etch is a main cost driver for NAND scaling.`,
deep:`### Knudsen transport inside holes
For a tube with $L/D=AR$, the Clausing transmission probability for a long tube with diffuse reflection is $W\\approx 8/(3\\,AR)$ (using diameter-based AR). With a wall reaction (loss) probability $s$ per collision, a Thiele-type modulus $\\phi\\sim\\sqrt{s}\\,AR$ governs: for $\\phi\\gg1$ the flux decays roughly exponentially with depth (wall absorption), for $\\phi\\ll1$ it follows the Clausing result. Radicals with higher wall loss (F on polymer, O on Si) are depleted faster than those with low loss (CF₂, N₂ vibrationally excited).

### Ion transport and charging
Ions through aspect ratio AR: geometric transmission $T_\\text{ion}=\\max[0,1-AR\\tan\\theta_\\text{max}]$ for ions within angular spread $\\theta_\\text{max}$ (simplified), or for Gaussian angle distribution with spread $\\sigma_\\theta$: $T\\approx\\mathrm{erf}(1/(\\sqrt2 AR\\sigma_\\theta))$. For $\\sigma_\\theta=0.5°\\ (8.7\\times10^{-3}$ rad) and $AR=60$: $1/(\\sqrt2\\cdot 60\\cdot 8.7\\times10^{-3})=1.35$ → $T\\approx 0.94$; at $\\sigma_\\theta=1°$, $T\\approx0.66$; at $2°$, $\\approx0.37$. This shows why sub-degree angular control is required.

### Differential charging
Charging steady state: electron current to the sidewall and mask top (anisotropic electron angular distribution) equals ion current to the bottom. The bottom potential rises until ion deflection and electron attraction balance:
$$\\phi_b\\approx \\frac{k_BT_e}{e}\\ln\\!\\left(\\frac{\\Gamma_{e,\\text{eff}}}{\\Gamma_i}\\right)$$
Microsecond-scale pulsing lets charge relax in the afterglow. Voltages of 50–300 V reduce effective ion energy at the bottom by up to 10–30%.

### Frontier
- **Cryogenic etch** (see [[hare-cryo|cryo]]) at -70 °C showing 2.5–3× etch rate/ deeper holes, with vertical profile.
- **Pulsed kV bias & burst modes.**
- **Hydrogen-containing and HF-based gases** with advanced mask.
- **Co-optimised AI-based recipe search** across 100s of parameters; and all-wet or vapour-phase "lateral" processes for word-line replacement.

### Rate falloff law
Combining neutral transmission $K\\approx 8/(3AR)$ with an ion-limited component, the etch rate at depth $z$ can be fitted as
$$R(AR)=\\frac{R_0}{1+AR/AR_c}$$
where $AR_c$ is a characteristic aspect ratio (typically 10–40 depending on chemistry and bias). For $AR_c=20$, the rate at $AR=60$ is a quarter of the open-area rate, and the time to etch to depth $d=AR\\cdot w$ becomes $t=\\dfrac{d}{R_0}\\left(1+\\dfrac{AR}{2AR_c}\\right)$, i.e. a 10 µm hole at $w=100$ nm takes ~3.5× longer than at constant rate.`
},
policy:{who:`Dielectric HAR etch for 3D NAND: Lam Research (the leader in NAND channel-hole etch), Tokyo Electron (strong; cryogenic dielectric etch), Applied Materials (conductor/ other), Hitachi High-Tech; China: AMEC (CCP dielectric, significant share at YMTC), Naura.`,choke:`HAR channel/ slit-hole etch tools at >10 µm depth with kV bias supplies and high-selectivity masks are only offered by 2–3 vendors; the RF/bias power supply (MKS, Advanced Energy, Comet) is also a bottleneck component.`,china:`AMEC's CCP etchers are used in YMTC and other Chinese fabs for HAR etch; China's domestic etch share was reported above 40% across 'key tools' (etch + thin film) in 2025 (CSIA via TrendForce). 5 nm-class etch from AMEC reportedly in validation at TSMC (reported by TrendForce, Jan 2026).`,controls:`BIS rules (Oct 2022, with later updates through Dec 2024) cover high-aspect-ratio (>30:1) anisotropic dielectric etch tools with high-power, low-frequency bias capability, aimed at advanced 3D NAND; exact ECCN parameters should be checked against the current CFR text.`}
});

N({id:'hare-cryo',parent:'hare',ord:2,title:'Cryogenic etching',short:'Etching at -60 to -120 °C so sidewall protection and fast neutral chemistry coexist.',tags:'cryogenic etch cryo etch low temperature electrostatic chuck HF NAND SF6 O2 Lam Cryo 3.0 TEL cryogenic dielectric etch',
levels:{
simple:`Cooling the wafer to far below freezing changes how a plasma etch behaves. Protective films stick to the walls more easily, so the walls are shielded and the etch goes straight down, while certain reactions at the bottom speed up. Cryogenic etch was invented in the 1980s for silicon and is now being used for the tallest holes in 3D memory chips, where it can etch deeper and faster and with straighter walls than room-temperature recipes. The challenge is holding a whole wafer uniformly at that temperature while kilowatts of plasma heat pour onto it.`,
grad:`### Concept
Lowering wafer temperature (to −30…−120 °C in logic/NAND; −100 to −140 °C for silicon trenches in SF₆/O₂) increases sticking and surface residence time of passivants and etchants, and suppresses spontaneous chemical etch on sidewalls.

### Two flavours
1. **Silicon cryo (Tachi, 1988):** SF₆/O₂ at ~ −100 °C: an SiO$_x$F$_y$ passivation layer forms only on sidewalls (stable at low T), vertical Si trenches without alternating steps (alternative to Bosch).
2. **Dielectric cryo (3D NAND):** fluorocarbon/ hydrogen-fluoride chemistries at −30 to −80 °C; HF adsorbed or condensed on cold surfaces reacts with SiO₂ and SiN (a mixed-mode, partially thermal path) with ion assistance, boosting rate and lowering bowing. 

### Industry status (2024–26)
Lam Research introduced Cryo 3.0 (2024) for >1,000-layer 3D NAND scaling claiming higher etch rate and ~ vertical profile at around −70 °C (company-reported); TEL reported a cryogenic channel-hole etch achieving 10 µm deep holes in ~33 min for 400+ layer NAND (company-reported). Kioxia, SK hynix, Samsung and Micron evaluate cryo for 300–400+ layer designs.

### Engineering challenges
- **Electrostatic chuck** at −70 °C with 5–10+ kW heat flux; helium backside cooling and temperature uniformity <±0.5 °C.
- **Water/ice contamination** and condensation on chamber hardware; moisture control.
- **Wafer warp and stress** due to thermal gradient and film stress.
- **Chamber-to-chamber matching**; chillers rated for multi-kW at −100 °C with coolant (Galden/ HFE) reservoirs.
- **Mask:** cryo makes mask selectivity different; fluorocarbon/ boron-doped carbon masks tuned.
- **Equipment cost and fab refrigeration energy.**

### Benefits
Deeper (≥10 µm) holes, lower CD variation, less twisting; possibly lower GWP if HF/ H₂-based chemistries replace C₄F₈ and SF₆, and potentially smaller carbon footprint per wafer etched.`,
deep:`### Surface physics of low-temperature etch
Adsorption residence time $\\tau=\\tau_0e^{E_{ads}/k_BT}$. Lowering $T$ from 300 K to 200 K multiplies $\\tau$ by $e^{(E_{ads}/k_B)(1/200-1/300)}$: for $E_{ads}=0.3$ eV (physisorbed HF/H₂O/ fluorocarbons) this is ~ $e^{17}\\approx 2\\times10^{7}$ — species that desorb in ns at room temperature remain for ms, enabling a *condensed or strongly-adsorbed reactant layer* on all surfaces. Ion bombardment activates reactions at the bottom, while sidewalls (not hit by energetic ions) hold passivant without being cleaned. Spontaneous (thermal) rate falls as $\\exp(-E_a/k_BT)$ with $E_a\\sim 0.1\\text{–}0.3$ eV.

### Silicon cryo etching
Oxygen forms SiO$_x$F$_y$ (~ 10 nm thick at −100 °C) on sidewalls, stable only below ~ −80 °C; as wafer warms the passivation desorbs, so bowed or undercut profiles result if temperature drifts by >5 °C. Temperature control to ±1 °C is critical: sidewall angle is highly sensitive to temperature drift.

### Dielectric cryo mechanism
For SiO₂ in HF-containing plasma at low T, a thin ($\\sim$ nm) HF–H₂O adsorbed layer supports reaction $\\mathrm{SiO_2+4HF\\to SiF_4+2H_2O}$ catalysed by water. Surface-adsorbed H₂O formed by reaction accelerates the etch (autocatalytic), partly thermal ("vapour-phase-like") but with ion-driven activation required for anisotropy. The etch rate vs temperature curve is non-monotonic, with company-reported rate gains at low temperature in HF-based chemistries. Since HF is mobile along surfaces, a cold wall helps HF reach the hole bottom (surface diffusion), mitigating ARDE.

### Thermal engineering
Heat flux $q=P_\\text{abs}/A$; with 10 kW absorbed in 300 mm wafer ($A=707$ cm²), $q\\approx 14$ W/cm². ESC dielectric thermal conductance $h\\sim 0.1$–$1$ W/cm²K; wafer temperature rise $\\Delta T=q/h$ — requires helium backside pressure of 20–40 Torr and thin dielectrics.

### Frontier
- Cryo for >1000-layer NAND (multi-deck) and for DRAM capacitors (30:1–60:1);
- **Cryo ALE and cryo-selective isotropic etch**;
- HF-vapour/NH₃-free sublimation-based etch for SiGe release.

### Rate gain from adsorption
A simple Langmuir picture gives the reactive-layer coverage $\\theta=\\dfrac{K p}{1+K p}$ with $K=K_0\\exp(E_{ads}/k_BT)$. Lowering $T$ from 300 K to 200 K with $E_{ads}=0.2$ eV increases $K$ by $\\exp[(0.2/8.617\\times10^{-5})(1/200-1/300)]=\\exp(3.9)\\approx50\\times$, so coverage that was 2% at room temperature (at fixed $p$) becomes ~50%, and the ion-driven etch rate (proportional to $\\theta$ when neutral-limited) increases accordingly until $\\theta$ saturates.

### Langmuir coverage versus temperature
$$\\theta(T)=\\frac{K(T)\\,p}{1+K(T)\\,p},\\qquad K(T)=K_0\\,e^{E_{ads}/k_BT}$$
At fixed partial pressure $p$ the coverage therefore rises steeply as the wafer is cooled until the surface saturates, after which further cooling mostly reduces thermal desorption of products and can slow the etch; the optimum temperature is chemistry-specific and is found by experiment (the non-monotonic rate-versus-temperature curves).`
},
policy:{who:`Dielectric cryo etch: Lam Research (Cryo 3.0) and Tokyo Electron lead; Silicon cryo (MEMS, TSV): Oxford Instruments, SPTS (KLA), Plasma-Therm.`,choke:`Wafer-chuck technology and low-temperature RF-stable ceramics are limited-source; IP held by Lam/TEL.`,china:`AMEC and Naura have announced low-temperature/ cryo-capable etch development; domestic cryo etch production use is not publicly confirmed as of 2026 (est.).`,controls:`Cryogenic HAR dielectric etch tools fall under the same BIS high-aspect-ratio etch controls (2022, updated 2024); check current CFR text for parameters.`}
});

N({id:'ale-chemistry',parent:'ale',ord:1,title:'ALE chemistries: modify-and-remove',short:'Plasma ALE (Cl/Ar, fluorocarbon/Ar) and thermal ALE (HF + Sn(acac)2 or TMA) for Å-scale removal control.',tags:'atomic layer etch ALE thermal ALE plasma ALE synergy modify remove ligand exchange HfO2 SiN GaN',
levels:{
simple:`Atomic layer etching removes material a few atoms at a time, in a repeating two-step cycle: first, change the top atomic layer of the surface so it is weakly bound (for example by adsorbing chlorine); second, remove only that changed layer (for example with low-energy argon ions that can't harm the unchanged material underneath). Because each cycle is self-limiting, the total removal is set by the number of cycles. It gives much finer control and less damage than regular plasma etching, at the cost of speed.`,
grad:`### Cycle structure
**Step A (modification):** self-limiting adsorption/ conversion: Cl₂ on Si, fluorocarbon film on SiO₂/SiN, HF on Al₂O₃, O₂ plasma to oxidise a metal or GaN.
**Step B (removal):** low-energy ion bombardment (Ar⁺ below sputter threshold of unmodified material, typically 20–70 eV) or thermal/ligand-exchange reaction.
Synergy: $S=\\dfrac{\\text{EPC}-\\text{(A alone)}-\\text{(B alone)}}{\\text{EPC}}\\ge 90\\%$ indicates true ALE.

### Plasma ALE
- Si/Cl₂–Ar⁺ (Kanarik, Lam), Si₃N₄ with CH₃F/ H₂ then Ar; SiO₂ with C₄F₈ adsorbed film then Ar. Etch per cycle (EPC) typically 0.2–2 nm, cycle time 5–30 s; effectively 10–60 nm/min at best.
### Thermal ALE (isotropic, no ions)
Surface fluorination then ligand exchange: HfO₂ and Al₂O₃ with HF then Sn(acac)₂, TMA, or DMAC; ZrO₂, ZnO, AlN and others. Volatile products leave: $\\mathrm{Al_2O_3+6HF\\to 2AlF_3+3H_2O}$ then $\\mathrm{AlF_3+3\\,Sn(acac)_2\\to Al(acac)_3+3\\,SnF(acac)}$. EPC 0.1–0.5 Å per cycle at 200–300 °C. Excellent for isotropic trimming (nanosheet thickness, inner spacer recess).
### Isotropic radical ALE (SiGe, Si)
Cyclic oxidation/ fluorination and vapour-phase removal (e.g., HF/ NH₃) for SiGe release with Å-scale roughness.

### Applications
- Gate recess in GaN HEMT, FinFET fin reveal, S/D recess.
- Nanosheet release and trim; inner spacer cavity etch ([[gaaflow|GAA flow]]).
- Contact opening with minimal damage; EUV-resist descum.
- Etch-back in ASD ([[asd-area-selective|ASD]]) for selectivity correction.

### Limits
Throughput (cycle times of seconds per few Å), chamber-wall memory effects between steps, and surface contamination by purge residue; mitigated by fast gas switching, pulsed plasmas and, commonly, continuous-wave (quasi-ALE) plasma where self-limiting reached by time not by purge. Lam, TEL and Hitachi High-Tech are core vendors.`,
deep:`### Self-limiting behaviour
Modification coverage saturates as $\\theta=1-e^{-t/\\tau_a}$ (Langmuir). Removal with ions at fluence $\\Phi_i$: modified layer thickness $\\delta$ is removed with yield $Y_m(E)$; self-limiting if the ion energy window $E_{th,m}<E<E_{th,u}$ where $E_{th,u}$ is the threshold of the unmodified material. EPC:
$$\\mathrm{EPC}=\\delta\\left(1-e^{-\\Phi_iY_m/(N\\delta)}\\right)$$
Thus removal ends once the modified layer is gone (ion-dose saturation). For Si/Cl: $E_{th,m}\\approx 10\\text{–}15$ eV (SiCl$_x$ desorption) vs Si sputter threshold $\\approx 40\\text{–}50$ eV for Ar⁺, giving the window ~15–40 eV (plasma sheath voltage control demands narrow IEDF; see [[plasma-sheath-ied|IEDF]]).

### Thermal ALE kinetics
Ligand exchange has barrier $\\sim 0.5$–$1$ eV; EPC increases with temperature until the passivating metal fluoride desorbs or the exchange becomes non-self-limiting. Overall: $\\mathrm{EPC}=\\theta_F\\,\\delta_\\mathrm{AlF_3}$, with fluorinated layer thickness $\\delta$ limited by HF diffusion into oxide (~0.2–1 nm at 250 °C and 1 Torr HF·pyridine). Self-limiting set by a diffusion front ($\\delta\\propto\\sqrt{Dt}$ saturating when the fluoride is dense).

### Conformality and AR
Thermal ALE is as conformal as thermal ALD, so can isotropically thin nanosheets in 4–8 nm gaps. Plasma ALE in HAR features suffers the same ion/charging limitations ([[hare-arde|ARDE]]).

### Frontier
- **Area-selective ALE** and **ALE of metals** (Ru, Mo, Co; oxidation + chlorination; Cu via β-diketone) for subtractive interconnect patterning;
- **Directional thermal ALE** by combining with ion-assisted step;
- **Atomic-layer-resolved in-situ diagnostics** (ellipsometry, QCM, mass spec) and ML-driven recipe search; and **ALE for 2D materials** (layer-number control in MoS₂/ WS₂ channels).

### ALE window as an energy criterion
The ion energy window for self-limiting removal is bounded above by the sputter threshold of the unmodified surface, $E_\\text{th,u}\\sim 4\\text{–}8\\,U_s$ (about 20–50 eV for Ar⁺ on most materials), and below by the threshold for removing the modified layer ($E_\\text{th,m}$, set by the binding of the adsorbed halogen/ligand layer). Analytic threshold formulas are only rough, so the window is found experimentally. Because the sheath-voltage spread $\\Delta E\\approx5$–$20$ eV is comparable to the 15–40 eV window, IEDF narrowing is essential.`
}
});
// ---------- Implant ----------
N({id:'implant-stopping',parent:'implant',ord:1,title:'Stopping power: nuclear vs electronic (LSS)',short:'An ion slows by nuclear collisions at low energy and electronic drag at high energy; the crossover sets implant physics.',tags:'ion implantation stopping power nuclear electronic LSS Lindhard Bethe SRIM crossover energy',
levels:{
simple:`When a dopant ion is fired into silicon it loses energy in two ways. It can crash into the silicon nuclei like a billiard ball, which knocks atoms out of place, or it can drag through the sea of electrons like a bullet through water, which just heats the crystal without damaging it. Slow, heavy ions mostly crash into nuclei, so they cause lots of damage near where they stop. Fast, light ions mostly ride through the electron cloud. Which regime dominates determines how deep the ion goes and how much damage it leaves.`,
grad:`### Two loss channels
Energy loss per unit path $S=-dE/dx=N\\,[S_n(E)+S_e(E)]$ with atomic density $N$ (Si: $5\\times10^{22}$ cm⁻³).
- **Nuclear stopping $S_n$:** elastic collisions with target nuclei, which displace atoms (damage), peak at low energy. Described by screened Coulomb (Thomas–Fermi/ZBL) potentials.
- **Electronic stopping $S_e$:** inelastic excitation of target electrons, $S_e\\propto\\sqrt E$ (Lindhard, LSS; velocity-proportional) at implant energies, giving no lattice displacement.

### Crossover energy
$S_n=S_e$ at roughly: B ~ 15 keV, P ~ 150 keV, As ~ 700–800 keV in Si. Below crossover, nuclear stopping dominates: ions stop in a damage cascade; above, electronic.

### Practical consequences
- **Boron (light):** mostly electronic loss for energies >15 keV, deeper tails, less damage per ion, channelling-prone.
- **Arsenic (heavy):** nuclear dominates up to ~800 keV; dense cascades, amorphises Si above $\\sim10^{14}$ cm⁻² at room temperature.
- **Ultra-shallow junctions** need 0.2–2 keV B or 1–5 keV As, down in the nuclear regime, plus molecular/cluster ions (B₁₈H₂₂, C₁₆H₁₀, GeF₃) which deliver the same per-atom energy for far less per-molecule energy.

### Simulators
SRIM/TRIM (Monte Carlo binary-collision), Crystal-TRIM, and TCAD (Sentaurus, Silvaco) with analytic Pearson-IV profile tables; full MD for channelling.

### Why it matters
Where the dopant sits ($R_p$) and how much damage lies near the surface set junction depth, sheet resistance and leakage. See [[implant-range-straggle|range & straggle]], [[implant-channeling|channelling]] and [[implant-damage-anneal|damage and anneal]].

### Numbers worth remembering
Dividing initial energy by range gives the mean stopping power: a 50 keV boron ion (range ~0.16 µm) averages ~3 eV/Å, mostly electronic since 50 keV is above boron's ~17 keV crossover, whereas a 50 keV arsenic ion (range ~35 nm) averages ~15 eV/Å, mostly nuclear (SRIM-order estimates). Heavy ions thus dump their energy into a dense cascade near the surface; light ions travel further and spread it thinly.`,
deep:`### LSS theory
Lindhard–Scharff–Schiøtt: electronic stopping for $v<v_0Z_1^{2/3}$ (Bohr velocity $v_0=e^2/\\hbar$):
$$S_e=k_L\\sqrt{E},\\qquad k_L\\propto\\frac{Z_1^{7/6}Z_2}{(Z_1^{2/3}+Z_2^{2/3})^{3/2}M_1^{1/2}}$$
(Lindhard–Scharff; the prefactor is tabulated in reduced units). The $\\sqrt E$ dependence reflects friction of an ion moving through a degenerate electron gas: $S_e\\propto v$. At higher velocity ($v\\gtrsim Z_1^{2/3}v_0$) Bethe–Bloch: $S_e\\propto Z_1^2\\ln(2m_ev^2/I)/v^2$ ($I$ the mean excitation energy) with a Bragg peak.

Nuclear stopping in reduced units $\\varepsilon=E/E_L$, $E_L=\\dfrac{Z_1Z_2e^2}{a}\\dfrac{M_1+M_2}{M_2}$, with screening length $a=0.885a_0/(Z_1^{0.23}+Z_2^{0.23})$ (ZBL). Universal reduced stopping $s_n(\\varepsilon)$ peaks near $\\varepsilon\\approx 0.3$–$0.5$ ($s_n^\\text{max}\\approx0.42$) — then falls as Rutherford scattering becomes less probable per unit path.

### Range
Total projected range: $R=\\int_0^{E_0}\\dfrac{dE}{N(S_n+S_e)}$. For a heavy ion at low energy: $R\\propto E$ (nuclear, constant $s_n$) — the range-energy relation for As; for light ions: $R\\propto E^{3/2}$ at high energy (electronic). Projected range $R_p\\approx R/(1+M_2/3M_1)$ — a standard LSS correction for light ion in heavy target (corresponds to $R_p/R$).

### Damage production
Displaced atoms per ion (Kinchin–Pease): $N_d=0.8\\,E_D^{\\nu}/(2E_d)$ where $E_D^\\nu$ is nuclear-deposited energy and $E_d\\approx 15$ eV for Si; a 50 keV As ion deposits ~ 40 keV in nuclear collisions and creates thousands of displacements, but dynamic annealing within the cascade (vacancy–interstitial recombination) reduces net survival to ~10% at room temperature. Cascade spike overlap leads to amorphisation when displacement density exceeds ~ 10–20 at%.

### Frontier
Ab-initio-parameterised electronic stopping (TDDFT) shows deviations from LSS for channelled trajectories; low-energy (<500 eV) implant, plasma doping (PIII) and cold/hot implants challenge binary collision approximation validity (BCA fails below ~100 eV; MD required).

### Energy partitioning
The fraction of an ion's initial energy that goes into atomic motion (damage energy) rather than electrons is given by the Lindhard partition function, which for a heavy ion at low energy tends to 1 and for a light ion at high energy falls to a few percent: $\\nu(E)\\approx\\dfrac{E}{1+k_L\\,g(\\varepsilon)\\,\\varepsilon}$ in reduced units. This is why a 10 keV boron implant creates only ~100 displacements while a 100 keV arsenic implant creates thousands, a direct explanation for the very different amorphisation doses.`
}
});

N({id:'implant-range-straggle',parent:'implant',ord:2,title:'Projected range, straggle & dose',short:'Implanted profiles are close to Gaussians set by Rp and ΔRp; dose is the integral and energy sets the depth.',tags:'implant dose range straggle Rp Gaussian Pearson profile energy depth beam current mask thickness',
levels:{
simple:`Each ion stops at a slightly different depth because it undergoes a different series of collisions, so after millions of ions the dopant forms a bell curve with a peak at a typical depth, the projected range, and a width called straggle. Increase the beam energy and the peak moves deeper. Increase the number of ions per square centimetre, the dose, and the peak concentration goes up. These two knobs, energy and dose, are how fabs place the right number of dopant atoms at the right depth, with a precision of about one percent.`,
grad:`### Gaussian approximation
$$N(x)=\\frac{\\Phi}{\\sqrt{2\\pi}\\,\\Delta R_p}\\exp\\!\\left[-\\frac{(x-R_p)^2}{2\\Delta R_p^2}\\right],\\qquad N_\\text{peak}=\\frac{0.4\\,\\Phi}{\\Delta R_p}$$
with dose $\\Phi$ (ions/cm²), projected range $R_p$ and straggle $\\Delta R_p$. Real profiles are skewed (light ions backscatter, giving a tail toward surface; heavy ions the opposite), so TCAD uses the Pearson-IV distribution with skewness and kurtosis tables.

### Typical numbers in Si (amorphous target; order of magnitude)
| Ion | Energy | $R_p$ | $\\Delta R_p$ |
|---|---|---|---|
| B | 10 keV | ~35 nm | ~15 nm |
| B | 100 keV | ~0.3 µm | ~0.07 µm |
| P | 100 keV | ~0.12 µm | ~0.04 µm |
| As | 100 keV | ~60 nm | ~20 nm |
Heavier ions: shallower and tighter at the same energy.

### Dose control
Dose is measured by integrating beam current in a Faraday cup, $\\Phi=\\dfrac{1}{qA}\\int I\\,dt$, with ±1% uniformity target; space-charge neutralisation by electron flood. Dose ranges: $10^{11}$ cm⁻² (threshold adjust) to $10^{16}$ cm⁻² (source/drain, poly).

### Tool classes
- **High-current** ($10^{14}$–$10^{16}$, 0.2–80 keV): S/D, poly.
- **Medium-current** ($10^{11}$–$10^{14}$; 2–750 keV): wells, halo, extension.
- **High-energy** (up to MeV): retrograde wells, buried layers, image sensors, and power devices (SiC, IGBT).
- **Plasma doping (PLAD/PIII)** for conformal fin doping.

### Masking and tilt
Mask thickness must exceed $R_p+4\\Delta R_p$; resist works to ~ 1–2 µm at high energy. Tilt angles (7° nominal to reduce channelling; 20–45° for halos and fin sidewall doping). Shadowing by tall resist adds asymmetry.

See [[implant-stopping|stopping power]] and [[implant-channeling|channelling]].

### Practical rule
Quick estimates: for boron the range scales roughly linearly with energy at low energy, $R_p\\approx 3.5\\ \\text{nm/keV}$ below ~20 keV, and for arsenic $R_p\\approx 0.6\\text{–}0.9\\ \\text{nm/keV}$; straggle is typically 30–45% of the range.`,
deep:`### Moments of the distribution
$R_p=\\langle x\\rangle$, $\\Delta R_p^2=\\langle(x-R_p)^2\\rangle$, skewness $\\gamma=\\langle(x-R_p)^3\\rangle/\\Delta R_p^3$, kurtosis $\\beta$. LSS tabulated $R_p,\\Delta R_p,\\gamma,\\beta$; Pearson IV:
$$f(x)=K\\left[(x-a)^2+b^2\\right]^{-m}\\exp\\!\\left[-\\nu\\arctan\\!\\frac{x-a}{b}\\right]$$
with five parameters fixed by the four moments. Dual-Pearson captures the channelled tail. Lateral straggle $\\Delta R_\\perp\\approx 0.6\\text{–}1.0\\,\\Delta R_p$ sets the spread under mask edges: for a mask edge at $x=0$ the lateral profile in the shadowed region is an erfc of width $\\Delta R_\\perp$, defining overlap capacitance in extensions.

### Scaling for ultra-shallow
For B at 0.5 keV, $R_p\\approx 3$ nm: junction depth set by anneal diffusion, not by implant. Sputtering and surface oxide: at low energy, $R_p$ is comparable to native oxide thickness (1–2 nm), requiring recoil/knock-on correction; sputtering removes surface atoms and the dopant within them; at high dose, steady-state profile truncates (Gaussian→ error-function with surface recession) — "sputter-limited" dose retention for As at $10^{16}$ cm⁻².

### Statistics
Poisson noise: for local volume $V$ with $N_a=N V$ dopants the relative fluctuation $1/\\sqrt{N_a}$; for a 10 nm channel region at $10^{18}$ cm⁻³ doping, $N_a\\sim$ 1: random dopant fluctuation causes $V_T$ variability (σ ~ 20–50 mV), a reason FinFET/GAA use undoped channels.

### Frontier
- **Cryo-implant** and hot implant for SiC.
- **Plasma-doping and molecular-ion** methods (e.g. B₁₈H₂₂, AsH$_x$ clusters) for sub-keV equivalent energies with high throughput.
- **Conformal doping of nanosheet S/D** by ALD-based solid-source/ gas-phase doping where line-of-sight implant fails.

### Sheet resistance from profile
Once activated, the sheet resistance of an implanted layer follows $R_s=\\left[q\\int_0^{x_j}\\mu(N)\\,N(x)\\,dx\\right]^{-1}$ with mobility $\\mu(N)$ falling with doping. For a box-like profile with $x_j=20$ nm and $N=2\\times10^{20}$ cm⁻³ ($\\mu\\approx60$ cm²/V·s) this gives $R_s=\\dfrac{1}{1.6\\times10^{-19}\\times60\\times2\\times10^{20}\\times2\\times10^{-6}}\\approx 260$ Ω/□, which is why junctions 20 nm deep must be doped near the solid-solubility limit.

### Retained dose and masking
The fraction of the dose that lies beyond a mask thickness $t_m$ in a Gaussian profile is
$$f=\\frac12\\,\\mathrm{erfc}\\!\\left(\\frac{t_m-R_p}{\\sqrt2\\,\\Delta R_p}\\right)$$
so to leak less than $10^{-4}$ of the dose through a resist mask requires $t_m\\gtrsim R_p+3.7\\,\\Delta R_p$, which at 100 keV boron ($R_p=0.3$ µm, $\\Delta R_p=0.07$ µm) means about 0.56 µm of resist; in practice 1–2 µm is used to cover channelling tails and the sidewall slope.`
},
policy:{who:`Ion implanters: Applied Materials (Varian lineage; leader, est. ~70% of the broad market), Axcelis (high-current/ high-energy/ SiC; ~1 B$ annual revenue range; announced a merger with Veeco in late 2025, per press), Sumitomo Heavy Industries (SEN), Nissin Ion; China: Kingstone (Wanye Enterprises), CETC Electronics Equipment, and others.`,choke:`High-current and high-energy beamline technology is a three-to-four-vendor market outside China; ion source and magnet design know-how takes decades.`,china:`China's implant supply is mostly imported (AMAT, Axcelis, SEN), with domestic Kingstone and CETC making headway in mature nodes and SiC (est. low single/ low-double digit localisation).`,controls:`Ion implanters are on the Wassenaar-based list (ECCN 3B001 sub-entries by energy/dose/ temperature); the Oct 2022 BIS rule and later updates cover implant for GAA/ advanced applications (hot and cryogenic implant capability); Japan and the Netherlands control related equipment. Check current CFR for parameters.`}
});

N({id:'implant-channeling',parent:'implant',ord:3,title:'Channeling and how it is suppressed',short:'Ions steered down crystal "tubes" travel several times deeper than the Gaussian prediction.',tags:'channeling channelling implant tilt twist screen oxide pre-amorphization Lindhard critical angle tail',
levels:{
simple:`A silicon crystal is an orderly lattice with long open corridors between rows of atoms. An ion fired exactly along a corridor is gently steered by the surrounding atoms rows and can zip far deeper than usual, because it rarely hits anything head-on. This creates a long dopant tail that ruins shallow junctions. Fabs avoid it by tilting the wafer a few degrees off the corridor direction, by implanting through a thin oxide that scatters the ions in random directions, or by first scrambling the surface into amorphous silicon so no corridors remain.`,
grad:`### What channelling is
In a crystal, ions entering within a **critical angle** $\\psi_c$ of a major axis or plane are steered by correlated small-angle scatterings from the atomic strings and do not approach nuclei closely, so $S_n$ is small and they travel deep. Result: a channelled tail in the profile 2–10× deeper than the amorphous prediction, with relative weight up to tens of percent in a perfectly aligned wafer.

### Critical angle
$\\psi_c\\approx\\sqrt{\\dfrac{2Z_1Z_2e^2}{E\\,d}}$ (Lindhard), $d$ = atomic spacing along the string: for B at 15 keV along ⟨110⟩ in Si, ψ_c ≈ 4–5°, falling as $E^{-1/2}$.

### Mitigation methods
| Method | Principle |
|---|---|
| **Tilt (7°) and twist (~22°)** | avoids all low-index axes/planes |
| **Screen oxide (5–20 nm SiO₂)** | scatters beam into random directions |
| **Pre-amorphisation (PAI) with Ge⁺/Si⁺/Xe⁺, F** | destroys crystal order; leaves EOR damage |
| **Heavier species** (As, BF₂, molecular ions) | high $S_n$, rapid beam divergence |
| **Cold implant** | stabilises amorphous layer |

### Complications
- Tilt breaks symmetry on 3D fins: shadowing by neighbouring fins (pitch 25–45 nm, height 50+ nm) and very different channelling on sidewalls vs top. Sidewall (110) channel directions differ from top (100): FinFET doping must be re-engineered.
- On SOI or very thin silicon the crystal volume is small; PAI amorphises the full thickness, requiring good seeding for regrowth.
- Wafer-notch orientation (⟨110⟩) and small wafer curvature tilts.

### Measurement
SIMS profiles show tails; four-point probe/ spreading resistance and Rutherford backscattering/channelling (RBS-C) quantify damage and substitutionality.`,
deep:`### Lindhard continuum model
Rows of atoms spaced $d$ replaced by a continuum potential $U(r)=\\dfrac{Z_1Z_2e^2}{d}\\ln\\!\\left[1+\\dfrac{Ca^2}{r^2}\\right]$, $C\\approx 3$. Conservation of transverse energy $E_\\perp=E\\psi^2+U(r)$: channelled when $E\\psi^2<U(r_\\text{min})$ with $r_\\text{min}\\approx 1.2a$ (thermal vibration amplitude ~0.08 Å cuts this). The critical angle $\\psi_1=\\sqrt{2Z_1Z_2e^2/(Ed)}$; the minimum yield $\\chi_\\text{min}\\approx 18 N d\\pi\\rho^2$ ($\\rho$ = 2D thermal vibration amplitude) of RBS-C ~ 2–4% for good Si.

### Dechannelling
Channelled ions are scattered by thermal vibrations, electrons and defects out of the channel; dechannelling length $\\lambda_d$ sets the tail shape: $f_\\text{ch}(x)\\propto\\exp(-x/\\lambda_d)$ for $x>R_p$, with $\\lambda_d$ ~ 100s nm for B at 20–100 keV. Pre-existing damage (from previous implants) dechannels and reduces tails: sequence of implants matters.

### Pre-amorphisation and EOR
Ge⁺ at 20–40 keV, dose $1\\text{–}2\\times10^{14}$ cm⁻² creates a 20–50 nm amorphous layer; the amorphous/crystalline (a/c) interface is a seed for solid-phase epitaxial regrowth (SPER) at ~600 °C and forms end-of-range (EOR) interstitial loops beyond the interface, which source transient-enhanced diffusion (TED) ([[implant-damage-anneal|damage & anneal]]). Positioning the a/c interface deeper than the junction (preferably) makes EOR defects land in the depletion region only if too shallow (junction leakage!), so the PAI depth is co-optimised.

### Frontier
- 3D channelling for FinFET fins using MD to predict pattern-specific tails;
- **Plasma doping** (no ion beam directionality constraints, conformal, amorphising) with in-situ passivation;
- **Epitaxy-based, in-situ doping** (S/D) which eliminates channelling concerns for advanced S/D, retaining implant only for wells and halos.

### Tail weight estimate
The fraction channelled into an axis is roughly the solid angle of the acceptance cone divided by the beam divergence-limited one: $f_c\\approx\\pi\\psi_c^2/\\Omega_\\text{beam}$ for a well-aligned wafer, i.e. $f_c\\approx\\left(\\psi_c/\\sigma_\\theta\\right)^2/2$ for a Gaussian beam of angular spread $\\sigma_\\theta$. For a nearly parallel beam aligned with an axis ($\\sigma_\\theta\\lesssim1°$ against $\\psi_c\\approx4°$) almost every ion lies inside the acceptance cone, whereas a 7° tilt puts the beam centre outside it and leaves only a few percent channelled (from the beam tails and scattering); this is why wafer tilt and beam parallelism are specified to ±0.1–0.5° at the implant tool.

### Dechannelling profile
Channelled ions are progressively dechannelled, so beyond the amorphous-like Gaussian the tail decays as
$$N_\\text{tail}(x)\\approx N_0\\,f_c\\,\\frac{1}{\\lambda_d}\\,e^{-x/\\lambda_d}$$
with dechannelling length $\\lambda_d$ of a few hundred nm for 20–100 keV boron, which sets the depth at which a channelling tail crosses the background doping and hence the junction depth error.`
}
});

N({id:'implant-damage-anneal',parent:'implant',ord:4,title:'Implant damage, amorphization & dopant activation',short:'Implantation wrecks the crystal; annealing must repair it and activate dopants without letting them diffuse.',tags:'implant damage amorphization SPER end of range TED transient enhanced diffusion activation clustering solid solubility boron',
levels:{
simple:`Firing dopant ions into silicon is violent: each ion knocks thousands of silicon atoms out of place, and heavy doses turn the surface into disordered glass-like silicon. The dopants also end up wedged in the wrong places where they don't yet donate or accept electrons. A heat treatment, an anneal, shakes the atoms back into the crystal lattice and lets dopants take their proper sites. The trouble is that heating also lets dopants wander, so modern anneals are extremely short (milliseconds or less), to repair the lattice while letting the dopants hardly move.`,
grad:`### What implant does
- Displaced Si atoms: vacancies (V) and self-interstitials (I) — "+1" excess interstitials after recombination.
- Amorphous layer when damage density exceeds ~10–20 at% (heavy ions at $>10^{14}$ cm⁻²; B only at >$10^{15}$–$10^{16}$ unless cold).
- Dopants largely interstitial/ unactivated.

### Anneal repair
1. **Solid-phase epitaxial regrowth (SPER):** amorphous layer regrows from the crystal interface at 500–600 °C at ~1–10 nm/s, incorporating dopants substitutionally above their solid solubility (metastable activation).
2. **Damage beyond a/c interface (end-of-range, EOR):** interstitials aggregate into {311} rod-like defects and dislocation loops; dissolution at 700–900 °C releases interstitials.
3. **Transient enhanced diffusion (TED):** the interstitial supersaturation (up to $10^3$–$10^5$×) enhances B and P diffusion by orders of magnitude for seconds to minutes — a key reason the junction at 1000 °C anneal is deeper than $\\sqrt{Dt}$ predicts.

### Activation and clustering
Solid solubility at 1000 °C: B ~ $3\\times10^{20}$, P ~ $1\\times10^{21}$, As ~ $2\\times10^{21}$ cm⁻³. Implanted concentrations exceeding this form electrically inactive clusters (B-I clusters, As₄V). Metastable super-saturated activation retained by ultra-fast annealing ([[anneal-rtp-laser|ms/laser anneal]]).

### Engineering responses
- **Spike RTA** (~1050 °C, 0 s soak, 100–250 °C/s ramp).
- **Ms flash/laser** (1200–1350 °C, 0.1–3 ms).
- **Co-implants** (C, F, N) to trap interstitials and suppress TED; **Carbon co-implant** reduces B diffusion by 50–80%.
- **Cold/ cryogenic implants** reduce damage accumulation: amorphisation at lower dose, smoother a/c interface and fewer EOR defects.
- **Hot implant** (500–600 °C) for SiC ($>$ 1000 °C anneal at 1600–1800 °C required).
- **Deposition replacing implant:** in-situ-doped epi.

### Metrology
Sheet resistance ($R_s$), SIMS, Hall (activation), TEM (EOR loops), and thermal-wave/ photoreflectance (Therma-Probe) as inline damage monitor.`,
deep:`### Point-defect-mediated diffusion
Dopant diffusivity splits into interstitial- and vacancy-mediated parts via the fractional interstitialcy $f_I$: $D=D^*\\left[f_I\\dfrac{C_I}{C_I^*}+(1-f_I)\\dfrac{C_V}{C_V^*}\\right]$ with equilibrium concentrations $C^*$. B: $f_I\\approx 0.8\\text{–}1$; P: ~0.9 (with V contribution); As: ~0.4; Sb: ~0.1 (vacancy mediated). Supersaturation $S_I=C_I/C_I^*$; with {311} dissolution kinetics: $S_I(t)=S_0\\exp(-t/\\tau_{311})$ and
$$\\text{TED displacement}\\ \\Delta x^2\\approx 2D^*f_I\\int S_I\\,dt=2D^*f_IS_0\\tau_{311}$$
where $\\tau_{311}$ is a thermally activated lifetime ($E\\approx 3.5$ eV: ~ 1 s at 900 °C, ~ 100 s at 750 °C) — so short, hot anneals outrun TED (the interstitials are still present but dopants have no time to move). Surface acts as a sink at a distance $x$: shallow implants lose interstitials to the surface (the "surface proximity" effect), strongly reducing TED for ultra-shallow junctions.

### Metastable activation
Activation fraction vs temperature: at high T the dopant solubility rises; fast quench "freezes" high activation (e.g. B active $\\sim 2\\text{--}5\\times10^{20}$ with ms anneal vs $\\le 1\\times10^{20}$ at equilibrium solubility at 800 °C). Clusters form on any subsequent thermal budget (e.g. ~ 800–900 °C dielectric depositions, or reliability bakes), hence "thermal-budget-aware" design in which junction activation anneals are late in the flow ([[anneal-rtp-laser|anneal]]).

### Amorphisation threshold
Critical damage energy density for a/c transition in Si $\\approx 1$–$2\\times10^{21}$ keV/cm³ at 300 K, rising at 77 K (dynamic annealing suppressed at low T → smaller dose needed). Hence cryo-implant amorphises at ~3–10× lower dose, making a sharper a/c interface and less EOR.

### Frontier
- **Millisecond/ laser melt** (melt depth control to <5 nm) for contact formation: dopant segregation at silicide interface with $\\rho_c<10^{-9}$ Ω·cm².
- **Co-implant optimisation with atomistic KMC (Sentaurus Process KMC)**; ML-surrogates for TCAD.
- For SiC and GaN: high-temperature activation anneals (SiC at ~1700 °C with C-cap), Mg activation in GaN (ultra-high-pressure anneal), and Ga₂O₃ implants.

### Sheet-resistance activation kinetics
Isothermal activation follows first-order cluster dissolution, so the inactive fraction evolves as
$$f_\\text{inactive}(t)=f_0\\,e^{-t/\\tau_a},\\quad \\tau_a=\\tau_0\\,e^{E_a/k_BT}$$
with $E_a\\approx3$–$4$ eV for boron-interstitial clusters; this Arrhenius dependence, steeper than that of diffusion for some clusters, is what makes very high temperatures for very short times favourable for activation without diffusion.`
}
});

// ---------- Thermal ----------
N({id:'anneal-rtp-laser',parent:'thermal',ord:1,title:'RTP, spike, flash & laser anneal',short:'From minutes in a furnace to nanoseconds with a laser: shorter anneals get activation without diffusion.',tags:'RTP RTA spike anneal flash lamp laser spike anneal millisecond anneal nanosecond melt Applied Radiance Screen Mattson Veeco',
levels:{
simple:`After implantation the wafer must be heated to repair the crystal and make the dopants work, but heat also lets the dopants drift. The trick is to heat it hot but very briefly. Early fabs used furnaces for an hour; then lamp-heated "rapid thermal" tools for a few seconds; now flash lamps or lasers heat just the top surface of the wafer for a millisecond or less, while the bulk stays cool and quenches the surface like a hot coin dropped on ice. Higher peak temperature for less time gives better electrical activation with less spreading.`,
grad:`### Hierarchy
| Method | Time at peak | Peak T | Ramp rate | Notes |
|---|---|---|---|---|
| Furnace | min–h | 800–1100 °C | ~10 °C/min | batch, long thermal budget |
| Soak RTP | 10–60 s | 900–1100 °C | 50–250 °C/s | lamp-heated, whole wafer |
| Spike RTA | ~1 s | 1000–1100 °C | 100–400 °C/s | tungsten-halogen lamps |
| Flash lamp (FLA) | 0.1–20 ms | 1100–1350 °C (surface) | $10^5$–$10^6$ °C/s | Xe arc or water-wall arc lamps |
| Laser spike (LSA/DSA) | 0.1–3 ms | 1100–1400 °C | $10^5$–$10^6$ °C/s | scanned CO₂ or diode line beam |
| Nanosecond melt (MLA) | ~100 ns | > melting (1414 °C) | $10^{9}$–$10^{10}$ °C/s | surface melts and regrows |

### Why short wins
Heat diffusion length in Si, $\\ell=\\sqrt{\\alpha t}$ ($\\alpha=0.8$ cm²/s): 1 ms → ~280 µm so the top surface is heated while the 775 µm-thick wafer bulk remains cooler and quenches the surface. Dopant diffusion length at 1300 °C for 1 ms is $<1$ nm, but activation of metastable (>solid-solubility) concentrations is achieved.

### Issues
- **Pattern effects:** different emissivity/ absorption of dielectrics vs metals gives temperature non-uniformity within a die (up to 50–100 °C), mitigated by long wavelength (CO₂, 10.6 µm) lasers or pre-heat, absorbers.
- **Thermal stress and slip/ wafer breakage** with steep gradients; pre-heat to 500–800 °C.
- **Back-end limits:** after metal deposition anneal budgets <400–450 °C unless laser energy is localised at the front (laser anneal for contacts after silicide).
- **Temperature measurement:** pyrometry with emissivity compensation; ripple pyrometry.

### Vendors
Applied Materials (Vantage Radiance Plus, Astra DSA, RTP), SCREEN (flash lamp anneal), Veeco (laser spike anneal, from Ultratech), Mattson (owned by Beijing E-Town since 2016; Vulcan flash, Helios), Naura (RTP), Kokusai (batch/ RTP).

### Roles in GAA/ FinFET
- Activation of S/D (B, P) after epi without diffusing into channel;
- Contact formation: laser melt of Ti-silicide for ρc;
- Inner-spacer and high-k PDA;
- MOL/ BEOL: low-temperature laser anneal for monolithic 3D.`,
deep:`### Heat equation for surface heating
For a surface absorbed flux $F(t)$ (W/cm²) with penetration depth $\\delta_\\text{abs}\\ll\\sqrt{\\alpha t}$, surface temperature rise:
$$\\Delta T(0,t)=\\frac{2F}{k}\\sqrt{\\frac{\\alpha t}{\\pi}}\\qquad(\\text{constant flux})$$
with thermal conductivity $k$ (Si ~ 0.3 W/cm·K at 1000 °C, falling with $T$) and $\\alpha=k/(\\rho c_p)$. For 1 ms, $\\Delta T=1000$ K requires $F\\approx \\dfrac{k\\,\\Delta T\\sqrt\\pi}{2\\sqrt{\\alpha t}}=\\dfrac{0.3\\times1000\\times1.77}{2\\times 0.028}\\approx 9.5\\ \\text{kW/cm}^2$ (about 9.5 J/cm² per ms). Cooling rate after the pulse $\\sim\\Delta T/t_\\text{pulse}\\sim10^6$ K/s. Absorption: Si absorption depth for 800–1064 nm light is ~10–1000 µm at room temperature, so flash lamps (broadband, 0.3–1 µm) are absorbed within ~10 µm (rising with temperature), and CO₂ (10.6 µm) laser absorption depends on free carriers (needs pre-heating to ≥ 400 °C for efficient coupling).

### Dopant kinetics
Diffusion length with Arrhenius $D(T)$ integrated over the thermal pulse $\\int D(T(t))dt$ dominated by the near-peak plateau: for $D=D_0e^{-E_a/kT}$ and pulse shape $\\sim$ Gaussian of width $\\tau$, effective time $t_\\text{eff}\\approx\\tau\\,\\sqrt{\\pi}\\,kT^2/(E_a\\Delta T_\\text{rel})$ — shorter than $\\tau$ by factor $kT/E_a\\approx 0.04$–$0.05$ at 1300 °C for $E_a=3.5$ eV. This "activation-energy compression" is the physical reason ms anneals reach lower $x_j$ at the same sheet resistance than spike RTA (the $R_s$–$x_j$ trade-off).

### Melt regime
Nanosecond laser melt: melt front depth $d_m$ from energy $\\epsilon=\\rho[c_pT_m+L_f]d_m/(1-R)$; recrystallisation speed $v\\sim$ m/s, with dopant segregation coefficient $k_p<1$ (B $\\approx0.8$, As $\\approx0.3$, P $\\approx0.35$) trapping beyond solubility by solute trapping at $v>v_D\\sim$ 1–5 m/s: yields active concentrations to $\\sim10^{21}$–$2\\times10^{21}$ B in Si. Concerns: roughness, segregation, pattern-dependent melt depth in fins/ 3D, and strain relaxation in SiGe.

### Frontier
- **Pulsed laser with in-line reflectometry feedback** to adjust melt depth;
- **Selective laser anneal for BEOL-compatible S/D contact in CFET and backside contacts** ([[bspdn|BSPDN]]);
- **Photonic / LED-based RTP** replacing halogen lamps.

### Optical absorption and pattern effects
Absorbed fraction $A=1-R_s$ depends on the film stack through thin-film interference; for a dielectric of thickness $d$ and index $n$ at wavelength $\\lambda$, reflectance oscillates with period $\\Delta d=\\lambda/(2n)$, so a 5% thickness variation can change absorbed power by several percent and the peak temperature by tens of kelvin. Laser anneal therefore uses long wavelength or polarisation at the Brewster angle to suppress such interference:
$$R_p=\\left|\\frac{n_2\\cos\\theta_i-n_1\\cos\\theta_t}{n_2\\cos\\theta_i+n_1\\cos\\theta_t}\\right|^2\\to0\\ \\text{at}\\ \\tan\\theta_B=\\frac{n_2}{n_1}$$`
},
policy:{who:`Millisecond/ laser anneal: Applied Materials, SCREEN, Veeco (LSA), Mattson (E-Town, China-owned), Naura (RTP, flash in development), Kokusai.`,choke:`Millisecond anneal capability with pattern-effect compensation is a niche; few vendors; pre-heat and optics engineering.`,china:`Naura offers RTP/ anneal tools; Mattson (E-Town-owned) is a Chinese-owned supplier of flash anneal; domestic share in anneal reportedly high at mature nodes (est.).`,controls:`Certain anneal equipment appears on 3B001 lists; thresholds are rule-specific; Mattson's China-ownership complicated US-origin sales.`}
});

N({id:'diffusion-fick',parent:'thermal',ord:2,title:'Dopant diffusion: Fick\'s laws and the √(Dt) scale',short:'Junction movement is governed by D(T)·t; D rises exponentially with temperature, so thermal budget is everything.',tags:'diffusion Fick law erfc Gaussian Arrhenius diffusivity sqrt Dt thermal budget boron phosphorus arsenic junction depth',
levels:{
simple:`Dopant atoms in hot silicon slowly wander from regions of high concentration to low, like a drop of ink spreading in water. The spread distance grows only with the square root of time, but diffusion speeds up enormously with temperature, by about a factor of ten for every 50 degrees at the temperatures used in chipmaking. So one second at 1000 °C moves boron by only a couple of nanometres, but an hour of the same heat moves it ~70 times further. Chipmakers add up every heating step in the whole process, the thermal budget, to make sure shallow junctions stay shallow.`,
grad:`### Fick's laws
$$J=-D\\frac{\\partial C}{\\partial x},\\qquad \\frac{\\partial C}{\\partial t}=\\frac{\\partial}{\\partial x}\\left(D\\frac{\\partial C}{\\partial x}\\right)$$
with $D=D_0\\exp(-E_a/k_BT)$.

### Standard solutions
- **Constant surface concentration** (predeposition): $C(x,t)=C_s\\,\\mathrm{erfc}\\!\\left(\\dfrac{x}{2\\sqrt{Dt}}\\right)$.
- **Limited source (drive-in) from a thin implant**: Gaussian, $C=\\dfrac{Q}{\\sqrt{\\pi Dt}}\\exp\\!\\left(-\\dfrac{x^2}{4Dt}\\right)$.
Junction depth scales with $\\sqrt{Dt}$ (diffusion length).

### Typical diffusivities in Si (intrinsic)
| Dopant | $D_0$ (cm²/s) | $E_a$ (eV) | $D$ at 1000 °C (cm²/s) |
|---|---|---|---|
| B | 0.76 | 3.46 | ~1.5×10⁻¹⁴ |
| P | 3.85 | 3.66 | ~1.8×10⁻¹⁴ |
| As | 24 | 4.08 | ~3×10⁻¹⁵ |
E.g. B at 1000 °C: $\\sqrt{Dt}\\approx 1.2$ nm for 1 s, ~ 70 nm for 1 h.

### Real-world complications
- **Concentration-dependent diffusion** (at $C>n_i$ at temperature): $D$ rises with electron/hole concentration via charged defects; profiles become box-like (P kink-and-tail).
- **Point-defect coupling:** B, P diffuse via interstitials; As via vacancies; implant damage causes TED ([[implant-damage-anneal|damage & anneal]]).
- **Oxidation-enhanced/ retarded diffusion (OED/ORD):** oxidising ambient injects interstitials, speeding B and P and slowing Sb.
- **Segregation at interfaces:** B segregates into oxide, As piles up at Si/SiO₂ (snowplow).
- **Electric-field effects:** built-in field from steep gradient speeds tails (factor up to 2).
- **Grain boundaries** in poly: diffusion 100–1000× faster.

### Modern relevance
Thermal budgets per node: from 1000 °C × 10 s spike at 65 nm to ms anneals at 7 nm; FinFET/GAA junction abruptness of 1–2 nm/decade needs diffusion lengths <1 nm.

### Worked example
A 1 keV boron implant ($R_p\\approx 4$ nm) annealed with a 1050 °C spike of effective duration 1.5 s (including ramps) gives $D\\approx 5\\times10^{-14}$ cm²/s, so $\\sqrt{Dt}\\approx 2.7$ nm and the profile broadens to $\\sim 2\\sqrt{Dt}\\approx5$ nm width beyond the implant straggle. With TED the effective broadening is several times larger, which is why spike anneals made 10–15 nm junctions rather than 5 nm ones.`,
deep:`### Diffusion with point defects
Pair diffusion: $\\text{A}+\\text{I}\\rightleftharpoons\\text{AI}$ mobile pairs. Effective diffusivity
$$D_\\text{eff}=D^*\\left[f_I\\frac{C_I}{C_I^*}+f_V\\frac{C_V}{C_V^*}\\right]\\ ,\\quad f_I+f_V=1$$
with the Fermi-level-dependent factor $D^*=D^0+D^-\\dfrac{n}{n_i}+D^{=}\\left(\\dfrac{n}{n_i}\\right)^2+D^+\\dfrac{p}{n_i}$. Coupled PDEs for $C_I,C_V$ with bulk recombination ($k_R(C_IC_V-C_I^*C_V^*)$) and surface recombination (velocity $k_s\\sim10^{-2}$–$10^{2}$ cm/s) form the standard process-simulator system (Sentaurus, Athena). Extended models add cluster formation, dopant–defect pairs, and stress-dependent diffusion ($D\\propto\\exp(-\\sigma\\Delta V/k_BT)$, activation volume $\\Delta V$; strain of 1 GPa can change $D$ by ×2–10 for B in SiGe).

### Thermal budget metric
For arbitrary $T(t)$: $\\mathcal{D}=\\int_0^{t_f}D(T(t'))\\,dt'$; then $\\sqrt{\\mathcal D}$ replaces $\\sqrt{Dt}$ for Gaussian-like broadening. Since $D$ is exponentially sensitive, an 'equivalent time at reference T' defined by $t_\\text{eq}=\\int e^{-(E_a/k_B)(1/T-1/T_\\text{ref})}dt$ lets different steps be compared. At $E_a=3.5$ eV near 1273 K, a 10 K change in peak temp changes $D$ by ~20%: ±3 °C wafer-level temperature accuracy during spike anneal needed to hold junction depth within ~6%.

### Si self-diffusion and SiGe
Intrinsic Si self-diffusion $E_a\\approx 4.7$ eV; in SiGe, Ge diffusion is faster (4.0 eV at 100% Ge ~3.1 eV), making Si/SiGe superlattice interdiffusion at ≥ 800–900 °C a limit on GAA thermal budget: interface abruptness degrades by ~1 nm for 1 s at ~950 °C, relevant to the channel-release flow.

### Frontier
- **Atomistic KMC and DFT-derived parameter sets** for B/P/As/ Sb/Ga/In/ C/ F co-effects in Si, SiGe, Ge, and SiC.
- **Solid-source doping** from ALD dopant layers (BSG/PSG, B$_2$O$_3$) as conformal approach for fins/ nanosheets — diffusion from thin source, drive-in with ms anneal.
- **Dopant-free ('undoped channel') device concepts** to avoid random dopant fluctuation.

### Gaussian drive-in check
For a thin source of dose $Q$, the peak concentration after drive-in falls as $C_\\text{peak}=\\dfrac{Q}{\\sqrt{\\pi Dt}}$, and the junction depth where $C=C_B$ (background) is
$$x_j=2\\sqrt{Dt\\,\\ln\\!\\left[\\frac{Q}{C_B\\sqrt{\\pi Dt}}\\right]}$$
For $Q=10^{14}$ cm⁻², $C_B=10^{18}$ cm⁻³ and $\\sqrt{Dt}=20$ nm, $x_j=2\\times20\\times\\sqrt{\\ln(10^{14}/(10^{18}\\times3.5\\times10^{-6}))}\\approx40\\sqrt{\\ln(2.8\\times10^{1})}\\approx 73$ nm: junction depth depends only logarithmically on dose but as the square root of thermal budget.`
}
});

N({id:'oxidation-dealgrove',parent:'thermal',ord:3,title:'Thermal oxidation and the Deal–Grove model',short:'x² + A x = B(t + τ): linear growth when reaction-limited, parabolic when diffusion-limited.',tags:'Deal Grove oxidation dry wet thermal oxide silicon dioxide linear parabolic rate constant ISSG interface consumption',
levels:{
simple:`Heat a silicon wafer in oxygen or steam and it grows a skin of silicon dioxide, the same stuff as glass, by consuming the silicon at the surface. At first the oxide grows quickly, since oxygen only has to cross a thin layer. As the oxide thickens, oxygen has to diffuse through more and more glass to reach fresh silicon, so growth slows down. The Deal–Grove model captures this: thickness grows linearly with time at first and then like the square root of time. This is how the best gate oxides and isolation layers have been made for 60 years.`,
grad:`### The model
Oxidant (O₂ or H₂O) must (1) transfer from gas to the oxide surface, (2) diffuse through the oxide, (3) react at the Si/SiO₂ interface. In steady state the fluxes balance, giving
$$x_o^2+A\\,x_o=B\\,(t+\\tau)$$
where $B=2D_\\text{eff}C^*/N_1$ (parabolic rate constant; diffusion-limited), $B/A=k_sC^*/N_1$ (linear rate constant; reaction-limited), $C^*$ the solubility-equilibrium oxidant concentration, $N_1$ the number of oxidant molecules per unit volume of oxide (2.2×10²² cm⁻³ for O₂), and $\\tau$ accounts for the initial oxide.

### Limits
- **Thin oxide:** $x_o\\approx (B/A)(t+\\tau)$ (linear).
- **Thick oxide:** $x_o\\approx\\sqrt{B t}$ (parabolic).

### Constants for ⟨100⟩ Si at 1000 °C (Plummer/Deal)
| Ambient | $A$ (µm) | $B$ (µm²/h) | $B/A$ (µm/h) |
|---|---|---|---|
| Dry O₂ | 0.165 | 0.0117 | 0.071 |
| Wet (H₂O) | 0.226 | 0.287 | 1.27 |
Activation energies: $B$: ~1.2 eV (O₂), ~0.7–0.8 eV (H₂O); $B/A$: ~2.0 eV (both, Si–O bond breaking). ⟨111⟩ Si oxidises ~1.7× faster in the linear regime (higher bond density).

### Physics worth knowing
- Oxide consumes 0.44 of its thickness of silicon (a 100 nm oxide uses 44 nm of Si), and grows 2.27× the volume.
- Initial fast regime (< 25 nm dry): model underpredicts; extra mechanisms (Massoud, space-charge, stress).
- **Doping** (heavy B/P increases linear rate), **Cl-containing** ambients (HCl, TCA) improve oxide quality, **pressure** scales rates (HIPOX).
- **Stress and curvature:** in fins and at corners, compressive stress retards oxidation (Kao model), producing corner rounding — useful in STI liner, harmful in nanosheet.

### Modern uses
- **Gate oxide** historically; now the ~0.5–0.8 nm interfacial layer under high-k ([[hkmg|HKMG]]), grown by chemical oxide (SC1/ozone) or **ISSG** (in-situ steam generation, low-pressure H₂/O₂ radical oxidation; Applied Radiance).
- **STI liner**, pad oxide, sacrificial oxide for damage removal, and **LOCOS** (legacy).
- **Spacer/ sidewall oxidation** and fin-trimming "oxidise-and-strip" for CD control.
- **Thick oxides:** power ICs, MEMS, field oxides.`,
deep:`### Derivation
Fluxes: gas-phase $F_1=h(C^*-C_o)$ with $C^*=HP_g$ (Henry's law); diffusion in oxide $F_2=D(C_o-C_i)/x_o$; interface reaction $F_3=k_sC_i$. Steady state $F_1=F_2=F_3=F$. Growth rate $N_1\\,dx_o/dt=F$. Eliminating $C_o,C_i$:
$$F=\\frac{k_sC^*}{1+k_s/h+k_sx_o/D}$$
$$\\frac{dx_o}{dt}=\\frac{B}{A+2x_o},\\quad A=2D\\left(\\frac1{k_s}+\\frac1h\\right),\\quad B=\\frac{2DC^*}{N_1}$$
Integrating with $x_o(0)=x_i$: $x_o^2+Ax_o=B(t+\\tau)$, $\\tau=(x_i^2+Ax_i)/B$. Because $h\\gg k_s$ typically, $A\\approx 2D/k_s$.

### Anomalies and extensions
- **Thin-oxide regime:** Massoud's empirical: $dx/dt=\\dfrac{B}{A+2x}+C\\,e^{-x/L}$ with $L\\approx 7$–$10$ nm in dry O₂, capturing the rapid initial growth (stress-assisted, space-charge-enhanced oxidant transport, or interfacial reaction not first-order). A fully mechanistic account remains partially disputed: ab initio MD show molecular O₂ diffusion with interface reaction forming a suboxide.
- **Mixed-species oxidation:** in wet oxidation both H₂O and OH; $D(\\text{H}_2\\text{O})$ in SiO₂ ~ 10²–10³× lower than O₂ but solubility ~600× higher, giving net larger $B$ (as table).
- **Stress-retarded oxidation in 3D:** viscous flow of oxide above ~ 950 °C relaxes stress; below this, oxide is elastic and stress retards reaction ($k_s\\propto\\exp(-\\sigma V^*/k_BT)$).
- **Orientation/ doping/ plasma-assisted:** plasma/ radical oxidation reduces temperature to <500 °C with less orientation dependence (useful for sidewall oxide on fin).

### Reliability quality metrics
Interface trap density $D_{it}\\approx 10^{10}$ cm⁻² eV⁻¹ after forming-gas anneal; breakdown field 10–12 MV/cm; time-dependent dielectric breakdown (TDDB) Weibull slope. Oxidation-induced stacking faults (OISF) in the substrate from interstitial supersaturation.

### Frontier
- Ultra-thin controlled oxidation for nanosheet interfaces (sub-nm IL) via radical oxidation + scavenging;
- Oxidation of SiGe (Ge pile-up), "Ge condensation" for Ge-rich channels;
- Wafer-scale oxidation of 2D materials / ALD replacement for dielectrics.

### Time to a target thickness
Inverting the Deal–Grove equation gives
$$t=\\frac{x_o^2+Ax_o}{B}-\\tau$$
For dry oxidation at 1000 °C ($A=0.165$ µm, $B=0.0117$ µm²/h, $\\tau=0.37$ h) a 50 nm gate-oxide-scale film takes $t=\\dfrac{0.0025+0.00825}{0.0117}-0.37\\approx0.55$ h, whereas a 500 nm field oxide in wet O₂ ($A=0.226$, $B=0.287$) takes $\\dfrac{0.25+0.113}{0.287}\\approx1.3$ h. The ~25× larger parabolic constant of wet oxidation is why wet oxidation is used for thick oxides and dry for thin, high-quality ones.`
}
});

// ---------- CMP ----------
N({id:'cmp-preston',parent:'cmp',ord:1,title:'Preston equation & CMP removal physics',short:'Removal rate ≈ Kp·P·v: pressure and relative velocity set the rate; chemistry and pad contact set Kp.',tags:'CMP Preston equation removal rate pressure velocity pad slurry conditioner Stribeck lubrication Hwatsing Applied Reflexion Ebara',
levels:{
simple:`Chemical mechanical planarisation is like polishing a lens, but at atomic precision. The wafer is pressed face-down on a spinning pad while slurry, a liquid with tiny abrasive particles and chemicals, flows between them. The harder you press and the faster the relative motion, the faster material comes off, which is Preston's rule. The chemicals soften the surface and the particles gently wipe it away. The goal is a surface flat to within a few nanometres across a 300 mm wafer, so the next layer can be patterned in focus.`,
grad:`### Preston's equation
$$\\mathrm{RR}=K_p\\,P\\,v$$
with removal rate RR, down-force pressure $P$ (1–5 psi, 7–35 kPa), relative pad–wafer velocity $v$ (~0.5–2 m/s), and Preston coefficient $K_p\\sim 10^{-13}$ Pa⁻¹ (material/slurry/pad dependent). Example: $K_p=10^{-13}$, $P=20$ kPa, $v=1$ m/s: RR = 2 nm/s ≈ 120 nm/min.

### Tool elements
- **Carrier head** with multi-zone membrane (7+ pressure zones) and retaining ring (edge profile control).
- **Platen and pad:** polyurethane pads (e.g. IC1010) with grooves/ porosity; hard vs soft stacked pads; pad conditioning by diamond disc to keep asperities.
- **Slurry:** abrasive (colloidal silica, ceria, alumina) + chemistry: oxidiser (H₂O₂, Fe(NO₃)₃, KIO₃), complexing agents, inhibitors (BTA for Cu), pH buffers; flow 100–300 mL/min.
- **Endpoint:** motor-current, optical, eddy-current.
- **Post-CMP clean:** brush scrubbers, megasonic, to remove slurry residue.

### Process types
| CMP | Slurry chemistry | Notes |
|---|---|---|
| STI/ILD oxide | silica or ceria; ceria for high SiO₂:SiN selectivity (>50:1) | stop on nitride |
| W plug | Fe³⁺/H₂O₂ oxidiser + alumina/silica | stop on oxide |
| Cu (bulk, barrier, buff) | H₂O₂ + glycine + BTA + silica | three steps; dishing control |
| Co, Ru, Mo | tailored chemistries | EM-compatible liners |
| Poly/ RMG gate CMP | selective to nitride/oxide | gate-last critical height control |
| Hybrid-bonding Cu/SiO₂ | extreme dishing (<2–5 nm) | [[hybrid|hybrid bonding]] |

### Physical regimes
Contact mode varies: hydrodynamic (full slurry film) → mixed → boundary lubrication (Stribeck curve). Most fab CMP is in the mixed regime; Preston linearity breaks at very high $Pv$ (hydroplaning) and very low (threshold).

### Why it matters
CMP enables damascene, STI, RMG, 3D NAND staircase, and bonding. Applied (Reflexion) leads; Ebara second; Hwatsing leads in China; Kctech (Korea), Tokyo Seimitsu.`,
deep:`### Mechanics-chemistry coupling
Cook's picture: abrasive particles indent the chemically softened surface layer (e.g. hydrated SiO₂ layer, Cu oxide/complex). Material removal per particle per pass volume $\\propto$ contact area × sliding distance. Number of active particles $N_a\\propto P/ H$ (load shared, $H$ hardness of pad asperities) with an indentation depth $\\delta$ set mainly by particle size. Removal rate $\\propto N_a\\,\\delta\\,v$, which gives Preston's linear $P v$ dependence because $N_a\\propto P$. Chemistry sets $K_p$ through hardness of the reacted layer $H_\\text{layer}$ and its formation rate: $\\mathrm{RR}\\approx\\min[\\text{mech. removal},\\ \\text{chem. dissolution rate}]$. For Cu with BTA inhibition: static etch rate ~1–5 nm/min vs polish 300–600 nm/min — large selectivity of recessed lines (passivated) vs protruding high spots (abraded).

### Pad contact and conditioning
Greenwood–Williamson asperity contact: real contact area $A_r\\propto P$; asperity density $\\eta$, radius $\\beta$, height std $\\sigma_s$. Pad glazing reduces $\\eta$; diamond conditioning regenerates (pad cut rate 1–5 µm/h); pad lifetime ~ 500–1000 wafer-hours determine cost. Slurry film thickness from Reynolds equation, $h\\sim\\sqrt{\\eta_\\text{vis}vL/P}$ ($\\eta_\\text{vis}$ viscosity), transitions to boundary when $h\\approx$ roughness.

### Within-wafer non-uniformity
Edge effect from pad rebound at retaining ring edge; multi-zone head with pressure profile $P(r)$ and ring pressure tuning; slurry starvation at edge due to pad rotation; typical WIWNU <3% (1σ) for 300 mm; thickness removal accuracy of ±1–2 nm with endpoint on thin films.

### Pattern-dependent planarisation
Planarisation length $L_p$ (distance over which step height decays): $L_p\\approx$ 3–10 mm for soft pads, <1 mm for hard pads; pad stack stiffness and conformability determine global planarity vs local uniformity. Pattern-density effective-pressure models (Stine, Ouma; Boning): local pressure $P_\\text{loc}=P/\\rho_\\text{pattern}$ for up area.

### Frontier
- **Ceria/ self-stopping slurries** and "reverse-selectivity" chemistries for 3D NAND/ DRAM stacking;
- **Machine-learning feed-forward** of incoming film thickness, plus in-situ eddy-current/ optical zone control;
- **Reduced consumables** (slurry recycling, PFAS-free surfactants);
- CMP for hybrid-bonding at 1–2 µm pitch with Å-level dishing and Ångström roughness (<0.5 nm Ra).

### Non-Prestonian behaviour
At very low velocity or pressure the removal rate has a threshold, and at high $Pv$ it saturates because a lubricating slurry film carries the load. A common empirical correction is $\\text{RR}=K_p\\,(P-P_0)\\,v^{n}$ with $n<1$ and a threshold pressure $P_0$ of ~1–2 kPa, so tuning a polish by pressure alone gives diminishing returns and must be coordinated with platen speed.

### Rate versus load and speed in one line
Normalised to blanket conditions, within-wafer rate non-uniformity from a pressure profile $P(r)$ and rotational speeds is
$$\\mathrm{RR}(r)=K_p\\,P(r)\\,\\bigl|\\mathbf v_\\text{rel}(r)\\bigr|$$
where the relative velocity at radius $r$ on the wafer includes both platen and carrier rotation; setting carrier and platen speeds nearly equal makes $|\\mathbf v_\\text{rel}|$ uniform across the wafer, the standard way to avoid a systematic radial rate gradient.`
},
policy:{who:`CMP tools: Applied Materials (Reflexion/ Mirra; largest, est. >60% share), Ebara, with Hwatsing Technology (China) growing; Kctech, Tokyo Seimitsu (ACCRETECH). Consumables: DuPont (pads: IC1010 successors), CMC Materials/Entegris, Fujimi, Resonac, Fujifilm; pads also from SKC, Hubei Dinglong (China).`,choke:`Advanced pads and slurries (qualified per node) are concentrated in the US/ Japan; ceria slurries depend on rare-earth (cerium) supply largely processed in China.`,china:`Hwatsing is China's CMP leader with growing domestic share (reported >30% of Chinese CMP orders; est.), Anji supplies Cu/ W slurries, Dinglong supplies pads (est. significant domestic share at mature nodes).`,controls:`CMP tools are largely not individually controlled in US rules, though some are caught by broader semiconductor-equipment entries; check current CFR text. China's 2025 rare-earth licensing measures (April and October, the latter partly suspended under the Nov 2025 truce) are relevant to ceria slurry supply; status may have changed.`}
});

N({id:'cmp-dishing-erosion',parent:'cmp',ord:2,title:'Dishing, erosion & pattern-dependent CMP',short:'Soft metal in wide lines dishes; dense arrays erode: pattern density controls final topography.',tags:'dishing erosion CMP pattern density dummy fill copper recess step height planarization length Stine Boning',
levels:{
simple:`CMP removes different materials at different speeds, and the pad is slightly springy. When polishing copper wires set in glass, the pad dips into wide copper lines like a spoon into soft butter and takes out too much, leaving a shallow dish. In regions packed with narrow wires the glass wears away along with the copper, which is called erosion. Both change the wire's thickness and resistance, and make the next layer harder to align. Designers add "dummy" metal squares to even out the density, and process engineers tune pads and slurries to keep dishing to a few nanometres.`,
grad:`### Definitions
- **Dishing:** recess of metal below the surrounding dielectric in a single wide feature; scales with line width and over-polish time.
- **Erosion:** thinning of dielectric (and metal) in dense arrays relative to field/ open areas; scales with pattern density and overpolish.
- **Recess/ step height:** residual topography after polish.

### Why it happens
1. Metal removed faster than dielectric once the barrier/ dielectric is exposed. Selectivity (Cu:oxide ~ 100:1 in bulk step; tuned to near 1:1 in the barrier step).
2. Pad conformality: soft/ thick pads sag into wide features (dishing ∝ width), hard pads give less.
3. Local pressure rises on high areas and falls with higher pattern density.
4. Slurry chemistry: Cu passivation (BTA) reduces recess etch.

### Magnitudes
Typical specs: dishing <20–30 nm on 10 µm lines at back-end layers; hybrid bonding pads need dishing 2–5 nm (±1 nm); erosion <20 nm at 50% density arrays. Since wire thickness $\\sim 40$–$100$ nm at local layers, 10 nm erosion means 10–25% resistance change.

### Mitigation
- **Dummy fill** (metal tiling) in layout to equalise density (typically 20–80% window), automated by foundry design rules; costs capacitance.
- **Three-step Cu CMP:** (1) bulk Cu removal, (2) barrier removal with controlled selectivity, (3) buff.
- **Two-pad systems and hard-pad final.**
- **Reduced overpolish via accurate endpoint.**
- **Slurry design:** low-abrasive, inhibitors, optimised pH.
- **Design-for-CMP** models in signoff (CMP simulators like Mentor/Synopsys CMP analyser) to flag hotspots ([[signoff|signoff]]).

### Why it matters for scaling
Dishing/ erosion variability couples to RC variability ([[rc|RC]]), reliability (electromigration, via landing), and lithography depth-of-focus; at EUV, DOF of ~100 nm leaves little room for topography.`,
deep:`### Density-based model (Stine/ Boning)
For a pattern of density $\\rho$ (metal fraction) and step height $h$ (up-area above down-area), effective pressure on up-area elements $P_\\text{up}=P\\,\\dfrac{1}{\\rho+(1-\\rho)\\,f(h)}$ where $f(h)$ is the fraction of load transferred to the down area as $h$ falls below pad compressibility. Removal rates: $RR_\\text{up}=K_pP_\\text{up}v$, $RR_\\text{down}=K_pP_\\text{down}v\\cdot g(h/h_c)$ ($h_c$ is critical step height ~ pad asperity scale). Step-height decay: $\\dfrac{dh}{dt}=-(RR_\\text{up}-RR_\\text{down})$. This yields exponentially decaying $h(t)$ with time constant $\\tau\\propto L/(K_pPv)$, then a steady-state plateau when both areas polish at the same rate (the "blanket" rate).

### Dishing at wide lines
After barrier breakthrough, dielectric and Cu coexist; dishing depth grows as $d_\\text{dish}(t)=(RR_\\text{Cu}-RR_\\text{ox})\\,(t-t_\\text{clear})$ until saturating at a width-dependent limit set by pad bending: $d_\\text{sat}\\sim w^2\\,P/(8 E_\\text{pad}\\,t_\\text{pad})$-type (beam bending of pad over a gap $w$); saturation reaches ~ 10–50 nm for $w$ 10–100 µm. Dishing therefore scales as $w^2$ at small $w$, saturating near $w$ ≈ 50–100 µm.

### Modelling and ML
Full-chip CMP simulation: density and width extraction → effective density with planarisation-length kernel (elliptical weighting) → height; calibrated with test chips ("CMP test masks" with arrays of width/ pitch/ density variations); ML-based hotspot predictors correlate layout features with post-CMP topography (±1–2 nm accuracy).

### Frontier
- **Hybrid-bonding CMP**: ±1 nm topography control across die, requiring in-line AFM/ optical metrology and dedicated CMP + plasma activation sequences.
- **Subtractive metal patterning (Ru, Mo)** reducing CMP dependence for BEOL.
- **Self-aligned process options** and **die-level feedforward planarity control**; also **electrochemical mechanical planarisation (ECMP)** and **low-pressure/ low-force** polishing for ultra-low-k fragility.

### Pad-bending estimate of dishing saturation
Treating the pad as a beam of stiffness $E_p$ and thickness $t_p$ spanning a wide soft feature of width $w$ under pressure $P$, the maximum deflection into the feature is $\\delta\\sim\\dfrac{P\\,w^4}{E_p\\,t_p^3}$ (beam-bending scaling), i.e. $\\delta\\propto w^4$ for narrow lines before saturating at the pad-asperity compliance. This steep width dependence explains why dishing is negligible in 20 nm lines but severe in 10–100 µm power buses, and why designers slot wide metal lines.

### Dishing and erosion as a function of overpolish
For overpolish time $t_o$ after clearing, with rate ratio $\\beta=R_\\text{Cu}/R_\\text{ox}$ and oxide rate $R_\\text{ox}$,
$$d_\\text{dish}\\approx(\\beta-1)\\,R_\\text{ox}\\,t_o\\quad(\\text{until saturation})$$
Erosion in dense arrays grows roughly linearly with overpolish time at a rate proportional to the density-dependent rate difference, with the coefficient calibrated against test arrays at several densities.`
}
});

// ---------- Clean ----------
N({id:'clean-rca',parent:'clean',ord:1,title:'RCA clean (SC1/SC2) and its descendants',short:'The 1965 Kern recipe, ammonia-peroxide then HCl-peroxide, still anchors surface prep after 60 years.',tags:'RCA clean SC1 SC2 APM HPM DHF piranha SPM zeta potential metal contamination particle removal Kern',
levels:{
simple:`The standard recipe for cleaning silicon was invented at RCA in 1965 by Werner Kern, and its descendants are still used today. First, a hot mix of ammonia, hydrogen peroxide, and water (SC1) lifts off particles and organic films by slowly oxidising and etching the very top of the surface. Then a hot mix of hydrochloric acid and peroxide (SC2) dissolves metal contaminants. A quick dip in dilute hydrofluoric acid strips the oxide, and the wafers are rinsed in ultrapure water. It takes advantage of simple chemistry: oxidise the surface a bit, then remove the oxide layer and take the dirt with it.`,
grad:`### The sequence
1. **SPM/piranha** (H₂SO₄:H₂O₂ 3–4:1, 120–150 °C): organics and photoresist.
2. **DI rinse.**
3. **DHF** (HF:H₂O 1:50–1:100, 20–25 °C): strips native/chemical oxide and metals trapped in it; leaves H-terminated Si.
4. **SC1/APM** (NH₄OH:H₂O₂:H₂O 1:1:5 → modern 1:2:50–1:4:100, 40–80 °C): particles and residual organics.
5. **SC2/HPM** (HCl:H₂O₂:H₂O 1:1:6 → dilute, 70–80 °C): Fe, Cu, Al, Zn and other metal ions.
6. **Final DHF + DI rinse + dry** (IPA vapour/Marangoni, spin).
Original RCA: 75–80 °C × 10 min each; modern fab: lower concentration and temperature, shorter time to limit etch and roughness.

### How SC1 removes particles
$\\mathrm{H_2O_2}$ oxidises Si surface; $\\mathrm{NH_4OH}$ etches the oxide at ~0.1–0.5 nm per minute, slightly undercutting particles. Both wafer and particles acquire negative zeta potential at pH ~ 10, so electrostatic repulsion stops re-adhesion. Removal efficiency >99% for ≥ 50 nm particles, lower for smaller; megasonic assist ([[clean-single-wafer|single-wafer cleaning]]).

### SC2 and metals
HCl forms soluble metal chlorides; at low pH metals stay ionic in solution. SC2 is mostly applied after SC1 because SC1 can deposit Al and Fe (insoluble hydroxides).

### Issues
- **Roughness:** SC1 raises Si roughness (RMS 0.1–0.3 nm) if too concentrated/ hot; critical for gate oxide and channel mobility.
- **Material compatibility:** new materials (SiGe, Ge, Co, W, high-k) are attacked by peroxide mixtures; need modified cleans (e.g. dilute SC1, ozone/ HF, no-peroxide chemistries).
- **Chemical consumption and waste;** replaced by single-wafer processes with chemistry on demand.

### Modern evolution
Dilute chemistry, ozonated DI, HF-last, hydrogenated water with megasonic, cryogenic aerosol/ CO₂ snow for particle removal, and gas-phase HF/ vapor clean (e.g. SiCoNi) for native-oxide removal prior to epi and silicide.`,
deep:`### Surface chemistry and charge
Wafer surfaces in water have isoelectric points (IEP): SiO₂ IEP ~2–3, Si₃N₄ ~6–7, Al₂O₃ ~ 8–9. At pH 10, both wafer oxide (IEP 2–3) and SiO₂/ Si₃N₄ particles carry negative charge, and interaction energy per DLVO theory is repulsive: the electrostatic term is approximately $V_\\text{el}\\approx 2\\pi\\varepsilon\\varepsilon_0R\\psi_0^2\\ln(1+e^{-\\kappa h})$ with Debye parameter $\\kappa$. Adhesion by van der Waals ($V_\\text{vdW}=-AR/6h$, Hamaker $A\\sim 10^{-20}$ J) is overcome when $\\psi_0\\gtrsim 40$ mV. Particle removal is therefore a combined chemical etch (undercut, rate $\\sim$ 0.2 nm/min) and electrostatic phenomenon, with hydrodynamic forces (megasonic streaming) adding drag $F_d=6\\pi\\eta R u$ — for 50 nm particles at 1 mm/s streaming velocity near the surface: $F_d\\sim 5\\times10^{-13}$ N vs adhesion $\\sim10^{-10}$ N, hence need for undercutting.

### Metal contamination thermodynamics
Metals deposit from solution by redox: Cu²⁺ + 2e⁻ → Cu is thermodynamically favoured on H-terminated Si ($E^\\circ$ Cu²⁺/Cu = +0.34 V, near Si valence band), so Cu plates out from DHF with ppb Cu. Hence ppt-level Cu in HF and "HF-last" avoidance at some stages. SC2 prevents metal plating by forming strong chloro-complexes ($\\text{CuCl}_n^{2-n}$, $\\text{FeCl}_4^-$).

### Dry/ vapour alternatives
HF vapour with NH₃ (COR/ SiCoNi) forms $(\\mathrm{NH_4})_2\\mathrm{SiF_6}$, sublimed at >100 °C, removing native oxide w/o liquid (no pattern collapse, good for GAA cavities). Remote plasma $\\text{NF}_3/\\text{NH}_3$ (Applied SiCoNi) and Lam's Coronus bevel clean.

### Frontier
- **Ge/ SiGe/ III-V clean** (no peroxide; HCl/ HBr vapor).
- **Metal-line compatible cleans** after etch (e.g. for Ru/ Co) using low-oxidising chemistries, with inhibitor additives.
- **Particle-free cryo/ laser clean** and ML-based clean recipe optimisation; **PFAS-free surfactants**.

### Etch of Si by SC1
The net Si loss in SC1 is thermally activated, $r=r_0\\exp(-E_a/k_BT)$, and depends strongly on the NH₄OH fraction; it is of order 0.1–1 nm/min in classic hot mixtures and much lower in the dilute, cooler mixtures used today (est.). Since removal of a few Å is enough to lift 50 nm particles, the process engineers pick dilutions where roughness growth (which goes as $\\sim\\sqrt{t}$) stays below 0.1 nm RMS.

### Particle adhesion versus removal force
In DLVO terms the total interaction energy between a particle of radius $R$ and a flat wafer is
$$V(h)=-\\frac{A_H R}{6h}+2\\pi\\varepsilon\\varepsilon_0R\\,\\psi_0^2\\,\\ln\\!\\left(1+e^{-\\kappa h}\\right)$$
with Hamaker constant $A_H$, surface potential $\\psi_0$, and inverse Debye length $\\kappa$. At pH 10 both surfaces are strongly negative so the second term dominates at separations of a few nm, while at neutral pH the van der Waals term can win and particles stick irreversibly, which is why ammonia-based chemistry works for particles.`
}
});

N({id:'clean-single-wafer',parent:'clean',ord:2,title:'Single-wafer spin clean, megasonics & pattern collapse',short:'Chemistry on demand, spinning at 500–2000 rpm, with megasonic cavitation, and the capillary-collapse problem for tall features.',tags:'single wafer clean spin spray megasonic cavitation pattern collapse Laplace pressure supercritical CO2 drying SCREEN TEL ACM SEMES Lam Kingsemi',
levels:{
simple:`Older fabs cleaned 25-50 wafers at once in big tanks. Today's advanced fabs mostly use single-wafer machines: one wafer spins horizontally while nozzles spray fresh chemistry onto it, then rinse water, then dry. Every wafer gets the same fresh liquid, and the process can be tuned individually. A big headache is drying. When water leaves tall, thin features, surface tension can pull them together and make them collapse, like wet hair sticking together. Fabs counter this with special solvents and even supercritical CO2.`,
grad:`### Why single-wafer
- Fresh chemistry per wafer: fewer cross-contamination and back-contamination issues, as particles from one wafer don't re-deposit on others.
- Multi-chemistry in one chamber (e.g. SPM → DIW → SC1 → DHF → dry) with fast switching, short exposure (10–60 s per step).
- Lower chemical use per wafer via heated chemicals at point-of-use, recycling in SPM loops.
- Process flexibility for new materials.
Batch (wet bench) remains for some high-throughput and thick-resist strips, and for hot phosphoric nitride etch (batch, 160 °C, with very tight control of silica dissolved).

### Hardware features
Spin chuck 300–2000 rpm; dispense arm(s) with swing nozzles; heated chemicals up to 200 °C (SPM); backside rinse; chamber with exhaust and chemical containment; megasonic transducers (0.8–2 MHz) or nozzles; two-fluid (N₂-assisted) spray; IPA/ N₂ Marangoni drying; edge/ bevel cleaning.

### Particle removal physics
Megasonic/ ultrasonic energy: acoustic streaming (drag on particles) and cavitation (stable cavitation bubbles oscillate and microstream; transient cavitation collapse generates damaging microjets and shock waves). Fine particles (<30 nm) need high-frequency, low-power, gas-controlled (degassed/ H₂-doped) water to avoid damage to fragile structures (pattern damage threshold ~ 10–50 mW/cm² at advanced nodes). ACM's TEBO and SAPS technologies and Screen's/ TEL's methods precisely control bubble behaviour.

### Pattern collapse
Capillary force during drying generates Laplace pressure $\\Delta P=\\dfrac{2\\gamma\\cos\\theta}{w}$ between adjacent structures. For water ($\\gamma=72$ mN/m) at $w=20$ nm: $\\Delta P\\approx 7$ MPa (!), enough to bend tall silicon fins, photoresist lines or high-AR capacitor pillars (DRAM). Strategies: lower surface tension rinse (IPA 22 mN/m), hydrophobic surface treatments ($\\theta\\to90°$, silylation), freeze-drying, and **supercritical CO₂ drying** (no liquid-vapour interface): used in DRAM capacitor and NAND fabrication.

### Vendors
SCREEN Holdings (leader, est. >40% of cleaning market), Tokyo Electron, SEMES (Samsung), Lam Research (Da Vinci/ Coronus), ACM Research (Ultra C, SAPS/TEBO), Kingsemi, Naura (Beijing); also PNC, Hitachi/ Kokusai (batch).`,
deep:`### Fluid dynamics on a spinning wafer
Film thickness for a Newtonian liquid on a spinning disk (Emslie–Bonner–Peck): $h(t)=h_0/\\sqrt{1+\\dfrac{4\\rho\\omega^2h_0^2t}{3\\eta}}$, at long time $h\\sim\\sqrt{3\\eta/(4\\rho\\omega^2t)}$; for water at 1000 rpm ($\\omega=105$ rad/s) after 10 s: $h\\sim 4$ µm. Thin film boundary layer for convective mass transfer: $\\delta\\sim\\sqrt{\\nu/\\omega}\\approx 100$ µm (Ekman) – but film is thinner, so mass transfer is film-limited. Chemicals reaching the surface within <1 s; reaction times of 10–60 s.

### Cavitation
Rayleigh–Plesset bubble dynamics: $R\\ddot R+\\tfrac32\\dot R^2=\\dfrac1\\rho\\left[p_g+p_v-p_\\infty(t)-\\dfrac{2\\gamma}{R}-\\dfrac{4\\eta\\dot R}{R}\\right]$. Minnaert resonance $f_0=\\dfrac{1}{2\\pi R_0}\\sqrt{\\dfrac{3\\kappa p_0}{\\rho}}$: 1 MHz resonance for $R_0\\approx 3$ µm. Stable cavitation (bubble oscillation near $f_0$) produces microstreaming shear stress that scavenges particles; transient collapse at higher acoustic pressure generates pits and pattern damage. Frontier approaches use pulsed or frequency-swept megasonics, and bubble-size selection using dissolved-gas control and surfactants.

### Pattern collapse mechanics
A pair of cantilevered pillars height $H$, width $w$, spacing $s$ collapse when capillary moment exceeds elastic restoring: critical aspect ratio found from a cantilever model: a line force $\\gamma\\cos\\theta$ per unit length at the tip deflects a wall by $\\delta=\\dfrac{FH^3}{3EI}=\\dfrac{4\\gamma\\cos\\theta\\,H^3}{E\\,w^3}$ (using $I=w^3/12$ per unit length), and collapse occurs once $\\delta>s/2$, i.e. $(H/w)^3>\\dfrac{E\\,s}{8\\gamma\\cos\\theta}$ is the stability limit. For Si ($E\\approx170$ GPa) with $s=20$ nm and water, $(H/w)_c\\approx18$; for resist ($E\\sim3$ GPa), $\\approx5$. SCCO₂ drying eliminates $\\gamma$.

### Frontier
- **Cryo-aerosol and "dry" cleans** for EUV pellicle/ resist-free steps;
- **Sublimation-based drying** and **ultra-low-$\\gamma$ fluorinated solvents** (PFAS regulated);
- **Atomic-layer clean** ([[ale-chemistry|ALE-like]] clean steps) and **in-line particle/ haze metrology** feedback.

### Drying force balance
In the receding meniscus between two pillars, the capillary pressure $\\Delta P=2\\gamma\\cos\\theta/s$ acts on a wall area $h\\,L$, giving a bending moment that deflects each pillar. Reducing $\\gamma$ from 72 mN/m (water) to 22 mN/m (IPA) cuts $\\Delta P$ by 3.3×, and making the surface hydrophobic ($\\theta\\to90°$) eliminates it entirely, which is why silylation and supercritical drying are used for the tallest features.

### Capillary criterion
Pattern collapse is avoided when the capillary line force is below the elastic restoring force at the critical deflection:
$$\\frac{4\\,\\gamma\\cos\\theta\\,H^3}{E\\,w^3}<\\frac{s}{2}\\ \\Longleftrightarrow\\ \\left(\\frac{H}{w}\\right)^3<\\frac{E\\,s}{8\\,\\gamma\\cos\\theta}$$
which is the same inequality as above written as a design rule; every term except $\\gamma\\cos\\theta$ is fixed by the device, so the drying process is the only free variable.`
},
policy:{who:`Wet clean: SCREEN Holdings (largest, est. ~40–50%), Tokyo Electron, SEMES, Lam Research, ACM Research (China-linked, US-listed); Kingsemi and Naura in China.`,choke:`Not a strict single-point chokepoint; advanced pattern-collapse-safe SCCO₂ drying and megasonic know-how are concentrated in Japan/ Korea/ US.`,china:`Domestic wet-clean share is among China's highest (reported ~ 30–50% at mature nodes; ACM tools on Hua Hong 28 nm lines at >90% utilisation per TrendForce reporting, Jan 2026); Naura and Kingsemi expanding; Naura took a stake in Kingsemi (announced Mar 2025, per press).`,controls:`Japan added wet-cleaning equipment (July 2023) to its export controls (items for 14 nm and below capability, single-wafer cleaning with SCCO₂ and certain dry-clean); US BIS lists some cleaning tools under 3B001 amendments; check current text.`}
});

// ---------- MOL ----------
N({id:'mol-contact-silicide',parent:'mol',ord:1,title:'Contact resistivity, silicides & Fermi-level pinning',short:'Metal–semiconductor contacts now dominate transistor resistance; the target is ρc ≲ 1e-9 Ω·cm².',tags:'contact resistance silicide TiSi NiPtSi Schottky barrier Fermi level pinning specific contact resistivity MIGS trench silicide Ge Ti',
levels:{
simple:`As transistors shrink, the tiny patch where a metal wire touches the silicon has so little area that its resistance can exceed the resistance of the transistor channel itself. To cut it, fabs first react the silicon surface with a metal (titanium, nickel-platinum) to make a conductive compound called a silicide, and pack the silicon underneath with as many dopants as possible so that electrons can tunnel through the barrier. A stubborn problem is that the contact interface tends to "pin" the barrier at a fixed height no matter which metal you pick, so engineers have to attack the barrier itself.`,
grad:`### Specific contact resistivity
$\\rho_c$ (Ω·cm²) is the interface resistance normalised to area. Contact resistance $R_c=\\rho_c/A_c$; for a contact with $A_c\\sim(20\\text{ nm})^2=4\\times10^{-12}$ cm² and $\\rho_c=10^{-9}$ Ω·cm² → $R_c\\approx 250$ Ω, comparable to the channel at the on-state. Target ≤ $5\\times10^{-10}$ Ω·cm² at the 2 nm node.

### Physics
For heavily doped S/D, transport is by tunnelling (field emission): $\\rho_c\\propto\\exp\\!\\left(\\dfrac{2\\sqrt{\\varepsilon_sm^*}\\,\\phi_B}{\\hbar\\sqrt{N_D}}\\right)$. Two levers: raise active doping $N_D$ (to $>3\\times10^{21}$ with Si:P, B:SiGe — [[epi-sip|Si:P]], [[epi-sige|SiGe]]) and lower the Schottky barrier $\\phi_B$.

### Silicides
| Silicide | Node era | Notes |
|---|---|---|
| TiSi₂ (C54) | 250–130 nm | narrow-line effect |
| CoSi₂ | 130–90 nm | |
| NiSi / Ni(Pt)Si | 65–14 nm | low T, Pt stabilises, low Si consumption |
| TiSi$_x$ (Ti + anneal on SiGe/Si:P) | 10 nm → today | Ti with ms laser anneal; trench silicide ("TS") |

### Fermi-level pinning
Metal-induced gap states (MIGS) and defect states pin the Fermi level near mid-gap for Si and strongly near the valence band for Ge, so barrier heights for n- and p-type don't follow metal work function (pinning factor $S\\approx0.1$–$0.3$ for Si). Mitigation: ultrathin interlayers (TiO₂, ZnO, MgO, Si:P) which depin; metal-insulator-semiconductor (MIS) contacts; high-doping spike; Ge-rich SiGe for pMOS (lower barrier).

### Process integration
Contact etch (self-aligned SAC) → pre-clean (SiCoNi) → in-situ Ti PVD/ CVD + TiN → silicidation anneal → W/ Co/ Ru fill ([[cvd-tungsten|W/Mo fill]]) → CMP. Wrap-around contact (WAC) increases contact area in FinFET/ GAA S/D.

### Backside contact
BSPDN ([[bspdn|backside power delivery]]) requires contact from the backside to S/D epi: metal/ epi interfaces formed after wafer thinning — thermal budget constraint (<400–500 °C), pushing for low-T silicide/ laser anneal.`,
deep:`### Tunnelling contact theory
Using WKB, Schottky barrier with doping-limited depletion width $W_D=\\sqrt{2\\varepsilon_s\\phi_B/(qN_D)}$. In field-emission regime (heavy doping, $E_{00}=\\dfrac{q\\hbar}{2}\\sqrt{N_D/(\\varepsilon_sm^*)}\\gg k_BT$), the specific contact resistivity 
$$\\rho_c\\propto\\exp\\!\\left(\\frac{\\phi_B}{E_{00}}\\right)$$ (prefactor of order $k_B/(qA^*T)$ times a slowly varying function of $\\phi_B/E_{00}$) 
so $\\rho_c$ depends exponentially on $\\phi_B/E_{00}$, with $E_{00}$ ~ 0.3–0.5 eV at $N_D=3\\times10^{21}$. Reduce $\\phi_B$ from 0.5 to 0.3 eV at fixed $N_D$: $\\rho_c$ falls by ×10–50. With ~1 nm interlayer (MIS), tunnel resistance adds, so depinning must overcome the series resistance.

### Pinning and the MIGS model
MIGS: evanescent metal wavefunctions penetrate the semiconductor gap with decay length $\\sim 0.3$–$0.5$ nm creating interface dipole $\\Rightarrow$ $\\phi_B=S(\\Phi_M-\\chi)+(1-S)\\phi_\\text{CNL}$ with charge neutrality level $\\phi_\\text{CNL}$; $S=1/(1+0.1(\\varepsilon_\\infty-1)^2)$ (Monch): $S_\\text{Si}\\approx 0.1$-0.3, $S_\\text{Ge}\\approx 0.05$ → strong pinning near VB in Ge. Insertion of a thin dielectric reduces the MIGS density: barrier lowering of 0.1–0.2 eV measured with TiO₂ or Al₂O₃ interlayers; the tunnelling penalty is mitigated by thickness <1–1.5 nm.

### Alloyed and epitaxial contacts
Epitaxial silicide NiSi₂/ CoSi₂ with atomically abrupt interface (low defect density); Ti on Si:P gives ~ 0.45 eV; **Ge-rich SiGe:B** with $\\rho_c\\le 10^{-9}$; "dopant-segregated Schottky" with As/ B segregated by silicide-as-diffusion-source anneals. In nanosheets the epi S/D shape and wrap-around Ti coverage by ALD/ CVD Ti (TiCl₄-based) matter.

### Frontier
- **Ru/ Mo direct contacts** with thin liners; **Laser melt anneal** for contacts (targeting $\\rho_c<10^{-9}$ Ω·cm²) and semimetal contacts (Bi, Sb) to 2D semiconductor channels such as MoS₂; contact resistance is the main limiter for 2D FETs (research results of a few hundred Ω·µm versus targets near 100 Ω·µm).
- **Ultra-thin high-k** insert, and ML of contact structure/DFT screening.

### Silicide formation kinetics
Silicide growth is typically diffusion-limited at low temperature, $x^2=2D_s\\,t$ with $x$ the silicide thickness, so thickness scales as $\\sqrt t$ and consumes silicon at a fixed ratio (Ni: 1.8 nm Si per nm Ni for NiSi; Ti: 2.3 for TiSi₂). For a 5 nm Ti film this means ~10–11 nm of TiSi₂ and roughly 11 nm of Si consumed, comparable to the thickness of the doped S/D epi near the fin top, so the silicide thickness and anneal budget must be co-designed with the epi.`
}
});
// ---------- Metrology ----------
N({id:'metro-cdsem',parent:'metrology',ord:1,title:'CD-SEM: measuring critical dimension and roughness',short:'Low-voltage scanning electron microscopes measure line width and LER to ~0.1 nm precision.',tags:'CD-SEM critical dimension scanning electron microscope LER LWR roughness resist shrinkage Hitachi High-Tech Applied VeritySEM edge detection',
levels:{
simple:`A CD-SEM is a scanning electron microscope specialised for measuring how wide printed lines are. A narrow electron beam sweeps across the wafer, and the secondary electrons knocked out of the surface form an image with bright edges. Software finds the edges and reports the width, and the roughness of the edges, to a fraction of a nanometre. It uses very gentle, low-energy electrons because the beam can otherwise shrink or damage delicate resist patterns. It is the reference tool that tells lithography and etch engineers whether the lines landed where they should.`,
grad:`### What it does
Measures critical dimension (CD), line-edge roughness (LER), line-width roughness (LWR), pitch walk, hole/ contact size and placement, using top-down secondary-electron (SE) images at landing energies of ~300–800 eV (often with beam currents of a few pA).

### Why low voltage
- Reduces charging of insulating films and resist.
- Reduces beam damage and **resist shrinkage** (ArF resists shrink 2–10 nm under exposure; EUV resists less but still significant). Measurement protocols use minimal frame averaging.
- Increases edge contrast (SE yield peaks near 300–1000 eV for many materials).

### Edge detection
Algorithms (threshold, linear regression, model-based) convert SE intensity profile into edge positions. The bias between SEM edge and true physical edge (feature height, sidewall angle, material contrast) requires **calibration** against reference metrology (TEM, CD-AFM, OCD): **hybrid metrology**.

### LER/LWR
Roughness quantified as 3σ of edge position along the line, with power spectral density (PSD) split into amplitude, correlation length $\\xi$, roughness exponent $\\alpha$. SEM noise inflates apparent roughness; **unbiased LER** subtracts the noise contribution using multiple-frame/ PSD-floor methods. For EUV, LWR budgets ~ 1.5–2.5 nm (3σ) are close to metrology noise.

### Performance
Precision (3σ, short-term) ~ 0.1–0.2 nm; tool-to-tool matching ~0.3 nm; throughput 50–100 wafers/hour at few sites; sampling is sparse (few sites per wafer) and so insufficiently representative: motivates adding OCD ([[metro-ocd|scatterometry]]) and e-beam-based large-area inspection ([[insp-ebeam|e-beam inspection]]).

### Vendors
Hitachi High-Tech (dominant; est. majority share), Applied Materials (VeritySEM), In China: Dongfang Jingyuan (DJEL) and others developing CD-SEM/ review tools (est. early stage).

### High-NA and stochastics
High-NA EUV and stochastic defects make CD-SEM sampling insufficient for rare events (probability $10^{-8}$–$10^{-12}$), so e-beam inspection and ML-based image analysis are growing.`,
deep:`### Signal formation
SE yield $\\delta(E,\\theta)$ rises with tilt as $1/\\cos\\theta$ so sidewalls and edges appear bright ("edge effect"). Line profile intensity $I(x)$ is a convolution of the physical profile with the electron-beam spot (~1–3 nm at low voltage) and interaction-volume spread (~5–10 nm for 500 eV in Si). The edge position estimator (e.g. 50% threshold) introduces a bias $b=f(h,\\theta_{sw},\\text{material})$ — often of order 1 nm. Model-based library (Monte Carlo simulation of electron scattering) matching the measured waveform yields both CD and sidewall angle (model-based SEM).

### Roughness metrology
For an edge with PSD $S(f)=\\dfrac{\\sigma^2\\,2\\xi}{(1+(2\\pi f\\xi)^{2\\alpha+1})}$ (Palasantzas), measured variance with finite length $L$ and pixel size $p$: $\\sigma_\\text{meas}^2=\\int_{1/L}^{1/2p}S(f)\\,df+\\sigma_n^2$ with noise $\\sigma_n^2$ flat. Thus LER measured from short lines is biased low (missing low frequencies) and from noisy images biased high; standard (ISO/ SEMI) protocols specify length ≥ 2 µm and PSD-fitting for unbiased estimate. Low-frequency roughness (long $\\xi$) affects overlay/ CD uniformity; high-frequency roughness affects device variability.

### Charging and resist shrinkage
Resist shrinkage follows an exponential in dose with saturation: $\\Delta CD=\\Delta_\\infty(1-e^{-D/D_0})$; ArF 193 nm resists: 3–8 nm; 'monitored' via first-frame and repeated frames. Charging yields drift of beam position and image distortion, controlled by landing-energy selection at the 'crossover' energy $E_2$ where yield =1.

### Frontier
- **ML denoising** (Noise2Noise style) to reduce dose per measurement;
- **CD-SEM + OCD + X-ray (CD-SAXS, XRF) hybrid metrology** for 3D GAA structures where top-down SEM cannot see inner features;
- **High-voltage SEM** (>10 kV, back-scattered electrons) for buried overlay/ via alignment in 3D NAND and BEOL ([[metro-overlay|overlay]]).

### Measurement precision and averaging
Because SEM images are shot-noise limited, the random error on an edge position from $N_p$ pixels along the line and $N_e$ electrons per pixel scales as
$$\\sigma_\\text{edge}\\approx\\frac{\\sigma_\\text{img}}{\\sqrt{N_p\\,N_e}\\,|dI/dx|_\\text{norm}}$$
so averaging over a longer line segment, or more frames, reduces random error as the inverse square root of the electron dose. The competing penalty is dose-induced resist shrinkage, which is why precision, accuracy and sample damage must be balanced per layer.`
},
policy:{who:`CD-SEM: Hitachi High-Tech (the leader, est. >70% share), Applied Materials (VeritySEM; second), with Chinese entrants (Dongfang Jingyuan, others) at early stage.`,choke:`Very few suppliers worldwide; domain knowledge in electron optics and model-based calibration is a multi-decade accumulation.`,china:`Metrology localisation in China was reported at ~25% in 2025 (CSIA via TrendForce) and is lower for CD-SEM; domestic e-beam metrology is early-stage (est.).`,controls:`Advanced metrology/ inspection tools appear in BIS controls (Oct 2023 added certain metrology/ inspection, with specifics for the Dec 2024 update); the Netherlands extended controls to metrology/ inspection (2025). Check current CFR for ECCN 3B001 and 3B991 entries.`}
});

N({id:'metro-ocd',parent:'metrology',ord:2,title:'OCD / scatterometry',short:'Fitting the spectrum of light diffracted from a grating to infer CD, height and sidewall angle without touching it.',tags:'OCD scatterometry optical critical dimension RCWA ellipsometry Mueller matrix library regression KLA SpectraShape Nova Onto hybrid metrology machine learning',
levels:{
simple:`Instead of looking at a feature with a microscope, OCD shines light on a patch of repeating lines and listens to the "echo". The pattern of colours and polarisations in the reflected light depends on exactly how tall, wide and sloped the lines are, just as a guitar string's sound depends on its length and tension. By comparing the measured echo with computer-simulated echoes of known shapes, the tool deduces the shape in a fraction of a second. It is fast and non-destructive, and it can measure the buried shape of whole structures that a top-down microscope cannot see.`,
grad:`### Method
A broadband beam (190–1000+ nm, sometimes IR/ X-ray) reflects from a periodic target (typically 30×30 µm test structures in scribe lines or in-die pads). Measured spectra: reflectance $R(\\lambda)$, ellipsometric $\\Psi,\\Delta$ at multiple angles, or full 16-element **Mueller matrix**. A model of the structure (parameters: CD, height, sidewall angle, corner rounding, layer thicknesses, undercut, etc.) is simulated by **rigorous coupled-wave analysis (RCWA)** and the parameters are fitted by regression or library lookup to match the spectrum.

### Strengths
- Precision ~0.01–0.05 nm (excellent for process control), throughput ~100+ wafers/hour with many sites.
- Averages over thousands of lines (low noise).
- Measures 3D profile parameters (e.g. fin height, sheet thickness, spacer width, recess depth) — critical in GAA.
- Inline, non-destructive; used in etch/ CMP/ lithography control loops ([[apc-r2r|APC]]).

### Weaknesses
- **Model dependence:** the answer is only as good as the model; parameter correlation (CD vs sidewall angle vs height) limits sensitivity; requires calibration to reference (TEM/CD-SEM/AFM/ X-ray): hybrid metrology.
- Requires **dedicated test structures** whose behaviour may differ from real in-die circuits (loading, proximity).
- Wavelength vs pitch: sub-wavelength gratings have weak sensitivity; high-AR/ deep structures require IR, X-ray (CD-SAXS, XRF, XRR).

### Machine learning
Neural networks replace libraries/ regression for speed; physics-informed ML handles 20–50 parameter models. Tools combine optical, e-beam and X-ray inputs.

### Applications
Lithography CD and overlay-dose feedback, etch CD, fin/ nanosheet dimension, hard-mask thickness, spacer thickness, 3D NAND channel-hole tilt/ ellipticity, CMP erosion/ dishing, EUV resist profile.

### Vendors
KLA (SpectraShape, Aleris, Archer for overlay), Nova (Israel; also X-ray/ XPS/ Raman), Onto Innovation (Atlas), Hitachi High-Tech, plus Chinese vendors (Skyverse, Precision Measurement/ Jingce) (est.).`,
deep:`### RCWA
The grating region is sliced into layers; in each, permittivity is expanded in Fourier series: $\\varepsilon(x)=\\sum_m\\varepsilon_m e^{i m K x}$, $K=2\\pi/\\Lambda$. Fields expanded in Floquet–Bloch modes with $2M+1$ diffraction orders. Maxwell's equations reduce to an eigenproblem $\\left[\\mathbf K_x^2-\\mathbf E\\right]\\mathbf S=\\kappa^2\\mathbf S$; matching tangential $E,H$ at boundaries via the S-matrix (stable). Convergence needs Li's factorisation rules for TM polarisation. Complexity $O(N_\\text{orders}^3\\times N_\\text{layers})$; 2D gratings (holes) cost much more ($N_\\text{orders}$ becomes 2D). Numbers: 1D line gratings use ~ 15–30 orders; 2D ~ 200–1000; simulation 0.01–1 s per spectrum, library or ML surrogate needed.

### Sensitivity analysis
Fisher information: parameter covariance $\\Sigma=\\sigma^2(J^TJ)^{-1}$ with Jacobian $J_{ij}=\\partial S_i/\\partial p_j$. Strong parameter correlations give large condition numbers; precision for parameter $p_j$ is $\\sigma\\sqrt{[(J^TJ)^{-1}]_{jj}}$. Adding angles, polarisations (Mueller matrix elements), wavelengths (IR for deep), azimuths, and multiple targets in the same fit reduces covariance. **Total measurement uncertainty (TMU)** includes systematic model errors: reference-metrology comparisons rank tools by $\\text{TMU}=\\sqrt{\\sigma_\\text{prec}^2+\\sigma_\\text{acc}^2}$.

### X-ray scatterometry
Critical-dimension small-angle X-ray scattering (CD-SAXS) uses sub-Å wavelength so the diffraction peaks vs rotation give shape (Fourier transform of electron density), insensitive to optical constants; flux from lab sources is low (Rigaku, Bruker), synchrotrons/ compact sources provide higher throughput. Applications: GAA nanosheet pitch walk, line profiles, ~0.1–0.3 nm sensitivity.

### Frontier
- **Digital twin metrology:** unify OCD, e-beam, X-ray and process models to supply in-situ virtual metrology;
- **In-device scatterometry** on real SRAM arrays;
- Handling **non-periodic and 3D random structures** (stochastic) via Mueller imaging and ML.

### Regression and uniqueness
The fit minimises a weighted residual
$$\\chi^2(\\mathbf p)=\\sum_{j}\\frac{\\bigl[S^\\text{meas}_j-S^\\text{model}_j(\\mathbf p)\\bigr]^2}{\\sigma_j^2}$$
over the parameter vector $\\mathbf p$ (CD, height, sidewall angle, etc.). The solution is only reliable if the Hessian is well conditioned; a cheap diagnostic is the parameter correlation matrix, and a conventional rule is that $|r_{ij}|>0.9$ between two parameters means they cannot be separated by that measurement configuration.`
},
policy:{who:`Scatterometry: KLA, Nova, Onto Innovation (the three main players); Hitachi High-Tech; X-ray metrology: Nova (Sentronics/ Jordan Valley acquisitions), Bruker, Rigaku.`,choke:`Software/ models and calibration databases tied to customers' process; high entry barrier.`,china:`Domestic OCD from Skyverse and Jingce is reported in qualification for 28 nm and above (est.); metrology localisation ~25% in 2025 overall (CSIA via TrendForce).`,controls:`Metrology tools meeting resolution/ sensitivity thresholds are under BIS 3B001/ 3B991 entries since Oct 2023 / Dec 2024; Dutch extension (2025) to metrology/ inspection.`}
});

N({id:'metro-ellipsometry',parent:'metrology',ord:3,title:'Ellipsometry & thin-film metrology',short:'Measuring film thickness to 0.01 nm from the change in light polarization on reflection.',tags:'ellipsometry spectroscopic ellipsometer thin film thickness refractive index Psi Delta Brewster reflectometry Woollam Nova Onto KLA XRF XRR',
levels:{
simple:`When polarised light bounces off a thin film, the film changes the polarisation slightly, depending on how thick it is and what it's made of. Ellipsometry measures that change very precisely, which lets fabs measure films a few atoms thick: the high-k gate dielectric, the oxide under a gate, the thin barrier layers. It is the workhorse for checking film thickness after each deposition step. It works on blank test wafers and on small test pads, and it is fast, contact-free and sensitive to a hundredth of a nanometre.`,
grad:`### Principle
Linearly polarised light at oblique incidence (~65–75°, near the silicon Brewster angle) reflects with different amplitude and phase for p- and s-polarisation. Ellipsometry measures
$$\\rho=\\frac{r_p}{r_s}=\\tan\\Psi\\,e^{i\\Delta}$$
vs wavelength (spectroscopic, 190 nm–2 µm). A film stack model (thicknesses, optical constants $n,k$ via dispersion models: Cauchy, Tauc–Lorentz, Lorentz oscillators) is fitted.

### Strengths
- Sub-Å thickness resolution (0.01–0.05 nm repeatability) for films 0.5–1000 nm.
- Measures $n,k$ (hence composition, density, band gap, crystallinity) and interface layers.
- Non-contact, in-line, fast (seconds per site), also in-situ during deposition (real-time).

### Limits
- Needs known optical models; ultra-thin films (<1 nm) correlate thickness with $n$.
- Sensitive to surface roughness and native oxide.
- Spot size 25–50 µm (small-spot options reach ~10 µm), so measurements are made on pads and scribe-line structures.

### Complementary techniques
| Technique | Measures |
|---|---|
| Reflectometry | thickness of transparent films (simple, fast) |
| XRR (X-ray reflectivity) | thickness, density, roughness of ultra-thin / opaque stacks |
| XRF (X-ray fluorescence) | metal film composition/ thickness (Hf, Ti, Co, Ru) |
| X-ray photoelectron spectroscopy (XPS) | composition of 1–5 nm films, e.g. high-k, IL |
| Four-point probe/ eddy current | sheet resistance of metals |
| Acoustic (picosecond ultrasonics) | thickness of metal films, buried layers |
| Raman/ XRD | strain, composition of SiGe |
| Mass-based and Hg-probe C–V | EOT, charge |

### Where used
High-k/ interface layer (EOT), ALD thicknesses, SiGe superlattice stacks, hard masks, resist thickness, spacer film thickness ([[ald-selflimiting|ALD]]), CMP removal ([[cmp-preston|CMP]]), and post-etch residual thickness. Vendors: KLA, Nova, Onto, Woollam (R&D), Semilab, Rudolph (Onto).`,
deep:`### Fresnel formalism
Film of thickness $d$ and complex index $\\tilde n_1$ on a substrate $\\tilde n_2$: total reflection coefficient $r=\\dfrac{r_{01}+r_{12}e^{-2i\\beta}}{1+r_{01}r_{12}e^{-2i\\beta}}$ with phase thickness $\\beta=\\dfrac{2\\pi d}{\\lambda}\\tilde n_1\\cos\\theta_1$. Sensitivity: $\\partial\\Delta/\\partial d\\approx \\dfrac{4\\pi\\,\\mathrm{Re}(\\tilde n_1\\cos\\theta_1)}{\\lambda}\\times$ factors; a 0.1 nm SiO₂ film on Si changes $\\Delta$ by ~0.2–0.4° at 633 nm, with detector resolution <0.01°: giving 0.003 nm sensitivity. Near the Brewster angle ($\\tan\\theta_B=n_2$ ≈ 75° for Si at 633 nm) $\\Psi\\to0$ and $\\Delta$ jumps by ~90°, maximising sensitivity to thin films.

### Dispersion models
High-k and metals: Tauc–Lorentz oscillator for amorphous dielectrics:
$$\\varepsilon_2(E)=\\frac{A\\,E_0\\,C\\,(E-E_g)^2}{[(E^2-E_0^2)^2+C^2E^2]\\,E}\\ (E>E_g)$$ 
with $\\varepsilon_1$ from Kramers–Kronig. Fitting 4–8 parameters per film; correlation between thickness and amplitude suppressed by wide spectral range (190–1700 nm) and multiple angles.

### Interface layers and band gap
Distinguishing 0.5 nm interfacial SiO₂ under 2 nm HfO₂ relies on spectral features near the Si E₁/ E₂ critical points (~3.4 and 4.3 eV) and modelling of the interface; X-ray (XRR, XPS) used as cross-check. EOT-versus-physical-thickness monitoring gives early detection of IL regrowth.

### Frontier
- **Mueller-matrix imaging ellipsometry** for anisotropic films (2D materials, ferroelectric HfO₂);
- **In-situ real-time ellipsometry** on ALD/ ALE tools for closed-loop cycle count control;
- **IR ellipsometry** for bonding voids and doping; **THz/ picosecond acoustics** for 3D NAND stack thickness uniformity with 100s of layers;
- **AI-based multi-technique fusion** (ellipsometry + XRF + XRR).

### Thickness from phase
For a transparent film the ellipsometric phase advances through $2\\pi$ every
$$\\Delta d=\\frac{\\lambda}{2\\sqrt{n_1^2-\\sin^2\\theta_0}}$$
(the period of thin-film interference), so a single wavelength has a thickness ambiguity beyond this period; spectroscopic measurement resolves the ambiguity by combining many wavelengths. With $\\lambda=633$ nm, $n_1=1.46$ and $\\theta_0=70°$, $\\Delta d\\approx 252$ nm for SiO₂ — films thinner than this are unambiguous, which is why single-wavelength tools sufficed for gate oxides but spectroscopic tools are needed for thick stacks.
Surface roughness and native oxide enter as additional effective-medium layers (Bruggeman), with the correlation between roughness thickness and film thickness being the usual limit on sub-Å accuracy.`
}
});

N({id:'metro-overlay',parent:'metrology',ord:4,title:'Overlay metrology (IBO, DBO, in-device)',short:'Measuring how well layer N sits on layer N-1: 1.5–2 nm overlay budgets and diffraction-based targets.',tags:'overlay metrology image-based IBO diffraction-based DBO µDBO AIM YieldStar Archer TIS WIS target asymmetry computational overlay in-device',
levels:{
simple:`A chip has 80+ patterned layers stacked on top of each other, and each one must line up with the one below it to within a couple of nanometres, about ten atoms. Overlay metrology measures the misalignment between layers, using special alignment marks printed in the gaps between chips or in the chips themselves. Two approaches: take a picture of two nested marks and see if they're centred, or shine light on two stacked gratings and measure the tiny imbalance in the diffracted light. The measured errors are fed back to the scanner to correct the next wafer.`,
grad:`### Why overlay matters
Edge-placement error (EPE) budget includes overlay as a main term. At 3 nm-class nodes overlay specs are ~1.5–2.5 nm (3σ, on-product, all layers) and EUV single-patterning relaxes this slightly; multi-patterning and via-to-metal alignment (critical) are tightest. Errors >~⅓ of half-pitch cause shorts/ opens.

### Target types
- **Image-based overlay (IBO):** box-in-box, **AIM** (advanced imaging metrology) bar-in-bar gratings; optical microscope measures relative centroids at ~±0.1–0.3 nm; large targets (~20–30 µm).
- **Diffraction-based overlay (DBO / µDBO):** two overlaid gratings (+d and −d programmed offsets) in different layers; overlay from the asymmetry of ±1st-order diffraction intensities: $\\mathrm{OV}=d\\,\\dfrac{A_++A_-}{A_+-A_-}$. Targets as small as 4–10 µm; ASML YieldStar, KLA Archer (both IBO/ DBO).
- **In-device/ e-beam overlay:** measure overlay on real product features using SEM (high-voltage BSE imaging through layers) or computational overlay.
- **Computational overlay:** combine sparse measurements with scanner and process-model corrections.

### Error sources
- **TIS** (tool-induced shift: from tool asymmetry; corrected by 0°/180° wafer rotation),
- **WIS** (wafer-induced shift: target asymmetry from CMP/ etch process → apparent overlay),
- Target-to-device difference (targets in scribe lane react differently to etch loading/ CMP than product),
- **Mark asymmetry / wavelength sensitivity** → multi-wavelength recipes; machine-learned target selection.

### Control loop
Scanner overlay correction: per-wafer/ per-field linear (translation, rotation, magnification) and higher-order (HOWA, CPE) corrections from metrology feedback ([[apc-r2r|APC]]). Overlay budgets are shared with scanner matched-machine overlay (MMO ~1.2–1.5 nm for EUV/ DUV immersion).

### Market
KLA (Archer) and ASML (YieldStar, through HMI/ Brion; also scanner-integrated) are the leaders. Others: Nova, Onto and emerging Chinese entrants (Jingce and others; est.).`,
deep:`### DBO signal model
For two gratings with programmed offsets $\\pm d$ and unknown overlay $\\varepsilon$, the first-order diffracted intensity asymmetry is $A_\\pm=I_{+1}-I_{-1}=K(\\varepsilon\\pm d)$ for small offsets (linear regime; $|\\varepsilon\\pm d|\\ll\\Lambda/4$), where $K$ is the overlay sensitivity (dependent on stack, wavelength, polarisation). Then $\\varepsilon=d\\,\\dfrac{A_++A_-}{A_+-A_-}$ independent of $K$ — self-calibrating if linear. Process-induced target asymmetry adds a term $A_0$: $A_\\pm=K(\\varepsilon\\pm d)+A_0$ and thus an error $\\delta\\varepsilon=A_0/K$; reduction by 4-cell (two directions × two offsets), wavelength-diversity selecting recipes with high $K$ and low $A_0/K$ ("stack sensitivity"), and **target design** with segmentation (sub-resolution segments matching device pitch).

### Overlay budget statistics
Total overlay is a quadrature sum $\\sigma_{OV}^2=\\sigma_\\text{scanner}^2+\\sigma_\\text{process}^2+\\sigma_\\text{metrology}^2+\\sigma_\\text{mask}^2$ with each ~1 nm at 3 nm-class: metrology TMU must be <0.3 nm to be a tenth of the budget (TMU $\\le$ 1/3 of precision rule). Per-layer ("intra-field") fingerprints of scanner lens heating and wafer-chuck deformation require dense sampling (~100–300 sites per wafer at few-second per site).

### In-device and e-beam
HV-SEM (landing 10–30 kV) reaches through ≥ 100–500 nm of films with BSE contrast, measuring overlay on cells in real chips including 3D-NAND channel/ slit offsets, bit-line contacts; calibrates optical targets (reducing target-to-device bias), crucial for EUV/ multi-patterning layers.

### Frontier
- **Machine learning on optical scatter data** (Mueller imaging) to infer overlay without gratings;
- **Edge-placement-error metrology** that unifies CD, overlay and roughness into a single EPE metric (e.g. e-beam-based EPE maps);
- **Hybrid-bonding overlay (die-to-wafer, <200 nm) metrology** with IR through-silicon alignment ([[hybrid|hybrid bonding]]).

### Higher-order overlay model
Overlay on a wafer is modelled as a polynomial in position, e.g. at the linear level
$$\\begin{pmatrix}\\Delta x\\\\\\Delta y\\end{pmatrix}=\\begin{pmatrix}T_x\\\\T_y\\end{pmatrix}+\\begin{pmatrix}M_x&-R\\\\R&M_y\\end{pmatrix}\\begin{pmatrix}x\\\\y\\end{pmatrix}+\\text{(higher orders)}$$
with translation $T$, magnification $M$ and rotation $R$ terms, extended to third-order wafer terms and intrafield corrections per exposure. The residual after removing correctable terms is what ultimately sets the overlay budget, and fingerprints from deposition stress or etch loading appear as correctable higher orders if the scanner has enough actuators.`
},
policy:{who:`KLA (Archer; leading in IBO), ASML (YieldStar/ HMI optical and e-beam; strong in DBO and scanner-integrated); Nova and Onto in niche segments.`,choke:`Overlay metrology is tightly coupled to scanner platforms and process control software; two firms supply the leading-edge overlay.`,china:`Chinese overlay metrology is in early stages (Jingce, Skyverse programmes; est.); relies on imports for advanced nodes.`,controls:`Overlay/ metrology equipment is covered under BIS and Dutch controls in specific parameter ranges (e.g. overlay accuracy thresholds in Oct 2023 / Dec 2024 updates); exact thresholds change with each rule revision.`}
});

// ---------- Inspection ----------
N({id:'insp-optical',parent:'inspect',ord:1,title:'Brightfield vs darkfield wafer inspection',short:'Optical inspectors find 10–20 nm defects by comparing die images (BF) or collecting scattered light (DF).',tags:'brightfield darkfield wafer inspection KLA 29xx 39xx Surfscan broadband plasma DUV die-to-die scattering Rayleigh d^6 Applied Enlight',
levels:{
simple:`To find a defect, the inspector scans the whole wafer with a laser or lamp and looks for anything unusual. In brightfield, it takes pictures of neighbouring chips that should be identical and flags where they differ, like a spot-the-difference puzzle at 300 million pixels per second. In darkfield, the tool aims light so that a perfectly smooth surface reflects away from the detector, so only defects that scatter light show up as bright dots against a black background. Brightfield is good at finding pattern defects such as bridges and breaks; darkfield is better and faster at finding particles.`,
grad:`### Brightfield (BF)
Illumination and collection through the same objective (like a microscope); the detector sees specular reflection. **Die-to-die/ die-to-database** image comparison of patterned wafers using broadband DUV sources (e.g. plasma source with 190–400 nm, pixel size 20–50 nm) to find pattern defects: bridges, opens, residuals, CD variations. Sensitivity depends on resolution, wavelength, pixel noise and **nuisance** (process noise: LER, grain, color variation) suppression.

### Darkfield (DF)
Illuminate at oblique incidence (or by a laser line) and collect scattered light outside the specular cone; smooth surfaces scatter little. Excellent for **unpatterned** wafer inspection (bare, film-coated) at ~100–200 wafers per hour with sensitivity to ~15–20 nm particles; also patterned wafer DF for particles and large defects at high throughput (KLA 2xxx/ Surfscan SP, Applied/ Hitachi tools).

### Rayleigh scattering
For defect size $d\\ll\\lambda$: scattered power $\\propto d^6/\\lambda^4$. So halving the defect size lowers signal 64×, a brutal law that is the root of the optical-inspection cliff at <20 nm and pushes toward shorter wavelengths (DUV 193/ 213/ 266 nm).

### Inspection strategy
- **Layer-by-layer monitoring** at critical steps (post-etch, post-CMP, post-litho, post-clean).
- **Defect review** by SEM (ADC: automatic defect classification) to classify killer vs nuisance.
- **Sampling plans** (e.g. 3–5 wafers/ lot × key layers), Pareto and **kill-ratio** to link defects to yield ([[ymodel|yield models]]).
- **Inline monitors** on bare wafers (haze/ roughness, SP7) for incoming material and chamber monitoring.

### Players
KLA (>50% of wafer inspection market, est.; 29xx/ 39xx BF, Surfscan SP DF), Applied Materials (Enlight BF; also e-beam), Hitachi High-Tech (DF/ BF), Lasertec (EUV mask blanks, actinic inspection), ASML/ HMI (e-beam). China: Skyverse, Dongfang Jingyuan, Jingce.`,
deep:`### Signal-to-noise
For a defect with scattering cross-section $\\sigma_s(d,\\lambda)$ and illumination irradiance $E$, photon count at detector $N_s=\\eta\\,\\sigma_s E\\,t_\\text{pixel}\\Omega/(\\ldots)$; the shot-noise-limited SNR $=N_s/\\sqrt{N_s+N_b}$ where background $N_b$ includes pattern/ roughness scatter. Because pattern scatter is far larger than defect scatter at sub-20 nm, BF subtracts the reference die image (coherent cancellation), leaving residual from process variation: **noise floor** set by wafer-level patterns not by photon statistics. Throughput trade: $\\mathrm{SNR}\\propto\\sqrt{t}$, so doubling sensitivity needs 4× time (or 4× light).

### Optical design
Wavelength: $\\lambda$ down to 193 nm ($\\mathrm{NA}\\sim0.9$) to resolve patterns of 20–40 nm pitch and enhance scattering; **spectral selectivity/ multiple modes** (polarisation, angle, apodisation Fourier filtering in the pupil, "channel" modes) tune sensitivity versus nuisance. Broadband plasma sources (laser-sustained plasma, LSP; ~100+ W in-band) from Energetiq/ KLA support multiple channels.

### Nuisance vs defect of interest (DOI)
Defect-detection performance defined by ROC: capture rate for DOI vs nuisance rate. Recipe tuning optimises threshold per region (care areas defined from design: "design-based inspection"). **Machine learning classifiers** on optical patch images reduce nuisance by >10×.

### Sensitivity wall and EUV
EUV stochastic defects (missing contacts, micro-bridges) occur at $10^{-9}$–$10^{-6}$ per feature — requires ~ 10¹¹–10¹³ features inspected — needs high-throughput e-beam ([[insp-ebeam|e-beam]]) or high-sensitivity optical, with statistical early-warning (monitor via LER, CD distribution tails).

### Frontier
- **Actinic EUV mask inspection** (Lasertec at 13.5 nm; KLA/ Zeiss EUV mask tools);
- **Infrared inspection** for hybrid-bonding voids and TSV defects;
- **Multi-pixel/ lock-in** schemes, deep-UV laser (193 nm) darkfield with polarised-pupil engineering, and AI-in-the-loop 'recipe synthesis'.

### Sensitivity scaling
Combining the Rayleigh scattering law with shot noise, the minimum detectable defect size at fixed false-alarm rate scales as
$$d_\\text{min}\\propto\\left(\\frac{\\lambda^4\\,\\sqrt{N_b}}{\\eta\\,E\\,t}\\right)^{1/6}$$
so a factor 10 improvement in photon budget buys only a $10^{1/6}\\approx1.5\\times$ reduction in detectable size, and a 2× shorter wavelength gives $2^{4/6}\\approx1.6\\times$. This weak scaling is why optical inspection has hit a wall and why e-beam is needed for the smallest defects.`
},
policy:{who:`Patterned-wafer optical inspection: KLA (clear leader; est. >50% of wafer inspection), Applied Materials (second in some segments), Hitachi High-Tech; mask: Lasertec, KLA, ZEISS.`,choke:`KLA's 193/ 266 nm broadband tools with ML-based nuisance suppression have no peer; plasma illumination sources and DUV optics are specialised.`,china:`Chinese optical inspection tools (Skyverse, Jingce, others) are in qualification for ≥28 nm layers (est.); inspection localisation low (est. single to low double digits %).`,controls:`BIS rules since Oct 2022/2023 list inspection tools (patterned wafer inspection with sensitivity thresholds) under 3B001/ 3B991; Dutch/ Japanese controls apply to similar tools. China is KLA's large market (33% of revenue in FY2025 and 43% in FY2024, per its 10-K).`}
});

N({id:'insp-ebeam',parent:'inspect',ord:2,title:'E-beam inspection and voltage contrast',short:'Scanning electron beams reveal buried opens and shorts via charging contrast, at 1000x lower throughput than optics.',tags:'e-beam inspection voltage contrast EBI multi-beam HMI ASML eScan Applied PROVision Hitachi defect review SEM EUV stochastic',
levels:{
simple:`Light can't see everything. Some defects, for example a break in a buried wire or a missing contact deep in a stack, have almost no optical signature. An electron beam can find them because a wire that's electrically connected to the substrate looks different, brighter or darker, than one that's cut off and has gathered charge. Scanning a wafer with an electron beam this way is far slower than with light, so fabs use it selectively: to find the rarest, most important defects in new processes, and to examine suspicious spots first flagged by optical tools.`,
grad:`### Voltage contrast (VC)
Under e-beam bombardment, floating conductors charge positively or negatively (depending on landing energy and secondary-electron yield) while grounded ones don't. Secondary-electron intensity differs, so **open** contacts/ vias appear dark (positive-mode) and **shorted** nodes bright — detects electrical defects invisible optically, including at lower BEOL layers (through a few layers with high-energy mode).

### Modes
- **Physical defect inspection** (high-resolution, low-voltage), sub-10 nm sensitivity but small field of view.
- **Voltage-contrast inspection** with larger pixel (10–50 nm) at high beam current.
- **Defect review SEM (DR-SEM):** zoom into optical-inspection coordinates for ADC classification — mainstay of fab defect-engineering. (Applied SEMVision, Hitachi, KLA eDR.)

### Throughput challenge
Single-beam e-beam inspection scans ~ cm²/hour; optical ~ 100 cm²/second equivalents. Hence multi-beam systems (ASML/HMI eScan: 9–25 beams, now up to 100+ in concepts), higher-current sources, and smart sampling (care areas, design-guided, hotspot inspection).

### Uses
- **EUV stochastics:** detecting missing/ merged contacts after litho/ etch with probability $10^{-9}$.
- **Early learning of new process:** killers from etch or CMP (e.g. via-to-metal opens, partial fills, liner gaps).
- **Process-window qualification (PWQ) / FEM wafers:** pattern fails vs focus/ dose.
- **Gate-all-around/ nanosheet inner defects:** often TEM validation plus high-voltage e-beam.
- **Hybrid-bonding voids** (IR + acoustic better).

### Vendors
ASML (HMI: eScan series; strongest in e-beam inspection), Applied Materials (PROVision, with Cold Field Emission), KLA (eSL10 e-beam patterned wafer defect inspection; eDR7380 review), Hitachi High-Tech, Dongfang Jingyuan (DJEL) in China.

### Throughput comparison
A single-beam e-beam scans ~10–100 cm²/h at high resolution versus ~100 wafers/hour for optical, so inspecting one full 300 mm wafer (707 cm²) at 20 nm pixels takes days; multi-beam tools and sparse sampling bring this to hours.`,
deep:`### Charging physics
Net charging depends on total electron yield $\\sigma_t(E)=\\delta+\\eta$ (SE + backscatter). For $\\sigma_t>1$ (between $E_1\\approx$ 100–300 eV and $E_2\\approx$ 1–3 keV for oxides), surfaces charge positive; for $\\sigma_t<1$ negative. In positive-mode, floating metal rises to a few volts, retarding low-energy SEs (they cannot leave) → dark. Grounded features stay at 0 V → bright. The potential evolves as $C\\,dV/dt=I_b(1-\\sigma_t(E,V))-V/R_\\text{leak}$, so the contrast depends on beam current, dwell time, leakage resistance $R_\\text{leak}$ and capacitance $C$ of the floating node. Defects like partial opens with $R>10^{9}$ Ω show contrast; sub-GΩ leaks do not, which limits VC to hard failures (soft opens need electrical test).

### Multi-beam architecture
HMI's multi-beam (MB) system uses one source with beamlet array via micro-lens/ aperture array; each beamlet has its own detector (secondary column); cross-talk and beam-to-beam uniformity limit performance. Throughput $\\propto N_\\text{beams}\\times I_b\\times$ pixel rate with current per beamlet ~ 1–5 nA; Coulomb interactions (Boersch effect) degrade resolution at high currents ($d_\\text{blur}\\propto I^{?}$). 

### Statistical requirements
Detecting a failure probability $p$ with confidence $1-\\alpha$ requires $N>\\ln(1/\\alpha)/p$ features sampled; for $p=10^{-9}$, 95% confidence needs $3\\times10^{9}$ contacts, 1 wafer holds $10^{10}$–$10^{11}$ contacts; at 100 Mpix/s per beam this takes hours, so multi-beam (~100 beams) and sparse sampling are imperative.

### Frontier
- **Design-aware hotspot sampling and ML defect classification;**
- **Voltage-contrast with pulsed beams/ photon-assisted VC** for sub-surface leaks;
- **Low-energy, ultra-high-resolution EUV-resist metrology** and **e-beam inspection for backside-power nano-TSV alignment** ([[bspdn|BSPDN]]).

### Scan-rate limit
The pixel rate for an e-beam tool is bounded by shot noise: with beam current $I$, dwell time $\\tau$ per pixel and secondary-electron collection efficiency $\\eta_c$, the pixel signal is $N=\\eta_c\\,\\delta\\,I\\tau/e$, and the pixel rate is $f=1/\\tau$. For $N\\approx 100$ detected electrons, $\\delta\\eta_c\\approx0.3$ and $I=1$ nA this gives
$$f=\\frac{\\delta\\,\\eta_c\\,I}{e\\,N}=\\frac{0.3\\times10^{-9}}{1.6\\times10^{-19}\\times100}\\approx 19\\ \\text{Mpixel/s per beam}$$
so a wafer of $2\\times10^{12}$ pixels (20 nm pixels over 707 cm²) needs about $10^{5}$ s for one beam, i.e. over a day, which quantifies why 100-beam systems are being developed.`
},
policy:{who:`E-beam inspection: ASML (HMI; leader in multi-beam EBI), Applied Materials, KLA, Hitachi High-Tech; review SEM: Applied, Hitachi, KLA.`,choke:`Electron optics and detector know-how restricted to a handful of firms; HMI's eScan is the only multi-beam product in volume.`,china:`Dongfang Jingyuan (DJEL) develops e-beam inspection/ CD-SEM; domestic e-beam inspection is early (est.).`,controls:`E-beam inspection/ review tools meeting resolution thresholds are controlled via BIS (3B001/3B991) and Dutch rules; exact entries change with rule revisions.`}
});

// ---------- Process control ----------
N({id:'apc-r2r',parent:'yield',ord:5,title:'Advanced process control & run-to-run control',short:'Feedback and feedforward loops adjust the next wafer or lot recipe using the last measurement, and hold process drift in a nanometre band.',tags:'APC advanced process control run-to-run R2R EWMA virtual metrology feedforward feedback FDC controller drift context',
levels:{
simple:`Every machine in a fab drifts: chambers get dirty, lamps age, pads wear. Rather than waiting for wafers to go out of spec, the fab measures a few wafers after each step and automatically adjusts the next lot's recipe to cancel the drift, the way a thermostat nudges your heating when the room cools. Measurements from earlier steps are also fed forward: if the films came out thick, the next etch time is lengthened. This run-to-run control is why chips with thousands of steps can still come out at nanometre precision.`,
grad:`### Concept
**Run-to-run (R2R)** control updates recipe parameters $u$ between runs to keep an output $y$ on target $T$ given drift and disturbances. Basic model: $y_k=a_k+b\\,u_k$ with slope $b$ (from DOE or historical data) and intercept $a_k$ drifting. Estimating the intercept by **EWMA**:
$$\\hat a_k=\\lambda\\,(y_{k-1}-b\\,u_{k-1})+(1-\\lambda)\\hat a_{k-1},\\qquad u_k=\\frac{T-\\hat a_k}{b}$$
with $0<\\lambda\\le1$ trading noise filtering (small $\\lambda$) vs responsiveness (large). Double EWMA tracks linear drift (e.g. pad wear, chamber seasoning).

### Where used (typical knobs)
| Step | Controlled output | Knob |
|---|---|---|
| Lithography | overlay, CD | scanner corrections, dose, focus |
| Etch | CD, depth | etch time, bias power, gas ratio |
| CMP | removal, thickness | polish time, zone pressures |
| Deposition (CVD/ALD) | thickness | time, cycle count |
| Implant/ anneal | $R_s$ | dose, temperature |

### Feedforward
Use upstream measurements (e.g. incoming film thickness, post-litho CD) to set downstream recipe: etch trim time adjusted for resist CD; CMP time for incoming oxide thickness; implant for gate length.

### Virtual metrology (VM)
Predict wafer-level results from equipment sensor traces (FDC data), allowing 100% 'measurement' and control of un-measured wafers; ML models (PLS, gradient boosting, neural nets) trained on sampled physical metrology.

### Context-aware control
Controllers keyed to **context** (tool, chamber, product, layer, reticle) so each "thread" has its own state; mixed-product fabs have thousands of threads — sparse data per thread demands hierarchical/ pooled estimators (Bayesian priors).

### Benefits
Cp/Cpk improvement 30–100% (variance reduction), lower scrap, less monitor-wafer use, faster qualifications, and **tool matching** (chambers drifted to same results). Ties directly to yield ([[ymodel|yield models]]).

### Software/ vendors
Applied Materials (SmartFactory, E3), PDF Solutions, Onto (Control & Yield), Siemens/ Camstar, Synopsys; foundries run proprietary in-house APC (TSMC's "Smart Manufacturing").`,
deep:`### Stability and optimal filter
For $y_k=a_k+bu_k+\\varepsilon_k$ with $a_k$ random walk ($a_k=a_{k-1}+\\eta_k$), the optimal minimum-variance estimator is the Kalman filter whose steady-state gain equals the EWMA weight $\\lambda^*$: $\\lambda^*=\\dfrac{-q+\\sqrt{q^2+4q}}{2}$ with $q=\\sigma_\\eta^2/\\sigma_\\varepsilon^2$ (signal-to-noise ratio of drift to measurement noise). Closed-loop output variance: $\\sigma_y^2=\\sigma_\\varepsilon^2\\,\\dfrac{2}{2-\\lambda}\\left(1+\\ldots\\right)$-type formula for EWMA; for pure noise (no drift) a controller with $\\lambda=1$ doubles variance (over-control), which is why one must not chase noise ("tampering": Deming's funnel experiment). If the model gain $\\hat b$ differs from true $b$: stability requires $0<b/\\hat b<2/\\lambda-1$ (for single-EWMA). Metrology delay of $d$ runs reduces allowed $\\lambda$ (stability bound $\\lambda<\\ldots$ shrinks with $d$).

### Multivariate and MIMO
Multi-input multi-output control for overlay (many parameters: translation, rotation, magnification, higher-order scanner knobs) uses model-predictive control (MPC) with constraints on actuator ranges, solving least-squares per lot: $\\min_u\\|y-Gu\\|^2+\\mu\\|u-u_{k-1}\\|^2$ (regularisation for actuator smoothness).

### Metrology sampling vs control
Information-theoretic sampling: skip rates (measuring 1 in $n$ wafers) increase effective delay; optimal sampling uses VM to supply surrogate measurements with error $\\sigma_\\text{VM}$ blending with real measurements via Kalman updates.

### Frontier
- **Reinforcement-learning and Bayesian optimisation** for recipe tuning in high-dimensional etch/ depo;
- **Physics-informed digital twins** (plasma/ feature-scale) in the loop for in-situ actuator control (e.g. real-time bias adjustment during etch);
- **Closed-loop in-situ control for ALE/ ALD cycle-count** and **cross-fab data sharing with privacy** (federated learning across tool vendors and fabs).

### Output variance under EWMA control
With drift modelled as a random walk and measurement noise, the steady-state output variance of an EWMA run-to-run controller is
$$\\sigma_y^2\\approx\\sigma_\\varepsilon^2\\left[1+\\frac{\\lambda}{2-\\lambda}\\right]+\\frac{\\sigma_\\eta^2}{\\lambda\\,(2-\\lambda)}$$
(the first term is noise amplification, the second is drift tracking error), which has its minimum near the Kalman gain $\\lambda^*$; the practical lesson is that over-tuning $\\lambda$ amplifies noise while under-tuning lets drift accumulate.

In practice controllers also include bounds on actuator moves per run and "tampering" guards, so one bad metrology point cannot throw the next lot far off target.`
}
});

N({id:'spc-control',parent:'yield',ord:6,title:'Statistical process control & fault detection',short:'Control charts, Cpk and multivariate FDC catch excursions before they cost a lot of wafers.',tags:'SPC control chart Shewhart Cpk Western Electric Nelson rules CUSUM EWMA FDC fault detection classification Hotelling T2 PCA OCAP excursion',
levels:{
simple:`Statistical process control is the fab's early-warning system. Each key measurement, such as film thickness or line width, is plotted on a chart with upper and lower limits calculated from the process's own normal variation. If a point lands outside the limits, or several points drift the same way, an alarm goes off and the machine is paused before it ruins more wafers. Modern fabs also watch hundreds of equipment sensor signals at once, with computers spotting patterns that no human could, so problems are caught often before the wafers themselves show anything wrong.`,
grad:`### Shewhart control charts
For a stable process with mean $\\mu$ and std $\\sigma$, plot subgroup means $\\bar x$ against **control limits** $\\mu\\pm3\\sigma/\\sqrt n$ (false-alarm rate ~0.27% per point for normal data). Chart types: $\\bar X$–$R$/ $S$ (mean and range/ std), individuals (I-MR) for single-wafer data, $p$/ $c$ charts for defect counts.

### Run rules
**Western Electric / Nelson rules** flag non-random patterns: one point beyond 3σ; 2 of 3 beyond 2σ; 4 of 5 beyond 1σ; 8 consecutive on one side of the centreline; 6 trending; alternating. More sensitive to small shifts: **EWMA** and **CUSUM** charts (detect 0.5–1σ shifts in 5–10 samples vs ~44 for Shewhart).

### Capability indices
$C_p=\\dfrac{USL-LSL}{6\\sigma}$, $C_{pk}=\\min\\!\\left(\\dfrac{USL-\\mu}{3\\sigma},\\dfrac{\\mu-LSL}{3\\sigma}\\right)$. Fabs target $C_{pk}\\ge1.33$ (4σ) for key parameters, 1.67+ for critical; an automotive fab pursues ppb defect rates ("zero defect").

### Fault detection and classification (FDC)
Tools output 100s–1000s of sensor traces (RF power, pressure, temperature, gas flows, motor currents, OES). FDC compresses trace summaries (mean, max, slope per step) and applies univariate limits plus **multivariate** methods:
- **PCA** with Hotelling's $T^2$ (variation within model) and $Q$/ SPE (deviation from model);
- **PLS**, one-class SVM, autoencoders for anomaly detection;
- **Classification** to identify probable root cause (e.g. leak, RF match, MFC drift).

### Excursion management
When an out-of-control (OOC) event occurs: **OCAP** (out-of-control action plan) defines holds, containment (which lots touched the tool since last good point), disposition (rework, scrap, release with test), and corrective action; high-volume fabs have automated lot-hold in MES with root-cause linking ([[apc-r2r|APC]], [[fab-amhs|MES]]).

### Why it is tough
Process drift, non-normal distributions, autocorrelated data (violating Shewhart assumptions), huge numbers of charts (>100k) → need ML-based prioritisation to reduce alarm fatigue, and **sampling plans** consistent with cost of metrology.`,
deep:`### Average run length analysis
For a Shewhart $\\bar X$ chart with 3σ limits, $\\text{ARL}_0=1/\\alpha=370$; after a mean shift $\\delta\\sigma$ the detection probability per sample $\\beta(\\delta)=\\Phi(-3+\\delta\\sqrt n)+\\Phi(-3-\\delta\\sqrt n)$ and $\\text{ARL}_1=1/\\beta$. For $\\delta=1,n=1$: $\\text{ARL}_1\\approx 44$. EWMA with $\\lambda=0.2$, $L=2.86$ achieves $\\text{ARL}_1\\approx 11$ for $\\delta=1$ at ARL$_0$=370. CUSUM $S_k=\\max(0,S_{k-1}+x_k-\\mu_0-K)$ with $K=\\delta/2$ is optimal for detecting a specified shift (Page, Lorden).

### Multivariate monitoring
PCA model $X=TP^T+E$; $T^2=\\mathbf t^T\\Lambda^{-1}\\mathbf t\\sim\\dfrac{A(n^2-1)}{n(n-A)}F_{A,n-A}$ gives control limit for $A$ retained components; SPE $Q=\\|\\mathbf e\\|^2$ with Jackson–Mudholkar limit. Contribution plots attribute alarms to individual sensors. Nonstationary data (seasoning, maintenance cycles) require adaptive/ recursive PCA or state-conditioned models per maintenance phase.

### False alarms and statistical power
With $m$ independent charts at 3σ, expected false alarms per time $=0.0027m$; for $m=10^5$ that is ~270 per sampling instance; so fabs use hierarchical monitoring (key parameter charts only alarm; others advisory), multiple-testing corrections (Bonferroni/ FDR) and automatically ranked alerts (Bayesian posterior of true fault).

### Yield linkage
Cpk relates to defect parts-per-million: Cpk 1.33 → ~63 ppm per side at normal; but yield effects arise from many parameters each near-threshold: system yield $\\approx\\prod_i\\Phi(3C_{pk,i})$. With 1000 independent critical parameters at Cpk = 1.33, ~6% total fallout from parametrics — motivating Cpk ≥ 1.67 on the many.

### Frontier
- **Deep learning on raw time series** (CNN/ transformer-based anomaly detection) with explainability for fab engineers;
- **Causal discovery** to find root-cause across multi-tool, multi-step data (wafer genealogy);
- **Real-time excursion containment** using VM to decide whether 'between-measure' wafers are safe.

### Capability and defect rate
For a normally distributed parameter with capability index $C_{pk}$ (nearest limit), the fraction outside the nearer specification limit is
$$p=\\Phi(-3C_{pk})$$
so $C_{pk}=1.0\\to1350$ ppm, $1.33\\to32$ ppm, and $1.67\\to0.3$ ppm per side. With a 1.5σ long-term drift allowance (the "six-sigma shift") these become 66,800, 6,210 and 233 ppm for 3σ, 4σ and 5σ respectively, which is why fabs demand margins well above 1.33 for parameters shared by many wafers.`
}
});

// ---------- Vendors ----------
N({id:'equip-vendors',parent:'fab',ord:20,title:'Wafer-fab equipment: who sells what',short:'A USD 100B+ market where five or six firms control most of the money and each process step has 2–4 credible suppliers.',tags:'WFE wafer fab equipment market share vendors Applied Lam TEL KLA ASML ASM Kokusai Screen Axcelis Naura AMEC SEMI',
levels:{
simple:`Chipmaking machines are made by a surprisingly small number of companies. A handful of firms (ASML in Europe; Applied Materials, Lam Research and KLA in the US; Tokyo Electron in Japan) sell most of the equipment in a fab, and for many individual steps only two or three companies can supply a production-worthy tool. China is working to build its own versions of each machine type, with the most progress in etch, deposition and cleaning, and the least in lithography.`,
grad:`### Market size
TechInsights estimated the 2025 IC manufacturing equipment market (all categories) at about USD 136B, up ~13% on 2024, with ASML the largest supplier (~USD 27.5B); wafer-fab equipment (WFE) accounted for most of the increase. AI-driven leading-edge logic, HBM/ DRAM and advanced packaging drove demand; China was the largest single regional market in 2024–2025 at roughly a third of many Western vendors' sales (company filings), falling gradually.

### Segment map
| Segment | Leading suppliers (approximate) |
|---|---|
| Lithography | ASML (EUV monopoly), Nikon, Canon; SMEE (China) |
| Etch | Lam, TEL, Applied, Hitachi High-Tech; AMEC, Naura |
| Deposition (CVD/ PVD/ ALD/ epi) | Applied, Lam, TEL, ASM, Kokusai; Naura, Piotech, AMEC |
| CMP | Applied, Ebara; Hwatsing |
| Clean | SCREEN, TEL, Lam, SEMES; ACM Research, Naura, Kingsemi |
| Coater/ developer (track) | TEL (dominant, esp. EUV), SCREEN, SEMES; Kingsemi |
| Ion implant | Applied, Axcelis, SEN; Kingstone, CETC |
| Thermal/ anneal | Kokusai, TEL, ASM, Applied, SCREEN; Naura |
| Process control (inspection/ metrology) | KLA (~50%+ est.), Applied, Hitachi High-Tech, Nova, Onto, ASML (HMI) |
| Test/ assembly | Advantest, Teradyne, Disco, BESI, ASMPT, Kulicke & Soffa |

### Concentration
The top five (ASML, Applied, Lam, TEL, KLA) account for roughly 70% of WFE spending (est.). Profit pools shift between steps: EUV and deposition/ etch intensity per wafer rises with 3D devices (GAA, 3D NAND, DRAM stacking), while patterning increasingly is etch/ dep rather than litho alone.

### Trends
- **Etch/ dep intensity** grows (multi-patterning, HAR, GAA, CFET).
- **Platform integration** (multi-chamber clusters with in-vacuum transfer; Applied's "Materials Engineering" platforms).
- **Services/ spares revenue** 20–25%+ of vendor sales, making installed base a moat (and a geopolitical lever, as service can be cut).
- **Localisation** in China with domestic vendors rising ([[equip-china-vendors|Chinese vendors]]), and **export controls** shaping addressable market ([[equip-export-controls|controls]]).

See vendor profiles: [[equip-amat|Applied]], [[equip-lam|Lam]], [[equip-tel|TEL]], [[equip-kla|KLA]], [[equip-asm-kokusai|ASM & Kokusai]], [[equip-screen-axcelis|SCREEN & Axcelis]].`,
deep:`### Why concentration persists
Tool development costs: a new etch/ deposition platform costs ~USD 0.5–2B to develop and qualify (est.), with 3–5 year process-of-record cycles at fabs; fabs co-develop with 1–2 vendors per step, then **lock in recipes**. Switching cost = re-qualifying hundreds of recipes (PORs) and yield learning; this gives incumbents durable shares: market share drifts ~1–2 points per year at most.

### Economics
Vendor gross margins of 45–60% (KLA ~60+%, Lam ~ 48–50%, Applied ~ 47–49%, per recent filings), R&D 11–16% of sales. Capex intensity of fabs: equipment is ~70–80% of fab capex; WFE-to-revenue ratio for foundries ~ 30–35%.

### Learning and scale
Equipment productivity (cost per wafer pass) improves by ~ 10%/ year through throughput, uptime, yield; but leading-edge steps (EUV, HAR etch) have cost per layer rising. **Installed base** of ~ 100k+ chambers (Applied) generate data for ML-based predictive maintenance.

### Cyclicality
WFE growth is cyclic with memory capex; a downturn in 2023, recovery in 2024 and strong AI-driven growth in 2025, with demand from memory (HBM) and leading-edge foundry. Equipment lead times 6–18 months (EUV 12–18 months+) induce bullwhip.

### Frontier
- **AI-optimised tool design** and fab 'self-driving' operation;
- **Disaggregated chambers / modular platforms** to reduce footprint and cost;
- **Backside/ hybrid bonding/ advanced packaging equipment** (Besi, Applied-Besi stake ~9% (2025), TEL, EVG, Suss) as growth segments.

### Concentration and cost of ownership
Market concentration is commonly measured by the Herfindahl–Hirschman index
$$\\mathrm{HHI}=\\sum_i s_i^2$$
(shares $s_i$ in percent); a step with shares of 50/30/15/5 has HHI $=3{,}650$, i.e. a highly concentrated market by antitrust convention (above 2,500). Fabs judge competing tools by cost of ownership per wafer-pass,
$$\\mathrm{CoO}=\\frac{F+V}{T\\,U\\,Y_\\text{tool}}$$
with fixed cost per hour $F$ (depreciation, floor space, service), variable cost $V$ (consumables, utilities), throughput $T$ in wafers per hour, uptime $U$ and tool yield $Y_\\text{tool}$. A 5% throughput or uptime gain therefore equals a 5% price cut on the fixed-cost part, which is how incremental tool improvements are monetised.`
}
});

N({id:'equip-amat',parent:'equip-vendors',ord:1,title:'Applied Materials',short:'The broadest WFE portfolio: deposition, etch, CMP, implant, e-beam inspection, and integrated platforms.',tags:'Applied Materials AMAT Endura Centura Producer Reflexion VeritySEM Sculpta Viva Kinex China revenue',
levels:{
simple:`Applied Materials, based in Santa Clara, is the world's largest maker of tools for chip fabs by breadth. Its machines deposit thin films, etch, polish, implant ions and inspect wafers. Its distinctive strength is "integration": linking several process chambers in one vacuum cluster so wafers never touch air between steps, which matters when layers are only a few atoms thick. Roughly a third of its revenue comes from China.

Because its tools touch almost every layer of a chip, its sales are an indicator of the whole industry's health.`,
grad:`### Profile
- **Revenue:** ~ USD 28B in fiscal 2025 (year ended Oct 2025; company filings), of which Semiconductor Systems is ~ three-quarters; China roughly 30% of revenue (declining from higher peaks).
- **Segments:** Semiconductor Systems; Applied Global Services (AGS; recurring service/spares); Display.

### Key product lines
- **Deposition:** Endura (PVD, integrated Cu/ Co/ Ru metals, ALD), Producer (PECVD), Centura (epi, low-k, etch), Olympia ALD, Ioniq/ Volta CVD metals. 
- **Epi:** Centura Epi, Xtera (GAA epi/ void-free gap-fill).
- **Etch:** Sym3 (conductor, Cu etch-back), Centris (conductor), Sculpta (pattern-shaping, reduces EUV double-patterning), Producer Selectra (selective etch).
- **CMP:** Reflexion LK Prime, with the broadest share.
- **Ion implant:** VIISta/ Varian lineage (market leader).
- **Process control:** VeritySEM CD-SEM, SEMVision review, Enlight (BF optical).
- **Advanced packaging:** Kinex hybrid bonding (with Besi stake ~9%), Producer PECVD for dielectrics.
- **Annealing/ RTP:** Vantage Radiance/ Astra.

### Strategy
Co-optimised "Materials Engineering" for GAA, backside power, DRAM 3D, high-NA transition, with in-vacuum integrated process sequences (e.g. Endura Ioniq metals), selective deposition and removal. Services capture ~25%+ of revenue (est.).

### Policy exposure
BIS rule changes shaped China sales: Applied has disclosed revenue and margin impact from Oct 2022/2023/Dec 2024 rules and from the **Sept 2025 "affiliates" rule** (suspended in Nov 2025; the suspension was extended to 10 Jan 2027). A US subpoena/ investigation on shipments to SMIC via Korea (reported 2023–2025) was disclosed in filings.

### Where Applied leads
Estimated leadership positions: #1 in PVD, CVD for metals and dielectrics, CMP, ion implant and e-beam review; co-leader with ASM in epitaxy; strong in selective etch for GAA. Sales mix is roughly 40–45% foundry/logic, 30–35% DRAM and ~10–15% NAND/other in recent years (est.).`,
deep:`### Technology differentiation
Applied's moat is breadth + in-vacuum integration (e.g. TaN/ Co/ Cu seed in one platform; selective Ru/ Co fills; epi + selective etch for GAA S/D; Ioniq PVD with HiPIMS Ta). Platform "mainframes" with 6–12 chambers share transfer robots and vacuum, giving CoO benefits via parallel processing and small footprint; integrated metrology (in-line OES, eddy-current, optical). The ability to cycle deposition/ etch/ anneal in one environment suppresses oxidation of reactive films (e.g. Ru, Co, Mo) — a physical rationale: native oxide formation on a clean metal surface in $10^{-7}$ Torr air-equivalent vacuum takes ~hours, versus seconds in atmospheric exposure ($\\sim 1$ L = $10^{-6}$ Torr·s gives a monolayer-scale at sticking 1).

### Financial structure
Gross margin ~ 47–49% (FY2025), operating margin ~ 28–30%; capital return through buyback; R&D ~ USD 3.3B (est.). AGS provides ~ 20–25% of revenue with higher margin and stability.

### Competitive dynamics
- vs Lam: overlapping in etch/ dep; Lam leads in NAND etch/ W/Mo fill; Applied in logic metals/ epi/ implant/ CMP.
- vs TEL: overlap in etch/ dep; TEL leads track, furnace share; 
- vs KLA: Applied in e-beam and BF optical.
- vs Naura/ AMEC: in China, price-competitive domestic tools at mature nodes.

### Frontier
Selective deposition (ASD) and etch ([[asd-area-selective|ASD]]), Mo/ Ru metallisation, backside power ([[bspdn|BSPDN]]) enabling tools, hybrid bonding, panel-level packaging, and AI-driven recipe optimisation (Applied's SmartFactory software).

### Where the money goes
Applied reports R&D near 11–12% of revenue and is investing in a large collaborative R&D centre (EPIC, Silicon Valley) to co-develop with customers earlier in the roadmap and shorten the time from process invention to volume. The business has high operating leverage: with gross margin near 48%, a 10% change in revenue moves operating income by roughly 20%, which is why China export-control shifts show up strongly in earnings.`
},
policy:{who:`Applied is #2 WFE vendor overall (behind ASML in 2025 per TechInsights, est.), #1 in PVD, CVD, epi (with ASM), CMP, implant.`,choke:`In-vacuum integrated Cu/ Co/ Ru metallisation, PVD, and implant are largely Applied-dominated for logic.`,china:`China ~30% of FY2025 revenue (company); Chinese fabs are major customers; domestic substitutes (Naura PVD/ CMP-Hwatsing) are targeting Applied's installed base.`,controls:`Subject to BIS EAR (including FDPR), Entity List restrictions, and licence requirements for advanced nodes; the US Dept. of Commerce investigation into shipments to SMIC (reported); Sept 2025 affiliates rule (suspended Nov 2025; extended to 10 Jan 2027, per reports) could have broadened exposure.`}
});

N({id:'equip-lam',parent:'equip-vendors',ord:2,title:'Lam Research',short:'The etch and deposition specialist, dominant in 3D NAND (HAR etch, W/Mo fill) and growing in GAA and advanced packaging.',tags:'Lam Research Kiyo Flex Vector Altus Striker Sabre Akara Cryo 3.0 Aether dry resist NAND China revenue',
levels:{
simple:`Lam Research, based in Fremont, California, is best known for etching: carving the incredibly deep, narrow holes that give 3D NAND flash its hundreds of layers. It also deposits tungsten and copper and cleans wafers. Its fortunes track memory spending closely, and as chips go from flat to vertical structures, etching and depositing become a bigger share of the cost of a fab.

Because each extra layer in a memory chip means another deep etch and another film deposition, Lam benefits directly as memory makers add layers.`,
grad:`### Profile
- **Revenue:** ~ USD 18B in fiscal 2025 (year ended June 2025; company filings), with China around one-third of revenue (declining from a 40%+ peak).
- **Segments:** Systems; Customer Support Business Group (CSBG) (~ 30%+ of revenue).

### Key product lines
- **Etch:** Flex (CCP dielectric, HAR), Kiyo (ICP conductor), Vantex (dielectric HAR for NAND), Akara (conductor, GAA), Syndion (TSV/ deep silicon), Cryo 3.0 (cryogenic dielectric etch, 2024), Sense.i (2022 high-productivity platform).
- **Deposition:** Vector (PECVD), Altus (W/Mo ALD, e.g. ALTUS Halo for Mo), Striker (ALD dielectrics), Sabre (Cu electroplating).
- **Clean:** Da Vinci, Coronus (bevel clean).
- **Dry resist:** Aether (dry-deposited and developed EUV photoresist; with imec and ASML collaboration).

### Strengths
Leading in NAND channel-hole etch, W word-line fill and Mo adoption, and in plasma ALD for GAA. Etch intensity and number of etch/ dep steps rise with layer count, which makes Lam the most levered of the large vendors to NAND/ DRAM capex.

### Strategy
- Cryo etch for >1000 layers ([[hare-cryo|cryo etch]]).
- Dry resist for EUV and high-NA ([[resist|resists]]).
- Moly metallisation ([[cvd-tungsten|Mo fill]]).
- Backside power and advanced packaging (Syndion, Sabre 3D).
- Digital-twin 'Semiverse' virtual process simulation.

### Policy
Lam's China revenue and exports were affected by BIS rules; the company flagged licences and Entity List impacts. Lam benefits from Chinese memory fabs (YMTC, CXMT) capex and from allied fabs' expansions.

### Numbers
Roughly three-quarters of revenue is tied to memory and foundry/logic capex, with NAND historically the swing factor; the installed base exceeds 100,000 chambers (est.), and CSBG (service, spares, upgrades) contributes roughly a third of revenue, smoothing the cycle.`,
deep:`### Technology edge
In HAR etch, Lam combines kilowatt-level low-frequency bias supplies with pulsing, wafer-temperature control (cryo), and hardware designs for uniformity. Etch process control through **Equipment Intelligence** (Sense.i) uses in-situ sensors and ML. Key intellectual property: pulsed-plasma ion-energy control, ESC/ chuck designs, gas distribution; for ALD: spatial ALD-like fast pulsing and showerhead design ("StrikeR", Striker ALD with ~10 ms pulses).

### Business model
CSBG revenue grows with installed base of >100k chambers (est.): spares, upgrades (e.g. 'Reliant' refurb), and **upgrade programmes** extending legacy 200 mm and 300 mm tools — less exposed to WFE cycles. Gross margin ~ 48–50%, operating margin ~ 30%.

### Competitive map
- Etch: vs TEL in dielectric (NAND) and vs Applied/ Hitachi in conductor; vs AMEC/ Naura in China at mature nodes.
- Deposition: W/ Mo — vs Applied/ TEL/ ASM; Cu ECD — vs Applied/ ACM/ Ebara.
- Clean: vs SCREEN/ TEL.

### Frontier
- **Mo-based and Ru wordlines/ interconnects** and bit-line metallisation;
- **Dry resist** reduces dose and cost per EUV layer;
- **Cryo etch scale-up** and ML-optimised etch recipes;
- **Hybrid bonding/ advanced packaging** tools (plating/ etch/ clean).

### Why NAND etch intensity matters
Etch time per wafer scales with total hole depth $d$ (proportional to layer count $N_L$ times pair thickness $t_p$ at ~50–60 nm per pair) divided by the average rate $\\bar R$:
$$t_\\text{etch}=\\frac{N_L\\,t_p}{\\bar R}\\left(1+\\frac{AR}{2AR_c}\\right)$$
so moving from 200 to 400 layers roughly doubles depth and, because ARDE worsens with aspect ratio, more than doubles etch time per wafer pass unless the rate-versus-depth curve is flattened (cryo, high bias). Chambers per wafer-start therefore rise faster than layer count, which is the quantitative reason NAND scaling lifts etch capex.
Lam's moat includes consumable-part IP and long qualification at Samsung, SK hynix, Micron, Kioxia and YMTC; the largest risks are customer concentration (top 5 customers ~ two-thirds of revenue, est.) and licence restrictions on Chinese memory customers.`
},
policy:{who:`Lam is a top-3 WFE vendor (with ASML/ Applied in the top 3-4), #1 in NAND dielectric etch and W/Mo ALD fill.`,choke:`HAR dielectric etch for 3D NAND at >30:1 (with TEL); Mo ALD for NAND word lines.`,china:`~ one-third of FY2025 revenue (company); Chinese competitors AMEC and Naura target Lam's installed base.`,controls:`Subject to BIS EAR; etch >30:1 is specifically targeted for advanced NAND, with Dec 2024 update; Lam has cited multi-hundred-million-dollar revenue impacts from rules (company statements).`}
});

N({id:'equip-tel',parent:'equip-vendors',ord:3,title:'Tokyo Electron (TEL)',short:'Japan\'s largest WFE vendor: coater/developers (~90% EUV track), etch, deposition, furnaces, clean and probers.',tags:'Tokyo Electron TEL coater developer track CLEAN TRACK Tactras Triase Telindy Episode cryogenic etch Japan export China',
levels:{
simple:`Tokyo Electron is Japan's biggest chip-equipment maker. It dominates a step you rarely hear about: the track that coats wafers with light-sensitive resist before the lithography machine and develops them afterward. Almost every advanced EUV scanner is paired with a TEL track. It also makes etchers, deposition furnaces, cleaners and wafer probers.

Because every EUV exposure needs a coat-and-develop step, TEL's tracks are bolted to almost every EUV scanner in the world.

It is also a major supplier of the etch and deposition tools that make memory chips.`,
grad:`### Profile
- **Revenue:** ~ ¥2.4 trillion (~USD 16B) in fiscal year ended March 2025 (company filings); China ~ 35–40% of sales in recent years, trending lower.
- Large Japan-based service/ spares business.

### Product lines
- **Coater/ developer (track):** CLEAN TRACK LITHIUS Pro series; est. ~90% share in tracks for EUV; critical for resist process control (CD uniformity, defectivity, post-exposure bake).
- **Etch:** Tactras (CCP), Episode (ICP), cryogenic dielectric etch for 400+ layer NAND (reported 10 µm-deep channel hole etching in ~33 min).
- **Deposition:** Triase+ (ALD/ CVD cluster for metal/ high-k), Telindy (batch ALD furnace), Trias (CVD), Certas LEAGA (gas-phase dry cleaning/etch).
- **Clean:** CELLESTA (single-wafer), batch wet.
- **Wafer prober:** Precio (test); Wafer bonding (Synapse) for 3D integration.
- **Surface preparation, thermal (Telformula).**

### Strengths
- Track dominance (with SCREEN, SEMES second).
- Gas-phase dry clean/ etch (Certas), furnaces and batch ALD (rivalling Kokusai).
- Strong in memory (DRAM/ NAND) and growing in logic GAA.

### Strategy
Targets double revenue by FY2027 (company plan); invests in cryo etch, bonding/ debonding, high-NA ready track (LITHIUS Pro Z), and AI-driven fab 'digital twin' services.

### Policy
Japanese export-control law (FEFTA) since July 2023 restricts 23 types of advanced equipment (including cleaning, deposition, etch, inspection) to non-allied destinations; TEL discloses China shipments within that framework and US FDPR relevance for certain items.

### Numbers
TEL targets about ¥3 trillion in sales by FY2027 with operating margin ≥ 35% (company plan), with the largest segment (semiconductor production equipment) at ~90% of sales, and service ~ 20–25%. Memory (DRAM and NAND) is ~ 40–50% of sales by end market.`,
deep:`### Track technology
Coat/develop modules: spin-coat uniformity in resist thickness ±0.1–0.3 nm (for 20–30 nm EUV resist), controlled by chuck RPM profile, temperature/ humidity of the booth (±0.1 °C, ±1% RH), nozzle dispense; post-exposure bake (PEB) hot plates with zones controlling CD ±0.1 nm per °C sensitivity: CAR resist CD sensitivity of ~ 0.5–1.5 nm/°C, a reason for ±0.02 °C hot-plate specs. Development: puddle/ spin with rinse (surfactants) to prevent pattern collapse ([[clean-single-wafer|pattern collapse]]); EUV metal-oxide resists may require different developers (dry or solvent). Inline integration with the scanner (the "interface") ensures min queue time between exposure and PEB (e.g. <60 s) to avoid airborne-base contamination.

### Furnace/ batch ALD
Batch ALD for SiN/ SiO₂/ HfO₂ gate stacks, DRAM capacitors; TEL's Telindy and Kokusai's batch ALD compete; reaction-limited growth, wafer loading effect; ability to deposit on ~100 wafers at once reduces cost per layer.

### Competitive landscape
Etch #3 behind Lam and Applied (est.), deposition #3–4, clean #2 behind SCREEN, track #1 by far.

### Frontier
- **Cryogenic etch** for 400–1000-layer NAND; 
- **Gas-phase etching with HF/ NH₃/ halogen** for isotropic selective etching;
- **Wafer-bonding/ debonding** and thinning for backside power & 3D DRAM;
- **Metal-oxide/ dry resist track modules.**

### Resist process sensitivity
The track controls temperature-sensitive resist chemistry; chemically amplified resists have post-exposure-bake (PEB) CD sensitivity of roughly 1 nm per °C, so for a CD uniformity target of 0.3 nm the hot-plate must hold wafer temperature within about 0.1–0.3 °C across 300 mm. The corresponding relationship
$$\\Delta\\text{CD}\\approx S_T\\,\\Delta T_\\text{PEB}\\quad(S_T\\sim0.5\\text{–}1.5\\ \\text{nm/°C})$$
explains why track hot-plate engineering (zone control, wafer-lift, ramp rates) is a first-order EUV process lever.
Track and scanner are co-optimised as a "lithography cell" with defined handoff times (typically under a minute between exposure and PEB for some resists) and shared recipe control. TEL's installed track base thus gives it deep resist-process data that new entrants lack, and with Kingsemi in China the main competition at older nodes comes from domestic suppliers rather than SCREEN.`
},
policy:{who:`TEL: ~90% share in EUV-capable coater/developers (company/ press est.), #3–4 in etch/ deposition, #2 in cleaning.`,choke:`Track is a near-monopoly for leading-edge (EUV) litho cells; losing TEL track would stall EUV lithography flow.`,china:`China is roughly 35–40% of TEL sales in recent years (company data), with domestic track competition (Kingsemi) at mature nodes.`,controls:`Japan's METI controls (July 2023) on 23 items; US BIS FDPR applied to TEL products using US technology; TEL has stated compliance with both.`}
});

N({id:'equip-kla',parent:'equip-vendors',ord:4,title:'KLA',short:'The process-control leader: wafer and reticle inspection, overlay and film/CD metrology, with ~60% gross margins.',tags:'KLA process control inspection metrology Archer SpectraShape 29xx 39xx Surfscan eDR reticle Orbotech yield',
levels:{
simple:`KLA makes the machines that find defects and measure tiny dimensions on wafers and masks. Its customers use them to check that each step of the process worked, thousands of times per day. Unlike most equipment vendors, KLA sells the tools that decide whether other tools are working, and because wrong measurements are so costly, fabs seldom switch suppliers. It is the largest company in process control by a wide margin, with a profit margin well above most rivals.

Fabs rarely switch.`,
grad:`### Profile
- **Revenue:** ~ USD 12B in fiscal 2025 (year ended June 2025, company filings); gross margin ~ 60+%; China was 43% of revenue in FY2024 and 33% in FY2025 (10-K).
- **Segments:** Semiconductor Process Control (~ 85%+), Specialty Semiconductor Processes, PCB/ Display (Orbotech, acquired 2019).
- **Share:** > 50% of process-control market (est.; KLA claims higher share in specific categories e.g. reticle inspection and optical wafer inspection).

### Products
- **Wafer inspection:** 29xx/ 39xx brightfield (broadband plasma), Surfscan SP unpatterned DF, eSL10 e-beam.
- **Reticle/ mask:** Teron 6xx (reticle inspection), actinic EUV mask inspection (development with partners).
- **Metrology:** Archer overlay, SpectraShape OCD, Aleris/ Filmtek film, CIRCL clusters, WaferSight geometry, ICOS (packaging/ components inspection).
- **Review SEM:** eDR7xxx.
- **Software:** Klarity, 5D Analyzer (data analytics), Process control + yield.
- **SPTS:** (etch/ deposition for MEMS, power; acquired 2016).

### Business dynamics
Demand correlates with process complexity: EUV, GAA, HBM/ stacking, advanced packaging increase inspection intensity (higher % of WFE: ~ 8–10% historically, higher at 2–3 nm). Services ~ 25% of revenue (installed base).

### Strategic importance
Process control determines learning rate and yield ramp; leading-edge fabs deploy KLA tools for ramps, so loss of KLA support is a strategic risk for domestic fabs. KLA's data analytics & ML-based nuisance reduction creates software switching costs.

### Policy
US BIS controls on inspection/ metrology; KLA flagged revenue effects of Oct 2022/2023 rules and Dec 2024 rule. China domestic competition (Skyverse, DJEL, Jingce) targeting mature nodes.

### Service and software
Roughly a quarter of revenue is service and parts, and KLA sells data-analysis software (5D Analyzer, Klarity) that ties inspection and metrology data to yield.`,
deep:`### Why the moat is deep
Detecting defects at <20 nm requires combining (i) DUV broadband illumination, (ii) high-NA reflective/ catadioptric optics, (iii) ultra-fast, low-noise TDI sensors, (iv) massive real-time image processing (GPU/ ASIC-based, >100 Gpixel/ s), and (v) ML classification trained on years of customer data. The data network effect: each fab's defect library improves ADC; KLA's access to hundreds of fabs' defects gives a unique training corpus (within contractual confidentiality).

### Technical vector
Sensitivity vs throughput frontier: the $d^6$ Rayleigh law ([[insp-optical|optical inspection]]) pushes to shorter wavelengths and e-beam hybrid; KLA invests in **multi-channel** BF/ DF combos, **laser-sustained plasma** sources, and EUV-specific sampling (stochastic detection). In metrology, GAA 3D structures need IR/ X-ray/ spectroscopic ellipsometry hybrid ([[metro-ocd|OCD]]); overlay at <2 nm demands in-device metrology ([[metro-overlay|overlay]]).

### Financials
Gross margin 60–63%; operating margin ~ 40%; free cash flow ~ USD 3B+; capital returns through dividend/ buyback. R&D ~ 12% of revenue.

### Frontier
- **AI-driven defect discovery and 'virtual inspection'**;
- **Advanced packaging inspection** (hybrid bonding voids, RDL, bumps) with new tools;
- **Compound semis/ SiC** inspection and metrology;
- **Cloud analytics** with fab-wide sensor fusion for yield.

### Why share is sticky
A fab qualifies a given inspection tool by running a defect-capture and nuisance study on layers of its own process; the resulting recipes, defect libraries and ADC classifiers are tool-specific, so a switch means re-running that study layer by layer. With each layer costing weeks of engineering time and a yield risk, the effective switching cost is much larger than the tool price. This explains KLA's persistent >50% share even when competitors offer lower prices.
KLA also differs from other WFE vendors in cyclicality: process-control intensity (spend as a percentage of WFE) rises with node complexity and with the number of EUV and multi-patterning layers, so revenue tends to be less volatile than deposition and etch, and gross margin has remained above 60%.
Open technical issues include inspection of buried defects in 3D NAND with hundreds of layers (using IR and high-energy e-beam), stochastic-defect capture in EUV (statistically rare events), and overlay and CD metrology inside GAA structures where top-down views hide critical dimensions.`
},
policy:{who:`KLA: #1 in process control with an estimated > 50% overall (higher in optical wafer inspection and reticle inspection); competitors Applied, Hitachi High-Tech, Nova, Onto, ASML (HMI), Lasertec (mask).`,choke:`Leading-edge optical patterned-wafer inspection and reticle inspection have effectively one supplier (KLA) at the most advanced nodes.`,china:`China 33% of FY2025 revenue, 43% in FY2024 (10-K); domestic inspection/ metrology localisation ~ 25% for metrology overall (CSIA 2025), lower for inspection.`,controls:`BIS controls on patterned-wafer inspection and certain metrology (Oct 2022/ Oct 2023/ Dec 2024), Dutch controls (2025 extension to metrology/ inspection); KLA has reported significant China-related sales impact and is subject to a US 'is-informed'/ licensing process for certain shipments.`}
});

N({id:'equip-asm-kokusai',parent:'equip-vendors',ord:5,title:'ASM International and Kokusai Electric',short:'ALD and epitaxy specialist (ASM) and batch furnace/ALD specialist (Kokusai): small revenues, outsized process leverage.',tags:'ASM International ASMI ALD epitaxy Pulsar XP8 Intrepid A412 Kokusai Electric batch furnace ALD KKR Hitachi',
levels:{
simple:`Two mid-sized equipment makers have huge influence over specific steps. ASM International, in the Netherlands, invented much of atomic-layer deposition and is the leading supplier of the ALD tools that lay down the gate insulator and metal in advanced transistors. Kokusai Electric, in Japan, is the specialist in batch furnaces that process 100 wafers at once for films like silicon nitride and polysilicon. Each has revenue only a fraction of Applied's, yet each is the supplier a fab calls for its niche.`,
grad:`### ASM International (ASMI, Almere, NL)
- **Revenue:** ~ €2.9B in 2024 (company filing); 2025 higher (growth guided in the range of ~ €3.2B+).
- **Strengths:** Single-wafer **ALD** (Pulsar, XP8 families) and **epitaxy** (Intrepid ESA, Epsilon), **vertical furnaces** (A412), PECVD/ PEALD (Eagle). Leader in HKMG ALD and GAA-critical steps (SiGe epitaxy, WFM ALD).
- **Customers:** TSMC, Samsung, Intel, SK hynix, Micron; China ~ 15–25% of sales.
- **Strategy:** GAA/ CFET, backside power, selective deposition ([[asd-area-selective|ASD]]), Mo/ Ru ALD ([[cvd-tungsten|W/Mo]]), high-NA enabling;.

### Kokusai Electric (Tokyo)
- **Heritage:** Hitachi Kokusai Electric semiconductor division; sold to KKR in 2018, IPO on Tokyo (Oct 2023). AMAT's proposed 2019 acquisition was blocked by Chinese SAMR (2021).
- **Revenue:** ~ ¥250–300B/ year (est.; ~USD 1.7–2B).
- **Products:** Vertical batch furnaces (Hotel/ Hi-Pen), batch ALD (HfO₂, SiN, high-quality dielectrics), epi (SiGe), annealing; strong in DRAM, NAND (high-aspect-ratio film), foundry/logic.
- **Competition:** TEL, ASM, Naura (China).

### Why they matter
GAA stacks need hundreds of ALD/ epi cycles of Å-level control; both firms' batch/ single-wafer ALD platforms are on the critical path. ASM's share of ALD (est. > 55% by ALD revenue in single-wafer) and its tight TSMC relationship are a strategic asset; Kokusai's batch ALD enables cost-effective SiN spacers/ liners and 3D NAND films.

### Policy
Both are in allied jurisdictions: Dutch and Japanese export controls plus US FDPR affect China shipments of ALD/ epi under 2023-2025 rule updates; ASMI discloses China share declining toward ~ 20%+; Kokusai China share ~ one-third of sales (est.).

### Where each wins
ASM wins where Å-level uniformity on single wafers is needed (gate stack, epi); Kokusai wins where cost per wafer for thicker films matters (spacers, liners, DRAM and NAND dielectrics).`,
deep:`### ALD-specific technology
Single-wafer ALD for HKMG requires: <±0.3% within-wafer thickness uniformity at 1.5 nm HfO₂, temperature ±0.5 °C, gas distribution with ms-scale pulsing ([[ald-selflimiting|ALD]]), and chamber matching. ASM's **dual-chamber module** (two reactors sharing a gas box/ vacuum) cuts footprint and cost, and **cross-flow** designs enable fast purging (low volume reactor) with high gas utilisation — essential for expensive precursors.
Epi: uniform SiGe composition/ thickness across 300 mm to ±0.5% / 0.2 nm; Intrepid ESA provides 'cyclic deposition-etch' for selective S/D epi ([[epi-sige|SiGe epi]]).

### Batch furnace edge
Kokusai's furnace uses thermal-profile engineering (multi-zone heaters), SiC liners/ boats, and gas injection geometry optimised for 100–150 wafers; batch ALD at 100 wafers/ 4–8 hour cycle yields low cost per wafer for thick dielectric stacks; challenges: wafer-to-wafer matching and precursors with limited vapor pressure.

### Ownership/ corporate
ASMI: independent listed; Kokusai: public, with the former owner KKR reducing its stake after the IPO. Both are mid-cap, with exposure to GAA and DRAM and to fab-capex cycles.

### Frontier
- **Area-selective ALD** and **ALD of 2D materials**;
- **Low-temperature SiN/ SiO₂ for spacers**;
- **High-k ferroelectrics for FeRAM/ FeFET;** 
- **ALD/ epi for CFET** (two-tier doped epi with selective growth).

### Cost and throughput of ALD
Single-wafer ALD throughput is limited by the number of cycles: for a film of thickness $t$ at growth per cycle $g$ and cycle time $t_c$,
$$T_\\text{wafer}=\\frac{t}{g}\\,t_c\\quad\\Rightarrow\\quad \\text{wafers/hour per chamber}=\\frac{3600\\,g}{t\\,t_c}$$
For a 2 nm HfO₂ film ($g=0.07$ nm/cycle, so 28 cycles) at $t_c=6$ s the chamber produces ~ 15 wafers/h after overhead, and a four-chamber cluster ~ 60 wafers/h; for a 20 nm film the same chemistry would take ten times longer, which is why batch tools (100 wafers per run) win for thick films.
ASM's position is reinforced by process-of-record lock-in at TSMC, Samsung and Intel for HKMG and epi at each node, and by its in-house materials chemistry (precursor qualification). Kokusai's position rests on batch reactor thermal engineering and a broad installed base in Japanese, Korean and Chinese memory fabs. For both, the key technical question for 2026–2030 is how much of the CFET and 3D DRAM roadmap needs ALD/epi cycles beyond what current chambers deliver economically.`
},
policy:{who:`ASM International: leader in single-wafer ALD (est. majority share) and #2 in epi (after Applied); Kokusai Electric: #2/#3 in batch furnaces/ ALD (with TEL leading furnaces).`,choke:`HKMG ALD and GAA-specific epi/ WFM: a very small supplier set (ASM, Applied, Lam, TEL), where ASM is pivotal.`,china:`China ~ 20% of ASMI sales (company), ~ one-third for Kokusai (est.); domestic Piotech/ Naura targets batch ALD and furnaces.`,controls:`Dutch national controls (Sept 2023, 2024, 2025 expansions) and Japanese METI list cover ALD/ epi with specific parameters; US FDPR covers items with US technology content; exact language changes with revisions.`}
});

N({id:'equip-screen-axcelis',parent:'equip-vendors',ord:6,title:'SCREEN Holdings and Axcelis',short:'SCREEN leads wet cleaning and is #2 in track; Axcelis is the independent implant specialist, strong in SiC.',tags:'SCREEN Holdings wet clean coater developer flash lamp anneal Axcelis Purion implant SiC Veeco Japan',
levels:{
simple:`SCREEN, from Kyoto, is the largest maker of the machines that clean wafers with liquid chemicals, and a major supplier of the tracks that coat and develop resist. Axcelis, based in Massachusetts, builds ion implanters, the machines that fire dopants into silicon. Neither is a household name, but both are the most important independent players in their niches, and both exposure-test the question of whether a mid-sized specialist can survive between giants and Chinese entrants.

Both companies sell to nearly every large chipmaker.`,
grad:`### SCREEN Holdings (Kyoto, Japan)
- **Business:** Semiconductor Production Equipment (SPE) is the main segment; ~ ¥600–700B revenue (est.; fiscal year to Mar).
- **Products:** single-wafer and batch wet cleaning (SU series; FC series), coater/ developers (SOKUDO lineage), flash-lamp anneal (LA series), direct imaging; strong with TSMC, Samsung, SK hynix, Micron.
- **Strength:** leader in wet-clean (est. ~ 40%+ share) with proprietary chambers for pattern-collapse-safe drying ([[clean-single-wafer|single-wafer clean]]).
- **China:** significant share of sales; localisation by ACM, Naura, Kingsemi is main threat.

### Axcelis Technologies (Beverly, MA, US)
- **Revenue:** ~ USD 1.0B in 2024; lower in 2025 (company guidance).
- **Products:** Purion platform (H — high-current; M — medium-current; XE — high-energy; Power Series for SiC), Optima legacy.
- **Strength:** SiC power device implant (hot implant, high-energy for deep junctions), high-energy for image sensors and memory.
- **Corporate:** announced an all-stock merger with Veeco in Oct 2025; stockholders of both companies approved it in Feb 2026 (closing status not confirmed here).
- **Competition:** Applied (leader), SEN/ SHI, Nissin, Kingstone.

### Key technologies
- SCREEN: spin chamber cup design, nozzle/ chemistry dosing, SPM-recycling, supercritical or solvent drying; flash-lamp anneal for ms activation ([[anneal-rtp-laser|ms anneal]]).
- Axcelis: ion source lifetime (Indirectly heated cathode), beam-line optics, high-energy RF linear accelerator (Purion XE), hot/ cold wafer chucks ([[implant-damage-anneal|damage & anneal]]).

### Cyclical exposures
SCREEN: memory and foundry capex; Axcelis: SiC/ power and China-heavy mix (China ~ 30–40% of Axcelis sales in 2023–24; est.), making it sensitive to controls.

### Market structure
Both operate in a small number of 3–4 supplier fields; SCREEN/ TEL/ SEMES/ Lam/ ACM in clean; Applied/ Axcelis/ SEN in implant.`,
deep:`### SCREEN: wet clean performance
Chamber design reduces particle re-adhesion with controlled airflow (downflow), droplet size in two-fluid spray ($\\sim$ µm droplets with velocity 30–100 m/s), and MegaSonic control; defect adders per wafer pass ≤ 5 at 20 nm size. 'Marangoni' drying and IPA recovery reduce watermarks. SPM single-wafer ($>$ 180 °C) with hot recycle supports resist strip post-implant ([[implant-damage-anneal|damaged resist crust]]).

### Axcelis: ion beam physics
Beam current $I=Q\\,\\Phi\\,A/t$; space-charge-limited transport (Child–Langmuir in beam: $I_\\text{max}\\propto V^{3/2}(r/L)^2$) restricts low-energy, high-current beams — requiring deceleration lenses and electron plasma flood. High-energy implants use RF linac acceleration of multiply-charged ions (e.g. P²⁺, B³⁺); beam-line length ~ 10 m. Productivity at $10^{15}$ cm⁻² on a 300 mm wafer: the ions per wafer are $\\Phi A=10^{15}\\times707\\approx7\\times10^{17}$, i.e. a charge $Nq=7.07\\times10^{17}\\times1.6\\times10^{-19}\\approx0.11$ C, which a 10 mA beam delivers in about 11 s, plus handling overhead.

### Frontier
- **SCREEN:** low-damage cleaning for GAA cavities, high-k/ metal selective cleans, supercritical CO₂ drying for DRAM; flash lamp anneal for backside contacts.
- **Axcelis:** SiC 200 mm implant, cryo/ hot implant for FinFET/ GAA damage engineering, and plasma-based doping options.

### Wet-clean throughput and chemistry cost
Single-wafer clean throughput is set by chamber count and recipe time $t_r$: wafers per hour $=3600\\,N_\\text{ch}/(t_r+t_\\text{ovh})$. A 12-chamber tool with a 120 s recipe and 20 s overhead gives ~ 300 wafers/h, and chemical cost per wafer is dominated by SPM (H₂SO₄/H₂O₂), which is why hot-sulfuric recycling and low-temperature alternatives are active development areas.
SCREEN's flash-lamp anneal competes with laser-based tools: the lamp heats the whole wafer surface at once for ~1 ms, avoiding scan-induced pattern effects, but peak temperature is limited by lamp spectrum and by thermal stress and requires pre-heat. Axcelis, with a narrower product line, is more exposed to cyclical swings in the mature-node and power-device markets; the merger with Veeco (announced October 2025) was framed as diversification into precision thin-film and laser-anneal technologies, if completed as reported.`
},
policy:{who:`Wet clean: SCREEN (#1), TEL, SEMES, Lam, ACM. Implant: Applied, Axcelis, SEN, Nissin; Chinese Kingstone.`,choke:`Niche with few suppliers but not single-sourced; SiC implant (hot implant, 200 mm) tied to power electronics supply chain.`,china:`ACM Research and Naura are localising wet clean (ACM tools on Hua Hong 28 nm lines with >90% utilisation reported by TrendForce, Jan 2026), Kingstone for implant (low share).`,controls:`Japan 2023 list includes cleaning equipment; BIS controls cover certain wet/dry clean and implant tools with advanced capability. Axcelis has disclosed material China exposure and licence requirements.`}
});

N({id:'equip-china-vendors',parent:'equip-vendors',ord:7,title:'China\'s equipment makers: Naura, AMEC, Piotech, Kingsemi, SMEE',short:'Domestic WFE vendors are growing at 30-100% a year, with the biggest gaps in lithography and the best progress in etch and deposition.',tags:'Naura AMEC Piotech Kingsemi SMEE ACM Research Hwatsing Skyverse localization China equipment self-sufficiency domestic share',
levels:{
simple:`Because US-led export controls make it harder for China's chipmakers to buy Western tools, China has been rapidly building its own. A few companies stand out: Naura (the broadest range, from furnaces to etch), AMEC (etch), Piotech (thin-film deposition), Kingsemi (coating and cleaning), and SMEE (lithography). Chinese fabs now use domestic tools for about a third of their equipment needs, much more at mature nodes and in etch and deposition, far less in lithography and in the most advanced tools.`,
grad:`### Scale and momentum (reported)
- **Localisation:** CSIA data (via TrendForce, Jan 2026): domestic equipment accounted for ~35% of China's use in 2025, up from ~25% in 2024 and above the 30% target; >40% in "key tools" such as etch and deposition; ~25% metrology; ~18% lithography (the main bottleneck).
- **Naura (Beijing):** broadest portfolio (etch, PVD, CVD, ALD, furnaces/ oxidation/ diffusion, RTP, wet clean, epi, gas mass-flow controllers); first-nine-months 2025 revenue ¥27.1B, gross margin ~41%; its furnaces are reported to be >60% of tools on SMIC's 28 nm lines. Took a stake in Kingsemi (announced March 2025).
- **AMEC (Shanghai):** CCP/ ICP etch, MOCVD, epi; full-year 2025 revenue ¥12.4B (+36.6%), gross margin 39.2% (down 1.9 pts); a 5 nm-class etch tool reportedly in validation at TSMC (TrendForce); strong in 3D NAND HAR etch.
- **Piotech (Shenyang):** PECVD, ALD, SACVD, HDPCVD, hybrid-bonding; first-nine-months 2025 revenue ¥4.2B (nearly doubled); reported PECVD share at YMTC rising from ~15% to ~30%.
- **Kingsemi (Shenyang):** coater/ developer track (KrF/ ArF i-line, front-end), single-wafer wet clean; Naura minority stake.
- **ACM Research (Shanghai/ US-listed):** single-wafer clean (SAPS/ TEBO megasonics), Cu plating, furnace; 2025 revenue ~USD 901M (+15%) with margin pressure.
- **Hwatsing (Beijing):** CMP; **Kingstone/ CETC** ion implant; **Skyverse, DJEL, Jingce** metrology/ inspection; **Mattson** (E-Town-owned) anneal.
- **SMEE (Shanghai):** lithography; production 90 nm-class ArF dry (SSA600); claims of 28 nm-capable immersion tools in development, not verified in volume as of 2026.

### Financial signature
Revenue growth 30–100% annually but gross margins eroding (price competition, R&D, new products in customer validation); heavy state-fund support (Big Fund III, ~ ¥344B launched 2024).

### Weaknesses
Lithography (EUV, immersion DUV), metrology/ inspection at leading edge, ion implant, RF power supplies, vacuum components, optics, and precision motion subsystems are import-dependent. Many Chinese tools still depend on foreign sub-components (e.g. MKS, AE RF generators; Edwards pumps), a key control point.

### Strategic logic
Mature-node (≥28 nm) and memory capacity is largely served domestically; the question for 2026–2030 is advanced-node (7 nm and below) capability without EUV, via multipatterning and 3D memory, which depends on domestic etch/ dep/ metrology.`,
deep:`### How localisation scales
Domestic share by tool type follows an S-curve: a tool is accepted at non-critical layers (e.g. PVD for pads, furnaces for gate oxide at 28 nm) after 2–3 years of fab testing; share increases as references accumulate. Yield and POR (process of record) acceptance are the hurdles; Chinese fabs now mandate domestic evaluation (SMIC founder and AMEC CEO publicly urged fabs to test domestic tools on production lines, per press).

### Technology gap measures
- Etch: AMEC's CCP is competitive at HAR dielectric; ICP conductor etch for GAA/ FinFET at <7 nm has uncertain maturity.
- Deposition: ALD/ epi at 5 nm-class unverified; Piotech's hybrid-bonding and ALD show momentum.
- Litho: SMEE's capability two-plus generations behind ASML DUV immersion; indigenous EUV efforts (reported lab prototype programmes) remain unconfirmed publicly.
- Metrology: ~25% localisation, mostly optical film; CD-SEM/ OCD/ overlay for advanced nodes limited.

### Constraints
Components: RF generators, mass-flow controllers, vacuum pumps, valves, turbomolecular pumps, ceramic chucks (ESC), SiC parts, ultra-pure fluoropolymer parts; Chinese component localisation is a priority (Naura's MFC, AMEC's RF). Talent and installed-base data (learning from millions of wafers) also gate improvement, favouring those with Chinese fab partnerships.

### Frontier
- **Vertical integration (Naura-Kingsemi), Huawei-affiliated tool ecosystems** (SiCarrier, reported), and **industrial policy** (procurement preferences);
- Potential Chinese **export controls on critical materials** as leverage ([[equip-export-controls|controls]]).

### Why margins erode while revenue soars
New tools in customer validation carry high R&D and demo-unit costs before revenue is recognised; price competition against Applied/ Lam/ TEL in mature nodes lowers gross margin, and revenue recognition is delayed until customer acceptance. The effect is visible in AMEC's gross-margin decline of 1.9 points to 39.2% in 2025 despite +36.6% revenue, and in Naura's drop in net margin of nearly four points in the first nine months.
A simple model of localisation share $L(t)$ follows a logistic curve,
$$L(t)=\\frac{L_\\infty}{1+e^{-k(t-t_0)}}$$
with ceiling $L_\\infty$ set by the technology gap (lower for lithography and advanced metrology than for furnaces and PVD), and reported data (25% in 2024, 35% in 2025) are consistent with the steep middle of the curve; the open question is whether $L_\\infty$ for etch and deposition at advanced nodes is above 50%.
Open technical problems for Chinese vendors include process-of-record accumulation at 7 nm-class (no EUV), reliability data (MTBF/ uptime at >95%), subcomponent supply (RF generators, ESCs, MFCs, pumps), and the need to match advanced foreign tools in data-driven optimisation (installed-base learning).`
},
policy:{who:`Chinese WFE: Naura (largest), AMEC, Piotech, ACM Research, Hwatsing, Kingsemi, SMEE; revenue growth strongest in etch/ deposition/ clean.`,choke:`China's remaining chokepoints: lithography, advanced metrology/ inspection, ion implant, and critical subsystems.`,china:`Domestic equipment share ~35% in 2025 (CSIA via TrendForce), targeted higher by 2027; Big Fund III and local government procurement support.`,controls:`US/ allied controls cover leading-edge versions of most tool types; China's own export controls on Ga, Ge, Sb, graphite, W, Te, Bi, Mo, indium phosphide/precursors and rare earths (2023–2025, some suspended under the late-2025 truce) are leverage on the materials side.`}
});

N({id:'equip-export-controls',parent:'equip-vendors',ord:8,title:'Export controls on chipmaking equipment: a timeline',short:'From the Oct 2022 BIS rules to Dutch/Japanese alignment, entity listings, servicing limits and China\'s material countermeasures.',tags:'export controls BIS EAR ECCN 3B001 FDPR entity list Wassenaar Dutch Japan METI VEU affiliates rule servicing rare earth gallium germanium',
levels:{
simple:`Since October 2022 the US has restricted the sale of advanced chipmaking equipment to China, aiming to stop it from making the most advanced chips. The Netherlands and Japan, home to ASML and Tokyo Electron, introduced their own rules in 2023, and the US has tightened the rules several times since. China has answered with its own export restrictions on key materials such as gallium, germanium and rare earths. Which tools are covered, which fabs get exemptions, and whether servicing is allowed are ongoing negotiating points.`,
grad:`### US (BIS, Commerce)
- **7 Oct 2022:** controls on advanced-node tools (logic ≤16/14 nm non-planar, DRAM ≤18 nm half-pitch, NAND ≥128 layers), US-person restrictions, first Entity List expansions for fabs (YMTC etc.).
- **17 Oct 2023:** closed gaps; broadened to more tool types (e.g. ALD, epitaxy for GAA, certain etch/ deposition, metrology), and added licensing for deployment beyond sub-16 nm fabs; DUV immersion (NXT:2000i and up) controls aligned with Dutch rules.
- **2 Dec 2024:** 24 additional types of equipment and 3 software tools; HBM controls; ~140 entities added; foreign direct product rule (FDPR) expansions with carve-outs for Japan/ Netherlands.
- **2025:** Entity List additions; revocation of Validated End User (VEU) status for certain Korean/ Taiwanese-owned fabs in China (announced Aug 2025, effective end-2025; subsequent licence arrangements reported); the Sept 2025 'affiliates (50%) rule' extended controls to majority-owned subsidiaries, suspended from Nov 2025 under US–China arrangements and later extended to 10 Jan 2027 (per reports).

### Allied
- **Netherlands:** Sept 2023 licence requirement for advanced DUV (1970i/ 1980i later added in Sept 2024); Jan 2025 extension to metrology/ inspection (and software).
- **Japan:** July 2023 METI controls on 23 items (deposition, etch, cleaning, inspection, etc.).
- **Taiwan/ Korea:** aligning on end-user controls.

### Wassenaar vs plurilateral
These measures are unilateral/ plurilateral national controls beyond the Wassenaar Arrangement, with ECCN categories **3B001** (semiconductor manufacturing equipment), **3B991** (other), **3D** (software), **3E** (technology), and 4A090 for advanced chips.

### China's countermeasures
Licensing on gallium and germanium (Aug 2023), graphite (Dec 2023), antimony (Sept 2024), a Dec 2024 ban of Ga/ Ge/ Sb to the US (suspended until Nov 27, 2026 under the truce, reportedly extended to Jan 27, 2027), tungsten/ tellurium/ bismuth/ molybdenum/ indium phosphide and precursors (Feb 2025), seven medium/ heavy rare earths (Apr 2025), and an expanded extraterritorial rare-earth regime (Oct 2025; suspended under the Nov 2025 truce, to Nov 10, 2026, then extended to Jan 10, 2027). Also: unreliable-entity list, investigations into US firms.

### Effects
Western vendors report 25–40% China revenue shares, now falling; domestic Chinese vendors gain share ([[equip-china-vendors|Chinese vendors]]); servicing/ spares restrictions are the most potent lever; compliance uncertainty influences capex planning.`,
deep:`### Control architecture
EAR controls attach to **items** (ECCNs with technical parameters), **end-users** (Entity List, Military End-User list, VEU), **end-uses** (advanced fabs, supercomputers), and **persons** (US-person support for advanced-fab facilities). **FDPR** (foreign direct product rules) allow BIS to control foreign-made items produced with US technology/ software, which gave the US leverage over Japanese/ Dutch firms until those governments adopted equivalent national controls. 'De minimis' thresholds for US content (25% general; 0% for certain Entity List cases) extend reach.

### Parameterised controls (examples; see the control texts)
- Etch: anisotropic dielectric etch with high aspect ratio (>30:1) and bias capabilities; certain ICP/ conductor etch for GAA;
- Deposition: ALD of metals (Co, Ru, W) with specified performance; epitaxial SiGe superlattices; certain CVD gap-fill; PVD of Co/ Ru; 
- Lithography: immersion DUV with overlay/ NA thresholds; EUV entirely;
- Metrology/ inspection: below-threshold sensitivity/ resolution;
- Implant: hot/ cold implant meeting parameters; 
- Subsystems/ components for controlled tools (Dec 2024).
Thresholds are intentionally defined by performance (NA, overlay, aspect ratio, temperature) rather than by node name.

### Economics and dynamics
Controls aim to maintain a gap (e.g. 2–3 generations). Observed responses: stockpiling (China's equipment imports peaked in 2023–2024), domestic substitution (localisation rose from ~21–25% (2024) to ~35% (2025), CSIA), multi-patterning to extend DUV, and loophole-closure iterations. Servicing: restrictions on US-person service for advanced fabs raised repair times, leading to workarounds and increased domestic maintenance capacity.

### Frontier / open questions
- Scope of **servicing and spare-parts** controls and allied alignment;
- **Subsystem controls** (RF generators, MFCs, pumps, ESCs) vs commercial impact;
- Domestic **Chinese EUV** progress claims; 
- Treatment of **mature-node** tools and a possible **tariff/ Section 232** overlay; 
- Interaction with **China's critical-mineral licences** (Ga/ Ge/ rare earths) as bargaining chips.

### Quantifying the leverage
A simple measure of a control's bite is the fraction of a tool's value chain that cannot be substituted domestically, $\\phi=1-\\prod_k(1-c_k)$ where $c_k$ is the probability that component $k$ is import-dependent and controlled. For a tool with ten critical subsystems each 30% controlled-import dependent, $\\phi=1-0.7^{10}\\approx0.97$, which is why subsystem controls (RF generators, valves, ceramics) can disrupt tools even when the integrated tool is domestic. The calculation is illustrative; real dependencies are correlated and many subsystems have alternative suppliers.

For reference, the dependency measure is
$$\\phi=1-\\prod_{k=1}^{K}(1-c_k)$$`
},
policy:{who:`Authorities: US BIS (Commerce), Dutch government (licensing ASML), Japan METI, with Korea/ Taiwan aligning; affected: Applied, Lam, KLA, TEL, ASML, ASM, Kokusai, SCREEN, Axcelis.`,choke:`The controls target specific tools where allied vendors hold near-monopoly positions: EUV, advanced DUV immersion, HAR etch, ALD/ epi for GAA, and advanced metrology/ inspection.`,china:`Domestic substitution at ~35% (2025) with stockpiled tools and domestic vendors scaling; leading-edge capability constrained but not stopped (multi-patterning).`,controls:`Core instruments: EAR Part 744 (end-use/ end-user), 3B001/ 3B991/ 3D/ 3E ECCNs, FDPR (Oct 2022, Dec 2024), Entity List; Dutch regulation (Sept 2023, Sept 2024, Jan 2025); Japan FEFTA/ METI (July 2023). Cross-check current Federal Register and national notices; rules have changed frequently.`}
});
