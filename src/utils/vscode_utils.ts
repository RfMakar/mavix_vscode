import * as path from 'path';
import * as vscode from 'vscode';

/**
 * Определяет папку, в которой нужно создать Mavix.
 *
 * При запуске через контекстное меню используется выбранная папка.
 * При запуске через Command Palette используется папка активного файла
 * или корень текущего workspace.
 */
export async function resolveTargetDirectory(
  selectedUri?: vscode.Uri,
): Promise<vscode.Uri | undefined> {
  if (selectedUri) {
    const stat = await vscode.workspace.fs.stat(
      selectedUri,
    );

    if (stat.type === vscode.FileType.Directory) {
      return selectedUri;
    }

    return vscode.Uri.file(
      path.dirname(selectedUri.fsPath),
    );
  }

  const activeDocument =
    vscode.window.activeTextEditor?.document;

  if (
    activeDocument &&
    activeDocument.uri.scheme === 'file'
  ) {
    return vscode.Uri.file(
      path.dirname(activeDocument.uri.fsPath),
    );
  }

  const workspaceFolder =
    vscode.workspace.workspaceFolders?.[0];

  if (workspaceFolder) {
    return workspaceFolder.uri;
  }

  void vscode.window.showErrorMessage(
    'Open a workspace or select a folder first.',
  );

  return undefined;
}

/**
 * Проверяет, существует ли файл или директория.
 */
export async function uriExists(
  uri: vscode.Uri,
): Promise<boolean> {
  try {
    await vscode.workspace.fs.stat(uri);
    return true;
  } catch {
    return false;
  }
}

/**
 * Записывает текст в UTF-8 файл.
 */
export async function writeTextFile(
  uri: vscode.Uri,
  content: string,
): Promise<void> {
  const encoded = new TextEncoder().encode(
    content,
  );

  await vscode.workspace.fs.writeFile(
    uri,
    encoded,
  );
}

/**
 * Проверяет обязательное поле ввода.
 */
export function validateRequiredValue(
  value: string,
): string | undefined {
  if (!value.trim()) {
    return 'This value is required.';
  }

  return undefined;
}