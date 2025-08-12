import { useEffect, useState } from 'react'

export default function App() {
  const [msg, setMsg] = useState('…')

  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_URL}`)
      .then(r => r.text())
      .then(setMsg)
      .catch(() => setMsg('backend not reachable'))
  }, [])

  return (
    <div style={{fontFamily:'system-ui', padding:24}}>
      <h1>Takeoff</h1>
      <p>Backend says: <b>{msg}</b></p>
    </div>
  )
}