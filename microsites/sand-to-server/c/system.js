N({id:'system',parent:'root',ord:8,title:'Boards, servers & racks',short:'From a packaged chip to a 120 kW rack that behaves like one giant GPU.',glyph:GLYPH.system,tags:'server rack NVL72 board VRM NVLink networking',
fig:()=>S.fig(S.svg('0 0 680 280',`
${S.box(20,110,120,60,'Package','pd','GPU + HBM')}${S.a(140,140,170,140)}
${S.box(170,100,140,80,'Compute tray','pan','2 CPUs + 4 GPUs, NICs')}${S.a(310,140,340,140)}
${S.box(340,60,150,160,'Rack (NVL72)','nit','18 compute trays')}${S.t(415,190,'9 NVLink switch trays','s')}${S.t(415,206,'~130 kW, liquid','s')}${S.a(490,140,520,140)}
${S.box(520,100,140,80,'Cluster','ox','scale-out fabric')}
${S.t(340,40,'Scale-up (NVLink, copper, inside the rack) vs scale-out (Ethernet/InfiniBand, optics, between racks)','s')}`),'The system hierarchy for a GB200/GB300-class deployment.'),
levels:{
simple:`A packaged AI chip mounts on a circuit board with power converters that turn 48 or 54 volts into the less-than-one volt the chip needs, at over a thousand amps. Boards slide into server trays. In the newest designs, 72 GPUs in one rack are wired together with thousands of copper cables so tightly that software can treat them almost as one enormous chip.

The rack draws as much power as a hundred homes, so it is liquid-cooled: water-based coolant runs through cold plates sitting directly on the chips. Racks then connect to each other through switches and fibre-optic links to form clusters of tens or hundreds of thousands of GPUs.`,
grad:`### Hierarchy (GB200 NVL72 as reference)
- **Superchip:** 1 Grace CPU + 2 Blackwell GPUs on a board (Bianca), connected by NVLink-C2C.
- **Compute tray:** 2 superchips, 4 GPUs. 18 trays per rack gives 72 GPUs and 36 CPUs.
- **NVLink switch trays:** 9 per rack, each with 2 NVSwitch chips. Every GPU reaches every other GPU at ~1.8 TB/s bidirectional through a **copper spine** of ~5,000 twinax cables. There are no optics inside the scale-up domain.
- **Rack:** ~120–140 kW, ~1.4 t, direct liquid cooling with 1U power shelves on 48–54 V busbars. GB300 raises power further.
- **Scale-out:** each GPU gets a 400–800 Gb/s NIC (ConnectX-7/8, BlueField) into InfiniBand or Ethernet (Spectrum-X) fabrics. Optical transceivers sit at nearly every switch port.

### Why rack-scale
Large-model training and inference need tensor/expert parallel groups with very high bandwidth and low latency, ~an order of magnitude more than scale-out networks provide. Copper is cheapest and most power-efficient (no optics) but reaches only ~1–2 m at 200G per lane. Physically, that caps the scale-up domain at roughly one rack. Hence dense racks, and hence the power-density explosion (from ~10–20 kW to ~130 kW, with 600 kW-class "Kyber" racks on NVIDIA's roadmap).`,
deep:`### The scale-up vs scale-out boundary is set by physics
A copper channel's insertion loss grows with frequency, from skin effect ($∝\sqrt f$) and dielectric loss ($∝ f\tanδ$). At 224 Gb/s PAM4, the Nyquist frequency is ~56 GHz. With a typical ~30–35 dB end-to-end loss budget (SerDes equalization limits), passive copper reaches ~1–2 m. Beyond that, either:
- **Active electrical cables** with retimers (~5–7 m), at added power and latency, or
- **Optics:** pluggable transceivers at ~10–15 pJ/bit; linear-drive (LPO) or co-packaged optics (CPO) at ~3–5 pJ/bit.

Each rack-design decision (cable lengths, tray layout, liquid manifolds) is constrained by the copper reach budget. CPO switches (NVIDIA Quantum-X/Spectrum-X Photonics, Broadcom Bailly/Davisson) move the optical boundary inward. See [[network|networking]].

### Power delivery inside the rack
At 54 V, a 132 kW rack carries ~2,400 A on its busbar. Conduction loss $I^2R$ forces thick copper and short paths. NVIDIA and the Open Compute Project are moving to **800 V DC** (or ±400 V) distribution for 2027-era racks, which cuts current ~15×. That requires new solid-state DC protection and new rectification upstream.`},
policy:{who:`- **GPUs and NVLink:** NVIDIA.
- **ODMs:** Foxconn (Hon Hai), Quanta, Wistron/Wiwynn, Inventec. **OEMs:** Dell, HPE, Supermicro, Lenovo.
- **Cables and connectors:** Amphenol (NVLink spine), TE, Molex.
- **Power:** Delta, Lite-On, Vertiv, Infineon, Monolithic Power Systems (VRMs).
- **Cooling:** CoolIT, Vertiv, Boyd, Auras, AVC.`,
choke:`Rack-scale integration and test capacity at ODMs, the cable and connector supply, and liquid-cooling components (quick disconnects, CDUs) were 2024–25 bottlenecks.`,
china:`- **Domestic systems:** Huawei's CloudMatrix 384 (April 2025) links 384 Ascend 910Cs with an all-optical scale-up network. Per SemiAnalysis estimates it draws ~3.9× the power of a GB200 NVL72 for ~1.7× the dense compute, ~2.3× worse per FLOP. That is a different point on the copper/optics frontier, viable because domestic power is abundant.
- **Server makers:** Inspur, H3C, Sugon (Entity List).`,
controls:`- **US:** chip-level controls (3A090/4A090) cover systems containing controlled chips. The Jan 2025 AI Diffusion rule (country tiers, model-weight controls) was rescinded in May 2025. Diversion enforcement (smuggling via third countries) is an active focus.`,
match:`- **Servers:** Mexico and Taiwan, not China, now supply most US server imports (2024–25 customs data).
- **Remaining China exposure is sub-tier:** PCBs and power-supply parts. China's share of US server power-supply imports fell from 40.6% to 22.2% in 2025.`}});

N({id:'module',parent:'system',title:'Accelerator board & power delivery',short:'Turning 54 V into 0.8 V at 1,000+ amps, a few centimetres from the die.',tags:'VRM voltage regulator power delivery PCB 48V vertical power',
levels:{
simple:`A top AI chip runs at well under one volt but draws over a thousand amps, like a car's starter motor running nonstop. Power arrives at the board at around 50 volts, because lower current means less waste in the wires. It is then stepped down by dozens of small, fast switching converters arranged around (or even underneath) the chip. Getting this right is a big part of how much useful work a data centre gets per watt.`,
grad:`### Conversion chain
Rack busbar (48–54 V DC) → intermediate bus converter (to ~12 V or a direct ratio) → multiphase buck VRM (to ~0.7–0.9 V core, plus rails for HBM, SerDes, I/O).
- **Multiphase VRMs:** ~20–40+ phases, each a DrMOS power stage (MOSFETs plus driver) and an inductor, interleaved to cut ripple. Phase currents run ~40–70 A each.
- **Efficiency:** ~90–93% at the VRM stage, so ~70–100 W of heat per GPU from conversion alone.
- **Transient response:** AI workloads swing current by hundreds of amps in microseconds (synchronous GPU steps), so load-line regulation and huge bulk and ceramic capacitance are needed.

### Vertical power delivery
Lateral power-plane resistance and inductance between the VRMs and the package cause loss and droop. Placing power stages directly under the package on the board backside, or embedding them in the substrate, shortens the path. Vertical power delivery (Infineon, Vicor, MPS, Empower) is ramping with 1–2 kW parts.

### Board
High-layer-count PCBs (~20–30+ layers), low-loss laminates (Megtron 7/8 class) for 224G SerDes routing, heavy copper for power, plus backdrilling and tight impedance control.`,
deep:`### Loss scaling
For a fixed delivered power $P$ at voltage $V$, conduction loss in a path of resistance $R$ is $(P/V)^2R$. At 0.8 V and 1,200 W, $I$ = 1,500 A. A mere 50 µΩ of lateral resistance dissipates ~110 W and drops ~75 mV, ~10% of supply. That is why the last centimetres matter most, and why voltage is kept high until as close to the load as possible.

### Switching physics
Buck converter losses combine conduction ($I^2R_{ds,on}$), switching ($½V I(t_r+t_f)f_s$), gate charge ($Q_gV_gf_s$), and inductor core and copper losses. Higher $f_s$ shrinks inductors and capacitors (better transients and density) but raises switching losses. GaN FETs (lower $Q_g$, no reverse recovery) allow MHz-range switching at ~48 V input. The board-level trade is size vs efficiency vs transient performance.

### Power-aware architecture
GPUs expose power capping and fast DVFS. At cluster scale, synchronized power swings (all GPUs idling in all-reduce together) create grid-visible oscillations. NVIDIA added power smoothing in GB300 power supplies (energy storage plus software ramp limits) to protect utility equipment.`},
policy:{who:`VRM controllers and power stages: Infineon, MPS (Monolithic Power Systems), Renesas, TI, Vicor, onsemi. PCB: TTM, Victory Giant, Wus, Tripod, Gold Circuit, Unimicron. Laminates: Panasonic (Megtron), EMC, ITEQ.`,choke:`High-end low-loss laminates and high-layer PCB capacity. Taiwan and China dominate PCB manufacturing.`,china:`China is the largest PCB producer by volume (Victory Giant, Shennan, WUS). Many AI-server PCBs are made in China or by Chinese firms in Thailand.`,controls:`Generally uncontrolled. Tariffs and Section 232 actions affect PCB trade.`,
match:`PCB fabrication is one of the few remaining meaningful China exposures in US AI hardware: an estimated 53–56% of global PCB value is made in China.`}});

N({id:'scaleup',parent:'system',title:'Scale-up interconnect (NVLink & SerDes)',short:'224 Gb/s PAM4 lanes over copper: the electrical physics that sizes the rack.',tags:'NVLink NVSwitch SerDes PAM4 copper twinax UALink',
levels:{
simple:`Within a rack, GPUs talk to each other through extremely fast copper links. Each wire pair carries about 200 billion bits per second, using four voltage levels to pack two bits into each symbol. At those speeds, copper loses signal quickly, so the cables can only be a metre or two long. That limit is a big reason today's tightest GPU groups fit inside a single rack.`,
grad:`### NVLink generations
- **NVLink 4 (H100):** 900 GB/s per GPU.
- **NVLink 5 (Blackwell):** 1.8 TB/s per GPU = 18 links × 100 GB/s, each link using 2 lanes × 2 directions at 200G-class PAM4.
- **NVLink 6 (Rubin):** doubles again, ~3.6 TB/s.

NVSwitch chips form a non-blocking crossbar across the rack. Open alternatives: **UALink** (AMD, Broadcom, and others; 1.0 spec in 2025) and Ethernet-based scale-up (Broadcom SUE, "ESUN").

### SerDes basics
Parallel data is serialized onto high-speed differential lanes.
- **PAM4:** 2 bits per symbol, so the symbol rate is half the bit rate. 224 Gb/s ≈ 112 GBd, Nyquist ~56 GHz.
- **Transmit equalization:** FFE.
- **Receive:** CTLE plus DSP-based FFE/DFE, then clock-data recovery.
- **FEC:** RS(544,514) "KP4" and stronger.

PAM4's eye height is one third of NRZ's, a ~9.5 dB SNR penalty, accepted because it halves the bandwidth needed.

### Copper vs optics
Passive copper: zero added power, lowest cost, and lowest latency, but meter-class reach at 200G per lane. Optics: arbitrary reach, but each pluggable 800G/1.6T module draws ~12–30 W and adds cost and failure rates. Inside NVL72, 72 GPUs × 18 links on copper avoids roughly ~20 kW of transceivers per rack.`,
deep:`### Channel physics
Differential twinax insertion loss per length:

$$ IL(f) ≈ a\sqrt f + b f ,  a ∝ \sqrt{πμ_0/σ}/(Z_0 d) ,  b ∝ \sqrt{ε_r}\tanδ $$

Skin depth at 56 GHz in Cu is ~0.28 µm, so surface roughness of copper foil adds significant loss (Huray model). Reflections from connectors and vias (impedance discontinuities) and crosstalk set the SNR floor alongside loss. The equalization budget (~35–40 dB for 224G long-reach SerDes) is shared among host PCB, connectors, cable, and package.

### Shannon framing
Per-lane capacity is roughly $C = B log_2(1+SNR)$. PAM4 at 56 GHz Nyquist sits well below the Shannon bound at typical channel SNRs. Increasing to 448G per lane faces ~100 GHz Nyquist (PAM4) or higher-order modulation with tighter SNR. Copper reach then drops below a metre unless cables or fly-over cabling (bypassing PCB) improve. This is the core of the argument that optics, especially co-packaged optics, must eventually enter the scale-up domain.`},
widget:(h)=>{const w=S.wid(h,'Copper reach vs lane rate','Simplified 26 AWG twinax loss model, IL(f) ≈ 0.55√f + 0.035f dB/m (f in GHz at Nyquist, PAM4). The slider is the dB budget left for the cable after host PCB, package and connectors.');const o=S.out(w);let v;
 const IL=f=>0.55*Math.sqrt(f)+0.035*f;
 const d=S.plot(w,{id:'cu',x:[25,450],y:[0,8],xl:'Lane rate (Gb/s, PAM4)',yl:'Passive reach (m)',series:()=>[{pts:S.fn(r=>v.b/IL(r/4),25,450),label:'reach'}],marks:()=>[{x:224,label:'224G'},{x:448,label:'448G'}]});
 v=S.ctl(w,[{k:'b',label:'Cable loss budget',min:6,max:25,step:0.5,value:12,unit:'dB'}],x=>{v=x;o.innerHTML=[112,224,448].map(r=>`${r}G: ${(x.b/IL(r/4)).toFixed(1)} m`).join(' · ').replace(/^/,'<small>')+'</small>';d()})},
policy:{who:`SerDes IP and silicon: NVIDIA, Broadcom, Marvell, Alphawave, Synopsys, Cadence, Credo (active electrical cables). Cables: Amphenol, Molex, TE, Luxshare.`,choke:`NVIDIA's NVLink ecosystem. 224G SerDes design talent is scarce.`,china:`- **Huawei:** UB-Mesh/UnifiedBus and optical scale-up in CloudMatrix.
- **Cables:** Luxshare (China) is a major copper cable assembler.
- **Optics:** domestic SerDes IP lags at 224G, which pushes Huawei toward optics.`,controls:`- **US:** interconnect bandwidth is a parameter in some 3A090 thresholds (older rules) and in compliant-chip design (H800 had cut NVLink).
- **Broader:** high-speed interconnect IP is otherwise lightly controlled.`}});

N({id:'network',parent:'system',title:'Scale-out networking & optics',short:'Switches, NICs and optical transceivers that tie racks into clusters.',tags:'InfiniBand Ethernet transceiver optics co-packaged optics CPO LPO switch',
levels:{
simple:`Beyond the rack, GPUs talk over networks of switches and fibre-optic cables. At each end of a fibre is a transceiver, a small module that converts electrical signals to laser light and back. A big AI cluster uses hundreds of thousands of them. Newer designs put the optics right next to the switch chip ("co-packaged optics") to save power. Running a very large training job means keeping this whole network balanced so no GPU sits waiting.`,
grad:`### Fabrics
- **InfiniBand** (NVIDIA Quantum-2/X800): lossless, credit-based flow control, in-network reduction (SHARP).
- **Ethernet:** RoCEv2 over NVIDIA Spectrum-X, Broadcom Tomahawk 5/6 and Jericho, Cisco, Arista. Ultra Ethernet Consortium 1.0 spec (2025). Ethernet's share of AI back-end networks grew rapidly in 2024–26.
- **Topologies:** fat-tree/Clos, typically rail-optimized (GPU *k* in every server connects to the same leaf "rail"). Multi-plane designs.

### Transceivers
- **800G:** 8 × 100G, or 4 × 200G (DR4/FR4).
- **1.6T:** 8 × 200G. Uses EMLs or silicon photonics (SiPh) modulators, plus a DSP retimer.
- **Power:** ~12–16 W per 800G, ~20–30 W per 1.6T.
- **Linear pluggable optics (LPO/LRO):** drop the DSP to save ~30–50% power, at a cost in robustness.
- **Co-packaged optics (CPO):** optical engines on the switch package. ~3–5 pJ/bit vs ~15 for pluggables, with better signal integrity, but serviceability and laser reliability concerns (external laser sources).

### Scale
A 100k-GPU cluster with a 3-tier fat tree needs on the order of ~0.5–1M+ transceivers. Network cost is ~10–20% of cluster capex, and optics are a large share of network power.`,
deep:`### Link budget and lasers
A silicon-photonics transmitter uses a Mach–Zehnder or microring modulator driven at ~56–112 GBd. The laser (CW DFB, often external) supplies power. Microrings have small footprint and low drive voltage but are thermally sensitive. Resonance shifts ~0.08 nm/K, which needs heater-based tuning loops. Link budgets sum laser power, coupling losses (fibre-to-chip ~1–2 dB per facet), modulator insertion loss, fibre loss, and receiver sensitivity (photodiode responsivity, TIA noise).

### Collective communication cost
For a ring all-reduce of $S$ bytes over $p$ GPUs with per-GPU bandwidth $B$:

$$ t ≈ 2(p−1)S/(pB) + 2(p−1)α $$ α is the per-step latency.

The bandwidth term saturates at 2S/B, so bandwidth per GPU (not cluster size) sets data-parallel all-reduce time. MoE all-to-all and tensor parallelism stress bisection bandwidth and latency instead. Hence different traffic is mapped onto scale-up vs scale-out tiers.

### Reliability at scale
With ~10^5–10^6 optical links, even a 0.1%/year failure rate implies failures daily. Training jobs checkpoint frequently, and link flaps cause job stalls. Laser reliability and serviceability are the main objections to CPO.`},
policy:{who:`- **Switch silicon:** Broadcom, NVIDIA, Marvell, Cisco.
- **Transceivers:** InnoLight (China), Eoptolink (China), Coherent, Lumentum, Fabrinet (contract manufacturing in Thailand), Accelink, Source Photonics.
- **Silicon photonics:** TSMC (COUPE), GlobalFoundries, Tower.
- **Lasers and EMLs:** Lumentum, Coherent, Mitsubishi, Sumitomo, Broadcom.`,
choke:`- **Lasers:** high-speed EML/CW lasers (Lumentum, Coherent, Japanese makers) and indium phosphide (InP) wafer capacity.
- **Module supply:** Chinese makers hold about 60% of global datacom transceiver revenue (2025 estimate).`,
china:`Chinese firms (InnoLight, Eoptolink) hold about 60% of global datacom transceiver revenue, with some production in Thailand. Domestic InP laser capacity is growing. China also controls key inputs (gallium, germanium, and indium phosphide and indium precursors).`,
controls:`- **US:** the FCC moved in 2025–26 toward restricting Chinese-made optical transceivers, using equipment-authorization authority.
- **US tariffs:** apply to Chinese modules; Thai assembly is the hedge.
- **China:** export licensing on gallium and germanium, and on indium phosphide and two indium precursors (not indium metal), affects InP and Ge-based photodetector supply.`,
match:`Transceivers are covered in ChinaTalk's piece "China, the FCC and the Logic of Transceivers".`}});

N({id:'rack',parent:'system',title:'Rack-scale integration & liquid cooling',short:'Manifolds, cold plates, busbars and 1.4-tonne racks.',tags:'rack liquid cooling cold plate manifold CDU busbar Kyber',
levels:{
simple:`A modern AI rack is closer to industrial machinery than to a classic server cabinet. Thick copper bars carry thousands of amps. Coolant hoses with drip-free quick connectors run to metal "cold plates" bolted onto every chip. A coolant distribution unit pumps the liquid and swaps its heat into the building's water loop. Everything is assembled and tested at the factory, and the whole rack is shipped as one unit.`,
grad:`### Thermal path
Die → TIM1 → lid (or direct die contact) → TIM2 → cold plate (microchannel copper) → coolant (PG25 or water) → manifold → CDU (liquid-to-liquid heat exchanger) → facility water → cooling tower or dry cooler.
- **Coolant:** supply at ~25–45 °C ("warm water"); flow ~1–1.5 L/min per kW.
- **Residual air cooling** for NICs, drives, and power: ~10–20% of rack heat.

### Liquid-cooling options
- **Single-phase direct-to-chip (DLC):** the dominant approach.
- **Two-phase DLC:** refrigerant boiling in the cold plate. Higher heat flux, at the cost of complexity.
- **Immersion (single- or two-phase):** niche for GPUs because of serviceability and fluid issues. PFAS concerns hit two-phase fluids (3M exited Novec).

### Mechanical and power
- ~1.4–1.6 t per rack, so floor loading matters for retrofits.
- 48–54 V busbar fed by power shelves (rectifiers from 415 VAC 3-phase).
- Battery backup units in some designs.
- Next generation: 800 V DC sidecars (2027).`,
deep:`### Heat transfer in a cold plate
Heat flux at die hotspots can exceed ~100–200 W/cm². Convective coefficient in microchannels:

$$ h = Nu·k_f/D_h $$ Laminar flow in channels of hydraulic diameter $D_h$ ~ 100–300 µm gives Nu ~4–8, so h ~ 10^4–10^5 W/m²K.

Total thermal resistance junction-to-coolant must be ≲ ~0.02–0.04 K/W for a 1.2 kW device holding $T_j$ < ~85–105 °C at ~40 °C coolant. TIM resistance, ~0.01 K/W even for good materials over ~8 cm², is often the largest term. That motivates liquid-metal TIMs, solder TIMs, and direct-to-die liquid cooling.

### Pumping power
Coolant temperature rise is $ΔT = P/(\dot m c_p)$. For 132 kW and water-like coolant at ΔT = 10 K, flow is ~190 L/min. Pumping power is $Δp·\dot V$, a few hundred watts to ~1 kW per rack. Raising ΔT (lower flow) saves pumping and enables heat reuse but raises die temperatures. It is an optimization at the facility level ([[cooling|cooling]]).`},
widget:(h)=>{const w=S.wid(h,'Rack heat: liquid vs air','Coolant flow needed to carry rack heat at a given temperature rise. Air at the same heat load shows why air cooling ends around 30–50 kW per rack.');const o=S.out(w);
 S.ctl(w,[{k:'P',label:'Rack power',min:10,max:600,step:5,value:132,unit:'kW'},{k:'dT',label:'Coolant ΔT',min:5,max:20,step:1,value:10,unit:'K'}],v=>{const water=v.P*1000/(3900*v.dT)/1.03*60;const air=v.P*1000/(1005*15*1.2);o.innerHTML=`${water.toFixed(0)} L/min <small>of PG25 coolant · air at ΔT 15 K would need ${(air).toFixed(1)} m³/s ≈ ${(air*2119).toFixed(0)} CFM</small>`})},
policy:{who:`Vertiv, Schneider (Motivair), CoolIT, Boyd, nVent, Delta, Auras, AVC, Cooler Master. Quick disconnects: Stäubli, CPC, Parker. Racks: Foxconn, Quanta, Wiwynn integration.`,choke:`2024–25 shortages: quick disconnects, CDUs, manifold leak-testing capacity.`,china:`Chinese thermal suppliers (e.g. Envicool) are strong domestically. Taiwan-based Auras and AVC (with China plants) supply cold plates globally.`,controls:`Uncontrolled.`}});
