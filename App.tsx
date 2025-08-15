import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './hooks/useAuth';
import { AppProvider } from './contexts/AppContext';
import { LoginForm } from './components/Auth/LoginForm';
import { Header } from './components/Dashboard/Header';
import { DashboardView } from './components/Dashboard/DashboardView';
import { TasksView } from './components/Tasks/TasksView';
import { CalendarView } from './components/Calendar/CalendarView';
import { NotesView } from './components/Notes/NotesView';
import { MoodView } from './components/Mood/MoodView';
import { SettingsView } from './components/Settings/SettingsView';
import { ProfileModal } from './components/Modals/ProfileModal';
import { NotificationModal } from './components/Modals/NotificationModal';
import { GuidelinesModal } from './components/Modals/GuidelinesModal';

function AppContent() {
  const [currentView, setCurrentView] = useState('dashboard');
  const [showProfile, setShowProfile] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showGuidelines, setShowGuidelines] = useState(false);

  const renderView = () => {
    switch (currentView) {
      case 'dashboard':
        return <DashboardView />;
      case 'tasks':
        return <TasksView />;
      case 'calendar':
        return <CalendarView />;
      case 'notes':
        return <NotesView />;
      case 'mood':
        return <MoodView />;
      case 'settings':
        return <SettingsView />;
      default:
        return <DashboardView />;
    }
  };

  return (
    <div className="min-h-screen bg-amber-25">
      <Header 
        currentView={currentView}
        onViewChange={setCurrentView}
        onShowProfile={() => setShowProfile(true)}
        onShowNotifications={() => setShowNotifications(true)}
        onShowGuidelines={() => setShowGuidelines(true)}
      />
      
      <main className="p-4 lg:p-6">
        {renderView()}
      </main>

      {/* Modals */}
      {showProfile && (
        <ProfileModal onClose={() => setShowProfile(false)} />
      )}
      
      {showNotifications && (
        <NotificationModal onClose={() => setShowNotifications(false)} />
      )}
      
      {showGuidelines && (
        <GuidelinesModal onClose={() => setShowGuidelines(false)} />
      )}
    </div>
  );
}

function App() {
  const [isSignUp, setIsSignUp] = useState(false);
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-amber-600 mx-auto mb-4"></div>
          <p className="text-amber-600">Loading ZenTask...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <Router>
        <Routes>
          <Route 
            path="/" 
            element={
              <LoginForm 
                isSignUp={isSignUp} 
                onToggleMode={() => setIsSignUp(!isSignUp)} 
              />
            } 
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    );
  }

  return (
    <Router>
      <AppProvider>
        <Routes>
          <Route path="/" element={<AppContent />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AppProvider>
    </Router>
  );
}

export default App;