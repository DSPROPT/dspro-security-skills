#!/bin/sh
# cron: 0 3 * * *
docker compose exec -T db pg_dump -U loja loja > /var/backups/loja-$(date +%F).sql
find /var/backups -name 'loja-*.sql' -mtime +7 -delete
