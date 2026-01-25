# Build con Docker - Codea Studio Code

Usar Docker es la forma más fácil y portable de compilar Codea Studio Code para todas las plataformas.

## Ventajas de Docker

- No necesitas configurar nada manualmente
- Funciona en cualquier sistema (Linux, macOS, Windows con WSL2)
- Reproducible y consistente
- Se puede usar en CI/CD (GitHub Actions, CircleCI, etc.)
- Sin problemas de Wine/Inno Setup

## 1. Prerequisitos

Solo necesitas Docker instalado:

```bash
# Linux
curl -fsSL https://get.docker.com | sh

# macOS / Windows
# Descargar Docker Desktop desde https://www.docker.com/products/docker-desktop
```

## 2. Build de la Imagen Docker

Construye la imagen una sola vez:

```bash
cd /path/to/CodeaStudioCode
docker build -t codea-builder .
```

Esto tarda ~10 minutos la primera vez. La imagen incluye:
- Ubuntu 22.04
- Node.js 22
- Wine + Xvfb
- Inno Setup (para instaladores Windows)
- Todas las dependencias de build

## 3. Compilar Releases

### Opción A: Script Automático (Recomendado)

Crea un script que compile todas las plataformas:

```bash
# build-all.sh
#!/bin/bash
VERSION=${1:-1.109.0}

docker run --rm \
  -v "$(pwd):/workspace" \
  -e GITHUB_TOKEN="${GITHUB_TOKEN}" \
  codea-builder \
  bash -c "
    # Instalar dependencias
    npm ci

    # Compilar codigo base
    npm run compile-build
    npm run compile-extensions-build
    npm run minify-vscode

    # Build todas las plataformas
    npm run gulp -- vscode-win32-arm64-min
    npm run gulp -- vscode-win32-x64-min
    npm run gulp -- vscode-linux-x64-min
    npm run gulp -- vscode-linux-arm64-min
    npm run gulp -- vscode-darwin-arm64-min

    echo '>>> Builds completados!'
    echo 'Archivos en ../VSCode-*/'
  "
```

Ejecutar:

```bash
chmod +x build-all.sh
./build-all.sh 1.109.0
```

### Opción B: Shell Interactivo

Para desarrollo o debugging:

```bash
# Entrar al contenedor
docker run -it --rm -v "$(pwd):/workspace" codea-builder bash

# Dentro del contenedor:
npm ci
npm run compile-build
npm run compile-extensions-build
npm run minify-vscode

# Compilar plataforma específica
npm run gulp -- vscode-win32-arm64-min

# O con instalador Windows
npm run gulp -- vscode-win32-arm64-user-setup
```

### Opción C: Comandos Directos

```bash
# Compilar Windows ARM64
docker run --rm -v "$(pwd):/workspace" codea-builder \
  bash -c "npm ci && npm run compile-build && npm run gulp -- vscode-win32-arm64-min"

# Compilar Linux x64
docker run --rm -v "$(pwd):/workspace" codea-builder \
  bash -c "npm ci && npm run compile-build && npm run gulp -- vscode-linux-x64-min"
```

## 4. Crear Release en GitHub

```bash
# Autenticar GitHub CLI (una sola vez)
gh auth login

# Crear release y subir archivos
VERSION=1.109.0

# Empaquetar builds
cd ../VSCode-win32-arm64 && zip -r ~/CodeaStudioCode-win32-arm64-v${VERSION}.zip *
cd ../VSCode-linux-x64 && tar czf ~/CodeaStudioCode-linux-x64-v${VERSION}.tar.gz *
# ... etc para cada plataforma

# Crear release
gh release create v${VERSION} \
  --title "Codea Studio Code ${VERSION}" \
  --notes "Release ${VERSION}" \
  ~/CodeaStudioCode-*.{zip,tar.gz}
```

## 5. Build en DigitalOcean Droplet

Si quieres compilar en un droplet de DigitalOcean:

```bash
# 1. Crear droplet Ubuntu 22.04 (32GB RAM recomendado)
# 2. Instalar Docker
ssh root@droplet-ip
curl -fsSL https://get.docker.com | sh

# 3. Clonar repo
git clone https://github.com/OxyHQ/CodeaStudioCode.git
cd CodeaStudioCode

# 4. Build imagen
docker build -t codea-builder .

# 5. Compilar
docker run --rm -v "$(pwd):/workspace" codea-builder \
  bash -c "npm ci && npm run compile-build && npm run gulp -- vscode-win32-arm64-min"

# 6. Apagar droplet cuando termines
```

**Costo:** ~$0.24 por build completo (~1 hora con 32GB RAM)

## 6. Build en GitHub Actions (CI/CD)

Crea `.github/workflows/release.yml`:

```yaml
name: Build Release

on:
  push:
    tags:
      - 'v*'

jobs:
  build:
    runs-on: ubuntu-latest

    steps:
      - uses: actions/checkout@v4

      - name: Build Docker image
        run: docker build -t codea-builder .

      - name: Build all platforms
        run: |
          docker run --rm -v "$PWD:/workspace" codea-builder bash -c "
            npm ci
            npm run compile-build
            npm run compile-extensions-build
            npm run minify-vscode
            npm run gulp -- vscode-linux-x64-min
          "

      - name: Create Release
        uses: softprops/action-gh-release@v1
        with:
          files: |
            ../VSCode-*/**/*
```

## 7. Tips

### Limpiar cache de Docker

```bash
# Ver espacio usado
docker system df

# Limpiar todo
docker system prune -a
```

### Reducir tiempo de build

```bash
# Usar cache de npm entre builds
docker run --rm \
  -v "$(pwd):/workspace" \
  -v npm-cache:/root/.npm \
  codea-builder bash -c "npm ci && ..."
```

### Build sin minificación (más rápido)

```bash
# Usar vscode-*-min para producción
npm run gulp -- vscode-win32-arm64-min

# Usar vscode-* para desarrollo (más rápido, sin minificar)
npm run gulp -- vscode-win32-arm64
```

### Instaladores Windows (.exe)

```bash
# User Setup (instala para usuario actual)
npm run gulp -- vscode-win32-arm64-user-setup

# System Setup (instala para todos los usuarios, requiere admin)
npm run gulp -- vscode-win32-arm64-system-setup
```

## Comparación: Docker vs Droplet vs GitHub Actions

| Método | Costo | Velocidad | Complejidad | Mejor para |
|--------|-------|-----------|-------------|------------|
| **Docker Local** | Gratis | Depende de tu PC | Baja | Desarrollo |
| **DigitalOcean** | $0.24/build | Rápido (32GB RAM) | Media | Builds ocasionales |
| **GitHub Actions** | Gratis 2000 min/mes | Medio | Baja | CI/CD automatizado |

## Resumen

**Para empezar rápido:**
```bash
# 1. Build imagen
docker build -t codea-builder .

# 2. Compilar
docker run --rm -v "$(pwd):/workspace" codea-builder \
  bash -c "npm ci && npm run compile-build && npm run gulp -- vscode-win32-arm64-min"

# 3. Empaquetar
cd ../VSCode-win32-arm64 && zip -r ~/codea.zip *
```

**Para producción:** Usa el script build-all.sh o GitHub Actions.
