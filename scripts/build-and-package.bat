@echo off
REM Script de Build e Empacotamento para SQL Insight Pro (Windows)

setlocal enabledelayedexpansion

echo.
echo SQL Insight Pro - Script de Build e Empacotamento
echo ==================================================
echo.

REM Verifica dependências
echo Verificando dependências...
where npm >nul 2>nul
if %errorlevel% neq 0 (
    echo [ERRO] npm não encontrado
    exit /b 1
)

where node >nul 2>nul
if %errorlevel% neq 0 (
    echo [ERRO] Node.js não encontrado
    exit /b 1
)

echo [OK] Dependências encontradas
echo.

REM Instalação de dependências
echo Instalando dependências npm...
call npm install
if %errorlevel% neq 0 (
    echo [ERRO] Falha ao instalar dependências
    exit /b 1
)
echo [OK] Dependências instaladas
echo.

REM Build da extensão
echo Compilando extensão TypeScript...
call npm run build:extension
if %errorlevel% neq 0 (
    echo [ERRO] Falha na compilação da extensão
    exit /b 1
)
echo [OK] Extensão compilada
echo.

REM Build da webview
echo Compilando webview (React)...
call npm run build:webview
if %errorlevel% neq 0 (
    echo [ERRO] Falha na compilação da webview
    exit /b 1
)
echo [OK] Webview compilada
echo.

REM Empacotamento VSIX
echo Gerando pacote VSIX...
for /f "tokens=2-4 delims=/ " %%a in ('date /t') do (set mydate=%%c%%a%%b)
for /f "tokens=1-2 delims=/:" %%a in ('time /t') do (set mytime=%%a%%b)
set OUTPUT_FILE=sql-insight-pro-%mydate%_%mytime%.vsix

call npx @vscode/vsce package --out %OUTPUT_FILE%
if %errorlevel% neq 0 (
    echo [ERRO] Falha ao gerar pacote
    exit /b 1
)

echo.
echo ==================================================
echo [OK] Build concluído com sucesso!
echo ==================================================
echo.
echo Arquivo: %OUTPUT_FILE%
echo.
echo Para instalar a extensão:
echo   code --install-extension %OUTPUT_FILE%
echo.
echo Ou via terminal VS Code:
echo   Ctrl+Shift+X (ou Cmd+Shift+X no Mac)
echo   E arraste o arquivo %OUTPUT_FILE%
echo.
