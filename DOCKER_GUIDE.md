# Docker Deployment Guide

This guide explains how to build and deploy the Collaborative Text Editor using Docker.

## Files Included

- **Dockerfile** - Combined multi-stage build (optional, for all-in-one setup)
- **Dockerfile.frontend** - Frontend (React + Vite + Nginx)
- **Dockerfile.server** - WebSocket server (Node.js)
- **docker-compose.yml** - Multi-container orchestration
- **nginx.conf** - Nginx reverse proxy configuration
- **.dockerignore** - Files to exclude from Docker build

## Prerequisites

- Docker 20.10+
- Docker Compose 2.0+
- Git

## Quick Start with Docker Compose

The easiest way to get everything running:

```bash
# Clone or navigate to project directory
cd task-13

# Build all images
docker-compose build

# Start all services
docker-compose up -d

# Check status
docker-compose ps

# View logs
docker-compose logs -f

# Stop services
docker-compose down
```

Access the application at:
- Frontend: http://localhost:5173
- Server: ws://localhost:1234
- Health Check: http://localhost/health

## Individual Docker Builds

### Build Frontend Image

```bash
docker build -f Dockerfile.frontend -t collab-editor-frontend .
docker run -p 5173:5173 -e VITE_WS_URL=ws://localhost:1234 collab-editor-frontend
```

### Build Server Image

```bash
docker build -f Dockerfile.server -t collab-editor-server .
docker run -p 1234:1234 collab-editor-server
```

### Build All-in-One Image

```bash
docker build -f Dockerfile -t collab-editor .
docker run -p 5173:5173 -p 1234:1234 collab-editor
```

## Production Deployment

### Environment Variables

Create a `.env` file for production settings:

```bash
# Frontend
VITE_WS_URL=wss://your-domain.com/ws
VITE_API_URL=https://your-domain.com

# Server
NODE_ENV=production
PORT=1234
```

### Docker Compose Production

```bash
# Build for production
docker-compose -f docker-compose.prod.yml build

# Start services
docker-compose -f docker-compose.prod.yml up -d

# View real-time logs
docker-compose logs -f --tail=50

# Stop services gracefully
docker-compose down

# Remove all volumes and data
docker-compose down -v
```

### Kubernetes Deployment (Optional)

Create `k8s/deployment.yaml`:

```yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: collab-editor-frontend
spec:
  replicas: 2
  selector:
    matchLabels:
      app: collab-editor-frontend
  template:
    metadata:
      labels:
        app: collab-editor-frontend
    spec:
      containers:
      - name: frontend
        image: collab-editor-frontend:latest
        ports:
        - containerPort: 5173
        env:
        - name: VITE_WS_URL
          value: "wss://your-domain.com/ws"
        livenessProbe:
          httpGet:
            path: /
            port: 5173
          initialDelaySeconds: 10
          periodSeconds: 30
---
apiVersion: apps/v1
kind: Deployment
metadata:
  name: collab-editor-server
spec:
  replicas: 2
  selector:
    matchLabels:
      app: collab-editor-server
  template:
    metadata:
      labels:
        app: collab-editor-server
    spec:
      containers:
      - name: server
        image: collab-editor-server:latest
        ports:
        - containerPort: 1234
        env:
        - name: NODE_ENV
          value: "production"
        livenessProbe:
          tcpSocket:
            port: 1234
          initialDelaySeconds: 10
          periodSeconds: 30
```

Deploy with:

```bash
kubectl apply -f k8s/deployment.yaml
```

## Useful Docker Commands

### View Running Containers

```bash
docker ps
docker-compose ps
```

### View Logs

```bash
# All services
docker-compose logs

# Specific service
docker-compose logs -f server
docker-compose logs -f frontend

# Last 50 lines with follow
docker-compose logs -f --tail=50
```

### Execute Commands in Container

```bash
# Frontend
docker exec -it collab-editor-frontend sh

# Server
docker exec -it collab-editor-server sh
```

### Clean Up

```bash
# Stop services
docker-compose stop

# Remove stopped containers
docker-compose rm

# Remove images
docker rmi collab-editor-frontend collab-editor-server

# Remove everything (careful!)
docker-compose down -v
```

### Monitor Resources

```bash
# Real-time resource usage
docker stats

# Specific container
docker stats collab-editor-server collab-editor-frontend
```

## Troubleshooting

### Port Already in Use

```bash
# Find process using port
netstat -tuln | grep 5173
netstat -tuln | grep 1234

# Kill process
lsof -ti:5173 | xargs kill -9
lsof -ti:1234 | xargs kill -9
```

### Build Fails

```bash
# Clear build cache
docker-compose build --no-cache

# Check Docker resources
docker system df
docker system prune -a  # Remove unused resources
```

### Container Won't Start

```bash
# Check logs
docker-compose logs server
docker-compose logs frontend

# Validate configuration
docker-compose config

# Test connectivity
docker-compose up -d
docker exec collab-editor-server curl http://server:1234/health
```

### Memory Issues

Edit `docker-compose.yml` to add resource limits:

```yaml
services:
  frontend:
    # ...
    deploy:
      resources:
        limits:
          cpus: '1'
          memory: 512M
        reservations:
          cpus: '0.5'
          memory: 256M
```

## Security Best Practices

1. **Use Non-root User** - Both Dockerfiles use non-root users
2. **Minimal Base Images** - Using Alpine Linux (40MB vs 800MB+)
3. **Multi-stage Builds** - Reduces final image size
4. **Health Checks** - Automatic health monitoring
5. **Environment Variables** - Secure sensitive data
6. **Network Isolation** - Custom Docker network in compose
7. **SSL/TLS** - Nginx configured for HTTPS
8. **No Secrets in Images** - Use environment variables or Docker secrets

## Performance Optimization

### Image Size Reduction

```bash
# Check image sizes
docker images | grep collab-editor

# Expected sizes:
# - Frontend: ~150MB (with nginx)
# - Server: ~180MB (with node_modules)
```

### Build Speed

```bash
# Parallel builds
docker-compose build --parallel

# Cache optimization in Dockerfile
# Place frequently-changing files last
```

### Runtime Optimization

```bash
# Use Docker named volumes for persistence
docker volume create collab-editor-data

# Leverage Docker networks for internal communication
# (See docker-compose.yml)
```

## Monitoring and Logging

### ELK Stack Integration (Optional)

```yaml
services:
  elasticsearch:
    image: docker.elastic.co/elasticsearch/elasticsearch:8.0.0
    # ... configuration ...
  
  logstash:
    image: docker.elastic.co/logstash/logstash:8.0.0
    # ... configuration ...
  
  kibana:
    image: docker.elastic.co/kibana/kibana:8.0.0
    # ... configuration ...
```

### Prometheus Metrics (Optional)

```yaml
services:
  prometheus:
    image: prom/prometheus:latest
    volumes:
      - ./prometheus.yml:/etc/prometheus/prometheus.yml
    ports:
      - "9090:9090"
```

## CI/CD Integration

### GitHub Actions Example

```yaml
name: Build and Push Docker Images

on:
  push:
    branches: [main]

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Build images
        run: docker-compose build
      - name: Push to registry
        run: |
          docker tag collab-editor-frontend ghcr.io/username/collab-editor-frontend
          docker push ghcr.io/username/collab-editor-frontend
```

### GitLab CI Example

```yaml
build:
  stage: build
  script:
    - docker-compose build
    - docker tag collab-editor-frontend $CI_REGISTRY_IMAGE/frontend
    - docker push $CI_REGISTRY_IMAGE/frontend
```

## Updating and Maintenance

### Update Dependencies

```bash
# Rebuild images with latest base images
docker-compose build --pull --no-cache

# Restart services
docker-compose restart
```

### Backup Data

```bash
# Backup volumes
docker run --rm -v collab-editor-data:/data -v $(pwd):/backup \
  alpine tar czf /backup/collab-editor-backup.tar.gz -C /data .

# Restore volumes
docker run --rm -v collab-editor-data:/data -v $(pwd):/backup \
  alpine tar xzf /backup/collab-editor-backup.tar.gz -C /data
```

## Additional Resources

- [Docker Documentation](https://docs.docker.com/)
- [Docker Compose Documentation](https://docs.docker.com/compose/)
- [Kubernetes Documentation](https://kubernetes.io/docs/)
- [Best Practices](https://docs.docker.com/develop/dev-best-practices/)

## Support

For issues or questions:
1. Check the logs: `docker-compose logs`
2. Review this guide
3. Check project README.md
4. Open an issue in the repository
