"use client";
import React from 'react';
import { GitCompare } from 'lucide-react';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';

interface DiffInputProps {
    value: string;
    onChange: (val: string) => void;
}

export default function DiffInput({ value, onChange }: DiffInputProps) {
    return (
        <div className="flex flex-col h-full bg-[#1e1e1e] rounded-2xl shadow-xl border border-slate-700 overflow-hidden">
            <div className="p-4 border-b border-slate-700 bg-[#252526] flex items-center gap-2">
                <GitCompare className="w-5 h-5 text-blue-400" />
                <h3 className="font-bold text-slate-200">Raw Git Diff</h3>
            </div>
            
            <div className="flex-1 relative">
                {/* Invisible textarea for input */}
                <textarea
                    value={value}
                    onChange={e => onChange(e.target.value)}
                    placeholder="Run 'git diff' in your terminal and paste the output here..."
                    className="absolute inset-0 w-full h-full p-4 bg-transparent text-transparent caret-white resize-none focus:outline-none font-mono text-sm leading-relaxed custom-scrollbar z-10"
                    spellCheck={false}
                />
                
                {/* Syntax highlighted background */}
                <div className="absolute inset-0 pointer-events-none custom-scrollbar overflow-hidden">
                    <SyntaxHighlighter 
                        language="diff" 
                        style={vscDarkPlus}
                        customStyle={{ margin: 0, padding: '1rem', background: 'transparent', fontSize: '0.875rem', height: '100%' }}
                    >
                        {value || " "}
                    </SyntaxHighlighter>
                </div>
            </div>
        </div>
    );
}
