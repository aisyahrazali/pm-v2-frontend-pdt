# Stage 1: Build Vite app
FROM --platform=$BUILDPLATFORM node:20-alpine AS builder
WORKDIR /app
COPY package.json package-lock.json* ./
RUN npm ci --verbose
COPY . .
RUN npm run build

# Stage 2: Serve with Nginx
FROM nginx:1.29.1-alpine
WORKDIR /usr/share/nginx/html
COPY --from=builder /app/dist .
COPY ./docker/nginx.conf /etc/nginx/nginx.conf
EXPOSE 80
