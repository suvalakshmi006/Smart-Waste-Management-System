
import { Link } from 'react-router-dom'

function Home() {
  return (
    <div className="container mt-5 text-center home-page">

      <div className="hero-section">
        <h1 className="home-title">
          Smart Waste Management System
        </h1>

        <h3 className="mt-4">
          Keep Your City Clean and Green
        </h3>

        <p className="mt-3">
          Report garbage problems in your area and
          help create a cleaner and healthier environment.
        </p>

        <Link to="/report" className="btn btn-success btn-lg mt-3">
          Report Garbage
        </Link>
      </div>

      <div className="row mt-5">

        <div className="col-md-4 mb-4">
          <div className="card feature-card p-4 h-100">
            <div className="feature-icon">🗑️</div>
            <h4>Report Waste</h4>
            <p>
              Report garbage problems in your area easily
              and help maintain cleanliness.
            </p>
          </div>
        </div>

        <div className="col-md-4 mb-4">
          <div className="card feature-card p-4 h-100">
            <div className="feature-icon">📋</div>
            <h4>Track Reports</h4>
            <p>
              Track your submitted reports and
              check the waste collection status.
            </p>
          </div>
        </div>

        <div className="col-md-4 mb-4">
          <div className="card feature-card p-4 h-100">
            <div className="feature-icon">🌱</div>
            <h4>Clean Environment</h4>
            <p>
              Work together to create a cleaner,
              greener and healthier environment.
            </p>
          </div>
        </div>

      </div>

      <footer className="home-footer">
        <p>Smart Waste Management System | Building a Cleaner Future</p>
      </footer>

    </div>
  )
}

export default Home
