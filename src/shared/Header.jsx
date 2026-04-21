
import { Link, useNavigate } from "react-router-dom"

const Header = ({ user, setUser }) => {
  const navigate = useNavigate();

  const handleLogout = (event) => {
    event.preventDefault()

    fetch("https://course-project-codesquad-comics-server.onrender.com/logout", {
      method: "POST",
    })
      .then((response) => response.json())
      .then((responseData) => {
        console.log(responseData)
        setUser({})
        localStorage.removeItem("user")
        navigate("/")
      })
      .catch((error) => {
        console.log(error)
        navigate("/admin")
      })
  }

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
                      {user.username ? (
                        <>
                          <li><Link to="/admin">Admin</Link></li>
                          <li><a href="#" onClick={handleLogout}>Logout</a></li>
                        </>
                      ) : (
                        <li><Link to="/login">Login</Link></li>
                      )}
                  </ul>
              </nav>
    </header>
  </>
  )
}

export default Header
