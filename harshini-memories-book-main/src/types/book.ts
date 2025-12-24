export interface Memory {
  id: string;
  title: string;
  content: string;
  quote?: string;
  images?: string[];
  videos?: string[];
}

export interface Semester {
  id: number;
  title: string;
  subtitle: string;
  memories: Memory[];
}

export interface BookPage {
  id: string;
  type: 'cover' | 'author-note' | 'global-index' | 'semester-title' | 'semester-index' | 'memory' | 'blank';
  semesterId?: number;
  memoryId?: string;
  pageNumber: number;
  content?: string;
}

export interface BookState {
  isOpen: boolean;
  currentPage: number;
  totalPages: number;
  semesters: Semester[];
  authorNote: string;
}
