import React, { useContext } from "react";
import { BookContext } from "../context/BookContext";
import { useParams, Link } from "react-router-dom";

function BookDetails() {
  const { books } = useContext(BookContext);
  const { id } = useParams();

  const book = books.find((b) => b.id === Number(id));

  if (!book) {
    return <div>Book not found</div>;
  }

  return (
    <div>
      <h1>{book.title}</h1>
      <p>Author: {book.author}</p>
      <p>Availability: {book.status}</p>

      <Link to={`/update/${book.id}`}>Update Availability</Link>
    </div>
  );
}

export default BookDetails;

