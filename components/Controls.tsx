import React from 'react';
import { Tone } from '../types';
import { Wand2, Loader2, RefreshCcw } from 'lucide-react';

interface ControlsProps {
  tone: Tone;
  setTone: (tone: Tone) => void;
  onHumanize: () => void;
  isLoading: boolean;
  onClear: () => void;
}

export const Controls: React.FC<ControlsProps> = ({ tone, setTone, onHumanize, isLoading, onClear }) => {
  return (
    <div className="flex flex-col sm:flex-row gap-4 items-center justify-between bg-surface p-4 rounded-xl border border-white/5 shadow-xl">
      <div className="flex items-center gap-3 w-full sm:w-auto">
        <label className="text-sm font-medium text-slate-400 whitespace-nowrap">Tone:</label>
        <div className="flex bg-slate-900 p-1 rounded-lg border border-white/10 w-full sm:w-auto overflow-x-auto">
          {Object.values(Tone).map((t) => (
            <button
              key={t}
              onClick={() => setTone(t)}
              className={`px-3 py-1.5 rounded-md text-sm font-medium transition-all whitespace-nowrap ${
                tone === t
                  ? 'bg-indigo-600 text-white shadow-lg'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <div className="flex items-center gap-3 w-full sm:w-auto">
        <button
          onClick={onClear}
          disabled={isLoading}
          className="px-4 py-2.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors flex items-center gap-2 text-sm font-medium disabled:opacity-50"
        >
          <RefreshCcw className="w-4 h-4" />
          <span className="hidden sm:inline">Clear</span>
        </button>
        <button
          onClick={onHumanize}
          disabled={isLoading}
          className="flex-1 sm:flex-none relative group overflow-hidden px-6 py-2.5 rounded-lg bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-medium shadow-lg hover:shadow-indigo-500/25 transition-all disabled:opacity-70 disabled:cursor-not-allowed"
        >
          <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
          <div className="relative flex items-center justify-center gap-2">
            {isLoading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Processing...</span>
              </>
            ) : (
              <>
                <Wand2 className="w-4 h-4" />
                <span>Humanize Text</span>
              </>
            )}
          </div>
        </button>
      </div>
    </div>
  );
};
