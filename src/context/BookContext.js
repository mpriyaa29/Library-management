import React, { createContext, useState } from "react";

export const BookContext = createContext();

export const BookProvider = ({ children }) => {
  const [books, setBooks] = useState([
    { id: 1, title: "Book One", author: "Author one", status: "Available" },
    { id: 2, title: "Book Two", author: "Author Two", status: "Available" }
  ]);

  const addBook = (book) => {
    setBooks([
      ...books,
      { ...book, id: Date.now(), status: "Available" }
    ]);
  };

  const updateAvailability = (id, status) => {
    setBooks(
      books.map((book) =>
        book.id === id ? { ...book, status } : book
      )
    );
  };

  return (
    <BookContext.Provider value={{ books, addBook, updateAvailability }}>
      {children}
    </BookContext.Provider>
  );
};












