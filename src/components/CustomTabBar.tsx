import React from 'react';
import { View, TouchableOpacity, StyleSheet, SafeAreaView } from 'react-native';
import { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { MaterialIcons } from '@expo/vector-icons';
import { colors, typography, spacing, rounded } from '../theme';
import { Typography } from './Typography';

export const CustomTabBar = ({ state, descriptors, navigation }: BottomTabBarProps) => {
  return (
    <View style={styles.container}>
      <SafeAreaView style={styles.content}>
        {state.routes.map((route, index) => {
          const { options } = descriptors[route.key];
          const isFocused = state.index === index;

          const onPress = () => {
            const event = navigation.emit({
              type: 'tabPress',
              target: route.key,
              canPreventDefault: true,
            });

            if (!isFocused && !event.defaultPrevented) {
              navigation.navigate(route.name, route.params);
            }
          };

          const onLongPress = () => {
            navigation.emit({
              type: 'tabLongPress',
              target: route.key,
            });
          };

          let iconName: any = 'home';
          let label = 'Home';
          if (route.name === 'Home') {
            iconName = 'home';
            label = 'Home';
          } else if (route.name === 'Chat') {
            iconName = 'chat-bubble-outline';
            label = 'Chat';
          } else if (route.name === 'Library') {
            iconName = 'menu-book';
            label = 'Library';
          } else if (route.name === 'Prayer') {
            iconName = 'explore';
            label = 'Tools';
          }

          return (
            <TouchableOpacity
              key={index}
              accessibilityRole="button"
              accessibilityState={isFocused ? { selected: true } : {}}
              onPress={onPress}
              onLongPress={onLongPress}
              style={[styles.tabButton, isFocused && styles.tabButtonActive]}
              activeOpacity={0.8}
            >
              <MaterialIcons 
                name={iconName} 
                size={24} 
                color={isFocused ? colors.parchmentWhite : colors.midnightGreen} 
              />
              <Typography 
                variant="labelCaps" 
                style={[
                  styles.tabLabel, 
                  { color: isFocused ? colors.parchmentWhite : colors.midnightGreen }
                ]}
              >
                {label}
              </Typography>
            </TouchableOpacity>
          );
        })}
      </SafeAreaView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.surface,
    borderTopWidth: 1,
    borderTopColor: colors.sandStone,
    elevation: 8,
    shadowColor: colors.goldLeaf,
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.05,
    shadowRadius: 12,
  },
  content: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingVertical: spacing.base,
    paddingHorizontal: spacing.gutter,
  },
  tabButton: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.base,
    paddingHorizontal: spacing.gutter * 1.5,
    borderRadius: rounded.xl,
  },
  tabButtonActive: {
    backgroundColor: colors.emeraldDeep,
  },
  tabLabel: {
    fontSize: 10,
    marginTop: 4,
    textTransform: 'capitalize',
  },
});
