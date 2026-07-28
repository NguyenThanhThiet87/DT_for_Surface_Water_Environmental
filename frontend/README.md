# Twin Water Frontend Application

## Overview
Thư mục `frontend/` dành riêng cho **Đội phát triển Frontend (FE-01)** khởi tạo codebase Web Application mới khi framework chính thức (React/Vite hoặc Vue/Next.js) được chốt.

> [!IMPORTANT]
> **Ranh giới Mã nguồn Frontend:**  
> Link demo `https://twinwater-monitor-2026.tahis-december9759.chatgpt.site/` là **Prototype do BA tạo** dùng để minh họa ý tưởng giao diện UI/UX và thảo luận Yêu cầu nghiệp vụ.  
> **Tuyệt đối KHÔNG sao chép prototype này vào thư mục `frontend/`.** FE-01 sẽ tự khởi tạo mã nguồn mới sạch sẽ dựa trên API Contract tại `Docs/Design/05_API_Contract.md`.

---

## Assigned Responsible Lead
- **FE-01 (Frontend Developer):** Phụ trách đánh giá chọn framework, setup routing, API client, auth state, UI components, Trend chart SVG, AI Forecast widget, Verification modals và frontend tests.

---

## Directory Structure Blueprint
```text
frontend/
├── src/
│   ├── app/           # Application Routing & Providers
│   ├── pages/         # Page Views (Dashboard, Login)
│   ├── features/      # Feature Modules (stations, metrics, alerts)
│   ├── components/    # Reusable UI Components
│   ├── services/      # REST API Client Services (Axios / Fetch)
│   ├── stores/        # Global State Management
│   ├── types/         # TypeScript Definitions (matching API Contract)
│   └── utils/         # DateTime & Data Formatters
├── public/            # Static assets
├── tests/             # Component & Integration Tests
├── Dockerfile         # Nginx Static Server Container
├── package.json       # Dependencies config
└── README.md          # Frontend guidelines
```

---

## How to Initialize Codebase (Post Framework Lock)

```bash
# Example for Vite + React + TypeScript setup (to be executed by FE-01)
npm create vite@latest . -- --template react-ts
npm install
npm run dev
```
