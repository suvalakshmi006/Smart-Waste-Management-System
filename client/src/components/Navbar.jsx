import { Link, useNavigate } from 'react-router-dom'

function Navbar() {
    const navigate = useNavigate()

    const user = JSON.parse(localStorage.getItem('user'))

    function handleLogout() {
        localStorage.removeItem('token')
        localStorage.removeItem('user')
        navigate('/login')
    }

    return (
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark p-3">
            <div className="container">
                <Link className="navbar-brand" to="/">
                    Smart Waste Management
                </Link>

                <div className="d-flex gap-3">
                    <Link className="btn btn-outline-light" to="/">
                        Home
                    </Link>

                    {user && (
                        <button
                            className="btn btn-danger"
                            onClick={handleLogout}
                        >
                            Logout
                        </button>
                    )}
                </div>
            </div>
        </nav>
    )
}

export default Navbar