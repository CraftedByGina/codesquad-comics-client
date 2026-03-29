

const Signup = () => {
    return (
        <>
            <main className="container">
                <h1>Signup</h1>
                <p>Please enter your credentials below:</p>
                <form action="#" method="POST" className="signup">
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
