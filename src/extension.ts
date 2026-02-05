import * as vscode from 'vscode';
import { ExtensionManager } from './extension-manager';

let extensionManager: ExtensionManager;

export async function activate(context: vscode.ExtensionContext) {
  console.log('SQL Insight Pro está ativo!');

  extensionManager = new ExtensionManager(context);
  await extensionManager.initialize();

  const openAnalyzerCommand = vscode.commands.registerCommand(
    'sql-insight-pro.openAnalyzer',
    () => {
      extensionManager.openWebview();
    }
  );

  const setApiKeyCommand = vscode.commands.registerCommand(
    'sql-insight-pro.setApiKey',
    () => {
      extensionManager.configureApiKey();
    }
  );

  const analyzeSqlCommand = vscode.commands.registerCommand(
    'sql-insight-pro.analyzeSql',
    () => {
      extensionManager.analyzeSelectedSql();
    }
  );

  context.subscriptions.push(openAnalyzerCommand, setApiKeyCommand, analyzeSqlCommand);
}

export function deactivate() {
  extensionManager?.dispose();
}
