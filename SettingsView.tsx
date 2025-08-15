import { useState } from 'react';
import { User, Palette, Bell, HelpCircle, Moon, Sun, Mail, Edit, Save, X } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { useApp } from '../../contexts/AppContext';
import { db } from '../../lib/database';

export function SettingsView() {
  const [activeTab, setActiveTab] = useState('account');
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState({
    username: '',
    email: '',
  });

  const { user, signOut, updateProfile } = useAuth();
  const { settings, setSettings } = useApp();

  const tabs = [
    { id: 'account', label: 'Account', icon: User },
    { id: 'appearance', label: 'Appearance', icon: Palette },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'help', label: 'Help', icon: HelpCircle },
  ];

  const handleStartEdit = () => {
    setEditForm({
      username: user?.username || '',
      email: user?.email || '',
    });
    setIsEditing(true);
  };

  const handleSaveEdit = async () => {
    if (!user) return;

    try {
      await updateProfile({
        username: editForm.username,
      });
      setIsEditing(false);
    } catch (error) {
      console.error('Error updating profile:', error);
    }
  };

  const handleThemeChange = async (theme: 'light' | 'dark') => {
    const newSettings = { ...settings, theme };
    setSettings(newSettings);
    
    // Apply theme to document
    document.documentElement.classList.toggle('dark', theme === 'dark');
    
    // Save to database
    if (user) {
      try {
        await db.updateUserSettings(user.id, { theme });
      } catch (error) {
        console.error('Error updating theme:', error);
      }
    }
  };

  const handleRemindersToggle = async () => {
    const newSettings = { ...settings, reminders_enabled: !settings.reminders_enabled };
    setSettings(newSettings);
    
    // Save to database
    if (user) {
      try {
        await db.updateUserSettings(user.id, { reminders_enabled: newSettings.reminders_enabled });
      } catch (error) {
        console.error('Error updating reminders:', error);
      }
    }
  };

  const handleSignOut = async () => {
    await signOut();
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <h2 className="text-2xl font-bold text-amber-800">Settings</h2>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Sidebar */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-xl border border-amber-200 overflow-hidden">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center space-x-3 px-4 py-3 text-left transition-colors ${
                    activeTab === tab.id
                      ? 'bg-amber-100 text-amber-800 border-r-2 border-amber-500'
                      : 'text-amber-600 hover:bg-amber-50'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="font-medium">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Content */}
        <div className="lg:col-span-3">
          <div className="bg-white rounded-xl p-6 border border-amber-200">
            {activeTab === 'account' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-amber-800">Account Information</h3>
                  {!isEditing ? (
                    <button
                      onClick={handleStartEdit}
                      className="flex items-center space-x-2 px-3 py-1 text-amber-600 hover:bg-amber-50 rounded-lg transition-colors"
                    >
                      <Edit className="w-4 h-4" />
                      <span>Edit</span>
                    </button>
                  ) : (
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={handleSaveEdit}
                        className="flex items-center space-x-2 px-3 py-1 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                      >
                        <Save className="w-4 h-4" />
                        <span>Save</span>
                      </button>
                      <button
                        onClick={() => setIsEditing(false)}
                        className="flex items-center space-x-2 px-3 py-1 text-amber-600 hover:bg-amber-50 rounded-lg transition-colors"
                      >
                        <X className="w-4 h-4" />
                        <span>Cancel</span>
                      </button>
                    </div>
                  )}
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-amber-800 mb-1">
                      Username
                    </label>
                    {isEditing ? (
                      <input
                        type="text"
                        value={editForm.username}
                        onChange={(e) => setEditForm({ ...editForm, username: e.target.value })}
                        className="w-full px-3 py-2 border border-amber-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-400"
                      />
                    ) : (
                      <p className="text-amber-600">{user?.username || 'Not set'}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-amber-800 mb-1">
                      Email
                    </label>
                    <p className="text-amber-600">{user?.email}</p>
                    <p className="text-xs text-amber-500 mt-1">Email cannot be changed</p>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-amber-800 mb-1">
                      Member Since
                    </label>
                    <p className="text-amber-600">
                      {user?.created_at ? new Date(user.created_at).toLocaleDateString() : 'Unknown'}
                    </p>
                  </div>
                </div>

                <div className="pt-4 border-t border-amber-200">
                  <button
                    onClick={handleSignOut}
                    className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
                  >
                    Sign Out
                  </button>
                </div>
              </div>
            )}

            {activeTab === 'appearance' && (
              <div className="space-y-6">
                <h3 className="text-lg font-semibold text-amber-800">Appearance</h3>
                
                <div>
                  <label className="block text-sm font-medium text-amber-800 mb-3">
                    Theme
                  </label>
                  <div className="grid grid-cols-2 gap-4">
                    <button
                      onClick={() => handleThemeChange('light')}
                      className={`p-4 rounded-lg border-2 transition-colors ${
                        settings.theme === 'light'
                          ? 'border-amber-500 bg-amber-50'
                          : 'border-amber-200 hover:border-amber-300'
                      }`}
                    >
                      <Sun className="w-8 h-8 mx-auto mb-2 text-amber-600" />
                      <p className="font-medium text-amber-800">Light</p>
                    </button>
                    <button
                      onClick={() => handleThemeChange('dark')}
                      className={`p-4 rounded-lg border-2 transition-colors ${
                        settings.theme === 'dark'
                          ? 'border-amber-500 bg-amber-50'
                          : 'border-amber-200 hover:border-amber-300'
                      }`}
                    >
                      <Moon className="w-8 h-8 mx-auto mb-2 text-amber-600" />
                      <p className="font-medium text-amber-800">Dark</p>
                    </button>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'notifications' && (
              <div className="space-y-6">
                <h3 className="text-lg font-semibold text-amber-800">Notifications</h3>
                
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium text-amber-800">Task Reminders</h4>
                    <p className="text-sm text-amber-600">
                      Get notified about upcoming tasks and deadlines
                    </p>
                  </div>
                  <button
                    onClick={handleRemindersToggle}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                      settings.reminders_enabled ? 'bg-amber-600' : 'bg-amber-300'
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                        settings.reminders_enabled ? 'translate-x-6' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>

                <div className="text-sm text-amber-600">
                  <p>Reminders are currently <strong>{settings.reminders_enabled ? 'enabled' : 'disabled'}</strong></p>
                </div>
              </div>
            )}

            {activeTab === 'help' && (
              <div className="space-y-6">
                <h3 className="text-lg font-semibold text-amber-800">Help & Support</h3>
                
                <div className="space-y-4">
                  <div className="p-4 bg-amber-50 rounded-lg">
                    <h4 className="font-medium text-amber-800 mb-2">Contact Support</h4>
                    <p className="text-amber-600 mb-2">
                      Need help? Reach out to our support team:
                    </p>
                    <div className="flex items-center space-x-2">
                      <Mail className="w-4 h-4 text-amber-600" />
                      <a 
                        href="mailto:abc@gmail.com" 
                        className="text-amber-700 hover:text-amber-800 font-medium"
                      >
                        abc@gmail.com
                      </a>
                    </div>
                  </div>

                  <div className="p-4 bg-amber-50 rounded-lg">
                    <h4 className="font-medium text-amber-800 mb-2">Quick Tips</h4>
                    <ul className="text-amber-600 space-y-1 text-sm">
                      <li>• Use the mood feature to organize tasks by how you're feeling</li>
                      <li>• Set specific times for tasks to get better reminders</li>
                      <li>• Use the calendar view to see all your tasks at a glance</li>
                      <li>• Share task lists with friends and family using the share feature</li>
                      <li>• Keep notes for important information and ideas</li>
                    </ul>
                  </div>

                  <div className="p-4 bg-amber-50 rounded-lg">
                    <h4 className="font-medium text-amber-800 mb-2">Database Information</h4>
                    <p className="text-amber-600 text-sm mb-2">
                      This application uses MySQL database structure. In development mode, data is stored locally.
                    </p>
                    <p className="text-amber-600 text-sm">
                      For production deployment, use the provided MySQL schema in the database folder.
                    </p>
                  </div>

                  <div className="p-4 bg-amber-50 rounded-lg">
                    <h4 className="font-medium text-amber-800 mb-2">App Version</h4>
                    <p className="text-amber-600">ZenTask v1.0.0 (MySQL Edition)</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}