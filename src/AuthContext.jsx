import { createContext, useContext, useState } from 'react'

const AuthContext = createContext(null)

const USERS_KEY = 'gf_users'
const SESSION_KEY = 'gf_session'

function getUsers() {
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY)) || []
  } catch {
    return []
  }
}

function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users))
}

function buildInitials(name) {
  return name.split(' ').filter(Boolean).map(n => n[0]).join('').slice(0, 2).toUpperCase()
}

function buildSession(u) {
  return {
    name: u.name,
    email: u.email,
    initials: u.initials,
    phone: u.phone || '',
    location: u.location || '',
    birthdate: u.birthdate || '',
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(SESSION_KEY)) || null
    } catch {
      return null
    }
  })

  const register = (name, email, password) => {
    const users = getUsers()
    if (users.find(u => u.email === email)) {
      return { ok: false, error: 'Este correo ya está registrado.' }
    }
    const newUser = { name, email, password, initials: buildInitials(name), phone: '', location: '', birthdate: '' }
    saveUsers([...users, newUser])
    const sessionUser = buildSession(newUser)
    localStorage.setItem(SESSION_KEY, JSON.stringify(sessionUser))
    setUser(sessionUser)
    return { ok: true }
  }

  const login = (email, password) => {
    const users = getUsers()
    const found = users.find(u => u.email === email && u.password === password)
    if (!found) {
      return { ok: false, error: 'Correo o contraseña incorrectos.' }
    }
    const sessionUser = buildSession(found)
    localStorage.setItem(SESSION_KEY, JSON.stringify(sessionUser))
    setUser(sessionUser)
    return { ok: true }
  }

  const updateProfile = (data) => {
    if (!user) return { ok: false }
    const users = getUsers()
    const idx = users.findIndex(u => u.email === user.email)
    if (idx === -1) return { ok: false }
    const updated = { ...users[idx], ...data, initials: buildInitials(data.name || users[idx].name) }
    users[idx] = updated
    saveUsers(users)
    const sessionUser = buildSession(updated)
    localStorage.setItem(SESSION_KEY, JSON.stringify(sessionUser))
    setUser(sessionUser)
    return { ok: true }
  }

  const logout = () => {
    localStorage.removeItem(SESSION_KEY)
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, login, logout, register, updateProfile }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
