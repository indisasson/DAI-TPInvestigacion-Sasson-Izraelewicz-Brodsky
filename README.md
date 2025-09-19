Calendario en React Native con Expo

link a la presentacion de canva: https://www.canva.com/design/DAGza_S7Ppk/XLzqccueflc0ckKNQX6akg/edit?ui=eyJBIjp7fX0

Este proyecto usa un calendario pensado para apps móviles hecho con React Native y Expo. A continuación tienes una explicación sencilla de todo lo importante, para que cualquiera pueda entenderlo y replicarlo.

1) ¿Qué versión de React Native soporta esto?
- Funciona correctamente con React Native 0.81.x (la versión que trae Expo SDK 54).
- En general, `react-native-calendars` ha sido compatible desde versiones más antiguas (≈0.64 en adelante).
- Si trabajas con Expo (recomendado para empezar), basta con usar un SDK reciente (52 o superior) y no tendrás que hacer configuración nativa manual.

2) ¿Qué librería necesito y por qué esa?
- Usamos `react-native-calendars`.
  - Es una librería nativa para React Native (móvil), muy popular y mantenida.
  - Permite marcar días con puntos, seleccionar fechas, navegar por meses con gestos y personalizar colores.
- ¿Por qué no `react-calendar`?
  - `react-calendar` está diseñada para React web (navegador). En móviles nativos con React Native no se comporta igual ni aprovecha las APIs nativas, por eso aquí no la usamos.
- Otras opciones comunes y cuándo usarlas:
  - `@react-native-community/datetimepicker`: ideal para seleccionar una sola fecha/hora con el picker del sistema; no muestra un calendario mensual completo.
  - `react-native-big-calendar` o similares: útiles si necesitas vistas de semana/agenda estilo “Google Calendar”, pero son más complejas.

Instalación con Expo (súper simple):
```bash
npm install react-native-calendars
```

3) ¿Qué debo tener en cuenta en Android y iOS?
- Para mostrar un calendario dentro de tu app no necesitas tocar archivos nativos (como `AndroidManifest.xml` o `Info.plist`).
- Estilos y tipografías: iOS a veces muestra la tipografía un poco más gruesa; puedes ajustar el tema del calendario con la prop `theme` para un look consistente.
- Gestos: el calendario soporta deslizamiento entre meses en ambas plataformas.
- Si más adelante decides integrar el calendario nativo del teléfono (leer/escribir eventos del sistema) o notificaciones, ahí sí habrá que configurar permisos y ajustes adicionales. En este proyecto guardamos los eventos localmente con AsyncStorage, así que no hace falta nada extra.

4) ¿Qué permisos necesito?
- Para este caso (eventos guardados solo dentro de tu app): no se requieren permisos especiales.
- Solo si quieres acceder al calendario del sistema (leer o crear eventos en el calendario de Android/iOS) necesitarías los permisos de calendario correspondientes y configurar archivos nativos. Aquí no lo hacemos.

5) Ejemplo mínimo con Expo (lo más corto y claro)

Requisitos: Node y Expo.

Crear un proyecto (si no tienes uno):
```bash
npx create-expo-app mi-calendario
cd mi-calendario
```

Instalar la librería del calendario:
```bash
npm install react-native-calendars
```

Usar el calendario en `App.js` o `App.jsx`:
```jsx
import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Calendar } from 'react-native-calendars';

export default function App() {
  const [selected, setSelected] = useState(null);

  return (
    <View style={styles.container}>
      <Calendar
        onDayPress={(day) => setSelected(day.dateString)}
        markedDates={selected ? { [selected]: { selected: true } } : {}}
        firstDay={1}
      />
      <Text style={styles.text}>
        {selected ? `Fecha seleccionada: ${selected}` : 'Toca un día para seleccionarlo'}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingTop: 60, backgroundColor: '#000' },
  text: { marginTop: 16, textAlign: 'center', color: '#fff' },
});
```

Ejecutar con Expo:
```bash
npm start
```

En la consola de Expo podrás abrir la app en iOS, Android o en la web. Con ese ejemplo ya tendrás un calendario funcional donde puedes tocar un día y verlo marcado.

