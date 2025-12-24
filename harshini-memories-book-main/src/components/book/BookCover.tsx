import { memo } from 'react';
import coverImage from '@/assets/harshini-cover.jpeg';

interface BookCoverProps {
  onOpen: () => void;
}

export const BookCover = memo(function BookCover({ onOpen }: BookCoverProps) {
  return (
    <div 
      onClick={onOpen}
      className="relative w-full max-w-md aspect-[3/4] cursor-pointer group animate-glow-pulse"
    >
      {/* Book shadow */}
      <div className="absolute inset-0 bg-black/40 blur-2xl translate-y-8 scale-95" />
      
      {/* Book spine effect */}
      <div className="absolute left-0 top-0 bottom-0 w-6 bg-gradient-to-r from-book-spine via-secondary to-book-spine rounded-l-md" />
      
      {/* Main cover */}
      <div className="relative h-full ml-3 bg-secondary rounded-r-md overflow-hidden shadow-book transition-all duration-500 group-hover:scale-[1.02] group-hover:shadow-glow">
        {/* Cover image with overlay */}
        <div className="absolute inset-0">
          <img 
            src={coverImage} 
            alt="Harshini" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/20" />
        </div>
        
        {/* Gold border frame */}
        <div className="absolute inset-4 border border-book-gold/30 rounded pointer-events-none" />
        <div className="absolute inset-6 border border-book-gold/20 rounded pointer-events-none" />
        
        {/* Title content */}
        <div className="relative h-full flex flex-col justify-end p-8">
          {/* Decorative element */}
          <div className="absolute top-8 left-1/2 -translate-x-1/2 w-16 h-px bg-gradient-to-r from-transparent via-book-gold to-transparent" />
          
          <div className="text-center space-y-4">
            <h1 className="font-display text-5xl md:text-6xl font-bold tracking-wider gold-text">
              Harshini
            </h1>
            
            <div className="w-24 h-px bg-gradient-to-r from-transparent via-book-gold to-transparent mx-auto" />
            
            <p className="font-body text-lg text-book-cream/80 tracking-widest uppercase">
              A Memoir
            </p>
            
            <div className="pt-6">
              <p className="font-display text-sm text-book-gold/70 italic">
                Written by
              </p>
              <p className="font-display text-xl text-book-cream tracking-wide mt-1">
                Ritesh Verma
              </p>
            </div>
          </div>
        </div>
        
        {/* Shimmer effect on hover */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 animate-shimmer pointer-events-none" />
        
        {/* Open hint */}
        <div className="absolute bottom-4 left-0 right-0 text-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <p className="text-book-gold/60 text-xs tracking-widest uppercase font-body">
            Click to Open • Press Enter
          </p>
        </div>
      </div>
    </div>
  );
});
