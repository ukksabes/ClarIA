import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Image,
  Alert,
  StatusBar,
} from 'react-native';
import { useTheme } from './ThemeContext';
import { TYPOGRAPHY, LAYOUT, SHADOWS, LOGO_SIZES } from './styles';

import ClarIALogo from './assets/ClarIA_Logo.png';
import AppleLogo from './assets/Apple_Logo.png';
import GoogleLogo from './assets/GoogleLogo.png';

const API = 'http://shortcut-crave-vest.ngrok-free.dev/nexus-api';

export default function NexusLogin({ onNavigateToRegister, onLoginSuccess }) {
  const { colors, isDark } = useTheme();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!email || !password)
      return Alert.alert('Error', 'Ingresa correo y contraseña');
    setLoading(true);
    try {
      const res = await fetch(`${API}/login.php`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ correo: email, password }),
      });
      const data = await res.json();
      if (!res.ok) return Alert.alert('Error', data.error);
      
      Alert.alert('¡Bienvenido!', `Hola ${data.usuario.nombre} 👋`);
      onLoginSuccess?.(data.usuario);
      
    } catch (e) {
      Alert.alert('Error', 'No se pudo conectar al servidor');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: colors.background }]}>
      <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} backgroundColor={colors.background} />
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.flex}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.header}>
            <View style={[styles.logoContainer, SHADOWS.medium]}>
              <Image 
                source={ClarIALogo} 
                style={styles.logoImage}
                resizeMode="contain"
              />
            </View>
            <Text style={[TYPOGRAPHY.title, styles.appName, { color: colors.textPrimary }]}>ClarIA</Text>
            <Text style={[TYPOGRAPHY.body, styles.tagline, { color: colors.textSecondary }]}>
              Tu espacio académico todo-en-uno
            </Text>
          </View>

          <View style={styles.form}>
            <View style={[styles.inputContainer, { backgroundColor: colors.surface, borderColor: colors.border }]}>
              <TextInput
                style={[styles.input, { color: colors.textPrimary }]}
                placeholder="correo@ejemplo.com"
                placeholderTextColor={colors.textMuted}
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
              />
            </View>

            <View style={[styles.inputContainer, styles.passwordContainer, { backgroundColor: colors.surface, borderColor: colors.border }]}>
              <TextInput
                style={[styles.input, styles.passwordInput, { color: colors.textPrimary }]}
                placeholder="••••••••"
                placeholderTextColor={colors.textMuted}
                value={password}
                onChangeText={setPassword}
                secureTextEntry={!showPassword}
                autoCapitalize="none"
              />
              <TouchableOpacity
                onPress={() => setShowPassword(!showPassword)}
                style={styles.eyeButton}
              >
                <Text style={[styles.eyeIcon, { color: colors.textMuted }]}>
                  {showPassword ? '👁️' : '👁️‍🗨️'}
                </Text>
              </TouchableOpacity>
            </View>

            <TouchableOpacity style={styles.forgotContainer}>
              <Text style={[TYPOGRAPHY.small, styles.forgotText, { color: colors.primary }]}>
                ¿Olvidaste tu contraseña?
              </Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={[styles.primaryButton, { backgroundColor: colors.primary }]} 
              onPress={handleLogin} 
              activeOpacity={0.85} 
              disabled={loading}
            >
              <Text style={[styles.primaryButtonText, { color: colors.white }]}>
                {loading ? 'Entrando...' : 'Entrar'}
              </Text>
            </TouchableOpacity>
          </View>

          <View style={styles.dividerRow}>
            <View style={[styles.dividerLine, { backgroundColor: colors.border }]} />
            <Text style={[TYPOGRAPHY.small, styles.dividerText, { color: colors.textMuted }]}>O CONTINÚA CON</Text>
            <View style={[styles.dividerLine, { backgroundColor: colors.border }]} />
          </View>

          <View style={styles.socialRow}>
            <TouchableOpacity 
              style={[styles.socialButton, { backgroundColor: colors.surface, borderColor: colors.border }]} 
              activeOpacity={0.8}
            >
              <Image source={GoogleLogo} style={styles.socialLogo} />
              <Text style={[TYPOGRAPHY.body, { color: colors.textPrimary }]}>Google</Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={[styles.socialButton, { backgroundColor: colors.surface, borderColor: colors.border }]} 
              activeOpacity={0.8}
            >
              <Image source={AppleLogo} style={styles.appleLogo} />
              <Text style={[TYPOGRAPHY.body, { color: colors.textPrimary }]}>Apple</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.registerRow}>
            <Text style={[TYPOGRAPHY.small, { color: colors.textSecondary }]}>¿No tienes una cuenta? </Text>
            <TouchableOpacity onPress={onNavigateToRegister}>
              <Text style={[TYPOGRAPHY.small, styles.registerLink, { color: colors.primary }]}>
                Regístrate gratis
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  safeArea: { flex: 1 },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: LAYOUT.spacing.xl,
    paddingTop: LAYOUT.spacing.xl * 2,
    paddingBottom: LAYOUT.spacing.xl,
    alignItems: 'center',
  },
  header: {
    alignItems: 'center',
    marginBottom: LAYOUT.spacing.xl * 2,
  },
  logoContainer: {
    width: LOGO_SIZES.large,
    height: LOGO_SIZES.large,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: LAYOUT.spacing.md,
  },
  logoImage: {
    width: LOGO_SIZES.large,
    height: LOGO_SIZES.large,
  },
  appName: { marginBottom: LAYOUT.spacing.xs },
  tagline: { textAlign: 'center' },
  form: {
    width: '100%',
    maxWidth: 400,
    gap: LAYOUT.spacing.md,
  },
  inputContainer: {
    borderRadius: LAYOUT.borderRadius.md,
    borderWidth: 1,
    paddingHorizontal: LAYOUT.spacing.md,
    height: 48,
    justifyContent: 'center',
  },
  input: {
    fontSize: 14,
  },
  passwordContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  passwordInput: { flex: 1 },
  eyeButton: { padding: LAYOUT.spacing.sm },
  eyeIcon: { fontSize: 20 },
  forgotContainer: { alignSelf: 'flex-end' },
  forgotText: { fontWeight: '500' },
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
  dividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    maxWidth: 400,
    marginTop: LAYOUT.spacing.xl,
    marginBottom: LAYOUT.spacing.lg,
  },
  dividerLine: { flex: 1, height: 1 },
  dividerText: { marginHorizontal: LAYOUT.spacing.md },
  socialRow: {
    flexDirection: 'row',
    width: '100%',
    maxWidth: 400,
    gap: LAYOUT.spacing.md,
  },
  socialButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: LAYOUT.spacing.sm,
    borderRadius: LAYOUT.borderRadius.md,
    borderWidth: 1,
    paddingVertical: LAYOUT.spacing.md,
  },
  socialLogo: {
    width: 18,
    height: 18,
    resizeMode: 'contain',
  },
  appleLogo: {
    width: 35,
    height: 35,
    resizeMode: 'contain',
  },
  registerRow: {
    flexDirection: 'row',
    marginTop: LAYOUT.spacing.xl,
    alignItems: 'center',
  },
  registerLink: { fontWeight: '600' },
});