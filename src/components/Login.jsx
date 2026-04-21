
import { useNavigate } from "react-router-dom";

const Login = ({ user, setUser }) => {
  const navigate = useNavigate();

  const handleSubmit = (event) => {
    event.preventDefault()

    const body = {
      username: event.target.email.value,
      password: event.target.password.value,
    }

    fetch("https://course-project-codesquad-comics-server.onrender.com/login/local", {
      method: "POST",
      body: JSON.stringify(body),
    })
      .then((response) => response.json())
      .then((responseData) => {
        const userData = responseData.data || responseData || user
        console.log("Login successful:", responseData)
        setUser(userData)
        localStorage.setItem("user", JSON.stringify(userData))
        navigate("/admin")
      })
      .catch((error) => {
        console.log("Login error:", error)
      })
  }

  return (
    <>
          <main className="container">
              <h1>Login</h1>
              <p>Please enter your credentials below:</p>
              <form action="#" method="POST" className="login" onSubmit={handleSubmit}>
                  <div>
                      <label htmlFor="email">Email Address:</label>
                      <input type="email" id="email" name="email" placeholder="Email" required/>
                  </div>
                  <div>
                      <label htmlFor="password">Password:</label>
                      <input type="password" id="password" name="password" placeholder=" Password" required/>
                  </div>
                  <button type="submit">Submit</button>
              </form>
          </main>
    </>
  )
}

export default Login
