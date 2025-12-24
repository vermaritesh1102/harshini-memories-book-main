import { memo, useState } from 'react';

interface AuthorNotePageProps {
  content: string;
  onContentChange: (content: string) => void;
}

export const AuthorNotePage = memo(function AuthorNotePage({ 
  content, 
  onContentChange 
}: AuthorNotePageProps) {
  const [isEditing, setIsEditing] = useState(false);

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="text-center mb-8 space-y-4">
        <div className="flex items-center justify-center gap-4">
          <div className="w-12 h-px bg-book-gold/30" />
          <span className="font-display text-sm text-book-page-foreground/50 tracking-[0.2em] uppercase">
            From the Author
          </span>
          <div className="w-12 h-px bg-book-gold/30" />
        </div>
        
        <h2 className="font-display text-3xl md:text-4xl text-book-page-foreground">
          Author's Note
        </h2>
        
        <div className="w-16 h-px bg-gradient-to-r from-transparent via-book-gold/50 to-transparent mx-auto" />
      </div>
      
      {/* Content area */}
      <div className="flex-1 relative">
        {isEditing ? (
          <textarea
            value={content}
            onChange={(e) => onContentChange(e.target.value)}
            onBlur={() => setIsEditing(false)}
            autoFocus
            placeholder="Write your personal note to the readers here... Share why you created this book, what it means to you, and what you hope readers will take away from these memories."
            className="w-full h-full p-4 font-body text-lg leading-relaxed text-book-page-foreground bg-transparent border border-book-gold/20 rounded-lg focus:border-book-gold/40 focus:outline-none resize-none placeholder:text-book-page-foreground/30 placeholder:italic"
          />
        ) : (
          <div 
            onClick={() => setIsEditing(true)}
            className="h-full p-4 cursor-text group"
          >
            {content ? (
              <p className="font-body text-lg leading-relaxed text-book-page-foreground whitespace-pre-wrap">
                {content}
              </p>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-center space-y-4 opacity-50 group-hover:opacity-70 transition-opacity">
                <div className="w-12 h-12 rounded-full border-2 border-dashed border-book-page-foreground/30 flex items-center justify-center">
                  <span className="text-2xl text-book-page-foreground/40">✎</span>
                </div>
                <p className="font-body text-book-page-foreground/50 italic max-w-sm">
                  Click here to write your personal note to the readers...
                </p>
                <p className="font-body text-sm text-book-page-foreground/30">
                  Share why you created this book and what it means to you
                </p>
              </div>
            )}
          </div>
        )}
      </div>
      
      {/* Signature area */}
      <div className="mt-8 text-right">
        <p className="font-display text-lg text-book-page-foreground/60 italic">
          — Ritesh Verma
        </p>
      </div>
    </div>
  );
});
