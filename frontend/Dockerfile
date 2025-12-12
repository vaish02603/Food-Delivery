# Step 1: Build the Vite app
FROM node:18-alpine AS build-stage

WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

# Step 2: Serve with Nginx
FROM nginx:alpine

# Copy Vite build output (dist folder)
COPY --from=build-stage /app/dist /usr/share/nginx/html

# React Router fallback (so refresh doesn’t give 404)
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 3000
CMD ["nginx", "-g", "daemon off;"]
