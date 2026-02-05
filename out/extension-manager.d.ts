import * as vscode from 'vscode';
export declare class ExtensionManager {
    private webviewPanel;
    private context;
    constructor(context: vscode.ExtensionContext);
    initialize(): Promise<void>;
    configureApiKey(): Promise<void>;
    getApiKey(): string;
    openWebview(): void;
    analyzeSelectedSql(): void;
    private getWebviewContent;
    dispose(): void;
}
//# sourceMappingURL=extension-manager.d.ts.map