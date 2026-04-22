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

export default function NexusRegister({ onNavigateToLogin, onRegisterSuccess }) {
  const { colors, isDark } = useTheme();
  const [nombre, setNombre] = useState('');
  const [correo, setCorreo] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleRegister = async () => {
    if (!nombre || !correo || !password) {
      return Alert.alert('Error', 'Completa todos los campos');
    }
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(correo)) {
      return Alert.alert('Error', 'Ingresa un correo válido');
    }
    
    if (password.length < 6) {
      return Alert.alert('Error', 'La contraseña debe tener al menos 6 caracteres');
    }
    
    setLoading(true);
    
    try {
      const registerResponse = await fetch(`${API}/register.php`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          nombre: nombre.trim(), 
          correo: correo.trim().toLowerCase(), 
          password 
        }),
      });
      
      const registerText = await registerResponse.text();
      const registerData = JSON.parse(registerText);
      
      if (!registerResponse.ok) {
        return Alert.alert('Error', registerData.error || 'Error en el registro');
      }
      
      const loginResponse = await fetch(`${API}/login.php`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          correo: correo.trim().toLowerCase(), 
          password 
        }),
      });
      
      const loginText = await loginResponse.text();
      const loginData = JSON.parse(loginText);
      
      if (!loginResponse.ok) {
        Alert.alert(
          'Registro exitoso', 
          'Tu cuenta fue creada. Por favor inicia sesión.',
          [{ text: 'OK', onPress: () => onNavigateToLogin() }]
        );
        return;
      }
      
      Alert.alert('¡Registro exitoso!', `Bienvenido ${loginData.usuario.nombre}`);
      onRegisterSuccess(loginData.usuario);
      
    } catch (error) {
      console.error('❌ Error:', error);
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
            <TouchableOpacity 
              style={[styles.backButton, { backgroundColor: colors.surface }]} 
              onPress={onNavigateToLogin}
            >
              <Text style={[styles.backButtonText, { color: colors.primary }]}>←</Text>
            </TouchableOpacity>
            <View style={styles.logoContainer}>
              <View style={[styles.logoIcon, SHADOWS.small]}>
                <Image 
                  source={ClarIALogo} 
                  style={styles.logoImage}
                  resizeMode="contain"
                />
              </View>
              <Text style={[TYPOGRAPHY.h2, styles.logoText, { color: colors.textPrimary }]}>ClarIA</Text>
            </View>
            <View style={{ width: 40 }} />
          </View>

          <View style={styles.hero}>
            <Text style={[TYPOGRAPHY.h1, { color: colors.textPrimary }]}>Bienvenido a ClarIA</Text>
            <Text style={[TYPOGRAPHY.body, styles.heroSubtitle, { color: colors.textSecondary }]}>
              Crea tu cuenta y comienza a organizar tu vida académica
            </Text>
          </View>

          <View style={styles.form}>
            <View style={[styles.inputContainer, { backgroundColor: colors.surface, borderColor: colors.border }]}>
              <TextInput
                style={[styles.input, { color: colors.textPrimary }]}
                placeholder="Juan Pérez"
                placeholderTextColor={colors.textMuted}
                value={nombre}
                onChangeText={setNombre}
                autoCapitalize="words"
                editable={!loading}
              />
            </View>

            <View style={[styles.inputContainer, { backgroundColor: colors.surface, borderColor: colors.border }]}>
              <TextInput
                style={[styles.input, { color: colors.textPrimary }]}
                placeholder="usuario@cecyte.edu.mx"
                placeholderTextColor={colors.textMuted}
                value={correo}
                onChangeText={setCorreo}
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
                editable={!loading}
              />
            </View>

            <View style={[styles.inputContainer, styles.passwordContainer, { backgroundColor: colors.surface, borderColor: colors.border }]}>
              <TextInput
                style={[styles.input, styles.passwordInput, { color: colors.textPrimary }]}
                placeholder="Mínimo 6 caracteres"
                placeholderTextColor={colors.textMuted}
                value={password}
                onChangeText={setPassword}
                secureTextEntry={!showPassword}
                autoCapitalize="none"
                editable={!loading}
              />
              <TouchableOpacity onPress={() => setShowPassword(!showPassword)} style={styles.eyeButton}>
                <Text style={[styles.eyeIcon, { color: colors.textMuted }]}>
                  {showPassword ? '👁️' : '👁️‍🗨️'}
                </Text>
              </TouchableOpacity>
            </View>

            <TouchableOpacity 
              style={[styles.primaryButton, loading && styles.buttonDisabled, { backgroundColor: colors.primary }]} 
              onPress={handleRegister} 
              activeOpacity={0.85} 
              disabled={loading}
            >
              <Text style={[styles.primaryButtonText, { color: colors.white }]}>
                {loading ? 'Creando cuenta...' : 'Crear cuenta  →'}
              </Text>
            </TouchableOpacity>
          </View>

          <View style={styles.dividerRow}>
            <View style={[styles.dividerLine, { backgroundColor: colors.border }]} />
            <Text style={[TYPOGRAPHY.small, styles.dividerText, { color: colors.textMuted }]}>O continúa con</Text>
            <View style={[styles.dividerLine, { backgroundColor: colors.border }]} />
          </View>

          <View style={styles.socialRow}>
            <TouchableOpacity 
              style={[styles.socialButton, { backgroundColor: colors.surface, borderColor: colors.border }]} 
              activeOpacity={0.8} 
              disabled={loading}
            >
              <Image source={GoogleLogo} style={styles.socialLogo} />
              <Text style={[TYPOGRAPHY.body, { color: colors.textPrimary }]}>Google</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={[styles.socialButton, { backgroundColor: colors.surface, borderColor: colors.border }]} 
              activeOpacity={0.8} 
              disabled={loading}
            >
              <Image source={AppleLogo} style={styles.appleLogo} />
              <Text style={[TYPOGRAPHY.body, { color: colors.textPrimary }]}>Apple</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.footerRow}>
            <Text style={[TYPOGRAPHY.small, { color: colors.textSecondary }]}>¿Ya tienes cuenta? </Text>
            <TouchableOpacity onPress={onNavigateToLogin} disabled={loading}>
              <Text style={[TYPOGRAPHY.small, styles.footerLink, { color: colors.primary }]}>Inicia sesión</Text>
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
    paddingTop: LAYOUT.spacing.md,
    paddingBottom: LAYOUT.spacing.xl,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: LAYOUT.spacing.lg,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: LAYOUT.borderRadius.round,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backButtonText: { fontSize: 24 },
  logoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: LAYOUT.spacing.sm,
  },
  logoIcon: {
    width: LOGO_SIZES.medium,
    height: LOGO_SIZES.medium,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoImage: {
    width: LOGO_SIZES.medium,
    height: LOGO_SIZES.medium,
  },
  logoText: {},
  hero: {
    alignItems: 'center',
    marginVertical: LAYOUT.spacing.xl,
  },
  heroSubtitle: {
    textAlign: 'center',
    marginTop: LAYOUT.spacing.xs,
  },
  form: { gap: LAYOUT.spacing.md },
  inputContainer: {
    borderRadius: LAYOUT.borderRadius.md,
    borderWidth: 1,
    paddingHorizontal: LAYOUT.spacing.md,
    height: 48,
    justifyContent: 'center',
  },
  input: { fontSize: 14 },
  passwordContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  passwordInput: { flex: 1 },
  eyeButton: { padding: LAYOUT.spacing.sm },
  eyeIcon: { fontSize: 20 },
  buttonDisabled: { opacity: 0.6 },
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
    marginVertical: LAYOUT.spacing.xl,
    gap: LAYOUT.spacing.sm,
  },
  dividerLine: { flex: 1, height: 1 },
  dividerText: {},
  socialRow: {
    flexDirection: 'row',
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
  footerRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: LAYOUT.spacing.xl,
    alignItems: 'center',
  },
  footerLink: { fontWeight: '600' },
});