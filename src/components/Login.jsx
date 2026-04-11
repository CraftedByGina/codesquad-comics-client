
const Login = ({ user, setUser }) => {
  const handleSubmit = (event) => {
    event.preventDefault()
    console.log("Login form submiHandler ran.")
    console.log(event.target.username.value)
    console.log(event.target.password.value)
  }

  return (
    <>
          <main className="container">
              <h1>Login</h1>
              <p>Please enter your credentials below:</p>
              <form action="#" method="POST" className="login" onSubmit={handleSubmit}>
                  <div>
                      <label htmlFor="username">Email Address:</label>
                      <input type="text" id="username" name="username" placeholder="Email" required/>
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
