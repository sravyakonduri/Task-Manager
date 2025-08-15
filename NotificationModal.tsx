import { X, Bell, Clock, Calendar, AlertTriangle } from 'lucide-react';
import { useApp } from '../../contexts/AppContext';

interface NotificationModalProps {
  onClose: () => void;
}

export function NotificationModal({ onClose }: NotificationModalProps) {
  const { tasks, settings } = useApp();

  const today = new Date();
  const tomorrow = new Date();
  tomorrow.setDate(today.getDate() + 1);

  const upcomingTasks = tasks.filter(task => {
    const taskDate = new Date(task.due_date);
    return taskDate <= tomorrow && !task.completed;
  }).sort((a, b) => new Date(a.due_date).getTime() - new Date(b.due_date).getTime());

  const overdueTasks = tasks.filter(task => {
    const taskDate = new Date(task.due_date);
    return taskDate < today && !task.completed;
  });

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl p-6 w-full max-w-md max-h-[80vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-semibold text-amber-800 flex items-center space-x-2">
            <Bell className="w-5 h-5" />
            <span>Notifications</span>
          </h3>
          <button
            onClick={onClose}
            className="p-1 text-amber-600 hover:text-amber-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {!settings.reminders_enabled && (
          <div className="mb-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
            <div className="flex items-center space-x-2">
              <AlertTriangle className="w-5 h-5 text-yellow-600" />
              <p className="text-sm text-yellow-800">
                Reminders are currently disabled. Enable them in Settings.
              </p>
            </div>
          </div>
        )}

        <div className="space-y-4">
          {/* Overdue Tasks */}
          {overdueTasks.length > 0 && (
            <div>
              <h4 className="font-semibold text-red-800 mb-2 flex items-center space-x-2">
                <AlertTriangle className="w-4 h-4" />
                <span>Overdue ({overdueTasks.length})</span>
              </h4>
              <div className="space-y-2">
                {overdueTasks.map((task) => (
                  <div key={task.id} className="p-3 bg-red-50 border border-red-200 rounded-lg">
                    <p className="font-medium text-red-800">{task.title}</p>
                    <div className="flex items-center space-x-4 text-sm text-red-600 mt-1">
                      <div className="flex items-center space-x-1">
                        <Calendar className="w-3 h-3" />
                        <span>{new Date(task.due_date).toLocaleDateString()}</span>
                      </div>
                      {task.due_time && (
                        <div className="flex items-center space-x-1">
                          <Clock className="w-3 h-3" />
                          <span>{task.due_time}</span>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Today's Tasks */}
          {tasks.filter(task => {
            const taskDate = new Date(task.due_date);
            return taskDate.toDateString() === today.toDateString() && !task.completed;
          }).length > 0 && (
            <div>
              <h4 className="font-semibold text-amber-800 mb-2 flex items-center space-x-2">
                <Calendar className="w-4 h-4" />
                <span>Due Today</span>
              </h4>
              <div className="space-y-2">
                {tasks
                  .filter(task => {
                    const taskDate = new Date(task.due_date);
                    return taskDate.toDateString() === today.toDateString() && !task.completed;
                  })
                  .map((task) => (
                    <div key={task.id} className="p-3 bg-amber-50 border border-amber-200 rounded-lg">
                      <p className="font-medium text-amber-800">{task.title}</p>
                      {task.due_time && (
                        <div className="flex items-center space-x-1 text-sm text-amber-600 mt-1">
                          <Clock className="w-3 h-3" />
                          <span>{task.due_time}</span>
                        </div>
                      )}
                    </div>
                  ))}
              </div>
            </div>
          )}

          {/* Tomorrow's Tasks */}
          {tasks.filter(task => {
            const taskDate = new Date(task.due_date);
            return taskDate.toDateString() === tomorrow.toDateString() && !task.completed;
          }).length > 0 && (
            <div>
              <h4 className="font-semibold text-blue-800 mb-2 flex items-center space-x-2">
                <Calendar className="w-4 h-4" />
                <span>Due Tomorrow</span>
              </h4>
              <div className="space-y-2">
                {tasks
                  .filter(task => {
                    const taskDate = new Date(task.due_date);
                    return taskDate.toDateString() === tomorrow.toDateString() && !task.completed;
                  })
                  .map((task) => (
                    <div key={task.id} className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                      <p className="font-medium text-blue-800">{task.title}</p>
                      {task.due_time && (
                        <div className="flex items-center space-x-1 text-sm text-blue-600 mt-1">
                          <Clock className="w-3 h-3" />
                          <span>{task.due_time}</span>
                        </div>
                      )}
                    </div>
                  ))}
              </div>
            </div>
          )}

          {upcomingTasks.length === 0 && overdueTasks.length === 0 && (
            <div className="text-center py-8">
              <Bell className="w-12 h-12 text-amber-300 mx-auto mb-3" />
              <p className="text-amber-600">No notifications at the moment</p>
              <p className="text-sm text-amber-500">You're all caught up!</p>
            </div>
          )}
        </div>

        <button
          onClick={onClose}
          className="w-full mt-6 px-4 py-2 bg-amber-600 text-white rounded-lg hover:bg-amber-700 transition-colors"
        >
          Close
        </button>
      </div>
    </div>
  );
}