"use client";
import React from 'react';
import CopyButton from './CopyButton';

interface CommitOption {
    title: string;
    description: string;
}

interface CommitOptionsProps {
    options: CommitOption[];
    prDescription: string;
}

export default function CommitOptions({ options, prDescription }: CommitOptionsProps) {
    if (!options.length) return null;

    return (
        <div className="flex flex-col gap-6 h-full overflow-y-auto custom-scrollbar pr-2">
            
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
                <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-500"></span> Conventional Commits
                </h3>
                <div className="space-y-4">
                    {options.map((opt, i) => (
                        <div key={i} className="p-4 bg-slate-50 border border-slate-200 rounded-xl relative group">
                            <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                                <CopyButton text={\`\${opt.title}\\n\\n\${opt.description}\`} />
                            </div>
                            <p className="font-mono text-sm font-bold text-indigo-700 mb-2 pr-8">{opt.title}</p>
                            <p className="text-sm text-slate-600">{opt.description}</p>
                        </div>
                    ))}
                </div>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 flex-1">
                <div className="flex items-center justify-between mb-4">
                    <h3 className="font-bold text-slate-800 flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-blue-500"></span> PR Description
                    </h3>
                    <CopyButton text={prDescription} />
                </div>
                <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl">
                    <pre className="text-sm text-slate-700 whitespace-pre-wrap font-sans leading-relaxed">
                        {prDescription}
                    </pre>
                </div>
            </div>

        </div>
    );
}
