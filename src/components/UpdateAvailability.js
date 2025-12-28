import React, { useContext, useState } from "react";
import { BookContext } from "../context/BookContext";
import { useParams, useNavigate } from "react-router-dom";

function UpdateAvailability() {
  const { books, updateAvailability } = useContext(BookContext);
  const { id } = useParams();
  const navigate = useNavigate();

  const book = books.find((b) => b.id === Number(id));
  const [status, setStatus] = useState(book?.status || 'Available');

  if (!book) {
    return <div>Book not found</div>;
  }

  return (
    <div>
      <h1>{book.title}</h1>

      <select
        value={status}
        onChange={(e) => setStatus(e.target.value)}
      >
        <option value="Available">Available</option>
        <option value="Checked Out">Checked Out</option>
      </select>

      <button
        onClick={() => {
          updateAvailability(book.id, status);
          navigate(`/book/${book.id}`);
        }}
      >
        Update Availability
      </button>

      <button onClick={() => navigate(`/book/${book.id}`)}>
        Back to Book
      </button>
    </div>
  );
}

export default UpdateAvailability;











