import { memo } from 'react';
import { Semester, BookPage } from '@/types/book';

interface GlobalIndexPageProps {
  semesters: Semester[];
  pages: BookPage[];
  onNavigate: (semesterId: number) => void;
}

export const GlobalIndexPage = memo(function GlobalIndexPage({ 
  semesters, 
  pages,
  onNavigate 
}: GlobalIndexPageProps) {
  const getSemesterPage = (semesterId: number): number => {
    const page = pages.find(p => p.type === 'semester-title' && p.semesterId === semesterId);
    return page?.pageNumber ?? 0;
  };

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="text-center mb-8 space-y-4">
        <div className="flex items-center justify-center gap-4">
          <div className="w-12 h-px bg-book-gold/30" />
          <span className="font-display text-sm text-book-page-foreground/50 tracking-[0.2em] uppercase">
            Navigate
          </span>
          <div className="w-12 h-px bg-book-gold/30" />
        </div>
        
        <h2 className="font-display text-3xl md:text-4xl text-book-page-foreground">
          Table of Contents
        </h2>
        
        <div className="w-16 h-px bg-gradient-to-r from-transparent via-book-gold/50 to-transparent mx-auto" />
      </div>
      
      {/* Semester list */}
      <div className="flex-1 space-y-3">
        {semesters.map((semester, index) => (
          <button
            key={semester.id}
            onClick={() => onNavigate(semester.id)}
            className="w-full group"
            style={{ animationDelay: `${index * 50}ms` }}
          >
            <div className="flex items-center gap-4 py-3 px-4 rounded-lg transition-all duration-300 hover:bg-book-page-foreground/5 group-hover:translate-x-2">
              {/* Semester number */}
              <div className="w-10 h-10 rounded-full border border-book-gold/30 flex items-center justify-center flex-shrink-0 group-hover:border-book-gold/60 group-hover:bg-book-gold/10 transition-all">
                <span className="font-display text-lg text-book-gold/70 group-hover:text-book-gold">
                  {semester.id}
                </span>
              </div>
              
              {/* Semester info */}
              <div className="flex-1 text-left">
                <h3 className="font-display text-lg text-book-page-foreground group-hover:text-book-gold transition-colors">
                  {semester.title}
                </h3>
                <p className="font-body text-sm text-book-page-foreground/50 italic">
                  {semester.subtitle}
                </p>
              </div>
              
              {/* Dotted line */}
              <div className="flex-1 border-b border-dotted border-book-page-foreground/20 mx-2" />
              
              {/* Page number */}
              <span className="font-body text-sm text-book-page-foreground/40 group-hover:text-book-gold/70 transition-colors">
                Page {getSemesterPage(semester.id)}
              </span>
              
              {/* Arrow */}
              <span className="text-book-gold/0 group-hover:text-book-gold/70 transition-all transform translate-x-0 group-hover:translate-x-1">
                →
              </span>
            </div>
          </button>
        ))}
      </div>
      
      {/* Footer note */}
      <div className="mt-8 text-center">
        <p className="font-body text-sm text-book-page-foreground/30 italic">
          Click on any semester to begin reading
        </p>
      </div>
    </div>
  );
});
