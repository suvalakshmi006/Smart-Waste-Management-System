
import { useState, useEffect } from 'react'
import axios from 'axios'

function MyReports() {

  const [reports, setReports] = useState([])
  const [editId, setEditId] = useState(null)
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(true)

  const [editData, setEditData] = useState({
    area: '',
    landmark: '',
    description: '',
    wasteType: 'Household'
  })

  const token = localStorage.getItem('token')

  // Fetch My Reports
  async function fetchReports() {
    try {
      const response = await axios.get(
        'http://localhost:5000/api/reports/my',
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      )

      const data = response.data
      setReports(Array.isArray(data) ? data : data.reports || [])

    } catch (error) {
      setMessage(
        error.response?.data?.message || 'Unable to fetch reports'
      )
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (token) {
      fetchReports()
    } else {
      setMessage('Please login first')
      setLoading(false)
    }
  }, [])

  // Edit Report
  function editReport(report) {
    setEditId(report._id)

    setEditData({
      area: report.area,
      landmark: report.landmark,
      description: report.description,
      wasteType: report.wasteType
    })
  }

  function handleChange(e) {
    setEditData({
      ...editData,
      [e.target.name]: e.target.value
    })
  }

  // Update Report
  async function updateReport(e) {
    e.preventDefault()

    try {
      const response = await axios.put(
        `http://localhost:5000/api/reports/${editId}`,
        editData,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      )

      setMessage(response.data.message || 'Report updated successfully!')
      setEditId(null)
      fetchReports()

    } catch (error) {
      setMessage(
        error.response?.data?.message || 'Report update failed'
      )
    }
  }

  // Delete Report
  async function deleteReport(id) {
    const confirmDelete = window.confirm(
      'Are you sure you want to delete this report?'
    )

    if (!confirmDelete) return

    try {
      const response = await axios.delete(
        `http://localhost:5000/api/reports/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      )

      setMessage(response.data.message || 'Report deleted successfully!')
      fetchReports()

    } catch (error) {
      setMessage(
        error.response?.data?.message || 'Report deletion failed'
      )
    }
  }

  return (
    <div className="container mt-5">

      <h2 className="text-center mb-4">My Reports</h2>

      {message && (
        <p className="text-center">{message}</p>
      )}

      {loading ? (
        <p className="text-center">Loading reports...</p>
      ) : reports.length === 0 ? (
        <p className="text-center">No reports available</p>
      ) : (

        <div className="row">

          {reports.map((report) => (

            <div className="col-md-6 mb-3" key={report._id}>
              <div className="card p-4 shadow-sm">

                {editId === report._id ? (

                  <form onSubmit={updateReport}>

                    <h5 className="mb-3">Edit Report</h5>

                    <label>Area</label>
                    <input
                      type="text"
                      name="area"
                      className="form-control mb-3"
                      value={editData.area}
                      onChange={handleChange}
                      required
                    />

                    <label>Landmark</label>
                    <input
                      type="text"
                      name="landmark"
                      className="form-control mb-3"
                      value={editData.landmark}
                      onChange={handleChange}
                      required
                    />

                    <label>Description</label>
                    <textarea
                      name="description"
                      className="form-control mb-3"
                      value={editData.description}
                      onChange={handleChange}
                      required
                    />

                    <label>Waste Type</label>
                    <select
                      name="wasteType"
                      className="form-select mb-3"
                      value={editData.wasteType}
                      onChange={handleChange}
                    >
                      <option value="Household">Household</option>
                      <option value="Plastic">Plastic</option>
                      <option value="Construction">Construction</option>
                      <option value="Other">Other</option>
                    </select>

                    <button
                      type="submit"
                      className="btn btn-success me-2"
                    >
                      Save Changes
                    </button>

                    <button
                      type="button"
                      className="btn btn-secondary"
                      onClick={() => setEditId(null)}
                    >
                      Cancel
                    </button>

                  </form>

                ) : (

                  <>
                    <h5>Area: {report.area}</h5>

                    <p>Landmark: {report.landmark}</p>

                    <p>Description: {report.description}</p>

                    <p>Waste Type: {report.wasteType}</p>

                    <p>
                      Status:
                      <span className="badge bg-success ms-2">
                        {report.status}
                      </span>
                    </p>

                    {report.status === 'Reported' && (

                      <div className="d-flex gap-2">

                        <button
                          className="btn btn-primary flex-fill"
                          onClick={() => editReport(report)}
                        >
                          Edit Report
                        </button>

                        <button
                          className="btn btn-danger flex-fill"
                          onClick={() => deleteReport(report._id)}
                        >
                          Delete Report
                        </button>

                      </div>

                    )}
                  </>

                )}

              </div>
            </div>

          ))}

        </div>

      )}

    </div>
  )
}

export default MyReports
