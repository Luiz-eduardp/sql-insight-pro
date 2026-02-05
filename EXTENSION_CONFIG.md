# SQL Insight Pro - Configuração da Extensão

## 🔑 Configuração da API Key

### Obter a API Key

1. Acesse: https://makersuite.google.com/app/apikey
2. Faça login com sua conta Google
3. Clique em **"Create API key in new project"** (ou use um projeto existente)
4. Copie a chave gerada

### Configurar na Extensão

#### Método 1: Via Interface VS Code

1. Abra a Paleta de Comandos: `Ctrl+Shift+P` (Windows/Linux) ou `Cmd+Shift+P` (Mac)
2. Digite: `SQL Insight Pro: Configurar API Key do Gemini`
3. Cole sua API Key no campo de entrada

#### Método 2: Arquivo de Configuração

Adicione à sua `settings.json` do VS Code:

```json
{
  "sqlInsightPro.apiKey": "sua-chave-aqui"
}
```

#### Método 3: Variável de Ambiente

Define a variável antes de iniciar VS Code:

```bash
# Linux/Mac
export GEMINI_API_KEY="sua-chave-aqui"
code .

# Windows (PowerShell)
$env:GEMINI_API_KEY="sua-chave-aqui"
code .
```

## ⚙️ Configurações Disponíveis

### `sqlInsightPro.apiKey`
- **Tipo**: `string`
- **Padrão**: `""`
- **Descrição**: Chave de API do Google Gemini
- **Escopo**: Machine (local)

### `sqlInsightPro.analyzeOnSave`
- **Tipo**: `boolean`
- **Padrão**: `false`
- **Descrição**: Analisar SQL automaticamente ao salvar arquivo
- **Escopo**: Workspace

### `sqlInsightPro.defaultAnalysisMode`
- **Tipo**: `string`
- **Padrão**: `"best_practices"`
- **Valores**: `"best_practices"` | `"index_optimization"` | `"workload_simulation"`
- **Descrição**: Modo de análise padrão ao abrir a extensão
- **Escopo**: Workspace

## 📋 Exemplos de Configuração

### Exemplo Completo em `settings.json`

```json
{
  "sqlInsightPro.apiKey": "AIzaSy...",
  "sqlInsightPro.analyzeOnSave": true,
  "sqlInsightPro.defaultAnalysisMode": "index_optimization",
  "[sql]": {
    "editor.defaultFormatter": "sql-insight-pro.formatter"
  }
}
```

## 🔒 Segurança

- ✅ A API Key é armazenada **localmente** no VS Code
- ✅ Nunca é enviada para servidor terceiro (apenas para Google Gemini API)
- ✅ Use a configuração **Machine** para manter a chave privada ao trabalhar em equipe
- ✅ Não exponha sua chave em repositórios públicos

### Boas Práticas

1. **Use `.env` local** para desenvolvimento
2. **Nunca committe** `.env` ou `settings.json` com API Key
3. **Regenere a chave** se ela vazar publicamente
4. **Revise as permissões** da chave regularmente em: https://makersuite.google.com

## 🐛 Solução de Problemas

### "API Key não configurada"

- Execute: `SQL Insight Pro: Configurar API Key do Gemini`
- Verifique se a chave está em `Settings > sqlInsightPro.apiKey`

### "Erro ao conectar com Gemini API"

- Verifique se a chave é válida em: https://makersuite.google.com
- Confirme se a API está habilitada em seu projeto Google Cloud
- Verifique sua conexão com internet

### "Permissão negada"

- A chave pode estar expirada ou revogada
- Gere uma nova chave em: https://makersuite.google.com/app/apikey

## 📚 Recursos

- [Google Gemini API Docs](https://ai.google.dev/)
- [VS Code Settings Documentation](https://code.visualstudio.com/docs/getstarted/settings)
- [Criando Extensões VS Code](https://code.visualstudio.com/api)
