# GUÍA RÁPIDA DE INICIO - VOCATIO (Windows PowerShell)

Write-Host "🎯 VOCATIO - Orientación Vocacional con IA Simbólica" -ForegroundColor Cyan
Write-Host "===================================================" -ForegroundColor Cyan
Write-Host ""

# Verificar que estamos en el directorio correcto
if (-not (Test-Path "package.json")) {
    Write-Host "❌ Error: Ejecuta este script desde la carpeta raíz del proyecto" -ForegroundColor Red
    exit 1
}

Write-Host "✅ Proyecto encontrado" -ForegroundColor Green
Write-Host ""

# Mostrar menú
Write-Host "Selecciona una opción:" -ForegroundColor Yellow
Write-Host ""
Write-Host "1. Iniciar con Expo Go (Recomendado para principiantes)" -ForegroundColor Cyan
Write-Host "2. Ejecutar en Emulador Android" -ForegroundColor Cyan
Write-Host "3. Ejecutar en Navegador Web" -ForegroundColor Cyan
Write-Host "4. Instalar dependencias" -ForegroundColor Cyan
Write-Host "5. Limpiar caché" -ForegroundColor Cyan
Write-Host "6. Ver documentación" -ForegroundColor Cyan
Write-Host "7. Salir" -ForegroundColor Cyan
Write-Host ""

$opcion = Read-Host "Ingresa el número de tu opción"

switch ($opcion) {
    "1" {
        Write-Host "🚀 Iniciando Expo Go..." -ForegroundColor Green
        npm start
    }
    "2" {
        Write-Host "🤖 Iniciando en Android..." -ForegroundColor Green
        npm run android
    }
    "3" {
        Write-Host "🌐 Iniciando en Web..." -ForegroundColor Green
        npm run web
    }
    "4" {
        Write-Host "📦 Instalando dependencias..." -ForegroundColor Green
        npm install
        Write-Host "✅ Dependencias instaladas" -ForegroundColor Green
    }
    "5" {
        Write-Host "🧹 Limpiando caché..." -ForegroundColor Green
        npm start -- --clear
    }
    "6" {
        Write-Host "📖 Abriendo documentación..." -ForegroundColor Green
        if (Test-Path "README.md") {
            Start-Process "README.md"
        } else {
            Write-Host "No se encontró README.md" -ForegroundColor Red
        }
    }
    "7" {
        Write-Host "👋 ¡Hasta luego!" -ForegroundColor Yellow
        exit 0
    }
    default {
        Write-Host "❌ Opción inválida" -ForegroundColor Red
    }
}
