import { X, User, Mail, Calendar, Settings } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';

interface ProfileModalProps {
  onClose: () => void;
}

export function ProfileModal({ onClose }: ProfileModalProps) {
  const { user } = useAuth();

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl p-6 w-full max-w-md">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-semibold text-amber-800">Profile</h3>
          <button
            onClick={onClose}
            className="p-1 text-amber-600 hover:text-amber-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-center mb-6">
            <div className="w-20 h-20 bg-amber-100 rounded-full flex items-center justify-center">
              <User className="w-10 h-10 text-amber-600" />
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-center space-x-3 p-3 bg-amber-50 rounded-lg">
              <User className="w-5 h-5 text-amber-600" />
              <div>
                <p className="text-sm text-amber-600">Username</p>
                <p className="font-medium text-amber-800">
                  {user?.user_metadata?.username || 'Not set'}
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-3 p-3 bg-amber-50 rounded-lg">
              <Mail className="w-5 h-5 text-amber-600" />
              <div>
                <p className="text-sm text-amber-600">Email</p>
                <p className="font-medium text-amber-800">{user?.email}</p>
              </div>
            </div>

            <div className="flex items-center space-x-3 p-3 bg-amber-50 rounded-lg">
              <Calendar className="w-5 h-5 text-amber-600" />
              <div>
                <p className="text-sm text-amber-600">Member Since</p>
                <p className="font-medium text-amber-800">
                  {user?.created_at ? new Date(user.created_at).toLocaleDateString() : 'Unknown'}
                </p>
              </div>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-full px-4 py-2 bg-amber-600 text-white rounded-lg hover:bg-amber-700 transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}