import { memo, useState, useCallback, useEffect } from 'react';
import { BookCover } from './BookCover';
import { BookPage } from './BookPage';
import { CoverPage } from './CoverPage';
import { AuthorNotePage } from './AuthorNotePage';
import { GlobalIndexPage } from './GlobalIndexPage';
import { SemesterTitlePage } from './SemesterTitlePage';
import { SemesterIndexPage } from './SemesterIndexPage';
import { MemoryPage } from './MemoryPage';
import { BookNavigation } from './BookNavigation';
import { SearchBar } from './SearchBar';
import { useBookState } from '@/hooks/useBookState';

export const InteractiveBook = memo(function InteractiveBook() {
  const {
    isOpen,
    currentPage,
    totalPages,
    pages,
    semesters,
    authorNote,
    openBook,
    closeBook,
    goToPage,
    nextPage,
    prevPage,
    goToSemester,
    goToGlobalIndex,
    setAuthorNote,
    updateMemory,
    addMemory,
    searchPages
  } = useBookState();

  const [showSearch, setShowSearch] = useState(false);
  const [isFlipping, setIsFlipping] = useState(false);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) {
        if (e.key === 'Enter' || e.key === ' ') {
          openBook();
        }
        return;
      }

      // Don't handle navigation when typing in inputs
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        return;
      }

      switch (e.key) {
        case 'ArrowRight':
        case 'ArrowDown':
          handlePageChange('next');
          break;
        case 'ArrowLeft':
        case 'ArrowUp':
          handlePageChange('prev');
          break;
        case 'Escape':
          if (showSearch) {
            setShowSearch(false);
          } else {
            closeBook();
          }
          break;
        case '/':
        case 'f':
          if (e.ctrlKey || e.metaKey) {
            e.preventDefault();
            setShowSearch(true);
          }
          break;
        case 'i':
          goToGlobalIndex();
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, showSearch, openBook, closeBook, goToGlobalIndex]);

  const handlePageChange = useCallback((direction: 'next' | 'prev') => {
    setIsFlipping(true);
    setTimeout(() => {
      if (direction === 'next') {
        nextPage();
      } else {
        prevPage();
      }
      setIsFlipping(false);
    }, 300);
  }, [nextPage, prevPage]);

  const currentPageData = pages[currentPage];

  const renderPageContent = () => {
    if (!currentPageData) return null;

    switch (currentPageData.type) {
      case 'cover':
        return <CoverPage />;
      
      case 'author-note':
        return (
          <AuthorNotePage 
            content={authorNote} 
            onContentChange={setAuthorNote} 
          />
        );
      
      case 'global-index':
        return (
          <GlobalIndexPage 
            semesters={semesters} 
            pages={pages}
            onNavigate={goToSemester} 
          />
        );
      
      case 'semester-title': {
        const semester = semesters.find(s => s.id === currentPageData.semesterId);
        return semester ? <SemesterTitlePage semester={semester} /> : null;
      }
      
      case 'semester-index': {
        const semester = semesters.find(s => s.id === currentPageData.semesterId);
        return semester ? (
          <SemesterIndexPage 
            semester={semester}
            pages={pages}
            onNavigate={goToPage}
            onAddMemory={() => addMemory(semester.id)}
          />
        ) : null;
      }
      
      case 'memory': {
        const semester = semesters.find(s => s.id === currentPageData.semesterId);
        const memory = semester?.memories.find(m => m.id === currentPageData.memoryId);
        return semester && memory ? (
          <MemoryPage 
            memory={memory}
            semesterTitle={`${semester.title} — ${semester.subtitle}`}
            onUpdate={(updates) => updateMemory(semester.id, memory.id, updates)}
          />
        ) : null;
      }
      
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4 md:p-8 relative overflow-hidden">
      {/* Background ambiance */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-primary/3 rounded-full blur-3xl" />
      </div>

      {!isOpen ? (
        /* Closed book view */
        <div className="flex flex-col items-center gap-8">
          <BookCover onOpen={openBook} />
          
          <div className="text-center space-y-2 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
            <p className="font-body text-muted-foreground text-sm">
              A collection of university memories
            </p>
            <p className="font-display text-primary/60 text-xs tracking-widest uppercase">
              8 Semesters • {totalPages} Pages
            </p>
          </div>
        </div>
      ) : (
        /* Open book view */
        <div className="w-full max-w-4xl h-[80vh] relative animate-book-open">
          {/* Book container */}
          <div className="relative w-full h-full">
            {/* Book spine shadow */}
            <div className="absolute left-0 top-0 bottom-0 w-4 bg-gradient-to-r from-black/20 to-transparent z-10 pointer-events-none" />
            
            {/* Page */}
            <BookPage 
              pageNumber={currentPage} 
              isFlipping={isFlipping}
            >
              {renderPageContent()}
            </BookPage>
          </div>

          {/* Search overlay */}
          {showSearch && (
            <SearchBar
              pages={pages}
              onSearch={searchPages}
              onNavigate={goToPage}
              onClose={() => setShowSearch(false)}
            />
          )}

          {/* Navigation */}
          <BookNavigation
            currentPage={currentPage}
            totalPages={totalPages}
            isOpen={isOpen}
            onPrevPage={() => handlePageChange('prev')}
            onNextPage={() => handlePageChange('next')}
            onClose={closeBook}
            onGoToIndex={goToGlobalIndex}
            onToggleSearch={() => setShowSearch(prev => !prev)}
          />
        </div>
      )}
    </div>
  );
});
