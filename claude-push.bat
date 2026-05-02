@echo off
:: Sync Claude memory depuis le profil local vers le repo, puis commit
:: A lancer APRES avoir travaille avec Claude

set SLUG=C--Users-Hichem-Desktop-Nuage-Site-WEB-FW-B-CPC
set SRC=%USERPROFILE%\.claude\projects\%SLUG%\memory
set DST=%~dp0.claude-history\memory

xcopy /E /I /Y "%SRC%" "%DST%"
echo [claude-push] Memory copiee dans le repo.

cd /d "%~dp0"
git add .claude-history/
git commit -m "sync: claude memory"
git push origin dev
echo [claude-push] Commit et push effectues.
pause
