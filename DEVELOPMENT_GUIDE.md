# 📋 GUÍA DE DESARROLLO - VOCATIO

## 🎯 Estado del Proyecto

Este documento proporciona una descripción detallada del proyecto Vocatio, su arquitectura y cómo continuar desarrollándolo.

## ✅ Fases Completadas

### ✨ **Fase 1: Arquitectura del Árbol de Decisión** ✓

- ✅ Árbol de decisión completamente estructurado en JavaScript
- ✅ 8 carreras profesionales diferentes (nivel de profundidad: 3)
- ✅ Estructura de nodos con preguntas, descripciones y referencias
- ✅ Funciones auxiliares para calcular profundidad y listar carreras
- ✅ Sistema recursivo funcional

**Ubicación**: `src/data/vocationalTree.js`

```javascript
// Ejemplo de estructura
const nodo = {
  id: "unique-id",
  pregunta: "¿Preguntas?",
  descripcion: "Contexto",
  nivel: 0,
  si: { ... },    // Nodo hijo SÍ
  no: { ... }     // Nodo hijo NO
  // EN NODOS HOJA:
  carrera: "Nombre",
  descripcion: "Descripción completa",
  perfil: "Características ideales",
  competencias: [...],
  salarioPromedio: "$",
  demanda: "Alta/Media/Crítica",
  mercado: "Dónde trabajar",
  futuro: "Perspectiva"
};
```

---

### 🎨 **Fase 2: Desarrollo de la UI Móvil** ✓

Todos los componentes están listos con estilos modernos y animaciones:

#### **HomeScreen** (`src/screens/HomeScreen.js`)
- ✅ Gradiente atractivo en header
- ✅ Descripción del sistema
- ✅ Lista de características con iconos
- ✅ Botón "Comenzar Test" con gradiente
- ✅ Diseño limpio y responsive

#### **QuizScreen** (`src/screens/QuizScreen.js`)
- ✅ Barra de progreso animada
- ✅ Indicador de nivel (puntos)
- ✅ Tarjeta de pregunta con botones Sí/No
- ✅ Navegación hacia atrás funcional
- ✅ Historial de respuestas

#### **ResultsScreen** (`src/screens/ResultsScreen.js`)
- ✅ Tarjeta de carrera recomendada
- ✅ Badges con información (demanda, salario)
- ✅ Secciones expandibles:
  - Perfil ideal
  - Competencias clave
  - Mercado laboral
  - Perspectiva futura
- ✅ Historial visual de decisiones
- ✅ Botones para compartir y repetir test

#### **Componentes Reutilizables**
- ✅ **ProgressBar** (`src/components/ProgressBar.js`) - Barra de progreso con animación
- ✅ **QuestionCard** (`src/components/QuestionCard.js`) - Tarjeta de pregunta
- ✅ **SpeakButton** (`src/components/SpeakButton.js`) - Botón de audio

---

### 🔄 **Fase 3: Lógica de Inferencia e Interacción** ✓

- ✅ Navegación recursiva a través del árbol
- ✅ Manejo de respuestas Sí/No
- ✅ Cambio automático de nodo
- ✅ Detección de nodos hoja (carreras finales)
- ✅ Redirección a pantalla de resultados
- ✅ Botón "Atrás" funcional con desmontaje del historial

```javascript
// Ejemplo de lógica recursiva
const handleAnswer = (answer) => {
  const nextNode = answer === 'si' ? currentNode.si : currentNode.no;
  
  if (nextNode.carrera) {
    // Llegamos a una carrera - mostrar resultados
    navigation.navigate('Results', { carrera: nextNode, history });
  } else {
    // Continuar al siguiente nodo
    setCurrentNode(nextNode);
  }
};
```

---

### 🏆 **Fase 4: Pantalla de Resultados y Características Opcionales** ✓

- ✅ Carrera sugerida con descripción
- ✅ Perfil vocacional del usuario
- ✅ Competencias clave necesarias
- ✅ Información de mercado laboral
- ✅ Perspectiva futura de la carrera
- ✅ Historial expandible de decisiones
- ✅ Botón para compartir resultados (exportar a archivo)
- ✅ Botón para realizar otro test
- ✅ **🔊 Módulo de Texto a Voz** - Botón para escuchar preguntas
- ✅ Servicio de Text-to-Speech con API de Expo

---

## 🧪 Probando el Proyecto

### Iniciar Expo Go

```bash
npm start
```

Luego selecciona una de las opciones:
- **A** para Android
- **I** para iOS
- **W** para Web

### En Expo Go (Móvil)

1. Abre la aplicación Expo Go en tu dispositivo
2. Escanea el código QR que aparece en la terminal
3. La app debería abrirse automáticamente

### En Emulador

```bash
npm run android    # Android Emulator
npm run ios        # iOS Simulator (solo macOS)
npm run web        # Navegador web
```

---

## 📁 Estructura Completa del Proyecto

```
Vocatio/
├── src/
│   ├── data/
│   │   └── vocationalTree.js          # Árbol de decisión (8 carreras)
│   │
│   ├── screens/
│   │   ├── HomeScreen.js               # Inicio atractivo
│   │   ├── QuizScreen.js               # Preguntas interactivas
│   │   └── ResultsScreen.js            # Resultados detallados
│   │
│   ├── components/
│   │   ├── ProgressBar.js              # Barra de progreso
│   │   ├── QuestionCard.js             # Tarjeta de pregunta
│   │   └── SpeakButton.js              # Botón de audio
│   │
│   ├── utils/
│   │   └── TextToSpeechService.js      # Servicio de voz
│   │
│   └── navigation/
│       └── RootNavigator.js            # Configuración de navegación
│
├── App.js                              # Punto de entrada
├── app.json                            # Configuración Expo
├── package.json                        # Dependencias
├── README.md                           # Documentación general
└── DEVELOPMENT_GUIDE.md                # Este archivo
```

---

## 🚀 Próximos Pasos Recomendados

### Corto Plazo (Mejoras Rápidas)

1. **Agregar más carreras**
   - Extender el árbol con más niveles
   - Agregar más especializaciones
   - Crear variantes de carreras existentes

2. **Mejorar Animaciones**
   - Transiciones de pantalla más sofisticadas
   - Animaciones de entrada para componentes
   - Efecto parallax en resultados

3. **Almacenamiento Local**
   - Guardar histórico de tests en AsyncStorage
   - Mostrar estadísticas de tests anteriores
   - Opción para comparar resultados

### Mediano Plazo (Funcionalidades Nuevas)

1. **Perfil de Usuario**
   - Crear perfil con nombre y edad
   - Guardar preferencias
   - Histórico de carreras exploradas

2. **Compartir en Redes**
   - Compartir resultados en WhatsApp
   - Enviar por email
   - Compartir badge en redes sociales

3. **Múltiples Idiomas**
   - Implementar i18n
   - Soporte para ES, EN, PT

4. **Modo Oscuro**
   - Esquema de colores alternativo
   - Tema adaptable al sistema

### Largo Plazo (Publicación)

1. **PWA (Progressive Web App)**
   - Versión web responsiva
   - Funciona offline
   - Installable como app

2. **App Stores**
   - Publicar en Google Play
   - Publicar en App Store
   - Configuración de permisos necesarios

3. **Backend (Opcional)**
   - API para sincronizar datos
   - Analytics de usuarios
   - Administración de contenido

---

## 🛠️ Configuración de Dependencias

### Instaladas Actualmente

```json
{
  "dependencies": {
    "expo": "latest",
    "react": "18.x",
    "react-native": "latest",
    "@react-navigation/native": "latest",
    "@react-navigation/native-stack": "latest",
    "react-native-screens": "latest",
    "react-native-safe-area-context": "latest",
    "expo-linear-gradient": "latest",
    "expo-sharing": "latest",
    "expo-file-system": "latest",
    "expo-speech": "latest"
  }
}
```

### Para Agregar en el Futuro

```bash
# Almacenamiento local
npm install @react-native-async-storage/async-storage

# Internacionalización
npm install i18n-js

# Notificaciones push
npm install expo-notifications

# Analíticas
npm install firebase expo-firebase-core
```

---

## 📊 Estadísticas del Árbol

- **Niveles de profundidad**: 3
- **Total de nodos internos**: 7
- **Total de carreras**: 8
- **Preguntas totales**: 7
- **Caminos posibles**: 8 (una carrera por cada camino)

### Carreras Actuales

1. 🎨 **Diseño UX/UI**
2. 💻 **Ingeniería de Software**
3. 📊 **Ciencia de Datos e IA**
4. 🔐 **Ciberseguridad e Infraestructura**
5. 🧠 **Psicología Clínica**
6. 🏥 **Medicina y Cirugía**
7. 🖌️ **Diseño Gráfico**
8. 📈 **Administración de Empresas**

---

## 🎨 Paleta de Colores

```javascript
// Gradientes principales
Primary: #667eea → #764ba2 (Púrpura)
Success: #10b981 → #059669 (Verde)
Danger: #ef4444 → #dc2626 (Rojo)
Warning: #f59e0b → #d97706 (Naranja)

// Colores neutros
Background: #f5f7fa
Card: #ffffff
Text Primary: #2d3748
Text Secondary: #4b5563
Text Tertiary: #718096
Border: #e2e8f0
```

---

## 🐛 Solución de Problemas Comunes

### "No se ve la app"
- Verifica que Expo esté ejecutándose
- Asegúrate de haber aceptado los permisos
- Recarga la app con `R` en la terminal

### "Los botones no responden"
- Verifica que `isLoading` sea `false`
- Revisa la consola para errores de JavaScript
- Comprueba la estructura del árbol

### "El audio no funciona"
- Verifica que los permisos de audio estén activados
- Comprueba el idioma del dispositivo
- Intenta con un texto más corto

### "Texto cortado en pantalla"
- Usa `numberOfLines={n}` para limitar líneas
- Revisa los estilos de `padding` y `fontSize`
- Utiliza `flex` en lugar de dimensiones fijas

---

## 📚 Recursos Útiles

- [React Native Docs](https://reactnative.dev)
- [Expo Documentation](https://docs.expo.dev)
- [React Navigation](https://reactnavigation.org)
- [Expo Speech API](https://docs.expo.dev/versions/latest/sdk/speech)
- [React Hooks Guide](https://react.dev/reference/react)

---

## 🤝 Contribuir

Si deseas mejorar el proyecto:

1. Crea una rama feature: `git checkout -b feature/nueva-funcionalidad`
2. Realiza los cambios y commits
3. Haz push a tu rama: `git push origin feature/nueva-funcionalidad`
4. Abre un Pull Request

---

## 📝 Notas Importantes

- El proyecto utiliza **Expo SDK 56** (más reciente y estable)
- Compatible con **React 18.x** y **React Native** latest
- Optimizado para dispositivos móviles (Android, iOS)
- Responsive design para diferentes tamaños de pantalla
- Tema claro implementado (modo oscuro para futuro)

---

**Último actualizado**: 28 de mayo de 2026
**Versión**: 1.0.0
**Estado**: Beta - Listo para testing
