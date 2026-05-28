#!/bin/bash
# GUÍA RÁPIDA DE INICIO - VOCATIO

echo "🎯 VOCATIO - Orientación Vocacional con IA Simbólica"
echo "=================================================="
echo ""

# Verificar que estamos en el directorio correcto
if [ ! -f "package.json" ]; then
    echo "❌ Error: Ejecuta este script desde la carpeta raíz del proyecto"
    exit 1
fi

echo "✅ Proyecto encontrado"
echo ""

# Opción de menú
PS3='Selecciona una opción: '
options=(
    "Iniciar con Expo Go (Recomendado para principiantes)"
    "Ejecutar en Emulador Android"
    "Ejecutar en Simulador iOS (solo macOS)"
    "Ejecutar en Navegador Web"
    "Instalar dependencias"
    "Limpiar caché"
    "Salir"
)

select opt in "${options[@]}"
do
    case $opt in
        "Iniciar con Expo Go (Recomendado para principiantes)")
            echo "🚀 Iniciando Expo Go..."
            npm start
            break
            ;;
        "Ejecutar en Emulador Android")
            echo "🤖 Iniciando en Android..."
            npm run android
            break
            ;;
        "Ejecutar en Simulador iOS (solo macOS)")
            echo "🍎 Iniciando en iOS..."
            npm run ios
            break
            ;;
        "Ejecutar en Navegador Web")
            echo "🌐 Iniciando en Web..."
            npm run web
            break
            ;;
        "Instalar dependencias")
            echo "📦 Instalando dependencias..."
            npm install
            echo "✅ Dependencias instaladas"
            break
            ;;
        "Limpiar caché")
            echo "🧹 Limpiando caché..."
            npm start -- --clear
            break
            ;;
        "Salir")
            echo "👋 ¡Hasta luego!"
            break
            ;;
        *) echo "Opción inválida $REPLY";;
    esac
done
