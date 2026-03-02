# Use official Python slim image
FROM python:3.12-slim

# Set working directory
WORKDIR /app

# Copy requirements and install dependencies
COPY backend/requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Copy backend code
COPY backend/ .

# Expose Django port
EXPOSE 8005

# Use environment variable for port
CMD ["sh", "-c", "python manage.py runserver 0.0.0.0:${DJANGO_PORT:-8005}"]