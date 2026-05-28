---
title: StudyQuest Backend
emoji: 🎮
colorFrom: yellow
colorTo: blue
sdk: docker
app_port: 7860
pinned: false
---

# StudyQuest Backend (FastAPI)

DSS engine untuk **StudyQuest** — sistem pendukung keputusan performa siswa
berbasis AHP + TOPSIS + Decision Tree + K-Means Clustering.

## Endpoints

| Method | Path | Purpose |
|---|---|---|
| GET  | `/api/health` | Health check |
| POST | `/api/analyze` | Run DSS analysis on student input |
| POST | `/api/quests/generate` | Generate quests from recommendations |
| POST | `/api/quests/{id}/submit` | Submit quest evidence |
| GET  | `/api/analytics/overview` | Dataset KPIs |
| GET  | `/api/analytics/methodology` | Methodology details |
| GET  | `/api/analytics/ahp` | AHP weights |
| GET  | `/api/analytics/correlations` | Variable→G3 correlations |
| GET  | `/api/analytics/profiles` | Cluster distribution |
| GET  | `/api/analytics/categories` | Performance category distribution |
| GET  | `/api/analytics/recommendations` | Recommendation distribution |
| GET  | `/api/analytics/recommendation-counts` | Recs per student histogram |
| GET  | `/api/analytics/topsis` | TOPSIS per category |
| GET  | `/api/analytics/g3` | G3 distribution histogram |
| GET  | `/api/analytics/dataset` | Paginated dataset rows |
| POST | `/api/analytics/ranking` | Percentile ranking per variable |

## Dataset

UCI Student Performance — 1,044 students (395 Math + 649 Portuguese).

## Running locally

```bash
pip install -r requirements.txt
python main.py
# → http://localhost:8000
```

## Deployment

This Space uses the Docker SDK. The Dockerfile uses Python 3.11 and exposes
port 7860 (HF Spaces default).
