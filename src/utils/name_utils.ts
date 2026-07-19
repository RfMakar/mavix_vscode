export interface MavixNames {
  snakeCase: string;
  pascalCase: string;
}

/**
 * Преобразует:
 *
 * user_create
 * user-create
 * UserCreate
 * user create
 *
 * в:
 *
 * snakeCase: user_create
 * pascalCase: UserCreate
 */
export function createNames(
  rawName: string,
): MavixNames | undefined {
  const separated = rawName
    .trim()
    .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
    .replace(/[^a-zA-Z0-9]+/g, ' ')
    .trim();

  if (!separated) {
    return undefined;
  }

  const words = separated
    .split(/\s+/)
    .map((word) => word.toLowerCase())
    .filter(Boolean);

  if (words.length === 0) {
    return undefined;
  }

  return {
    snakeCase: words.join('_'),
    pascalCase: words
      .map(capitalize)
      .join(''),
  };
}

/**
 * Возвращает PascalCase-имя.
 *
 * user_create -> UserCreate
 */
export function toPascalCase(
  rawName: string,
): string | undefined {
  return createNames(rawName)?.pascalCase;
}

function capitalize(
  value: string,
): string {
  return (
    value.charAt(0).toUpperCase() +
    value.slice(1)
  );
}