import { useState } from 'react';
import { Smile, Frown, Zap, RotateCcw } from 'lucide-react';
import { useApp } from '../../contexts/AppContext';
import { MoodType } from '../../types';
import { TaskCard } from '../Tasks/TaskCard';

export function MoodView() {
  const [selectedMood, setSelectedMood] = useState<MoodType | null>(null);
  const { tasks, currentMood, setCurrentMood, updateTask, deleteTask } = useApp();

  const moodOptions = [
    { 
      type: 'happy' as MoodType, 
      label: 'Happy', 
      emoji: '😊',
      icon: Smile,
      color: 'bg-green-100 text-green-800 border-green-200 hover:bg-green-200',
      activeColor: 'bg-green-500 text-white'
    },
    { 
      type: 'sad' as MoodType, 
      label: 'Sad', 
      emoji: '😢',
      icon: Frown,
      color: 'bg-blue-100 text-blue-800 border-blue-200 hover:bg-blue-200',
      activeColor: 'bg-blue-500 text-white'
    },
    { 
      type: 'anger' as MoodType, 
      label: 'Anger', 
      emoji: '😠',
      icon: Zap,
      color: 'bg-red-100 text-red-800 border-red-200 hover:bg-red-200',
      activeColor: 'bg-red-500 text-white'
    },
  ];

  const handleMoodSelect = (mood: MoodType) => {
    setCurrentMood(mood);
    setSelectedMood(mood);
  };

  const handleClearMood = () => {
    setCurrentMood(null);
    setSelectedMood(null);
  };

  const filteredTasks = selectedMood || currentMood 
    ? tasks.filter(task => task.mood === (selectedMood || currentMood))
    : tasks;

  const handleToggleComplete = (taskId: string) => {
    const task = tasks.find(t => t.id === taskId);
    if (task) {
      updateTask(taskId, { completed: !task.completed });
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <h2 className="text-2xl font-bold text-amber-800 mb-2">Mood Tracker</h2>
        <p className="text-amber-600">
          How are you feeling today? Select your mood to see related tasks.
        </p>
      </div>

      {/* Current Mood Display */}
      {currentMood && (
        <div className="bg-white rounded-xl p-4 border border-amber-200 text-center">
          <p className="text-amber-600 mb-2">Current Mood</p>
          <div className="text-4xl mb-2">
            {moodOptions.find(m => m.type === currentMood)?.emoji}
          </div>
          <p className="text-lg font-semibold text-amber-800">
            {moodOptions.find(m => m.type === currentMood)?.label}
          </p>
        </div>
      )}

      {/* Mood Selector */}
      <div className="bg-white rounded-xl p-6 border border-amber-200">
        <h3 className="text-lg font-semibold text-amber-800 mb-4 text-center">
          Select Your Mood
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {moodOptions.map((mood) => {
            const Icon = mood.icon;
            const isActive = (selectedMood || currentMood) === mood.type;
            
            return (
              <button
                key={mood.type}
                onClick={() => handleMoodSelect(mood.type)}
                className={`p-6 rounded-xl border-2 transition-all text-center ${
                  isActive ? mood.activeColor : mood.color
                }`}
              >
                <div className="text-4xl mb-2">{mood.emoji}</div>
                <div className="flex items-center justify-center space-x-2 mb-2">
                  <Icon className="w-5 h-5" />
                  <span className="font-semibold">{mood.label}</span>
                </div>
                <p className="text-sm opacity-75">
                  {mood.type === 'happy' && 'Feeling great and productive!'}
                  {mood.type === 'sad' && 'Take it easy and be kind to yourself'}
                  {mood.type === 'anger' && 'Channel your energy into action'}
                </p>
              </button>
            );
          })}
        </div>

        <div className="text-center mt-4">
          <button
            onClick={handleClearMood}
            className="flex items-center space-x-2 mx-auto px-4 py-2 text-amber-600 hover:bg-amber-50 rounded-lg transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Clear Mood Filter</span>
          </button>
        </div>
      </div>

      {/* Mood-Based Tasks */}
      <div className="bg-white rounded-xl p-6 border border-amber-200">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-amber-800">
            {selectedMood || currentMood 
              ? `${moodOptions.find(m => m.type === (selectedMood || currentMood))?.label} Tasks`
              : 'All Tasks'
            }
          </h3>
          <span className="text-sm text-amber-600">
            {filteredTasks.length} task{filteredTasks.length !== 1 ? 's' : ''}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredTasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onEdit={() => {}}
              onDelete={deleteTask}
              onToggleComplete={handleToggleComplete}
              onToggleSelect={() => {}}
              isSelected={false}
            />
          ))}
        </div>

        {filteredTasks.length === 0 && (
          <div className="text-center py-8">
            <div className="text-6xl mb-4">
              {selectedMood || currentMood 
                ? moodOptions.find(m => m.type === (selectedMood || currentMood))?.emoji
                : '🎯'
              }
            </div>
            <h3 className="text-lg font-semibold text-amber-800 mb-2">
              No tasks found
            </h3>
            <p className="text-amber-600">
              {selectedMood || currentMood 
                ? `No tasks associated with your ${moodOptions.find(m => m.type === (selectedMood || currentMood))?.label.toLowerCase()} mood yet.`
                : 'Start by creating tasks and assigning moods to them.'
              }
            </p>
          </div>
        )}
      </div>

      {/* Mood Insights */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {moodOptions.map((mood) => {
          const moodTasks = tasks.filter(task => task.mood === mood.type);
          const completedMoodTasks = moodTasks.filter(task => task.completed);
          
          return (
            <div key={mood.type} className="bg-white rounded-xl p-4 border border-amber-200">
              <div className="flex items-center space-x-2 mb-2">
                <span className="text-2xl">{mood.emoji}</span>
                <h4 className="font-semibold text-amber-800">{mood.label}</h4>
              </div>
              <div className="text-sm text-amber-600">
                <p>{moodTasks.length} total tasks</p>
                <p>{completedMoodTasks.length} completed</p>
                {moodTasks.length > 0 && (
                  <div className="mt-2">
                    <div className="bg-amber-100 rounded-full h-2">
                      <div 
                        className="bg-amber-500 rounded-full h-2 transition-all"
                        style={{ width: `${(completedMoodTasks.length / moodTasks.length) * 100}%` }}
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}