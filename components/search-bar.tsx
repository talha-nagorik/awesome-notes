import React from 'react';
import { StyleSheet, TextInput, ViewStyle } from 'react-native';

import { ThemedView } from '@/components/themed-view';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

interface SearchBarProps {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  style?: ViewStyle;
}

export function SearchBar({ 
  value, 
  onChangeText, 
  placeholder = "Search notes...",
  style 
}: SearchBarProps) {
  const colorScheme = useColorScheme();

  return (
    <ThemedView style={[
      styles.searchContainer, 
      { 
        backgroundColor: Colors[colorScheme ?? 'light'].cardBackground,
        borderColor: Colors[colorScheme ?? 'light'].border,
      },
      style
    ]}>
      <IconSymbol 
        name="magnifyingglass" 
        size={20} 
        color={Colors[colorScheme ?? 'light'].icon} 
        style={styles.searchIcon}
      />
      <TextInput
        style={[
          styles.searchInput,
          { 
            color: Colors[colorScheme ?? 'light'].text,
          }
        ]}
        placeholder={placeholder}
        placeholderTextColor={Colors[colorScheme ?? 'light'].placeholder}
        value={value}
        onChangeText={onChangeText}
        returnKeyType="search"
        clearButtonMode="while-editing"
      />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 12,
    borderWidth: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  searchIcon: {
    marginRight: 12,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    fontWeight: '400',
  },
});
