import React from 'react';
import { TeamSummary } from '../types';

interface TeamPulseProps {
  summary: TeamSummary | null;
  loading: boolean;
  onGenerate: () => void;
  hasUpdates: boolean;
}

export const TeamPulse: React.FC<TeamPulseProps> = ({ summary, loading, onGenerate, hasUpdates }) => {
  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow border border-primary-100 p-6 animate-pulse">
        <div className="flex items-center space-x-4 mb-4">
          <div className="h-6 w-6 bg-primary-200 rounded-full"></div>
          <div className="h-4 bg-primary-200 rounded w-1/3"></div>
        </div>
        <div className="space-y-2">
          <div className="h-4 bg-gray-200 rounded w-full"></div>
          <div className="h-4 bg-gray-200 rounded w-5/6"></div>
          <div className="h-4 bg-gray-200 rounded w-4/6"></div>
        </div>
      </div>
    );
  }

  if (!summary) {
    return (
      <div className="bg-gradient-to-r from-primary-50 to-indigo-50 rounded-lg shadow-sm border border-primary-100 p-6 flex flex-col md:flex-row items-center justify-between">
        <div className="mb-4 md:mb-0">
          <h3 className="text-lg font-semibold text-primary-900 flex items-center">
            <span className="text-xl mr-2">✨</span>
            Generate Team Pulse
          </h3>
          <p className="text-sm text-primary-700 mt-1">
            Use Gemini AI to summarize all updates, detect blockers, and gauge team velocity.
          </p>
        </div>
        <button 
          onClick={onGenerate}
          disabled={!hasUpdates}
          className="bg-white text-primary-600 hover:bg-primary-50 font-medium px-5 py-2.5 rounded-lg shadow-sm border border-primary-200 transition-all disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap"
        >
          Generate Summary
        </button>
      </div>
    );
  }

  const sentimentColor = {
    'On Track': 'bg-green-100 text-green-800 border-green-200',
    'At Risk': 'bg-yellow-100 text-yellow-800 border-yellow-200',
    'Delayed': 'bg-red-100 text-red-800 border-red-200',
  }[summary.sentiment];

  return (
    <div className="bg-white rounded-lg shadow border border-gray-200 overflow-hidden relative">
        <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-primary-500 to-purple-600"></div>
        <div className="p-6">
            <div className="flex justify-between items-start mb-4">
                <h3 className="text-lg font-semibold text-gray-900 flex items-center">
                    <span className="text-xl mr-2">⚡️</span>
                    Team Pulse
                </h3>
                <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium border ${sentimentColor}`}>
                    {summary.sentiment}
                </span>
            </div>
            
            <p className="text-gray-700 text-sm leading-relaxed mb-6">
                {summary.summary}
            </p>

            {summary.blockersDetected.length > 0 && (
                <div className="bg-red-50 rounded-md p-4 border border-red-100">
                    <h4 className="text-xs font-bold text-red-700 uppercase tracking-wider mb-2">Critical Blockers Identified</h4>
                    <ul className="list-disc list-inside text-sm text-red-800 space-y-1">
                        {summary.blockersDetected.map((b, i) => (
                            <li key={i}>{b}</li>
                        ))}
                    </ul>
                </div>
            )}
            <div className="mt-4 flex justify-between items-center border-t border-gray-100 pt-3">
                 <span className="text-xs text-gray-400">Powered by Gemini 2.5 Flash</span>
                 <button onClick={onGenerate} className="text-xs text-primary-600 hover:text-primary-800 font-medium">Refresh</button>
            </div>
        </div>
    </div>
  );
};