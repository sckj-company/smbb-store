FROM node:20-alpine AS builder
WORKDIR /app
COPY . .
RUN npm install
RUN npx medusa build

FROM node:20-alpine
WORKDIR /app
COPY --from=builder /app/.medusa ./.medusa
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/package.json ./package.json
EXPOSE 9000
CMD ["npx", "medusa", "start"]