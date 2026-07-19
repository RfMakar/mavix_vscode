import * as vscode from 'vscode';

interface OffsetRange {
  start: number;
  end: number;
}

/**
 * Ищет полный диапазон вызова виджета по позиции курсора.
 *
 * Курсор должен находиться внутри имени класса:
 *
 * User|Card(
 *   child: Text('Test'),
 * )
 *
 * Возвращается диапазон всего выражения:
 *
 * UserCard(
 *   child: Text('Test'),
 * )
 *
 * Также включает const/new, но не включает внешнюю запятую или ;
 */
export function findWidgetRangeAtCursor(
  document: vscode.TextDocument,
  position: vscode.Position,
): vscode.Range | undefined {
  const source = document.getText();
  const cursorOffset = document.offsetAt(position);

  const identifierRange = findIdentifierRange(
    source,
    cursorOffset,
  );

  if (!identifierRange) {
    return undefined;
  }

  const identifier = source.slice(
    identifierRange.start,
    identifierRange.end,
  );

  // Лампочка появляется только для имени класса:
  //
  // Container
  // UserCard
  // _PrivateWidget
  if (!isClassName(identifier)) {
    return undefined;
  }

  const openParenthesisOffset =
    findConstructorOpenParenthesis(
      source,
      identifierRange.end,
    );

  if (openParenthesisOffset === undefined) {
    return undefined;
  }

  const closeParenthesisOffset =
    findMatchingParenthesis(
      source,
      openParenthesisOffset,
    );

  if (closeParenthesisOffset === undefined) {
    return undefined;
  }

  const expressionStart = includeConstOrNew(
    source,
    identifierRange.start,
  );

  return new vscode.Range(
    document.positionAt(expressionStart),
    document.positionAt(closeParenthesisOffset + 1),
  );
}

/**
 * Находит идентификатор, внутри которого находится курсор.
 */
function findIdentifierRange(
  source: string,
  cursorOffset: number,
): OffsetRange | undefined {
  if (source.length === 0) {
    return undefined;
  }

  let offset = Math.min(
    Math.max(cursorOffset, 0),
    source.length - 1,
  );

  // Курсор может стоять сразу после имени:
  //
  // UserCard|(
  if (
    !isIdentifierCharacter(source[offset]) &&
    offset > 0 &&
    isIdentifierCharacter(source[offset - 1])
  ) {
    offset -= 1;
  }

  if (!isIdentifierCharacter(source[offset])) {
    return undefined;
  }

  let start = offset;

  while (
    start > 0 &&
    isIdentifierCharacter(source[start - 1])
  ) {
    start -= 1;
  }

  let end = offset + 1;

  while (
    end < source.length &&
    isIdentifierCharacter(source[end])
  ) {
    end += 1;
  }

  return {
    start,
    end,
  };
}

function isIdentifierCharacter(
  character: string,
): boolean {
  return /[A-Za-z0-9_]/.test(character);
}

function isClassName(
  value: string,
): boolean {
  return /^_?[A-Z][A-Za-z0-9_]*$/.test(value);
}

/**
 * Находит открывающую скобку конструктора.
 *
 * Поддерживает:
 *
 * UserCard(
 * UserCard.compact(
 * UserCard<User>(
 * UserCard<User>.compact(
 */
function findConstructorOpenParenthesis(
  source: string,
  identifierEnd: number,
): number | undefined {
  let offset = skipWhitespaceAndComments(
    source,
    identifierEnd,
  );

  // Generic:
  //
  // UserCard<User>(
  if (source[offset] === '<') {
    const genericEnd = findMatchingAngleBracket(
      source,
      offset,
    );

    if (genericEnd === undefined) {
      return undefined;
    }

    offset = skipWhitespaceAndComments(
      source,
      genericEnd + 1,
    );
  }

  // Named constructor:
  //
  // UserCard.compact(
  if (source[offset] === '.') {
    offset += 1;

    offset = skipWhitespaceAndComments(
      source,
      offset,
    );

    const constructorNameEnd =
      readIdentifierEnd(source, offset);

    if (constructorNameEnd === undefined) {
      return undefined;
    }

    offset = skipWhitespaceAndComments(
      source,
      constructorNameEnd,
    );
  }

  if (source[offset] !== '(') {
    return undefined;
  }

  return offset;
}

/**
 * Добавляет const или new в начало диапазона.
 */
function includeConstOrNew(
  source: string,
  classNameStart: number,
): number {
  const prefix = source.slice(
    0,
    classNameStart,
  );

  const keywordMatch = prefix.match(
    /\b(?:const|new)\s+$/,
  );

  if (!keywordMatch) {
    return classNameStart;
  }

  return classNameStart - keywordMatch[0].length;
}

function readIdentifierEnd(
  source: string,
  start: number,
): number | undefined {
  if (
    start >= source.length ||
    !/[A-Za-z_]/.test(source[start])
  ) {
    return undefined;
  }

  let offset = start + 1;

  while (
    offset < source.length &&
    isIdentifierCharacter(source[offset])
  ) {
    offset += 1;
  }

  return offset;
}

function findMatchingAngleBracket(
  source: string,
  openOffset: number,
): number | undefined {
  let depth = 0;
  let offset = openOffset;

  while (offset < source.length) {
    const character = source[offset];

    if (
      character === '\'' ||
      character === '"' ||
      isRawStringStart(source, offset)
    ) {
      offset = skipString(source, offset);
      continue;
    }

    if (
      character === '/' &&
      source[offset + 1] === '/'
    ) {
      offset = skipLineComment(
        source,
        offset + 2,
      );
      continue;
    }

    if (
      character === '/' &&
      source[offset + 1] === '*'
    ) {
      offset = skipBlockComment(
        source,
        offset + 2,
      );
      continue;
    }

    if (character === '<') {
      depth += 1;
    } else if (character === '>') {
      depth -= 1;

      if (depth === 0) {
        return offset;
      }

      if (depth < 0) {
        return undefined;
      }
    }

    offset += 1;
  }

  return undefined;
}

/**
 * Находит парную закрывающую скобку конструктора.
 *
 * Скобки внутри строк и комментариев игнорируются.
 */
function findMatchingParenthesis(
  source: string,
  openOffset: number,
): number | undefined {
  let depth = 0;
  let offset = openOffset;

  while (offset < source.length) {
    const character = source[offset];
    const next = source[offset + 1];

    if (
      character === '/' &&
      next === '/'
    ) {
      offset = skipLineComment(
        source,
        offset + 2,
      );
      continue;
    }

    if (
      character === '/' &&
      next === '*'
    ) {
      offset = skipBlockComment(
        source,
        offset + 2,
      );
      continue;
    }

    if (
      character === '\'' ||
      character === '"' ||
      isRawStringStart(source, offset)
    ) {
      offset = skipString(source, offset);
      continue;
    }

    if (character === '(') {
      depth += 1;
    } else if (character === ')') {
      depth -= 1;

      if (depth === 0) {
        return offset;
      }

      if (depth < 0) {
        return undefined;
      }
    }

    offset += 1;
  }

  return undefined;
}

function skipWhitespaceAndComments(
  source: string,
  start: number,
): number {
  let offset = start;

  while (offset < source.length) {
    if (/\s/.test(source[offset])) {
      offset += 1;
      continue;
    }

    if (
      source[offset] === '/' &&
      source[offset + 1] === '/'
    ) {
      offset = skipLineComment(
        source,
        offset + 2,
      );
      continue;
    }

    if (
      source[offset] === '/' &&
      source[offset + 1] === '*'
    ) {
      offset = skipBlockComment(
        source,
        offset + 2,
      );
      continue;
    }

    break;
  }

  return offset;
}

function skipLineComment(
  source: string,
  start: number,
): number {
  let offset = start;

  while (
    offset < source.length &&
    source[offset] !== '\n'
  ) {
    offset += 1;
  }

  return offset;
}

/**
 * Dart поддерживает вложенные блочные комментарии.
 */
function skipBlockComment(
  source: string,
  start: number,
): number {
  let depth = 1;
  let offset = start;

  while (offset < source.length) {
    const character = source[offset];
    const next = source[offset + 1];

    if (
      character === '/' &&
      next === '*'
    ) {
      depth += 1;
      offset += 2;
      continue;
    }

    if (
      character === '*' &&
      next === '/'
    ) {
      depth -= 1;
      offset += 2;

      if (depth === 0) {
        return offset;
      }

      continue;
    }

    offset += 1;
  }

  return source.length;
}

function isRawStringStart(
  source: string,
  offset: number,
): boolean {
  const character = source[offset];

  if (
    character !== 'r' &&
    character !== 'R'
  ) {
    return false;
  }

  const quote = source[offset + 1];

  return (
    quote === '\'' ||
    quote === '"'
  );
}

function skipString(
  source: string,
  start: number,
): number {
  let offset = start;
  let isRaw = false;

  if (isRawStringStart(source, offset)) {
    isRaw = true;
    offset += 1;
  }

  const quote = source[offset];

  if (
    quote !== '\'' &&
    quote !== '"'
  ) {
    return start + 1;
  }

  const isTriple =
    source[offset + 1] === quote &&
    source[offset + 2] === quote;

  if (isTriple) {
    offset += 3;

    while (offset < source.length) {
      if (
        source[offset] === quote &&
        source[offset + 1] === quote &&
        source[offset + 2] === quote
      ) {
        return offset + 3;
      }

      if (
        !isRaw &&
        source[offset] === '\\'
      ) {
        offset += 2;
        continue;
      }

      offset += 1;
    }

    return source.length;
  }

  offset += 1;

  while (offset < source.length) {
    const character = source[offset];

    if (
      !isRaw &&
      character === '\\'
    ) {
      offset += 2;
      continue;
    }

    if (character === quote) {
      return offset + 1;
    }

    offset += 1;
  }

  return source.length;
}