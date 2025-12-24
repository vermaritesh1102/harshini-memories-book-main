import { memo } from 'react';
import { Semester, BookPage } from '@/types/book';

interface SemesterIndexPageProps {
  semester: Semester;
  pages: BookPage[];
  onNavigate: (pageNumber: number) => void;
  onAddMemory: () => void;
}

export const SemesterIndexPage = memo(function SemesterIndexPage({ 
  semester,
  pages,
  onNavigate,
  onAddMemory
}: SemesterIndexPageProps) {
  const getMemoryPage = (memoryId: string): number => {
    const page = pages.find(p => p.type === 'memory' && p.memoryId === memoryId);
    return page?.pageNumber ?? 0;
  };

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="text-center mb-6 space-y-3">
        <p className="font-body text-sm text-book-page-foreground/40 tracking-widest uppercase">
          {semester.title}
        </p>
        
        <h2 className="font-display text-2xl md:text-3xl text-book-page-foreground">
          Index of Memories
        </h2>
        
        <div className="w-12 h-px bg-gradient-to-r from-transparent via-book-gold/50 to-transparent mx-auto" />
      </div>
      
      {/* Memories list */}
      <div className="flex-1 space-y-2 overflow-y-auto">
        {semester.memories.map((memory, index) => (
          <button
            key={memory.id}
            onClick={() => onNavigate(getMemoryPage(memory.id))}
            className="w-full group text-left"
          >
            <div className="flex items-center gap-3 py-2 px-3 rounded transition-all duration-200 hover:bg-book-page-foreground/5">
              {/* Number */}
              <span className="font-display text-sm text-book-gold/50 w-6 flex-shrink-0">
                {String(index + 1).padStart(2, '0')}
              </span>
              
              {/* Title */}
              <span className="font-body text-book-page-foreground group-hover:text-book-gold transition-colors flex-1 truncate">
                {memory.title}
              </span>
              
              {/* Dots */}
              <span className="text-book-page-foreground/20 flex-1 overflow-hidden whitespace-nowrap">
                {'·'.repeat(50)}
              </span>
              
              {/* Page */}
              <span className="font-body text-sm text-book-page-foreground/40 group-hover:text-book-gold/70 flex-shrink-0">
                {getMemoryPage(memory.id)}
              </span>
            </div>
          </button>
        ))}
      </div>
      
      {/* Add memory button */}
      <button
        onClick={onAddMemory}
        className="mt-4 w-full py-3 border border-dashed border-book-gold/30 rounded-lg text-book-gold/60 hover:text-book-gold hover:border-book-gold/50 hover:bg-book-gold/5 transition-all duration-300 font-body text-sm"
      >
        + Add New Memory
      </button>
    </div>
  );
});
