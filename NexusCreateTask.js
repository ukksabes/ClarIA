import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  TextInput,
  StatusBar,
  Modal,
} from 'react-native';
import { useTheme } from './ThemeContext';
import { TYPOGRAPHY, LAYOUT, SHADOWS } from './styles';

const API_URL = 'http://shortcut-crave-vest.ngrok-free.dev/nexus-api';

const MESES = [
  'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
  'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'
];

const DIAS_SEMANA = ['D', 'L', 'M', 'M', 'J', 'V', 'S'];

export default function NexusCreateTask({ onClose, onCreateTask }) {
  const { colors, isDark } = useTheme();
  
  const [titulo, setTitulo] = useState('');
  const [materia, setMateria] = useState('');
  const [materiaId, setMateriaId] = useState(null);
  const [prioridad, setPrioridad] = useState('baja');
  const [descripcion, setDescripcion] = useState('');
  const [etiquetas, setEtiquetas] = useState(['Tarea', 'Examen']);
  const [mostrarInputEtiqueta, setMostrarInputEtiqueta] = useState(false);
  const [nuevaEtiqueta, setNuevaEtiqueta] = useState('');
  
  // Estados para materias
  const [materias, setMaterias] = useState([]);
  const [cargandoMaterias, setCargandoMaterias] = useState(true);
  const [modalMateriasVisible, setModalMateriasVisible] = useState(false);
  
  // Calendario
  const hoy = new Date();
  const [mesActual, setMesActual] = useState(hoy.getMonth());
  const [añoActual, setAñoActual] = useState(hoy.getFullYear());
  const [diaSeleccionado, setDiaSeleccionado] = useState(hoy.getDate());

  // Cargar materias al iniciar
  useEffect(() => {
    cargarMaterias();
  }, []);

  const cargarMaterias = async () => {
    try {
      setCargandoMaterias(true);
      console.log('📡 Cargando materias...');
      const response = await fetch(`${API_URL}/materias/listar.php`);
      const data = await response.json();
      
      if (data.success) {
        setMaterias(data.data);
        console.log('✅ Materias cargadas:', data.data.length);
      }
    } catch (error) {
      console.error('❌ Error cargando materias:', error);
    } finally {
      setCargandoMaterias(false);
    }
  };

  const getDiasEnMes = (año, mes) => {
    return new Date(año, mes + 1, 0).getDate();
  };

  const getPrimerDiaDelMes = (año, mes) => {
    let dia = new Date(año, mes, 1).getDay();
    return dia;
  };

  const diasEnMes = getDiasEnMes(añoActual, mesActual);
  const primerDiaIndex = getPrimerDiaDelMes(añoActual, mesActual);

  const diasCalendario = [];
  
  for (let i = 0; i < primerDiaIndex; i++) {
    diasCalendario.push({ type: 'empty', key: `empty-${i}` });
  }
  
  for (let i = 1; i <= diasEnMes; i++) {
    diasCalendario.push({ 
      type: 'day', 
      dia: i, 
      key: `day-${i}`,
      esHoy: i === hoy.getDate() && 
               mesActual === hoy.getMonth() && 
               añoActual === hoy.getFullYear(),
      esSeleccionado: i === diaSeleccionado
    });
  }

  const handleMesAnterior = () => {
    if (mesActual === 0) {
      setMesActual(11);
      setAñoActual(añoActual - 1);
    } else {
      setMesActual(mesActual - 1);
    }
  };

  const handleMesSiguiente = () => {
    if (mesActual === 11) {
      setMesActual(0);
      setAñoActual(añoActual + 1);
    } else {
      setMesActual(mesActual + 1);
    }
  };

  const handleAgregarEtiqueta = () => {
    if (nuevaEtiqueta.trim()) {
      setEtiquetas([...etiquetas, nuevaEtiqueta.trim()]);
      setNuevaEtiqueta('');
      setMostrarInputEtiqueta(false);
    }
  };

  const handleEliminarEtiqueta = (index) => {
    setEtiquetas(etiquetas.filter((_, i) => i !== index));
  };

  const handleCrearTarea = () => {
    if (!titulo.trim()) {
      alert('Por favor ingresa un título para la tarea');
      return;
    }
    
    onCreateTask?.({
      titulo,
      materia,
      materiaId,
      prioridad,
      fechaLimite: {
        dia: diaSeleccionado,
        mes: mesActual,
        año: añoActual,
        fecha: new Date(añoActual, mesActual, diaSeleccionado)
      },
      etiquetas,
      descripcion,
    });
  };

  const seleccionarMateria = (item) => {
    setMateria(item.nombre);
    setMateriaId(item.id);
    setModalMateriasVisible(false);
  };

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: colors.background }]}>
      <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} backgroundColor={colors.background} />
      
      <View style={styles.container}>
        {/* Header */}
        <View style={[styles.header, { borderBottomColor: colors.border }]}>
          <View style={styles.headerLeft}>
            <TouchableOpacity onPress={onClose} style={styles.closeButton}>
              <Text style={[styles.closeButtonText, { color: colors.textSecondary }]}>✕</Text>
            </TouchableOpacity>
            <Text style={[TYPOGRAPHY.h2, styles.headerTitle, { color: colors.textPrimary }]}>
              Crear Nueva Tarea
            </Text>
          </View>
          <View style={{ width: 40 }} />
        </View>

        <ScrollView 
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Título de la tarea */}
          <View style={styles.section}>
            <Text style={[TYPOGRAPHY.caption, styles.label, { color: colors.textMuted }]}>TÍTULO</Text>
            <TextInput
              style={[styles.titleInput, { color: colors.textPrimary }]}
              placeholder="Ej: Problemas de Física Cuántica"
              placeholderTextColor={colors.textMuted}
              value={titulo}
              onChangeText={setTitulo}
              multiline
            />
          </View>

          {/* Grid de propiedades */}
          <View style={styles.grid}>
            {/* Selector de Materia */}
            <View style={styles.gridItem}>
              <View style={styles.labelContainer}>
                <Text style={styles.labelIcon}>📚</Text>
                <Text style={[TYPOGRAPHY.small, styles.labelText, { color: colors.textSecondary }]}>Materia</Text>
              </View>
              <TouchableOpacity 
                style={[styles.pickerContainer, { backgroundColor: colors.surface, borderColor: colors.border }]}
                onPress={() => setModalMateriasVisible(true)}
              >
                <Text style={[styles.pickerText, { color: materia ? colors.textPrimary : colors.textMuted }]}>
                  {materia || 'Seleccionar Materia'}
                </Text>
                <Text style={[styles.pickerIcon, { color: colors.textMuted }]}>⌄</Text>
              </TouchableOpacity>
            </View>

            {/* Selector de Prioridad */}
            <View style={styles.gridItem}>
              <View style={styles.labelContainer}>
                <Text style={styles.labelIcon}>⚠️</Text>
                <Text style={[TYPOGRAPHY.small, styles.labelText, { color: colors.textSecondary }]}>Prioridad</Text>
              </View>
              <View style={[styles.priorityContainer, { backgroundColor: colors.surface, borderColor: colors.border }]}>
                {['baja', 'media', 'alta'].map((p) => (
                  <TouchableOpacity
                    key={p}
                    style={[
                      styles.priorityButton,
                      prioridad === p && [styles.priorityButtonActive, { backgroundColor: colors.primary }]
                    ]}
                    onPress={() => setPrioridad(p)}
                  >
                    <Text style={[
                      styles.priorityText,
                      { color: prioridad === p ? colors.white : colors.textSecondary }
                    ]}>
                      {p === 'baja' ? 'Baja' : p === 'media' ? 'Media' : 'Alta'}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            {/* Calendario de Fecha Límite */}
            <View style={styles.fullWidthItem}>
              <View style={styles.labelContainer}>
                <Text style={styles.labelIcon}>📅</Text>
                <Text style={[TYPOGRAPHY.small, styles.labelText, { color: colors.textSecondary }]}>Fecha Límite</Text>
              </View>
              <View style={[styles.calendarContainer, { backgroundColor: colors.surface, borderColor: colors.border }]}>
                <View style={styles.calendarHeader}>
                  <TouchableOpacity onPress={handleMesAnterior} style={styles.calendarNav}>
                    <Text style={[styles.calendarNavIcon, { color: colors.primary }]}>←</Text>
                  </TouchableOpacity>
                  <Text style={[TYPOGRAPHY.h3, { color: colors.textPrimary }]}>
                    {MESES[mesActual]} {añoActual}
                  </Text>
                  <TouchableOpacity onPress={handleMesSiguiente} style={styles.calendarNav}>
                    <Text style={[styles.calendarNavIcon, { color: colors.primary }]}>→</Text>
                  </TouchableOpacity>
                </View>

                <View style={styles.weekDaysRow}>
                  {DIAS_SEMANA.map((dia, index) => (
                    <Text key={index} style={[styles.weekDay, { color: colors.textMuted }]}>{dia}</Text>
                  ))}
                </View>

                <View style={styles.daysGrid}>
                  {diasCalendario.map((item) => {
                    if (item.type === 'empty') {
                      return <View key={item.key} style={styles.emptyDay} />;
                    }
                    return (
                      <TouchableOpacity
                        key={item.key}
                        style={[
                          styles.dayCell,
                          item.esSeleccionado && [styles.selectedDay, { backgroundColor: colors.primary }],
                        ]}
                        onPress={() => setDiaSeleccionado(item.dia)}
                      >
                        <Text style={[
                          styles.dayText,
                          { color: item.esSeleccionado ? colors.white : colors.textSecondary },
                          item.esHoy && !item.esSeleccionado && { color: colors.primary, fontWeight: 'bold' }
                        ]}>
                          {item.dia}
                        </Text>
                      </TouchableOpacity>
                    );
                  })}
                </View>
              </View>
            </View>

            {/* Etiquetas */}
            <View style={styles.fullWidthItem}>
              <View style={styles.labelContainer}>
                <Text style={styles.labelIcon}>🏷️</Text>
                <Text style={[TYPOGRAPHY.small, styles.labelText, { color: colors.textSecondary }]}>Etiquetas</Text>
              </View>
              <View style={styles.tagsContainer}>
                {etiquetas.map((etiqueta, index) => (
                  <View key={index} style={[styles.tag, { backgroundColor: `${colors.primary}20`, borderColor: `${colors.primary}30` }]}>
                    <Text style={[styles.tagText, { color: colors.primary }]}>{etiqueta}</Text>
                    <TouchableOpacity onPress={() => handleEliminarEtiqueta(index)}>
                      <Text style={[styles.tagRemove, { color: colors.primary }]}>✕</Text>
                    </TouchableOpacity>
                  </View>
                ))}
                
                {mostrarInputEtiqueta ? (
                  <View style={[styles.tagInputContainer, { borderColor: colors.border }]}>
                    <TextInput
                      style={[styles.tagInput, { color: colors.textPrimary }]}
                      value={nuevaEtiqueta}
                      onChangeText={setNuevaEtiqueta}
                      placeholder="Nombre de etiqueta"
                      placeholderTextColor={colors.textMuted}
                      autoFocus
                      onSubmitEditing={handleAgregarEtiqueta}
                    />
                    <TouchableOpacity onPress={handleAgregarEtiqueta}>
                      <Text style={[styles.tagInputCheck, { color: colors.primary }]}>✓</Text>
                    </TouchableOpacity>
                  </View>
                ) : (
                  <TouchableOpacity 
                    style={[styles.addTagButton, { borderColor: colors.border }]}
                    onPress={() => setMostrarInputEtiqueta(true)}
                  >
                    <Text style={[styles.addTagIcon, { color: colors.textMuted }]}>+</Text>
                    <Text style={[styles.addTagText, { color: colors.textMuted }]}>Agregar Etiqueta</Text>
                  </TouchableOpacity>
                )}
              </View>
            </View>

            {/* Descripción */}
            <View style={styles.fullWidthItem}>
              <View style={styles.labelContainer}>
                <Text style={styles.labelIcon}>📝</Text>
                <Text style={[TYPOGRAPHY.small, styles.labelText, { color: colors.textSecondary }]}>Descripción</Text>
              </View>
              <TextInput
                style={[styles.descriptionInput, { backgroundColor: colors.surface, borderColor: colors.border, color: colors.textPrimary }]}
                placeholder="Agrega notas o requisitos adicionales..."
                placeholderTextColor={colors.textMuted}
                value={descripcion}
                onChangeText={setDescripcion}
                multiline
                numberOfLines={4}
                textAlignVertical="top"
              />
            </View>
          </View>
          
          {/* Botón Crear Tarea */}
          <TouchableOpacity 
            style={[styles.createButton, { backgroundColor: colors.primary }]}
            onPress={handleCrearTarea}
          >
            <Text style={[styles.createButtonText, { color: colors.white }]}>Crear Tarea</Text>
            <Text style={[styles.createButtonIcon, { color: colors.white }]}>→</Text>
          </TouchableOpacity>
          
          <View style={{ height: LAYOUT.spacing.xl }} />
        </ScrollView>
      </View>

      {/* Modal para seleccionar materia */}
      <Modal
        visible={modalMateriasVisible}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setModalMateriasVisible(false)}
      >
        <View style={[styles.modalOverlay, { backgroundColor: 'rgba(0,0,0,0.5)' }]}>
          <View style={[styles.modalContent, { backgroundColor: colors.background }]}>
            <View style={[styles.modalHeader, { borderBottomColor: colors.border }]}>
              <Text style={[TYPOGRAPHY.h3, { color: colors.textPrimary }]}>Seleccionar Materia</Text>
              <TouchableOpacity onPress={() => setModalMateriasVisible(false)}>
                <Text style={[styles.modalClose, { color: colors.textSecondary }]}>✕</Text>
              </TouchableOpacity>
            </View>
            
            <ScrollView style={styles.modalList}>
              {cargandoMaterias ? (
                <Text style={[TYPOGRAPHY.body, { color: colors.textSecondary, textAlign: 'center', padding: LAYOUT.spacing.xl }]}>
                  Cargando materias...
                </Text>
              ) : materias.length === 0 ? (
                <Text style={[TYPOGRAPHY.body, { color: colors.textSecondary, textAlign: 'center', padding: LAYOUT.spacing.xl }]}>
                  No hay materias disponibles
                </Text>
              ) : (
                materias.map((item) => (
                  <TouchableOpacity
                    key={item.id}
                    style={[
                      styles.modalItem,
                      { borderBottomColor: colors.border },
                      materiaId === item.id && { backgroundColor: `${colors.primary}20` }
                    ]}
                    onPress={() => seleccionarMateria(item)}
                  >
                    <Text style={[TYPOGRAPHY.body, { color: colors.textPrimary }]}>{item.nombre}</Text>
                  </TouchableOpacity>
                ))
              )}
            </ScrollView>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  container: {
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
    gap: LAYOUT.spacing.md,
  },
  closeButton: {
    width: 40,
    height: 40,
    borderRadius: LAYOUT.borderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeButtonText: {
    fontSize: 20,
  },
  headerTitle: {},
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: LAYOUT.spacing.lg,
  },
  section: {
    marginBottom: LAYOUT.spacing.xl,
  },
  label: {
    marginBottom: LAYOUT.spacing.xs,
  },
  titleInput: {
    fontSize: 28,
    fontWeight: 'bold',
    padding: 0,
  },
  grid: {
    gap: LAYOUT.spacing.xl,
  },
  gridItem: {
    flex: 1,
  },
  fullWidthItem: {
    width: '100%',
  },
  labelContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: LAYOUT.spacing.xs,
    marginBottom: LAYOUT.spacing.sm,
  },
  labelIcon: {
    fontSize: 18,
  },
  labelText: {},
  pickerContainer: {
    borderWidth: 1,
    borderRadius: LAYOUT.borderRadius.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: LAYOUT.spacing.md,
    paddingVertical: LAYOUT.spacing.md,
  },
  pickerText: {
    fontSize: 14,
  },
  pickerIcon: {
    fontSize: 18,
  },
  priorityContainer: {
    flexDirection: 'row',
    gap: LAYOUT.spacing.sm,
    padding: LAYOUT.spacing.xs,
    borderWidth: 1,
    borderRadius: LAYOUT.borderRadius.md,
  },
  priorityButton: {
    flex: 1,
    paddingVertical: LAYOUT.spacing.sm,
    borderRadius: LAYOUT.borderRadius.sm,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'transparent',
  },
  priorityButtonActive: {
    ...SHADOWS.small,
  },
  priorityText: {
    fontSize: 12,
    fontWeight: '600',
  },
  calendarContainer: {
    borderWidth: 1,
    borderRadius: LAYOUT.borderRadius.lg,
    padding: LAYOUT.spacing.md,
  },
  calendarHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: LAYOUT.spacing.md,
  },
  calendarNav: {
    padding: LAYOUT.spacing.sm,
  },
  calendarNavIcon: {
    fontSize: 20,
  },
  weekDaysRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: LAYOUT.spacing.sm,
  },
  weekDay: {
    width: 36,
    textAlign: 'center',
    fontSize: 11,
    fontWeight: 'bold',
    textTransform: 'uppercase',
  },
  daysGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  emptyDay: {
    width: `${100/7}%`,
    height: 40,
  },
  dayCell: {
    width: `${100/7}%`,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: LAYOUT.borderRadius.md,
  },
  selectedDay: {
    ...SHADOWS.small,
  },
  dayText: {
    fontSize: 13,
  },
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: LAYOUT.spacing.sm,
  },
  tag: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: LAYOUT.spacing.xs,
    paddingHorizontal: LAYOUT.spacing.md,
    paddingVertical: LAYOUT.spacing.sm,
    borderRadius: LAYOUT.borderRadius.round,
    borderWidth: 1,
  },
  tagText: {
    fontSize: 13,
    fontWeight: '500',
  },
  tagRemove: {
    fontSize: 14,
    marginLeft: LAYOUT.spacing.xs,
  },
  tagInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: LAYOUT.borderRadius.round,
    paddingHorizontal: LAYOUT.spacing.md,
    paddingVertical: LAYOUT.spacing.sm,
    gap: LAYOUT.spacing.sm,
  },
  tagInput: {
    fontSize: 13,
    padding: 0,
    minWidth: 100,
  },
  tagInputCheck: {
    fontSize: 16,
    fontWeight: 'bold',
    paddingHorizontal: LAYOUT.spacing.xs,
  },
  addTagButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: LAYOUT.spacing.xs,
    paddingHorizontal: LAYOUT.spacing.md,
    paddingVertical: LAYOUT.spacing.sm,
    borderRadius: LAYOUT.borderRadius.round,
    borderWidth: 1,
    borderStyle: 'dashed',
  },
  addTagIcon: {
    fontSize: 16,
  },
  addTagText: {
    fontSize: 13,
  },
  descriptionInput: {
    borderWidth: 1,
    borderRadius: LAYOUT.borderRadius.lg,
    paddingHorizontal: LAYOUT.spacing.md,
    paddingVertical: LAYOUT.spacing.md,
    fontSize: 14,
    minHeight: 120,
  },
  createButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: LAYOUT.spacing.sm,
    paddingHorizontal: LAYOUT.spacing.lg,
    paddingVertical: LAYOUT.spacing.md,
    borderRadius: LAYOUT.borderRadius.md,
    marginTop: LAYOUT.spacing.xl,
    ...SHADOWS.medium,
  },
  createButtonText: {
    fontSize: 16,
    fontWeight: '600',
  },
  createButtonIcon: {
    fontSize: 16,
  },
  modalOverlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    width: '90%',
    maxHeight: '80%',
    borderRadius: LAYOUT.borderRadius.lg,
    overflow: 'hidden',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: LAYOUT.spacing.lg,
    borderBottomWidth: 1,
  },
  modalClose: {
    fontSize: 20,
    padding: LAYOUT.spacing.sm,
  },
  modalList: {
    maxHeight: 400,
  },
  modalItem: {
    padding: LAYOUT.spacing.lg,
    borderBottomWidth: 1,
  },
});