import { useState, useEffect } from 'react';
import { Calendar, Clock, CheckCircle, TrendingUp, AlertCircle } from 'lucide-react';
import { useApp } from '../../contexts/AppContext';

export function DashboardView() {
  const [currentTime, setCurrentTime] = useState(new Date());
  const { tasks, notes } = useApp();

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const completedTasks = tasks.filter(task => task.completed);
  const pendingTasks = tasks.filter(task => !task.completed);
  const todayTasks = tasks.filter(task => {
    const taskDate = new Date(task.due_date);
    const today = new Date();
    return taskDate.toDateString() === today.toDateString();
  });

  const upcomingTasks = tasks.filter(task => {
    const taskDate = new Date(task.due_date);
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return taskDate <= tomorrow && !task.completed;
  });

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-amber-500 to-orange-500 rounded-xl p-6 text-white">
        <h2 className="text-2xl font-bold mb-2">Welcome to ZenTask</h2>
        <p className="text-amber-100">Stay organized and productive with your personalized task manager</p>
      </div>

      {/* Time and Date */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl p-6 border border-amber-200">
          <div className="flex items-center space-x-3 mb-4">
            <Clock className="w-6 h-6 text-amber-600" />
            <h3 className="text-lg font-semibold text-amber-800">Current Time</h3>
          </div>
          <div className="text-3xl font-bold text-amber-800 mb-2">
            {currentTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
          </div>
          <div className="text-amber-600">
            {currentTime.toLocaleDateString([], { 
              weekday: 'long', 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric' 
            })}
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 border border-amber-200">
          <div className="flex items-center space-x-3 mb-4">
            <Calendar className="w-6 h-6 text-amber-600" />
            <h3 className="text-lg font-semibold text-amber-800">Today's Tasks</h3>
          </div>
          <div className="text-3xl font-bold text-amber-800 mb-2">
            {todayTasks.length}
          </div>
          <div className="text-amber-600">
            {todayTasks.filter(t => t.completed).length} completed
          </div>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl p-4 border border-amber-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-amber-600 text-sm">Total Tasks</p>
              <p className="text-2xl font-bold text-amber-800">{tasks.length}</p>
            </div>
            <TrendingUp className="w-8 h-8 text-amber-500" />
          </div>
        </div>

        <div className="bg-white rounded-xl p-4 border border-amber-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-green-600 text-sm">Completed</p>
              <p className="text-2xl font-bold text-green-800">{completedTasks.length}</p>
            </div>
            <CheckCircle className="w-8 h-8 text-green-500" />
          </div>
        </div>

        <div className="bg-white rounded-xl p-4 border border-amber-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-blue-600 text-sm">Pending</p>
              <p className="text-2xl font-bold text-blue-800">{pendingTasks.length}</p>
            </div>
            <AlertCircle className="w-8 h-8 text-blue-500" />
          </div>
        </div>

        <div className="bg-white rounded-xl p-4 border border-amber-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-purple-600 text-sm">Notes</p>
              <p className="text-2xl font-bold text-purple-800">{notes.length}</p>
            </div>
            <TrendingUp className="w-8 h-8 text-purple-500" />
          </div>
        </div>
      </div>

      {/* Upcoming Tasks */}
      {upcomingTasks.length > 0 && (
        <div className="bg-white rounded-xl p-6 border border-amber-200">
          <h3 className="text-lg font-semibold text-amber-800 mb-4">Upcoming Tasks</h3>
          <div className="space-y-3">
            {upcomingTasks.slice(0, 5).map((task) => (
              <div key={task.id} className="flex items-center space-x-3 p-3 bg-amber-50 rounded-lg">
                <div className={`w-3 h-3 rounded-full ${
                  task.priority === 'high' ? 'bg-red-500' :
                  task.priority === 'medium' ? 'bg-yellow-500' : 'bg-green-500'
                }`} />
                <div className="flex-1">
                  <p className="font-medium text-amber-800">{task.title}</p>
                  <p className="text-sm text-amber-600">
                    Due: {new Date(task.due_date).toLocaleDateString()}
                    {task.due_time && ` at ${task.due_time}`}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Quick Calendar */}
      <div className="bg-white rounded-xl p-6 border border-amber-200">
        <h3 className="text-lg font-semibold text-amber-800 mb-4">Quick Calendar</h3>
        <div className="grid grid-cols-7 gap-1 text-center text-sm">
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
            <div key={day} className="p-2 font-semibold text-amber-600">
              {day}
            </div>
          ))}
          {Array.from({ length: 35 }, (_, i) => {
            const date = new Date();
            const firstDay = new Date(date.getFullYear(), date.getMonth(), 1);
            const startDate = new Date(firstDay);
            startDate.setDate(startDate.getDate() - firstDay.getDay() + i);
            
            const isCurrentMonth = startDate.getMonth() === date.getMonth();
            const isToday = startDate.toDateString() === date.toDateString();
            const hasTask = tasks.some(task => 
              new Date(task.due_date).toDateString() === startDate.toDateString()
            );

            return (
              <div
                key={i}
                className={`p-2 rounded ${
                  isToday ? 'bg-amber-500 text-white' :
                  hasTask ? 'bg-amber-100 text-amber-800' :
                  isCurrentMonth ? 'text-amber-800 hover:bg-amber-50' :
                  'text-amber-300'
                }`}
              >
                {startDate.getDate()}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}