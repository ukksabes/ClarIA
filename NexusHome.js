import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import BottomNav from './BottomNav';
import { useTheme } from './ThemeContext';
import { TYPOGRAPHY, LAYOUT, SHADOWS } from './styles';

export default function NexusHome({ 
  usuario, 
  onProfilePress, 
  onCalendarPress,
  onTasksPress,
  onFocusPress 
}) {
  const { colors, isDark } = useTheme();
  const [completedSteps, setCompletedSteps] = useState(0);
  const userName = usuario?.nombre || 'Alex';

  const handleStepPress = (step) => {
    console.log('Paso presionado:', step);
  };

  const handleAddMateria = () => {
    console.log('Agregar materia');
  };

  const handleStartStudy = () => {
    console.log('Iniciar sesión de estudio');
  };

  const handleNavigate = (screen) => {
    console.log('Navegar a:', screen);
    switch (screen) {
      case 'profile':
        if (onProfilePress) onProfilePress();
        break;
      case 'calendar':
        if (onCalendarPress) onCalendarPress();
        break;
      case 'tasks':
        if (onTasksPress) onTasksPress();
        break;
      case 'focus':
        if (onFocusPress) onFocusPress();
        break;
      default:
        break;
    }
  };

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: colors.background }]}>
      <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} backgroundColor={colors.background} />
      
      <View style={[styles.header, { borderBottomColor: colors.border, backgroundColor: colors.background }]}>
        <View>
          <Text style={[TYPOGRAPHY.h2, { color: colors.textPrimary, marginBottom: LAYOUT.spacing.xs }]}>
            ¡Hola, {userName}!
          </Text>
          <Text style={[TYPOGRAPHY.body, { color: colors.textSecondary }]}>
            ¿Qué quieres estudiar hoy?
          </Text>
        </View>
        <TouchableOpacity onPress={() => onProfilePress?.()} style={[styles.avatarContainer, { borderColor: colors.primary, backgroundColor: colors.surface }]}>
          <Text style={[styles.avatarText, { color: colors.textPrimary }]}>👤</Text>
        </TouchableOpacity>
      </View>

      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={[styles.widgetCard, SHADOWS.medium, { backgroundColor: `${colors.info}20`, borderColor: `${colors.primary}30` }]}>
          <View style={styles.widgetHeader}>
            <View style={[styles.widgetIcon, { backgroundColor: `${colors.primary}20` }]}>
              <Text style={styles.widgetIconText}>✨</Text>
            </View>
            <Text style={[TYPOGRAPHY.h3, { color: colors.primary }]}>FocusAI</Text>
          </View>
          
          <Text style={[TYPOGRAPHY.body, styles.widgetMessage, { color: colors.textSecondary }]}>
            "Todavía no conozco tu ritmo, ¡empecemos a estudiar para aprender juntos!"
          </Text>
          
          <TouchableOpacity 
            style={[styles.primaryButton, { backgroundColor: colors.primary }]}
            onPress={handleStartStudy}
            activeOpacity={0.8}
          >
            <Text style={[styles.primaryButtonText, { color: colors.white }]}>Iniciar Sesión de Estudio</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={[TYPOGRAPHY.caption, { color: colors.textMuted }]}>Primeros pasos</Text>
            <View style={[styles.badge, { backgroundColor: `${colors.primary}20` }]}>
              <Text style={[styles.badgeText, { color: colors.primary }]}>{completedSteps}/3 completado</Text>
            </View>
          </View>

          <View style={styles.stepsContainer}>
            <TouchableOpacity 
              style={[styles.stepCard, { backgroundColor: colors.card, borderColor: colors.border }]}
              onPress={() => handleStepPress(1)}
              activeOpacity={0.7}
            >
              <View style={styles.stepLeft}>
                <View style={[
                  styles.checkbox, 
                  { borderColor: colors.textMuted },
                  completedSteps >= 1 && [styles.checkboxChecked, { backgroundColor: colors.primary, borderColor: colors.primary }]
                ]}>
                  {completedSteps >= 1 && <Text style={[styles.checkIcon, { color: colors.white }]}>✓</Text>}
                </View>
                <Text style={[TYPOGRAPHY.body, { color: colors.textSecondary }]}>Crea tu primera materia</Text>
              </View>
              <TouchableOpacity 
                style={[styles.addButton, { backgroundColor: `${colors.primary}20` }]}
                onPress={handleAddMateria}
              >
                <Text style={[styles.addButtonText, { color: colors.primary }]}>+</Text>
              </TouchableOpacity>
            </TouchableOpacity>

            <TouchableOpacity 
              style={[styles.stepCard, { backgroundColor: colors.card, borderColor: colors.border }]}
              onPress={() => handleStepPress(2)}
              activeOpacity={0.7}
            >
              <View style={styles.stepLeft}>
                <View style={[
                  styles.checkbox, 
                  { borderColor: colors.textMuted },
                  completedSteps >= 2 && [styles.checkboxChecked, { backgroundColor: colors.primary, borderColor: colors.primary }]
                ]}>
                  {completedSteps >= 2 && <Text style={[styles.checkIcon, { color: colors.white }]}>✓</Text>}
                </View>
                <Text style={[TYPOGRAPHY.body, { color: colors.textSecondary }]}>Agrega una tarea al calendario</Text>
              </View>
              <Text style={[styles.stepIcon, { color: colors.textMuted }]}>📅</Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={[styles.stepCard, { backgroundColor: colors.card, borderColor: colors.border }]}
              onPress={() => handleStepPress(3)}
              activeOpacity={0.7}
            >
              <View style={styles.stepLeft}>
                <View style={[
                  styles.checkbox, 
                  { borderColor: colors.textMuted },
                  completedSteps >= 3 && [styles.checkboxChecked, { backgroundColor: colors.primary, borderColor: colors.primary }]
                ]}>
                  {completedSteps >= 3 && <Text style={[styles.checkIcon, { color: colors.white }]}>✓</Text>}
                </View>
                <Text style={[TYPOGRAPHY.body, { color: colors.textSecondary }]}>Prueba tu primer test de FocusAI</Text>
              </View>
              <Text style={[styles.stepIcon, { color: colors.textMuted }]}>🧠</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.emptyState}>
          <View style={[styles.emptyIconContainer, { backgroundColor: colors.card }]}>
            <Text style={[styles.emptyIcon, { color: colors.textMuted }]}>📥</Text>
          </View>
          <Text style={[TYPOGRAPHY.small, styles.emptyText, { color: colors.textMuted }]}>
            No hay actividad reciente aún
          </Text>
        </View>
        
        <View style={{ height: LAYOUT.spacing.xxl }} />
      </ScrollView>

      <BottomNav 
        currentScreen="home" 
        onNavigate={handleNavigate} 
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: LAYOUT.spacing.lg,
    paddingTop: LAYOUT.spacing.md,
    paddingBottom: LAYOUT.spacing.md,
    borderBottomWidth: 1,
  },
  avatarContainer: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
  },
  avatarText: {
    fontSize: 20,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: LAYOUT.spacing.lg,
    paddingTop: LAYOUT.spacing.xl,
    paddingBottom: 100,
  },
  widgetCard: {
    padding: LAYOUT.spacing.lg,
    borderRadius: LAYOUT.borderRadius.xl,
    marginBottom: LAYOUT.spacing.xl,
    borderWidth: 1,
  },
  widgetHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: LAYOUT.spacing.sm,
    marginBottom: LAYOUT.spacing.md,
  },
  widgetIcon: {
    width: 32,
    height: 32,
    borderRadius: LAYOUT.borderRadius.round,
    alignItems: 'center',
    justifyContent: 'center',
  },
  widgetIconText: {
    fontSize: 16,
  },
  widgetMessage: {
    marginBottom: LAYOUT.spacing.md,
    fontStyle: 'italic',
  },
  primaryButton: {
    paddingVertical: LAYOUT.spacing.md,
    borderRadius: LAYOUT.borderRadius.md,
    alignItems: 'center',
    ...SHADOWS.medium,
  },
  primaryButtonText: {
    fontSize: 16,
    fontWeight: '600',
  },
  section: {
    marginBottom: LAYOUT.spacing.xl,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: LAYOUT.spacing.md,
  },
  badge: {
    paddingHorizontal: LAYOUT.spacing.sm,
    paddingVertical: LAYOUT.spacing.xs,
    borderRadius: LAYOUT.borderRadius.round,
    alignSelf: 'flex-start',
  },
  badgeText: {
    fontSize: 10,
    fontWeight: '600',
  },
  stepsContainer: {
    gap: LAYOUT.spacing.sm,
  },
  stepCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: LAYOUT.spacing.md,
    borderRadius: LAYOUT.borderRadius.md,
    borderWidth: 1,
  },
  stepLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: LAYOUT.spacing.md,
    flex: 1,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: LAYOUT.borderRadius.sm,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxChecked: {},
  checkIcon: {
    fontSize: 14,
    fontWeight: 'bold',
  },
  stepIcon: {
    fontSize: 20,
  },
  addButton: {
    width: 32,
    height: 32,
    borderRadius: LAYOUT.borderRadius.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addButtonText: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: LAYOUT.spacing.xl,
    opacity: 0.4,
  },
  emptyIconContainer: {
    width: 80,
    height: 80,
    borderRadius: LAYOUT.borderRadius.round,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: LAYOUT.spacing.md,
  },
  emptyIcon: {
    fontSize: 40,
  },
  emptyText: {
    fontStyle: 'italic',
  },
});