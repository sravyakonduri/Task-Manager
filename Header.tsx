import { useState } from 'react';
import { User, Bell, BookOpen, Settings, Menu, X } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { useApp } from '../../contexts/AppContext';

interface HeaderProps {
  currentView: string;
  onViewChange: (view: string) => void;
  onShowProfile: () => void;
  onShowNotifications: () => void;
  onShowGuidelines: () => void;
}

export function Header({ 
  currentView, 
  onViewChange, 
  onShowProfile, 
  onShowNotifications, 
  onShowGuidelines 
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { user } = useAuth();
  const { tasks } = useApp();

  const pendingTasks = tasks.filter(task => !task.completed);
  const upcomingTasks = tasks.filter(task => {
    const taskDate = new Date(task.due_date);
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return taskDate <= tomorrow && !task.completed;
  });

  const navItems = [
    { id: 'dashboard', label: 'Dashboard' },
    { id: 'tasks', label: 'Tasks' },
    { id: 'calendar', label: 'Calendar' },
    { id: 'notes', label: 'Notes' },
    { id: 'mood', label: 'Mood' },
    { id: 'settings', label: 'Settings' },
  ];

  return (
    <>
      <header className="bg-white border-b border-amber-200 px-4 py-3 lg:px-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <h1 className="text-2xl font-bold text-amber-800">ZenTask</h1>
            
            {/* Desktop Navigation */}
            <nav className="hidden lg:flex space-x-1">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => onViewChange(item.id)}
                  className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                    currentView === item.id
                      ? 'bg-amber-100 text-amber-800'
                      : 'text-amber-600 hover:bg-amber-50 hover:text-amber-800'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </nav>
          </div>

          <div className="flex items-center space-x-2">
            {/* Action Icons */}
            <button
              onClick={onShowProfile}
              className="p-2 text-amber-600 hover:bg-amber-50 rounded-lg transition-colors"
              title="Profile"
            >
              <User className="w-5 h-5" />
            </button>
            
            <button
              onClick={onShowNotifications}
              className="relative p-2 text-amber-600 hover:bg-amber-50 rounded-lg transition-colors"
              title="Notifications"
            >
              <Bell className="w-5 h-5" />
              {upcomingTasks.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {upcomingTasks.length}
                </span>
              )}
            </button>
            
            <button
              onClick={onShowGuidelines}
              className="p-2 text-amber-600 hover:bg-amber-50 rounded-lg transition-colors"
              title="Guidelines"
            >
              <BookOpen className="w-5 h-5" />
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-amber-600 hover:bg-amber-50 rounded-lg transition-colors"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-amber-200 px-4 py-3">
          <nav className="space-y-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  onViewChange(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`w-full text-left px-4 py-2 rounded-lg font-medium transition-colors ${
                  currentView === item.id
                    ? 'bg-amber-100 text-amber-800'
                    : 'text-amber-600 hover:bg-amber-50 hover:text-amber-800'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>
        </div>
      )}
    </>
  );
}