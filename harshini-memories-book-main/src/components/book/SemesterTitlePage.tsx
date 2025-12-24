import { memo } from 'react';
import { Semester } from '@/types/book';

interface SemesterTitlePageProps {
  semester: Semester;
}

export const SemesterTitlePage = memo(function SemesterTitlePage({ 
  semester 
}: SemesterTitlePageProps) {
  return (
    <div className="h-full flex flex-col items-center justify-center text-center relative">
      {/* Large background number */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden">
        <span className="font-display text-[20rem] font-bold text-book-page-foreground/[0.03] select-none">
          {semester.id}
        </span>
      </div>
      
      {/* Content */}
      <div className="relative z-10 space-y-8 animate-fade-in-up">
        {/* Top ornament */}
        <div className="flex items-center justify-center gap-3">
          <div className="w-2 h-2 rounded-full bg-book-gold/30" />
          <div className="w-20 h-px bg-gradient-to-r from-book-gold/10 via-book-gold/40 to-book-gold/10" />
          <div className="w-3 h-3 rotate-45 border border-book-gold/40" />
          <div className="w-20 h-px bg-gradient-to-r from-book-gold/10 via-book-gold/40 to-book-gold/10" />
          <div className="w-2 h-2 rounded-full bg-book-gold/30" />
        </div>
        
        {/* Semester label */}
        <p className="font-body text-sm text-book-page-foreground/40 tracking-[0.3em] uppercase">
          Chapter
        </p>
        
        {/* Title */}
        <div className="space-y-4">
          <h1 className="font-display text-5xl md:text-6xl font-semibold text-book-page-foreground">
            {semester.title}
          </h1>
          
          <div className="w-24 h-px bg-gradient-to-r from-transparent via-book-gold to-transparent mx-auto" />
          
          <p className="font-display text-2xl text-book-gold/80 italic">
            {semester.subtitle}
          </p>
        </div>
        
        {/* Memory count */}
        <div className="pt-8">
          <p className="font-body text-sm text-book-page-foreground/40">
            {semester.memories.length} memories to explore
          </p>
        </div>
        
        {/* Bottom ornament */}
        <div className="pt-8 flex items-center justify-center gap-2">
          {[...Array(5)].map((_, i) => (
            <div 
              key={i} 
              className="w-1.5 h-1.5 rounded-full bg-book-gold/30"
              style={{ opacity: 0.3 + (i * 0.15) }}
            />
          ))}
        </div>
      </div>
    </div>
  );
});
