import * as path from 'path';
import * as vscode from 'vscode';

import {
  MavixNames,
} from '../utils/name_utils';
import {
  uriExists,
  writeTextFile,
} from '../utils/vscode_utils';
import {
  createActivityTemplate,
  createMavixTemplate,
  createStateTemplate,
} from './mavix_templates';

/**
 * Создаёт:
 *
 * mavix/
 * ├── feature_mavix.dart
 * ├── feature_state.dart
 * └── feature_activity.dart
 */
export async function createMavixFiles(
  parentDirectory: vscode.Uri,
  names: MavixNames,
): Promise<void> {
  const mavixDirectory = vscode.Uri.joinPath(
    parentDirectory,
    'mavix',
  );

  const mavixFile = vscode.Uri.joinPath(
    mavixDirectory,
    `${names.snakeCase}_mavix.dart`,
  );

  const stateFile = vscode.Uri.joinPath(
    mavixDirectory,
    `${names.snakeCase}_state.dart`,
  );

  const activityFile = vscode.Uri.joinPath(
    mavixDirectory,
    `${names.snakeCase}_activity.dart`,
  );

  const files = [
    mavixFile,
    stateFile,
    activityFile,
  ];

  const existingFiles: vscode.Uri[] = [];

  for (const file of files) {
    if (await uriExists(file)) {
      existingFiles.push(file);
    }
  }

  if (existingFiles.length > 0) {
    const fileNames = existingFiles
      .map(
        (file) => path.basename(file.fsPath),
      )
      .join(', ');

    void vscode.window.showErrorMessage(
      `Mavix files already exist: ${fileNames}`,
    );

    return;
  }

  await vscode.workspace.fs.createDirectory(
    mavixDirectory,
  );

  await Promise.all([
    writeTextFile(
      mavixFile,
      createMavixTemplate(names),
    ),
    writeTextFile(
      stateFile,
      createStateTemplate(names),
    ),
    writeTextFile(
      activityFile,
      createActivityTemplate(names),
    ),
  ]);

  const document =
    await vscode.workspace.openTextDocument(
      mavixFile,
    );

  await vscode.window.showTextDocument(document);

  void vscode.window.showInformationMessage(
    `${names.pascalCase}Mavix created.`,
  );
}