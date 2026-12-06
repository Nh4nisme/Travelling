import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { S } from '@/constants/theme';
import { useTheme } from '@/context/ThemeContext';

export const Header = ({ title, right }: { title?: string; right?: React.ReactNode }) => {
  const nav = useNavigation<any>();
  const { colors } = useTheme();

  return (
    <View
      style={[
        S.between,
        {
          padding: 16,
          backgroundColor: colors.card,
          borderBottomWidth: 1,
          borderBottomColor: colors.border,
        },
      ]}
    >
      <Pressable
        onPress={() => nav.goBack()}
        hitSlop={10}
        accessibilityRole="button"
        accessibilityLabel="Go back"
      >
        <Ionicons name="chevron-back" size={24} color={colors.text} />
      </Pressable>
      <Text
        accessibilityRole="header"
        numberOfLines={1}
        style={{
          flex: 1,
          textAlign: 'center',
          marginHorizontal: 8,
          fontWeight: '700',
          color: colors.text,
          fontSize: 16,
        }}
      >
        {title}
      </Text>
      <View style={{ minWidth: 24, alignItems: 'flex-end' }}>{right}</View>
    </View>
  );
};
