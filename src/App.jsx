import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider, useAuth } from './AuthContext'
import AccessibilityWidget from './components/AccessibilityWidget'

import Home     from './pages/Home'
import About    from './pages/About'
import Markets  from './pages/Markets'
import Search   from './pages/Search'
import Login    from './pages/Login'
import Register from './pages/Register'

import Perfil    from './pages/Dashboard/Perfil'
import Watchlist from './pages/Dashboard/Watchlist'
import Guardados from './pages/Dashboard/Guardados'
import Reportes  from './pages/Dashboard/Reportes'

function PrivateRoute({ children }) {
  const { user } = useAuth()
  return user ? children : <Navigate to="/login" replace />
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/"         element={<Home />} />
      <Route path="/nosotros" element={<About />} />
      <Route path="/mercados" element={<Markets />} />
      <Route path="/buscar"   element={<Search />} />
      <Route path="/login"    element={<Login />} />
      <Route path="/registro" element={<Register />} />

      {/* Dashboard — rutas protegidas */}
      <Route path="/dashboard" element={<PrivateRoute><Navigate to="/dashboard/perfil" replace /></PrivateRoute>} />
      <Route path="/dashboard/perfil"    element={<PrivateRoute><Perfil /></PrivateRoute>} />
      <Route path="/dashboard/watchlist" element={<PrivateRoute><Watchlist /></PrivateRoute>} />
      <Route path="/dashboard/guardados" element={<PrivateRoute><Guardados /></PrivateRoute>} />
      <Route path="/dashboard/reportes"  element={<PrivateRoute><Reportes /></PrivateRoute>} />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AppRoutes />
        <AccessibilityWidget />
      </BrowserRouter>
    </AuthProvider>
  )
}
