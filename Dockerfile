FROM node:24-bookworm-slim AS dependencies
WORKDIR /app
COPY package.json package-lock.json ./
COPY apps/api/package.json apps/api/
COPY apps/web/package.json apps/web/
COPY packages/contracts/package.json packages/contracts/
RUN npm ci --no-audit --no-fund

FROM dependencies AS build-api
COPY packages/contracts packages/contracts
COPY apps/api apps/api
RUN npm run build:contracts && npm run build -w @propexit/api

FROM dependencies AS build-web
ENV NEXT_TELEMETRY_DISABLED=1
COPY packages/contracts packages/contracts
COPY apps/web apps/web
RUN npm run build:contracts && npm run build -w @propexit/web

FROM node:24-bookworm-slim AS api
WORKDIR /app
ENV NODE_ENV=production
COPY --chown=node:node --from=build-api /app/node_modules ./node_modules
COPY --chown=node:node --from=build-api /app/apps/api ./apps/api
COPY --chown=node:node --from=build-api /app/packages/contracts ./packages/contracts
USER node
EXPOSE 3000
CMD ["node", "apps/api/dist/main.js"]

FROM node:24-bookworm-slim AS web
WORKDIR /app
ENV NODE_ENV=production NEXT_TELEMETRY_DISABLED=1 HOSTNAME=0.0.0.0
COPY --chown=node:node --from=build-web /app/apps/web/.next/standalone ./
COPY --chown=node:node --from=build-web /app/apps/web/.next/static ./apps/web/.next/static
COPY --chown=node:node --from=build-web /app/apps/web/public ./apps/web/public
USER node
EXPOSE 3000
CMD ["node", "apps/web/server.js"]
