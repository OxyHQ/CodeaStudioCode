# CircleCI Setup para Codea Studio Code

## Importante: Limitaciones del Plan Free

El plan **gratuito de CircleCI** tiene limitaciones importantes:

| Caracteristica | Plan Free | Plan Performance ($30/mes) |
|----------------|-----------|----------------------------|
| **Linux builds** | ✅ Si (Docker) | ✅ Si (Machine) |
| **Windows builds** | ❌ No | ✅ Si |
| **macOS builds** | ❌ No | ✅ Si |
| **RAM** | 4 GB (Docker) | 32 GB (Machine) |
| **Creditos/mes** | 30,000 | 90,000 + |

## Configuracion Actual (Plan Free)

Esta configuracion esta **optimizada para el plan gratuito**:

### ✅ Lo que SÍ hace CircleCI:
- Compila **Linux x64**
- Compila **Linux ARM64**
- **Sin minificacion** (mas rapido, menos RAM)
- Usa Docker executors (mas eficiente)

### ❌ Lo que NO puede hacer (plan free):
- Windows (requiere plan pago)
- macOS (requiere plan pago)
- Build con minificacion completa (muy lento)

## Estrategia Combinada: CircleCI + GitHub Actions

### Para Windows ARM64 (tu prioridad):

**Usa GitHub Actions** - Es GRATIS y soporta Windows:
```bash
git tag -a v1.109.0-fast -m "Windows ARM64 build"
git push origin v1.109.0-fast
```

### Para Linux (opcional con CircleCI):

```bash
git tag -a v1.109.0-circleci -m "Linux build con CircleCI"
git push origin v1.109.0-circleci
```

## Setup de CircleCI

### 1. Crear cuenta
1. Ve a [https://circleci.com/signup/](https://circleci.com/signup/)
2. "Sign Up with GitHub"
3. Autoriza CircleCI

### 2. Agregar proyecto
1. En CircleCI dashboard → "Projects"
2. Busca "CodeaStudioCode"
3. Click "Set Up Project"
4. "Use Existing Config"
5. "Start Building"

### 3. Configurar GitHub Token

Para que CircleCI pueda crear releases:

1. **Generar token en GitHub:**
   - https://github.com/settings/tokens
   - "Generate new token (classic)"
   - Nombre: "CircleCI Release"
   - Permisos: Marca **"repo"** (todos)
   - "Generate token"
   - **COPIA EL TOKEN**

2. **Agregar a CircleCI:**
   - CircleCI → Tu proyecto → "Project Settings"
   - "Environment Variables"
   - "Add Environment Variable"
   - Name: `GITHUB_TOKEN`
   - Value: [pega tu token]
   - "Add Variable"

## Uso

### Opcion 1: Solo Linux (CircleCI)

```bash
git tag -a v1.109.0-circleci -m "Linux builds"
git push origin v1.109.0-circleci
```

**Resultado:**
- Linux x64 (~20 min)
- Linux ARM64 (~20 min)
- Release en GitHub como "prerelease"

### Opcion 2: Windows + macOS + Linux (GitHub Actions)

```bash
git tag -a v1.109.0-fast -m "All platforms"
git push origin v1.109.0-fast
```

**Resultado:**
- Windows x64, ARM64
- Linux x64
- macOS ARM64
- Todo GRATIS en GitHub Actions

## Comparacion de Opciones

| Opcion | Plataformas | Tiempo | Costo | Mejor Para |
|--------|-------------|--------|-------|------------|
| **CircleCI Free** | Solo Linux | ~40 min | Gratis | Si SOLO necesitas Linux |
| **GitHub Actions** | Win/Linux/macOS | ~15 min (fast) | Gratis | Windows ARM64 (TU CASO) |
| **CircleCI Paid** | Todas | ~30 min | $30/mes | Si quieres CircleCI para todo |

## Mi Recomendacion

Para tu caso (necesitas Windows ARM64):

**Usa GitHub Actions:**
```bash
# Fast build (15 minutos)
git tag v1.109.0-fast
git push origin v1.109.0-fast
```

**Ventajas:**
- ✅ Incluye Windows ARM64 (tu prioridad)
- ✅ Gratis ilimitado
- ✅ Mas rapido
- ✅ Mas plataformas

**Solo usa CircleCI si:**
- Solo necesitas Linux
- Quieres probar CircleCI
- Tienes presupuesto para plan pago ($30/mes)

## Recursos CircleCI Free

```yaml
resource_class: medium
# 2 vCPUs
# 4 GB RAM
# Adecuado para build sin minificacion
```

## Optimizaciones Aplicadas

1. **Docker executor** (mas eficiente que machine)
2. **Sin minificacion** (3x mas rapido)
3. **Cache agresivo** (npm + build outputs)
4. **Timeouts extendidos** (hasta 30min por step)
5. **Solo Linux** (unicas builds gratuitas en CircleCI)

## Troubleshooting

### Build falla con "out of memory"

Esto es normal en plan free con minificacion. Soluciones:
1. Ya estamos usando build sin minificacion ✅
2. Upgrade a plan Performance ($30/mes)
3. Usa GitHub Actions en su lugar (recomendado)

### No se dispara el workflow

Verifica que el tag tenga el formato correcto:
```bash
# Correcto
git tag v1.109.0-circleci

# Incorrecto
git tag v1.109.0  # Este dispara GitHub Actions, no CircleCI
```

### Quiero Windows/macOS en CircleCI

Necesitas pagar el plan Performance:
- $30/mes base
- Acceso a machine executors
- Windows y macOS disponibles

## Migracion a Plan Pago

Si decides pagar CircleCI Performance ($30/mes):

1. Ve a CircleCI → "Plan"
2. Upgrade to Performance
3. Cambia en `.circleci/config.yml`:

```yaml
# Cambia de Docker a Machine
executor: linux-builder
machine:
  image: ubuntu-2204:2023.10.1
resource_class: xlarge  # Ahora disponible con plan pago
```

4. Agrega Windows y macOS al workflow

## Contacto y Soporte

- Docs de CircleCI: https://circleci.com/docs/
- Pricing: https://circleci.com/pricing/
- GitHub Actions (alternativa gratis): Ya configurado en este repo

---

**Resumen:** CircleCI free solo sirve para Linux. Para Windows ARM64, usa GitHub Actions (gratis, mas rapido, mejor).
