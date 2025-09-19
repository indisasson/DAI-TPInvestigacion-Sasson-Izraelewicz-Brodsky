import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Alert,
} from 'react-native';
import { colors, shadows } from '../styles/colors';
import { globalStyles } from '../styles/globalStyles';
import CalendarComponent from '../components/CalendarComponent.jsx';
import EventsListScreen from './EventsListScreen.jsx';
import EventForm from '../components/EventForm.jsx';
import EventService from '../services/EventService';

/**
 * Pantalla principal de la aplicación
 * Integra el calendario y la lista de eventos
 */
const HomeScreen = () => {
  // Estados principales
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [events, setEvents] = useState([]);
  const [showEventForm, setShowEventForm] = useState(false);
  const [editingEvent, setEditingEvent] = useState(null);
  const [loading, setLoading] = useState(true);

  /**
   * Carga los eventos al montar el componente
   */
  useEffect(() => {
    loadEvents();
  }, []);

  /**
   * Carga todos los eventos
   */
  const loadEvents = async () => {
    try {
      setLoading(true);
      const allEvents = await EventService.getAllEvents();
      setEvents(allEvents);
    } catch (error) {
      console.error('Error al cargar eventos:', error);
      Alert.alert('Error', 'No se pudieron cargar los eventos');
    } finally {
      setLoading(false);
    }
  };

  /**
   * Maneja la selección de una fecha en el calendario
   * @param {Date} date - Fecha seleccionada
   */
  // En HomeScreen.jsx
const handleDateSelect = (day) => {
  const [year, month, dayNumber] = day.dateString.split('-');
  const localDate = new Date(year, month - 1, dayNumber);
  setSelectedDate(localDate);
};

  /**
   * Abre el formulario para crear un nuevo evento
   */
  const handleAddEvent = () => {
    setEditingEvent(null);
    setShowEventForm(true);
  };

  /**
   * Abre el formulario para editar un evento existente
   * @param {Object} event - Evento a editar
   */
  const handleEditEvent = (event) => {
    setEditingEvent(event);
    setShowEventForm(true);
  };

  /**
   * Cierra el formulario de eventos
   */
  const handleCloseEventForm = () => {
    setShowEventForm(false);
    setEditingEvent(null);
  };

  /**
   * Maneja el guardado de un evento (crear o actualizar)
   * @param {Object} event - Evento guardado
   */
  const handleEventSaved = (event) => {
    // Recargar eventos tras crear/editar/eliminar
    loadEvents();

    // Si el evento fue eliminado, simplemente cerrar y mantener fecha
    if (event === null) {
      setShowEventForm(false);
      setEditingEvent(null);
      return;
    }

    // Si es un evento nuevo, seleccionar su fecha
    if (!editingEvent && event && event.date) {
      setSelectedDate(new Date(event.date));
    }
  };

  /**
   * Obtiene los eventos para la fecha seleccionada
   * @returns {Array} Lista de eventos para la fecha
   */
  const getEventsForSelectedDate = () => {
    if (!selectedDate || !events.length) return [];
    
    const targetDate = selectedDate.toDateString();
    return events.filter(event => {
      const eventDate = new Date(event.date).toDateString();
      return eventDate === targetDate;
    });
  };

  /**
   * Obtiene estadísticas de eventos
   * @returns {Object} Estadísticas de eventos
   */
  const getEventStats = () => {
    const today = new Date();
    const todayEvents = events.filter(event => {
      const eventDate = new Date(event.date).toDateString();
      return eventDate === today.toDateString();
    });

    const upcomingEvents = events.filter(event => {
      const eventDate = new Date(event.date);
      return eventDate > today;
    });

    return {
      total: events.length,
      today: todayEvents.length,
      upcoming: upcomingEvents.length,
    };
  };

  const stats = getEventStats();
  const selectedDateEvents = getEventsForSelectedDate();

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Mi Calendario</Text>
          <Text style={styles.headerSubtitle}>
            Gestiona tus eventos de forma elegante
          </Text>
        </View>

        {/* Estadísticas */}
        <View style={styles.statsContainer}>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>{stats.total}</Text>
            <Text style={styles.statLabel}>Total</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>{stats.today}</Text>
            <Text style={styles.statLabel}>Hoy</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>{stats.upcoming}</Text>
            <Text style={styles.statLabel}>Próximos</Text>
          </View>
        </View>

        {/* Calendario */}
        <CalendarComponent
          onDateSelect={handleDateSelect}
          selectedDate={selectedDate}
          onEventPress={handleEditEvent}
        />

        {/* Botón para agregar evento */}
        <View style={styles.addButtonContainer}>
          <TouchableOpacity
            style={styles.addButton}
            onPress={handleAddEvent}
          >
            <Text style={styles.addButtonIcon}>+</Text>
            <Text style={styles.addButtonText}>Agregar Evento</Text>
          </TouchableOpacity>
        </View>

        {/* Información de la fecha seleccionada */}
        <View style={styles.selectedDateInfo}>
          <Text style={styles.selectedDateTitle}>
            Eventos para {selectedDate.toLocaleDateString('es-ES', {
              weekday: 'long',
              day: 'numeric',
              month: 'long',
              year: 'numeric'
            })}
          </Text>
          <Text style={styles.selectedDateSubtitle}>
            {selectedDateEvents.length} {selectedDateEvents.length === 1 ? 'evento' : 'eventos'}
          </Text>
        </View>

        {/* Lista de eventos para la fecha seleccionada */}
        <View style={styles.eventsContainer}>
          {selectedDateEvents.length > 0 ? (
            selectedDateEvents.map(event => (
              <TouchableOpacity
                key={event.id}
                style={styles.eventCard}
                onPress={() => handleEditEvent(event)}
              >
                <View style={styles.eventCardHeader}>
                  <View style={styles.eventTitleContainer}>
                    <View style={[
                      styles.eventTypeIndicator,
                      { backgroundColor: getEventColor(event) }
                    ]} />
                    <Text style={styles.eventTitle}>{event.title}</Text>
                  </View>
                  <Text style={styles.eventTime}>
                    {event.time ? formatTime(event.time) : 'Todo el día'}
                  </Text>
                </View>
                
                {event.description && (
                  <Text style={styles.eventDescription} numberOfLines={2}>
                    {event.description}
                  </Text>
                )}
                
                {event.location && (
                  <View style={styles.eventLocation}>
                    <Text style={styles.eventLocationIcon}>📍</Text>
                    <Text style={styles.eventLocationText}>{event.location}</Text>
                  </View>
                )}
              </TouchableOpacity>
            ))
          ) : (
            <View style={styles.noEventsContainer}>
              <Text style={styles.noEventsIcon}>📅</Text>
              <Text style={styles.noEventsText}>
                No hay eventos para esta fecha
              </Text>
              <TouchableOpacity
                style={styles.addEventButton}
                onPress={handleAddEvent}
              >
                <Text style={styles.addEventButtonText}>Agregar Evento</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
      </ScrollView>

      {/* Formulario de eventos */}
      <EventForm
        visible={showEventForm}
        onClose={handleCloseEventForm}
        event={editingEvent}
        selectedDate={selectedDate}
        onEventSaved={handleEventSaved}
      />
    </SafeAreaView>
  );
};

/**
 * Obtiene el color del evento según su tipo
 * @param {Object} event - Evento
 * @returns {string} Color del evento
 */
const getEventColor = (event) => {
  switch (event.type) {
    case 'important':
      return colors.eventImportant;
    case 'work':
      return colors.eventWork;
    case 'personal':
      return colors.eventPersonal;
    default:
      return colors.eventDefault;
  }
};

/**
 * Formatea la hora para mostrar
 * @param {string} timeString - Hora en formato string
 * @returns {string} Hora formateada
 */
const formatTime = (timeString) => {
  if (!timeString) return '';
  
  const [hours, minutes] = timeString.split(':');
  const hour = parseInt(hours);
  const ampm = hour >= 12 ? 'PM' : 'AM';
  const displayHour = hour % 12 || 12;
  
  return `${displayHour}:${minutes} ${ampm}`;
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  
  scrollView: {
    flex: 1,
  },
  
  header: {
    backgroundColor: colors.backgroundSecondary,
    paddingHorizontal: 20,
    paddingVertical: 20,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: colors.primary,
    marginBottom: 4,
  },
  
  headerSubtitle: {
    fontSize: 16,
    color: colors.textSecondary,
  },
  
  statsContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingVertical: 16,
    justifyContent: 'space-around',
  },
  
  statCard: {
    backgroundColor: colors.backgroundSecondary,
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    minWidth: 80,
    ...shadows.small,
  },
  
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.primary,
    marginBottom: 4,
  },
  
  statLabel: {
    fontSize: 12,
    color: colors.textSecondary,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  
  addButtonContainer: {
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  
  addButton: {
    backgroundColor: colors.primary,
    borderRadius: 12,
    paddingVertical: 16,
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    ...shadows.medium,
  },
  
  addButtonIcon: {
    fontSize: 20,
    color: colors.background,
    fontWeight: 'bold',
    marginRight: 8,
  },
  
  addButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.background,
  },
  
  selectedDateInfo: {
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  
  selectedDateTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 4,
  },
  
  selectedDateSubtitle: {
    fontSize: 14,
    color: colors.textSecondary,
  },
  
  eventsContainer: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  
  eventCard: {
    backgroundColor: colors.backgroundSecondary,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: colors.border,
    ...shadows.medium,
  },
  
  eventCardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  
  eventTitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  
  eventTypeIndicator: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 8,
  },
  
  eventTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
    flex: 1,
  },
  
  eventTime: {
    fontSize: 14,
    color: colors.primary,
    fontWeight: '500',
  },
  
  eventDescription: {
    fontSize: 14,
    color: colors.textSecondary,
    marginBottom: 8,
    lineHeight: 20,
  },
  
  eventLocation: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  
  eventLocationIcon: {
    fontSize: 14,
    marginRight: 6,
  },
  
  eventLocationText: {
    fontSize: 14,
    color: colors.textSecondary,
    flex: 1,
  },
  
  noEventsContainer: {
    backgroundColor: colors.backgroundSecondary,
    borderRadius: 12,
    padding: 32,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
    borderStyle: 'dashed',
  },
  
  noEventsIcon: {
    fontSize: 48,
    marginBottom: 16,
  },
  
  noEventsText: {
    fontSize: 16,
    color: colors.textSecondary,
    textAlign: 'center',
    marginBottom: 16,
  },
  
  addEventButton: {
    backgroundColor: colors.primary,
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 20,
  },
  
  addEventButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.background,
  },
});

export default HomeScreen;
