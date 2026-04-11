

const Signup = ({ user, setUser }) => {
    const handleSubmit = (event) => {
        event.preventDefault()
        console.log("Signup form submitHandler ran.")
        console.log(event.target.firstname.value)
        console.log(event.target.lastname.value)
        console.log(event.target.email.value)
        console.log(event.target.password.value)
    }

    return (
        <>
            <main className="container">
                <h1>Signup</h1>
                <p>Please enter your credentials below:</p>
                <form action="#" method="POST" className="signup" onSubmit={handleSubmit}>
                    <div>
                        <label htmlFor="firstname">First Name:</label>
                        <input type="text" id="firstname" name="firstname" placeholder="First Name" required />
                    </div>
                    <div>
                        <label htmlFor="lastname">Last Name:</label>
                        <input type="text" id="lastname" name="lastname" placeholder="Last Name" required />
                    </div>
                     <div>
                        <label htmlFor="email">Email Address:</label>
                        <input type="email" id="email" name="email" placeholder="Email" required />
                    </div>
                    <div>
                        <label htmlFor="password">Password:</label>
                        <input type="password" id="password" name="password" placeholder=" Password" required />
                    </div>
                 
                    <button type="submit">Submit</button>
                </form>
            </main>
        </>
    )
}

export default Signup
