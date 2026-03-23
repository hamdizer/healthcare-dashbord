# Stage 1: Build React app
FROM node:20-alpine AS builder

WORKDIR /app

# Build arguments
ARG REACT_APP_TIMEOUT
ARG REACT_APP_API_URL
ARG REACT_APP_USERNAME
ARG REACT_APP_PASSWORD

# Set environment variables
ENV REACT_APP_TIMEOUT=$REACT_APP_TIMEOUT
ENV REACT_APP_API_URL=$REACT_APP_API_URL
ENV REACT_APP_USERNAME=$REACT_APP_USERNAME
ENV REACT_APP_PASSWORD=$REACT_APP_PASSWORD

COPY package*.json ./
RUN npm install

COPY . .

RUN npm run build

# Stage 2: Serve with Nginx
FROM nginx:alpine
COPY --from=builder /app/build /usr/share/nginx/html
# If using Vite use /app/dist instead of /app/build

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]