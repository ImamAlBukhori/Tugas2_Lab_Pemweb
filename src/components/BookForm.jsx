import React, { useState, useEffect } from "react";

export default function BookForm({ onSubmit, initial = null, submitText = "Add Book", onCancel }) {
  const [id, setId] = useState(initial?.id || "");
  const [title, setTitle] = useState(initial?.title || "");
  const [author, setAuthor] = useState(initial?.author || "");
  const [publicationDate, setPublicationDate] = useState(initial?.publicationDate || "");
  const [publisher, setPublisher] = useState(initial?.publisher || "");
  const [description, setDescription] = useState(initial?.description || "");

  useEffect(() => {
    if (initial) {
      setId(initial.id);
      setTitle(initial.title);
      setAuthor(initial.author);
      setPublicationDate(initial.publicationDate);
      setPublisher(initial.publisher);
      setDescription(initial.description);
    }
  }, [initial]);

  function handleSubmit(e) {
    e.preventDefault();

    onSubmit({
      id,
      title,
      author,
      publicationDate,
      publisher,
      description,
    });

    if (!initial) {
      setTitle("");
      setAuthor("");
      setPublicationDate("");
      setPublisher("");
      setDescription("");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="book-form">
      <label>Title<input value={title} onChange={(e) => setTitle(e.target.value)} /></label>
      <label>Author<input value={author} onChange={(e) => setAuthor(e.target.value)} /></label>
      <label>Publication Date<input type="date" value={publicationDate} onChange={(e) => setPublicationDate(e.target.value)} /></label>
      <label>Publisher<input value={publisher} onChange={(e) => setPublisher(e.target.value)} /></label>
      <label>Description<textarea value={description} onChange={(e) => setDescription(e.target.value)} /></label>

      <div className="form-actions">
        <button className="btn primary">{submitText}</button>
        {onCancel && (
          <button type="button" className="btn ghost" onClick={onCancel}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
