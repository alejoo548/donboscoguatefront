interface UnknownSectionProps {
  componentName: string
  data?: any
}

/**
 * Fallback component shown when a Strapi dynamic zone block
 * is not yet supported by the frontend.
 *
 * This is important for professional projects so editors don't get silent failures.
 */
export default function UnknownSection({ componentName, data }: UnknownSectionProps) {
  if (import.meta.env.PROD) {
    // In production we hide unknown blocks silently to avoid breaking the page
    return null
  }

  return (
    <div className="my-8 mx-auto max-w-4xl rounded-xl border border-amber-300 bg-amber-50 p-6 text-amber-900">
      <div className="font-semibold">⚠️ Bloque no soportado</div>
      <div className="mt-1 text-sm">
        El componente <code className="font-mono bg-amber-100 px-1 rounded">{componentName}</code> existe en Strapi pero aún no tiene implementación en el frontend.
      </div>
      {data && (
        <pre className="mt-3 text-xs overflow-auto bg-amber-100 p-3 rounded">
          {JSON.stringify(data, null, 2)}
        </pre>
      )}
    </div>
  )
}
