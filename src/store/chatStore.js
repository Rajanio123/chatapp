const STORAGE_KEY = 'vite_chat_messages_v1'
const CHANNEL_NAME = 'vite_chat_channel'

function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : []
  } catch (e) {
    return []
  }
}

function save(list) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(list))
}

const listeners = new Set()

const bc = typeof BroadcastChannel !== 'undefined' ? new BroadcastChannel(CHANNEL_NAME) : null
if (bc) {
  bc.onmessage = (ev) => {
    listeners.forEach((l) => l(ev.data))
  }
}

window.addEventListener('storage', (e) => {
  if (e.key === STORAGE_KEY || e.key === null) {
    listeners.forEach((l) => l({ type: 'storage' }))
  }
})

export const chatStore = {
  getMessages() {
    return load()
  },
  addMessage(msg) {
    const list = load()
    list.push(msg)
    save(list)
    const payload = { type: 'new', msg }
    if (bc) bc.postMessage(payload)
    else localStorage.setItem('vite_chat_last_event', JSON.stringify(payload))
    listeners.forEach((l) => l(payload))
  },
  clear() {
    localStorage.removeItem(STORAGE_KEY)
    const payload = { type: 'clear' }
    if (bc) bc.postMessage(payload)
    else localStorage.setItem('vite_chat_last_event', JSON.stringify(payload))
    listeners.forEach((l) => l(payload))
  },
  subscribe(cb) {
    listeners.add(cb)
    return () => listeners.delete(cb)
  },
}
