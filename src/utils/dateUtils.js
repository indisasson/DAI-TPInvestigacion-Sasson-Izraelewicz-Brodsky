/**
 * Utilidades para manejo de fechas
 * Funciones auxiliares para formateo y manipulación de fechas
 */

/**
 * Formatea una fecha para mostrar en la interfaz
 * @param {Date|string} date - Fecha a formatear
 * @param {Object} options - Opciones de formateo
 * @returns {string} Fecha formateada
 */
export const formatDate = (date, options = {}) => {
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  
  const defaultOptions = {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    ...options
  };
  
  return dateObj.toLocaleDateString('es-ES', defaultOptions);
};

/**
 * Formatea una hora para mostrar en la interfaz
 * @param {string} timeString - Hora en formato HH:MM
 * @returns {string} Hora formateada
 */
export const formatTime = (timeString) => {
  if (!timeString) return '';
  
  const [hours, minutes] = timeString.split(':');
  const hour = parseInt(hours);
  const ampm = hour >= 12 ? 'PM' : 'AM';
  const displayHour = hour % 12 || 12;
  
  return `${displayHour}:${minutes} ${ampm}`;
};

/**
 * Obtiene una descripción relativa de la fecha (hoy, mañana, etc.)
 * @param {Date|string} date - Fecha a evaluar
 * @returns {string} Descripción relativa
 */
export const getRelativeDate = (date) => {
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);
  
  // Resetear horas para comparación
  today.setHours(0, 0, 0, 0);
  tomorrow.setHours(0, 0, 0, 0);
  dateObj.setHours(0, 0, 0, 0);
  
  if (dateObj.getTime() === today.getTime()) {
    return 'Hoy';
  } else if (dateObj.getTime() === tomorrow.getTime()) {
    return 'Mañana';
  } else if (dateObj < today) {
    return 'Pasado';
  } else {
    const diffTime = dateObj.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return `En ${diffDays} días`;
  }
};

/**
 * Verifica si una fecha es hoy
 * @param {Date|string} date - Fecha a verificar
 * @returns {boolean} True si es hoy
 */
export const isToday = (date) => {
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  const today = new Date();
  
  return dateObj.toDateString() === today.toDateString();
};

/**
 * Verifica si una fecha es mañana
 * @param {Date|string} date - Fecha a verificar
 * @returns {boolean} True si es mañana
 */
export const isTomorrow = (date) => {
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  
  return dateObj.toDateString() === tomorrow.toDateString();
};

/**
 * Verifica si una fecha está en el pasado
 * @param {Date|string} date - Fecha a verificar
 * @returns {boolean} True si está en el pasado
 */
export const isPast = (date) => {
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  dateObj.setHours(0, 0, 0, 0);
  
  return dateObj < today;
};

/**
 * Verifica si una fecha está en el futuro
 * @param {Date|string} date - Fecha a verificar
 * @returns {boolean} True si está en el futuro
 */
export const isFuture = (date) => {
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  dateObj.setHours(0, 0, 0, 0);
  
  return dateObj > today;
};

/**
 * Obtiene el primer día del mes
 * @param {Date} date - Fecha de referencia
 * @returns {Date} Primer día del mes
 */
export const getFirstDayOfMonth = (date) => {
  return new Date(date.getFullYear(), date.getMonth(), 1);
};

/**
 * Obtiene el último día del mes
 * @param {Date} date - Fecha de referencia
 * @returns {Date} Último día del mes
 */
export const getLastDayOfMonth = (date) => {
  return new Date(date.getFullYear(), date.getMonth() + 1, 0);
};

/**
 * Obtiene el primer día de la semana
 * @param {Date} date - Fecha de referencia
 * @returns {Date} Primer día de la semana (domingo)
 */
export const getFirstDayOfWeek = (date) => {
  const firstDay = new Date(date);
  const day = firstDay.getDay();
  firstDay.setDate(firstDay.getDate() - day);
  return firstDay;
};

/**
 * Obtiene el último día de la semana
 * @param {Date} date - Fecha de referencia
 * @returns {Date} Último día de la semana (sábado)
 */
export const getLastDayOfWeek = (date) => {
  const lastDay = new Date(date);
  const day = lastDay.getDay();
  lastDay.setDate(lastDay.getDate() + (6 - day));
  return lastDay;
};

/**
 * Agrega días a una fecha
 * @param {Date} date - Fecha base
 * @param {number} days - Número de días a agregar
 * @returns {Date} Nueva fecha
 */
export const addDays = (date, days) => {
  const newDate = new Date(date);
  newDate.setDate(newDate.getDate() + days);
  return newDate;
};

/**
 * Agrega meses a una fecha
 * @param {Date} date - Fecha base
 * @param {number} months - Número de meses a agregar
 * @returns {Date} Nueva fecha
 */
export const addMonths = (date, months) => {
  const newDate = new Date(date);
  newDate.setMonth(newDate.getMonth() + months);
  return newDate;
};

/**
 * Agrega años a una fecha
 * @param {Date} date - Fecha base
 * @param {number} years - Número de años a agregar
 * @returns {Date} Nueva fecha
 */
export const addYears = (date, years) => {
  const newDate = new Date(date);
  newDate.setFullYear(newDate.getFullYear() + years);
  return newDate;
};

/**
 * Obtiene la diferencia en días entre dos fechas
 * @param {Date} date1 - Primera fecha
 * @param {Date} date2 - Segunda fecha
 * @returns {number} Diferencia en días
 */
export const getDaysDifference = (date1, date2) => {
  const timeDiff = Math.abs(date2.getTime() - date1.getTime());
  return Math.ceil(timeDiff / (1000 * 60 * 60 * 24));
};

/**
 * Valida si una fecha es válida
 * @param {Date|string} date - Fecha a validar
 * @returns {boolean} True si es válida
 */
export const isValidDate = (date) => {
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  return dateObj instanceof Date && !isNaN(dateObj.getTime());
};

/**
 * Convierte una fecha a formato ISO string (YYYY-MM-DD)
 * @param {Date} date - Fecha a convertir
 * @returns {string} Fecha en formato ISO
 */
export const toISODateString = (date) => {
  return date.toISOString().split('T')[0];
};

/**
 * Convierte una fecha ISO string a objeto Date
 * @param {string} isoString - Fecha en formato ISO
 * @returns {Date} Objeto Date
 */
export const fromISODateString = (isoString) => {
  return new Date(isoString + 'T00:00:00.000Z');
};
