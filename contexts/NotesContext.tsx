import React, { createContext, ReactNode, useContext, useState } from 'react';

export interface Note {
  id: string;
  title: string;
  content: string;
  createdAt: Date;
  color: string;
}

interface NotesContextType {
  notes: Note[];
  addNote: (note: Omit<Note, 'id' | 'createdAt'>) => void;
  updateNote: (id: string, note: Partial<Omit<Note, 'id' | 'createdAt'>>) => void;
  deleteNote: (id: string) => void;
  getNote: (id: string) => Note | undefined;
}

const NotesContext = createContext<NotesContextType | undefined>(undefined);

// Mock data for demonstration
const initialNotes: Note[] = [
  {
    id: '1',
    title: 'Welcome to Notes',
    content: 'This is your first note. Tap to edit or create new notes using the + button.',
    createdAt: new Date('2024-01-15'),
    color: '#FF6B6B',
  },
  {
    id: '2',
    title: 'Meeting Notes',
    content: 'Discuss project timeline and deliverables for Q1. Follow up with design team.',
    createdAt: new Date('2024-01-14'),
    color: '#4ECDC4',
  },
  {
    id: '3',
    title: 'Shopping List',
    content: 'Milk, Bread, Eggs, Coffee, Apples, Chicken',
    createdAt: new Date('2024-01-13'),
    color: '#45B7D1',
  },
  {
    id: '4',
    title: 'Ideas for Weekend',
    content: 'Visit the new art gallery, try that new restaurant downtown, call mom',
    createdAt: new Date('2024-01-12'),
    color: '#96CEB4',
  },
];

interface NotesProviderProps {
  children: ReactNode;
}

export function NotesProvider({ children }: NotesProviderProps) {
  const [notes, setNotes] = useState<Note[]>(initialNotes);

  const addNote = (noteData: Omit<Note, 'id' | 'createdAt'>) => {
    const newNote: Note = {
      ...noteData,
      id: Date.now().toString(),
      createdAt: new Date(),
    };
    setNotes(prevNotes => [newNote, ...prevNotes]);
  };

  const updateNote = (id: string, noteData: Partial<Omit<Note, 'id' | 'createdAt'>>) => {
    setNotes(prevNotes =>
      prevNotes.map(note =>
        note.id === id ? { ...note, ...noteData } : note
      )
    );
  };

  const deleteNote = (id: string) => {
    setNotes(prevNotes => prevNotes.filter(note => note.id !== id));
  };

  const getNote = (id: string) => {
    return notes.find(note => note.id === id);
  };

  const value: NotesContextType = {
    notes,
    addNote,
    updateNote,
    deleteNote,
    getNote,
  };

  return (
    <NotesContext.Provider value={value}>
      {children}
    </NotesContext.Provider>
  );
}

export function useNotes() {
  const context = useContext(NotesContext);
  if (context === undefined) {
    throw new Error('useNotes must be used within a NotesProvider');
  }
  return context;
}
