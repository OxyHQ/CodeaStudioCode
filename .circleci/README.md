# CircleCI Setup for Codea Studio Code

## Configuracion Inicial (5 minutos)

### 1. Crear cuenta en CircleCI

1. Ve a [https://circleci.com/signup/](https://circleci.com/signup/)
2. Click en "Sign Up with GitHub"
3. Autoriza CircleCI a acceder a tu cuenta de GitHub

### 2. Agregar el proyecto

1. En CircleCI dashboard, click en "Projects"
2. Busca "CodeaStudioCode" en la lista
3. Click en "Set Up Project"
4. Selecciona "Use Existing Config" (ya tenemos .circleci/config.yml)
5. Click en "Start Building"

### 3. Configurar variables de entorno

Para que CircleCI pueda crear releases en GitHub, necesitas un token:

1. Genera un GitHub Personal Access Token:
   - Ve a: https://github.com/settings/tokens
   - Click en "Generate new token (classic)"
   - Nombre: "CircleCI Release"
   - Permisos: Marca "repo" (todos los sub-items)
   - Click en "Generate token"
   - COPIA EL TOKEN (solo se muestra una vez)

2. Agrega el token a CircleCI:
   - En CircleCI, ve a tu proyecto
   - Click en "Project Settings"
   - Click en "Environment Variables"
   - Click en "Add Environment Variable"
   - Name: `GITHUB_TOKEN`
   - Value: [pega el token que copiaste]
   - Click en "Add Variable"

## Como crear un release

### Opcion 1: Usando el script

```bash
./scripts/create-release.sh
```

### Opcion 2: Manual

```bash
# Crear tag
git tag -a v1.109.0 -m "Release 1.109.0"

# Push tag (esto dispara CircleCI)
git push origin v1.109.0
```

## Que pasa despues

1. CircleCI detecta el tag automaticamente
2. Compila en paralelo:
   - Linux (x64 y ARM64)
   - Windows (x64 y ARM64)
   - macOS (x64 y ARM64)
3. Crea el release en GitHub
4. Sube todos los ejecutables

## Monitorear el progreso

1. Ve a: https://app.circleci.com/pipelines/github/OxyHQ/CodeaStudioCode
2. Click en el workflow "release"
3. Observa el progreso en tiempo real

## Comparacion CircleCI vs GitHub Actions

| Aspecto | CircleCI | GitHub Actions |
|---------|----------|----------------|
| Velocidad | Mas rapido | Normal |
| Recursos | Mejores runners | Standard |
| Gratis/mes | 30,000 creditos (~6,000 min) | Ilimitado (repos publicos) |
| Configuracion | Mas compleja | Mas simple |
| Integracion | Externa | Nativa GitHub |

## Recomendacion

- **Si tu repo es publico**: Usa GitHub Actions (ya configurado, mas simple, gratis ilimitado)
- **Si tu repo es privado**: Considera CircleCI (mejor rendimiento)
- **Puedes usar ambos**: No hay problema en tener los dos configurados

## Costos CircleCI

**Plan Free:**
- 30,000 creditos/mes
- Linux: ~10 creditos/minuto
- macOS: ~50 creditos/minuto
- Windows: ~20 creditos/minuto

**Estimado por release:**
- ~600-800 creditos por release completo
- ~35-40 releases gratis/mes

## Troubleshooting

### El workflow no se dispara

- Verifica que el tag tenga formato `v1.2.3`
- Asegúrate de que CircleCI este siguiendo el proyecto

### Falla al crear el release en GitHub

- Verifica que GITHUB_TOKEN este configurado en CircleCI
- El token debe tener permisos de "repo"

### Build falla en alguna plataforma

- Revisa los logs en CircleCI
- Prueba localmente: `npm run compile-build`

## Comandos utiles

```bash
# Ver status del ultimo build
gh run list --limit 1

# Cancelar un build
# (hazlo desde la UI de CircleCI)

# Ver creditos restantes
# (en CircleCI dashboard -> Plan)
```

## Para desactivar CircleCI

Si decides usar solo GitHub Actions:

1. Ve a CircleCI project settings
2. Click en "Stop Building"
3. Elimina `.circleci/config.yml`

O viceversa, para desactivar GitHub Actions:

```bash
# Renombrar workflows de GitHub
mv .github/workflows/release.yml .github/workflows/release.yml.disabled
```

## Mas informacion

- [CircleCI Docs](https://circleci.com/docs/)
- [Configuracion de runners](https://circleci.com/docs/executor-intro/)
- [Optimizacion de builds](https://circleci.com/docs/optimization/)
