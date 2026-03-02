FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci

COPY . .
RUN npm run build

FROM node:20-alpine
WORKDIR /app
ENV NODE_ENV=production

COPY --from=builder /app/package*.json ./
RUN npm ci --omit=dev

COPY --from=builder /app/.next ./.next
COPY --from=builder /app/public ./public

# next.config.js/ts가 있으면 복사, 없으면 그냥 무시하려면
# (Dockerfile에서는 쉘 리다이렉트 못 쓰니까) 아래처럼 "파일이 있다"는 전제만 두자.
# next.config가 없다면 이 줄은 지워도 됨.
COPY --from=builder /app/next.config.* ./

EXPOSE 3001
CMD ["npm", "run", "start"]