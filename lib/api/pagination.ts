export function parseBoundedLimit(value: string | null, fallback = 20, maximum = 50) {
  if (value == null) return fallback;
  const parsed = Number(value);
  if (!Number.isInteger(parsed) || parsed < 1) return null;
  return Math.min(parsed, maximum);
}
export function parseOffsetCursor(value: string | null) {
  if (value == null) return 0;
  if (!/^\d{1,9}$/.test(value)) return null;
  return Number(value);
}
export function paginate<T>(items: T[], offset: number, limit: number) {
  const data = items.slice(offset, offset + limit);
  const nextCursor = offset + data.length < items.length ? String(offset + data.length) : null;
  return { data, nextCursor };
}
