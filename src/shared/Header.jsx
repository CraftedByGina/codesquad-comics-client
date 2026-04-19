
import { Link } from "react-router-dom"

const Header = ({ user, setUser }) => {
  return (
  <>
    <header>
              <Link to="/">
                  <img src="/images/CodeSquad-logo.jpg" alt="CodeSquad Comics Logo"/>
              </Link>
              <nav>
                  <ul>
                      <li><Link to="/">Home</Link></li>
                      <li><Link to="/about">About</Link></li>
                      <li><Link to="/admin">Admin</Link></li>
                      <li><Link to="/create">Create</Link></li>
                      <li><Link to="/update">Update</Link></li>
                      <li><Link to="/login">Login</Link></li>
                      <li><Link to="/signup">Signup</Link></li>
                  </ul>
              </nav>
    </header>
  </>
  )
}

export default Header
