const USERS_KEY = 'vite_chat_users_v1'
const CURRENT_KEY = 'vite_chat_current_user'

function loadUsers(){
  try{
    const raw = localStorage.getItem(USERS_KEY)
    return raw ? JSON.parse(raw) : []
  }catch(e){return[]}
}

function saveUsers(users){
  localStorage.setItem(USERS_KEY, JSON.stringify(users))
}

const listeners = new Set()

function notify(){
  listeners.forEach((l)=>l())
}

function simpleHash(pw){
  try{ return btoa(pw) }catch(e){ return pw }
}

export const authStore = {
  getUsers(){ return loadUsers() },
  getCurrentUser(){
    try{ return JSON.parse(localStorage.getItem(CURRENT_KEY)) }catch(e){return null}
  },
  register({username, password}){
    const users = loadUsers()
    if (users.find(u=>u.username === username)){
      throw new Error('Username taken')
    }
    const user = { username, password: simpleHash(password), created: Date.now() }
    users.push(user)
    saveUsers(users)
    localStorage.setItem(CURRENT_KEY, JSON.stringify({ username }))
    notify()
    return { username }
  },
  login({username, password}){
    const users = loadUsers()
    const h = simpleHash(password)
    const user = users.find(u=>u.username === username && u.password === h)
    if (!user) throw new Error('Invalid credentials')
    localStorage.setItem(CURRENT_KEY, JSON.stringify({ username }))
    notify()
    return { username }
  },
  logout(){
    localStorage.removeItem(CURRENT_KEY)
    notify()
  },
  subscribe(cb){
    listeners.add(cb)
    return ()=>listeners.delete(cb)
  }
}
