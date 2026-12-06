import React from 'react';
import { Pressable } from 'react-native';
import type { ViewStyle } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/context/ThemeContext';
import { useApp } from '@/store/AppContext';

export const Heart = React.memo(function Heart({ id, style }: { id: string; style?: ViewStyle }) {
  const { favs, toggleFav } = useApp();
  const { colors } = useTheme();
  const on = favs.includes(id);
  return (
    <Pressable
      onPress={() => toggleFav(id)}
      hitSlop={6}
      accessibilityRole="button"
      accessibilityLabel={on ? 'Remove from favorites' : 'Add to favorites'}
      accessibilityState={{ selected: on }}
      style={({ pressed }) => [
        {
          width: 40,
          height: 40,
          borderRadius: 20,
          backgroundColor: colors.card,
          alignItems: 'center',
          justifyContent: 'center',
          opacity: pressed ? 0.85 : 1,
        },
        style,
      ]}
    >
      <Ionicons name={on ? 'heart' : 'heart-outline'} size={22} color={on ? '#E5484D' : colors.text} />
    </Pressable>
  );
});
