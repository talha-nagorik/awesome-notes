import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, ReactNode, useCallback, useContext, useEffect, useState } from 'react';

export interface Note {
  id: string;
  title: string;
  content: string;
  createdAt: Date;
  color: string;
}

interface NotesContextType {
  notes: Note[];
  isLoading: boolean;
  addNote: (note: Omit<Note, 'id' | 'createdAt'>) => void;
  updateNote: (id: string, note: Partial<Omit<Note, 'id' | 'createdAt'>>) => void;
  deleteNote: (id: string) => void;
  getNote: (id: string) => Note | undefined;
}

const NotesContext = createContext<NotesContextType | undefined>(undefined);

const STORAGE_KEY = '@awesome_notes';

// Default notes for first-time users
const defaultNotes: Note[] = [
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
  const [notes, setNotes] = useState<Note[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const loadNotes = useCallback(async () => {
    try {
      const storedNotes = await AsyncStorage.getItem(STORAGE_KEY);
      if (storedNotes) {
        const parsedNotes = JSON.parse(storedNotes).map((note: any) => ({
          ...note,
          createdAt: new Date(note.createdAt),
        }));
        setNotes(parsedNotes);
      } else {
        // First time user - set default notes
        setNotes(defaultNotes);
        await saveNotes(defaultNotes);
      }
    } catch (error) {
      console.error('Error loading notes:', error);
      // Fallback to default notes if there's an error
      setNotes(defaultNotes);
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Load notes from AsyncStorage on app start
  useEffect(() => {
    loadNotes();
  }, [loadNotes]);

  const saveNotes = async (notesToSave: Note[]) => {
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(notesToSave));
    } catch (error) {
      console.error('Error saving notes:', error);
    }
  };

  const addNote = async (noteData: Omit<Note, 'id' | 'createdAt'>) => {
    const newNote: Note = {
      ...noteData,
      id: Date.now().toString(),
      createdAt: new Date(),
    };
    const updatedNotes = [newNote, ...notes];
    setNotes(updatedNotes);
    await saveNotes(updatedNotes);
  };

  const updateNote = async (id: string, noteData: Partial<Omit<Note, 'id' | 'createdAt'>>) => {
    const updatedNotes = notes.map(note =>
      note.id === id ? { ...note, ...noteData } : note
    );
    setNotes(updatedNotes);
    await saveNotes(updatedNotes);
  };

  const deleteNote = async (id: string) => {
    const updatedNotes = notes.filter(note => note.id !== id);
    setNotes(updatedNotes);
    await saveNotes(updatedNotes);
  };

  const getNote = (id: string) => {
    return notes.find(note => note.id === id);
  };

  const value: NotesContextType = {
    notes,
    isLoading,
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
