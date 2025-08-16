#!/bin/bash

APP_PORT=${PORT:-8000}

echo "Waiting for postgres..."
sleep 5
echo "PostgreSQL started"

echo "Migrating database..."
/opt/venv/bin/python manage.py makemigrations --noinput
/opt/venv/bin/python manage.py migrate --noinput
echo "Database migrated"

echo "Creating superuser..."
/opt/venv/bin/python manage.py superuser || true
echo "Superuser created"

echo "Resetting all instance statuses..."
/opt/venv/bin/python manage.py resetservers || true
echo "Instance statuses reset"

echo "Collecting static files..."
/opt/venv/bin/python manage.py collectstatic --noinput
echo "Static files collected"

echo "Starting server..."
/opt/venv/bin/gunicorn monitoring.wsgi:application --bind "0.0.0.0:${APP_PORT}" --workers 4