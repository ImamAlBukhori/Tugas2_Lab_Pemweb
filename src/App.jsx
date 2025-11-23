import React, { useState } from "react";
import { Routes, Route, Link } from "react-router-dom";
import BookForm from "./components/BookForm";
import BookList from "./components/BookList";
import initialBooks from "./data/dummyBooks";

export default function App() {
  const [books, setBooks] = useState(initialBooks);
  const [editingBook, setEditingBook] = useState(null);

  function addBook(book) {
    setBooks((prev) => [...prev, { ...book, id: Date.now().toString() }]);
  }

  function updateBook(updated) {
    setBooks((prev) =>
      prev.map((b) => (b.id === updated.id ? updated : b))
    );
    setEditingBook(null);
  }

  function deleteBook(id) {
    setBooks((prev) => prev.filter((b) => b.id !== id));
  }

  return (
    <div className="app">
      <header className="header">
        <div className="header-inner">
          <h1>Book Manager</h1>
          <p className="subtitle">Manage your book collection</p>
        </div>
        <nav className="nav">
          <Link to="/" className="nav-link">Home</Link>
        </nav>
      </header>

      <main className="container">
        <Routes>
          <Route
            path="/"
            element={
              <div className="grid">
                <div className="card form-card">
                  <h2>{editingBook ? "Edit Book" : "Add New Book"}</h2>
                  <BookForm
                    onSubmit={editingBook ? updateBook : addBook}
                    initial={editingBook}
                    submitText={editingBook ? "Update Book" : "Add Book"}
                    onCancel={() => setEditingBook(null)}
                  />
                </div>

                <div className="card list-card">
                  <BookList
                    books={books}
                    onDelete={deleteBook}
                    onEdit={(book) => setEditingBook(book)}
                  />
                </div>
              </div>
            }
          />
        </Routes>
      </main>
    </div>
  );
}
