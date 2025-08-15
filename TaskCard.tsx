import { Edit, Trash2, Clock, Calendar, Flag, Check, Square } from 'lucide-react';
import { Task } from '../../types';

interface TaskCardProps {
  task: Task;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
  onToggleComplete: (id: string) => void;
  onToggleSelect: (id: string) => void;
  isSelected: boolean;
}

export function TaskCard({ 
  task, 
  onEdit, 
  onDelete, 
  onToggleComplete, 
  onToggleSelect, 
  isSelected 
}: TaskCardProps) {
  const priorityColors = {
    high: 'bg-red-100 text-red-800 border-red-200',
    medium: 'bg-yellow-100 text-yellow-800 border-yellow-200',
    low: 'bg-green-100 text-green-800 border-green-200',
  };

  const moodEmojis = {
    happy: '😊',
    sad: '😢',
    anger: '😠',
  };

  return (
    <div className={`bg-white rounded-xl p-4 border-2 transition-all hover:shadow-lg ${
      task.completed ? 'opacity-60' : ''
    } ${isSelected ? 'border-blue-300 bg-blue-50' : 'border-amber-200'}`}>
      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center space-x-2">
          <button
            onClick={() => onToggleSelect(task.id)}
            className="text-blue-500 hover:text-blue-700"
          >
            {isSelected ? <Check className="w-5 h-5" /> : <Square className="w-5 h-5" />}
          </button>
          <button
            onClick={() => onToggleComplete(task.id)}
            className={`p-1 rounded-full transition-colors ${
              task.completed 
                ? 'text-green-600 hover:text-green-700' 
                : 'text-amber-400 hover:text-amber-600'
            }`}
          >
            <Check className="w-5 h-5" />
          </button>
        </div>
        
        <div className="flex items-center space-x-1">
          <button
            onClick={() => onEdit(task)}
            className="p-1 text-amber-600 hover:text-amber-800 transition-colors"
          >
            <Edit className="w-4 h-4" />
          </button>
          <button
            onClick={() => onDelete(task.id)}
            className="p-1 text-red-600 hover:text-red-800 transition-colors"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Title and Description */}
      <div className="mb-3">
        <h3 className={`font-semibold text-amber-800 mb-1 ${
          task.completed ? 'line-through' : ''
        }`}>
          {task.title}
        </h3>
        {task.description && (
          <p className="text-sm text-amber-600 line-clamp-2">
            {task.description}
          </p>
        )}
      </div>

      {/* Priority and Mood */}
      <div className="flex items-center space-x-2 mb-3">
        <span className={`px-2 py-1 text-xs font-semibold rounded-full border ${
          priorityColors[task.priority]
        }`}>
          <Flag className="w-3 h-3 inline mr-1" />
          {task.priority.charAt(0).toUpperCase() + task.priority.slice(1)}
        </span>
        {task.mood && (
          <span className="text-lg">
            {moodEmojis[task.mood]}
          </span>
        )}
      </div>

      {/* Date and Time */}
      <div className="space-y-1 text-sm text-amber-600">
        <div className="flex items-center space-x-1">
          <Calendar className="w-4 h-4" />
          <span>{new Date(task.due_date).toLocaleDateString()}</span>
        </div>
        {task.due_time && (
          <div className="flex items-center space-x-1">
            <Clock className="w-4 h-4" />
            <span>{task.due_time}</span>
          </div>
        )}
      </div>
    </div>
  );
}