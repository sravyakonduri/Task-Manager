import { useState } from 'react';
import { Plus, Search, Edit, Trash2, FileText } from 'lucide-react';
import { useApp } from '../../contexts/AppContext';
import { Note } from '../../types';
import { NoteForm } from './NoteForm';

export function NotesView() {
  const [showForm, setShowForm] = useState(false);
  const [editingNote, setEditingNote] = useState<Note | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  const { notes, deleteNote } = useApp();

  const filteredNotes = notes.filter(note =>
    note.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    note.content.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleEdit = (note: Note) => {
    setEditingNote(note);
    setShowForm(true);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <h2 className="text-2xl font-bold text-amber-800">Notes</h2>
        <button
          onClick={() => {
            setEditingNote(null);
            setShowForm(true);
          }}
          className="flex items-center space-x-2 px-4 py-2 bg-amber-600 text-white rounded-lg hover:bg-amber-700 transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>Add Note</span>
        </button>
      </div>

      {/* Search */}
      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-amber-400 w-5 h-5" />
        <input
          type="text"
          placeholder="Search notes..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-10 pr-4 py-2 border border-amber-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-400"
        />
      </div>

      {/* Notes Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredNotes.map((note) => (
          <div key={note.id} className="bg-white rounded-xl p-4 border border-amber-200 hover:shadow-lg transition-shadow">
            <div className="flex items-start justify-between mb-3">
              <h3 className="font-semibold text-amber-800 truncate flex-1">{note.title}</h3>
              <div className="flex items-center space-x-1 ml-2">
                <button
                  onClick={() => handleEdit(note)}
                  className="p-1 text-amber-600 hover:text-amber-800 transition-colors"
                >
                  <Edit className="w-4 h-4" />
                </button>
                <button
                  onClick={() => deleteNote(note.id)}
                  className="p-1 text-red-600 hover:text-red-800 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
            
            <p className="text-amber-600 text-sm line-clamp-4 mb-3">
              {note.content}
            </p>
            
            <div className="text-xs text-amber-500">
              {new Date(note.updated_at).toLocaleDateString()} at{' '}
              {new Date(note.updated_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </div>
          </div>
        ))}
      </div>

      {filteredNotes.length === 0 && (
        <div className="text-center py-12">
          <div className="text-amber-400 mb-4">
            <FileText className="w-16 h-16 mx-auto" />
          </div>
          <h3 className="text-lg font-semibold text-amber-800 mb-2">No notes found</h3>
          <p className="text-amber-600 mb-4">
            {searchTerm 
              ? 'Try adjusting your search term' 
              : 'Create your first note to get started'}
          </p>
          <button
            onClick={() => {
              setEditingNote(null);
              setShowForm(true);
            }}
            className="px-6 py-2 bg-amber-600 text-white rounded-lg hover:bg-amber-700 transition-colors"
          >
            Add Note
          </button>
        </div>
      )}

      {/* Note Form Modal */}
      {showForm && (
        <NoteForm
          note={editingNote}
          onClose={() => {
            setShowForm(false);
            setEditingNote(null);
          }}
        />
      )}
    </div>
  );
}