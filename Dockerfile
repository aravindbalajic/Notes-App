# Build frontend
FROM node:18 AS frontend-build
WORKDIR /app/frontend
COPY frontend/package*.json ./
RUN npm install
COPY frontend/ ./
RUN npm run build

# Build backend
FROM node:18 AS backend
WORKDIR /app
COPY Backend/package*.json ./Backend/
RUN cd Backend && npm install
COPY Backend/ ./Backend/
COPY --from=frontend-build /app/frontend/build ./Backend/public

# Expose port and start backend
WORKDIR /app/Backend
ENV NODE_ENV=production
EXPOSE 6001
CMD ["node", "index.js"]