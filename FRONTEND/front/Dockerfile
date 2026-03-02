FROM node:20

WORKDIR /app

COPY frontend/package*.json ./
RUN npm install

COPY frontend/ .

# Expose React dev server port
EXPOSE 3000

# Start React dev server
CMD ["sh", "-c", "npm start"]