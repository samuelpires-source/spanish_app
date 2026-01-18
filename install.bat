@echo off
echo Installation de l'application d'apprentissage de l'espagnol...
echo.

echo 1. Installation des dependances du serveur...
call npm install
if %errorlevel% neq 0 (
    echo Erreur lors de l'installation des dependances du serveur
    pause
    exit /b 1
)

echo.
echo 2. Installation des dependances du client...
cd client
call npm install
if %errorlevel% neq 0 (
    echo Erreur lors de l'installation des dependances du client
    pause
    exit /b 1
)

cd ..

echo.
echo 3. Initialisation de la base de donnees avec des donnees d'exemple...
node server/seed.js
if %errorlevel% neq 0 (
    echo Erreur lors de l'initialisation de la base de donnees
    pause
    exit /b 1
)

echo.
echo Installation terminee avec succes!
echo.
echo Pour demarrer l'application:
echo 1. npm run server (dans un terminal)
echo 2. npm run client (dans un autre terminal)
echo Ou simplement: npm run dev
echo.
pause