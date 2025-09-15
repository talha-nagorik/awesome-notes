import React from 'react';
import { StyleSheet, TouchableOpacity, ViewStyle } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

interface NoteCardProps {
  title: string;
  content: string;
  createdAt: Date;
  color: string;
  onPress: () => void;
  onLongPress?: () => void;
  style?: ViewStyle;
}

export function NoteCard({ 
  title, 
  content, 
  createdAt, 
  color, 
  onPress, 
  onLongPress,
  style 
}: NoteCardProps) {
  const colorScheme = useColorScheme();
  const formatDate = (date: Date) => {
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - date.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 1) return 'Yesterday';
    if (diffDays < 7) return `${diffDays} days ago`;
    return date.toLocaleDateString();
  };

  // Create a more subtle background color that works with both themes
  const backgroundColor = colorScheme === 'dark' 
    ? `${color}20` // Add transparency for dark mode
    : color;

  return (
    <TouchableOpacity
      style={[
        styles.noteCard, 
        { 
          backgroundColor,
          borderColor: Colors[colorScheme ?? 'light'].border,
          borderWidth: 1,
        }, 
        style
      ]}
      onPress={onPress}
      onLongPress={onLongPress}
      activeOpacity={0.7}
    >
      <ThemedView style={styles.noteHeader}>
        <ThemedText 
          type="defaultSemiBold" 
          style={[
            styles.noteTitle,
            { color: Colors[colorScheme ?? 'light'].text }
          ]} 
          numberOfLines={1}
        >
          {title}
        </ThemedText>
        <ThemedText 
          style={[
            styles.noteDate,
            { color: Colors[colorScheme ?? 'light'].text }
          ]}
        >
          {formatDate(createdAt)}
        </ThemedText>
      </ThemedView>
      <ThemedText 
        style={[
          styles.noteContent,
          { color: Colors[colorScheme ?? 'light'].text }
        ]} 
        numberOfLines={3}
      >
        {content}
      </ThemedText>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  noteCard: {
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 2,
  },
  noteHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  noteTitle: {
    flex: 1,
    fontSize: 18,
    fontWeight: '600',
    marginRight: 12,
  },
  noteDate: {
    fontSize: 12,
    opacity: 0.7,
    fontWeight: '500',
  },
  noteContent: {
    fontSize: 16,
    lineHeight: 22,
    opacity: 0.8,
  },
});
