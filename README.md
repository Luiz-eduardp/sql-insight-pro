# SQL Insight Pro

**Análise Avançada de SQL com IA - Otimize suas queries com insights baseados em Google Gemini**

![Version](https://img.shields.io/badge/version-1.0.0-blue) ![License](https://img.shields.io/badge/license-MIT-green) ![TypeScript](https://img.shields.io/badge/TypeScript-5.8-blue)

Extensão poderosa para **VS Code** que fornece análises inteligentes de consultas SQL em tempo real. Desenvolvida com tecnologia de IA generativa para identificar ineficiências, sugerir otimizações e melhorar o desempenho das suas aplicações.

---

## Características Principais

### Análise Inteligente

- **Boas Práticas**: Verifica conformidade com padrões SQL
- **Otimização de Índices**: Identifica oportunidades para melhorar performance
- **Simulação de Carga**: Estima comportamento sob alta concorrência

### Interface Intuitiva

- Editor SQL integrado com syntax highlighting
- Dashboard visual com métricas de performance
- Sugestões detalhadas de refatoração
- Visualização de comparação antes/depois

### Powered by Google Gemini

- Análises contextuais e precisas
- Sugestões baseadas em padrões do setor
- Respostas em Português do Brasil
- Atualizado constantemente com novos modelos de IA

---

## Funcionalidades

| Recurso | Descrição |
|---------|-----------|
| **Análise de Boas Práticas** | Identifica anti-padrões e problemas de legibilidade |
| **Scoring de Qualidade** | Pontuação de 0-100 baseada em qualidade do código |
| **Otimização de Índices** | Recomendações específicas para indexação |
| **Simulação de Workload** | Estimativas de CPU, IO e Memória sob carga |
| **Relatórios Detalhados** | Insights acionáveis com snippets de código |
| **Histórico de Análises** | Mantém registro de análises anteriores |

---

## Instalação Rápida

### Método 1: VS Code Marketplace (Recomendado)

1. Abra **VS Code**
2. Vá para **Extensions** (`Ctrl+Shift+X`)
3. Pesquise por `SQL Insight Pro`
4. Clique em **Install**

### Método 2: Instalar .VSIX Manual

```bash
code --install-extension sql-insight-pro-1.0.0.vsix
```

---

## Configuração da API Key

### Obter sua API Key Gemini

1. Acesse: [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Faça login com sua conta Google
3. Clique em **"Create API key in new project"**
4. Copie a chave gerada

### Configurar no VS Code

**Método 1: Via Interface (Recomendado)**

```
Ctrl+Shift+P → "SQL Insight Pro: Configurar API Key do Gemini"
```

**Método 2: Settings JSON**

```json
{
  "sqlInsightPro.apiKey": "AIzaSy..."
}
```

**Método 3: Variável de Ambiente**

```bash
export GEMINI_API_KEY="sua-chave-aqui"
code .
```

> **Segurança**: Nunca exponha sua API Key em repositórios públicos!

---

## Como Usar

### Via Comando

1. Abra a **Paleta de Comandos** (`Ctrl+Shift+P`)
2. Digite `SQL Insight Pro: Abrir Analisador`
3. Cole ou digite sua consulta SQL
4. Selecione o modo de análise:
   - **Best Practices** (padrão)
   - **Index Optimization**
   - **Workload Simulation**
5. Clique em **Analisar**

### Via Seleção de Texto

1. Selecione seu SQL no editor
2. Use `Ctrl+Shift+P` → `SQL Insight Pro: Analisar SQL Selecionado`
3. Resultado abre em nova webview

### Via Painel Explorer

1. Use o painel **SQL Insight Pro** na barra lateral
2. Veja histórico de análises
3. Acesse configurações rápidas

---

## Configurações Disponíveis

```json
{
  // Chave de API do Google Gemini
  "sqlInsightPro.apiKey": "",
  
  // Analisar SQL automaticamente ao salvar
  "sqlInsightPro.analyzeOnSave": false,
  
  // Modo de análise padrão
  "sqlInsightPro.defaultAnalysisMode": "best_practices"
}
```

---

## Estrutura do Projeto

```
sql-insight-pro/
├── src/                          # Código-fonte da extensão
│   ├── extension.ts              # Ponto de entrada da extensão
│   └── extension-manager.ts      # Gerenciador de webview e API Key
│
├── components/                   # Componentes React da webview
│   ├── AnalysisDashboard.tsx    # Dashboard de resultados
│   ├── ImprovementList.tsx      # Lista de melhorias
│   └── SqlEditor.tsx             # Editor SQL
│
├── services/                     # Serviços de integração
│   └── geminiService.ts          # Client API Gemini
│
├── scripts/                      # Scripts de build
│   ├── build-and-package.sh     # Linux/Mac build script
│   └── build-and-package.bat    # Windows build script
│
├── out/                          # Saída compilada da extensão
├── dist/                         # Build da webview React
│
├── package.json                  # Configuração da extensão
├── tsconfig.json                 # TypeScript config (webview)
├── tsconfig.extension.json       # TypeScript config (extensão)
├── vite.config.ts                # Build config webview
└── EXTENSION_CONFIG.md           # Documentação detalhada
```

---

## Exemplo de Análise

### Input

```sql
SELECT u.id, u.name, COUNT(*) as order_count
FROM users u
LEFT JOIN orders o ON u.id = o.user_id
GROUP BY u.id, u.name
HAVING COUNT(*) > 5
ORDER BY order_count DESC
```

### Output

**Score**: 75/100

**Problemas Identificados**:

- `LEFT JOIN` desnecessário (poderia ser `INNER JOIN`)
- Falta índice em `orders.user_id`

**Melhorias Sugeridas**:

```sql
-- Versão otimizada
CREATE INDEX idx_orders_user_id ON orders(user_id);

SELECT u.id, u.name, COUNT(*) as order_count
FROM users u
INNER JOIN orders o ON u.id = o.user_id
GROUP BY u.id, u.name
HAVING COUNT(*) > 5
ORDER BY order_count DESC;
```

**Benefícios**: +30% velocidade estimada

---

## Tecnologias Utilizadas

| Categoria | Tecnologias |
|-----------|------------|
| **Frontend** | React 19, TypeScript 5.8, Vite 6 |
| **Backend** | Node.js, VS Code API |
| **IA/ML** | Google Gemini API 1.40 |
| **Styling** | Recharts, CSS3 |
| **Build** | TypeScript Compiler, Vite |

---

## Segurança

- **API Key segura**: Armazenada apenas localmente no VS Code
- **Sem armazenamento em nuvem**: Dados processados apenas na sessão
- **Comunicação criptografada**: HTTPS com Google API
- **Código aberto**: Auditável e transparente

### Práticas Recomendadas

- Use variáveis de ambiente para API Key
- Revogue chaves em caso de vazamento
- Não compartilhe `.env` ou `settings.json` com chaves
- Monitore uso da API em [Google Cloud Console](https://console.cloud.google.com)

---

## Solução de Problemas

### "API Key não configurada"

```
Solução: Execute "SQL Insight Pro: Configurar API Key do Gemini"
```

### "Erro ao conectar com Gemini"

```
Verifique:
1. Chave API válida em https://makersuite.google.com
2. Conexão com internet
3. Limite de quota API não excedido
```

### "Extensão não aparece"

```bash
# Limpar cache VS Code
rm -rf ~/.vscode/

# Reinstalar extensão
code --install-extension sql-insight-pro-1.0.0.vsix
```

## Licença

Este projeto está sob a licença **MIT**. Veja [LICENSE](./LICENSE) para mais detalhes.

```
MIT License

Copyright (c) 2026 Luiz Eduardo

Permission is hereby granted, free of charge, to any person obtaining a copy...
```

---

**Luiz Eduardo**
