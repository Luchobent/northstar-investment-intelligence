import Link from "next/link";
import "./pricing.css";

const plans = [
  { name: "Briefing", price: "$0", note: "Audience acquisition", features: ["Weekday executive brief", "Public research archive", "Evidence links and disclosures"] },
  { name: "Professional", price: "$29", note: "Launch hypothesis / month", featured: true, features: ["Everything in Briefing", "Personal watchlist and alerts", "Scenario dashboard", "Bilingual edition and exports"] },
  { name: "Enterprise", price: "Custom", note: "Teams and data products", features: ["API and licensed feeds", "Editorial workflow and audit trail", "Custom coverage", "SLA and private deployment"] },
];

export default function PricingPage() {
  return <main className="pricingPage"><nav><Link href="/">NORTHSTAR</Link><span>Commercial model</span></nav><header><p>LAUNCH PRICING HYPOTHESIS</p><h1>Intelligence that scales<br/>from reader to institution.</h1><span>These tiers are a validated product proposal, not an active checkout. Pricing will be tested with US investors before launch.</span></header><section className="plans">{plans.map((plan) => <article className={plan.featured ? "featured" : ""} key={plan.name}><small>{plan.note}</small><h2>{plan.name}</h2><strong>{plan.price}</strong><ul>{plan.features.map((feature) => <li key={feature}>{feature}</li>)}</ul><button disabled title="Enrollment is intentionally disabled in this portfolio demonstration">{plan.name === "Enterprise" ? "Pilot opens at launch" : "Waitlist opens at launch"}</button></article>)}</section><section className="economics"><div><b>90%+</b><span>target gross margin at scale</span></div><div><b>3 layers</b><span>web, subscription, licensed data</span></div><div><b>Human gate</b><span>before market-sensitive publication</span></div></section><footer><Link href="/methodology">See methodology</Link><Link href="/editor">Editorial demo</Link></footer></main>;
}
