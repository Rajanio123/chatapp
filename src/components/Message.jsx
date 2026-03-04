import React from 'react'

function timeFrom(ts) {
  const d = new Date(ts)
  return d.toLocaleTimeString()
}

export default function Message({ message, isMine }) {
  return (
    <div className={`message ${isMine ? 'mine' : ''}`}>
      <div className="meta">
        <span className="author">{message.author}</span>
        <span className="ts">{timeFrom(message.ts)}</span>
      </div>
      <div className="body">{message.text}</div>
    </div>
  )
}
