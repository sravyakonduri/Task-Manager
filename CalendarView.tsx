import { useState } from 'react';
import { ChevronLeft, ChevronRight, Calendar, Plus } from 'lucide-react';
import { useApp } from '../../contexts/AppContext';

export function CalendarView() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const { tasks } = useApp();

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  const firstDayOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1);
  const lastDayOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0);
  const startDate = new Date(firstDayOfMonth);
  startDate.setDate(startDate.getDate() - firstDayOfMonth.getDay());

  const navigateMonth = (direction: 'prev' | 'next') => {
    setCurrentDate(prev => {
      const newDate = new Date(prev);
      if (direction === 'prev') {
        newDate.setMonth(newDate.getMonth() - 1);
      } else {
        newDate.setMonth(newDate.getMonth() + 1);
      }
      return newDate;
    });
  };

  const getTasksForDate = (date: Date) => {
    return tasks.filter(task => {
      const taskDate = new Date(task.due_date);
      return taskDate.toDateString() === date.toDateString();
    });
  };

  const isToday = (date: Date) => {
    const today = new Date();
    return date.toDateString() === today.toDateString();
  };

  const isCurrentMonth = (date: Date) => {
    return date.getMonth() === currentDate.getMonth();
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-amber-800">Calendar</h2>
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <button
              onClick={() => navigateMonth('prev')}
              className="p-2 text-amber-600 hover:bg-amber-50 rounded-lg transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <h3 className="text-lg font-semibold text-amber-800 min-w-[180px] text-center">
              {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
            </h3>
            <button
              onClick={() => navigateMonth('next')}
              className="p-2 text-amber-600 hover:bg-amber-50 rounded-lg transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Calendar Grid */}
      <div className="bg-white rounded-xl border border-amber-200 overflow-hidden">
        {/* Days of Week Header */}
        <div className="grid grid-cols-7 bg-amber-50">
          {daysOfWeek.map((day) => (
            <div key={day} className="p-4 text-center font-semibold text-amber-800 border-r border-amber-200 last:border-r-0">
              {day}
            </div>
          ))}
        </div>

        {/* Calendar Days */}
        <div className="grid grid-cols-7">
          {Array.from({ length: 42 }, (_, i) => {
            const date = new Date(startDate);
            date.setDate(date.getDate() + i);
            const dayTasks = getTasksForDate(date);
            const isCurrentMonthDay = isCurrentMonth(date);
            const isTodayDate = isToday(date);

            return (
              <div
                key={i}
                className={`min-h-[120px] p-2 border-r border-b border-amber-200 last:border-r-0 ${
                  isCurrentMonthDay ? 'bg-white' : 'bg-amber-25'
                } ${isTodayDate ? 'bg-amber-100' : ''}`}
              >
                <div className={`text-sm font-medium mb-2 ${
                  isCurrentMonthDay ? 'text-amber-800' : 'text-amber-400'
                } ${isTodayDate ? 'text-amber-900 font-bold' : ''}`}>
                  {date.getDate()}
                </div>
                
                <div className="space-y-1">
                  {dayTasks.slice(0, 3).map((task) => (
                    <div
                      key={task.id}
                      className={`text-xs p-1 rounded truncate ${
                        task.completed 
                          ? 'bg-green-100 text-green-800' 
                          : task.priority === 'high' 
                            ? 'bg-red-100 text-red-800'
                            : task.priority === 'medium'
                              ? 'bg-yellow-100 text-yellow-800'
                              : 'bg-blue-100 text-blue-800'
                      }`}
                      title={task.title}
                    >
                      {task.title}
                    </div>
                  ))}
                  {dayTasks.length > 3 && (
                    <div className="text-xs text-amber-600 text-center">
                      +{dayTasks.length - 3} more
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Legend */}
      <div className="bg-white rounded-xl p-4 border border-amber-200">
        <h4 className="font-semibold text-amber-800 mb-3">Legend</h4>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 bg-red-100 border border-red-200 rounded"></div>
            <span className="text-amber-700">High Priority</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 bg-yellow-100 border border-yellow-200 rounded"></div>
            <span className="text-amber-700">Medium Priority</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 bg-blue-100 border border-blue-200 rounded"></div>
            <span className="text-amber-700">Low Priority</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 bg-green-100 border border-green-200 rounded"></div>
            <span className="text-amber-700">Completed</span>
          </div>
        </div>
      </div>

      {/* Upcoming Tasks */}
      <div className="bg-white rounded-xl p-6 border border-amber-200">
        <h4 className="font-semibold text-amber-800 mb-4">Upcoming Tasks</h4>
        <div className="space-y-3">
          {tasks
            .filter(task => {
              const taskDate = new Date(task.due_date);
              const today = new Date();
              const weekFromNow = new Date();
              weekFromNow.setDate(today.getDate() + 7);
              return taskDate >= today && taskDate <= weekFromNow && !task.completed;
            })
            .sort((a, b) => new Date(a.due_date).getTime() - new Date(b.due_date).getTime())
            .slice(0, 5)
            .map((task) => (
              <div key={task.id} className="flex items-center space-x-3 p-3 bg-amber-50 rounded-lg">
                <div className={`w-3 h-3 rounded-full ${
                  task.priority === 'high' ? 'bg-red-500' :
                  task.priority === 'medium' ? 'bg-yellow-500' : 'bg-green-500'
                }`} />
                <div className="flex-1">
                  <p className="font-medium text-amber-800">{task.title}</p>
                  <p className="text-sm text-amber-600">
                    {new Date(task.due_date).toLocaleDateString()}
                    {task.due_time && ` at ${task.due_time}`}
                  </p>
                </div>
              </div>
            ))}
        </div>
        {tasks.filter(task => {
          const taskDate = new Date(task.due_date);
          const today = new Date();
          const weekFromNow = new Date();
          weekFromNow.setDate(today.getDate() + 7);
          return taskDate >= today && taskDate <= weekFromNow && !task.completed;
        }).length === 0 && (
          <p className="text-amber-600 text-center py-4">No upcoming tasks</p>
        )}
      </div>
    </div>
  );
}