import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ScrollView,
  Modal,
  Platform,
} from 'react-native';
import { colors, shadows } from '../styles/colors';
import { globalStyles } from '../styles/globalStyles';
import EventService from '../services/EventService';

/**
 * Componente de formulario para crear y editar eventos
 * Maneja la validación y envío de datos del evento
 */
const EventForm = ({ 
  visible, 
  onClose, 
  event = null, 
  selectedDate = null,
  onEventSaved 
}) => {
  // Estados del formulario
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    date: '',
    time: '',
    type: 'general',
    location: '',
  });
  
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  /**
   * Inicializa el formulario cuando se abre o cambia el evento
   */
  useEffect(() => {
    if (visible) {
      if (event) {
        // Modo edición - cargar datos del evento
        setFormData({
          title: event.title || '',
          description: event.description || '',
          date: event.date || '',
          time: event.time || '',
          type: event.type || 'general',
          location: event.location || '',
        });
      } else {
        // Modo creación - usar fecha seleccionada
        const defaultDate = selectedDate || new Date();
        setFormData({
          title: '',
          description: '',
          date: defaultDate.toISOString().split('T')[0],
          time: '',
          type: 'general',
          location: '',
        });
      }
      setErrors({});
    }
  }, [visible, event, selectedDate]);

  /**
   * Actualiza un campo del formulario
   * @param {string} field - Nombre del campo
   * @param {string} value - Nuevo valor
   */
  const updateField = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
    
    // Limpiar error del campo cuando se modifica
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: null
      }));
    }
  };

  /**
   * Valida los datos del formulario
   * @returns {boolean} True si es válido
   */
  const validateForm = () => {
    const newErrors = {};

    // Validar título
    if (!formData.title.trim()) {
      newErrors.title = 'El título es obligatorio';
    } else if (formData.title.trim().length < 3) {
      newErrors.title = 'El título debe tener al menos 3 caracteres';
    }

    // Validar fecha
    if (!formData.date) {
      newErrors.date = 'La fecha es obligatoria';
    } else {
      const selectedDate = new Date(formData.date);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      
      if (selectedDate < today) {
        newErrors.date = 'No se pueden crear eventos en fechas pasadas';
      }
    }

    // Validar hora (opcional pero si se proporciona debe ser válida)
    if (formData.time && !/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/.test(formData.time)) {
      newErrors.time = 'Formato de hora inválido (HH:MM)';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  /**
   * Maneja el envío del formulario
   */
  const handleSubmit = async () => {
    if (!validateForm()) {
      Alert.alert('Error', 'Por favor corrige los errores en el formulario');
      return;
    }

    setLoading(true);
    
    try {
      // Preparar datos del evento
      const eventData = {
        title: formData.title.trim(),
        description: formData.description.trim(),
        date: formData.date,
        time: formData.time || null,
        type: formData.type,
        location: formData.location.trim() || null,
      };

      let savedEvent;
      
      if (event) {
        // Actualizar evento existente
        savedEvent = await EventService.updateEvent(event.id, eventData);
        Alert.alert('Éxito', 'Evento actualizado correctamente');
      } else {
        // Crear nuevo evento
        savedEvent = await EventService.addEvent(eventData);
        Alert.alert('Éxito', 'Evento creado correctamente');
      }

      // Notificar al componente padre
      if (onEventSaved) {
        onEventSaved(savedEvent);
      }

      // Cerrar formulario
      onClose();
      
    } catch (error) {
      console.error('Error al guardar evento:', error);
      Alert.alert('Error', 'No se pudo guardar el evento. Inténtalo de nuevo.');
    } finally {
      setLoading(false);
    }
  };

  /**
   * Maneja la cancelación del formulario
   */
  const handleCancel = () => {
    // En web, Alert con múltiples botones no está soportado: cerrar directamente
    if (Platform.OS === 'web') {
      onClose();
      return;
    }
    Alert.alert(
      'Cancelar',
      '¿Estás seguro de que quieres cancelar? Se perderán los cambios no guardados.',
      [
        { text: 'Continuar editando', style: 'cancel' },
        { text: 'Cancelar', style: 'destructive', onPress: onClose }
      ]
    );
  };

  /**
   * Maneja la eliminación del evento (solo en edición)
   */
  const handleDelete = async () => {
    if (!event) return;

    const doDelete = async () => {
      try {
        await EventService.deleteEvent(event.id);
        if (onEventSaved) {
          onEventSaved(null);
        }
        onClose();
      } catch (error) {
        console.error('Error al eliminar evento:', error);
        Alert.alert('Error', 'No se pudo eliminar el evento');
      }
    };

    if (Platform.OS === 'web') {
      // Confirmación simple en web
      const confirmed = window.confirm('¿Eliminar este evento? Esta acción no se puede deshacer.');
      if (confirmed) {
        await doDelete();
      }
      return;
    }

    Alert.alert(
      'Eliminar Evento',
      '¿Estás seguro de que quieres eliminar este evento? Esta acción no se puede deshacer.',
      [
        { text: 'Cancelar', style: 'cancel' },
        { text: 'Eliminar', style: 'destructive', onPress: () => { doDelete(); } }
      ]
    );
  };

  /**
   * Renderiza el selector de tipo de evento
   */
  const renderTypeSelector = () => {
    const types = [
      { value: 'general', label: 'General', color: colors.eventDefault },
      { value: 'important', label: 'Importante', color: colors.eventImportant },
      { value: 'work', label: 'Trabajo', color: colors.eventWork },
      { value: 'personal', label: 'Personal', color: colors.eventPersonal },
    ];

    return (
      <View style={styles.typeSelector}>
        <Text style={styles.typeLabel}>Tipo de evento:</Text>
        <View style={styles.typeOptions}>
          {types.map(type => (
            <TouchableOpacity
              key={type.value}
              style={[
                styles.typeOption,
                formData.type === type.value && styles.typeOptionSelected,
                { borderColor: type.color }
              ]}
              onPress={() => updateField('type', type.value)}
            >
              <View style={[styles.typeColor, { backgroundColor: type.color }]} />
              <Text style={[
                styles.typeText,
                formData.type === type.value && styles.typeTextSelected
              ]}>
                {type.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>
    );
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={handleCancel}
    >
      <View style={styles.modalContainer}>
        <View style={styles.modalHeader}>
          <Text style={styles.modalTitle}>
            {event ? 'Editar Evento' : 'Nuevo Evento'}
          </Text>
          <TouchableOpacity onPress={handleCancel} style={styles.closeButton}>
            <Text style={styles.closeButtonText}>✕</Text>
          </TouchableOpacity>
        </View>

        <ScrollView style={styles.formContainer} showsVerticalScrollIndicator={false}>
          {/* Título */}
          <View style={styles.inputContainer}>
            <Text style={styles.inputLabel}>Título *</Text>
            <TextInput
              style={[styles.input, errors.title && styles.inputError]}
              value={formData.title}
              onChangeText={(value) => updateField('title', value)}
              placeholder="Ingresa el título del evento"
              placeholderTextColor={colors.textMuted}
              maxLength={100}
            />
            {errors.title && <Text style={styles.errorText}>{errors.title}</Text>}
          </View>

          {/* Descripción */}
          <View style={styles.inputContainer}>
            <Text style={styles.inputLabel}>Descripción</Text>
            <TextInput
              style={[styles.textArea, errors.description && styles.inputError]}
              value={formData.description}
              onChangeText={(value) => updateField('description', value)}
              placeholder="Descripción del evento (opcional)"
              placeholderTextColor={colors.textMuted}
              multiline
              numberOfLines={4}
              maxLength={500}
            />
          </View>

          {/* Fecha */}
          <View style={styles.inputContainer}>
            <Text style={styles.inputLabel}>Fecha *</Text>
            <TextInput
              style={[styles.input, errors.date && styles.inputError]}
              value={formData.date}
              onChangeText={(value) => updateField('date', value)}
              placeholder="YYYY-MM-DD"
              placeholderTextColor={colors.textMuted}
            />
            {errors.date && <Text style={styles.errorText}>{errors.date}</Text>}
          </View>

          {/* Hora */}
          <View style={styles.inputContainer}>
            <Text style={styles.inputLabel}>Hora</Text>
            <TextInput
              style={[styles.input, errors.time && styles.inputError]}
              value={formData.time}
              onChangeText={(value) => updateField('time', value)}
              placeholder="HH:MM (opcional)"
              placeholderTextColor={colors.textMuted}
            />
            {errors.time && <Text style={styles.errorText}>{errors.time}</Text>}
          </View>

          {/* Ubicación */}
          <View style={styles.inputContainer}>
            <Text style={styles.inputLabel}>Ubicación</Text>
            <TextInput
              style={[styles.input, errors.location && styles.inputError]}
              value={formData.location}
              onChangeText={(value) => updateField('location', value)}
              placeholder="Ubicación del evento (opcional)"
              placeholderTextColor={colors.textMuted}
              maxLength={100}
            />
          </View>

          {/* Selector de tipo */}
          {renderTypeSelector()}
        </ScrollView>

        {/* Botones de acción */}
        <View style={styles.buttonContainer}>
          {event && (
            <TouchableOpacity
              style={[styles.button, styles.deleteButton]}
              onPress={handleDelete}
              disabled={loading}
            >
              <Text style={styles.deleteButtonText}>Eliminar</Text>
            </TouchableOpacity>
          )}
          <TouchableOpacity
            style={[styles.button, styles.cancelButton]}
            onPress={handleCancel}
            disabled={loading}
          >
            <Text style={styles.cancelButtonText}>Cancelar</Text>
          </TouchableOpacity>
          
          <TouchableOpacity
            style={[styles.button, styles.saveButton, loading && styles.buttonDisabled]}
            onPress={handleSubmit}
            disabled={loading}
          >
            <Text style={styles.saveButtonText}>
              {loading ? 'Guardando...' : (event ? 'Actualizar' : 'Crear')}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    backgroundColor: colors.background,
  },
  
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    backgroundColor: colors.backgroundSecondary,
  },
  
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.primary,
  },
  
  closeButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.backgroundTertiary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  
  closeButtonText: {
    fontSize: 18,
    color: colors.text,
    fontWeight: 'bold',
  },
  
  formContainer: {
    flex: 1,
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  
  inputContainer: {
    marginBottom: 16,
  },
  
  inputLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 8,
  },
  
  input: {
    backgroundColor: colors.backgroundTertiary,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 12,
    fontSize: 16,
    color: colors.text,
  },
  
  textArea: {
    backgroundColor: colors.backgroundTertiary,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 12,
    fontSize: 16,
    color: colors.text,
    minHeight: 100,
    textAlignVertical: 'top',
  },
  
  inputError: {
    borderColor: colors.error,
    borderWidth: 2,
  },
  
  errorText: {
    color: colors.error,
    fontSize: 14,
    marginTop: 4,
  },
  
  typeSelector: {
    marginBottom: 16,
  },
  
  typeLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 12,
  },
  
  typeOptions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  
  typeOption: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.backgroundTertiary,
    marginBottom: 8,
    minWidth: '48%',
  },
  
  typeOptionSelected: {
    backgroundColor: colors.backgroundSecondary,
    borderWidth: 2,
  },
  
  typeColor: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 8,
  },
  
  typeText: {
    fontSize: 14,
    color: colors.textSecondary,
  },
  
  typeTextSelected: {
    color: colors.text,
    fontWeight: '600',
  },
  
  buttonContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    backgroundColor: colors.backgroundSecondary,
  },
  
  button: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginHorizontal: 8,
  },
  
  deleteButton: {
    backgroundColor: colors.buttonDanger,
    borderWidth: 1,
    borderColor: colors.border,
    flex: 0.9,
  },
  
  cancelButton: {
    backgroundColor: colors.backgroundTertiary,
    borderWidth: 1,
    borderColor: colors.border,
  },
  
  saveButton: {
    backgroundColor: colors.primary,
  },
  
  buttonDisabled: {
    opacity: 0.6,
  },
  
  cancelButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
  },
  
  saveButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.background,
  },
  
  deleteButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.buttonDangerText,
  },
});

export default EventForm;
