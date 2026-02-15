import React, { useState, useEffect } from 'react';
import { Copy, Check, AlertCircle } from 'lucide-react';
import { Header } from './components/Header';
import { Controls } from './components/Controls';
import { HistoryPanel } from './components/HistoryPanel';
import { humanizeText } from './services/geminiService';
import { Tone, HistoryItem } from './types';

function App() {
  const [inputText, setInputText] = useState('');
  const [outputText, setOutputText] = useState('');
  const [tone, setTone] = useState<Tone>(Tone.STANDARD);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [history, setHistory] = useState<HistoryItem[]>([]);

  // Load history from local storage on mount
  useEffect(() => {
    const saved = localStorage.getItem('textflow_history');
    if (saved) {
      try {
        setHistory(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse history", e);
      }
    }
  }, []);

  const handleHumanize = async () => {
    if (!inputText.trim()) {
      setError("Please enter some text to humanize.");
      return;
    }

    setIsLoading(true);
    setError(null);
    setOutputText(''); // Clear previous output for better UX

    try {
      const result = await humanizeText(inputText, tone);
      setOutputText(result);
      
      const newItem: HistoryItem = {
        id: crypto.randomUUID(),
        original: inputText,
        result: result,
        tone: tone,
        timestamp: Date.now(),
      };

      const newHistory = [newItem, ...history].slice(0, 10); // Keep last 10
      setHistory(newHistory);
      localStorage.setItem('textflow_history', JSON.stringify(newHistory));
    } catch (err: any) {
      setError(err.message || "Something went wrong. Please check your API key.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopy = () => {
    if (!outputText) return;
    navigator.clipboard.writeText(outputText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleClear = () => {
    setInputText('');
    setOutputText('');
    setError(null);
  };

  const handleHistorySelect = (item: HistoryItem) => {
    setInputText(item.original);
    setOutputText(item.result);
    setTone(item.tone);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const wordCount = (text: string) => text.trim().split(/\s+/).filter(w => w.length > 0).length;

  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Header />

      <main className="flex-grow container mx-auto px-4 py-8 max-w-7xl">
        <div className="text-center mb-8">
          <h2 className="text-4xl font-bold text-white mb-3 tracking-tight">
            Transform <span className="text-indigo-400">AI Content</span> into Human Stories
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Bypass AI detection and improve readability with our advanced rewriting engine.
          </p>
        </div>

        <Controls 
          tone={tone} 
          setTone={setTone} 
          onHumanize={handleHumanize} 
          isLoading={isLoading} 
          onClear={handleClear}
        />

        {error && (
          <div className="mt-4 p-4 bg-red-500/10 border border-red-500/20 rounded-lg flex items-center gap-3 text-red-400 animate-fadeIn">
            <AlertCircle className="w-5 h-5 flex-shrink-0" />
            <p>{error}</p>
          </div>
        )}

        <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-6 h-[600px] lg:h-[500px]">
          {/* Input Section */}
          <div className="relative flex flex-col bg-surface rounded-xl border border-white/5 shadow-inner focus-within:ring-2 focus-within:ring-indigo-500/50 transition-all group">
            <div className="absolute top-0 left-0 w-full p-3 flex justify-between items-center text-xs text-slate-500 border-b border-white/5 bg-slate-900/50 rounded-t-xl z-10">
              <span className="uppercase font-semibold tracking-wider">Input (AI Text)</span>
              <span>{wordCount(inputText)} words</span>
            </div>
            <textarea
              className="flex-grow w-full h-full bg-transparent p-6 pt-12 resize-none outline-none text-slate-200 placeholder-slate-600 leading-relaxed custom-scrollbar"
              placeholder="Paste your AI-generated text here (ChatGPT, Claude, etc.)..."
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
            />
          </div>

          {/* Output Section */}
          <div className="relative flex flex-col bg-slate-950 rounded-xl border border-white/5 shadow-inner focus-within:ring-2 focus-within:ring-purple-500/50 transition-all">
            <div className="absolute top-0 left-0 w-full p-3 flex justify-between items-center text-xs text-slate-500 border-b border-white/5 bg-slate-900/50 rounded-t-xl z-10">
               <span className="uppercase font-semibold tracking-wider text-indigo-400">Humanized Output</span>
               <span>{wordCount(outputText)} words</span>
            </div>
            
            <div className="flex-grow w-full h-full p-6 pt-12 overflow-y-auto custom-scrollbar relative">
              {isLoading ? (
                <div className="absolute inset-0 flex flex-col items-center justify-center text-slate-500 gap-4">
                  <div className="w-12 h-12 border-4 border-indigo-500/30 border-t-indigo-500 rounded-full animate-spin"></div>
                  <p className="animate-pulse">Analyzing patterns & rewriting...</p>
                </div>
              ) : outputText ? (
                <p className="text-slate-100 leading-relaxed whitespace-pre-wrap animate-fadeIn">
                  {outputText}
                </p>
              ) : (
                <div className="flex flex-col items-center justify-center h-full text-slate-600 opacity-50">
                   <div className="w-16 h-16 rounded-2xl bg-white/5 mb-4 flex items-center justify-center">
                      <Copy className="w-8 h-8" />
                   </div>
                   <p>Result will appear here</p>
                </div>
              )}
            </div>

            {/* Copy Action */}
            {outputText && !isLoading && (
              <div className="absolute bottom-4 right-4">
                <button
                  onClick={handleCopy}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium shadow-lg transition-all transform hover:scale-105 active:scale-95 ${
                    copied 
                      ? 'bg-green-500 text-white' 
                      : 'bg-white text-slate-900 hover:bg-slate-200'
                  }`}
                >
                  {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  {copied ? 'Copied!' : 'Copy Result'}
                </button>
              </div>
            )}
          </div>
        </div>

        <HistoryPanel history={history} onSelect={handleHistorySelect} />
      </main>

      <footer className="py-6 text-center text-slate-600 text-sm border-t border-white/5 mt-8">
        <p>&copy; {new Date().getFullYear()} TextFlow. Built with Gemini 3 & React.</p>
      </footer>
    </div>
  );
}

export default App;
