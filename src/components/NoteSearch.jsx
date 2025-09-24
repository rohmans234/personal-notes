import React from 'react';

function NoteSearch({ searchKeyword, onSearchChange }) {
  return (
    <div className="note-search">
      <input
        className="note-search__input"
        type="text"
        placeholder="Cari catatan..."
        value={searchKeyword}
        onChange={(e) => onSearchChange(e.target.value)}
      />
    </div>
  );
}

export default NoteSearch;