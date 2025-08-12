import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
const API = import.meta.env.VITE_API_URL

export default function Login() {
  const [email, setEmail] = useState('demo@demo.com')
  const [password, setPassword] = useState('demo')
  const [error, setError] = useState('')
  const navigate = useNavigate()

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    const res = await fetch(`${API}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    })
    if (!res.ok) return setError('Wrong email or password')
    const data = await res.json()
    localStorage.setItem('user', JSON.stringify(data.user))
    navigate('/dashboard')
  }

  return (
    <div style={{maxWidth:420, margin:'4rem auto', fontFamily:'system-ui'}}>
      <h1>Takeoff</h1>
      <form onSubmit={handleSubmit}>
        <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email"
               style={{display:'block', width:'100%', marginBottom:8}}/>
        <input value={password} onChange={e=>setPassword(e.target.value)} type="password" placeholder="Password"
               style={{display:'block', width:'100%', marginBottom:8}}/>
        <button type="submit">Log In</button>
      </form>
      {error && <p style={{color:'red'}}>{error}</p>}
    </div>
  )
}
