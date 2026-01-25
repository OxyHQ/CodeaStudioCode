#!/bin/bash
set -e

# Iniciar Xvfb en background
Xvfb :99 -screen 0 1024x768x16 &
XVFB_PID=$!
export DISPLAY=:99
sleep 2

# Cleanup function
cleanup() {
	echo "Stopping Xvfb..."
	kill $XVFB_PID 2>/dev/null || true
}
trap cleanup EXIT

# Si se instalaron dependencias npm, configurar wrapper de Inno Setup
if [ -d "node_modules/innosetup/bin" ] && [ -f "node_modules/innosetup/bin/ISCC.exe" ]; then
	# Solo crear wrapper si no existe ya
	if ! grep -q "wine" node_modules/innosetup/bin/ISCC.exe 2>/dev/null; then
		echo "Configurando wrapper de Inno Setup..."
		mv node_modules/innosetup/bin/ISCC.exe node_modules/innosetup/bin/ISCC-original.exe

		cat > node_modules/innosetup/bin/ISCC.exe << 'EOF'
#!/bin/bash
export DISPLAY=:99

args=()
for arg in "$@"; do
	# Convertir paths Unix a Windows, excepto flags que empiezan con /
	if [[ "$arg" == /* ]] && [[ ! "$arg" =~ ^/[A-Z] ]]; then
		winpath=$(winepath -w "$arg" 2>/dev/null)
		if [ -n "$winpath" ]; then
			args+=("$winpath")
		else
			args+=("$arg")
		fi
	else
		args+=("$arg")
	fi
done

cd "$(dirname "$0")"
wine ISCC-original.exe "${args[@]}"
EOF

		chmod +x node_modules/innosetup/bin/ISCC.exe
		echo "Wrapper de Inno Setup configurado"
	fi
fi

# Ejecutar comando del usuario
exec "$@"
