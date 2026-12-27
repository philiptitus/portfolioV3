const BACKEND_URL = process.env.BACKEND_URL!;

export async function serverFetch(endpoint: string) {
  try {
    const res = await fetch(`${BACKEND_URL}${endpoint}`, {
      cache: 'no-store'
    })
    if (!res.ok) return null
    return res.json()
  } catch {
    return null
  }
}
