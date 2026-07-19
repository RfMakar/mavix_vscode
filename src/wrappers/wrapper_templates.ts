import {
  MavixWrapper,
} from './wrapper_definitions';

export function createWrapperTemplate(
  wrapper: MavixWrapper,
  widgetText: string,
): string {
  switch (wrapper) {
    case 'mavixProvider':
      return createMavixProviderWrapper(widgetText);

    case 'mavixMultiProvider':
      return createMavixMultiProviderWrapper(widgetText);

    case 'mavixBuilder':
      return createMavixBuilderWrapper(widgetText);

    case 'mavixSelector':
      return createMavixSelectorWrapper(widgetText);

    case 'mavixListener':
      return createMavixListenerWrapper(widgetText);

    case 'mavixMultiListener':
      return createMavixMultiListenerWrapper(widgetText);

    case 'mavixRepositoryProvider':
      return createMavixRepositoryProviderWrapper(
        widgetText,
      );

    case 'mavixMultiRepositoryProvider':
      return createMavixMultiRepositoryProviderWrapper(
        widgetText,
      );
  }
}

function createMavixProviderWrapper(
  widgetText: string,
): string {
  return `MavixProvider<\${1:}Mavix>(
  create: (context) => \${1}Mavix(),
  child: ${escapeSnippetText(widgetText)},
)`;
}

function createMavixMultiProviderWrapper(
  widgetText: string,
): string {
  return `MavixMultiProvider(
  providers: [
    MavixProvider<\${1:}Mavix>(
      create: (context) => \${1}Mavix(),
    ),
  ],
  child: ${escapeSnippetText(widgetText)},
)`;
}

function createMavixBuilderWrapper(
  widgetText: string,
): string {
  return `MavixBuilder<\${1:}Mavix, \${1}State>(
  builder: (context, state) {
    return ${escapeSnippetText(widgetText)};
  },
)`;
}

function createMavixSelectorWrapper(
  widgetText: string,
): string {
  return `MavixSelector<\${1:}Mavix, \${1}State, \${2:dynamic}>(
  selector: (state) => \${3:state},
  builder: (context, value) {
    return ${escapeSnippetText(widgetText)};
  },
)`;
}

function createMavixListenerWrapper(
  widgetText: string,
): string {
  return `MavixListener<\${1:}Mavix, \${1}Activity>(
  listener: (context, activity) {
    switch (activity) {
      \${2:// Handle activities.}
    }
  },
  child: ${escapeSnippetText(widgetText)},
)`;
}

function createMavixMultiListenerWrapper(
  widgetText: string,
): string {
  return `MavixMultiListener(
  listeners: [
    MavixListener<\${1:}Mavix, \${1}Activity>(
      listener: (context, activity) {
        \${2:// Handle activity.}
      },
    ),
  ],
  child: ${escapeSnippetText(widgetText)},
)`;
}

function createMavixRepositoryProviderWrapper(
  widgetText: string,
): string {
  return `MavixRepositoryProvider<\${1:}Repository>(
  create: (context) => \${1}Repository(),
  child: ${escapeSnippetText(widgetText)},
)`;
}

function createMavixMultiRepositoryProviderWrapper(
  widgetText: string,
): string {
  return `MavixMultiRepositoryProvider(
  providers: [
    MavixRepositoryProvider<\${1:}Repository>(
      create: (context) => \${1}Repository(),
    ),
  ],
  child: ${escapeSnippetText(widgetText)},
)`;
}

function escapeSnippetText(
  value: string,
): string {
  return value
    .replace(/\\/g, '\\\\')
    .replace(/\$/g, '\\$')
    .replace(/}/g, '\\}');
}