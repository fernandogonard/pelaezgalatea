#!/bin/bash
# Script para iniciar el proyecto de Pelaez Galatea

echo "🦷 Iniciando Sitio Web - Odontóloga Pelaez Galatea"
echo "=================================================="
echo ""

# Verificar si node_modules existe
if [ ! -d "node_modules" ]; then
  echo "📦 Instalando dependencias..."
  npm install
  echo ""
fi

echo "🚀 Iniciando servidor de desarrollo..."
echo "El sitio abrirá en: http://localhost:5173"
echo ""
echo "Presiona Ctrl+C para detener el servidor"
echo ""

npm run dev
