import { useState, useCallback, useMemo } from 'react';
import { Semester, BookPage, BookState } from '@/types/book';

const createDefaultSemesters = (): Semester[] => {
  const semesterSubtitles = [
    'The Beginning',
    'Finding My Path',
    'Growing Together',
    'Challenges & Triumphs',
    'Deeper Connections',
    'New Horizons',
    'Almost There',
    'The Final Chapter'
  ];

  // Semester 1: 12 memories, Semesters 2-8: 167 memories each
  // Total: 12 + (7 × 167) = 12 + 1169 = 1181 memories
  // Plus 19 structural pages = ~1200 total pages
  const memoriesPerSemester = [12, 167, 167, 167, 167, 167, 167, 167];

  return Array.from({ length: 8 }, (_, i) => ({
    id: i + 1,
    title: `Semester ${i + 1}`,
    subtitle: semesterSubtitles[i],
    memories: Array.from({ length: memoriesPerSemester[i] }, (_, j) => ({
      id: `sem-${i + 1}-mem-${j + 1}`,
      title: `Memory ${j + 1}`,
      content: '',
      quote: '',
      images: [],
      videos: []
    }))
  }));
};

export const useBookState = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(0);
  const [semesters, setSemesters] = useState<Semester[]>(createDefaultSemesters);
  const [authorNote, setAuthorNote] = useState('');

  const pages = useMemo((): BookPage[] => {
    const bookPages: BookPage[] = [];
    let pageNum = 0;

    // Cover page
    bookPages.push({
      id: 'cover',
      type: 'cover',
      pageNumber: pageNum++
    });

    // Author note page
    bookPages.push({
      id: 'author-note',
      type: 'author-note',
      pageNumber: pageNum++,
      content: authorNote
    });

    // Global index page
    bookPages.push({
      id: 'global-index',
      type: 'global-index',
      pageNumber: pageNum++
    });

    // Semester pages
    semesters.forEach(semester => {
      // Semester title page
      bookPages.push({
        id: `semester-${semester.id}-title`,
        type: 'semester-title',
        semesterId: semester.id,
        pageNumber: pageNum++
      });

      // Semester index page
      bookPages.push({
        id: `semester-${semester.id}-index`,
        type: 'semester-index',
        semesterId: semester.id,
        pageNumber: pageNum++
      });

      // Memory pages
      semester.memories.forEach(memory => {
        bookPages.push({
          id: `memory-${memory.id}`,
          type: 'memory',
          semesterId: semester.id,
          memoryId: memory.id,
          pageNumber: pageNum++,
          content: memory.content
        });
      });
    });

    return bookPages;
  }, [semesters, authorNote]);

  const totalPages = pages.length;

  const openBook = useCallback(() => {
    setIsOpen(true);
    setCurrentPage(0);
  }, []);

  const closeBook = useCallback(() => {
    setIsOpen(false);
  }, []);

  const goToPage = useCallback((page: number) => {
    if (page >= 0 && page < totalPages) {
      setCurrentPage(page);
    }
  }, [totalPages]);

  const nextPage = useCallback(() => {
    if (currentPage < totalPages - 1) {
      setCurrentPage(prev => prev + 1);
    }
  }, [currentPage, totalPages]);

  const prevPage = useCallback(() => {
    if (currentPage > 0) {
      setCurrentPage(prev => prev - 1);
    }
  }, [currentPage]);

  const goToSemester = useCallback((semesterId: number) => {
    const page = pages.find(p => p.type === 'semester-title' && p.semesterId === semesterId);
    if (page) {
      setCurrentPage(page.pageNumber);
    }
  }, [pages]);

  const goToGlobalIndex = useCallback(() => {
    const page = pages.find(p => p.type === 'global-index');
    if (page) {
      setCurrentPage(page.pageNumber);
    }
  }, [pages]);

  const updateMemory = useCallback((semesterId: number, memoryId: string, updates: Partial<{ title: string; content: string; quote: string }>) => {
    setSemesters(prev => prev.map(sem => {
      if (sem.id !== semesterId) return sem;
      return {
        ...sem,
        memories: sem.memories.map(mem => {
          if (mem.id !== memoryId) return mem;
          return { ...mem, ...updates };
        })
      };
    }));
  }, []);

  const addMemory = useCallback((semesterId: number) => {
    setSemesters(prev => prev.map(sem => {
      if (sem.id !== semesterId) return sem;
      const newId = `sem-${semesterId}-mem-${sem.memories.length + 1}`;
      return {
        ...sem,
        memories: [...sem.memories, {
          id: newId,
          title: `Memory ${sem.memories.length + 1}`,
          content: '',
          quote: '',
          images: [],
          videos: []
        }]
      };
    }));
  }, []);

  const searchPages = useCallback((query: string): BookPage[] => {
    const lowerQuery = query.toLowerCase();
    
    // Search by page number
    const pageNum = parseInt(query);
    if (!isNaN(pageNum) && pageNum >= 0 && pageNum < totalPages) {
      return [pages[pageNum]];
    }

    // Search by content
    return pages.filter(page => {
      if (page.type === 'semester-title') {
        const semester = semesters.find(s => s.id === page.semesterId);
        return semester?.title.toLowerCase().includes(lowerQuery) ||
               semester?.subtitle.toLowerCase().includes(lowerQuery);
      }
      if (page.type === 'memory') {
        const semester = semesters.find(s => s.id === page.semesterId);
        const memory = semester?.memories.find(m => m.id === page.memoryId);
        return memory?.title.toLowerCase().includes(lowerQuery) ||
               memory?.content.toLowerCase().includes(lowerQuery);
      }
      return false;
    });
  }, [pages, semesters, totalPages]);

  return {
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
  };
};
