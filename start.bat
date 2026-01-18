@echo off
echo Demarrage de l'application d'apprentissage de l'espagnol...
echo.

echo Le serveur backend va demarrer sur http://localhost:5000
echo Le client frontend va demarrer sur http://localhost:3000
echo.

start "Serveur Backend" cmd /k "npm run server"
timeout /t 3 /nobreak > nul
start "Client Frontend" cmd /k "cd client && npm start"

echo.
echo L'application est en cours de demarrage...
echo Attendez que les deux terminaux soient prets, puis ouvrez http://localhost:3000
echo.
pause