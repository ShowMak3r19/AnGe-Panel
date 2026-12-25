function isPrivateOrLocalHostname(hostname: string): boolean {
  const host = hostname.trim().toLowerCase().replace(/\.$/, '').replace(/^\[|\]$/g, '')
  if (!host || host === 'localhost' || host.endsWith('.local') || host.endsWith('.localhost') || host.endsWith('.internal'))
    return true

  // IPv4 private / loopback / link-local / CGNAT
  const ipv4Match = host.match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/)
  if (ipv4Match) {
    const a = Number(ipv4Match[1])
    const b = Number(ipv4Match[2])
    if (a === 0 || a === 10 || a === 127)
      return true
    if (a === 169 && b === 254)
      return true
    if (a === 172 && b >= 16 && b <= 31)
      return true
    if (a === 192 && b === 168)
      return true
    if (a === 100 && b >= 64 && b <= 127)
      return true
    return false
  }

  // IPv6 loopback / link-local / unique local
  if (host === '::1' || host === '::' || host.startsWith('fc') || host.startsWith('fd') || host.startsWith('fe80:'))
    return true

  return false
}

export function shouldProxyRemoteIcon(src?: string): boolean {
  const trimmed = (src || '').trim()
  if (!trimmed)
    return false
  if (trimmed.startsWith('/') || trimmed.startsWith('data:') || trimmed.startsWith('blob:'))
    return false

  try {
    const parsed = new URL(trimmed)
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:')
      return false
    if (typeof window !== 'undefined' && parsed.origin === window.location.origin)
      return false
    if (isPrivateOrLocalHostname(parsed.hostname))
      return false
    return true
  }
  catch {
    return false
  }
}

export function toJsDelivrFallback(rawUrl: string): string | null {
  try {
    const parsed = new URL(rawUrl)
    if (parsed.hostname.toLowerCase() !== 'raw.githubusercontent.com')
      return null
    const parts = parsed.pathname.replace(/^\/+/, '').split('/')
    if (parts.length < 4)
      return null
    const [owner, repo] = parts
    let ref = parts[2]
    let filePath = parts.slice(3).join('/')
    if (ref === 'refs' && parts[3] === 'heads' && parts.length >= 6) {
      ref = parts[4]
      filePath = parts.slice(5).join('/')
    }
    if (!owner || !repo || !ref || !filePath)
      return null
    return `https://cdn.jsdelivr.net/gh/${owner}/${repo}@${ref}/${filePath}`
  }
  catch {
    return null
  }
}

export function resolveIconProxyUrl(src?: string): string {
  const trimmed = (src || '').trim()
  if (!trimmed)
    return ''
  if (!shouldProxyRemoteIcon(trimmed))
    return trimmed
  return `/api/panel/itemIcon/proxy?url=${encodeURIComponent(trimmed)}`
}

export function buildIconSrcCandidates(src?: string): string[] {
  const trimmed = (src || '').trim()
  if (!trimmed)
    return []

  if (!shouldProxyRemoteIcon(trimmed))
    return [trimmed]

  const proxyBase = resolveIconProxyUrl(trimmed)
  const list = [proxyBase, `${proxyBase}&retry=1`]
  const jsDelivr = toJsDelivrFallback(trimmed)
  if (jsDelivr)
    list.push(jsDelivr)
  list.push(trimmed)
  return list
}
