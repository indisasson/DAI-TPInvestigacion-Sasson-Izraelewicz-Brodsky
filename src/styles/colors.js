/**
 * Paleta de colores para la aplicación de calendario
 * Tema elegante con negro, oro y blanco para iOS
 */
export const colors = {
  // Colores principales
  primary: '#FFD700',      // Oro principal
  secondary: '#B8860B',    // Oro oscuro
  accent: '#FFA500',       // Naranja dorado
  
  // Colores de fondo
  background: '#000000',   // Negro principal
  backgroundSecondary: '#1a1a1a', // Negro secundario
  backgroundTertiary: '#2a2a2a',  // Negro terciario
  
  // Colores de texto
  text: '#FFFFFF',         // Blanco principal
  textSecondary: '#CCCCCC', // Gris claro
  textMuted: '#999999',    // Gris medio
  
  // Colores de estado
  success: '#4CAF50',      // Verde para éxito
  error: '#F44336',        // Rojo para errores
  warning: '#FF9800',      // Naranja para advertencias
  info: '#2196F3',         // Azul para información
  
  // Colores de eventos
  eventDefault: '#FFD700', // Oro para eventos por defecto
  eventImportant: '#FF6B6B', // Rojo coral para eventos importantes
  eventWork: '#4ECDC4',    // Turquesa para eventos de trabajo
  eventPersonal: '#45B7D1', // Azul claro para eventos personales
  
  // Colores de interfaz
  border: '#333333',       // Borde gris oscuro
  borderLight: '#555555',  // Borde gris claro
  shadow: 'rgba(0, 0, 0, 0.3)', // Sombra negra
  
  // Colores de botones
  buttonPrimary: '#FFD700',
  buttonPrimaryText: '#000000',
  buttonSecondary: '#333333',
  buttonSecondaryText: '#FFFFFF',
  buttonDanger: '#F44336',
  buttonDangerText: '#FFFFFF',
  
  // Colores de calendario
  calendarBackground: '#1a1a1a',
  calendarHeader: '#FFD700',
  calendarDay: '#2a2a2a',
  calendarToday: '#FFD700',
  calendarSelected: '#FFA500',
  calendarEvent: '#FFD700',
  
  // Transparencias
  overlay: 'rgba(0, 0, 0, 0.7)',
  modalBackground: 'rgba(0, 0, 0, 0.9)',
};

/**
 * Gradientes para elementos especiales
 */
export const gradients = {
  primary: ['#FFD700', '#FFA500'],
  background: ['#000000', '#1a1a1a'],
  card: ['#1a1a1a', '#2a2a2a'],
};

/**
 * Sombras para elementos
 */
export const shadows = {
  small: {
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  medium: {
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.30,
    shadowRadius: 4.65,
    elevation: 8,
  },
  large: {
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.37,
    shadowRadius: 7.49,
    elevation: 12,
  },
};
