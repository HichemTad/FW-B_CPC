@echo off
:: Sync Claude memory depuis le repo vers le profil local
:: A lancer AVANT de commencer a travailler sur cette machine

set SLUG=C--Users-Hichem-Desktop-Nuage-Site-WEB-FW-B-CPC
set SRC=%~dp0.claude-history\memory
set DST=%USERPROFILE%\.claude\projects\%SLUG%\memory

if not exist "%USERPROFILE%\.claude\projects\%SLUG%" (
  mkdir "%USERPROFILE%\.claude\projects\%SLUG%"
)

xcopy /E /I /Y "%SRC%" "%DST%"
echo [claude-pull] Memory synchronisee vers le profil local.
pause
