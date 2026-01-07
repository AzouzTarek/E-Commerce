# ===============================
# 1️⃣ BUILD STAGE
# ===============================
FROM node:16-alpine AS builder

# Crée un répertoire pour l'application
WORKDIR /app

# Copie uniquement les fichiers de dépendances pour bénéficier du cache Docker
COPY package*.json ./

# Installe toutes les dépendances (prod + dev pour build)
RUN npm install

# Copie le reste du code
COPY . .

# Build si nécessaire (ex: pour un front React, Next.js ou TypeScript)
# RUN npm run build

# ===============================
# 2️⃣ RUNTIME STAGE (ULTRA LÉGER)
# ===============================
FROM node:16-alpine AS runtime

WORKDIR /app

# Copier uniquement les fichiers nécessaires depuis le build stage
COPY --from=builder /app ./

# Installer seulement les dépendances de production (optionnel)
RUN npm prune --production

# Expose le port que le service va utiliser
EXPOSE 3002

# Démarre le service
CMD ["npm", "start"]
