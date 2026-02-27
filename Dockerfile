# Multi-stage build for Collaborative Text Editor
# Stage 1: Build frontend
FROM node:18-alpine AS frontend-builder

WORKDIR /app

# Copy package files
COPY package*.json ./
COPY tsconfig*.json ./
COPY vite.config.ts ./
COPY postcss.config.js ./
COPY tailwind.config.js ./
COPY index.html ./

# Install dependencies
RUN npm install

# Copy source code
COPY src ./src
COPY public ./public

# Build frontend
RUN npm run build

# Stage 2: Build server
FROM node:18-alpine AS server-builder

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install production dependencies only
RUN npm install --omit=dev

# Stage 3: Production runtime
FROM node:18-alpine

WORKDIR /app

# Install dumb-init to handle signals properly
RUN apk add --no-cache dumb-init

# Copy production dependencies from server-builder
COPY --from=server-builder /app/node_modules ./node_modules
COPY --from=server-builder /app/package*.json ./

# Copy built frontend from frontend-builder
COPY --from=frontend-builder /app/dist ./dist

# Copy server files
COPY src/server ./src/server

# Create non-root user for security
RUN addgroup -g 1001 -S nodejs && adduser -S nodejs -u 1001

# Change ownership of files
RUN chown -R nodejs:nodejs /app

USER nodejs

# Expose ports
EXPOSE 5173 1234

# Health check
HEALTHCHECK --interval=30s --timeout=10s --start-period=5s --retries=3 \
  CMD node -e "require('http').get('http://localhost:5173', (r) => {if (r.statusCode !== 200) throw new Error(r.statusCode)})" || exit 1

# Use dumb-init to run both processes
ENTRYPOINT ["dumb-init", "--"]

# Default command - runs both server and frontend
CMD ["sh", "-c", "node src/server/server.js & npm run dev -- --host 0.0.0.0"]
