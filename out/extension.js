import * as vscode from 'vscode';
import { ExtensionManager } from './extension-manager.js';
let extensionManager;
export async function activate(context) {
    try {
        console.log('SQL Insight Pro está ativo!');
        vscode.window.showInformationMessage('SQL Insight Pro ativando...');
        extensionManager = new ExtensionManager(context);
        await extensionManager.initialize();
        vscode.window.showInformationMessage('SQL Insight Pro ativado');
    }
    catch (err) {
        const message = err instanceof Error ? err.message : String(err);
        console.error('Erro ao ativar SQL Insight Pro:', err);
        vscode.window.showErrorMessage('Falha ao ativar SQL Insight Pro: ' + message);
        return;
    }
    const setKeyAndOpen = vscode.commands.registerCommand('sql-insight-pro.setKeyAndOpen', async () => {
        await extensionManager.configureApiKey();
        extensionManager.openWebview();
    });
    const openPanel = vscode.commands.registerCommand('sql-insight-pro.openPanel', () => {
        extensionManager.openWebview();
    });
    const analyzeSelected = vscode.commands.registerCommand('sql-insight-pro.analyzeSelectedSql', () => {
        extensionManager.analyzeSelectedSql();
    });
    context.subscriptions.push(setKeyAndOpen, openPanel, analyzeSelected);
}
export function deactivate() {
    extensionManager?.dispose();
}
