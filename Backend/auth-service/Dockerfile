# Étape 1: Build
FROM node:16-alpine AS builder

WORKDIR /app

# Copie les fichiers de dépendances
COPY package*.json ./

# Installe UNIQUEMENT les dépendances de production
RUN npm ci --only=production && \
    npm cache clean --force

# Copie le code source
COPY . .

# Étape 2: Production
FROM node:16-alpine

# Crée un utilisateur non-root pour la sécurité
RUN addgroup -g 1001 -S nodejs && \
    adduser -S nodejs -u 1001

WORKDIR /app

# Copie les dépendances et le code depuis le builder
COPY --chown=nodejs:nodejs --from=builder /app/node_modules ./node_modules
COPY --chown=nodejs:nodejs --from=builder /app .

# Change vers l'utilisateur non-root
USER nodejs

# Expose le port
EXPOSE 3000

# Démarre l'application directement avec node
CMD ["npm", "start"]