@echo off

cd /d "D:\ЯП\лаб js"

start /b python -m http.server 8000

timeout /t 2 /nobreak > nul

start "" "C:\Program Files (x86)\Google\Chrome\Application\chrome.exe" http://localhost:8000/labjs.html