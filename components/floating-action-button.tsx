import { IconSymbol } from '@/components/ui/icon-symbol';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import React from 'react';
import { StyleSheet, TouchableOpacity, ViewStyle } from 'react-native';

interface FloatingActionButtonProps {
  onPress: () => void;
  icon?: string;
  size?: number;
  style?: ViewStyle;
}

export function FloatingActionButton({ 
  onPress, 
  icon = "plus",
  size = 24,
  style 
}: FloatingActionButtonProps) {
  const colorScheme = useColorScheme();

  return (
    <TouchableOpacity 
      style={[
        styles.fab, 
        { backgroundColor: Colors[colorScheme ?? 'light'].tint },
        style
      ]}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <IconSymbol name={icon} size={size} color="white" />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  fab: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
});
