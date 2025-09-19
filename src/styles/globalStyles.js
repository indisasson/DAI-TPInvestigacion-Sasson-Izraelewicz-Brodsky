import { StyleSheet, Platform } from 'react-native';
import { colors, shadows } from './colors';

/**
 * Estilos globales para la aplicación de calendario
 * Diseño elegante optimizado para iOS
 */
export const globalStyles = StyleSheet.create({
  // Contenedores principales
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
    paddingTop: Platform.OS === 'ios' ? 44 : 0,
  },
  
  content: {
    flex: 1,
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  
  // Encabezados
  header: {
    backgroundColor: colors.backgroundSecondary,
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    ...shadows.small,
  },
  
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.primary,
    textAlign: 'center',
  },
  
  // Tarjetas
  card: {
    backgroundColor: colors.backgroundSecondary,
    borderRadius: 12,
    padding: 16,
    marginVertical: 8,
    borderWidth: 1,
    borderColor: colors.border,
    ...shadows.medium,
  },
  
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  
  cardTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.text,
    flex: 1,
  },
  
  cardSubtitle: {
    fontSize: 14,
    color: colors.textSecondary,
    marginTop: 4,
  },
  
  // Botones
  button: {
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 20,
    alignItems: 'center',
    justifyContent: 'center',
    ...shadows.small,
  },
  
  buttonPrimary: {
    backgroundColor: colors.buttonPrimary,
  },
  
  buttonSecondary: {
    backgroundColor: colors.buttonSecondary,
    borderWidth: 1,
    borderColor: colors.primary,
  },
  
  buttonDanger: {
    backgroundColor: colors.buttonDanger,
  },
  
  buttonText: {
    fontSize: 16,
    fontWeight: '600',
  },
  
  buttonTextPrimary: {
    color: colors.buttonPrimaryText,
  },
  
  buttonTextSecondary: {
    color: colors.buttonSecondaryText,
  },
  
  buttonTextDanger: {
    color: colors.buttonDangerText,
  },
  
  // Formularios
  inputContainer: {
    marginVertical: 8,
  },
  
  inputLabel: {
    fontSize: 16,
    fontWeight: '500',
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
  
  inputFocused: {
    borderColor: colors.primary,
    borderWidth: 2,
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
  
  // Listas
  listContainer: {
    flex: 1,
  },
  
  listItem: {
    backgroundColor: colors.backgroundSecondary,
    borderRadius: 8,
    padding: 16,
    marginVertical: 4,
    borderWidth: 1,
    borderColor: colors.border,
    ...shadows.small,
  },
  
  listItemHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  
  listItemTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
    flex: 1,
  },
  
  listItemSubtitle: {
    fontSize: 14,
    color: colors.textSecondary,
  },
  
  // Modales
  modalOverlay: {
    flex: 1,
    backgroundColor: colors.overlay,
    justifyContent: 'center',
    alignItems: 'center',
  },
  
  modalContent: {
    backgroundColor: colors.backgroundSecondary,
    borderRadius: 16,
    padding: 20,
    margin: 20,
    maxHeight: '80%',
    width: '90%',
    ...shadows.large,
  },
  
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
    paddingBottom: 15,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.primary,
  },
  
  // Utilidades
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  
  spaceBetween: {
    justifyContent: 'space-between',
  },
  
  center: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  
  textCenter: {
    textAlign: 'center',
  },
  
  // Espaciado
  marginTop: {
    marginTop: 16,
  },
  
  marginBottom: {
    marginBottom: 16,
  },
  
  marginVertical: {
    marginVertical: 16,
  },
  
  paddingHorizontal: {
    paddingHorizontal: 16,
  },
  
  paddingVertical: {
    paddingVertical: 16,
  },
  
  // Estados
  loading: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  
  empty: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  
  emptyText: {
    fontSize: 16,
    color: colors.textSecondary,
    textAlign: 'center',
    marginTop: 16,
  },
  
  // Iconos
  icon: {
    fontSize: 20,
    color: colors.primary,
  },
  
  iconSmall: {
    fontSize: 16,
    color: colors.textSecondary,
  },
  
  iconLarge: {
    fontSize: 24,
    color: colors.primary,
  },
});

/**
 * Estilos específicos para iOS
 */
export const iosStyles = StyleSheet.create({
  header: {
    ...globalStyles.header,
    paddingTop: Platform.OS === 'ios' ? 20 : 15,
  },
  
  button: {
    ...globalStyles.button,
    borderRadius: 12,
  },
  
  card: {
    ...globalStyles.card,
    borderRadius: 16,
  },
  
  input: {
    ...globalStyles.input,
    borderRadius: 12,
  },
});
