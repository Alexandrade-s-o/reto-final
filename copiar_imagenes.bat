@echo off
cd /d "%~dp0"
echo ==============================================
echo 🤖 Moviendo imagenes de Chef Snack Inteligente
echo ==============================================
echo Directorio actual: %CD%
echo.

if not exist "img" mkdir img

echo Copiando Chef...
copy "C:\Users\aandrade\.gemini\antigravity\brain\b618cfc9-7715-4252-a33f-2dcf982c154d\chef_1776976480176.png" "img\chef.png" /Y

echo Copiando Tazon...
copy "C:\Users\aandrade\.gemini\antigravity\brain\b618cfc9-7715-4252-a33f-2dcf982c154d\tazon_1776976492716.png" "img\tazon.png" /Y

echo Copiando Piña...
copy "C:\Users\aandrade\.gemini\antigravity\brain\b618cfc9-7715-4252-a33f-2dcf982c154d\pina_1776976607904.png" "img\pina.png" /Y

echo Copiando Aguacate...
copy "C:\Users\aandrade\.gemini\antigravity\brain\b618cfc9-7715-4252-a33f-2dcf982c154d\aguacate_1776976638217.png" "img\aguacate.png" /Y

echo Copiando Naranja...
copy "C:\Users\aandrade\.gemini\antigravity\brain\b618cfc9-7715-4252-a33f-2dcf982c154d\naranja_1776976656812.png" "img\naranja.png" /Y

echo Copiando Receta Frutas...
copy "C:\Users\aandrade\.gemini\antigravity\brain\b618cfc9-7715-4252-a33f-2dcf982c154d\receta_frutas_1776976684970.png" "img\receta_frutas.png" /Y

echo.
echo ==============================================
echo ¡Proceso terminado!
echo Si dice "1 archivo(s) copiado(s)" en los pasos de arriba, todo salió perfecto.
echo Si sale "El sistema no puede encontrar el archivo especificado", avisame.
echo ==============================================
pause
