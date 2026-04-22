import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Alert,
  Image,
  StatusBar,
} from 'react-native';
import { useTheme } from './ThemeContext';
import { TYPOGRAPHY, LAYOUT, SHADOWS, LOGO_SIZES } from './styles';

import ClarIALogo from './assets/ClarIA_Logo.png';

const API_URL = 'http://shortcut-crave-vest.ngrok-free.dev/nexus-api';

export default function NexusProfile({ usuario, onLogout, goToHome }) {
  const { colors, isDark, toggleTheme } = useTheme();
  const [loading, setLoading] = useState(true);
  const [perfil, setPerfil] = useState(null);
  const [error, setError] = useState(null);

  const fetchWithErrorHandling = async (url) => {
    try {
      const response = await fetch(url);
      const text = await response.text();
      
      try {
        return JSON.parse(text);
      } catch (e) {
        console.error(`❌ Error parseando JSON de ${url}:`, text.substring(0, 200));
        throw new Error(`La URL ${url} devolvió HTML en lugar de JSON`);
      }
    } catch (error) {
      throw error;
    }
  };

  const cargarPerfil = useCallback(async () => {
    if (!usuario?.id) {
      setLoading(false);
      setError('No hay usuario activo');
      return;
    }

    try {
      setLoading(true);
      setError(null);
      
      const data = await fetchWithErrorHandling(`${API_URL}/perfil.php?id=${usuario.id}`);
      
      if (!data.success) {
        throw new Error(data.error || 'Error al cargar perfil');
      }
      
      let estadoNombre = 'No especificado';
      if (data.usuario.estado_id) {
        try {
          const estadoData = await fetchWithErrorHandling(`${API_URL}/catalogos/estado.php?id=${data.usuario.estado_id}`);
          if (estadoData.success) {
            estadoNombre = estadoData.estado.nombre;
          }
        } catch (e) {
          console.error('Error cargando estado:', e.message);
        }
      }
      
      let plantelNombre = 'No especificado';
      if (data.usuario.plantel_id) {
        try {
          const plantelData = await fetchWithErrorHandling(`${API_URL}/catalogos/plantel.php?id=${data.usuario.plantel_id}`);
          if (plantelData.success) {
            plantelNombre = plantelData.plantel.nombre;
          }
        } catch (e) {
          console.error('Error cargando plantel:', e.message);
        }
      }
      
      let carreraNombre = 'No especificada';
      if (data.usuario.carrera_id) {
        try {
          const carreraData = await fetchWithErrorHandling(`${API_URL}/catalogos/carrera.php?id=${data.usuario.carrera_id}`);
          if (carreraData.success) {
            carreraNombre = carreraData.carrera.nombre;
          }
        } catch (e) {
          console.error('Error cargando carrera:', e.message);
        }
      }
      
      let intereses = [];
      if (data.usuario.intereses) {
        try {
          intereses = typeof data.usuario.intereses === 'string' 
            ? JSON.parse(data.usuario.intereses) 
            : data.usuario.intereses;
        } catch (e) {
          console.error('Error parseando intereses:', e);
        }
      }
      
      setPerfil({
        id: data.usuario.id,
        nombre: data.usuario.nombre,
        correo: data.usuario.correo,
        estado: estadoNombre,
        estado_id: data.usuario.estado_id,
        plantel: plantelNombre,
        plantel_id: data.usuario.plantel_id,
        carrera: carreraNombre,
        carrera_id: data.usuario.carrera_id,
        intereses: intereses,
        horario: data.usuario.horario || 'manana',
        tecnica: data.usuario.tecnica || 'pomodoro',
        tema: data.usuario.tema || 'dark',
        personalidad: data.usuario.personalidad || 'motivadora',
      });
      
    } catch (error) {
      console.error('❌ Error cargando perfil:', error);
      setError(error.message);
    } finally {
      setLoading(false);
    }
  }, [usuario?.id]);

  useEffect(() => {
    cargarPerfil();
  }, [cargarPerfil]);

  const handleLogout = () => {
    Alert.alert(
      'Cerrar sesión',
      '¿Estás seguro de que quieres cerrar sesión?',
      [
        { text: 'Cancelar', style: 'cancel' },
        { 
          text: 'Cerrar sesión', 
          onPress: () => {
            onLogout();
          },
          style: 'destructive'
        },
      ]
    );
  };

  const getHorarioLabel = (id) => {
    const horarios = {
      'manana': '🌅 Mañana (6:00 AM - 12:00 PM)',
      'tarde': '☀️ Tarde (12:00 PM - 6:00 PM)',
      'noche': '🌙 Noche (6:00 PM - 12:00 AM)',
    };
    return horarios[id] || horarios.manana;
  };

  const getTecnicaLabel = (id) => {
    const tecnicas = {
      'pomodoro': '⏱️ Pomodoro (25/5)',
      'bloques': '🗓️ Bloques de tiempo',
    };
    return tecnicas[id] || tecnicas.pomodoro;
  };

  const getPersonalidadLabel = (id) => {
    const personalidades = {
      'motivadora': '✨ Motivadora',
      'estricta': '⏸️ Estricta',
      'analitica': '📊 Analítica',
    };
    return personalidades[id] || personalidades.motivadora;
  };

  if (loading) {
    return (
      <SafeAreaView style={[styles.safeArea, { backgroundColor: colors.background }]}>
        <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} backgroundColor={colors.background} />
        <View style={styles.centerContainer}>
          <Text style={[TYPOGRAPHY.body, { color: colors.textSecondary }]}>Cargando perfil...</Text>
        </View>
      </SafeAreaView>
    );
  }

  if (error || !perfil) {
    return (
      <SafeAreaView style={[styles.safeArea, { backgroundColor: colors.background }]}>
        <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} backgroundColor={colors.background} />
        <View style={styles.centerContainer}>
          <Text style={[TYPOGRAPHY.body, { color: colors.danger, textAlign: 'center', marginBottom: LAYOUT.spacing.md }]}>
            {error || 'Error al cargar perfil'}
          </Text>
          <TouchableOpacity 
            style={[styles.primaryButton, { backgroundColor: colors.primary }]} 
            onPress={cargarPerfil}
          >
            <Text style={[styles.primaryButtonText, { color: colors.white }]}>Reintentar</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={[styles.secondaryButton, { marginTop: LAYOUT.spacing.sm, borderColor: colors.primary }]} 
            onPress={goToHome}
          >
            <Text style={[styles.secondaryButtonText, { color: colors.primary }]}>Volver al Inicio</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: colors.background }]}>
      <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} backgroundColor={colors.background} />
      
      {/* Header con logo y botones */}
      <View style={[styles.header, { borderBottomColor: colors.border, backgroundColor: colors.background }]}>
        <TouchableOpacity onPress={goToHome} style={styles.headerButton}>
          <Text style={[styles.headerButtonText, { color: colors.primary }]}>←</Text>
        </TouchableOpacity>
        
        <View style={styles.headerCenter}>
          <Image 
            source={ClarIALogo} 
            style={styles.headerLogo}
            resizeMode="contain"
          />
          <Text style={[TYPOGRAPHY.h3, styles.headerTitle, { color: colors.textPrimary }]}>Mi Perfil</Text>
        </View>
        
        <TouchableOpacity onPress={toggleTheme} style={styles.headerButton}>
          <Text style={[styles.headerButtonText, { color: colors.primary }]}>
            {isDark ? '☀️' : '🌙'}
          </Text>
        </TouchableOpacity>
      </View>

      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.avatarSection}>
          <View style={[
            styles.avatarLarge, 
            { 
              borderColor: colors.primary,
              backgroundColor: 'transparent'
            }
          ]}>
            <Image 
              source={ClarIALogo} 
              style={styles.avatarLogo}
              resizeMode="contain"
            />
            <View style={[styles.onlineDot, { backgroundColor: colors.success, borderColor: colors.background }]} />
          </View>
          <Text style={[TYPOGRAPHY.h2, styles.userName, { color: colors.textPrimary }]}>{perfil.nombre}</Text>
          <Text style={[TYPOGRAPHY.body, { color: colors.textSecondary }]}>{perfil.correo}</Text>
        </View>

        <View style={styles.statsGrid}>
          <View style={[styles.statCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <Text style={[TYPOGRAPHY.h2, { color: colors.primary }]}>0</Text>
            <Text style={[TYPOGRAPHY.small, { color: colors.textMuted }]}>Materias</Text>
          </View>
          <View style={[styles.statCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <Text style={[TYPOGRAPHY.h2, { color: colors.primary }]}>0</Text>
            <Text style={[TYPOGRAPHY.small, { color: colors.textMuted }]}>Tareas</Text>
          </View>
          <View style={[styles.statCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <Text style={[TYPOGRAPHY.h2, { color: colors.primary }]}>0</Text>
            <Text style={[TYPOGRAPHY.small, { color: colors.textMuted }]}>FocusAI</Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={[TYPOGRAPHY.caption, { color: colors.textMuted }]}>📚 Información académica</Text>
          
          <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <View style={styles.infoRow}>
              <Text style={[TYPOGRAPHY.small, { color: colors.textMuted }]}>Carrera</Text>
              <Text style={[TYPOGRAPHY.body, { color: colors.textPrimary }]}>{perfil.carrera}</Text>
            </View>
            <View style={[styles.divider, { backgroundColor: colors.border }]} />
            <View style={styles.infoRow}>
              <Text style={[TYPOGRAPHY.small, { color: colors.textMuted }]}>Estado</Text>
              <Text style={[TYPOGRAPHY.body, { color: colors.textPrimary }]}>{perfil.estado}</Text>
            </View>
            <View style={[styles.divider, { backgroundColor: colors.border }]} />
            <View style={styles.infoRow}>
              <Text style={[TYPOGRAPHY.small, { color: colors.textMuted }]}>Plantel</Text>
              <Text style={[TYPOGRAPHY.body, { color: colors.textPrimary }]}>{perfil.plantel}</Text>
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={[TYPOGRAPHY.caption, { color: colors.textMuted }]}>🎯 Intereses</Text>
          <View style={styles.interesesContainer}>
            {perfil.intereses && perfil.intereses.length > 0 ? (
              perfil.intereses.map((interes, index) => (
                <View key={index} style={[styles.badge, { backgroundColor: `${colors.primary}20` }]}>
                  <Text style={[styles.badgeText, { color: colors.primary }]}>{interes}</Text>
                </View>
              ))
            ) : (
              <Text style={[TYPOGRAPHY.small, { color: colors.textMuted }]}>No hay intereses registrados</Text>
            )}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={[TYPOGRAPHY.caption, { color: colors.textMuted }]}>⚙️ Preferencias de estudio</Text>
          
          <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <View style={styles.prefRow}>
              <Text style={styles.prefEmoji}>⏰</Text>
              <View style={styles.prefContent}>
                <Text style={[TYPOGRAPHY.small, { color: colors.textMuted }]}>Horario preferido</Text>
                <Text style={[TYPOGRAPHY.body, { color: colors.textPrimary }]}>{getHorarioLabel(perfil.horario)}</Text>
              </View>
            </View>
            
            <View style={[styles.divider, { backgroundColor: colors.border }]} />
            
            <View style={styles.prefRow}>
              <Text style={styles.prefEmoji}>🧠</Text>
              <View style={styles.prefContent}>
                <Text style={[TYPOGRAPHY.small, { color: colors.textMuted }]}>Técnica de estudio</Text>
                <Text style={[TYPOGRAPHY.body, { color: colors.textPrimary }]}>{getTecnicaLabel(perfil.tecnica)}</Text>
              </View>
            </View>
            
            <View style={[styles.divider, { backgroundColor: colors.border }]} />
            
            <View style={styles.prefRow}>
              <Text style={styles.prefEmoji}>🤖</Text>
              <View style={styles.prefContent}>
                <Text style={[TYPOGRAPHY.small, { color: colors.textMuted }]}>Personalidad FocusAI</Text>
                <Text style={[TYPOGRAPHY.body, { color: colors.textPrimary }]}>{getPersonalidadLabel(perfil.personalidad)}</Text>
              </View>
            </View>
            
            <View style={[styles.divider, { backgroundColor: colors.border }]} />
            
            <View style={styles.prefRow}>
              <Text style={styles.prefEmoji}>🎨</Text>
              <View style={styles.prefContent}>
                <Text style={[TYPOGRAPHY.small, { color: colors.textMuted }]}>Tema</Text>
                <Text style={[TYPOGRAPHY.body, { color: colors.textPrimary }]}>
                  {perfil.tema === 'dark' ? '🌙 Oscuro' : perfil.tema === 'light' ? '☀️ Claro' : '⚙️ Sistema'}
                </Text>
              </View>
            </View>
          </View>
        </View>

        <TouchableOpacity 
          style={[styles.dangerButton, { backgroundColor: colors.danger }]} 
          onPress={handleLogout}
        >
          <Text style={[styles.dangerButtonText, { color: colors.white }]}>Cerrar sesión</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={[styles.secondaryButton, { marginTop: LAYOUT.spacing.sm, borderColor: colors.primary }]} 
          onPress={goToHome}
        >
          <Text style={[styles.secondaryButtonText, { color: colors.primary }]}>← Volver al Inicio</Text>
        </TouchableOpacity>

        <View style={{ height: LAYOUT.spacing.xl }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1 },
  centerContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: LAYOUT.spacing.lg,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: LAYOUT.spacing.md,
    paddingVertical: LAYOUT.spacing.md,
    borderBottomWidth: 1,
  },
  headerButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerButtonText: { fontSize: 24 },
  headerCenter: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: LAYOUT.spacing.sm,
  },
  headerLogo: {
    width: LOGO_SIZES.small,
    height: LOGO_SIZES.small,
  },
  headerTitle: {},
  primaryButton: {
    paddingVertical: LAYOUT.spacing.md,
    paddingHorizontal: LAYOUT.spacing.lg,
    borderRadius: LAYOUT.borderRadius.md,
    alignItems: 'center',
    ...SHADOWS.medium,
  },
  primaryButtonText: {
    fontSize: 16,
    fontWeight: '600',
  },
  secondaryButton: {
    paddingVertical: LAYOUT.spacing.md,
    paddingHorizontal: LAYOUT.spacing.lg,
    borderRadius: LAYOUT.borderRadius.md,
    alignItems: 'center',
    borderWidth: 1,
  },
  secondaryButtonText: {
    fontSize: 16,
    fontWeight: '600',
  },
  dangerButton: {
    paddingVertical: LAYOUT.spacing.md,
    paddingHorizontal: LAYOUT.spacing.lg,
    borderRadius: LAYOUT.borderRadius.md,
    alignItems: 'center',
    ...SHADOWS.medium,
  },
  dangerButtonText: {
    fontSize: 16,
    fontWeight: '600',
  },
  scrollView: { flex: 1 },
  scrollContent: {
    paddingHorizontal: LAYOUT.spacing.lg,
    paddingTop: LAYOUT.spacing.xl,
    paddingBottom: LAYOUT.spacing.xl,
  },
  avatarSection: {
    alignItems: 'center',
    marginBottom: LAYOUT.spacing.xl,
  },
  avatarLarge: {
    width: LOGO_SIZES.xl,
    height: LOGO_SIZES.xl,
    borderRadius: LOGO_SIZES.xl / 2,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: LAYOUT.spacing.md,
    position: 'relative',
    borderWidth: 2,
  },
  avatarLogo: {
    width: LOGO_SIZES.large,
    height: LOGO_SIZES.large,
  },
  onlineDot: {
    position: 'absolute',
    bottom: LAYOUT.spacing.xs,
    right: LAYOUT.spacing.xs,
    width: 18,
    height: 18,
    borderRadius: LAYOUT.borderRadius.round,
    borderWidth: 3,
  },
  userName: { marginBottom: LAYOUT.spacing.xs },
  statsGrid: {
    flexDirection: 'row',
    gap: LAYOUT.spacing.md,
    marginBottom: LAYOUT.spacing.xl,
  },
  statCard: {
    flex: 1,
    borderRadius: LAYOUT.borderRadius.md,
    padding: LAYOUT.spacing.md,
    alignItems: 'center',
    borderWidth: 1,
  },
  section: { marginBottom: LAYOUT.spacing.xl },
  card: {
    borderRadius: LAYOUT.borderRadius.md,
    padding: LAYOUT.spacing.md,
    borderWidth: 1,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: LAYOUT.spacing.sm,
  },
  divider: { height: 1, marginVertical: LAYOUT.spacing.xs },
  interesesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: LAYOUT.spacing.sm,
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
  prefRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: LAYOUT.spacing.sm,
  },
  prefEmoji: {
    fontSize: 24,
    marginRight: LAYOUT.spacing.md,
  },
  prefContent: { flex: 1 },
});