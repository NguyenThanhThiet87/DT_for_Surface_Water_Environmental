# Twin Water Backend Service (FastAPI & MongoDB)

## Architecture Overview
Backend service của dự án **Twin Water MVP** được xây dựng bằng **Python 3.11+** và **FastAPI**, kết nối cơ sở dữ liệu **MongoDB 6.0+** qua **PyMongo Async API**. Mã nguồn được tổ chức theo mô hình **Modular Monolith Domain-Oriented** dựa trên các nguyên tắc từ `fastapi-best-practices`.

> **Trạng thái hiện tại:** Repository Bootstrap & Architectural Setup. Business logic production sẽ được phát triển theo Kế hoạch Dev Team.

---

## Directory Structure
```text
backend/
├── src/
│   ├── auth/              # JWT Authentication & RBAC (BE-01)
│   ├── stations/          # Monitoring Stations & Water Bodies (BE-02)
│   ├── measurements/      # Time-series 8-metric Full Snapshot (BE-02)
│   ├── forecasts/         # Simulated AI Trajectories 15/30/60m (BE-02)
│   ├── alerts/            # Alert Engine & Verification Workflow (BE-03)
│   ├── notifications/     # Simulated Public Notifications (BE-03)
│   ├── mock_scenarios/    # Scenario Ingestion & Reset Tools (BE-03)
│   ├── audit_logs/        # System Audit Log Collection (BE-03)
│   ├── database/          # PyMongo Async Client & Indexes Setup (BE-01)
│   └── common/            # Shared Schemas, Datetime & Error Handlers (BE-01)
├── tests/                 # Pytest Suite (Unit, Integration, E2E)
├── scripts/               # Seed Scripts & Fixtures JSON
├── requirements/          # Dependencies (base.txt, dev.txt, prod.txt)
├── Dockerfile             # Multi-stage Dockerfile
├── pyproject.toml         # Code quality tools config (Ruff, Mypy)
└── pytest.ini             # Pytest configuration
```

---

## Development Team Assignment
- **BE-01:** FastAPI Foundation, Config, JWT Auth, Database Client Manager & Shared Error Handlers.
- **BE-02:** Stations Domain, Measurement Queries (36 points), MongoDB Indexes & AI Forecast Mock.
- **BE-03:** Alert Engine, Verification Workflow (CONFIRMED/REJECTED), Notification Mock & Scenario Trigger API.

---

## How to Run Locally

```bash
# 1. Create Python virtual environment
python -m venv .venv
source .venv/bin/activate  # On Windows: .venv\Scripts\activate

# 2. Install dependencies
pip install -r requirements/dev.txt

# 3. Copy environment settings
cp .env.example .env

# 4. Start local development server with Uvicorn
uvicorn src.main:app --reload --port 8000
```
