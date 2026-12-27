@echo off
setlocal
cd /d "%~dp0"

echo Starting Tidy backend...
start "Tidy API" cmd /k "cd /d %~dp0server && npm run dev"
timeout /t 3 /nobreak >nul

echo Starting Tidy frontend...
start "Tidy Web" cmd /k "cd /d %~dp0client && npm run dev"
timeout /t 4 /nobreak >nul

echo Starting ngrok tunnel (frontend port 5173)...
if exist "%~dp0.tools\ngrok\ngrok.exe" (
  start "Tidy ngrok" cmd /k "%~dp0.tools\ngrok\ngrok.exe http 5173"
) else (
  echo ngrok.exe not found at .tools\ngrok\ngrok.exe
  echo Install ngrok and run: ngrok http 5173
)

echo.
echo Local website:  http://localhost:5173
echo Local API:       http://localhost:5000
echo Ngrok dashboard: http://127.0.0.1:4040
echo.
echo Open the ngrok dashboard to copy the public HTTPS URL.
echo To stop: close the opened Tidy API / Tidy Web / Tidy ngrok windows.
endlocal