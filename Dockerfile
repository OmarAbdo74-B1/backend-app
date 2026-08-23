FROM node:18-alpine AS Builder
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
FROM node:18-alpine AS Runtime
WORKDIR /app
USER node

COPY --from=Builder /app/node_modules ./node_modules
COPY --chown=node:node . .
EXPOSE 5678
CMD ["node", "server.js"]