import React from 'react';
import { View, StyleSheet, ViewProps } from 'react-native';
import { colors, rounded, spacing } from '../theme';

interface ArchedCardProps extends ViewProps {
  children: React.ReactNode;
}

export const ArchedCard: React.FC<ArchedCardProps> = ({ children, style, ...props }) => {
  return (
    <View style={[styles.card, style]} {...props}>
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderColor: colors.sandStone,
    borderWidth: 1,
    borderTopLeftRadius: rounded.xl * 1.5, // Exaggerated arch for Mihrab effect
    borderTopRightRadius: rounded.xl * 1.5,
    borderBottomLeftRadius: rounded.default,
    borderBottomRightRadius: rounded.default,
    padding: spacing.gutter,
    shadowColor: colors.goldLeaf,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 3,
  },
});
