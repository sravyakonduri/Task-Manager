import { X, BookOpen, CheckCircle, Lightbulb, Heart } from 'lucide-react';

interface GuidelinesModalProps {
  onClose: () => void;
}

export function GuidelinesModal({ onClose }: GuidelinesModalProps) {
  const guidelines = [
    {
      icon: CheckCircle,
      title: 'Getting Started',
      content: [
        'Create your first task by clicking the "Add Task" button',
        'Set due dates and times to stay organized',
        'Use priority levels to focus on what matters most',
        'Assign moods to tasks to track your emotional state'
      ]
    },
    {
      icon: Lightbulb,
      title: 'Productivity Tips',
      content: [
        'Break large tasks into smaller, manageable ones',
        'Use the calendar view to visualize your workload',
        'Set realistic due dates to avoid overwhelm',
        'Review and update your tasks regularly'
      ]
    },
    {
      icon: Heart,
      title: 'Mood Management',
      content: [
        'Use the mood feature to track how you feel',
        'Happy mood: Focus on creative and enjoyable tasks',
        'Sad mood: Choose gentle, self-care activities',
        'Anger mood: Channel energy into productive action'
      ]
    },
    {
      icon: BookOpen,
      title: 'Organization',
      content: [
        'Use notes to capture ideas and important information',
        'Share task lists with family and friends',
        'Enable reminders to never miss important deadlines',
        'Use the search function to quickly find specific tasks'
      ]
    }
  ];

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl p-6 w-full max-w-2xl max-h-[80vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-semibold text-amber-800 flex items-center space-x-2">
            <BookOpen className="w-5 h-5" />
            <span>Guidelines</span>
          </h3>
          <button
            onClick={onClose}
            className="p-1 text-amber-600 hover:text-amber-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-6">
          <div className="text-center mb-8">
            <h4 className="text-lg font-semibold text-amber-800 mb-2">
              Welcome to ZenTask
            </h4>
            <p className="text-amber-600">
              Your personal task management companion designed to help you stay organized and mindful.
            </p>
          </div>

          {guidelines.map((section, index) => {
            const Icon = section.icon;
            return (
              <div key={index} className="bg-amber-50 rounded-lg p-4">
                <div className="flex items-center space-x-2 mb-3">
                  <Icon className="w-5 h-5 text-amber-600" />
                  <h5 className="font-semibold text-amber-800">{section.title}</h5>
                </div>
                <ul className="space-y-2 text-amber-700">
                  {section.content.map((item, itemIndex) => (
                    <li key={itemIndex} className="flex items-start space-x-2">
                      <span className="text-amber-500 mt-1">•</span>
                      <span className="text-sm">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}

          <div className="bg-gradient-to-r from-amber-500 to-orange-500 rounded-lg p-4 text-white text-center">
            <h5 className="font-semibold mb-2">Remember</h5>
            <p className="text-sm">
              The goal isn't perfection—it's progress. Take one task at a time and celebrate your achievements, no matter how small.
            </p>
          </div>
        </div>

        <button
          onClick={onClose}
          className="w-full mt-6 px-4 py-2 bg-amber-600 text-white rounded-lg hover:bg-amber-700 transition-colors"
        >
          Got it!
        </button>
      </div>
    </div>
  );
}