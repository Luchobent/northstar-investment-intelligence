import { fetchWithPolicy } from "./fetch-policy.ts";
import { sourceRegistry } from "./registry.ts";

export interface SecFiling { cik: string; company: string; accessionNumber: string; filingDate: string; reportDate: string; form: string; primaryDocument: string; url: string; }

export function normalizeCik(cik: string | number) {
  const digits = String(cik).replace(/^0+/, "");
  if (!/^\d{1,10}$/.test(digits)) throw new TypeError("CIK must contain 1 to 10 digits");
  return digits.padStart(10, "0");
}

export async function fetchSecSubmissions(cik: string | number, options: { contactIdentity: string; forms?: string[]; fetcher?: typeof fetch }) {
  if (!options.contactIdentity.includes("@")) throw new Error("SEC requests require a descriptive contact identity with an email address");
  const normalized = normalizeCik(cik); const source = sourceRegistry.sec;
  const response = await fetchWithPolicy(`${source.baseUrl}CIK${normalized}.json`, { method: "GET" }, { ...source, headers: { "User-Agent": `Northstar Investment Intelligence ${options.contactIdentity}` } }, options.fetcher);
  const payload = await response.json() as { cik: string; name: string; filings: { recent: Record<string, string[]> } };
  const recent = payload.filings.recent; const forms = options.forms?.map((form) => form.toUpperCase());
  return (recent.accessionNumber ?? []).flatMap((accessionNumber, index) => {
    const form = recent.form[index]; if (forms && !forms.includes(form)) return [];
    const primaryDocument = recent.primaryDocument[index]; const accessionPath = accessionNumber.replace(/-/g, "");
    return [{ cik: normalized, company: payload.name, accessionNumber, filingDate: recent.filingDate[index], reportDate: recent.reportDate[index], form, primaryDocument, url: `https://www.sec.gov/Archives/edgar/data/${Number(normalized)}/${accessionPath}/${primaryDocument}` } satisfies SecFiling];
  });
}
