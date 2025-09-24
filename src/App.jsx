import React, { useState } from 'react';
import { initialData } from './utils/initialData';
import NoteInput from './components/NoteInput';
import NoteList from './components/NoteList';
import NoteSearch from './components/NoteSearch';

function App() {
  const [notes, setNotes] = useState(initialData());
  const [searchKeyword, setSearchKeyword] = useState('');

  const handleDeleteNote = (id) => {
    setNotes(notes.filter((note) => note.id !== id));
  };

  const handleAddNote = ({ title, body }) => {
    const newNote = {
      id: +new Date(),
      title,
      body,
      archived: false,
      createdAt: new Date().toISOString(),
    };
    setNotes([...notes, newNote]);
  };

  const handleArchiveNote = (id) => {
    setNotes(notes.map((note) =>
      note.id === id ? { ...note, archived: !note.archived } : note
    ));
  };

  const filteredNotes = notes.filter((note) =>
    note.title.toLowerCase().includes(searchKeyword.toLowerCase())
  );

  const activeNotes = filteredNotes.filter((note) => !note.archived);
  const archivedNotes = filteredNotes.filter((note) => note.archived);

  return (
    <div className="app-container">
      <header className="note-app__header">
        <h1>Aplikasi Catatan</h1>
      </header>
      <main className="note-app__body">
        <NoteSearch searchKeyword={searchKeyword} onSearchChange={setSearchKeyword} />
        <NoteInput addNote={handleAddNote} />
        
        <h2>Catatan Aktif</h2>
        <NoteList notes={activeNotes} onDelete={handleDeleteNote} onArchive={handleArchiveNote} />

        <h2>Arsip</h2>
        <NoteList notes={archivedNotes} onDelete={handleDeleteNote} onArchive={handleArchiveNote} />
      </main>
    </div>
  );
}

export default App;