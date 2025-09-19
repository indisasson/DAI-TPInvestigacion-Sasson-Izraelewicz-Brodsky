/**
 * Constantes de la aplicación
 * Configuraciones y valores constantes utilizados en toda la app
 */

/**
 * Tipos de eventos disponibles
 */
export const EVENT_TYPES = {
  GENERAL: 'general',
  IMPORTANT: 'important',
  WORK: 'work',
  PERSONAL: 'personal',
};

/**
 * Etiquetas para los tipos de eventos
 */
export const EVENT_TYPE_LABELS = {
  [EVENT_TYPES.GENERAL]: 'General',
  [EVENT_TYPES.IMPORTANT]: 'Importante',
  [EVENT_TYPES.WORK]: 'Trabajo',
  [EVENT_TYPES.PERSONAL]: 'Personal',
};

/**
 * Colores para cada tipo de evento
 */
export const EVENT_TYPE_COLORS = {
  [EVENT_TYPES.GENERAL]: '#FFD700',    // Oro
  [EVENT_TYPES.IMPORTANT]: '#FF6B6B',  // Rojo coral
  [EVENT_TYPES.WORK]: '#4ECDC4',       // Turquesa
  [EVENT_TYPES.PERSONAL]: '#45B7D1',   // Azul claro
};

/**
 * Configuración de la aplicación
 */
export const APP_CONFIG = {
  // Límites de caracteres
  MAX_TITLE_LENGTH: 100,
  MAX_DESCRIPTION_LENGTH: 500,
  MAX_LOCATION_LENGTH: 100,
  
  // Configuración de fechas
  MIN_DATE: new Date(2020, 0, 1),
  MAX_DATE: new Date(2030, 11, 31),
  
  // Configuración de tiempo
  TIME_FORMAT: 'HH:MM',
  DATE_FORMAT: 'YYYY-MM-DD',
  
  // Configuración de almacenamiento
  STORAGE_KEYS: {
    EVENTS: 'calendar_events',
    SETTINGS: 'app_settings',
    THEME: 'app_theme',
  },
  
  // Configuración de UI
  ANIMATION_DURATION: 300,
  DEBOUNCE_DELAY: 500,
  
  // Configuración de notificaciones
  NOTIFICATION_TYPES: {
    SUCCESS: 'success',
    ERROR: 'error',
    WARNING: 'warning',
    INFO: 'info',
  },
};

/**
 * Mensajes de la aplicación
 */
export const MESSAGES = {
  // Mensajes de éxito
  SUCCESS: {
    EVENT_CREATED: 'Evento creado correctamente',
    EVENT_UPDATED: 'Evento actualizado correctamente',
    EVENT_DELETED: 'Evento eliminado correctamente',
    EVENTS_LOADED: 'Eventos cargados correctamente',
  },
  
  // Mensajes de error
  ERROR: {
    EVENT_CREATE_FAILED: 'No se pudo crear el evento',
    EVENT_UPDATE_FAILED: 'No se pudo actualizar el evento',
    EVENT_DELETE_FAILED: 'No se pudo eliminar el evento',
    EVENTS_LOAD_FAILED: 'No se pudieron cargar los eventos',
    INVALID_DATE: 'Fecha inválida',
    INVALID_TIME: 'Hora inválida',
    NETWORK_ERROR: 'Error de conexión',
    UNKNOWN_ERROR: 'Error desconocido',
  },
  
  // Mensajes de validación
  VALIDATION: {
    TITLE_REQUIRED: 'El título es obligatorio',
    TITLE_MIN_LENGTH: 'El título debe tener al menos 3 caracteres',
    TITLE_MAX_LENGTH: `El título no puede tener más de ${APP_CONFIG.MAX_TITLE_LENGTH} caracteres`,
    DATE_REQUIRED: 'La fecha es obligatoria',
    DATE_PAST: 'No se pueden crear eventos en fechas pasadas',
    TIME_INVALID: 'Formato de hora inválido (HH:MM)',
    DESCRIPTION_MAX_LENGTH: `La descripción no puede tener más de ${APP_CONFIG.MAX_DESCRIPTION_LENGTH} caracteres`,
    LOCATION_MAX_LENGTH: `La ubicación no puede tener más de ${APP_CONFIG.MAX_LOCATION_LENGTH} caracteres`,
  },
  
  // Mensajes de confirmación
  CONFIRMATION: {
    DELETE_EVENT: '¿Estás seguro de que quieres eliminar este evento?',
    CANCEL_EDIT: '¿Estás seguro de que quieres cancelar? Se perderán los cambios no guardados.',
    CLEAR_ALL_EVENTS: '¿Estás seguro de que quieres eliminar todos los eventos? Esta acción no se puede deshacer.',
  },
  
  // Mensajes informativos
  INFO: {
    NO_EVENTS: 'No hay eventos',
    NO_EVENTS_TODAY: 'No hay eventos para hoy',
    NO_EVENTS_DATE: 'No hay eventos para esta fecha',
    LOADING_EVENTS: 'Cargando eventos...',
    SAVING_EVENT: 'Guardando evento...',
    DELETING_EVENT: 'Eliminando evento...',
  },
};

/**
 * Configuración de días de la semana
 */
export const WEEKDAYS = {
  SHORT: ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'],
  LONG: ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'],
};

/**
 * Configuración de meses
 */
export const MONTHS = {
  SHORT: [
    'Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun',
    'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'
  ],
  LONG: [
    'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
    'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'
  ],
};

/**
 * Configuración de horarios
 */
export const TIME_SLOTS = [
  '00:00', '00:30', '01:00', '01:30', '02:00', '02:30', '03:00', '03:30',
  '04:00', '04:30', '05:00', '05:30', '06:00', '06:30', '07:00', '07:30',
  '08:00', '08:30', '09:00', '09:30', '10:00', '10:30', '11:00', '11:30',
  '12:00', '12:30', '13:00', '13:30', '14:00', '14:30', '15:00', '15:30',
  '16:00', '16:30', '17:00', '17:30', '18:00', '18:30', '19:00', '19:30',
  '20:00', '20:30', '21:00', '21:30', '22:00', '22:30', '23:00', '23:30',
];

/**
 * Configuración de temas
 */
export const THEMES = {
  DARK: 'dark',
  LIGHT: 'light',
  AUTO: 'auto',
};

/**
 * Configuración de idiomas
 */
export const LANGUAGES = {
  ES: 'es',
  EN: 'en',
};

/**
 * Configuración de notificaciones
 */
export const NOTIFICATION_SETTINGS = {
  ENABLED: true,
  REMINDER_MINUTES: [5, 15, 30, 60], // Minutos antes del evento
  SOUND_ENABLED: true,
  VIBRATION_ENABLED: true,
};

/**
 * Configuración de exportación
 */
export const EXPORT_FORMATS = {
  JSON: 'json',
  CSV: 'csv',
  PDF: 'pdf',
};

/**
 * Configuración de sincronización
 */
export const SYNC_SETTINGS = {
  AUTO_SYNC: false,
  SYNC_INTERVAL: 300000, // 5 minutos en milisegundos
  CLOUD_BACKUP: false,
};
