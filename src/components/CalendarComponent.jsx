import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { Calendar } from 'react-native-calendars';
import { colors, shadows } from '../styles/colors';
import { globalStyles } from '../styles/globalStyles';
import EventService from '../services/EventService';

/**
 * Componente principal del calendario
 * Muestra el calendario con eventos y permite seleccionar fechas
 */
const CalendarComponent = ({ onDateSelect, selectedDate, onEventPress }) => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [markedDates, setMarkedDates] = useState({});

  /**
   * Carga todos los eventos al montar el componente
   */
  useEffect(() => {
    loadEvents();
  }, []);

  /**
   * Actualiza las fechas marcadas cuando cambian los eventos
   */
  useEffect(() => {
    updateMarkedDates();
  }, [events, selectedDate]);

  /**
   * Carga todos los eventos desde el servicio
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
   * Obtiene los eventos para una fecha específica
   * @param {string} dateString - Fecha en formato YYYY-MM-DD
   * @returns {Array} Lista de eventos para esa fecha
   */
  const getEventsForDate = (dateString) => {
    if (!dateString || !events.length) return [];
    
    return events.filter(event => {
      const eventDate = new Date(event.date).toISOString().split('T')[0];
      return eventDate === dateString;
    });
  };

  /**
   * Actualiza las fechas marcadas en el calendario
   */
  const updateMarkedDates = () => {
    const marked = {};
    
    // Marcar la fecha seleccionada
    if (selectedDate) {
      const selectedDateString = selectedDate.toISOString().split('T')[0];
      marked[selectedDateString] = {
        selected: true,
        selectedColor: colors.primary,
        selectedTextColor: colors.background,
      };
    }

    // Marcar fechas con eventos
    events.forEach(event => {
      const eventDate = new Date(event.date).toISOString().split('T')[0];
      const dayEvents = getEventsForDate(eventDate);
      
      if (dayEvents.length > 0) {
        // Si ya está marcada como seleccionada, mantener esa configuración
        if (marked[eventDate] && marked[eventDate].selected) {
          marked[eventDate].marked = true;
          marked[eventDate].dotColor = getEventColor(dayEvents[0]);
        } else {
          marked[eventDate] = {
            marked: true,
            dotColor: getEventColor(dayEvents[0]),
            activeOpacity: 0.7,
          };
        }
      }
    });

    setMarkedDates(marked);
  };

  /**
   * Maneja la selección de una fecha
   * @param {Object} day - Objeto del día seleccionado
   */
  const handleDayPress = (day) => {
    const selectedDateObj = new Date(day.dateString);
    if (onDateSelect) {
      onDateSelect(selectedDateObj);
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

  if (loading) {
    return (
      <View style={[globalStyles.loading, styles.calendarContainer]}>
        <Text style={styles.loadingText}>Cargando calendario...</Text>
      </View>
    );
  }

  return (
    <View style={styles.calendarContainer}>
      <View style={styles.calendarHeader}>
        <Text style={styles.calendarTitle}>Calendario de Eventos</Text>
        <TouchableOpacity
          style={styles.refreshButton}
          onPress={loadEvents}
        >
          <Text style={styles.refreshButtonText}>↻</Text>
        </TouchableOpacity>
      </View>
      
      <View style={styles.calendarWrapper}>
        <Calendar
          onDayPress={handleDayPress}
          markedDates={markedDates}
          theme={{
            backgroundColor: colors.backgroundTertiary,
            calendarBackground: colors.backgroundTertiary,
            textSectionTitleColor: colors.primary,
            selectedDayBackgroundColor: colors.primary,
            selectedDayTextColor: colors.background,
            todayTextColor: colors.primary,
            dayTextColor: colors.text,
            textDisabledColor: colors.textMuted,
            dotColor: colors.primary,
            selectedDotColor: colors.background,
            arrowColor: colors.primary,
            monthTextColor: colors.primary,
            indicatorColor: colors.primary,
            textDayFontWeight: '500',
            textMonthFontWeight: 'bold',
            textDayHeaderFontWeight: '600',
            textDayFontSize: 16,
            textMonthFontSize: 18,
            textDayHeaderFontSize: 14,
          }}
          firstDay={1} // Lunes como primer día
          enableSwipeMonths={true}
          hideExtraDays={true}
          showWeekNumbers={false}
        />
      </View>
      
      {/* Leyenda de colores */}
      <View style={styles.legend}>
        <Text style={styles.legendTitle}>Tipos de Eventos:</Text>
        <View style={styles.legendItems}>
          <View style={styles.legendItem}>
            <View style={[styles.legendColor, { backgroundColor: colors.eventDefault }]} />
            <Text style={styles.legendText}>General</Text>
          </View>
          <View style={styles.legendItem}>
            <View style={[styles.legendColor, { backgroundColor: colors.eventImportant }]} />
            <Text style={styles.legendText}>Importante</Text>
          </View>
          <View style={styles.legendItem}>
            <View style={[styles.legendColor, { backgroundColor: colors.eventWork }]} />
            <Text style={styles.legendText}>Trabajo</Text>
          </View>
          <View style={styles.legendItem}>
            <View style={[styles.legendColor, { backgroundColor: colors.eventPersonal }]} />
            <Text style={styles.legendText}>Personal</Text>
          </View>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  calendarContainer: {
    backgroundColor: colors.backgroundSecondary,
    borderRadius: 16,
    padding: 16,
    margin: 16,
    ...shadows.medium,
  },
  
  calendarHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  
  calendarTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.primary,
  },
  
  refreshButton: {
    backgroundColor: colors.primary,
    borderRadius: 20,
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  
  refreshButtonText: {
    fontSize: 18,
    color: colors.background,
    fontWeight: 'bold',
  },
  
  calendarWrapper: {
    backgroundColor: colors.backgroundTertiary,
    borderRadius: 12,
    padding: 8,
    marginBottom: 16,
  },
  
  eventIndicators: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 2,
  },
  
  eventIndicator: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginHorizontal: 1,
    marginVertical: 1,
  },
  
  moreEventsText: {
    fontSize: 8,
    color: colors.primary,
    fontWeight: 'bold',
    marginLeft: 2,
  },
  
  loadingText: {
    fontSize: 16,
    color: colors.textSecondary,
  },
  
  legend: {
    marginTop: 16,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  
  legendTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 8,
  },
  
  legendItems: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-around',
  },
  
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 4,
  },
  
  legendColor: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 6,
  },
  
  legendText: {
    fontSize: 12,
    color: colors.textSecondary,
  },
});

export default CalendarComponent;
