#!/bin/bash
#---------------------------------------------------------------------------------------------
#  Codea by Oxy. Built to be open, shared, and pushed forward together.
#  Licensed under the MIT License. See License.txt in the project root for license information.
#---------------------------------------------------------------------------------------------
# Icon Generation Script
# Converts source PNG files to various icon formats needed by the application

set -e

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

# Check for ImageMagick
if ! command -v convert &> /dev/null; then
    echo "Error: ImageMagick is required. Install with: sudo apt install imagemagick"
    exit 1
fi

# Check for icnsutils (for macOS icons)
if ! command -v png2icns &> /dev/null; then
    echo "Warning: icnsutils not found. macOS .icns generation will be skipped."
    echo "Install with: sudo apt install icnsutils"
    HAS_ICNS=false
else
    HAS_ICNS=true
fi

# Function to generate icons for a brand
generate_icons() {
    local brand=$1
    local source_png=$2
    local output_dir="${SCRIPT_DIR}/${brand}/generated"

    if [ ! -f "$source_png" ]; then
        echo "Error: Source file not found: $source_png"
        return 1
    fi

    echo "Generating icons for ${brand}..."
    mkdir -p "$output_dir"

    # Generate various PNG sizes
    echo "  Creating PNG sizes..."
    for size in 16 24 32 48 64 70 128 150 192 256 310 512 1024; do
        convert "$source_png" -resize ${size}x${size} "${output_dir}/${brand}-${size}.png"
    done

    # Generate Windows .ico file (multi-resolution)
    echo "  Creating Windows .ico..."
    convert "$source_png" \
        \( -clone 0 -resize 16x16 \) \
        \( -clone 0 -resize 24x24 \) \
        \( -clone 0 -resize 32x32 \) \
        \( -clone 0 -resize 48x48 \) \
        \( -clone 0 -resize 64x64 \) \
        \( -clone 0 -resize 128x128 \) \
        \( -clone 0 -resize 256x256 \) \
        -delete 0 \
        "${output_dir}/${brand}.ico"

    # Generate macOS .icns file
    if [ "$HAS_ICNS" = true ]; then
        echo "  Creating macOS .icns..."
        # png2icns requires specific sizes: 16, 32, 48, 128, 256, 512, 1024
        local icns_tmp="${output_dir}/icns_tmp"
        mkdir -p "$icns_tmp"
        for size in 16 32 48 128 256 512 1024; do
            convert "$source_png" -resize ${size}x${size} "${icns_tmp}/icon_${size}x${size}.png"
        done
        png2icns "${output_dir}/${brand}.icns" \
            "${icns_tmp}/icon_16x16.png" \
            "${icns_tmp}/icon_32x32.png" \
            "${icns_tmp}/icon_48x48.png" \
            "${icns_tmp}/icon_128x128.png" \
            "${icns_tmp}/icon_256x256.png" \
            "${icns_tmp}/icon_512x512.png" \
            "${icns_tmp}/icon_1024x1024.png" 2>/dev/null || echo "    Warning: Some icns sizes may not be supported"
        rm -rf "$icns_tmp"
    fi

    # Generate favicon.ico (smaller multi-resolution for web)
    echo "  Creating favicon.ico..."
    convert "$source_png" \
        \( -clone 0 -resize 16x16 \) \
        \( -clone 0 -resize 32x32 \) \
        \( -clone 0 -resize 48x48 \) \
        -delete 0 \
        "${output_dir}/favicon.ico"

    echo "  Done! Icons generated in: ${output_dir}"
}

# Generate icons for each brand
echo "=== Codea Studio Code Icon Generation ==="
echo ""

# Codea (main app branding)
if [ -f "${SCRIPT_DIR}/codea/source/codea-logo.png" ]; then
    generate_icons "codea" "${SCRIPT_DIR}/codea/source/codea-logo.png"
else
    echo "Skipping Codea - source not found"
fi

echo ""

# Oxy (authentication/ecosystem)
if [ -f "${SCRIPT_DIR}/oxy/source/oxy-logo.png" ]; then
    generate_icons "oxy" "${SCRIPT_DIR}/oxy/source/oxy-logo.png"
else
    echo "Skipping Oxy - source not found"
fi

echo ""

# Alia (AI branding)
if [ -f "${SCRIPT_DIR}/alia/source/alia-logo.png" ]; then
    generate_icons "alia" "${SCRIPT_DIR}/alia/source/alia-logo.png"
else
    echo "Skipping Alia - source not found"
fi

echo ""
echo "=== Icon generation complete ==="
echo ""
echo "To apply the icons to the app, run:"
echo "  ./apply-icons.sh"
