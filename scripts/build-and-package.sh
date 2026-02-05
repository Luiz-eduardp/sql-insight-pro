#!/bin/bash

set -e

echo "🔨 SQL Insight Pro - Script de Build e Empacotamento"
echo "=================================================="

# Cores para output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m'

# Verifica dependências
echo -e "${YELLOW}✓ Verificando dependências...${NC}"
if ! command -v npm &> /dev/null; then
    echo -e "${RED}✗ npm não encontrado${NC}"
    exit 1
fi

if ! command -v node &> /dev/null; then
    echo -e "${RED}✗ Node.js não encontrado${NC}"
    exit 1
fi

# Verifica se vsce está instalado globalmente
if ! npm list -g @vscode/vsce &> /dev/null; then
    echo -e "${YELLOW}Instalando @vscode/vsce globalmente...${NC}"
    npm install -g @vscode/vsce
fi

echo -e "${GREEN}✓ Dependências OK${NC}\n"

# Instalação de dependências
echo -e "${YELLOW}📦 Instalando dependências npm...${NC}"
npm install
echo -e "${GREEN}✓ Dependências instaladas${NC}\n"

# Build da extensão
echo -e "${YELLOW}🔨 Compilando extensão TypeScript...${NC}"
npm run build:extension
echo -e "${GREEN}✓ Extensão compilada${NC}\n"

# Build da webview
echo -e "${YELLOW}🔨 Compilando webview (React)...${NC}"
npm run build:webview
echo -e "${GREEN}✓ Webview compilada${NC}\n"

# Empacotamento VSIX
echo -e "${YELLOW}📦 Gerando pacote VSIX...${NC}"
TIMESTAMP=$(date +%Y%m%d_%H%M%S)
OUTPUT_FILE="sql-insight-pro-${TIMESTAMP}.vsix"

vsce package --out "${OUTPUT_FILE}"

if [ -f "$OUTPUT_FILE" ]; then
    echo -e "${GREEN}✓ Pacote gerado com sucesso!${NC}"
    echo -e "${GREEN}📦 Arquivo: ${OUTPUT_FILE}${NC}\n"
else
    echo -e "${RED}✗ Erro ao gerar pacote${NC}"
    exit 1
fi

# Resumo
echo -e "${GREEN}=================================================="
echo "✓ Build concluído com sucesso!"
echo "=================================================="
echo ""
echo "Para instalar a extensão:"
echo "  code --install-extension ${OUTPUT_FILE}"
echo ""
echo "Ou via terminal VS Code:"
echo "  Ctrl+Shift+X (ou Cmd+Shift+X no Mac)"
echo "  E arraste o arquivo ${OUTPUT_FILE}"
echo ""
