import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Dimensions,
  FlatList,
  Image,
  StatusBar,
} from 'react-native';
import { useTheme } from './ThemeContext';
import { TYPOGRAPHY, LAYOUT, SHADOWS, LOGO_SIZES } from './styles';

import ClarIALogo from './assets/ClarIA_Logo.png';

const { width } = Dimensions.get('window');

const SLIDES = [
  {
    id: '1',
    title: 'Bienvenido a',
    titleAccent: 'ClarIA',
    description: 'Tu espacio de estudio todo-en-uno, impulsado por inteligencia artificial para potenciar tu aprendizaje.',
  },
  {
    id: '2',
    title: 'FocusAI a tu',
    titleAccent: 'servicio',
    description: 'Deja que nuestra inteligencia artificial optimice tu estudio. FocusAI prioriza tus tareas, bloquea distracciones y te sugiere descansos para cuidar tu bienestar mental.',
  },
  {
    id: '3',
    title: 'Colaboración',
    titleAccent: 'sin límites',
    description: 'Crea espacios compartidos por materias, comparte apuntes y conéctate con otros estudiantes en nuestro Hub de comunidad.',
  },
];

function Slide({ item }) {
  const { colors } = useTheme();
  
  return (
    <View style={[styles.slide, { width }]}>
      <View style={[styles.illustrationContainer, SHADOWS.medium, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        <Image 
          source={ClarIALogo} 
          style={styles.logoImage}
          resizeMode="contain"
        />
      </View>

      <View style={styles.textContainer}>
        <Text style={[TYPOGRAPHY.title, { color: colors.textPrimary }]}>
          {item.title}{' '}
          <Text style={[styles.titleAccent, { color: colors.primary }]}>{item.titleAccent}</Text>
        </Text>
        <Text style={[TYPOGRAPHY.body, styles.description, { color: colors.textSecondary }]}>
          {item.description}
        </Text>
      </View>
    </View>
  );
}

export default function NexusOnboarding({ onFinish }) {
  const { colors, isDark } = useTheme();
  const [currentIndex, setCurrentIndex] = useState(0);
  const flatListRef = useRef(null);

  const goNext = () => {
    if (currentIndex < SLIDES.length - 1) {
      const next = currentIndex + 1;
      flatListRef.current?.scrollToIndex({ index: next, animated: true });
      setCurrentIndex(next);
    } else {
      onFinish();
    }
  };

  const skip = () => onFinish();

  const isLast = currentIndex === SLIDES.length - 1;

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: colors.background }]}>
      <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} backgroundColor={colors.background} />
      
      <View style={styles.topBar}>
        <View style={{ width: 60 }} />
        <TouchableOpacity onPress={skip} style={styles.skipButton}>
          <Text style={[TYPOGRAPHY.small, styles.skipText, { color: colors.textMuted }]}>Omitir</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.dotsRow}>
        {SLIDES.map((_, i) => (
          <View
            key={i}
            style={[
              styles.dot,
              { backgroundColor: i === currentIndex ? colors.primary : colors.border },
              i === currentIndex ? styles.dotActive : styles.dotInactive
            ]}
          />
        ))}
      </View>

      <FlatList
        ref={flatListRef}
        data={SLIDES}
        keyExtractor={item => item.id}
        horizontal
        pagingEnabled
        scrollEnabled={false}
        showsHorizontalScrollIndicator={false}
        renderItem={({ item }) => <Slide item={item} />}
        style={styles.flatList}
      />

      <View style={styles.bottomArea}>
        <TouchableOpacity 
          style={[styles.nextButton, { backgroundColor: colors.primary }]} 
          onPress={goNext} 
          activeOpacity={0.85}
        >
          <Text style={[styles.nextText, { color: colors.white }]}>
            {isLast ? 'Comenzar ahora' : 'Siguiente  →'}
          </Text>
        </TouchableOpacity>
        <View style={[styles.homeIndicator, { backgroundColor: colors.border }]} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: LAYOUT.spacing.xl,
    paddingTop: LAYOUT.spacing.sm,
    paddingBottom: LAYOUT.spacing.xs,
  },
  skipButton: {
    paddingVertical: LAYOUT.spacing.xs,
    paddingHorizontal: LAYOUT.spacing.xs,
  },
  skipText: {},
  dotsRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: LAYOUT.spacing.sm,
    marginBottom: LAYOUT.spacing.sm,
  },
  dot: {
    height: 6,
    borderRadius: LAYOUT.borderRadius.round,
  },
  dotActive: {
    width: 28,
  },
  dotInactive: {
    width: 6,
  },
  flatList: {
    flex: 1,
  },
  slide: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: LAYOUT.spacing.xl,
    paddingBottom: LAYOUT.spacing.md,
  },
  illustrationContainer: {
    width: LOGO_SIZES.xl * 2.2,
    height: LOGO_SIZES.xl * 2.2,
    borderRadius: (LOGO_SIZES.xl * 2.2) / 2,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: LAYOUT.spacing.xl,
    borderWidth: 1,
  },
  logoImage: {
    width: LOGO_SIZES.xl * 1.5,
    height: LOGO_SIZES.xl * 1.5,
  },
  textContainer: {
    alignItems: 'center',
    gap: LAYOUT.spacing.md,
    maxWidth: 320,
  },
  titleAccent: {},
  description: {
    textAlign: 'center',
  },
  bottomArea: {
    paddingHorizontal: LAYOUT.spacing.xl,
    paddingBottom: LAYOUT.spacing.xl,
    paddingTop: LAYOUT.spacing.md,
    alignItems: 'center',
    gap: LAYOUT.spacing.md,
  },
  nextButton: {
    width: '100%',
    paddingVertical: LAYOUT.spacing.md,
    borderRadius: LAYOUT.borderRadius.md,
    alignItems: 'center',
    ...SHADOWS.medium,
  },
  nextText: {
    fontSize: 16,
    fontWeight: '600',
  },
  homeIndicator: {
    width: 80,
    height: 4,
    borderRadius: LAYOUT.borderRadius.round,
  },
});