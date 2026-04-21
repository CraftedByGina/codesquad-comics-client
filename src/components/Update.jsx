
import { useEffect, useState } from "react"
import { useParams, useNavigate } from "react-router-dom";

const Update = () => {
    const { bookId } = useParams();
    const navigate = useNavigate();
    const [book, setBook] = useState({})

    const handleInputChange = (event) => {
        const { name, value } = event.target
        setBook((prevBook) => ({
            ...prevBook,
            [name]: value,
        }))
    }

    useEffect(() => {
        fetch(`https://course-project-codesquad-comics-server.onrender.com/api/books/${bookId}`, {
            method: "GET",
        })
            .then((response) => response.json())
            .then((responseData) => {
                console.log(responseData)
                setBook(responseData?.data?.book || {})
            })
            .catch((error) => {
                console.log(error)
            })
    }, [bookId])

    const handleSubmit = (event) => {
        event.preventDefault()

        const body = {
            title: event.target.title.value,
            author: event.target.author.value,
            publisher: event.target.publisher.value,
            genre: event.target.genre.value,
            pages: event.target.pages.value,
            rating: event.target.rating.value,
            synopsis: event.target.synopsis.value,
        }

        fetch(`https://course-project-codesquad-comics-server.onrender.com/api/books/update/${bookId}`, {
            method: "PUT",
            body: JSON.stringify(body),
        })
            .then((response) => response.json())
            .then((responseData) => {
                console.log(responseData)
                setBook(responseData?.data?.book || book)
                navigate("/admin")
            })
            .catch((error) => {
                console.log(error)
            })
    }

    return (
        <>
            <main className="container">
                <h1>Update Comic</h1>
                <form action="#" method="POST" className="update-form" onSubmit={handleSubmit}>
                    <div>
                        <label htmlFor="title">Title:</label>
                        <input type="text" id="title" name="title" value={book.title || ""} onChange={handleInputChange} required />
                    </div>
                    <div>
                        <label htmlFor="author">Author:</label>
                        <input type="text" id="author" name="author" value={book.author || ""} onChange={handleInputChange} required />
                    </div>
                    <div>
                        <label htmlFor="publisher">Publisher:</label>
                        <select id="publisher" name="publisher" value={book.publisher || ""} onChange={handleInputChange} required>
                            <option value="">Select a publisher</option>
                            <option value="BOOM! Box">BOOM! Box</option>
                            <option value="DC Comics">DC Comics</option>
                            <option value="Harry N. Abrams">Harry N. Abrams</option>
                            <option value="Icon Books">Icon Books</option>
                            <option value="Image Comics">Image Comics</option>
                            <option value="Marvel">Marvel</option>
                            <option value="Simon & Schuster">Simon & Schuster</option>
                            <option value="Top Shelf Productions">Top Shelf Productions</option>
                            <option value="VIZ Media LLC">VIZ Media LLC</option>
                        </select>
                    </div>
                    <div>
                        <label htmlFor="genre">Genre:</label>
                        <input type="text" id="genre" name="genre" value={book.genre || ""} onChange={handleInputChange} required />
                    </div>
                    <div>
                        <label htmlFor="pages">Number of pages:</label>
                        <input type="number" id="pages" name="pages" value={book.pages || ""} onChange={handleInputChange} required />
                    </div>
                    <div>
                        <label htmlFor="rating">Rating:</label>
                        <input type="number" id="rating" name="rating" min="1" max="5" value={book.rating || ""} onChange={handleInputChange} required />
                    </div>
                    <div>
                        <label htmlFor="synopsis">Synopsis:</label>
                        <textarea id="synopsis" name="synopsis" rows="4"
                            cols="50" value={book.synopsis || ""} onChange={handleInputChange} required></textarea>
                    </div>
                    <button type="submit">Submit</button>
                </form>
            </main>
        </>
    )
}

export default Update
