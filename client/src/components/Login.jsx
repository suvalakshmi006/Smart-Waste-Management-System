
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios'

function Login() {

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')

  const navigate = useNavigate()

  async function handleLogin(e) {
    e.preventDefault()

    if (!email || !password) {
      setMessage('Please fill all fields')
      return
    }

    if (password.length < 6) {
      setMessage('Password must contain at least 6 characters')
      return
    }

    try {
      const response = await axios.post(
        'http://localhost:5000/api/auth/login',
        {
          email,
          password
        }
      )

      localStorage.setItem('token', response.data.token)
      localStorage.setItem('user', JSON.stringify(response.data.user))

      setMessage('Login successful!')

      if (response.data.user.role === 'admin') {
        navigate('/admin')
      } else {
        navigate('/')
      }

    } catch (error) {
      setMessage(
        error.response?.data?.message || 'Login failed'
      )
    }
  }

  return (
    <div className="container mt-5">
      <div className="col-md-6 mx-auto card p-4">

        <h2 className="text-center text-success">
          User Login
        </h2>

        <form onSubmit={handleLogin}>

          <input
            className="form-control mb-3"
            type="email"
            placeholder="Enter Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            className="form-control mb-3"
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button className="btn btn-success w-100" type="submit">
            Login
          </button>

        </form>

        <p className="text-center mt-3">{message}</p>

        <p className="text-center">
          New user? <Link to="/register">Register</Link>
        </p>

      </div>
    </div>
  )
}

export default Login
