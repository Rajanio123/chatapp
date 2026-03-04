import React, { useEffect, useState } from 'react'
import Chat from './components/Chat'
import { authStore } from './store/authStore'

export default function App() {
  const [user, setUser] = useState(() => authStore.getCurrentUser())
  useEffect(()=>{
    const unsub = authStore.subscribe(()=>setUser(authStore.getCurrentUser()))
    return unsub
  },[])

  return (
    <div className="app-root">
      <header className="app-header">Vite LocalStorage Chat {user ? `— ${user.username}` : ''}</header>
      <main className="app-main">
        <Chat />
      </main>
    </div>
  )
}
