# 🎯 VOCATIO - Orientación Vocacional con IA Simbólica

Una aplicación móvil moderna que utiliza **Inteligencia Artificial Simbólica** basada en **Árboles Binarios de Decisión** para ayudar a estudiantes a descubrir su carrera profesional ideal.

## 📱 Características

✨ **IA Simbólica Avanzada**: Algoritmo inteligente que navega un árbol de decisión binario basado en respuestas del usuario.

🎨 **Interfaz Moderna y Atractiva**: Diseño limpio con gradientes, animaciones fluidas y componentes táctiles.

🧠 **5 Carreras Profesionales**: 
- Ingeniería de Software
- Diseño de Experiencia de Usuario (UX/UI)
- Ciencia de Datos e Inteligencia Artificial
- Ciberseguridad e Infraestructura IT
- Psicología Clínica
- Medicina
- Diseño Gráfico
- Administración de Empresas

📊 **Resultados Detallados**: Perfiles profesionales enriquecidos con:
- Descripción completa de la carrera
- Perfil ideal del profesional
- Competencias clave necesarias
- Salario promedio
- Demanda laboral
- Oportunidades de mercado
- Perspectiva futura

📋 **Historial de Decisiones**: Visualiza el camino que tomaste para llegar a tu resultado.

📤 **Compartir Resultados**: Exporta tus resultados en formato texto.

🔊 **Texto a Voz** (Opcional): Lee las preguntas en voz alta.

## 🛠️ Requisitos Previos

- Node.js 14+
- npm o yarn
- Expo CLI: `npm install -g expo-cli`
- Un dispositivo o emulador Android/iOS

## 🚀 Instalación

1. **Clonar o descargar el proyecto**:
```bash
cd Vocatio
```

2. **Instalar dependencias**:
```bash
npm install
```

3. **Iniciar Expo**:
```bash
npm start
```

## 📱 Ejecutar la App

### En Android:
```bash
npm run android
```

### En iOS (requiere macOS):
```bash
npm run ios
```

### En Web:
```bash
npm run web
```

### Con Expo Go:
Abre la aplicación Expo Go en tu smartphone y escanea el código QR que aparece en la terminal.

## 📁 Estructura del Proyecto

```
Vocatio/
├── src/
│   ├── data/
│   │   └── vocationalTree.js      # Árbol de decisión vocacional
│   ├── screens/
│   │   ├── HomeScreen.js           # Pantalla de inicio
│   │   ├── QuizScreen.js           # Pantalla del test
│   │   └── ResultsScreen.js        # Pantalla de resultados
│   ├── components/
│   │   ├── ProgressBar.js          # Barra de progreso
│   │   └── QuestionCard.js         # Tarjeta de pregunta
│   ├── navigation/
│   │   └── RootNavigator.js        # Configuración de navegación
│   └── utils/
│       └── (funciones auxiliares)
├── App.js                          # Punto de entrada principal
├── app.json                        # Configuración de Expo
└── package.json                    # Dependencias del proyecto
```

## 🔄 Flujo de la Aplicación

1. **HomeScreen**: Bienvenida e información sobre Vocatio
2. **QuizScreen**: Preguntas dicotómicas (Sí/No) navegando el árbol
3. **ResultsScreen**: Muestra la carrera recomendada con análisis detallado

## 🧠 Estructura del Árbol de Decisión

El árbol tiene **al menos 3 niveles de profundidad** y termina en **8 carreras diferentes**:

```
         ¿Tecnología?
        /           \
       SÍ             NO
      /  \           /  \
    UI   Backend   Personas  Creatividad
    / \   /  \      /  \      /  \
 UX/UI  FullStack  Psic.Med  DG   Admin
```

Cada nodo contiene:
- `pregunta`: La pregunta dicotómica
- `descripcion`: Contexto adicional
- `nivel`: Profundidad en el árbol
- `si` / `no`: Referencias a nodos hijos

Los nodos hoja contienen la carrera con toda su información.

## 🎨 Componentes Principales

### HomeScreen
- Gradiente atractivo
- Descripción del sistema
- Lista de características
- Botón "Comenzar Test"

### QuizScreen
- Barra de progreso animada
- Indicador de nivel
- Tarjeta de pregunta
- Botones Sí/No con gradientes
- Navegación hacia atrás

### ResultsScreen
- Tarjeta de carrera recomendada
- Badges de información (demanda, salario)
- Secciones expandibles (perfil, competencias, mercado)
- Historial visual de decisiones
- Botones para compartir y repetir test

## 🔧 Funcionalidades Técnicas

### Recursión
```javascript
// Navegación recursiva a través del árbol
const handleAnswer = (answer) => {
  const nextNode = answer === 'si' ? currentNode.si : currentNode.no;
  
  if (nextNode.carrera) {
    // Llegamos a una carrera
    navigation.navigate('Results', { carrera: nextNode });
  } else {
    // Continuar al siguiente nodo
    setCurrentNode(nextNode);
  }
};
```

### Cálculo de Profundidad
```javascript
export const getTreeDepth = (node) => {
  if (!node.si && !node.no) return 1;
  const siDepth = node.si ? getTreeDepth(node.si) : 0;
  const noDepth = node.no ? getTreeDepth(node.no) : 0;
  return 1 + Math.max(siDepth, noDepth);
};
```

## 🎯 Próximas Mejoras

- [ ] Implementar Text-to-Speech para leer preguntas
- [ ] Agregar animaciones de transición más sofisticadas
- [ ] Guardar historial de tests en AsyncStorage
- [ ] Agregar más carreras al árbol
- [ ] Crear versión PWA
- [ ] Publicar en Google Play y App Store

## 📞 Soporte

Para reportar bugs o sugerir mejoras, abre un issue en el repositorio.

## 📄 Licencia

Este proyecto está disponible bajo la licencia MIT.

---

**Desarrollado con ❤️ para ayudar estudiantes a encontrar su vocación** 🎓
