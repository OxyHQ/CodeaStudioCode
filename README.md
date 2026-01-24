# Codea Studio Code

Codea Studio Code is a powerful code editor based on Visual Studio Code, enhanced with Alia AI integration for intelligent coding assistance.

## Features

- **Alia AI Integration** - Built-in AI assistant powered by Alia for code completion, chat, and intelligent suggestions
- **Modern UI** - Refined interface with Codea Studio Dark and Light themes featuring golden accent colors
- **Full VS Code Compatibility** - Supports all VS Code extensions from the marketplace
- **Cross-Platform** - Available for Windows, macOS, and Linux

## Download

Download Codea Studio Code from the [releases page](https://github.com/OxyHQ/CodeaStudioCode/releases).

## Building from Source

### Prerequisites

- [Git](https://git-scm.com/)
- [Node.js](https://nodejs.org/) (v18 or later)
- [Yarn](https://yarnpkg.com/) (v1.x)
- Python 3

### Build Steps

```bash
# Clone the repository
git clone https://github.com/OxyHQ/CodeaStudioCode.git
cd CodeaStudioCode

# Install dependencies
yarn

# Build
yarn compile

# Run
yarn watch
```

For detailed build instructions, see the [VS Code wiki](https://github.com/microsoft/vscode/wiki/How-to-Contribute).

## Development Container

This repository includes a Dev Container configuration for VS Code Dev Containers and GitHub Codespaces.

- For **Dev Containers**, use the command: `Dev Containers: Clone Repository in Container Volume...`
- For **Codespaces**, use the command: `Codespaces: Create New Codespace`

The container should have at least **4 Cores and 6 GB of RAM** (8 GB recommended).

## Extensions

Codea Studio Code includes built-in extensions for many languages and features. Additional extensions can be installed from the VS Code Marketplace.

### Bundled Extensions

- Alia AI (Codea AI) - Intelligent coding assistant
- JavaScript/TypeScript language features
- JSON, HTML, CSS language support
- Git integration
- And many more...

## Contributing

Contributions are welcome! Please see:

- [How to Contribute](https://github.com/microsoft/vscode/wiki/How-to-Contribute)
- [Coding Guidelines](https://github.com/microsoft/vscode/wiki/Coding-Guidelines)

## Feedback

- [Report issues](https://github.com/OxyHQ/CodeaStudioCode/issues)
- [Request features](https://github.com/OxyHQ/CodeaStudioCode/issues/new)

## Related Projects

- [Alia AI Extension](https://github.com/OxyHQ/codea-ai-extension) - The AI extension bundled with Codea Studio
- [Visual Studio Code](https://github.com/microsoft/vscode) - The upstream project

## License

Copyright (c) Oxy and Microsoft Corporation. All rights reserved.

Licensed under the [MIT](LICENSE.txt) license.

## Acknowledgments

Codea Studio Code is built on top of [Visual Studio Code](https://code.visualstudio.com/) by Microsoft. We thank the VS Code team and community for their excellent work.
