import { memo } from 'react';
import { ChevronLeft, ChevronRight, BookOpen, X, List, Search } from 'lucide-react';

interface BookNavigationProps {
  currentPage: number;
  totalPages: number;
  isOpen: boolean;
  onPrevPage: () => void;
  onNextPage: () => void;
  onClose: () => void;
  onGoToIndex: () => void;
  onToggleSearch: () => void;
}

export const BookNavigation = memo(function BookNavigation({
  currentPage,
  totalPages,
  isOpen,
  onPrevPage,
  onNextPage,
  onClose,
  onGoToIndex,
  onToggleSearch
}: BookNavigationProps) {
  if (!isOpen) return null;

  return (
    <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-background via-background/80 to-transparent">
      <div className="max-w-2xl mx-auto flex items-center justify-between gap-4">
        {/* Left controls */}
        <div className="flex items-center gap-2">
          <button
            onClick={onClose}
            className="p-3 rounded-full bg-card/80 backdrop-blur border border-border hover:border-primary/50 hover:bg-card transition-all group"
            title="Close Book"
          >
            <X className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
          </button>
          
          <button
            onClick={onGoToIndex}
            className="p-3 rounded-full bg-card/80 backdrop-blur border border-border hover:border-primary/50 hover:bg-card transition-all group"
            title="Go to Index"
          >
            <List className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
          </button>
          
          <button
            onClick={onToggleSearch}
            className="p-3 rounded-full bg-card/80 backdrop-blur border border-border hover:border-primary/50 hover:bg-card transition-all group"
            title="Search"
          >
            <Search className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
          </button>
        </div>
        
        {/* Page navigation */}
        <div className="flex items-center gap-4">
          <button
            onClick={onPrevPage}
            disabled={currentPage === 0}
            className="p-3 rounded-full bg-card/80 backdrop-blur border border-border hover:border-primary/50 hover:bg-card transition-all disabled:opacity-30 disabled:cursor-not-allowed group"
          >
            <ChevronLeft className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
          </button>
          
          <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-card/60 backdrop-blur border border-border">
            <BookOpen className="w-4 h-4 text-primary/60" />
            <span className="font-body text-sm text-foreground">
              {currentPage} <span className="text-muted-foreground">/ {totalPages - 1}</span>
            </span>
          </div>
          
          <button
            onClick={onNextPage}
            disabled={currentPage === totalPages - 1}
            className="p-3 rounded-full bg-card/80 backdrop-blur border border-border hover:border-primary/50 hover:bg-card transition-all disabled:opacity-30 disabled:cursor-not-allowed group"
          >
            <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
          </button>
        </div>
        
        {/* Right spacer for balance */}
        <div className="w-[140px]" />
      </div>
    </div>
  );
});
