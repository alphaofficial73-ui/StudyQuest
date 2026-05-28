/**
 * Backend API base URL.
 *
 * Locally: leave NEXT_PUBLIC_API_URL unset → defaults to http://localhost:8000
 * Production: set NEXT_PUBLIC_API_URL in Vercel → e.g. https://your-space.hf.space
 *
 * Important: must be NEXT_PUBLIC_ prefix so Next.js inlines it into the client bundle.
 */
export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000'

export function apiUrl(path) {
  // Ensure leading slash
  const p = path.startsWith('/') ? path : `/${path}`
  return `${API_BASE_URL}${p}`
}
