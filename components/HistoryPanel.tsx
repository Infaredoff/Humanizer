import React from 'react';
import { HistoryItem } from '../types';
import { Clock, ArrowRight, Copy, Check } from 'lucide-react';

interface HistoryPanelProps {
  history: HistoryItem[];
  onSelect: (item: HistoryItem) => void;
}

export const HistoryPanel: React.FC<HistoryPanelProps> = ({ history, onSelect }) => {
  if (history.length === 0) return null;

  return (
    <div className="mt-12 max-w-7xl mx-auto">
      <div className="flex items-center gap-2 mb-4 text-slate-400">
        <Clock className="w-5 h-5" />
        <h2 className="text-lg font-semibold text-white">Recent Generations</h2>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {history.map((item) => (
          <div 
            key={item.id}
            onClick={() => onSelect(item)}
            className="group bg-surface p-4 rounded-xl border border-white/5 hover:border-indigo-500/30 hover:bg-slate-800 transition-all cursor-pointer"
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-medium px-2 py-1 rounded-full bg-slate-900 text-indigo-400 border border-indigo-500/20">
                {item.tone}
              </span>
              <span className="text-xs text-slate-500">
                {new Date(item.timestamp).toLocaleDateString()}
              </span>
            </div>
            <div className="flex gap-2 items-center text-sm text-slate-300 mb-2">
              <p className="line-clamp-1 opacity-60 w-1/2">{item.original}</p>
              <ArrowRight className="w-3 h-3 text-slate-600 flex-shrink-0" />
              <p className="line-clamp-1 font-medium text-slate-100 w-1/2">{item.result}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
