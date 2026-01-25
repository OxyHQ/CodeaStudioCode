#!/bin/bash
#---------------------------------------------------------------------------------------------
#  Codea by Oxy. Built to be open, shared, and pushed forward together.
#  Licensed under the MIT License. See License.txt in the project root for license information.
#---------------------------------------------------------------------------------------------
# Apply Icons Script
# Copies generated icons to their correct locations in the app

set -e

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
ROOT_DIR="$(dirname "$SCRIPT_DIR")"

CODEA_ICONS="${SCRIPT_DIR}/codea/generated"
OXY_ICONS="${SCRIPT_DIR}/oxy/generated"
ALIA_ICONS="${SCRIPT_DIR}/alia/generated"

# Check if icons have been generated
if [ ! -d "$CODEA_ICONS" ]; then
    echo "Error: Codea icons not generated. Run ./generate-icons.sh first"
    exit 1
fi

echo "=== Applying Codea Icons to App Resources ==="
echo ""

# Windows icons
echo "Applying Windows icons..."
cp "${CODEA_ICONS}/codea.ico" "${ROOT_DIR}/resources/win32/code.ico"
cp "${CODEA_ICONS}/codea-70.png" "${ROOT_DIR}/resources/win32/code_70x70.png"
cp "${CODEA_ICONS}/codea-150.png" "${ROOT_DIR}/resources/win32/code_150x150.png"

# Linux icons
echo "Applying Linux icons..."
cp "${CODEA_ICONS}/codea-512.png" "${ROOT_DIR}/resources/linux/code.png"
cp "${CODEA_ICONS}/codea-1024.png" "${ROOT_DIR}/resources/linux/code.png" 2>/dev/null || true

# macOS icons
if [ -f "${CODEA_ICONS}/codea.icns" ]; then
    echo "Applying macOS icons..."
    cp "${CODEA_ICONS}/codea.icns" "${ROOT_DIR}/resources/darwin/code.icns"
else
    echo "Skipping macOS icons (.icns not generated)"
fi

# Server/web icons
echo "Applying server/web icons..."
cp "${CODEA_ICONS}/favicon.ico" "${ROOT_DIR}/resources/server/favicon.ico"
cp "${CODEA_ICONS}/codea-192.png" "${ROOT_DIR}/resources/server/code-192.png"
cp "${CODEA_ICONS}/codea-512.png" "${ROOT_DIR}/resources/server/code-512.png"

# Oxy authentication extension icon
if [ -d "$OXY_ICONS" ]; then
    echo ""
    echo "=== Applying Oxy Icons ==="
    if [ -f "${OXY_ICONS}/oxy-1024.png" ]; then
        cp "${OXY_ICONS}/oxy-1024.png" "${ROOT_DIR}/extensions/oxy-authentication/media/icon.png"
        echo "Applied Oxy icon to oxy-authentication extension"
    fi
fi

# Alia AI extension icon (if installed)
if [ -d "$ALIA_ICONS" ]; then
    echo ""
    echo "=== Applying Alia Icons ==="
    ALIA_EXT="${ROOT_DIR}/.build/builtInExtensions/Oxy.alia-codea/resources"
    if [ -d "$ALIA_EXT" ]; then
        cp "${ALIA_ICONS}/alia-1024.png" "${ALIA_EXT}/alia-logo.png" 2>/dev/null || true
        echo "Applied Alia icon to alia-codea extension"
    else
        echo "Alia extension not found in .build, skipping"
    fi
fi

echo ""
echo "=== Icon application complete ==="
echo ""
echo "Remember to rebuild the app to see the changes:"
echo "  yarn run gulp compile"
