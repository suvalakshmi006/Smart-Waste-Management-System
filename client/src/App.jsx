
import { useState, useEffect } from 'react'
import '../node_modules/bootstrap/dist/css/bootstrap.min.css'
import { BrowserRouter, Routes, Route, Link, useNavigate } from 'react-router-dom'
import './App.css'

import Home from './components/Home'
import Register from './components/Register'
import Login from './components/Login'
import ReportGarbage from './components/ReportGarbage'
import MyReports from './components/MyReports'
import AdminDashboard from './components/AdminDashboard'

function AppContent() {
  const [user, setUser] = useState(null)
  const navigate = useNavigate()

  useEffect(() => {
    const savedUser = localStorage.getItem('user')
    if (savedUser) {
      setUser(JSON.parse(savedUser))
    }
  }, [])

  function handleLogout() {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    setUser(null)
    navigate('/login')
  }

  return (
    <>
      <header className="p-3">
        <h1>Smart Waste Management System</h1>

        <nav className="d-flex gap-4 flex-wrap align-items-center">
          <Link to="/">Home</Link>

          {!user && <Link to="/register">Register</Link>}
          {!user && <Link to="/login">Login</Link>}

          {user && user.role === 'user' && (
            <>
              <Link to="/report">Report Garbage</Link>
              <Link to="/myreports">My Reports</Link>
            </>
          )}

          {user && user.role === 'admin' && (
            <Link to="/admin">Admin Dashboard</Link>
          )}

          {user && (
            <button
              className="btn btn-danger"
              onClick={handleLogout}
            >
              Logout
            </button>
          )}
        </nav>
      </header>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/report" element={<ReportGarbage />} />
        <Route path="/myreports" element={<MyReports />} />
        <Route path="/admin" element={<AdminDashboard />} />
      </Routes>
    </>
  )
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  )
}

export default App
