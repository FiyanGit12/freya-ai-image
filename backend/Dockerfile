FROM node:20-alpine AS deps
WORKDIR /app

# Sharp butuh build tools native
RUN apk add --no-cache vips-dev python3 make g++

COPY package.json package-lock.json ./
RUN npm ci --omit=dev

# ── Production image ──
FROM node:20-alpine
WORKDIR /app

RUN apk add --no-cache vips

# Copy production node_modules dari deps stage
COPY --from=deps /app/node_modules ./node_modules
COPY src/ ./src/
COPY package.json ./

# Direktori upload & output
RUN mkdir -p src/uploads src/outputs

# Jalankan sebagai non-root (security)
RUN addgroup -S appgroup && adduser -S appuser -G appgroup
RUN chown -R appuser:appgroup /app
USER appuser

EXPOSE 4000
CMD ["node", "src/server.js"]