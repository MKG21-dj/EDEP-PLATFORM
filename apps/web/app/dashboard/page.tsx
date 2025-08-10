async function fetchJSON(path: string) {
  const r = await fetch(path, { cache: 'no-store' })
  if (!r.ok) throw new Error('failed')
  return r.json()
}

export default async function Dashboard() {
  let stats: any = null
  try {
    stats = await fetchJSON('http://localhost:3000/api/admin/cohort/rebuild?range=day')
  } catch {}
  return (
    <main className="max-w-3xl mx-auto p-6">
      <h1 className="text-2xl font-semibold mb-4">Cohort İstatistikleri</h1>
      {stats ? (
        <pre className="bg-gray-100 p-4 rounded">{JSON.stringify(stats.groups, null, 2)}</pre>
      ) : (
        <p>Henüz veri yok.</p>
      )}
    </main>
  )
}


