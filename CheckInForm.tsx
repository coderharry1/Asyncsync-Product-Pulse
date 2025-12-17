import React, { useState } from 'react';
import { Button } from './Button';
import { Mood, UpdateCategory } from '../types';

interface CheckInFormProps {
  onSubmit: (yesterday: string, today: string, blockers: string, mood: Mood, category: UpdateCategory) => void;
  onCancel: () => void;
}

export const CheckInForm: React.FC<CheckInFormProps> = ({ onSubmit, onCancel }) => {
  const [yesterday, setYesterday] = useState('');
  const [today, setToday] = useState('');
  const [blockers, setBlockers] = useState('');
  const [mood, setMood] = useState<Mood>('Good');
  const [category, setCategory] = useState<UpdateCategory>('Dev');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!yesterday.trim() || !today.trim()) return;
    onSubmit(yesterday, today, blockers, mood, category);
  };

  const moods: { value: Mood; label: string; icon: string }[] = [
    { value: 'Great', label: 'Great', icon: '🤩' },
    { value: 'Good', label: 'Good', icon: '🙂' },
    { value: 'Okay', label: 'Okay', icon: '😐' },
    { value: 'Struggling', label: 'Struggling', icon: '😤' },
  ];

  const categories: UpdateCategory[] = ['Dev', 'Design', 'Planning', 'Hotfix', 'Other'];

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-lg border border-gray-200 overflow-hidden max-w-2xl mx-auto">
      <div className="px-6 py-4 border-b border-gray-200 bg-gray-50 flex justify-between items-center">
        <h2 className="text-lg font-medium text-gray-900">Daily Check-in</h2>
        <span className="text-xs text-gray-500">
            {new Date().toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' })}
        </span>
      </div>
      
      <div className="p-6 space-y-6">
        
        {/* Mood & Category Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
             <label className="block text-sm font-medium text-gray-700 mb-2">How are you feeling?</label>
             <div className="flex space-x-2">
                {moods.map((m) => (
                  <button
                    key={m.value}
                    type="button"
                    onClick={() => setMood(m.value)}
                    className={`flex-1 flex flex-col items-center justify-center p-2 rounded-md border text-xs transition-all ${
                      mood === m.value 
                        ? 'border-primary-500 bg-primary-50 text-primary-700 ring-1 ring-primary-500' 
                        : 'border-gray-200 hover:bg-gray-50 text-gray-600'
                    }`}
                  >
                    <span className="text-xl mb-1">{m.icon}</span>
                    {m.label}
                  </button>
                ))}
             </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Primary Focus</label>
            <select 
              value={category}
              onChange={(e) => setCategory(e.target.value as UpdateCategory)}
              className="w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 border p-2.5 text-sm"
            >
              {categories.map(c => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            What did you achieve yesterday?
          </label>
          <textarea
            required
            rows={3}
            className="w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 border p-3 text-sm"
            placeholder="- Completed API endpoint for auth&#10;- Fixed bug #421"
            value={yesterday}
            onChange={(e) => setYesterday(e.target.value)}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            What is your focus for today?
          </label>
          <textarea
            required
            rows={3}
            className="w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 border p-3 text-sm"
            placeholder="- Integrating frontend with new API&#10;- Code review for Sarah"
            value={today}
            onChange={(e) => setToday(e.target.value)}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Any blockers or impediments? <span className="text-gray-400 font-normal">(Optional)</span>
          </label>
          <textarea
            rows={2}
            className="w-full rounded-md border-gray-300 shadow-sm focus:border-red-500 focus:ring-red-500 border p-3 text-sm"
            placeholder="Waiting on design assets..."
            value={blockers}
            onChange={(e) => setBlockers(e.target.value)}
          />
        </div>
      </div>

      <div className="px-6 py-4 bg-gray-50 flex justify-end space-x-3">
        <Button type="button" variant="secondary" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit">
          Post Update
        </Button>
      </div>
    </form>
  );
};
