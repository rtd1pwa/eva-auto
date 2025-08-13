const base = process.env.NEXT_PUBLIC_API_BASE_URL!;
export async function api<T>(path: string, init?: RequestInit): Promise<T> {
  const r = await fetch(`${base}${path}`, { ...init, headers: { 'Content-Type': 'application/json', ...(init?.headers||{}) } });
  if (!r.ok) throw new Error(await r.text());
  return r.json();
}
