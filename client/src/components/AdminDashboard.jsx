
import { useState, useEffect } from 'react'
import axios from 'axios'

function AdminDashboard() {

  const [reports, setReports] = useState([])
  const [totalUsers, setTotalUsers] = useState(0)
  const [filter, setFilter] = useState('All')
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(true)

  const token = localStorage.getItem('token')

  // Fetch Dashboard Data
  async function fetchDashboard() {
    try {
      const headers = {
        Authorization: `Bearer ${token}`
      }

      const [reportsResponse, statsResponse] = await Promise.all([
        axios.get('http://localhost:5000/api/admin/reports', { headers }),
        axios.get('http://localhost:5000/api/admin/stats', { headers })
      ])

      const reportData = reportsResponse.data
      const statsData = statsResponse.data

      setReports(
        Array.isArray(reportData)
          ? reportData
          : reportData.reports || []
      )

      setTotalUsers(
        statsData.totalUsers ?? statsData.totalUser ?? 0
      )

    } catch (error) {
      setMessage(
        error.response?.data?.message || 'Unable to load dashboard'
      )
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (token) {
      fetchDashboard()
    } else {
      setMessage('Please login as admin')
      setLoading(false)
    }
  }, [])

  // Update Report Status
  async function updateStatus(id, newStatus) {
    try {
      const response = await axios.patch(
        `http://localhost:5000/api/admin/reports/${id}/status`,
        { status: newStatus },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      )

      setMessage(response.data.message || 'Status updated successfully!')
      fetchDashboard()

    } catch (error) {
      setMessage(
        error.response?.data?.message || 'Status update failed'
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
        `http://localhost:5000/api/admin/reports/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      )

      setMessage(response.data.message || 'Report deleted successfully!')
      fetchDashboard()

    } catch (error) {
      setMessage(
        error.response?.data?.message || 'Report deletion failed'
      )
    }
  }

  const reportedCount = reports.filter(
    (r) => r.status === 'Reported'
  ).length

  const progressCount = reports.filter(
    (r) => r.status === 'In Progress'
  ).length

  const collectedCount = reports.filter(
    (r) => r.status === 'Collected'
  ).length

  const filteredReports = filter === 'All'
    ? reports
    : reports.filter((report) => report.status === filter)

  return (
    <div className="container mt-5">

      <h2 className="text-center mb-4">Admin Dashboard</h2>

      {message && (
        <p className="text-center">{message}</p>
      )}

      {loading ? (
        <p className="text-center">Loading dashboard...</p>
      ) : (

        <>

          {/* Dashboard Counts */}
          <div className="row text-center mb-4">

            <div className="col-md-3 mb-2">
              <div className="card p-3 shadow-sm">
                <h5>Total Users</h5>
                <h3>{totalUsers}</h3>
              </div>
            </div>

            <div className="col-md-3 mb-2">
              <div className="card p-3 shadow-sm">
                <h5>Total Reports</h5>
                <h3>{reports.length}</h3>
              </div>
            </div>

            <div className="col-md-3 mb-2">
              <div className="card p-3 shadow-sm">
                <h5>Pending Reports</h5>
                <h3>{reportedCount}</h3>
              </div>
            </div>

            <div className="col-md-3 mb-2">
              <div className="card p-3 shadow-sm">
                <h5>Collected Reports</h5>
                <h3>{collectedCount}</h3>
              </div>
            </div>

          </div>

          <div className="card p-3 mb-4">
            <h5>In Progress Reports: {progressCount}</h5>
          </div>

          {/* Filter */}
          <label className="mb-2">Filter Reports</label>

          <select
            className="form-select mb-4"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            <option value="All">All Reports</option>
            <option value="Reported">Reported</option>
            <option value="In Progress">In Progress</option>
            <option value="Collected">Collected</option>
          </select>

          {/* Reports */}
          <div className="row">

            {filteredReports.length === 0 ? (
              <p className="text-center">No reports available</p>
            ) : (

              filteredReports.map((report) => (

                <div className="col-md-6 mb-3" key={report._id}>
                  <div className="card p-4 shadow-sm">

                    <h5>Area: {report.area}</h5>

                    <p>Landmark: {report.landmark}</p>

                    <p>Description: {report.description}</p>

                    <p>Waste Type: {report.wasteType}</p>

                    <p>
                      Status:
                      <strong className="ms-2">
                        {report.status}
                      </strong>
                    </p>

                    <label>Update Status</label>

                    <select
                      className="form-select mb-2"
                      value={report.status}
                      onChange={(e) =>
                        updateStatus(report._id, e.target.value)
                      }
                    >
                      <option value="Reported">Reported</option>
                      <option value="In Progress">In Progress</option>
                      <option value="Collected">Collected</option>
                    </select>

                    <button
                      className="btn btn-danger"
                      onClick={() => deleteReport(report._id)}
                    >
                      Delete Report
                    </button>

                  </div>
                </div>

              ))
            )}

          </div>

        </>
      )}

    </div>
  )
}

export default AdminDashboard
