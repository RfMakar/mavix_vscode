import {
  MavixNames,
} from '../utils/name_utils';

export function createMavixTemplate(
  names: MavixNames,
): string {
  return `import 'package:mavix/mavix.dart';

part '${names.snakeCase}_activity.dart';
part '${names.snakeCase}_state.dart';

class ${names.pascalCase}Mavix extends Mavix<${names.pascalCase}State, ${names.pascalCase}Activity> {
  ${names.pascalCase}Mavix() : super(const ${names.pascalCase}State());
}
`;
}

export function createStateTemplate(
  names: MavixNames,
): string {
  return `part of '${names.snakeCase}_mavix.dart';

class ${names.pascalCase}State {
  const ${names.pascalCase}State();

  ${names.pascalCase}State copyWith() {
    return const ${names.pascalCase}State();
  }
}
`;
}

export function createActivityTemplate(
  names: MavixNames,
): string {
  return `part of '${names.snakeCase}_mavix.dart';

sealed class ${names.pascalCase}Activity {
  const ${names.pascalCase}Activity();
}
`;
}