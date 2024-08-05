"use client";
import React from 'react';
import { Settings } from 'lucide-react';

const TONES = [
    { id: 'professional', label: 'Professional' },
    { id: 'casual', label: 'Casual & Friendly' },
    { id: 'tech_bro', label: 'Tech Bro / Hype' },
    { id: 'academic', label: 'Academic & Deep' },
    { id: 'witty', label: 'Witty & Sarcastic' },
];

interface ToneSelectorProps {
    selectedTone: string;
    setTone: (tone: string) => void;
}

export default function ToneSelector({ selectedTone, setTone }: ToneSelectorProps) {
    return (
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 mt-6">
            <h3 className="text-sm font-bold text-slate-800 uppercase tracking-widest mb-4 flex items-center gap-2">
                <Settings className="w-4 h-4 text-indigo-500" /> Editorial Tone
            </h3>
            
            <div className="flex flex-wrap gap-2">
                {TONES.map(tone => (
                    <button
                        key={tone.id}
                        onClick={() => setTone(tone.label)}
                        className={\`px-4 py-2 rounded-lg text-sm font-medium transition-all \${
                            selectedTone === tone.label 
                                ? 'bg-indigo-100 text-indigo-700 ring-2 ring-indigo-500 ring-offset-1' 
                                : 'bg-slate-50 text-slate-600 hover:bg-slate-100 border border-slate-200'
                        }\`}
                    >
                        {tone.label}
                    </button>
                ))}
            </div>
        </div>
    );
}
