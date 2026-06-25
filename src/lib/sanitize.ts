const allowedTags = new Set([
  'p',
  'br',
  'strong',
  'b',
  'em',
  'i',
  'u',
  'ul',
  'ol',
  'li',
  'a',
  'h2',
  'h3',
  'h4',
  'blockquote',
])

const allowedAttributes = new Set(['href', 'target', 'rel'])

function sanitizeAttribute(tag: string, name: string, value: string): string {
  const attr = name.toLowerCase()
  if (tag !== 'a' || !allowedAttributes.has(attr)) return ''

  if (attr === 'href') {
    const trimmed = value.trim()
    if (!/^(https?:\/\/|mailto:|tel:|\/)/i.test(trimmed)) return ''
    return ` href="${escapeHtml(trimmed)}"`
  }

  if (attr === 'target') return ' target="_blank"'
  if (attr === 'rel') return ' rel="noopener noreferrer"'

  return ''
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

export function sanitizeHtml(html: string): string {
  if (!html) return ''

  return html
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<(script|style|iframe|object|embed|link|meta)[\s\S]*?>[\s\S]*?<\/\1>/gi, '')
    .replace(/<[^>]+>/g, (tag) => {
      const match = /^<\/?\s*([a-z0-9-]+)([^>]*)\/?\s*>$/i.exec(tag)
      if (!match) return ''

      const isClosing = tag.startsWith('</')
      const tagName = match[1].toLowerCase()
      if (!allowedTags.has(tagName)) return ''

      if (isClosing) return `</${tagName}>`
      if (tagName === 'br') return '<br>'

      const attrs = match[2] ?? ''
      const safeAttrs = Array.from(attrs.matchAll(/\s+([a-z0-9-:]+)\s*=\s*["']([^"']*)["']/gi))
        .map(([, name, value]) => sanitizeAttribute(tagName, name, value))
        .join('')

      const rel = tagName === 'a' && safeAttrs.includes(' target="_blank"') && !safeAttrs.includes(' rel=')
        ? ' rel="noopener noreferrer"'
        : ''

      return `<${tagName}${safeAttrs}${rel}>`
    })
}
