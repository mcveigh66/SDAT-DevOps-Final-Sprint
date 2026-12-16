
# Use Node.js to build the React frontend
FROM node:22-alpine AS build

# Set the working directory
WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy frontend files
COPY . .

# Build the React application
RUN npm run build

# Use Nginx to serve the frontend
FROM nginx:alpine

# Copy the production build
COPY --from=build /app/dist /usr/share/nginx/html

# Expose port 80
EXPOSE 80

# Start Nginx
CMD ["nginx", "-g", "daemon off;"]
