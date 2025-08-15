import { useState } from 'react';
import { X, Copy, CheckCircle, Share2 } from 'lucide-react';
import { useApp } from '../../contexts/AppContext';

interface TaskShareProps {
  taskIds: string[];
  onClose: () => void;
}

export function TaskShare({ taskIds, onClose }: TaskShareProps) {
  const [shareLink, setShareLink] = useState('');
  const [copied, setCopied] = useState(false);
  const { tasks } = useApp();

  const selectedTasks = tasks.filter(task => taskIds.includes(task.id));

  const generateShareLink = () => {
    const taskData = selectedTasks.map(task => ({
      title: task.title,
      description: task.description,
      due_date: task.due_date,
      due_time: task.due_time,
      priority: task.priority,
      completed: task.completed,
    }));

    const encodedData = btoa(JSON.stringify(taskData));
    const link = `${window.location.origin}/shared-tasks?data=${encodedData}`;
    setShareLink(link);
  };

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(shareLink);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl p-6 w-full max-w-md">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-semibold text-amber-800">Share Tasks</h3>
          <button
            onClick={onClose}
            className="p-1 text-amber-600 hover:text-amber-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-4">
          <div>
            <h4 className="font-medium text-amber-800 mb-2">Selected Tasks ({selectedTasks.length})</h4>
            <div className="max-h-32 overflow-y-auto space-y-2">
              {selectedTasks.map((task) => (
                <div key={task.id} className="p-2 bg-amber-50 rounded-lg">
                  <p className="text-sm font-medium text-amber-800">{task.title}</p>
                  <p className="text-xs text-amber-600">
                    Due: {new Date(task.due_date).toLocaleDateString()}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {!shareLink ? (
            <button
              onClick={generateShareLink}
              className="w-full flex items-center justify-center space-x-2 px-4 py-2 bg-amber-600 text-white rounded-lg hover:bg-amber-700 transition-colors"
            >
              <Share2 className="w-4 h-4" />
              <span>Generate Share Link</span>
            </button>
          ) : (
            <div className="space-y-3">
              <div>
                <label className="block text-sm font-medium text-amber-800 mb-1">
                  Share Link
                </label>
                <div className="flex space-x-2">
                  <input
                    type="text"
                    value={shareLink}
                    readOnly
                    className="flex-1 px-3 py-2 border border-amber-200 rounded-lg bg-amber-50 text-sm"
                  />
                  <button
                    onClick={copyToClipboard}
                    className={`px-3 py-2 rounded-lg transition-colors ${
                      copied 
                        ? 'bg-green-600 text-white' 
                        : 'bg-amber-600 text-white hover:bg-amber-700'
                    }`}
                  >
                    {copied ? <CheckCircle className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>
              </div>
              
              <p className="text-xs text-amber-600">
                Anyone with this link can view the selected tasks. The link contains a snapshot of the tasks at the time of sharing.
              </p>
            </div>
          )}

          <button
            onClick={onClose}
            className="w-full px-4 py-2 border border-amber-300 text-amber-700 rounded-lg hover:bg-amber-50 transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}