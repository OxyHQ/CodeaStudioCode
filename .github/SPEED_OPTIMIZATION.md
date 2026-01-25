# Optimizaciones de Velocidad para Builds

Este documento explica las diferentes opciones para acelerar los builds de Codea Studio Code.

## Resumen Rapido

| Metodo | Tiempo | Archivos | Uso |
|--------|--------|----------|-----|
| **Fast Build** | ~10-15 min | +40% mas grandes | Testing/desarrollo |
| **Build Normal** | ~30-40 min | Tamano normal | Releases beta |
| **Build con Minificacion** | ~60-90 min | Mas pequenos | Releases oficiales |

## Opcion 1: Fast Build (RECOMENDADO para testing)

### Que hace:
- **Sin minificacion** de codigo
- **Sin mangling** de nombres de clases
- Solo plataformas principales (Win x64, Linux x64, macOS ARM64)

### Como usar:
```bash
# Crear tag con sufijo -fast
git tag -a v1.109.0-fast -m "Fast build para testing"
git push origin v1.109.0-fast
```

### Ventajas:
- 3-5x mas rapido
- Usa menos recursos de CI
- Gratis ilimitado en GitHub Actions

### Desventajas:
- Archivos 40-50% mas grandes
- Codigo no optimizado
- Solo 3 plataformas

## Opcion 2: Build Normal (sin minificacion)

### Que hace:
- Compila todo pero sin minificacion
- Todas las plataformas (6 variantes)

### Como usar:
```bash
# Editar .github/workflows/release.yml
# Cambiar:
npm run compile-build  # de esto
npm run compile        # a esto
```

### Tiempo estimado:
- ~30-40 minutos

## Opcion 3: Build Completo con Minificacion (ACTUAL)

### Que hace:
- Minificacion completa
- Mangling de nombres
- Todas las optimizaciones
- 6 plataformas

### Tiempo estimado:
- ~60-90 minutos

## Opcion 4: Compilar Solo Arquitecturas Necesarias

Si solo necesitas Windows ARM64 (tu prioridad):

```yaml
# En .github/workflows/release.yml, cambiar strategy matrix:
strategy:
  matrix:
    arch: [arm64]  # Solo ARM64 en lugar de [x64, arm64]
```

### Tiempo ahorrado:
- 50% mas rapido (solo la mitad de plataformas)

## Opcion 5: Usar GitHub Actions con Runners Propios

Si tienes un servidor potente:

1. Configurar self-hosted runner
2. Mas rapido que runners de GitHub
3. Sin limites de tiempo
4. Hardware dedicado

### Como configurar:
```bash
# En tu servidor
mkdir actions-runner && cd actions-runner
curl -o actions-runner-linux-x64-2.311.0.tar.gz -L \
  https://github.com/actions/runner/releases/download/v2.311.0/actions-runner-linux-x64-2.311.0.tar.gz
tar xzf ./actions-runner-linux-x64-2.311.0.tar.gz
./config.sh --url https://github.com/OxyHQ/CodeaStudioCode --token TOKEN
./run.sh
```

Luego en workflows:
```yaml
runs-on: self-hosted
```

## Comparacion de Costos y Tiempo

### GitHub Actions (repo publico)
- **Costo**: $0 (gratis ilimitado)
- **Fast build**: ~15 min
- **Build normal**: ~40 min
- **Build completo**: ~90 min

### CircleCI (con recursos aumentados)
- **Costo**: ~6,000-8,000 creditos por release
- **Fast build**: ~8-10 min
- **Build normal**: ~20-25 min
- **Build completo**: ~45-60 min
- **Creditos gratis**: 30,000/mes = 3-4 releases completos

### Self-hosted Runner
- **Costo**: Hardware + electricidad
- **Fast build**: ~5-8 min (depende del hardware)
- **Build normal**: ~10-15 min
- **Build completo**: ~20-30 min

## Recomendaciones por Caso de Uso

### Para desarrollo diario:
```bash
# Usa fast build
git tag v1.109.0-fast
```

### Para releases beta/preview:
```bash
# Build normal sin minificacion
# Edita workflow para usar 'npm run compile'
git tag v1.109.0-beta
```

### Para releases oficiales:
```bash
# Build completo (actual configuracion)
git tag v1.109.0
```

## Optimizaciones Adicionales

### 1. Cache mas agresivo (ya implementado)
- npm cache en GitHub Actions
- Cache de outputs de compilacion

### 2. Compilacion incremental
Solo recompilar archivos modificados (requiere setup especial)

### 3. Paralelizacion
Los workflows ya compilan plataformas en paralelo

### 4. Skip tests
Si confias en el codigo:
```yaml
# Agregar a los steps:
env:
  SKIP_TESTS: true
```

## Verificar Velocidad de Builds

Despues de cada release, revisa:
```bash
# En GitHub
Actions -> Release -> Ver duracion de cada job
```

Tiempos esperados por job:
- Windows: 20-30 min (fast) / 45-60 min (completo)
- Linux: 15-25 min (fast) / 35-50 min (completo)
- macOS: 20-35 min (fast) / 50-70 min (completo)

## Preguntas Frecuentes

**Q: Cual es la opcion mas rapida gratis?**
A: Fast build con GitHub Actions (~15 min total)

**Q: Necesito minificacion para produccion?**
A: Si, reduce tamano ~40% y mejora rendimiento

**Q: Puedo mezclar fast y completo?**
A: Si, usa `-fast` para testing y tags normales para produccion

**Q: Que pasa si el build falla?**
A: GitHub Actions reintenta automaticamente, o puedes re-ejecutar manualmente

## Contacto

Para mas optimizaciones o problemas:
- Abre un issue en el repo
- Revisa los logs en GitHub Actions
- Consulta la documentacion de VSCode build
