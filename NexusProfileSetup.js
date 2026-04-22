import React, { useState, useEffect } from 'react';
import {
  View, Text, TouchableOpacity, StyleSheet, SafeAreaView,
  ScrollView, Alert, FlatList, TextInput, StatusBar,
} from 'react-native';
import { useTheme } from './ThemeContext';
import { TYPOGRAPHY, LAYOUT, SHADOWS } from './styles';

const API_URL = 'http://shortcut-crave-vest.ngrok-free.dev/nexus-api';

const CATEGORIAS_INTERESES = [
  { cat: '🔬 Ciencias', items: ['Biología','Física','Química','Matemáticas','Medicina','Astronomía'] },
  { cat: '💻 Tecnología', items: ['Programación','IA & Machine Learning','Ciberseguridad','Blockchain','UX/UI Design','Data Science'] },
  { cat: '🎨 Artes & Creatividad', items: ['Diseño Gráfico','Cine & Edición','Fotografía','Arquitectura','Literatura'] },
  { cat: '🌐 Idiomas', items: ['Inglés','Francés','Japonés','Alemán'] },
];
const MIN_INTERESES = 5;

const HORARIOS = [
  { id: 'manana', label: 'Mañana',  sub: '6:00 AM – 12:00 PM', icon: '🌅' },
  { id: 'tarde',  label: 'Tarde',   sub: '12:00 PM – 6:00 PM',  icon: '☀️' },
  { id: 'noche',  label: 'Noche',   sub: '6:00 PM – 12:00 AM',  icon: '🌙' },
];

const TECNICAS = [
  { id: 'pomodoro', label: 'Pomodoro', icon: '⏱️' },
  { id: 'bloques',  label: 'Bloques',  icon: '🗓️' },
];

const TEMAS = [
  { id: 'light',  label: 'Claro',  icon: '☀️' },
  { id: 'dark',   label: 'Oscuro', icon: '🌙' },
  { id: 'system', label: 'Sistema',icon: '⚙️' },
];

const PERSONALIDADES = [
  { id: 'motivadora', label: 'Motivadora', sub: 'Te impulsa a seguir adelante.',      icon: '✨', colorKey: 'warning' },
  { id: 'estricta',   label: 'Estricta',   sub: 'Enfoque total, cero distracciones.', icon: '⏸️', colorKey: 'danger' },
  { id: 'analitica',  label: 'Analítica',  sub: 'Basada en datos y eficiencia pura.', icon: '📊', colorKey: 'info' },
];

function ProgressBar({ step, total, colors }) {
  return (
    <View style={styles.progressWrapper}>
      <View style={[styles.progressTrack, { backgroundColor: colors.border }]}>
        <View style={[styles.progressFill, { width: `${(step/total)*100}%`, backgroundColor: colors.primary }]} />
      </View>
      <Text style={[TYPOGRAPHY.small, styles.progressLabel, { color: colors.primary }]}>Paso {step} de {total}</Text>
    </View>
  );
}

function SelectorScreen({ title, data, selectedValue, onSelect, onBack, searchPlaceholder }) {
  const { colors, isDark } = useTheme();
  const [busqueda, setBusqueda] = useState('');
  
  const filtered = busqueda
    ? data.filter(item => item.nombre.toLowerCase().includes(busqueda.toLowerCase()))
    : data;

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: colors.background }]}>
      <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} backgroundColor={colors.background} />
      <View style={[styles.selectorHeader, { borderBottomColor: colors.border }]}>
        <TouchableOpacity onPress={onBack} style={{ width: 70 }}>
          <Text style={[TYPOGRAPHY.body, styles.selectorBackText, { color: colors.primary }]}>← Atrás</Text>
        </TouchableOpacity>
        <Text style={[TYPOGRAPHY.h3, styles.selectorTitle, { color: colors.textPrimary }]}>{title}</Text>
        <View style={{ width: 70 }} />
      </View>
      
      <View style={[styles.searchWrapper, { backgroundColor: colors.card, borderColor: colors.border }]}>
        <Text style={[styles.searchIcon, { color: colors.textMuted }]}>🔍</Text>
        <TextInput
          style={[styles.searchInput, { color: colors.textPrimary }]}
          placeholder={searchPlaceholder || "Buscar..."}
          placeholderTextColor={colors.textMuted}
          value={busqueda}
          onChangeText={setBusqueda}
          autoCapitalize="none"
        />
        {busqueda !== '' && (
          <TouchableOpacity onPress={() => setBusqueda('')}>
            <Text style={[styles.clearIcon, { color: colors.textMuted }]}>✕</Text>
          </TouchableOpacity>
        )}
      </View>

      <FlatList
        data={filtered}
        keyExtractor={item => item.id.toString()}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => {
          const selected = selectedValue === item.id;
          return (
            <TouchableOpacity
              style={[
                styles.selectorOption, 
                { borderBottomColor: colors.border },
                selected && [styles.selectorOptionSelected, { backgroundColor: `${colors.primary}10` }]
              ]}
              onPress={() => onSelect(item.id, item.nombre)}
              activeOpacity={0.7}
            >
              <Text style={[
                TYPOGRAPHY.body, 
                styles.selectorOptionText, 
                { color: colors.textSecondary },
                selected && [styles.selectorOptionTextSelected, { color: colors.primary }]
              ]}>
                {item.nombre}
              </Text>
              {selected && <Text style={[styles.checkmark, { color: colors.primary }]}>✓</Text>}
            </TouchableOpacity>
          );
        }}
        ListEmptyComponent={
          <Text style={[TYPOGRAPHY.body, styles.noResults, { color: colors.textMuted }]}>Sin resultados para "{busqueda}"</Text>
        }
        ListFooterComponent={<View style={{ height: LAYOUT.spacing.xl }} />}
      />
    </SafeAreaView>
  );
}

export default function NexusProfileSetup({ onFinish, onBack, usuarioId }) {
  const { colors, isDark } = useTheme();
  
  console.log('🔥 NexusProfileSetup - usuarioId recibido:', usuarioId);
  
  const [step, setStep] = useState(1);
  const TOTAL = 4;
  
  const [estados, setEstados] = useState([]);
  const [planteles, setPlanteles] = useState([]);
  const [carreras, setCarreras] = useState([]);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);

  const [estado, setEstado] = useState('');
  const [estadoNombre, setEstadoNombre] = useState('');
  const [plantel, setPlantel] = useState('');
  const [plantelNombre, setPlantelNombre] = useState('');
  const [carrera, setCarrera] = useState('');
  const [carreraNombre, setCarreraNombre] = useState('');
  
  const [showEstados, setShowEstados] = useState(false);
  const [showPlanteles, setShowPlanteles] = useState(false);
  const [showCarreras, setShowCarreras] = useState(false);

  const [intereses, setIntereses] = useState([]);
  const [horario, setHorario] = useState('manana');
  const [tecnica, setTecnica] = useState('pomodoro');
  const [tema, setTema] = useState('dark');
  const [personalidad, setPersonalidad] = useState('motivadora');

  useEffect(() => {
    cargarEstados();
    cargarCarreras();
  }, []);

  const cargarEstados = async () => {
    try {
      setLoading(true);
      console.log('📡 Cargando estados...');
      const response = await fetch(`${API_URL}/catalogos/estados.php`);
      const data = await response.json();
      
      if (data.success) {
        setEstados(data.data);
        console.log('✅ Estados cargados:', data.data.length);
      }
    } catch (error) {
      console.error('❌ Error cargando estados:', error);
      Alert.alert('Error', 'No se pudieron cargar los estados');
    } finally {
      setLoading(false);
    }
  };

  const cargarPlanteles = async (estadoId) => {
    try {
      setLoading(true);
      console.log('📡 Cargando planteles para estado:', estadoId);
      const response = await fetch(`${API_URL}/catalogos/planteles.php?estado_id=${estadoId}`);
      const data = await response.json();
      
      if (data.success) {
        setPlanteles(data.data);
        console.log('✅ Planteles cargados:', data.data.length);
      }
    } catch (error) {
      console.error('❌ Error cargando planteles:', error);
      Alert.alert('Error', 'No se pudieron cargar los planteles');
    } finally {
      setLoading(false);
    }
  };

  const cargarCarreras = async () => {
    try {
      console.log('📡 Cargando carreras...');
      const response = await fetch(`${API_URL}/catalogos/carreras.php`);
      const data = await response.json();
      
      if (data.success) {
        setCarreras(data.data);
        console.log('✅ Carreras cargadas:', data.data.length);
      }
    } catch (error) {
      console.error('❌ Error cargando carreras:', error);
    }
  };

  const handleSelectEstado = (id, nombre) => {
    console.log('📌 Estado seleccionado:', id, nombre);
    setEstado(id);
    setEstadoNombre(nombre);
    setPlantel('');
    setPlantelNombre('');
    setShowEstados(false);
    cargarPlanteles(id);
  };

  const handleSelectPlantel = (id, nombre) => {
    console.log('📌 Plantel seleccionado:', id, nombre);
    setPlantel(id);
    setPlantelNombre(nombre);
    setShowPlanteles(false);
  };

  const handleSelectCarrera = (id, nombre) => {
    console.log('📌 Carrera seleccionada:', id, nombre);
    setCarrera(id);
    setCarreraNombre(nombre);
    setShowCarreras(false);
  };

  const toggleInteres = (item) => {
    setIntereses(prev => 
      prev.includes(item) 
        ? prev.filter(i => i !== item) 
        : [...prev, item]
    );
  };

  const guardarPerfil = async () => {
    if (!usuarioId) {
      Alert.alert('Error', 'No hay usuario activo');
      return false;
    }

    setSaving(true);
    try {
      const datosAEnviar = {
        usuario_id: usuarioId,
        estado_id: estado,
        plantel_id: plantel,
        carrera_id: carrera,
        intereses: intereses,
        horario: horario,
        tecnica: tecnica,
        tema: tema,
        personalidad: personalidad
      };
      
      console.log('📡 Enviando datos:', JSON.stringify(datosAEnviar, null, 2));
      
      const response = await fetch(`${API_URL}/perfil-actualizar.php`, {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify(datosAEnviar)
      });

      const text = await response.text();
      console.log('📄 Respuesta:', text);
      
      let data;
      try {
        data = JSON.parse(text);
      } catch (e) {
        console.error('❌ Error parseando JSON:', e);
        Alert.alert('Error', 'La respuesta del servidor no es válida');
        return false;
      }
      
      if (data.success) {
        Alert.alert(
          '¡Todo listo!', 
          'Tu perfil ha sido configurado correctamente',
          [{ text: 'Comenzar', onPress: () => onFinish?.() }]
        );
        return true;
      } else {
        Alert.alert('Error', data.error || 'No se pudo guardar el perfil');
        return false;
      }
    } catch (error) {
      console.error('❌ Error de red:', error);
      Alert.alert('Error', 'No se pudo conectar al servidor');
      return false;
    } finally {
      setSaving(false);
    }
  };

  const goNext = () => {
    if (step === 1) {
      if (!estado || !plantel || !carrera) {
        return Alert.alert('Completa', 'Selecciona tu estado, plantel y carrera');
      }
    }
    
    if (step === 2) {
      if (intereses.length < MIN_INTERESES) {
        return Alert.alert(
          'Selecciona más', 
          `Elige al menos ${MIN_INTERESES} intereses (llevas ${intereses.length})`
        );
      }
    }
    
    if (step < TOTAL) {
      setStep(step + 1);
    } else {
      guardarPerfil();
    }
  };

  const goBack = () => { 
    if (step > 1) {
      setStep(step - 1);
    } else {
      onBack?.();
    }
  };

  if (showEstados) {
    return (
      <SelectorScreen
        title="Selecciona tu estado"
        data={estados}
        selectedValue={estado}
        onSelect={handleSelectEstado}
        onBack={() => setShowEstados(false)}
        searchPlaceholder="Buscar estado..."
      />
    );
  }

  if (showPlanteles) {
    return (
      <SelectorScreen
        title={`Planteles en ${estadoNombre}`}
        data={planteles}
        selectedValue={plantel}
        onSelect={handleSelectPlantel}
        onBack={() => setShowPlanteles(false)}
        searchPlaceholder="Buscar plantel..."
      />
    );
  }

  if (showCarreras) {
    return (
      <SelectorScreen
        title="Selecciona tu carrera"
        data={carreras}
        selectedValue={carrera}
        onSelect={handleSelectCarrera}
        onBack={() => setShowCarreras(false)}
        searchPlaceholder="Buscar carrera..."
      />
    );
  }

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: colors.background }]}>
      <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} backgroundColor={colors.background} />
      
      <View style={[styles.header, { borderBottomColor: colors.border }]}>
        <TouchableOpacity onPress={goBack} style={{ width: 60 }}>
          <Text style={[TYPOGRAPHY.body, styles.backText, { color: colors.primary }]}>← Atrás</Text>
        </TouchableOpacity>
        <Text style={[TYPOGRAPHY.caption, styles.headerTitle, { color: colors.textSecondary }]}>Personalización</Text>
        <View style={{ width: 60 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <ProgressBar step={step} total={TOTAL} colors={colors} />

        {step === 1 && (
          <View>
            <Text style={[TYPOGRAPHY.h2, { color: colors.textPrimary }]}>¿Dónde estudias?</Text>
            <Text style={[TYPOGRAPHY.body, styles.subtitle, { color: colors.textSecondary }]}>
              Selecciona tu estado, plantel y carrera técnica.
            </Text>

            <Text style={[TYPOGRAPHY.caption, styles.fieldLabel, { color: colors.textMuted }]}>🗺️ Estado</Text>
            <TouchableOpacity 
              style={[styles.pickerBtn, { backgroundColor: colors.card, borderColor: colors.border }]} 
              onPress={() => setShowEstados(true)} 
              activeOpacity={0.8}
            >
              <Text style={[TYPOGRAPHY.body, styles.pickerText, !estado && styles.pickerPlaceholder, { color: !estado ? colors.textMuted : colors.textPrimary }]}>
                {estadoNombre || 'Selecciona tu estado'}
              </Text>
              <Text style={[styles.chevron, { color: colors.textMuted }]}>›</Text>
            </TouchableOpacity>

            <Text style={[TYPOGRAPHY.caption, styles.fieldLabel, { marginTop: LAYOUT.spacing.lg, color: colors.textMuted }]}>
              🏫 Plantel
            </Text>
            <TouchableOpacity
              style={[styles.pickerBtn, !estado && { opacity: 0.4 }, { backgroundColor: colors.card, borderColor: colors.border }]}
              onPress={() => { if (estado) setShowPlanteles(true); }}
              activeOpacity={estado ? 0.8 : 1}
            >
              <Text style={[TYPOGRAPHY.body, styles.pickerText, !plantel && styles.pickerPlaceholder, { color: !plantel ? colors.textMuted : colors.textPrimary }]}>
                {!estado 
                  ? 'Primero selecciona un estado' 
                  : plantelNombre || 'Selecciona tu plantel'}
              </Text>
              <Text style={[styles.chevron, { color: colors.textMuted }]}>›</Text>
            </TouchableOpacity>

            <Text style={[TYPOGRAPHY.caption, styles.fieldLabel, { marginTop: LAYOUT.spacing.lg, color: colors.textMuted }]}>
              🎓 Carrera técnica
            </Text>
            <TouchableOpacity
              style={[styles.pickerBtn, !plantel && { opacity: 0.4 }, { backgroundColor: colors.card, borderColor: colors.border }]}
              onPress={() => { if (plantel) setShowCarreras(true); }}
              activeOpacity={plantel ? 0.8 : 1}
            >
              <Text style={[TYPOGRAPHY.body, styles.pickerText, !carrera && styles.pickerPlaceholder, { color: !carrera ? colors.textMuted : colors.textPrimary }]}>
                {!plantel 
                  ? 'Primero selecciona un plantel' 
                  : carreraNombre || 'Selecciona tu carrera'}
              </Text>
              <Text style={[styles.chevron, { color: colors.textMuted }]}>›</Text>
            </TouchableOpacity>

            {estado && plantel && carrera && (
              <View style={[styles.previewCard, { backgroundColor: `${colors.primary}10`, borderColor: `${colors.primary}30` }]}>
                <Text style={{ fontSize: 32 }}>🎓</Text>
                <View style={{ flex: 1 }}>
                  <Text style={[TYPOGRAPHY.h3, styles.previewLabel, { color: colors.textPrimary }]}>{carreraNombre}</Text>
                  <Text style={[TYPOGRAPHY.small, styles.previewSub, { color: colors.textSecondary }]}>
                    {plantelNombre} • {estadoNombre}
                  </Text>
                </View>
              </View>
            )}
          </View>
        )}

        {step === 2 && (
          <View>
            <Text style={[TYPOGRAPHY.h2, { color: colors.textPrimary }]}>Intereses y Habilidades</Text>
            <Text style={[TYPOGRAPHY.body, styles.subtitle, { color: colors.textSecondary }]}>
              Selecciona al menos <Text style={{ color: colors.primary, fontWeight: '600' }}>{MIN_INTERESES}</Text> para personalizar tu feed educativo.
            </Text>
            {CATEGORIAS_INTERESES.map(cat => (
              <View key={cat.cat} style={{ marginBottom: LAYOUT.spacing.lg }}>
                <Text style={[TYPOGRAPHY.caption, styles.catLabel, { color: colors.textMuted }]}>{cat.cat}</Text>
                <View style={styles.tagsRow}>
                  {cat.items.map(item => {
                    const sel = intereses.includes(item);
                    return (
                      <TouchableOpacity 
                        key={item} 
                        style={[
                          styles.tag, 
                          { 
                            backgroundColor: colors.card, 
                            borderColor: colors.border 
                          },
                          sel && { 
                            backgroundColor: `${colors.primary}20`, 
                            borderColor: colors.primary 
                          }
                        ]} 
                        onPress={() => toggleInteres(item)} 
                        activeOpacity={0.8}
                      >
                        <Text style={[
                          TYPOGRAPHY.small, 
                          styles.tagText, 
                          { color: colors.textSecondary },
                          sel && { color: colors.primary }
                        ]}>
                          {item}{sel ? ' ✓' : ''}
                        </Text>
                      </TouchableOpacity>
                    );
                  })}
                </View>
              </View>
            ))}
            <View style={[styles.counterRow, { backgroundColor: colors.card }]}>
              <Text style={[TYPOGRAPHY.small, styles.counterText, { color: colors.textSecondary }]}>
                {intereses.length >= MIN_INTERESES 
                  ? `✓ ${intereses.length} seleccionados` 
                  : `Selecciona ${MIN_INTERESES - intereses.length} más`}
              </Text>
            </View>
          </View>
        )}

        {step === 3 && (
          <View>
            <Text style={[TYPOGRAPHY.h2, { color: colors.textPrimary }]}>Hábitos FocusAI</Text>
            <Text style={[TYPOGRAPHY.body, styles.subtitle, { color: colors.textSecondary }]}>
              Configura tu entorno de alto rendimiento.
            </Text>
            
            <Text style={[TYPOGRAPHY.h3, styles.sectionTitle, { color: colors.textPrimary }]}>⏰ ¿A qué hora prefieres estudiar?</Text>
            {HORARIOS.map(h => (
              <TouchableOpacity 
                key={h.id} 
                style={[
                  styles.card, 
                  { 
                    backgroundColor: colors.card, 
                    borderColor: colors.border,
                    borderRadius: LAYOUT.borderRadius.md,
                    padding: LAYOUT.spacing.md,
                    borderWidth: 1,
                    flexDirection: 'row',
                    alignItems: 'center',
                    marginBottom: LAYOUT.spacing.sm
                  },
                  horario === h.id && { borderColor: colors.primary, backgroundColor: `${colors.primary}10` }
                ]} 
                onPress={() => setHorario(h.id)} 
                activeOpacity={0.8}
              >
                <Text style={{ fontSize: 26, marginRight: LAYOUT.spacing.md }}>{h.icon}</Text>
                <View style={{ flex: 1 }}>
                  <Text style={[TYPOGRAPHY.body, horario === h.id && { color: colors.textPrimary }, { color: horario === h.id ? colors.textPrimary : colors.textSecondary }]}>
                    {h.label}
                  </Text>
                  <Text style={[TYPOGRAPHY.small, { color: colors.textMuted }]}>{h.sub}</Text>
                </View>
                {horario === h.id && <Text style={[styles.checkIcon, { color: colors.primary }]}>✓</Text>}
              </TouchableOpacity>
            ))}
            
            <Text style={[TYPOGRAPHY.h3, styles.sectionTitle, { marginTop: LAYOUT.spacing.xl, color: colors.textPrimary }]}>
              🧠 ¿Cuál es tu técnica favorita?
            </Text>
            <View style={styles.techRow}>
              {TECNICAS.map(t => (
                <TouchableOpacity 
                  key={t.id} 
                  style={[
                    styles.techBtn, 
                    { 
                      backgroundColor: colors.card, 
                      borderColor: colors.border,
                      flex: 1,
                      alignItems: 'center',
                      justifyContent: 'center',
                      paddingVertical: LAYOUT.spacing.md,
                      borderRadius: LAYOUT.borderRadius.md,
                      borderWidth: 1
                    },
                    tecnica === t.id && { 
                      borderColor: colors.primary, 
                      backgroundColor: `${colors.primary}10` 
                    }
                  ]} 
                  onPress={() => setTecnica(t.id)} 
                  activeOpacity={0.8}
                >
                  <Text style={{ fontSize: 20, marginBottom: LAYOUT.spacing.xs }}>{t.icon}</Text>
                  <Text style={[
                    TYPOGRAPHY.small, 
                    { color: colors.textSecondary },
                    tecnica === t.id && { color: colors.primary, fontWeight: '700' }
                  ]}>
                    {t.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        )}

        {step === 4 && (
          <View>
            <View style={styles.avatarSection}>
              <View style={[
                styles.avatarLarge, 
                SHADOWS.medium, 
                { 
                  width: 100,
                  height: 100,
                  borderRadius: 50,
                  backgroundColor: colors.surface,
                  alignItems: 'center',
                  justifyContent: 'center',
                  borderWidth: 2,
                  borderColor: colors.primary,
                  marginBottom: LAYOUT.spacing.md,
                  position: 'relative'
                }
              ]}>
                <Text style={[styles.avatarLargeText, { fontSize: 50, color: colors.textPrimary }]}>🤖</Text>
                <View style={[styles.avatarOnline, { backgroundColor: colors.success, borderColor: colors.background, position: 'absolute', bottom: LAYOUT.spacing.xs, right: LAYOUT.spacing.xs, width: 18, height: 18, borderRadius: LAYOUT.borderRadius.round, borderWidth: 3 }]} />
              </View>
              <Text style={[TYPOGRAPHY.h2, styles.avatarTitle, { color: colors.textPrimary }]}>FocusAI está listo</Text>
              <Text style={[TYPOGRAPHY.body, styles.avatarSub, { color: colors.textSecondary }]}>
                Tu asistente personal está configurado.
              </Text>
            </View>
            
            <Text style={[TYPOGRAPHY.caption, styles.fieldLabel, { color: colors.textMuted }]}>Apariencia</Text>
            <View style={styles.themeRow}>
              {TEMAS.map(t => (
                <TouchableOpacity 
                  key={t.id} 
                  style={[
                    styles.themeBtn, 
                    { 
                      backgroundColor: colors.card, 
                      borderColor: colors.border,
                      flex: 1,
                      alignItems: 'center',
                      justifyContent: 'center',
                      paddingVertical: LAYOUT.spacing.md,
                      borderRadius: LAYOUT.borderRadius.md,
                      borderWidth: 1
                    },
                    tema === t.id && { 
                      borderColor: colors.primary, 
                      backgroundColor: `${colors.primary}10` 
                    }
                  ]} 
                  onPress={() => setTema(t.id)} 
                  activeOpacity={0.8}
                >
                  <Text style={{ fontSize: 20, marginBottom: LAYOUT.spacing.xs }}>{t.icon}</Text>
                  <Text style={[
                    TYPOGRAPHY.small, 
                    { color: colors.textSecondary },
                    tema === t.id && { color: colors.primary, fontWeight: '600' }
                  ]}>
                    {t.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
            
            <Text style={[TYPOGRAPHY.caption, styles.fieldLabel, { marginTop: LAYOUT.spacing.xl, color: colors.textMuted }]}>
              Personalidad de FocusAI
            </Text>
            {PERSONALIDADES.map(p => (
              <TouchableOpacity 
                key={p.id} 
                style={[
                  styles.card, 
                  { 
                    backgroundColor: colors.card, 
                    borderColor: colors.border,
                    borderRadius: LAYOUT.borderRadius.md,
                    padding: LAYOUT.spacing.md,
                    borderWidth: 1,
                    flexDirection: 'row',
                    alignItems: 'center',
                    marginBottom: LAYOUT.spacing.sm
                  },
                  personalidad === p.id && { borderColor: colors.primary, backgroundColor: `${colors.primary}10` }
                ]} 
                onPress={() => setPersonalidad(p.id)} 
                activeOpacity={0.8}
              >
                <View style={[styles.cardIcon, { backgroundColor: `${colors[p.colorKey]}20`, width: 52, height: 52, borderRadius: LAYOUT.borderRadius.sm, alignItems: 'center', justifyContent: 'center', marginRight: LAYOUT.spacing.md }]}>
                  <Text style={{ fontSize: 22 }}>{p.icon}</Text>
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={[TYPOGRAPHY.body, personalidad === p.id && { color: colors.textPrimary }, { color: personalidad === p.id ? colors.textPrimary : colors.textSecondary }]}>
                    {p.label}
                  </Text>
                  <Text style={[TYPOGRAPHY.small, { color: colors.textMuted }]}>{p.sub}</Text>
                </View>
                {personalidad === p.id && <Text style={[styles.checkIcon, { color: colors.primary }]}>✓</Text>}
              </TouchableOpacity>
            ))}
          </View>
        )}
        <View style={{ height: 100 }} />
      </ScrollView>

      <View style={[styles.footer, { borderTopColor: colors.border }]}>
        <TouchableOpacity 
          style={[styles.nextBtn, { backgroundColor: colors.primary, width: '100%', paddingVertical: LAYOUT.spacing.md, borderRadius: LAYOUT.borderRadius.md, alignItems: 'center', ...SHADOWS.medium }]} 
          onPress={goNext} 
          activeOpacity={0.85} 
          disabled={loading || saving}
        >
          <Text style={[styles.nextText, { color: colors.white, fontSize: 16, fontWeight: '600' }]}>
            {saving 
              ? 'Guardando...' 
              : loading 
                ? 'Cargando...' 
                : step === TOTAL 
                  ? '🚀 ¡Todo listo!' 
                  : 'Continuar  →'}
          </Text>
        </TouchableOpacity>
        <View style={[styles.homeIndicator, { backgroundColor: colors.border, width: 80, height: 4, borderRadius: LAYOUT.borderRadius.round, marginTop: LAYOUT.spacing.sm }]} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: LAYOUT.spacing.lg,
    paddingVertical: LAYOUT.spacing.md,
    borderBottomWidth: 1,
  },
  backText: {},
  headerTitle: {},
  scroll: {
    paddingHorizontal: LAYOUT.spacing.lg,
    paddingTop: LAYOUT.spacing.xl,
  },
  subtitle: {
    marginBottom: LAYOUT.spacing.xl,
  },
  progressWrapper: {
    marginBottom: LAYOUT.spacing.xl,
  },
  progressTrack: {
    height: 6,
    borderRadius: LAYOUT.borderRadius.round,
    overflow: 'hidden',
    marginBottom: LAYOUT.spacing.xs,
  },
  progressFill: {
    height: '100%',
    borderRadius: LAYOUT.borderRadius.round,
  },
  progressLabel: {},
  selectorHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: LAYOUT.spacing.md,
    paddingVertical: LAYOUT.spacing.md,
    borderBottomWidth: 1,
  },
  selectorBackText: {},
  selectorTitle: {
    flex: 1,
    textAlign: 'center',
  },
  searchWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: LAYOUT.borderRadius.md,
    borderWidth: 1,
    paddingHorizontal: LAYOUT.spacing.md,
    height: 46,
    marginHorizontal: LAYOUT.spacing.md,
    marginVertical: LAYOUT.spacing.md,
  },
  searchIcon: {
    fontSize: 15,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    marginLeft: LAYOUT.spacing.sm,
  },
  clearIcon: {
    fontSize: 13,
    paddingHorizontal: LAYOUT.spacing.xs,
  },
  selectorOption: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: LAYOUT.spacing.md,
    paddingHorizontal: LAYOUT.spacing.lg,
    borderBottomWidth: 1,
  },
  selectorOptionSelected: {},
  selectorOptionText: {
    flex: 1,
  },
  selectorOptionTextSelected: {
    fontWeight: '600',
  },
  checkmark: {
    fontSize: 16,
  },
  noResults: {
    textAlign: 'center',
    marginTop: LAYOUT.spacing.xl,
  },
  fieldLabel: {
    marginBottom: LAYOUT.spacing.sm,
  },
  pickerBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderRadius: LAYOUT.borderRadius.md,
    borderWidth: 1,
    padding: LAYOUT.spacing.md,
  },
  pickerText: {
    fontWeight: '500',
    flex: 1,
  },
  pickerPlaceholder: {},
  chevron: {
    fontSize: 22,
  },
  previewCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: LAYOUT.spacing.md,
    marginTop: LAYOUT.spacing.lg,
    padding: LAYOUT.spacing.md,
    borderRadius: LAYOUT.borderRadius.md,
    borderWidth: 1,
  },
  previewLabel: {},
  previewSub: {
    marginTop: LAYOUT.spacing.xs,
  },
  catLabel: {
    marginBottom: LAYOUT.spacing.sm,
  },
  tagsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: LAYOUT.spacing.sm,
  },
  tag: {
    paddingVertical: LAYOUT.spacing.sm,
    paddingHorizontal: LAYOUT.spacing.md,
    borderRadius: LAYOUT.borderRadius.sm,
    borderWidth: 1,
  },
  tagText: {},
  counterRow: {
    alignItems: 'center',
    marginTop: LAYOUT.spacing.md,
    padding: LAYOUT.spacing.md,
    borderRadius: LAYOUT.borderRadius.md,
  },
  counterText: {},
  card: {},
  cardIcon: {},
  checkIcon: {
    fontSize: 18,
    fontWeight: '700',
  },
  sectionTitle: {
    marginBottom: LAYOUT.spacing.md,
  },
  techRow: {
    flexDirection: 'row',
    gap: LAYOUT.spacing.md,
  },
  techBtn: {},
  techLabel: {},
  avatarSection: {
    alignItems: 'center',
    marginBottom: LAYOUT.spacing.xl,
  },
  avatarLarge: {},
  avatarLargeText: {},
  avatarOnline: {},
  avatarTitle: {
    marginBottom: LAYOUT.spacing.xs,
  },
  avatarSub: {
    textAlign: 'center',
    maxWidth: 260,
  },
  themeRow: {
    flexDirection: 'row',
    gap: LAYOUT.spacing.sm,
  },
  themeBtn: {},
  themeLabel: {},
  footer: {
    paddingHorizontal: LAYOUT.spacing.lg,
    paddingTop: LAYOUT.spacing.md,
    paddingBottom: LAYOUT.spacing.sm,
    borderTopWidth: 1,
    alignItems: 'center',
  },
  nextBtn: {},
  nextText: {},
  homeIndicator: {},
});