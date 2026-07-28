# TruthLens AI

**VERIFY BEFORE YOU TRUST**

National Intelligence-Grade Deepfake Forensics Platform — dual-model CNN + ORGANIKA fusion pipeline with classified-grade UI.

## Quick Start

### 1. Model path setup (one-time)

Your weights must be at the paths expected by the ML loaders:

```powershell
cd backend

# Xception CNN — copy/rename your existing .pth file
Copy-Item "model\deeptrust_xception .pth" "model\deepfake_xception.pth" -Force

# ORGANIKA transformer — mirror into model/organika/
New-Item -ItemType Directory -Force -Path "model\organika"
Copy-Item "model\organika_model\organika_model\*" "model\organika\" -Force
'{"artificial": 0, "human": 1}' | Set-Content "model\organika\class.json" -Encoding UTF8
```

If models fail to load, the server stays online and returns neutral fallback scores (Trust Index = 50).

### 2. Backend

```powershell
cd backend
python -m venv venv
.\venv\Scripts\Activate.ps1
pip install -r requirements.txt
python app.py
```

API runs at `http://localhost:5000`

### 3. Frontend

```powershell
cd frontend
npm install
npm run dev
```

UI runs at `http://localhost:3000`

## Stack

| Layer | Tech |
|---|---|
| Frontend | React 18, Vite, Tailwind, Framer Motion, Recharts, Axios |
| Backend | Flask, JWT, SQLAlchemy/SQLite, ReportLab |
| ML | PyTorch Xception CNN + HuggingFace ORGANIKA + 60/40 fusion |

## API Endpoints

| Method | Route | Auth |
|---|---|---|
| POST | `/api/auth/register` | No |
| POST | `/api/auth/login` | No |
| GET | `/api/auth/me` | JWT |
| POST | `/api/verify/single` | JWT |
| POST | `/api/verify/batch` | JWT |
| GET | `/api/history` | JWT |
| GET | `/api/history/<id>` | JWT |
| DELETE | `/api/history/<id>` | JWT |
| GET | `/api/report/<case_id>` | JWT |
| GET | `/api/download/<case_id>` | JWT |
| POST | `/api/download/batch` | JWT |

## Project Structure

```
TruthLens-AI/
├── frontend/          # Vite + React intelligence UI
├── backend/
│   ├── ml/            # xception_model, organika_model, fusion_engine
│   ├── model/         # Pre-trained weights (do not regenerate)
│   ├── routes/        # auth, verify, history, reports
│   └── utils/         # PDF generator, image validation
└── README.md
```

## Classification

RESTRICTED // AUTHORIZED PERSONNEL ONLY // v3.1.0
