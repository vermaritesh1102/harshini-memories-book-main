import { memo, useState, useMemo } from 'react';
import { Search, X } from 'lucide-react';
import { BookPage } from '@/types/book';

interface SearchBarProps {
  pages: BookPage[];
  onSearch: (query: string) => BookPage[];
  onNavigate: (pageNumber: number) => void;
  onClose: () => void;
}

export const SearchBar = memo(function SearchBar({ 
  pages,
  onSearch, 
  onNavigate,
  onClose 
}: SearchBarProps) {
  const [query, setQuery] = useState('');
  
  const results = useMemo(() => {
    if (!query.trim()) return [];
    return onSearch(query);
  }, [query, onSearch]);

  const handleSelect = (pageNumber: number) => {
    onNavigate(pageNumber);
    onClose();
  };

  return (
    <div className="absolute inset-x-4 top-4 z-50 bg-card/95 backdrop-blur-xl rounded-xl border border-border shadow-2xl overflow-hidden animate-fade-in-up">
      {/* Search input */}
      <div className="flex items-center gap-3 p-4 border-b border-border">
        <Search className="w-5 h-5 text-muted-foreground" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search by page number, chapter title, or keyword..."
          autoFocus
          className="flex-1 bg-transparent text-foreground placeholder:text-muted-foreground focus:outline-none font-body"
        />
        <button 
          onClick={onClose}
          className="p-1 rounded hover:bg-muted transition-colors"
        >
          <X className="w-5 h-5 text-muted-foreground" />
        </button>
      </div>
      
      {/* Results */}
      {results.length > 0 && (
        <div className="max-h-64 overflow-y-auto p-2">
          {results.slice(0, 10).map((page) => (
            <button
              key={page.id}
              onClick={() => handleSelect(page.pageNumber)}
              className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-muted/50 transition-colors text-left"
            >
              <span className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                <span className="font-display text-sm text-primary">
                  {page.pageNumber}
                </span>
              </span>
              <div className="flex-1 min-w-0">
                <p className="font-body text-foreground truncate">
                  {page.type === 'cover' && 'Cover Page'}
                  {page.type === 'author-note' && "Author's Note"}
                  {page.type === 'global-index' && 'Table of Contents'}
                  {page.type === 'semester-title' && `Semester ${page.semesterId}`}
                  {page.type === 'semester-index' && `Semester ${page.semesterId} Index`}
                  {page.type === 'memory' && `Memory - Semester ${page.semesterId}`}
                </p>
                <p className="font-body text-xs text-muted-foreground">
                  Page {page.pageNumber}
                </p>
              </div>
            </button>
          ))}
        </div>
      )}
      
      {query && results.length === 0 && (
        <div className="p-8 text-center">
          <p className="font-body text-muted-foreground">No results found</p>
        </div>
      )}
      
      {!query && (
        <div className="p-6 text-center">
          <p className="font-body text-sm text-muted-foreground">
            Enter a page number or search for memories
          </p>
        </div>
      )}
    </div>
  );
});
