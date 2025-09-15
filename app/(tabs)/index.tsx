import { useRouter } from 'expo-router';
import React from 'react';
import {
  Alert,
  Dimensions,
  ScrollView,
  StyleSheet,
  TouchableOpacity
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { EmptyState } from '@/components/empty-state';
import { NoteCard } from '@/components/note-card';
import { SearchBar } from '@/components/search-bar';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

const { width } = Dimensions.get('window');

// Mock data for demonstration
const mockNotes = [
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

export default function NotesScreen() {
  const router = useRouter();
  const colorScheme = useColorScheme();
  const [searchQuery, setSearchQuery] = React.useState('');
  const [notes] = React.useState(mockNotes);

  const filteredNotes = notes.filter(note => 
    note.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    note.content.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleCreateNote = () => {
    router.push('/note-detail');
  };

  const handleNotePress = (noteId: string) => {
    router.push('/note-detail');
  };

  const handleDeleteNote = (noteId: string, noteTitle: string) => {
    Alert.alert(
      'Delete Note',
      `Are you sure you want to delete "${noteTitle}"?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Delete', style: 'destructive', onPress: () => console.log('Delete note:', noteId) }
      ]
    );
  };


  return (
    <SafeAreaView style={[styles.container, { backgroundColor: Colors[colorScheme ?? 'light'].background }]}>
      {/* Header */}
      <ThemedView style={styles.header}>
        <ThemedText type="title" style={styles.headerTitle}>Notes</ThemedText>
        <TouchableOpacity 
          style={[styles.addButton, { backgroundColor: Colors[colorScheme ?? 'light'].tint }]}
          onPress={handleCreateNote}
        >
          <IconSymbol name="plus" size={24} color="white" />
        </TouchableOpacity>
      </ThemedView>

      {/* Search Bar */}
      <SearchBar
        value={searchQuery}
        onChangeText={setSearchQuery}
        style={styles.searchBar}
      />

      {/* Notes List */}
      <ScrollView 
        style={styles.notesList}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.notesListContent}
      >
        {filteredNotes.length === 0 ? (
          <EmptyState
            title={searchQuery ? 'No notes found' : 'No notes yet'}
            subtitle={searchQuery 
              ? 'Try adjusting your search terms' 
              : 'Tap the + button to create your first note'
            }
          />
        ) : (
          filteredNotes.map((note) => (
            <NoteCard
              key={note.id}
              title={note.title}
              content={note.content}
              createdAt={note.createdAt}
              color={note.color}
              onPress={() => handleNotePress(note.id)}
              onLongPress={() => handleDeleteNote(note.id, note.title)}
            />
          ))
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: '700',
  },
  addButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  searchBar: {
    marginHorizontal: 20,
    marginBottom: 20,
  },
  notesList: {
    flex: 1,
  },
  notesListContent: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
});