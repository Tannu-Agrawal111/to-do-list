import React, { useState, useEffect } from 'react'

const NotesPage = () => {
  const [notes, setNotes] = useState(() => {
    const savedNotes = localStorage.getItem('notes');
    return savedNotes ? JSON.parse(savedNotes) : [];
  });
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  useEffect(() => {
    localStorage.setItem('notes', JSON.stringify(notes));
  }, [notes]);

  const addNote = (e) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;

    const newNote = {
      id: typeof crypto !== 'undefined' && crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(),
      title,
      content,
      createdAt: new Date().toLocaleDateString()
    };

    setNotes([newNote, ...notes]);
    setTitle('');
    setContent('');
  };

  const deleteNote = (id) => {
    setNotes(notes.filter(note => note.id !== id));
  };

  return (
    <div className="container notes-container">
      <div className="header-section">
        <h1>Notes Vault</h1>
        <p style={{ color: 'var(--text-muted)' }}>Keep your thoughts organized in one place.</p>
      </div>

      <div className="notes-layout">
        <form className="note-form" onSubmit={addNote}>
          <h3 style={{ marginBottom: '1.5rem', fontSize: '1.1rem', fontWeight: 700 }}>New Note</h3>
          <input 
            type="text" 
            placeholder="What's on your mind? (Title)" 
            className="input-main"
            style={{ width: '100%', marginBottom: '1rem', background: 'rgba(0,0,0,0.02)' }}
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <textarea 
            placeholder="Start writing..." 
            className="input-main"
            style={{ width: '100%', minHeight: '150px', marginBottom: '1.5rem', resize: 'none', background: 'rgba(0,0,0,0.02)' }}
            value={content}
            onChange={(e) => setContent(e.target.value)}
          />
          <button type="submit" className="btn-add" style={{ width: '100%', padding: '1rem' }}>
            ✨ Save Note
          </button>
        </form>

        <div className="notes-grid">
          {notes.length === 0 ? (
            <div className="empty-state" style={{ gridColumn: '1 / -1' }}>
              <p>No notes yet. Your workspace is a blank canvas!</p>
            </div>
          ) : (
            notes.map(note => (
              <div key={note.id} className="note-card">
                <div className="note-header">
                  <h3>{note.title}</h3>
                  <button className="btn-icon delete" onClick={() => deleteNote(note.id)}>🗑️</button>
                </div>
                <div className="note-body">
                  {note.content}
                </div>
                <div className="note-footer" style={{ marginTop: '1rem', paddingTop: '0.5rem', borderTop: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span className="note-date">{note.createdAt}</span>
                  <span style={{ fontSize: '0.7rem', color: 'var(--primary)', fontWeight: 600 }}>PRIVATE</span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  )
}

export default NotesPage
