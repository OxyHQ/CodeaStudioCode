# 🚀 Guía de Releases - Codea Studio Code

Este documento explica cómo crear releases automáticos de Codea Studio Code.

## 📋 Resumen

El sistema de releases automático genera ejecutables para:
- **Windows** (x64 y ARM64) - `.zip` y `.exe` instalador
- **Linux** (x64 y ARM64) - `.tar.gz`
- **macOS** (Intel y Apple Silicon) - `.tar.gz` y `.dmg`

## 🎯 Método 1: Usando el script (Recomendado)

La forma más fácil es usar el script incluido:

```bash
./scripts/create-release.sh
```

El script te guiará paso a paso:
1. Verificará que estés en la rama `main`
2. Checará que no tengas cambios sin commitear
3. Te pedirá el número de versión nueva
4. Actualizará `package.json` automáticamente
5. Creará el tag
6. Te preguntará si quieres hacer push

### Ejemplo:

```bash
$ ./scripts/create-release.sh

╔════════════════════════════════════════╗
║   Codea Studio Code - Release Tool    ║
╔════════════════════════════════════════╗

📦 Current version: 1.109.0

Enter new version number (or press Enter to use current):
Version: 1.110.0

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
✨ Creating release: v1.110.0
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

📝 Updating package.json version...
🏷️  Creating tag v1.110.0...

Ready to push changes and trigger release workflow
Push to GitHub now? (y/N) y

🚀 Pushing to GitHub...

╔════════════════════════════════════════════════════╗
║           ✅ Release created successfully!          ║
╔════════════════════════════════════════════════════╗

📦 Tag: v1.110.0
🔗 GitHub Actions: https://github.com/tu-usuario/CodeaStudioCode/actions

⏳ The build process will take approximately 15-30 minutes
💾 Binaries will be available at:
   https://github.com/tu-usuario/CodeaStudioCode/releases/tag/v1.110.0
```

## 🔧 Método 2: Manual

Si prefieres hacerlo manualmente:

### Paso 1: Actualizar versión (opcional)

```bash
npm version 1.110.0 --no-git-tag-version
git add package.json package-lock.json
git commit -m "chore: bump version to 1.110.0"
```

### Paso 2: Crear el tag

```bash
git tag -a v1.110.0 -m "Release 1.110.0"
```

### Paso 3: Push

```bash
git push origin main
git push origin v1.110.0
```

Esto disparará automáticamente el workflow de GitHub Actions que:
1. ✅ Compilará el código para todas las plataformas
2. ✅ Generará los ejecutables e instaladores
3. ✅ Creará el release en GitHub
4. ✅ Subirá todos los archivos automáticamente
5. ✅ Generará un changelog basado en tus commits

## 🎮 Método 3: Desde la interfaz de GitHub

También puedes ejecutar el workflow manualmente desde GitHub:

1. Ve a **Actions** → **Release**
2. Click en **Run workflow**
3. Ingresa el número de versión (sin la 'v')
4. Click en **Run workflow**

## 📦 Qué se genera

Después de 15-30 minutos, tendrás disponible en GitHub Releases:

```
CodeaStudioCode-win32-x64.zip          # Windows 64-bit portable
CodeaStudioCode-win32-arm64.zip        # Windows ARM64 portable
CodeaStudioCodeSetup.exe               # Windows 64-bit installer
CodeaStudioCode-linux-x64.tar.gz       # Linux 64-bit
CodeaStudioCode-linux-arm64.tar.gz     # Linux ARM64
CodeaStudioCode-darwin-x64.tar.gz      # macOS Intel
CodeaStudioCode-darwin-x64.dmg         # macOS Intel DMG
CodeaStudioCode-darwin-arm64.tar.gz    # macOS Apple Silicon
CodeaStudioCode-darwin-arm64.dmg       # macOS Apple Silicon DMG
```

## 📝 Formato de versiones

Usa **versionado semántico** (SemVer):

- `1.0.0` - Primera versión estable
- `1.0.1` - Parche (bug fixes)
- `1.1.0` - Nueva funcionalidad menor
- `2.0.0` - Cambios importantes (breaking changes)

## 🔍 Monitorear el progreso

1. Ve a tu repositorio en GitHub
2. Click en **Actions**
3. Verás el workflow "Release" ejecutándose
4. Click en el workflow para ver el progreso en tiempo real
5. Cuando termine, ve a **Releases** para ver tu nuevo release

## 🛠️ Troubleshooting

### El workflow falla

1. Revisa los logs en GitHub Actions
2. Asegúrate de que todas las dependencias estén en `package.json`
3. Verifica que no haya errores de compilación localmente:
   ```bash
   npm run compile-build
   npm run compile-extensions-build
   ```

### No se genera el instalador de Windows

El instalador de Windows requiere Inno Setup. Si falla, aún tendrás el `.zip` disponible.

### Quiero cancelar un release

Si el tag ya se pusheó pero el workflow está corriendo:
1. Ve a GitHub Actions y cancela el workflow
2. Elimina el tag:
   ```bash
   git tag -d v1.110.0
   git push origin :refs/tags/v1.110.0
   ```
3. Elimina el release desde la interfaz de GitHub (si se creó)

## 💡 Tips

- **Commits claros**: Usa mensajes de commit descriptivos, se incluirán en el changelog
- **Prueba antes**: Asegúrate de que todo funcione localmente antes de crear un release
- **Version bumping**: Usa el script para evitar errores en el número de versión
- **Release notes**: Puedes editar las release notes después desde GitHub si necesitas agregar más detalles

## 🤝 Convenciones de commits

Para un changelog más limpio, usa estos prefijos:

- `feat:` - Nueva funcionalidad
- `fix:` - Corrección de bugs
- `docs:` - Cambios en documentación
- `style:` - Cambios de formato
- `refactor:` - Refactorización de código
- `test:` - Agregar o modificar tests
- `chore:` - Tareas de mantenimiento

### Ejemplo:
```bash
git commit -m "feat: add dark mode support"
git commit -m "fix: resolve crash on startup"
git commit -m "docs: update installation instructions"
```

---

**¿Preguntas?** Abre un issue en el repositorio o contacta al equipo de desarrollo.

Hecho con ❤️ por Oxy
