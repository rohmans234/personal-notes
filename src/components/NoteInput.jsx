import React, { useState } from 'react';

function NoteInput({ addNote }) {
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const maxTitleLength = 50;
  const remainingChars = maxTitleLength - title.length;

  const handleTitleChange = (e) => {
    if (e.target.value.length <= maxTitleLength) {
      setTitle(e.target.value);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (title.trim() === '' || body.trim() === '') {
      return;
    }
    addNote({ title, body });
    setTitle('');
    setBody('');
  };

  return (
    <div className="note-input">
      <h2>Buat Catatan</h2>
      <form onSubmit={handleSubmit}>
        <p className="note-input__title__char-limit">
          Sisa karakter: {remainingChars}
        </p>
        <input
          className="note-input__title"
          type="text"
          placeholder="Masukkan judul..."
          value={title}
          onChange={handleTitleChange}
          required
        />
        <textarea
          className="note-input__body"
          placeholder="Tuliskan catatanmu di sini..."
          value={body}
          onChange={(e) => setBody(e.target.value)}
          required
        ></textarea>
        <button type="submit">Buat</button>
      </form>
    </div>
  );
}

export default NoteInput;