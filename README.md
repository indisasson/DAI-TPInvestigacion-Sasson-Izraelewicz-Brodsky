# 📅 Calendario de Eventos en React Native (Expo)

Este proyecto es una **aplicación móvil de calendario** hecha con React Native y Expo, pensada para agregar, editar y eliminar eventos fácilmente. Es ideal para quienes quieren aprender a integrar un calendario visual, personalizado y funcional en una app móvil.

## 🚀 ¿Qué hace esta app?

- **Muestra un calendario mensual** usando la librería `react-native-calendars`, donde puedes seleccionar días y ver cuáles tienen eventos.
- **Permite agregar, editar y borrar eventos**, clasificándolos por tipo (General, Importante, Trabajo, Personal).
- **Guarda los eventos localmente** (no requiere conexión ni permisos especiales).
- **Interfaz amigable** con colores, leyenda de tipos y experiencia consistente en Android, iOS y Web.

---

## 🏆 Enfoque especial: `react-native-calendars`

### ¿Por qué esta librería?

- Es **la solución más popular y robusta** para mostrar calendarios mensuales en React Native.
- Permite **marcar días con puntos o colores**, seleccionar fechas, navegar por meses deslizando, y personalizar el look con temas.
- Es **nativa**: aprovecha el rendimiento y gestos del sistema móvil, a diferencia de alternativas pensadas para la web.
- **Fácil de instalar** y usar con Expo: no requiere configuración nativa adicional.

#### Ejemplo mínimo de uso:

```jsx
import { Calendar } from 'react-native-calendars';

<Calendar
  onDayPress={(day) => setSelected(day.dateString)}
  markedDates={selected ? { [selected]: { selected: true } } : {}}
  firstDay={1} // Lunes como primer día
/>
```

Puedes **personalizar colores, textos, y hasta los puntos que aparecen bajo cada fecha**. En este proyecto, se usan puntos de colores según el tipo de evento (ver leyenda en la app).

### ¿Por qué no otras librerías?

- `react-calendar`: para web, NO recomendado en móvil nativo.
- `@react-native-community/datetimepicker`: solo para seleccionar fechas puntuales, no muestra calendario mensual.
- `react-native-big-calendar`: si necesitas vista semanal tipo agenda, pero es más compleja.

#### Instalación

Con Expo:
```bash
npm install react-native-calendars
```

---

## 📦 Dependencias importantes

- **React Native 0.81.x** (compatible con Expo SDK 54)
- **react-native-calendars**: calendario mensual, marcado de fechas
- **@react-native-async-storage/async-storage**: guarda los eventos localmente
- **@react-navigation/native & stack**: navegación entre pantallas
- Otras para UI y gestos: vector-icons, safe-area, gesture-handler, etc.

---

## 🛠 Instalación y ejecución

1. **Clona este repo**:
   ```bash
   git clone https://github.com/indisasson/DAI-TPInvestigacion-Sasson-Izraelewicz-Brodsky.git
   ```

2. **Instala la librería clave**:
   ```bash
   npm install
   ```

3. **Corre la app**:
   ```bash
   npx expo start
   ```

   Abre en Android, iOS o web desde la consola de Expo.

---

## 📱 ¿Qué permisos necesita?

- **Ninguno especial**: los eventos se quedan guardados internamente en la app.
- Si algún día quieres leer o escribir eventos en el calendario del sistema (Android/iOS), ahí sí se requieren permisos y configuración nativa (no incluido).

---

## 📝 ¿Cómo funciona el flujo?

- El usuario ve el calendario, toca un día y puede agregar un evento.
- Los días con eventos se marcan con puntos de colores según tipo.
- Se puede editar o eliminar eventos tocando sobre ellos.
- Todo se guarda localmente y se muestra con una interfaz clara y moderna.

---

## 🎨 Personalización

- **Temas y colores**: puedes cambiar los colores del calendario y la leyenda desde un solo archivo de estilos.
- **Tipos de evento**: cada tipo tiene su color y se muestra en la leyenda (General, Importante, Trabajo, Personal).

---

## 📚 Recursos y presentación

- [Presentación Canva](https://www.canva.com/design/DAGza_S7Ppk/XLzqccueflc0ckKNQX6akg/edit?ui=eyJBIjp7fX0)
- [Documentación oficial de react-native-calendars](https://github.com/wix/react-native-calendars)

---
