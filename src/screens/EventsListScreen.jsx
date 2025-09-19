import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Alert,
  RefreshControl,
} from 'react-native';
import { colors, shadows } from '../styles/colors';
import { globalStyles } from '../styles/globalStyles';
import EventService from '../services/EventService';

/**
 * Pantalla que muestra la lista de eventos
 * Permite ver, editar y eliminar eventos
 */
const EventsListScreen = ({ navigation, selectedDate = null }) => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  /**
   * Carga los eventos al montar el componente
   */
  useEffect(() => {
    loadEvents();
  }, []);

  /**
   * Recarga los eventos cuando cambia la fecha seleccionada
   */
  useEffect(() => {
    if (selectedDate) {
      loadEventsForDate(selectedDate);
    } else {
      loadEvents();
    }
  }, [selectedDate]);

  /**
   * Carga todos los eventos
   */
  const loadEvents = async () => {
    try {
      setLoading(true);
      const allEvents = await EventService.getAllEvents();
      
      // Ordenar eventos por fecha y hora
      const sortedEvents = allEvents.sort((a, b) => {
        const dateA = new Date(`${a.date} ${a.time || '00:00'}`);
        const dateB = new Date(`${b.date} ${b.time || '00:00'}`);
        return dateA - dateB;
      });
      
      setEvents(sortedEvents);
    } catch (error) {
      console.error('Error al cargar eventos:', error);
      Alert.alert('Error', 'No se pudieron cargar los eventos');
    } finally {
      setLoading(false);
    }
  };

  /**
   * Carga eventos para una fecha específica
   * @param {Date} date - Fecha para filtrar eventos
   */
  const loadEventsForDate = async (date) => {
    try {
      setLoading(true);
      const eventsForDate = await EventService.getEventsByDate(date);
      
      // Ordenar por hora
      const sortedEvents = eventsForDate.sort((a, b) => {
        const timeA = a.time || '00:00';
        const timeB = b.time || '00:00';
        return timeA.localeCompare(timeB);
      });
      
      setEvents(sortedEvents);
    } catch (error) {
      console.error('Error al cargar eventos por fecha:', error);
      Alert.alert('Error', 'No se pudieron cargar los eventos');
    } finally {
      setLoading(false);
    }
  };

  /**
   * Maneja el pull-to-refresh
   */
  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    if (selectedDate) {
      await loadEventsForDate(selectedDate);
    } else {
      await loadEvents();
    }
    setRefreshing(false);
  }, [selectedDate]);

  /**
   * Maneja la eliminación de un evento
   * @param {Object} event - Evento a eliminar
   */
  const handleDeleteEvent = (event) => {
    Alert.alert(
      'Eliminar Evento',
      `¿Estás seguro de que quieres eliminar "${event.title}"?`,
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Eliminar',
          style: 'destructive',
          onPress: async () => {
            try {
              await EventService.deleteEvent(event.id);
              Alert.alert('Éxito', 'Evento eliminado correctamente');
              
              // Recargar eventos
              if (selectedDate) {
                await loadEventsForDate(selectedDate);
              } else {
                await loadEvents();
              }
            } catch (error) {
              console.error('Error al eliminar evento:', error);
              Alert.alert('Error', 'No se pudo eliminar el evento');
            }
          }
        }
      ]
    );
  };

  /**
   * Maneja la edición de un evento
   * @param {Object} event - Evento a editar
   */
  const handleEditEvent = (event) => {
    // Navegar a la pantalla de edición o abrir modal
    if (navigation) {
      navigation.navigate('EventForm', { 
        event, 
        mode: 'edit',
        onEventSaved: () => {
          // Recargar eventos después de editar
          if (selectedDate) {
            loadEventsForDate(selectedDate);
          } else {
            loadEvents();
          }
        }
      });
    }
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
   * Formatea la fecha para mostrar
   * @param {string} dateString - Fecha en formato string
   * @returns {string} Fecha formateada
   */
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    
    if (date.toDateString() === today.toDateString()) {
      return 'Hoy';
    } else if (date.toDateString() === tomorrow.toDateString()) {
      return 'Mañana';
    } else {
      return date.toLocaleDateString('es-ES', {
        weekday: 'short',
        day: 'numeric',
        month: 'short'
      });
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

  /**
   * Renderiza un elemento de la lista
   * @param {Object} item - Evento a renderizar
   * @returns {JSX.Element} Elemento renderizado
   */
  const renderEventItem = ({ item: event }) => (
    <View style={styles.eventCard}>
      <View style={styles.eventHeader}>
        <View style={styles.eventTitleContainer}>
          <View style={[styles.eventTypeIndicator, { backgroundColor: getEventColor(event) }]} />
          <Text style={styles.eventTitle}>{event.title}</Text>
        </View>
        
        <View style={styles.eventActions}>
          <TouchableOpacity
            style={styles.actionButton}
            onPress={() => handleEditEvent(event)}
          >
            <Text style={styles.actionButtonText}>✏️</Text>
          </TouchableOpacity>
          
          <TouchableOpacity
            style={styles.actionButton}
            onPress={() => handleDeleteEvent(event)}
          >
            <Text style={styles.actionButtonText}>🗑️</Text>
          </TouchableOpacity>
        </View>
      </View>
      
      {event.description && (
        <Text style={styles.eventDescription} numberOfLines={2}>
          {event.description}
        </Text>
      )}
      
      <View style={styles.eventDetails}>
        <View style={styles.eventDetail}>
          <Text style={styles.eventDetailIcon}>📅</Text>
          <Text style={styles.eventDetailText}>{formatDate(event.date)}</Text>
        </View>
        
        {event.time && (
          <View style={styles.eventDetail}>
            <Text style={styles.eventDetailIcon}>🕐</Text>
            <Text style={styles.eventDetailText}>{formatTime(event.time)}</Text>
          </View>
        )}
        
        {event.location && (
          <View style={styles.eventDetail}>
            <Text style={styles.eventDetailIcon}>📍</Text>
            <Text style={styles.eventDetailText} numberOfLines={1}>
              {event.location}
            </Text>
          </View>
        )}
      </View>
      
      <View style={styles.eventType}>
        <Text style={[styles.eventTypeText, { color: getEventColor(event) }]}>
          {event.type === 'general' ? 'General' :
           event.type === 'important' ? 'Importante' :
           event.type === 'work' ? 'Trabajo' : 'Personal'}
        </Text>
      </View>
    </View>
  );

  /**
   * Renderiza el estado vacío
   * @returns {JSX.Element} Estado vacío
   */
  const renderEmptyState = () => (
    <View style={styles.emptyState}>
      <Text style={styles.emptyStateIcon}>📅</Text>
      <Text style={styles.emptyStateTitle}>
        {selectedDate ? 'No hay eventos para esta fecha' : 'No hay eventos'}
      </Text>
      <Text style={styles.emptyStateSubtitle}>
        {selectedDate 
          ? 'Agrega un nuevo evento para esta fecha'
          : 'Crea tu primer evento para comenzar'
        }
      </Text>
    </View>
  );

  if (loading && !refreshing) {
    return (
      <View style={[globalStyles.loading, styles.container]}>
        <Text style={styles.loadingText}>Cargando eventos...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>
          {selectedDate ? 'Eventos del día' : 'Todos los eventos'}
        </Text>
        <Text style={styles.headerSubtitle}>
          {events.length} {events.length === 1 ? 'evento' : 'eventos'}
        </Text>
      </View>
      
      <FlatList
        data={events}
        keyExtractor={(item) => item.id}
        renderItem={renderEventItem}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={colors.primary}
            colors={[colors.primary]}
          />
        }
        ListEmptyComponent={renderEmptyState}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  
  header: {
    backgroundColor: colors.backgroundSecondary,
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.primary,
  },
  
  headerSubtitle: {
    fontSize: 14,
    color: colors.textSecondary,
    marginTop: 4,
  },
  
  listContainer: {
    padding: 16,
    flexGrow: 1,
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
  
  eventHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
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
  
  eventActions: {
    flexDirection: 'row',
  },
  
  actionButton: {
    padding: 8,
    marginLeft: 4,
  },
  
  actionButtonText: {
    fontSize: 16,
  },
  
  eventDescription: {
    fontSize: 14,
    color: colors.textSecondary,
    marginBottom: 12,
    lineHeight: 20,
  },
  
  eventDetails: {
    marginBottom: 8,
  },
  
  eventDetail: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  
  eventDetailIcon: {
    fontSize: 14,
    marginRight: 8,
    width: 20,
  },
  
  eventDetailText: {
    fontSize: 14,
    color: colors.textSecondary,
    flex: 1,
  },
  
  eventType: {
    alignSelf: 'flex-start',
  },
  
  eventTypeText: {
    fontSize: 12,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  
  emptyStateIcon: {
    fontSize: 48,
    marginBottom: 16,
  },
  
  emptyStateTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.text,
    textAlign: 'center',
    marginBottom: 8,
  },
  
  emptyStateSubtitle: {
    fontSize: 14,
    color: colors.textSecondary,
    textAlign: 'center',
    lineHeight: 20,
  },
  
  loadingText: {
    fontSize: 16,
    color: colors.textSecondary,
  },
});

export default EventsListScreen;
