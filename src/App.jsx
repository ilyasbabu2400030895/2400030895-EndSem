import { useState, useEffect } from "react";
import "./App.css";

export default function App() {
  const [notes, setNotes] = useState([]);
  const [text, setText] = useState("");
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("notes")) || [];
    setNotes(saved);
  }, []);

  const saveNotes = (newNotes) => {
    setNotes(newNotes);
    localStorage.setItem("notes", JSON.stringify(newNotes));
  };

  const addNote = () => {
    if (!text.trim()) return;
    if (editId) {
      saveNotes(notes.map(n => n.id === editId ? { ...n, text } : n));
      setEditId(null);
    } else {
      saveNotes([...notes, { id: Date.now(), text }]);
    }
    setText("");
  };

  const remove = (id) => saveNotes(notes.filter(n => n.id !== id));

  const edit = (note) => {
    setText(note.text);
    setEditId(note.id);
  };

  return (
    <div className="app">
      <h2>Student Notes</h2>

      <div className="inputBox">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Write a note..."
        />
        <button onClick={addNote}>{editId ? "Update" : "Add"}</button>
      </div>

      <ul>
        {notes.map(n => (
          <li key={n.id}>
            {n.text}
            <div>
              <button onClick={() => edit(n)}>✏️</button>
              <button onClick={() => remove(n.id)}>🗑️</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
 