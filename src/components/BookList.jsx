import React from "react";
import { Edit3, Trash2 } from "lucide-react";

function BookList({ books, onDelete, onEdit }) {
  return (
    <div className="page">
      <div className="header">
        <h1>Daftar Buku</h1>
        <a href="/add" className="btn">Tambah Buku</a>
      </div>

      {books.length === 0 ? (
        <p>Tidak ada buku. Tambahkan buku terlebih dahulu.</p>
      ) : (
        books.map((book) => (
          <div key={book.id} className="card">
            <h2>{book.title}</h2>

            <p><strong>Penulis:</strong> {book.author}</p>
            <p><strong>Tahun Terbit:</strong> {book.publicationDate}</p>
            <p><strong>Penerbit:</strong> {book.publisher}</p>
            <p><strong>Deskripsi:</strong> {book.description}</p>

            <div className="actions">

              <button className="btn-edit" onClick={() => onEdit(book)}>
                <Edit3 size={18} />
                <span>Edit</span>
              </button>

              <button className="btn-delete" onClick={() => onDelete(book.id)}>
                <Trash2 size={18} />
                <span>Hapus</span>
              </button>

            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default BookList;
