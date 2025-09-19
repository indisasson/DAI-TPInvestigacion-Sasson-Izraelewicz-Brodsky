import AsyncStorage from '@react-native-async-storage/async-storage';

/**
 * Servicio para gestionar eventos del calendario
 * Maneja operaciones CRUD (Create, Read, Update, Delete) para eventos
 */
class EventService {
  constructor() {
    // Clave para almacenar eventos en AsyncStorage
    this.STORAGE_KEY = 'calendar_events';
  }

  /**
   * Obtiene todos los eventos almacenados
   * @returns {Promise<Array>} Lista de eventos
   */
  async getAllEvents() {
    try {
      const eventsJson = await AsyncStorage.getItem(this.STORAGE_KEY);
      return eventsJson ? JSON.parse(eventsJson) : [];
    } catch (error) {
      console.error('Error al obtener eventos:', error);
      return [];
    }
  }

  /**
   * Obtiene eventos para una fecha específica
   * @param {Date} date - Fecha para filtrar eventos
   * @returns {Promise<Array>} Lista de eventos para la fecha
   */
  async getEventsByDate(date) {
    try {
      const allEvents = await this.getAllEvents();
      const targetDate = date.toDateString();
      
      return allEvents.filter(event => {
        const eventDate = new Date(event.date).toDateString();
        return eventDate === targetDate;
      });
    } catch (error) {
      console.error('Error al obtener eventos por fecha:', error);
      return [];
    }
  }

  /**
   * Agrega un nuevo evento
   * @param {Object} event - Objeto del evento a agregar
   * @returns {Promise<Object>} Evento creado con ID
   */
  async addEvent(event) {
    try {
      const events = await this.getAllEvents();
      
      // Generar ID único para el evento
      const newEvent = {
        id: Date.now().toString(),
        ...event,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };

      events.push(newEvent);
      await AsyncStorage.setItem(this.STORAGE_KEY, JSON.stringify(events));
      
      return newEvent;
    } catch (error) {
      console.error('Error al agregar evento:', error);
      throw error;
    }
  }

  /**
   * Actualiza un evento existente
   * @param {string} eventId - ID del evento a actualizar
   * @param {Object} updatedEvent - Datos actualizados del evento
   * @returns {Promise<Object>} Evento actualizado
   */
  async updateEvent(eventId, updatedEvent) {
    try {
      const events = await this.getAllEvents();
      const eventIndex = events.findIndex(event => event.id === eventId);
      
      if (eventIndex === -1) {
        throw new Error('Evento no encontrado');
      }

      // Actualizar evento manteniendo datos originales
      events[eventIndex] = {
        ...events[eventIndex],
        ...updatedEvent,
        updatedAt: new Date().toISOString()
      };

      await AsyncStorage.setItem(this.STORAGE_KEY, JSON.stringify(events));
      return events[eventIndex];
    } catch (error) {
      console.error('Error al actualizar evento:', error);
      throw error;
    }
  }

  /**
   * Elimina un evento
   * @param {string} eventId - ID del evento a eliminar
   * @returns {Promise<boolean>} True si se eliminó correctamente
   */
  async deleteEvent(eventId) {
    try {
      const events = await this.getAllEvents();
      const filteredEvents = events.filter(event => event.id !== eventId);
      
      if (filteredEvents.length === events.length) {
        throw new Error('Evento no encontrado');
      }

      await AsyncStorage.setItem(this.STORAGE_KEY, JSON.stringify(filteredEvents));
      return true;
    } catch (error) {
      console.error('Error al eliminar evento:', error);
      throw error;
    }
  }

  /**
   * Obtiene un evento por su ID
   * @param {string} eventId - ID del evento
   * @returns {Promise<Object|null>} Evento encontrado o null
   */
  async getEventById(eventId) {
    try {
      const events = await this.getAllEvents();
      return events.find(event => event.id === eventId) || null;
    } catch (error) {
      console.error('Error al obtener evento por ID:', error);
      return null;
    }
  }

  /**
   * Limpia todos los eventos (útil para testing)
   * @returns {Promise<boolean>} True si se limpiaron correctamente
   */
  async clearAllEvents() {
    try {
      await AsyncStorage.removeItem(this.STORAGE_KEY);
      return true;
    } catch (error) {
      console.error('Error al limpiar eventos:', error);
      return false;
    }
  }
}

// Exportar instancia única del servicio (Singleton)
export default new EventService();
