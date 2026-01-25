#!/bin/bash
# Script para crear un nuevo release de Codea Studio Code

set -e

# Colores para output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

echo -e "${BLUE}========================================${NC}"
echo -e "${BLUE}  Codea Studio Code - Release Tool     ${NC}"
echo -e "${BLUE}========================================${NC}"
echo ""

# Verificar que estamos en main
CURRENT_BRANCH=$(git rev-parse --abbrev-ref HEAD)
if [ "$CURRENT_BRANCH" != "main" ]; then
	echo -e "${YELLOW}Warning: You are not on the main branch (current: $CURRENT_BRANCH)${NC}"
	read -p "Do you want to continue anyway? (y/N) " -n 1 -r
	echo
	if [[ ! $REPLY =~ ^[Yy]$ ]]; then
		echo -e "${RED}Aborted${NC}"
		exit 1
	fi
fi

# Verificar que no hay cambios sin commitear
if [[ -n $(git status -s) ]]; then
	echo -e "${RED}Error: You have uncommitted changes${NC}"
	echo "Please commit or stash your changes before creating a release"
	git status -s
	exit 1
fi

# Obtener la version actual del package.json
CURRENT_VERSION=$(node -p "require('./package.json').version")
echo -e "${BLUE}Current version: ${YELLOW}$CURRENT_VERSION${NC}"
echo ""

# Preguntar por la nueva version
echo -e "${GREEN}Enter new version number (or press Enter to use current):${NC}"
read -p "Version: " NEW_VERSION

if [ -z "$NEW_VERSION" ]; then
	NEW_VERSION=$CURRENT_VERSION
	echo -e "${YELLOW}Using current version: $NEW_VERSION${NC}"
fi

# Validar formato de version
if ! [[ $NEW_VERSION =~ ^[0-9]+\.[0-9]+\.[0-9]+$ ]]; then
	echo -e "${RED}Error: Invalid version format. Use X.Y.Z (e.g., 1.0.0)${NC}"
	exit 1
fi

TAG="v$NEW_VERSION"

echo ""
echo -e "${BLUE}========================================${NC}"
echo -e "${GREEN}Creating release: ${YELLOW}$TAG${NC}"
echo -e "${BLUE}========================================${NC}"
echo ""

# Verificar si el tag ya existe
if git rev-parse "$TAG" >/dev/null 2>&1; then
	echo -e "${RED}Error: Tag $TAG already exists${NC}"
	exit 1
fi

# Actualizar version en package.json si es diferente
if [ "$NEW_VERSION" != "$CURRENT_VERSION" ]; then
	echo -e "${BLUE}Updating package.json version...${NC}"
	npm version $NEW_VERSION --no-git-tag-version
	git add package.json package-lock.json
	git commit -m "chore: bump version to $NEW_VERSION"
fi

# Obtener los ultimos cambios para el changelog
echo ""
echo -e "${BLUE}Recent commits:${NC}"
git log --oneline -10
echo ""

# Crear el tag
echo -e "${BLUE}Creating tag $TAG...${NC}"
git tag -a "$TAG" -m "Release $NEW_VERSION"

# Preguntar si quiere hacer push
echo ""
echo -e "${GREEN}Ready to push changes and trigger release workflow${NC}"
read -p "Push to GitHub now? (y/N) " -n 1 -r
echo

if [[ $REPLY =~ ^[Yy]$ ]]; then
	echo -e "${BLUE}Pushing to GitHub...${NC}"

	# Push commits si los hay
	if [ "$NEW_VERSION" != "$CURRENT_VERSION" ]; then
		git push origin $CURRENT_BRANCH
	fi

	# Push tag
	git push origin "$TAG"

	echo ""
	echo -e "${GREEN}========================================${NC}"
	echo -e "${GREEN}  Release created successfully!        ${NC}"
	echo -e "${GREEN}========================================${NC}"
	echo ""
	echo -e "${BLUE}Tag:${NC} $TAG"
	echo -e "${BLUE}GitHub Actions:${NC} https://github.com/$(git config --get remote.origin.url | sed 's/.*github.com[:/]\(.*\).git/\1/')/actions"
	echo ""
	echo -e "${YELLOW}The build process will take approximately 15-30 minutes${NC}"
	echo -e "${YELLOW}Binaries will be available at:${NC}"
	echo -e "${BLUE}https://github.com/$(git config --get remote.origin.url | sed 's/.*github.com[:/]\(.*\).git/\1/')/releases/tag/$TAG${NC}"
	echo ""
else
	echo ""
	echo -e "${YELLOW}Tag created locally but not pushed${NC}"
	echo -e "${BLUE}To push later, run:${NC}"
	echo -e "  ${GREEN}git push origin $CURRENT_BRANCH${NC}"
	echo -e "  ${GREEN}git push origin $TAG${NC}"
	echo ""
	echo -e "${BLUE}To delete the tag locally:${NC}"
	echo -e "  ${GREEN}git tag -d $TAG${NC}"
fi
