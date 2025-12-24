import { memo, useState, useRef } from 'react';
import { Memory } from '@/types/book';

interface MemoryPageProps {
  memory: Memory;
  semesterTitle: string;
  onUpdate: (updates: Partial<{ title: string; content: string; quote: string }>) => void;
}

export const MemoryPage = memo(function MemoryPage({ 
  memory, 
  semesterTitle,
  onUpdate 
}: MemoryPageProps) {
  const [editingField, setEditingField] = useState<'title' | 'content' | 'quote' | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="mb-6 space-y-4">
        {/* Semester reference */}
        <p className="font-body text-xs text-book-page-foreground/40 tracking-widest uppercase">
          {semesterTitle}
        </p>
        
        {/* Title - Editable */}
        {editingField === 'title' ? (
          <input
            type="text"
            value={memory.title}
            onChange={(e) => onUpdate({ title: e.target.value })}
            onBlur={() => setEditingField(null)}
            onKeyDown={(e) => e.key === 'Enter' && setEditingField(null)}
            autoFocus
            className="w-full font-display text-2xl md:text-3xl text-book-page-foreground bg-transparent border-b border-book-gold/40 focus:border-book-gold focus:outline-none pb-2"
          />
        ) : (
          <h2 
            onClick={() => setEditingField('title')}
            className="font-display text-2xl md:text-3xl text-book-page-foreground cursor-text hover:text-book-gold/80 transition-colors"
          >
            {memory.title || 'Click to add title...'}
          </h2>
        )}
        
        <div className="w-12 h-px bg-gradient-to-r from-book-gold/50 to-transparent" />
      </div>
      
      {/* Quote - Optional */}
      <div className="mb-6">
        {editingField === 'quote' ? (
          <input
            type="text"
            value={memory.quote || ''}
            onChange={(e) => onUpdate({ quote: e.target.value })}
            onBlur={() => setEditingField(null)}
            onKeyDown={(e) => e.key === 'Enter' && setEditingField(null)}
            autoFocus
            placeholder="Add an opening quote..."
            className="w-full font-display text-lg italic text-book-page-foreground/70 bg-transparent border-b border-book-gold/20 focus:border-book-gold/40 focus:outline-none pb-2 placeholder:text-book-page-foreground/30"
          />
        ) : (
          <p 
            onClick={() => setEditingField('quote')}
            className="font-display text-lg italic text-book-page-foreground/60 cursor-text hover:text-book-gold/60 transition-colors border-l-2 border-book-gold/30 pl-4"
          >
            {memory.quote || (
              <span className="text-book-page-foreground/30">
                Click to add an opening quote...
              </span>
            )}
          </p>
        )}
      </div>
      
      {/* Content - Main writing area */}
      <div className="flex-1 relative">
        {editingField === 'content' ? (
          <textarea
            value={memory.content}
            onChange={(e) => onUpdate({ content: e.target.value })}
            onBlur={() => setEditingField(null)}
            autoFocus
            placeholder="Write your memory here... Let the words flow naturally, capturing every detail, emotion, and moment that made this memory special to you."
            className="w-full h-full font-body text-lg leading-relaxed text-book-page-foreground bg-transparent border border-book-gold/20 rounded-lg p-4 focus:border-book-gold/40 focus:outline-none resize-none placeholder:text-book-page-foreground/30 placeholder:italic"
          />
        ) : (
          <div 
            onClick={() => setEditingField('content')}
            className="h-full cursor-text group"
          >
            {memory.content ? (
              <p className="font-body text-lg leading-relaxed text-book-page-foreground whitespace-pre-wrap">
                {memory.content}
              </p>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-center space-y-4 opacity-40 group-hover:opacity-60 transition-opacity py-12">
                <div className="space-y-2">
                  <div className="w-16 h-16 rounded-full border-2 border-dashed border-book-page-foreground/30 flex items-center justify-center mx-auto">
                    <span className="text-3xl text-book-page-foreground/40">✎</span>
                  </div>
                  <p className="font-body text-book-page-foreground/60 italic max-w-sm">
                    Click here to write your memory...
                  </p>
                  <p className="font-body text-sm text-book-page-foreground/40">
                    Let the words flow naturally, capturing every detail and emotion
                  </p>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
      
      {/* Media section */}
      <div className="mt-6 pt-4 border-t border-book-page-foreground/10">
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*,video/*"
          className="hidden"
        />
        <button
          onClick={() => fileInputRef.current?.click()}
          className="flex items-center gap-2 text-book-page-foreground/40 hover:text-book-gold/70 transition-colors font-body text-sm"
        >
          <span className="text-lg">📷</span>
          <span>Add photos or videos to this memory</span>
        </button>
      </div>
    </div>
  );
});
