import React, { useContext } from "react";
import { BookContext } from "../context/BookContext";
import { Link } from "react-router-dom";

function BookList() {
  const { books } = useContext(BookContext);

  return (
    <div>
      <h1>Books</h1>
      <ul>
        {books.map((book) => (
          <li key={book.id}>
            <Link to={`/book/${book.id}`}>
              {book.title} 
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default BookList;














