import { useState } from 'react'
import About from './components/About'
import Admin from './components/Admin';
import Create from './components/Create'
import Update from './components/Update'
import Home from './components/Home'
import Login from './components/Login'
import Signup from './components/Signup'
import Footer from './shared/Footer'
import Header from './shared/Header'


function App() {
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem('user')) || {})

  return (
    <>
    <div className = "App">
      <Header user={user} setUser={setUser} />
      <Home />
      <About />
      <Admin />
      <Create />
      <Update />
      <Login user={user} setUser={setUser} />
      <Signup user={user} setUser={setUser} />
      <Footer />
    </div>
    
    </>
  )
}

export default App
