import React, { useState, useEffect } from 'react';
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

const MONTHS = [
  'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
  'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'
];

const WEEKDAYS = ['L', 'M', 'M', 'J', 'V', 'S', 'D'];

export default function NexusCalendar({ 
  goToHome, 
  goToProfile, 
  goToCalendar, 
  goToTasks, 
  goToFocus 
}) {
  const { colors, isDark } = useTheme();
  
  const today = new Date();
  
  const [currentMonth, setCurrentMonth] = useState(today.getMonth());
  const [currentYear, setCurrentYear] = useState(today.getFullYear());
  const [selectedDate, setSelectedDate] = useState(null);
  const [showMonthPicker, setShowMonthPicker] = useState(false);
  const [events, setEvents] = useState([]);

  const getDaysInMonth = (year, month) => {
    return new Date(year, month + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (year, month) => {
    let day = new Date(year, month, 1).getDay();
    return day === 0 ? 6 : day - 1;
  };

  const daysInMonth = getDaysInMonth(currentYear, currentMonth);
  const firstDayIndex = getFirstDayOfMonth(currentYear, currentMonth);
  
  const calendarDays = [];
  
  for (let i = 0; i < firstDayIndex; i++) {
    calendarDays.push({ type: 'empty', key: `empty-${i}` });
  }
  
  for (let i = 1; i <= daysInMonth; i++) {
    calendarDays.push({ 
      type: 'day', 
      day: i, 
      key: `day-${i}`,
      isToday: i === today.getDate() && 
               currentMonth === today.getMonth() && 
               currentYear === today.getFullYear(),
      hasEvents: events.some(e => 
        e.day === i && 
        e.month === currentMonth && 
        e.year === currentYear
      )
    });
  }

  const handlePrevMonth = () => {
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear(currentYear - 1);
    } else {
      setCurrentMonth(currentMonth - 1);
    }
    setShowMonthPicker(false);
  };

  const handleNextMonth = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear(currentYear + 1);
    } else {
      setCurrentMonth(currentMonth + 1);
    }
    setShowMonthPicker(false);
  };

  const handleAddEvent = () => {
    console.log('Añadir evento');
  };

  const handleDayPress = (day) => {
    if (day.type === 'day') {
      setSelectedDate(day.day);
      console.log(`Día seleccionado: ${day.day}/${currentMonth + 1}/${currentYear}`);
    }
  };

  const handleSuggestionPress = (type) => {
    console.log('Sugerencia:', type);
  };

  const handleNavigate = (screen) => {
    console.log('Navegando a:', screen);
    switch (screen) {
      case 'home':
        goToHome?.();
        break;
      case 'calendar':
        goToCalendar?.();
        break;
      case 'tasks':
        goToTasks?.();
        break;
      case 'focus':
        goToFocus?.();
        break;
      case 'profile':
        goToProfile?.();
        break;
      default:
        break;
    }
  };

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: colors.background }]}>
      <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} backgroundColor={colors.background} />
      
      <View style={[styles.header, { borderBottomColor: colors.border, backgroundColor: colors.background }]}>
        <View style={styles.headerLeft}>
          <Text style={[TYPOGRAPHY.h3, { color: colors.primary }]}>📅</Text>
          <TouchableOpacity 
            style={styles.monthSelector}
            onPress={() => setShowMonthPicker(!showMonthPicker)}
          >
            <Text style={[TYPOGRAPHY.h3, { color: colors.textPrimary }]}>
              {MONTHS[currentMonth]} {currentYear}
            </Text>
            <Text style={[styles.dropdownIcon, { color: colors.textMuted }]}>⌄</Text>
          </TouchableOpacity>
        </View>
        
        <View style={styles.headerRight}>
          <TouchableOpacity style={styles.headerButton}>
            <Text style={[styles.headerButtonIcon, { color: colors.textMuted }]}>🔍</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.headerButton}>
            <Text style={[styles.headerButtonIcon, { color: colors.textMuted }]}>⋯</Text>
          </TouchableOpacity>
        </View>
      </View>

      {showMonthPicker && (
        <View style={[styles.monthPicker, { backgroundColor: colors.surface, borderBottomColor: colors.border }]}>
          <View style={styles.monthPickerHeader}>
            <TouchableOpacity onPress={handlePrevMonth} style={styles.monthPickerArrowBtn}>
              <Text style={[styles.monthPickerArrow, { color: colors.primary }]}>←</Text>
            </TouchableOpacity>
            <Text style={[TYPOGRAPHY.h3, { color: colors.textPrimary }]}>{MONTHS[currentMonth]} {currentYear}</Text>
            <TouchableOpacity onPress={handleNextMonth} style={styles.monthPickerArrowBtn}>
              <Text style={[styles.monthPickerArrow, { color: colors.primary }]}>→</Text>
            </TouchableOpacity>
          </View>
          
          <View style={styles.yearSelector}>
            <TouchableOpacity onPress={() => setCurrentYear(currentYear - 1)}>
              <Text style={[styles.yearArrow, { color: colors.primary }]}>-</Text>
            </TouchableOpacity>
            <Text style={[TYPOGRAPHY.h3, { color: colors.textPrimary }]}>{currentYear}</Text>
            <TouchableOpacity onPress={() => setCurrentYear(currentYear + 1)}>
              <Text style={[styles.yearArrow, { color: colors.primary }]}>+</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}

      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.calendarGrid}>
          <View style={styles.weekDaysRow}>
            {WEEKDAYS.map((day, index) => (
              <Text 
                key={index} 
                style={[
                  styles.weekDayLabel,
                  (index === 5 || index === 6) && styles.weekendLabel,
                  { color: index === 5 || index === 6 ? colors.textMuted : colors.textPrimary }
                ]}
              >
                {day}
              </Text>
            ))}
          </View>

          <View style={[styles.daysGrid, { borderTopColor: colors.border }]}>
            {calendarDays.map((item) => {
              if (item.type === 'empty') {
                return <View key={item.key} style={[styles.emptyDay, { borderColor: colors.border }]} />;
              }
              
              return (
                <TouchableOpacity
                  key={item.key}
                  style={[
                    styles.dayCell,
                    { borderColor: colors.border },
                    item.isToday && [styles.todayCell, { backgroundColor: `${colors.primary}10`, borderColor: colors.primary }],
                    selectedDate === item.day && [styles.selectedCell, { backgroundColor: colors.primary }],
                  ]}
                  onPress={() => handleDayPress(item)}
                >
                  <Text style={[
                    styles.dayText,
                    { color: colors.textSecondary },
                    item.isToday && [styles.todayText, { color: colors.primary }],
                    selectedDate === item.day && [styles.selectedText, { color: colors.white }],
                  ]}>
                    {item.day}
                  </Text>
                  {item.hasEvents && <View style={[styles.eventDot, { backgroundColor: colors.primary }]} />}
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {selectedDate && (
          <View style={[styles.selectedDayInfo, { backgroundColor: colors.card, borderColor: colors.primary }]}>
            <Text style={[TYPOGRAPHY.h3, { color: colors.textPrimary }]}>
              {selectedDate} de {MONTHS[currentMonth]} {currentYear}
            </Text>
            <Text style={[TYPOGRAPHY.body, { color: colors.textSecondary }]}>
              No hay eventos programados
            </Text>
          </View>
        )}

        {!selectedDate && (
          <View style={styles.emptyState}>
            <View style={styles.emptyIconContainer}>
              <View style={[styles.emptyIconCircle, { backgroundColor: `${colors.primary}10` }]}>
                <Text style={styles.emptyIcon}>📅</Text>
              </View>
              <View style={[styles.emptyBadge, { backgroundColor: colors.background }]}>
                <Text style={[styles.emptyBadgeIcon, { color: colors.primary }]}>✨</Text>
              </View>
            </View>
            
            <Text style={[TYPOGRAPHY.h2, styles.emptyTitle, { color: colors.textPrimary }]}>Tu agenda está despejada</Text>
            <Text style={[TYPOGRAPHY.body, styles.emptyDescription, { color: colors.textSecondary }]}>
              Comienza a organizar tus clases y entregas para que{' '}
              <Text style={{ color: colors.primary, fontWeight: '600' }}>FocusAI</Text> te ayude a optimizar tu tiempo.
            </Text>
            
            <TouchableOpacity 
              style={[styles.primaryButton, { backgroundColor: colors.primary }]}
              onPress={handleAddEvent}
            >
              <Text style={[styles.primaryButtonText, { color: colors.white }]}>Añadir mi primer evento</Text>
            </TouchableOpacity>
          </View>
        )}

        <View style={styles.suggestionsSection}>
          <View style={styles.suggestionsHeader}>
            <Text style={[TYPOGRAPHY.caption, { color: colors.primary }]}>✨</Text>
            <Text style={[TYPOGRAPHY.caption, { color: colors.textMuted }]}>Sugerencias de FocusAI</Text>
          </View>

          <View style={styles.suggestionsList}>
            <TouchableOpacity 
              style={[styles.suggestionCard, { backgroundColor: colors.card, borderColor: colors.border }]}
              onPress={() => handleSuggestionPress('schedule')}
            >
              <View style={[styles.suggestionIconContainer, { backgroundColor: colors.border }]}>
                <Text style={styles.suggestionIcon}>📚</Text>
              </View>
              <View style={styles.suggestionContent}>
                <Text style={[TYPOGRAPHY.body, { color: colors.textPrimary }]}>Sincroniza tu horario escolar</Text>
                <Text style={[TYPOGRAPHY.small, { color: colors.textMuted }]}>Detección automática de clases</Text>
              </View>
              <Text style={[styles.suggestionArrow, { color: colors.textMuted }]}>›</Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={[styles.suggestionCard, { backgroundColor: colors.card, borderColor: colors.border }]}
              onPress={() => handleSuggestionPress('import')}
            >
              <View style={[styles.suggestionIconContainer, { backgroundColor: colors.border }]}>
                <Text style={styles.suggestionIcon}>🔄</Text>
              </View>
              <View style={styles.suggestionContent}>
                <Text style={[TYPOGRAPHY.body, { color: colors.textPrimary }]}>Importar calendario de Google</Text>
                <Text style={[TYPOGRAPHY.small, { color: colors.textMuted }]}>Conecta tus eventos existentes</Text>
              </View>
              <Text style={[styles.suggestionArrow, { color: colors.textMuted }]}>›</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={{ height: LAYOUT.spacing.xxl }} />
      </ScrollView>

      <BottomNav 
        currentScreen="calendar" 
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
    paddingVertical: LAYOUT.spacing.md,
    borderBottomWidth: 1,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: LAYOUT.spacing.sm,
  },
  monthSelector: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: LAYOUT.spacing.xs,
  },
  dropdownIcon: {
    fontSize: 18,
  },
  headerRight: {
    flexDirection: 'row',
    gap: LAYOUT.spacing.md,
  },
  headerButton: {
    padding: LAYOUT.spacing.xs,
  },
  headerButtonIcon: {
    fontSize: 22,
  },
  monthPicker: {
    padding: LAYOUT.spacing.md,
    borderBottomWidth: 1,
  },
  monthPickerHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: LAYOUT.spacing.md,
  },
  monthPickerArrowBtn: {
    padding: LAYOUT.spacing.sm,
  },
  monthPickerArrow: {
    fontSize: 20,
  },
  yearSelector: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: LAYOUT.spacing.lg,
  },
  yearArrow: {
    fontSize: 24,
    paddingHorizontal: LAYOUT.spacing.md,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 100,
  },
  calendarGrid: {
    marginTop: LAYOUT.spacing.md,
    paddingHorizontal: LAYOUT.spacing.sm,
  },
  weekDaysRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: LAYOUT.spacing.sm,
    paddingHorizontal: LAYOUT.spacing.xs,
  },
  weekDayLabel: {
    width: 40,
    textAlign: 'center',
    ...TYPOGRAPHY.small,
    fontWeight: 'bold',
  },
  weekendLabel: {},
  daysGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    borderTopWidth: 1,
  },
  emptyDay: {
    width: `${100/7}%`,
    aspectRatio: 1,
    borderBottomWidth: 1,
    borderRightWidth: 1,
    backgroundColor: 'transparent',
  },
  dayCell: {
    width: `${100/7}%`,
    aspectRatio: 1,
    borderBottomWidth: 1,
    borderRightWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  dayText: {
    fontSize: 14,
  },
  todayCell: {
    borderWidth: 1,
  },
  todayText: {
    fontWeight: 'bold',
  },
  selectedCell: {},
  selectedText: {
    fontWeight: 'bold',
  },
  eventDot: {
    position: 'absolute',
    bottom: LAYOUT.spacing.xs,
    width: 4,
    height: 4,
    borderRadius: 2,
  },
  selectedDayInfo: {
    margin: LAYOUT.spacing.md,
    padding: LAYOUT.spacing.md,
    borderRadius: LAYOUT.borderRadius.md,
    borderWidth: 1,
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: LAYOUT.spacing.xl,
    paddingTop: LAYOUT.spacing.xl,
  },
  emptyIconContainer: {
    position: 'relative',
    marginBottom: LAYOUT.spacing.xl,
  },
  emptyIconCircle: {
    width: 96,
    height: 96,
    borderRadius: LAYOUT.borderRadius.round,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyIcon: {
    fontSize: 48,
  },
  emptyBadge: {
    position: 'absolute',
    bottom: -4,
    right: -4,
    padding: LAYOUT.spacing.xs,
    borderRadius: LAYOUT.borderRadius.round,
  },
  emptyBadgeIcon: {
    fontSize: 24,
  },
  emptyTitle: {
    marginBottom: LAYOUT.spacing.md,
    textAlign: 'center',
  },
  emptyDescription: {
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: LAYOUT.spacing.xl,
    maxWidth: 300,
  },
  primaryButton: {
    paddingVertical: LAYOUT.spacing.md,
    paddingHorizontal: LAYOUT.spacing.xl,
    borderRadius: LAYOUT.borderRadius.md,
    alignItems: 'center',
    ...SHADOWS.medium,
  },
  primaryButtonText: {
    fontSize: 16,
    fontWeight: '600',
  },
  suggestionsSection: {
    paddingHorizontal: LAYOUT.spacing.md,
    marginTop: LAYOUT.spacing.xl,
  },
  suggestionsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: LAYOUT.spacing.sm,
    marginBottom: LAYOUT.spacing.md,
    paddingHorizontal: LAYOUT.spacing.sm,
  },
  suggestionsList: {
    gap: LAYOUT.spacing.md,
  },
  suggestionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: LAYOUT.spacing.md,
    borderRadius: LAYOUT.borderRadius.lg,
    borderWidth: 1,
    borderStyle: 'dashed',
  },
  suggestionIconContainer: {
    width: 44,
    height: 44,
    borderRadius: LAYOUT.borderRadius.sm,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: LAYOUT.spacing.md,
  },
  suggestionIcon: {
    fontSize: 20,
  },
  suggestionContent: {
    flex: 1,
  },
  suggestionArrow: {
    fontSize: 20,
  },
});