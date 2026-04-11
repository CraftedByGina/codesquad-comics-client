
import { useEffect, useState } from "react"
import booksData from "/data/books.js"

const Update = () => {
    const id = "60174b79-508b-41e8-b0a8-081027b25a35"
    const [book, setBook] = useState({})

    useEffect(() => {
        const foundBook = booksData.find((currentBook) => currentBook._id === id)
        setBook(foundBook)
    }, [])

    const handleSubmit = (event) => {
        event.preventDefault()
        console.log("Update form submitHandler ran.")
        console.log(book._id)
        console.log(event.target.title.value)
        console.log(event.target.author.value)
        console.log(event.target.publisher.value)
        console.log(event.target.genre.value)
        console.log(event.target.pages.value)
        console.log(event.target.rating.value)
        console.log(event.target.synopsis.value)
    }

    return (
        <>
            <main className="container">
                <h1>Update Comic</h1>
                <form action="#" method="POST" className="update-form" onSubmit={handleSubmit}>
                    <div>
                        <label htmlFor="title">Title:</label>
                        <input type="text" id="title" name="title" value={book.title || ""} required />
                    </div>
                    <div>
                        <label htmlFor="author">Author:</label>
                        <input type="text" id="author" name="author" value={book.author || ""} required />
                    </div>
                    <div>
                        <label htmlFor="publisher">Publisher:</label>
                        <select id="publisher" name="publisher" required>
                            <option value="">Select a publisher</option>
                            <option value="BOOM! Box">BOOM! Box</option>
                            <option value="DC Comics" selected>DC Comics</option>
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
                        <input type="text" id="genre" name="genre" value="Superhero" required />
                    </div>
                    <div>
                        <label htmlFor="pages">Number of pages:</label>
                        <input type="number" id="pages" name="pages" value="32" required />
                    </div>
                    <div>
                        <label htmlFor="rating">Rating:</label>
                        <input type="number" id="rating" name="rating" min="1" max="5" value="5" required />
                    </div>
                    <div>
                        <label htmlFor="synopsis">Synopsis:</label>
                        <textarea id="synopsis" name="synopsis" rows="4"
                            cols="50" required>.</textarea>
                    </div>
                    <button type="submit">Submit</button>
                </form>
            </main>
        </>
    )
}

export default Update
