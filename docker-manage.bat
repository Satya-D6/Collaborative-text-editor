@echo off
REM Collaborative Text Editor - Docker Management Script for Windows
REM Usage: docker-manage.bat [command] [options]

setlocal enabledelayedexpansion

REM Configuration
set COMPOSE_FILE=docker-compose.yml
set PROD_COMPOSE_FILE=docker-compose.prod.yml
set ENV_FILE=.env.docker

REM Colors (Windows doesn't support ANSI by default, using simpler output)
echo.

REM Check if command is provided
if "%1"=="" (
    call :show_help
    exit /b 0
)

REM Parse command
set COMMAND=%1
shift

REM Route to appropriate function
if "%COMMAND%"=="help" goto :help
if "%COMMAND%"=="build" goto :build
if "%COMMAND%"=="build-prod" goto :build_prod
if "%COMMAND%"=="build-no-cache" goto :build_no_cache
if "%COMMAND%"=="up" goto :up
if "%COMMAND%"=="up-prod" goto :up_prod
if "%COMMAND%"=="down" goto :down
if "%COMMAND%"=="down-volumes" goto :down_volumes
if "%COMMAND%"=="logs" goto :logs
if "%COMMAND%"=="logs-server" goto :logs_server
if "%COMMAND%"=="logs-frontend" goto :logs_frontend
if "%COMMAND%"=="logs-nginx" goto :logs_nginx
if "%COMMAND%"=="status" goto :status
if "%COMMAND%"=="stats" goto :stats
if "%COMMAND%"=="ps" goto :ps
if "%COMMAND%"=="shell-server" goto :shell_server
if "%COMMAND%"=="shell-frontend" goto :shell_frontend
if "%COMMAND%"=="clean" goto :clean
if "%COMMAND%"=="clean-all" goto :clean_all
if "%COMMAND%"=="restart" goto :restart
if "%COMMAND%"=="restart-server" goto :restart_server
if "%COMMAND%"=="restart-frontend" goto :restart_frontend
if "%COMMAND%"=="test" goto :test
if "%COMMAND%"=="test-watch" goto :test_watch
goto :unknown

:show_help
echo.
echo ========== Collaborative Text Editor - Docker Management ==========
echo.
echo Usage: docker-manage.bat [command] [options]
echo.
echo Commands:
echo   help              Show this help message
echo   build             Build all Docker images
echo   build-prod        Build production images
echo   build-no-cache    Build without cache
echo.
echo   up                Start all services
echo   up-prod           Start production services
echo   down              Stop and remove containers
echo   down-volumes      Stop and remove everything including volumes
echo.
echo   logs              Show all logs
echo   logs-server       Show server logs
echo   logs-frontend     Show frontend logs
echo   logs-nginx        Show nginx logs
echo.
echo   status            Show container status
echo   stats             Show resource usage
echo   ps                List running containers
echo.
echo   shell-server      Open shell in server container
echo   shell-frontend    Open shell in frontend container
echo.
echo   clean             Remove stopped containers and images
echo   clean-all         Remove everything (careful!)
echo.
echo   restart           Restart all services
echo   restart-server    Restart server only
echo   restart-frontend  Restart frontend only
echo.
echo   test              Run tests in container
echo   test-watch        Run tests in watch mode
echo.
echo Examples:
echo   docker-manage.bat build
echo   docker-manage.bat up
echo   docker-manage.bat logs
echo   docker-manage.bat shell-server
echo.
goto :eof

:help
call :show_help
goto :eof

:build
echo.
echo ========== Building Docker Images ==========
echo.
docker-compose -f %COMPOSE_FILE% build
echo.
echo Build completed successfully
echo.
goto :eof

:build_prod
echo.
echo ========== Building Production Docker Images ==========
echo.
docker-compose -f %PROD_COMPOSE_FILE% build
echo.
echo Build completed successfully
echo.
goto :eof

:build_no_cache
echo.
echo ========== Building Docker Images (no cache) ==========
echo.
docker-compose -f %COMPOSE_FILE% build --no-cache
echo.
echo Build completed successfully
echo.
goto :eof

:up
echo.
echo ========== Starting Services ==========
echo.
docker-compose -f %COMPOSE_FILE% up -d
echo.
echo Services started. Showing status:
echo.
docker-compose -f %COMPOSE_FILE% ps
echo.
goto :eof

:up_prod
echo.
echo ========== Starting Production Services ==========
echo.
echo Using production configuration
echo.
docker-compose -f %PROD_COMPOSE_FILE% up -d
echo.
echo Services started. Showing status:
echo.
docker-compose -f %PROD_COMPOSE_FILE% ps
echo.
goto :eof

:down
echo.
echo ========== Stopping Services ==========
echo.
docker-compose down
echo.
echo Services stopped
echo.
goto :eof

:down_volumes
echo.
echo ========== WARNING: Removing Everything ==========
echo.
echo This will remove all containers, images, and volumes.
set /p CONFIRM="Are you sure? (yes/no): "
if /i "%CONFIRM%"=="yes" (
    docker-compose down -v --rmi all
    echo Cleanup completed
) else (
    echo Cancelled
)
echo.
goto :eof

:logs
echo.
echo ========== Service Logs ==========
echo.
docker-compose logs --tail=50
echo.
goto :eof

:logs_server
echo.
echo ========== Server Logs ==========
echo.
docker-compose logs --tail=50 server
echo.
goto :eof

:logs_frontend
echo.
echo ========== Frontend Logs ==========
echo.
docker-compose logs --tail=50 frontend
echo.
goto :eof

:logs_nginx
echo.
echo ========== Nginx Logs ==========
echo.
docker-compose logs --tail=50 nginx
echo.
goto :eof

:status
echo.
echo ========== Container Status ==========
echo.
docker-compose ps
echo.
echo ========== Resource Usage ==========
echo.
docker stats --no-stream
echo.
goto :eof

:stats
echo.
echo ========== Real-time Resource Usage ==========
echo.
docker stats
echo.
goto :eof

:ps
echo.
echo ========== Running Containers ==========
echo.
docker-compose ps
echo.
goto :eof

:shell_server
echo.
echo Opening shell in server container...
echo.
docker-compose exec server sh
goto :eof

:shell_frontend
echo.
echo Opening shell in frontend container...
echo.
docker-compose exec frontend sh
goto :eof

:clean
echo.
echo ========== Cleaning Up ==========
echo.
docker system prune -f
echo.
echo Cleanup completed
echo.
goto :eof

:clean_all
echo.
echo ========== WARNING: Removing Everything ==========
echo.
echo This will remove ALL Docker images and containers.
set /p CONFIRM="Are you sure? (yes/no): "
if /i "%CONFIRM%"=="yes" (
    docker system prune -a -f
    echo Cleanup completed
) else (
    echo Cancelled
)
echo.
goto :eof

:restart
echo.
echo ========== Restarting Services ==========
echo.
docker-compose restart
echo.
echo Services restarted
echo.
goto :eof

:restart_server
echo.
echo ========== Restarting Server ==========
echo.
docker-compose restart server
echo.
echo Server restarted
echo.
goto :eof

:restart_frontend
echo.
echo ========== Restarting Frontend ==========
echo.
docker-compose restart frontend
echo.
echo Frontend restarted
echo.
goto :eof

:test
echo.
echo ========== Running Tests ==========
echo.
docker-compose exec server npm test
echo.
goto :eof

:test_watch
echo.
echo ========== Running Tests (Watch Mode) ==========
echo.
docker-compose exec server npm test -- --watch
echo.
goto :eof

:unknown
echo.
echo ERROR: Unknown command: %COMMAND%
echo.
call :show_help
exit /b 1

endlocal
