import * as vscode from 'vscode';

import {
  wrapSelectedWidget,
} from '../wrappers/wrap_selected_widget';
import {
  wrapperDefinitions,
} from '../wrappers/wrapper_definitions';

/**
 * Регистрирует команды всех Mavix-обёрток.
 */
export function registerWrapCommands():
  vscode.Disposable[] {
  return wrapperDefinitions.map(
    (definition) => {
      return vscode.commands.registerCommand(
        definition.command,
        async (
          uri: vscode.Uri,
          range: vscode.Range,
        ): Promise<void> => {
          await wrapSelectedWidget(
            uri,
            range,
            definition.wrapper,
          );
        },
      );
    },
  );
}