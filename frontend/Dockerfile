# =========================================================
# GIAI ĐOẠN 1: BUILD REACT (Vite + TypeScript)
# =========================================================
FROM node:20-alpine as builder
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

# =========================================================
# GIAI ĐOẠN 2: CHẠY NGINX TRÊN GOOGLE CLOUD RUN
# =========================================================
FROM nginx:alpine

# Copy cấu hình Nginx chuẩn doanh nghiệp
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Copy bộ code đã được biên dịch siêu nhẹ từ Giai đoạn 1 sang Nginx
COPY --from=builder /app/dist /usr/share/nginx/html

# Mở cổng 8080 (Bắt buộc đối với Google Cloud Run)
EXPOSE 8080

CMD ["nginx", "-g", "daemon off;"]
