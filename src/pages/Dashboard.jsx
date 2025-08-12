import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
const API = import.meta.env.VITE_API_URL

export default function Dashboard() {
  const [trips, setTrips] = useState([])
  const [name, setName] = useState('')
  const [start, setStart] = useState('')
  const [end, setEnd] = useState('')
  const navigate = useNavigate()

  useEffect(() => {
    const raw = localStorage.getItem('user')
    if (!raw) return navigate('/')
    const user = JSON.parse(raw)
    fetch(`${API}/users/${user.id}/trips`)
      .then(r => r.json())
      .then(d => setTrips(d.trips ?? []))
      .catch(() => setTrips([]))
  }, [navigate])

  async function createTrip(e) {
    e.preventDefault()
    const user = JSON.parse(localStorage.getItem('user'))
    const res = await fetch(`${API}/trips`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userId: user.id, name, start_date: start || null, end_date: end || null })
    })
    if (!res.ok) return
    const list = await (await fetch(`${API}/users/${user.id}/trips`)).json()
    setTrips(list.trips ?? [])
    setName(''); setStart(''); setEnd('')
  }

  return (
    <div style={{maxWidth:800, margin:'2rem auto', fontFamily:'system-ui'}}>
      <h2>My Trips</h2>
      <form onSubmit={createTrip} style={{display:'grid', gap:8, gridTemplateColumns:'2fr 1fr 1fr auto', alignItems:'end', marginBottom:16}}>
        <input placeholder="Trip name" value={name} onChange={e=>setName(e.target.value)} />
        <input type="date" value={start} onChange={e=>setStart(e.target.value)} />
        <input type="date" value={end} onChange={e=>setEnd(e.target.value)} />
        <button type="submit">Create Trip</button>
      </form>
      {trips.length === 0 ? <p>No trips yet.</p> :
        <ul>{trips.map(t => <li key={t.id}><strong>{t.name}</strong></li>)}</ul>}
    </div>
  )
}
<button onClick={()=>{ localStorage.removeItem('user'); location.href='/' }}>Log out</button>
