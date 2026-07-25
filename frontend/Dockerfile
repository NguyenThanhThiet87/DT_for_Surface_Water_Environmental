# Multi-stage Dockerfile for Frontend Application Static Serving (Nginx)

FROM nginx:alpine as production

# Copy custom nginx configuration if needed
# COPY nginx.conf /etc/nginx/conf.d/default.conf

# Copy build artifacts when FE-01 builds application
# COPY dist/ /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
