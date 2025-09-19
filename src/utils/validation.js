/**
 * Utilidades de validación para formularios
 * Funciones para validar datos de entrada
 */

/**
 * Valida el título de un evento
 * @param {string} title - Título a validar
 * @returns {Object} Resultado de la validación
 */
export const validateTitle = (title) => {
  if (!title || !title.trim()) {
    return { isValid: false, message: 'El título es obligatorio' };
  }
  
  if (title.trim().length < 3) {
    return { isValid: false, message: 'El título debe tener al menos 3 caracteres' };
  }
  
  if (title.length > 100) {
    return { isValid: false, message: 'El título no puede tener más de 100 caracteres' };
  }
  
  return { isValid: true };
};

/**
 * Valida la descripción de un evento
 * @param {string} description - Descripción a validar
 * @returns {Object} Resultado de la validación
 */
export const validateDescription = (description) => {
  if (description && description.length > 500) {
    return { isValid: false, message: 'La descripción no puede tener más de 500 caracteres' };
  }
  
  return { isValid: true };
};

/**
 * Valida la fecha de un evento
 * @param {string} date - Fecha a validar (formato YYYY-MM-DD)
 * @returns {Object} Resultado de la validación
 */
export const validateDate = (date) => {
  if (!date) {
    return { isValid: false, message: 'La fecha es obligatoria' };
  }
  
  // Verificar formato de fecha
  const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
  if (!dateRegex.test(date)) {
    return { isValid: false, message: 'Formato de fecha inválido (YYYY-MM-DD)' };
  }
  
  // Verificar que la fecha sea válida
  const eventDate = new Date(date);
  if (isNaN(eventDate.getTime())) {
    return { isValid: false, message: 'Fecha inválida' };
  }
  
  // Verificar que no sea una fecha pasada
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  eventDate.setHours(0, 0, 0, 0);
  
  if (eventDate < today) {
    return { isValid: false, message: 'No se pueden crear eventos en fechas pasadas' };
  }
  
  return { isValid: true };
};

/**
 * Valida la hora de un evento
 * @param {string} time - Hora a validar (formato HH:MM)
 * @returns {Object} Resultado de la validación
 */
export const validateTime = (time) => {
  if (!time) {
    return { isValid: true }; // La hora es opcional
  }
  
  // Verificar formato de hora
  const timeRegex = /^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/;
  if (!timeRegex.test(time)) {
    return { isValid: false, message: 'Formato de hora inválido (HH:MM)' };
  }
  
  return { isValid: true };
};

/**
 * Valida la ubicación de un evento
 * @param {string} location - Ubicación a validar
 * @returns {Object} Resultado de la validación
 */
export const validateLocation = (location) => {
  if (location && location.length > 100) {
    return { isValid: false, message: 'La ubicación no puede tener más de 100 caracteres' };
  }
  
  return { isValid: true };
};

/**
 * Valida el tipo de evento
 * @param {string} type - Tipo a validar
 * @returns {Object} Resultado de la validación
 */
export const validateEventType = (type) => {
  const validTypes = ['general', 'important', 'work', 'personal'];
  
  if (!type || !validTypes.includes(type)) {
    return { isValid: false, message: 'Tipo de evento inválido' };
  }
  
  return { isValid: true };
};

/**
 * Valida todos los campos de un evento
 * @param {Object} eventData - Datos del evento a validar
 * @returns {Object} Resultado de la validación completa
 */
export const validateEvent = (eventData) => {
  const errors = {};
  let isValid = true;
  
  // Validar título
  const titleValidation = validateTitle(eventData.title);
  if (!titleValidation.isValid) {
    errors.title = titleValidation.message;
    isValid = false;
  }
  
  // Validar descripción
  const descriptionValidation = validateDescription(eventData.description);
  if (!descriptionValidation.isValid) {
    errors.description = descriptionValidation.message;
    isValid = false;
  }
  
  // Validar fecha
  const dateValidation = validateDate(eventData.date);
  if (!dateValidation.isValid) {
    errors.date = dateValidation.message;
    isValid = false;
  }
  
  // Validar hora
  const timeValidation = validateTime(eventData.time);
  if (!timeValidation.isValid) {
    errors.time = timeValidation.message;
    isValid = false;
  }
  
  // Validar ubicación
  const locationValidation = validateLocation(eventData.location);
  if (!locationValidation.isValid) {
    errors.location = locationValidation.message;
    isValid = false;
  }
  
  // Validar tipo
  const typeValidation = validateEventType(eventData.type);
  if (!typeValidation.isValid) {
    errors.type = typeValidation.message;
    isValid = false;
  }
  
  return {
    isValid,
    errors
  };
};

/**
 * Sanitiza el texto de entrada
 * @param {string} text - Texto a sanitizar
 * @returns {string} Texto sanitizado
 */
export const sanitizeText = (text) => {
  if (!text) return '';
  
  return text
    .trim()
    .replace(/\s+/g, ' ') // Reemplazar múltiples espacios con uno solo
    .replace(/[<>]/g, ''); // Remover caracteres potencialmente peligrosos
};

/**
 * Formatea el texto para mostrar
 * @param {string} text - Texto a formatear
 * @param {number} maxLength - Longitud máxima
 * @returns {string} Texto formateado
 */
export const formatDisplayText = (text, maxLength = null) => {
  if (!text) return '';
  
  let formatted = sanitizeText(text);
  
  if (maxLength && formatted.length > maxLength) {
    formatted = formatted.substring(0, maxLength - 3) + '...';
  }
  
  return formatted;
};
