import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { useTheme } from './ThemeContext';
import { LAYOUT } from './styles';

export default function BottomNav({ currentScreen, onNavigate }) {
  const { colors } = useTheme();
  
  const navItems = [
    { id: 'home', icon: '🏠', label: 'Inicio' },
    { id: 'calendar', icon: '📅', label: 'Calendario' },
    { id: 'tasks', icon: '✅', label: 'Tareas' },
    { id: 'focus', icon: '⚡', label: 'Focus' },
    { id: 'profile', icon: '👤', label: 'Perfil' },
  ];

  return (
    <View style={[styles.container, { backgroundColor: colors.background, borderTopColor: colors.border }]}>
      {navItems.map((item) => (
        <TouchableOpacity
          key={item.id}
          style={styles.item}
          onPress={() => onNavigate(item.id)}
        >
          <Text style={[
            styles.icon,
            { color: currentScreen === item.id ? colors.primary : colors.textSecondary }
          ]}>
            {item.icon}
          </Text>
          <Text style={[
            styles.text,
            { color: currentScreen === item.id ? colors.primary : colors.textSecondary }
          ]}>
            {item.label}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingHorizontal: LAYOUT.spacing.sm,
    paddingBottom: 24,
    paddingTop: LAYOUT.spacing.sm,
    borderTopWidth: 1,
  },
  item: {
    alignItems: 'center',
    gap: LAYOUT.spacing.xs,
    padding: LAYOUT.spacing.sm,
  },
  icon: {
    fontSize: 22,
  },
  text: {
    fontSize: 10,
    fontWeight: '500',
  },
});