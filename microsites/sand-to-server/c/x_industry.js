// x_industry.js: industry economics and geopolitics layer. Figures are as of late 2026; "est." marks estimates.
N({id:'industry',parent:'root',ord:30,title:'Industry & geopolitics',short:'Who builds chips, what it costs, who controls the tools and materials, and why governments care.',tags:'industry economics geopolitics foundry fabless export controls subsidies taiwan',
levels:{
simple:`A chip is a product of two systems at once: physics and money. Making a leading-edge chip takes tools from a handful of companies, materials from a handful of countries, and fabs that cost more than a large power plant. Whoever controls those bottlenecks has leverage, so governments now treat chipmaking as strategic infrastructure.

This branch explains the business models (who designs, who manufactures), the economics (why a fab costs tens of billions and why yield is everything), and the politics (export controls, subsidies, Taiwan, and the minerals China supplies).`,
grad:`### The layer on top of the process flow
Everything in the physical flow ([[fab|the fab]], [[litho|lithography]], [[yield|yield]]) sits inside an economic structure with four defining features:

1. **Extreme fixed cost.** A leading-edge fab costs roughly USD 20-30B+ (est.) and equipment depreciates in about five years, so cost per wafer is dominated by capital charge and utilization. See [[fab-capex]], [[fab-depreciation]], [[fab-utilization]].
2. **Yield as the profit lever.** Cost per good die is wafer cost divided by dies per wafer times yield. See [[ymodel-die-cost]] and [[ymodel-poisson]].
3. **Concentration.** One foundry (TSMC) makes the large majority of leading-edge logic, one firm (ASML) makes all EUV scanners, and three firms make nearly all DRAM. See [[ind-players]], [[ind-equipment]], [[ind-taiwan]].
4. **State involvement.** Export controls ([[ind-controls]]), counter-controls on materials ([[ind-china-counter]]) and subsidies ([[ind-subsidies]]) now shape where fabs are built and what they can make.

### Reading the layer
- Business models: [[ind-models]]
- Economics of scaling: [[ind-moore]]
- Companies and roadmaps: [[ind-players]]
- Memory cycles: [[memory-cycle]]
- People and environment: [[ind-talent]], [[ind-env]]

### Orders of magnitude (2025-26, approximate)
- Global semiconductor sales: roughly USD 700-800B in 2025 (WSTS-type tallies), with 2026 forecasts higher on AI demand; memory and AI logic are the fastest-growing segments.
- Wafer-fab equipment: ~USD 110-125B per year; one company's capex (TSMC, USD 60-64B planned for 2026, buildings included) is roughly half of that.
- A single EUV scanner: USD 200M+; the whole EUV installed base is a few hundred machines, all from ASML.
- Government commitments announced since 2020: several hundred billion USD across the US, EU, Japan, Korea, India and China (est.; programs overlap and definitions differ).

### Three clocks
Process engineers work on a clock of weeks (yield excursions) to months (ramp). Fab builders work on a clock of years (2-3 years from groundbreaking to first wafers). Policymakers work on a clock of quarters (rules and suspensions that expire within a year). Most apparent contradictions in the news come from mixing these clocks: a subsidy announced today cannot change the supply of 2 nm wafers before about 2029.`,
deep:`### A compact model of the industry
Let a fab have installed capacity $C$ (wafer starts per month), utilization $u$, wafer price $p$, variable cost $v$ per wafer and annualized capital charge $K$. Operating profit per year is

$$\\pi = 12\\,u\\,C\\,(p - v) - K$$

with $K = \\delta I + r I$ for investment $I$, depreciation rate $\\delta \\approx 0.2$ (five-year equipment life) and cost of capital $r$. Because $K$ is large and $v$ small relative to $p$, profit is extremely sensitive to $u$ and to $p$ (pricing power from technology leadership). That structure explains most of the industry: consolidation (few can fill a USD 30B fab), the foundry/fabless split ([[ind-models]]), cyclicality in memory where $p$ collapses when capacity overshoots ([[memory-cycle]]), and the strategic value of the node leader whose $p$ stays high.

### Why geopolitics attaches here
Three properties make the sector a policy target. (i) Dual use: advanced logic and memory enable AI training and military computing. (ii) Chokepoints: several steps have one or two suppliers (EUV, EDA for the most advanced nodes, photoresists, some gases and minerals). (iii) Geographic concentration of leading-edge manufacturing in Taiwan and of advanced memory in Korea, while the largest equipment demand and much critical-mineral supply is in China. Each policy instrument targets one of these: controls restrict access to capability, subsidies relocate capacity, and countermeasures exploit upstream supply dominance.

### Caveat on data
Market shares and costs here come from company filings and trade-press syntheses (TrendForce, SEMI, TechInsights summaries). Where the primary source is a paywalled analyst estimate, the text says "est." and gives ranges.

### Units of analysis
Three units recur in this branch: the **node generation** (cost, density and yield move together, see [[moore-cost-transistor]]), the **fab** (fixed cost and utilization, see [[fab-utilization]]) and the **firm** (anchor customers and pricing power, see [[ind-players]]). A fourth, the **jurisdiction**, matters for policy: controls and subsidies are applied by states, while the supply chain crosses many borders, so policies act on a network whose most connected nodes (Taiwan, the Netherlands, Japan, Korea, the US) are few.`}});

N({id:'ind-models',parent:'industry',ord:0,title:'Foundry, IDM and fabless models',short:'Who designs and who manufactures: why the industry split into fabless designers and pure-play foundries.',tags:'foundry idm fabless business model pure-play tsmc intel samsung',
levels:{
simple:`Early chip companies did everything: design, factory, and sale. Those are integrated device manufacturers (IDMs). As fabs got absurdly expensive, a new model appeared: "fabless" companies design chips and pay a foundry to make them. Think of an author (fabless) and a printing house (foundry).

The split lets many design companies share one factory's cost. It also means a few foundries, above all TSMC, became essential to almost every advanced chip, from phone processors to AI accelerators.

The result is a division of labor that rewards specialists: designers focus on architecture, foundries on manufacturing, and each can serve many customers.`,
grad:`### Three models
- **IDM** (Intel historically, Samsung, SK hynix, Micron, TI, Infineon, STMicro): design, fabricate, package and sell. Advantage is tight design-process co-optimization ([[dtco]]); risk is that the fab must be filled by the firm's own demand.
- **Fabless** (Nvidia, AMD, Qualcomm, Broadcom, Apple, MediaTek, plus hyperscaler silicon teams): design only, buy wafers and packaging. Capital-light, so returns on capital are high, but dependent on foundry capacity and node access.
- **Pure-play foundry** (TSMC, UMC, GlobalFoundries, SMIC, Hua Hong): manufacture only, never compete with customers. Neutrality and a mature design-enablement ecosystem (PDKs, IP libraries, EDA flows) are the product.

### Origin and logic
Morris Chang founded TSMC in 1987 on the premise that designers without fabs would proliferate. Mask and fab costs ([[ind-moore]]) then drove most IDMs to go "fab-lite" or exit leading edge: AMD spun out GlobalFoundries (2009), which stopped at 14/12 nm in 2018; Intel stayed integrated but lost node leadership and in 2021-24 reorganized into Intel Foundry as a separate business serving internal and external customers.

### Hybrids and 2026 reality
- Samsung runs both memory and foundry, plus Exynos design.
- Intel Foundry aims to be a second source at the leading edge ([[players-intel]]).
- Hyperscalers (Google TPU, AWS Trainium, Microsoft Maia, Meta MTIA) act as fabless via design partners such as Broadcom, Marvell, Alchip and GUC ([[ind-fabless]]).
- Foundry now includes advanced packaging (CoWoS, SoIC), making the "foundry" a system-integration service ([[cowos]]).

### Economics of the split
A fabless firm's gross margin reflects wafer price paid, not fab depreciation. Foundry pricing power depends on node leadership: TSMC reported gross margin around 66% in Q3 2026, versus mid-single-digit to negative operating margins at laggard foundries (company reports). Foundry revenue share: TSMC roughly 70% of foundry revenue (TrendForce), Samsung high single digits, SMIC mid single digits.`,
deep:`### Why vertical disintegration is stable
Coase-style reasoning: a firm integrates when transaction costs exceed internal coordination costs. Leading-edge process and design were once so intertwined that integration won. Standardized design rules, PDKs and EDA flows lowered the interface cost, so design and manufacture could be traded in the market. The interface is the PDK plus design-rule manual; yield and parametric spread are the residual coupling.

### Capacity pooling
Suppose $N$ fabless customers each have uncertain demand $D_i$ with standard deviation $\\sigma$, uncorrelated. A shared foundry needs capacity near $\\sum \\mu_i + z\\sqrt{N}\\sigma$, while $N$ separate IDM fabs each need $\\mu + z\\sigma$. Pooling reduces required headroom by a factor $\\sim\\sqrt{N}$ on the safety term. In practice AI demand is highly correlated, which is why 2023-26 capacity (especially CoWoS and N3/N2) became the binding constraint and customers prepaid or co-invested.

### Costs of dependence
- **Allocation risk**: in shortages, large customers (Apple, Nvidia) get priority.
- **Process co-design limits**: fabless firms get less access to process knobs than IDMs, partially offset by DTCO engagements.
- **Geopolitical single point**: leading-edge dependence on one island ([[ind-taiwan]]).
- **Second-source economics**: an alternate foundry needs a mature PDK, IP portfolio and yield history; customers port designs only when the cost, $\\sim$tens to hundreds of millions of dollars per design (est.), is below the supply-risk premium.

### Frontier (2024-26)
Government equity in Intel (the US took roughly 10% in Aug 2025), Nvidia and SoftBank investments in Intel, and Samsung's Tesla contract (reported at about USD 16.5B, July 2025) show the model bending: customers underwrite fabs, and states underwrite foundries. Open question: whether a credible second leading-edge foundry reaches TSMC-like yield learning speed ([[yield-learning]]).

### Measuring integration
A rough integration index is the share of a firm's wafer starts that serve its own products. Intel was near 100% until 2021; TSMC is 0% by construction; Samsung's is mixed, since foundry shares a campus and a balance sheet with memory. High internal share lowers allocation risk but exposes the fab to one product line's cycle ([[fab-utilization]]).`},
policy:{who:`Share of foundry revenue (TrendForce-type estimates, 2026): TSMC ~70%, Samsung ~7%, SMIC ~5-6%, UMC ~4%, GlobalFoundries ~4%, Hua Hong ~2-3%. Treat as est.`,choke:`Leading-edge logic manufacturing capacity (below ~5 nm) and CoWoS-class packaging are concentrated at TSMC.`,china:`SMIC and Hua Hong are the main domestic foundries; China is the largest mature-node capacity builder ([[players-mature]]).`,controls:`US foundry due-diligence rule (Jan 2025) requires foundries to vet customers for advanced-node chips; see [[ctrl-2024]].`}});

N({id:'ind-fabless',parent:'ind-models',ord:0,title:'The fabless ecosystem: EDA, IP, design services',short:'What a fabless company actually buys: EDA tools, IP blocks, design-service partners, foundry wafers and OSAT services.',tags:'fabless eda ip arm synopsys cadence design services alchip broadcom',
levels:{
simple:`A fabless company still needs a lot from others. It buys software to design and verify the chip (EDA), pre-built blocks like CPU cores and memory interfaces (IP), sometimes engineers from a design-services firm, then pays a foundry for wafers and another company for packaging and test.

Each layer is dominated by a few firms. A new chip startup is really an assembler of purchased pieces plus its own unique architecture, which keeps the barrier high even without owning a factory.`,
grad:`### The stack a fabless firm assembles
| Layer | Examples | Notes |
|---|---|---|
| EDA | Synopsys, Cadence, Siemens EDA | Three firms hold the large majority of the market (est. >70%); see [[design]] |
| Processor IP | Arm, RISC-V vendors (SiFive, others) | Arm licenses ISA and cores; royalty per chip |
| Interface/foundation IP | Synopsys, Cadence, Alphawave (acquired by Qualcomm, 2025), Rambus | SerDes, DDR/HBM PHY, UCIe |
| Design services | Broadcom, Marvell, Alchip, GUC, MediaTek | Hyperscaler custom ASIC partners |
| Foundry | TSMC, Samsung, Intel Foundry | PDK and libraries |
| OSAT | ASE, Amkor, JCET, TFME | Packaging and test ([[pkg]]) |

### Cost structure
Design cost at advanced nodes is large (see [[moore-design-cost]]); a 3 nm flagship SoC is est. USD 500M+ all-in. Fabless firms therefore concentrate on products with volumes in the millions or high ASP (AI accelerators, phone SoCs).

### Chokepoints in the layer
EDA for 3 nm and below is a US-dominated chokepoint; the US briefly restricted EDA licences to China in May-July 2025 as a negotiating lever, then lifted them. Arm's China joint venture and RISC-V are both hedges and policy topics.

### Trends
Chiplets and UCIe lower the design cost of each product by reusing dies ([[ymodel-chiplet-econ]]). AI is entering the design flow (reinforcement-learning placement, LLM-assisted RTL) but sign-off remains deterministic ([[signoff]]).

### Typical fabless gross margins
Fabless gross margins run roughly 45-75% (AI accelerator leaders at the top, commodity mobile and consumer parts at the bottom), compared with 50-66% for the best foundry and 20-50% for IDMs depending on utilization (company filings; ranges). Margin is the visible product of design differentiation, not of manufacturing efficiency.`,
deep:`### Economic model of a fabless product
Let NRE (design, masks, validation) be $F$, per-unit variable cost $c$ (die cost plus package/test, from [[ymodel-die-cost]]), price $P$, lifetime volume $Q$. Break-even is

$$Q^{*} = \\frac{F}{P - c}$$

With $F\\sim 10^{8}$-$10^{9}$ USD at leading edge, $P-c$ must be hundreds of dollars for $Q^{*}$ to be a few million units. This is why leading-edge nodes are used only by high-ASP products, while the long tail uses mature nodes where $F$ is $\\sim 10^{6}$-$10^{7}$ USD.

### Scale effects in the supply chain
EDA and IP show increasing returns: PDKs are certified per foundry, so tools and IP with the largest installed base get validated first. This produces a stable oligopoly. For IP vendors, a block reused across hundreds of tape-outs amortizes verification; silicon-proven status is a moat.

### Frontier
- Hyperscaler custom silicon: shares of AI accelerator spend moving from merchant GPUs toward ASICs (est. low double-digit % of accelerator dollars, 2026).
- Chiplet marketplaces and UCIe 2.0/3.0 aim to create a multi-vendor die market; the open problem is known-good-die guarantees and packaging yield ([[hybrid]]).
- Open ISA (RISC-V) adoption is highest in China and in embedded controllers; high-end performance parity remains an open question.

### Value capture along the stack
Take an AI accelerator selling for USD 25-40k (est.). The wafer and CoWoS packaging together may be a few thousand USD, HBM stacks several thousand, and the rest is design, software and margin captured by the fabless firm. The manufacturing layers are capital-intensive but price-taking relative to the design layer, which is why market value concentrates at the architecture and software ecosystem layer even though manufacturing is the harder physical problem.

### Strategic dependence
Fabless firms hold two supplier dependencies at once: foundry and packaging capacity (TSMC) and HBM supply (three memory firms). Long-term capacity agreements and prepayments are how large buyers manage these dependencies; smaller firms rely on design-service partners who hold the capacity allocation ([[ind-models]]).`}});

N({id:'fab-capex',parent:'fab',ord:20,title:'Fab capital cost and capex',short:'Why a leading-edge fab costs USD 20-30B+, where the money goes, and how capex per wafer start has scaled.',tags:'fab cost capex wafer starts tsmc arizona euv tool cost capital intensity',
levels:{
simple:`Building a modern chip factory costs more than building a big airport. The building itself is a small part. Most money goes to the machines: a single EUV lithography scanner costs around USD 200 million, and a fab needs many scanners plus thousands of other tools. A new factory is a multi-year bet that the chips it makes will still be worth making when it is finally full.

Companies like TSMC spend on the order of USD 60 billion a year on new equipment and buildings (2026 plan), more than the entire revenue of many large corporations.`,
grad:`### Where the money goes
For a leading-edge logic fab, roughly (est.):
- **Equipment 80-90%** of capex. Within equipment, lithography ~20-25%, etch and deposition ~40%, process control ~10-12%, clean/CMP/implant/thermal the rest.
- **Facility (cleanroom, utilities, ultrapure water, abatement)** ~10-20%.

Tool prices (est.): low-NA EUV scanner USD 200M+; High-NA (USD 350-400M+, [[highna]]); immersion DUV scanner USD 60-100M; leading CD-SEM USD 5-10M; a single ALD or etch chamber set several USD 10M.

### Scale
- TSMC guided 2026 capex of USD 60-64B (Q3 2026 call), about 3x its 2020 level, and said 2026-28 capex would be significantly higher than the prior three years.
- A fab with ~100k wafer starts per month at 3/2 nm class costs est. USD 20-30B+ (USD 200-300k of capex per monthly wafer start at the top end, versus under USD 50k for mature 28-40 nm).
- TSMC's Arizona program is USD 165B over six fabs, two advanced packaging plants and R&D (announced 2025); overseas fabs carry higher cost (TSMC attributes ~2 points of 2026 gross margin dilution to overseas ramps).
- Memory capex is similarly high: Samsung, SK hynix and Micron each spend ~USD 10-30B+ a year (est.) with HBM and DRAM transitions.

### Capex intensity
Capex divided by revenue is ~30-35% for TSMC, 30-40% typical for memory in upcycles, and near 90% for SMIC in 2025 (USD 8.1B capex on ~USD 9.3B revenue), reflecting capacity build under supply-chain localization.

### Timeline
Shell and cleanroom 18-24 months, tool move-in and qualification 12-18 months, then ramp 12-18 months ([[yield-learning]]). Capex is incurred 2-3 years ahead of revenue, which is why overbuilding and underbuilding both persist.`,
deep:`### Capex per unit capacity scaling
Define capital intensity $\\kappa = I/C$ (dollars per monthly wafer start). Historically $\\kappa$ has risen roughly 1.5-2x per two nodes in logic as mask layers and tool count rose (over 1,000 process steps, 20+ EUV layers at N3-class, est.). Meanwhile transistor density per wafer area rose about 1.7x in 2010s nodes, slowing to about 1.15-1.3x for N3-to-N2 logic as SRAM scaling stalled. If wafer cost per area tracks $\\kappa$ and density gain falls, cost per transistor stops falling ([[moore-cost-transistor]]).

### Rule of thumb for wafer cost
Annual capital charge per wafer capacity: $K/(12C) = (\\delta + r)\\,\\kappa/12$ per month-wafer. With $\\kappa = 2.5\\times10^{5}$ USD per wafer start, $\\delta = 0.2$, $r = 0.08$: $K/(12C)\\approx 5.8\\times10^{3}$ USD per wafer at 100% utilization, plus variable cost ([[fab-wafer-cost]]).

### Tool-count scaling
Throughput of litho dictates tool count: an EUV scanner at ~160-220 wph and $\\sim$ 2-3 layers per quarter of capacity implies one scanner supports roughly 4-5k wafer starts per month per EUV layer-pass (est.). A 100k wspm N2-class fab with ~25+ EUV layers needs on the order of 40-60 scanners (est.), equating to USD 10B in litho alone.

### Frontier
Capex is being financed differently: customer prepayments, government equity, and co-investment (e.g., Japan's Rapidus, JASM). Open problem: if AI demand normalizes after 2027, the 2026-28 capex wave could produce the same overshoot seen in memory cycles ([[memory-cycle]]). TSMC itself turned more cautious about 2027 on its Q3 2026 call, per press coverage.

### Capex timing and the accelerator effect
Because capacity is added in lumps with a 2-3 year lag, capex responds to the *change* in demand, not its level. If demand grows at rate $g$ and capacity per dollar is constant, steady-state capex is proportional to $g$ plus replacement. A deceleration in growth therefore cuts capex disproportionately, which is the standard explanation for the amplitude of equipment-cycle swings ([[ind-equipment]]). In AI-driven supply chains, hyperscaler capex plans act as the demand signal, so foundry and memory capex are indirectly tied to a handful of customer budgets.`},
policy:{who:`Equipment suppliers capture most capex: ASML (litho), Applied Materials, Lam, Tokyo Electron, KLA ([[ind-equipment]]).`,choke:`Lead time and tool availability: EUV scanners ship ~50-60 units a year (est.), limiting how fast capacity can be added.`,china:`China's fab capex remains high (USD 40B+ of equipment imports per year, est.) but is concentrated in mature nodes and DUV-based advanced logic.`,controls:`US/Dutch/Japanese controls restrict equipment for advanced logic, DRAM and NAND in China; see [[ind-controls]].`}});

N({id:'fab-depreciation',parent:'fab',ord:21,title:'Depreciation and the fixed-cost structure',short:'Depreciation is the largest single cost of a wafer, so economics are driven by capital life, utilization and tech leadership.',tags:'depreciation cost structure fixed cost cogs useful life accounting',
levels:{
simple:`A fab's biggest expense is not electricity or workers. It is the slow "using up" of its machines, called depreciation. If a USD 20 billion fab's machines last about five years for accounting, roughly USD 3-4 billion a year of cost is booked whether or not the factory is busy.

That is why an empty fab loses money fast and a full fab makes lots: the cost is mostly fixed, so each extra wafer costs little to make.

Cars lose value the same way: the loss is booked every year whether or not you drive.`,
grad:`### Cost structure of a wafer (est. for a leading-edge logic foundry)
| Component | Share of wafer cost |
|---|---|
| Depreciation (equipment + facility) | 40-50% |
| Materials and chemicals (wafers, gases, resists, slurries, masks) | 15-25% |
| Labor | 5-10% |
| Utilities and facility operation | 5-10% |
| Maintenance, spare parts, consumables | 10-15% |

Shares are reconstructed from filings (TSMC discloses depreciation and amortization separately from cost of revenue) and trade estimates; individual fabs differ widely.

### Accounting vs economics
- Equipment is typically depreciated straight-line over 5 years (TSMC machinery: 5 years; buildings 10-20 years), while an economic life of 7-10 years is common for mature-node tools. Extending useful life lifts reported margins; some memory makers adjusted tool lives in 2023-24.
- Older fabs with fully depreciated tools can sell mature-node wafers at attractive cash margins, which supports the persistence of 28-65 nm capacity ([[players-mature]]).
- A fab's first 2 years of a new node carry the highest unit cost (low volume and yield, full depreciation).

### Consequences
1. **Pricing floor** is cash cost (variable cost) in downturns; companies keep running fabs below full cost.
2. **Node transitions** compress depreciation into ~5 years, so the leading node must earn its price premium quickly; TSMC's ability to price N3/N2 wafers at est. USD 20-30k per wafer is how it earns back capex.
3. **Utilization** swings translate to margin swings ([[fab-utilization]]).

### Reading a filing
In a foundry 10-K or 20-F, compare three lines: cost of revenue, depreciation and amortization, and capex. If capex exceeds depreciation by a wide margin for several years, margins will face a rising depreciation charge later. TSMC's guidance of 3-4 points of overseas margin dilution is partly this effect, since new fabs carry full depreciation while yields and utilization are still ramping.`,
deep:`### Unit-cost model
Let a node's equipment cost $I$, depreciated over $T$ years, capacity $C$ wafers per month, utilization $u$ and variable cost $v$ per wafer. Cost per wafer is

$$c_w = \\frac{I/T}{12\\,u\\,C} + v$$

At the margin, the extra wafer costs $v$, so a fab with high $I/T$ and low $v$ has strong operating leverage: $\\partial \\pi / \\partial u = 12C(p - v)$.

### Depreciation vs cash capex
Free cash flow per period is $\\mathrm{EBITDA} - \\mathrm{capex}$, and when capex is rising faster than depreciation (as in 2025-26: TSMC capex exceeding depreciation by a wide margin, est.), reported margins lag cash needs. Rapid capex growth therefore *flatters* current margins, and the margin drag arrives as depreciation catches up. Analysts watch the ratio of capex to depreciation: values >1.5 imply future gross margin pressure unless prices or volumes rise.

### Learning offset
Cost per wafer falls with experience at a rate partly independent of depreciation, through lower material usage, cycle-time reduction and tool productivity (wafers-per-hour improvements). That is the macro analogue of [[yield-learning]].

### Open issues
- AI-era packaging (CoWoS) depreciates differently: equipment is cheaper per unit but tool lives for advanced bonding tools are shorter (est.).
- High-NA tools might change the capex per layer vs multi-patterning calculus ([[highna]], [[multipat]]).
- Government grants and tax credits (CHIPS ITC at 35% after 2025 legislation) reduce effective $I$ and thus the depreciation base ([[sub-chips-act]]).

### Useful-life choices and their effect
Suppose equipment cost $I$ is depreciated over $T$ years. Extending $T$ from 5 to 7 lowers the annual charge by $1-5/7\\approx 29\\%$, which lowers cost of revenue by roughly 11-14% (0.29 times a 40-50% depreciation share), worth about 4-5 points of gross margin when cost of revenue is about 35% of revenue, on an unchanged cash basis. This is why useful-life policy changes are scrutinized by analysts: they change reported margin, not cash. Memory makers and some foundries have revised lives at various times; the economic life of a tool is better measured by how long it stays within the process window and is supported by the vendor.`}});

N({id:'fab-utilization',parent:'fab',ord:22,title:'Utilization and operating leverage',short:'Because costs are mostly fixed, a few points of utilization swing margins by many points; this drives pricing and cycles.',tags:'utilization operating leverage breakeven capacity loading foundry cycle',
levels:{
simple:`Utilization is the share of a fab's capacity actually in use. Because most costs are fixed, going from 70% to 90% full barely raises cost but raises revenue by almost a third. That is why chipmakers will cut prices to keep factories busy, and why a slump hits profits so hard.

When demand is strong, as for AI chips in 2025-26, the best fabs run near full and can raise prices. Older, less in-demand fabs run emptier and earn less.`,
grad:`### Break-even and leverage
If cost is $F$ fixed per month and $v$ per wafer, profit per month is $uC(p - v) - F$. Break-even utilization is $u^{*}=F/[C(p-v)]$; with fixed-cost share about 60-70% of wafer cost at full loading, $u^{*}\\approx$ 60-75% at typical margin. Every 10 points of utilization move gross margin by roughly 4-6 points (est.).

### Observed patterns
- TSMC mature nodes and Samsung/Intel foundry ran below 70% in 2023; TSMC advanced nodes were full in 2025-26 as AI demand exceeded supply.
- SMIC reported utilization ~90%+ in 2025-26 on domestic substitution demand (est.), with Q2 2026 revenue above USD 3B.
- Memory makers cut output in 2023 to lift prices; the same operating leverage produced record profits in 2025-26 as HBM tightened supply ([[memory-cycle]]).

### Utilization is not just a number
Effective capacity depends on product mix (more EUV layers, more passes per wafer), tool availability, and cycle time. A fab at 95% nominal utilization can still have queues so long that cycle time balloons, since queueing delay scales like $1/(1-u)$.

### Strategic implications
- Foundries seek **anchor customers** to fill new fabs (Intel 18A/14A, Samsung Taylor with Tesla; [[players-intel]], [[players-samsung]]).
- Customers prepay or sign take-or-pay contracts to guarantee capacity.
- Overcapacity in mature nodes from China additions pressures utilization and prices at UMC, GlobalFoundries and others ([[players-mature]]).

### Why fabs hold slack on purpose
A fab at 100% loading has zero room for tool downtime, hot lots, engineering wafers or product-mix shifts. Planners usually target 85-92% on bottleneck tools and accept lower averages. Foundries also reserve capacity for customers who pay premiums for priority, and run engineering lots that earn no revenue but accelerate learning ([[yield-learning]]).`,
deep:`### Queueing view
A fab is a re-entrant queueing network; mean waiting time at a bottleneck tool with utilization $\\rho$ follows the Kingman approximation

$$W \\approx \\frac{\\rho}{1-\\rho}\\cdot\\frac{c_a^{2}+c_s^{2}}{2}\\cdot \\tau_s$$

where $c_a, c_s$ are coefficients of variation of arrivals and service and $\\tau_s$ the mean service time. As $\\rho\\to 1$, waiting time diverges. By Little's law, WIP $=$ throughput $\\times$ cycle time, so high utilization raises WIP and time-to-learning (every lot spends longer in process before defects are discovered). Fabs therefore target 85-90% on bottleneck tools while maintaining slack on non-bottlenecks.

### Margin sensitivity
With gross margin $g = 1 - c_w/p$ and $c_w = F/(uC) + v$,
$$\\frac{\\partial g}{\\partial u} = \\frac{F}{p\\,C\\,u^{2}}$$
so sensitivity increases at low utilization: gains from filling an empty fab are steepest early.

### Frontier
Hot-lot priority, AI-based dispatching and digital twins of fab flow reduce cycle time at fixed utilization. A policy-linked twist: export controls and tariffs cause demand shifts that strand specific tool types (e.g., Chinese buyers front-loading DUV purchases in 2023-25), producing temporary overutilization at some vendors and undersupply at others ([[equip-china-sales]]).

### Little's law and learning speed
Little's law relates work in process $W$, throughput $\\lambda$ and cycle time $\\tau$:
$$W = \\lambda\\,\\tau$$ Applies to the fab as a whole and to each tool group.
At fixed throughput, cutting cycle time cuts WIP proportionally, reduces the number of wafers exposed to an undetected excursion, and shortens the feedback loop from process change to electrical result. A fab with a 60-day cycle time learns at most about six times per year on a given process change; a fab at 90 days learns four times. This is one concrete reason low-WIP, fast-cycle operation (typical of TSMC's best fabs and of Rapidus's single-wafer concept) is valued beyond its inventory savings.

### Utilization targets differ by tool
Litho scanners are the most expensive tools and the usual bottleneck, so they are run at very high loading; cheaper tools (wet benches, some deposition chambers) are over-provisioned to protect flow. The optimum follows from minimizing capital plus queueing cost across tool groups, which is a classical newsvendor-type allocation.`}});

N({id:'fab-wafer-cost',parent:'fab',ord:23,title:'Cost per wafer and wafer pricing by node',short:'Wafer prices rose from ~USD 3k at 28 nm to est. USD 25-30k at 2 nm, with margin structure and pricing power at the leader.',tags:'wafer price cost per wafer n2 n3 n5 28nm tsmc pricing',
levels:{
simple:`A finished 300 mm wafer from an old process costs a few thousand dollars. From the newest processes it costs roughly ten times more. Each new generation packs more transistors on each wafer, but the wafer itself has gotten more expensive too.

Foundries mostly keep exact prices secret, but industry analysts estimate them from supply-chain talk. A wafer holds hundreds of small chips or only dozens of huge ones, so the cost of one chip depends on how many good dies come out of it.`,
grad:`### Price points (est., industry reports, not company-disclosed)
| Node class | Typical wafer price (USD) |
|---|---|
| 28/22 nm | ~2.5-3.5k |
| 16/12 nm | ~4-6k |
| 7 nm | ~9-10k |
| 5/4 nm | ~16-18k |
| 3 nm | ~20-23k |
| 2 nm | ~25-30k |

Rises of about 15-30% per node recently, far larger than the ~10% of the 2000s. Advanced packaging (CoWoS) adds thousands of dollars per accelerator package.

### Price vs cost
TSMC's reported gross margin was ~66% in Q3 2026 (company filing), implying a wafer cost of about one-third of price on the blend; leading nodes in first years carry lower margins as ramps dilute (management attributed a 1.3 point sequential decline in Q3 2026 to initial N2 ramp). Samsung and Intel foundry run with much lower or negative margins at advanced nodes, which reflects yield learning and utilization gaps ([[yield-learning]], [[fab-utilization]]).

### Why the price rises
1. More process steps and masks per node (EUV layers, multi-patterning, backside power in [[bspdn]]).
2. Tool costs per wafer-pass.
3. Defect-density learning costs borne by the foundry early.
4. Scarcity pricing from AI demand and the lack of a second source.

### Wafer cost vs die cost
Per-die cost uses [[ymodel-die-cost]]. For a 100 mm$^2$ die on a 300 mm wafer there are ~640 gross dies; at a USD 20k wafer and 90% yield that is ~USD 35 per good die before packaging. For an 800 mm$^2$ AI reticle-class die there are ~65 gross dies and ~USD 600+ per good die at ~49% yield (illustrative).`,
deep:`### Decomposition
$$p = \\underbrace{\\frac{(\\delta+r)\\,\\kappa}{12\\,u}}_{\\mathrm{capital}} + \\underbrace{v}_{\\mathrm{variable}} + m$$
where $m$ is the foundry margin (pricing power). Observed price growth beyond cost growth is reflected in $m$; at the node leader, $m$ is $\\sim$ 40-50% of price, which is the bulk of economic rent in the supply chain.

### Cost per layer
A useful metric is cost per mask layer-pass. An EUV pass costs est. 3-5x a DUV immersion pass (tool cost, lower throughput, lower availability). A 2 nm-class flow with ~70-80 mask layers, ~25-30 of them EUV (est.), has wafer costs dominated by litho passes plus ALD/etch for GAA ([[gaaflow]]).

### Cost vs density
If wafer price scales $p_{n+1}/p_n = 1.25$ and logic density gain is $d = 1.15$ (N3E to N2 headline), cost per transistor changes by a factor $1.25/1.15 \\approx 1.09$: costs rise. Only if mixes shift to logic-dominated designs (density gain closer to 1.3) or price increases are under 15% does the cost per transistor fall ([[moore-cost-transistor]]).

### Frontier
- N2 vs A16 vs A14 pricing: backside power ([[bspdn]]) adds process steps; expected premium (est.) 10-20% for A16.
- Dual-sourcing: Samsung SF2 and Intel 18A/14A pricing at discounts to win design wins; TSMC's tariff-driven overseas premium (est. 5-20% for Arizona wafers).

### Pricing structure beyond list price
List wafer prices are rarely paid. Large customers receive volume discounts, prepayments reduce price, and long-term agreements fix capacity. Advanced packaging adds separate charges (interposer, bumping, assembly). A frequently quoted AI accelerator bill of materials therefore mixes wafer price, packaging price and memory price; separating them is needed to infer wafer cost from system price.

### Why estimates differ
Public wafer-price estimates come from supply-chain surveys, customer disclosures and analyst models; they disagree by 10-20% for the same node. The best-defined anchors are company-reported revenue per wafer (TSMC reports wafer shipments and revenue, so average revenue per wafer can be computed) and gross margin; leading-node prices are then inferred from mix. Treat any single price as est.`}});

N({id:'yield-learning',parent:'yield',ord:10,title:'Learning curves and yield ramp',short:'How defect density and cost fall with cumulative production, and why TSMC-style fast learning decides who makes money.',tags:'learning curve wright law yield ramp defect density risk production hvm',
levels:{
simple:`New factories and new processes are bad at first. Out of every wafer, few chips work. Engineers find the causes of failures one by one, so each month the fraction of working chips improves quickly, then slowly. Over time, the cost of a good chip falls in a smooth curve as total production grows.

Companies that learn faster reach good yield sooner and start selling chips earlier. That head start is a big part of why some foundries beat others at the same node on paper.`,
grad:`### Wright's law
Cost per unit falls by a fixed fraction with each doubling of cumulative output $n$:
$$C_n = C_1\\, n^{-b},\\qquad \\mathrm{learning\\ rate} = 1-2^{-b}$$
For semiconductors, learning rates of ~20-30% per doubling are commonly cited (est.; DRAM cost per bit historically ~30%).

### Yield ramp phases
1. **Technology development** (test chips, SRAM yield vehicles): $D_0$ of order 1-3 defects/cm$^2$ (est.).
2. **Risk production**: $D_0\\sim$ 0.5-1.0/cm$^2$; initial product yields tens of percent on small dies.
3. **High-volume manufacturing (HVM)**: 12-18 months after risk production, $D_0\\sim$ 0.1-0.2/cm$^2$.
4. **Mature**: $D_0\\lesssim$ 0.05-0.1/cm$^2$, typical for N7/N5 in 2024-26.

TSMC reported that N2 defect density at the same stage was comparable to or better than N3/N5 (company statements, 2025); first N2 chips were in production from Q4 2025, and N2 was about 8% of wafer revenue in Q3 2026.

### Levers
- Lots per week and wafer-level data (more cycles of learning); short cycle time ([[fab-utilization]]).
- Inspection and metrology density ([[inspect]], [[metrology]]).
- Volume anchor customer: Apple-first node adoption gives TSMC early high-volume learning. A foundry lacking early volume learns slower.
- Systematic vs random: yield limited by systematic defects (hotspots, OPC, CMP dishing) falls fast with DFM fixes; random defects improve with contamination control.

### Economic effect
Yield determines die cost directly ([[ymodel-die-cost]]); learning speed determines when a new node becomes profitable and thus the payback horizon on [[fab-capex|capex]].

### What a ramp actually looks like
Early lots are run as learning vehicles: SRAM and test structures sampled densely, product wafers run in small numbers, and each lot is inspected heavily. As systematic issues are fixed, volume lots are added and inspection sampling is relaxed to save cost. The foundry's customer-facing indicator is the *yield at risk start* for a reference die and the date when the customer's own product reaches target yield.`,
deep:`### Exponential approach model
A common empirical model for defect density over time $t$ since risk production:
$$D_0(t) = D_\\infty + (D_i - D_\\infty)\\,e^{-t/\\tau}$$
with initial density $D_i$, asymptote $D_\\infty$ and learning time constant $\\tau\\approx$ 4-8 months (est.). Yield from [[ymodel-negbin]] then gives $Y(t)$. Cumulative cost until a die reaches target yield is the integral of wasted wafers, so a faster $\\tau$ yields large savings: with 100k wafers per month, 6 months of excess scrap at 20 points of yield deficit is roughly 120k wafer-equivalents, or about USD 2B at USD 20k per wafer (illustrative).

### Why learning slows
Easy defects (gross particles, tool misprocessing) are removed first; remaining ones are rare, low-signal events (stochastics at EUV, [[stochastics]]; sub-10 nm killer defects) where detection is statistically limited. The needed sample for a defect class with rate $\\lambda$ per wafer scales as $1/\\lambda$, hence cumulative-wafer learning curves.

### Systematic yield and design interplay
Design-for-manufacturing (DFM) rules and DTCO ([[dtco]]) shift failures from random to systematic, which are more tractable. Chip-specific yield-limiting layout patterns (hotspots) are found by inline inspection plus electrical diagnosis.

### Frontier
- ML-based defect classification and virtual metrology reduce time-to-root-cause.
- High-NA and backside power add new defect modes; first-in-class yield curves for A16/A14 are open questions ([[highna]], [[bspdn]]).
- Overseas fabs: TSMC Arizona reported yields comparable to Taiwan fabs for N4 (company statements), suggesting codified learning transfers.

### Cumulative cost of learning
Integrating the scrap cost over the ramp gives the "learning investment" a foundry or customer must absorb. If the unit cost follows Wright's law with exponent $b$, cumulative cost to produce $n$ units is
$$\\int_0^{n} C_1 x^{-b}\\,dx = \\frac{C_1}{1-b}\\,n^{1-b}$$ which grows sublinearly in $n$.
A faster learner (larger $b$) reaches the same unit cost with a smaller cumulative loss, so the advantage compounds: it can price aggressively early and still recover its investment sooner. This is one formal reason first movers on a node enjoy structural cost advantages that persist for years.`}});

N({id:'ymodel-poisson',parent:'ymodel',ord:10,title:'Poisson yield model',short:'The baseline: random independent defects give die yield exp(-A D0), the origin of the exponential penalty for big dies.',tags:'poisson yield model defect density die area exponential',
levels:{
simple:`Imagine sprinkling sand randomly over a tray of cookies. A cookie is ruined if any grain lands on it. Big cookies get hit more often than small ones. If grains land independently, the share of untouched cookies falls exponentially with cookie size.

That is the Poisson yield model: a chip survives only if zero killer defects land on it. It explains why small chips yield well and giant chips are very costly, and why chipmakers fight so hard to lower the number of defects per square centimeter.`,
grad:`### Model
Let killer defects land on the wafer as a Poisson process with mean density $D_0$ (defects per cm$^2$). For a die of area $A$ (cm$^2$) the expected number of killers is $\\lambda = A D_0$, and the probability of zero is

$$Y_{\\mathrm{Poisson}} = e^{-A D_0}$$ Defects uniformly and independently distributed.

### Numbers
| $A D_0$ | Yield |
|---|---|
| 0.05 | 95% |
| 0.1 | 90% |
| 0.5 | 60.7% |
| 1.0 | 36.8% |
| 2.0 | 14% |

An 8 cm$^2$ (800 mm$^2$) AI die at $D_0 = 0.1$/cm$^2$ has $AD_0 = 0.8$ and $Y = 45\\%$; a 1 cm$^2$ phone SoC at the same $D_0$ yields 90%.

### What it assumes, and where it fails
- **Uniform density.** Real wafers have radial and cluster effects; defects cluster, so the Poisson model *underestimates* yield for large dies (see [[ymodel-negbin]]).
- **Independence.** Tool excursions and particles that fall in bursts violate it.
- **Critical area.** Not every defect kills: the effective $A$ is the critical area, a function of defect size and layout density. See [[ymodel-d0]].

### Design implication
Yield falls exponentially with area, so cost per good die grows faster than area. A 4x larger die has more than 4x cost (see [[ymodel-die-cost]]). This pushes high-end designs to chiplets ([[ymodel-chiplet-econ]]) and redundancy (SRAM repair, spare cores).

### Practical use
Most fabs use the model backwards: given measured die yield $Y$ and area $A$, they compute the *effective* defect density $D_0 = -\\ln(Y)/A$ and track it over time and by product. Comparing $D_0$ across products on the same process is a first check for design-specific (systematic) problems: if a large die shows a higher effective $D_0$ than a small die, either the model's uniformity assumption fails or the large die has layout-dependent failures.`,
deep:`### Derivation
Divide the die into $m$ small regions of area $a = A/m$; each independently has probability $p = aD_0$ of a killer. Then

$$Y = (1 - aD_0)^{m} \\xrightarrow{m\\to\\infty} e^{-AD_0}$$ The Poisson limit of a binomial.

### Layer sum
With $L$ layers each contributing defect density $D_{0,\\ell}$ (and critical-area fraction $\\theta_\\ell$),
$$Y = \\exp\\Big(-A \\sum_{\\ell=1}^{L}\\theta_\\ell D_{0,\\ell}\\Big)$$
so yield is a product of layer yields. This is why adding EUV layers or backside process steps must each be near 99.9% to avoid a large product loss: 100 layers at 99.9% give $0.999^{100}\\approx 90\\%$ line-of-sight yield.

### Statistical subtleties
- Poisson variance equals the mean, so wafer-to-wafer yield variance is $\\mathrm{Var}(N)=AD_0$ per die. Observed variance is larger (overdispersion), the signature of clustering, which motivates a gamma-mixed Poisson ([[ymodel-negbin]]).
- Parametric yield (speed/power binning) is separate and often follows a Gaussian tail model; total yield is functional times parametric.

### Frontier
- Per-layer $D_0$ attribution with ML on inspection and electrical data allows targeted fixes.
- EUV stochastic defects follow a different statistic: failure probability per feature $\\sim 10^{-9}$ to $10^{-12}$ needed, and with $>10^{10}$ features per die, kill rates compound. See [[stochastics]].
- Open: yield models for 3D-stacked dies, where bonding defects (voids, particles at interfaces) add a per-interface Poisson term ([[hybrid]]).

### Parametric and systematic terms
Total die yield is usually written as a product
$$Y = Y_{\\mathrm{sys}}\\;Y_{\\mathrm{rand}}\\;Y_{\\mathrm{param}}$$ with systematic, random and parametric terms.
Systematic yield is nearly independent of area and depends on design-process interaction; random yield follows a model above; parametric yield reflects the width of the speed and power distribution relative to specification, and is set by process variation (threshold voltage, gate length, resistance). Product teams manage the three terms with different tools: DFM rules, contamination control, and binning or guard-banding.

### Limits of the exponential at large area
At $AD_0 = 3$ the Poisson yield is below 5%, so reticle-scale dies are viable only when clustering, repair and mature $D_0$ combine; this is why die size, not just defect density, is a design variable with large economic leverage ([[ymodel-die-cost]]).`}});

N({id:'ymodel-murphy-seeds',parent:'ymodel',ord:11,title:'Murphy, Seeds and Bose-Einstein yield models',short:'Alternative closed-form yield models that account for non-uniform defect density, bracketing real fab data.',tags:'murphy seeds bose-einstein yield model stapper compound poisson',
levels:{
simple:`Real defects are not scattered evenly. Some wafers are dirty and some are clean, and defects cluster near edges or tool problems. Because of that, the simple "random sand" model is too pessimistic for large chips.

Murphy and Seeds proposed different ways to blend good and bad wafers. Each gives a formula for yield that is higher than the simple model for big dies. Engineers pick whichever matches their own fab's data best.

Which formula fits depends on how uneven the dirt is.`,
grad:`### The formulas
Let $\\lambda = A D_0$.

| Model | Yield | Assumed distribution of $D_0$ |
|---|---|---|
| Poisson | $e^{-\\lambda}$ | Delta (uniform) |
| Murphy | $\\left(\\dfrac{1-e^{-\\lambda}}{\\lambda}\\right)^{2}$ | Triangular |
| Seeds | $\\dfrac{1}{1+\\lambda}$ | Exponential |
| Bose-Einstein (per layer, $n$ layers) | $(1+\\lambda)^{-n}$ | Exponential per layer |
| Negative binomial | $(1+\\lambda/\\alpha)^{-\\alpha}$ | Gamma ([[ymodel-negbin]]) |

### Comparison at $\\lambda$
| $\\lambda=AD_0$ | Poisson | Murphy | Seeds |
|---|---|---|---|
| 0.1 | 90.5% | 90.6% | 90.9% |
| 0.5 | 60.7% | 61.9% | 66.7% |
| 0.8 | 44.9% | 47.4% | 55.6% |
| 2.0 | 13.5% | 18.7% | 33.3% |

### Using them
- Murphy is the textbook compromise for logic; Seeds is closest for strongly clustered memory-like defects; Bose-Einstein suits multilayer processes with independent layer clustering.
- Fit by extracting $D_0$ from yield of several die sizes (test chips with different areas), then check which model gives a size-independent $D_0$.
- Large-area products (GPUs at the reticle limit, ~800 mm$^2$) sit where models disagree most, which is why published yield predictions for big AI dies vary widely (est. 40-60% at mature $D_0$).

### Rule of thumb for selection
- Small dies ($\\lambda<0.2$): all models agree within a point; the choice is irrelevant.
- Medium dies ($0.2<\\lambda<1$): Poisson is conservative; Murphy and negative binomial are within about 2-4 points of each other.
- Large dies ($\\lambda>1$): model choice dominates the forecast, and only fab-specific data can settle it.

Foundries seldom publish their model, but customers building cost models typically use Murphy or negative binomial with $\\alpha$ near 3 and treat the choice as a sensitivity.`,
deep:`### Compound Poisson (mixing) framework
All of these arise by averaging Poisson yield over a distribution $f(D)$ of defect density:
$$Y = \\int_{0}^{\\infty} e^{-AD} f(D)\\,dD = \\mathcal{L}\\{f\\}(A)$$
the Laplace transform of $f$ evaluated at $A$. Choosing $f$:
- delta function: Poisson
- exponential $f=e^{-D/D_0}/D_0$: $Y = 1/(1+AD_0)$ (Seeds)
- triangular on $[0,2D_0]$: Murphy's closed form
- gamma with shape $\\alpha$: $Y=(1+AD_0/\\alpha)^{-\\alpha}$ ([[ymodel-negbin]])

### Interpretation
The mixing distribution represents wafer-to-wafer (and lot-to-lot) variability in cleanliness. Wider $f$ means more clustering and better yield for a given mean $D_0$, because defects pile up on already-dead dies. The gamma family has the advantage that clustering is a single parameter.

### Limits and frontier
- None captures *intra-wafer* spatial structure (edge-bad, center-bad); spatial models use random fields or wafer-map clustering (Stapper, later ML-based).
- Systematic failures give a yield floor $Y_s$ multiplied onto any of the above: $Y = Y_s\\,Y_{\\mathrm{rand}}$.
- In multi-die packages, system yield is a product of die yields and bonding yields; models must include known-good-die test escapes ([[sort]]).

### Variance of the yield estimate
Because wafers differ in cleanliness, observed wafer-level yields are dispersed. For a gamma-mixed Poisson the variance of the per-die defect count is $\\lambda+\\lambda^{2}/\\alpha$; for a triangular mixing distribution the corresponding excess variance is $\\lambda^{2}/6$. Comparing the observed variance of dies-per-wafer-failing against these predictions gives a direct test of which mixing distribution fits.

### Bose-Einstein as a layered model
The Bose-Einstein form $(1+\\lambda)^{-n}$ arises when each of $n$ critical layers has an independent exponentially distributed defect density. It gives a steeper decline for large $\\lambda$ than Seeds when $n>1$, and is often used for processes with many independent critical layers.

### Open issue
No closed form handles spatial correlation between neighbouring dies and radial wafer effects at once. Modern fabs therefore augment these formulas with wafer-map pattern classification and use the closed forms mainly for planning.`}});

N({id:'ymodel-negbin',parent:'ymodel',ord:12,title:'Negative-binomial yield and clustering',short:'Yield = (1 + A D0/alpha)^-alpha, the industry standard, with alpha capturing defect clustering.',tags:'negative binomial yield clustering alpha stapper gamma defect',
levels:{
simple:`Defects tend to come in clumps. If a speck of dust ruins one chip, it often ruins its neighbors too, so the same number of defects spoils fewer chips than random scattering would.

The negative-binomial model adds a clustering knob, called alpha. A small alpha means heavy clumping and higher yield for big chips. A huge alpha reduces to the plain random model. It is the most common formula used in fabs and in cost models.

Fabs pick the formula that best matches their own data.`,
grad:`### Equation
$$Y = \\left(1 + \\frac{A D_0}{\\alpha}\\right)^{-\\alpha}$$ Clustering parameter $\\alpha$; Poisson as $\\alpha\\to\\infty$, Seeds at $\\alpha=1$.

### Typical parameters
- $\\alpha\\approx 1$-5 depending on process maturity and layer (est.); many public cost models use $\\alpha=3$ for logic.
- Early in a ramp, clustering is stronger (excursions, particle events), so $\\alpha$ is small and the model is more forgiving than Poisson for large dies.

### Example
For $A = 8$ cm$^2$, $D_0=0.1$/cm$^2$ ($\\lambda=0.8$):
| Model | Yield |
|---|---|
| Poisson | 44.9% |
| NB, $\\alpha = 3$ | 49.2% |
| NB, $\\alpha=1$ (Seeds) | 55.6% |

For $A=1$ cm$^2$, the differences vanish (all $\\approx 90.5$-$90.9\\%$).

### Why it matters
- Big-die AI accelerators are sensitive to the assumed $\\alpha$: a change of $\\alpha$ from 3 to 1 changes yield by ~6 points at $\\lambda=0.8$, worth several percent of die cost ([[ymodel-die-cost]]).
- Chiplets reduce $A$ per die and make the choice of $\\alpha$ matter less ([[ymodel-chiplet-econ]]).
- Extracting $\\alpha$ requires die-size-split data or wafer-map analysis; foundry customers rarely get it, so published numbers are estimates.

### Choosing and checking $\\alpha$
- A value near 1-2 suggests strong clustering, typical early in a ramp or on layers with episodic contamination.
- A value of 5-10 or more indicates near-random behavior, typical of well-controlled mature processes.
- Because $\\alpha$ is estimated from the relationship between yield and die area, it needs data across several die sizes, for example test chips on the same wafer. Reticle-scale products give the best leverage on $\\alpha$ but are often not available early in a ramp.

### Link to economics
Clustering is good news for big dies: for $\\lambda=2$, Poisson yield is 13.5%, negative binomial with $\\alpha=3$ gives 21.6%, and Seeds gives 33.3%. A designer arguing for a reticle-scale product relies on clustering to make the economics work.`,
deep:`### Derivation from a gamma-mixed Poisson
Let the number of killers on a die, given local density $D$, be Poisson with mean $AD$, and let $D\\sim\\mathrm{Gamma}(\\alpha, \\theta)$ with mean $D_0=\\alpha\\theta$. Then
$$Y = \\mathbb{E}[e^{-AD}] = \\left(1+A\\theta\\right)^{-\\alpha} = \\left(1+\\frac{AD_0}{\\alpha}\\right)^{-\\alpha}$$
using the gamma moment generating function. The distribution of the number of defects per die is negative binomial with variance $\\lambda + \\lambda^{2}/\\alpha$, so $\\alpha^{-1}$ is the excess variance (overdispersion) per squared mean.

### Estimating $\\alpha$ and $D_0$
Given yields $Y_i$ of test dies with areas $A_i$, fit $(D_0,\\alpha)$ by maximum likelihood; with wafer-level counts $k$ per die, use the negative-binomial likelihood directly. Uncertainty grows when $\\lambda\\ll1$ (few failures) or $\\lambda\\gg 1$ (few survivors).

### Clustering scale
Stapper tied $\\alpha$ to the spatial scale of defect clusters. If clusters are much larger than a die, neighboring dies share the same fate and $\\alpha$ is small; if clusters are much smaller than a die, a die averages over many of them and $\\alpha$ grows toward the Poisson limit. This is why $\\alpha$ fitted at one die size is not strictly transferable to another.

### Frontier
- ML wafer-map classifiers separate clustered excursions from random baseline defects, giving a decomposition $D_0 = D_{\\mathrm{rand}} + D_{\\mathrm{cluster}}$ with different tail statistics.
- For chiplet and 3D packages, yield models add bond-interface terms and use per-die $\\alpha$; the open problem is a validated model for hybrid-bond void statistics ([[hybrid]]).

### Moments and a numerical check
For $\\lambda = 0.8$ and $\\alpha=3$: $Y=(1+0.267)^{-3}=0.492$. The relative standard deviation of the defect count is $\\sqrt{(\\lambda+\\lambda^{2}/\\alpha)}/\\lambda=\\sqrt{(0.8+0.213)}/0.8\\approx 1.26$, compared with $1/\\sqrt{\\lambda}=1.12$ for Poisson, so overdispersion raises the relative spread by about 13% in this case.

### Hierarchical clustering
Real wafers show clustering at several scales (within-die, die-to-die, wafer-to-wafer, lot-to-lot). A two-level gamma model (a gamma lot-level mean with a gamma wafer-level multiplier) generalizes the formula, and the single $\\alpha$ of the simple model is an effective blend of these. Estimating the levels separately is a mixed-effects inference problem and is done in large-volume fabs for excursion control.`}});

N({id:'ymodel-d0',parent:'ymodel',ord:13,title:'Defect density D0 and critical area',short:'What D0 means physically, typical values by node and maturity, and why only critical area kills dies.',tags:'defect density d0 critical area killer defect particle size distribution',
levels:{
simple:`D0 is the number of "killer" defects per square centimeter of wafer. A tiny speck matters only if it lands somewhere it can break a wire or a transistor. Most of a chip's area is not sensitive to small specks, so only the "critical area" counts.

Mature fabs run at roughly 0.05 to 0.1 killer defects per square centimeter. New processes start much worse. Dropping D0 by half can add many percentage points of yield on big chips.

Cleanrooms exist mainly to push this number down.`,
grad:`### Definitions
- **Killer defect**: a defect that causes an electrical failure of a die.
- **$D_0$**: killer-defect density per area (cm$^{-2}$), a model parameter for yield, *not* the same as the raw defect count measured by inspection (most detected defects are non-killers).
- **Critical area** $A_c(x)$ for defect size $x$: the layout area where a defect of size $x$ centered there causes a short or open. $A_c$ rises with $x$ and saturates at the die area.

### Defect size distribution
Empirically $f(x)\\propto x^{-3}$ for $x$ above the minimum size (Stapper, Ferris-Prabhu), so small defects dominate numerically but large ones dominate critical area at fixed density. As features shrink, previously harmless defects become killers: a 10 nm particle matters at N3, not at 90 nm.

### Typical values (est.)
| Maturity | $D_0$ (cm$^{-2}$) |
|---|---|
| Early development | 1-3 |
| Risk production | 0.5-1.0 |
| Early HVM | 0.2-0.3 |
| Mature leading edge | 0.05-0.1 |
| Very mature (28 nm+) | 0.02-0.05 |

TSMC has said N2 defect density at the same time after introduction was equal to or better than N3/N5 (2025). Reports of Samsung 2/3 nm and Intel 18A yields vary and are often leaks or analyst estimates, so treat as uncertain ([[players-samsung]], [[players-intel]]).

### Sources of $D_0$
Particles from tools and humans, contamination in chemicals and gases, scratches from CMP ([[cmp]]), resist defects and stochastic printing failures ([[stochastics]]), plasma damage, and process excursions. Controlled by cleanroom class, filtration, tool design, wet cleans ([[clean]]) and inspection ([[inspect]]).`,
deep:`### Critical-area integral
Expected number of killers on a die:
$$\\lambda = \\int_{x_{\\min}}^{\\infty} A_c(x)\\, D(x)\\,dx, \\qquad D(x) = \\frac{k}{x^{3}}$$
so $D_0$ is an effective density, $D_0 = \\lambda/A$. For parallel wires of width $w$ and spacing $s$ (length $L$), the short critical area for defects of size $x>s$ is approximately $A_c(x) \\approx L\\,(x-s)$ for $x<s+w$ and saturates thereafter, so the layer's contribution is
$$\\lambda_{\\mathrm{short}} \\approx k\\,L\\int_{s}^{\\infty}\\frac{(x-s)}{x^{3}}dx=\\frac{kL}{2s}$$
(for small $w$). Contribution scales as $1/s$: halving spacing doubles the kill rate from the same particle population, which is why each shrink requires a particle-count reduction.

### Measurement
$D_0$ is inferred from yield data, from SRAM test vehicles with known critical-area maps, or from e-beam voltage-contrast inspection of kill structures. Optical inspection detects sub-wavelength defects through scattering, but the non-killer fraction is large, so inspection-to-yield correlation (kill ratio) is a continuous calibration task ([[inspect]], [[metrology]]).

### Frontier
- Stochastic EUV defects add a non-Poisson dose-dependent term: failure probability falls exponentially with dose but throughput and resist loading limit it.
- Sub-5 nm materials (Ru, Mo interconnects) and backside processes bring new killer modes.
- Open: reliable early-life D0 forecasting from inline signals before electrical test.

### Kill ratio
Inspection finds many more defects than kill dies. The **kill ratio** $\\kappa_d$ of a defect type is the probability that a defect of that type kills the die it lands on; the effective yield-limiting density is
$$D_0 = \\sum_{j}\\kappa_{d,j}\\,D_{\\mathrm{insp},j}$$ summed over defect classes $j$ with inspected density $D_{\\mathrm{insp},j}$.
Kill ratios are calibrated by overlaying inspection maps with electrical test maps. They vary strongly by layer, defect class (particle, scratch, residue, void, bridge) and defect size: large particles on dense metal levels have kill ratios near 1; small particles on relaxed layers can be near 0. This is why fabs track *killer* defect density by class rather than total defect counts.

### Why the exponent in the size distribution matters
With $f(x)\\propto x^{-3}$, the total number of defects above a size $x_0$ scales as $x_0^{-2}$, so shrinking the minimum killer size by 30% (one node) multiplies the number of potentially killing defects by about 2 for the same contamination level. Therefore each node demands roughly twice the cleanliness at the smaller size, a quantitative statement of why contamination control cost rises with each shrink.`}});

N({id:'ymodel-die-cost',parent:'ymodel',ord:14,title:'Die cost equation and dies per wafer',short:'Cost per good die = wafer cost / (dies per wafer x yield) + test and packaging, with worked numbers for small and reticle-size dies.',tags:'die cost dies per wafer gross die good die cost equation reticle limit',
levels:{
simple:`To find what one chip costs, divide the price of a wafer by the number of working chips on it. A wafer holds more small chips than large ones, and fewer of the large ones work. So a chip twice the size costs well over twice as much.

Packaging and testing add more. That is why a huge AI chip sells for thousands of dollars while a small phone chip costs a few dozen.

Companies also lose some chips again during packaging and final testing.`,
grad:`### Dies per wafer
For a 300 mm wafer and die area $A$ (mm$^2$), a standard approximation (edge loss included):
$$\\mathrm{DPW} \\approx \\frac{\\pi (d/2)^2}{A} - \\frac{\\pi d}{\\sqrt{2A}}$$ $d=300$ mm; real counts also depend on die aspect ratio and scribe-lane width.

### Cost of a good die
$$C_{\\mathrm{die}} = \\frac{C_{\\mathrm{wafer}}}{\\mathrm{DPW}\\cdot Y}, \\qquad C_{\\mathrm{chip}} = \\frac{C_{\\mathrm{die}} + C_{\\mathrm{test}}}{Y_{\\mathrm{pkg}}} + C_{\\mathrm{pkg}}$$
Package and test yield loss compound for multi-die products ([[pkg]], [[ftest]]).

### Worked examples (illustrative: wafer USD 20,000, $D_0=0.1$/cm$^2$, negative binomial $\\alpha=3$)
| Die | Area | DPW | Yield | Cost per good die |
|---|---|---|---|---|
| Phone SoC | 100 mm$^2$ | ~640 | ~90.5% | ~USD 35 |
| Mid GPU | 400 mm$^2$ | ~143 | ~69% | ~USD 205 |
| Reticle-size AI die | 800 mm$^2$ | ~65 | ~49% | ~USD 630 |

Doubling area from 400 to 800 mm$^2$ raises the cost per good die about 3x.

### Sensitivities
- A 10% wafer price increase raises die cost 10%; going from $D_0=0.1$ to 0.05 for the 800 mm$^2$ die lifts yield from 49% to ~70%, cutting die cost ~30%.
- Salvage (binning, disabled cores, redundant SRAM) raises effective yield above functional yield; AI GPUs ship with several SMs disabled for this reason.
- Wafer-edge exclusion, scribe width (~50-100 micrometers), and reticle field stitching further adjust DPW.

### Beyond the die: packaging and test
For AI accelerators the package can cost as much as the die. A large CoWoS package integrates one or two compute dies, six to eight HBM stacks and a silicon interposer; each element has its own yield, and a failure at assembly wastes all the known-good dies attached. Chip-last assembly flows and known-good-die testing reduce this loss ([[cowos]], [[sort]]).`,
deep:`### Optimal die size
Cost per good die grows superlinearly with area. Under Poisson yield, the cost per unit *silicon area that yields* is $C_{\\mathrm{wafer}}\\,e^{AD_0}/(\\mathrm{wafer\\ area})$ per unit good area, so cost per good area rises exponentially. For a system needing total silicon area $A_{\\mathrm{tot}}$, split into $k$ dies of area $A_{\\mathrm{tot}}/k$, with perfect known-good-die test, cost per system is proportional to $k\\,\\frac{A_{\\mathrm{tot}}}{k}\\,e^{A_{\\mathrm{tot}}D_0/k}$, decreasing in $k$. Chiplet partitioning is favored until packaging cost and yield per interconnect offset it ([[ymodel-chiplet-econ]]).

### Full cost model
$$C_{\\mathrm{sys}} = \\sum_{i}\\frac{C_{w,i}}{\\mathrm{DPW}_i Y_i} + C_{\\mathrm{interposer}} + C_{\\mathrm{assembly}}\\Big/\\prod_j Y_{\\mathrm{bond},j} + C_{\\mathrm{test}}$$
Interposer (CoWoS-S silicon area ~2-3x reticle) and HBM stack costs may exceed the compute die cost for AI accelerators ([[cowos]], [[hbm]]).

### Reticle limit
Single exposure field is 26 x 33 mm = 858 mm$^2$ (low-NA); High-NA halves the field to ~26 x 16.5 mm, forcing stitching or smaller dies ([[highna]]). Practical dies top out ~800 mm$^2$.

### Frontier
- Cost-aware chip architecture treats $D_0$, $\\alpha$ and wafer price as design inputs ([[dtco]]).
- Open: accurate cost models for 3D stacks with hybrid bonding where yield depends on pad pitch and surface particle control ([[hybrid]]).

### Assembly yield compounding
For a package with $n$ components with yields $y_i$ at assembly (including bonding and test escape), the package-level yield is $\\prod_i y_i$. With one compute die, eight HBM stacks (each at 0.98) and an interposer (0.97), the compounded assembly yield is $0.98^{8}\\times 0.97\\approx 0.83$ if all must be good and no rework is possible. The economic loss is the cost of the *good* components thrown away along with the failed assembly, which at AI-accelerator prices is large. This is why advanced packaging lines pay for extensive pre-assembly test and why rework (replacing a defective stack) is valuable where technically possible.

### Sensitivity summary
For a reticle-scale die, a 10% improvement in yield lowers die cost by about 9%, whereas a 10% cut in wafer price lowers it by 10%; both levers matter, but yield improvements also raise the number of sellable units per wafer and so relieve capacity constraints, which is why foundries and customers invest heavily in yield learning when capacity is scarce ([[yield-learning]]).`}});

N({id:'ymodel-chiplet-econ',parent:'ymodel',ord:15,title:'Chiplet economics, binning and redundancy',short:'How splitting dies, reusing IP, binning and spare cores trade yield, packaging cost and performance.',tags:'chiplet economics binning redundancy salvage ucie amd epyc interposer',
levels:{
simple:`Instead of one giant chip, designers can build several smaller chips ("chiplets") and join them in a package. Small chips yield better, and different chiplets can use different manufacturing processes: the fast cores on the newest process, the input/output pieces on an older, cheaper one.

Chipmakers also add spare circuits and sell partly defective chips as lower-tier products. Both tricks turn silicon that would be scrapped into revenue.

Think of building a large shelf from many small boards instead of carving it from one huge plank: a flaw ruins only one small board.`,
grad:`### Why chiplets
1. **Yield:** smaller dies have higher yield ([[ymodel-negbin]]); known-good-die test before assembly avoids wasting good dies.
2. **Node mix:** put logic on N3/N2, analog and I/O on N6/N12 or older, at lower wafer cost per mm$^2$. AMD EPYC and Ryzen popularized this (CCD + IOD), Intel Meteor/Lunar Lake use tiles, Nvidia Blackwell uses two reticle dies joined by a high-bandwidth link.
3. **Reuse and time-to-market:** one chiplet serves many SKUs; UCIe provides a standard die-to-die interface.
4. **Beyond the reticle:** packages combine more silicon than a single die can have.

### Costs
- Interposer or bridge (CoWoS-L/S, EMIB, Foveros), assembly yield, die-to-die interface area and power (UCIe energy ~0.25-0.5 pJ/bit advanced package, est.), and test complexity.
- Advanced packaging capacity became a bottleneck in 2023-26 ([[cowos]]).

### Binning and redundancy
- **Redundancy:** SRAM rows/columns with repair fuses; spare cores or SMs.
- **Binning:** dies with defective blocks sold as lower SKUs. For a die with $n$ identical blocks needing at least $k$ working, yield is a binomial sum, much higher than requiring all $n$.
- **Speed binning:** parametric spread sorted by frequency/voltage ([[sort]]).

Example: a GPU with 144 SMs sold with 132 enabled (illustrative) lets dies with up to 12 defective SMs ship.

### Trade-off
Chiplets win when yield loss of a monolithic die exceeds packaging cost and inter-die penalties; for small dies (under ~150 mm$^2$) monolithic is cheaper.

### When monolithic still wins
For small dies, die-to-die interfaces take area and energy and add packaging cost, so monolithic design is cheaper. For latency-critical, tightly coupled logic (the core and its first-level caches), splitting the die across a link adds latency and energy. Many designs therefore use chiplets only where the data movement across the cut is modest.`,
deep:`### Redundancy yield formula
For $n$ blocks each independently good with probability $q$ (from $q=e^{-a D_0}$ with block area $a$), at least $k$ good blocks:
$$Y_{\\mathrm{blocks}} = \\sum_{j=k}^{n}\\binom{n}{j}q^{j}(1-q)^{n-j}$$
The total functional yield is $Y_{\\mathrm{blocks}}\\cdot Y_{\\mathrm{non\\mathrm{-}redundant}}$, where the non-redundant area (control, I/O, interconnect) sets the ceiling. Redundancy has diminishing returns because spare area itself costs wafer area.

### Chiplet partition optimization
Choose die areas $A_i$ to minimize
$$\\sum_i \\frac{C_{w}(\\mathrm{node}_i)\\,A_i}{\\mathrm{(wafer\\ area)}\\,Y_i} + C_{\\mathrm{pkg}}(k) + \\mathrm{(D2D\\ area\\ overhead)}$$
with D2D overhead scaling with the cut bandwidth. Cut points are chosen where communication is sparse (cache hierarchy, I/O). Because bandwidth cost across a cut rises steeply for compute-to-compute splits, high-end GPUs keep two big dies joined by ~10 TB/s links.

### Frontier
- Hybrid bonding SoIC at sub-10 micrometer pitch ([[hybrid]]) lowers D2D energy but raises bond-yield sensitivity.
- Backside power and 3D logic-on-logic add thermal limits to chiplet stacking ([[bspdn]]).
- Open problems: standardized known-good-die test across vendors, thermal and warpage yield in large interposers, and supply of advanced packaging capacity.

### A worked comparison
Compare one 800 mm$^2$ monolithic die against two 400 mm$^2$ chiplets at the same wafer cost and with negative-binomial yield ($D_0=0.1$/cm$^2$, $\\alpha=3$): monolithic yield is about 49%, chiplet yield about 69% each. Silicon cost per good system is proportional to area over yield: monolithic $800/0.49\\approx 1626$ mm$^2$-equivalents, chiplets $2\\times 400/0.69\\approx 1164$. The chiplet design saves about 28% of silicon cost before adding interconnect area (perhaps 5-10% extra silicon) and assembly cost, which can consume part or all of the saving at lower volumes. At $D_0=0.05$ the gap narrows, which is why chiplet advantage decreases as a node matures, except where mixing nodes lowers cost further.

### Known-good-die requirement
Chiplet savings assume that each die is tested before assembly. If test escape rate is $e$ per die, the assembled package yield falls by roughly $(1-e)^{n}$ for $n$ dies, and a few percent of escapes on an expensive 8-die package erases much of the yield advantage. Wafer-level test at fine pitch and burn-in screening are therefore part of the chiplet cost, not optional extras ([[sort]], [[ftest]]).`}});

N({id:'ind-moore',parent:'industry',ord:1,title:"Moore's law economics",short:'Moore\'s law was always an economic statement: the cost-optimal number of components per chip doubles on a regular cadence.',tags:'moore law economics cost per transistor dennard rock law scaling',
levels:{
simple:`In 1965 Gordon Moore did not just predict faster chips; he noticed that the cheapest number of parts to put on a chip kept doubling, because making each part cheaper outpaced the growing cost of factories. For decades that held, and electronics got cheaper every year.

Today transistors still get smaller, but each new generation of factory is so expensive that the saving per transistor has mostly vanished at the leading edge. Progress now comes from clever design and packaging, not just shrinking.`,
grad:`### The original statement
Moore (1965): the complexity for minimum component cost has doubled every year (revised to every two years in 1975). The trade-off: more components per die lower cost per component until yield loss from a larger die outweighs it. So it is an optimization over die size and yield ([[ymodel-die-cost]]).

### Three coupled laws
- **Moore:** density doubles about every 2 years (now slower).
- **Dennard (to ~2005):** voltage and capacitance scale with size, power density constant. Ended with leakage; clock speeds plateaued.
- **Rock's law:** fab cost doubles about every 4 years ([[fab-capex]]).

### What changed
- Density gains per node fell: logic ~1.6-1.8x (N7-N5) to ~1.15-1.3x for N3E-N2 (company claims); SRAM scaling nearly stalled at N3 (~0.021 micrometer$^2$ bit cell, same as N5), improving modestly at N2.
- Wafer cost per node rose ~15-30% ([[fab-wafer-cost]]), so the cost per transistor flattened or rose at advanced nodes ([[moore-cost-transistor]]).
- Design cost per chip exploded ([[moore-design-cost]]).

### Where progress continues
1. **System-technology co-optimization:** GAA/nanosheets ([[gaaflow]]), backside power ([[bspdn]]), High-NA ([[highna]]).
2. **Heterogeneous integration:** chiplets and 3D stacks ([[ymodel-chiplet-econ]], [[hybrid]]).
3. **Architecture:** domain-specific accelerators and lower precision for AI.
4. **Memory:** HBM bandwidth growth ([[hbm]]).

"Moore's law is dead" and "alive" are both defensible depending on whether one tracks density, cost, or performance per watt at system level.

### What the data show
Transistor counts per leading-edge logic chip continue to rise: Apple and AMD flagship dies and Nvidia accelerators reached tens to hundreds of billions of transistors. Counts per package rise faster than per die because of chiplets and stacked memory. Meanwhile clock frequency has been nearly flat since the mid-2000s, so performance gains come from parallelism, specialization and memory bandwidth ([[hbm]]).

### How companies talk about it
TSMC quotes a density gain, a speed gain at iso-power and a power reduction at iso-speed for each node. These claims are not additive and depend on a reference design (typically a mix of logic, SRAM and analog), so independent teardowns by TechInsights and others are used to verify density.`,
deep:`### A simple cost-optimum model
Let wafer cost $C_w$, wafer area $S$, die area $A$, density $\\rho$ transistors per area, and Poisson yield. Cost per transistor on a die with $N=\\rho A$ transistors:
$$c_T = \\frac{C_w\\,A}{S\\,Y(A)\\,\\rho A}=\\frac{C_w}{S\\rho}\\,e^{AD_0}$$
(ignoring edge effects). With $A$ fixed by product need, $c_T \\propto C_w/\\rho$: the "Moore dividend" requires $\\rho$ to grow faster than $C_w$. If $C_w$ grows $g_w$ and $\\rho$ grows $g_\\rho$ per node, the cost per transistor changes by $g_w/g_\\rho$. Historically $g_w\\approx 1.1$, $g_\\rho\\approx 1.8$: factor 0.61. Now $g_w\\approx 1.2$-1.3, $g_\\rho\\approx 1.15$-1.3: factor $\\approx 1$.

### Moore's optimum
Moore's minimum arises because each die carries a fixed cost $c_f$ (test, package, handling) independent of area. Cost per component is
$$c_T(A) = \\frac{c_f}{\\rho A} + \\frac{C_w}{S\\rho}\\,e^{AD_0}$$
The first term falls with $A$ and the second rises, so a minimum exists where $c_f/A^{2} = (C_w D_0/S)\\,e^{AD_0}$. Real products sit away from this optimum (small phone dies, large dies with repair), so the law described the frontier of what was economic, not a typical product.

### Frontier (2024-26)
- Imec and industry roadmaps extend to the angstrom era (A14, A10) with CFET, 2D-channel materials, and backside power ([[device]], [[archs]]).
- Counter-arguments: cost per transistor measured on actual products (not wafers) still falls for memory and analog; and AI performance per dollar gains come mostly from architecture and packaging, not density.

### Power and the end of Dennard scaling
Dynamic power per unit area scales as $P/A\\propto C V^{2} f\\,\\rho$. Under ideal Dennard scaling, shrinking linear dimensions by $1/\\kappa$ scales capacitance as $1/\\kappa$, voltage as $1/\\kappa$, frequency as $\\kappa$ and density as $\\kappa^{2}$, giving constant $P/A$. Once voltage stopped scaling (threshold voltage and leakage limits near 0.7-0.8 V), power density rose with each node, forcing multicore designs, dark silicon and aggressive power gating. The present levers are lower-voltage devices (GAA, high-mobility channels), backside power for lower resistive loss ([[bspdn]]), and architectural efficiency.`}});

N({id:'moore-cost-transistor',parent:'ind-moore',ord:0,title:'Cost per transistor: the 28 nm inflection',short:'Why cost per transistor stopped falling around 28 nm by some analyses, and what the evidence actually shows.',tags:'cost per transistor 28nm inflection ibs nvidia wafer price density sram',
levels:{
simple:`For fifty years each new chip generation made transistors cheaper. Some analysts argue that stopped around the 28 nm generation (about 2012): newer processes squeeze in more transistors, but the wafers cost so much more that the price per transistor is flat or rising.

This is debated. Cost depends on the type of chip and on volume. But it explains why people now pay extra for the newest chips only when they really need the speed or power savings.

Experts disagree on the exact numbers.`,
grad:`### The claim
IBS (Handel Jones) and others report that cost per gate/transistor reached a minimum at 28 nm planar and rose at 20 nm and FinFET nodes; Nvidia executives made similar statements in 2022-23. The effect is stronger for SRAM-heavy designs, and weaker for logic-heavy ones.

### The arithmetic
$$\\frac{c_T(n+1)}{c_T(n)} = \\frac{p_{n+1}}{p_n}\\cdot\\frac{\\rho_n}{\\rho_{n+1}}$$
With est. wafer prices (N5 ~16-18k USD, N3 ~20-23k, N2 ~25-30k) and density gains (N5 to N3E ~1.3x logic, 1.0x SRAM; N3E to N2 ~1.15x logic), cost per logic transistor is approximately flat N5 to N3 and rises ~5-15% at N2 (est.). The analysis depends on the mix of logic, SRAM and analog on a die; mixed SoCs see smaller gains than pure logic.

### Counter-evidence
- For memory, cost per bit continued to fall (3D NAND layers, DRAM nodes, though DRAM scaling is slowing) ([[dram]], [[nand]]).
- Cost per transistor for *a given product at higher performance* fell because denser nodes allow more cores per die; per-performance cost fell even when per-transistor cost did not.
- Mature-node wafers (28 nm) deliver the cheapest per-transistor cost; this is why many chips remain on old nodes ([[players-mature]]).

### Implications
1. Leading-edge nodes are adopted by products where performance, power or area have outsized value (phones, data-center AI).
2. Chiplet mixes put only the performance-critical logic on the newest node ([[ymodel-chiplet-econ]]).
3. Cost curves shift value toward packaging and architecture.

### How to test the claim yourself
Take two nodes' published density (transistors per mm$^2$ for a reference logic cell) and wafer prices (estimates). Divide price per wafer by transistors per wafer and compare. The answer is sensitive to which design is used: a CPU core, a GPU SM array and an SRAM macro scale differently. For SRAM-dominated designs the ratio often rises; for logic-dominated designs it is roughly flat to slightly rising at the newest nodes (est.).`,
deep:`### Decomposing the inflection
Per-wafer price is $p = p_{\\mathrm{cap}}+p_{\\mathrm{var}}+m$ and per-wafer good-transistor count is $\\rho S Y$. Drivers of the 28 nm break:
1. Multiple patterning (LELE, SAQP) at 20 nm and below added mask and etch steps per layer without proportionate density gain ([[multipat]]).
2. FinFET added process complexity (fin etch, epi, gate-last).
3. Defect density at FinFET nodes started higher.
4. SRAM scaling stalled: cell area ratio per node dropped from 0.5 to ~0.9-1.0 (N5 to N3E) which matters since caches are 30-60% of area in many designs.

### Alternative metric: cost per unit of performance
Let performance scale with $\\rho\\,f$ for parallel workloads. Cost per performance $\\propto c_T/(\\mathrm{frequency\\ gain})$; frequency gain per node is now a few percent at iso-power, so this metric is also flat.

### Open questions
- Measuring cost reliably: wafer prices are private; estimates from supply-chain reports carry $\\pm 15$-20% (est.). Any claim of a precise ratio is uncertain.
- Whether High-NA single exposure lowers the cost curve vs EUV double patterning at 14-10 angstrom ([[highna]]), and whether CFET and backside power add enough density to restore $\\rho_{n+1}/\\rho_n\\ge 1.3$ ([[bspdn]]).

### Cost per good transistor including yield
A fuller expression includes yield and edge loss: $c_T = p/(\\mathrm{DPW}\\cdot Y\\cdot N_T)$ with $N_T=\\rho A$ transistors per die. Mature yield makes $Y$ similar across nodes in steady state, but at launch the new node has lower $Y$ and the older node higher, so the new-node penalty is largest in the first year. The sign of the cost change also depends on whether the product uses the density gain to shrink the die (cost down, volume up) or to add function (die size constant, performance up). Most advanced products choose the second path, so cost per die is flat or rising while performance per die rises sharply, which is the economic basis of the premium pricing of leading-edge chips.`}});

N({id:'moore-design-cost',parent:'ind-moore',ord:1,title:'Design cost and mask-set cost by node',short:'Chip design cost rose from ~USD 40M at 28 nm to est. USD 500-700M+ at 3/2 nm, limiting who can use leading nodes.',tags:'design cost nre mask set cost ibs node tape-out verification software',
levels:{
simple:`Creating a new advanced chip is like producing a big-budget film before a single ticket is sold. Teams of hundreds of engineers spend years on design, verification and software, and then pay for a set of photomasks. All of this happens before any chip is sold.

At the newest processes this up-front cost runs into hundreds of millions of dollars per chip, so only products that will sell in huge numbers, or at high prices, justify it.

Reusing earlier designs is the main way to cut the bill.`,
grad:`### Estimates (IBS-type figures, widely cited; treat as est.)
| Node | Full design cost (USD) |
|---|---|
| 28 nm | ~40M |
| 7 nm | ~220-300M |
| 5 nm | ~420-540M |
| 3 nm | ~590-650M |
| 2 nm | ~700M+ |

Costs include architecture, IP licensing, RTL, verification (about half of effort), physical design, software and validation, prototyping and masks.

### Mask set
A leading-edge mask set (80+ layers, ~25-30 EUV) is est. USD 30-50M+ at N3/N2; 28 nm sets are a few million USD. EUV mask blanks and writing are expensive, and a re-spin costs a fraction to all of it ([[masks]], [[euvmask]], [[maskwrite]]).

### Why it grows
- More layers, more design rules, more corners and variation modeling ([[signoff]]).
- Verification complexity scales superlinearly with gate count.
- Software stack and validation on silicon.
- IP licensing (high-speed SerDes, HBM PHY, UCIe) at advanced nodes.

### Consequences
1. Product concentration: few firms can afford leading-edge SoCs.
2. Reuse and chiplets reduce NRE per product ([[ind-fabless]]).
3. EDA vendors push AI-assisted design to cut effort ([[design]]).
4. Break-even volume: $Q^{*}=F/(P-c)$ ([[ind-fabless]]).

### Mature nodes
Design at 40-65 nm costs ~USD 10-30M and a mask set under USD 2M, supporting the long tail of automotive, industrial and IoT chips.

### Where the effort goes
Typical breakdown of a large SoC project (est.): architecture and RTL design 20-25%, verification 35-45%, physical design and signoff 15-20%, software and firmware 10-20% (rising), IP licensing and tools the remainder. Teams of several hundred engineers working 2-3 years are common. Respins at advanced nodes can add tens of millions of USD and 3-6 months.`,
deep:`### Verification cost scaling
Gate count $G$ doubles each node; verification effort grows faster, often modeled as $E_v\\propto G^{\\beta}$ with $\\beta\\approx1.2$-1.5 because the state space grows combinatorially and corner counts multiply (PVT x aging x multi-mode). Emulation and FPGA prototyping capex (Cadence Palladium/Protium, Synopsys ZeBu, Siemens Veloce) is a fixed overhead of tens of millions per large project.

### Mask economics
EUV mask cost is dominated by multilayer blank defect-free yield and e-beam write time. Multi-beam mask writers (IMS) reduce write time for complex curvilinear masks; curvilinear ILT masks raise write data volumes ([[opc]], [[maskwrite]]). Mask cost per wafer is amortized over volume: with mask set $M$ and $Q_w$ wafers, per-wafer cost is $M/Q_w$; for low-volume products this can exceed the wafer price, motivating MPW shuttles (multi-project wafers) where several designs share one mask set.

### Probability-weighted cost
Expected NRE includes respin probability. If each tape-out has probability $q$ of requiring a respin, expected mask-and-fab cost multiplies by $1/(1-q)$; with $q\\approx 0.3$-0.5 for first-pass advanced designs (est.), the expected multiplier is 1.4-2.

### Frontier
- AI/ML in EDA (reinforcement learning placement, generative RTL) is reported to compress design cycles 10-30% (vendor claims, est.).
- Chiplet standardization (UCIe) and open design (RISC-V, open PDKs) aim to reduce NRE for smaller players; adoption at advanced nodes is limited by IP and foundry access ([[ind-fabless]]).

### Fixed cost and market structure
NRE of this size acts as a fixed cost that produces concentration: with product revenue $R$ and gross margin $g$, a design is viable only if $gR>F$, so the minimum viable market grows with each node. At $F\\approx 5\\times 10^{8}$ USD and $g=0.5$, revenue must exceed about USD 1B over the product life. That condition is met by flagship phone SoCs, data-center CPUs and AI accelerators, and by few other products, and explains why most chip startups target mature nodes or use chiplets to reuse prior design ([[ind-fabless]]).`}});

N({id:'ind-players',parent:'industry',ord:2,title:'Foundry players and roadmaps (2026)',short:'TSMC, Samsung, Intel Foundry, SMIC and Rapidus: where each stands on nodes, customers and capacity as of late 2026.',tags:'foundry roadmap tsmc samsung intel smic rapidus n2 18a sf2 a16 a14',
levels:{
simple:`Only a few companies can make the most advanced chips. TSMC in Taiwan is far ahead in volume and reliability. Samsung and Intel are working to catch up and win big customers. SMIC in China makes advanced-ish chips with older tools under tight restrictions. Rapidus in Japan is a new start-up foundry trying to produce 2 nm chips from 2027.

The race is about two things: who first gets a new transistor and power-delivery design working at high yield, and who can fill a fab with customers.`,
grad:`### Snapshot, late 2026 (company statements and press)
| Foundry | Leading node in volume | Next | Position |
|---|---|---|---|
| TSMC | N2 (GAA nanosheet), HVM since Q4 2025 | A16 (backside power; production-ready 2026, volume 2027), A14 (volume 2028) | ~70% of foundry revenue (est.), dominant AI/HPC share |
| Samsung Foundry | SF3, SF2 | SF2P/SF2X, SF1.4 timing uncertain | ~7% share (est.); Tesla AI6 contract |
| Intel Foundry | 18A (RibbonFET + PowerVia) in products since early 2026 | 18A-P, 14A (High-NA, risk ~2027, volume ~2028) | Anchor internal volume, few named external customers |
| SMIC | 7 nm-class (N+2), N+3 (labelled 5 nm-class by SMIC, far less dense than TSMC/Samsung 5 nm per TechInsights) via DUV multipatterning | Domestic EUV effort reported | ~5-6% share (est.), constrained by tools and yield |
| Rapidus | 2 nm pilot line (Chitose, Hokkaido) | Customer volume target 2027 | Government-backed; no volume yet |

### How they compare
Leadership is determined by three things: transistor/power-delivery technology ([[gaaflow]], [[bspdn]]), yield learning speed ([[yield-learning]]), and an ecosystem of IP, EDA and packaging ([[cowos]], [[ind-fabless]]). TSMC leads on all three; Intel claims transistor/power-delivery parity at 18A and leads in some backside-power integration; Samsung introduced GAA first (SF3, 2022) but has struggled to turn it into yield and customers.

### Individual pages
[[players-tsmc]], [[players-samsung]], [[players-intel]], [[players-smic]], [[players-rapidus]], [[players-mature]].

### How to judge claims
Roadmap slides name nodes by marketing labels ("2 nm", "18A", "SF2"), not by a physical dimension. Compare nodes by measured logic density (transistors per mm$^2$), SRAM bit-cell area, performance at iso-power and, above all, yield and volume. Independent teardown firms (TechInsights, SemiAnalysis, Chipworks heritage) publish density estimates that often differ from company claims by 10-20%.`,
deep:`### Why leadership is sticky
Foundry competition has increasing returns: early volume brings yield learning ([[yield-learning]]), which brings customers, which brings volume. Define customer choice by expected die cost $c_i = p_i/(\\mathrm{DPW}\\cdot Y_i)$ plus a design-porting cost $P$ and a supply risk premium. A customer with a TSMC-based design switches only if $c_{\\mathrm{alt}} + P/Q < c_{\\mathrm{TSMC}}$ over product volume $Q$. With $P\\sim$ tens to hundreds of millions of USD, the alternate must offer a large discount or capacity TSMC cannot provide. In 2025-26 AI capacity scarcity (N3 and CoWoS) widened the set of customers for whom capacity access justified a second source.

### Technology differences that matter in 2026
- **Transistor**: all three leading foundries use gate-all-around nanosheets (TSMC N2, Samsung SF2, Intel 18A). Differences: stack count, work-function metal strategy, and contact resistance.
- **Power delivery**: Intel 18A deploys backside power (PowerVia) first; TSMC's A16 (Super Power Rail) connects backside power to source/drain directly and targets higher density; Samsung SF2Z is planned with backside ([[bspdn]]).
- **Lithography**: Intel chose High-NA for 14A; TSMC said it would not need High-NA for A16 and has been cautious for A14, relying on low-NA multi-patterning ([[highna]], [[multipat]]).

### Frontier
- Open question whether Intel 14A reaches external customer volume (named engagement from Tesla/TeraFab reported April 2026; others unannounced).
- Open question whether Samsung's SF2 yield reaches parity enough for large external accounts.
- SMIC's progress depends on DUV multi-patterning yield and domestic tools ([[players-smic]]).

### Competitive dynamics as a repeated game
Leading-edge foundry capacity is added in big steps and customers commit early. Each foundry chooses a technology bet (for example High-NA or not, backside power now or later) before knowing the others' yields. TSMC's strategy of conservative tool adoption (low-NA multi-patterning where possible) minimizes technology risk and exploits learning, while Intel's more aggressive adoption of High-NA and backside power accepts risk for a chance to leapfrog. Which strategy pays depends on whether the new tool lowers cost per layer enough to offset its learning cost ([[highna]]).`},
policy:{who:`TSMC ~70%, Samsung ~7%, SMIC ~5-6% of foundry revenue (est., TrendForce-type tracking, 2026). Over 70% of advanced-node (sub-7 nm) logic wafer output is in Taiwan (est.), the rest mainly in Korea and increasingly the US.`,choke:`Leading-edge logic manufacturing plus CoWoS packaging at TSMC; Intel and Samsung are the only credible alternates.`,china:`SMIC and Huawei-linked fabs (SiCarrier ecosystem) produce 7 nm-class and reportedly '5 nm-class' parts (much less dense than true 5 nm) without EUV; volumes and yields remain constrained.`,controls:`US Entity List (SMIC since 2020), foundry due-diligence rule (Jan 2025) and tool controls limit advanced-node manufacturing in China; see [[ind-controls]].`}});

N({id:'players-tsmc',parent:'ind-players',ord:0,title:'TSMC: position and roadmap',short:'~70% of foundry revenue, N2 in volume, A16/A14 next; USD 60-64B 2026 capex and a multi-site global footprint.',tags:'tsmc n2 a16 a14 arizona kumamoto dresden capex gross margin cowos',
levels:{
simple:`TSMC is the world's largest chip foundry and makes the processors in most iPhones, Nvidia AI accelerators and AMD chips. Its newest process, called N2, entered volume production at the end of 2025.

TSMC is building factories in Arizona, Japan and Germany to be closer to customers and to answer political pressure, but the most advanced production remains mostly in Taiwan. In 2026 it is spending around USD 60 billion on expansion because AI demand is outrunning supply.

Its customers include nearly every major chip designer.`,
grad:`### Financial position (Q3 2026 call, October 2026)
- Q3 gross margin 66.4%; Q4 guidance 65-67%.
- FY2026 USD revenue growth guided to ~44%; capex USD 60-64B.
- Wafer revenue mix: 3 nm 33%, 2 nm 8%, advanced (7 nm and below) 79%; HPC 68% of revenue, smartphone 21%.
- Overseas fabs dilute gross margin by ~2 points in 2026, widening to 3-4 points later (company guidance).
- Management said 2026-28 capex would be significantly higher than 2023-25, but press coverage described a more cautious tone on 2027.

### Roadmap (company statements)
- **N2**: nanosheet GAA, HVM from Q4 2025; N2 family capacity expected to more than double in 2027.
- **N2P / A16**: A16 adds Super Power Rail (backside power to source/drain), production-ready in 2026 with volume in 2027 (TSMC, April 2026); best for HPC.
- **A14**: second-generation nanosheet, production 2028; no High-NA required at introduction per TSMC.
- **Packaging**: CoWoS capacity expanded several-fold since 2023; SoIC hybrid bonding and CoPoS panel-level in development ([[cowos]], [[hybrid]]).

### Global footprint
- **Arizona**: Fab 1 (N4) in volume since late 2024; Fab 2 (N3) schedule pulled in to ~Q3 2027; total plan USD 165B including six fabs, two packaging plants and R&D; evaluating a Texas site.
- **Japan (JASM, Kumamoto)**: Fab 1 (12-28 nm) running; Fab 2 timing slipped, reports point to ~2028.
- **Germany (ESMC, Dresden)**: 28/22 nm and 16/12 nm, targeted 2027 ([[sub-eu]]).
- **Taiwan** keeps the leading edge (N2/A16/A14 first).

### Strengths and risks
Yield learning speed, ecosystem, and customer trust ([[ind-models]]). Risks: concentration in Taiwan ([[ind-taiwan]]), power and water, tariffs, and export-control compliance for Chinese-linked customers.`,
deep:`### Why TSMC's margin is high at massive scale
Pricing: $p = c_w + m$, with $m$ large because customers face high switching cost. At 66% gross margin and est. blended wafer revenue ~USD 6-8k (TSMC revenue per 12-inch equivalent wafer, est.), blended wafer cost is ~one-third. Leading-node wafers are priced est. 3-4x the blended average. Margin dilution from new nodes follows a pattern: each new node enters at lower margin (~initially 10+ points below corporate margin), rising as yield and utilization improve ([[yield-learning]]).

### Capex arithmetic
At USD 62B capex and ~USD 170-180B revenue (2026 est. from ~44% growth on 2025), capex/revenue is ~35%. If equipment is depreciated over 5 years, steady-state depreciation of ~USD 12B per USD 60B vintage implies depreciation rising sharply through 2028 ([[fab-depreciation]]), the mechanism behind management guiding gross margin dilution from overseas fabs and node transitions.

### Technology notes
- N2 achieves ~1.15x logic density and 10-15% speed or 25-30% power gain over N3E (TSMC claims).
- A16 backside contact (Super Power Rail) trades extra process steps (wafer bonding, thinning, nano-TSV) for lower IR drop and 8-10% speed or 15-20% power gain over N2P (company claims; independent verification pending).

### Frontier
- AI demand duration: sustained at least through 2027 per management; open risk is customer capex normalization.
- Overseas yield and cost parity (Arizona reported yields comparable to Taiwan for N4).
- Policy: Taiwan's "N-1" style rules (overseas fabs one generation behind) reported; exact status should be checked.

### Customer concentration and pricing power
A small set of customers (Apple, Nvidia, AMD, Broadcom, Qualcomm, MediaTek, plus hyperscaler-designed silicon) accounts for the majority of leading-edge revenue. Because these customers co-plan roadmaps years ahead, TSMC's capex is partly underwritten by commitments; the risk is correlated demand across customers if AI capex slows. TSMC reported HPC as roughly two-thirds of revenue in Q3 2026, a mix shift from smartphones that raises both margin and exposure to a single end market.`},
policy:{who:`Share of foundry revenue ~70% (est.); approximately all of Nvidia, AMD, Apple and most hyperscaler AI silicon is built on TSMC nodes and CoWoS.`,choke:`CoWoS capacity and N3/N2 wafers; EUV scanner availability from ASML.`,china:`TSMC reportedly halted shipments of 7 nm-and-below AI chips to Chinese customers from Nov 2024; its Nanjing fab operates under US authorization (VEU status ended end-2025 and an annual license arrangement was reported for 2026).`,controls:`Subject to US foundry due-diligence rule (Jan 2025) and Entity List compliance; US CHIPS award USD 6.6B ([[sub-chips-act]]).`}});

N({id:'players-samsung',parent:'ind-players',ord:1,title:'Samsung Foundry',short:'First to GAA (SF3, 2022); SF2 in Exynos 2600; Tesla AI6 contract at Taylor, Texas; share about 7% and under margin pressure.',tags:'samsung foundry sf2 sf3 gaa taylor tesla exynos mbcfet',
levels:{
simple:`Samsung makes both memory chips and, as a foundry, chips for other companies. It was the first to ship a new transistor type (gate-all-around) in 2022, but struggled to get enough working chips and lost big customers to TSMC.

It has since won major deals, including one reported at about USD 16.5 billion to make Tesla's future AI chips in a new factory in Texas, and it uses its 2 nm process for its own phone processors.

Whether it can win customers away from TSMC is the key question.`,
grad:`### Technology
- **SF3 (2022)**: first commercial GAA (MBCFET) at 3 nm; limited volume and customers.
- **SF2 (2025-26)**: second-generation GAA; Exynos 2600 (Galaxy S26 generation) is the lead product.
- **SF2P, SF2X, SF2Z (backside power)** and SF1.4 are on the roadmap; timing has slipped before, so check updates.

### Customers and capacity
- Tesla AI6 (and AI5 in part) contract announced July 2025, reported at ~USD 16.5B through 2033, centered at Taylor, Texas.
- Mobile (Exynos), crypto/ASIC, Korean AI start-ups; Nvidia/Qualcomm second-sourcing reported repeatedly but unconfirmed.
- Taylor fab: CHIPS Act award up to USD 4.745B; production start ~2026 (company statements).

### Economics
Samsung Foundry has run losses of several billion USD per year (est.) because of low utilization and yield at 3 nm/2 nm. Its share (~7%) compares to TSMC ~70%. Memory (HBM, DRAM, NAND) profits cross-subsidize foundry investment ([[memory-structure]]).

### Strengths and weaknesses
- Strength: IDM scale, early GAA experience, advanced packaging in-house (I-Cube, X-Cube), memory integration (HBM base die on foundry nodes).
- Weakness: yield learning speed and customer trust ([[yield-learning]]); fewer anchor customers ([[fab-utilization]]).

### Foundry in Samsung's structure
Samsung Electronics' Device Solutions division houses memory, System LSI (chip design, including Exynos and image sensors) and Foundry. System LSI is a captive customer for Foundry, but its volume is far below Apple's at TSMC. Samsung has repeatedly said that foundry profitability is a target for 2027-28, and its competitiveness depends on yield maturity at SF2 and on whether Taylor, Texas ramps to volume on schedule.

### Market signals to watch
- Named external SF2 customers beyond Tesla and captive Exynos volume.
- Reported yield figures from supply-chain sources (treat as unverified unless the company confirms).
- Capex guidance for foundry versus HBM and DRAM, because Samsung allocates a single capital budget across them.`,
deep:`### GAA learnings
Samsung's SF3 introduced wide nanosheets (MBCFET) with variable nanosheet width for design flexibility. Challenges: parasitic capacitance, channel thickness uniformity, work-function metal fill between sheets and source/drain epitaxy ([[gaaflow]], [[epi]]). Yield reports for SF3 and early SF2 circulated in the range of tens of percent for large mobile dies in 2024-25 (press/leak estimates, unverified); company statements indicate improvement through 2026.

### HBM base-die opportunity
HBM4 uses a logic base die built on a foundry process (Samsung uses its own 4 nm; SK hynix uses TSMC). This gives Samsung captive volume and customization leverage, tying foundry to memory ([[hbm]]).

### Economic logic of the Tesla contract
A long-term, volume-committed anchor customer addresses the utilization problem: if the Taylor fab runs at $u$ above break-even, the fab's fixed cost is absorbed ([[fab-utilization]]). The contract's value (~USD 16.5B over ~8 years, ~USD 2B per year) is modest relative to Samsung's capex, but it validates SF2 and could attract others.

### Frontier
- SF2 yield maturity vs TSMC N2; backside-power SF2Z timeline.
- Whether Samsung spins off or restructures its foundry business (rumored repeatedly; no confirmed plan).
- US-based production at Taylor as a hedge for American customers.

### The HBM-foundry link
Samsung can sell customers a package of HBM, a custom HBM4 base die made on its foundry, and logic and packaging. This vertical bundle is a unique option that TSMC and SK hynix can only match through partnership. Whether customers value one-stop supply or prefer independent best-of-breed sourcing is an empirical question; so far, large AI customers have mostly chosen best-of-breed (TSMC logic plus the HBM leader), which is part of why Samsung's foundry-memory synergy has been slow to translate into share.

### Capital allocation tension
Samsung allocates one capital budget across DRAM, HBM, NAND and foundry. When HBM and DRAM margins are high, as in 2025-26, the opportunity cost of spending on foundry capacity rises; when memory is weak, foundry investment is easier to defend. This coupling means foundry strategy is partly determined by the memory cycle ([[memory-cycle]]).`},
policy:{who:`Samsung ~7% of foundry revenue (est.); also ~33% of DRAM revenue (3Q25) and ~29% of NAND revenue (2Q26), per TrendForce.`,choke:`One of only two non-TSMC sources of GAA logic at scale; also a top HBM supplier.`,china:`Samsung operates NAND fabs in Xi'an and back-end sites in China; US removed its VEU status effective end-2025 and replaced it with annual licenses (reported).`,controls:`CHIPS Act award up to USD 4.745B; export-license regime for tools going to its China fabs ([[ctrl-2025-26]]).`}});

N({id:'players-intel',parent:'ind-players',ord:2,title:'Intel Foundry: 18A and 14A',short:'18A (RibbonFET + PowerVia) in product since 2026; 14A with High-NA targeted ~2028; US government and Nvidia are now shareholders.',tags:'intel foundry 18a 14a ribbonfet powervia high-na government stake nvidia panther lake',
levels:{
simple:`Intel invented much of modern chipmaking but lost its lead in the 2010s. Its comeback plan is a new process, 18A, which introduces both a new transistor design and a new way of delivering power from the back of the chip. Chips made on it began shipping in early 2026.

Intel also wants to manufacture chips for other companies. The US government became a large shareholder in 2025, and companies such as Nvidia invested, because America wants a leading-edge chip maker on its own soil.`,
grad:`### Technology
- **18A**: RibbonFET (GAA) + PowerVia (backside power); first products (Panther Lake client CPUs) in early 2026; fabs in Arizona (Fab 52) and Oregon.
- **18A-P**: performance/foundry variant for external customers.
- **14A**: second-generation RibbonFET + PowerDirect, uses High-NA EUV; risk production ~2027 and volume ~2028 (company statements); PDK 0.5 available, 0.9 targeted before customers commit (company statements, 2026) ([[highna]], [[bspdn]]).

### Customers and funding
- Tesla (via the TeraFab project with SpaceX/xAI) reported as 14A user (April 2026); other external customers engaged but largely unnamed.
- US government took ~9.9% equity in August 2025 by converting CHIPS grants (about USD 8.9B); Nvidia invested USD 5B (Sept 2025) and SoftBank USD 2B.
- Ohio fab delayed to ~2030 or later; Germany (Magdeburg) and Poland projects cancelled (2025).

### Business structure
Intel Foundry reports separately; internal products (Intel Products) are the anchor. External volume remains small, so utilization and learning rely on Intel's own demand ([[fab-utilization]], [[yield-learning]]). Advanced packaging (EMIB, Foveros) is a nearer-term foundry offering and has attracted customers due to CoWoS shortages ([[cowos]], [[pkg]]).

### Key uncertainties
18A yield maturity; 14A customer commitments (an investment decision gate); the ability to fund capex while profits are low; separation of foundry from products.

### Product proof points
Intel's own Panther Lake client processors are the first volume products on 18A and serve as the yield and performance reference for outside customers. Server products on 18A (Clearwater Forest) follow. External customers will judge 18A-P and 14A on public yield disclosures, PDK maturity and packaging options. Intel Foundry's advanced packaging (EMIB-T, Foveros) has attracted customers faster than its wafer business because the tools exist today and packaging capacity is scarce.

### What the government stake changes
US government ownership of about 10% (a passive stake) and procurement programs improve Intel's position as a domestic supplier for defense and critical infrastructure, but do not change process physics. Commercial customers still require competitive cost, yield and schedule.`,
deep:`### Backside power in practice
PowerVia routes power through the wafer back, freeing front-side routing, reducing IR drop and allowing higher utilization (Intel's 2023 Intel 4 test-chip results: >90% cell utilization, ~6% frequency gain and ~30% lower supply droop). Cost: wafer bonding to a carrier, thinning and nano-TSVs, plus thermal challenges since the device layer now sits between two metal stacks ([[bspdn]], [[thermal]]).

### 14A and High-NA economics
High-NA single-exposure at 8 nm resolution can replace EUV double patterning on critical layers. Tool cost is ~USD 350-400M each, but one High-NA layer replacing two low-NA exposures may reduce layer cost if throughput (~150-185 wph target) and mask defectivity are adequate. Intel received the first ASML EXE:5000 research tool in 2024 and has since taken production-class units ([[highna]], [[stochastics]]). TSMC's decision to defer High-NA for A14 means the two foundries are testing different cost assumptions.

### Financial constraint
Fab capex of USD 18-20B per year (est., gross; net of partners and subsidies lower) against modest operating profit means Intel Foundry needs external anchor customers and subsidies to reach scale. With break-even utilization of ~70% ([[fab-utilization]]), 14A needs customers beyond Intel's own products.

### Frontier
- External 18A-P wins (Microsoft reported earlier for Maia on 18A; Apple, Nvidia, AMD interest reported but unconfirmed).
- Whether the US government equity plus procurement preferences (e.g., defense RAMP-C, Secure Enclave) is enough to sustain leading-edge competition.

### Break-even logic for 14A
Suppose 14A capex for a 100k wafer-start-per-month class capacity is USD 25-30B. At a wafer price of USD 25-30k and 65% utilization, annual revenue is about USD 20B, enough to cover depreciation (USD 5-6B) and operations, but only if customers fill the fab. Intel's own demand covers part; the rest depends on external commitments. Intel has said it would make the 14A investment decision conditional on external customer commitments, an explicit link between utilization risk and capex ([[fab-utilization]], [[fab-capex]]).`},
policy:{who:`Intel ~ a few percent of foundry revenue externally; historically the only US-based leading-edge logic manufacturer.`,choke:`Only US-owned leading-edge logic fabs; relevant for defense supply (Secure Enclave program).`,china:`Not applicable for fabrication; China is a significant customer market for Intel products.`,controls:`CHIPS Act direct funding converted to ~9.9% US equity (Aug 2025); subject to US export rules for China sales ([[sub-chips-act]]).`}});

N({id:'players-smic',parent:'ind-players',ord:3,title:'SMIC and China advanced logic',short:'SMIC makes 7 nm-class (and reportedly 5 nm-class) logic with DUV multipatterning; 2025 revenue about USD 9.3B, capex about USD 8B.',tags:'smic china advanced logic n+2 n+3 huawei kirin duv multipatterning sicarrier',
levels:{
simple:`SMIC is China's largest chip foundry. Because the US and its allies block it from buying the newest lithography machines, it makes advanced chips with older deep-ultraviolet machines by printing each layer several times. That works, but it is slower, more expensive and gives fewer working chips.

Despite this, SMIC makes processors for Huawei phones and AI chips, and its revenue and factory spending keep growing as Chinese buyers switch to domestic suppliers.

Chinese chip designers, including Huawei, depend on SMIC and a few other domestic fabs for advanced production.`,
grad:`### Technology
- **N+1, N+2 (7 nm-class)** since 2020-23 (Kirin 9000S in Huawei Mate 60, 2023) using DUV immersion with self-aligned double/quadruple patterning ([[multipat]]).
- **N+3 (5 nm-class)**: reported by TechInsights (Dec 2025) in a Huawei Kirin product; densities fall short of true 5 nm and yields are limited (est.).
- Without EUV, the path beyond ~5 nm-class relies on more patterning steps (cost and yield penalty) or domestic EUV, which press reports in late 2025 described as at prototype stage with working chips targeted around 2028-2030 (unverified).

### Scale (company data)
- 2025 revenue USD 9.327B (record); 2025 capex ~USD 8.1B; 2026 capex guided roughly flat.
- Capacity ~1.06 million 8-inch-equivalent wafers per month at end-2025 (+111k y/y).
- Q2 2026 revenue above USD 3B and high utilization on domestic substitution and AI-related demand; management said 2026 growth would exceed the industry average.
- Most volume is mature nodes (28 nm and above): power, image sensors, display drivers, RF.

### Constraints
Tool access ([[ind-controls]]), EUV absence, yield and cost: multi-patterning an advanced layer adds several litho/etch/deposition passes and lowers yield (applying $Y=\\prod Y_\\ell$ over more steps; see [[ymodel-poisson]]). Estimates of 7 nm-class SMIC wafer costs are ~1.5-2x TSMC's equivalent (est.).

### Ecosystem
Huawei (design, HiSilicon), SiCarrier (tools), Naura/AMEC (etch, deposition), SMEE (litho), Hua Hong (mature foundry), CXMT and YMTC (memory) ([[equip-china-sales]]).

### Reading SMIC's financials
SMIC reports revenue by node, by region and by application, and capacity in 8-inch equivalents. Advanced nodes (7 nm and below) are not broken out publicly; analysts infer them from 28 nm and below shares (about 15-20% of revenue, est.). Gross margin has been in the high teens to low 20s percent, far below TSMC's 60%+, which reflects mature-node pricing and the cost of expansion ([[fab-depreciation]]).`,
deep:`### Cost penalty of DUV multipatterning
For a layer that EUV prints in one pass, SAQP on 193i needs ~4 litho passes plus 2-3 spacer deposition/etch cycles. If the process has $n$ such layers each with step yield $y$, line yield falls as $y^{kn}$, with $k$ extra step multiplier. For $n=30$ critical layers, $k=4$ and per-step yield 99.9%, $y^{kn}=0.999^{120}\\approx 89\\%$, compared with 97% for single-pass EUV, before accounting for overlay budget stacking. Overlay error from stacking ($\\sigma_{\\mathrm{tot}}^2=\\sum \\sigma_i^2$) forces tighter tool matching ([[scanner]]).

### Tool constraints
Immersion scanners (ASML NXT:1980i/2000i class) already in China can continue to run; service and spare-part restrictions and the 2024-25 Dutch/US rules limit expansion of advanced capacity ([[ctrl-allies]]). Domestic substitutes for etch, deposition and clean have reached meaningful share at mature nodes but lag for advanced films ([[etch]], [[ald]]).

### Strategic logic
Chinese policy treats SMIC capacity as a strategic hedge; demand is secured by Huawei and government procurement even at higher cost. The question is whether iterative improvements (better multipatterning, domestic EUV) can close the gap to TSMC N3/N2-class density; independent assessments (TechInsights, SemiAnalysis, CSIS) generally put SMIC 2-4 years behind in logic density and further in cost-competitiveness (est.).

### Frontier
- Reported domestic EUV source/stage prototypes; no verified production tool yet.
- HBM: CXMT efforts for domestic HBM3 ([[memory-structure]]).
- Open: ability to scale N+3 beyond Huawei-captive volumes.

### Yield and cost gap
Using a negative-binomial model, suppose SMIC's advanced-node defect density is twice that of a leading peer ($D_0=0.2$ versus 0.1/cm$^2$) and its large-die yield consequently falls from 49% to about 28% for an 800 mm$^2$ die ($\\lambda=1.6$, $\\alpha=3$: $(1+0.533)^{-3}=0.277$). Combined with extra patterning steps and lower tool productivity, die cost could be 2-3 times higher, but a captive customer under supply restrictions can bear it. This is a sketch, not measured data; independent yield data for SMIC are not public.`},
policy:{who:`SMIC ~5-6% of foundry revenue (est.); largest Chinese foundry, followed by Hua Hong and Nexchip.`,choke:`Lithography (no EUV), advanced etch/deposition process modules, metrology.`,china:`National priority; supported by Big Fund III, local funds, state procurement ([[sub-bigfund]]).`,controls:`SMIC on US Entity List since Dec 2020 (presumption of denial for 10 nm and below); added subsidiaries in 2024-25; ASML EUV never licensed; immersion DUV license-limited ([[ctrl-entity-fdpr]]).`}});

N({id:'players-rapidus',parent:'ind-players',ord:4,title:'Rapidus and Japan\'s 2 nm bet',short:'A government-backed start-up building a 2 nm GAA pilot line in Hokkaido with IBM; customer volume targeted for 2027.',tags:'rapidus japan 2nm hokkaido chitose ibm ibm gaa pilot line meti',
levels:{
simple:`Japan once led the world in chips but fell behind at the leading edge. Rapidus is a company created in 2022, with government money and backing from big Japanese firms, to make 2 nm chips in Hokkaido. It works with IBM and the research center imec on the process.

It makes wafers one at a time instead of in large batches, to deliver custom chips quickly. Its first test transistors worked in 2025, and the company aims for customer production around 2027, which is a very ambitious schedule.`,
grad:`### Facts (company/METI statements, 2025-26)
- Founded Aug 2022 by eight Japanese firms (Toyota, Sony, NTT, NEC, SoftBank, Denso, Kioxia, MUFG).
- **IIM-1 fab**, Chitose, Hokkaido; pilot line started April 2025; first GAA nanosheet prototypes announced July 2025.
- Process: 2 nm-class GAA based on IBM's research node, built with EUV tools from ASML; single-wafer processing for fast turnaround ("RUMS", Rapid and Unified Manufacturing Service).
- Targets: customer PDK 2026, mass production 2027, a second fab for ~1.4 nm later.
- Funding: Japanese government commitments approved cumulatively on the order of 1.7-1.8 trillion yen (roughly USD 11-12B, est.) through FY2025, with further support enabled by 2025 legislation including government equity; total capital need est. 5 trillion yen.

### Challenges
1. **Yield learning** without an anchor high-volume product ([[yield-learning]]).
2. **Customers**: a few named engagements (e.g., Tenstorrent, IBM and AI start-ups reported), but no large customer committed publicly.
3. **Ecosystem**: IP, EDA flows, packaging ([[ind-fabless]]).
4. **Competition**: TSMC N2 already in volume and Kumamoto fab nearby.

### Strategic reading
Rapidus is a state-supported option to keep leading-edge capacity in Japan and a second source for Japanese and allied customers; commercial viability depends on reaching yields that make the fab competitive on cost ([[fab-utilization]], [[sub-japan-korea]]).

### Why a pilot line first
The Chitose pilot line (IIM-1) is intended to prove process, tool matching and yield on real customer test chips before volume. It will also train a workforce: Rapidus has sent engineers to IBM's Albany research center and imec. Reported partners include Tenstorrent, Preferred Networks and other AI start-ups, which supply design workloads suited to a flexible, fast-turnaround service rather than very large volumes.

### Funding structure
Support has come in annual tranches from METI's budget, with the government also taking an equity stake through a new framework; private firms contributed smaller equity amounts than the public side. The company has said it needs several trillion yen in total to reach volume production, much of it still to be raised, so continued public support is essential.`,
deep:`### The shortcut hypothesis
Rapidus skips the 7-5-3 nm learning by licensing the IBM-Albany nanosheet process and buying equipment from the same vendors. The concern is that yield learning cannot be bought: it requires cumulative wafers ([[yield-learning]]). Using Wright's law with learning rate 25% per doubling, a fab starting at cumulative 1,000 wafers versus TSMC's millions of N2-class wafers faces a long climb unless the process transfer is strongly codified. Rapidus's single-wafer flow aims to compress cycle time (days instead of weeks), increasing learning cycles per calendar month (see queueing relation in [[fab-utilization]]).

### Economic logic
Pilot fab output of the order of 6,000 wafers per month (planned, est.) is small compared with TSMC N2 scale (>100k per month, est.). Small volume raises per-wafer cost via fixed costs; a high-value, low-volume niche (AI accelerators for start-ups, custom ASICs) must pay premium prices.

### Frontier
- Whether EUV and backside-power adoption by Rapidus (2 nm without BSPDN; a later backside option) is competitive with TSMC A16/Intel 18A ([[bspdn]]).
- Packaging: Rapidus plans chiplet packaging (Rapidus Chiplet Solutions, RCS) in-house ([[pkg]]).
- Whether additional customers sign by 2027; no verified external confirmation of yield data exists as of late 2026.

### Single-wafer flow and cycle time
Conventional fabs process 25-wafer lots through batch tools and operate single-wafer chambers whose queues are lot-based. Rapidus intends to move toward single-wafer handling across the flow, so that each wafer can carry its own recipe and data. If realized, cycle time falls and per-wafer metrology data per unit time rises, helping learning ([[fab-utilization]]). The costs are lower throughput on batch-friendly steps (such as wet cleans and thermal processing) and a more complex automation stack. Whether the net effect lowers cost per good die is unproven.

### Technology gap
TSMC N2 has been in volume since late 2025 and A16 follows; Rapidus's first customer volume (2027) would arrive roughly two years later than TSMC's N2, so its competitive window is customers who value Japanese siting, speed to prototype or a second source, rather than a performance lead.`},
policy:{who:`Single start-up with Japanese government and corporate shareholders; no market share yet.`,choke:`Offers a non-Taiwan, non-Korean option for 2 nm logic if it succeeds.`,china:`Not involved; aligned with US-Japan technology partnership.`,controls:`Operates within Japan's METI export controls; relies on US/Dutch tools licensed to allied fabs.`}});

N({id:'players-mature',parent:'ind-players',ord:5,title:'Mature-node capacity and China\'s build-out',short:'28 nm and older nodes remain most of wafer volume; China is adding capacity fast, pressuring prices and prompting trade actions.',tags:'mature node legacy chips 28nm umc globalfoundries hua hong china capacity section 301 overcapacity',
levels:{
simple:`Most chips in cars, appliances, power supplies and sensors do not need the latest process. They are made on older "mature" processes that cost less. These factories are mostly already paid for.

China has been building a large share of new mature-node capacity, helped by subsidies, which has pushed prices down for other foundries. Western governments worry about dependence on Chinese-made basic chips, and have opened trade investigations.

A car can contain hundreds of such chips, which is why a shortage of a cheap part can halt a whole assembly line.`,
grad:`### What counts as mature
Typically 28 nm and larger (planar CMOS, BCD, RF-SOI, SiGe, high-voltage, embedded flash, power). Roughly half or more of wafer starts are mature nodes by wafer count (est.), but a minority of foundry revenue.

### Players
UMC, GlobalFoundries, Vanguard, PSMC, TSMC (many 28 nm and older fabs), Tower, SMIC, Hua Hong, Nexchip, and CR Micro. Analog/power IDMs (TI, Infineon, ST, NXP, onsemi, Renesas) own large mature fabs.

### China's build-out
- China's share of global mature-node (>=28 nm) capacity est. 30-40% by 2027 (TrendForce/Yole-type estimates; range reflects definitional differences).
- Drivers: localization policy, subsidies ([[sub-bigfund]]), domestic demand from EVs and industrial electronics, lower-priced foreign tool purchases (older tools face fewer controls).
- Effects: price pressure on 28/40/55 nm wafers; utilization declines at some non-Chinese foundries; automaker concerns about supply security.

### Policy reaction
- US Section 301 investigation (opened Dec 2024) into Chinese legacy chips; USTR found the practices actionable on Dec 23, 2025; the additional tariff on Chinese semiconductors starts at 0% and rises on June 23, 2027 to a rate to be announced at least 30 days earlier.
- China's own anti-dumping probe on US analog chips ([[cm-unreliable-antitrust]]).
- Nexperia dispute (Oct-Nov 2025) showed supply chain fragility for basic discrete chips ([[cm-unreliable-antitrust]]).
- EU and Japan support for mature-node and power capacity ([[sub-eu]]).

### Why this matters economically
Mature-node chips are small in dollar value but critical in function; a USD 1 microcontroller can stop a USD 40,000 vehicle. The 2020-22 shortage showed how sticky qualification and inventory buffers make the system fragile, and why governments now track mature-node dependence alongside leading-edge capacity. Prices for mature wafers (28 nm about USD 2.5-3.5k, est.) are low enough that logistics and tariff changes alter location decisions at the margin.

### Specialty processes
Not all mature capacity is commodity: embedded non-volatile memory, BCD (power), RF-SOI, SiGe and silicon carbide offer differentiated, higher-margin businesses that incumbents (GlobalFoundries, Tower, ST, Infineon) defend.`,
deep:`### Price dynamics
With depreciated fabs, supply price floors at variable cost $v$ plus a return on maintenance capex, well below the cost of a new fab. A new fab entering the market with capital charge $K$ has to price above $v + K/(12uC)$; subsidized entrants can price lower, shifting the market clearing price toward $v$. In a market with elastic entry, price falls toward marginal cash cost, leaving incumbents with returns below the cost of capital unless they differentiate via specialty processes (BCD, SiC, RF-SOI), automotive qualification, or secure-supply contracts ([[fab-depreciation]], [[fab-utilization]]).

### Qualification stickiness
Automotive and industrial chips require 1-3 year qualification (AEC-Q100, PPAP); switching foundries means requalification, creating switching costs that protect incumbents even at 10-20% price gaps (est.).

### Supply-security metrics
Measuring dependence requires die origin, not packaged-chip origin; most statistical sources cannot do this. Estimates of the share of US imports of legacy chips that originate in Chinese fabs vary widely, and any single figure should be treated as est.

### Frontier
- Possible rationalization: older 200 mm capacity is shrinking while 300 mm mature capacity grows.
- Trade measures vs subsidies: trade remedies may shift fabs to non-tariffed jurisdictions rather than to US fabs, depending on cost.
- Tool market: Chinese mature-node tool purchases drive WFE strength ([[equip-china-sales]]).

### Capacity growth and market clearing
If cumulative announced additions in China raise total mature capacity by several percent per year while demand grows 3-6% per year, utilization at incumbents declines unless they exit capacity. The 200 mm segment is already shrinking as equipment becomes scarce, while 300 mm mature capacity expands. The price effect is nonlinear: below a utilization threshold (roughly 75-80%), foundries cut price to fill fabs, and prices drop faster than costs, compressing margins across the segment ([[fab-utilization]]). Trade measures may raise the price of Chinese output in some markets, but redirect rather than eliminate the supply.`},
policy:{who:`Mature-node foundry share by revenue (est.): UMC ~4%, GlobalFoundries ~4%, Hua Hong group ~2-3%, SMIC mostly mature by volume.`,choke:`Automotive and industrial supply chains depend on mature-node capacity and discrete/analog chips with multi-year qualification.`,china:`China is the largest source of new mature-node capacity; domestic tool makers serve this segment best.`,controls:`US controls target advanced nodes; mature-node policy relies on tariffs (Section 301/232) and procurement restrictions rather than equipment bans.`}});

N({id:'memory-cycle',parent:'memory',ord:20,title:'Memory cycle economics',short:'Commodity pricing, capacity lag and inventory swings make DRAM and NAND boom and bust; HBM and AI changed the 2025-26 cycle.',tags:'memory cycle dram nand price supercycle capex inventory hbm samsung sk hynix micron',
levels:{
simple:`Memory chips are close to commodities: one maker's DRAM can substitute for another's, so price is set by supply and demand. When prices are high, everyone builds factories. A few years later there is too much supply, prices crash, and companies lose money. Then they cut spending and the cycle repeats.

In 2023 the industry hit a severe trough. Starting in 2024-25, demand for AI high-bandwidth memory soaked up capacity, and prices rose sharply into 2026.

Because the product is so interchangeable, even small changes in supply can move prices a lot.`,
grad:`### Mechanism
1. **Inelastic short-run supply**: fabs take 2-3 years to build, bit output grows ~15-25% per year from node transitions regardless of price.
2. **Demand shocks**: smartphone/PC replacement, data-center buildouts, AI servers.
3. **Inventory amplification**: customers over-order in shortages and destock in gluts.
4. **Capex procyclicality**: capex rises in upcycles and lands as capacity when prices are already falling.

### Pricing and margins
DRAM and NAND prices have swung more than 50% peak-to-trough in past cycles; operating margins ranged from deep losses (2023: Micron, SK hynix, Samsung memory, Kioxia) to 40-60%+ in peaks. Because costs are mostly fixed ([[fab-depreciation]]), small price changes produce large profit swings ([[fab-utilization]]).

### 2024-26 cycle
- 2023: trough from post-pandemic inventory glut; suppliers cut output.
- 2024-26: HBM absorbs wafer capacity (HBM consumes ~3x the wafer area per bit of standard DRAM, est.), plus AI server DDR5 and enterprise SSD demand tightened supply across DRAM and NAND; contract prices rose sharply from late 2025 into 2026 (est. large double- or triple-digit y/y gains for some DDR5 and NAND grades).
- Suppliers have been cautious on capacity addition; HBM share and cleanroom space constrain commodity DRAM supply.

### What's different
Longer-term HBM contracts and customer prepayments dampen volatility for HBM, but commodity DRAM and NAND still follow cycles. Watch: supplier capex guidance, inventory weeks, bit growth vs demand, and China's CXMT/YMTC supply additions ([[memory-structure]], [[hbm]], [[dram]], [[nand]]).

### Signals analysts watch
Contract price trends (monthly for DRAM and NAND), supplier and customer inventory in weeks, capex guidance, bit supply and demand growth, and the mix shift toward HBM. A reliable bearish sign is simultaneous capex increases by all three DRAM makers; a bullish sign is capex discipline with rising prices.`,
deep:`### Simple dynamic model
Let price $P_t$ respond to inventory/supply gap, and capex $I_t$ respond to lagged profit:
$$S_{t+\\tau} = S_t + g\\,I_t,\\qquad I_t = \\beta\\,\\pi_{t-1},\\qquad P_t = P^{*}\\left(\\frac{D_t}{S_t}\\right)^{1/\\eta}$$
with demand elasticity $\\eta$ (low, ~0.5-1.0) and build lag $\\tau\\approx 2$-3 years. Delay plus procyclical investment produces oscillation with period roughly $4\\tau$, consistent with observed 3-5 year cycles (cobweb dynamics). Reduced procyclicality arises if suppliers behave as an oligopoly that disciplines capex (the post-2010 consolidation to three DRAM makers) or if long-term agreements fix quantity and price.

### Cost curve and learning
Cost per bit falls ~15-30% a year in learning-curve terms for DRAM and NAND historically, but DRAM scaling has slowed (cell shrink at 1b/1c nodes with EUV layers, capacitor aspect ratios) and NAND relies on layer count (200-300+ layers; 400+ in development) and CMOS-under-array/bonded architectures ([[dram]], [[nand]]). Slower cost declines make the cycle's price floors higher, an argument for flatter cycles.

### Frontier
- HBM4/HBM4E with custom base dies and 12-16-high stacks; yield loss multiplies across the stack, so HBM economic yield is $Y_{\\mathrm{die}}^{n}\\,Y_{\\mathrm{stack}}$ ([[hbm]], [[hybrid]]).
- Risk factors for a downturn: AI capex digestion, double-ordering in 2026, Chinese capacity additions, and Samsung's capacity response.
- Open: whether structural AI demand makes this the first memory upcycle without a deep bust; history suggests caution.

### Why the oligopoly changes the dynamics
In a perfectly competitive market, firms expand until price equals marginal cost. With three DRAM suppliers and visible capex plans, each can anticipate the others' capacity and sometimes holds back; empirical evidence shows more discipline after 2012 than in earlier decades, though the 2022-23 bust shows it is imperfect. HBM adds a second structure: because HBM is sold under negotiated annual contracts with qualification barriers, its price is less cyclical than commodity DRAM, and its share of wafer starts changes the commodity supply curve ([[memory-structure]]).`}});

N({id:'memory-structure',parent:'memory',ord:21,title:'Memory market structure and HBM economics',short:'Three firms make nearly all DRAM; HBM is the profit pool where SK hynix leads; China\'s CXMT and YMTC are growing challengers.',tags:'dram market share hbm sk hynix samsung micron cxmt ymtc kioxia sandisk nand structure',
levels:{
simple:`Almost all the world's DRAM comes from three companies: Samsung, SK hynix and Micron. NAND flash, used in SSDs and phones, has five or six main makers including Kioxia and Sandisk. China has two fast-growing makers: CXMT in DRAM and YMTC in NAND.

High-bandwidth memory (HBM), the stacked memory next to AI chips, became the most profitable product. SK hynix took an early lead, with Samsung and Micron racing to keep up.

Because only a handful of firms can make HBM at scale, its supply is one of the main limits on how many AI chips can ship.`,
grad:`### DRAM (2026, est. revenue shares)
- SK hynix, Samsung and Micron: combined ~90% (3Q25 revenue, TrendForce: SK hynix 33.2%, Samsung 32.6%, Micron 25.7%). SK hynix led DRAM revenue in 2025 thanks to HBM; Samsung is large in commodity DRAM.
- CXMT (China): ~10% of DRAM revenue in Q2 2026 (Counterpoint), mostly DDR4/DDR5 and LPDDR5; building HBM3 capability.

### NAND (est.)
Samsung ~29% of 2Q26 NAND revenue (TrendForce), followed by the SK hynix group (with Solidigm), Micron, Kioxia and Sandisk; YMTC held ~14% of bit shipments (Counterpoint, 2Q26). Shares vary by metric.

### HBM
- Stack of 8-16 DRAM dies with TSV and hybrid/thermocompression bonding, plus a logic base die; attached via CoWoS-type interposer ([[hbm]], [[cowos]]).
- SK hynix is the leading supplier to Nvidia (Counterpoint: ~57% of HBM in 4Q25 and ~50% in 2Q26, down from 64% in 2Q25); Samsung qualified HBM3E/HBM4 with major customers more slowly but reached ~33% in 2Q26, and Micron ~18%.
- HBM4 (2026) doubles interface width to 2048 bits; base die built on logic foundry nodes.

### Economics
- HBM price per GB is multiple times DDR5 (est. 3-5x), with margins well above commodity DRAM.
- Wafer trade-off: each HBM bit uses ~3x wafer area (die size, TSV, stack yield loss), tightening commodity supply ([[memory-cycle]]).
- Customers prepay or sign multi-year volume/price agreements.
- Capex per DRAM bit-equivalent rising with EUV layers (1b/1c use 4-6 EUV layers, est.) ([[dram]]).

### Technology positions
- **SK hynix**: first to HBM3 and HBM3E volume with Nvidia, using advanced mass reflow molded underfill (MR-RUF); HBM4 uses TSMC-built base dies.
- **Samsung**: broadest portfolio (DRAM, NAND, foundry) and largest capacity; HBM3E qualification with major customers came later, HBM4 uses an in-house 4 nm base die.
- **Micron**: HBM3E in Nvidia products from 2024, HBM4 sampling; fabs in Idaho, New York (planned), Virginia and Japan, Taiwan and Singapore, with CHIPS support.
- **Kioxia/Sandisk** in NAND with 3D BiCS flash; **YMTC** with Xtacking.`,
deep:`### Stack yield economics
With $n$ DRAM dies of yield $Y_d$ (post-test), bonding yield per interface $Y_b$ and a base die yield $Y_{\\mathrm{base}}$, stack yield is
$$Y_{\\mathrm{stack}} = Y_{\\mathrm{base}}\\,Y_d^{n}\\,Y_b^{\\,n}$$
For $n=12$, $Y_d=0.95$, $Y_b=0.99$: $Y_{\\mathrm{stack}}\\approx 0.54\\times0.886\\times Y_{\\mathrm{base}}\\approx 0.48\\,Y_{\\mathrm{base}}$. Known-good-die screening and repair raise effective yield; this is why HBM supply is hard to ramp and why qualification with Nvidia is a major competitive filter.

### Strategic dynamics
HBM is a differentiated product with a few buyers (Nvidia, AMD, Google, AWS, Broadcom) and three suppliers: bargaining power is bilateral. SK hynix's early lead came from MR-RUF packaging yield; Samsung's difficulty was thermal and yield issues with HBM3E; Micron entered with strong power efficiency. The 2026 HBM4 transition adds foundry-built base dies and customization.

### China
CXMT is estimated at ~10% of DRAM revenue (Q2 2026, Counterpoint) and aims at HBM; YMTC makes 232+ layer NAND with Xtacking and was added to the US Entity List in Dec 2022. US HBM controls (Dec 2024) restrict HBM sales to China ([[ctrl-2024]]).

### Frontier
- Custom HBM (logic base die tailored per customer) shifts value to foundry and packaging; open: supplier lock-in.
- Alternatives: HBF (high-bandwidth flash), CXL memory pooling, on-package SRAM-heavy designs.
- Open: whether three-firm discipline holds as CXMT scales.

### Wafer allocation economics
Let a DRAM fab have wafer capacity $W$. HBM bits per wafer are about $1/3$ of DDR5 bits (die size, TSV and yield). If HBM sells at $m$ times the price per bit of DDR5, then HBM is more profitable per wafer when $m>3$ (before packaging costs). Reported HBM premiums of 3-5x make the choice marginal in some quarters and clearly favorable in others, so suppliers decide wafer allocation on contract price, not on technology preference. When HBM prices fall, wafers shift back to commodity DRAM, a natural stabilizer, but qualification lags make it slow.`},
policy:{who:`DRAM: Samsung, SK hynix, Micron ~90% combined; HBM: SK hynix lead, then Samsung and Micron (est.). NAND: five Western/Japanese/Korean firms plus YMTC.`,choke:`HBM supply gates AI accelerator output; only three suppliers qualified at scale.`,china:`CXMT (DRAM) and YMTC (NAND) are growing; domestic HBM efforts are early.`,controls:`US HBM controls (ECCN 3A090.c, Dec 2024), Entity List additions (YMTC 2022; CXMT reportedly cleared for listing by an interagency committee but not published as of mid-2026), and tool controls on advanced memory manufacturing ([[ctrl-2024]]).`}});

N({id:'ind-equipment',parent:'industry',ord:3,title:'Semiconductor equipment market structure',short:'A USD 110-130B+ wafer-fab-equipment market dominated by five firms; ASML alone for EUV; China is 30-40% of sales.',tags:'semiconductor equipment wfe asml applied materials lam tokyo electron kla market share semi',
levels:{
simple:`Chip factories buy machines from a small number of companies. ASML (Netherlands) makes the lithography machines, including the only EUV tools in the world. Applied Materials, Lam Research and Tokyo Electron make the machines that deposit, etch and clean layers. KLA makes inspection and measurement tools.

Total spending on fab equipment is well over 100 billion dollars a year. Because only a few firms can build each kind of machine, equipment is a major point of leverage in trade policy.`,
grad:`### Market size
SEMI estimates total semiconductor manufacturing equipment sales of about USD 117B in 2024, ~USD 133B in 2025 and a forecast of roughly USD 145B+ in 2026 (SEMI Dec 2025 outlook). Wafer fab equipment (WFE) is ~85-90% of that; the rest is test and assembly/packaging tools.

### Structure by step
| Segment | Leaders (approx. share) |
|---|---|
| EUV litho | ASML 100% |
| DUV litho | ASML ~80-90% by value, Nikon, Canon |
| Etch | Lam, Tokyo Electron, Applied; Hitachi High-Tech; AMEC, Naura (China) |
| Deposition (CVD/ALD/PVD/epi) | Applied, Lam, TEL, ASM International, Kokusai; Naura, Piotech |
| Process control | KLA ~74% of metrology and inspection (one 2025 analyst estimate), Applied, Hitachi High-Tech, Onto, ASML (HMI) |
| Clean | Screen, TEL, Lam, SEMES; ACM Research |
| CMP | Applied, Ebara |
| Test | Advantest, Teradyne |
| Packaging | BESI, ASMPT, Disco, Kulicke and Soffa, Hanmi |

Top five (ASML, AMAT, Lam, TEL, KLA) hold ~70% of WFE (est.).

### 2025-26 dynamics
AI-driven leading-edge logic and HBM/DRAM capex lifted WFE; China was the largest region (roughly a third to 40% of equipment sales in 2024-25) but its share is expected to ease as non-China capex rises ([[equip-china-sales]]). ASML reported 2025 sales of ~EUR 32-33B (company) with a decline in China share expected in 2026.

### Why concentrated
Tools embody decades of integration (optics, plasma physics, vacuum, motion, software, field service) with installed-base lock-in: a qualified process recipe is tied to the tool chamber ([[ind-models]]).

Order books at the leading vendors run several quarters, so equipment sales lag demand signals from chipmakers.`,
deep:`### Scale economics
Tool vendors spend ~12-15% of revenue on R&D and gain from learning across the installed base (process data). For a tool type with R&D cost $R$ per generation and market of $N$ units at margin $\\mu$ per unit, a new entrant needs $N_{e}\\mu_e>R$; with $N$ small and incumbents' $\\mu$ decreasing with competition, entry is deterred. Lithography is an extreme case: ASML's EUV took ~20 years and tens of billions of euros with Zeiss, Trumpf and Cymer ([[euv]], [[euvsource]], [[euvoptics]]).

### WFE intensity
WFE as a share of revenue of fab-owning firms is ~12-15% in aggregate in normal years, rising to 17%+ in capex surges; ratio of WFE to semiconductor revenue is a standard cyclical indicator ([[fab-capex]]).

### Service and consumables
Installed-base service, spares and upgrades are ~25-30% of revenue for several vendors (Lam, ASML, AMAT's AGS), meaning that export-control restrictions on servicing have more effect on a customer's operating capacity than on new-tool sales ([[ctrl-2024]]).

### Frontier
- Chinese domestic tool makers (Naura, AMEC, Piotech, ACM, SMEE, SiCarrier) are gaining share at mature nodes and in some etch/deposition steps; reported domestic share ~35% of equipment used in China in 2025, up from ~25% in 2024 (CSIA data via TrendForce; definition unpublished).
- High-NA adoption timing (Intel 14A, SK hynix, TSMC later) and EUV tool output (~50-60 units per year est.) set the pace for advanced capacity ([[highna]]).
- Packaging/hybrid bonding is a fast-growing tool segment ([[hybrid]]).

### Vendor business models
ASML sells scanners with multi-year backlog and receives deposits; Applied Materials and Lam sell broad product portfolios with high attach to installed base; KLA holds a monopoly-like share in many inspection niches. Gross margins are high (ASML ~52-54%, KLA ~60%+, Lam ~48-50%, AMAT ~47-49%, est. ranges from recent filings), reflecting intellectual property and service. Tool vendors' revenue is typically recognized at shipment or acceptance with long lead times, so order data lead financial results by two to four quarters.`},
policy:{who:`Top five ~70% of WFE (est.); ASML 100% of EUV; KLA ~74% of metrology and inspection (one analyst estimate); Lam/TEL/AMAT dominate etch and deposition.`,choke:`EUV scanners (one supplier), advanced etch/ALD modules, and process control have no scaled substitutes; vendor service links to installed base.`,china:`China bought roughly USD 40-50B of tools per year in 2024-25 (est.) and is raising domestic content; domestic vendors strongest in mature-node etch, deposition, cleaning.`,controls:`US EAR (3B001, 3B090, 3B991 etc.), Dutch/Japanese national controls, and foreign-direct-product rules restrict advanced tools to China ([[ind-controls]]).`}});

N({id:'equip-china-sales',parent:'ind-equipment',ord:0,title:'China as an equipment customer',short:'China became the largest tool market in 2024-25 (~USD 40-50B), front-loading purchases ahead of controls; share expected to ease.',tags:'china equipment sales wfe asml revenue share domestic naura amec stockpiling',
levels:{
simple:`China bought more chip-making equipment than any other country in 2024 and 2025, partly to build mature-node capacity and partly to stock up before tighter export rules. For some equipment companies, China was 30-45% of sales.

Those purchases mostly cover older types of machines that are still allowed. As Chinese firms build up domestic equipment suppliers and other countries expand their fabs, the share going to China is expected to shrink.

Some of the machines bought are the same ones sold to other countries; others are older models that remain permitted.`,
grad:`### Magnitudes
- SEMI reported China equipment spending of about USD 49.6B in 2024 (largest region) and a similar USD 45-50B range in 2025 (est.); Korea and Taiwan followed.
- ASML: China was 41% of 2024 net system sales (29% in 2023), about one-third of 2025 sales, and ASML guided to roughly 20% for 2026 (company reports).
- Lam, AMAT, KLA, TEL: China typically 30-45% of revenue in 2024, easing in 2025-26.

### Drivers
1. Mature-node and specialty capacity builds ([[players-mature]]).
2. Pre-emptive buying of tools before further control tightening.
3. Memory expansion (CXMT, YMTC) and advanced logic via multipatterning ([[players-smic]]).
4. Policy: localization targets, subsidies ([[sub-bigfund]]).

### Domestic tools
Naura (etch, deposition, thermal, clean), AMEC (etch, MOCVD), Piotech (CVD), ACM Research (clean), SMEE (litho, 90 nm-class commercial, 28 nm-class under development), Hwatsing (CMP), SiCarrier (Huawei-linked platform). Domestic share of equipment used in China was reported at ~35% in 2025 (up from ~25% in 2024; definition unpublished), with etch and deposition above 40%, metrology ~25% and lithography ~18%.

### Policy implications
Controls aim to limit tools for advanced logic, DRAM and NAND; vendors argue that restrictions without allied alignment shift sales to domestic Chinese suppliers. See [[ind-controls]] for the rule timeline.

### Vendor exposure (company disclosures, approximate)
- ASML: China 41% of 2024 system sales, a bit over 30% in 2025, guided lower for 2026; mostly DUV and mature-node tools.
- Applied Materials: China about 30-37% of revenue in recent years.
- Lam Research: China 30-40%; Tokyo Electron: China 35-45% in FY2024, lower since.
- KLA: China about 30%.
- Chinese vendors Naura and AMEC grew revenue at 30-40% per year in 2023-25 (company reports).

The pattern is front-loading: Chinese orders rose faster than non-China orders in 2023-24, then eased as stocks built and restrictions tightened.`,
deep:`### Front-loading and demand pull-forward
Let China's underlying demand for tools be $d$ per year and controls be anticipated at $T$. Rational buyers pull forward $\\Delta$ units, so sales spike before $T$ and fall below trend after. Observed 2023-25 patterns (record immersion DUV exports from the Netherlands and Japan in 2023-24 and record mature-node capex) fit this: the post-peak adjustment shows up in 2026 vendor guidance.

### Service dependence
Installed tools need parts, software updates and field engineers. Controls on servicing advanced tools (e.g., Dec 2024 expansion) affect run-rate capacity more than new orders. Chinese fabs have built spare stockpiles, used third-party service and refurbished tools, limiting but not eliminating the effect (est.).

### Measurement problems
Equipment shipped to China includes end-use categories not covered by controls; trade data (HS codes) misclassify; vendor disclosures show only revenue by shipping location, not by end user.

### Frontier
- If domestic substitutes close process-module gaps, the Chinese market becomes less accessible to foreign vendors even without further controls.
- Open: whether China's reported EUV prototype and domestic immersion scanners can support advanced-node volume ([[euv]], [[scanner]]).

### Inference from trade data
Customs data for the Netherlands and Japan show exports of lithography and other SME to China by HS code, which can be compared with vendor revenue to estimate end-use categories. Anomalies (for example, shipments of tools just below control thresholds, or surges in spare parts) signal stockpiling and servicing needs. Analysts at CSIS and others also track secondary-market and refurbished tools. The estimates are noisy because control categories do not map one-to-one onto customs codes, and because companies ship to Chinese subsidiaries of foreign firms (Samsung, SK hynix, TSMC) under separate licenses.

### Sensitivity of vendor guidance
Because China represented 30-40% of sales for several vendors in 2024, a drop of 10 points in its share would cut revenue by a quarter if not replaced by other regions. In practice, higher AI-related spending elsewhere (leading-edge logic, HBM) has offset much of the decline, which is why total WFE rose even as the China share fell.`}});

N({id:'ind-controls',parent:'industry',ord:4,title:'US semiconductor export controls: overview and timeline',short:'From the 2018-20 Huawei actions to the 2022-24 rule packages and 2025-26 licensing deals: what is controlled, how, and why.',tags:'export controls bis ear eccn 3a090 entity list fdpr timeline china advanced computing',
levels:{
simple:`Since 2018 the US has increasingly limited which chips, chipmaking machines and software can be sold to China and some other countries. The stated aim is to slow China's military use of advanced computing and AI. Rules cover three things: powerful AI chips, the equipment to make advanced chips, and the people and companies that can help.

The rules have been rewritten many times, and enforcement and deals change the picture. Critics argue controls speed up Chinese self-reliance; supporters argue they delay capability and protect security. This section explains what the rules say, not who is right.`,
grad:`### Legal architecture (US)
- **Export Administration Regulations (EAR)**, administered by BIS (Commerce). Items are classified by Export Control Classification Numbers (ECCNs): advanced chips (3A090, 4A090 and related), semiconductor manufacturing equipment (3B001, 3B090, 3B991), software/technology (3D, 3E), HBM (3A090.c from Dec 2024).
- **Country-wide controls** by destination (Country Groups D:1/D:4/D:5), **end-user controls** (Entity List, Military End-User list), **end-use controls** (e.g., advanced-node fabs, supercomputers), **US-person restrictions** on supporting advanced fabs in China, and **foreign direct product rules** (FDPR) that reach non-US-made items ([[ctrl-entity-fdpr]]).

### Timeline
| Date | Action |
|---|---|
| 2018-2019 | ZTE penalty; Huawei added to Entity List (May 2019) |
| Aug 2020 | Huawei FDPR; SMIC to Entity List (Dec 2020) |
| Oct 7, 2022 | First comprehensive advanced computing and SME rule ([[ctrl-2022]]) |
| Oct 17, 2023 | Update closing loopholes, broader country scope ([[ctrl-2023]]) |
| Dec 2, 2024 | Tools, HBM, ~140 entities, new FDPRs ([[ctrl-2024]]) |
| Jan 2025 | Foundry due-diligence rule; AI Diffusion rule (rescinded May 2025) |
| 2025-26 | Entity-list changes, licensing for H20/H200-class chips, affiliates rule suspension, VEU changes ([[ctrl-2025-26]]) |

### Allied alignment
Netherlands and Japan adopted parallel national controls on advanced lithography and other tools ([[ctrl-allies]]); Korea, Taiwan and Germany have lesser or different measures.

### Debate
Arguments for: the compute and manufacturing gap widens the performance lag and cost of Chinese advanced AI. Arguments against: stimulates domestic substitution, costs vendors revenue ([[equip-china-sales]]) and invites countermeasures ([[ind-china-counter]]). Evidence is contested and depends on counterfactuals.`,
deep:`### How the performance thresholds work
Advanced-chip control (ECCN 3A090) uses *Total Processing Performance* (TPP) and *performance density* (PD). For a chip with MacTOPS (multiply-accumulate ops per second) at bit length $b$:
$$\\mathrm{TPP} = 2\\times \\mathrm{MacTOPS}\\times b$$ (equivalently, peak TOPS times bit length, maximized over supported precisions) and $\\mathrm{PD}=\\mathrm{TPP}/A_{\\mathrm{applicable\\ die}}$. Since Oct 2023, license requirements apply to chips with TPP $\\geq 4800$, or TPP $\\geq 1600$ with PD $\\geq 5.92$ (with additional tiers for lower values for non-datacenter). The Jan 2026 H200-class rule moved certain chips below TPP 21,000 and DRAM bandwidth below 6,500 GB/s from presumption of denial to case-by-case, with conditions ([[ctrl-2025-26]]).

### Why thresholds drift
Chips are designed to sit just below the threshold (e.g., A800/H800 in 2022-23, H20 in 2023-25), and rule rewrites respond. This cat-and-mouse is a feature of performance-based controls; performance density rules aim to prevent trivial die scaling workarounds, and aggregation (chiplets, clusters) is an open loophole class.

### Manufacturing controls
SME controls are defined by *capability* (e.g., logic at 16/14 nm or below with non-planar transistors, DRAM half-pitch of 18 nm or less, NAND with 128+ layers) and by tool performance parameters (overlay, throughput, etch aspect ratio), rather than by naming models. The scope since 2023 covers advanced DUV immersion, EUV, certain etch/deposition/ALD tools, metrology and software.

### Frontier and open issues
- Enforcement: smuggling and remote access (cloud) loopholes; technical location-verification approaches.
- Policy tension: revenue-sharing licenses (H20 in 2025, H200-class in 2026) vs restricting capability.
- Measuring effect: independent estimates of Chinese AI compute and chip output (CSET, SemiAnalysis, Epoch) carry wide uncertainty.

### Frameworks for evaluating effectiveness
Analysts typically ask three questions: does the control delay a specific capability (for example 5 nm-class volume or large AI training clusters), does it raise the cost (extra patterning, smuggling premiums), and does it induce substitution that offsets the delay? Evidence is partial. Quantitative proxies include the compute available to Chinese labs (estimated from chip imports and domestic output), the node and yield of domestic logic, and equipment imports. Because the counterfactual is unobserved, studies bracket outcomes with scenario ranges, and conclusions differ depending on assumptions about domestic learning rates.`},
policy:{who:`Issuer: US Commerce BIS; parallel national controls in the Netherlands and Japan; coordination with Korea, Taiwan, Germany, UK.`,choke:`US leverage rests on EDA, tools (AMAT, Lam, KLA), AI accelerators (Nvidia, AMD) and US-origin technology in allied tools via FDPR.`,china:`Chinese response: localization (Big Fund III), mineral export controls, antitrust and customs actions ([[ind-china-counter]]).`,controls:`See subpages: [[ctrl-2022]], [[ctrl-2023]], [[ctrl-2024]], [[ctrl-entity-fdpr]], [[ctrl-2025-26]], [[ctrl-allies]].`}});

N({id:'ctrl-2022',parent:'ind-controls',ord:0,title:'October 2022 rules',short:'First comprehensive controls on advanced AI chips and the tools for 16/14 nm logic, 18 nm DRAM and 128-layer NAND in China.',tags:'october 2022 export controls 3a090 a100 h100 us persons bis rule',
levels:{
simple:`On October 7, 2022, the US Commerce Department published its first broad rules on advanced chips and chipmaking tools for China. They required licenses to sell top AI chips (like Nvidia's A100 and H100) to China and to ship tools used for advanced logic and memory factories there.

They also limited US citizens and green-card holders from working at certain Chinese chip fabs without permission. Nvidia soon made cut-down versions (A800, H800) that fell below the thresholds.

Chinese firms reacted by designing around the limits and by stocking tools.`,
grad:`### Contents (Oct 7, 2022 interim final rule)
1. **Advanced computing (ECCN 3A090, 4A090)**: chips with aggregate bidirectional transfer rate $\\geq$ 600 GB/s and peak performance $\\geq$ 4800 TOPS (bit-length-weighted) required licenses for China/Macau and arms-embargoed countries.
2. **Semiconductor manufacturing equipment**: license requirements for tools producing (a) logic ICs at 16/14 nm or below (non-planar transistor architecture), (b) DRAM at 18 nm half-pitch or below, (c) NAND with 128 layers or more.
3. **US-person restriction**: US persons need licenses to support development or production of advanced ICs at certain facilities in China.
4. **Supercomputer end-use** controls and Entity List additions (e.g., YMTC added Dec 2022).
5. **Exemptions/ grace**: approval pathways for foreign-owned fabs (later VEU authorizations for Samsung, SK hynix, TSMC China fabs).

### Effects
- Nvidia A800/H800 introduced (interconnect cut to 400 GB/s) for China; Nvidia disclosed China data-center revenue loss risk.
- Several equipment vendors lost US-person service ability; some US-based engineers left Chinese fabs.
- Triggered Dutch and Japanese alignment ([[ctrl-allies]]).

### Gaps that led to 2023 update
Thresholds based on interconnect allowed performance close to the limit; node-based tool criteria left parts of the tool stack uncontrolled; limited reach to non-US vendors. See [[ctrl-2023]].

### Implementation details
- The license-review policy for fabs in China producing advanced logic, DRAM or NAND was presumption of denial for Chinese-owned fabs, case-by-case for multinational fabs.
- Companies had to notify BIS and many suspended shipments within days; some employees of Applied Materials, Lam and KLA in China were told to stop servicing specified tools.
- The rule also introduced the "is-informed" practice for Nvidia and AMD earlier in Aug-Sept 2022, which preceded the written rule.
- Commerce said the aim was to restrict China's military modernization and AI-enabled surveillance; the Chinese government called the measures technology containment.`,
deep:`### Performance-limit logic
The original rule combined two conditions: interconnect (to prevent clustering) and compute (to cap chip-level performance). The cluster-scale argument is that AI training capability scales as $N_{\\mathrm{chips}}\\times \\mathrm{FLOPS}_{\\mathrm{chip}}\\times u$, with utilization $u$ falling when interconnect bandwidth is insufficient. Limiting interconnect to ~400 GB/s lowers $u$ for large-model training but was cheap to design around with software and larger clusters.

### Technology-based tool criteria
Using device architecture as the scope boundary (FinFET and below, DRAM half-pitch, NAND layers) tied controls to end products and not tool parameters, which created ambiguity for dual-use tools and for tools serving both mature and advanced lines. The 2023 revision re-defined controls by tool parameters ([[ctrl-2023]]).

### Frontier and uncertainty
- Chinese fabs obtained tools before the rule took effect; stockpiles reduce near-term impact.
- Estimates of impact on China's advanced-node progress are contested; SMIC's 7 nm-class production in 2023 (reported) was largely based on pre-rule tools ([[players-smic]]).

### Design choices and measurement
The 4800 threshold (bit length times TOPS) sat just below the A100's roughly 5,000 (312 dense FP16 TFLOPS times 16 bits), and the 600 GB/s interconnect limit matched the A100's NVLink bandwidth, so the combined test captured the A100 and H100 while the A800 (400 GB/s link) fell outside it. The rule's two-parameter structure was therefore both a technical choice and an acknowledgement of the difficulty of defining "advanced" in a performance-agnostic way. The 2023 revision replaced it with the single TPP metric plus density to reduce gaming ([[ctrl-2023]]).

### Indicators used to judge impact
Analysts track Chinese imports of controlled tool categories (customs data from Japan and the Netherlands), domestic advanced-node output (teardowns of Huawei Kirin and Ascend chips), and AI chip supply (estimates of Huawei Ascend output and smuggled Nvidia volumes). These indicators show both delay effects and substitution, and are rarely conclusive on their own; most published judgments combine them with assumptions about learning rates in Chinese fabs.`},
policy:{who:`Issued by BIS (Commerce).`,choke:`Targeted advanced AI accelerators and tools for advanced logic/DRAM/NAND.`,china:`Chinese advanced fabs lost access to US-origin tools and US-person support; domestic substitution accelerated.`,controls:`ECCNs 3A090/4A090; SME criteria for 16/14 nm logic, 18 nm DRAM, 128-layer NAND; US-person restriction (EAR 744.6).`}});

N({id:'ctrl-2023',parent:'ind-controls',ord:1,title:'October 2023 rules',short:'Closed loopholes: TPP and performance-density thresholds, broader destination scope, and capability-based tool controls.',tags:'october 2023 export controls tpp performance density a800 h20 h800 destinations',
levels:{
simple:`In October 2023 the US tightened the 2022 rules. Instead of using chip-to-chip communication speed as a main test, it measured overall computing power and how densely it is packed on the chip. That closed the loophole used by the cut-down A800 and H800 chips.

It also extended the rules to more countries to stop chips from being re-routed to China, and widened the list of controlled chipmaking tools.

It also tightened the rules on advanced deep-ultraviolet lithography machines, which Chinese fabs had been buying in large numbers.`,
grad:`### Key changes (Oct 17, 2023; effective Nov 17, 2023)
1. **Performance thresholds**: removed the interconnect condition. Licenses required for chips with TPP $\\geq$ 4800, or TPP $\\geq$ 1600 and performance density $\\geq$ 5.92; an intermediate band (for example TPP 2400-4800 with PD 1.6-5.92) requires prior notification (NAC) for non-datacenter chips.
2. **Geographic scope**: expanded from China/Macau to ~40+ countries in D:1, D:4, D:5 groups (e.g., Middle East and others) to prevent diversion.
3. **Tool controls**: moved from node-based to parameter-based descriptions; added ECCN 3B001 and 3B090 items such as advanced immersion DUV scanners (e.g., ASML NXT:2000i and above in practice), certain etch/deposition tools, and extra metrology/software; expanded US-person and end-use provisions.
4. **Entity list** additions (Chinese GPU designers such as Biren and Moore Threads, and others).

### Effects
- Nvidia A800/H800 blocked; H20 (compliant, lower compute but high memory bandwidth) introduced.
- ASML and others needed licenses for more tools; Netherlands had parallel rules since Sept 2023 ([[ctrl-allies]]).
- Compliance burden rose; "NAC" notification process for some consumer-grade GPUs.

### Remaining gaps (used in 2024 update)
HBM, additional SME parameters, subsystems and components, and FDPR on non-US-origin tools ([[ctrl-2024]]).

### How the new metrics are computed
TPP is 2 x MacTOPS x bit length for the highest-throughput operation, which equals dense TOPS times bit length. For example, a chip with about 1,000 dense FP16 TFLOPS has TPP of roughly 16,000. PD = TPP divided by the applicable die area (excluding certain memory die area). The H100 (TPP roughly 16,000) is far above the threshold; H20 (about 2,400) is just under the 4,800 line, and below the PD tier. The rule also covered some consumer GPUs (RTX 4090 at TPP ~5,300), which led to a variant, the 4090D, with reduced performance.

### Country scope
D:1 and D:4 destinations plus D:5 countries (including arms-embargoed jurisdictions), with some exceptions; the expansion to over 40 countries aimed to stop transshipment through third countries.`,
deep:`### Why TPP and PD
TPP approximates raw arithmetic throughput weighted by precision; PD (TPP per mm$^2$ of applicable die area) limits trivial workarounds such as building a larger die with lower density. A chip of area $A$ at density $\\mathrm{PD}$ has TPP $=\\mathrm{PD}\\times A$, so thresholds in both variables constrain feasible designs: a chip with TPP of 4000 escapes the second tier only if its die area exceeds $4000/5.92\\approx 676$ mm$^2$, which pushes designs toward large dies near the reticle limit ([[ymodel-die-cost]]).

### Compliant-design strategy
H20 used much lower compute (~148 TFLOPS FP16 dense, est.) but full HBM3 bandwidth (4 TB/s), which favors memory-bound inference workloads; the rule at that time did not control memory bandwidth as a separate parameter (HBM controls came in Dec 2024). This illustrates how binding thresholds shape product design.

### Frontier
- Cloud/remote-access: controls apply to exports of chips, not to cloud rental by Chinese entities; separate know-your-customer proposals remain contested.
- Enforcement actions on smuggling cases have increased since 2024, with large reported illicit flows (est.) that are difficult to quantify.

### Unit definitions and subtleties
TPP is computed at each supported bit length and the maximum used. Sparse operations are excluded from the count (dense performance only), so structured sparsity does not raise TPP, unlike marketing FLOPS numbers. For chips with multiple dies, "applicable die area" counts the logic dies; it excludes memory dies, which is why HBM stacks do not dilute PD. These details matter for compliance engineering: a product can be tuned (clock, enabled units, precision support) to sit just below a threshold, as H20 was, and the allowed set of tunings creates the next generation of workarounds.

### Enforcement perspective
Thresholds are easy to verify from datasheets but hard to enforce on resale, so know-your-customer rules, end-use certificates and, since 2025, discussion of location verification of chips accompany the numeric limits. Whether technical verification (for example firmware that reports location) is feasible and trusted is an open policy question.`},
policy:{who:`BIS interim final rule, with Entity List additions.`,choke:`Chip performance (AI) and advanced DUV/EUV tool access.`,china:`Domestic AI chip designers (Huawei Ascend, Cambricon, Biren, Moore Threads) face limited access to TSMC advanced nodes and HBM.`,controls:`TPP/PD thresholds; D:1/D:4/D:5 scope; ECCN 3B001/3B090 parameter-based items.`}});

N({id:'ctrl-2024',parent:'ind-controls',ord:2,title:'December 2024 rules and the Jan 2025 foundry rule',short:'Dec 2, 2024: HBM controls, ~140 Entity List additions, new tool controls and FDPRs; Jan 2025: foundry due diligence.',tags:'december 2024 export controls hbm entity list fdpr foundry due diligence 3a090 approved ic designers',
levels:{
simple:`On December 2, 2024 the US added about 140 companies to its blacklist, restricted the sale of high-bandwidth memory (the stacked memory next to AI chips) to China, and added many more chipmaking tools to the control list. It also used a rule that reaches tools made abroad with US technology.

In January 2025 a separate rule required foundries to check who they make advanced chips for, to stop restricted customers from getting AI chips through intermediaries.

Together these steps aimed at both the chips and the factories that could make them.`,
grad:`### December 2, 2024 package
- **HBM**: new ECCN 3A090.c controls on HBM above a memory-bandwidth-density threshold (about 2 GB/s per mm$^2$), effective immediately, requiring licenses for China and D:1/D:4/D:5 destinations.
- **SME**: ~24 types of tools plus 3 software categories; new items include additional etch, deposition, ion implant, annealing, lithography and metrology (inspection) tools, and components.
- **FDPRs**: two new foreign direct product rules for SME (a "Footnote 5" FDPR for specified entities and an SME FDPR), with exemptions for Japan and the Netherlands (as allies with equivalent controls).
- **Entity List**: ~140 entities (SME makers such as Naura-linked and Piotech-related entities, fabs, investment groups), though some key names (e.g., CXMT) were reportedly not added.
- **Software and technology** controls for advanced node development.

### January 15, 2025: Foundry due-diligence rule
- Foundries and OSATs must apply presumptions when making advanced logic chips (logic at 16/14 nm or below) to presume restrictions unless the customer is an approved IC designer, the packager is an approved OSAT, or the chip's transistor count is below a threshold (30 billion, rising over time).
- Goal: prevent restricted designers from getting TSMC-class chips via shell companies (following discovery of TSMC-made dies in Huawei Ascend 910B).

### Also January 2025
The "AI Diffusion" framework (three country tiers for AI chip exports and model-weight controls) was published, then rescinded in May 2025 before taking effect (compliance would have started May 15).

### Effects
HBM controls blocked sales of Samsung/SK hynix HBM2E+ to China and slowed Huawei's AI chip development; tool controls hit Chinese memory and logic expansion ([[memory-structure]], [[players-smic]]).`,
deep:`### HBM threshold
HBM memory bandwidth density = (data rate $\\times$ interface width) / package area. For a stack with a 1024-bit interface at 6.4 Gb/s per pin, bandwidth is $\\approx$ 819 GB/s; over a ~110 mm$^2$ footprint this is ~7.4 GB/s per mm$^2$, above the ~2 GB/s/mm$^2$ threshold. Older HBM2 (256 GB/s, ~92 mm$^2$, ~2.8 GB/s/mm$^2$) is also at or above the cut, which is why even HBM2E exports were affected. ([[hbm]])

### FDPR mechanics
A foreign direct product rule makes foreign-made items subject to EAR if they are the direct product of US technology/software or made by a plant whose major equipment is the direct product of US technology. Exemptions for Japan and the Netherlands recognized their parallel regimes; Korea, Taiwan and Singapore were not exempt, which created license requirements for some shipments from those countries.

### Foundry rule design
It uses a transistor-count proxy (30B+ transistors, rising over time, for 16/14 nm or below) to flag chips likely to be AI accelerators, since foundries do not know chip function. Approved packagers and designers get a safe harbor, shifting burden to the foundry to verify customers.

### Frontier
- Reported circumvention routes: Chinese firms obtaining dies via intermediaries or stockpiled HBM; domestic HBM efforts (CXMT, Huawei) with HBM3-class capability expected 2026-27 (reported, unverified).
- Interaction with later changes (H20 and H200 licensing, VEU revocations) is covered in [[ctrl-2025-26]].

### Effects and open questions
HBM controls had a concrete effect: Chinese AI chip makers lost access to current-generation HBM from Samsung and SK hynix, and stockpiled earlier stacks. Domestic HBM from CXMT and others has been reported at HBM2E-HBM3 class with limited volume. Analysts disagree about whether this delays Chinese AI chip capability by one to two years or only increases costs. A separate question is the Entity List's treatment of Chinese fabs: adding fabs triggers license requirements for all items subject to the EAR, but non-US vendors can still sell items not subject to EAR (non-US content and no FDPR coverage), so the practical scope depends on how broad FDPRs are drawn ([[ctrl-entity-fdpr]]).`},
policy:{who:`BIS rules; Foundries (TSMC, Samsung, Intel) and OSATs bear compliance duties.`,choke:`HBM supply from three firms; advanced packaging and TSMC dies.`,china:`HBM supply from Korea/US cut; domestic HBM capacity under development.`,controls:`ECCN 3A090.c (HBM); SME FDPRs; foundry due-diligence rule (16/14 nm or below; 30B transistors).`}});

N({id:'ctrl-entity-fdpr',parent:'ind-controls',ord:3,title:'Entity List, FDPR and licensing mechanics',short:'How the Entity List, foreign direct product rules, VEU authorizations and license policies work, with SMIC, Huawei, YMTC examples.',tags:'entity list fdpr foreign direct product rule veu validated end user license presumption of denial huawei smic ymtc',
levels:{
simple:`The US government has several levers. A blacklist (the Entity List) says companies on it need a government license to receive US-controlled items. A "foreign direct product rule" extends US reach to items made in other countries using US technology. Some factories get special advance approvals instead of needing a license for each shipment.

Companies such as Huawei and SMIC are on the blacklist, and regularly applying for licenses is part of doing business for tool makers.

The system is complicated enough that large companies employ whole teams just to track it.`,
grad:`### Entity List
- Supplement No. 4 to EAR Part 744. Listed parties require licenses for items subject to EAR, with a license review policy stated per entity (often presumption of denial). Examples: Huawei (May 2019), SMIC (Dec 2020), YMTC (Dec 2022), many Chinese AI and SME-related firms (2023-25).
- Related: **Military End-User (MEU) list**, **Unverified List**, **"is-informed" letters** to individual companies (used for some tool makers and Nvidia in 2022 and 2025).

### FDPR variants
- **Huawei FDPR (Aug 2020)**: foreign-made items that are direct products of certain US technology going to Huawei/HiSilicon.
- **Footnote 4 and Footnote 5 FDPRs** for advanced computing and SME (Oct 2022-Dec 2024).
- Exemptions for allied jurisdictions with equivalent controls (Japan, Netherlands in the Dec 2024 SME FDPR).

### Validated End User (VEU)
VEU authorizations allowed tools to flow to Samsung (Xi'an), SK hynix (Wuxi, Dalian) and TSMC (Nanjing) without individual licenses. In late August 2025 BIS announced revocation effective Dec 31, 2025; reports in late 2025 described a shift to annual or site licenses permitting maintenance but not capacity expansion or technology upgrades for 2026.

### Affiliates rule (Sept 30, 2025)
Extended Entity List/MEU restrictions to entities 50% or more owned by listed parties. Suspended for one year from Nov 10, 2025 as part of a US-China arrangement and extended on Nov 5, 2026 through Jan 10, 2027 ([[ctrl-2025-26]]).

### License review policies
Presumption of denial; case-by-case; presumption of approval; and policy of denial for specific uses. Case-by-case outcomes depend on end-use, security, volume conditions.`,
deep:`### Why FDPRs matter economically
Almost every modern tool contains US-origin software, subsystems (RF generators, vacuum, controllers) or technology, so FDPRs can in principle extend to nearly all non-US tool makers. Policy trade-off: stronger extraterritoriality increases effectiveness but pushes allied vendors to "de-Americanize" supply chains, reducing US leverage over time (the purported mechanism behind Japanese and Dutch exemptions). Vendors also redesign tools to remove US content below de minimis thresholds (25% de minimis for most items; 0% for some FDPRs).

### Evidence base and uncertainty
Entity-list effectiveness depends on enforcement and on licensing delays. Assessments are limited by unobserved counterfactuals; trade data show diversion through third countries (Singapore, Malaysia, UAE) for AI chips at an uncertain scale.

### Frontier
- Possible expansion to subsidiaries (affiliates rule) with a calibrated 50% test mirrors OFAC practice; suspension linked to US-China negotiation illustrates that controls are now partly bargaining instruments.
- Allied compliance gap: servicing of already-installed tools in China; discussions on aligning service restrictions ([[ctrl-allies]]).

### Licensing practice and timing
License processing times shape effects as much as formal scope. During 2023-25 applications for many tool categories took months; industry groups complained about backlogs. Licenses can carry conditions (no advanced-node use, audit rights, end-use checks). Enforcement relies on BIS Office of Export Enforcement, company compliance programs, and penalties (for example, multi-hundred-million-dollar settlements historically with ZTE and others). Another mechanism, the "is-informed" letter, imposes a license requirement on a specific company for a specific item without a public rule change, which lets the government act quickly and quietly; companies disclose such letters in filings, which is how most are known.

### Interaction with allied law
When US and allied rules overlap, exporters must satisfy both; where they conflict (for example, US restrictions on servicing versus a foreign government's contractual or legal obligations), companies face compliance dilemmas. The Nexperia episode in 2025 showed how corporate control disputes can produce conflicting national orders on the same assets ([[cm-unreliable-antitrust]]).`},
policy:{who:`BIS (Entity List, FDPR, VEU); State/Defense input via End-User Review Committee.`,choke:`Licenses for tools, spare parts and servicing to listed entities.`,china:`Listed Chinese fabs: SMIC, YMTC, Huawei-affiliated fabs; CXMT status contested/reported.`,controls:`EAR Part 744 and Supp. 4; FDPR footnotes 4/5; VEU (Part 748 Supp. 7).`}});

N({id:'ctrl-2025-26',parent:'ind-controls',ord:4,title:'2025-2026 developments: licensing deals, affiliates rule, VEU',short:'H20/H200 licensing and revenue-share deals, the suspended 50% affiliates rule, VEU revocations and the trade truce.',tags:'2025 2026 export controls h20 h200 revenue share affiliates rule truce veu section 232 tariffs ai diffusion rescinded',
levels:{
simple:`In 2025 US policy moved from broad new bans toward a mix of licenses, deals and trade bargaining. The administration cancelled the Biden-era AI chip tiers, allowed certain Nvidia chips to China in exchange for a share of revenue, paused a rule that would have extended blacklist restrictions to subsidiaries, and then agreed a trade truce with China.

Rules and deals keep shifting. Check current Federal Register notices and BIS announcements before relying on any single detail here.

This means the safest assumption is that any specific date or threshold may have changed again.`,
grad:`### Chronology (as of Nov 26, 2026)
- **Jan 2025**: AI Diffusion Rule published; **May 13, 2025**: rescinded before compliance.
- **Mar 2025**: ~80 entities added (Chinese AI/supercomputing firms).
- **Apr 2025**: license requirement imposed on Nvidia H20 and AMD MI308 exports to China; **Jul-Aug 2025**: licenses resumed, with a reported 15% revenue-share arrangement; Chinese regulators discouraged H20 purchases.
- **Aug 29-Sept 2, 2025**: VEU status for Samsung, SK hynix and TSMC China fabs revoked effective Dec 31, 2025 (annual licenses reported for 2026).
- **Sept 30, 2025**: Affiliates (50%) rule issued; **Nov 10, 2025**: suspended for one year after the Trump-Xi meeting (Oct 30, 2025) and White House fact sheet (Nov 1); **Nov 5, 2026**: suspension extended to Jan 10, 2027.
- **Dec 8, 2025**: announcement that H200-class chips could be sold to approved Chinese customers with 25% to the US government; **Jan 13-15, 2026**: BIS rule moved H200/MI325X-class chips (TPP below 21,000; DRAM bandwidth below 6,500 GB/s) to case-by-case review for China/Macau with conditions (50% volume cap relative to US shipments, third-party US testing, KYC, no military end-use) and a companion 25% tariff on certain advanced chip imports. China reportedly limited H200 imports outside specific exceptions.
- **Chinese side**: suspension of its Oct 9, 2025 rare-earth measures and of the US-specific Ga/Ge/Sb ban ([[cm-minerals]]).

### What to watch
Affiliates rule expiry (Jan 10, 2027) and Section 232 semiconductor tariffs, the status of the Chinese mineral suspensions, and new SME rules on subsystems and servicing.

### Interpretation
Controls now combine capability limits with licensing as a trade instrument. Observers differ on whether revenue-sharing licenses weaken or complement controls.`,
deep:`### Case-by-case review as a policy instrument
The Jan 2026 rule's volume cap ties exports to the aggregate TPP shipped to US customers: $\\sum_{\\mathrm{China}}\\mathrm{TPP}\\leq 0.5\\sum_{\\mathrm{US}}\\mathrm{TPP}$ for the same chip. This links foreign sales to domestic supply, intended to avoid diverting foundry and HBM capacity from US demand. It also makes allowed exports a function of US deployments, rather than a fixed absolute cap.

### Economic effects (est.)
Nvidia said in 2025 that it excluded China data-center compute from its guidance after the H20 license requirement (company disclosures); whether H200 licenses rebuild that revenue depends on Chinese import policy. Domestic substitution (Huawei Ascend 910C/950, Cambricon) is supported by Chinese procurement preferences.

### Bargaining interplay
Control measures and Chinese mineral controls were sequenced as mutually reciprocal items in the Oct-Nov 2025 arrangement; suspensions with expiry dates create recurring decision points (Nov 2026, Jan 2027) ([[ind-china-counter]]).

### Open questions
- Whether controls on SME will be relaxed, kept or expanded in 2027.
- Whether allied governments formalize service controls.
- Whether Chinese self-sufficiency in AI compute at scale arrives within the control window; independent forecasts range from 2-3 to 5+ years (est.).

### Structural features of the 2025-26 approach
Three features distinguish this period. First, some capability limits were converted into price or revenue arrangements (a percentage of sales paid to the US government for certain licenses), a departure from purely security-based rules whose legal and policy durability is debated. Second, enforcement tools (affiliates rule, VEU withdrawal) were used and then suspended or replaced with licenses, tying them to trade negotiations. Third, the focus shifted from chip performance alone to the broader stack (servicing, subsystems, model weights, cloud access). Each feature adds uncertainty for firms planning multi-year fab and equipment investments, because rules can change on the timescale of a quarter ([[equip-china-sales]], [[players-tsmc]]).`},
policy:{who:`US Commerce BIS, White House (tariffs, deals), Congress; China's MOFCOM for reciprocal measures.`,choke:`Nvidia/AMD accelerators and HBM; foundry capacity at TSMC.`,china:`Procurement preference for domestic accelerators; gating of H200 imports (reported).`,controls:`See also [[ctrl-entity-fdpr]], [[ctrl-2024]]; affiliates-rule suspension to Jan 10, 2027; VEU revocation; H200 rule of Jan 2026.`}});

N({id:'ctrl-allies',parent:'ind-controls',ord:5,title:'Dutch and Japanese controls',short:'Netherlands (ASML immersion DUV/EUV, metrology) and Japan (23+ items, 2023) adopted national controls aligned with the US.',tags:'netherlands dutch japan meti asml nxt 2000i 1970i 1980i export license tokyo electron nikon canon wassenaar',
levels:{
simple:`The US cannot restrict tools made abroad without help, so it negotiated with the Netherlands (home of ASML) and Japan (home of Tokyo Electron, Nikon, Canon and key materials makers). Both countries created their own export license rules for advanced chipmaking tools.

No EUV machine has ever been sold to China. Both countries have since widened their lists, and discussions continue about servicing tools already in China.

Without them, a purely American rule would simply move the sale to a competitor in another country.`,
grad:`### Netherlands
- **EUV**: ASML has not shipped EUV to China; Dutch license for EUV was not renewed from 2019.
- **Sept 1, 2023**: national regulation requiring licenses for the most advanced immersion DUV (NXT:2000i and above).
- **Sept 2024**: Dutch government took over licensing authority for NXT:1970i and 1980i from the US.
- **Jan 2025**: expanded to certain metrology/inspection and software (aligned with the Dec 2024 US package).
- Dutch government also controls related components; ASML reports license status in annual and quarterly filings.
- **Nexperia (Oct 2025)**: separate dispute: Dutch government invoked the Goods Availability Act over Nexperia (Wingtech-owned), China restricted exports of Nexperia China's chips, causing automotive shortages, then both suspended measures in November 2025 ([[cm-unreliable-antitrust]]).

### Japan
- **July 2023**: METI added 23 items (cleaning, deposition, annealing, lithography-related, etching, inspection) to export control list, effective for all destinations outside a whitelist (not China-specific by name).
- **2025**: expansion to additional items; Japan also tightened end-user lists.
- Companies affected: Tokyo Electron, Screen, Nikon, Canon, Lasertec, Kokusai, Advantest, Tokyo Ohka (resist, not controlled but monitored).

### Others
Korea and Taiwan have export-control regimes with limited tool leverage; Germany controls some optics (Zeiss, Trumpf) via EU dual-use list; EU dual-use regulation updates (2025) added quantum, semiconductor items.

### Effects
ASML China revenue share fell from >40% (2024) to roughly a third (2025), guided lower for 2026 ([[equip-china-sales]]). Chinese buyers stocked up on DUV before controls tightened.

### Why allied rules differ
Japan's list is broad and uses capability descriptions that apply to all non-whitelisted countries, which avoids naming China. The Dutch system licenses specific scanner models and then parameterizes by performance. Both governments emphasize they act on their own authority and national security, not US law. They have also said that they are not obliged to follow every new US rule, which creates occasional gaps.

### Company disclosure
ASML's annual report describes the status of its licenses and the effect on China sales; TEL and others disclose export-control risk factors. Dutch government statements are the primary source on Dutch measures; Japan's METI publishes list amendments and ordinances.`,
deep:`### Why national rules and not US law
Tools made in the Netherlands and Japan are subject to EAR only through FDPR or if they contain >25% US-origin content (de minimis). Allied governments preferred national rules for sovereignty and legal-basis reasons; the US exempted Japan and the Netherlands from SME FDPRs in Dec 2024 in recognition. The alignment gap is in servicing: Dutch rules cover export licensing for new tools and some spares, while the US can restrict US-person support, leaving a patchwork.

### Technical thresholds
Dutch rules specify scanner performance via parameters: dedicated chuck overlay (DCO) of 1.5 nm or better and minimum resolution/throughput specs (~NXT:2000i tier); NXT:1970i/1980i have DCO of ~1.6-2.0 nm class (est.) and fall in the second tier. Advanced multipatterning at 7 nm-class is feasible on 1980i but at higher overlay cost ([[scanner]], [[multipat]]).

### Frontier
- Debate on servicing and spare parts for installed NXT:1980i/2000i in China.
- Possible expansion to "subsystem" controls (optics, lasers, stages) affecting component exports from Japan/Germany.
- Domestic Chinese litho: SMEE 28 nm-class immersion tool announcements; independent verification of performance is lacking.

### Installed base and servicing leverage
A scanner stays productive only with parts, software updates and field engineers. ASML has said that servicing of existing systems in China continues under licenses for older tools but that new restrictions affect upgrades to the advanced models. A tool's economic value to its owner is the stream of future wafer output; if service is withdrawn, uptime declines over years rather than immediately, so effects of servicing restrictions appear with a lag ([[fab-utilization]]). The same logic applies to EUV in Taiwan and Korea, where the dependence on one vendor's service is a vulnerability for the customers themselves.

### Policy coordination limits
Alignment is voluntary and reflects trade-offs: ASML and Japanese vendors lose Chinese revenue while US vendors face the same loss only if the rules apply equally. Discussions in 2025-26 about servicing restrictions highlight that allied governments weigh the cost to their firms against shared security aims, so alignment is partial and negotiated each time.`},
policy:{who:`ASML (NL); Tokyo Electron, Screen, Nikon, Canon, Kokusai (JP); governments of NL and JP; EU dual-use list.`,choke:`ASML supplies ~100% EUV and most DUV; Japan dominates coater/developers (TEL), photoresists (JSR, TOK, Shin-Etsu, Sumitomo), and wafers (Shin-Etsu, SUMCO).`,china:`China uses installed immersion DUV; lacks EUV; domestic litho at 90 nm class commercially and 28 nm class in development.`,controls:`Dutch national regulation (Sept 2023, updated Sept 2024, Jan 2025); Japan METI Foreign Exchange and Foreign Trade Act list (July 2023, 2025 updates).`}});

N({id:'ind-china-counter',parent:'industry',ord:5,title:'China\'s countermeasures',short:'Mineral export licensing, the Unreliable Entity List, antitrust and security probes, and anti-dumping actions as responses to chip controls.',tags:'china countermeasures export controls minerals unreliable entity list antitrust sam r mofcom dual-use',
levels:{
simple:`China responded to US chip controls with its own tools. It controls exports of metals and rare earths that chipmakers and defense industries need, can blacklist foreign companies, opens antitrust and security investigations into US firms such as Nvidia and Qualcomm, and launched trade cases against US analog chips.

Many of these steps are licensing rules that can be tightened or relaxed, so they act as bargaining levers as well as policy.

The most important tool is China's dominance in processing minerals such as gallium and rare earths.`,
grad:`### Instruments
1. **Export controls on minerals and technology** (MOFCOM, under the Export Control Law 2020 and dual-use regulations): gallium, germanium, antimony, graphite, tungsten, rare earths and others ([[cm-minerals]]).
2. **Unreliable Entity List and anti-foreign sanctions** ([[cm-unreliable-antitrust]]).
3. **Regulatory probes**: antitrust (SAMR) and cybersecurity review (CAC) of US firms (Micron 2023, Nvidia, Qualcomm).
4. **Trade remedies**: anti-dumping and anti-discrimination investigations into US analog chips (Sept 2025).
5. **Procurement and customs measures**: pressure on domestic firms to prefer domestic AI chips and to avoid certain imports.
6. **Technology export restrictions**: battery and rare-earth processing technology; limits on travel for some key technical staff (reported).

### Strategy
Targeted leverage on materials where China has dominant processing share, combined with calibrated suspensions in negotiations (e.g., Nov 2025). The measures raised supply-chain risk perceptions and triggered diversification in the US, EU, Japan and Australia ([[ind-subsidies]]).

### What each instrument can and cannot do
- **Mineral licensing** hits industries abroad quickly (automotive magnets in 2025, defense inputs) but accelerates diversification and, if sustained, erodes the leverage it uses. Chinese firms also lose export revenue.
- **Unreliable Entity List and sanctions** mostly affect defense and a few tech firms with small China exposure; their economic bite is limited unless extended to large commercial firms.
- **Antitrust and security reviews** can threaten access to the China market for firms such as Nvidia, Qualcomm and Micron, but they also push Chinese buyers to use less capable domestic alternatives.
- **Trade remedies** (anti-dumping duties on US analog chips) hit specific products and can be negotiated away.

### Timing and linkage
Chinese measures have often followed US rule releases within days or weeks (the Dec 2024 package and the Dec 3 mineral ban; the Sept 2025 affiliates rule and the Oct 9 rare-earth expansion). Suspensions have been announced in tandem with US suspensions, so the two systems are best viewed as one negotiation with several levers on each side ([[ctrl-2025-26]]).

### Domestic policy complement
China pairs countermeasures with demand-side pressure for domestic AI chips and with funding for domestic equipment and materials ([[sub-bigfund]]), so the countermeasure strategy is both reactive and part of a long-term localization plan.`,
deep:`### Leverage model
China's leverage on an input depends on its processing share $s$ and the elasticity of substitution. For rare-earth magnets (~90% share of refined output and magnet production, est.) and gallium (~99% of primary low-purity production, USGS), substitution lead times of 3-10 years mean short-run elasticity is low. A license regime with discretionary approval can throttle supply without a formal ban.

### Extraterritorial design
The Oct 2025 rare-earth measures introduced a 0.1% de minimis rule (foreign-made products containing >=0.1% Chinese-origin rare earth by value requiring approval) and case-by-case review for advanced chip end-use (14 nm and below, 256-layer memory), mirroring US FDPR logic. These were suspended for one year in Nov 2025 under the US-China arrangement ([[cm-minerals]]).

### Frontier
Expiry dates (Nov 10 and Nov 27, 2026 for the main Chinese suspensions, since extended to Jan 10 and Jan 27, 2027 per MOFCOM and press reports) set decision points; the main uncertainty is whether either side reinstates measures. Indicators: MOFCOM announcements, license approval rates, and industry reports.

### Bargaining logic
Model each side as owning a lever whose cost to the target exceeds cost to the owner: US controls on AI chips and tools versus Chinese controls on heavy rare earths and gallium. Because a lever's value erodes as the target substitutes (Chinese domestic chips, non-Chinese mineral supply), each side prefers to use it before substitution matures; at the same time, each side discounts the lever's value if it is spent. This creates incentives for limited, reversible use (suspensions with expiry dates) rather than permanent bans, which is the observed pattern in 2025-26.

### Quantifying lever strength
For rare earths, magnet supply outside China is only a small share of global output, and heavy rare earth separation capacity outside China is minimal; building substitute supply takes 3-7 years. For US controls, Chinese domestic AI chips and tools substitute only partly today, with a gap of one to several years in performance and manufacturing capability (est.). Neither lever is at full strength, and each side's estimates of the other's substitution speed shape the bargaining.`},
policy:{who:`MOFCOM, SAMR, CAC, GAC (customs).`,choke:`Rare earths (magnets), gallium, germanium, antimony, graphite anodes, tungsten.`,china:`Dominant in processing of many critical minerals.`,controls:`Export Control Law (2020), dual-use item regulations (Dec 2024), Unreliable Entity List provisions (2020).`}});

N({id:'cm-minerals',parent:'ind-china-counter',ord:0,title:'Critical-mineral export controls: Ga, Ge, Sb, REE, graphite',short:'China licensing of gallium, germanium, antimony, graphite, tungsten and rare earths; US-specific bans suspended, with suspensions reportedly extended into Jan 2027.',tags:'gallium germanium antimony graphite rare earths tungsten export controls china mofcom license suspension 2025 2026',
levels:{
simple:`Chips and the equipment around them rely on elements most people never think about: gallium and germanium (for compound semiconductors and optics), antimony, tungsten, and rare earths for magnets in motors and hard drives. China produces and refines most of these.

Since 2023 China has required export licenses for many of them and at times banned some shipments to the US. Several of those bans were paused in November 2025 as part of a trade truce.

Because processing those minerals is concentrated in one country, a license rule there can ripple through industries worldwide within weeks.`,
grad:`### Timeline
| Date | Action |
|---|---|
| Aug 1, 2023 | Gallium and germanium license requirement |
| Dec 1, 2023 | Graphite (anode and high-purity) licensing |
| Sept 15, 2024 | Antimony licensing |
| Dec 3, 2024 | Ban on Ga, Ge, Sb and superhard-material exports to the US (Announcement 46) |
| Feb 4, 2025 | Tungsten, tellurium, bismuth, molybdenum and indium-compound (InP, precursors) licensing |
| Apr 4, 2025 | Seven medium/heavy rare earths (Sm, Gd, Tb, Dy, Lu, Sc, Y) and magnets |
| Oct 9, 2025 | Expansion: more rare earths, processing technology, 0.1% extraterritorial rule, chip end-use review |
| Nov 2025 | Oct 9 measures suspended until Nov 10, 2026; US-specific Ga/Ge/Sb/superhard ban (Ann. 46 Art. 2) suspended until Nov 27, 2026; a US fact sheet said China would issue general licenses, which MOFCOM notices did not confirm |
| Nov 2026 | Oct 9 suspension extended (announced Nov 9) to Jan 10, 2027; Ga/Ge/Sb/superhard suspension reportedly extended (reports Nov 24-25) to Jan 27, 2027 |

Status after the November 2026 expiry dates: MOFCOM extended the suspension of its Oct 9, 2025 measures to Jan 10, 2027 (announced Nov 9, 2026), and the Ga/Ge/Sb/superhard-material suspension was reported on Nov 24-25, 2026 to be extended to Jan 27, 2027. The Apr 2025 licensing of seven rare earths and the Feb 2025 tungsten-group controls were not suspended. MOFCOM notices are the primary source.

### Why these minerals matter for chips
- **Gallium**: GaN power/RF, GaAs, LEDs; ~99% of low-purity primary gallium from China (USGS).
- **Germanium**: SiGe, infrared optics, fiber; China ~60% of refined (est.).
- **Rare earths**: magnets for actuators, HDD, EV motors; also polishing powders (ceria for CMP), and dopants. China ~90% of magnets (est.) ([[cmp]]).
- **Antimony, tungsten** (WF6 for CVD tungsten fills in contacts), **graphite**, **high-purity quartz** (not controlled) and others.

### Effects
Prices outside China for Ga/Ge/Sb jumped (Ga up 2-3x after bans, Ge and Sb strongly) and some Western smelting restarts began (e.g., Ga recovery projects in the US/Japan/Canada, Ge in Canada/Belgium). Rare-earth license delays in Apr-Jun 2025 caused auto production disruptions.`,
deep:`### Process and substitution
Gallium is a byproduct of alumina refining (Bayer liquor); recovery requires infrastructure investment, and primary supply outside China has been small. Germanium comes from zinc smelting residues and coal fly ash. Tungsten: China ~80% of mine supply. For rare earths, mining outside China (Lynas, MP Materials) exists but separation and magnet manufacturing capacity ex-China is small; heavy rare earths (Dy, Tb) are the tightest.

### Quantitative exposure for semiconductor fabs
Direct use of controlled elements in front-end fabs is small by mass (Ga, Ge in epi/dopants for specific devices; tungsten for contacts; rare earths for magnets in tools such as motors, stage linear actuators and vacuum pumps). Equipment makers rely on NdFeB/SmCo magnets in precision stages and turbomolecular pumps, so tool supply can be affected even if fab materials are not.

### Frontier
- Non-Chinese processing buildout supported by DoD price floors (MP Materials, 2025), Japanese JOGMEC investments, EU CRMA.
- Open: whether suspension is durable; license regimes still require case-by-case approvals, so de-facto supply can be throttled without a formal ban.

### Mass and value flows
Global gallium output is only a few hundred tonnes a year and germanium output on the order of a couple of hundred tonnes, tiny relative to silicon, which is why a modest regulatory change can swing prices. Value is also small compared with the products they enable: a few grams of gallium go into a GaN power device worth tens of dollars. This asymmetry (low cost, high criticality) is the economic signature of a chokepoint material.

### Recovery routes outside China
Gallium can be recovered from Bayer liquor at alumina refineries or from zinc and other residues; reported projects exist in the US, Japan, Canada, Germany and Australia, with cost premiums and multi-year lead times. Germanium recovery from zinc smelting and fly ash is under way in Canada and Europe, and recycling of scrap from optical and semiconductor manufacturing contributes. For rare earths, separation and magnet projects in the US, Australia, Japan and Europe have advanced with government support, but they hold a small share of heavy rare earth supply in 2026.

### Interpreting licensing statistics
Export volumes after controls reflect both the license approval rate and demand shifts, so published trade data alone cannot separate them. Observers use customs data for China and for importing countries, price premiums outside China versus inside, and company statements about supply availability.`},
policy:{who:`China: ~99% primary gallium, ~60% refined germanium, ~90% REE magnets, ~50-80% of antimony/tungsten (est.). Alternatives: Japan, Canada, EU, Australia, US building capacity.`,choke:`Heavy rare earths and magnets; gallium for GaN/GaAs; germanium for optics.`,china:`Controls under Export Control Law with licensing by MOFCOM; US-specific bans were suspended to Nov 27, 2026 and reportedly extended to Jan 27, 2027.`,controls:`MOFCOM Announcement 46 (Dec 2024), Announcement 18 (Apr 2025), the Oct 2025 series (including 61 and 62) and the Nov 2025 suspension notices; US counterpart: stockpiling, DPA funding, Section 232 critical-minerals review.`}});

N({id:'cm-unreliable-antitrust',parent:'ind-china-counter',ord:1,title:'Unreliable Entity List, antitrust and anti-dumping probes',short:'MOFCOM listings (TechInsights, PVH, Illumina), SAMR cases (Nvidia, Qualcomm), CAC reviews (Micron), analog-chip anti-dumping, and Nexperia.',tags:'unreliable entity list antitrust samr nvidia mellanox qualcomm micron cac anti-dumping analog nexperia techinsights',
levels:{
simple:`Besides export bans on metals, China can punish foreign companies directly: put them on a blacklist (the Unreliable Entity List), open an antitrust investigation, require a cybersecurity review, or start a trade case alleging dumping.

Examples include investigations of Nvidia and Qualcomm, a security review that effectively barred Micron from some critical systems in 2023, and a case against US analog chips in 2025. These measures are often timed to US policy moves.

Such steps can also be reversed or paused quickly, which makes them useful bargaining chips.`,
grad:`### Unreliable Entity List (UEL)
Created 2020 (MOFCOM). Listings have included US defense firms, PVH and Illumina (Feb 2025), more defense companies and several tech firms in 2025; reports in Oct 2025 added chip-analysis firm TechInsights among others (some measures reportedly suspended under the Nov 2025 arrangement). Effects: import/export bans, entry restrictions, fines.

### Antitrust (SAMR)
- **Nvidia**: investigation opened Dec 2024 on conditions attached to the 2020 Mellanox acquisition; preliminary finding of violation announced Sept 2025.
- **Qualcomm**: probe opened Oct 2025 over its Autotalks acquisition notification.
- Merger reviews as leverage (e.g., Synopsys-Ansys approved with conditions in 2025; Intel-Tower failed in 2023 without SAMR approval).

### Security review (CAC)
- **Micron (May 2023)**: found "serious network security risks" and barred critical-infrastructure operators from buying Micron products; Micron later redirected China-based server DRAM business.
- Nvidia H20 security concerns summoned (Jul 2025).

### Trade remedies
- **Sept 2025**: anti-dumping investigation into US analog chips (interface and gate-driver ICs, 40 nm and above, e.g., TI, ADI, Broadcom, ON) and an anti-discrimination investigation into US chip policy.

### Nexperia (Sept-Nov 2025)
Dutch government invoked the Goods Availability Act over Nexperia (owned by China's Wingtech); China blocked exports from Nexperia's Chinese plants; automotive discrete-chip shortages followed; Dutch order suspended Nov 19, 2025. Corporate separation between Dutch HQ and Chinese operations continued as a dispute into 2026: in Feb 2026 the Amsterdam Enterprise Chamber ordered an investigation and upheld the Chinese CEO's suspension, and in Nov 2026 it allowed court-appointed officials to explore investor options, which Wingtech opposes.

### Why these particular firms
The targets share two features: large revenue from China, and a product where a domestic substitute is improving (GPUs and AI accelerators, wireless chips, analog, memory). Nvidia's Mellanox conditions, Qualcomm's acquisition notification and Micron's security review are examples of legal hooks over past transactions or products, whereas the analog anti-dumping investigation uses standard trade remedy law and a clear product definition.

### What firms do in response
Firms adapt by localizing supply (China-for-China products), reducing exposure by redirecting sales, lobbying their own governments, and in some cases making pledges to the Chinese regulators. Their disclosure of such events appears in 10-K risk factors and 8-K filings, which provide dated public records.`,
deep:`### Design logic
These tools target firms with large China revenue exposure (Nvidia, Qualcomm, TI, Micron) and have low formal standards, so outcomes depend on political bargaining. They differ in reversibility: UEL listings and probes can be paused; merger approvals are binary. Firms' compliance posture adapts by regionalizing (China-for-China product lines).

### Quantifying exposure
China contributed roughly 20-45% of revenue for many US chip and tool companies in 2023-24 by billing location (for example TI ~20%, Qualcomm ~45%, Micron ~10-15% after the CAC action, est.), so even partial loss is material. Billing location overstates end consumption for firms selling to Chinese-owned OEMs assembling abroad.

### Frontier
- Possible use of antitrust to extract technology licenses or conditions, and use of standards (e.g., domestic AI chip mandates in state-funded data centers, reported 2025).
- Open: whether the Nov 2025 suspensions covered these investigations in practice (the public record is incomplete).

### Legal and procedural features
SAMR can impose fines up to 10% of prior-year revenue under the Anti-Monopoly Law for violations, and can block transactions lacking its clearance; merger review deadlines have been used as leverage on pending deals (Intel-Tower expired in 2023 without approval). CAC security reviews have broad discretion and limited transparency. MOFCOM trade-remedy investigations follow set timelines (typically up to 12 months, extendable by 6), with preliminary duties possible earlier. Compared with export controls, these measures are legally ambiguous in scope and are therefore flexible bargaining instruments; the downside is that they raise perceived regulatory risk for foreign firms investing in China.

### Observed pattern of timing
The announcement of probes has tended to coincide with US actions or negotiations (Nvidia's preliminary finding in September 2025 during trade talks; Qualcomm's probe in October 2025 shortly after new US measures). This timing, rather than the legal merits, is why many observers treat the probes as part of the broader bargaining rather than as isolated regulatory matters.`},
policy:{who:`MOFCOM (UEL), SAMR (antitrust), CAC (security), MOFCOM trade remedy bureau.`,choke:`Market access to China for US chip and tool vendors.`,china:`Uses market-access leverage; leans on domestic substitutes.`,controls:`Unreliable Entity List Provisions (2020); Anti-Monopoly Law; Cybersecurity Review Measures; anti-dumping regulations.`}});

N({id:'ind-subsidies',parent:'industry',ord:6,title:'Industrial policy and subsidies',short:'CHIPS Act, EU Chips Act, Japan, Korea, Taiwan, India and China\'s Big Fund: how states pay for fabs and why.',tags:'subsidies industrial policy chips act eu chips act japan korea china big fund india tax credit',
levels:{
simple:`Because fabs cost tens of billions and chips are seen as strategic, governments pay part of the bill. The US CHIPS Act offers grants and tax credits, the EU, Japan, Korea and India have their own programs, and China funds domestic chipmakers through state investment funds.

Money does not guarantee success: building fabs is easier than creating the workforce, supply chain and customers that make them profitable.

Governments also worry about being left behind by rivals who offer bigger incentives.`,
grad:`### Why subsidize
1. **Cost gap**: building and operating a fab in the US is est. ~30% more expensive than in Taiwan on a 10-year total-cost basis (BCG/SIA 2020 estimate), mostly from incentives, construction and operating costs.
2. **Security of supply** and national-security motivations.
3. **Positive externalities**: ecosystems, R&D.
4. **Competition between governments**: matching others' incentives.

### Instruments
- Direct grants and loans, investment tax credits (US 35% from 2025 law), R&D funding, infrastructure and land, power/water support, equity stakes.

### Program pages
[[sub-chips-act]], [[sub-eu]], [[sub-japan-korea]], [[sub-bigfund]]. India: India Semiconductor Mission (~INR 760B, about USD 9-10B) funds Micron (Sanand ATMP), Tata-PSMC (Dholera fab), and several OSAT/compound-semiconductor projects. Taiwan: tax credits for R&D and equipment (Article 10-2).

### Outcomes so far (late 2026)
- US: many announced fabs and large investment pledges; Intel stake; delays at Ohio and elsewhere.
- EU: ESMC Dresden proceeding; Intel Magdeburg cancelled; share target of 20% by 2030 widely seen as unreachable (European Court of Auditors, 2025).
- Japan: TSMC JASM fab 1 operating; Rapidus pilot line; Kioxia/Micron support.
- China: Big Fund III and local funds supporting equipment and materials.

### What subsidies cannot fix
- **Ecosystem**: a fab needs hundreds of qualified suppliers of chemicals, gases, components and services within reach; these clusters took decades to form in Taiwan, Korea and Japan.
- **Demand**: subsidies reduce cost but do not create customers; fabs without anchor customers run at low utilization ([[fab-utilization]]).
- **Learning**: yield learning requires cumulative production and experienced staff ([[yield-learning]], [[ind-talent]]).
- **Energy and water**: power and water must be available at scale ([[env-water-energy]]).

### Trade policy complements
Tariffs and local content rules are used alongside subsidies; Section 232 investigations in the US and anti-subsidy duties elsewhere create incentives to produce locally but raise cost for downstream users. Subsidy competition also raises WTO and alliance coordination questions, which are unsettled.`,
deep:`### Economic rationale and critique
A subsidy $S$ changes fab location if $S > \\Delta C$ where $\\Delta C = C_{\\mathrm{new\\ site}} - C_{\\mathrm{Taiwan}}$ in present value (labor, construction, supply-chain proximity, yield learning disadvantage). The BCG-SIA estimates imply $\\Delta C/I\\approx 30\\%$ for US vs Taiwan before incentives; a 35% ITC plus grants can close it for large producers, but marginal cost parity may not give competitive profitability in a global price-taking market. Critiques: subsidy races lead to overcapacity (especially mature nodes), clawback and milestones matter; and ecosystem effects (equipment, materials, packaging) lag fab construction ([[fab-capex]], [[ind-talent]]).

### Government equity
The 2025 US conversion of Intel grants into ~9.9% equity (about USD 8.9B) and Japan's equity in Rapidus point to state-ownership forms; implication for governance and for foundry neutrality ([[players-intel]]).

### Frontier
- US tariffs and Section 232 semiconductor measures as a stick alongside CHIPS incentives (credits for firms with US investment, reported).
- EU Chips Act 2.0: the Commission published its proposal on June 3, 2026; it is in the legislative process.

### Optimal subsidy design (sketch)
If a fab generates positive spillovers $s$ per unit of output (training, ecosystem, security) that the investor does not capture, the efficient subsidy equals $s$ per unit, and it should be paid per unit of output or investment milestone rather than lump sum. In practice spillovers are hard to measure, subsidy contests among governments exceed $s$ (a bidding war), and recipients have bargaining power because they can credibly threaten to build elsewhere. These features produce rents for firms and a risk of overcapacity, especially in mature nodes where entry costs are lower.

### Evidence
Empirical studies of past industrial policy in semiconductors (Japan's VLSI project, Sematech in the US, Korea's DRAM programs, Taiwan's ITRI-led development) show mixed results: success where subsidies were tied to competitive firms with strong capabilities and export discipline, failure where they supported firms without market feedback. The current wave is larger and more geographically diffuse than previous ones, so these lessons apply imperfectly.`}});

N({id:'sub-chips-act',parent:'ind-subsidies',ord:0,title:'US CHIPS and Science Act',short:'USD 52.7B program (USD 39B manufacturing grants, 25% then 35% tax credit); awards to Intel, TSMC, Samsung, Micron; Intel converted to equity.',tags:'chips act us subsidy 48d tax credit intel tsmc samsung micron nist awards guardrails equity',
levels:{
simple:`The CHIPS and Science Act (2022) set aside about 53 billion dollars for the US semiconductor industry, including 39 billion in grants for building fabs, plus a large tax credit for factory investment. It aims to bring advanced chip manufacturing and R&D back to America.

Major recipients include Intel, TSMC, Samsung and Micron. Rules attached require recipients not to expand advanced chip production in China for ten years.

It is one of the largest peacetime industrial investments in US history.`,
grad:`### Structure
- **USD 52.7B** total: ~USD 39B manufacturing incentives (of which ~USD 2B for legacy chips), ~USD 11B R&D (NSTC, NAPMP packaging program, Manufacturing USA institute), DoD microelectronics funds, and others.
- **Advanced Manufacturing Investment Credit (IRC 48D)**: 25% credit on qualifying investment, raised to 35% by the 2025 budget law for property whose construction begins before end-2026.
- **Guardrails**: recipients may not materially expand advanced-node capacity in China for 10 years (>5% advanced, >10% legacy capacity expansion triggers clawback); share upside with government; childcare and workforce plans (some removed later).

### Awards (finalized, approx.)
| Company | Award (USD) |
|---|---|
| Intel | up to 7.9B (later converted) |
| TSMC (Arizona) | 6.6B |
| Micron | ~6.1-6.4B |
| Samsung (Taylor) | 4.745B |
| Texas Instruments | 1.6B |
| GlobalFoundries | 1.5B |
| SK hynix (Indiana packaging) | ~0.46B |

### 2025-26 changes
Commerce under the new administration renegotiated awards; in Aug 2025 it took ~9.9% of Intel in return for ~USD 8.9B of previously awarded CHIPS and Secure Enclave funds. Announced investment pledges grew (TSMC USD 165B, Micron ~USD 200B, Apple/Nvidia US manufacturing commitments), partly tied to tariff policy.

### Assessment
Construction is under way in Arizona, Texas, New York, Idaho, Ohio (delayed). Open issues: workforce ([[ind-talent]]), higher costs, packaging gap, and uncertainty over Section 232 tariffs and credits.

### Mechanics
Applicants submit a statement of interest, then a full application; the CHIPS Program Office negotiates a preliminary memorandum of terms and then a final award with milestone-based disbursement. Disbursements follow construction and production milestones, so money flows over many years. The R&D side created the National Semiconductor Technology Center (operated through Natcast, whose funding was later cut by the administration in 2025) and the National Advanced Packaging Manufacturing Program.

### Policy shifts since 2025
The administration renamed and reorganized the program office under the US Investment Accelerator, sought to renegotiate awards for larger investment commitments without extra money, replaced some grants with equity (Intel), and paired incentives with the threat of Section 232 tariffs on chips from companies without US investment.`,
deep:`### Value of the tax credit
For a leading-edge fab of USD 20B equipment-and-building investment, a 35% credit is worth ~USD 7B, comparable to or larger than the direct grant for many projects, and is nondiscretionary, which makes it the main lever. Effective reduction of the depreciable base (basis reduction by credit amount) lowers annual depreciation ([[fab-depreciation]]), improving cost per wafer: with $K/(12C)$ depending on $\\kappa(1-0.35)$ at the margin, wafer capital charge falls by roughly 30% of the covered portion ([[fab-capex]]).

### Allocation logic
Awards were negotiated per project with milestones, with higher priority for leading-edge logic and memory, and later advanced packaging and materials. The process produced concentration: top four firms captured most funds.

### Frontier
- Evidence on additionality (would investments have occurred anyway?) is thin; announced vs realized capex diverge.
- Policy uncertainty (tariff-for-investment bargains, equity stakes) may change grant structures for future awards.

### Cost-per-wafer effect of the credit
With credit rate $\\tau_c$ the effective investment is $I(1-\\tau_c)$ and, if depreciation basis is reduced by the credit amount, annual depreciation falls by the same factor. Using the capital-charge expression $K=(\\delta+r)I$, a 35% credit reduces the capital component of wafer cost by up to 35% (before tax-basis adjustments). For a USD 25k wafer with a 25% capital share, this is worth about USD 2.2k per wafer, about 9% of price, which is comparable to the estimated cost disadvantage of US versus Taiwanese fabs on a total cost basis. Timing matters: the credit applies to construction begun before the end of 2026 under current law, creating an incentive to start projects early; extension would be a policy question for 2026-27.

### Disbursement and additionality
Disbursement is milestone-based, so a project that slips receives money later and may see terms renegotiated. Studies of additionality compare announced pre- and post-Act investment; it is clear that announced US fab investment rose sharply after 2022, but how much of it would have occurred anyway, and how much will actually be built, remains uncertain.`},
policy:{who:`US Commerce (CHIPS Program Office), Treasury (48D), DoD.`,choke:`Reshoring of leading-edge logic, memory, packaging.`,china:`10-year guardrails on expansion in China for recipients.`,controls:`Guardrails enforced via award terms; interacts with EAR controls ([[ind-controls]]).`}});

N({id:'sub-eu',parent:'ind-subsidies',ord:1,title:'EU Chips Act',short:'In force Sept 2023; target of 20% global share by 2030 now seen as out of reach; ESMC Dresden proceeding, Intel Magdeburg cancelled.',tags:'eu chips act esmc dresden infineon stmicroelectronics intel magdeburg state aid ipcei court of auditors',
levels:{
simple:`The European Union passed its own Chips Act in 2023 to raise Europe's share of world chip production to 20% by 2030. Europe is strong in automotive and industrial chips and in equipment (ASML), but has no leading-edge fab.

Some projects went ahead, such as a TSMC-led plant in Dresden. Others, like Intel's planned fab in Germany, were cancelled. Auditors have said the 20% target is unrealistic.

Europe's real strengths are in tools, power chips and automotive electronics rather than cutting-edge phone and AI processors.`,
grad:`### Structure
- Three pillars: Chips for Europe Initiative (R&D, pilot lines), security of supply (first-of-a-kind facilities, state aid under flexible rules), and a monitoring/crisis mechanism.
- Aim: mobilize more than EUR 43B of public and private investment; 20% of global production by 2030.
- Funding largely via member-state aid approved case by case (state aid rules).

### Projects
- **ESMC Dresden** (TSMC 70%, Bosch, Infineon, NXP; 28/22 nm and 16/12 nm; ~EUR 10B project, ~EUR 5B aid approved Aug 2024; production target 2027).
- **Infineon Dresden** Smart Power Fab (~EUR 5B, aid ~EUR 1B).
- **STMicroelectronics/Catania SiC campus** and ST/GlobalFoundries Crolles (scaled back).
- **Intel Magdeburg** (EUR 30B plan with EUR 9.9B aid) and Poland packaging: cancelled in July 2025.
- **Wolfspeed Saarland**: cancelled.

### Assessment
European Court of Auditors (April 2025) concluded the 20% target is unlikely to be met (share heading toward ~11-12% by 2030, est.). Strengths: equipment (ASML, ASMI, Zeiss), materials, automotive/power devices, research (imec, CEA-Leti, Fraunhofer). Gaps: leading-edge logic, memory, large-scale funding. A revision ("Chips Act 2.0") was proposed by the Commission on June 3, 2026 ([[ind-subsidies]]).

### Strategic assets and gaps
Strengths: ASML (EUV monopoly), Zeiss SMT (optics), Trumpf (laser sources), ASM International (ALD, epi), BESI (hybrid bonding), Soitec (SOI), Infineon, STMicroelectronics and NXP (power, automotive, MCU), imec (research hub). Gaps: no leading-edge logic fab, limited memory, small advanced packaging.

### Implementation friction
State aid approvals are slow and member-state budgets limited; projects depend on private partners whose own financial situation changed (Intel cuts). Energy prices are high relative to the US and Asia, affecting operating cost. Regional competition within the EU (Germany, France, Italy, Netherlands, Spain) complicates focus.

### Policy trajectory
The Commission published a Chips Act 2.0 proposal on June 3, 2026, aimed at reducing strategic dependencies and supporting advanced chip production; it is still moving through the EU legislative process, so final content may change.`,
deep:`### Mature/specialty focus
Because most EU demand is automotive and industrial, the plan emphasizes 22-28 nm and specialty (SiC, GaN, BCD). The economics are less attractive than leading-edge: lower wafer price and chinese mature capacity expansion create price pressure ([[players-mature]]). State-aid arithmetic: aid per job and per wafer capacity vs expected lifetime margins; unlike the US ITC, aid is discretionary and slow.

### Pilot lines
Pilot lines for 2 nm-class (imec NanoIC), FD-SOI, advanced packaging and wide-bandgap devices target technology access for European start-ups and research; success depends on customers and access to EUV (imec's High-NA lab with ASML).

### Frontier
- Whether Europe pursues a leading-edge fab with a non-European partner (TSMC at Dresden is mature node).
- Alignment on export-control measures and economic security strategy.

### Why the 20% target failed arithmetically
Global capacity grows rapidly outside Europe (Asia and the US each adding tens of percent). To hold a share $s$, European capacity must grow at the global rate; to raise share from about 10% to 20% by 2030 would require doubling relative capacity within six years, which needs of order hundreds of billions of euros including leading-edge fabs. Announced EU projects total far less, and the cancellation of the two largest Intel projects removed much of the planned capacity. The auditors' estimate of roughly 11-12% for 2030 therefore reflects that share is determined by global growth, not by European capex alone.

### Comparison with the US approach
The US credit is automatic and large, while EU aid is discretionary and approved project by project under state aid rules, with each member state paying from its own budget. This produces slower decisions and smaller, less predictable support per project, and helps explain why leading-edge investors chose US and Asian sites. A second EU act would need to address financing scale, permitting speed and power costs, not only subsidy rules ([[ind-subsidies]]).

### Mature-node economics in Europe
Even where EU subsidies succeed, projects such as ESMC target 28/22 nm and 16/12 nm, where Chinese capacity is growing fastest; the long-run return depends on automotive demand and security-of-supply premiums rather than technology leadership ([[players-mature]]).`},
policy:{who:`European Commission, member-state aid authorities; companies TSMC, Infineon, ST, NXP, GlobalFoundries, imec.`,choke:`ASML (EUV), Zeiss optics, Trumpf lasers are European chokepoints.`,china:`Not directly addressed; economic security policy; China trade measures (Nexperia) influenced thinking.`,controls:`EU dual-use regulation; national controls (NL); EU Economic Security Strategy.`}});

N({id:'sub-japan-korea',parent:'ind-subsidies',ord:2,title:'Japan, Korea and Taiwan programs',short:'Japan funds TSMC Kumamoto and Rapidus; Korea offers tax credits and infrastructure; Taiwan relies on tax incentives and an \"N-1\" policy.',tags:'japan korea taiwan subsidy jasm kumamoto rapidus k-chips act tax credit yongin cluster',
levels:{
simple:`Japan pays much of the cost of TSMC's Kumamoto plants and of Rapidus. Korea gives tax breaks and builds roads, power and water for giant chip clusters, such as the one near Yongin. Taiwan mostly offers tax incentives and keeps its newest technology at home.

All three treat chips as a national strategic industry.

Japan, which led the world in chips in the 1980s, is trying to rebuild its position, while Korea defends its lead in memory.

Both depend on stable energy and skilled engineers.`,
grad:`### Japan
- Support from FY2021 to FY2024 of ~JPY 3.9 trillion (est.) across logic, memory and materials; Nov 2024 announcement of JPY 10 trillion (~USD 65B) AI/semiconductor framework through FY2030.
- **TSMC/JASM Kumamoto**: Fab 1 (12-28 nm) with up to JPY 476B subsidy; Fab 2 subsidy up to JPY 732B, schedule slipped (reports of ~2028 for Fab 2).
- **Rapidus**: cumulative commitments ~JPY 1.7-1.8 trillion by FY2025 and legal basis for equity ([[players-rapidus]]).
- **Kioxia, Micron Hiroshima, Sony, others** received grants; materials/equipment support.

### Korea
- K-Chips Act tax credits (expanded in 2025: ~20% for large firms, up to ~30% for SMEs on facility investment, est.); KRW 33T support package announced 2025 (est.); Yongin mega-cluster (Samsung, SK hynix) with state-supplied power and water. National Growth Fund and support for HBM supply chain.

### Taiwan
- Tax credits for R&D (up to 25%) and equipment, land and utilities support; an "N-1"-type approach, reported, to keep overseas fabs a generation behind Taiwan (exact legal form not confirmed); focus on advanced packaging and talent ([[ind-taiwan]]).

### Comparison
Japan: targeted state-backed ventures. Korea: tax and infrastructure with chaebol execution. Taiwan: private leader TSMC with supportive state. Common issue: power and water constraints and workforce ([[ind-talent]], [[env-water-energy]]).

### Examples of specific measures
- Japan's Economic Security Promotion Act designates semiconductors as specified critical material, enabling subsidies for domestic supply chains with conditions on continued production.
- Japan's Rapidus law (2025) allows government investment and loan guarantees, effectively making the state a shareholder.
- Korea's Semiconductor Special Act debates (including relaxed working-hour rules for R&D) and infrastructure support for Gyeonggi province; Samsung and SK hynix announced multi-hundred-trillion-won plans over two decades.
- Taiwan's Statute for Industrial Innovation Article 10-2 offers tax credits on R&D and equipment and has been tied to retention of key technology in Taiwan.

### Constraints
Japan faces labor shortages and a thin pool of leading-edge logic engineers; Korea depends on memory and has limited foundry share; Taiwan faces power constraints ([[env-water-energy]], [[ind-taiwan]]).`,
deep:`### Cost of capital effects
Tax credits and grants reduce effective $I$ and increase after-tax IRR; for a fab with 12-15% IRR requirement, a 20-30% capital subsidy can raise IRR by several points, enough to change location decisions ([[sub-chips-act]]). Large chaebol have internal capital; Rapidus lacks an internal market and relies on public funding and commitments, raising the funding-risk profile.

### Strategic thinking
Japan is rebuilding supply-chain advantage across materials (photoresists, wafers), tools (TEL, Screen, Lasertec) and now manufacturing; partnerships (TSMC, Micron, IBM) mitigate ecosystem gaps.

### Frontier
- Energy: Japan and Korea face power constraints; nuclear restarts and renewables are under discussion.
- Korea's dependence on China for NAND/DRAM fabs (VEU change) and on HBM competitiveness.

### Government as co-investor
In Japan's JASM project, the government subsidy covers roughly 30-40% of the fab capital cost (up to JPY 476B for fab 1, up to JPY 732B for fab 2); in Rapidus, the government has funded most of the pilot and development costs. Under such arrangements the subsidy lowers the effective $I$, but also changes governance: milestones and information rights go to the government, and the risk of failure is shared. If $I$ falls by half and the project's fab profit margin is thin, the project's net present value turns positive from negative; but if volume ramp fails, the state is the residual loser.

### Korea's structure
Samsung and SK hynix, as private chaebol subsidiaries, execute capex while the state provides tax incentives, power and water infrastructure and site support. Because chip exports are roughly a fifth to a quarter of Korea's total exports (est.), the macro stakes are higher than in many countries, and the government's concern is both competitiveness and exposure to US-China decisions on fabs in China (VEU status) ([[ctrl-entity-fdpr]]). Memory fabs in China (Samsung Xi'an NAND; SK hynix Wuxi DRAM, Dalian NAND) produce a significant portion of those firms' output (roughly 35-40% for Samsung NAND, 40% for SK hynix DRAM, est.).`}});

N({id:'sub-bigfund',parent:'ind-subsidies',ord:3,title:'China\'s Big Fund and state support',short:'National IC Industry Investment Fund phases I (2014), II (2019), III (2024, RMB 344B) plus local funds, tax breaks and STAR market.',tags:'big fund china national ic industry investment fund phase iii 344 billion smic equipment localization star market',
levels:{
simple:`China's government set up a series of giant investment funds, known as the "Big Fund," to finance domestic chipmakers, tool makers and materials suppliers. The third round, created in 2024, is about 344 billion yuan, close to 48 billion dollars.

It also supports chip firms with cheap loans, tax breaks, local government funds and the ability to raise money on a domestic stock market for tech firms.

The goal is to reduce dependence on imported chips and the machines that make them.`,
grad:`### Phases
| Fund | Year | Size (RMB) | Focus |
|---|---|---|---|
| Big Fund I | 2014 | ~139B | Manufacturing (SMIC), design, packaging |
| Big Fund II | 2019 | ~204B | Equipment and materials, manufacturing |
| Big Fund III | May 2024 | ~344B (about USD 47.5B) | Equipment, materials, HBM, AI chips (reported focus) |

Contributors: Ministry of Finance (largest), state-owned banks and enterprises, and local government vehicles.

### Complementary support
- Local funds (Shanghai, Shenzhen, Beijing, Hefei, Wuhan) co-invest, often with comparable or greater total capital.
- Tax: exemptions for qualifying IC firms; low-cost land, power.
- STAR Market listings (SMIC, Naura, AMEC, Cambricon, Moore Threads, etc.) provide capital markets funding.
- Procurement: domestic content preferences for state-linked buyers and AI data centers (reported).

### Outcomes
Domestic mature-node capacity and tool makers (Naura, AMEC) grew; SMIC reaches 7/5 nm-class; memory makers CXMT/YMTC scaled; gaps persist in EUV lithography, advanced EDA, and some materials ([[players-smic]], [[equip-china-sales]]). Estimated total state-linked capital since 2014 exceeds USD 100B (est., definitions vary).

### Assessment
Funding is large relative to Western programs, but allocation efficiency is debated: corruption investigations in 2022-23 involved Big Fund executives; overcapacity risk at mature nodes ([[players-mature]]).

### Funding and governance structure
The Fund is a limited-liability company with registered capital from the Ministry of Finance, state-owned financial institutions, local government vehicles and big state firms; it invests through direct equity stakes and fund-of-funds. Phase III reportedly targets later-stage "chokepoint" areas, including lithography, HBM memory, advanced packaging, and AI-chip supply chains, with an investment horizon of about 15 years.

### Related metrics
Chinese domestic semiconductor equipment revenue grew strongly, with leading firms (Naura, AMEC) each reaching roughly RMB 9-30B in annual revenue in 2024 (company reports). China's IC imports remain around USD 350-400B per year (customs data), which is the number policymakers seek to reduce.`,
deep:`### Allocation logic and risks
Big Fund III is described as targeting "chokepoints" (lithography, advanced packaging, HBM, materials). Equity investment vs grants differ in incentives; state investors tolerate low returns but require progress milestones. Statistical evidence on productivity gains from industrial subsidies is mixed: some studies find positive effects on output and R&D but misallocation to politically favored firms.

### Capital arithmetic
RMB 344B is about 4-5% of the capex that China's fabs and tool buyers deploy over a decade (est. USD 40-50B per year for equipment alone), so the Fund's value lies in catalyzing local and private funds and de-risking early-stage tool development, not in directly paying for fabs ([[fab-capex]]).

### Frontier
- Measures of success: domestic share of equipment used in China (reported ~35% in 2025) and of China's chip consumption (low, ~15-20% of China's IC demand produced by Chinese-owned firms, est.).
- Unknowns: EUV progress (reported prototypes), HBM, and ability to compete globally on cost.

### Industrial-policy efficiency
Studies of Big Fund I and II find positive effects on investee firms' investment and patenting but evidence of misallocation and capital concentrated in state-linked firms. Limited transparency makes assessment difficult. In equipment, domestic content rose fastest in processes with simpler technical requirements and large domestic demand (cleaning, thermal, etch for mature nodes) and slowest in lithography and process control, consistent with technology complexity and installed-base lock-in determining the pace of substitution ([[ind-equipment]]). An open question for Phase III is whether capital can overcome those barriers or whether the bottleneck is accumulated know-how, optics and integration rather than money.

### Policy signaling
Big Fund investments also signal priorities to local governments and private capital: when the Fund takes a stake in a lithography or HBM supplier, local funds and bank lending tend to follow. Observers therefore watch the Fund's portfolio disclosures (public registry filings) as indicators of where Beijing sees bottlenecks, and as early warning of sectors likely to see rapid capacity growth.`},
policy:{who:`Ministry of Finance, CDB Capital, state banks; local government funds.`,choke:`Targets domestic equipment, materials, lithography, HBM.`,china:`Core of China's semiconductor self-reliance policy.`,controls:`Entities funded by the Big Fund are frequent Entity List candidates (e.g., SMIC, YMTC, Naura-related).`}});

N({id:'ind-taiwan',parent:'industry',ord:7,title:'Taiwan concentration risk',short:'Most leading-edge logic (well over 70%) is made in Taiwan; earthquakes, power, water and cross-strait risk shape global supply and policy.',tags:'taiwan concentration risk tsmc earthquake energy blockade geopolitics supply chain resilience n-1',
levels:{
simple:`Almost all of the world's most advanced chips are made on one island, mostly by one company. That makes Taiwan central to phones, data centers and AI. It also makes the world vulnerable to disruptions: earthquakes, power shortages, droughts, and, most seriously, military tension with mainland China.

Companies and governments are building fabs elsewhere, but the most advanced production and know-how will stay concentrated in Taiwan for years.

No other place has the same combination of fabs, suppliers and skilled workers.`,
grad:`### Concentration
- Taiwan made roughly 90% of chips at 10 nm and below by the BCG/SIA 2021 estimate (~92%, on 2019 capacity); newer tallies put its share of advanced-node chips above 70%, almost all by TSMC; also dominant in advanced packaging (CoWoS) and in mature-node foundry (UMC, Vanguard, PSMC).
- Nearly all AI accelerators (Nvidia, AMD, Google TPU, AWS Trainium) rely on TSMC wafers and CoWoS.
- TSMC plans ~30% of 2 nm-and-below capacity in Arizona when fully built out (company statement), implying most advanced capacity remains in Taiwan.

### Risk categories
1. **Natural hazards**: seismic risk (Chi-Chi 1999; Hualien M7.4 on Apr 3, 2024; TSMC recovered most production within days); typhoons.
2. **Energy**: Taiwan imports ~97% of its energy; LNG storage is only ~11 days of supply (est.); TSMC uses ~8-10% of the island's electricity (est.) ([[env-water-energy]]).
3. **Water**: 2021 drought forced truck deliveries.
4. **Geopolitical**: blockade/quarantine or conflict scenarios; economic models estimate global GDP losses of order several to ten percent in a conflict (Bloomberg Economics est. ~USD 10T; other estimates differ widely).
5. **Cyber and espionage**; IP theft cases (e.g., 2025 Tokyo Electron-linked trade-secret case involving TSMC 2 nm information).

### Mitigations
Fabs in the US, Japan, Germany; strategic inventories; multiple sourcing (Intel/Samsung options); Taiwan policy to keep the newest process at home (a reported "N-1"-type approach); customers' buffer inventory; design for portability. Mitigations reduce but do not eliminate dependence: ecosystem (suppliers, engineers) remains concentrated in Taiwan ([[sub-chips-act]], [[players-tsmc]]).

### Dependencies running the other way
Taiwan's fabs depend on imported inputs: Japanese photoresists, wafers and chemicals; Dutch and American tools; and imported energy. A disruption to shipping or fuel would harm Taiwan's own output before any attack on fabs. Supplier networks are clustered in Hsinchu, Taichung, Tainan and Kaohsiung, concentrating both the strength and the vulnerability.

### Policy debate
Some argue that Taiwan's chip dominance acts as a "silicon shield" by raising the cost of conflict for all parties; others argue that it increases the incentive to coerce or seize it. Analysts disagree, and the evidence is limited. What is not disputed is that the global economy has no ready substitute for Taiwan's advanced-node output within the next few years.`,
deep:`### Quantifying exposure
Let $s$ be the fraction of global advanced-logic supply in Taiwan (>0.9) and $T$ the outage duration. For AI hardware, with limited inventory buffer ($\\sim$ 2-4 months of finished chips, est.) and no qualified alternate capacity at N3/N2, supply falls roughly as $(1-s)$ after buffers deplete. Economic loss scales with downstream value-added dependent on those chips: orders of magnitude greater than chip revenue.

### Resilience economics
Duplicating a leading-edge ecosystem costs hundreds of billions; the cost premium (est. 10-30% for overseas fabs) is an insurance premium paid by customers, subsidized by governments. Because a conflict outage is low-probability and high-loss, risk modelling relies on subjective probabilities and varies widely.

### Frontier
- Which elements remain irreplaceable: TSMC process know-how, supplier clusters (chemicals, gases, components) and CoWoS capacity.
- Policy design: reconciling Taiwan's interest in remaining critical ("silicon shield" argument) with allies' resilience interests.
- Open: speed at which US and Japan can reach cost and yield parity.

### Resilience metrics
Useful measures: (1) share of advanced-node wafers produced outside Taiwan (under 30% in 2026, est.; Arizona N4 and Kumamoto mature nodes are the main sources); (2) months of finished-goods and wafer inventories held by customers; (3) dual-sourcing coverage of key designs (few leading-edge designs are portable to Samsung or Intel); (4) recovery time after seismic events (days to weeks for fab output after the April 2024 earthquake, with limited wafer scrap). The trajectory of (1) depends on TSMC's Arizona program ([[players-tsmc]]) and Intel's 18A/14A ([[players-intel]]); even by 2030 most leading-edge capacity is expected to remain in Taiwan. Quantitative scenarios for conflict or blockade rest on strong assumptions and differ by an order of magnitude, so they are best treated as illustrations of scale, not forecasts.

### Policy instruments in Taiwan
Taiwan's government has designated key semiconductor technologies as national core technologies, requires approval for some overseas investments, and has discussed rules that keep the most advanced process at home. The extent to which these rules bind firms is partly a matter of negotiation, since TSMC also responds to customer and US government pressure to build abroad.`},
policy:{who:`TSMC (~70% of foundry revenue, >70% of advanced-node chips est.); UMC, Vanguard, PSMC; ASE (packaging leader).`,choke:`N3/N2 logic and CoWoS packaging for AI chips.`,china:`Cross-strait tension is the central risk; China also depends on Taiwan-made chips indirectly.`,controls:`US/Taiwan coordination on export controls; Taiwan placed Huawei/SMIC on its entity list (June 2025).`}});

N({id:'ind-talent',parent:'industry',ord:8,title:'Talent and workforce',short:'The industry faces large shortages of engineers and technicians: SIA est. 67k US shortfall by 2030; SEMI est. ~1M more skilled workers globally.',tags:'talent workforce engineers technicians shortage sia semi training visas h-1b community college',
levels:{
simple:`Building fabs is only half the problem; they also need thousands of trained technicians and engineers to run them. The US, Europe and Japan are all building fabs at the same time, and all report shortages of people with the right skills, from cleanroom technicians to process engineers and chip designers.

Training pipelines (community colleges, apprenticeships, university programs) take years to scale, so workforce is one of the slowest-moving constraints on new fabs.

A new fab typically needs thousands of people before it can produce a single sellable wafer.`,
grad:`### Magnitudes (estimates)
- **SIA/Oxford Economics (2023)**: US semiconductor workforce ~345k in 2023; ~115k new jobs expected by 2030; ~67k (58%) at risk of going unfilled (technicians ~39%, computer scientists ~20%, engineers ~41% of shortfall).
- **SEMI/Deloitte**: ~1 million additional skilled workers needed globally by 2030.
- Fab staffing: a leading-edge fab employs ~2,000-4,000 workers (est.), with most being technicians.

### Constraints
1. **Engineering pipeline**: foreign-born students are a large share of US EE/CS graduate programs (majority in some estimates), so visa policy (e.g., the Sept 2025 H-1B fee proclamation) affects supply.
2. **Technician training**: community college and apprenticeship programs (Arizona, Texas, New York, Ohio) are scaling but with lead times of 1-3 years.
3. **Experience**: TSMC Arizona relied on Taiwanese engineers; cultural and work-practice differences produced friction and delays (reported).
4. **Competition from other sectors** (AI/software salaries) for design talent.
5. **Taiwan/Korea**: high working hours, retention challenges, and brain drain to China (poaching) and rival firms; trade-secret cases are rising.

### Policy responses
CHIPS workforce funding and requirements; Japan/EU training programs; university partnerships; TSMC and Samsung training academies; NSTC; talent exchanges. China graduates far more engineers per year than the US (definitions vary) and has restricted travel for some key engineers (reported) ([[ind-subsidies]]).

### Skill categories
Process engineers (etch, thin films, litho, CMP, integration), equipment engineers, yield and data engineers, technicians (operators, maintenance), facilities engineers, and on the design side RTL/verification/physical-design engineers and EDA/ML specialists. Packaging adds materials, thermal and mechanical specialists, a skill set in short supply as CoWoS and HBM scale ([[cowos]]).

### Education supply
US universities have limited process-focused research groups; industry-university centers (NSF, SRC, imec for Europe) and community college programs fill technician needs. Taiwan and Korea produce many EE and materials graduates and have strong industry-academia ties; Japan's pipeline is shrinking with demographics.`,
deep:`### Staffing model
Required headcount scales with tool count and shifts: $H \\approx N_{\\mathrm{tools}}\\,h_{t}\\,\\times$ shifts, with $h_t\\approx$ 1-3 FTE per tool across operations, maintenance and engineering (est.). A 50k wafer-start-per-month fab with ~1,200 tools needs ~3,000-4,000 staff. Because tool installation and qualification require experienced staff concurrently at many sites, the global stock of experienced process engineers limits yield learning speed at new sites ([[yield-learning]]).

### Knowledge transfer
Process know-how is partly tacit (recipes, tool matching, excursion response), which is why TSMC rotated thousands of Taiwanese staff to Arizona and Kumamoto, and why overseas fabs may lag in yield and cycle time initially. Documentation and digital twins help; evidence suggests it takes 2-3 years to reach parity.

### Frontier
- Automation (AMHS, automated defect classification) reduces technician headcount per wafer.
- AI-assisted design reduces some design labor.
- Open: whether immigration and training pipelines meet the 2027-30 demand wave from announced fabs.

### Tacit knowledge and mobility
Because fab know-how is tacit and held by teams, individual mobility transfers capability. Poaching of engineers between Taiwan, Korea and China has led to prosecutions and export-control-like rules on talent (for example, Taiwan's national core key technologies protections; the 2025 case concerning 2 nm information). Immigration policy then matters twice: for supply into the US and for the risk of technology leakage. Quantitatively, if a new fab needs $H$ experienced engineers and the experienced pool grows at rate $g_h$ per year, the number of fabs that can be staffed simultaneously is bounded by the pool, so announced fab openings cluster in time but ramp at the staffing pace, a bottleneck distinct from capital.

### Training metrics
Useful indicators are enrollment in microelectronics programs, completion and placement rates of technician programs, time-to-productivity for new hires (6-12 months for technicians, 1-2 years for process engineers, est.), and attrition. These numbers are rarely published by fabs, so workforce analysis relies on surveys and industry association reports.`}});

N({id:'ind-env',parent:'industry',ord:9,title:'Environmental footprint',short:'Water, electricity, process gases with high global warming potential, and PFAS: the sector\'s environmental costs and mitigation levers.',tags:'environment sustainability water energy ghg pfas pfc nf3 emissions scope 2 net zero',
levels:{
simple:`Chip factories use enormous amounts of ultra-pure water and electricity, and some process gases are extremely potent greenhouse gases. Certain chemicals used in resists and fluids belong to the "forever chemical" PFAS family, which regulators in Europe and the US are examining.

Chipmakers are recycling water, abating gases and buying renewable power, but the AI boom keeps raising total consumption.

Regulators and customers increasingly ask chipmakers to report and reduce these impacts, and some of the biggest buyers, such as Apple, set targets for their suppliers.`,
grad:`### Four main areas
1. **Water and energy**: [[env-water-energy]].
2. **Greenhouse gases**: process gases (CF$_4$, C$_2$F$_6$, NF$_3$, SF$_6$, N$_2$O) and electricity: [[env-ghg]].
3. **PFAS and chemicals**: [[env-pfas]].
4. **Waste and supply chain**: spent acids/solvents, slurry waste, scope 3 (materials, equipment, packaging).

### Why it matters now
- Leading-edge nodes use more energy per wafer (more EUV and deposition steps; EUV tools draw ~1 MW each).
- Capacity growth: TSMC electricity use is estimated to rise to well over 10% of Taiwan's supply by 2030 (est.).
- Regulation: EU PFAS restriction proposal, CSRD disclosure, US state water rules, Taiwan/Korea carbon fees.

### Corporate targets (company statements)
TSMC: net zero by 2050, RE100; Intel: net zero by 2040; Samsung: net zero by 2050 (2030 for its device division); Micron and others have interim targets. Progress depends on renewable availability in Taiwan and Korea.

### Where numbers come from
Company sustainability reports (TSMC, Intel, Samsung, Micron, SK hynix, GlobalFoundries) give consumption of electricity, water, gases and waste, with different boundaries. TSMC's reports show electricity use rising year after year in absolute terms even as energy per unit of wafer area falls. Industry groups (SEMI, SIA, WSC) publish aggregated PFC emission data and best-practice guides. Independent analyses (imec's Netzero program, Boston Consulting Group and academic studies) estimate footprints per wafer and per device.

### Priorities
Electricity decarbonization offers the largest absolute reduction for most fabs; fluorinated-gas abatement is cost-effective at scale; water reclaim is crucial in arid siting; and PFAS substitution is the long-term, hardest problem ([[env-pfas]]).`,
deep:`### Emissions accounting
Total footprint $E = E_1 + E_2 + E_3$, with scope 1 (process gases, combustion), scope 2 (purchased electricity) and scope 3 (supply chain and product use). For foundries on grids with high carbon intensity, scope 2 dominates (often above 60% of scope 1+2, est.); for memory and older fabs, F-gases can be a larger share. Per-wafer emissions rise with node: more steps, EUV exposure power and ALD/etch gases. Imec's modeling has indicated a significant rise in per-wafer emissions from N28 to N2-class (est. 2-3x) ([[fab-capex]]).

### Mitigation levers
Abatement (point-of-use plasma/thermal), gas substitution (lower-GWP chemistries), remote plasma clean, water reclaim, heat recovery, renewable PPAs, efficiency of EUV sources, and design-level energy reductions ([[plasma]], [[etch]]).

### Frontier
- Lower-GWP alternatives to fluorinated gases are not yet at parity for high-aspect-ratio etch ([[hare]]).
- Chip-level carbon accounting and customer demands (Apple, hyperscalers) drive supplier targets.

### Scaling with technology
Energy and emissions per wafer rise with node because of more lithography passes (especially EUV), more deposition and etch steps, and more cleaning. Using process-flow models, imec has indicated that the embodied emissions per wafer rose several-fold from 28 nm to leading-edge logic; offsetting this, chips do more per area, so emissions per unit of compute decrease. Net effect: absolute industry emissions rise with demand unless electricity decarbonizes. Because use-phase emissions of AI chips in data centers can exceed their manufacturing emissions over multi-year service lives, life-cycle analyses weigh these differently, and conclusions depend on grid assumptions ([[dc]], [[power]]).

### Regulation as a design constraint
Disclosure rules (EU CSRD, California climate laws, Japan and Korea schemes) and carbon prices (Korea's ETS, Taiwan's carbon fee starting 2026) make emissions a cost, not only a reputational factor. Customers such as Apple and Microsoft require suppliers to adopt renewable power. As a result, fab siting increasingly depends on access to low-carbon electricity, not only on subsidies and talent.`}});

N({id:'env-water-energy',parent:'ind-env',ord:0,title:'Water and electricity use',short:'Ultra-pure water at ~5-15 m3 per wafer (est.) and tens of TWh per year: fabs are among the largest industrial users in Taiwan and Arizona.',tags:'water ultrapure water upw electricity energy euv power consumption tsmc reclaim drought taiwan arizona',
levels:{
simple:`Making a wafer requires many rinses with water cleaner than anything you could drink. Each wafer needs on the order of ten cubic meters of such water to produce and process, though most big fabs recycle most of it.

Fabs also use huge amounts of electricity: for cleanrooms, vacuum pumps, plasma tools and, above all, EUV lithography machines that each draw about a megawatt. In Taiwan, TSMC alone uses several percent of the island's power.

Dry places such as Arizona and drought-prone Taiwan make these questions especially sensitive.`,
grad:`### Water
- Ultra-pure water (UPW) for rinses (clean, CMP, etch) and for cooling and scrubbers. Estimated 5-15 m$^3$ of water drawn per 300 mm wafer at leading edge (est.; leading node uses more rinse steps), of which ~60-70% becomes wastewater before reclaim.
- Large fabs use order 100k+ m$^3$/day (TSMC reports on the order of 100-200k m$^3$/day across Taiwan sites, est.); reclaim rates company-reported ~85-90% in Taiwan (TSMC) and Intel's net-water-positive goals by 2030.
- Risks: drought (Taiwan 2021), Arizona water constraints (TSMC and Intel reclaim plans), Hsinchu competition with farming.

### Electricity
- TSMC consumed about 24-27 TWh in 2023-24 (company report), ~8-9% of Taiwan's electricity (est.), projected to increase as N3/N2 and CoWoS ramp.
- A leading-edge EUV scanner draws ~1-1.5 MW; a full fab draws 100-300 MW (est.). Cleanroom HVAC and vacuum/abatement are a large share (~40-60% facility vs tool).
- Energy per wafer: est. 1-3 MWh at leading edge, rising with EUV layers ([[euvsource]]).

### Mitigation
Water reclaim and reuse, recycled water for cooling towers, heat recovery, high-efficiency chillers, variable-speed pumps, renewable PPAs (offshore wind in Taiwan), and EUV source efficiency improvements.

### Constraints that shape siting
Reliable power and water at scale drive site selection (Arizona, Ohio, Hokkaido, Dresden) and can limit expansion in Taiwan ([[ind-taiwan]]).

### Comparing sites
- **Taiwan**: dense fab clusters on a small island with limited reservoirs; drought years require trucked water and reduced agricultural allocations; power mix still mostly fossil with growing offshore wind and nuclear debate.
- **Arizona**: desert climate, but TSMC and Intel invest in reclaim plants and treat-and-reuse systems; groundwater regulation and long-term Colorado River supply are concerns.
- **Japan (Kumamoto)**: abundant groundwater, with local aquifer-protection programs that include paying farmers to flood fields.
- **Germany (Dresden)**: a river-supplied city with large fabs; power prices matter.

### Metrics to ask for
Gross water withdrawal, reclaimed water share, net consumption, discharge quality, electricity (and share renewable), PUE-like facility efficiency, and per-wafer-area intensity, with boundary definitions.`,
deep:`### EUV energy
An EUV source producing 250-500 W at intermediate focus requires CO$_2$ drive lasers of ~20-40 kW optical, with wall-plug efficiency of ~10-20%, so ~0.2-0.4 MW for the laser plus cooling, vacuum and stage drives. Because only ~1-2% of source power reaches the wafer at 13.5 nm after reflections, source power must scale with throughput:

$$P_{\\mathrm{wafer}} = \\eta_{\\mathrm{optics}}\\,P_{\\mathrm{IF}}\\qquad \\eta_{\\mathrm{optics}}\\sim 0.02$$
so a 500 W source delivers ~10 W to the wafer. Energy per EUV layer exposed is a few kWh per wafer-layer in total tool consumption (est.) ([[euv]], [[euvoptics]]).

### Water balance
$W_{\\mathrm{in}} = W_{\\mathrm{process}} + W_{\\mathrm{cooling}} + W_{\\mathrm{evap}}$, with reclaim ratio $r = W_{\\mathrm{reused}}/W_{\\mathrm{used}}$. Net draw $= W_{\\mathrm{used}}(1-r)$; at 85-90% reclaim, net draw is 10-15% of gross use, but cooling tower evaporation remains a loss.

### Frontier
- Direct liquid cooling and heat reuse; on-site renewable generation and storage; grid stability as AI datacenters and fabs compete for power.
- Open: transparency, as per-wafer water and energy figures vary widely by source and boundary definition.

### Facility energy decomposition
Cleanroom HVAC (makeup air, recirculation fans, chilled water), process vacuum (dry pumps), abatement, and UPW plants account for roughly half of a fab's electricity; process tools the other half. EUV tools are heavy individual users, and their share rises with EUV layer counts. Fan energy for recirculation scales as the product of airflow and pressure drop; designs with lower air-change rates, localized mini-environments (FOUPs, SMIF) and higher cleanroom temperatures reduce this load. Waste heat is a resource: district heat or process-heat recovery offers 10-20% efficiency gains where nearby demand exists (Dresden and Nordic examples).

### Constraint dynamics
Power supply for new fabs requires dedicated substations and transmission with lead times of 3-6 years in many jurisdictions; this has become a gating item alongside cleanroom construction, and in AI-driven data-center buildouts compete for the same grid capacity ([[dc]]).`}});

N({id:'env-ghg',parent:'ind-env',ord:1,title:'Process gases and greenhouse-gas emissions',short:'Fluorinated gases (CF4, NF3, SF6) have GWPs of thousands; abatement and remote clean reduce Scope 1, while grid power drives Scope 2.',tags:'greenhouse gas pfc nf3 sf6 cf4 gwp abatement scope 1 scope 2 emissions wsc fluorinated',
levels:{
simple:`Chip fabs use gases such as nitrogen trifluoride and sulfur hexafluoride to clean chambers and etch patterns. If released, a kilogram of these gases warms the climate thousands of times more than a kilogram of CO2.

Fabs destroy most of them in burners and plasma scrubbers, but not all. The much bigger source of emissions for most chipmakers is the electricity they buy.

Cutting these emissions mostly requires burning the leftover gases in scrubbers and switching to cleaner chemistries.

Gas use is measured carefully because regulators track it.`,
grad:`### Key gases (GWP$_{100}$, IPCC AR5-type values)
| Gas | Use | GWP$_{100}$ |
|---|---|---|
| CF$_4$ | Etch, chamber clean | ~6,600 |
| C$_2$F$_6$ | Chamber clean, etch | ~11,000 |
| CHF$_3$ | Dielectric etch | ~12,000 |
| NF$_3$ | Remote-plasma chamber clean (CVD, ALD) | ~16,000 |
| SF$_6$ | Etch (e.g., TSV/deep etch), clean | ~23,500 |
| N$_2$O | Oxide deposition, ALD | ~265 |

### Emission pathways
Only part of the gas is consumed in the plasma; the rest exits to abatement. Abatement destruction removal efficiency (DRE) is ~90-99% depending on gas and system; CF$_4$ is hard to destroy (high bond strength), NF$_3$ easier with remote-plasma cleaning (utilization >95%). Emissions per wafer have fallen via cleaner chemistries, remote plasma clean, and abatement ([[plasma]], [[etch]], [[cvd]]).

### Scope 1 vs scope 2
- Foundry on a grid with fossil share: electricity dominates (est. 60-75% of scope 1+2).
- Memory (3D NAND with deep high-aspect-ratio etch) has larger F-gas share ([[hare]], [[nand]]).
- Industry goal: World Semiconductor Council commitments on PFC emissions per wafer; companies report absolute reductions via abatement.

### Trends
Absolute emissions rise with AI-driven capacity even as intensity per wafer falls. Corporate net-zero goals rely on renewables procurement, abatement, and lower-GWP substitutes.

### Abatement technologies
Point-of-use abatement units use thermal oxidation (burn-wet), plasma, or catalytic methods; central scrubbers handle acid gases. Effectiveness varies: perfluorocompounds with strong C-F bonds (CF$_4$) need high temperatures or plasma, while NF$_3$ is easier to destroy. Upgrades include higher-efficiency units, monitoring (FTIR), and switching cleaning to remote plasma with NF$_3$ and high utilization. Leaks and abatement downtime reduce real-world DRE below nameplate.

### Reporting
Companies report scope 1 and 2 with market-based or location-based accounting; scope 3 emissions are much larger and less precisely known. The difference between location- and market-based scope 2 can be large when renewable certificates are purchased, so comparisons need care.`,
deep:`### Emission calculation (IPCC Tier 2c style)
For gas $i$ with consumption $U_i$, utilization (fraction consumed in the process) $a_i$, abatement fraction $f_i$ of the flow routed to abatement with destruction efficiency $d_i$:
$$E_i = U_i\\,(1-a_i)\\,(1 - f_i d_i)$$ Emitted mass of gas $i$ before by-product terms.
Total CO$_2$e is $\\sum_i E_i\\,\\mathrm{GWP}_i$. By-product formation (for example CF$_4$ from C$_2$F$_6$) and uncertain $a_i$ values make measurement-based verification (FTIR at the stack) important.

### Chemistry notes
NF$_3$ remote clean dissociates to F radicals that react with SiO$_2$/Si deposits to SiF$_4$ with >95% utilization, replacing in-situ C$_2$F$_6$ clean with a much lower per-wafer emission. Alternatives such as F$_2$, ClF$_3$ or COF$_2$ and fluorine generated on-site are being explored ([[clean]]).

### Frontier
- Scope 2 decarbonization depends on grid supply (Taiwan's renewable share is low; offshore wind and nuclear policy affects feasibility).
- Scope 3 data collection for materials, tools and packaging; regulators moving to mandatory disclosure.
- Open: low-GWP etch chemistries matching HAR etch performance for 400+ layer NAND and sub-3 nm patterning.

### Intensity versus absolute emissions
Define intensity $\\epsilon = E/A_{\\mathrm{wafer\\ out}}$ (emissions per unit processed wafer area). If $\\epsilon$ falls at rate $-a$ per year through abatement and efficiency while output $A$ grows at $+g$, absolute emissions change at $g-a$. For AI-era growth (g of 10-20% per year in advanced-node wafer area, est.), $a$ must exceed $g$ to reduce absolute emissions. Companies have reported intensity improvements while absolute totals rose, which is why net-zero plans depend on grid decarbonization and renewable procurement in Taiwan, Korea and Japan.

### Alternative gases
Candidate low-GWP replacements for fluorinated etch and clean gases include fluorocarbons with short atmospheric lifetimes (for example C$_4$F$_6$, COF$_2$, F$_2$) and process changes; for high-aspect-ratio etch, performance trade-offs (selectivity, profile, throughput) have limited adoption. Qualification at advanced nodes is slow because each change touches yield ([[etch]], [[hare]]).`}});

N({id:'env-pfas',parent:'ind-env',ord:2,title:'PFAS in semiconductor manufacturing',short:'Fluorinated chemicals in resists, fluids, tubing and gases are hard to replace; EU restriction proposals test a derogation.',tags:'pfas forever chemicals photoresist pag fluoropolymer echa restriction 3m galden semiconductor derogation',
levels:{
simple:`PFAS are man-made chemicals with carbon-fluorine bonds that do not break down easily. Chipmaking uses many of them because they resist heat, acids and plasma: in photoresists, in tubing that carries aggressive chemicals, in cooling fluids and in some etch gases.

Regulators in Europe and the US are considering broad limits. The industry says replacements do not yet exist for many uses, so the debate is about timelines and exemptions.

Replacing them means re-testing the chip process, which can take years.`,
grad:`### Where PFAS appear in fabs
1. **Photolithography chemicals**: photoacid generators (perfluoroalkylsulfonates), top-coats and bottom anti-reflective coatings, some surfactants ([[resist]]).
2. **Fluoropolymers**: PFA/PTFE tubing, valves, filters, wafer carriers and liners for ultrapure chemical handling ([[clean]]).
3. **Heat-transfer fluids**: perfluoropolyethers (e.g., Galden-type) used in chillers and test equipment ([[ftest]]).
4. **Process gases**: fluorinated etch and clean gases (CF$_4$, C$_4$F$_8$, etc.) fall within broad PFAS definitions (OECD) though they are regulated primarily as greenhouse gases ([[env-ghg]]).
5. **Lubricants and sealants** in vacuum systems.

### Regulatory context
- **EU**: universal PFAS restriction proposal submitted in Feb 2023 by five member states (~10,000 substances); ECHA committees assessed it through 2025-26, with an updated proposal considering time-limited derogations for semiconductors. Final decision timeline extends beyond 2026.
- **US**: EPA PFAS drinking-water limits, reporting under TSCA, and state-level restrictions; 3M exited PFAS manufacturing by end of 2025.
- Taiwan, Korea and Japan have their own PFOS/PFOA rules.

### Industry position
SIA, SEMI, ESIA and the PFAS Consortium argue that substitutes meeting purity, thermal and plasma resistance requirements are not available, and a ban without time for requalification would disrupt supply; NGOs and regulators point to persistence, bioaccumulation and contamination near some sites (e.g., a Belgian fluoropolymer plant) and ask for phase-out plans.

### Mitigation options
Capture and destruction of PFAS-containing waste streams (high-temperature incineration, supercritical water oxidation, granular activated carbon with regeneration), substituting where possible (non-PFAS surfactants, PAGs and heat-transfer fluids), and designing fluid systems for minimal leakage. Industry has funded research consortia, and tool and materials suppliers are developing alternatives, with timelines of several years for critical applications.

### What regulators weigh
Whether semiconductors warrant a time-limited derogation because of strategic importance and lack of alternatives; whether emissions from the sector are small relative to other PFAS sources (industry argues so; regulators note that persistence makes even small releases accumulate); and how broad the PFAS definition should be.`,
deep:`### Why fluorine chemistry is hard to replace
The C-F bond energy (~485 kJ/mol) gives chemical inertness and low surface energy, enabling materials that survive concentrated HF, H$_2$O$_2$/H$_2$SO$_4$ at 100+ degrees C, and plasma radicals while leaching ppt-level metals. For chemical delivery, ppt-level cleanliness requirements ($<10^{-12}$ g/g metals) rule out most hydrocarbon polymers that outgas or leach. For resists, PAGs with strongly acidic, non-nucleophilic anions (nonaflate, triflate-type) set the acid diffusion length and thus line-edge roughness; alternatives (non-fluorinated sulfonates, polymer-bound PAGs) are researched but are less mature ([[stochastics]]).

### Qualification time
Replacing a material typically requires re-qualification through multiple process modules and reliability tests; at advanced nodes a resist change can take 2-4 years and tens of millions of dollars per fab, so rapid phase-out would be disruptive (est.).

### Frontier
- Metal-oxide resists (non-PFAS, EUV) and non-fluorinated PAG platforms; fluoropolymer recycling and closed-loop capture; wastewater treatment via granular activated carbon and high-temperature destruction.
- Open: analytical standards for total PFAS and quantification in fab wastewater; harmonization between EU restriction and US rules.

### Quantifying releases
Fab PFAS releases occur through wastewater, air emissions of fluorinated gases, and solid waste (spent filters, tubing). Direct emissions of PFAS from fabs are small compared with fluoropolymer manufacturing sites, but use-phase accounting under a broad definition includes the gases. A central difficulty is measurement: total organofluorine analysis and targeted LC-MS/MS each capture different subsets, and process wastewater matrices complicate analysis. Because regulations may rely on mass thresholds and definitions, the same operations can be classified differently across jurisdictions, adding compliance uncertainty ([[clean]], [[resist]]).

### Timeline realism
Even if a substitute resist or fluid exists in the lab, process requalification, supply-chain scale-up and customer acceptance take years. Regulators who set phase-out dates earlier than substitutes are qualified risk either a supply shortage or a derogation. This is why proposals tend to combine broad restrictions with time-limited exemptions for critical industries such as semiconductors, and why industry data on use volumes and alternatives are central to the debate.`}});
