
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios'

function Register() {

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')
  const navigate = useNavigate()

  async function handleRegister(e) {
    e.preventDefault()

    if (!name || !email || !password) {
      setMessage('Please fill all fields')
      return
    }

    if (password.length < 6) {
      setMessage('Password must contain at least 6 characters')
      return
    }

    try {
      const response = await axios.post(
        'http://localhost:5000/api/auth/register',
        {
          name,
          email,
          password
        }
      )

      setMessage(response.data.message)

      setTimeout(() => {
        navigate('/login')
      }, 1500)

    } catch (error) {
      setMessage(
        error.response?.data?.message || 'Registration failed'
      )
    }
  }

  return (
    <div className="container mt-5">
      <div className="col-md-6 mx-auto card p-4">

        <h2 className="text-center text-success">
          User Registration
        </h2>

        <form onSubmit={handleRegister}>

          <input
            className="form-control mb-3"
            type="text"
            placeholder="Enter Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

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
            Register
          </button>

        </form>

        <p className="text-center mt-3">{message}</p>

        <p className="text-center">
          Already have an account? <Link to="/login">Login</Link>
        </p>

      </div>
    </div>
  )
}

export default Register
