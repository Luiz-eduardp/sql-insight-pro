import * as vscode from 'vscode';
import * as path from 'path';

export class ExtensionManager {
  private webviewPanel: vscode.WebviewPanel | undefined;
  private context: vscode.ExtensionContext;

  constructor(context: vscode.ExtensionContext) {
    this.context = context;
  }

  async initialize() {
    const apiKey = this.getApiKey();
    if (!apiKey) {
      const response = await vscode.window.showInformationMessage(
        'SQL Insight Pro requer uma API Key do Google Gemini',
        'Configurar Agora',
        'Depois'
      );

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

  getApiKey(): string {
    const config = vscode.workspace.getConfiguration('sqlInsightPro');
    return config.get<string>('apiKey') || '';
  }

  openWebview() {
    if (this.webviewPanel) {
      this.webviewPanel.reveal(vscode.ViewColumn.Beside);
      return;
    }

    this.webviewPanel = vscode.window.createWebviewPanel(
      'sqlInsightPro',
      'SQL Insight Pro',
      vscode.ViewColumn.Beside,
      {
        enableScripts: true,
        retainContextWhenHidden: true,
        localResourceRoots: [vscode.Uri.file(path.join(this.context.extensionPath, 'dist'))]
      }
    );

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

  private getWebviewContent(): string {
    const scriptUri = this.webviewPanel?.webview.asWebviewUri(
      vscode.Uri.file(path.join(this.context.extensionPath, 'dist', 'index.js'))
    );
    const styleUri = this.webviewPanel?.webview.asWebviewUri(
      vscode.Uri.file(path.join(this.context.extensionPath, 'dist', 'style.css'))
    );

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
