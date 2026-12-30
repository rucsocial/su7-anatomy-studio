/**
 * Resolve a public asset path against Vite's base.
 *
 * Dev/Vercel builds use "/" while the GitHub Pages build uses
 * "/su7-anatomy-studio/". Runtime fetch/model URLs must follow that base too —
 * only static HTML asset imports are rewritten automatically by Vite.
 */
export function assetUrl(path: string): string {
  const env = (import.meta as ImportMeta & {env?: {BASE_URL?: string}}).env
  const base = env?.BASE_URL || '/'
  return `${base.replace(/\/+$/, '')}/${path.replace(/^\/+/, '')}`
}
