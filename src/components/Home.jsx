import { useEffect, useState } from "react"
import booksData from "/data/books.js"

const Home = () => {
    const [books, setBooks] = useState([])

    useEffect(() => {
        setBooks(booksData)
    }, [])

    return (
        <>
            <main>
                <div className="collection">
                    <div className="container">
                        <h1>CodeSquad Comics</h1>
                        <p>CodeSquad Comics is a collection of graphic novels read by Gina Castromonte. The site is intended to display
                            comic book covers along with information about each book, including the by, a rating, and other details
                            about the graphic novel. Browse through the complete collection below. Click on the cover image or the
                            Details link to see even more information about each graphic novel, including the publisher, genre, number
                            of pages, and a brief synopsis. The About page includes metadata about this collection. Login is only
                            available to the site administrator at this time.</p>
                    </div>

                    <div className="container">
                        <div>
                            <h1>Complete Comic Collection</h1>
                        </div>
                        <div className="comic-list">
                            {/* <div className="comic-card">
                                <a href="#">
                                    <img src="images/fun-home.jpg" alt="Fun Home" />
                                </a>
                                <h3>Fun Home</h3>
                                <p>by Alison Bechdel</p>
                                <p>Rating: 5/5</p>
                                <a className="details-link" href="#">Details</a>
                            </div>
                            <div className="comic-card">
                                <a href="#">
                                    <img src="images/watchmen.jpg" alt="Watchmen" />
                                </a>
                                <h3>Watchmen</h3>
                                <p>by Alan Moore</p>
                                <p>Rating: 5/5</p>
                                <a className="details-link" href="#">Details</a>
                            </div>
                            <div className="comic-card">
                                <a href="#">
                                    <img src="images/hunter-x-hunter.jpg" alt="Hunter x Hunter" />
                                </a>
                                <h3>Hunter x Hunter</h3>
                                <p>by Yoshihiro Togashi</p>
                                <p>Rating: 4/5</p>
                                <a className="details-link" href="#">Details</a>
                            </div>
                            <div className="comic-card">
                                <a href="#">
                                    <img src="images/lumberjanes.jpg" alt="Lumberjanes" />
                                </a>
                                <h3>Lumberjanes</h3>
                                <p>by Noelle Stevenson</p>
                                <p>Rating: 4/5</p>
                                <a className="details-link" href="#">Details</a>
                            </div>
                            <div className="comic-card">
                                <a href="#">
                                    <img src="images/one-piece.jpg" alt="One Piece" />
                                </a>
                                <h3>One Piece</h3>
                                <p>by Eiichiro Oda</p>
                                <p>Rating: 5/5</p>
                                <a className="details-link" href="#">Details</a>
                            </div>
                            <div className="comic-card">
                                <a href="#">
                                    <img src="images/wake.jpg" alt="Wake" />
                                </a>
                                <h3>Wake</h3>
                                <p>by Rebecca Hall</p>
                                <p>Rating: 5/5</p>
                                <a className="details-link" href="#">Details</a>
                            </div>
                            <div className="comic-card">
                                <a href="black-panther.html">
                                    <img src="images/black-panther.jpg" alt="Black Panther" />
                                </a>
                                <h3>Black Panther</h3>
                                <p>by Stan Lee</p>
                                <p>Rating: 4/5</p>
                                <a className="details-link" href="black-panther.html">Details</a>
                            </div>
                            <div className="comic-card">
                                <a href="#">
                                    <img src="images/the-walking-dead.jpg" alt="The Walking Dead" />
                                </a>
                                <h3>The Walking Dead</h3>
                                <p>by Robert Kirkman</p>
                                <p>Rating: 4/5</p>
                                <a className="details-link" href="#">Details</a>
                            </div>
                            <div className="comic-card">
                                <a href="#">
                                    <img src="images/march.jpg" alt="March" />
                                </a>
                                <h3>March</h3>
                                <p>by John Lewis</p>
                                <p>Rating: 5/5</p>
                                <a className="details-link" href="#">Details</a>
                            </div>
                            <div className="comic-card">
                                <a href="#">
                                    <img src="images/batman.jpg" alt="Batman" />
                                </a>
                                <h3>Batman</h3>
                                <p>by Bob Kane</p>
                                <p>Rating: 5/5</p>
                                <a className="details-link" href="#">Details</a>
                            </div>
                            <div className="comic-card">
                                <a href="#">
                                    <img src="images/queer.jpg" alt="Queer" />
                                </a>
                                <h3>Queer</h3>
                                <p>by Various</p>
                                <p>Rating: 4/5</p>
                                <a className="details-link" href="#">Details</a>
                            </div>
                            <div className="comic-card">
                                <a href="#">
                                    <img src="images/parable-of-the-sower.jpg" alt="Parable of the Sower" />
                                </a>
                                <h3>Parable of the Sower</h3>
                                <p>by Octavia Butler</p>
                                <p>Rating: 4/5</p>
                                <a className="details-link" href="#">Details</a>
                            </div> */}
                            {books.map((book) => (
                                <div className="comic-card" key={book._id}>
                                    <a href={ "#"}>
                                        <img src={book.imageUrl} alt={book.title} />
                                    </a>
                                    <h3>{book.title}</h3>
                                    <p>by {book.author}</p>
                                    <p>Rating: {book.rating}/5</p>
                                    <a className="details-link" href={"#"}>
                                        Details
                                    </a>
                                </div>
                            ))}

                            <div>
                                <button>DISPLAY MORE</button>
                            </div>
                        </div> {/* comic-list */}

                    </div> {/* container */}
                </div> {/* collection */}

            </main>

        </>
    )
}

export default Home
