import { useState, useEffect } from 'react';
import { X, FileText } from 'lucide-react';
import { useApp } from '../../contexts/AppContext';
import { Note } from '../../types';

interface NoteFormProps {
  note?: Note | null;
  onClose: () => void;
}

export function NoteForm({ note, onClose }: NoteFormProps) {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  const { addNote, updateNote } = useApp();

  useEffect(() => {
    if (note) {
      setTitle(note.title);
      setContent(note.content);
    }
  }, [note]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (note) {
      updateNote(note.id, { title, content });
    } else {
      addNote({
        user_id: '1', // This would come from auth context
        title,
        content,
      });
    }
    
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-semibold text-amber-800 flex items-center space-x-2">
            <FileText className="w-5 h-5" />
            <span>{note ? 'Edit Note' : 'Add New Note'}</span>
          </h3>
          <button
            onClick={onClose}
            className="p-1 text-amber-600 hover:text-amber-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-amber-800 mb-1">
              Title *
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-3 py-2 border border-amber-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-400"
              placeholder="Enter note title..."
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-amber-800 mb-1">
              Content *
            </label>
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              rows={12}
              className="w-full px-3 py-2 border border-amber-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-400"
              placeholder="Write your note content here..."
              required
            />
          </div>

          <div className="flex space-x-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 border border-amber-300 text-amber-700 rounded-lg hover:bg-amber-50 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-2 bg-amber-600 text-white rounded-lg hover:bg-amber-700 transition-colors"
            >
              {note ? 'Update' : 'Create'} Note
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}