
import { useState } from 'react'
import axios from 'axios'

function ReportGarbage() {

  const [area, setArea] = useState('')
  const [landmark, setLandmark] = useState('')
  const [description, setDescription] = useState('')
  const [wasteType, setWasteType] = useState('Household')
  const [message, setMessage] = useState('')

  async function handleSubmit(e) {
    e.preventDefault()

    if (!area || !landmark || !description || !wasteType) {
      setMessage('Please fill all fields')
      return
    }

    if (description.trim().length < 10) {
      setMessage('Description must contain at least 10 characters')
      return
    }

    try {
      const token = localStorage.getItem('token')

      if (!token) {
        setMessage('Please login first')
        return
      }

      const response = await axios.post(
        'http://localhost:5000/api/reports',
        {
          area,
          landmark,
          description,
          wasteType
        },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      )

      setMessage(response.data.message)

      setArea('')
      setLandmark('')
      setDescription('')
      setWasteType('Household')

    } catch (error) {
      setMessage(
        error.response?.data?.message || 'Report submission failed'
      )
    }
  }

  return (
    <div className="container mt-5">
      <div className="col-md-7 mx-auto card p-4">

        <h2 className="text-center text-success">
          Report Garbage
        </h2>

        <form onSubmit={handleSubmit}>

          <label>Area</label>
          <input
            className="form-control mb-3"
            type="text"
            placeholder="Enter your area"
            value={area}
            onChange={(e) => setArea(e.target.value)}
          />

          <label>Landmark</label>
          <input
            className="form-control mb-3"
            type="text"
            placeholder="Enter nearby landmark"
            value={landmark}
            onChange={(e) => setLandmark(e.target.value)}
          />

          <label>Description</label>
          <textarea
            className="form-control mb-3"
            placeholder="Describe the garbage problem"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />

          <label>Waste Type</label>
          <select
            className="form-select"
            value={wasteType}
            onChange={(e) => setWasteType(e.target.value)}
          >
            <option value="Household">Household</option>
            <option value="Plastic">Plastic</option>
            <option value="Construction">Construction</option>
            <option value="Other">Other</option>
          </select>

          <button className="btn btn-success w-100 mt-3" type="submit">
            Submit Report
          </button>

        </form>

        <p className="text-center mt-3">{message}</p>

      </div>
    </div>
  )
}

export default ReportGarbage
