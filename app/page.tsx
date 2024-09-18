"use client";
import { useState } from 'react';
import DiffInput from '@/components/DiffInput';
import CommitOptions from '@/components/CommitOptions';
import { GitBranch, Loader2, Sparkles } from 'lucide-react';

export default function Home() {
    const [diff, setDiff] = useState("");
    const [result, setResult] = useState<{ options: any[], prDescription: string } | null>(null);
    const [loading, setLoading] = useState(false);

    const handleGenerate = async () => {
        if (!diff.trim()) return;
        setLoading(true);
        setResult(null);
        
        try {
            const res = await fetch("/api/generate", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ diff }),
            });
            const data = await res.json();
            
            if (data.options) {
                setResult(data);
            } else {
                alert(data.error || "Failed to generate commits.");
            }
        } catch (error) {
            console.error(error);
            alert("Error communicating with AI.");
        }
        setLoading(false);
    };

    return (
        <main className="min-h-screen bg-slate-100 font-sans flex flex-col h-screen overflow-hidden">
            <div className="flex-1 p-4 md:p-8 flex flex-col min-h-0 max-w-[1600px] mx-auto w-full gap-6">
                
                <header className="flex justify-between items-end shrink-0">
                    <div>
                        <div className="flex items-center gap-3 mb-2">
                            <div className="w-12 h-12 bg-[#1e1e1e] rounded-xl flex items-center justify-center text-white shadow-lg border border-slate-700">
                                <GitBranch className="w-6 h-6 text-blue-400" />
                            </div>
                            <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Smart Commits</h1>
                        </div>
                        <p className="text-slate-500 font-medium">Generate Conventional Commits from git diffs.</p>
                    </div>

                    <button 
                        onClick={handleGenerate}
                        disabled={loading || !diff.trim()}
                        className="px-8 py-3.5 bg-blue-600 text-white font-bold rounded-xl flex items-center gap-2 hover:bg-blue-700 transition-colors shadow-lg shadow-blue-600/20 disabled:opacity-50"
                    >
                        {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Sparkles className="w-5 h-5" />}
                        {loading ? 'Analyzing Diff...' : 'Generate Messages'}
                    </button>
                </header>

                <div className="flex-1 grid grid-cols-1 lg:grid-cols-2 gap-8 min-h-0">
                    
                    {/* Left Column: Input */}
                    <div className="h-full">
                        <DiffInput value={diff} onChange={setDiff} />
                    </div>

                    {/* Right Column: Output */}
                    <div className="h-full bg-slate-50/50 rounded-2xl border border-slate-200/60 p-4">
                        {loading ? (
                            <div className="h-full flex flex-col items-center justify-center text-slate-400 gap-4">
                                <Loader2 className="w-10 h-10 animate-spin text-blue-500" />
                                <p className="font-medium">Reading code changes...</p>
                            </div>
                        ) : result ? (
                            <CommitOptions options={result.options} prDescription={result.prDescription} />
                        ) : (
                            <div className="h-full flex flex-col items-center justify-center text-slate-400 text-center px-8">
                                <GitBranch className="w-16 h-16 mb-4 opacity-20" />
                                <h3 className="font-bold text-slate-500 mb-2">Awaiting Diff</h3>
                                <p className="text-sm">Paste your git diff on the left and click generate to get AI-powered commit messages that follow the Conventional Commits spec.</p>
                            </div>
                        )}
                    </div>

                </div>

            </div>
        </main>
    );
}
