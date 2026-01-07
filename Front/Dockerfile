# ======================
# Étape 1 : Dépendances
# ======================
FROM node:20-alpine AS deps

WORKDIR /app

COPY package.json package-lock.json ./

# Installer UNIQUEMENT les deps nécessaires
RUN npm ci --omit=dev \
 && npm cache clean --force


# ======================
# Étape 2 : Build
# ======================
FROM node:20-alpine AS builder

WORKDIR /app

# Réutiliser node_modules (rapide + fiable)
COPY --from=deps /app/node_modules ./node_modules
COPY . .

RUN npm run build


# ======================
# Étape 3 : Runtime
# ======================
FROM node:20-alpine AS runner

WORKDIR /app

ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
ENV PORT=3000

RUN addgroup -g 1001 -S nodejs \
 && adduser -S nextjs -u 1001

# Fichiers nécessaires à l’exécution
COPY --from=builder --chown=nextjs:nodejs /app/next.config.* ./
COPY --from=builder --chown=nextjs:nodejs /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next ./.next
COPY --from=builder --chown=nextjs:nodejs /app/package.json ./package.json
COPY --from=deps    --chown=nextjs:nodejs /app/node_modules ./node_modules

USER nextjs

EXPOSE 3000

CMD ["npm", "start"]
