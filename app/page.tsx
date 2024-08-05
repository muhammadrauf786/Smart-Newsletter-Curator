"use client";
import { useState } from 'react';
import UrlListInput from '@/components/UrlListInput';
import ToneSelector from '@/components/ToneSelector';
import MarkdownEditor from '@/components/MarkdownEditor';
import { Newspaper, Wand2, Loader2, AlertTriangle, Copy, Check } from 'lucide-react';

export default function Home() {
    const [urls, setUrls] = useState<string[]>([]);
    const [tone, setTone] = useState("Professional");
    const [content, setContent] = useState("");
    const [warnings, setWarnings] = useState<string[]>([]);
    const [loading, setLoading] = useState(false);
    const [copied, setCopied] = useState(false);

    const handleCurate = async () => {
        if (urls.length === 0) {
            alert("Please add at least one URL.");
            return;
        }

        setLoading(true);
        setWarnings([]);
        
        try {
            const res = await fetch("/api/curate", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ urls, tone }),
            });
            const data = await res.json();
            
            if (data.html) {
                setContent(data.html);
                if (data.warnings) setWarnings(data.warnings);
            } else {
                alert(data.error || "Failed to generate newsletter.");
            }
        } catch (error) {
            console.error(error);
            alert("Error connecting to AI.");
        }
        setLoading(false);
    };

    const handleCopyHtml = () => {
        navigator.clipboard.writeText(content);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <main className="min-h-screen bg-[#f1f5f9] py-12 px-4 md:px-8 font-sans flex flex-col h-screen overflow-hidden">
            <div className="max-w-[1400px] w-full mx-auto flex flex-col h-full gap-8">
                
                <header className="flex justify-between items-end shrink-0">
                    <div>
                        <div className="flex items-center gap-3 mb-2">
                            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white shadow-lg">
                                <Newspaper className="w-5 h-5" />
                            </div>
                            <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Newsletter Curator</h1>
                        </div>
                        <p className="text-slate-500 font-medium">Turn articles into a weekly digest.</p>
                    </div>

                    <button 
                        onClick={handleCurate}
                        disabled={loading || urls.length === 0}
                        className="px-6 py-3 bg-indigo-600 text-white font-bold rounded-xl flex items-center gap-2 hover:bg-indigo-700 transition-colors shadow-md disabled:opacity-50"
                    >
                        {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Wand2 className="w-5 h-5" />}
                        {loading ? 'Synthesizing...' : 'Generate Digest'}
                    </button>
                </header>

                <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-8 min-h-0">
                    
                    {/* Left Column: Config */}
                    <div className="lg:col-span-4 flex flex-col gap-6 overflow-y-auto custom-scrollbar pb-8">
                        <UrlListInput urls={urls} setUrls={setUrls} />
                        <ToneSelector selectedTone={tone} setTone={setTone} />
                        
                        {warnings.length > 0 && (
                            <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 mt-2">
                                <h4 className="flex items-center gap-2 text-amber-800 font-bold text-sm mb-2">
                                    <AlertTriangle className="w-4 h-4" /> Partial Failure
                                </h4>
                                <ul className="space-y-2">
                                    {warnings.map((w, i) => (
                                        <li key={i} className="text-xs text-amber-700">{w}</li>
                                    ))}
                                </ul>
                            </div>
                        )}
                    </div>

                    {/* Right Column: Editor */}
                    <div className="lg:col-span-8 h-full flex flex-col min-h-[500px]">
                        <div className="flex justify-end mb-3 shrink-0">
                            <button 
                                onClick={handleCopyHtml}
                                disabled={!content}
                                className="flex items-center gap-2 text-sm font-bold text-slate-500 hover:text-indigo-600 transition-colors disabled:opacity-30"
                            >
                                {copied ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
                                {copied ? 'Copied HTML!' : 'Copy Raw HTML'}
                            </button>
                        </div>
                        <div className="flex-1 min-h-0">
                            <MarkdownEditor value={content} onChange={setContent} />
                        </div>
                    </div>

                </div>

            </div>
        </main>
    );
}
