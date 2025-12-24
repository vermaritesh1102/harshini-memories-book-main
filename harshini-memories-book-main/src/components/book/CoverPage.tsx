import { memo } from 'react';
import coverImage from '@/assets/harshini-cover.jpeg';

export const CoverPage = memo(function CoverPage() {
  return (
    <div className="h-full flex flex-col items-center justify-center text-center relative overflow-hidden">
      {/* Background with cover image */}
      <div className="absolute inset-0">
        <img 
          src={coverImage} 
          alt="" 
          className="w-full h-full object-cover opacity-20 blur-sm"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-book-page/80 via-book-page/95 to-book-page" />
      </div>
      
      {/* Content */}
      <div className="relative z-10 space-y-8 animate-fade-in-up">
        {/* Decorative top element */}
        <div className="flex items-center justify-center gap-4">
          <div className="w-16 h-px bg-book-gold/40" />
          <div className="w-2 h-2 rotate-45 border border-book-gold/40" />
          <div className="w-16 h-px bg-book-gold/40" />
        </div>
        
        {/* Title */}
        <div className="space-y-2">
          <p className="font-body text-sm text-book-page-foreground/50 tracking-[0.3em] uppercase">
            A University Memory Book
          </p>
          <h1 className="font-display text-6xl md:text-7xl font-bold text-book-page-foreground tracking-wide">
            Harshini
          </h1>
        </div>
        
        {/* Decorative divider */}
        <div className="w-32 h-px bg-gradient-to-r from-transparent via-book-gold to-transparent mx-auto" />
        
        {/* Subtitle */}
        <p className="font-display text-xl text-book-page-foreground/70 italic max-w-xs">
          Eight Semesters of Memories, Moments, and Everything In Between
        </p>
        
        {/* Author */}
        <div className="pt-12 space-y-2">
          <p className="font-body text-sm text-book-page-foreground/40 tracking-widest uppercase">
            Written By
          </p>
          <p className="font-display text-2xl text-book-page-foreground">
            Ritesh Verma
          </p>
        </div>
        
        {/* Decorative bottom element */}
        <div className="pt-8 flex items-center justify-center gap-4">
          <div className="w-8 h-px bg-book-gold/30" />
          <div className="w-1.5 h-1.5 rounded-full bg-book-gold/40" />
          <div className="w-8 h-px bg-book-gold/30" />
        </div>
      </div>
    </div>
  );
});
