#!/bin/bash
set -e

VERSION=${1:-$(node -p "require('./package.json').version")}
PLATFORMS=${2:-"all"}

echo "========================================="
echo "Codea Studio Code Release Builder"
echo "========================================="
echo "Version: ${VERSION}"
echo "Platforms: ${PLATFORMS}"
echo ""

# Auto-install Docker if not present
if ! command -v docker &>/dev/null; then
	echo ">>> Docker not found. Installing..."
	curl -fsSL https://get.docker.com | sh
	echo ">>> Docker installed successfully"
fi

# Auto-install GitHub CLI if not present
if ! command -v gh &>/dev/null; then
	echo ">>> GitHub CLI not found. Installing..."
	type -p curl >/dev/null || (sudo apt update && sudo apt install curl -y)
	curl -fsSL https://cli.github.com/packages/githubcli-archive-keyring.gpg | sudo dd of=/usr/share/keyrings/githubcli-archive-keyring.gpg
	sudo chmod go+r /usr/share/keyrings/githubcli-archive-keyring.gpg
	echo "deb [arch=$(dpkg --print-architecture) signed-by=/usr/share/keyrings/githubcli-archive-keyring.gpg] https://cli.github.com/packages stable main" | sudo tee /etc/apt/sources.list.d/github-cli.list > /dev/null
	sudo apt update
	sudo apt install gh -y
	echo ">>> GitHub CLI installed successfully"
fi

# Check gh authentication
if ! gh auth status &>/dev/null; then
	echo ""
	echo "========================================="
	echo "GitHub CLI needs authentication"
	echo "========================================="
	echo ""
	gh auth login

	# Set default repo
	gh repo set-default OxyHQ/CodeaStudioCode
fi

# Build Docker image if not exists
if ! docker images | grep -q "codea-builder"; then
	echo ""
	echo ">>> Building Docker image (first time only, ~10 min)..."
	docker build -t codea-builder .
	echo ">>> Docker image built successfully"
fi

# Run build inside Docker
echo ""
echo ">>> Starting Docker build container..."
docker run --rm \
	-v "$(pwd):/workspace" \
	-e GITHUB_TOKEN="${GITHUB_TOKEN}" \
	codea-builder \
	bash -c "
set -e

echo '>>> Installing dependencies...'
npm ci

echo ''
echo '>>> Compiling base code...'
npm run compile-build
npm run compile-extensions-build
npm run minify-vscode

# Function for build and upload
build_and_upload() {
	local platform=\$1
	local gulp_task=\$2
	local file_pattern=\$3
	local file_ext=\$4

	echo ''
	echo '========================================='
	echo \">>> Building \${platform}...\"
	echo '========================================='

	npm run gulp -- \${gulp_task} || true

	# Find output directory
	local output_dir=\$(find .. -maxdepth 1 -type d -name \"VSCode-*\" | grep -E \"\${file_pattern}\" | head -1)

	if [ -d \"\${output_dir}\" ]; then
		cd \"\${output_dir}\"
		local filename=\"CodeaStudioCode-\${platform}-v${VERSION}.\${file_ext}\"

		if [ \"\${file_ext}\" = \"zip\" ]; then
			zip -r \"/workspace/\${filename}\" *
		else
			tar czf \"/workspace/\${filename}\" *
		fi

		echo \">>> \${platform} compiled: \$(du -h /workspace/\${filename} | cut -f1)\"
		cd /workspace

		# Upload to GitHub
		if ! gh release view v${VERSION} &>/dev/null; then
			gh release create v${VERSION} \
				--title \"Codea Studio Code ${VERSION}\" \
				--notes \"Release ${VERSION}\" \
				--prerelease \
				\"\${filename}\"
		else
			gh release upload v${VERSION} \"\${filename}\" --clobber
		fi

		echo \">>> \${platform} uploaded to GitHub\"
		rm -rf \"\${output_dir}\"
		rm -f \"/workspace/\${filename}\"
	else
		echo \">>> WARNING: \${platform} build not found\"
	fi
}

# Build according to selected platforms
case \"${PLATFORMS}\" in
	all)
		build_and_upload 'win32-arm64' 'vscode-win32-arm64-min' 'win32-arm64' 'zip'
		build_and_upload 'win32-x64' 'vscode-win32-x64-min' 'win32-x64' 'zip'
		build_and_upload 'linux-x64' 'vscode-linux-x64-min' 'linux-x64' 'tar.gz'
		build_and_upload 'linux-arm64' 'vscode-linux-arm64-min' 'linux-arm64' 'tar.gz'
		build_and_upload 'darwin-arm64' 'vscode-darwin-arm64-min' 'darwin-arm64' 'tar.gz'
		;;
	windows)
		build_and_upload 'win32-arm64' 'vscode-win32-arm64-min' 'win32-arm64' 'zip'
		build_and_upload 'win32-x64' 'vscode-win32-x64-min' 'win32-x64' 'zip'
		;;
	linux)
		build_and_upload 'linux-x64' 'vscode-linux-x64-min' 'linux-x64' 'tar.gz'
		build_and_upload 'linux-arm64' 'vscode-linux-arm64-min' 'linux-arm64' 'tar.gz'
		;;
	macos)
		build_and_upload 'darwin-arm64' 'vscode-darwin-arm64-min' 'darwin-arm64' 'tar.gz'
		;;
	*)
		echo \"ERROR: Invalid platform. Use: all, windows, linux, macos\"
		exit 1
		;;
esac

echo ''
echo '========================================='
echo '>>> Release complete!'
echo '========================================='
"

echo ""
echo "========================================="
echo ">>> DONE!"
echo "========================================="
echo ""
echo "Release URL: https://github.com/OxyHQ/CodeaStudioCode/releases/tag/v${VERSION}"
echo ""
echo "To turn off droplet and save money:"
echo "  doctl compute droplet-action power-off <droplet-id>"
echo "  or use DigitalOcean web interface"
echo ""
