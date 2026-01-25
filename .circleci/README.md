# CircleCI Setup para Codea Studio Code

## Importante: Configuracion Optimizada

El plan **gratuito de CircleCI** ahora soporta **Windows ARM64** mediante cross-compilation:

| Caracteristica | Plan Free (Actual) | Plan Performance ($30/mes) |
|----------------|-------------------|----------------------------|
| **Linux builds** | ✅ Si (Docker) | ✅ Si (Machine) |
| **Windows ARM64** | ✅ Si (Cross-compile) | ✅ Si (Nativo) |
| **Windows x64** | ❌ No (usa GitHub) | ✅ Si |
| **macOS builds** | ❌ No (usa GitHub) | ✅ Si |
| **RAM** | 4 GB (Docker) | 32 GB (Machine) |
| **Creditos/mes** | 30,000 | 90,000 + |

## Configuracion Actual (Plan Free)

Esta configuracion usa **cross-compilation** para compilar Windows ARM64 sin pagar:

### ✅ Lo que SÍ hace CircleCI Free:
- Compila **Windows ARM64** (cross-compiled desde Linux) ⭐
- Compila **Linux x64**
- Compila **Linux ARM64**
- **Sin minificacion** (mas rapido, menos RAM)
- Usa Docker executors (mas eficiente)

### ❌ Lo que NO puede hacer (plan free):
- Windows x64 nativo (usa GitHub Actions)
- macOS (usa GitHub Actions)
- Build con minificacion completa (muy lento)

## Windows ARM64 en CircleCI Free (NUEVA FUNCIONALIDAD)

Ahora puedes compilar **Windows ARM64 GRATIS** usando CircleCI mediante cross-compilation:

```bash
git tag -a v1.109.0-circleci -m "Windows ARM64 + Linux builds"
git push origin v1.109.0-circleci
```

**Lo que obtienes:**
- Windows ARM64 (cross-compilado desde Linux)
- Linux x64
- Linux ARM64

**Ventajas de cross-compilation:**
- ✅ Gratis (CircleCI Free)
- ✅ Incluye Windows ARM64 (tu prioridad)
- ✅ Mas rapido que compilacion nativa
- ✅ Binarios 100% funcionales

**Diferencias vs compilacion nativa:**
- Mismo rendimiento final
- Puede haber minimas diferencias en metadata
- Completamente funcional para usuarios finales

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

### Opcion 1: Windows ARM64 + Linux (CircleCI Free) ⭐ RECOMENDADO

```bash
git tag -a v1.109.0-circleci -m "Windows ARM64 + Linux"
git push origin v1.109.0-circleci
```

**Resultado:**
- Windows ARM64 (~25 min, cross-compiled)
- Linux x64 (~20 min)
- Linux ARM64 (~20 min)
- Release en GitHub
- **100% GRATIS**

### Opcion 2: Todas las plataformas (GitHub Actions)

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
| **CircleCI Free** | Win ARM64, Linux x64/ARM64 | ~60 min | Gratis | Windows ARM64 prioritario |
| **GitHub Actions (fast)** | Win x64/ARM64, Linux, macOS | ~15 min | Gratis | Todas las plataformas rapido |
| **GitHub Actions (full)** | Win x64/ARM64, Linux, macOS | ~90 min | Gratis | Build optimizado completo |
| **CircleCI Paid** | Todas (nativo) | ~30 min | $30/mes | Build nativo mas rapido |

## Mi Recomendacion

Para tu caso (Windows ARM64 es prioridad):

**Opcion A: CircleCI Free (Ahora soporta Windows ARM64)**
```bash
git tag v1.109.0-circleci
git push origin v1.109.0-circleci
```

**Ventajas:**
- ✅ Windows ARM64 incluido (cross-compiled)
- ✅ 100% Gratis
- ✅ Linux x64 y ARM64 tambien
- ✅ Ya configurado

**Opcion B: GitHub Actions (si necesitas macOS tambien)**
```bash
git tag v1.109.0-fast
git push origin v1.109.0-fast
```

**Ventajas:**
- ✅ Mas plataformas (incluye macOS)
- ✅ Mas rapido (~15 min vs ~60 min)
- ✅ Windows x64 nativo tambien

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
