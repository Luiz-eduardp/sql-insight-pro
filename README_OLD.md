# SQL Insight Pro

Um analisador inteligente de consultas SQL que utiliza a API do Google Gemini para fornecer análises detalhadas, sugestões de otimização e melhorias de desempenho.

## Sobre o Projeto

SQL Insight Pro é uma aplicação web moderna que permite aos desenvolvedores e administradores de banco de dados analisarem suas consultas SQL em tempo real. A ferramenta fornece:

- **Análise Detalhada**: Identificação de problemas e ineficiências nas consultas
- **Sugestões de Otimização**: Recomendações baseadas em IA para melhorar o desempenho
- **Interface Intuitiva**: Editor SQL integrado com dashboard de resultados
- **Powered by Gemini AI**: Análises precisas e contextualmente relevantes

## Tecnologias Utilizadas

- **Frontend Framework**: React 18+ com TypeScript
- **Build Tool**: Vite
- **Styling**: Componentes customizados
- **IA/ML**: Google Gemini API
- **Linguagem**: TypeScript

## Estrutura do Projeto

```text
sql-insight-pro/
├── components/
│   ├── AnalysisDashboard.tsx    # Dashboard de análise dos resultados
│   ├── ImprovementList.tsx      # Lista de melhorias sugeridas
│   └── SqlEditor.tsx             # Editor de consultas SQL
├── services/
│   └── geminiService.ts          # Integração com API Gemini
├── App.tsx                       # Componente raiz
├── index.tsx                     # Ponto de entrada
├── index.html                    # Template HTML
├── vite.config.ts                # Configuração do Vite
├── tsconfig.json                 # Configuração TypeScript
├── types.ts                      # Definições de tipos
└── package.json                  # Dependências do projeto
```

## Instalação e Configuração

### Pré-requisitos

- Node.js 16+
- npm ou yarn

### Passos para Instalação

1. Clone o repositório:

```bash
git clone <seu-repositório>
cd sql-insight-pro
```

2. Instale as dependências:

```bash
npm install
```

3. Configure as variáveis de ambiente:

Crie um arquivo `.env` na raiz do projeto com:

```bash
VITE_GEMINI_API_KEY=sua_chave_de_api_aqui
```

4. Inicie o servidor de desenvolvimento:

```bash
npm run dev
```

A aplicação estará disponível em `http://localhost:5173`

## Como Usar

1. **Cole sua Query SQL**: Digite ou cole sua consulta SQL no editor
2. **Analise**: Clique no botão de análise para processar
3. **Revise os Resultados**:
   - Veja a análise detalhada no dashboard
   - Confira a lista de melhorias sugeridas
4. **Implemente**: Use as sugestões para otimizar suas queries

## Componentes Principais

### SqlEditor

Editor com suporte a SQL onde você insere suas consultas para análise.

### AnalysisDashboard

Exibe os resultados da análise de forma visual e organizada, incluindo:

- Problemas identificados
- Métricas de performance
- Recomendações gerais

### ImprovementList

Lista formatada com todas as melhorias sugeridas pela IA, priorizadas por impacto.

## Segurança

- As chaves de API são armazenadas de forma segura via variáveis de ambiente
- Nenhum dado sensível é armazenado no navegador
- Comunicação criptografada com a API Gemini

## Contribuindo

Sinta-se à vontade para abrir issues ou pull requests com:

- Melhorias na interface
- Novas funcionalidades
- Correções de bugs
- Otimizações de performance

## Licença

Este projeto está sob a licença MIT. Veja LICENSE para mais detalhes.

## Suporte

Para dúvidas ou problemas, abra uma issue no repositório ou entre em contato com a equipe de desenvolvimento.

---

