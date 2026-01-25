# Release en 2 Comandos

## Hacer un Release

```bash
git pull
./release.sh
```

Eso es todo. El script instala todo automáticamente.

## Primera Vez

La primera vez te pedirá autenticación de GitHub. Solo sigue las instrucciones.

## Opciones

```bash
# Version especifica
./release.sh 1.110.0

# Solo Windows
./release.sh 1.110.0 windows

# Solo Linux
./release.sh 1.110.0 linux

# Solo macOS
./release.sh 1.110.0 macos
```

## Lo que hace automáticamente

1. Instala Docker (si no lo tienes)
2. Instala GitHub CLI (si no lo tienes)
3. Te pide autenticación de GitHub (solo primera vez)
4. Build de Docker image (solo primera vez)
5. Compila todas las plataformas
6. Sube todo a GitHub Release
7. Limpia archivos temporales

## Costo

Con droplet de 32GB en DigitalOcean:
- $0.238/hora
- Build completo: ~20 min = $0.08
- Solo pagas cuando está prendido

**Recuerda apagar el droplet después:**
```bash
# Desde web: https://cloud.digitalocean.com/droplets
# O con CLI:
doctl compute droplet-action power-off <droplet-id>
```

## Troubleshooting

### "Permission denied"

```bash
chmod +x release.sh
```

### Rebuild Docker image

```bash
docker rmi codea-builder
./release.sh
```

### Limpiar todo

```bash
rm -rf ../VSCode-*
rm -f CodeaStudioCode-*.{zip,tar.gz}
docker system prune -a
```
