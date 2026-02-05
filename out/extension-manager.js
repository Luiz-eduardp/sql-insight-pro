import * as vscode from 'vscode';
import * as path from 'path';
import * as fs from 'fs';
export class ExtensionManager {
    constructor(context) {
        this.context = context;
    }
    async initialize() {
        const apiKey = this.getApiKey();
        if (!apiKey) {
            const response = await vscode.window.showInformationMessage('SQL Insight Pro requer uma API Key do Google Gemini', 'Configurar Agora', 'Depois');
            if (response === 'Configurar Agora') {
                await this.configureApiKey();
            }
        }
    }
    async configureApiKey() {
        const apiKey = await vscode.window.showInputBox({
            title: 'Google Gemini API Key',
            placeHolder: 'Cole sua API Key aqui',
            password: true,
            ignoreFocusOut: true,
            prompt: 'Obtenha sua API Key em https://makersuite.google.com/app/apikey'
        });
        if (apiKey) {
            const config = vscode.workspace.getConfiguration('sqlInsightPro');
            await config.update('apiKey', apiKey, vscode.ConfigurationTarget.Global);
            vscode.window.showInformationMessage('API Key configurada com sucesso!');
        }
    }
    getApiKey() {
        const config = vscode.workspace.getConfiguration('sqlInsightPro');
        return config.get('apiKey') || '';
    }
    openWebview() {
        if (this.webviewPanel) {
            this.webviewPanel.reveal(vscode.ViewColumn.Beside);
            return;
        }
        const distEntry = path.join(this.context.extensionPath, 'dist', 'index.js');
        const hasWebviewBuild = fs.existsSync(distEntry);
        if (!hasWebviewBuild) {
            const choice = vscode.window.showInformationMessage('Webview não encontrado — rode `npm run build:webview` no projeto para gerar os arquivos estáticos.', 'Construir agora', 'Ignorar');
            choice.then((sel) => {
                if (sel === 'Construir agora') {
                    const term = vscode.window.createTerminal({ name: 'SQL Insight Pro: build webview' });
                    term.show();
                    term.sendText('npm run build:webview');
                }
            });
        }
        this.webviewPanel = vscode.window.createWebviewPanel('sqlInsightPro', 'SQL Insight Pro', vscode.ViewColumn.Beside, {
            enableScripts: true,
            retainContextWhenHidden: true,
            localResourceRoots: [vscode.Uri.file(path.join(this.context.extensionPath, 'dist'))]
        });
        this.webviewPanel.webview.html = this.getWebviewContent();
        this.webviewPanel.onDidDispose(() => {
            this.webviewPanel = undefined;
        });
        this.webviewPanel.webview.onDidReceiveMessage(async (message) => {
            switch (message.command) {
                case 'getApiKey':
                    this.webviewPanel?.webview.postMessage({
                        command: 'apiKey',
                        apiKey: this.getApiKey()
                    });
                    break;
                case 'updateApiKey':
                    await this.configureApiKey();
                    this.webviewPanel?.webview.postMessage({
                        command: 'apiKeyUpdated'
                    });
                    break;
            }
        });
    }
    analyzeSelectedSql() {
        const editor = vscode.window.activeTextEditor;
        if (!editor) {
            vscode.window.showErrorMessage('Nenhum arquivo aberto');
            return;
        }
        const selection = editor.selection;
        const selectedText = editor.document.getText(selection) || editor.document.getText();
        this.openWebview();
        if (this.webviewPanel) {
            setTimeout(() => {
                this.webviewPanel?.webview.postMessage({
                    command: 'setSql',
                    sql: selectedText
                });
            }, 500);
        }
    }
    getWebviewContent() {
        const distDir = path.join(this.context.extensionPath, 'dist');
        const indexHtmlPath = path.join(distDir, 'index.html');
        if (fs.existsSync(indexHtmlPath) && this.webviewPanel) {
            let html = fs.readFileSync(indexHtmlPath, { encoding: 'utf8' });
            const webview = this.webviewPanel.webview;
            html = html.replace(/src="\/assets\/([^"]+)"/g, (_m, p1) => {
                const assetPath = webview.asWebviewUri(vscode.Uri.file(path.join(distDir, 'assets', p1)));
                return `src="${assetPath}"`;
            });
            html = html.replace(/href="\/index.css"/g, () => {
                const cssPath = webview.asWebviewUri(vscode.Uri.file(path.join(distDir, 'index.css')));
                return `href="${cssPath}"`;
            });
            if (!html.includes('acquireVsCodeApi')) {
                html = html.replace('</body>', `
        <script>const vscode = acquireVsCodeApi(); window.vsCodeApi = vscode;</script>
      </body>`);
            }
            return html;
        }
        const scriptUri = this.webviewPanel?.webview.asWebviewUri(vscode.Uri.file(path.join(this.context.extensionPath, 'dist', 'index.js')));
        const styleUri = this.webviewPanel?.webview.asWebviewUri(vscode.Uri.file(path.join(this.context.extensionPath, 'dist', 'style.css')));
        return `<!DOCTYPE html>
      <html lang="pt-BR">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>SQL Insight Pro</title>
        <script type="module" src="${scriptUri}"></script>
        <link rel="stylesheet" href="${styleUri}">
      </head>
      <body>
        <div id="root"></div>
        <script>
          const vscode = acquireVsCodeApi();
          window.vsCodeApi = vscode;
        </script>
      </body>
      </html>`;
    }
    dispose() {
        this.webviewPanel?.dispose();
    }
}
//# sourceMappingURL=extension-manager.js.map