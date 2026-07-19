import * as vscode from 'vscode';

import {
  registerMavixCodeActions,
} from './code_actions/mavix_code_action_provider';
import {
  registerCreateMavixCommand,
} from './commands/create_mavix_command';
import {
  registerWrapCommands,
} from './commands/wrap_commands';

export function activate(
  context: vscode.ExtensionContext,
): void {
  context.subscriptions.push(
    registerCreateMavixCommand(),
    registerMavixCodeActions(),
    ...registerWrapCommands(),
  );
}

export function deactivate(): void {
  // No resources require manual cleanup.
}