# Codea Studio Code

Codea Studio Code is a powerful code editor based on the open-source Visual Studio Code project, enhanced with Alia AI integration for intelligent coding assistance.

## Features

- **Alia AI Integration** - Built-in AI assistant powered by Alia for code completion, chat, and intelligent suggestions
- **Modern UI** - Refined interface with Codea Studio Dark and Light themes featuring golden accent colors
- **Full Extension Compatibility** - Supports all extensions from the Visual Studio Code marketplace
- **Cross-Platform** - Available for Windows, macOS, and Linux

## Download

Download Codea Studio Code from the [releases page](https://github.com/OxyHQ/CodeaStudioCode/releases).

## Building from Source

### Prerequisites

- [Git](https://git-scm.com/)
- [Node.js](https://nodejs.org/) (v18 or later)
- Python 3

### Build Steps

```bash
# Clone the repository
git clone https://github.com/OxyHQ/CodeaStudioCode.git
cd CodeaStudioCode

# Install dependencies
npm install

# Build
npm run compile

# Run
npm run watch
```

For detailed build instructions, see the [upstream Visual Studio Code wiki](https://github.com/microsoft/vscode/wiki/How-to-Contribute).

## Deployment

### DigitalOcean App Platform

Codea Studio Code can be deployed as a web application on DigitalOcean App Platform, providing a browser-based development environment accessible from anywhere.

#### Prerequisites

- A [DigitalOcean](https://www.digitalocean.com/) account
- Repository access on GitHub

#### Deployment Steps

1. **Fork or clone this repository** to your GitHub account
2. Navigate to [DigitalOcean App Platform](https://cloud.digitalocean.com/apps)
3. Click **Create App** and select **GitHub** as your source
4. Authorize DigitalOcean to access your repository
5. Select your forked repository
6. DigitalOcean will automatically detect the [`.do/app.yaml`](.do/app.yaml) configuration
7. Review the configuration and click **Next** through the deployment wizard
8. Click **Create Resources** to begin the build and deployment process

The application will be available at `https://your-app-name.ondigitalocean.app` once deployment completes.

#### Deployment Configuration

The deployment configuration is defined in [`.do/app.yaml`](.do/app.yaml) with the following specifications:

**Build Settings:**
- **Build Command**: `npm install --include=dev && npm run compile-web`
- **Run Command**: `node scripts/code-web.js --host 0.0.0.0 --port ${PORT}`
- **Instance Size**: Basic (XS) - 512 MB RAM, 1 vCPU
- **HTTP Port**: 8080

> **HTTPS Configuration**: The deployment includes a patch for `@vscode/test-web` that enables `app.proxy = true` on the Koa web server. This allows the server to trust `X-Forwarded-Proto` headers from DigitalOcean's reverse proxy, ensuring proper HTTPS handling and preventing mixed content errors. The patch is automatically applied during `npm install` via [patch-package](https://www.npmjs.com/package/patch-package).

**Environment Variables:**
- `NODE_ENV=production` - Production environment configuration
- `VSCODE_SKIP_ELECTRON_HEADERS=true` - Skips Electron header installation for web-only deployment
- `PORT=8080` - Application port

#### Managing Built-in Extensions

The Alia AI extension is automatically bundled during the build process. To update to a new version:

1. **Update the extension reference:**
   ```bash
   # Fetch and update to the latest release
   npm run update-alia-extension

   # Or update to a specific version
   npm run update-alia-extension 1.0.1
   ```

2. **Commit and deploy:**
   ```bash
   git add product.json
   git commit -m "Update Alia AI extension to v1.0.1"
   git push origin main
   ```

The update script automatically:
- Fetches the latest release from the [Alia AI Extension repository](https://github.com/OxyHQ/codea-ai-extension)
- Downloads and verifies the extension package
- Calculates the SHA256 checksum
- Updates [`product.json`](product.json) with the new version and hash

The next deployment will automatically download and bundle the updated extension.

## Development Container

This repository includes a Dev Container configuration for Codea Studio Code Dev Containers and GitHub Codespaces.

- For **Dev Containers**, use the command: `Dev Containers: Clone Repository in Container Volume...`
- For **Codespaces**, use the command: `Codespaces: Create New Codespace`

The container should have at least **4 Cores and 6 GB of RAM** (8 GB recommended).

## Extensions

Codea Studio Code includes built-in extensions for many languages and features. Additional extensions can be installed from the Visual Studio Code Marketplace.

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

Codea Studio Code is built on top of [Visual Studio Code](https://code.visualstudio.com/) by Microsoft. We thank the Visual Studio Code team and community for their excellent work.
