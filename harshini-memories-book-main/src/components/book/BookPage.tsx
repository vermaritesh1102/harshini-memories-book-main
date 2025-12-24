import { memo, ReactNode } from 'react';

interface BookPageProps {
  pageNumber: number;
  children: ReactNode;
  isFlipping?: boolean;
  flipDirection?: 'next' | 'prev';
}

export const BookPage = memo(function BookPage({ 
  pageNumber, 
  children, 
  isFlipping,
  flipDirection 
}: BookPageProps) {
  return (
    <div 
      className={`
        absolute inset-0 page-texture rounded-r-lg shadow-page overflow-hidden
        ${isFlipping ? (flipDirection === 'next' ? 'animate-page-flip' : 'animate-page-flip-reverse') : ''}
      `}
      style={{ backfaceVisibility: 'hidden' }}
    >
      {/* Page texture overlay */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMDAiIGhlaWdodD0iMTAwIj48ZmlsdGVyIGlkPSJub2lzZSI+PGZlVHVyYnVsZW5jZSB0eXBlPSJmcmFjdGFsTm9pc2UiIGJhc2VGcmVxdWVuY3k9IjAuOCIgbnVtT2N0YXZlcz0iNCIgc3RpdGNoVGlsZXM9InN0aXRjaCIvPjwvZmlsdGVyPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbHRlcj0idXJsKCNub2lzZSkiIG9wYWNpdHk9IjAuMDMiLz48L3N2Zz4=')] opacity-50 pointer-events-none" />
      
      {/* Left shadow for depth */}
      <div className="absolute left-0 top-0 bottom-0 w-8 bg-gradient-to-r from-black/10 to-transparent pointer-events-none" />
      
      {/* Content area */}
      <div className="relative h-full p-8 md:p-12 text-book-page-foreground overflow-y-auto">
        {children}
      </div>
      
      {/* Page number */}
      <div className="absolute bottom-4 left-0 right-0 text-center">
        <span className="font-body text-sm text-book-page-foreground/40">
          {pageNumber}
        </span>
      </div>
      
      {/* Page edge effect */}
      <div className="absolute right-0 top-0 bottom-0 w-1 bg-gradient-to-l from-black/5 to-transparent pointer-events-none" />
    </div>
  );
});
