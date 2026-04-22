import React, { useState } from 'react';
import { Alert } from 'react-native';
import { ThemeProvider } from './ThemeContext';

import NexusLogin from './NexusLogin';
import NexusRegister from './NexusRegister';
import NexusOnboarding from './NexusOnboarding';
import NexusProfileSetup from './NexusProfileSetup';
import NexusHome from './NexusHome';
import NexusProfile from './NexusProfile';
import NexusCalendar from './NexusCalendar';
import NexusCreateTask from './NexusCreateTask';
import NexusFocus from './focusia'; // ✅ NUEVO

export default function App() {
  const [screen, setScreen] = useState('login');
  const [usuario, setUsuario] = useState(null);

  // =========================
  // AUTH
  // =========================
  const handleLoginSuccess = (userData) => {
    console.log('✅ Login exitoso:', userData);
    setUsuario(userData);
    setScreen('home');
  };

  const handleRegisterSuccess = (userData) => {
    console.log('✅ Registro exitoso:', userData);
    setUsuario(userData);
    setScreen('onboarding');
  };

  const handleProfileComplete = (profileData) => {
    console.log('✅ Perfil configurado:', profileData);
    setUsuario(prevUser => ({
      ...prevUser,
      ...profileData
    }));
    setScreen('home');
  };

  const handleLogout = () => {
    console.log('👋 Sesión cerrada');
    setUsuario(null);
    setScreen('login');
  };

  // =========================
  // NAVIGATION
  // =========================
  const goToProfile = () => setScreen('profile');
  const goToHome = () => setScreen('home');
  const goToCalendar = () => setScreen('calendar');
  const goToTasks = () => setScreen('createTask');

  // 🔥 FIX: ahora sí navega a FocusIA
  const goToFocus = () => setScreen('focus');

  // =========================
  // TASKS
  // =========================
  const handleCreateTask = (taskData) => {
    console.log('📝 Nueva tarea creada:', taskData);
    Alert.alert('Éxito', 'Tarea creada correctamente');
    setScreen('home');
  };

  const handleCloseTask = () => {
    setScreen('home');
  };

  // =========================
  // SCREENS
  // =========================
  const renderScreen = () => {

    if (screen === 'register') {
      return (
        <NexusRegister
          onNavigateToLogin={() => setScreen('login')}
          onRegisterSuccess={handleRegisterSuccess}
        />
      );
    }

    if (screen === 'onboarding') {
      return (
        <NexusOnboarding
          onFinish={() => setScreen('profileSetup')}
        />
      );
    }

    if (screen === 'profileSetup') {
      return (
        <NexusProfileSetup
          usuarioId={usuario?.id}
          usuario={usuario}
          onBack={() => setScreen('onboarding')}
          onFinish={handleProfileComplete}
        />
      );
    }

    if (screen === 'profile') {
      return (
        <NexusProfile
          usuario={usuario}
          onLogout={handleLogout}
          goToHome={goToHome}
        />
      );
    }

    if (screen === 'calendar') {
      return (
        <NexusCalendar
          goToHome={goToHome}
          goToProfile={goToProfile}
          goToCalendar={goToCalendar}
          goToTasks={goToTasks}
          goToFocus={goToFocus}
        />
      );
    }

    if (screen === 'createTask') {
      return (
        <NexusCreateTask
          onClose={handleCloseTask}
          onCreateTask={handleCreateTask}
        />
      );
    }

    // 🔥 NUEVA PANTALLA FOCUS IA
    if (screen === 'focus') {
      return (
        <NexusFocus
          goToHome={goToHome}
        />
      );
    }

    if (screen === 'home') {
      return (
        <NexusHome
          usuario={usuario}
          onProfilePress={goToProfile}
          onCalendarPress={goToCalendar}
          onTasksPress={goToTasks}
          onFocusPress={goToFocus} // 🔥 YA FUNCIONA
        />
      );
    }

    // Default: Login
    return (
      <NexusLogin
        onNavigateToRegister={() => setScreen('register')}
        onLoginSuccess={handleLoginSuccess}
      />
    );
  };

  return (
    <ThemeProvider>
      {renderScreen()}
    </ThemeProvider>
  );
}