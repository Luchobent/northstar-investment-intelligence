import { canonicalizeUrl, normalizeText } from "../editorial/ingestion.ts";

export interface RssItem { id: string; title: string; url: string; summary: string; publishedAt: string | null; }
const decodeXml = (value: string) => value.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'");
const tag = (xml: string, name: string) => decodeXml(xml.match(new RegExp(`<${name}(?:\\s[^>]*)?>([\\s\\S]*?)<\\/${name}>`, "i"))?.[1] ?? "");

export function parseRss(xml: string): RssItem[] {
  return [...xml.matchAll(/<item(?:\s[^>]*)?>([\s\S]*?)<\/item>/gi)].flatMap((match) => {
    const item = match[1]; const title = normalizeText(tag(item, "title")); const rawUrl = normalizeText(tag(item, "link"));
    if (!title || !rawUrl) return [];
    const url = canonicalizeUrl(rawUrl); const guid = normalizeText(tag(item, "guid")) || url; const pubDate = normalizeText(tag(item, "pubDate"));
    return [{ id: guid, title, url, summary: normalizeText(tag(item, "description").replace(/<[^>]+>/g, " ")), publishedAt: pubDate && !Number.isNaN(Date.parse(pubDate)) ? new Date(pubDate).toISOString() : null }];
  });
}
