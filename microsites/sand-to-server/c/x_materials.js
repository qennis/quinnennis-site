// Sand to Server: materials and wafer subtrees (x_materials.js)
N({id:'hpq-spruce-pine', parent:'mgsi', ord:0, title:'High-purity quartz (Spruce Pine)', short:'Crucible-grade quartz sand at ~50 ppm total impurity comes overwhelmingly from one North Carolina mining district.', tags:'quartz HPQ Spruce Pine Sibelco Quartz Corp crucible fused silica Helene pegmatite',
levels:{
simple:`Every silicon crystal is grown inside a bowl of glass made from quartz sand. The bowl holds molten silicon at about 1,420 °C for days, so any impurity in the glass leaches into the melt and ruins the crystal.

The cleanest natural quartz on Earth comes from a small area around Spruce Pine, North Carolina, where ancient granite-like rock (pegmatite) cooled slowly and left quartz grains with almost nothing trapped inside. Miners crush it, separate the grains, and wash them in acid and heat them in chlorine to make the final product.

When Hurricane Helene flooded the area in 2024, the chip industry briefly worried, because there is no easy second source.`,
grad:`### What "high-purity" means
HPQ is usually defined as at least 99.995% SiO₂, i.e. roughly 50 ppm of everything else. The grades used for the **inner, melt-contact layer** of semiconductor crucibles are better still: total metals of a few ppm, with Al, Li, Na, K, Fe, Ti each in the sub-ppm to low-ppm range. Impurities that matter most are:
- **Al, Ti:** substitutional in the quartz lattice, so they cannot be washed out.
- **Li, Na, K:** charge-compensate Al³⁺; they diffuse fast and contaminate the melt.
- **Fluid inclusions:** water-filled bubbles that burst and create bubble-related crystal defects.

### Processing chain
1. Hard-rock mining of pegmatite; selective crushing to liberate quartz.
2. Froth flotation and magnetic separation to remove feldspar and mica.
3. Hot chlorination (HCl/Cl₂ at ~1,000–1,300 °C) to volatilise alkali and transition metals as chlorides, plus acid leaching.
4. Fusion of the sand (arc or flame fusion) into fused quartz, then crucible forming.

### Crucible structure
A CZ crucible is two layers: a bubble-composite outer wall (strength, thermal insulation) and a ~1–3 mm transparent, bubble-free inner layer from HPQ. The wall dissolves slowly into the melt; this is the oxygen source for [[oxygen-in-cz]]. The crucible also devitrifies into cristobalite at the hot surface, a particle source.

### Supply
Two operators in the Spruce Pine district, Sibelco and The Quartz Corp, together with a Chinese producer (Pacific Quartz) accounted for roughly 85% of HPQ shipments in 2023 (CRU est.). BloombergNEF estimated Spruce Pine supplied ~80% of HPQ sand for the PV and semiconductor industries in 2024. Solar demand grew from ~28 kt (2021) to ~65 kt (2023), pushing prices from under 10 to over 20 USD/kg before easing.`,
deep:`### Why the impurities are structural
Natural quartz impurities sit in three places: lattice substitutions (Al³⁺, Ti⁴⁺, Ge⁴⁺ replacing Si⁴⁺, with H⁺/Li⁺/Na⁺ as charge compensators), micro-inclusions of other minerals, and fluid inclusions. Only the last two are removable by physical beneficiation. Al in the lattice is removed only by **diffusive sweeping**: at ~1,000 °C under an electric field or in a hot HCl atmosphere, alkali ions are driven out and replaced with H⁺, but Al itself stays. Hence the premium on deposits where Al is intrinsically ~10 ppm or less. Spruce Pine pegmatites crystallised slowly from a water-rich melt at depth, and the low lattice-Al content is usually attributed to that slow, water-rich crystallisation (a geological interpretation, not a fully settled one).

### Why impurities in the crucible reach the crystal
Dissolution of the crucible wall into silicon proceeds through $\\mathrm{SiO_2 + Si \\rightarrow 2\\,SiO}$, so everything in the glass is released with the SiO. For a metal M with crucible concentration $C_M$, wall recession rate $r$, and effective segregation coefficient $k_M$, the contribution to the crystal is proportional to $k_M C_M r$. Metals with $k_M\\ll1$ (Fe, Cu, Ni, Ti) segregate back into the melt and are mostly harmless; those with $k\\sim1$ (Al, B, and O) transfer. This is why boron in quartz (even sub-ppm) matters for p/n compensation, while iron does not.

### Failure modes
- **Cristobalite rings:** devitrification above ~1,200 °C nucleated at surface impurities, spalling particles that nucleate dislocations. Barium-coated crucible surfaces (BaOH-promoted, controlled devitrification) are used in some PV crucibles.
- **Bubble growth:** inner-layer bubbles of ~50 µm expand under reduced pressure; their breakage is a defect source. Inner layers are formed under vacuum or by arc fusion in a controlled atmosphere.
- **Reaction with graphite:** SiO + C → SiC + CO attacks the heater and susceptor, coupling to [[graphite-hot-zone]].

### Frontier and substitution
Synthetic fused silica from SiCl₄ (as for fibre optics) is clean but ~10× costlier. Developments to 2026: alternate HPQ deposits in Norway, Brazil, India, Madagascar, and China's own pegmatite deposits; synthetic inner coatings; recycling of crucible shards. Qualification time for a new crucible source is 12–24 months because each ingot run is expensive.

### Impurity budget from the wall
If the inner crucible layer has impurity concentration $C_M$ (mass fraction), density $\\rho_g=2.2$ g/cm³, and the wall recedes by thickness $\\delta$ during a run over wetted area $A$, the mass of M released is

$$ m_M=\\rho_g\\,A\\,\\delta\\,C_M $$

For a 32-inch crucible with $A\\sim 1.5\\times10^{4}$ cm² and $\\delta$ of order 1 mm, about 3×10³ g of glass dissolves, so a 1 ppm impurity releases ~3 mg into a ~400 kg melt, i.e. ~7 ppb by mass. Even before segregation, that is large compared with the ppta targets for dopants, which is why boron, aluminium and phosphorus in the quartz are held to sub-ppm levels and why only the inner layer is made from the cleanest sand.`},
policy:{
who:`- **HPQ sand:** Sibelco (Belgium; Spruce Pine mines) and The Quartz Corp (Norway/US; Spruce Pine) dominate non-Chinese supply. Pacific Quartz is the main China-based supplier.
- **Fused-quartz crucibles:** Heraeus (Germany), Shin-Etsu Quartz (Japan), Momentive Technologies (US), Ferrotec (Japan/China), and Jiangsu Pacific Quartz (China).
- Shares: ~80% Spruce Pine (BNEF 2024 est.); three producers ~85% (CRU, 2023).`,
choke:`Crucible-grade HPQ is not a commodity: purity is set by geology and cannot be reached by processing low-grade sand. No qualified alternative exists at scale for the inner layer, and re-qualification of a crucible source by a wafer maker takes a year or more. Single-district concentration plus flood risk (Helene, Sept 2024) is the exposure.`,
china:`China's HPQ is lower grade and is used mainly for solar crucibles; China has started its own upgrading and designated HPQ a critical mineral. Chinese wafer makers still import top-grade sand for the inner layer (est.).`,
controls:`No export controls on Spruce Pine quartz as of late 2026. Silicon joined the US critical minerals list in 2025, but no policy specific to Spruce Pine quartz has been verified; single-district concentration is the main fragility. China's critical-mineral designation is a possible precursor to future controls.`}
});

N({id:'carbothermic-chemistry', parent:'mgsi', ord:1, title:'Carbothermic reduction: chemistry and energy', short:'Quartz and carbon in a 2,000 °C arc furnace make 98-99% silicon through SiC and SiO intermediates, at ~11-13 MWh per tonne.', tags:'carbothermic reduction submerged arc furnace SiO SiC metallurgical silicon electrode energy CO2',
levels:{
simple:`To get silicon out of sand you have to remove the oxygen. Oxygen sticks to silicon very tightly, so the only practical way is to react it with carbon at a temperature of about 2,000 °C, hotter than lava. Giant electric arcs between carbon electrodes, each as thick as a tree trunk, provide the heat.

Carbon grabs the oxygen and leaves as carbon monoxide gas, and molten silicon trickles to the bottom to be tapped like iron in a blast furnace.

It is cheap and crude: the silicon is about 99% pure, fine for aluminium alloys and silicones, but a hundred million times too dirty for chips.`,
grad:`### Overall and actual reactions
The textbook reaction is

$$ \\mathrm{SiO_2 + 2\\,C \\rightarrow Si + 2\\,CO} $$

but in the furnace it proceeds through two zones:
- **Lower, hot zone (>1,900 °C):** $\\mathrm{SiO_2 + Si \\rightarrow 2\\,SiO(g)}$ and $\\mathrm{SiC + SiO_2 \\rightarrow Si + SiO + CO}$.
- **Upper, cooler zone (~1,500–1,700 °C):** SiO rises and reacts with carbon to form SiC, $\\mathrm{SiO + 2C \\rightarrow SiC + CO}$, while some SiO is lost as silica fume (a valuable by-product, microsilica).
- **Key coupling:** $\\mathrm{2\\,SiC + SiO_2 \\rightarrow 3\\,Si + 2\\,CO}$. The furnace works only if the SiO/SiC ratio stays balanced; excess SiC accumulates and crusts the hearth.

### Furnace
A submerged-arc furnace has 3 carbon (Söderberg or prebaked) electrodes, 1–2 m in diameter, carrying tens of kA at tens of volts. Charge: lump quartz (10–100 mm), carbon sources (low-ash coal, charcoal, coke, woodchips for porosity and gas permeability), at ~1,800–2,100 °C near the electrode tips. Silicon is tapped every few hours and refined by oxygen/air blowing and slag treatment to remove Ca and Al.

### Energy and emissions
- **Electricity:** ~11–13 MWh per tonne of Si; furnace power 20–50 MW each.
- **Carbon:** the process emits ~4–5 t CO₂ per tonne Si counting the reductant (biocarbon lowers net emissions).
- **Yield:** 80–90% of silicon units; remainder lost as fume and SiC.
- **Purity:** 98.5–99.5% Si; main impurities Fe, Al, Ca, Ti, B, and P. Boron and P come from quartz and carbon sources and are the problem for [[tcs-synthesis-distillation]].

### Why it matters
Most MG-Si goes to aluminium alloys (Al-Si cast), silicones, and as the feedstock for polysilicon. China produces about 87% of reported world silicon-metal output (USGS 2025 est.), with Yunnan/Sichuan hydropower and Xinjiang coal power setting the cost. A few percent of MG-Si becomes polysilicon, but this stream drives the PV industry.`,
deep:`### Thermodynamics
The standard Gibbs energy for $\\mathrm{SiO_2(s) + 2C(s) \\rightarrow Si(l) + 2CO(g)}$ is favourable only when the CO partial pressure term dominates entropically:

$$ \\Delta G = \\Delta H - T\\Delta S + 2RT\\ln\\frac{p_{CO}}{p^\\circ} $$

with $\\Delta H\\approx +690\\ \\mathrm{kJ/mol}$ and $\\Delta S\\approx +360\\ \\mathrm{J/mol\\,K}$. Setting $\\Delta G=0$ at $p_{CO}=1$ bar gives $T\\approx 1{,}920\\ \\mathrm{K}\\;(\\approx1{,}650\\ ^\\circ\\mathrm{C})$ as a thermodynamic minimum; real furnaces run hotter for kinetics, heat transfer, and to ensure the reaction $\\mathrm{SiC+SiO_2}$ goes. The reaction enthalpy alone is $690\\ \\mathrm{kJ/mol} / 28.1\\ \\mathrm{g/mol} \\approx 24.6\\ \\mathrm{MJ/kg}$, or ~6.8 MWh per tonne of Si; adding charge heating, off-gas sensible heat, and electrode and shell losses, the practical 11–13 MWh/t implies ~55–65% thermal efficiency.

### Mass transport
SiO partial pressure above the hot zone is $\\sim 0.5$–1 bar at 1,900 °C; condensing in the upper charge gives $\\mathrm{2\\,SiO \\rightarrow Si + SiO_2}$, producing the fume and also recycling Si back down. SiO recovery $\\eta_{SiO}$ is the figure of merit: each percent of SiO lost to fume is ~1% silicon yield lost. Gas permeability of the charge (hence woodchips) sets the CO/SiO flow resistance and avoids "crust" and blowouts.

### Frontier
- **Biocarbon and CO₂ capture** to push toward net-zero MG-Si (Elkem, Ferroglobe).
- **Solar-thermal and plasma/hydrogen reduction** of SiO₂ (research; thermodynamically $\\mathrm{SiO_2+2H_2}$ is unfavourable below ~2,000 K, so a pure H₂ route is not simple).
- **Electrolytic (molten-salt) reduction:** Solid-oxide/FFC-type processes can in principle give solar-grade Si directly with ~ 4–6 MWh/t reaction energy, but have not displaced the arc furnace.
- **Open problem:** a route to produce 6N+ silicon directly, bypassing the chlorosilane loop, remains unsolved at cost parity.

### Electrical design
A three-phase submerged-arc furnace delivers $P=\\sqrt3\\,V_{LL}\\,I\\cos\\phi$ at tens of volts and tens of kA per electrode. The electrode tip sits in a cavity of molten and semi-molten charge; the cavity size and the resistance of the coke bed set where the heat is released. Electrode consumption is ~100 kg per tonne of silicon (est.), and electrode breakage and slip are the major operational risks. Furnace operators control the **electrode penetration depth** to keep the cavity at the point where SiO generation and SiC formation balance.

### Yield and by-products
Silica fume (microsilica) captured in the off-gas filters is 10–20% of silicon output by mass and is sold into concrete; SiO that escapes as fume is lost silicon, so recovery of heat from the CO-rich off-gas (power generation) matters for both economics and emissions.`},
policy:{
who:`About 87% of reported world silicon-metal output is Chinese (USGS 2025 est.; Yunnan, Sichuan, Xinjiang, Inner Mongolia). Non-Chinese: Elkem (Norway), Ferroglobe (Spain/France/US), Wacker (Germany; captive), Dow (US), Globe Specialty/Ferroglobe, Rima (Brazil), Mississippi Silicon (US).`,
choke:`MG-Si is a commodity; the choke is not the metal but its quality (low B and P) and cheap electricity. Chinese hydropower seasonality moves prices.`,
china:`China dominates MG-Si capacity; several provinces have power-use curbs that periodically cut output. China's polysilicon build-out consumes most of the MG-Si not used in alloys and silicones.`,
controls:`Not a controlled item. US and EU antidumping duties on Chinese silicon metal exist; Silicon was added to the US critical minerals list in the final 2025 USGS update, and a 2025 Section 232 investigation covers polysilicon and its derivatives.`}
});

N({id:'tcs-synthesis-distillation', parent:'poly', ord:0, title:'Trichlorosilane synthesis and distillation', short:'MG-Si becomes liquid SiHCl3, which is distilled to ppt-level B and P removal; this is where the real purification happens.', tags:'trichlorosilane TCS SiHCl3 STC hydrogenation fluidized bed distillation boron phosphorus Rochow chlorosilane',
levels:{
simple:`Silicon metal is dirty, and you cannot just filter the dirt out. Instead, chemists turn the silicon into a liquid compound that boils at only 32 °C, called trichlorosilane. They react silicon powder with hydrogen chloride gas to make it.

Because the impurity compounds (boron, phosphorus, iron, aluminium) boil at different temperatures, you can separate them by distillation, the way you separate alcohol from water. Tall distillation columns repeat the separation again and again.

After that, the purified liquid is ready to be turned back into solid silicon, now thousands of times cleaner than before.`,
grad:`### Synthesis
- **Direct chlorination (hydrochlorination):** $\\mathrm{Si + 3\\,HCl \\rightarrow SiHCl_3 + H_2}$ in a fluidized bed at ~300–350 °C. Exothermic, needs cooling. Yield ~85–90% TCS with SiCl₄ (STC) as the main by-product.
- **STC hydrogenation (loop closing):** $\\mathrm{SiCl_4 + H_2 \\rightleftharpoons SiHCl_3 + HCl}$ at ~1,100 °C (thermal) or the cold-hydrogenation variant $\\mathrm{Si + 3\\,SiCl_4 + 2\\,H_2 \\rightarrow 4\\,SiHCl_3}$ at ~500 °C, 20–30 bar over a Cu catalyst. This lets a plant recycle STC rather than dispose of it.

### Distillation
TCS (bp 31.8 °C) is separated from SiCl₄ (57.6 °C), SiH₂Cl₂ (8.3 °C), BCl₃ (12.5 °C), PCl₃ (76 °C), AlCl₃ and FeCl₃ (non-volatile), and carbon-bearing chlorosilanes (CH₃SiCl₃, 66 °C). Challenges:
- **Boron:** BCl₃ and borane complexes lie close to TCS volatility. Hard to remove below ppb without many stages or adsorbents.
- **Phosphorus:** PCl₃ is easier, but forms complexes.
- **Carbon:** methylchlorosilanes lead to SiC inclusions and carbon in the poly.

Typical plant: 3–6 columns of 40–100 trays; reflux ratios 10–30; energy-intensive (heat integration recovers much of it). Adsorption beds, complexation of BCl₃ with additives, and partial hydrolysis are used for "deep" B/P removal.

### Targets
Electronic grade requires B and P in the **low ppta** range and metals ppta-to-ppba; solar grade tolerates ~ppba levels. A 100 kt/yr plant processes hundreds of kt of TCS per year; the working inventory and steam demand are why polysilicon plants cluster near cheap power.

### Safety
TCS is pyrophoric/flammable and hydrolyses to HCl; chlorosilane fires (and the explosion risk from shock-sensitive polychlorosilane deposits) are a known hazard.`,
deep:`### Separation physics
Relative volatility $\\alpha_{ij}=\\dfrac{K_i}{K_j}$ governs column design; for $N_{min}$ theoretical stages at total reflux (Fenske):

$$ N_{min}=\\frac{\\ln\\!\\left[\\dfrac{x_{D,i}}{x_{D,j}}\\cdot\\dfrac{x_{B,j}}{x_{B,i}}\\right]}{\\ln\\alpha_{ij}} $$

For BCl₃/TCS $\\alpha$ is large (BCl₃ is more volatile), so BCl₃ concentrates in the overheads, but some boron species (e.g. $\\mathrm{HBCl_2}$, $\\mathrm{B_2H_6}$-derived adducts, chlorosilyl–borane adducts) have $\\alpha\\to1$ relative to TCS, so the effective $N$ blows up. Removing a factor of $10^{3}$ in B needs not only ~$\\ln(10^3)/\\ln\\alpha$ stages but also an additive (e.g. ketones or nitriles) forming a nonvolatile complex.

### Hidden contaminants
Carbon enters via methylchlorosilanes whose boiling points are within a few °C of TCS; doping-level carbon appears as substitutional C (Cs) and is monitored by FTIR at 607 cm⁻¹ and by low-temperature PL. Metals appear as chlorides (FeCl₃) and are carried over by entrainment in the fluidized bed fines.

### Frontier
- **Reactive distillation and dividing-wall columns** (~20–30% energy savings).
- **Silane route** ($\\mathrm{SiH_4}$ by redistribution of TCS, then distillation; silane distils at $-112$ °C and is far easier to purify to 11N) used by REC-type FBR and Wacker-type granular poly. See [[fbr-polysilicon]].
- **Open problem:** direct, low-temperature B removal (selective adsorption/membrane) without an extra silane step.

### Hydrogenation equilibrium
The conversion of silicon tetrachloride to trichlorosilane,

$$ \\mathrm{SiCl_4+H_2\\rightleftharpoons SiHCl_3+HCl},\\qquad K_p=\\frac{p_{TCS}\\,p_{HCl}}{p_{STC}\\,p_{H_2}} $$

is endothermic, so equilibrium conversion rises with temperature; at ~1,100 °C and a hydrogen excess it reaches only ~20–30% per pass (est.), which is why the reactor effluent must be quenched rapidly to avoid reversion and why large recycle flows dominate the plant. The cold route in a fluidized bed with silicon metal consumes silicon directly and operates at 20–30 bar and ~500 °C, trading higher pressure and catalyst handling for lower energy.

### Practical column design
With $\\alpha\\approx 1.4$–2 between key pairs and demanded purities of 10⁻⁹–10⁻¹¹, columns have 60–100 stages and reflux ratios of 10–30. Heat integration (column feed/ bottom exchange, vapour recompression) is mandatory since the steam consumption of purification can rival the electricity of deposition. Boron-removal additives are proprietary and are a major source of difference in plant quality.`},
policy:{
who:`Integrated polysilicon makers run their own chlorosilane loops (Wacker, Hemlock, Tokuyama, OCI, Tongwei, GCL, Daqo, Xinte, East Hope). Chlorosilanes also feed silicones (Dow, Wacker, Momentive, Shin-Etsu) and fumed silica.`,
choke:`Plant know-how in boron removal and closed-loop STC recycle is protected process knowledge; it is not an equipment commodity.`,
china:`China holds the large majority of polysilicon capacity (~90%+ for all grades; Chinese Siemens plants have approached electronic-grade quality in some cases).`,
controls:`Chlorosilane process tech is not on current export-control lists. China's 2025 Announcement 62 (suspended Nov 2025 to Nov 2026, extended on Nov 9, 2026 to Jan 10, 2027) concerns rare-earth technology, not silicon.`}
});

N({id:'siemens-reactor', parent:'poly', ord:1, title:'Siemens CVD reactor', short:'Electrically heated silicon rods at ~1,100 °C grow in a bell jar from SiHCl3 and H2, taking ~100 hours and ~50-70 kWh per kg.', tags:'Siemens reactor bell jar rods slim rod CVD polysilicon deposition energy kWh/kg popcorn',
levels:{
simple:`Imagine a large glass bell jar with thin silicon rods standing inside, glowing orange because electric current is flowing through them. A gas of purified trichlorosilane and hydrogen is blown in.

Where the gas touches the hot rod, it breaks apart and deposits fresh silicon, atom by atom, so the rod thickens like a candle being dipped in wax. After roughly four days each rod is as thick as a person's thigh and weighs hundreds of kilograms.

The rods are cut into chunks (they look like gravel or cauliflower) and sold to crystal growers.`,
grad:`### Reactor
A water-cooled steel base plate and bell jar, with U-shaped silicon rod pairs (**slim rods**, ~7–10 mm) connected by silicon bridges and clamped in graphite electrodes. Modern reactors hold 36–72+ rod pairs and yield ~10–15 t per batch. Rods are started with a high-voltage burst (silicon is nearly insulating at room temperature; it conducts when hot or doped) and then driven by controlled current to hold the rod surface at ~1,050–1,150 °C.

### Chemistry
$$ \\mathrm{SiHCl_3 + H_2 \\rightarrow Si + 3\\,HCl} $$
competing with $\\mathrm{4\\,SiHCl_3 \\rightarrow Si + 3\\,SiCl_4 + 2\\,H_2}$ (thermodynamic equilibrium favours significant STC). Per-pass silicon conversion is only ~10–20% of the Si fed, so off-gas (HCl, H₂, STC, TCS) is recovered, condensed and recycled; H₂ is purified in a closed loop.

### Rod quality
- **Gas flow and temperature** set deposition morphology. Too high a growth rate or too low a temperature produces porous "popcorn" (fine-grained, gas-entrapping) silicon that cannot be melted reliably.
- **Rod surface temperature** limits growth to ~0.5–1 mm/h in diameter.
- **Contamination** comes from graphite electrodes (C), reactor walls (Fe, Cr, Ni), and the gas.

### Energy
Older reactors used >100 kWh/kg; modern Siemens plants: ~50–70 kWh/kg for the CVD step (most is radiation loss from the rod to the cooled wall), plus distillation and hydrogenation, for a **total of ~60–100+ kWh/kg** by plant (est.). Improvements: larger reactors (smaller surface-to-volume), better reflectors, and heat integration.

### Post-processing
Rods are cut, crushed in clean, controlled-contamination crushers (tungsten-carbide or silicon-lined), surface-etched in HF/HNO₃, and packed in cleanroom bags. For electronic grade, "chunk" size and surface cleanliness matter for CZ charging.`,
deep:`### Heat budget
The rod radiates to the cooled wall at ~300–400 K. The Stefan–Boltzmann power per rod length $L$ of diameter $d$:

$$ P_{rad}=\\varepsilon\\,\\sigma\\,\\pi d L\\,(T_r^4-T_w^4)\\;\\approx\\; 0.6\\times5.67\\times10^{-8}\\,\\pi d L\\,(1380^4-350^4) $$

giving ~50–150 kW/m² of radiating surface; additionally, convective losses to the gas are ~20–30% of the total. Electrical power per unit silicon scales as surface/volume $\\propto 1/d$, so energy per kg falls as rods thicken, but the TCS conversion falls when rods are crowded (gas starvation), and deposition becomes mass-transport limited.

### Kinetics
Deposition is limited at low T by surface reaction (activation energy ~150 kJ/mol) and at high T by boundary-layer diffusion of TCS and desorption of HCl. A common compromise is ~1,100 °C where both matter; above ~1,150 °C homogeneous nucleation in the gas gives silicon dust (lost yield).

### Failure modes
- **Rod fall-over** from thermal stress when rod diameters and bridges differ.
- **Electrode failure** and overheated bridge: current crowding.
- **Contamination from reactor wall flaking** (SiCl₄–Fe).
- **Doping:** residual B and P in the gas appear in the rod with distribution close to unity; p- or n-type conversion of "intrinsic" feedstock is a common acceptance test (float-zone resistivity of a core sample; see [[float-zone]]).

### Frontier
Large (>48-pair) reactors with CFD-optimised flow, reflective liners, closed-loop pyrometry; hot-rod "monocrystal-like" tendencies for high-grade; and competition from granular FBR (~70–80% less energy claimed; see [[fbr-polysilicon]]). In 2024–2026 Chinese FBR claims, price pressure, and the shift to N-type solar cells (which want higher purity) are pushing even Siemens plants to improve purity and lower electricity use.

### Mass balance and recycle
Stoichiometry requires $135.5/28.09\\approx4.8$ kg of SiHCl₃ per kg of silicon, but with ~10–20% single-pass conversion the reactor must be fed ~25–50 kg of TCS per kg of Si, with the remainder returned through condensation, distillation and hydrogenation of the co-product SiCl₄. Rod growth follows

$$ \\frac{dd}{dt}=\\frac{2\\,\\dot m''_{Si}}{\\rho_{Si}} $$

where $\\dot m''_{Si}$ is the deposition mass flux per unit rod surface (~15–30 µg/cm²·s at practical conditions). At ~0.5–1 mm/h diameter growth a rod grows from 8 mm to ~150–200 mm over 100–200 hours; the rod surface temperature must be lowered as diameter increases to avoid the centre melting (silicon melts at 1,414 °C, and internal heat generation at constant current raises the core temperature), a key control constraint that limits final rod diameter.`},
policy:{
who:`Siemens-process leaders: Wacker (Burghausen, Germany; also Charleston, TN), Hemlock Semiconductor (Michigan; Dow/Corning/Shin-Etsu), Tokuyama (Japan; VLD variant), OCI (Malaysia), and Chinese producers Tongwei, GCL, Daqo, Xinte, East Hope.`,
choke:`Electronic-grade polysilicon requires closed-loop purification expertise; capacity for 11N is limited, and the semiconductor segment is only a few percent of poly volume (est. ~25–35 kt/yr of electronic grade vs >1,000 kt solar-grade).`,
china:`China's share of total polysilicon is ~90%+ (2025 est.), and Chinese electronic-grade output (Asia Silicon, Hongyuan/ Qinghai Lihao, Daqo, Hesheng, Xinte) has grown, with domestic 300 mm wafer makers qualifying it.`,
controls:`Not export-controlled. US Section 301 and a 2025 Section 232 investigation on polysilicon and derivatives, plus UFLPA (Xinjiang) detentions, shape trade flows.`}
});

N({id:'fbr-polysilicon', parent:'poly', ord:2, title:'Fluidized-bed (granular) polysilicon', short:'Silane or TCS decomposes on seed beads in a fluidized bed, using ~70-80% less energy than Siemens but with harder purity control.', tags:'FBR granular polysilicon silane REC Wacker GCL fluidized bed seeds hydrogen',
levels:{
simple:`The Siemens process grows silicon on hot rods; the fluidized-bed process grows it on a swirling cloud of tiny silicon beads, like a popcorn machine where each kernel keeps getting a new coat.

A hot silicon-bearing gas flows up through the beads. They collect more silicon, grow, sink to the bottom, and are drained out as little silicon pellets. New seeds are added continuously.

Because the beads have enormous surface area, far less electricity is wasted heating and far more gas is converted per pass. The trade-off: beads rub together and touch hot walls, which makes it hard to keep them as clean as rods.`,
grad:`### Concept
Granular Si (0.5–3 mm beads) grows in a fluidized-bed reactor (FBR) at ~600–800 °C (silane) or ~900–1,100 °C (TCS). Fresh seeds, made by crushing or by in-bed attrition, replace beads removed at the bottom, so the process runs **continuously** instead of by the batch.

### Routes
- **Silane FBR:** $\\mathrm{SiH_4 \\rightarrow Si + 2\\,H_2}$ at ~650 °C. Silane is made from TCS by redistribution (or from Mg₂Si/ NaAlH₄ routes) and distilled/ adsorbed to extreme purity. This route was used by REC (Moses Lake, Washington) and in some Chinese plants.
- **TCS FBR:** used by Wacker (granular "FBR" poly) and Chinese producers (e.g., GCL's granular silicon, claimed ~ 70–80% lower energy, and lower carbon).
- **Heat:** typically external wall heating or microwave/ resistive heating; the large gas-solid contact avoids radiation losses to a cold wall.

### Advantages
- **Energy:** ~10–30 kWh/kg for the deposition step (claims vary).
- **Continuous operation**, smaller footprint and capital per tonne.
- **Granular feed** flows through pipes and is suited to continuous CZ (CCZ) recharge and to the "Recharge CZ" (RCZ) process, where free-flowing pellets fill the crucible more densely than rod chunks.

### Challenges
- **Contamination from walls** (Fe, Cr, Ni, C) and attrition; liners of quartz/SiC/Si coatings are used.
- **Fines** and homogeneous nucleation (silane dust, especially at high T) reduce yield.
- **Hydrogen/entrapped gas:** granules carry H₂ inclusions that cause "spitting" when melted, so pellets need a dehydrogenation anneal.
- **Purity:** historically ~9N; Chinese plants say they now supply N-type PV, but electronic grade is still dominated by Siemens rods (est.).

### Market status (2026)
Granular poly is a meaningful share of Chinese PV supply (GCL and others; a growing share by company claims) and Wacker supplies granular grades; REC Silicon's Moses Lake plant was idled in 2025 (est.). For semiconductors, FBR is accepted mainly for non-leading-edge crystals and as part of blends.`,
deep:`### Reactor physics
Fluidization requires superficial gas velocity above minimum fluidization $u_{mf}$ and below terminal velocity $u_t$. For bead diameter $d_p$, the Ergun pressure drop at minimum fluidization equals the bed weight per unit area:

$$ \\frac{150(1-\\varepsilon_{mf})}{\\varepsilon_{mf}^3}\\frac{\\mu u_{mf}}{d_p^2\\Phi^2}+\\frac{1.75}{\\varepsilon_{mf}^3}\\frac{\\rho_g u_{mf}^2}{d_p\\Phi}=\\frac{(\\rho_s-\\rho_g)g}{1} $$

With $\\rho_s=2.33\\ \\mathrm{g/cm^3}$ and a light, hot H₂-rich gas, $u_{mf}$ is of order 0.5 m/s for 1 mm beads in hot H₂ (est. from the Wen–Yu correlation). Bubble coalescence then governs gas bypass: in a bubbling bed, silane can pass in bubbles without contacting beads and decompose homogeneously, making fines. Reactor designs therefore separate a hot reaction zone from a cooler fluid zone and keep silane concentration below ~20–30% by H₂/Ar dilution.

### Deposition kinetics
Silane pyrolysis is first order at the surface, $r=k_s[\\mathrm{SiH_4}]$, with a high activation energy (est. ~200 kJ/mol), but homogeneous gas-phase decomposition via silylene ($\\mathrm{SiH_4\\rightarrow SiH_2+H_2}$) competes above ~ 700 °C. The ratio of surface to volume reaction rate sets the fraction of Si that ends up as dust, hence the typical single-pass bead-bed design with high solids hold-up (very high surface area per volume, ~10³ m²/m³).

### Impurity transfer
Because beads contact walls, metals diffuse in at ~ppba levels; in beds with silicon-lined walls, the dominant contaminants become carbon and bead-surface oxide. Surface oxygen (native oxide on a 1 mm bead is ~10⁻⁶–10⁻⁵ by mass) is released in the CZ melt as SiO.

### Frontier and open problems
- Wall-less/ levitated and microwave-heated beds.
- Atmospheric-pressure low-dust "Chinese silane" processes claiming 9N–10N at low cost.
- Whether granular feedstock can meet 11N and dislocation-free requirements at 300 mm leading-edge. Open; qualification takes years because impurity effects show up only in device yield.

### Bead growth and dehydrogenation
A single bead grows according to

$$ \\frac{d\\,d_p}{dt}=\\frac{2\\,M_{Si}\\,k_s\\,C_{g}}{\\rho_{Si}} $$

(surface-reaction limited), so a bead growing at ~ a few µm/min doubles its diameter in hours; classification at the bottom of the bed pulls out the largest beads while small seeds are added. Granules made from silane carry hydrogen (tens of ppm by mass) in voids and as Si–H, which is released violently on melting ("spitting") unless the beads undergo a dehydrogenation anneal at roughly 800–1,000 °C under vacuum or inert gas. Chlorosilane-based beads carry less hydrogen but may contain chlorine; both effects limit how much granular feed can be used in a CZ charge without process adjustments.`},
policy:{
who:`Granular poly: Wacker (Germany, US), GCL Technology (China, claims large capacity), REC Silicon (Norway; Moses Lake idled in 2025, est.), Hanwha Qcells interest; other Chinese entrants (Hongyuan, Daqo trials).`,
choke:`For semiconductors, the choke is purity demonstration: wafer makers must qualify any new feedstock over multiple crystal and device-yield cycles.`,
china:`GCL's granular silicon is a major Chinese bet on lower energy and carbon (company claims ~70% less energy than Siemens); adoption for electronic grade is limited (est.).`,
controls:`None specific. Silane and polysilicon trade is mainly shaped by tariffs, forced-labour rules (UFLPA), and 2025 Section 232 scrutiny.`}
});

N({id:'polysilicon-purity-11n', parent:'poly', ord:3, title:'11N purity: impurity physics and metrology', short:'Electronic-grade silicon has dopants at tens of parts per trillion and metals lower still; measuring that requires growing a crystal first.', tags:'11N purity ppta impurity boron phosphorus carbon metals ICP-MS float zone FTIR photoluminescence lifetime',
levels:{
simple:`"11N" means 99.999999999% pure: about one foreign atom per hundred billion silicon atoms. A single grain of sand has about 10¹⁸ atoms, so even 11N silicon has millions of wrong atoms in it. But it is the right kind of "wrong" that counts.

The worst offenders are boron and phosphorus, because they change how electricity flows. Metals like iron and copper are nearly as bad because they quietly trap electrons and make chips leak.

Measuring this is hard. You can't just weigh impurities, so labs melt a sample into a perfect crystal and check how well it conducts electricity.`,
grad:`### Which impurities matter and why
| Impurity | Effect | Typical EG target |
|---|---|---|
| B, P, Al, As (dopants) | Set resistivity, compensate intentional doping | B, P < ~10–50 ppta each |
| C | Substitutional C nucleates oxygen precipitates; SiC particles | < ~0.1–0.3 ppma |
| Fe, Cr, Ni, Cu, Zn, Ti | Deep levels; lifetime killers; metal precipitates | ppta–sub-ppba |
| Na, K, Ca | Oxide charge, mobile ion contamination | sub-ppba |
| O | Mostly added in CZ, not poly | n/a |

### Impurity-to-device link
Dopant impurities (ppta) compensate: in a p-type wafer at 10¹⁵ cm⁻³ boron (~20 ppb), a ppta-level P shift is small, but lightly doped (high-resistivity) wafers for RF-SOI, detectors, and power IGBTs at 10¹²–10¹³ cm⁻³ need dopant control near 1 ppta. Deep metals hit minority carrier lifetime: $\\tau=1/(\\sigma v_{th} N_t)$.

### Metrology
- **Float-zone resistivity/lifetime of a test rod:** grow a single crystal from a poly rod core in a FZ furnace, then measure resistivity (4-point probe) and type. This is the **standard acceptance test** of EG poly (SEMI MF1723-type procedures).
- **Low-temperature FTIR / photoluminescence (LT-PL):** quantify B, P, As, Al at ppta via bound-exciton emission lines (the standard "SEMI MF1389" method for B/P in Si).
- **ICP-MS / GD-MS / NAA:** bulk metals at ppta–ppba after dissolution; neutron activation for selected metals.
- **Surface metals:** VPD-ICP-MS on chunk surfaces; surface contamination of chunks matters because it melts into the charge.
- **Carbon/oxygen:** FTIR at 607 and 1107 cm⁻¹ on FZ-grown crystals.

### Why we need crystals to measure
Poly is polycrystalline, with grain boundaries that scatter carriers and mask electrically active dopant concentrations. Only after a crystal growth step is resistivity meaningful. This coupling is why feedstock qualification takes months.`,
deep:`### Compensation and resistivity
For a crystal with net acceptor concentration $N_A$ and donor concentration $N_D$, majority-carrier density $|N_A-N_D|$ sets resistivity $\\rho=1/(q\\mu |N_A-N_D|)$. At ppta level, 1 ppta = $5\\times10^{10}\\ \\mathrm{cm^{-3}}$ (Si density $5\\times10^{22}\\ \\mathrm{cm^{-3}}$), so 10 ppta of net boron give ~$5\\times10^{11}$ cm⁻³ and $\\rho\\approx 28\\ \\mathrm{k\\Omega\\,cm}$. FZ silicon with $\\rho>10\\ \\mathrm{k\\Omega\\,cm}$ is a direct measure of ~10 ppta dopant balance. High-resistivity RF-SOI substrates demand >3 kΩ·cm; detector grade >10 kΩ·cm.

### Mechanism of segregation limits
Because $k_B\\approx 0.8$ and $k_P\\approx 0.35$ (see [[segregation-scheil]]), crystal growth cannot remove B or P; it can only redistribute them along the ingot. Hence the feedstock must carry them at the target level. Zone-refining of silicon removes P well (k_P = 0.35) but boron poorly, which is why even FZ crystals use feedstock cleaned by chlorosilane chemistry first.

### Deep levels and lifetime
Interstitial Fe in p-Si: $\\sigma_n\\approx 4\\times10^{-14}$ cm² (Fe_i), so $N_{Fe}=10^{10}$ cm⁻³ gives $\\tau\\approx 1/(4\\times10^{-14}\\times10^7\\times10^{10})\\approx 250\\ \\mu\\mathrm{s}$. For image sensors and DRAM, generation lifetime $\\tau_g$ drives dark current: $J_{gen}=qn_iW/\\tau_g$.

### Frontier
- **Isotopic purity:** $^{28}$Si enriched to 99.9998% for the quantum-computing and Avogadro projects (spin-0 host), grown by CVD/ CZ from SiF₄ derived silane. The 29-Si abundance (4.7%) cuts spin coherence in qubits; 2024–2026 quantum-dot qubit companies use ²⁸Si epi layers.
- **Metrology limits:** quantitative LT-PL below ppta, and sampling statistics (a 100 g test sample is a tiny fraction of tons).
- **Open problem:** impurities below detection thresholds that still reduce yield; correlations between feedstock lots and DRAM retention tails are tracked statistically by wafer makers.

### Sampling statistics
A 100 g test sample contains $N_{Si}\\approx2.1\\times10^{24}$ atoms, so a boron content of 10 ppta corresponds to

$$ N_B=x\\,N_{Si}=10^{-11}\\times2.1\\times10^{24}\\approx2\\times10^{13}\\ \\text{atoms} $$

which is large enough to measure by low-temperature photoluminescence but tiny relative to a ton-scale batch: the chunk-to-chunk variation, not the instrument, limits knowledge of the lot. Clean-room sampling protocols, grain-structure checks (to avoid poor-quality popcorn contributions), and statistically-designed rod sampling are therefore as important as the analytic method.`},
policy:{
who:`Electronic-grade polysilicon: Wacker, Hemlock, Tokuyama, OCI, and a growing set of Chinese suppliers. Metrology: PV/semiconductor labs at the wafer makers, plus vendors such as Thermo Fisher, Agilent (ICP-MS), Bruker (FTIR).`,
choke:`The purity itself is the choke: only a handful of plants make the highest grades. Qualification by wafer makers is long and customer-specific.`,
china:`Chinese producers claim 11N-grade capability for several kt/yr (company statements, est.); domestic wafer makers (NSIG, Zhonghuan) are qualifying domestic material to reduce reliance on Wacker/Hemlock/Tokuyama.`,
controls:`No specific control on polysilicon. US BIS ECCN 3C004 covers very-high-purity hydrides of P, As and Sb (purity above 99.999%); check current lists for other cases.`}
});

N({id:'polysilicon-market-structure', parent:'poly', ord:4, title:'Polysilicon market: solar vs electronic grade', short:'Electronic-grade poly is a ~30 kt/yr niche beside >1,000 kt of solar poly, mostly Chinese; that imbalance shapes semiconductor supply.', tags:'polysilicon market solar electronic grade Wacker Hemlock Tokuyama Tongwei GCL Daqo overcapacity',
levels:{
simple:`Most polysilicon in the world goes into solar panels, not chips. Solar panels use more than 1 million tonnes a year; chips use only a few percent of that, but they need far purer material.

China built enormous solar-grade capacity and now supplies most of the world's polysilicon. A small group of Western and Japanese companies still dominate the ultra-pure grade used for the most advanced chips.

So the chip industry rides on an industry whose scale is set by solar demand: when solar prices crash, some polysilicon factories shut, and the semiconductor-grade makers have to defend their niche.`,
grad:`### Two markets
| | Solar grade | Electronic grade |
|---|---|---|
| Volume | >1,000 kt/yr (2024–25 nameplate capacity far above demand) | ~25–40 kt/yr (est.) |
| Purity | 6N–9N | 9N–11N |
| Price | collapsed to roughly 4–7 USD/kg in 2024–25 | historically 25–40+ USD/kg for top grades (est.) |
| Producers | Tongwei, GCL, Daqo, Xinte, East Hope, Wacker, OCI | Wacker, Hemlock, Tokuyama, plus Chinese entrants |

### Dynamics
- Chinese solar capacity expansions (2021–2023) drove prices down >60%; 2025 saw government "anti-involution" consolidation talk to cut capacity and restore margins.
- Western producers pivoted to semiconductor grade, specialty silicones, and policy-driven demand (e.g., US tariffs, EU/US "non-Chinese supply" mandates).
- For chip makers, polysilicon is a small cost (~USD 10–20 per wafer), so security of supply, not price, drives decisions.

### Key players
- **Wacker (Germany):** the largest non-Chinese, with granular and rod products; reliable supplier to Siltronic and other wafer makers.
- **Hemlock (US, Michigan):** supplies Shin-Etsu/ SUMCO and US government-linked demand; its parent includes Dow, Corning and Shin-Etsu.
- **Tokuyama (Japan):** VLD process; electronic grade for Japanese wafer makers.
- **OCI (Malaysia), REC (US/Norway):** more PV-focused, with REC's US plant idled in 2025 (est.).

### Linkage to wafers
Wafer makers often qualify two or three poly sources; the lead time for new qualification is 6–18 months. Wafer sizes, dopants and device node push specific grades (e.g., low C for DRAM, low metals for CIS).`,
deep:`### Cost structure
Polysilicon cost per kg is dominated by electricity (~35–45% for Siemens at ~70 kWh/kg × 0.05 USD/kWh ≈ 3.5 USD/kg), MG-Si feedstock (~1.2–1.5 kg per kg), depreciation, and consumables. The learning curve for polysilicon has followed

$$ C(Q) = C_0 \\left(\\frac{Q}{Q_0}\\right)^{-b},\\qquad b\\approx 0.3\\ (\\text{learning rate} \\approx 20\\%) $$

in PV, but semiconductor grades do not benefit proportionately since the extra purification steps (additional distillation, cleaning, packaging in class-100 conditions) are fixed-cost heavy.

### Security-of-supply modelling
Supply risk for a fab can be modelled as a minimum over source diversity: if a wafer maker's qualified sources have shares $s_i$, effective diversity is $D=1/\\sum_i s_i^2$ (inverse HHI). The semiconductor poly market, with ~4–6 qualified suppliers and a few dominant, has $D$ of about 3–4. Sector shocks (the 2011–2012 solar crash, the 2021–2022 price spike to >35 USD/kg for solar) show demand cross-elasticity: when solar-grade plants close, EG plants can lose scale economies, and when solar prices rise they cannibalise supply.

### 2024–2026 developments
- Chinese consolidation plans and production quotas to reduce overcapacity.
- US 232 investigations into polysilicon and derivatives (2025) and AD/CVD on solar imports pushing production to Southeast Asia, then US tariff expansion.
- Wafer makers building long-term supply agreements with Wacker/Hemlock to hedge Chinese supply.
- Open problem: if China's polysilicon plants reach consistent 11N, Western suppliers' price premium will compress, but wafer makers' risk-aversion keeps qualification slow.

### Energy-price sensitivity
With electricity usage $e$ (kWh/kg) and price $P_{el}$, the electricity cost per kg is $c_{el}=e\\,P_{el}$. At 60 kWh/kg, a producer paying 0.04–0.06 USD/kWh (inland China hydropower or coal power) spends ~2.4–3.6 USD/kg, whereas a European producer paying 0.15–0.20 USD/kWh spends ~9–12 USD/kg (est.). That difference alone explains why Western solar-grade polysilicon is uncompetitive and why Western makers focus on the semiconductor grade, where price per kg is several times higher and customers pay for qualification, security and purity. Rising European energy prices after 2022 have raised the effective premium needed for EU-based EG supply.`},
policy:{
who:`Electronic-grade: Wacker, Hemlock, Tokuyama, OCI dominate historically; producers do not publish shares; by Wacker's own analysis it ranks first, Hemlock second and Tokuyama third. Solar: Chinese producers >90% of capacity (est.).`,
choke:`Concentration is more of an issue for qualified suppliers (3–5 firms) than for volume. Disruptions at Wacker (Burghausen) or Hemlock (Michigan) would have outsized effects on 300 mm supply.`,
china:`China's production of all polysilicon (~1.2–1.4 Mt/yr in 2024–25, est.) dwarfs all others; the open question is how fast Chinese material displaces Western EG grade.`,
controls:`2025 US Section 232 investigation on polysilicon and derivatives; US ban on Xinjiang-sourced poly (UFLPA); EU Net-Zero Industry Act and Critical Raw Materials Act list silicon metal as critical. No Chinese export controls on polysilicon as of late 2026.`}
});

N({id:'segregation-scheil', parent:'cz', ord:0, title:'Segregation and the Scheil equation', short:'Impurities prefer the melt or the crystal by a factor k; the Pfann-Scheil law gives their concentration along the ingot.', tags:'segregation coefficient Scheil Pfann equilibrium effective BPS boundary layer dopant distribution ingot',
levels:{
simple:`When silicon freezes out of the melt, it is picky about which atoms it lets into the crystal. Most impurities would rather stay in the liquid, the way salt stays in water when ice forms.

Each impurity has a "segregation coefficient" k: the ratio of how much ends up in the crystal compared with the liquid. Iron has a tiny k (about 0.000008), so the crystal is almost iron-free and the melt gets dirtier as you pull. Boron has a k near 0.8, so it goes into the crystal almost freely.

That means the dopant level creeps along the crystal as the melt is used up. Crystal growers plan for this: the end of the ingot is different from the start.`,
grad:`### Definitions
- **Equilibrium segregation coefficient** $k_0=C_s/C_l$ at the interface. Typical values in Si: B 0.8, Al 0.002, Ga 0.008, In 4×10⁻⁴, P 0.35, As 0.3, Sb 0.023, O 1.25, C 0.07, Fe 8×10⁻⁶, Cu 4×10⁻⁴ to 8×10⁻⁴.
- **Effective coefficient** $k_{eff}$ differs from $k_0$ when growth is fast relative to diffusion of rejected solute in the boundary layer.

### Scheil (Pfann) equation
For a well-mixed melt with no back-diffusion in the solid, with solidified fraction $g$:

$$ C_s(g)=k\\,C_0\\,(1-g)^{k-1} $$

where $C_0$ is initial melt concentration. Consequences for a CZ ingot (fraction solidified 0.9 near the tail):

| Impurity | k | C_s at g=0 | C_s at g=0.9 |
|---|---|---|---|
| B | 0.8 | 0.8 C₀ | ~1.3 C₀ |
| P | 0.35 | 0.35 C₀ | ~1.6 C₀ |
| Sb | 0.023 | 0.023 C₀ | ~0.22 C₀ |
| Fe | 8×10⁻⁶ | ~0 | ~8×10⁻⁵ C₀ |

### Why it matters for chips
- **Resistivity drift:** For low-k dopants (Sb, As in heavily n-type substrates, k small), the resistivity varies a lot over the ingot; much of the tail may be out of spec. For B (k=0.8) the variation is mild, so p⁻ wafers for logic come out of most of the ingot.
- **Yield from the ingot:** Wafer makers sell wafers inside a resistivity window ±10–15%, so effective ingot yield (usable length) is set by k.
- **Metal purification during growth:** Fe, Cu, Ni with k≪1 are rejected into the melt, so the crystal is cleaner than the feedstock; but they accumulate in the last-to-freeze melt, and at ~g > 0.9 the tail is abandoned.

### Effective k and the BPS theory
Burton–Prim–Slichter relates $k_{eff}$ to growth rate $v$, boundary-layer thickness $\\delta$, and diffusivity $D$:

$$ k_{eff}=\\frac{k_0}{k_0+(1-k_0)\\,e^{-v\\delta/D}} $$

For $v\\delta/D\\ll1$, $k_{eff}\\to1$ (everything frozen in); for $v\\delta/D\\gg1$, $k_{eff}\\to k_0$. For Sb in Si ($D\\approx 10^{-4}$ cm²/s, $\\delta\\sim0.05$ cm, $v=1$ mm/min = 1.7×10⁻³ cm/s), $v\\delta/D\\approx0.8$, so $k_{eff}$ is meaningfully larger than $k_0$.`,
deep:`### Derivation of Scheil
Mass balance when a melt of mass $M_l$ and concentration $C_l$ loses $dM$ of crystal at concentration $C_s=kC_l$ (no solid diffusion, perfect liquid mixing):

$$ (M_l-dM)(C_l+dC_l)+C_s\\,dM=M_lC_l $$

so $M_l\\,dC_l=(C_l-C_s)\\,dM=C_l(1-k)\\,dM$. With $M_l=M_0(1-g)$, $dM=M_0\\,dg$:

$$ \\frac{dC_l}{C_l}=(1-k)\\frac{dg}{1-g}\\;\\Rightarrow\\; C_l=C_0(1-g)^{k-1},\\quad C_s=kC_0(1-g)^{k-1} $$

For $k<1$ the concentration diverges as $g\\to1$; real systems cap it by solubility limit, constitutional supercooling, or the cellular breakdown threshold.

### Constitutional supercooling limit
A planar interface remains stable if the liquidus-temperature gradient in the boundary layer is below the actual gradient:

$$ \\frac{G}{v}>\\frac{m\\,C_l(1-k)}{kD} $$

($m$ is liquidus slope). For heavily doped melts (Sb, As, red-P in ultra-low-resistivity substrates), violating this produces cellular growth and dislocations, which limits attainable dopant concentration: As ~ 2–3×10²⁰ cm⁻³ in CZ, red phosphorus requires pressure-controlled doping.

### Evaporation
Volatile dopants (Sb, As, P) evaporate from the melt surface; the concentration obeys $dC_l/dt=-(A/V)\\,h\\,C_l$ in addition to segregation, which modifies Scheil's law (the "evaporation-modified Scheil" in highly doped substrates, requiring sealed pressures or cover gas).

### Frontier
- **Continuous CZ (CCZ)** with melt replenishment holds $C_l$ constant, so $C_s\\to C_0$-independent of $g$ ("steady-state doping"); proven in PV, and being tested for power-device wafers where resistivity uniformity matters.
- **Machine-learning melt-level and temperature control** to maintain constant $v/G$ and $\\delta$, hence constant $k_{eff}$.
- **Open problem:** accurate $k_0(T)$ for Fe/Cu/Ni at the sub-ppb scale; reported values span >10×.

### Worked example
For antimony doping ($k=0.023$) the Scheil law gives $C_s/C_0=0.023(1-g)^{-0.977}$: at $g=0.5$, $C_s\\approx0.045\\,C_0$ (2× the seed end), at $g=0.9$, $\\approx0.22\\,C_0$ (~10×), and at $g=0.99$, $\\approx2.1\\,C_0$ (~90×). Because resistivity scales as $1/C$, an n⁺ Sb-doped ingot spans nearly two orders of magnitude in resistivity from seed to tail, so only part of the crystal falls in a customer's ±10–15% window. Boron ($k=0.8$) varies by only ~1.6× over 90% of the ingot. This is the quantitative reason why wafer makers prefer low-k dopants only for niche substrates and why continuous-feed growth (CCZ) is attractive.`}
});

N({id:'graphite-hot-zone', parent:'cz', ord:1, title:'CZ puller and hot zone', short:'A graphite-and-carbon-fibre furnace holds ~400 kg of molten silicon at 1,420 °C in a quartz crucible for up to a week.', tags:'Czochralski puller hot zone graphite heater crucible argon magnetic field MCZ seed neck thermal convection',
levels:{
simple:`A crystal puller is a tall vacuum furnace. At its centre sits a white quartz bowl full of silicon heated to just above its melting point by a graphite heater, with layers of carbon felt around it like a thermos.

A small seed crystal on a wire is dipped into the melt, then slowly pulled up while spinning. The silicon freezes onto the seed and copies its atomic arrangement, so a single giant crystal grows out of the liquid.

The whole run takes several days. The skill is in keeping the temperature perfectly steady, because tiny wobbles show up as defects in the crystal.`,
grad:`### Components
- **Hot zone:** isostatic graphite heater(s) (side and bottom), graphite susceptor (supports the quartz crucible; reacts with SiO and degrades), heat shield/ reflector, insulation of carbon-fibre felt or C/C composites. See [[high-purity-graphite]].
- **Crucible:** fused quartz (see [[hpq-spruce-pine]]), typically 28–32 inch for 300 mm; charge 300–600 kg.
- **Argon flow:** 50–200 slm at 10–50 mbar sweeps SiO and CO out of the hot zone.
- **Pull mechanism:** seed chuck on wire or shaft, with crystal rotation 5–20 rpm; crucible rotates the opposite way at 1–10 rpm; precise load cell and camera diameter control.

### Growth sequence
1. **Melt-down** and thermal stabilisation.
2. **Seed dip and neck (Dash neck):** ~3–5 mm diameter, several tens of mm long, at fast pull to eliminate dislocations by sliding to the surface.
3. **Shoulder** to full diameter (302–306 mm as grown for 300 mm).
4. **Body:** ~1–2+ m at ~0.3–1 mm/min.
5. **Tail** taper to avoid thermal shock dislocations, then cool.

### Thermal fluid dynamics
Natural convection (Rayleigh number ~10⁷–10⁹ in the melt), Marangoni flow at the free surface, and forced convection from rotation control oxygen transport (see [[oxygen-in-cz]]) and interface shape. **Magnetic CZ (MCZ):** horizontal or cusp magnetic fields (0.1–0.4 T) suppress melt convection by Lorentz damping, giving lower oxygen and more uniform dopants, essential for power devices and for 300 mm high-resistivity wafers.

### Tool makers
Ferrotec (Japan/China), PVA TePla (Germany), Kayex (US), plus Chinese makers (Jingsheng, NAURA) which supply most Chinese pullers (est.). Shin-Etsu, SUMCO, and Siltronic build proprietary hot zones in-house.

### Failure modes
Loss of dislocation-free (DF) growth ("zero-dislocation loss"), crucible failure, argon leaks leading to SiO deposits, and graphite part contamination.`,
deep:`### Heat transfer constraints
At steady state the latent heat release at the growth interface plus conduction up the crystal must be balanced by radiative losses:

$$ \\kappa_s\\,G_s\\,A=\\kappa_l\\,G_l\\,A+\\rho_s L\\,v\\,A \\;\\Rightarrow\\; v=\\frac{\\kappa_sG_s-\\kappa_lG_l}{\\rho_sL} $$

with $\\kappa_s\\approx22$ W/m·K at the melting point, $\\rho_s=2.3\\times10^3$ kg/m³ and $L=1.8\\times10^6$ J/kg. Even with $G_l\\approx0$, a crystal gradient $G_s=2$ K/mm gives $v\\le 22\\times 2000/(2.3\\times10^3\\times1.8\\times10^6)\\approx 1.1\\times10^{-5}$ m/s = **0.64 mm/min**. This is the physical speed ceiling for a given axial gradient; larger-diameter crystals require careful shielding to keep $G_s$ sufficient while avoiding thermal stress ($\\sigma\\propto \\alpha E\\,\\Delta T$).

### Thermal stress and dislocations
Radial temperature gradients produce thermal stress; dislocation generation occurs when the resolved shear stress exceeds the critical value (Alexander–Haasen model):

$$ \\frac{d\\rho_d}{dt}=K\\,\\rho_d\\,v_d(\\tau_{eff}),\\quad v_d=v_0\\left(\\frac{\\tau_{eff}}{\\tau_0}\\right)^{m}e^{-Q/kT} $$

Zero-dislocation growth works for dislocation-free seeds because the thin Dash neck lets pre-existing dislocations glide to the surface (needs neck diameters below ~ 1/ tan of glide-plane angle × length).

### Frontier
- **Digital twin / ML control** of diameter, melt level, and heater power (Siltronic, SUMCO and Chinese groups publish);
- **Larger crucibles and CCZ** for cost: ~20–30% lower cost per wafer claimed;
- **Heavier ingots** are limited by the strength of the thin Dash neck, which carries the full crystal weight; heavier crystals need mechanical shoulder-support or gripping mechanisms (design details proprietary).
- **Open problems:** modelling of turbulent melt flow under cusp fields; carbon and metal transport from graphite to the crystal.

### Convection numbers
Melt convection in a 32-inch crucible is characterised by the Rayleigh number $Ra=g\\beta\\Delta T R^3/(\\nu\\alpha)$. With $\\beta=1.4\\times10^{-4}\\ \\mathrm{K^{-1}}$, $\\nu=3\\times10^{-7}\\ \\mathrm{m^2/s}$, $\\alpha=2.3\\times10^{-5}\\ \\mathrm{m^2/s}$ (Pr ≈ 0.013), $R=0.3$ m and $\\Delta T=10$ K one finds $Ra\\sim5\\times10^{7}$, deep in the unsteady/turbulent regime. A magnetic field $B$ damps flow through the Hartmann number $Ha=BL\\sqrt{\\sigma_e/(\\rho\\nu)}$; for $B=0.2$ T, $L=0.3$ m and $\\sigma_e=1.2\\times10^{6}$ S/m, $Ha\\approx2\\times10^{3}$, so Lorentz forces dominate viscous ones and the melt becomes nearly stagnant, which is why cusp or horizontal MCZ lowers oxygen and stabilises striations.`},
policy:{
who:`Crystal pullers: PVA TePla, Ferrotec, Kayex, and Chinese suppliers (Jingsheng, NAURA). Wafer makers own much of the know-how in hot-zone design.`,
choke:`Hot-zone design and isostatic graphite are the know-how and materials chokepoints; puller hardware is not a hard chokepoint.`,
china:`China's domestic puller industry (Jingsheng, NAURA) is mature in 200/300 mm and dominates the PV market; hot-zone know-how for dislocation-free 300 mm still lags the top-tier Japanese makers (est.).`,
controls:`No China-specific control on pullers; US classification of crystal-growth equipment varies by material (not verified here). China's Dec 2023 graphite controls cover high-purity artificial graphite that includes hot-zone feedstock.`}
});

N({id:'oxygen-in-cz', parent:'cz', ord:2, title:'Oxygen in CZ silicon', short:'About 1% of the quartz crucible that dissolves ends up in the crystal as 10^17-10^18 interstitial O per cm3, a defect that is also a benefit.', tags:'oxygen interstitial precipitates BMD gettering denuded zone thermal donors FTIR SiO crucible dissolution intrinsic gettering',
levels:{
simple:`Because the quartz bowl slowly dissolves into the hot silicon, oxygen atoms get into every CZ crystal, about one oxygen for every 100,000 silicon atoms.

That sounds bad, but oxygen does two useful things. It makes the silicon stronger so wafers don't warp in hot furnaces. And, when the wafer is baked, extra oxygen clumps into tiny glass specks deep inside, which trap stray metal atoms like flypaper, away from the chip layer on the surface.

The challenge is controlling the amount: too much and the clumps cause damage; too little and wafers bend and metals roam free.`,
grad:`### Source and transport
$\\mathrm{SiO_2(crucible)+Si(melt)\\rightarrow 2\\,SiO}$ at the crucible wall. Most (~99%) of the SiO evaporates from the free melt surface and is swept away by argon; the rest is carried by convection to the growth interface, where $k_{O}\\approx1.25$ incorporates it. Interstitial oxygen $\\mathrm{O_i}$ sits at a bond-centred site; concentration is measured by FTIR at 1107 cm⁻¹ (ASTM F1188), typically **(5–9)×10¹⁷ cm⁻³ on the old ASTM scale** for logic, ~(1–3)×10¹⁷ for MCZ power wafers.

### Control levers
- Crucible rotation (more rotation raises O), crystal rotation (more rotation lowers wall-to-interface delivery on balance), argon pressure and flow, magnetic field, melt depth (O falls as the melt level drops, so O decays along the ingot), crucible temperature, hot-zone geometry.

### Why oxygen is wanted
- **Mechanical strength:** O pins dislocations; wafers resist slip and warpage during 1,000–1,200 °C anneals.
- **Intrinsic gettering:** a three-step anneal (high-T out-diffusion, low-T nucleation ~650–800 °C, growth ~1,000 °C) forms **bulk micro-defects (BMDs)**: SiO₂ precipitates and attached dislocations that trap Fe, Cu, Ni. A **denuded zone** 10–50 µm deep forms near the surface by out-diffusion.
- Modern logic fabs have low thermal budgets, so BMDs may not form from the process alone; wafer makers supply **pre-annealed ("Magic Denuded Zone" RTA) wafers** with engineered BMD profiles.

### Why oxygen is a problem
- **Thermal donors** (~350–550 °C anneals) change resistivity in high-resistivity wafers.
- **Light-induced degradation** (B–O complexes) in solar.
- **Precipitate–stress:** SiO₂ has 2.25× the volume per Si, so precipitates emit self-interstitials and punch out dislocation loops; if near active areas they cause leakage.
- Power-device and RF wafers need low O (MCZ or FZ).`,
deep:`### Kinetics of precipitation
Classical nucleation of SiO₂ in Si supersaturated with $\\mathrm{O_i}$. The nucleation rate:

$$ J=Z\\,\\beta^*\\,N_0\\exp\\!\\left(-\\frac{\\Delta G^*}{kT}\\right),\\qquad \\Delta G^*=\\frac{16\\pi\\gamma^3}{3\\,\\Delta g_v^2} $$

where the driving force per volume $\\Delta g_v=(kT/\\Omega)\\ln(C/C_{eq})-\\text{(strain energy)}$ includes the large elastic strain from the 125% volume mismatch, relieved by emission of Si self-interstitials. Because the strain is partly relaxed by vacancy absorption, vacancy-rich crystals nucleate BMDs faster, and nitrogen/carbon doping (N at 10¹⁴–10¹⁵ cm⁻³) enhances nucleation by forming N–O complexes and vacancy–O clusters. This is why wafer makers tune BMD density using thermal history in the puller ($v/G$ and cooling rate; see [[voronkov-criterion]]).

### Equilibrium and diffusion
Solubility $C_{eq}(T)\\approx 9\\times10^{22}\\exp(-1.52\\,\\mathrm{eV}/kT)\\ \\mathrm{cm^{-3}}$ gives ~6×10¹⁷ cm⁻³ at 1,200 °C and ~9×10¹⁶ cm⁻³ at 1,000 °C, and diffusivity is $D_O=0.13\\exp(-2.53\\,\\mathrm{eV}/kT)\\ \\mathrm{cm^2/s}\\approx1\\times10^{-11}\\ \\mathrm{cm^2/s}$ at 1,000 °C. Precipitate growth therefore needs hours to move oxygen over the ~µm spacing between precipitates.

### Out-diffusion profile
Surface oxygen concentration drops toward the equilibrium value in a high-temperature anneal; the out-diffusion length $\\sqrt{D_O t}$ is ~8 µm after 3 h at 1,100 °C ($D_O\\approx7\\times10^{-11}$ cm²/s), so the 10–50 µm denuded zones in practice come from combined out-diffusion and the removal of nucleation sites by the high-temperature step.

### Frontier
- **MCZ and cusp field** for 300 mm power and RF wafers with <10¹⁷ O.
- **Engineered BMD wafers** to compensate for lower thermal budgets (SK Siltron, SUMCO).
- **Nitrogen-doped crystals** for stronger, more uniform BMD profiles.
- **Open problem:** quantitative prediction of BMD size distribution after the actual (short, low-temperature) back-end-of-fab anneal sequence; atomistic models of O dimer and trimer diffusion (fast-diffusing O₂) at 400–500 °C.

### Mass balance and FTIR calibration
The oxygen concentration in the melt follows

$$ V\\frac{dC_O}{dt}=\\dot m_{diss}-\\dot m_{evap}-k_O\\,C_O\\,\\dot m_{cryst} $$

with dissolution from the crucible wall (rising with melt temperature and wetted area), evaporation as SiO from the free surface (∝ free surface area and argon flow), and incorporation into the crystal. As the melt level drops during growth, the wetted wall area shrinks and so does dissolution, which is why oxygen decreases from seed to tail unless crucible rotation is ramped. Interstitial oxygen is quantified from the 1107 cm⁻¹ absorption band with $[\\mathrm{O_i}]=\\kappa\\,\\alpha_{1107}$; the old ASTM factor is $4.81\\times10^{17}$ cm⁻² and the newer one $3.14\\times10^{17}$ cm⁻², a 53% difference, so quoted numbers must be tied to the calibration scale.`}
});

N({id:'voronkov-criterion', parent:'cz', ord:3, title:'Voronkov criterion (v/G)', short:'The ratio of pull speed to temperature gradient decides whether a crystal is vacancy-rich or interstitial-rich; perfect silicon sits on a knife edge.', tags:'Voronkov v/G point defects vacancy self-interstitial COP A-defect perfect silicon pulling speed gradient',
levels:{
simple:`Even in a perfect-looking crystal, the atoms are never all in their places: some spots are empty (vacancies), and some extra atoms squeeze in between (interstitials). Both are made at the frozen boundary and then drift around while the crystal cools.

Which kind wins depends on one ratio: how fast you pull the crystal divided by how steeply the temperature drops along it. Pull fast, and empty spots dominate and clump into tiny voids. Pull slowly, and the extra atoms dominate and clump into tiny loops.

Right at the tipping point, the two kinds cancel each other, and you get the nearly flawless crystal that chipmakers want.`,
grad:`### The criterion
Voronkov (1982) showed that the dominant intrinsic point defect depends on

$$ \\xi=\\frac{v}{G} $$

where $v$ is pull rate and $G$ the axial temperature gradient at the melt–crystal interface. There is a critical value $\\xi_{crit}\\approx1.3\\times10^{-3}\\ \\mathrm{cm^2\\,min^{-1}\\,K^{-1}}$ (≈0.13 mm²/(K·min)):

- $v/G>\\xi_{crit}$: **vacancy-rich**. Vacancies supersaturate on cooling and agglomerate into octahedral **voids (COPs, D-defects, ~100–200 nm)**. Gate-oxide integrity (GOI) degrades if COPs reach the surface.
- $v/G<\\xi_{crit}$: **interstitial-rich**. Self-interstitials form dislocation loops (**A-defects/ L-pits**, B-defects).
- $v/G\\approx\\xi_{crit}$: **"perfect silicon"**: neither agglomerates, a narrow window of a few % in $v/G$, often a ring-shaped region (the "V/I boundary") that moves across the radius as $v$ changes.

### Why it works
At the interface, the crystal is born with near-equilibrium vacancy and interstitial concentrations. Cooling creates supersaturation. Interstitials diffuse fast and recombine with vacancies, leaving a surplus of whichever species started in greater number. Convection from crystal motion ($\\propto v$) carries the species away; thermal diffusion due to the gradient ($\\propto G$) acts in opposition, hence $v/G$.

### Practical consequences
- To grow a 300 mm crystal with uniform $v/G$ radially, $G$ must be uniform; with radial heat loss, $G$ is lower at the centre. Hot-zone design (heat shields, cooling jackets) targets $\\Delta(v/G)/(v/G)<5\\%$ across the radius.
- **Pull rate in perfect-silicon growth is ~0.3–0.5 mm/min**, lower than for high-throughput grown-in-void crystals, raising cost.
- **Alternatives:** (a) accept COPs and heal them with a high-temperature Ar/H₂ anneal (~1,200 °C, 1 h) which dissolves near-surface voids; (b) **epitaxial wafers** (COP-free by construction: see [[epitaxial-wafers]]); (c) nitrogen-doped crystals with smaller, shallower voids.`,
deep:`### Derivation sketch
Let $C_V,C_I$ be vacancy and interstitial concentrations; $D_V,D_I$ diffusivities; at the interface $C_V=C_V^{eq}(T_m)$, $C_I=C_I^{eq}(T_m)$ and these are in near-equilibrium, but in the crystal they are driven by (i) recombination $R=k_{IV}(C_VC_I-C_V^{eq}C_I^{eq})$, (ii) pull-induced convection $v\\,\\partial C/\\partial z$, and (iii) thermal diffusion (Soret-type drift from the temperature dependence of the equilibrium values). In the recombination-dominated limit the conserved quantity is the net excess $C_V-C_I$ (relative to equilibrium), and a convection–diffusion balance gives its sign at the interface:

$$ C_V-C_I\\;\\propto\\;v-\\xi_t\\,G $$

This changes sign at $v/G=\\xi_t$, a constant built from the products $D\\,C^{eq}$ and the heats of formation/transport of each species (the thermal-diffusion drive that scales with $G$), not from either one alone. Experiments and ab initio studies put $\\xi_t\\approx(1.0\\text{–}1.4)\\times10^{-3}\\ \\mathrm{cm^2/(min\\,K)}$ for undoped Si. The difficulty is that $D_I C_I^{eq}$ and $D_VC_V^{eq}$ at 1,685 K are almost equal (to within tens of %), so the criterion is sensitive to experimental values and to dopant effects (B, N, C modify defect energetics).

### Nucleation of voids
After the V/I balance, residual vacancy supersaturation $S=C_V/C_V^{eq}(T)$ rises quickly during cooling. Voids nucleate at ~1,100 °C when $S$ exceeds a critical value (~10²–10³), with the size set by the cooling rate in 1,150–1,000 °C. The final void size $d$ scales as:

$$ d\\propto \\left(\\frac{C_V^0}{\\dot T}\\right)^{1/3} $$

with $\\dot T$ cooling rate through the nucleation window. Hence **faster cooling = smaller, denser voids**, easier to anneal out. Oxygen decorates void walls with a thin oxide, which affects dissolution.

### Frontier
- **Dopant dependence:** heavily boron-doped (p+) crystals shift $\\xi_{crit}$; arsenic/ phosphorus/ antimony-doped substrates have distinct void behaviour (relevant for power MOSFET and epi wafers).
- **TCAD-based CZ digital twins** coupling global heat transfer with point-defect transport, used by SUMCO/ Siltronic/ GlobalWafers for recipe design.
- **Open problems:** reliable $D_I C_I^{eq}$ (differences among ab initio, diffusion-couple and metal-diffusion experiments are of order ×2); mechanism of N and C effects at the sub-ppm scale.`}
});

N({id:'crystal-defects-cop-dislocation', parent:'cz', ord:4, title:'Grown-in defects: COPs, dislocations, OSF', short:'Voids, dislocation loops, stacking faults and slip lines decide which silicon crystal can be a wafer; each has a signature and a cure.', tags:'COP void dislocation OSF slip stacking fault GOI LPD defect map Secco etch surface scan',
levels:{
simple:`A silicon crystal can have flaws at many sizes. At the atomic scale are missing or extra atoms. Slightly bigger, those clump into holes just 100 nanometres across (called COPs), or into loops of misplaced atom rows (dislocations). At the largest, whole planes can slip, like a deck of cards sliding, if the crystal is cooled unevenly.

Each flaw does damage. Holes on the surface weaken the thin insulator under a transistor gate. Dislocations are highways for metal atoms and leakage current.

Wafer makers use special etches and laser scanners to find these flaws, and they adjust the crystal-pulling recipe to minimise them.`,
grad:`### Catalogue
| Defect | Origin | Size | Impact |
|---|---|---|---|
| COP (void, D-defect) | Vacancy agglomeration; see [[voronkov-criterion]] | 100–200 nm octahedra, density 10⁵–10⁷ cm⁻³ | GOI breakdown; LPD counts; surface pits |
| A-defect / interstitial loops | Interstitial agglomeration | µm-scale loops | Leakage, junction defects |
| Dislocations | Thermal stress, seed, particles | Line defects, densities 0 in DF crystals | Lifetime, slip during anneal, yield loss |
| OSF (oxidation-induced stacking faults) | Ring where V/I are balanced and O precipitates | µm | Junction leakage |
| BMDs (bulk micro-defects) | O precipitation; see [[oxygen-in-cz]] | 10–200 nm | Beneficial gettering, harmful if near devices |
| Swirl | Microdefects from interstitial clusters | — | Historical in FZ |

### Detection
- **Surface scanners (KLA SP-series):** light-point defects (LPD) at sizes ≥19–26 nm; COPs count as LPDs.
- **Preferential etch (Secco/ Wright/ Sirtl):** reveals dislocation pits, flow-pattern defects (FPDs, ~ voids), OSFs.
- **Infrared light scattering tomography (IR-LST)** for BMDs and voids in the bulk.
- **X-ray topography** for dislocations, slip.
- **Gate oxide integrity tests (GOI):** time-zero dielectric breakdown (TZDB) statistics.

### Cures
- **Grow-in control:** pull speed / gradient engineering to hit the V/I boundary.
- **Anneal wafers:** 1,150–1,250 °C in Ar or H₂, dissolving near-surface COPs by outward vacancy diffusion; result "Ar-annealed" or "H₂-annealed" wafers.
- **Epi layers:** a few µm of epi wafer-surface cover COPs entirely (though COP-related "epi pits" can form with certain conditions).
- **Dislocation-free (DF) growth** with Dash necking, fast shoulder, careful tail.
- **Handling:** slip lines caused by thermal gradients or wafer contact in furnaces are controlled by BMD-strengthened wafers and by boat/ring design (SiC support rings).`,
deep:`### Void dissolution kinetics
A void with radius $r$ on the surface layer, with oxide inner wall of thickness $t_{ox}$, dissolves at high T by oxide dissolution (diffusing O to the surface) followed by vacancy-emission from the void. A scaling estimate for the oxide-wall-limited dissolution time:

$$ \\tau_{diss}\\approx\\frac{r^2\\,t_{ox}}{D_O\\,C_O^{eq}\\,\\Omega}\\cdot f(\\text{geometry}) $$

This is why anneals at >1,200 °C for ~1 hour remove voids to a depth of ~1–3 µm for ~100 nm voids, enough for the active region of planar CMOS but not reaching deeper into the junction depth in some thick-epi devices.

### Dislocation multiplication under thermal stress
During device annealing, any dislocation nucleated at wafer edges, backside scratches, or particle contact can glide at stresses $>\\tau_c$ (~1–10 MPa at 1,100 °C). Slip-free anneal requires wafer-edge quality, uniform ramp rates, and sufficient BMD pinning. The Alexander–Haasen constitutive model (see [[graphite-hot-zone]]) is used in TCAD for rapid-thermal anneal (RTA) and spike anneal design.

### Frontier
- **Defect-free 300 mm substrates for 3D NAND/ DRAM** where aspect-ratio-100 channel holes are unforgiving of crystal flaws; the vertical hole etch tends to expose surface pits.
- **Machine-vision inline mapping** of COP maps for per-wafer routing.
- **Larger ingots for SiC and GaN** have their own defect taxonomy (micropipes, TSD, BPD; see [[sic-substrates]]).
- **Open problems:** quantitative link from COP size distribution to GOI Weibull tails at 1–2 nm oxide/high-k stacks; whether H₂ anneal can fully eliminate COP-induced HKMG variability.

### Statistics of gate-oxide failure
If surface defects of density $D$ (cm⁻²) kill a gate oxide of area $A$ independently, the yield follows Poisson statistics, $Y=e^{-DA}$. Time-dependent breakdown is described by a Weibull law,

$$ F(t)=1-\\exp\\!\\left[-\\frac{A}{A_0}\\left(\\frac{t}{\\eta}\\right)^{\\beta}\\right] $$

where defect-related extrinsic failures show a low shape factor $\\beta$ (shallow slope) and intrinsic failures a higher $\\beta$ (steep, thickness-dependent). COP-related failures therefore show up as an early-failure tail in TZDB tests, which is how wafer makers qualify anneals and epi layers. As gate dielectrics thinned to ~1–2 nm EOT, surface COPs became less important to the dielectric yield than to lithographic LPD counts, but void-related pits still matter for bonded wafers and for DRAM capacitors.`}
});

N({id:'float-zone', parent:'cz', ord:5, title:'Float-zone silicon', short:'A radio-frequency coil melts a thin zone of a poly rod and sweeps it along, giving crucible-free, ultra-high-resistivity silicon up to 200 mm.', tags:'float zone FZ NTD neutron transmutation doping high resistivity power IGBT detectors zone refining',
levels:{
simple:`Float-zone silicon avoids the quartz bowl entirely. A rod of polycrystalline silicon is held upright; a ring-shaped radio-frequency heater melts a thin disc of it, and surface tension holds the molten disc in place like a drop hanging between two fingers.

The heater slowly moves along the rod. Behind it, the silicon refreezes as single crystal, and many impurities get left in the molten zone and swept to the end.

Since nothing touches the liquid, the crystal has almost no oxygen. It is used where the silicon must be extremely pure or high-voltage: power thyristors, particle detectors, and some RF chips.`,
grad:`### Process
- A polysilicon rod (feed) is ground and etched, and a seed attached at the bottom. A single-turn "pancake" RF induction coil melts a ~1–3 cm zone, held by surface tension and electromagnetic levitation forces. Pulling (or coil travel) at ~1–3 mm/min; both ends rotate (counter-rotation).
- **Needle-eye coil** geometry allows the zone to be thin enough for large diameters.
- Atmosphere: Ar (sometimes H₂-containing). Doping by gas (PH₃/B₂H₆ in Ar) or by **neutron-transmutation doping (NTD):** $^{30}\\mathrm{Si}+n\\rightarrow{}^{31}\\mathrm{Si}\\rightarrow{}^{31}\\mathrm{P}+\\beta^-$ (half-life 2.6 h) in a research reactor, giving resistivity uniform to within a few percent radially.

### Properties
- Oxygen <10¹⁶ cm⁻³ (vs 10¹⁷–10¹⁸ for CZ); carbon also low.
- Resistivity up to >10–100 kΩ·cm.
- Higher minority-carrier lifetime (>ms).
- Diameters: 150/200 mm commercial; 300 mm has been demonstrated, not volume (est.).

### Applications
- **Power devices:** high-voltage IGBTs, thyristors (HVDC converters), diodes: low O avoids thermal donors, resistivity uniformity (NTD) is critical for breakdown voltage.
- **Detectors:** particle physics and X-ray sensors.
- **RF substrates:** high-resistivity Si for RF-SOI handle wafers and passives (although often CZ with low O).
- **Reference material:** test rods to qualify poly (see [[polysilicon-purity-11n]]).

### Limits
No crucible means no melt replenishment; diameter is limited by zone stability (zone height vs diameter, dislocation formation from thermal stress). Lower throughput and cost 2–3× CZ.### Economics and market position
FZ wafers are priced at several times CZ because crystals are small, lines slow, and poly rods must be ground and etched; a single 200 mm FZ crystal takes ~1 day and yields far fewer wafers than a 300 mm CZ ingot. FZ is therefore reserved for applications that need its properties: IGBT/thyristor substrates above ~1.2 kV where radial resistivity control sets blocking capability, particle-physics detectors where full depletion at modest bias needs >10 kΩ·cm, and high-resistivity RF and sensor wafers.`,
deep:`### Zone-refining mathematics
For a molten zone of length $l$ passing once along a bar with initial uniform concentration $C_0$ and segregation coefficient $k$ (Pfann):

$$ C(x)=C_0\\left[1-(1-k)\\,e^{-kx/l}\\right] $$

so for $k\\ll1$ (most metals) a single pass sweeps impurities to the end, and for Si dopants with $k=0.8$ (B) or 0.35 (P) a few passes are needed; boron cannot be effectively refined. Practical FZ pulling is a single pass for crystal growth, with an additional "vacuum zone" to evaporate donors/acceptors, e.g. P (volatile) from the zone, giving true "purification by evaporation" for P and Al (not B).

### Zone stability
Molten zone height is limited by the capillary length. The maximum stable zone height for a cylinder (neglecting gravity, Plateau–Rayleigh) is about $\\pi d$, but with gravity and EM support:

$$ h_{max}\\sim \\text{few}\\times\\sqrt{\\gamma/(\\rho g)},\\qquad \\sqrt{\\gamma/(\\rho g)}\\approx5\\ \\mathrm{mm} $$

with $\\gamma=0.72$ N/m for silicon melt and $\\rho=2.57$ g/cm³, i.e. zone heights of order 1–2 cm. As the crystal diameter increases, the molten neck below the zone has to bear weight of the entire crystal on a thin neck (the seed neck), so 200 mm crystals require supporting mechanisms.

### Resistivity uniformity in NTD
Neutron flux nonuniformity enters resistivity as $\\Delta\\rho/\\rho=\\Delta\\Phi/\\Phi$; rotating the crystal in the reactor and using filters gives ±3–5%.

### Frontier
- **300 mm FZ** for ultra-high-voltage SiC alternatives and specialised detectors (research).
- **Gas-doped FZ** for large-volume power wafers where NTD capacity (reactor availability) is limited: shut-down reactors are a supply-chain constraint.
- **Open problems:** zone control at 300 mm; mitigating the "cone" dislocations and crack risk at thicker necks.

### NTD arithmetic
Neutron-transmutation doping converts $^{30}\\mathrm{Si}$ (3.1% abundance, thermal capture cross-section $\\sigma\\approx0.107$ b) to phosphorus. The donor concentration is $N_D=\\sigma\\,\\Phi\\,N_{Si}\\,f_{30}$. For a 100 Ω·cm target ($N_D\\approx4.5\\times10^{13}$ cm⁻³):

$$ \\Phi=\\frac{N_D}{\\sigma\\,N_{Si}\\,f_{30}}=\\frac{4.5\\times10^{13}}{(1.07\\times10^{-25})(5\\times10^{22})(0.031)}\\approx2.7\\times10^{17}\\ \\mathrm{n/cm^2} $$

which takes hours to days in a research reactor, followed by an anneal (~800 °C) to remove radiation damage and activate P.`},
policy:{
who:`FZ crystal makers: Siltronic, Shin-Etsu, GlobalWafers (via its 2016 acquisition of Topsil, Denmark), Zhonghuan and other Chinese makers; equipment from PVA TePla and Chinese suppliers. NTD capacity depends on research reactors (e.g., in Germany, Japan, Russia, Australia).`,
choke:`NTD reactor capacity is limited; gas-doped FZ is substituting where uniform resistivity is less critical.`,
china:`China has built FZ capacity for power devices (est. growing), including 200 mm FZ pilot lines; high-end NTD remains partly import-dependent.`,
controls:`No notable controls, though neutron-irradiation services are regulated under nuclear safeguards.`}
});

N({id:'cz-doping-resistivity', parent:'cz', ord:6, title:'Doping and resistivity classes', short:'From p- logic wafers at 10 ohm-cm to p++ and n++ substrates near 1 milliohm-cm, each class stretches the crystal growth in a different way.', tags:'doping resistivity boron phosphorus arsenic antimony red phosphorus p+ n+ epi substrate dopant evaporation',
levels:{
simple:`Wafers are sold by how well they conduct electricity, and that is set by how many dopant atoms (such as boron or phosphorus) are deliberately added to the molten silicon.

Most logic chips start from lightly doped wafers: they act almost like insulators. Power chips and the base layers of some memory and sensor chips use heavily doped wafers that conduct nearly like metal, with just a thin lightly doped layer grown on top.

Heavy doping makes crystal growth harder, because dopants like arsenic and phosphorus evaporate and change the melt's behaviour, so ultra-low-resistivity crystals are among the most difficult to make.`,
grad:`### Classes
| Class | Resistivity | Dopant | Use |
|---|---|---|---|
| p⁻ (lightly doped) | 8–20 Ω·cm | B | Logic and DRAM substrates, usually with epi |
| p⁺ / p⁺⁺ | 5–20 mΩ·cm | B | Epi substrate (latch-up, gettering) |
| n⁺ | 1–5 mΩ·cm (As) , ~1 mΩ·cm (Sb, red P) | As, Sb, red-P | Power MOSFET substrates |
| n⁺⁺ (extremely heavy) | 0.5–1 mΩ·cm | red phosphorus | Low-voltage trench MOSFETs |
| High-resistivity | 1–10+ kΩ·cm | undoped/ compensated | RF-SOI handles, detectors |

### Why heavy doping is difficult
- **Segregation:** k_As = 0.3, k_Sb = 0.023, k_P = 0.35; Scheil enrichment is strong (see [[segregation-scheil]]).
- **Evaporation:** As, Sb, red P and their oxides evaporate from the melt; growth under elevated pressure (~50–200 mbar) or sealed-cap designs.
- **Constitutional supercooling:** limits maximum dopant concentration for dislocation-free growth (As: ~3×10¹⁹–2×10²⁰ cm⁻³).
- **Strain and misfit:** heavy dopants shrink/expand the lattice (B shrinks, As expands), creating misfit stress that requires co-doping (Ge) for lattice matching in epi.

### Resistivity measurement and control
4-point probe, spreading resistance, and non-contact eddy-current mapping; typical wafer specs ±10–15% (axial) and <10% radial variation (RRG, radial resistivity gradient).

### System-level importance
Epitaxial wafers combine a heavily doped substrate (low series resistance, latch-up immunity) with a thin lightly doped epi layer ([[epitaxial-wafers]]), the standard for power devices, DRAM peripheral, and many logic parts.### Dopant sources and handling
Boron is added as a doped-silicon master alloy or as boron-doped chips (a typical 10 Ω·cm ingot needs only ~5 mg of boron in a ~400 kg melt, so master alloys with known concentration are used for precision). Phosphorus, arsenic and antimony are volatile and toxic; they are added as doped chips or, for red phosphorus, injected as dedicated charges in a pressure-controlled puller. Every dopant adds its own contamination risk (e.g., As₂O₃ deposits in the exhaust), so heavily doped crystal growth needs dedicated hot-zone parts and heavy exhaust abatement.`,
deep:`### Carrier statistics and dopant solubility
Resistivity: $\\rho=1/(q\\,\\mu(N)\\,N)$ with mobility $\\mu(N)$ falling from 1,350 cm²/V·s (n-type, lightly doped) to ~100 cm²/V·s at 10²⁰ cm⁻³, so $\\rho_{min}\\approx 0.4$–0.6 mΩ·cm at active dopant levels near solubility.

Approximate maximum electrically active concentrations: B ~4×10²⁰, P ~3–5×10²⁰, As ~2–3×10²⁰ (total solubility is higher, ~2×10²¹, but the excess is inactive clusters), Sb ~7×10¹⁹ cm⁻³. In the melt, the limit for dislocation-free growth is set by the constitutional supercooling criterion:

$$ \\frac{G_l}{v} \\;\\ge\\; \\frac{m_l\\,C_l\\,(1-k_{eff})}{k_{eff}D_l} $$

The right-hand side grows with $C_l$ and as $k_{eff}$ falls, so for heavy As or red-P doping (with $k$ of ~0.3 and melt concentrations rising along the ingot) the permitted $v/G$ shrinks; in practice this means slower pulling (est. ~0.3–0.5 mm/min) and a sharp limit on usable ingot length.

### Dopant-lattice effects
Boron at 10¹⁹–10²⁰ cm⁻³ contracts the lattice ($\\Delta a/a\\approx -5\\times10^{-24}\\,N$ with $N$ in cm⁻³, i.e. ~−5×10⁻⁴ at 10²⁰ cm⁻³), generating misfit dislocations in lightly-doped epi on p++ substrates; Ge co-doping (~10²⁰–10²¹) offsets the strain. Arsenic and phosphorus expand the lattice (+), antimony strongly.

### Frontier
- **Red-phosphorus-doped n⁺⁺ crystals** at 300 mm for trench MOSFET/ power IC (SUMCO/ Shin-Etsu/ Siltronic); heavy handling of toxic PH₃ evolution.
- **CCZ** for constant resistivity.
- **Open problems:** achieving <0.6 mΩ·cm CZ at 300 mm with low dislocation density; segregation-driven resistivity radial profile (facet effect) at heavy doping.

### Dopant arithmetic
For a 400 kg melt (≈8.6×10²⁷ Si atoms), a 10 Ω·cm p-type target ($N_A\\approx1.3\\times10^{15}$ cm⁻³) with $k_B=0.8$ requires a melt concentration $C_l\\approx1.6\\times10^{15}$ cm⁻³, i.e. ~3×10⁻⁸ atomic fraction, or

$$ m_B=N_{Si}\\,x\\,\\frac{M_B}{N_{avo}}\\approx8.6\\times10^{27}\\times3.2\\times10^{-8}\\times\\frac{10.8}{6.02\\times10^{23}}\\approx5\\ \\mathrm{mg} $$

which shows the metrology burden: weighing and homogenising a few milligrams in hundreds of kilograms to ±5% is itself a design problem, usually solved with calibrated master alloys.

### Why n++ needs different physics
For arsenic at 10²⁰ cm⁻³ the atomic fraction is ~0.2%, so the melt properties change: the liquidus temperature falls by a few kelvin, the melt density and surface tension shift, and the volatile dopant lowers the effective growth window. Heavily doped crystals therefore require lower pull rates, higher argon pressure and dopant-specific hot-zone designs, and the radial resistivity profile is affected by the (111) facet at the interface where dopant incorporation is enhanced (the 'facet effect'), typically a central stripe that grows with dopant concentration.`}
});

N({id:'wire-saw-slicing', parent:'wafering', ord:0, title:'Diamond-wire slicing', short:'A web of diamond-coated steel wire cuts a 300 mm ingot into ~775 um wafers, losing roughly 150-200 um of crystal per cut.', tags:'wire saw diamond wire slicing kerf loss ingot grinding notch Takatori Meyer Burger damage layer slurry',
levels:{
simple:`To turn a crystal into wafers you cut it into slices, like slicing a salami, but the "salami" is harder than steel.

The saw is a single thin steel wire, thinner than a hair and studded with diamond grit, wound back and forth over grooved rollers to make a web of hundreds of parallel wires. The ingot is pushed through the web while the wire runs at highway speeds, and in several hours it falls apart into hundreds of wafers.

Each cut wastes a little crystal, about as much as a wafer is thick, so engineers fight for every micron of wire diameter.`,
grad:`### Before cutting
Ingot cropping (cut seed and tail ends), **cylindrical grinding** to exactly 300.0 mm, and orientation flat/ notch grinding; crystallographic alignment by X-ray to <0.1–0.5° for (100) wafers (miscut for epi/ SiC/ special cases).

### Slicing
- **Wire saw:** a wire web of 500–1000+ parallel wire segments on grooved guide rollers at 0.5–1 mm pitch (≈ the target wafer thickness plus kerf). Wire speed ~ 10–20 m/s, reciprocating; ingot feed 0.5–1.5 mm/min with coolant (water-based with surfactants).
- **Diamond wire** (electroplated/ resin-bonded diamond on a high-strength steel core) has largely replaced loose-abrasive SiC–oil slurry in semiconductors since ~2015–2022 for higher speed and lower environmental burden; for 300 mm the wire is ~100–150 µm (est.), versus ~30–40 µm in PV wafers.
- **Output:** as-sliced wafer thickness ~ 900–950 µm to leave stock for grinding and polishing to 775 µm final (SEMI M1: 775 ± 20 µm for 300 mm); kerf ~ 150–200 µm (~15–20% of crystal lost).

### Quality metrics
- **Warp, bow and TTV** from wire deflection and temperature change; saw marks and "wire mark" waviness.
- **Damage layer:** subsurface microcracks 5–20 µm deep; must be removed by grinding and etching.
- **Sawing stress** is a driver of wafer breakage later.

### Trends
- Thinner wire and higher-tension, lower-kerf cutting (to increase wafers per ingot by 5–10%).
- **Laser/ cold-split processes** (e.g., Siltectra's Cold Split for SiC; **laser slicing** by DISCO KABRA) reduce kerf in SiC/ GaN where crystals are very expensive.`,
deep:`### Cutting mechanics
Material removal in brittle fracture-dominated grinding follows a lateral-crack model; the depth of the median-crack damage zone under a single abrasive grain of normal load $F_n$ follows (Lawn–Evans)

$$ c\\;\\propto\\;\\left(\\frac{E}{H}\\right)^{1/2}\\left(\\frac{F_n}{K_{Ic}}\\right)^{2/3} $$

so damage depth falls with lighter load per grit and finer grit; practically, subsurface damage depth is ~1–2× the grit protrusion, consistent with 5–20 µm. In ductile-mode machining (very fine grits or low load), damage drops to <1 µm because plastic flow and phase transformation (Si-I→ Si-II/ amorphous) dominate over fracture. Fine diamond wire with low normal load yields thinner damage layers than SiC slurry.

### Wire dynamics
Wire tension $T$ and web span $L$ produce a deflection under cutting force $F$ per wire: $\\delta=F L/(4T)$ (central point load). With $F\\sim$ 0.1–0.5 N per wire, $T\\sim$ 20–40 N, $L\\sim$ 0.3–0.4 m, $\\delta\\sim$ 0.5–2 mm bow, which is why warp is built-in and cut is slow near the ends. Wafers' warp in the cut direction is ~10–30 µm.

### Economics
Kerf cost for a 300 mm ingot is ~15–20% of crystal material; but CZ growth is the most expensive step, so even 1% kerf reduction saves ~0.5% of wafer cost. For SiC (ingot cost per mm ~ 5–10× silicon), kerf matters more: 200 mm SiC multiwire (diamond) kerf is ~ 200–300 µm; laser slicing is claimed by its developers to roughly double the number of wafers per boule.

### Frontier
- **Laser-induced slicing of SiC boules (KABRA)**, doubling wafer yield per boule claims (≈ 2×).
- **Wire with nano-diamond and hardened cores,** 100 → 80 µm, for 200–300 mm Si.
- **Open problems:** warp reduction without sacrificing throughput; handling of >300 kg ingots; sub-surface damage detection (confocal/ polarized scattering).

### Economics of kerf
A 300 mm CZ ingot with ~1.5 m of usable body (~250 kg) yields on the order of 1,500 wafers at ~775 µm thickness plus ~170 µm kerf per wafer. Each 10 µm of kerf saved per wafer yields ~1% more wafers per ingot (10/945), a gain worth millions of dollars per year for a large producer. Wire breakage, wire-mark defects and ingot-end chipping are the dominant yield losses; wire tension, coolant quality (particle load of silicon swarf), and wire wear management are tuned continuously. Swarf (silicon sludge, ~15–20% of the ingot) is a recyclable stream with emerging use in battery anodes and metallurgical silicon.`}
});

N({id:'grinding-lapping-etching', parent:'wafering', ord:1, title:'Grinding, lapping and damage etch', short:'Double-sided grinding and a chemical etch strip 20-40 um from each face to remove sawing damage and set the flatness baseline.', tags:'grinding lapping etching double disc grinding alkaline etch KOH acid etch edge profiling damage layer',
levels:{
simple:`A wafer straight from the saw is rough on the surface and cracked underneath, like a cut log. Several steps repair it.

First, the edge is rounded so it will not chip. Then grinding wheels or abrasive plates remove the top layer from both faces at once, making the wafer flat and uniform in thickness. The grinding itself leaves a thin damaged skin, so a chemical bath eats that away.

By the end, the wafer has lost about a tenth of its thickness and is ready for mirror polishing.`,
grad:`### Sequence
1. **Edge profiling:** wheel-ground bevel (rounded "R" or "T" profile) to avoid chipping, reduce particle shedding, and prevent edge crowning in epi/ resist spin.
2. **Lapping (legacy) or double-disc grinding (DDG):** older lapping used Al₂O₃ slurry between iron plates; most modern lines use DDG, in which two opposed cup wheels with ~ 2,000–6,000 mesh diamond grind both sides simultaneously while the wafer floats on hydrostatic pads (reduces warp/ TTV). Removal ~30–60 µm total. **Single-side surface grinding** (e.g., Okamoto, DISCO) is also used for thinning and for SiC.
3. **Damage etch:** removes 10–20 µm per side to eliminate the subsurface damage (typically 3–10 µm after fine grinding) and relieve stress:
   - **Acid etch:** HF–HNO₃–acetic/ H₃PO₄ mixtures; isotropic, fast, but waste-intensive, with NOx emissions and surface roughening if not controlled.
   - **Alkaline etch:** hot KOH/NaOH (~80–90 °C): anisotropic, preserves geometry and flatness better, produces pyramids if not controlled; widely used for 300 mm.
4. **Cleaning:** SC1/ SC2, megasonics.
5. **Edge polish** (after etch) with small polishing wheels and slurry, sometimes before final polish.

### Why the order matters
Flatness is built by grinding (TTV < 1 µm), not polishing; polishing can only remove a few µm without degrading shape. Etching removes damage but can worsen thickness variation if not uniform: rotating or spin-etch chemistries are used.

### Contamination aspects
Grinding wheels contain Cu, Ni, Fe; so the etch is required to eliminate metal-contaminated damage layers. Subsequent gettering relies on BMDs, not on backside damage as in the past.

### Material efficiency
Of the original 1,000 µm from the saw, ~775 µm remains in the final wafer: the sum of losses (grinding, etch, polish) is ~ 150–250 µm; for silicon this is ~ 15–20% of crystal.`,
deep:`### Etch kinetics
Acid etching of silicon in HF–HNO₃ proceeds by oxidation ($\\mathrm{3Si+4HNO_3\\rightarrow 3SiO_2+4NO+2H_2O}$) followed by dissolution of oxide by HF ($\\mathrm{SiO_2+6HF\\rightarrow H_2SiF_6+2H_2O}$). At high HNO₃/HF ratios the reaction is limited by oxide dissolution (smooth, polishing-like), at low HNO₃/HF ratios by oxidation (rough, diffusion-limited, sensitive to local stirring and temperature, self-accelerating via autocatalytic HNO₂). Alkaline etch:

$$ \\mathrm{Si + 2\\,OH^- + 2\\,H_2O \\rightarrow SiO_2(OH)_2^{2-} + 2\\,H_2} $$

with anisotropic rate ratio $R_{(100)}/R_{(111)}\\approx 20$–100 and activation energy ~0.6 eV; at 300 mm the thickness uniformity of the removal is set by temperature (±0.3 °C) and flow.

### Surface damage and stress
Residual stress from grinding is compressive in a thin amorphous/ polycrystalline top layer (≤1 µm), relieved by etch; incomplete removal can bow wafers or cause slip during high-T anneals. Raman and X-ray measure the stress; subsurface damage is measured by taper polishing and etching, or by angle polishing.

### Frontier
- **Dry (plasma/ Atmospheric-pressure plasma) etch** and **"stress-relief" spin-etch** in HF/ozone.
- **Ultra-fine grinding to ductile mode (<100 nm damage),** possibly eliminating the etch step.
- **Open problems:** chemical waste and PFAS-free chemistries, 'zero-defect' edge shapes at 300 mm for hybrid-bonded wafers where the edge roll-off and bevel influence void formation (see [[hybrid]]).

### Etch rate laws and stock budget
For alkaline etching the empirical Seidel law is

$$ R=R_0\\,[\\mathrm{H_2O}]^{4}[\\mathrm{KOH}]^{1/4}\\,e^{-E_a/kT},\\qquad E_a\\approx0.6\\ \\mathrm{eV} $$

so a 1 °C temperature change at 80 °C alters the rate by ~7%, hence the demand for ±0.3 °C control to maintain removal uniformity within ±0.5 µm. The stock budget is designed so that total etch removal exceeds the maximum subsurface damage depth with margin, $\\Delta t_{etch}\\ge SSD_{max}+\\delta_{margin}$, with subsurface damage after fine DDG typically 3–8 µm. Over-etching wastes silicon and degrades flatness, so the sequence (grind, etch, polish) is balanced to remove ~15–25 µm per side in the etch step.`}
});

N({id:'dsp-final-polish', parent:'wafering', ord:2, title:'Double-side and final polishing', short:'Polishing removes ~10-20 um in stages down to sub-angstrom roughness and a surface free of particles, metals and haze.', tags:'polishing double-side polish DSP CMP final polish haze colloidal silica roughness Peter Wolters cleaning SC1',
levels:{
simple:`After grinding and etching, a wafer is still dull. To make the mirror surface, it is polished with a gentle slurry made of silica particles about a thousand times smaller than a grain of flour, on soft pads, much like polishing a lens.

First, both sides are polished together to set the flatness. Then, the front is given a final light polish that removes just a few hundred nanometres but leaves a surface smooth to within less than the size of an atom.

Finally, a series of chemical cleaning baths strips off any specks. The result is the flattest, cleanest surface people make at scale.`,
grad:`### Stages
1. **Double-side polishing (DSP):** wafers in thin carriers (epoxy-glass with polymer inserts) between two rotating platens lined with hard polyurethane pads and **alkaline colloidal silica** (pH 10–11, 20–100 nm particles). Remove ~10–20 µm total; produces thickness uniformity ~0.5 µm and global flatness.
2. **Stock removal / edge polishing** (before or after).
3. **Final polish (CMP) of the front side:** soft suede or napped poromeric pad; very dilute silica with amines/ hydroxyethyl-cellulose (HEC) additives; removal **~0.2–1 µm**; stops at low roughness, <0.1–0.2 nm RMS (AFM, 1×1 µm), and haze (light scattering) <~10 ppb-level.
4. **Cleaning:** SC1 (NH₄OH/H₂O₂/H₂O), SC2 (HCl/H₂O₂/H₂O), dilute HF, ozonated water; megasonic. Wafers dried, final surface a thin chemical oxide (~1 nm) passivation.
5. **Final inspection:** surface scanners (KLA SP), flatness (KLA WaferSight), nanotopography, metals (VPD-ICP-MS), backside marking readability.

### Specs
- Front surface particles: ≤ a few counts at ≥26 nm LPD (leading-edge).
- Surface metals <5×10⁹ atoms/cm² (individual species, tighter for Fe/ Cu at ~10⁹).
- Backside: etched or polished depending on application (EUV chucks like polished back for flatness and low particle).

### Equipment and consumables
Polishers from Peter Wolters/ Lapmaster, SpeedFam, Ebara, Revasum, Okamoto; pads from Nitta, DuPont and Fujibo; slurries from Fujimi, Nissan Chemical and Fuso Chemical (colloidal silica), and wafer makers' proprietary formulations.### Cleaning and surface termination
After final polish, wafers pass through a multi-step wet clean. Hydrophilic (oxide-terminated) wafers are the norm for shipment because a thin chemical oxide protects the surface, resists adsorption of organics, and wets uniformly; HF-last (hydrogen-terminated) surfaces are used only for specific epitaxy. Wafers are packed in FOSBs (front-opening shipping boxes) and double-bagged with nitrogen purge, since airborne molecular contaminants (amines, acids, organics) can ruin a surface in hours.`,
deep:`### Material removal in silicon CMP
Chemo-mechanical removal combines chemical modification and abrasive removal. At pH 10–11 the Si surface is hydroxylated; $\\mathrm{OH^-}$ attack forms soluble silicate:

$$ \\mathrm{Si + 2\\,OH^- + 4\\,H_2O \\rightarrow Si(OH)_6^{2-} + 2\\,H_2} $$

Abrasive silica removes the weakly bonded hydrated layer. The removal rate follows Preston's equation $RR=K_p\\,P\\,V$ at low pressure, but silicon final polish operates near **sub-Preston** regime due to slurry film (lubrication regime: Stribeck curve); the pad–wafer contact area ratio sets $K_p$.

### Roughness and haze
After polishing the RMS roughness $\\sigma$ yields haze via light scattering $\\propto \\sigma^2$/PSD at spatial frequencies matching the scanner wavelength (488 nm laser, 100–500 µm⁻¹ band) as:

$$ \\mathrm{Haze}\\approx \\left(\\frac{4\\pi\\cos\\theta_i}{\\lambda}\\right)^2 \\mathrm{PSD}(f)\\,\\Delta f $$

The final polish chemistry (amines + polymer wetting agent) tries to minimise PSD at ~10⁻²–1 µm⁻¹, as haze limits sensitivity for small LPD detection by SP7/ SP-X scanners (~16–19 nm).

### Frontier
- **Nanotopography control** (length scales 0.2–20 mm), crucial for STI-CMP and for hybrid bonding where nm-level Cu recess is controlled (see [[hybrid]]).
- **Eliminating metal and organic residue** with ozone/ DIO₃ and sub-ppt-level chemicals.
- **Low-defect SiC polishing:** SiC is chemically inert, so CMP uses oxidising slurries (KMnO₄, H₂O₂ + Fenton catalysts) or photocatalytic/ plasma-assisted polishing; throughput 10–100× slower than Si.
- **Open problems:** correlating scattered-light haze with electrical defects; improved pad lifetimes and recyclable slurries.

### Lubrication regime and colloid chemistry
Silicon polishing sits between boundary and mixed lubrication; the Hersey number $\\eta V/P$ (viscosity × velocity / pressure) sets the slurry-film thickness, and when the film is thicker than the particle size the removal rate collapses. Colloidal silica particles of 30–80 nm remain suspended by electrostatic repulsion; their zeta potential at pH 10–11 is strongly negative (−40 to −60 mV), and DLVO theory predicts stability so long as ionic strength stays low. Slurry additives such as HEC adsorb on the silicon and silica to reduce haze by moderating roughening, and amines raise removal rate by catalysing Si–O–Si bond hydrolysis. Because the final polish removes only a few hundred nm, wafer-to-wafer repeatability of the surface state (not the removal) is the quality metric.`}
});

N({id:'wafer-flatness-specs', parent:'wafering', ord:3, title:'Wafer flatness and geometry specs', short:'SFQR, GBIR, bow, warp and nanotopography numbers decide whether a scanner can focus across a 26x33 mm field.', tags:'flatness SFQR GBIR TTV bow warp nanotopography SEMI M1 ESFQR edge roll-off depth of focus site flatness',
levels:{
simple:`A lithography scanner prints chip patterns using an image that is sharp only within a razor-thin zone, less than the width of a virus, in height. If the wafer surface rises or falls by more than that, the pattern blurs.

So wafers are specified not just by thickness but by a whole family of flatness numbers: how flat over the whole disc, how flat over each tiny rectangle the scanner exposes at a time, how much it bows like a potato chip, and how wavy it is on a scale of millimetres.

Modern wafers are flat to within a few nanometres on the scale of one exposure.`,
grad:`### Key parameters (300 mm, SEMI M1 family; typical leading-edge targets)
| Parameter | Meaning | Typical |
|---|---|---|
| Thickness | centre-point | 775 ± 20 µm (spec); ±~5 µm in practice |
| TTV / GBIR | Global range of thickness (back-referenced) | <1 µm (often 0.3–0.7) |
| SFQR (max) | Site Front-surface Least-squares Range on 26×8 (or 26×33) mm sites | ~10–20 nm (leading edge, e.g. ≤ 12–15 nm) |
| ESFQR | SFQR in edge sectors (e.g. 72 sectors, 2–35 mm from edge) | tens of nm |
| Warp / Bow | Out-of-plane shape (free state) | <30–40 µm |
| Nanotopography | PV height at 0.2–20 mm spatial scales | <10–20 nm |
| Edge exclusion | usable area to edge | 2 → 1 mm (leading-edge) |

### Why
- **Depth of focus:** at NA 0.33 EUV, DOF is roughly 60–120 nm; at NA 0.55 (high-NA, [[highna]]), DOF is roughly 40–45 nm, leaving only ~10–20 nm for wafer topography after accounting for the focus budget, scanner leveling, resist thickness, and process-induced topography.
- **Scanner leveling and chucking:** the wafer is clamped on a chuck (vacuum or electrostatic) that flattens bow and warp, but not short-wavelength nanotopography or high-spatial-frequency flatness errors.
- **CMP interaction:** wafer nanotopography translates into oxide thickness variations in STI/ILD CMP (nanotopography impact), producing local film-thickness errors.

### Measurement
Capacitance sensors (ADE), optical interferometry (KLA WaferSight, Nidek), and Fizeau interferometers; in-line flatness mapping per wafer. Edge roll-off requires dedicated measurement due to ~1 mm exclusion.

### Process-induced geometry
Films (SiN, W, 3D-NAND stacks with total stress) create wafer bow of hundreds of µm; incoming flatness spec matters less than stress compensation; wafer makers offer thick (800–850 µm) or special-stiffness wafers and backside films for 3D NAND, and bow compensation is applied in bonding steps (see [[hybrid]]).`,
deep:`### Flatness through the focus budget
The depth-of-focus for an imaging system $DOF=k_2\\lambda/NA^2$. With $\\lambda=13.5$ nm, $NA=0.55$, $k_2\\approx0.5$–1: $DOF\\approx 22$–45 nm at NA 0.55, versus ~60–125 nm at NA 0.33 (a factor ~2.8 smaller, from the $1/NA^2$ scaling). The focus error budget partitions as

$$ \\delta z^2_{total}=\\delta z^2_{wafer}+\\delta z^2_{chuck}+\\delta z^2_{leveling}+\\delta z^2_{resist}+\\delta z^2_{lens} $$

so the wafer-site contribution (SFQR) must be a small fraction (~15–20%), hence ~10 nm.

### Site flatness math
SFQR for a site $s$ is the peak-to-valley of the residual after subtracting a least-squares plane fit $z_{fit}=a+bx+cy$:

$$ \\mathrm{SFQR}=\\max_{(x,y)\\in s}\\big(z-z_{fit}\\big)-\\min_{(x,y)\\in s}\\big(z-z_{fit}\\big) $$

This mimics scanner leveling that can tilt the field (so tilt is free) but cannot correct curvature within the slit: the 26×8 mm scanning slit is exposed in scan mode so the scanner tracks surface height along the scan; ± of 26×33 mm static-field spec is stricter.

### Bow under film stress (Stoney)
$$ \\sigma_f=\\frac{E_s}{6(1-\\nu_s)}\\frac{t_s^2}{t_f}\\,\\frac{1}{R} $$
For a 775 µm wafer with E/(1−ν)=180 GPa and 1 µm film at 200 MPa, $1/R=6\\sigma_ft_f/(E' t_s^2)\\approx 6\\times 200\\times10^6\\times10^{-6}/(1.8\\times10^{11}\\times6\\times10^{-7})\\approx 0.011\\ \\mathrm{m^{-1}}$, so $R\\approx 90$ m and bow over a 300 mm wafer $\\approx r^2/(2R)=0.0225/(180)\\approx 125$ µm. A 3D NAND stack with several µm of film easily exceeds scanner and bonding tolerances, which is why stress engineering and backside films are routine.

### Frontier
- **Sub-10 nm SFQR and nanotopography** for high-NA EUV; improved double-sided polishers and in-situ thickness control.
- **Inline metrology sharing** between wafer maker and fab (feed-forward).
- **Open problems:** specifications for hybrid-bond-ready wafers (edge bevel, bow ≤ 50 µm for wafer-to-wafer bonding) and for thinned/ bonded stacks with backside power ([[bspdn]]).

### Measurement and metrology uncertainty
Capacitance probes and optical interferometers measure thickness and shape on a 1–2 mm grid; the metrology repeatability required to certify 10 nm SFQR is ~1 nm (3σ), which implies temperature stability of the wafer to ~0.1 K (silicon expands 2.6 nm per K per mm length, so a 300 mm wafer changes diameter by 0.8 µm per K) and careful gravity-sag modelling when wafers are held vertically or on edge pads. Fabs cross-check by the actual scanner levelling data, and the wafer maker's flatness map can be fed forward to the scanner for focus-correction recipes in the most demanding layers.`}
});

N({id:'epitaxial-wafers', parent:'wafering', ord:4, title:'Epitaxial wafers', short:'A few microns of defect-free silicon grown on a polished wafer removes surface voids and sets resistivity independently of the substrate.', tags:'epi wafer epitaxy trichlorosilane TCS dichlorosilane p/p+ latch-up gettering EPI reactor SiGe thick epi power',
levels:{
simple:`A polished wafer from a crystal puller still has tiny voids near its surface and a doping level that is fixed by the crystal. To fix both, the wafer is heated to over 1,000 °C in a chamber with silicon-bearing gas. New silicon grows on top, atom by atom, copying the crystal underneath.

This new layer, only a few microns thick (a human hair is about 70 microns), has almost no defects and exactly the doping the chip designer wants, whatever the wafer below is like.

Many chips start on such "epi wafers", and special ones add layers of silicon-germanium inside the transistors themselves.`,
grad:`### Why epi wafers
- **COP-free surface:** buried voids from CZ growth are covered by clean epi.
- **Independent doping profile:** e.g. 2–5 µm of p⁻ (10–20 Ω·cm) on p⁺ substrate (10 mΩ·cm): the p⁺ substrate provides **latch-up immunity** (low resistance path for substrate currents) and strong gettering, while the epi is the device layer. Used for DRAM peripheral, CMOS image sensors, power ICs.
- **Thick epi (10–100+ µm)** for high-voltage power MOSFET/IGBT (superjunction): blocking voltage is set by epi thickness/doping.
- **Abrupt junctions / buried layers** for BiCMOS and analog.

### Process
Single-wafer reactors (Applied Materials Centura Epi, ASM Epsilon, and Chinese suppliers such as NAURA) with lamp heating; or batch barrel/ pancake reactors for thick power epi.
- **Precursors:** SiHCl₃ (TCS, 1,050–1,150 °C, 1–5 µm/min, thick epi), SiH₂Cl₂ (DCS, 850–1,050 °C), SiH₄ (lower T for SiGe).
- **Pre-bake in H₂** at ~1,100–1,150 °C removes native oxide (or HCl vapour etch).
- **Dopants:** B₂H₆, PH₃, AsH₃ in H₂ carrier.

### Quality
- **Thickness uniformity** ±1–2% (3σ) across 300 mm; **resistivity uniformity** ±2–5%.
- **Autodoping and out-diffusion** from heavily doped substrates (As, Sb) smear the transition: back-side oxide seals and low-temperature growth help.
- Defects: stacking faults from particles, "epi pits", slip from thermal gradients.

### Related epi
- **SiGe/ Si superlattices** for gate-all-around nanosheets ([[gaaflow]], [[epi]]).
- **Annealed wafers** (H₂/Ar anneal) are the lower-cost alternative for logic when COP-free surfaces are needed but the substrate resistivity is the same.`,
deep:`### Growth kinetics (Grove model for CVD)
Growth rate is the series combination of gas-phase mass transfer and surface reaction:

$$ G=\\frac{h_g k_s}{h_g+k_s}\\,\\frac{C_g}{N} $$

where $h_g$ (mass-transfer coefficient, weakly T-dependent) and $k_s=k_0e^{-E_a/kT}$ (surface rate), $C_g$ the reactant concentration, $N=5\\times10^{22}$ cm⁻³. Low-T: reaction limited ($E_a\\sim$ 1.6 eV for SiH₂Cl₂, 1.9 eV for SiH₄ at low T; reduced by H desorption limitation); high-T: mass-transfer limited, weak T-dependence ideal for thick power epi. Precursor reactivity: SiH₄ > SiH₂Cl₂ > SiHCl₃ > SiCl₄ in onset temperature.

### Selective vs blanket
HCl co-flow adds etching ($\\mathrm{Si + 2HCl\\rightarrow SiCl_2+H_2}$), enabling selective epitaxial growth on silicon only (needed for S/D stressors), in cyclic deposition–etch (CDE) modes at 550–700 °C.

### Doping transitions
For a substrate with dopant concentration $N_s$ (As), autodoping in the gas phase raises the epi doping near the interface; the transition width follows $x_t\\approx \\sqrt{D t}$ for out-diffusion (As: $D=2\\times10^{-15}$ cm²/s at 1,100 °C; $\\sqrt{Dt}\\approx 0.2$ µm for a 5 min deposition ~ 0.1 µm) plus gas-phase term: so thin-epi devices use lower temperatures with DCS/ SiH₄.

### Frontier
- **Large-batch epitaxy for 300 mm power (SiC epi, GaN-on-Si epi)** with in-situ strain management; cross-ref [[sic-substrates]].
- **Low-temperature epi** (<600 °C) with Si₂H₆/ Si₃H₈ and Ge₂H₆ for 3D devices, CFET ([[epi]]).
- **Open problems:** defect-free thick epi at 300 mm for superjunction; stacking-fault suppression; epi wafer cost versus annealed wafer for mainstream logic.

### Autodoping profile
Out-diffusion from a heavily doped substrate (surface concentration $N_s$) into a growing epi layer gives a transition region

$$ N(x)=N_{epi}+\\frac{N_s}{2}\\,\\mathrm{erfc}\\!\\left(\\frac{x}{2\\sqrt{Dt}}\\right) $$

plus a gas-phase contribution from desorbed dopant re-entering the film. Mitigations include a back-side seal oxide or polysilicon layer to stop gas-phase autodoping, a low-temperature first layer, and a purge step before the main layer. Thickness is measured by FTIR (interference fringes) and resistivity by capacitance–voltage (mercury probe) or spreading-resistance profiling, both with ±1–3% targets for power devices.`}
});

N({id:'soi-smart-cut', parent:'wafering', ord:5, title:'SOI wafers and Smart Cut', short:'Hydrogen implantation lets a thin silicon film be split off a donor wafer and bonded onto an oxide-coated handle, making silicon-on-insulator.', tags:'SOI Smart Cut Soitec FD-SOI RF-SOI hydrogen implant layer transfer bonded wafer BOX silicon photonics',
levels:{
simple:`Silicon-on-insulator wafers have a very thin layer of silicon sitting on a layer of glass, which sits on an ordinary silicon wafer. The glass layer cuts off electrical leakage from the transistors into the wafer below, which saves power and improves radio chips.

The clever manufacturing trick is called Smart Cut. Hydrogen ions are shot into a silicon wafer to a precise depth, making a weak plane inside it. The wafer is then glued face-down onto a glass-coated wafer and heated, and it snaps apart along the weak plane, leaving a thin film of perfect crystal behind.

The leftover half is polished and used again.`,
grad:`### Smart Cut flow (Soitec, invented by M. Bruel, CEA-Leti)
1. **Donor wafer:** thermally oxidised (forms the **buried oxide, BOX**: 10–25 nm for FD-SOI, 145 nm–2 µm for RF/ photonics/ power).
2. **Hydrogen (and/or He) implant:** ~5×10¹⁶ cm⁻² H⁺ at tens of keV defines a plane at depth $R_p$ (set top-Si thickness).
3. **Hydrophilic bonding** (plasma-activated) to a handle wafer at room temperature.
4. **Thermal split** at ~400–500 °C: H₂ microplatelets and cavities coalesce, cleaving the donor.
5. **Finishing:** anneal at >1,100 °C to strengthen the bond and heal implant damage; CMP/ **epi-smoothing** and thinning to final top-Si thickness with sub-nm uniformity.
6. **Donor reclaim:** polish and reuse the remaining wafer many times.

### Product families
| Type | Top Si / BOX | Use |
|---|---|---|
| **FD-SOI** | ~7–12 nm / 20–25 nm | Low-power logic and RF (GlobalFoundries 22FDX, Samsung 28FDS, STMicro); body-biasing |
| **RF-SOI** | 50–1,000 nm / ~0.4–1 µm on **trap-rich** high-resistivity handle | Smartphone RF switches/ LNAs (dominant in cellular front-ends) |
| **Photonics-SOI** | 220 nm / 2–3 µm | Silicon photonics, co-packaged optics ([[network]]) |
| **Power-SOI** | 0.5–10 µm / 0.5–2 µm | Smart power, automotive |
| **POI/ Piezo-on-insulator** | LiTaO₃ or LiNbO₃ thin film on Si | RF filters (SAW/ BAW) |

### Producers
Soitec (France; plants in Bernin and Singapore) is the dominant Smart Cut licensor and maker; Shin-Etsu (own "SEOI" process), GlobalWafers, and China's Simgui (Shanghai Simgui Technology, Smart Cut licensed) also produce.

### Why not everywhere
SOI wafers cost 3–5× bulk Si, self-heating is worse (BOX is thermally insulating; thermal conductivity SiO₂ ~1.4 W/mK), and design ecosystems are mature around bulk FinFET/ GAA. But for low-power RF/ IoT and photonics, SOI is the mainstream platform.`,
deep:`### Physics of the split
Implanted H forms vacancy–hydrogen complexes ($\\mathrm{VH_n}$) and, during the anneal, platelets in {111} and {100} planes that grow by Ostwald ripening and accumulate pressure. The split occurs when the H₂ pressure $p$ in micro-cracks exceeds a Griffith-type fracture condition for penny-shaped cracks of radius $a$:

$$ p\\;\\ge\\;\\sqrt{\\frac{\\pi\\,\\gamma_s\\,E'}{4\\,a}} \\quad\\text{(approximate Griffith/ Sneddon form)},\\quad \\gamma_s\\approx 2\\ \\mathrm{J/m^2},\\ E'=\\frac{E}{1-\\nu^2} $$

and the bonded wafer's backing stiffens the film so the crack propagates as one plane instead of blistering. The implantation straggle ($\\Delta R_p\\sim$ 15–40 nm) leaves a split-surface roughness of ~5–10 nm RMS, which CMP and high-T "smoothing" anneals in H₂/ Ar (or epi-thickening) remove to give ±0.5 nm top-Si uniformity needed for FD-SOI threshold voltage control.

### Electrical role
In FD-SOI the threshold voltage depends on top-Si thickness $t_{Si}$ through body coupling and quantum confinement (the confinement term scales as $t_{Si}^{-2}$), so sensitivity grows steeply as the film thins; this is why ±0.5 nm control is demanded for 7 nm films. Back-biasing through the thin BOX shifts $V_t$ by roughly 85 mV/V (est.), a design-time knob.

### Trap-rich RF substrates
High-resistivity Si (>3 kΩ·cm) with a polysilicon trap-rich layer at the BOX interface stops parasitic surface conduction (the inversion layer under the BOX induced by fields), reducing harmonics substantially (est. 10–20 dB).

### Frontier
- **Smart Cut for SiC (SmartSiC)**: transfer a thin monocrystalline SiC layer onto a poly-SiC handle: reuse of expensive donor crystals multiple times (Soitec, 2023–2026 production with ST, others), cutting SiC substrate cost per device (see [[sic-substrates]]).
- **POI (piezoelectric-on-insulator) for 5G/6G RF filters.**
- **Open problems:** thermal management in thick-BOX devices; bonding at 300 mm with <10 nm local voids; low-cost 300 mm RF-SOI trap-rich handle supply.

### Thickness control and metrology
Top-silicon thickness uniformity is measured by multi-point spectroscopic ellipsometry over the wafer, with sub-0.1 nm precision; the final uniformity is the product of implantation depth uniformity (set by implant energy and tilt), splitting roughness, and the final thinning/smoothing sequence (epi-thickening to adjust thickness, then sacrificial oxidation). Because FD-SOI targets ±0.5 nm in 7 nm films, within-wafer maps are fed back to adjust the final oxidation and wafer-to-wafer matching. Donor wafers are polished and reused up to a few dozen times, and the cost model of the whole process depends on donor reuse.`},
policy:{
who:`Soitec is the leading SOI supplier (~majority of 300 mm SOI by revenue, est.); also Shin-Etsu, GlobalWafers, Simgui (China). Customers: GlobalFoundries, Samsung, STMicro, Skyworks/ Qorvo/ Murata (RF), TSMC (photonics).`,
choke:`Smart Cut intellectual property and implant-bond-split know-how are concentrated at Soitec; hydrogen/ helium implanters from Applied Materials and Axcelis/ SEN-Sumitomo.`,
china:`Simgui supplies 200 mm and growing 300 mm SOI; China's FD-SOI ecosystem (SMIC/ Huali/ Shanghai IC groups) is a priority for national policy as a pathway independent of EUV scaling.`,
controls:`SOI wafers are not specifically controlled; related substrate controls apply to specialised materials (e.g. ECCN 3C005/3C006 families for some wide-bandgap substrates). EU Chips Act supports Soitec/ ST.`}
});

N({id:'wafer-makers', parent:'wafer', ord:1, title:'Silicon wafer makers', short:'Five companies make about 85% of the world\'s silicon wafers; the business is capital-heavy, cyclical and run on multi-year contracts.', tags:'Shin-Etsu SUMCO GlobalWafers Siltronic SK Siltron wafer supply long-term agreements 300 mm market share',
levels:{
simple:`Almost every silicon wafer on Earth comes from one of five companies: Shin-Etsu and SUMCO in Japan, GlobalWafers in Taiwan, Siltronic in Germany, and SK Siltron in South Korea.

Making wafers is slow and expensive. A single crystal can take days to grow, a new plant costs billions, and chipmakers want to be sure they have supply, so they sign multi-year contracts, sometimes with prepayment.

Because new capacity takes years to build, wafer supply can be tight when chips boom and badly oversupplied when they slump.`,
grad:`### Market structure
- **Shin-Etsu Handotai (Japan):** the largest; Shin-Etsu Chemical also owns Shin-Etsu Quartz, a significant share of photoresist and a stake in Hemlock (polysilicon).
- **SUMCO (Japan):** second largest, specialised in 300 mm with big Kyushu (Saga/Imari, Miyazaki) and Yonezawa operations.
- **GlobalWafers (Taiwan):** third; grew by acquiring Covalent Silicon and MEMC (SunEdison Semiconductor). Its attempt to buy Siltronic (~EUR 4.4 bn, 2021) lapsed in early 2022 for lack of German regulatory approval. New 300 mm fab in Sherman, Texas (opened 2025, CHIPS Act support up to USD 406 M, as announced).
- **Siltronic (Germany):** Burghausen and Freiberg, Singapore 300 mm; Wacker Chemie is its largest shareholder and poly supplier.
- **SK Siltron (Korea):** Gumi; also SiC substrates via the former DuPont SiC business (Michigan).
- **Concentration:** Shin-Etsu + SUMCO about half of wafer sales (29% + 19% in 2024, all sizes); top five ~85% of all-size wafer sales in 2024 (SIA estimate). Global silicon wafer shipments were ~12 billion square inches in 2024 (SEMI; est.), with 300 mm the majority of area.

### Business model
- **Long-term agreements (LTAs):** 3–5 years, volume and often price-fixed, with take-or-pay or customer prepayment, which finance capacity.
- **Economics:** crystal growing and polishing are capital-intensive (CZ pullers ~USD several M each; ~1 year to build a plant, 3–4 years to ramp 300 mm). Utilisation of 85%+ is needed for margin.
- **Product mix:** polished prime wafers, epi, annealed, SOI ([[soi-smart-cut]]), and test/monitor wafers (a large volume, ~20–30% of 300 mm demand per fab; reclaimed up to several times).
- **Cycles:** the 2022–2024 downturn (memory glut, inventory digestion) hit 2024–25 shipments; AI-driven demand lifts leading-edge and HBM-related wafers (thick, flat) while mature-node demand is weaker.

### Technical differentiators
Flatness ([[wafer-flatness-specs]]), COP-free crystals ([[voronkov-criterion]]), metals, gettering design ([[oxygen-in-cz]]), and wafer-to-wafer consistency. Qualification at a fab takes 6–18 months, so share moves slowly.`,
deep:`### Capacity economics
Cost per wafer is dominated by depreciation and energy. For a CZ line with $n$ pullers each producing $m$ kg of usable crystal per week, effective wafer output depends on crystal yield $\\eta_c$ (~70–80% after cropping, defect screening), slicing/ polishing loss $\\eta_w$ (~65–75% of ingot mass), and puller uptime $u$:

$$ \\text{wafers/week}\\;\\approx\\; n\\,u\\,\\frac{m\\,\\eta_c\\,\\eta_w}{m_{wafer}},\\qquad m_{wafer}\\approx128\\ \\mathrm{g}\\ (300\\ \\mathrm{mm},\\ 775\\ \\mu\\mathrm{m}) $$

A 300 mm puller producing ~200 kg of crystal over ~5 days gives ~800–1,100 wafers per run, i.e. roughly 1,000 wafers/week per puller, so 1 million wafers/month needs on the order of 200–250 pullers (est.). The incremental capacity lead time (puller delivery + cleanroom + qualification) is 2–4 years, so supply responds late to demand shocks, the origin of the wafer-industry cycle.

### Supply risk modelling
Because wafers feed all fabs, an outage at one maker affects many customers. Fabs hold 2–3 qualified sources per node and run dual-source policies; wafer makers qualify each other's poly and crucible vendors (see [[hpq-spruce-pine]], [[polysilicon-market-structure]]). Natural-disaster exposure (Japan earthquakes, Kyushu; Taiwan quakes) is the principal physical risk; the 2011 Tohoku quake and 2016 Kumamoto quake interrupted Shin-Etsu/ SUMCO lines.

### 2024–2026 dynamics
- Memory and AI cycles: HBM stacks require thinner and flatter wafers and consumption of epi substrate for DRAM.
- Geopolitical regionalisation: US CHIPS Act support for wafer fabs (GlobalWafers Texas, SK Siltron CSS, Wolfspeed), EU Chips Act (Siltronic), Japan subsidies (SUMCO, Shin-Etsu).
- Chinese 300 mm entrants supplying mature-node and memory customers at lower prices (see [[china-wafer-makers]]).
- Open question: whether 300 mm prime wafer pricing will recover to levels that justify a new greenfield facility without LTAs with prepayment.

### Test wafers and reclaim
Roughly a fifth to a third of 300 mm wafer demand at a typical fab is non-product: monitors, dummies and test wafers used for process qualification. Reclaim vendors strip films by etch and re-polish the wafer, removing ~10–20 µm per cycle, so a wafer's life is limited to a handful of cycles by its thickness budget (775 µm nominal, but cannot go below ~700 µm for handling). Reclaim lowers wafer cost by 40–60% for test usage and extends the effective supply by reducing virgin demand; a prime wafer shortage therefore quickly propagates into reclaim demand and prices.`},
policy:{
who:`Silicon wafers: Shin-Etsu + SUMCO about half of wafer sales (29% + 19% in 2024, all sizes); GlobalWafers, Siltronic and SK Siltron take most of the rest (top five ~85% of 2024 sales). Chinese suppliers (NSIG, Zhonghuan, Gritek, Eswin) are a small but growing share.`,
choke:`Not the silicon itself but qualified low-defect 300 mm capacity and the upstream chain (poly, crucibles, graphite). No Chinese maker yet supplies leading-edge logic or HBM-grade wafers at scale (est.).`,
china:`China is the largest wafer consumer (~25–30% of global wafer fab capacity, est.) and wants domestic substrates; domestic 300 mm self-sufficiency is rising but concentrated in mature-node and memory.`,
controls:`Silicon wafers are not generally export-controlled. US EAR covers wide-bandgap and epitaxial substrates under ECCN 3C005/3C006 in some cases, and wafer-fab equipment is controlled separately. National subsidy conditions (CHIPS Act guardrails) restrict expansion in China for recipients.`}
});

N({id:'china-wafer-makers', parent:'wafer-makers', ord:0, title:'China\'s wafer makers (NSIG, Zhonghuan, Gritek, Eswin)', short:'Chinese 300 mm wafer capacity has expanded rapidly, supplying mature-node logic and memory; leading-edge grade is the open question.', tags:'NSIG Shanghai Silicon Industry Group Simgui Okmetic Zhonghuan Gritek Eswin China wafer localization 300 mm',
levels:{
simple:`China makes a huge share of the world's chips by area but, until recently, imported most of its wafers from Japan, Taiwan, Korea and Germany. That is changing quickly.

Companies such as NSIG (Shanghai), Zhonghuan, Gritek and Eswin have built many 300 mm crystal-growing and polishing lines, helped by state funds. They already supply less demanding chips: older logic, power chips, and memory.

The big uncertainty is whether they can make wafers pure and flat enough for the most advanced chips, where tiny defects decide the yield.`,
grad:`### Main players
- **NSIG (National Silicon Industry Group; Shanghai):** the largest, listed in Shanghai. Owns Shanghai Simgui (SOI, Smart Cut licensed) and Finland's Okmetic (200 mm specialty wafers). 300 mm capacity in Shanghai and Taiyuan (Shanxi) with national-fund backing.
- **TCL Zhonghuan (Tianjin):** the world's largest solar wafer maker, with a semiconductor arm (Tianjin Zhonghuan Semiconductor; 300 mm plant in Wuxi). Strong in FZ and large CZ crystals.
- **Gritek (Beijing; Nuoshi, formerly Guojing):** 200/300 mm wafers and crystal growth.
- **Eswin Material (Xi'an):** 300 mm, supported by local government.
- Others: Hangzhou Semiconductor Wafer, Zhejiang Jinruihong (SiC and Si), and numerous Henan/Jiangsu startups (est.).

### Where they stand (late 2026, est.)
- **Capacity:** announced Chinese 300 mm capacity is several times what domestic demand can qualify; mature-node fabs (SMIC, Hua Hong, CXMT, YMTC) are the offtakers. Domestic wafers likely supply a meaningful minority of Chinese 300 mm consumption (est. 20–40%).
- **Technology:** COP-free/epi wafers for 28 nm and above are produced; 14/7 nm-class grade (very low metals, tight SFQR/nanotopography) is in qualification; EUV-era flatness for the most advanced Chinese logic (SMIC N+2/N+3) is likely still partly Japanese, though supply paths are opaque.
- **Costs:** subsidies and lower-priced hot-zone and puller equipment (Jingsheng, NAURA) allow price pressure on Japanese/ Korean makers in mature nodes.

### Upstream dependencies
High-purity quartz for crucible inner layers (see [[hpq-spruce-pine]]), high-purity graphite ([[high-purity-graphite]]), electronic-grade polysilicon ([[polysilicon-market-structure]]), wafer polishing consumables (Japanese slurry/pads), and metrology (KLA, Nanometrics/Onto, Hitachi High-Tech). Chinese domestic substitution programs cover each, with varying success.`,
deep:`### Why wafers are tractable for catch-up
Silicon wafer manufacturing is a mature, process-engineering-heavy business with limited basic-science barriers: crystal growth ([[graphite-hot-zone]]), slicing ([[wire-saw-slicing]]), polishing ([[dsp-final-polish]]), and cleaning are all documented in the literature and supported by tool vendors. The learning curve is statistical: the yield at the wafer level is the product of many defect-density factors:

$$ Y_{wafer}=\\prod_i e^{-A_i D_i} $$

($A_i$ critical area, $D_i$ density per defect class: COPs, metals, scratches, particles). To compete on the leading edge, each $D_i$ must reach the Japanese incumbents' levels, i.e. continuous improvement over many crystal runs, requiring feedback from fabs, which is slower for domestic makers because the most demanding Chinese fabs historically run on imported wafers by design and are constrained in sharing data.

### Competitive dynamic
Falling mature-node wafer prices from Chinese entrants pressure the 200 mm and older 300 mm business of incumbents (Siltronic, SK Siltron, GlobalWafers), which respond by pivoting to epi, SOI, annealed wafers, and leading-edge specs. For 200 mm power and SiC, China's competition is stronger still.

### Frontier and open questions
- **Whether Chinese poly (11N-grade) and quartz/graphite parts can deliver ppt-level metal control** and crystal consistency at 300 mm without foreign material for leading-edge nodes.
- **Whether HBM-grade ultra-flat, thin wafers** can be made domestically to support CXMT/ Huawei-linked HBM efforts.
- **Policy:** Chinese state funds (Big Fund III, 2024: RMB 344 bn) explicitly target materials; Western controls on equipment (metrology, CMP, epi) slow but do not stop localization.

### Data, feedback and yield learning
The key constraint to quality is the feedback loop: a wafer maker must see downstream defectivity maps by lot, crystal position and wafer slot to link COP, BMD and flatness parameters to fab yield. Customers in China use mixed wafer sources, which gives domestic suppliers partial feedback; in leading-edge fabs the data-sharing relationships with Japanese incumbents are decades old. Chinese makers invest heavily in in-house metrology and crystal-modelling teams, and rely on large run counts: with hundreds of pullers in operation, the statistical learning rate per month can be much faster than that of incumbents running fewer, more mature lines.`},
policy:{
who:`NSIG (incl. Simgui, Okmetic), TCL Zhonghuan, Gritek, Eswin Material, and others, mostly state-funded; they are growing at the expense of imports in mature nodes.`,
choke:`Leading-edge-grade 300 mm prime and epi wafers (low metals, tight flatness) and enabling parts (HPQ crucibles, isostatic graphite, high-end metrology).`,
china:`China is moving rapidly to localize; announced capacity is high, quality convergence at advanced nodes is the open question (est.).`,
controls:`US and allied controls target fab equipment and metrology rather than wafers. China may in turn use materials controls (graphite, Ga/Ge) as leverage; Chinese wafer makers themselves still rely on imported quartz and some imported poly.`}
});

N({id:'sic-substrates', parent:'wafer', ord:2, title:'SiC substrates for power devices', short:'Silicon carbide grown by sublimation at 2,300 °C, 100x slower than silicon, is the substrate for EV inverters and fast chargers.', tags:'SiC silicon carbide PVT physical vapor transport 4H 200 mm Wolfspeed Coherent SiCrystal SICC TankeBlue power MOSFET substrate micropipe BPD',
levels:{
simple:`Silicon carbide is a crystal almost as hard as diamond that can handle much higher voltages and temperatures than silicon. That makes it ideal for electric-car inverters and fast chargers, where it wastes less energy as heat.

But growing it is far harder. Instead of pulling a crystal from a melt, SiC powder is heated to about 2,300 °C in a graphite crucible and the vapour condenses on a seed. It grows slowly, a fraction of a millimetre per hour, and only a few centimetres tall.

That slowness, plus the difficulty of cutting such a hard crystal, is why SiC wafers cost many times more than silicon ones.`,
grad:`### Growth: physical vapor transport (PVT)
- SiC powder (6N, made by a Si + C reaction) is sublimed at **2,100–2,400 °C** in a sealed graphite crucible under ~10–50 mbar argon; vapour species (Si, Si₂C, SiC₂) travel along a temperature gradient to a cooler seed and crystallise. The polytype of interest is **4H-SiC** (bandgap 3.26 eV, critical field ~2.8 MV/cm, thermal conductivity ~370 W/m·K).
- **Growth rate:** ~0.1–0.5 mm/h versus ~30 mm/h for silicon CZ; boules are only ~20–50 mm tall, giving 30–50 wafers per boule after slicing.
- **Alternatives:** high-temperature CVD (HTCVD) and solution growth (top-seeded) in development for higher quality and cost.

### Defects
| Defect | Typical density | Impact |
|---|---|---|
| Micropipes | <0.1 cm⁻² (mostly eliminated) | Device killers |
| Threading screw dislocations (TSD) | 10²–10³ cm⁻² | Leakage, gate-oxide issues |
| Basal plane dislocations (BPD) | 10²–10³ cm⁻² (converted to TED in epi) | Bipolar degradation (forward-voltage drift) |
| Polytype inclusions, stacking faults | process dependent | Yield |

### Wafering and finishing
Diamond wire slicing is slow and lossy for SiC (hardness Mohs 9.5), as a large fraction of the boule (est. ~40%) is lost to kerf and polishing; **laser-based splitting** (DISCO KABRA) and **cold-split** (Infineon/ Siltectra) reduce this. CMP is slow because of the inertness of SiC (see [[dsp-final-polish]]). Then **epi** (CVD at 1,500–1,650 °C, 4–30 µm drift layers, doping ~10¹⁵–10¹⁶ cm⁻³).

### Market (2026, est.)
- **Diameter:** 150 mm is the volume standard; 200 mm is ramping with falling prices.
- **Suppliers:** Wolfspeed (US; restructured through a Chapter 11 process in 2025), Coherent (US), SiCrystal (Rohm), onsemi, STMicroelectronics (own plus purchased), and fast-growing Chinese makers SICC, TankeBlue, Sanan, Summit Crystal.
- **Price decline:** Chinese entrants cut 150 mm prices by tens of percent per year (est.); this pressures Western suppliers while supporting device adoption.
- Related innovations: Soitec's SmartSiC bonded-substrate approach ([[soi-smart-cut]]) to reuse high-quality donor wafers.`,
deep:`### PVT physics
The growth rate is limited by vapour transport in the crucible. With vapour pressure $p_{eq}(T)$ at the source and seed temperatures, the flux $J$ along a distance $L$ in a background gas of diffusivity $D$:

$$ J\\;\\approx\\;\\frac{D}{k_BT}\\,\\frac{p_{eq}(T_{src})-p_{eq}(T_{seed})}{L}\\ ,\\qquad p_{eq}\\propto \\exp\\!\\left(-\\frac{\\Delta H_{sub}}{k_BT}\\right) $$

so growth requires an axial gradient of ~10–30 K/cm and radial uniformity to keep a flat or slightly convex interface (a concave interface produces polytype switching and stacking faults). The vapour is carbon-depleted over time (source graphitisation), so the C/Si ratio drifts, which changes growth mode and dopant (N) incorporation (nitrogen doping via N₂ for n-type: 10¹⁹ cm⁻³ and resistivity ~15–25 mΩ·cm).

### Dislocation physics
BPD (Burgers vector $\\tfrac13\\langle11\\bar20\\rangle$ in the basal plane) arises from thermal stress:  $\\sigma\\propto E\\,\\alpha\\,\\Delta T$, which exceeds the critical resolved shear stress at >2,000 °C because 4H-SiC's basal-plane glide is easy. Boule cooling and the crucible thermal field must be tuned to limit BPD multiplication. In epi, BPD converts to threading edge dislocations at the interface with ~98–99% efficiency, but residual BPD in the drift layer under forward bias nucleate **stacking-fault expansion** via electron–hole recombination-enhanced glide (REDG), raising $V_F$ and $R_{on}$, which is why BPD density is the benchmark for bipolar-capable devices.

### Frontier
- **200 mm boules** with TSD <500 cm⁻² and BPD <1,000 cm⁻²; **300 mm SiC** demonstrations (research/ pilot).
- **High-temperature solution growth (HTSG)** for low-defect, p-type boules for IGBTs.
- **Laser slicing** and bonded-substrate reuse targeting ~2× wafers per boule.
- **Open problems:** quantitative predictive models for defect formation; resistivity uniformity at 200 mm; epi defect control; long-term reliability of body diode and gate oxide (Nitrogen-passivated interface states at SiO₂/SiC).

### Why SiC wins in power
The unipolar specific on-resistance of a drift layer designed for blocking voltage $V_B$ is

$$ R_{on,sp}=\\frac{4\\,V_B^{2}}{\\varepsilon_s\\,\\mu\\,E_c^{3}} $$

(Baliga's figure of merit is the inverse). With $E_c\\approx2.8$ MV/cm and $\\mu\\approx900$ cm²/V·s for 4H-SiC versus $E_c\\approx0.3$ MV/cm and $\\mu\\approx1350$ cm²/V·s for Si, SiC gains a factor $(E_c^{SiC}/E_c^{Si})^3(\\mu^{SiC}\\varepsilon^{SiC})/(\\mu^{Si}\\varepsilon^{Si})$ of several hundred in the ideal limit. At 1.2 kV the drift layer is ~10 µm thick, and the substrate (350 µm) is mostly mechanical support and a series resistance, so substrate quality and cost, not epi, set the economics.`},
policy:{
who:`Wolfspeed ~34% of 2024 SiC substrate revenue (TrendForce), then TankeBlue ~17%, SICC ~17% and Coherent ~14%; the two Chinese leaders together hold about a third, with SiCrystal, onsemi/GT Advanced, STMicro, Sanan and Summit Crystal behind.`,
choke:`PVT crystal quality at 200 mm, high-purity SiC powder and isostatic graphite crucibles ([[high-purity-graphite]]), and epi capacity.`,
china:`China has the largest SiC substrate capacity build-out and sells 150/200 mm at falling prices; BYD, NIO and others adopt domestic SiC. Western device makers face a choice between price and supply-chain security.`,
controls:`US EAR (ECCN 3C005/ 3C006) controls high-resistivity SiC and GaN substrates/epi; China's Oct 2025 Announcement 55 on synthetic diamond and superhard materials was suspended to Nov 10, 2026 and extended to Jan 10, 2027; Dec 2024 Announcement 46 also covered superhard materials to the US (suspended to Nov 27, 2026, reportedly extended to Jan 27, 2027).`}
});

N({id:'gan-substrates', parent:'wafer', ord:3, title:'GaN substrates and GaN-on-Si/SiC', short:'Most GaN devices are grown as thin films on silicon or SiC wafers; true bulk GaN is rare and expensive.', tags:'GaN gallium nitride GaN-on-Si GaN-on-SiC HEMT MOCVD buffer bulk GaN HVPE ammonothermal power 800 V data center Innoscience Navitas Infineon',
levels:{
simple:`Gallium nitride is a crystal that makes superb fast power switches and radio amplifiers, so power supplies shrink and waste less heat. Data-center power supplies and phone chargers use it increasingly.

Growing large GaN crystals is extremely hard, so almost all GaN chips are made by growing a thin film of GaN, a few microns thick, on top of a cheaper wafer of silicon or silicon carbide.

The film and the wafer underneath are mismatched, like trying to lay a tiled floor on a slightly different tiling, so engineers insert special layers to absorb the strain and avoid cracks.`,
grad:`### Platforms
- **GaN-on-Si (150/200/300 mm):** MOCVD epitaxy at ~1,000–1,100 °C of AlN nucleation + AlGaN step/ superlattice buffers + C- or Fe-doped GaN + AlGaN barrier (2DEG, ~10¹³ cm⁻², mobility ~2,000 cm²/V·s). The CTE mismatch (GaN 5.6 vs Si 2.6 ppm/K) causes tensile strain on cooling, wafer bow, and cracks; thickness is limited to ~5–8 µm at 200 mm, which limits breakdown to ~650–900 V.
- **GaN-on-SiC:** better thermal conduction (SiC ~370 W/m·K vs Si ~150) and lattice match for RF power amplifiers (5G macro-cell base stations, radar), at much higher substrate cost.
- **Bulk/free-standing GaN (2–6 inch):** by HVPE or ammonothermal growth, with dislocation densities of 10³–10⁶ cm⁻² (vs 10⁸–10⁹ cm⁻² on foreign substrates); for lasers, LEDs, and emerging **vertical power devices**. Suppliers include Mitsubishi Chemical, Sumitomo Electric, and SixPoint, with emerging Chinese suppliers (est.).

### Device drivers
- **Power:** 650 V e-mode HEMTs (p-GaN gate) for chargers, servers, AI racks (800 VDC architectures announced with GaN suppliers including Navitas, Infineon, Innoscience; see [[power]]).
- **Foundry shifts:** TSMC announced exit from GaN foundry business (by 2027) as Chinese capacity and Infineon's 300 mm GaN-on-Si line (pilot 2024) change economics (as reported 2025).
- **RF:** GaN-on-SiC from Wolfspeed, Qorvo, Sumitomo, plus Chinese entrants.

### Challenges
- Dynamic R_on (current collapse) from buffer traps (carbon doping).
- Bow/crack control at 200–300 mm; epi throughput (AIXTRON, Veeco MOCVD; Chinese AMEC/ NAURA).
- Low-cost substrates for vertical devices.

### Gallium link
GaN, GaAs and LEDs consume most of the primary gallium supply, so Chinese controls on gallium (see [[gallium]]) bear directly on this supply chain.`,
deep:`### Strain and buffer physics
During cooling from growth, a GaN film on a silicon substrate develops a tensile thermal-mismatch stress, in the biaxial approximation $\\sigma_{th}\\approx M_f\\,\\Delta\\alpha\\,\\Delta T$ with biaxial modulus $M_f\\sim 4\\times10^{11}$ Pa. For $\\Delta\\alpha\\approx3\\times10^{-6}\\,\\mathrm{K^{-1}}$ and $\\Delta T\\approx1{,}000$ K this is ~1 GPa, far above the cracking threshold for micron-thick films. The AlN/AlGaN buffer is deliberately grown so that the GaN above it is compressively strained at growth temperature (the buffer's smaller lattice constant imposes this), and the compressive growth stress cancels the tensile thermal stress on cooling:

$$ \\sigma_{total}=\\sigma_{growth}\\,(\\text{compressive})+\\sigma_{th}\\,(\\text{tensile})\\;\\approx\\;0 $$

Wafer bow is measured in situ by curvature (laser deflectometry) and the buffer is tuned in real time. Strain engineering sets maximum film thickness, which then sets vertical breakdown: $V_{BD}\\approx E_{crit}\\,t_{eff}/2$ with $E_{crit}\\approx 3$ MV/cm for GaN but limited by defect-assisted leakage; 650 V devices need ~4 µm buffer; 1.2 kV needs ~8–10 µm.

### Two-dimensional electron gas
Polarisation (spontaneous + piezoelectric) at AlGaN/GaN yields sheet density $n_s\\approx \\dfrac{\\sigma_{pol}}{q}-\\dfrac{\\epsilon}{q^2d}(q\\phi_b+E_F-\\Delta E_c)$ ~ $10^{13}$ cm⁻² without doping. Enhancement-mode operation requires a p-GaN gate or recessed gate with threshold ~1.5–2 V.

### Frontier
- **Vertical GaN on bulk GaN** (1.2–3.3 kV) from academic and company groups.
- **300 mm GaN-on-Si** (Infineon; IMEC) for cost parity with Si.
- **Monolithic GaN ICs** integrating drivers and protection.
- **Open problems:** p-type activation and reliability; substrate cost; thermal management at AI-rack power densities.

### Figure of merit and trade-offs
The same unipolar limit applies, $R_{on,sp}\\propto V_B^2/(\\varepsilon\\mu E_c^3)$, but in a HEMT the channel is a 2DEG with $\\mu\\approx2{,}000$ cm²/V·s, higher than bulk GaN (~1,000), so lateral GaN devices approach the limit with only a thin active layer. The device area is then dominated by field plates, passivation and the lateral drift length, not by material. For vertical GaN on bulk substrates the drift layer is a conventional epi layer; thickness of 10–20 µm gives 1.2–3.3 kV, but substrate cost per cm² (hundreds of times silicon) is the barrier that limits adoption outside lasers and niche power.`},
policy:{
who:`GaN epi/substrate chain: epi houses (IQE, Enkris in China, Wolfspeed, Sumitomo), foundries (TSMC exiting, X-Fab, GlobalFoundries/ Navitas partners, Innoscience in China), MOCVD tools (AIXTRON, Veeco, AMEC/ NAURA in China).`,
choke:`Gallium metal (China ~99% of primary low-purity supply, see [[gallium]]) and high-quality bulk GaN substrates (a few Japanese and US suppliers).`,
china:`China has rapid GaN-on-Si capacity (Innoscience, Sanan, others) and dominates gallium production, so its export controls bear directly on Western GaN supply.`,
controls:`US EAR ECCN 3C005/ 3C006 (some GaN substrates/ epi), plus ECCN 3A001 for GaN RF devices with high power; China's July 2023 gallium controls (GaN, GaAs, Ga₂O₃, GaP, InGaAs and gallium compounds) and Dec 2024 ban on gallium exports to the US (suspended to Nov 27, 2026, reportedly extended to Jan 27, 2027).`}
});

N({id:'specialty-gases', parent:'chem', ord:0, title:'Specialty and bulk gases', short:'A fab consumes dozens of gases, from bulk N2 and Ar to ppb-pure hydrides and fluorides, delivered through leak-tight, purified lines.', tags:'specialty gases bulk gases nitrogen argon hydrogen silane arsine phosphine NF3 WF6 neon helium purifier Linde Air Liquide Air Products',
levels:{
simple:`Chipmaking runs on gases: huge flows of plain nitrogen to keep things clean, and small flows of exotic, dangerous ones that react on the wafer. Some deposit films (silane, ammonia), some etch (fluorine compounds, chlorine, hydrogen bromide), some dope the silicon (phosphine, arsine, diborane), and some power lasers (neon, argon, fluorine).

Each must be purified to a few parts per billion, delivered through electropolished steel pipes without a single leak, and monitored constantly, because many are toxic, flammable, or corrosive.

A handful of industrial-gas companies and a set of niche chemical makers supply them.`,
grad:`### Families
| Family | Examples | Role |
|---|---|---|
| Bulk | N₂, O₂, Ar, H₂, He, CO₂ | purge, carrier, ambient, backside cooling; made on-site by air separation |
| Silicon precursors | SiH₄, Si₂H₆, DCS, TEOS (liquid), HCDS | deposition, epi |
| Dopants | PH₃, AsH₃, B₂H₆, BF₃, GeH₄ | implant sources, doped epi |
| Etch / clean | NF₃, CF₄, C₄F₈, CHF₃, SF₆, Cl₂, HBr, BCl₃, HF, F₂ | plasma etch, chamber clean ([[nf3-fluorine-chemistry]]) |
| Metal precursors | WF₆, TiCl₄, MoCl₅, TaCl₅ (solids/liquids) | CVD/ALD ([[wf6-tungsten-chemistry]]) |
| Laser gas | Ne, Ar, Kr, Xe, F₂, HCl premixes | excimer lasers ([[neon-supply]]) |
| Rare/noble | He, Ne, Kr, Xe | cooling, lasers, leak test ([[helium-supply]]) |

### Purity and delivery
- Bulk gases at 9N; specialty at 5N–7N with specified ppb of H₂O, O₂, CO₂, hydrocarbons and metals.
- **Point-of-use purifiers** (getter, adsorbent) cut H₂O/O₂ to sub-ppb; gas panels use electropolished 316L, orbital welds, metal-seal fittings, and mass-flow controllers.
- **Safety:** toxic gases (AsH₃, PH₃) stored in sub-atmospheric cylinders (SDS) or gas cabinets with scrubbers; pyrophoric silane under leak detection.
- **Abatement:** burn/ wet scrub, plasma abatement for PFCs and NF₃ (destruction efficiency >95%).

### Supply base
Linde, Air Liquide, Air Products, Messer and Nippon Sanso for bulk and many specialty gases; Merck/ Versum (now part of Merck KGaA's Electronics), SK Specialty, Hyosung, Kanto Denka, Resonac (Showa Denko), Foosung, Daikin, Central Glass, and Chinese suppliers (Peric, Huate, Jinhong) for fluorinated and hydride gases.

### Fragility
Some gases come from by-product streams (Ne, Kr, Xe from air separation; He from natural gas; SiH₄ from poly plants), so supply responds to unrelated industries. Others depend on one or two precursors (HF → F₂ → NF₃; W → WF₆).`,
deep:`### Purity scaling and transport
The leak rate $Q_L$ of a fitting compared with the permissible contamination: for a gas stream of flow $F$ (sccm) and permitted impurity fraction $x$ (e.g. 1 ppb = 10⁻⁹):

$$ Q_{L,max}\\;=\\;x\\,F $$

For $F=1{,}000$ sccm and $x=10^{-9}$, $Q_{L,max}=10^{-6}$ sccm ≈ $2\\times10^{-8}$ atm·cc/s (1 sccm ≈ 0.0167 atm·cc/s), which is why helium leak tests at 10⁻⁹–10⁻¹⁰ atm·cc/s are standard for gas lines, and why moisture permeation through polymer seals matters.

### Purification chemistry
Getter purifiers (Zr–V–Fe alloys, hot) irreversibly absorb O₂, H₂O, CO, CO₂, N₂; Ni catalysts bind O₂ and H₂O; molecular sieves adsorb H₂O. Cryogenic distillation purifies Kr/Xe. For reactive gases (NF₃, HCl, WF₆), purifiers are chemistry specific (e.g. Ni-based for moisture in HCl).

### Chemical origins
- **SiH₄ and Si₂H₆:** TCS redistribution or the Mg₂Si/HCl route; also by-products of FBR poly ([[fbr-polysilicon]]).
- **Hydrides AsH₃/PH₃:** from arsenic or phosphorus compounds (e.g. metal phosphides or arsenides hydrolysed with acid), purified by distillation and adsorption. Isotopic enrichment is used in some cases, e.g. ¹¹B-enriched BF₃/B₂H₆ to avoid ¹⁰B, which captures neutrons and causes soft errors.
- **Fluorinated gases:** electrochemical fluorination or direct fluorination with F₂ (from HF electrolysis), followed by distillation.

### Frontier (2024–2026)
- **Low-GWP etch gases** (replacing C₄F₈, CF₄, SF₆ where possible), with abatement targets in the semiconductor industry's emissions commitments.
- **Onsite F₂ generation**, replacing NF₃ in chamber cleaning.
- **Switch from WF₆ toward WCl₅ and Mo precursors** in metal fill, avoiding fluorine attack on neighbouring films.
- **Noble-gas supply stress** (Ne, Kr, Xe, He) when a few producers or countries are disrupted.
- **Open problems:** PFAS regulatory classification of fluorinated gases and their by-products; sub-ppt impurity metrology in gas phase.

### Safety limits
The IDLH (immediately dangerous to life or health) levels set the engineering design: arsine ~3 ppm, phosphine ~50 ppm, fluorine ~25 ppm, silane is pyrophoric at concentrations above a few percent in air. Gas cabinets operate at negative pressure with excess-flow shutoffs, and detection (electrochemical, FTIR) must trip within seconds at ppm levels. Fabs treat exhaust through burn-wet or adsorbent scrubbers before release. Sub-atmospheric delivery cylinders (SDS) and low-pressure adsorbent-based packaging reduce the stored hazard.`},
policy:{
who:`Bulk and many specialty gases: Linde, Air Liquide, Air Products (the three majors), plus Messer, Nippon Sanso. Niche suppliers for fluorinated and hydride gases from Korea, Japan and China (SK Specialty, Hyosung, Kanto Denka, Resonac, Foosung, Peric; est.).`,
choke:`By-product gases (neon, krypton, xenon, helium) and fluorine chain gases (NF₃, WF₆) have few sources and long qualification times.`,
china:`China has localised many common specialty gases (NF₃, WF₆, hydrides) but still relies on imports for the highest-purity grades; it dominates fluorspar and is a large producer of neon and xenon capacity since 2022 (est.).`,
controls:`China's tungsten controls (Feb 2025) and Ga/Ge/graphite lists touch gas precursors indirectly; no gas-specific controls on NF₃. US EAR ECCN 3C004 covers high-purity P/As/Sb hydrides.`}
});

N({id:'neon-supply', parent:'specialty-gases', ord:0, title:'Neon and excimer-laser gas', short:'Neon is the buffer gas of 193 nm lasers; it comes from air-separation plants, and Ukraine supplied about half before 2022.', tags:'neon Ukraine excimer laser ArF KrF Cymer Gigaphoton air separation Ne buffer gas rare gas supply',
levels:{
simple:`The deep-ultraviolet lasers in lithography scanners run on a gas mixture that is about 95% or more neon. The neon doesn't glow; it just helps the electric discharge put its energy into the laser molecules efficiently.

Neon is rare in air (about 18 parts per million), and it is collected as a by-product of the huge plants that split air into oxygen and nitrogen for steelmaking. Before 2022, about half of the chip-grade neon came from Ukraine, where the gas was refined from Russian and Ukrainian steel-plant air separators.

When the war began, buyers rushed to diversify, and prices spiked and then fell back.`,
grad:`### Role
ArF (193 nm) and KrF (248 nm) excimer lasers (Cymer/ASML, Gigaphoton) use gas mixtures such as:
- **ArF:** ~3.5% Ar, ~0.1% F₂, balance Ne (often with a little Xe for stability).
- **KrF:** ~1% Kr, ~0.1% F₂, balance Ne.
The buffer gas is ~95–97% of the fill and Ne is chosen for its high ionisation potential and low three-body quenching, giving efficient, stable discharges at kilohertz repetition rates. Gas is refreshed continuously (injections) and the laser is run with gas replacement over its life; some fabs recycle.

### Sourcing
- **Origin:** a cryogenic air-separation unit (ASU) concentrates neon (18.2 ppm in air) in the non-condensable stream; a neon-helium crude is purified (adsorption, cryogenic) to 4N–5N+.
- **Pre-2022 concentration:** Ukraine's Cryoin and Ingas refined reportedly ~45–54% of the world's semiconductor-grade neon (company statements). After the 2022 invasion, Western laser makers and chip fabs diversified to China, Europe, US and Korea and built buffer stocks; Chinese neon purification capacity rose sharply.
- **Prices:** spot prices rose several-fold in 2022, then fell back as capacity and stocks built (est.).
- **Recycling:** neon recapture and gas-saving laser modes are in use (vendor claims; est.).

### Why not EUV?
EUV scanners do not use neon; their laser is a CO₂ drive laser and the source uses tin droplets with hydrogen buffer gas ([[euvsource]]). But DUV, still used for most layers in most fabs, drives neon demand ([[excimer]]).

### Other noble gases
Krypton and xenon (also ASU by-products) are used in KrF lasers, plasma processes, and ion thrusters; Xe supply is highly constrained (air has ~0.087 ppm).`,
deep:`### Why neon: excimer kinetics
ArF* is formed mainly through the **ion channel**: electron impact ionises Ar, then three-body recombination with F⁻ generates the excimer:

$$ \\mathrm{Ar^+ + F^- + M \\rightarrow ArF^* + M}, \\qquad \\mathrm{ArF^* \\rightarrow Ar + F + h\\nu\\ (193.3\\ nm)} $$

The third body $M$ (Ne) carries away excess energy; formation rate scales as $k_3[M]\\,n_{Ar^+}n_{F^-}$, so a high Ne density at ~3–4 atm accelerates recombination relative to loss channels. Ne's high ionisation energy (21.6 eV versus 15.8 eV for Ar) keeps the buffer from being ionised itself, so discharge energy goes into Ar/F₂. Heavier buffers than Ne quench more strongly and lighter ones recombine less efficiently, so Ne has become the standard compromise for 193 nm and 248 nm.

### Thermal and discharge limits
Discharge stability requires uniform pre-ionisation and fast gas flow through the electrodes (fan speed tens of m/s) so the gas is replaced between pulses (4–6 kHz): so the flow must replace the discharge volume between pulses: $v_{flow}\\gtrsim w\\,f_{rep}\\times(\\text{clearing ratio}\\approx3)$ for discharge width $w$, i.e. tens of m/s at 4–6 kHz.

### Frontier and risks
- **Neon recycling and substitutions:** closed-loop gas management to cut neon use by >50% in some systems; alternatives (He–Ne mixes) limited.
- **Supply-risk diversification** by ASML/Cymer, Gigaphoton and fabs (multiple qualified sources).
- **Open question:** how demand moves as DUV layers migrate to EUV (neon demand per wafer falls) versus total DUV wafer growth for mature nodes.

### Gas ageing and refresh
In operation the laser gas degrades: fluorine is consumed by reactions with electrodes and windows, and impurities (CF₄, SiF₄, HF) accumulate, reducing efficiency and increasing energy variation. Periodic gas refills (partial or complete) and cryogenic or getter-based purifiers restore performance; the amount of neon used per wafer is therefore roughly proportional to total laser pulse count. Recycling closes the loop by capturing and repurifying spent gas, which can cut fresh-neon needs substantially when deployed on the fab scale. For supply planning, buyers track neon as a vector of grade (laser grade, 99.999+% with controlled He/N₂/O₂), not a single commodity.`},
policy:{
who:`Neon is produced by the ASU operators (Linde, Air Liquide, Air Products, Messer, Nippon Sanso, and Chinese ASU owners) and purified by specialists. Before 2022 Ukraine's Cryoin and Ingas were ~45–54% of semiconductor-grade supply (reported est.).`,
choke:`Neon yield depends on the number of large ASUs (steel mills) with neon columns; capacity can only be added where large air-separation capacity exists, making scale-up slow (6–18 months).`,
china:`China raised neon purification capacity after 2022 and is now both a large supplier and a potential lever; the gas has not been placed on Chinese control lists.`,
controls:`No export controls specific to neon; supply disruption was a war effect. Cymer/ ASML laser systems are controlled as DUV tools under EAR/ Dutch/ Japanese rules.`}
});

N({id:'nf3-fluorine-chemistry', parent:'specialty-gases', ord:1, title:'NF3 and fluorine chemistry', short:'Nitrogen trifluoride is cracked in a remote plasma to clean CVD chambers; it is also a powerful greenhouse gas that fabs must abate.', tags:'NF3 nitrogen trifluoride fluorine F2 chamber clean remote plasma GWP abatement SiF4 fluorine electrolysis',
levels:{
simple:`When a machine deposits silicon dioxide or silicon nitride on wafers, it also coats its own walls. Those coatings must be cleaned away between wafers, or flakes will fall on the chips.

The cleaning agent is fluorine. Pure fluorine is too dangerous to ship in large amounts, so fabs use nitrogen trifluoride (NF₃), a stable gas that is broken apart by a plasma into fluorine atoms right at the tool. The fluorine atoms react with the coating to make silicon tetrafluoride, a gas that is pumped away.

NF₃ is a very strong greenhouse gas, so any that escapes unreacted is burned or scrubbed before release.`,
grad:`### Chemistry
In a remote plasma source (RPS) or in-situ plasma: $\\mathrm{NF_3 + e^- \\rightarrow NF_2 + F + e^-}$ and further fragments; fluorine atoms etch:

$$ \\mathrm{SiO_2 + 4F \\rightarrow SiF_4\\uparrow + O_2\\ (\\text{or } 2\\,O)},\\qquad \\mathrm{Si_3N_4 + 12F \\rightarrow 3\\,SiF_4 + 2\\,N_2} $$

Utilisation (conversion of NF₃ in the chamber) is typically 90–99% with a remote plasma; poor in older in-situ RF clean (~20–40%).

### Production
NF₃ is made by electrochemical fluorination of ammonium bifluoride (NH₄HF₂) in molten salt, or by direct reaction of F₂ with NH₃/NH₄F; F₂ itself comes from electrolysis of KF·2HF melt at ~90–100 °C. Raw materials: fluorspar (CaF₂) → HF → F₂, so the chain begins with a mineral that is Chinese-dominated.

### Climate
NF₃ has a 100-year global warming potential ≈ 17,000 (AR4: 17,200) and an atmospheric lifetime of ~500+ years. Fabs use point-of-use abatement (thermal/ plasma, DRE >95–99%) and reduced-flow clean recipes, and several companies are adopting **on-site F₂ generation** (Linde, Air Products) as a zero-GWP clean (F₂ reacts completely, but demands more safety engineering).

### Other uses
Etch chemistry for Si, SiN, W, and 3D-NAND channel holes (with H-containing gases); clean of epitaxy, LPCVD, ALD tools; remote NF₃ plasma strip.

### Market (est.)
NF₃ demand ~ tens of kt/yr, driven by memory (3D NAND, DRAM) and displays. Producers: SK Specialty, Hyosung, Kanto Denka (Japan), Foosung, Air Products, and China's PERIC (CSSC) and others.### Process integration
Chamber-clean recipes are tuned for time, gas cost and chamber-wall condition: a typical clean after several wafers of oxide or nitride deposition uses a remote plasma with NF₃/Ar at 1–10 Torr, with endpoint detection by optical emission of SiF or by pressure/ residual-gas signals. Over-cleaning attacks anodised aluminium and ceramic parts, forming AlF₃ that can flake; under-cleaning leaves particles. NF₃ flows are therefore tightly matched to film thickness, and fabs track NF₃ usage per wafer as both a cost and an emissions metric.`,
deep:`### Etch kinetics of F atoms
Spontaneous etching of Si by F atoms is exothermic and fast: $R_{Si}= 2.9\\times10^{-12}\\,T^{1/2}\\,n_F\\,e^{-0.108\\,\\mathrm{eV}/kT}$ (Flamm), where $n_F$ is the F-atom density in cm⁻³ and R in Å/min; SiO₂ requires ion bombardment or higher activation energy (~0.16 eV vs 0.108 eV) for etching by F atoms, so SiO₂ cleaning by remote plasma needs a hot chamber (~ 200–300 °C) and flows high enough to give high atom fluxes:

$$ R_{SiO_2}\\approx k\\,n_F\\,e^{-E_a/kT} $$

Selectivity of F-atom etching of Si over SiO₂ is roughly 100–1000:1 at room temperature, which makes NF₃ plasma poor for stopping on oxide and good for cleaning Si-based films.

### Why remote plasma works
Fluorine atoms have a recombination probability $\\gamma$ at walls (~10⁻³ on Al₂O₃/ AlF₃, higher on metal), so a path through anodised or sapphire tubes preserves F to the chamber; a conversion of ~99% NF₃ → F + N₂ is possible at ~kW power. Wall conditioning (AlF₃ layers) is a reliability issue.

### Frontier
- **Fluorine-free or lower-GWP cleans:** e.g., F₂, ClF₃ (aggressive, hazardous), COF₂, and CF₃-based gases abated; plus plasma-less thermal cleans with ClF₃ for epi tools.
- **Emissions reduction:** industry (WSC) and company commitments to cut PFC/ NF₃ emissions per wafer, via abatement, recipe optimisation and F₂ clean.
- **Open problems:** PFAS regulatory treatment; abatement of N–F by-products (NO_x, HF) at high flows; kinetics modelling of chamber memory effects.

### Emission arithmetic
With a 100-year GWP of ~17,200, one kilogram of NF₃ released equals ~17 tonnes of CO₂-equivalent. A fab consuming 50 tonnes of NF₃ per year with 95% utilisation in the chamber and 95% point-of-use abatement of the remaining flow emits $50\\times0.05\\times0.05=0.125$ t NF₃/yr, i.e. ~2,100 t CO₂e, against ~43,000 t CO₂e with chamber utilisation alone and ~860,000 t CO₂e if all of it were emitted. The destruction efficiency is

$$ \\mathrm{DRE}=1-\\frac{\\dot m_{out}}{\\dot m_{in}} $$

and measured values vary with tool type, flow and plasma stability, so continuous FTIR monitoring at scrubber outlets is used for reporting. That arithmetic is why the climate case for on-site F₂ or higher utilisation is strong even though NF₃ is a small mass flow.`},
policy:{
who:`NF₃: SK Specialty, Hyosung, Kanto Denka, Foosung, Air Products, PERIC (China) and others (est.). F₂ on-site: Linde and Air Products.`,
choke:`Fluorspar → HF → F₂/NF₃. Fluorspar mining is concentrated in China, Mexico, Mongolia and South Africa; HF supply is regional.`,
china:`China is the largest fluorspar and HF producer and has built NF₃ capacity (PERIC) for domestic fabs.`,
controls:`No specific controls; potential future EU/US PFAS rules and F-gas regulation could affect fluorinated gases. NF₃ falls under national greenhouse-gas reporting.`}
});

N({id:'wf6-tungsten-chemistry', parent:'specialty-gases', ord:2, title:'WF6 and tungsten fill chemistry', short:'Tungsten hexafluoride is reduced by hydrogen to fill contacts and 3D-NAND word lines; its fluorine byproducts drive the move to chloride precursors.', tags:'WF6 tungsten hexafluoride CVD ALD tungsten fill contact plug word line nucleation B2H6 SiH4 fluorine-free WCl5 molybdenum ruthenium',
levels:{
simple:`Transistors are wired up through tiny holes filled with metal. For decades the filler has been tungsten, laid down from a gas called tungsten hexafluoride (WF₆). Hydrogen strips off the fluorine, leaving a solid layer of tungsten that grows inward and plugs the hole without leaving voids.

In 3D NAND memory, the same trick must fill sideways slots between a hundred layers.

The catch is the fluorine left behind: it can attack surrounding films, so toolmakers are switching to other tungsten gases that use chlorine, and to different metals like molybdenum and ruthenium.`,
grad:`### Chemistry
- **Bulk fill (CVD):** $\\mathrm{WF_6 + 3H_2 \\rightarrow W + 6HF}$ at ~300–450 °C, 10–100 Torr.
- **Nucleation layer (ALD-like):** alternating pulses of WF₆ and $\\mathrm{SiH_4}$ or $\\mathrm{B_2H_6}$ ($\\mathrm{2WF_6 + 3SiH_4 \\rightarrow 2W + 3SiF_4 + 6H_2}$), forming a thin continuous W seed (2–5 nm) on the TiN adhesion layer.
- **Resistivity:** bulk W 5.3 µΩ·cm; thin films (5–20 nm) 10–30+ µΩ·cm due to grain-boundary and surface scattering, which makes W a bottleneck for scaled lines.

### Where it is used
- Contact plugs (MOL: see [[mol]]) and local interconnects.
- DRAM bit lines and buried word lines.
- 3D-NAND word lines (sideways fill of 100–300+ layer stacks) and select gates.
- Via fill at lower metal levels.

### Problems with fluorine
- **F diffusion** into SiO₂/ high-k and underlying layers degrades reliability (fluorine in gate oxide shifts V_t), requiring thick TiN barriers that eat into the volume.
- **Volcano defects** (HF attack on exposed Si/ TiN via pinholes), W "worm holes".
- **Cost and hazard:** HF by-product.

### Alternatives
- **Fluorine-free tungsten:** WCl₅/WCl₆/WOCl₄ ALD (Lam, Applied, others in qualification; lower resistivity thin films, barrier-free options).
- **Molybdenum:** MoCl₅, MoO₂Cl₂ ALD processes with lower resistivity at thin dimensions (Lam, Entegris precursors).
- **Ruthenium** for sub-15 nm lines; Co (older).

### Supply chain
Tungsten ore → APT (ammonium paratungstate) → W powder/ metal → WF₆ (metal + F₂ at ~350 °C), purified by distillation to 5N–6N. Producers: Kanto Denka, Foosung, SK Materials, Linde (est.). WF₆ quantities are small; the exposure is to tungsten and fluorspar mine supply, concentrated in China ([[tungsten-supply]]).`,
deep:`### Growth kinetics
Surface reaction on W: hydrogen reduction is limited at low T by H₂ dissociative adsorption and at high T by WF₆ mass transfer. The CVD rate follows

$$ R\\;\\approx\\;k_0\\,e^{-E_a/kT}\\,P_{H_2}^{1/2}\\,P_{WF_6}^{0\\text{–}1} $$

with $E_a\\approx 0.7$–0.9 eV and a half-order in H₂ (dissociative adsorption). The product HF inhibits growth at high concentrations, so reactors operate with high flows. In deep high-aspect-ratio structures (AR > 50), conformal fill requires operating in the reaction-limited regime with $\\text{Thiele modulus}$ $\\phi=L\\sqrt{k_s/D_K}\\ll1$, where the Knudsen diffusivity $D_K=\\tfrac{d}{3}\\sqrt{8kT/\\pi m}$ of WF₆ (heavy, m=298 amu) is low; this is why ALD-like cycling is used for word-line fill.

### Resistivity scaling
$\\rho(d)=\\rho_0\\,[1+\\tfrac34(1-p)\\lambda/d + \\ldots]$ (Fuchs–Sondheimer) plus grain-boundary scattering (Mayadas–Shatzkes) with $\\rho\\approx\\rho_0[1+1.5\\,\\alpha]$, $\\alpha=\\dfrac{\\lambda}{D}\\dfrac{R}{1-R}$. Cu's long mean free path (~39 nm) makes it degrade quickly in narrow lines, whereas Mo, Ru and Co have short mean free paths and ρλ products comparable to or below Cu's (values vary by method; est.), so their resistivity degrades less below ~10–15 nm widths. Fluorine-free W may allow thinner or no TiN barrier, which also recovers cross-section.

### Frontier (2024–2026)
- **Fluorine-free W and Mo for 3D NAND word lines** to reduce stress and fluorine damage (Lam introduced a Mo ALD tool in 2025, as announced).
- **Selective W and Ru deposition** for self-aligned vias.
- **Open problems:** extreme-aspect-ratio lateral fill without seams; high-volume cost of MoCl₅ and WCl₅ solids delivery; precursor purity (oxygen and metals).

### Film stress and fluorine incorporation
CVD tungsten films carry large tensile stress (~0.5–1.5 GPa), which in thick fills bows wafers and may crack adjacent layers; the nucleation layer, deposition temperature and post-treatments tune stress. Fluorine incorporation in the film and at the TiN interface (10¹⁸–10²⁰ cm⁻³, est.) can diffuse during anneals into gate oxide in memory peripheries and cause threshold shifts or blistering (peeling) when HF forms at weakly adhered interfaces. This is why a barrier-free fluorine-free fill is a high-value goal for 3D NAND stacks that must withstand hundreds of word-line layers' accumulated stress.`},
policy:{
who:`WF₆: Kanto Denka, Foosung, SK Materials, Linde and a few others (est.); tool/process owners: Lam Research, Applied Materials, Tokyo Electron.`,
choke:`Feedstock tungsten (China ~80% of mine supply) and fluorine chain; Mo precursors depend on molybdenum supply (China ~40–45% of mine output, est.).`,
china:`China controls the tungsten and molybdenum feedstock chain. Its Feb 2025 Announcement No. 10 added controls on tungsten, tellurium, bismuth, molybdenum and indium items; whether WF₆ itself is within scope was not verified here.`,
controls:`China MOFCOM Announcement 10 of 2025 (effective Feb 4, 2025); US/ EU critical-minerals lists include tungsten. Precursor/ process know-how is not export-controlled.`}
});

N({id:'helium-supply', parent:'specialty-gases', ord:3, title:'Helium supply and use in fabs', short:'Helium cools wafers from behind during plasma processing and tests every vacuum line; it is a by-product of natural gas from few countries.', tags:'helium backside cooling leak detection Qatar Ras Laffan US Federal Helium Reserve Amur Russia helium shortage',
levels:{
simple:`Helium is the second-lightest element and almost nothing sticks to it. In a fab it has two main jobs. First, when a wafer is held in a plasma chamber and blasted with heat, a thin layer of helium behind it carries heat away to the cooled holder, because helium conducts heat much better than any other inert gas. Second, it is used to find leaks: a tiny helium leak is detectable even when the hole is smaller than a molecule of air.

Helium comes from underground natural-gas fields, where it has built up from radioactive decay over millions of years. Only a few countries produce it in volume.`,
grad:`### Uses in semiconductor fabs
- **Backside wafer cooling:** 5–20 Torr He between wafer and electrostatic chuck in etch and CVD; thermal conductivity of He (0.15 W/m·K at 300 K) is ~8× that of Ar.
- **Carrier and diluent** for reactive gases, plasma sources, and as an inert purge; in fibre manufacturing (not in-fab).
- **Leak detection** of vacuum systems and gas lines (mass-spec leak detectors).
- **Wafer cooling in implant and PVD** and heat-transfer in cryogenic vacuum pumps (cryopumps use He compressors).
- Other: MRI magnets (largest end use), welding, lifting, research.

### Supply
- **Sources:** natural-gas fields with He concentration >0.3% processed by cryogenic separation. Main countries: **United States** (Texas/ Kansas/ Wyoming; the US Federal Helium Reserve was sold to Messer in 2024), **Qatar** (Ras Laffan, roughly a third of world supply), **Algeria**, **Russia** (Amur gas processing, ramping with export constraints), and **Tanzania, Canada** exploration.
- **Shortages:** 2012–2014, 2018–2019, 2022–2023 (labelled "Shortage 1.0–4.0") due to plant outages and the Russian Amur delays; allocation hits smaller consumers first.
- **Semiconductor share:** minority of global demand, but the industry pays for 99.9999% grade.

### Mitigation in fabs
Recovery/recycling systems (pressure-swing adsorption, membranes, cryogenic) for backside cooling He; leak tests with hydrogen/ N₂ tracer mixtures; use of H₂ or Ar where thermal needs allow. Long-term contracts and onsite storage.

### Policy and exposure
A shock in Qatar (conflict, LNG disruption) or a US plant outage can move helium prices sharply.### Contracts and logistics
Helium is shipped as liquid in vacuum-insulated ISO containers (boil-off of ~0.5–1% per day limits transit times) or as compressed gas in tube trailers; the world helium logistics system depends on a limited fleet of containers, so supply shocks also come from shipping and container shortages, not only production outages. Large fabs sign long-term take-or-pay contracts, hold on-site liquid storage, and install recovery for backside-cooling helium, while distributors allocate scarce volume to contract customers first.`,
deep:`### Why He conducts heat
Kinetic theory gives $\\kappa\\propto \\dfrac{1}{\\sigma}\\sqrt{\\dfrac{k_BT}{m}}$ for a monatomic gas ($\\sigma$ the collision cross-section). The mass factor $\\sqrt{40/4}\\approx3.2$ and the ~2.4× smaller cross-section of He together give ~8×, matching the measured 0.15 vs 0.018 W/m·K for He and Ar. At low pressure (a few Torr, gap of ~10 µm between wafer and chuck), the **free molecular regime** dominates: heat transfer coefficient

$$ h\\;\\propto\\;\\alpha\\,\\frac{\\gamma+1}{\\gamma-1}\\,\\frac{P}{\\sqrt{m\\,T}}\\quad (\\text{free-molecular; } \\alpha=\\text{accommodation coefficient}) $$

so $h$ rises linearly with pressure; for He (low $\\alpha$ on silicon, ~0.3–0.4) typical values are hundreds to ~1,000 W/m²·K at ~10 Torr (est.). Heat flux from plasma of 1–3 W/cm² then gives ΔT of ~10–30 K across the gap, which is why He pressure is a knob in wafer-temperature control. Because $h\\propto P$ in the free-molecular regime and $\\kappa$ is flat above it, there is a pressure above which cooling saturates.

### Helium reserves and rate
Helium is formed by alpha decay of U/Th in the crust; its concentration in natural gas is ≤ a few % and the global production (~160–170 million m³/yr) is a by-product of gas processing. Because He escapes to space once vented, supply is effectively non-renewable on human timescales.

### Frontier
- **Helium recovery on large etch tools**, closed-loop He with >90% recovery.
- **Hydrogen-based backside cooling** (limited by safety).
- **Open problems:** quantifying long-term He-supply volatility vs fab expansions (AI-era capex); alternative cooling for ESC at higher power densities.

### Leak detection sensitivity
A helium mass-spectrometer leak detector resolves leak rates down to ~10⁻¹²–10⁻¹¹ mbar·L/s, equivalent to only ~10⁷ helium atoms per second crossing the wall. The probe works because helium has low background in air (5.2 ppm), a small mass (4 amu, easily separated by a magnetic sector), and a high diffusivity through tiny leaks. Helium usage for leak testing of gas panels and chambers during installation and maintenance is therefore bounded but essential, and large fabs maintain bulk liquid helium storage to ride out supplier interruptions of days to weeks.`},
policy:{
who:`Producers: US operators (ExxonMobil, Air Products, Linde, Messer), Qatar (Qatargas/ RasGas with Air Liquide/Linde), Algeria (Sonatrach), Russia (Gazprom Amur). Bulk distributors: Linde, Air Liquide, Air Products, Messer.`,
choke:`Because it is a gas-processing by-product with few producing regions, helium can be disrupted by LNG plant outages, sanctions, or shipping bottlenecks (Hormuz exposure for Qatar).`,
china:`China is a large helium importer (Qatar, US) with small domestic production and growing recovery from LNG; it has no controls on helium exports.`,
controls:`None specific; US/ EU critical-materials lists and strategic reserve policy affect availability. US Federal Helium Reserve privatised (2024).`}
});

N({id:'wet-chemicals-ultrapure', parent:'chem', ord:1, title:'Ultra-pure wet chemicals', short:'HF, sulfuric acid, hydrogen peroxide, ammonia and solvents purified to parts-per-trillion metals clean every wafer many dozens of times.', tags:'HF H2SO4 H2O2 ammonia hydrochloric TMAH IPA SC1 SC2 SPM piranha SEMI grade ppt metals Stella Chemifa Morita Kanto Japan Korea 2019',
levels:{
simple:`A wafer is cleaned dozens of times during manufacturing, and each wash uses chemicals purer than lab-grade reagents by a factor of a million: hydrofluoric acid to strip oxide, sulfuric acid mixed with hydrogen peroxide to burn off organics, ammonia and peroxide to lift particles, and solvents to dry.

A single stray metal ion in one of these baths can stick to the silicon and ruin a transistor. So the chemicals are made by distillation and filtering to a few parts per trillion of each metal, shipped in special containers, and used once.

Hydrofluoric acid is made almost entirely from a mineral called fluorspar, and its highest purity grades come mostly from Japan.`,
grad:`### Main chemicals (typical electronic grade)
| Chemical | Strength | Use |
|---|---|---|
| HF | 49% (diluted 100:1 to 1000:1) | oxide strip, HF-last |
| H₂SO₄ | 96–98% | SPM (piranha) with H₂O₂ at 120–150 °C |
| H₂O₂ | 30–31% | SC1/SC2/SPM oxidiser |
| NH₄OH | 28–30% | SC1 (particles) |
| HCl | 36–37% | SC2 (metal removal) |
| HNO₃ | 69–70% | etch, metals |
| H₃PO₄ | 85% (hot, 150–160 °C) | selective SiN strip |
| IPA | >99.9% | drying |
| TMAH | 2.38% | resist developer |
| Buffered oxide etch | NH₄F/HF | oxide etch |

### Standard clean sequences
- **SPM:** $\\mathrm{H_2SO_4+H_2O_2\\rightleftharpoons H_2SO_5+H_2O}$; Caro's acid oxidises organics.
- **SC1 (APM):** NH₄OH:H₂O₂:H₂O at ~65–80 °C removes particles by slight oxidation/etch and zeta-potential repulsion.
- **SC2 (HPM):** HCl:H₂O₂:H₂O dissolves metal contamination as chloro-complexes.
- **dHF:** 100:1 HF etches thermal oxide ~2 nm/min.
Leading-edge fabs have shifted to **single-wafer spin cleaning** with diluted and ozonated chemistries to cut consumption and cross-contamination.

### Purity grades
SEMI standards (C-series) define grades by metal content: Grade 1 (ppb-level) to Grade 5 (ppt-level, e.g. <10 ppt per metal for the most demanding bulk chemicals), and particle limits at 0.05–0.5 µm. Purification: sub-boiling distillation, ion-exchange, membrane filtration (10–20 nm), and packaging in high-purity PFA/ PE with clean fill.

### Suppliers
- **HF:** Stella Chemifa and Morita (Japan), Soulbrain, Foosung and ENF (Korea), Chinese producers (e.g., Jiangyin Jianghua, Do-Fluoride).
- **Others:** BASF, Merck KGaA, Mitsubishi Chemical, Kanto Chemical, Technic, Avantor, Linde/ Air Liquide Electronics, Entegris (filters, containers).

### 2019 Japan–Korea episode
In July 2019, Japan tightened export licensing of fluorinated polyimide, EUV photoresist and high-purity HF to South Korea; Korean makers (Samsung, SK hynix) found alternative HF sources (Soulbrain/Foosung scale-up, imports from China/Taiwan) within months, and controls were eased in 2023. A case study in fast substitution for a chemical, versus slow for a photoresist.`,
deep:`### Why trace metals matter
Surface metal on silicon after a clean is governed by electrochemical potential: metals more noble than hydrogen (Cu, Au, Ag) plate out spontaneously from HF solutions by reducing onto the Si surface (galvanic exchange), $\\mathrm{Cu^{2+}+2e^-\\rightarrow Cu}$ with Si oxidising to SiO₂/ SiF₆²⁻. Surface coverage rises roughly in proportion to bath concentration, $\\Gamma\\propto c$, with a large proportionality constant for noble metals in dilute HF; ppt-level Cu can leave of order 10⁹ atoms/cm² unless the solution is chelated (est.). Targets of <10⁹–10¹⁰ cm⁻² per metal therefore imply bath concentrations of ~1–10 ppt, hence ppt-grade chemistry.

### Chemistry of etch and selectivity
- $\\mathrm{SiO_2+6HF\\rightarrow H_2SiF_6+2H_2O}$; in buffered HF, $\\mathrm{HF_2^-}$ is the active species; etch rate $R\\propto [HF]+k[HF_2^-]$.
- Hot phosphoric acid dissolves SiN selectively: $\\mathrm{Si_3N_4+4H_3PO_4+12H_2O\\rightarrow 3Si(OH)_4+4NH_4H_2PO_4}$; selectivity SiN:SiO₂ >30:1 is lost as dissolved silica accumulates, requiring bath control (silica < ~ 100 ppm, a major issue for 3D-NAND with 100+ nitride layers).

### Frontier (2024–2026)
- **Ozone/ H₂ water and dilute chemistries** to reduce chemical volume and PFAS.
- **Nitride-strip selectivity engineering** (additives, sulfonic acids) for 3D NAND and GAA nanosheet release.
- **Inline ppt-level metrology** (VPD-ICP-MS, TXRF) and real-time bath monitoring.
- **Open problems:** supply localisation (EU, US) for high-purity HF; ppt contamination from containers; handling HF safely at scale.

### Thermodynamics of metal deposition
Whether a metal plates onto silicon from solution follows the Nernst equation,

$$ E_{\\mathrm{Cu^{2+}/Cu}}=E^\\circ+\\frac{RT}{2F}\\ln a_{\\mathrm{Cu^{2+}}} $$

With $E^\\circ=+0.34$ V and an activity of ~1.6×10⁻¹¹ (1 ppt Cu), $E\\approx+0.03$ V, far above the potential of the Si/SiO₂ couple (≈ −0.84 V in acid), so galvanic deposition remains thermodynamically favoured even at ppt concentrations; only kinetics, complexation and surface termination limit it. Metals less noble than hydrogen (Fe, Al, Na) do not plate from acidic solution but adsorb on oxide surfaces by electrostatics or form silicates in basic baths (SC1), which is why SC2 follows SC1 in the RCA sequence.`},
policy:{
who:`High-purity HF: Stella Chemifa, Morita (Japan); Soulbrain, Foosung, ENF (Korea); growing Chinese producers. Other wet chemicals are broader: BASF, Merck KGaA, Mitsubishi, Kanto, Avantor, Technic, Linde.`,
choke:`Fluorspar → HF; fluorspar mines are concentrated in China, Mexico, Mongolia, South Africa. Ultra-high-purity grades require certified process lines, with long customer qualification.`,
china:`China dominates fluorspar and HF volume and has localised electronic-grade HF for mature-node fabs; leading-edge grades remain mostly Japanese/ Korean (est.).`,
controls:`Japan's 2019 licensing restrictions to Korea (eased 2023) are the precedent. No current China controls on electronic HF, but fluorspar/ fluorine chain is a watch-point. US/ EU PFAS regulation affects some fluorinated chemicals.`}
});

N({id:'photoresist-raw-materials', parent:'chem', ord:2, title:'Photoresist raw materials', short:'Resists are polymers, photoacid generators and quenchers purified to ppb metals; Japan makes most advanced ones, and PFAS rules threaten the chemistry.', tags:'photoresist polymer photoacid generator PAG quencher PGMEA metal oxide resist Inpria JSR TOK Shin-Etsu Sumitomo Fujifilm PFAS EUV resist',
levels:{
simple:`Photoresist is the light-sensitive paint that records the pattern of a chip. It looks simple, but each bottle is a carefully designed recipe: a plastic-like polymer that dissolves differently once exposed, a molecule that makes acid when light hits it, a second molecule that stops the acid from spreading too far, and a solvent.

Each ingredient has to be synthesised in tiny batches and purified until metals are measured in parts per billion, because stray atoms cause defects. For the newest extreme-ultraviolet resists, some contain tin or other metals deliberately.

Most advanced resists come from five Japanese companies, so the chemistry is a supply-chain chokepoint.`,
grad:`### Components
- **Base polymer:** novolac (i-line, DNQ-based); poly(hydroxystyrene) with acid-labile acetal/ t-BOC groups (KrF 248 nm); methacrylate/ acrylate with adamantyl and lactone groups for 193 nm transparency (ArF); EUV uses PHS-acrylate hybrids or metal-oxide clusters.
- **Photoacid generator (PAG):** onium salts (triphenylsulfonium, iodonium) with perfluoroalkylsulfonate or bulky non-fluorinated anions; releases acid upon exposure, which catalyses deprotection during post-exposure bake (**chemical amplification**, [[resist]]).
- **Quencher (base):** amines or photodecomposable bases to limit acid diffusion (5–10 nm blur) and control line-edge roughness.
- **Solvent:** PGMEA, ethyl lactate; additives: surfactants, adhesion promoters.
- **Underlayers:** BARC, spin-on carbon and silicon hardmasks, EUV underlayers.

### Next generation
- **Metal-oxide resists (MOR):** tin-oxo clusters (Inpria, acquired by JSR in 2021) and hafnium/ zirconium oxides absorb EUV photons much more efficiently than carbon-based polymers (Sn absorbs EUV several times more strongly), improving dose and stochastics ([[stochastics]]).
- **Dry (vapour-deposited) resist:** Lam Research's dry-deposited and dry-developed metal-containing resist for EUV and high-NA ([[highna]]).

### Purity and manufacturing
Resist metals specification: <1–10 ppb per element; particles filtered at 5–10 nm; batch-to-batch consistency in molecular weight distribution and PAG loading is a tight process-control problem. Raw materials include specialty monomers (e.g., adamantyl methacrylates, lactone methacrylates) and PAG precursors sourced from a thin chemical base.

### Regulatory risk
Many PAGs and some resist additives are **PFAS** (perfluoroalkyl sulfonates); the proposed EU universal PFAS restriction (ECHA, 2023–) and US state rules require derogations or reformulation. Industry is developing non-fluorinated PAGs.

### Market structure
JSR (taken private by Japan Investment Corp in 2024), TOK, Shin-Etsu Chemical, Sumitomo Chemical, and Fujifilm together supply the great majority of advanced (ArF/EUV) resist, with DuPont/ Dow and Merck in other segments (est.). Japan reportedly holds around 90% of EUV resist supply (est.).`,
deep:`### Chemical amplification kinetics
Acid generation: $\\mathrm{PAG}+h\\nu\\rightarrow H^+$ with quantum yield $\\Phi\\sim 0.2$–1 (for EUV, secondary electrons from the 92 eV photon trigger a few acid-generation events per photon in carbon-based CAR). In a PEB at 90–130 °C the deprotection reaction is first order in acid and polymer:

$$ \\frac{\\partial M}{\\partial t}=-k_{amp}\\,[H^+]\\,M,\\qquad \\frac{\\partial [H^+]}{\\partial t}=D_H\\nabla^2[H^+]-k_q[Q][H^+] $$

($M$: protected sites; $Q$: quencher). The diffusion length $\\sqrt{2D_Ht}$ must be kept to a few nm to satisfy resolution while retaining enough amplification for dose, the root of the **resolution–LER–sensitivity (RLS) trade-off**. Photon shot noise at EUV leaves only a few hundred absorbed photons per (10 nm)² pixel at ~30 mJ/cm² (est.), so resolution is limited by statistics ([[stochastics]]).

### Absorption
The fraction absorbed in thickness $t$ is $1-e^{-\\alpha t}$ with $\\alpha_{CAR}\\approx 4$–5 µm⁻¹ (carbon-based) at 13.5 nm versus $\\alpha_{Sn-oxo}\\approx 15$–20+ µm⁻¹ (est.), allowing thinner films (15–25 nm) with the same absorbed dose, which reduces pattern collapse at high aspect ratio and improves LER.

### Frontier
- **Non-fluorinated PAGs and PFAS-free resists** with acceptable acid strength and diffusion.
- **MOR and dry resists in HVM** for the tightest EUV pitches, and metal-contamination controls on tools (cross-contamination of fabs by Sn or Hf).
- **Machine-learning inverse design** of polymers with targeted dissolution contrast.
- **Open problems:** line-edge roughness below ~1.5 nm at 16 nm pitch; underlayer–resist interface; shelf life; supply localisation outside Japan.

### The trade-off and its figure of merit
Resolution (R), line-width roughness (LWR) and sensitivity (S) trade against each other; Gallatin's Z-factor summarises the compromise as

$$ Z=R^{3}\\,\\mathrm{LWR}^{2}\\,S $$

and a roughly constant Z across materials means that improving any two corners worsens the third. Moving from CAR to metal-oxide resists lowers Z by absorbing more photons per unit thickness. Production resists are also tuned for mechanical behaviour (pattern-collapse resistance rises as thickness falls), outgassing (contamination of EUV optics by resist fragments is a scanner-level constraint), and etch resistance, which is why resist chemistry cannot be evaluated by lithography performance alone.`},
policy:{
who:`JSR (with Inpria), TOK, Shin-Etsu Chemical, Sumitomo Chemical, Fujifilm: great majority of ArF/ EUV resist; DuPont (now Qnity) and Merck are other suppliers (est.). Raw monomers/ PAGs from specialty Japanese and Korean firms.`,
choke:`Japan makes ~90% of EUV resist (est.), and the resist–scanner–mask co-optimisation means switching suppliers takes 12–24 months per layer.`,
china:`Chinese suppliers (e.g., Xuzhou B&C, Jingrui) are active in KrF and some ArF; EUV-class resist is not yet at volume (est.).`,
controls:`Japan used resist export licensing against Korea in 2019 (EUV photoresist, eased 2023). Japan's 2023 export rules cover some lithography equipment (EUV coater/developers, mask tools) but no photoresist item; US ECCN 3C001/3C002-family covers certain resists.`}
});

N({id:'cmp-slurries-pads', parent:'chem', ord:3, title:'CMP slurries and pads', short:'Chemical-mechanical polishing consumables are ceria, silica or alumina slurries plus polyurethane pads; they set removal rate, selectivity and defects.', tags:'CMP slurry ceria colloidal silica fumed silica alumina pad Entegris CMC Fujimi Resonac DuPont Qnity Anji Dinglong Preston copper barrier STI',
levels:{
simple:`Chemical-mechanical polishing (CMP) is how chipmakers make a surface flat after each layer. A wafer is pressed face down on a spinning pad while a milky liquid, the slurry, flows between them. The slurry contains tiny particles, often silica or cerium oxide, and chemicals that soften the surface.

Different layers need different slurries: one that polishes oxide but stops at nitride, another that polishes copper but not the insulator around it. Polishing must stop within a few nanometres of the right depth.

Pads wear out and slurries are used once, so CMP is a continuing consumables business.`,
grad:`### Slurry types
| Application | Abrasive | Chemistry |
|---|---|---|
| STI / oxide planarisation | **Ceria** (CeO₂, 50–200 nm) | additives that adsorb on nitride for >50:1 oxide:nitride selectivity |
| ILD / poly | Fumed or colloidal **silica** | KOH or NH₄OH, pH 10–11 |
| Copper | Silica (colloidal) | H₂O₂ oxidiser, glycine/ citric acid complexing, **BTA** inhibitor, pH 4–7 |
| Barrier (Ta/TaN) | Silica | H₂O₂, pH 8–10 |
| Tungsten | Alumina or silica | Fe(NO₃)₃/H₂O₂ or KIO₃ at pH 2–4 |
| Cobalt/ Ru (newer) | Silica | H₂O₂, inhibitors |
| Hybrid-bond Cu/ SiO₂ | Colloidal silica, sub-nm dishing | tuned selectivity ([[hybrid]]) |

### Pads and conditioning
- **Pads:** closed-cell microporous polyurethane (hard IC1000-type, Shore D ~50–60) with groove patterns (concentric, XY, perforated), stacked on a sub-pad; soft poromeric pads for final polish and barrier steps.
- **Conditioner:** diamond-grit disc continuously regenerates pad asperities; slurry lifetime and defectivity depend on it.

### Process metrics
Removal rate (100–500 nm/min), within-wafer non-uniformity (<3%), dishing/ erosion (<5–10 nm), scratch and particle counts, and selectivity. Post-CMP clean (brush scrubbing with citric/ NH₄OH chemistries) is integral ([[clean]], [[cmp]]).

### Suppliers (est.)
Slurries: Entegris (CMP business from CMC Materials, acquired 2022), Fujifilm Electronic Materials, Resonac, Fujimi, DuPont, AGC, Anji Microelectronics (China). Pads: DuPont/ Qnity (the long-time leader, with a very large share), Fujibo, Dinglong (China). Equipment: Applied Materials, Ebara, plus Hwatsing/ Huahaiqingke (China).

### Supply links
Ceria is derived from cerium (a rare earth); China dominates rare-earth separation ([[rare-earths-semis]]). Alumina and silica supply is broad.`,
deep:`### Removal mechanisms
Preston's law: $RR=K_p\\,P\\,V$, with $K_p$ capturing chemistry and pad–slurry–wafer contact. More mechanistic models (e.g. Luo and Dornfeld) sum the material removed by each active abrasive particle indenting the wafer, so at constant pressure removal increases with abrasive concentration and size and falls with harder pads, since fewer particles carry the load.

### Ceria's "chemical tooth"
The unusually high oxide removal rate by CeO₂ is attributed to Ce³⁺/Ce⁴⁺ surface chemistry: Ce³⁺ sites form Ce–O–Si bonds with the silica surface, weakening neighbouring Si–O–Si bonds so the particle can pull away silicate fragments (Cook, 1990). Selectivity to nitride arises from additives (polyacrylic acid, amino acids) that adsorb on SiN via pH-dependent electrostatics (SiN is positively charged at pH ~4–6, so anionic additives block it):

$$ \\text{Selectivity}=\\frac{RR_{SiO_2}}{RR_{Si_3N_4}}\\gtrsim 50\\text{–}100 $$

### Cu CMP electrochemistry
Cu oxidises via H₂O₂ to $\\mathrm{Cu_2O/CuO}$ and complexes with glycine; BTA forms a passivating Cu–BTA film in recesses where the pad doesn't touch, enabling planarisation (high spots polish, low spots protected). Galvanic effects between Cu and Ta/Co liners require tuned corrosion potentials.

### Frontier
- **Ceria with controlled Ce³⁺ fraction and morphology** (nano-engineered) for hybrid-bond oxide and 3D NAND; low-defect colloidal ceria.
- **Slurry-less/ fixed-abrasive** and pad-lifetime sensors; point-of-use slurry mixing and filtration (<0.5 µm large-particle counts).
- **Open problems:** sub-nm roughness in hybrid bond; slurry waste and PFAS-free additives; predictive modelling of defects (scratches, ceria residues).

### Contact mechanics and pad wear
The real area of contact between pad asperities and wafer grows in proportion to load in the Greenwood–Williamson picture, which provides a mechanistic basis for Preston's linear dependence on pressure. Pad asperities glaze and compress during use, so conditioning discs cut fresh asperities at a rate that must match wear; pad life is 300–1,000 wafer-hours, after which removal rate drifts. In-situ endpoint detection (motor current, optical, eddy-current for metals) stops polishing within a few nm of the target, and APC (advanced process control) feeds thickness data forward to adjust polish time on the next lot. These control loops, not the slurry alone, determine fab yield at the 3 nm class.`},
policy:{
who:`Entegris (ex-CMC), Fujifilm, Resonac, Fujimi, DuPont/ Qnity, AGC; pads led by DuPont/ Qnity. China's Anji, Dinglong and Hwatsing localising.`,
choke:`Pad know-how and ceria quality; ceria supply chain depends on separated rare earths (China).`,
china:`Chinese slurry and pad makers are gaining share in mature nodes; ceria feedstock is domestic.`,
controls:`Not export-controlled. China's Oct 2025 rare-earth measures (suspended) named medium/ heavy REEs, not Ce; Western CMP tool controls affect China's equipment, not consumables.`}
});

N({id:'sputter-targets', parent:'chem', ord:4, title:'Sputtering targets', short:'High-purity discs of Ta, Ti, Co, Cu, Al, W and Ru are eroded by plasma to lay down barriers, liners and metal films.', tags:'sputtering target PVD tantalum titanium cobalt copper aluminum tungsten ruthenium NiPt alpha particles JX Honeywell Tosoh Materion KFMI GRIKIN',
levels:{
simple:`Physical vapour deposition works like sandblasting in reverse: a disc of pure metal, the target, is hit by ions from a plasma and atoms fly off and coat the wafer in a thin film.

The metal must be extremely pure, 99.999% or better, and the disc must have a carefully controlled internal crystal structure so that it erodes evenly and the film comes out uniform. Even radioactive traces of uranium and thorium matter, because the alpha particles they emit can flip memory bits.

Targets are made from tantalum, titanium, cobalt, copper, aluminium, tungsten and other metals, and they wear out in weeks.`,
grad:`### Materials and roles
| Target | Role |
|---|---|
| **Ta / TaN** | Cu diffusion barrier/ liner ([[pvd]], [[damascene]]) |
| **Ti / TiN** | adhesion/ barrier for W contacts; hardmask |
| **Cu (and Cu–Mn)** | seed layer for electroplating |
| **Co, Ru** | liners, cap layers, MOL fill |
| **Al, Al–Cu** | legacy interconnect, bond pads |
| **W, W–Ti** | contact, gate (memory) |
| **Ni–Pt** | silicide formation |
| **Ta₂O₅, HfO₂ etc.** | reactive sputtering |

### Specs
- **Purity:** 5N–6N (99.999–99.9999%) metal basis; U/Th <1 ppb (alpha emitters) and low O, C, Fe, Na.
- **Microstructure:** controlled grain size (20–100 µm) and crystallographic texture, since sputtering yield depends on orientation; non-uniform texture → thickness non-uniformity and arcing.
- **Bonding:** target bonded (indium/ elastomer/ diffusion bonding) to a Cu or Al backing plate with cooling.
- **Lifetime:** thousands of kWh; erosion groove from magnetron produces utilisation of only 30–50% unless rotating/ shaped magnet designs are used.

### Makers
JX Advanced Metals (Japan; spun out of ENEOS Holdings group, listed in 2025), Honeywell Electronic Materials, Tosoh SMD, Materion and Ulvac, plus Chinese makers Ningbo Jiangfeng (KFMI) and GRIKIN, which supply increasing shares of mature-node demand (est.).

### Process link
Ionised-PVD (iPVD) and long-throw sputtering for high aspect ratio filling; Ta/TaN barrier thickness is now 1–3 nm and being replaced or supplemented by Ru/Co or barrierless approaches for narrow lines ([[rc]]).### Qualification and cost
A new target source requires re-qualification of film thickness uniformity, stress, resistivity, particle adders, and arc rate, typically over several months and many wafers, since a 5% change in film properties can shift device parameters. Target price depends on the metal (Ta and Ru are costly), purity and bonding; fabs buy by the sputter-kWh, and suppliers recover and re-refine spent targets. The shift from Ta to Ru and Co liners changes target demand mix more than total volume.`,
deep:`### Sputtering yield
Sigmund's theory for low-energy ion bombardment:

$$ Y(E)\\;=\\;\\frac{3}{4\\pi^2}\\,\\alpha\\!\\left(\\frac{M_2}{M_1}\\right)\\frac{4M_1M_2}{(M_1+M_2)^2}\\,\\frac{E}{U_s} $$

where $E$ is ion energy, $M_1,M_2$ ion and target masses, $U_s$ the surface binding energy and $\\alpha$ a function of mass ratio (~0.2–1). For Ar⁺ at 500 eV: Cu (U_s=3.5 eV) Y ≈ 2–3, Ta (U_s=8.1 eV) Y ≈ 0.6–0.8, W (8.7 eV) ~0.5, Ti (4.9 eV) ~0.5–0.8, Co ~1.2, which sets deposition rates. Higher-Z targets (Ta) have lower rates but good backscatter; reactive sputtering (N₂, O₂) introduces target poisoning hysteresis.

### Texture and uniformity
Sputtering yield is anisotropic ((110) vs (100) facets differ by 10–30%); the angular distribution of sputtered atoms ($\\cos^n\\theta$ under-/over-cosine) leads to thickness profile determined by the erosion profile and target-substrate geometry. Rolled/ forged and recrystallised targets with random texture reduce thickness drift. Ta targets are rolled and annealed to give uniform (111)/(100) mix.

### Alpha emission
Memory soft errors are caused by alpha particles of ~5 MeV (U-238 chain, Th-232 chain) with penetration of ~25 µm in Si; ultra-low alpha (ULA) grades require <0.001 counts/cm²/h, which pushes purification (zone refining, electrorefining) for Ta, Al, Cu used near memory.

### Frontier
- **Ru, Co, Mo targets** for next-generation interconnect: quality targets from high-purity powder metallurgy (HIP) are costly.
- **Recycling of used targets** (precious/ refractory metal recovery).
- **Open problems:** grain-size control in Ru; target utilisation; arcing and particle control; cost of Ta (conflict-mineral traceability, see [[tantalum]]).

### Utilisation and lifetime
The erosion profile of a planar magnetron is a racetrack groove where plasma density is highest; the target must be replaced when the groove reaches the backing plate (or a safety depth), so utilisation $\\eta=m_{eroded}/m_{target}$ is only 25–40% for planar targets and up to 70–80% for rotary or shaped designs. Target life is

$$ t_{life}=\\frac{\\eta\\,m_{target}}{\\dot m},\\qquad \\dot m=\\frac{M\\,Y\\,I}{e\\,N_A} $$

with ion current $I$ and yield $Y$. For a 300 mm Ta target at 5 kW and yield ~0.6 this gives hundreds of kWh per target and a lifetime of order days to a few weeks of use; because Ta is costly, used targets are recovered by the supplier. Re-deposition on shields and arcing from flakes produce particle defects, so shield refurbishment is a significant consumable stream as well.`},
policy:{
who:`JX Advanced Metals, Honeywell, Tosoh, Materion, Ulvac; Chinese challengers KFMI (Jiangfeng) and GRIKIN. Raw metal: Ta from DRC/ Rwanda/ Brazil; Co from DRC; Ru from South Africa; W from China.`,
choke:`Raw-metal purity and the specialised grain-engineering of the target, along with traceable Ta and Co supply chains.`,
china:`Chinese targets are qualified at mature nodes; Ta/ Co/ W raw materials are partly under Chinese or DRC-linked supply.`,
controls:`China's W/Mo controls (2025, Ann. 10) and potential critical-mineral lists apply to target feedstock; no direct target controls. US conflict-minerals rules (Dodd-Frank 1502) for Ta, W, Sn, Au.`}
});

N({id:'ultrapure-water', parent:'chem', ord:5, title:'Ultra-pure water', short:'Fabs make 18.2 megohm-cm water with ppb-level organics and silica; it is the largest-volume "chemical" in a fab.', tags:'ultrapure water UPW resistivity 18.2 megohm TOC reverse osmosis EDI UV degas fab water use TSMC recycle',
levels:{
simple:`Water is the most-used liquid in a fab. After every etch, polish, or chemical bath, wafers are rinsed with water that is cleaner than any natural water, so pure that it barely conducts electricity.

To make it, ordinary water is pushed through filters, membranes that block nearly every dissolved molecule, ion-exchange resins, and ultraviolet lamps that break down traces of organic matter. The result is kept moving in loops so it never goes stagnant.

A modern fab uses a lot of it, often tens of thousands of cubic metres a day, so water supply is a siting issue as well as a cost.`,
grad:`### Specifications (leading-edge, typical)
- **Resistivity:** 18.18 MΩ·cm at 25 °C (theoretical limit for pure water).
- **TOC (total organic carbon):** <1 ppb (often 0.5 ppb); **dissolved O₂** <1–5 ppb; **silica** <0.5 ppb (reactive and total), **metals/ions** ppt level; **bacteria** <1 CFU/L; **particles** at ≥20–50 nm in the range of a few to tens per mL (est.).

### Treatment train
1. Pre-treatment: multimedia filtration, activated carbon, softening.
2. **Two-pass reverse osmosis (RO)** removing ~99%+ of ions and organics.
3. **Electrodeionisation (EDI)** continuous ion removal; or mixed-bed ion exchange.
4. **UV at 185 nm** to oxidise TOC to CO₂ followed by **mixed-bed polishing**.
5. **Membrane degassing/ vacuum degasifier** to remove O₂/ CO₂.
6. **Ultrafiltration** (~10–20 nm) at point of use, with recirculating loops (PVDF/ PFA piping) at 1–2 m/s to avoid dead legs.
- **Reclaim:** 70–90% of rinse water is reclaimed in advanced fabs; fabs also operate wastewater reuse for cooling towers.

### Quantities and siting
A large 300 mm fab uses tens of thousands of m³/day total water (feed typically ~1.4–1.6 L per L of UPW, plus cooling and scrubbers); thousands of litres of UPW can be used per wafer for multi-patterned 3nm-class flows (est.). Fabs in water-stressed regions (Taiwan, Arizona) invest in reclaim, rainwater and desalination.

### Why purity matters
Ionic contamination changes charge and corrodes; organics leave carbon residue and block oxide growth; bacteria and silica leave residues; dissolved O₂ regrows native oxide on bare Si (rinse of HF-last surfaces); dissolved CO₂ makes the water conductive and acidic. Specialty rinses include **ozonated water, hydrogen water, and dilute NH₄OH** for particle and ESD control (CO₂-injected water to prevent static discharge on low-k wafers).`,
deep:`### The 18.18 MΩ·cm limit
Even perfectly pure water self-ionises: $\\mathrm{2H_2O\\rightleftharpoons H_3O^++OH^-}$, with $K_w=10^{-14}$ at 25 °C, so $[H^+]=[OH^-]=10^{-7}$ mol/L $=10^{-10}$ mol/cm³. With limiting molar conductivities $\\lambda_{H^+}=349.8$ and $\\lambda_{OH^-}=198.6$ S·cm²/mol:

$$ \\kappa=(\\lambda_{H^+}+\\lambda_{OH^-})\\,c=548.4\\times10^{-10}\\ \\mathrm{S/cm}=5.5\\times10^{-8}\\ \\mathrm{S/cm}\\ \\Rightarrow\\ \\rho=\\frac1\\kappa=18.2\\ \\mathrm{M\\Omega\\,cm} $$

Because $K_w$ rises with temperature, the intrinsic resistivity of pure water at 80 °C falls to roughly 2 MΩ·cm (est.; hot UPW), so resistivity monitors apply temperature compensation. A single ppb of NaCl (≈ 1.7×10⁻⁸ mol/L) adds ~$\\Delta\\kappa\\approx 1.7\\times10^{-8}\\times10^{-3}\\times126\\approx 2\\times10^{-9}$ S/cm (~4% of intrinsic), which is why resistivity falls measurably at ~1 ppb of ionic contamination, giving a very sensitive on-line probe.

### Silica and TOC
Reactive silica ($\\mathrm{Si(OH)_4}$) is not removed by anion exchange at the ppb level because it is a weak acid ($pK_a\\approx 9.8$), requiring strong-base anion resins and RO at high pH; silica leaching from glass or quartz components is avoided. TOC degradation by UV at 185 nm: $\\mathrm{H_2O+h\\nu\\rightarrow H\\cdot+OH\\cdot}$, with OH· oxidising organics to organic acids and CO₂, which ion exchange removes; photon dose in J/cm² sets TOC level.

### Frontier
- **Zero-liquid-discharge and reuse** to meet siting constraints; AI-fab expansions amplify demand.
- **Trace urea, IPA, and low-molecular-weight organics** (not removed well by RO), which can leave sub-ppb TOC dominated by uncharged small molecules; catalytic and advanced-oxidation polishing.
- **Open problems:** real-time ppt metal analysis; microbial control in lowly-loaded loops; PFAS in feed water.

### UV dose for TOC destruction
Organic carbon is destroyed by hydroxyl radicals produced by 185 nm photolysis of water, with the TOC decay approximately first order in dose, $\\mathrm{TOC}(D)=\\mathrm{TOC}_0\\,e^{-D/D_0}$, where $D$ is the UV dose (J/cm²) and $D_0$ depends on compound class (urea and small alcohols are hard; acids are easy). Reducing TOC from 20 ppb to below 1 ppb needs several characteristic doses; urea, which passes RO poorly and is a major residual organic in some feed waters, drives the design. Biofilm control is the other pillar: recirculating loops at 1–2 m/s with periodic ozone or hot-water sanitisation keep bacterial counts below 1 CFU/L, and mixed-bed polishers are regenerated off-line or replaced.`}
});

N({id:'critical-minerals', parent:'wafer', ord:4, title:'Critical minerals for chips', short:'A chip fab needs 50+ elements; a handful (Ga, Ge, W, Ta, Co, rare earths, graphite) are produced mostly in China or DRC.', tags:'critical minerals gallium germanium tungsten tantalum cobalt rare earths graphite supply chain concentration semiconductors',
levels:{
simple:`A chip is made from far more than silicon. Over 50 elements go into a modern fab: gallium for fast radio and power chips, germanium to make silicon transistors faster, tungsten to wire up transistors, tantalum and cobalt in the metal layers, rare earths in machine motors and protective coatings, and graphite for crystal furnaces.

The amounts are small compared with other industries, which means chipmakers have little influence over mining. Most of these materials are mined, refined or processed in just one or two countries, and China is the leader for many of them.

That is why export controls on minerals matter for chips.`,
grad:`### Why "critical" for semiconductors
A material is critical when (i) the industry cannot function without it, (ii) substitutes are poor, and (iii) supply is concentrated. Semiconductor demand is usually a small share of total demand, so it has little market power; consumers are price-takers in markets driven by batteries, steel alloys, magnets or solar.

### Map of the main elements
| Element | Chip role | Where concentrated (est.) | Node |
|---|---|---|---|
| Ga | GaAs, GaN, LEDs, power/RF | China ~99% of primary | [[gallium]] |
| Ge | SiGe epi, fibre, IR optics, space PV | China ~60% refined | [[germanium]] |
| W | WF₆ fill, targets, tool parts | China ~80% mine | [[tungsten-supply]] |
| Ta | barrier targets, capacitors, TaC parts | DRC/ Rwanda ~half; processing mixed | [[tantalum]] |
| Co | liners, caps, MRAM | DRC ~70% mine; China ~75% refining | [[cobalt]] |
| REEs | magnets, Y₂O₃ coatings, ceria CMP, Sc in filters, lasers | China ~90% separation | [[rare-earths-semis]] |
| Graphite | hot zones, SiC growth, susceptors | China (natural, anode); Japan/ EU/ US isostatic | [[high-purity-graphite]] |
| High-purity quartz | crucibles | Spruce Pine ~80% | [[hpq-spruce-pine]] |
| Neon, He, Xe, Kr | lasers, cooling | Ukraine/ Russia/ Qatar/ US | [[neon-supply]], [[helium-supply]] |

### Policy dynamics
- **China** introduced licensing (2023–2025) on Ga, Ge, graphite, Sb, W, Te, Bi, Mo, In (indium phosphide and precursors) and several rare earths: see [[china-export-controls-timeline]].
- **US, EU, Japan** responded with critical-mineral lists, stockpiles, price floors, and processing subsidies: see [[mineral-controls-response]].
- **Supply-chain analytics:** concentration is summarised in [[supply-concentration-map]].

### How the risk transmits
A mineral shock rarely stops a fab directly (stocks are weeks to months); it raises prices, delays new capacity (GaN, SiC, optics), and pushes qualification of non-Chinese sources, which takes quarters to years.`,
deep:`### A simple risk model
For element $i$, define share of the largest supplier $s_i$, substitutability $\\sigma_i\\in[0,1]$ (0 = no substitute), and inventory cover $\\tau_i$ (months). A crude annualised disruption exposure:

$$ E_i\\;\\approx\\;p_i\\,s_i\\,(1-\\sigma_i)\\,\\max\\!\\big(0,\\;T_{rec}-\\tau_i\\big)/12 $$

where $p_i$ is the probability of a supply interruption and $T_{rec}$ is recovery time (months) to qualify alternative supply. Most of the policy action since 2023 is attempts to reduce $s_i$ (diversified mining/ refining), increase $\\tau_i$ (stockpiles) and lower $T_{rec}$ (pre-qualification, recycling). The model also shows why a small gallium or germanium market (hundreds of tonnes per year) is a high-leverage lever: low absolute value, high $s_i$, little inventory.

### Economics of small markets
Minor metals (Ga, Ge, In, Te, Bi) are by-products of base-metal smelting (Al, Zn, Cu, Pb): supply is **price-inelastic** because it depends on the host metal; even a tenfold price rise cannot create gallium without more alumina capacity and a recovery circuit. The recovery circuit is cheap on the margin but requires a sufficient concentration in process liquors and years of permitting. Hence the slow response of supply to price signals post-2023.

### Frontier (2024–2026)
- New Western recovery projects (Ga from alumina refineries; Ge from zinc/coal ash), recycling of GaAs/ GaN scrap and fibre-optic preforms.
- Substitution research: Si-based power in some applications, SiC over GaN for some cases, Mo/Ru in place of W/ Co.
- Open problem: whether materials-security measures can lower exposure within the 3–5 year qualification window of semiconductor supply chains, or whether controls (and suspensions) simply recur as bargaining tools.

### Demand-side perspective
Semiconductor demand for most of these elements is small in tonnage: a fab uses kilograms to tonnes per year of tantalum, cobalt or germanium, which is why chipmakers cannot sponsor new mines alone. Where chip demand is large relative to supply (neon, high-purity quartz, gallium for GaN, scandium for RF filters), the industry has leverage but also acute exposure. A practical diagnostic is the ratio of fab-qualified supply to total supply: if only a small fraction of global output meets semiconductor specifications (as with HPQ and ultra-pure gallium), disruptions bite harder than aggregate production data suggest.`},
policy:{
who:`Concentration is by stage: mining (DRC for Co/Ta; China for W/graphite/REEs), refining (China for most), and by-product recovery (China for Ga/Ge). Chip users are small and fragmented consumers.`,
choke:`Minor metals have no inventory, no substitute at equal performance, and almost no non-Chinese refining capacity.`,
china:`China holds leading shares in nearly every element above and has licensing regimes covering most; the regime has been tightened, paused, and re-extended between 2023 and 2026.`,
controls:`See [[china-export-controls-timeline]] for the sequence; US EAR controls on chips and tools are a separate track that China cites as the trigger for its own measures.`}
});

N({id:'gallium', parent:'critical-minerals', ord:0, title:'Gallium', short:'A by-product of alumina refining, gallium goes into GaAs, GaN and LEDs; China produces about 99% of the primary metal.', tags:'gallium Ga GaAs GaN Bayer process alumina by-product 6N 7N China export license recovery Alcoa Rio Tinto Metlen',
levels:{
simple:`Gallium is a soft metal that melts in your hand (at 30 °C). It does not exist in mines of its own; a few parts per ten thousand are hidden in bauxite, the ore of aluminium, and are recovered from the liquid left over when alumina is refined.

Compounds of gallium emit light and move electrons far faster than silicon. They are in the radio chips of every phone, the lasers in face-recognition sensors, LED lights, and the new compact power supplies using gallium nitride.

Almost all the world's raw gallium is made in China, because it has the alumina refineries and has built the recovery equipment.`,
grad:`### Production
- **Source:** bauxite contains ~50 ppm Ga; the Bayer process dissolves alumina and Ga into caustic liquor, where Ga builds to ~0.2–0.3 g/L and is recovered by ion-exchange resin or mercury-cell/ electrolytic deposition, then refined.
- **Volumes:** world primary output is only several hundred tonnes per year (est. ~600–750 t), with **China ~99%** of low-purity primary supply (USGS/ industry estimates). Recovery from alumina is economically attractive only at refineries with suitable liquor.
- **Refining to 6N–7N:** vacuum distillation, fractional crystallisation, zone refining and electro-refining; ultra-high-purity grades are made in Japan, Germany, Canada, and China (est.).

### Uses
- **GaAs / InGaAs / GaP:** RF power amplifiers, VCSELs and edge lasers (3D sensing, datacom), LEDs, high-efficiency solar cells.
- **GaN:** power devices, RF, LEDs (see [[gan-substrates]]).
- Also CIGS thin-film, alloys, and some semiconductors for radiation detectors.
- Demand growth drivers: GaN power conversion in AI data centres, 5G/6G RF, optical interconnect lasers (see [[network]]).

### Western supply projects (announced, est.)
Primary recovery from alumina in **Australia (Alcoa's Wagerup with Japanese/ US backing), Canada (Rio Tinto and Indium Corp, Quebec), Greece (Metlen), Germany/ Slovakia refining**, plus recycling of GaAs/ GaN scrap. Timelines are several years; volumes tens of tonnes initially.

### Controls
China's gallium controls (2023–2025): see [[china-export-controls-timeline]].### Price and market structure
The gallium market is opaque: low-purity metal trades in tens of tonnes with Chinese producers setting prices, and 6N–7N metal is priced at a large premium for MOCVD precursors. After China's 2023 licensing, ex-China prices (Rotterdam) rose above domestic Chinese prices, and after the December 2024 US-specific ban, spreads widened further (reported). Supply response is limited because alumina-refinery gallium circuits require both liquor concentration and capital, and the downstream refiners outside China are small.

### Substitution and efficiency
Short-term substitution is limited: GaN-on-Si reduces gallium per device compared with GaN-on-SiC; thin epitaxial layers (a few µm) use grams of gallium per thousand wafers, but the loss in MOCVD (<50% precursor utilisation) means most purchased gallium is wasted, so reclaim of MOCVD exhaust and scrap is the most accessible supply source.`,
deep:`### Extraction chemistry
In sodium aluminate liquor, gallium exists as gallate $\\mathrm{Ga(OH)_4^-}$; recovery uses chelating resins (e.g., amidoxime types) at very high pH, with acid or caustic elution and electrowinning:

$$ \\mathrm{Ga(OH)_4^- + 3e^- \\rightarrow Ga + 4\\,OH^-} $$

which competes with hydrogen evolution, so cathode materials with high hydrogen overpotential (mercury, gallium itself, stainless steel) are used, with modest current efficiency. Bauxite carries ~50 ppm Ga, i.e. up to ~100 g per tonne of alumina in principle, but the concentration in the Bayer liquor sets the economics, and only a small fraction (est. <10%) of the alumina industry's gallium is actually recovered.

### Purification
Segregation: impurities (Cu, Fe, Zn, Al, Si) have small $k$ in Ga crystallisation, so slow fractional freezing (Ga freezes at 29.8 °C, an easily accessible temperature) and zone refining reach 6N–7N; volatile impurities by vacuum distillation; Zn and Hg by vacuum degassing. Ga 7N is the feedstock for MOCVD precursors TMGa (trimethylgallium) and GaAs/ GaP crystal growth ([[epi]]).

### Market elasticity
Primary supply responds slowly: building a recovery circuit requires 2–4 years; new refineries outside China hold ~ few tens of t/yr capacity at best near term. Price effects of the 2023 and 2024 controls (Rotterdam prices rising with a Chinese-vs-ex-China price spread) illustrate leverage: the market is 'thin' and information-poor.

### Frontier
- **Gallium recovery from fly ash, red mud, and zinc residues**, and from end-of-life LEDs/ RF modules.
- **Reducing Ga intensity:** thinner GaN epi, GaN-on-Si substitution of GaN-on-SiC, GaAs wafer thinning.
- **Open problems:** economic recovery at low liquor concentrations; recycling of III–V scrap at scale; the extent of illicit transshipment under controls.

### MOCVD utilisation
Trimethylgallium and ammonia are supplied in large excess; typically less than 5–30% of the gallium entering a GaN MOCVD reactor ends up in the film, the remainder depositing on walls and showerheads or leaving in the exhaust. Capturing gallium from reactor parts (by acid leaching or thermal recovery) and from GaAs wafer polishing and slicing sludge provides a recycled supply that is a meaningful share of Western demand (est.). Improved precursor utilisation and recycling therefore act like new supply, and their economics improve whenever primary prices rise.`},
policy:{
who:`Primary: China (~99% of low-purity supply, est.), with small producers in Japan, Korea, Russia, Ukraine, Kazakhstan. High-purity refiners: Dowa and others (Japan), PPM Pure Metals (Germany), 5N Plus and Indium Corp (Canada), Chinese refiners (e.g., Zhuzhou Keneng, Nanjing Jinmei; est.).`,
choke:`No non-Chinese primary capacity at scale; recovery is by-product dependent; qualification of refined Ga for GaAs/ GaN takes quarters.`,
china:`China's July 2023 licensing (effective Aug 1, 2023) and Dec 2024 outright ban to the US (suspended Nov 2025 to Nov 27, 2026; reportedly extended to Jan 27, 2027) are leverage on the GaAs/ GaN chain.`,
controls:`China MOFCOM/ GAC Announcement 23 of 2023 (gallium metal and compounds: GaAs, GaN, Ga₂O₃, GaP, InGaAs, etc.); Announcement 46 of 2024. US critical-minerals list; US/ Japan/ Australia/ EU projects and offtakes. US EAR 3C005 for Ga₂O₃ substrates (Aug 2022).`}
});

N({id:'germanium', parent:'critical-minerals', ord:1, title:'Germanium', short:'Germanium goes into SiGe transistor stressors, fibre cores and infrared optics; it is recovered from zinc smelting residues and coal ash.', tags:'germanium Ge germane GeH4 SiGe epi fibre optics infrared lenses Teck Umicore zinc coal fly ash China export',
levels:{
simple:`Germanium sits right under silicon in the periodic table and behaves like silicon's cousin. In modern chips it is mixed into silicon to stretch the crystal lattice, which lets electrons or holes move faster. It is also what makes optical fibres carry light (the core is doped with germanium oxide), and it makes lenses for thermal cameras.

Germanium is rare, about as abundant as tin's rarer cousins, and is mostly a by-product of refining zinc and of burning coal in a few special coal fields.

China is the biggest refiner, so its export licensing since 2023 matters.`,
grad:`### Sources and refining
- **Feedstock:** germanium-bearing zinc concentrates (sphalerite), smelter residues, and coal/ fly ash (Lincang, Yunnan; Inner Mongolia), plus recycling of scrap (Umicore) and new sources (Congo: Gécamines' Big Hill tailings).
- **Refining:** leach residue → GeCl₄ by chlorination, distilled to 5N–6N, hydrolysed to GeO₂, reduced with H₂ to metal, zone-refined to 6N–9N (detector and optics grade).
- **Volumes:** global refined production ~150–230 t/yr (est.); **China ~60%+** (USGS), with Canada (Teck Trail), Belgium (Umicore), Russia and others.

### Uses
| Use | Share (est.) | Notes |
|---|---|---|
| Fibre-optic cores (GeCl₄) | ~25–30% | scaling with AI data centre fibre |
| IR optics (lenses, windows) | ~25–30% | defence and thermal imaging |
| Satellite solar cells (Ge substrates) | ~10–15% | triple-junction cells |
| Polymerisation catalysts (PET) | ~10–15% | |
| **Electronics/ SiGe** | small but strategic | |

### Chip relevance
- **SiGe epitaxy** (germane, GeH₄, Ge₂H₆) for PMOS stressors in FinFET (S/D, Ge 30–60%), SiGe/Si superlattices in gate-all-around nanosheets ([[gaaflow]], [[epi]]), HBTs for RF/ BiCMOS, and photonics (Ge photodetectors, Ge-on-Si for silicon photonics: see [[network]]).
- **Ge channels** for PMOS as a future option.
- **Ge substrates** for III–V multijunction cells.

### Constraint
Fab Ge demand (grams per wafer) is tiny; the market risk is in the shared upstream (germane/ GeCl₄ makers draw from the same Ge supply as optics and fibre makers).
- Controls: see [[china-export-controls-timeline]].### Recycling and optics
A large fraction of germanium used in infrared optics and fibre preforms is recovered from manufacturing scrap (lens blanks, polishing residues, fibre-preform offcuts), and end-of-life defence optics are a growing stream. Umicore and others run germanium recycling circuits; recycled germanium supplies a substantial share (est. 30%+) of Western demand. Germane (GeH₄) for chip fabs is made by reducing GeCl₄ or GeO₂ and purified to ppb impurities, a small, specialised business tied to the same feedstocks.`,
deep:`### Why Ge in the channel
Strain engineering: Si₁₋ₓGeₓ has a lattice constant $a_{SiGe}(x)\\approx5.431+0.200\\,x+0.027\\,x^2$ Å, so a strained Ge-rich source/drain compresses the Si channel along transport, raising hole mobility (strain-enhanced $\\mu_h$ ~ +50–100% at 1–2 GPa). Valence band offset $\\Delta E_v\\approx 0.74x$ eV allows hole confinement in SiGe quantum wells.

### Recovery thermodynamics
GeCl₄ boils at 83 °C and is separated from AsCl₃ (130 °C) and SiCl₄ (57.6 °C) by distillation with chlorine washing; the hydrogen reduction $\\mathrm{GeO_2+2H_2\\rightarrow Ge+2H_2O}$ at ~650 °C, melting at 938 °C then zone refined: Ge has segregation coefficients $k_{Ga}=0.087,\\ k_{As}=0.02,\\ k_{B}=17,\\ k_{P}\\approx 0.08$, hence boron, with $k>1$, concentrates at the *head* in zone refining rather than the tail; detector-grade Ge needs net impurity ~10¹⁰ cm⁻³.

### Market elasticity
Germanium is a by-product of zinc smelting (~13 Mt/yr of zinc): some zinc concentrates carry tens to hundreds of g/t Ge, which is mostly lost in smelter residues where no recovery circuit exists. Retrofitting circuits could add supply at moderate capex, but permitting and construction take ~3–5 years.

### Frontier
- **GeH₄ replacement by Ge₂H₆/ Ge₃H₈ for low-temperature epitaxy** (CFET, [[epi]]).
- **Recycling of IR optics and fibre preforms** (~30% of supply from recycled material in some regions).
- **Open problems:** supply diversification vs. Chinese by-product economics; Ge-on-insulator wafer cost for Ge channels.

### Zone-refining of Ge and purity
Detector-grade germanium is purified by repeated zone refining (typically 10–30 passes) and then Czochralski-grown so that the net carrier concentration is

$$ N_{net}=|N_A-N_D|\\lesssim10^{10}\\ \\mathrm{cm^{-3}} $$

which, for an atomic density of $4.4\\times10^{22}$ cm⁻³, is an impurity fraction of only ~2×10⁻¹³. Impurities with $k\\ll1$ are swept to the tail and cut off, while boron ($k\\approx17$) accumulates at the head and is removed there; residual acceptors are finally compensated by controlled doping. These purification steps are why germanium for detectors and fibre cost 100× more than commodity-grade metal.`},
policy:{
who:`Refined germanium: China (~60%+), Canada (Teck), Belgium (Umicore), Russia (est.). Germane makers: Air Liquide, Linde, Kanto Denka, Chinese and Japanese gas suppliers.`,
choke:`By-product dependency and the lack of western recovery circuits; Ge demand from defence optics competes with fibre and chips.`,
china:`China's Aug 2023 Ge licensing and Dec 2024 ban to the US (suspended to Nov 27, 2026; reportedly extended to Jan 27, 2027); Chinese exports of Ge fell sharply in late 2023 and 2024 (reported).`,
controls:`China Announcement 23 of 2023: germanium metal, GeO₂, GeCl₄, ZnGeP₂, germanium wafers/ epitaxial growth substrates, high-purity compounds. US/ EU critical-material lists. US EAR 3C-series for some Ge substrates.`}
});

N({id:'tungsten-supply', parent:'critical-minerals', ord:2, title:'Tungsten', short:'Tungsten is the contact metal in nearly every chip; China mines about 80% of the world\'s supply and controlled it in 2025.', tags:'tungsten W APT ammonium paratungstate China export control WF6 contacts carbide scheelite wolframite Vietnam Russia',
levels:{
simple:`Tungsten has the highest melting point of any metal. In chips, it plays a quieter role: it fills the tiny holes that connect transistors to the first layer of wiring, and in memory chips it forms the electrodes that select a cell.

The tungsten used in fabs is tiny in amount, but it comes from the same mines that serve tools, drills and military hardware, where much more is used.

China mines about four-fifths of the world's tungsten and, in February 2025, put export controls on some tungsten products.`,
grad:`### Supply chain
- **Ore:** scheelite (CaWO₄) and wolframite ((Fe,Mn)WO₄), concentrated by gravity/ flotation; mines in China (Jiangxi, Hunan), Vietnam (Nui Phao), Russia, Bolivia, Rwanda, Austria (Mittersill), Spain, Portugal.
- **Processing:** concentrate → APT (ammonium paratungstate) → tungsten oxide → tungsten powder (H₂ reduction) → carbide, metal, mill products. **China ~80% of mine output and most processing** (USGS est.).
- **Demand:** cemented carbide tools (~55–60%), steels/ alloys, mill products, and military kinetic penetrators; **semiconductors are a few percent or less**.

### Chip uses
- **WF₆ for CVD/ALD** contacts, vias, bit lines and 3D-NAND word lines ([[wf6-tungsten-chemistry]]).
- **Sputtering targets:** W, W–Ti, W–Si ([[sputter-targets]]).
- **Tool parts:** tungsten carbide, W filaments (lamps, implanters, ion-source arc chambers), tungsten in EUV-adjacent parts and radiation shielding.

### 2025 developments
China's Announcement 10 (effective Feb 4, 2025) placed tungsten products, along with tellurium, bismuth, molybdenum and indium-compound items (indium phosphide and precursors, not indium metal), under export licensing. APT and tungsten prices rose sharply in 2025 (reported). Western projects (Almonty's Sangdong in Korea; Masan's Nui Phao; US/ Canada/ Australia restart plans) aim to diversify.

### Substitution
Mo, Ru, Co in interconnect; no substitute for tungsten carbide cutting tools. For fabs, the issue is the precursor chain (W → WF₆) and supplier qualification.### Price and policy context
Tungsten is a small, price-volatile market (~80 kt/yr contained metal) with APT as the benchmark intermediate. In 2025, APT prices rose to multi-year highs amid Chinese mining quota tightening, the Feb 2025 export controls, and strong demand from defence and carbide tools (reported). Western sources include the Sangdong mine (Korea), Mittersill (Austria), and projects in the US, Portugal and Spain; most are 2026–2030 ramp stories.

### Semiconductor exposure
Because chip use is a small fraction of tungsten demand, fabs are price-takers: they care about **purity** (U/Th, Fe, Mo, Na) and traceability for WF₆ and sputtering targets rather than volume. The most exposed segments are the WF₆ makers and target manufacturers, who source tungsten powder and APT, much of it Chinese. Many have started qualifying non-Chinese powder and recycled tungsten.`,
deep:`### Why tungsten for plugs
W has high melting point (3,422 °C), low diffusivity of Cu/ Al in it, low electromigration and good step coverage by CVD, and a thermal expansion (4.5 ppm/K) near Si (2.6 ppm/K), unlike Cu (17). Its resistivity (5.3 µΩ·cm bulk) is 3× Cu; at a 10 nm linewidth, with a 1–2 nm TiN barrier (high resistivity ~200 µΩ·cm) taking a large fraction of cross-section, contacts become resistance-limited:

$$ R_{contact}\\approx \\rho_{eff}\\frac{L}{A},\\quad A=(w-2t_b)(h-t_b) $$

so every nm of barrier is a significant penalty, motivating barrier-free Mo/Ru and fluorine-free W ([[wf6-tungsten-chemistry]]).

### Supply economics
Tungsten supply is ~80–85 kt/yr (W content), consumption depends on tool-steel demand; APT price swings of 2× in a year are common. Concentration data: China ~80% of mine output but its annual mining quotas (the first 2024 batch was reported at ~58 kt of concentrate) shape supply; Chinese environmental and quota policies constrain output, so even absent export controls, price volatility is structural.

### Frontier
- **Recycled tungsten** (carbide scrap) supplies ~30% of tungsten consumption (est.) and is a hedge.
- **Chinese-licensing exposure of semiconductor-grade WF₆ and W targets** is indirect, as the controls cover tungsten oxides, carbide powders and APT-type products.
- **Open problems:** timeline for Western mine ramps (3–5+ years), and fab qualification of non-Chinese W powder for 6N targets.

### Purity pathway
Tungsten for WF₆ is made from high-purity APT by calcination to WO₃, hydrogen reduction to W powder, and, for WF₆, fluorination at 300–400 °C, then distillation (WF₆ boils at 17.1 °C, easily separated from MoF₆ at 34 °C and other fluorides). Chemically, molybdenum is the most difficult impurity because it tracks tungsten through APT, and the Mo specification of semiconductor-grade WF₆ is of the order of ppb to ppm depending on application. For sputtering targets, tungsten powder is pressed and sintered (HIP) to >99% density and 5N–6N purity, and the consolidation process controls grain size and oxygen. Each step has few qualified sources, so mineral controls translate to qualification issues even when absolute supply is adequate.`},
policy:{
who:`Mine/ processing: China (~80%), Vietnam (Masan Nui Phao), Russia, Bolivia, Rwanda; Western/ allied: Global Tungsten & Powders (Plansee group, US), Wolfram Bergbau (Sandvik; Austria), Almonty (Sangdong, Korea), Plansee; Japan's A.L.M.T. (Sumitomo Electric).`,
choke:`Concentration of ore, APT and powder in China; fab exposure indirect through WF₆, targets, and tool parts.`,
china:`China set export controls on tungsten items on Feb 4, 2025 (Announcement 10), which remained in force when other measures were suspended in Nov 2025 (as reported).`,
controls:`MOFCOM Announcement 10 of 2025: tungsten, tellurium, bismuth, molybdenum, indium items; Jan 6, 2026 Announcement 1 added a Japan military end-use ban naming tungsten and molybdenum among items (as reported).`}
});

N({id:'tantalum', parent:'critical-minerals', ord:3, title:'Tantalum', short:'Tantalum barriers keep copper from poisoning silicon; the metal comes from conflict-prone mines in Central Africa, Brazil and Nigeria.', tags:'tantalum Ta TaN barrier liner capacitors coltan DRC Rwanda Brazil Global Advanced Metals conflict minerals TaC coating',
levels:{
simple:`Copper wires are used on chips, but copper atoms would creep into the silicon and kill the transistors. So every copper wire is lined with a very thin barrier, often a few atoms thick, of tantalum and tantalum nitride. Tantalum is dense, stable and does not mix with copper.

Tantalum also makes the tiny capacitors in phones and laptops, and tantalum carbide coats the graphite parts in silicon-carbide crystal growers.

It comes from an ore called coltan, mined in the Democratic Republic of Congo, Rwanda, Brazil and Nigeria, some of it from conflict areas, so buyers must trace where it came from.`,
grad:`### Supply
- **Mining:** ~2,000 t/yr tantalum content (est.), DRC and Rwanda together about half, plus Brazil, Nigeria, Ethiopia, Mozambique, and by-product tantalum from tin slags and lithium/ pegmatite operations (Australia, Canada).
- **Processing:** tantalite concentrate → K₂TaF₇ or Ta₂O₅ → Ta powder/ metal/ ingot. Processors: Global Advanced Metals (US/ Australia/ Thailand), Mitsui Kinzoku, Ningxia Orient (China), and Taniobis (JX group; ex-H.C. Starck tantalum/ niobium).
- **Conflict minerals:** Dodd–Frank §1502 and EU Conflict Minerals Regulation require due diligence for 3TG (tin, tantalum, tungsten, gold); the RMI/ RMAP audit scheme certifies smelters.

### Chip uses
- **Ta/TaN barrier-liner** in copper dual damascene, deposited by PVD/ iPVD ([[pvd]], [[damascene]], [[sputter-targets]]). Scaling pushes barrier thickness to ~1–3 nm, and Ru/ Co liners and "barrierless" approaches are replacing Ta at the narrowest lines ([[rc]]).
- **ALD precursors:** TaCl₅, PDMAT (pentakis-dimethylamido tantalum) for TaN and Ta₂O₅.
- **TaC-coated graphite** for SiC PVT growth parts and MOCVD/ epi susceptors (corrosion and Si-vapour resistance): see [[high-purity-graphite]], [[sic-substrates]].
- **Capacitors** and high-k research (Ta₂O₅).

### Risk profile
Not a Chinese-controlled mineral in 2023–2026, but exposure comes from Central African supply volatility and traceability rules; Chinese processing share is large for powders/ capacitors. Price volatility is high due to small market (~ 2,000 t).### Traceability and the conflict-minerals regime
Tantalum ore from artisanal mines in eastern DRC and neighbouring countries has been linked to armed groups, leading to the 3TG regimes (US Dodd-Frank §1502, EU Regulation 2017/821). In response, the supply chain relies on certified smelters under the Responsible Minerals Initiative and on tracking schemes such as iTSCi, and semiconductor makers require conflict-free certification of tantalum targets and precursors. Because tantalum is a small market and a tight-knit chain, traceability audits are as important to chip makers as price, and certified supply can carry a premium.

### Substitutes
Ru and Co liners and barrierless Mo/ Ru metallisation reduce tantalum use at the tightest pitches. Tantalum remains standard for barrier layers at relaxed pitches and in memory peripheries.`,
deep:`### Why TaN is a good barrier
A diffusion barrier must have low Cu solubility and diffusivity and a stable, amorphous or fine-grained microstructure without fast grain-boundary paths. TaN (with N-rich amorphous phases) blocks Cu: failure time scales as

$$ t_f\\;\\propto\\;\\frac{t_b^2}{D_{Cu,eff}},\\qquad D_{Cu,eff}=D_0\\,e^{-E_a/kT}, $$

with an activation energy $E_a$ of order 1–2 eV (est.) for grain-boundary diffusion through nanocrystalline barriers, and thickness $t_b$ of 1–2 nm sufficient only if continuous; for ultra-thin barrier, conformality (ALD) and adhesion with Cu (Ta liner or Co/ Ru) are the limits. In a 20 nm wide, 40 nm tall trench, a 3 nm barrier+liner on three sides consumes roughly a third of the cross-section, raising line resistance by tens of percent over bare Cu, which is the rationale for barrier thinning and alternatives like Ru and Mo ([[rc]], [[em]]).

### Economics
Tantalum metal ~ 200–400 USD/kg; with capacitors the main end use (~ 35–40%), chip use is a small segment. Semiconductor-grade Ta targets (4N5–5N) require ppb U/Th and Fe/Cr/Ni (see [[sputter-targets]]), and cost thousands to tens of thousands of USD per target (est.).

### Frontier
- **Barrier-less Ru and Mo interconnect**, reducing Ta use.
- **Recycling of target scrap.**
- **Open problems:** traceability of sub-ppm contamination (U/Th in Ta from pegmatites), and long-term ASM supply risk for artisanal mining.

### TaC coatings and parts
Tantalum carbide coatings (CVD or sintered) protect graphite in SiC PVT growth and in GaN/ SiC epitaxy where silicon vapour, ammonia and hydrogen would erode SiC coatings. TaC has a melting point of ~3,880 °C, low vapour pressure, and a CTE (6.6 ppm/K) somewhat higher than graphite (4–5), so coating thickness and interlayers manage cracking. Lifetime improvements of a factor of several over SiC-coated parts in SiC epi reactors justify the high price, and this niche has made TaC a strategic growth segment for Japanese suppliers (e.g., Toyo Tanso) and emerging Chinese makers.`},
policy:{
who:`Miners: DRC, Rwanda, Brazil, Nigeria, Ethiopia, Mozambique, Australia; Processors: Global Advanced Metals, Mitsui Kinzoku, Ningxia Orient, Taniobis (JX group). Targets: JX, Honeywell, Tosoh, Materion.`,
choke:`Traceable, low-U/Th Ta supply and a short list of qualified processors.`,
china:`China is a major processor (Ningxia Orient) and consumer; no tantalum-specific Chinese export controls as of 2026 (not found in verified sources).`,
controls:`Dodd–Frank 1502, EU Regulation 2017/821; Rwanda/ DRC trade and conflict dynamics. US/ EU critical-minerals lists include tantalum.`}
});

N({id:'cobalt', parent:'critical-minerals', ord:4, title:'Cobalt', short:'Cobalt appears in chip liners, caps and MRAM stacks, but battery demand and DRC export quotas set its supply.', tags:'cobalt Co DRC export quota Indonesia China refining liner cap contact MRAM MTJ CoFeB battery',
levels:{
simple:`Cobalt is a silvery metal best known from batteries, but chips use it too. In some chips, it lines or caps the copper wires so they last longer, and it can fill the tiniest contacts where copper struggles. In magnetic memory (MRAM), thin films of cobalt-iron-boron store the data.

Chipmakers use very little. Almost all cobalt goes to batteries, so the price and supply follow electric-vehicle demand.

About 70% is mined in the Democratic Republic of Congo, and about three-quarters of it is refined in China. In 2025, Congo banned and then limited cobalt exports to prop up prices.`,
grad:`### Supply
- **Mining:** DRC ~70% of world mine output (2023–2024), Indonesia rising (~10%, from nickel laterite by-product), Russia, Australia, Philippines. Mostly a by-product of copper (DRC) and nickel (Indonesia).
- **Refining:** **China ~75–80%** of refined cobalt; Finland (Kokkola), Belgium (Umicore), Canada and Japan are small.
- **DRC policy:** export ban (from Feb 2025) followed by quotas starting Oct 2025 (reported ~18 kt for Q4 2025, ~96 kt/yr for 2026–27), pushing prices up (as reported).

### Chip uses
- **Cu interconnect liners/ caps:** CVD Co liner and cap layers improve electromigration lifetime and fill ([[em]], [[damascene]]).
- **Contacts and local interconnect:** Co fill (Intel 10 nm used Co M0/M1) as W alternative ([[mol]]).
- **Cobalt silicide** (CoSi₂) in older nodes.
- **MRAM:** CoFeB free/reference layers in MTJ ([[memory]]).
- **Targets** and ALD/CVD precursors (CCTBA, Co₂(CO)₈, amidinates).

### Risk
For fabs, cobalt is a small and substitutable input (Ru, Mo, W, Cu), so the risk is moderate: price-volatile, supply-concentrated in DRC and Chinese refining; chip demand is <1% of the total. The real vulnerability is precursor availability and traceability (DRC artisanal mining).### Price and supply dynamics
Cobalt prices swing widely because supply is a by-product of copper and nickel mining and demand is dominated by batteries (~70%+). DRC output surged in 2022–2024 and prices collapsed to multi-year lows, which led DRC to ban exports in February 2025 and then introduce quotas from October 2025 (reported); prices recovered but remain volatile. Indonesian mixed-hydroxide precipitate (MHP) from nickel HPAL adds new supply, mostly processed in China.

### Semiconductor sourcing
Semiconductor-grade cobalt is a tiny, purified fraction made from refined metal or sulphate by additional purification, and CVD/ALD precursors (organometallic) are specialty chemicals. Fabs have concerns about traceability and quality rather than volume: sourcing from certified refineries (e.g., Umicore in Belgium, Sumitomo Metal Mining, the Kokkola refinery in Finland) and recycling streams is standard. The key technology risk is adoption trajectory: if Ru/ Mo displace Co in MOL and barrier layers, chip demand for cobalt may flatten.`,
deep:`### Why Co for the narrowest lines
Cobalt has a shorter electron mean free path than Cu, which makes its thin-film resistivity degradation less severe at small widths. In the size-effect regime, resistivity $\\rho(w)=\\rho_0\\,[1+C\\,\\lambda/w]$ where the ratio of $\\rho_0\\lambda$ (Gall's figure of merit) is lower for Co/ Ru/ Mo than for Cu, so below ~15 nm width a barrierless Co line can be less resistive than a Cu line plus barrier. Co also has much better electromigration resistance because of its higher activation energy for grain-boundary and interface diffusion (cohesive energy 4.4 eV vs 3.5 eV for Cu), and strong adhesion (Co wets Cu), improving EM lifetime several-fold when used as a cap. ($t_{50}\\propto j^{-2}\\,e^{E_a/kT}$ in Black's equation, so higher $E_a$ by 0.1–0.3 eV yields large lifetime multipliers.)

### Magnetic role
In MTJs, the tunnelling magnetoresistance $TMR=\\dfrac{R_{AP}-R_P}{R_P}=\\dfrac{2P_1P_2}{1-P_1P_2}$ (Jullière) depends on spin polarisation $P$ of the ferromagnet/ MgO interface; CoFeB gives $P\\approx0.5$–0.7 after crystallisation by annealing (boron diffuses out), enabling TMR of ~100–200%+ at room temperature.

### Supply frontier
- **DRC quotas** introduce policy risk for Western users; **Indonesian HPAL** (high-pressure acid leach) increases supply; Chinese refiners dominate conversion of intermediates.
- **Substitution** by Ru/ Mo in interconnect and non-Co battery chemistries (LFP) is reducing demand pressure.
- **Open problems:** traceability and sustainable artisanal supply; Co precursor purity (metal-organic) and cost.

### Electromigration and Black's equation
Electromigration lifetime follows Black's equation,

$$ t_{50}=A\\,j^{-n}\\,e^{E_a/k_BT} $$

with $n\\approx1$–2 and activation energy $E_a$ that depends on the dominant diffusion path (Cu surfaces and interfaces ~0.8–1.0 eV, Cu grain boundaries ~1.0 eV, Cu–Co interface higher). Raising $E_a$ by 0.1 eV at an operating temperature of 105 °C multiplies lifetime by $e^{0.1/(8.617\\times10^{-5}\\times378)}\\approx e^{3.07}\\approx 22$, a spectacular gain that explains why a thin Co cap (a few nm) was adopted widely at 10–7 nm class nodes. The interface between cap and Cu dominates EM, so Co's role is as a diffusion-path blocker as much as a conductor.`},
policy:{
who:`Mining: Glencore, CMOC (DRC), ERG, plus Indonesian nickel operators; refining: Huayou, GEM, CMOC and other Chinese refiners; Umicore, Jervois (Kokkola), Sumitomo.`,
choke:`DRC mine concentration plus Chinese refining; small semiconductor segment has little influence.`,
china:`China refines ~75–80% of cobalt and finances DRC mining (CMOC, others); it announced controls on battery cathode/ anode items in Oct 2025 (Ann. 58; suspended).`,
controls:`DRC export ban and quotas (2025–2027, as reported); US/ EU critical-material policies; no direct Chinese cobalt metal controls verified here.`}
});

N({id:'rare-earths-semis', parent:'critical-minerals', ord:5, title:'Rare earths in semiconductor supply chains', short:'Rare earths enter fabs as magnets in motors, yttrium chamber coatings, ceria CMP abrasive, scandium in RF filters and lasers.', tags:'rare earths yttrium scandium cerium neodymium dysprosium terbium magnets Y2O3 coating ceria CMP AlScN erbium laser China export controls Announcement 18 61',
levels:{
simple:`Rare earths are 17 similar metals with unusual magnetic, optical and chemical properties. Chip factories use them in surprising places.

Magnets made with neodymium drive the ultra-precise motors that move the wafer stage in scanners. Yttrium oxide coats the inside of plasma chambers so the plasma doesn't eat them. Cerium oxide is the polishing grit that flattens glass layers on wafers. Scandium makes the radio filters in phones work at 5G frequencies. Erbium and ytterbium dope the lasers and fibre amplifiers in data-center optical links.

China separates about 90% of the world's rare earths, so its export rules matter even for tiny quantities.`,
grad:`### Where REEs show up
| Element | Use | Chip chain |
|---|---|---|
| **Y** (yttrium) | Y₂O₃/ YF₃/ YOF plasma-resistant coatings; YSZ ceramics; Y-doped HfO₂ | etch/ CVD chamber parts, ALD chambers |
| **Ce** | CeO₂ abrasive | STI/ oxide CMP ([[cmp-slurries-pads]]) |
| **La, Lu, Y** | high-k dipole layers (La₂O₃) for V_t tuning; LaB₆ emitters; scintillators (LYSO) | HKMG ([[hkmg]]), e-beam, inspection |
| **Nd, Pr, Dy, Tb, Sm** | NdFeB and SmCo magnets in motors, actuators, vacuum pump motors, VCMs | wafer stage, robots, HDD |
| **Sc** | AlScN piezoelectric films (BAW filters), Sc-doped AlN FeRAM | RF filters, MEMS |
| **Er, Yb** | fibre amplifiers (EDFA), Yb fibre/ disc lasers | data-center optics ([[network]]), laser processing |
| **Nd** | Nd:YAG lasers | marking, annealing, dicing |
| **Eu, Tb** | phosphors | displays, LEDs |

### China's position
Roughly **60–70% of mining, ~90% of separation/ refining, ~90%+ of sintered magnets** (IEA/ USGS-type est.). Heavy REEs (Dy, Tb, Y, Lu) are separated almost exclusively in China, using ion-adsorption clays in southern China and Myanmar.

### Controls (see [[china-export-controls-timeline]])
- Apr 4, 2025: Announcement 18: seven medium/heavy REEs (Sm, Gd, Tb, Dy, Lu, Sc, Y) and magnets: licences needed; **still in force**.
- Oct 9, 2025: Announcements 56/57/61/62: more REEs (Ho, Er, Tm, Eu, Yb), equipment, technology, and an extraterritorial rule for foreign-made products with Chinese-origin REE content; with case-by-case review for advanced-chip applications (14 nm and below, 256-layer memory) as announced. **Suspended** Nov 2025 to Nov 10, 2026; MOFCOM extended the suspension to Jan 10, 2027 on Nov 9, 2026.
- Yttrium oxide shortages and price spikes were reported in late 2025–2026, hitting coating suppliers (reported).

### Alternatives
Recycling, yttrium-free coatings (Al₂O₃, AlN, YAG variants), Ce-free abrasives for some CMP, and non-magnet motors; new mining/ separation (MP Materials, Lynas, Iluka, Solvay, Neo Performance) with price floors and subsidies.`,
deep:`### Why Y₂O₃ in plasma chambers
Fluorine-containing plasmas (NF₃, CF₄) attack Al₂O₃ and quartz, generating particles and AlF₃. Y₂O₃ and YF₃ form stable fluorides with low volatility and high erosion resistance. The sputter yield threshold for Y₂O₃ is higher (surface binding energy; bond strength Y–O ~7.2 eV vs Al–O ~5.3 eV), giving erosion rates ~ 3–10× lower than Al₂O₃ under comparable ion flux. Coatings are applied by plasma spray, aerosol deposition, or ALD/ PVD; thickness 50–300 µm for spray. The consumption per chamber is small (kg-scale per year, est.) but critical, because chamber lifetime and particle defectivity depend on it. Erosion scales as ion flux times sputter yield, and the stable surface fluoride layer lowers the yield.



### Magnet physics
NdFeB energy product $(BH)_{max}$ up to ~50 MGOe but with Curie temperature ~310 °C: Dy/Tb added (~2–8 wt%) to boost coercivity at elevated temperature via anisotropy field $H_A$ ($\\mathrm{Dy_2Fe_{14}B}$ has $H_A\\approx 15$ T vs 7 T for Nd₂Fe₁₄B), and grain-boundary diffusion process reduces heavy-REE need to <1%. Scanner wafer stages often use Lorentz-force planar motors where magnet strength sets the stage force and heat dissipation; SmCo options with higher temperature stability exist, but SmCo is also in China's April 2025 list.

### Scandium
AlScN's piezoelectric coefficient $d_{33}$ rises from ~5 pC/N for AlN to roughly 12–25+ pC/N at 20–40% Sc (est.), raising the electromechanical coupling $k_t^2$ and enabling wider-band BAW filters for 5G/ 6G; also ferroelectric AlScN for memory (FeRAM/ FeFET). Supply of Sc is tiny (~tens of tonnes/yr, by-product of titanium/ zirconium/ uranium and Rio Tinto's Quebec plant), so any control is high-leverage.

### Frontier
- **Non-Chinese heavy-REE separation** (Lynas Malaysia Dy/ Tb, MP/ Noveon/ Solvay, Energy Fuels), with US DoD support (2025 MP Materials agreement with equity and a price floor, as announced).
- **Y-free coating research and yttria recovery.**
- **Open problems:** yttrium and scandium supply diversification; recycling of magnets from tools; clarity on the regime for 'extraterritorial' rules after the suspension.

### Magnet figure of merit
The energy product of a permanent magnet is bounded by

$$ (BH)_{max}\\le\\frac{J_s^{2}}{4\\mu_0} $$

where $J_s$ is the saturation polarisation. For Nd₂Fe₁₄B with $J_s\\approx1.61$ T this ideal limit is ~515 kJ/m³ (~65 MGOe), compared with the ~50 MGOe of the best commercial grades, and a samarium–cobalt magnet gives ~30 MGOe but maintains properties up to 300+ °C. In applications where heat and compactness matter, such as precision stages and vacuum-compatible actuators, heavy rare earths (Dy, Tb) are used to keep coercivity at temperature. This makes the heavy-REE controls (Dy, Tb, Sm in April 2025's list) disproportionately important compared with their small volumes.`},
policy:{
who:`Mining: China (Northern Rare Earth, China Rare Earth Group), MP Materials (US), Lynas (Australia/ Malaysia), Iluka, Myanmar and Laos ion-clay mines. Separation: China ~90%; Lynas, Solvay (La Rochelle), Neo (Estonia), Energy Fuels, Iluka (planned).`,
choke:`Heavy-REE separation and sintered magnet manufacturing; scarce Y and Sc supply for chamber coatings and RF filters.`,
china:`China's licensing for seven medium/heavy REEs since Apr 2025 remains in force; Oct 2025 extensions were suspended (to Nov 10, 2026, then extended on Nov 9, 2026 to Jan 10, 2027).`,
controls:`MOFCOM Announcements 18, 56, 57, 61, 62 of 2025; US responses: DoD–MP Materials deal, Section 232 critical-minerals investigation, stockpile/ price-floor policies (as reported).`}
});

N({id:'high-purity-graphite', parent:'critical-minerals', ord:6, title:'High-purity graphite', short:'Isostatic graphite purified to ppm ash forms the heaters, crucibles and susceptors of crystal growth and epitaxy; China controlled graphite in 2023.', tags:'graphite isostatic high-purity Toyo Tanso Tokai Carbon SGL Mersen Ibiden Entegris Poco silicon carbide coating TaC hot zone susceptor China export control',
levels:{
simple:`Graphite is the form of carbon in pencil lead, but the graphite in a chip supply chain is something else: blocks pressed from fine powder at enormous pressure, baked at nearly 3,000 °C, and cleaned with chlorine gas until only a few parts per million of impurities remain.

It is the ideal furnace material: it doesn't melt, doesn't release much contamination, and gets stronger when hot. Crystal growers use it for heaters and crucible holders; silicon carbide crystals grow inside graphite crucibles; chip-making reactors use graphite plates coated with silicon carbide to carry wafers.

Only a few companies in Japan, Europe and the US, and a growing set in China, can make it.`,
grad:`### Manufacture (isostatic graphite)
1. Coke → fine grinding (~10–20 µm) with pitch binder.
2. **Cold isostatic pressing** (100–200 MPa) → isotropic green block.
3. Baking (~1,000 °C) and **impregnation/ re-baking** for density; graphitisation at ~2,800–3,000 °C.
4. **Halogen purification** at ~2,000–2,500 °C (Cl₂/ halocarbons) to remove metals as volatile chlorides: ash <5–20 ppm, individual metals ppb-ppm.
5. Machining and, for epi/ MOCVD/ SiC parts, **CVD SiC or TaC coating**.

### Uses in the semiconductor chain
- **CZ hot zone:** heaters, crucible susceptors, heat shields ([[graphite-hot-zone]]).
- **SiC PVT:** crucible, insulation, TaC-coated parts ([[sic-substrates]]).
- **Epitaxy and MOCVD:** SiC-coated susceptors/ wafer carriers (Si epi, SiC epi, GaN MOCVD: [[epitaxial-wafers]], [[gan-substrates]]).
- **Ion implant** and plasma parts (beam-line liners, apertures), EDM electrodes, sintering moulds, graphite furnaces.

### Market
Toyo Tanso, Tokai Carbon, Ibiden (Japan), SGL Carbon (Germany), Mersen (France), Schunk (Germany), Entegris/ POCO (US), and Chinese producers expanding quickly (e.g., Fangda Carbon, est.). Japan makes a large share of the high-end (semiconductor) isostatic graphite (est.).

### China's controls
On Oct 20, 2023 (effective Dec 1, 2023) China began licensing exports of **high-purity, high-strength, high-density artificial graphite** and natural flake/ spherical graphite; Dec 2024 added stricter end-user review for dual-use graphite to the US; Oct 2025 battery/graphite-anode controls (Ann. 58) were suspended Nov 2025 to Nov 2026. See [[china-export-controls-timeline]].

### Distinction
Battery anode graphite (natural flake, synthetic) is a much larger and Chinese-dominated market (~90% of anode material), separate from isostatic semiconductor graphite, which is smaller, with a more diverse (Japan/ EU/ US) supplier base but upstream coke and pitch dependencies.`,
deep:`### Purification physics
Metal impurities in graphite (Fe, V, Ti, Ni, Ca, B) sit in pores and as carbides. Halogen treatment at high temperature forms volatile halides ($\\mathrm{FeCl_3}$, $\\mathrm{VCl_4}$, $\\mathrm{TiCl_4}$, $\\mathrm{BCl_3}$) that diffuse out through open porosity. The purification time scales as diffusion through the pore network: $t\\propto L^2/D_{eff}$ with $D_{eff}=D_{gas}\\,\\varepsilon/\\tau$, where $\\varepsilon$ is open porosity and $\\tau$ tortuosity, so large blocks (hot-zone parts of >600 mm) need days at temperature, and the final ash is limited by boron, which forms strong B–C bonds (substitutional in graphite lattice, up to 2.3 wt% solubility) and is not volatilised easily. Boron is critical for silicon p-type contamination ([[polysilicon-purity-11n]]): graphite parts in hot zones shed B and Al at ppb levels into the melt via SiO/CO transport.

### SiC and TaC coatings
SiC CVD coatings (from MTS, CH₃SiCl₃/H₂) at ~1,200–1,400 °C seal porosity, reducing particle and gas release; CTE matching of graphite (4–5 ppm/K) and SiC (4.5 ppm/K) avoids cracking. TaC coatings (melting 3,880 °C) survive Si vapour and ammonia at SiC PVT and GaN MOCVD temperatures (>2,000 °C), reducing carbon inclusions in the growing crystal.

### Frontier
- **Larger graphite blocks and C/C composite hot zones for 300 mm CCZ and SiC 200 mm boules.**
- **Recycling of used hot-zone graphite (re-purification)**.
- **Chinese domestic isostatic graphite** scaling to meet semiconductor and PV hot-zone needs, with purity validated by Chinese wafer makers (est.).
- **Open problems:** boron content and consistent sub-ppm ash for large parts; price and supply of needle-coke/ pitch; allocation to semiconductor segments under licensing.

### Time to purify a large block
Treating a graphite block of half-thickness $L$ as a slab with effective gas diffusivity $D_{eff}=D_{gas}\\varepsilon/\\tau$, the characteristic purification time is

$$ t\\approx\\frac{4L^2\\,\\tau}{\\pi^2\\,D_{gas}\\,\\varepsilon} $$

For $L=0.15$ m, $\\varepsilon\\approx0.15$, $\\tau\\approx3$ and $D_{gas}\\sim1\\ \\mathrm{cm^2/s}$ at purification conditions, the diffusion time is under an hour, but the rate-limiting steps in practice are volatilisation kinetics of metal carbides and re-adsorption, so cycles run for tens of hours with chlorine-bearing gas flushes. The result is controlled ash of <5 ppm for semiconductor grades; every doubling of block size roughly quadruples the diffusion time, which is part of why very large parts (>800 mm) are limited to a few suppliers.`},
policy:{
who:`High-purity isostatic graphite: Toyo Tanso, Tokai Carbon, Ibiden (Japan); SGL (Germany); Mersen (France); Schunk; Entegris POCO (US); Chinese entrants. Anode graphite: China ~90%+ of processing.`,
choke:`Large, ultra-low-ash blocks (CZ and PVT hot zones) and SiC/ TaC coating lines; few suppliers pass wafer-maker qualification.`,
china:`China dominates natural and synthetic graphite production (~75–80% of natural mine output, >90% of anode), and is expanding isostatic capacity; it imposed export licensing in Dec 2023.`,
controls:`MOFCOM Announcement 39 of 2023 (effective Dec 1, 2023): graphite items; Announcement 46 of 2024 (stricter dual-use graphite reviews for the US; suspended to Nov 27, 2026, reportedly extended to Jan 27, 2027); Announcement 58 of 2025 (anode materials; suspended to Nov 10, 2026, then extended to Jan 10, 2027).`}
});

N({id:'china-export-controls-timeline', parent:'critical-minerals', ord:7, title:'China\'s critical-mineral export controls, 2023–2026', short:'Licensing began with Ga/Ge in 2023 and escalated to rare earths and an extraterritorial rule in 2025, then was paused by a US-China truce.', tags:'China export controls timeline gallium germanium graphite antimony tungsten rare earths MOFCOM announcement 61 suspension truce Busan Japan',
levels:{
simple:`Starting in 2023, China began requiring licences to export certain minerals that chipmakers and defence industries depend on. It began with gallium and germanium, then added graphite, antimony, tungsten and several rare earths.

In December 2024 China banned shipments of some of these to the United States, and in October 2025 it announced much broader rules, including one that would reach products made abroad with Chinese materials. After a US–China summit in late 2025, many of the newest rules were put on hold for a year, while the older licensing system stayed in place.

The result: the controls are a tap that can be tightened or loosened.`,
grad:`### Timeline (dates as announced)
| Date | Measure | Items | Status (late 2026) |
|---|---|---|---|
| Jul 3, 2023 (eff. Aug 1) | MOFCOM/GAC Ann. 23 | **Ga, Ge** metals and compounds | Licensing in force |
| Oct 20, 2023 (eff. Dec 1) | Ann. 39 | **Graphite** (high-purity artificial, natural flake/ spherical) | Licensing in force |
| Dec 21, 2023 | Technology export catalogue revision | REE extraction/ separation and magnet-making technologies | Prohibited/ restricted |
| Aug 15, 2024 (eff. Sep 15) | Ann. 33 | **Antimony** | Licensing in force |
| Dec 3, 2024 | Ann. 46 | Ban on Ga, Ge, Sb, superhard materials **to the US**; stricter graphite end-use review | Art. 2 suspended Nov 9, 2025 to Nov 27, 2026; reportedly extended (Nov 24-25, 2026) to Jan 27, 2027; Art. 1 (ban on US military end users) in force |
| Feb 4, 2025 | Ann. 10 | **W, Te, Bi, Mo, In** items | In force |
| Apr 4, 2025 | Ann. 18 | **Sm, Gd, Tb, Dy, Lu, Sc, Y** and magnets | In force (not suspended) |
| Oct 9, 2025 | Ann. 55, 56, 57, 58, 61, 62 | Superhard/ synthetic diamond; REE equipment; Ho, Er, Tm, Eu, Yb; battery/ graphite-anode items; **extraterritorial REE rule**; REE technology | Suspended Nov 7, 2025 to Nov 10, 2026; extended Nov 9, 2026 to Jan 10, 2027 |
| Jan 6, 2026 | Ann. 1 of 2026 | Ban on dual-use exports to Japanese military end users/ uses (named: W, Mo, SmCo/ NdFeB magnets etc., as reported) | Immediate effect |
| Nov 9, 2026 | MOFCOM announcement | Suspension of the Oct 9, 2025 measures extended to Jan 10, 2027 | Suspended |
| Nov 24-25, 2026 | MOFCOM decision (reported) | Ga/Ge/Sb/superhard suspension (Ann. 46 Art. 2) extended two months to Jan 27, 2027 | Suspended (as reported) |

### Mechanics
- Licences, not bans: exporters apply to MOFCOM, end-user documentation and end-use certificates required; approval time (45 working days nominal) gives leverage through delay.
- **Extraterritorial rule (Ann. 61):** foreign-made items containing ≥0.1% Chinese-origin heavy-REE by value would need a licence, with case-by-case review of advanced-chip uses (14 nm and below, 256-layer memory, as announced). Suspended.
- **Context:** the measures followed US controls on chips/ tools (Oct 2022, 2023, Dec 2024, Jan 2025) and the Entity List/ 50% affiliates rule (Sep 2025); a Busan summit (Oct 30, 2025) led to the November 2025 truce.

### Effects
Exports of Ga, Ge, Sb to the US fell to near zero after Dec 2024 (reported); Rare-earth magnet exports fell sharply in Apr–May 2025 and recovered with licences; prices outside China rose at premiums to Chinese domestic prices.`,
deep:`### Why licensing is a strong lever
For a licence regime with approval-time distribution $f(t)$ and a buyer's inventory $\\tau$, the probability of a stock-out is $P(t>\\tau)$; if the regulator can shift $f(t)$ without formal denial, it adjusts pressure continuously. For Ga/ Ge with $\\tau\\sim$ weeks-to-months, even a 2–3 month licence delay is binding. The *information* effect is also strong: licence applications require disclosure of end users and volumes, so the regulator builds a map of Western demand.

### Legal architecture
The measures rest on the Export Control Law (2020), the Dual-Use Items Export Control Regulations (Dec 2024), and the Foreign Trade Law, and mirror US (EAR/ FDPR) practice, notably the extraterritorial 0.1% de minimis concept (cf. US Foreign Direct Product Rule and 25% de minimis for some items). Dual-use list items carry HS codes and may be added by MOFCOM/ GAC announcement with immediate or 30-day effect.

### Game-theoretic reading
The sequence 2023→2026 resembles a calibrated escalation ladder: (1) minor metals that are cheap for China to restrict but costly for users, (2) a bilateral ban on one counterparty, (3) a broad, extraterritorial threat, (4) suspension in return for concessions, with the baseline licensing infrastructure retained. Suspension has a sunset (Nov 2026, extended to Jan 2027), so credibility depends on repeated renewal.

### Open questions
- Whether suspended measures are renewed or reimposed.
- Whether general licences/ 'validated end-user' schemes lower friction.
- Spillover to third countries (Japan, Jan 2026), and to products with Chinese REE content.
- Effect on supply-chain re-shoring investments (see [[mineral-controls-response]]).

### Stock-out probability
Given a licence-processing time $T_{lic}$ (random, set by the regulator's behaviour) and a buyer's inventory cover $\\tau$, the chance of a stock-out is

$$ P_{stock\\text{-}out}=\\Pr(T_{lic}>\\tau)=1-F_T(\\tau) $$

which is large for buyers with weeks of cover and small for buyers with many months. The 2023–2026 experience illustrates this: buyers with long-term contracts and stockpiles (large Western defence primes, Japanese trading houses) saw limited disruption, while smaller consumers faced multi-week delays and price spikes. For the chip industry, inventory cover for most minerals in the supply chain is measured in weeks to months because chip supply chains run lean, which is why a licensing regime with a 45-working-day statutory approval period is binding even without a single refusal.`},
policy:{
who:`China's MOFCOM/ GAC (Customs) administer licences; targets are US, Japanese and allied users; Chinese producers must obtain licences for each export.`,
choke:`Items with >80% Chinese supply share (Ga, REE separation, W, graphite anode) and no inventory buffer.`,
china:`China has used export controls as calibrated, reversible leverage; the legal framework is retained even when specific measures are suspended.`,
controls:`Key instruments: MOFCOM Announcements 23 (2023), 39 (2023), 33 (2024), 46 (2024), 10, 18, 55–58, 61, 62 (2025), 1 (2026). Status reflects MOFCOM announcements and press reports through Nov 26, 2026; MOFCOM notices are the primary source.`}
});

N({id:'supply-concentration-map', parent:'critical-minerals', ord:8, title:'Supply concentration across the materials chain', short:'From quartz to resist, nearly every upstream input has one country or district above 50% share; the table lists the biggest exposures.', tags:'supply concentration HHI quartz polysilicon gallium germanium tungsten rare earths graphite neon helium wafers resist Japan China Spruce Pine',
levels:{
simple:`Follow chipmaking materials upstream and you find the same pattern again and again: a single place supplies most of the world.

The purest quartz comes from a single district in North Carolina. Raw gallium and the processing of rare earths and graphite are mostly Chinese. Photoresists, high-purity acids and many wafers are mostly Japanese. Helium comes from a few gas fields, and until 2022, half the neon came from Ukraine.

This concentration is a result of economics, not conspiracy: it is cheaper to build one big plant, and the chip industry is too small to fund extra capacity. But it makes the chain fragile.`,
grad:`### Concentration table (approximate, est.; see each node for sources and caveats)
| Input | Stage | Largest supplier(s) | Share |
|---|---|---|---|
| High-purity quartz | mining | Spruce Pine (NC) | ~80% (BNEF 2024) |
| Metallurgical silicon | smelting | China | ~87% |
| Polysilicon (all grades) | CVD | China | ~90%+ |
| Electronic-grade polysilicon | CVD | Wacker, Hemlock, Tokuyama | ~majority of non-Chinese EG |
| Silicon wafers | wafering | Shin-Etsu + SUMCO | ~48% (2024 sales) |
| Photoresist (EUV) | formulation | Japan (JSR, TOK, Shin-Etsu, Sumitomo, Fujifilm) | ~90% |
| High-purity HF | purification | Japan (Stella Chemifa, Morita), Korea | high; est. majority of leading-edge grades |
| Gallium (primary) | refining | China | ~99% |
| Germanium (refined) | refining | China | ~60%+ |
| Tungsten | mining/ processing | China | ~80% |
| Rare-earth separation | refining | China | ~90% |
| Sintered REE magnets | manufacture | China | ~90%+ |
| Cobalt | mining / refining | DRC / China | ~70% / ~75–80% |
| Tantalum | mining | DRC + Rwanda | ~half |
| Natural graphite / anode | mining/ processing | China | ~75–80% / ~90%+ |
| Neon (pre-2022) | purification | Ukraine | ~45–54% |
| Helium | production | US + Qatar | ~ two-thirds (est.) |
| EUV scanners | tools | ASML | 100% |

### Reading the table
Concentration alone doesn't determine risk. Key modifiers:
1. **Inventory cover** (HPQ and polysilicon: months; gases: weeks; Ga/Ge: weeks to months).
2. **Substitutability** (HF no, Co yes; ceria partly).
3. **Time to qualify new sources** (resist 12–24 months; wafers 6–18; crucible 12–24).
4. **Geopolitical alignment** of the supplier: Japan/ US/ EU (allied) vs China.

### Policy panels
Each node's policy panel lists producers; the cross-cutting pattern is that *allied-country concentration* (Japan in resists/ wafers/ HF; US in HPQ and helium) creates natural-disaster and policy exposure, while *China concentration* in mineral inputs creates coercion exposure. Mitigation strategies differ accordingly.`,
deep:`### Quantifying concentration
The Herfindahl–Hirschman Index $HHI=\\sum_i s_i^2$ ($s_i$ in %) ranges to 10,000. A market with one supplier at 99% (gallium) has HHI ≈ 9,800; DRC cobalt mining ~5,000; a five-firm wafer industry (illustrative shares 30/25/17/13/12) has HHI ≈ 900+625+289+169+144≈2,100 (moderate). Concentration at *chokepoint stages* matters more than average: the supply chain's effective vulnerability is the product across stages in series; for stages in series with independent failure probabilities $p_k$, the chain failure probability is

$$ P_{fail}=1-\\prod_k (1-p_k\\,s_k^{*}) $$

where $s_k^{*}$ is the share of volume exposed to the single largest failure mode at stage $k$ (e.g., Helene for HPQ, Chinese licensing for Ga). Reducing a single large $s_k^{*}$ is more effective than spreading small ones.

### Why concentration arises
Economies of scale in capital-intensive stages (poly, ASU, refining), learning curves, by-product coupling (Ga/ Al, Ge/ Zn, REE/ iron ore), and environmental/ permitting costs create natural monopolies; policy (Chinese subsidies, Japanese specialty-chem dominance built by decades of process know-how) reinforces them. Semiconductors are a small buyer in most minerals, so they can't underwrite new capacity alone.

### Frontier
Government programmes (US CHIPS/ DoD/ DOE critical-minerals financing; EU Critical Raw Materials Act targets of 10% extraction, 40% processing, 25% recycling, with no more than 65% from a single third country by 2030; Japan JOGMEC stockpiles and support) aim to lower $s_k^*$. Their effect by 2030 is uncertain; the lead times (3–10 years for mines and refineries) exceed the political cycle.

### Sensitivity of the chain
Because stages operate in series, chain availability is the product of stage availabilities; if a single stage with share $s$ in a disrupted region loses a fraction $q$ of output and inventories are exhausted, downstream output falls by $s\\,q$. The worst combination is high $s$, low substitution and thin inventories: gallium (99%, weeks), heavy-REE separation (>90%), and EUV resist (~90% Japan, months). Natural-hazard exposures (Spruce Pine floods, Japanese earthquakes, Taiwanese quakes) and policy exposures (Chinese licensing) are different risk types: hazard risks are short and local and can be insured or hedged with inventory, whereas policy risks are correlated across minerals and can be long, which makes them harder to hedge.`},
policy:{
who:`See individual nodes. Cross-cutting: China (minerals, polysilicon, magnets), Japan (resists, HF, wafers, quartz crucibles, graphite), US (HPQ, helium, EDA/ tools), Netherlands (EUV), Korea (NF₃, HF, memory), DRC (Co, Ta).`,
choke:`Chokepoint = small niche × few qualified suppliers × long qualification × no stock.`,
china:`China has leverage on the mineral side and is building out substitution in resist, wafers, gases and graphite; the allied side retains leverage in tools and EDA.`,
controls:`Tool/ EDA export controls (US/ NL/ JP) versus mineral/ materials controls (China): both sides hold levers; the 2025–2026 suspension reflects mutual deterrence. Values here are estimates compiled from industry and USGS-type sources and should be verified before use in analysis.`}
});

N({id:'mineral-controls-response', parent:'critical-minerals', ord:9, title:'Responses to mineral controls: stockpiles, price floors, recycling', short:'Since 2023, the US, EU, Japan and Australia have funded new mines, refineries, recycling and price floors; results lag the controls by years.', tags:'critical minerals policy stockpile price floor MP Materials Critical Raw Materials Act JOGMEC Section 232 recycling substitution Lynas Alcoa Rio Tinto',
levels:{
simple:`When China began requiring licences for exports, other countries saw how exposed their chip, defence and car industries were. They responded in several ways: opening new mines and refineries, paying companies to build outside China, promising a minimum price so projects can survive Chinese price cuts, stockpiling, and recycling used electronics.

These measures take years to pay off. A mine takes 10 years to open; a refinery, 3 to 5. Meanwhile companies redesign products to use less of the scarce element or to swap it for another one.

So far, supply outside China is growing, but the gap is still large.`,
grad:`### Policy toolkit (as announced)
- **United States:** Section 232 investigation into processed critical minerals (2025); DoD equity and offtake with MP Materials (July 2025: equity stake, NdPr price floor of 110 USD/kg and magnet offtake, as reported); Defense Production Act financing; National Defense Stockpile purchases; Office of Strategic Capital loans; bilateral deals (Australia, Japan, others, Oct 2025) on mineral projects; export-credit finance for gallium and germanium recovery.
- **EU:** Critical Raw Materials Act (2024) benchmarks for 2030: 10% extraction, 40% processing, 25% recycling, and no more than 65% of any strategic raw material from a single third country; strategic projects list; joint purchasing/ stockpile initiatives.
- **Japan:** JOGMEC equity and stockpiles; Lynas heavy-REE investment; Japan Australia–US gallium effort (e.g., Alcoa Wagerup, as announced).
- **Australia, Canada:** processing incentives, strategic reserves.
- **Industry:** dual sourcing, long-term offtake agreements, inventory build, design for recycling.

### Technology responses
| Pressure | Response |
|---|---|
| Ga | recovery from Bayer liquors outside China; GaAs/ GaN scrap recycling; GaN-on-Si over GaN-on-SiC |
| Ge | recovery circuits at zinc smelters and fly ash; fibre/ optic scrap recycling; Ge₂H₆ efficiency |
| W/ Mo | fluorine-free W, Mo/Ru fill; carbide scrap recycling |
| REE | Y-free or low-Y coatings; magnet recycling; reduced-heavy-REE magnets |
| Graphite | domestic isostatic graphite scaling; hot-zone recycling |
| HPQ | alternate deposits, synthetic quartz, better purification |

### Assessment
Diversification has progressed slowest for minor metals and heavy REEs, because projects need price certainty against low Chinese prices, and because qualification of new sources by chip makers takes years. Suspension of controls in Nov 2025 reduced short-term urgency but not the structural exposure.`,
deep:`### Economics of diversification
A refinery of capacity $Q$ built outside China competes against a Chinese producer with lower marginal cost $c_C$. If the Chinese producer can lower price to $p\\approx c_C$, the non-Chinese project with cost $c_W>c_C$ is unviable without a floor $p_f\\ge c_W$ or offtake at a premium. The cost of a price-floor program for an annual market $Q_{total}$ and fraction $f$ of ex-China supply is

$$ \\text{Subsidy}\\;\\approx\\;f\\,Q_{total}\\,(p_f-p_{mkt}) $$

e.g., for NdPr (~100 kt/yr oxide-equivalent market, with a few kt of ex-China supply), a 110 USD/kg floor against a market price of ~60–80 USD/kg costs the government 30–50 USD/kg × volume covered, a modest absolute cost (tens to hundreds of USD million/yr) relative to the downstream value at risk. Hence the political economy favours floors for small, strategic markets (Ga, Ge, Dy/Tb) and less so for bulk minerals.

### Recycling limits
End-of-life recovery is limited by collection and by dispersion: gallium in smartphones is ~ mg per device; recoverable value per tonne of e-waste is low, so recycled supply fraction stays <10–20% without regulation. In-process scrap (GaAs wafer kerf, Ge optics offcuts, tungsten carbide) is far more recyclable and already large for W and Ge.

### Frontier and open problems
- Deployment of **non-Chinese heavy-REE separation** at scale (Dy/ Tb/ Y) by 2027–2030.
- Whether **demand-side substitution** (Mo/Ru fill; Ga-lean device designs) outpaces supply-side projects.
- **Policy durability:** floors and stockpiles require sustained budgets across administrations; suspensions of Chinese measures can reduce political will.
- The competing risk of **overbuilding** if China relaxes controls and floods the market, stranding assets.

### Recovery time versus control cycle
Policy cycles (US administrations 4 years; Chinese suspension windows 1 year) are shorter than project cycles (mines 7–15 years; refineries 3–6; recycling plants 2–4). Investment is therefore exposed to policy reversal: a developer needs revenue certainty over the payback period (~7–10 years), which price floors, offtakes and loan guarantees provide. A design that fixes the floor price for 10 years (as reported for the 2025 MP Materials agreement) transfers price risk to the government and is, effectively, an option sold by taxpayers; evaluating such programmes requires comparing the premium paid with the avoided disruption cost, which is itself uncertain.`},
policy:{
who:`Governments (US DoD/ DOE/ Commerce, EU Commission, Japan METI/ JOGMEC, Australia), miners/ refiners (MP Materials, Lynas, Iluka, Alcoa, Rio Tinto, Metlen, Teck, Umicore), and users (chipmakers, magnet users).`,
choke:`Time: mines and refineries take 3–10 years; qualification by chipmakers adds 1–3 years. Capital: projects need floors/ offtakes to compete with Chinese prices.`,
china:`China can adjust prices and licences to affect the viability of non-Chinese projects; it also invests abroad (e.g., DRC, Indonesia, Myanmar-linked REE) to retain control of supply chains.`,
controls:`Western measures include investment screening, procurement preferences (e.g., FEOC-related provisions), Section 232 and trade remedies, and critical-minerals partnerships. Specific figures above are as reported in 2025 and should be checked against primary sources.`}
});

