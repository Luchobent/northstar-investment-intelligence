export interface DemoArticle {
  slug: string; section: string; title: string; dek: string; signal: string; confidence: number; readTime: string; updated: string; thesis: string;
  paragraphs: string[];
  evidence: { name: string; organization: string; url: string; type: "Primary" | "Official" | "Company filing"; retrieved: string }[];
  scenarios: { kind: string; probability: number; thesis: string; trigger: string }[];
  disclosures: string[];
}

export const demoArticles: DemoArticle[] = [
  {
    slug: "rates-higher-for-longer", section: "US MACRO", signal: "Neutral", confidence: 82, readTime: "8 min", updated: "July 22, 2026 · 09:14 ET",
    title: "Rates stay higher for longer. Here is what the market is pricing now.",
    dek: "The gap between policy guidance and investor expectations is narrowing. The next inflation and labor releases will determine whether long-duration assets can sustain their premium.",
    thesis: "Restrictive policy is no longer a surprise, but the market remains vulnerable to evidence that disinflation has stalled.",
    paragraphs: [
      "The important question is no longer whether policy is restrictive. It is how long real rates can remain elevated without visible deterioration in employment, credit or corporate margins.",
      "Northstar separates the policy rate, Treasury term premium and inflation expectations instead of treating rates as a single variable. Long-duration equities are most sensitive to real yields; banks respond to curve shape, deposit costs and credit quality.",
      "This demonstration uses illustrative market values. The production workflow retrieves each observation from an approved official or licensed feed, attaches its as-of time and retains the original record before analysis begins."
    ],
    evidence: [
      { name: "Federal Open Market Committee materials", organization: "Federal Reserve", url: "https://www.federalreserve.gov/monetarypolicy/fomccalendars.htm", type: "Official", retrieved: "Jul 22, 2026" },
      { name: "Consumer Price Index", organization: "U.S. Bureau of Labor Statistics", url: "https://www.bls.gov/cpi/", type: "Primary", retrieved: "Jul 22, 2026" },
      { name: "Daily Treasury Par Yield Curve Rates", organization: "U.S. Department of the Treasury", url: "https://home.treasury.gov/resource-center/data-chart-center/interest-rates/TextView?type=daily_treasury_yield_curve", type: "Official", retrieved: "Jul 22, 2026" }
    ],
    scenarios: [
      { kind: "Bull", probability: 25, thesis: "Disinflation resumes while employment remains stable.", trigger: "Two consecutive benign inflation releases." },
      { kind: "Base", probability: 55, thesis: "Policy stays restrictive and growth slows gradually.", trigger: "Stable claims and moderating nominal spending." },
      { kind: "Bear", probability: 20, thesis: "Inflation reaccelerates or labor conditions break sharply.", trigger: "Renewed inflation or a rapid rise in claims." }
    ],
    disclosures: ["Market values in this prototype may be illustrative or delayed.", "This publication is educational and is not individualized investment advice."]
  },
  {
    slug: "ai-infrastructure-second-cycle", section: "US EQUITIES", signal: "Constructive", confidence: 88, readTime: "6 min", updated: "July 22, 2026 · 08:42 ET",
    title: "AI infrastructure enters its second investment cycle",
    dek: "Capital spending is broadening from accelerators toward power, networking, cooling and data-center capacity. The opportunity is expanding, but so is execution risk.",
    thesis: "The durable AI trade will be measured by cash conversion and utilization, not announcements or model benchmarks alone.",
    paragraphs: [
      "The first infrastructure cycle rewarded scarce compute. The second is likely to reward companies that remove bottlenecks around that compute: electrical equipment, grid connections, networking, cooling and specialized construction.",
      "A credible analysis must distinguish reported orders from revenue, revenue from cash flow and demand from double ordering. Northstar connects each company claim to a filing, transcript or investor presentation and records the relevant period.",
      "The central risk is that capacity arrives faster than profitable workloads. Utilization, customer concentration, capital intensity and free-cash-flow conversion belong beside revenue growth in every investment dashboard."
    ],
    evidence: [
      { name: "EDGAR company filings", organization: "U.S. Securities and Exchange Commission", url: "https://www.sec.gov/edgar/search/", type: "Official", retrieved: "Jul 22, 2026" },
      { name: "Form 10-K disclosure framework", organization: "U.S. Securities and Exchange Commission", url: "https://www.sec.gov/files/form10-k.pdf", type: "Primary", retrieved: "Jul 22, 2026" }
    ],
    scenarios: [
      { kind: "Bull", probability: 30, thesis: "Utilization rises and infrastructure bottlenecks persist.", trigger: "Orders grow with improving cash conversion." },
      { kind: "Base", probability: 50, thesis: "Demand broadens while returns normalize.", trigger: "Capex guidance holds without utilization pressure." },
      { kind: "Bear", probability: 20, thesis: "Capacity growth outpaces monetizable workloads.", trigger: "Falling utilization or widespread capex cuts." }
    ],
    disclosures: ["Companies are mentioned for analytical demonstration, not as recommendations.", "No position-level portfolio advice is provided."]
  },
  {
    slug: "miami-inventory-divergence", section: "MIAMI REAL ESTATE", signal: "Selective", confidence: 76, readTime: "7 min", updated: "July 22, 2026 · 07:55 ET",
    title: "Miami inventory is rising—but not evenly",
    dek: "Condominium supply and single-family inventory tell different stories. Building age, insurance exposure and neighborhood supply matter more than the metro headline.",
    thesis: "Miami should be analyzed as a collection of micro-markets; aggregation conceals the risks most relevant to investors.",
    paragraphs: [
      "A metro-wide inventory number can mix assets with very different economics. Condominium assessments, reserves, insurance costs and building age materially change the carrying cost of two units with similar asking prices.",
      "For single-family homes, lot value, flood exposure and replacement cost can matter more than citywide months of supply. The production product normalizes listings at the property level before neighborhood comparisons.",
      "Northstar will not estimate returns from listing price and rent alone. Taxes, insurance, association fees, vacancy, maintenance and financing assumptions will be explicit and editable, with every derived metric calculated in code."
    ],
    evidence: [
      { name: "Housing data", organization: "U.S. Census Bureau", url: "https://www.census.gov/construction/nrc/", type: "Official", retrieved: "Jul 22, 2026" },
      { name: "Property assessment search", organization: "Miami-Dade County Property Appraiser", url: "https://www.miamidade.gov/pa/", type: "Primary", retrieved: "Jul 22, 2026" },
      { name: "Flood Map Service Center", organization: "FEMA", url: "https://msc.fema.gov/portal/home", type: "Official", retrieved: "Jul 22, 2026" }
    ],
    scenarios: [
      { kind: "Bull", probability: 20, thesis: "Financing eases while migration and income remain firm.", trigger: "Lower mortgage rates without distressed supply." },
      { kind: "Base", probability: 55, thesis: "Transaction volume recovers unevenly by neighborhood.", trigger: "Stable employment and gradual absorption." },
      { kind: "Bear", probability: 25, thesis: "Carrying costs force additional listings and discounts.", trigger: "Insurance, assessments or unemployment rise." }
    ],
    disclosures: ["Property-level diligence is required; metro averages are insufficient.", "This prototype does not provide appraisal, legal, tax or investment advice."]
  }
];

export const getDemoArticle = (slug: string) => demoArticles.find((article) => article.slug === slug);
