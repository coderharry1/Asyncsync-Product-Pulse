import React, { useState } from 'react';
import { StandupUpdate, User } from '../types';
import { Button } from './Button';

interface UpdateCardProps {
  update: StandupUpdate;
  user: User;
  currentUser: User;
  onAddComment: (updateId: string, text: string) => void;
  allUsers: User[];
}

export const UpdateCard: React.FC<UpdateCardProps> = ({ update, user, currentUser, onAddComment, allUsers }) => {
  const [commentText, setCommentText] = useState('');
  const [isCommenting, setIsCommenting] = useState(false);

  const moodIcons = {
    'Great': '🤩',
    'Good': '🙂',
    'Okay': '😐',
    'Struggling': '😤',
  };

  const categoryColors = {
    'Dev': 'bg-blue-100 text-blue-800',
    'Design': 'bg-purple-100 text-purple-800',
    'Planning': 'bg-gray-100 text-gray-800',
    'Hotfix': 'bg-red-100 text-red-800',
    'Other': 'bg-yellow-100 text-yellow-800',
  };

  const handleCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    onAddComment(update.id, commentText);
    setCommentText('');
    setIsCommenting(false);
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow flex flex-col h-full">
      <div className="p-5 flex-1">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center space-x-3">
            <img 
              src={user.avatar} 
              alt={user.name} 
              className="h-10 w-10 rounded-full border border-gray-200 bg-gray-100"
            />
            <div>
              <h3 className="text-sm font-semibold text-gray-900">{user.name}</h3>
              <p className="text-xs text-gray-500">{user.role} • {new Date(update.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
             <span className={`px-2 py-0.5 rounded text-xs font-medium ${categoryColors[update.category]}`}>
               {update.category}
             </span>
             <span className="text-xl" title={`Mood: ${update.mood}`}>
               {moodIcons[update.mood]}
             </span>
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <span className="text-xs font-bold text-gray-400 uppercase tracking-wider block mb-1">Yesterday</span>
            <p className="text-sm text-gray-700 whitespace-pre-wrap">{update.yesterday}</p>
          </div>
          
          <div>
            <span className="text-xs font-bold text-primary-600 uppercase tracking-wider block mb-1">Today</span>
            <p className="text-sm text-gray-700 whitespace-pre-wrap">{update.today}</p>
          </div>

          {update.blockers && (
            <div className="bg-red-50 p-3 rounded-md border border-red-100">
              <span className="text-xs font-bold text-red-600 uppercase tracking-wider block mb-1">Blockers</span>
              <p className="text-sm text-red-800 whitespace-pre-wrap">{update.blockers}</p>
            </div>
          )}
        </div>
      </div>

      {/* Comments Section */}
      <div className="bg-gray-50 border-t border-gray-200 p-4">
        {update.comments.length > 0 && (
          <div className="space-y-3 mb-4">
            {update.comments.map(comment => {
              const commentUser = allUsers.find(u => u.id === comment.userId);
              return (
                <div key={comment.id} className="flex space-x-2">
                   <img src={commentUser?.avatar} className="w-6 h-6 rounded-full" />
                   <div className="flex-1 bg-white p-2 rounded border border-gray-200 text-xs">
                      <span className="font-semibold text-gray-900 mr-1">{commentUser?.name}:</span>
                      <span className="text-gray-700">{comment.text}</span>
                   </div>
                </div>
              );
            })}
          </div>
        )}

        {isCommenting ? (
          <form onSubmit={handleCommentSubmit} className="flex items-start space-x-2">
            <input 
              autoFocus
              type="text" 
              className="flex-1 rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 border p-2 text-sm"
              placeholder="Reply to help..."
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
            />
            <Button type="submit" className="py-1 px-3 text-xs">Post</Button>
            <button 
              type="button" 
              onClick={() => setIsCommenting(false)}
              className="text-gray-400 hover:text-gray-600 p-2"
            >
              ✕
            </button>
          </form>
        ) : (
          <button 
            onClick={() => setIsCommenting(true)}
            className="text-xs text-gray-500 hover:text-primary-600 font-medium flex items-center"
          >
            <svg className="w-4 h-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            </svg>
            {update.comments.length === 0 ? 'Add Comment' : 'Reply'}
          </button>
        )}
      </div>
    </div>
  );
};
