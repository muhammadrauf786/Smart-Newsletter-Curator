"use client";
import React, { useState } from 'react';
import { Plus, X, Link } from 'lucide-react';

interface UrlListInputProps {
    urls: string[];
    setUrls: (urls: string[]) => void;
}

export default function UrlListInput({ urls, setUrls }: UrlListInputProps) {
    const [currentUrl, setCurrentUrl] = useState("");

    const handleAdd = () => {
        if (currentUrl.trim() && isValidUrl(currentUrl) && urls.length < 5) {
            setUrls([...urls, currentUrl.trim()]);
            setCurrentUrl("");
        }
    };

    const handleRemove = (index: number) => {
        setUrls(urls.filter((_, i) => i !== index));
    };

    const isValidUrl = (string: string) => {
        try {
            new URL(string);
            return true;
        } catch (_) {
            return false;  
        }
    };

    return (
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
            <h3 className="text-sm font-bold text-slate-800 uppercase tracking-widest mb-4 flex items-center gap-2">
                <Link className="w-4 h-4 text-indigo-500" /> Source Links (Max 5)
            </h3>
            
            <div className="flex gap-2 mb-4">
                <input 
                    type="url"
                    value={currentUrl}
                    onChange={e => setCurrentUrl(e.target.value)}
                    onKeyDown={e => e.key === 'Enter' && handleAdd()}
                    placeholder="https://example.com/article"
                    disabled={urls.length >= 5}
                    className="flex-1 px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-slate-700 text-sm disabled:opacity-50"
                />
                <button 
                    onClick={handleAdd}
                    disabled={!currentUrl.trim() || urls.length >= 5}
                    className="px-4 py-2 bg-slate-900 text-white rounded-lg hover:bg-slate-800 transition-colors disabled:opacity-50 flex items-center gap-1 text-sm font-medium"
                >
                    <Plus className="w-4 h-4" /> Add
                </button>
            </div>

            <ul className="space-y-2">
                {urls.map((url, i) => (
                    <li key={i} className="flex items-center justify-between px-3 py-2 bg-slate-50 border border-slate-100 rounded-lg text-sm group">
                        <span className="text-slate-600 truncate mr-4">{url}</span>
                        <button 
                            onClick={() => handleRemove(i)}
                            className="text-slate-400 hover:text-rose-500 transition-colors"
                        >
                            <X className="w-4 h-4" />
                        </button>
                    </li>
                ))}
            </ul>
            
            {urls.length === 0 && (
                <p className="text-xs text-slate-400 mt-2 text-center py-4">No URLs added yet. Add sources to build your newsletter.</p>
            )}
        </div>
    );
}
