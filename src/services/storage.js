import { v4 as uuidv4 } from 'uuid';

const STORAGE_KEYS = {
  BOOKS: 'dsb_books',
  ENTRIES: 'dsb_entries',
};

// Helper: Get parsed data
const get = (key) => {
  try {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : [];
  } catch (e) {
    console.error('Storage Error:', e);
    return [];
  }
};

// Helper: Set data
const set = (key, data) => {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch (e) {
    console.error('Storage Save Error:', e);
  }
};

export const storageService = {
  // Books CRUD
  getBooks: () => get(STORAGE_KEYS.BOOKS),
  
  getBookById: (id) => {
    const books = get(STORAGE_KEYS.BOOKS);
    return books.find((b) => b.id === id);
  },

  saveBook: (book) => {
    const books = get(STORAGE_KEYS.BOOKS);
    const existingIndex = books.findIndex((b) => b.id === book.id);
    
    if (existingIndex >= 0) {
      books[existingIndex] = { ...books[existingIndex], ...book, updatedAt: new Date().toISOString() };
    } else {
      books.push({ 
        ...book, 
        id: book.id || uuidv4(), 
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      });
    }
    set(STORAGE_KEYS.BOOKS, books);
    return book;
  },

  deleteBook: (id) => {
    const books = get(STORAGE_KEYS.BOOKS);
    const newBooks = books.filter((b) => b.id !== id);
    set(STORAGE_KEYS.BOOKS, newBooks);
  },

  // Entries (Answers) CRUD
  getEntriesByBookId: (bookId) => {
    const entries = get(STORAGE_KEYS.ENTRIES);
    return entries.filter((e) => e.bookId === bookId);
  },

  saveEntry: (entry) => {
    const entries = get(STORAGE_KEYS.ENTRIES);
    const newEntry = {
      ...entry,
      id: uuidv4(),
      submittedAt: new Date().toISOString(),
    };
    entries.push(newEntry);
    set(STORAGE_KEYS.ENTRIES, entries);
    return newEntry;
  }
};
