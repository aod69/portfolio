@echo off
REM ================================================================
REM  PowerDocu Viewer v__VERSION__ - lanceur Windows
REM  Glissez un ZIP ou un dossier PowerDocu sur ce fichier,
REM  ou double-cliquez pour saisir un chemin.
REM ================================================================
setlocal EnableDelayedExpansion
chcp 65001 >nul

set "SCRIPT_DIR=%~dp0"
set "PY_SCRIPT=%SCRIPT_DIR%powerdocu_viewer.py"

set "PY="
where py >nul 2>nul && set "PY=py -3"
if not defined PY (
    where python >nul 2>nul && set "PY=python"
)
if not defined PY (
    echo.
    echo [ERREUR] Python n'est pas installe ou n'est pas dans le PATH.
    echo   1. Telechargez Python 3 sur https://www.python.org/downloads/
    echo   2. Pendant l'installation, cochez "Add Python to PATH"
    echo.
    echo Sans installation : utilisez la version en ligne
    echo   __HOME_URL__
    echo.
    pause
    exit /b 1
)

if not exist "%PY_SCRIPT%" (
    echo.
    echo [ERREUR] powerdocu_viewer.py est introuvable a cote de ce fichier.
    echo Attendu ici : %PY_SCRIPT%
    pause
    exit /b 1
)

if "%~1"=="" (
    echo.
    echo === PowerDocu Viewer ===
    echo Glissez un ZIP ou un dossier sur ce fichier, ou saisissez un chemin.
    echo.
    set /p "INPUT_PATH=Chemin du ZIP ou du dossier : "
    if "!INPUT_PATH!"=="" (
        echo Aucun chemin saisi.
        pause
        exit /b 1
    )
    set "INPUT_PATH=!INPUT_PATH:"=!"
    !PY! "%PY_SCRIPT%" "!INPUT_PATH!" --open
) else (
    !PY! "%PY_SCRIPT%" "%~1" --open
)

echo.
pause
endlocal
