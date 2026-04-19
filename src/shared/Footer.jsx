
import { Link } from "react-router-dom"

const Footer = () => {
  return (
 <>
 <footer>
              <div>
                  <h3>VISIT US</h3>
                  <p>CodeSquad Comics</p>
                  <p>123 Dorchester Ave</p>
                  <p>Boston, MA 02124</p>
              </div>

              <div>
                  <h3>LINKS</h3>
                  <ul>
                      <li><Link to="/">Home</Link></li>
                      <li><Link to="/about">About</Link></li>
                      <li><Link to="/login">Login</Link></li>
                  </ul>
              </div>

              <div>
                  <h3>FOLLOW US</h3>
                  <ul>
                      <li><a href="#" target="_blank" rel="noopener noreferrer">Facebook</a></li>
                      <li><a href="#" target="_blank" rel="noopener noreferrer">Instagram</a></li>
                      <li><a href="#" target="_blank" rel="noopener noreferrer">Twitter</a></li>

                  </ul>
              </div>
              <div className="footer-brand">
                  <h3>A PRODUCT OF</h3>
                  <a href="https://www.codesquad.org" target="_blank" rel="noopener noreferrer">
                      <img src="/images/CodeSquad-logo.jpg" alt="CodeSquad Logo"/>
                  </a>
              </div>
 </footer>
 </>
  )
}

export default Footer
