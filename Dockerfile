FROM node:22.23.4-bookworm-slim AS builder
WORKDIR /app

COPY package.json package-lock.json ./
COPY apps/backend/package.json ./apps/backend/package.json
COPY apps/storefront/package.json ./apps/storefront/package.json
RUN npm ci --no-audit --no-fund

COPY . .
RUN npm run build --workspace=@dtc/backend
RUN npm install --prefix apps/backend/.medusa/server --omit=dev --no-audit --no-fund

FROM node:22.23.4-bookworm-slim
WORKDIR /app

COPY --from=builder /app/apps/backend/.medusa/server ./

ENV NODE_ENV=production
ENV PORT=9000
EXPOSE 9000

CMD ["npm", "run", "start"]