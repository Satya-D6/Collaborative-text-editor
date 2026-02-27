#!/bin/bash
cd "c:\Users\satya\Downloads\task-13"
docker compose -f docker-compose.dev.yml down
docker compose -f docker-compose.dev.yml rm -f
docker compose -f docker-compose.dev.yml up --build
