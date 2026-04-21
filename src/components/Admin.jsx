import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const Admin = () => {
    const [books, setBooks] = useState([]);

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
    }, []);

    const handleDelete = (bookId) => {
        fetch(`https://course-project-codesquad-comics-server.onrender.com/api/books/delete/${bookId}`, {
            method: "DELETE",
        })
            .then((response) => response.json())
            .then((responseData) => {
                console.log("Book deleted successfully:", responseData)
            })
            .catch((error) => {
                console.log("Error deleting book:", error)
            })
    }

    return (
        <>
            <main className="container">
                <div className="admin-div">
                    <h1>Admin Page</h1>
                    <div className="admin-add">
                        <Link to="/create">
                            <button type="button">Add New Comic</button>
                        </Link>
                    </div>
                    <table>
                        <thead>
                            <tr>
                                <th>Title</th>
                                <th>Author</th>
                                <th>Publisher</th>
                                <th>Genre</th>
                                <th>Number of Pages</th>
                                <th>Rating</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {books.map((book) => (
                                <tr key={book._id}>
                                    <td>{book.title}</td>
                                    <td>{book.author}</td>
                                    <td>{book.publisher}</td>
                                    <td>{book.genre}</td>
                                    <td>{book.pages}</td>
                                    <td>{book.rating}/5</td>
                                    <td>
                                        <Link to={`/update/${book._id}`}>
                                            <button type="button">Update</button>
                                        </Link>
                                        <button type="button" onClick={() => handleDelete(book._id)}>Delete</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </main>
        </>
    )
}


export default Admin
