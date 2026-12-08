FROM node:22-bookworm-slim AS builder
WORKDIR /app

COPY package*.json ./
RUN npm install --no-audit --no-fund

COPY . .
RUN NODE_ENV=production npx medusa build

RUN cd .medusa/server && npm install --omit=dev --no-audit --no-fund

FROM node:22-bookworm-slim
WORKDIR /app

COPY --from=builder /app/.medusa/server ./

ENV NODE_ENV=production
ENV PORT=5320
EXPOSE 5320

CMD ["npx", "medusa", "start"]