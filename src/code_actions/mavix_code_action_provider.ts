import * as vscode from 'vscode';

import {
  findWidgetRangeAtCursor,
} from '../wrappers/find_widget_range';
import {
  wrapperDefinitions,
} from '../wrappers/wrapper_definitions';

/**
 * Регистрирует Mavix-действия в меню лампочки.
 *
 * Выделять весь виджет не требуется.
 * Курсор должен находиться внутри имени класса.
 */
export function registerMavixCodeActions():
  vscode.Disposable {
  return vscode.languages.registerCodeActionsProvider(
    {
      language: 'dart',
      scheme: 'file',
    },
    new MavixCodeActionProvider(),
    {
      providedCodeActionKinds: [
        vscode.CodeActionKind.Refactor,
      ],
    },
  );
}

class MavixCodeActionProvider
  implements vscode.CodeActionProvider {
  provideCodeActions(
    document: vscode.TextDocument,
    range: vscode.Range,
  ): vscode.CodeAction[] {
    const widgetRange = findWidgetRangeAtCursor(
      document,
      range.start,
    );

    if (!widgetRange) {
      return [];
    }

    return wrapperDefinitions.map(
      (definition) => {
        const action = new vscode.CodeAction(
          definition.title,
          vscode.CodeActionKind.Refactor,
        );

        action.command = {
          command: definition.command,
          title: definition.title,
          arguments: [
            document.uri,
            widgetRange,
          ],
        };

        return action;
      },
    );
  }
}