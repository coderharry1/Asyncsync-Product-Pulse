import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import { User, StandupUpdate, TeamSummary, Mood, UpdateCategory } from './types';
import { Button } from './components/Button';
import { CheckInForm } from './components/CheckInForm';
import { UpdateCard } from './components/UpdateCard';
import { EmptyState } from './components/EmptyState';
import { TeamPulse } from './components/TeamPulse';
import { generateTeamSummary } from './services/geminiService';

// Mock Data
const MOCK_USERS: User[] = [
  { id: 'u1', name: 'Alice Chen', role: 'Product Manager', avatar: 'https://picsum.photos/200/200?random=1' },
  { id: 'u2', name: 'Bob Smith', role: 'Engineer', avatar: 'https://picsum.photos/200/200?random=2' },
  { id: 'u3', name: 'Charlie Kim', role: 'Designer', avatar: 'https://picsum.photos/200/200?random=3' },
  { id: 'u4', name: 'Diana Prince', role: 'Engineer', avatar: 'https://picsum.photos/200/200?random=4' },
];

const INITIAL_UPDATES: StandupUpdate[] = [
    {
        id: 'up1',
        userId: 'u2',
        date: new Date().toISOString().split('T')[0],
        timestamp: Date.now() - 1000000,
        yesterday: "Refactored the authentication service to support OAuth2.",
        today: "Writing unit tests for the auth service and updating documentation.",
        blockers: "",
        mood: 'Good',
        category: 'Dev',
        comments: []
    },
    {
        id: 'up2',
        userId: 'u4',
        date: new Date().toISOString().split('T')[0],
        timestamp: Date.now() - 500000,
        yesterday: "Investigated the latency issue on the checkout page.",
        today: "Implementing the fix for the database query bottleneck.",
        blockers: "Waiting for DevOps to provision the new read replica.",
        mood: 'Struggling',
        category: 'Hotfix',
        comments: [
            { id: 'c1', userId: 'u1', text: 'I will ping ops now.', timestamp: Date.now() - 400000 }
        ]
    }
];

// Provide a current user context for the demo
const CURRENT_USER = MOCK_USERS[0]; 

function AppContent() {
  const [updates, setUpdates] = useState<StandupUpdate[]>(INITIAL_UPDATES);
  const [isCheckingIn, setIsCheckingIn] = useState(false);
  const [summary, setSummary] = useState<TeamSummary | null>(null);
  const [isGeneratingSummary, setIsGeneratingSummary] = useState(false);
  const location = useLocation();

  // Load from local storage on mount (simple persistence)
  useEffect(() => {
    const saved = localStorage.getItem('asyncsync_updates_v2'); // bumped version key
    if (saved) {
      setUpdates(JSON.parse(saved));
    }
  }, []);

  // Save to local storage
  useEffect(() => {
    localStorage.setItem('asyncsync_updates_v2', JSON.stringify(updates));
  }, [updates]);

  const handleCheckIn = (yesterday: string, today: string, blockers: string, mood: Mood, category: UpdateCategory) => {
    const newUpdate: StandupUpdate = {
      id: Math.random().toString(36).substr(2, 9),
      userId: CURRENT_USER.id,
      date: new Date().toISOString().split('T')[0],
      timestamp: Date.now(),
      yesterday,
      today,
      blockers,
      mood,
      category,
      comments: []
    };
    
    setUpdates(prev => [newUpdate, ...prev]);
    setIsCheckingIn(false);
    // Invalidate summary when new data arrives
    setSummary(null);
  };

  const handleAddComment = (updateId: string, text: string) => {
    setUpdates(prev => prev.map(u => {
        if (u.id === updateId) {
            return {
                ...u,
                comments: [
                    ...u.comments, 
                    { 
                        id: Math.random().toString(36).substr(2, 9),
                        userId: CURRENT_USER.id,
                        text,
                        timestamp: Date.now()
                    }
                ]
            };
        }
        return u;
    }));
  };

  const handleGenerateSummary = async () => {
    setIsGeneratingSummary(true);
    try {
      const result = await generateTeamSummary(updates, MOCK_USERS);
      setSummary(result);
    } catch (e) {
      alert("Failed to generate summary. Make sure API Key is set.");
    } finally {
      setIsGeneratingSummary(false);
    }
  };

  const hasCheckedInToday = updates.some(
    u => u.userId === CURRENT_USER.id && u.date === new Date().toISOString().split('T')[0]
  );

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="bg-primary-600 rounded-md p-1.5">
               <svg className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
               </svg>
            </div>
            <span className="text-xl font-bold text-gray-900 tracking-tight">AsyncSync</span>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="hidden sm:flex items-center space-x-2 text-sm text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
               <img src={CURRENT_USER.avatar} alt="Me" className="w-5 h-5 rounded-full" />
               <span>{CURRENT_USER.name}</span>
            </div>
            {!isCheckingIn && !hasCheckedInToday && (
              <Button onClick={() => setIsCheckingIn(true)}>Check In</Button>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Check In Overlay / Mode */}
        {isCheckingIn ? (
          <div className="animate-fade-in-up">
            <div className="mb-6">
                <button 
                    onClick={() => setIsCheckingIn(false)}
                    className="text-sm text-gray-500 hover:text-gray-900 flex items-center"
                >
                    ← Back to Dashboard
                </button>
            </div>
            <CheckInForm onSubmit={handleCheckIn} onCancel={() => setIsCheckingIn(false)} />
          </div>
        ) : (
          <div className="space-y-8">
            
            {/* AI Pulse Section */}
            <section>
                <TeamPulse 
                    summary={summary} 
                    loading={isGeneratingSummary} 
                    onGenerate={handleGenerateSummary}
                    hasUpdates={updates.length > 0}
                />
            </section>

            {/* Updates Feed */}
            <section>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-bold text-gray-900">Today's Updates</h2>
                <span className="text-sm text-gray-500">{updates.length} updates</span>
              </div>

              {updates.length === 0 ? (
                <EmptyState 
                  title="No updates yet" 
                  description="Be the first to share what you're working on today."
                  action={<Button onClick={() => setIsCheckingIn(true)}>Check In Now</Button>}
                />
              ) : (
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-2">
                  {updates.map(update => (
                    <UpdateCard 
                      key={update.id} 
                      update={update} 
                      user={MOCK_USERS.find(u => u.id === update.userId) || MOCK_USERS[0]}
                      currentUser={CURRENT_USER}
                      onAddComment={handleAddComment}
                      allUsers={MOCK_USERS}
                    />
                  ))}
                </div>
              )}
            </section>
          </div>
        )}
      </main>
    </div>
  );
}

export default function App() {
  return (
    <HashRouter>
      <AppContent />
    </HashRouter>
  );
}
