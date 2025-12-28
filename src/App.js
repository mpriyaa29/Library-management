import React from "react";
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import BookList from "./components/BookList";
import AddBook from "./components/AddBook";
import BookDetails from "./components/BookDetails";
import UpdateAvailability from "./components/UpdateAvailability";

function App() {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/" element={<BookList />} />
        <Route path="/add" element={<AddBook />} />
        <Route path="/book/:id" element={<BookDetails />} />
        <Route path="/update/:id" element={<UpdateAvailability />} />
      </Routes>
    </div>
  );
}

export default App;















