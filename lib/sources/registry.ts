export type SourceAdapter = "sec-submissions" | "bls-series" | "rss";

export interface SourceDefinition {
  id: string;
  name: string;
  organization: string;
  baseUrl: string;
  adapter: SourceAdapter;
  trustScore: number;
  minimumIntervalMs: number;
  timeoutMs: number;
  maxRetries: number;
  requiresContactIdentity?: boolean;
}

export const sourceRegistry = {
  sec: {
    id: "sec-edgar-submissions", name: "EDGAR company submissions", organization: "U.S. Securities and Exchange Commission",
    baseUrl: "https://data.sec.gov/submissions/", adapter: "sec-submissions", trustScore: 100,
    minimumIntervalMs: 125, timeoutMs: 12_000, maxRetries: 3, requiresContactIdentity: true,
  },
  bls: {
    id: "bls-public-data-v2", name: "Public Data API v2", organization: "U.S. Bureau of Labor Statistics",
    baseUrl: "https://api.bls.gov/publicAPI/v2/timeseries/data/", adapter: "bls-series", trustScore: 100,
    minimumIntervalMs: 1_000, timeoutMs: 15_000, maxRetries: 3,
  },
  fedMonetary: {
    id: "fed-monetary-rss", name: "Monetary Policy Press Releases", organization: "Board of Governors of the Federal Reserve System",
    baseUrl: "https://www.federalreserve.gov/feeds/press_monetary.xml", adapter: "rss", trustScore: 100,
    minimumIntervalMs: 60_000, timeoutMs: 12_000, maxRetries: 3,
  },
  fedAll: {
    id: "fed-press-rss", name: "All Federal Reserve Press Releases", organization: "Board of Governors of the Federal Reserve System",
    baseUrl: "https://www.federalreserve.gov/feeds/press_all.xml", adapter: "rss", trustScore: 100,
    minimumIntervalMs: 60_000, timeoutMs: 12_000, maxRetries: 3,
  },
} as const satisfies Record<string, SourceDefinition>;

export const approvedSourceDomains = ["sec.gov", "bls.gov", "federalreserve.gov", "treasury.gov", "bea.gov", "census.gov", "fema.gov", "miamidade.gov"];
