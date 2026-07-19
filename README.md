# Mavix for VS Code

Generate Mavix files, wrap Flutter widgets, and write less boilerplate.

Designed for Flutter projects using the **Mavix** state manager.

---

## ✨ Features

### 🚀 Generate Mavix

Create a complete Mavix structure directly from the Explorer.

```text
mavix/
├── login_mavix.dart
├── login_state.dart
└── login_activity.dart
```

Right-click any folder and select:

**Mavix → New Mavix**

![Generate Mavix](media/generate_mavix.gif)

---

### 🔄 Wrap Flutter Widgets

Wrap any existing Flutter widget without editing code manually.

Available wrappers:

- MavixProvider
- MavixMultiProvider
- MavixBuilder
- MavixSelector
- MavixListener
- MavixMultiListener
- MavixRepositoryProvider
- MavixMultiRepositoryProvider

Simply place the cursor inside a Flutter widget and choose **Refactor...**

![Wrap Flutter Widget](media/wrap_widget.gif)

---

### ⚡ Dart Snippets

Write less code with built-in snippets.

| Prefix | Generates |
|---------|-----------|
| `mxp` | MavixProvider |
| `mxpv` | MavixProvider.value |
| `mxmp` | MavixMultiProvider |
| `mxb` | MavixBuilder |
| `mxbw` | MavixBuilder with buildWhen |
| `mxs` | MavixSelector |
| `mxl` | MavixListener |
| `mxlw` | MavixListener with listenWhen |
| `mxml` | MavixMultiListener |
| `mxrp` | MavixRepositoryProvider |
| `mxrpd` | MavixRepositoryProvider with dispose |
| `mxmrp` | MavixMultiRepositoryProvider |
| `mx` | `context.mavix<T>()` |
| `mxr` | `context.mavixRepository<T>()` |
| `mxobserver` | `MavixLogObserver` |

![Mavix Snippets](media/snippets.gif)

---

## 🚀 Quick Start

1. Install the **mavix** package.
2. Install the **Mavix for VS Code** extension.
3. Right-click any folder and choose **Mavix → New Mavix**.
4. Start building your application.

---

## 📦 Requirements

- Flutter
- Dart
- `mavix`

Install the package:

```yaml
dependencies:
  mavix: latest
```

Pub.dev:

https://pub.dev/packages/mavix

---

## 🛠 Development

```bash
npm install
npm run check
npm run package
```

`npm run package` creates a `.vsix` file in the project root.

---

## 🗺️ Roadmap

Planned features:

- Multiple Mavix templates
- Equatable templates
- Sealed State templates
- Enum State templates
- Additional wrap actions
- More snippets

---

## 📄 License

MIT License

Copyright (c) 2026 Maksim Makarchuk