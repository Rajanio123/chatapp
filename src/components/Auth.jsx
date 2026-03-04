import React, { useState } from 'react'
import { authStore } from '../store/authStore'

export default function Auth(){
  const [mode, setMode] = useState('login')
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const submit = async (e) => {
    e.preventDefault()
    setError('')
    try{
      if (mode === 'login') authStore.login({ username, password })
      else authStore.register({ username, password })
    }catch(err){
      setError(err.message || String(err))
    }
  }

  return (
    <div className="auth-root">
      <div style={{display:'flex',gap:8,marginBottom:8}}>
        <button onClick={()=>setMode('login')} className={mode==='login'? 'active':''}>Login</button>
        <button onClick={()=>setMode('register')} className={mode==='register'? 'active':''}>Register</button>
      </div>
      <form onSubmit={submit} className="auth-form">
        <input placeholder="username" value={username} onChange={(e)=>setUsername(e.target.value)} />
        <input type="password" placeholder="password" value={password} onChange={(e)=>setPassword(e.target.value)} />
        <div style={{display:'flex',gap:8}}>
          <button type="submit">{mode==='login'?'Login':'Register'}</button>
        </div>
        {error && <div style={{color:'salmon',marginTop:8}}>{error}</div>}
      </form>
    </div>
  )
}
