import { useCallback, useEffect, useState } from 'react'

const API = 'https://api.freeapi.app/api/v1/public/cats/cat/random'

async function fetchRandomCat() {
  const res = await fetch(API)
  if (!res.ok) throw new Error('Could not load a cat.')
  const body = await res.json()
  if (body.statusCode !== 200 || !body.data) {
    throw new Error('Unexpected response from server.')
  }
  return body.data
}

export default function App() {
  const [cat, setCat] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const loadCat = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const data = await fetchRandomCat()
      setCat(data)
    } catch (e) {
      setError(e.message ?? 'Something went wrong.')
      setCat(null)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    loadCat()
  }, [loadCat])

  const imageUrl = cat?.image
  const title = cat?.name ? `${cat.name}` : 'Random cat'

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <header className="border-b border-slate-200/80 bg-white px-4 py-5 shadow-sm">
        <h1 className="text-xl font-semibold tracking-tight text-slate-800">
          Random cat viewer
        </h1>
        <p className="mt-1 max-w-xl text-sm text-slate-600">
          Photos from the{' '}
          <a
            href={API}
            className="font-medium text-indigo-600 underline decoration-indigo-200 underline-offset-2 hover:text-indigo-800"
            target="_blank"
            rel="noreferrer"
          >
            FreeAPI random cat
          </a>{' '}
          endpoint. Fetch again to swap the picture.
        </p>
      </header>

      <main className="mx-auto flex max-w-lg flex-col gap-6 px-4 py-8">
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => loadCat()}
            disabled={loading}
            className="rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? 'Loading…' : 'New cat'}
          </button>
        </div>

        {error && (
          <p className="text-sm text-red-600" role="alert">
            {error}
          </p>
        )}

        <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-md ring-1 ring-slate-900/5">
          <div className="aspect-square w-full bg-slate-200">
            {loading && !imageUrl ? (
              <div className="flex size-full items-center justify-center text-sm text-slate-500">
                Fetching image…
              </div>
            ) : imageUrl ? (
              <div className="relative size-full">
                <img
                  key={imageUrl}
                  src={imageUrl}
                  alt={title}
                  className={`size-full object-cover transition-opacity duration-200 ${loading ? 'opacity-50' : 'opacity-100'}`}
                />
                {loading && (
                  <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-slate-900/10">
                    <span className="rounded-lg bg-white/90 px-3 py-1.5 text-xs font-medium text-slate-700 shadow-sm">
                      Updating…
                    </span>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex size-full items-center justify-center text-sm text-slate-500">
                No image in response
              </div>
            )}
          </div>

          {cat && !error && (
            <div className="space-y-2 border-t border-slate-100 p-4 text-left text-sm">
              <h2 className="text-base font-semibold text-slate-900">
                {cat.name}
              </h2>
              {cat.origin && (
                <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
                  {cat.origin}
                </p>
              )}
              {cat.temperament && (
                <p className="text-slate-600">{cat.temperament}</p>
              )}
              {cat.description && (
                <p className="text-xs leading-relaxed text-slate-600">
                  {cat.description}
                </p>
              )}
              {cat.life_span && (
                <p className="text-xs text-slate-500">
                  Typical life span: {cat.life_span} years
                </p>
              )}
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
