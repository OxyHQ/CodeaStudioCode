# Optimizacion de RAM para Builds

## GitHub Actions - Recursos Disponibles

### Runners Gratuitos (Standard)

| Runner | vCPUs | RAM | Disco |
|--------|-------|-----|-------|
| **ubuntu-latest** | 4 | 16 GB | 14 GB SSD |
| **windows-latest** | 4 | 16 GB | 14 GB SSD |
| **macos-latest** | 3 | 14 GB | 14 GB SSD |
| **macos-13** (Intel) | 3 | 14 GB | 14 GB SSD |

### Optimizaciones Aplicadas

#### 1. NODE_OPTIONS (YA CONFIGURADO)
```yaml
env:
  NODE_OPTIONS: '--max-old-space-size=8192'
```

Esto le da a Node.js **8 GB de heap** (de los 14-16 GB disponibles)

#### 2. Cache de npm (YA CONFIGURADO)
```yaml
- uses: actions/setup-node@v4
  with:
    cache: 'npm'
```

Ahorra RAM al no tener que procesar paquetes ya descargados

### GitHub Actions Larger Runners (De pago)

Si pagas por GitHub Teams/Enterprise:

| Runner | vCPUs | RAM | Costo/min |
|--------|-------|-----|-----------|
| **ubuntu-latest-4-cores** | 4 | 16 GB | $0.008 |
| **ubuntu-latest-8-cores** | 8 | 32 GB | $0.016 |
| **ubuntu-latest-16-cores** | 16 | 64 GB | $0.032 |
| **windows-latest-8-cores** | 8 | 32 GB | $0.032 |
| **macos-latest-large** | 12 | 30 GB | $0.12 |
| **macos-latest-xlarge** | 14 | 30 GB | $0.24 |

Para usarlos (requiere GitHub Teams):
```yaml
runs-on: ubuntu-latest-8-cores  # 32 GB RAM
```

---

## CircleCI - Recursos Disponibles

### Resource Classes Actuales (CONFIGURADO)

| Executor | Resource Class | vCPUs | RAM | Creditos/min |
|----------|----------------|-------|-----|--------------|
| **Linux** | 2xlarge | 16 | 32 GB | ~40 |
| **macOS** | m1.large.gen1 | 8 | 16 GB | ~100 |
| **Windows** | 2xlarge | 16 | 32 GB | ~80 |

**NODE_OPTIONS configurado:** `--max-old-space-size=16384` (16 GB)

### Resource Classes Maximos Disponibles

Si necesitas aun mas:

#### Linux
```yaml
resource_class: 2xlarge+  # 20 vCPUs, 40 GB RAM (~50 creditos/min)
```

#### macOS
```yaml
# m1.large.gen1 es el maximo para M1
# O usar Intel con mas RAM:
resource_class: macos.x86.metal.gen1  # 12 vCPUs, 32 GB RAM (~200 creditos/min)
```

#### Windows
```yaml
# 2xlarge es el maximo para Windows
```

### Optimizaciones Adicionales CircleCI

#### 1. Paralelismo a nivel de workspace
```yaml
parallelism: 4
```

Divide el trabajo en 4 containers (usa 4x recursos)

#### 2. Docker Executor (mas eficiente)
Para algunos pasos que no necesitan maquina completa:
```yaml
docker:
  - image: cimg/node:22.21.1
resource_class: xlarge  # Hasta 8 vCPUs, 16 GB RAM
```

---

## Comparacion de Costos con Mayor RAM

### GitHub Actions

**Repo Publico:**
- Standard runners (16 GB): **GRATIS ilimitado**
- Larger runners (32-64 GB): **NO disponible** (solo para privados)

**Repo Privado con Larger Runners:**
- ubuntu-latest-8-cores (32 GB): ~$10-15 por release
- ubuntu-latest-16-cores (64 GB): ~$20-30 por release

### CircleCI (con 2xlarge = 32 GB RAM)

**Plan Free (30,000 creditos/mes):**
- Por release completo: ~10,000-12,000 creditos
- Releases por mes: **2-3 releases completos**

**Plan Performance ($30/mes = 90,000 creditos):**
- Releases por mes: **7-9 releases completos**

### CircleCI con Recursos Maximos (2xlarge+ = 40 GB RAM)

**Costo por release:**
- ~15,000-18,000 creditos
- Con plan free: **1-2 releases/mes**
- Con plan Performance: **5-6 releases/mes**

---

## Recomendaciones por Escenario

### Escenario 1: Desarrollo Activo (muchos releases)

**Opcion A: GitHub Actions (Standard)**
- RAM: 16 GB
- Costo: **GRATIS** (repo publico)
- Velocidad: Normal
- **RECOMENDADO** si tu repo es publico

**Opcion B: Fast Build**
- Usa workflow release-fast.yml
- Menos uso de RAM (sin minificacion)
- 3-5x mas rapido
- **MEJOR para testing**

### Escenario 2: Releases Ocasionales (calidad maxima)

**CircleCI con 2xlarge (32 GB)**
- Mas rapido que GitHub
- 2-3 releases/mes gratis
- Bueno para releases oficiales

### Escenario 3: Proyecto Privado

**GitHub Larger Runners (32 GB)**
- $10-15 por release
- Integrado con GitHub
- Mas simple que CircleCI

### Escenario 4: Necesitas MUCHA RAM

**Self-hosted runners con tu hardware:**
- Puedes usar toda la RAM que tengas
- Costo: Solo hardware + electricidad
- Maximo control

```yaml
# En workflow:
runs-on: self-hosted
```

Setup en tu servidor:
```bash
# Instalar runner
curl -o actions-runner-linux-x64.tar.gz -L \
  https://github.com/actions/runner/releases/download/v2.311.0/actions-runner-linux-x64-2.311.0.tar.gz
tar xzf ./actions-runner-linux-x64.tar.gz
./config.sh --url https://github.com/OxyHQ/CodeaStudioCode
./run.sh
```

---

## Diagnostico de Problemas de RAM

### Senales de que necesitas mas RAM:

1. **Error: "JavaScript heap out of memory"**
2. **Build se queda colgado** durante compilacion
3. **Proceso killed** sin razon aparente
4. **Swap usage alto** en logs

### Como verificar uso de RAM:

#### GitHub Actions
```yaml
- name: Check memory
  run: free -h  # Linux
  run: vm_stat  # macOS
```

#### CircleCI
Los logs muestran uso de recursos automaticamente

### Soluciones si te quedas sin RAM:

1. **Aumentar NODE_OPTIONS** (ya en 8-16 GB)
2. **Usar Fast Build** (sin minificacion)
3. **Compilar menos plataformas** a la vez
4. **Usar CircleCI 2xlarge+** (40 GB)
5. **Self-hosted runner** con mas RAM

---

## Configuracion Actual vs Maxima

### GitHub Actions (Actual)

```yaml
# Actual (CONFIGURADO)
env:
  NODE_OPTIONS: '--max-old-space-size=8192'  # 8 GB heap
# Runner: ubuntu-latest (16 GB RAM total)
```

**Para aumentar mas:**
- No se puede sin pagar por larger runners
- Ya estamos usando el maximo eficiente (8 GB heap de 16 GB total)

### CircleCI (Actual)

```yaml
# Actual (CONFIGURADO)
resource_class: 2xlarge  # 32 GB RAM
NODE_OPTIONS: "--max-old-space-size=16384"  # 16 GB heap
```

**Para aumentar mas:**
```yaml
# Cambiar a:
resource_class: 2xlarge+  # 40 GB RAM
NODE_OPTIONS: "--max-old-space-size=32768"  # 32 GB heap
```

---

## Resumen de Recomendaciones

| Necesidad | Solucion | RAM | Costo |
|-----------|----------|-----|-------|
| **Desarrollo normal** | GitHub Actions actual | 16 GB | Gratis |
| **Testing rapido** | Fast build workflow | 16 GB | Gratis |
| **Releases oficiales** | CircleCI 2xlarge | 32 GB | ~6K creditos |
| **Maximo rendimiento** | CircleCI 2xlarge+ | 40 GB | ~10K creditos |
| **Sin limites** | Self-hosted | Ilimitada | Hardware |

**Mi recomendacion:** Mantener GitHub Actions actual (gratis) + Fast build para testing. Solo usa CircleCI si necesitas builds mas rapidos ocasionalmente.
