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

  return (
    <>
    <div className = "App">
      <Header />
      <Home />
      <About />
      <Admin />
      <Create />
      <Update />
      <Login />
      <Signup />
      <Footer />
    </div>
    
    </>
  )
}

export default App
