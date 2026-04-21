import { useEffect, useState } from "react"

const Home = () => {
    const [books, setBooks] = useState([])

    useEffect(() => {
        const getBooks = () => {
            fetch("https://course-project-codesquad-comics-server.onrender.com/api/books", {
                method: "GET",
            })
                .then((response) => response.json())
                .then((responseData) => {
                    setBooks(responseData.data.books)
                })
                .catch((error) => {
                    console.log(error)
                })
        }

        getBooks()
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
                            {books.map((book) => (
                                <div className="comic-card" key={book._id}>
                                    <a href={"#"}>
                                        <img src={book.imageUrl?.startsWith("http") ? book.imageUrl : `/images/${book.imageUrl}`} alt={book.title} />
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
