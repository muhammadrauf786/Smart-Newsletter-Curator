"use client";
import React from 'react';
import dynamic from 'next/dynamic';
import 'react-quill/dist/quill.snow.css';

const ReactQuill = dynamic(() => import('react-quill'), { 
    ssr: false,
    loading: () => <div className="h-64 flex items-center justify-center text-slate-400 bg-slate-50 rounded-xl border border-slate-200">Loading Editor...</div>
});

interface MarkdownEditorProps {
    value: string;
    onChange: (value: string) => void;
}

export default function MarkdownEditor({ value, onChange }: MarkdownEditorProps) {
    const modules = {
        toolbar: [
            [{ 'header': [1, 2, 3, false] }],
            ['bold', 'italic', 'underline', 'strike'],
            [{ 'list': 'ordered'}, { 'list': 'bullet' }],
            ['link', 'blockquote'],
            ['clean']
        ],
    };

    return (
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden h-full flex flex-col">
            {/* ReactQuill creates its own toolbar and container */}
            <div className="flex-1 overflow-hidden editor-container">
                <ReactQuill 
                    theme="snow" 
                    value={value} 
                    onChange={onChange}
                    modules={modules}
                    className="h-full flex flex-col"
                />
            </div>
            <style jsx global>{\`
                .editor-container .quill {
                    display: flex;
                    flex-direction: column;
                    height: 100%;
                }
                .editor-container .ql-toolbar {
                    border: none !important;
                    border-bottom: 1px solid #e2e8f0 !important;
                    background: #f8fafc;
                }
                .editor-container .ql-container {
                    border: none !important;
                    flex: 1;
                    overflow-y: auto;
                    font-size: 16px;
                    font-family: inherit;
                }
                .editor-container .ql-editor {
                    padding: 2rem;
                    min-height: 400px;
                }
            \`}</style>
        </div>
    );
}
