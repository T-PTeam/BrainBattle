@echo off
echo Opening BrainBattle for phone access...
netsh advfirewall firewall delete rule name="BrainBattle Vite 5173" >nul 2>&1
netsh advfirewall firewall add rule name="BrainBattle Vite 5173" dir=in action=allow protocol=TCP localport=5173
if %errorlevel%==0 (
  echo OK! Now open on phone: http://192.168.0.128:5173/
) else (
  echo Failed. Right-click this file and choose "Run as administrator".
)
pause
