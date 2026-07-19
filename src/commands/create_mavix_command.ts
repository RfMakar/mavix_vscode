import * as vscode from 'vscode';

import {
  createMavixFiles,
} from '../generators/mavix_file_generator';
import {
  createNames,
} from '../utils/name_utils';
import {
  resolveTargetDirectory,
} from '../utils/vscode_utils';

export function registerCreateMavixCommand():
  vscode.Disposable {
  return vscode.commands.registerCommand(
    'mavix.create',
    async (
      selectedUri?: vscode.Uri,
    ): Promise<void> => {
      try {
        const targetDirectory =
          await resolveTargetDirectory(
            selectedUri,
          );

        if (!targetDirectory) {
          return;
        }

        const rawName =
          await vscode.window.showInputBox({
            title: 'New Mavix',
            prompt: 'Enter the Mavix name',
            placeHolder: 'mavix_name',
            ignoreFocusOut: true,
            validateInput: validateMavixName,
          });

        if (!rawName) {
          return;
        }

        const names = createNames(rawName);

        if (!names) {
          void vscode.window.showErrorMessage(
            'Mavix name must contain letters or numbers.',
          );

          return;
        }

        await createMavixFiles(
          targetDirectory,
          names,
        );
      } catch (error: unknown) {
        const message =
          error instanceof Error
            ? error.message
            : String(error);

        void vscode.window.showErrorMessage(
          `Failed to create Mavix: ${message}`,
        );
      }
    },
  );
}

function validateMavixName(
  value: string,
): string | undefined {
  if (!value.trim()) {
    return 'Enter a Mavix name.';
  }

  if (!/[a-zA-Z0-9]/.test(value)) {
    return 'The name must contain letters or numbers.';
  }

  return undefined;
}