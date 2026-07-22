import type { DemoArticle } from "../editorial/demo-content.ts";

const escapeXml = (value: string) => value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");

export function renderRssFeed(input: { baseUrl: string; title: string; description: string; articles: DemoArticle[] }) {
  const base = new URL(input.baseUrl);
  const items = input.articles.map((article) => `<item><guid isPermaLink="true">${escapeXml(new URL(`/article/${article.slug}`, base).toString())}</guid><title>${escapeXml(article.title)}</title><link>${escapeXml(new URL(`/article/${article.slug}`, base).toString())}</link><description>${escapeXml(article.dek)}</description><category>${escapeXml(article.section)}</category></item>`).join("");
  return `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>${escapeXml(input.title)}</title><link>${escapeXml(base.toString())}</link><description>${escapeXml(input.description)}</description><language>en-us</language><lastBuildDate>${new Date("2026-07-22T13:14:00Z").toUTCString()}</lastBuildDate>${items}</channel></rss>`;
}
