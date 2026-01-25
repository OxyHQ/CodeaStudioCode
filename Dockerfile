FROM ubuntu:22.04

# Evitar prompts interactivos
ENV DEBIAN_FRONTEND=noninteractive
ENV DISPLAY=:99

# Instalar dependencias base
RUN apt-get update && apt-get install -y \
    build-essential \
    pkg-config \
    libx11-dev \
    libx11-xcb-dev \
    libxkbfile-dev \
    libsecret-1-dev \
    libkrb5-dev \
    git \
    curl \
    wget \
    zip \
    unzip \
    p7zip-full \
    xvfb \
    wine \
    wine64 \
    wine32 \
    ca-certificates \
    gnupg \
    && rm -rf /var/lib/apt/lists/*

# Instalar Node.js 22
RUN curl -fsSL https://deb.nodesource.com/setup_22.x | bash - \
    && apt-get install -y nodejs \
    && rm -rf /var/lib/apt/lists/*

# Instalar GitHub CLI
RUN curl -fsSL https://cli.github.com/packages/githubcli-archive-keyring.gpg | \
    dd of=/usr/share/keyrings/githubcli-archive-keyring.gpg \
    && chmod go+r /usr/share/keyrings/githubcli-archive-keyring.gpg \
    && echo "deb [arch=$(dpkg --print-architecture) signed-by=/usr/share/keyrings/githubcli-archive-keyring.gpg] https://cli.github.com/packages stable main" | \
    tee /etc/apt/sources.list.d/github-cli.list > /dev/null \
    && apt-get update \
    && apt-get install -y gh \
    && rm -rf /var/lib/apt/lists/*

# Configurar Wine
RUN dpkg --add-architecture i386 \
    && apt-get update \
    && apt-get install -y wine32 \
    && rm -rf /var/lib/apt/lists/*

# Descargar e instalar Inno Setup
RUN mkdir -p /tmp/innosetup \
    && cd /tmp/innosetup \
    && wget -q https://jrsoftware.org/download.php/is.exe -O innosetup.exe \
    && Xvfb :99 -screen 0 1024x768x16 & \
    sleep 2 \
    && wine innosetup.exe /VERYSILENT /SUPPRESSMSGBOXES \
    && sleep 5 \
    && killall Xvfb || true \
    && rm -rf /tmp/innosetup

# Configurar directorio de trabajo
WORKDIR /workspace

# Configurar NODE_OPTIONS para 30GB RAM (ajusta segun tu sistema)
ENV NODE_OPTIONS="--max-old-space-size=30720"

# Script de inicio que configura Xvfb y el wrapper de Inno Setup
COPY docker-entrypoint.sh /usr/local/bin/
RUN chmod +x /usr/local/bin/docker-entrypoint.sh

ENTRYPOINT ["/usr/local/bin/docker-entrypoint.sh"]
CMD ["/bin/bash"]
