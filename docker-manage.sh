#!/bin/bash

# Collaborative Text Editor - Docker Management Script
# Usage: ./docker-manage.sh [command] [options]

set -e

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Configuration
COMPOSE_FILE="docker-compose.yml"
PROD_COMPOSE_FILE="docker-compose.prod.yml"
ENV_FILE=".env.docker"

# Functions
print_header() {
    echo -e "${BLUE}================================${NC}"
    echo -e "${BLUE}$1${NC}"
    echo -e "${BLUE}================================${NC}"
}

print_success() {
    echo -e "${GREEN}✓ $1${NC}"
}

print_error() {
    echo -e "${RED}✗ $1${NC}"
}

print_warning() {
    echo -e "${YELLOW}! $1${NC}"
}

print_info() {
    echo -e "${BLUE}ℹ $1${NC}"
}

# Commands
cmd_help() {
    cat << EOF
${BLUE}Collaborative Text Editor - Docker Management Script${NC}

Usage: ./docker-manage.sh [command] [options]

Commands:
    help                Show this help message
    build              Build all Docker images
    build-prod         Build production images
    build-no-cache     Build without cache
    
    up                 Start all services
    up-prod            Start production services
    down               Stop and remove containers
    down-volumes       Stop and remove everything including volumes
    
    logs               Show all logs
    logs-server        Show server logs
    logs-frontend      Show frontend logs
    logs-nginx         Show nginx logs
    
    status             Show container status
    stats              Show resource usage
    ps                 List running containers
    
    shell-server       Open shell in server container
    shell-frontend     Open shell in frontend container
    
    clean              Remove stopped containers and images
    clean-all          Remove everything (careful!)
    
    restart            Restart all services
    restart-server     Restart server only
    restart-frontend   Restart frontend only
    
    test               Run tests in container
    test-watch         Run tests in watch mode
    
    push               Push images to registry
    pull               Pull images from registry

Options:
    -p, --prod         Use production compose file
    -f, --follow       Follow logs (-f flag for docker logs)
    -e, --env          Use custom env file

Examples:
    ./docker-manage.sh build
    ./docker-manage.sh up -p
    ./docker-manage.sh logs -f
    ./docker-manage.sh shell-server
    ./docker-manage.sh clean

EOF
}

cmd_build() {
    local use_prod=${1:-false}
    local compose_file=$COMPOSE_FILE
    
    if [ "$use_prod" = "true" ]; then
        compose_file=$PROD_COMPOSE_FILE
    fi
    
    print_header "Building Docker Images"
    docker-compose -f $compose_file build
    print_success "Build completed"
}

cmd_build_no_cache() {
    local use_prod=${1:-false}
    local compose_file=$COMPOSE_FILE
    
    if [ "$use_prod" = "true" ]; then
        compose_file=$PROD_COMPOSE_FILE
    fi
    
    print_header "Building Docker Images (no cache)"
    docker-compose -f $compose_file build --no-cache
    print_success "Build completed"
}

cmd_up() {
    local use_prod=${1:-false}
    local compose_file=$COMPOSE_FILE
    
    if [ "$use_prod" = "true" ]; then
        compose_file=$PROD_COMPOSE_FILE
        print_info "Using production configuration"
    fi
    
    print_header "Starting Services"
    docker-compose -f $compose_file up -d
    print_success "Services started"
    echo ""
    docker-compose -f $compose_file ps
}

cmd_down() {
    print_header "Stopping Services"
    docker-compose down
    print_success "Services stopped"
}

cmd_down_volumes() {
    print_warning "This will remove all containers, images, and volumes"
    read -p "Are you sure? (yes/no) " -n 3 -r
    echo
    if [[ $REPLY =~ ^[Yy][Ee][Ss]$ ]]; then
        print_header "Removing Everything"
        docker-compose down -v --rmi all
        print_success "Cleanup completed"
    else
        print_info "Cancelled"
    fi
}

cmd_logs() {
    local follow=${1:-false}
    local flags=""
    
    if [ "$follow" = "true" ]; then
        flags="-f"
    fi
    
    print_header "Service Logs"
    docker-compose logs $flags --tail=50
}

cmd_logs_service() {
    local service=$1
    local follow=${2:-false}
    local flags=""
    
    if [ "$follow" = "true" ]; then
        flags="-f"
    fi
    
    print_header "Logs for $service"
    docker-compose logs $flags --tail=50 $service
}

cmd_status() {
    print_header "Container Status"
    docker-compose ps
    echo ""
    print_header "Resource Usage"
    docker stats --no-stream
}

cmd_stats() {
    docker stats
}

cmd_shell() {
    local service=$1
    
    if [ -z "$service" ]; then
        print_error "Service name required"
        echo "Usage: ./docker-manage.sh shell-server|shell-frontend"
        exit 1
    fi
    
    print_info "Opening shell in $service container..."
    docker-compose exec $service sh
}

cmd_clean() {
    print_header "Cleaning Up"
    docker system prune -f
    print_success "Cleanup completed"
}

cmd_clean_all() {
    print_warning "This will remove ALL Docker images and containers"
    read -p "Are you sure? (yes/no) " -n 3 -r
    echo
    if [[ $REPLY =~ ^[Yy][Ee][Ss]$ ]]; then
        print_header "Removing Everything"
        docker system prune -a -f
        print_success "Cleanup completed"
    else
        print_info "Cancelled"
    fi
}

cmd_restart() {
    local service=${1:-all}
    
    print_header "Restarting Services"
    
    if [ "$service" = "all" ]; then
        docker-compose restart
        print_success "All services restarted"
    else
        docker-compose restart $service
        print_success "$service restarted"
    fi
}

cmd_test() {
    local watch=${1:-false}
    
    print_header "Running Tests"
    
    if [ "$watch" = "true" ]; then
        docker-compose exec server npm test -- --watch
    else
        docker-compose exec server npm test
    fi
}

# Main script
main() {
    if [ $# -eq 0 ]; then
        cmd_help
        exit 0
    fi
    
    local command=$1
    shift
    
    case $command in
        help)
            cmd_help
            ;;
        build)
            if [[ " $@ " =~ " -p " ]] || [[ " $@ " =~ " --prod " ]]; then
                cmd_build true
            else
                cmd_build false
            fi
            ;;
        build-prod)
            cmd_build true
            ;;
        build-no-cache)
            if [[ " $@ " =~ " -p " ]] || [[ " $@ " =~ " --prod " ]]; then
                cmd_build_no_cache true
            else
                cmd_build_no_cache false
            fi
            ;;
        up)
            if [[ " $@ " =~ " -p " ]] || [[ " $@ " =~ " --prod " ]]; then
                cmd_up true
            else
                cmd_up false
            fi
            ;;
        up-prod)
            cmd_up true
            ;;
        down)
            cmd_down
            ;;
        down-volumes)
            cmd_down_volumes
            ;;
        logs)
            if [[ " $@ " =~ " -f " ]] || [[ " $@ " =~ " --follow " ]]; then
                cmd_logs true
            else
                cmd_logs false
            fi
            ;;
        logs-server)
            if [[ " $@ " =~ " -f " ]] || [[ " $@ " =~ " --follow " ]]; then
                cmd_logs_service server true
            else
                cmd_logs_service server false
            fi
            ;;
        logs-frontend)
            if [[ " $@ " =~ " -f " ]] || [[ " $@ " =~ " --follow " ]]; then
                cmd_logs_service frontend true
            else
                cmd_logs_service frontend false
            fi
            ;;
        logs-nginx)
            if [[ " $@ " =~ " -f " ]] || [[ " $@ " =~ " --follow " ]]; then
                cmd_logs_service nginx true
            else
                cmd_logs_service nginx false
            fi
            ;;
        status)
            cmd_status
            ;;
        stats)
            cmd_stats
            ;;
        ps)
            docker-compose ps
            ;;
        shell-server)
            cmd_shell server
            ;;
        shell-frontend)
            cmd_shell frontend
            ;;
        clean)
            cmd_clean
            ;;
        clean-all)
            cmd_clean_all
            ;;
        restart)
            cmd_restart ${1:-all}
            ;;
        restart-server)
            cmd_restart server
            ;;
        restart-frontend)
            cmd_restart frontend
            ;;
        test)
            if [[ " $@ " =~ " watch " ]]; then
                cmd_test true
            else
                cmd_test false
            fi
            ;;
        test-watch)
            cmd_test true
            ;;
        *)
            print_error "Unknown command: $command"
            echo ""
            cmd_help
            exit 1
            ;;
    esac
}

# Run main function
main "$@"
