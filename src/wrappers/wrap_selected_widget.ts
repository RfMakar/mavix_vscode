import * as vscode from 'vscode';

import {
  MavixWrapper,
} from './wrapper_definitions';
import {
  createWrapperTemplate,
} from './wrapper_templates';

/**
 * Оборачивает найденный Flutter-виджет и оставляет
 * редактируемые snippet-плейсхолдеры.
 */
export async function wrapSelectedWidget(
  uri: vscode.Uri,
  range: vscode.Range,
  wrapper: MavixWrapper,
): Promise<void> {
  try {
    const document =
      await vscode.workspace.openTextDocument(uri);

    const widgetText =
      document.getText(range).trim();

    if (!widgetText) {
      void vscode.window.showWarningMessage(
        'Flutter widget was not found.',
      );

      return;
    }

    const editor =
      await vscode.window.showTextDocument(document);

    const template = createWrapperTemplate(
      wrapper,
      widgetText,
    );

    const inserted = await editor.insertSnippet(
      new vscode.SnippetString(template),
      range,
      {
        undoStopBefore: true,
        undoStopAfter: true,
      },
    );

    if (!inserted) {
      void vscode.window.showErrorMessage(
        'Failed to wrap the widget.',
      );

      return;
    }

    /*
     * Не запускаем formatter сразу.
     *
     * Если вызвать formatDocument здесь, VS Code может
     * завершить активную snippet-сессию и Tab перестанет
     * переключать плейсхолдеры.
     *
     * Форматирование можно запустить после заполнения полей.
     */
  } catch (error: unknown) {
    const message =
      error instanceof Error
        ? error.message
        : String(error);

    void vscode.window.showErrorMessage(
      `Failed to wrap widget: ${message}`,
    );
  }
}