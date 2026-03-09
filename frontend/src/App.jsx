import { useEffect, useState } from 'react'

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000'

function App() {
  const [leagues, setLeagues] = useState([])
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  async function loadLeagues() {
    setLoading(true)
    setError('')

    try {
      const response = await fetch(`${API_BASE_URL}/api/leagues/`)
      if (!response.ok) {
        throw new Error('Unable to load leagues')
      }
      const data = await response.json()
      setLeagues(data)
    } catch (requestError) {
      setError(requestError.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadLeagues()
  }, [])

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')
    setSubmitting(true)

    try {
      const response = await fetch(`${API_BASE_URL}/api/leagues/`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ name, description }),
      })

      if (!response.ok) {
        const data = await response.json().catch(() => ({}))
        const message = data.name?.[0] || 'Unable to create league'
        throw new Error(message)
      }

      setName('')
      setDescription('')
      await loadLeagues()
    } catch (requestError) {
      setError(requestError.message)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <main>
      <h1>MusicLeagueWorldwide</h1>
      <p>First full-stack feature: leagues list + create.</p>

      <section className="card">
        <h2>Create league</h2>
        <form onSubmit={handleSubmit} className="form">
          <label>
            Name
            <input
              value={name}
              onChange={(event) => setName(event.target.value)}
              required
              maxLength={120}
            />
          </label>

          <label>
            Description
            <textarea
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              rows={3}
            />
          </label>

          <button type="submit" disabled={submitting}>
            {submitting ? 'Saving...' : 'Create league'}
          </button>
        </form>
      </section>

      <section className="card">
        <h2>Leagues</h2>
        {loading ? <p>Loading...</p> : null}
        {error ? <p className="error">{error}</p> : null}

        {!loading && leagues.length === 0 ? <p>No leagues yet.</p> : null}

        <ul className="league-list">
          {leagues.map((league) => (
            <li key={league.id}>
              <h3>{league.name}</h3>
              <p>{league.description || 'No description.'}</p>
            </li>
          ))}
        </ul>
      </section>
    </main>
  )
}

export default App
