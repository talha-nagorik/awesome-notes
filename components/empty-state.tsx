import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import React from 'react';
import { StyleSheet, ViewStyle } from 'react-native';

interface EmptyStateProps {
  icon?: string;
  title: string;
  subtitle: string;
  style?: ViewStyle;
}

export function EmptyState({ 
  icon = "note.text",
  title,
  subtitle,
  style 
}: EmptyStateProps) {
  const colorScheme = useColorScheme();

  return (
    <ThemedView style={[styles.emptyState, style]}>
      <IconSymbol 
        name={icon} 
        size={64} 
        color={Colors[colorScheme ?? 'light'].icon} 
      />
      <ThemedText type="subtitle" style={styles.emptyTitle}>
        {title}
      </ThemedText>
      <ThemedText style={styles.emptySubtitle}>
        {subtitle}
      </ThemedText>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 60,
  },
  emptyTitle: {
    marginTop: 16,
    marginBottom: 8,
    textAlign: 'center',
  },
  emptySubtitle: {
    textAlign: 'center',
    opacity: 0.7,
    paddingHorizontal: 40,
  },
});
