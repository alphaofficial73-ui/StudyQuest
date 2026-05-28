from fastapi import FastAPI, HTTPException, UploadFile, File, Form
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Dict, Optional
from pathlib import Path
from dss_engine import DSSEngine
from quest_engine import (
    generate_quests_from_recommendations,
    get_quest_by_id,
    submit_quest_evidence,
    get_all_quests,
    get_quest_catalog,
)
from analytics import (
    get_overview_kpis,
    get_ahp_weights,
    get_ahp_consistency,
    get_correlations,
    get_profile_distribution,
    get_category_distribution,
    get_recommendation_distribution,
    get_recommendation_count_distribution,
    get_topsis_by_category,
    get_g3_distribution,
    get_dataset_table,
    get_methodology_summary,
    get_ranking,
)

# Initialize FastAPI app
app = FastAPI(
    title="DSS Gamification API",
    description="Decision Support System API untuk rekomendasi strategi belajar",
    version="0.1.0"
)

# CORS middleware untuk frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Ganti dengan specific origins di production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize DSS Engine
engine_path = Path(__file__).parent / "student_dss_final.csv"
dss_engine = DSSEngine(str(engine_path))

# Request/Response models
class StudentInput(BaseModel):
    studytime: int  # 1-4: kategori jam belajar per minggu
    absences: int  # 0-75: hari absen
    dalc: int = 1  # 1-5: konsumsi alkohol hari kerja
    walc: int = 1  # 1-5: konsumsi alkohol weekend
    famsup: int = 0  # 0/1: dukungan keluarga
    activities: int = 0  # 0/1: keikutsertaan aktivitas

    class Config:
        json_schema_extra = {
            "example": {
                "studytime": 2,
                "absences": 4,
                "dalc": 1,
                "walc": 2,
                "famsup": 1,
                "activities": 0
            }
        }

class RecommendationResponse(BaseModel):
    profile: str
    description: str
    performance_category: str
    topsis_score: float
    total_recommendations: int
    recommendations: List[Dict]

@app.get("/")
async def root():
    """Health check endpoint."""
    return {
        "status": "online",
        "service": "DSS Gamification API",
        "version": "0.1.0"
    }

@app.get("/api/health")
async def health():
    """API health status."""
    return {
        "status": "healthy",
        "dss_engine": "loaded",
        "students_in_dataset": len(dss_engine.df)
    }

@app.post("/api/analyze", response_model=RecommendationResponse)
async def analyze_student(student: StudentInput):
    """
    Analyze student data dan generate recommendations.

    Params:
    - studytime: Kategori jam belajar (1-4)
    - absences: Jumlah hari absen (0-75)
    - dalc: Konsumsi alkohol hari kerja (1-5)
    - walc: Konsumsi alkohol weekend (1-5)
    - famsup: Dukungan keluarga (0/1)
    - activities: Keikutsertaan aktivitas (0/1)
    """

    try:
        # Normalize input
        student_data = {
            'studytime': max(1, min(4, student.studytime)),
            'absences': max(0, min(75, student.absences)),
            'Dalc': max(1, min(5, student.dalc)),
            'Walc': max(1, min(5, student.walc)),
            'famsup': max(0, min(1, student.famsup)),
            'activities': max(0, min(1, student.activities))
        }

        # Get DSS analysis
        result = dss_engine.get_student_profile(student_data)

        return RecommendationResponse(**result)

    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Error analyzing student: {str(e)}")

@app.get("/api/sample-students")
async def get_sample_students():
    """Get sample students untuk demo/testing."""
    samples = [
        {
            "name": "Siswa A — Bermasalah",
            "data": {"studytime": 1, "absences": 18, "dalc": 3, "walc": 4, "activities": 0, "famsup": 0}
        },
        {
            "name": "Siswa B — Rata-rata",
            "data": {"studytime": 2, "absences": 4, "dalc": 1, "walc": 2, "activities": 0, "famsup": 1}
        },
        {
            "name": "Siswa C — Berprestasi",
            "data": {"studytime": 3, "absences": 1, "dalc": 1, "walc": 1, "activities": 1, "famsup": 1}
        }
    ]
    return {"samples": samples}

@app.get("/api/profiles")
async def get_profiles():
    """Get available student profiles."""
    profiles = {
        "High Performer": {
            "description": "Performa akademik cemerlang",
            "color": "#10b981",
            "icon": "🏆"
        },
        "Struggling but Diligent": {
            "description": "Aktif tapi perlu optimasi strategi",
            "color": "#f59e0b",
            "icon": "📚"
        },
        "Passive Average": {
            "description": "Cukup stabil, tingkatkan engagement",
            "color": "#3b82f6",
            "icon": "⚖️"
        },
        "Low Engagement": {
            "description": "Butuh perhatian lebih",
            "color": "#ef4444",
            "icon": "⚠️"
        }
    }
    return {"profiles": profiles}

@app.get("/api/recommendations")
async def get_recommendations_info():
    """Get all possible recommendations."""
    recs = [
        {"id": 1, "label": "🏫 Kurangi Absensi", "type": "attendance"},
        {"id": 2, "label": "📚 Tambah Jam Belajar", "type": "study"},
        {"id": 3, "label": "🚫 Kurangi Alkohol Hari Kerja", "type": "behavior"},
        {"id": 4, "label": "🚫 Kurangi Alkohol Weekend", "type": "behavior"},
        {"id": 5, "label": "🏃 Ikut Aktivitas Positif", "type": "engagement"},
        {"id": 6, "label": "👨‍👩‍👧 Tingkatkan Dukungan Keluarga", "type": "support"}
    ]
    return {"recommendations": recs}

# ──────────────────────────────────────────────────────────────────────
# QUEST SYSTEM ENDPOINTS (Phase 1B Gamification)
# ──────────────────────────────────────────────────────────────────────

class QuestGenerateRequest(BaseModel):
    recommendations: List[Dict]
    student_profile: Optional[str] = None


@app.post("/api/quests/generate")
async def generate_quests(payload: QuestGenerateRequest):
    """Generate quests dari DSS recommendations.

    Input: List of recommendations from /api/analyze
    Output: List of quest objects with id, title, objective, etc.
    """
    try:
        quests = generate_quests_from_recommendations(payload.recommendations)
        return {
            "quests": quests,
            "total": len(quests),
            "student_profile": payload.student_profile,
        }
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Quest generation failed: {str(e)}")


@app.get("/api/quests/{quest_id}")
async def get_quest(quest_id: str):
    """Get quest details by ID."""
    quest = get_quest_by_id(quest_id)
    if not quest:
        raise HTTPException(status_code=404, detail="Quest not found")
    return quest


@app.post("/api/quests/{quest_id}/submit")
async def submit_quest(
    quest_id: str,
    description: str = Form(""),
    evidence: Optional[UploadFile] = File(None),
):
    """Submit evidence untuk quest completion.

    Accepts multipart/form-data:
    - description: Text description of completion
    - evidence: Optional file upload (photo/screenshot)
    """
    evidence_filename = evidence.filename if evidence else None

    result = submit_quest_evidence(
        quest_id=quest_id,
        description=description,
        evidence_filename=evidence_filename,
    )

    if not result['success'] and 'not found' in result['message'].lower():
        raise HTTPException(status_code=404, detail=result['message'])

    return result


@app.get("/api/quests")
async def list_quests():
    """Return all quests (history)."""
    quests = get_all_quests()
    return {
        "quests": quests,
        "total": len(quests),
        "completed": sum(1 for q in quests if q.get('status') == 'completed'),
    }


@app.get("/api/quests/catalog/all")
async def get_catalog():
    """Return quest catalog reference (all 6 types)."""
    return {"catalog": get_quest_catalog()}


# ──────────────────────────────────────────────────────────────────────
# ANALYTICS / VISUALIZATION ENDPOINTS (DSS Dashboard)
# ──────────────────────────────────────────────────────────────────────

@app.get("/api/analytics/overview")
async def analytics_overview():
    """Top-level KPIs for hero section."""
    return get_overview_kpis()


@app.get("/api/analytics/methodology")
async def analytics_methodology():
    """Methodology summary — DSS context for UI."""
    return get_methodology_summary()


@app.get("/api/analytics/ahp")
async def analytics_ahp():
    """AHP weights, consistency check."""
    return {
        "weights": get_ahp_weights(),
        "consistency": get_ahp_consistency(),
    }


@app.get("/api/analytics/correlations")
async def analytics_correlations():
    """Pearson correlation of each variable to G3."""
    return {"correlations": get_correlations()}


@app.get("/api/analytics/profiles")
async def analytics_profiles():
    """Student profile distribution with characteristics."""
    return {"profiles": get_profile_distribution()}


@app.get("/api/analytics/categories")
async def analytics_categories():
    """Performance category distribution (Decision Tree result)."""
    return {"categories": get_category_distribution()}


@app.get("/api/analytics/recommendations")
async def analytics_recommendations():
    """Distribution of top-priority recommendation types."""
    return {"recommendations": get_recommendation_distribution()}


@app.get("/api/analytics/recommendation-counts")
async def analytics_recommendation_counts():
    """How many students need 0/1/2/.../6 recommendations."""
    return {"distribution": get_recommendation_count_distribution()}


@app.get("/api/analytics/topsis")
async def analytics_topsis():
    """TOPSIS score statistics per performance category."""
    return {"stats": get_topsis_by_category()}


@app.get("/api/analytics/g3")
async def analytics_g3():
    """G3 (final grade) distribution histogram."""
    return {"distribution": get_g3_distribution()}


@app.get("/api/analytics/dataset")
async def analytics_dataset(limit: int = 50, offset: int = 0,
                             profile: str = None, category: str = None):
    """Paginated dataset rows for browser view."""
    return get_dataset_table(limit=limit, offset=offset,
                              profile_filter=profile, category_filter=category)


class RankingRequest(BaseModel):
    studytime: int
    absences: int
    dalc: int = 1
    walc: int = 1
    famsup: int = 0
    activities: int = 0


@app.post("/api/analytics/ranking")
async def analytics_ranking(payload: RankingRequest):
    """Compute percentile ranking of student's input vs 1,044 population."""
    return get_ranking({
        'studytime':  payload.studytime,
        'absences':   payload.absences,
        'dalc':       payload.dalc,
        'walc':       payload.walc,
        'famsup':     payload.famsup,
        'activities': payload.activities,
    })


if __name__ == "__main__":
    import os
    import uvicorn
    # Use PORT env var (Hugging Face Spaces uses 7860, Render uses 10000, etc.)
    port = int(os.environ.get("PORT", 8000))
    uvicorn.run(app, host="0.0.0.0", port=port)
