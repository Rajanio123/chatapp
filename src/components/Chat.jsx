import React, { useEffect, useRef, useState } from 'react'
import Message from './Message'
import { chatStore } from '../store/chatStore'
import { authStore } from '../store/authStore'
import Auth from './Auth'

export default function Chat() {
  const [messages, setMessages] = useState(() => chatStore.getMessages())
  const [text, setText] = useState('')
  const [currentUser, setCurrentUser] = useState(() => authStore.getCurrentUser())
  const listRef = useRef(null)

  useEffect(() => {
    const unsub = chatStore.subscribe(() => {
      setMessages(chatStore.getMessages())
    })
    const uUnsub = authStore.subscribe(() => setCurrentUser(authStore.getCurrentUser()))
    return unsub
  }, [])

  useEffect(() => {
    if (listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight
    }
  }, [messages])

  const send = () => {
    const trimmed = text.trim()
    if (!trimmed) return
    const msg = {
      id: Date.now().toString(36) + Math.random().toString(36).slice(2, 9),
      author: currentUser ? currentUser.username : 'Anon',
      text: trimmed,
      ts: Date.now(),
    }
    chatStore.addMessage(msg)
    setText('')
  }

  return (
    <div className="chat-root">
      {!currentUser && (
        <div className="chat-controls"><Auth /></div>
      )}
      {currentUser && (
        <div className="chat-controls">
          <div style={{display:'flex',alignItems:'center',gap:8}}>
            <strong>{currentUser.username}</strong>
            <button onClick={()=>authStore.logout()} className="clear-btn">Logout</button>
          </div>
          <div style={{marginLeft:'auto'}}>
            <button className="clear-btn" onClick={() => chatStore.clear()}>Clear</button>
          </div>
        </div>
      )}

      <div className="message-list" ref={listRef}>
        {messages.map((m) => (
          <Message key={m.id} message={m} isMine={currentUser && m.author === currentUser.username} />
        ))}
      </div>

      {currentUser && (
        <div className="composer">
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send() } }}
            placeholder="Type a message and press Enter to send"
          />
          <button className="send-btn" onClick={send}>Send</button>
        </div>
      )}
    </div>
  )
}
