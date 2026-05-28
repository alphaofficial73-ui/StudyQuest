"""Pydantic models untuk quest, character, dan achievement system."""
from pydantic import BaseModel, Field
from typing import List, Dict, Optional, Literal
from datetime import datetime


class StudentInput(BaseModel):
    """Input untuk DSS analysis."""
    studytime: int = Field(..., ge=1, le=4)
    absences: int = Field(..., ge=0, le=75)
    dalc: int = Field(1, ge=1, le=5)
    walc: int = Field(1, ge=1, le=5)
    famsup: int = Field(0, ge=0, le=1)
    activities: int = Field(0, ge=0, le=1)


class Recommendation(BaseModel):
    """Single DSS recommendation."""
    priority: int
    label: str
    short: str


class AnalysisResult(BaseModel):
    """Output dari DSS analysis."""
    profile: str
    description: str
    performance_category: str
    topsis_score: float
    total_recommendations: int
    recommendations: List[Dict]


class QuestGenerateInput(BaseModel):
    """Input untuk generate quests dari recommendations."""
    recommendations: List[Dict]
    student_profile: Optional[str] = None


class Quest(BaseModel):
    """Quest model — turunan dari DSS recommendation."""
    id: str
    feature: str  # 'absences', 'studytime', 'Dalc', 'Walc', 'activities', 'famsup'
    title: str
    short: str
    objective: str
    description: str
    evidence_type: Literal['photo', 'screenshot', 'self_report', 'text']
    deadline_days: int = 7
    xp_reward: int = 20
    status: Literal['available', 'in_progress', 'completed'] = 'available'
    priority: int = 1
    created_at: Optional[str] = None


class QuestList(BaseModel):
    """Response untuk multiple quests."""
    quests: List[Quest]
    total: int


class QuestSubmission(BaseModel):
    """Submission evidence untuk quest."""
    quest_id: str
    description: Optional[str] = ""
    evidence_filename: Optional[str] = None


class QuestSubmissionResult(BaseModel):
    """Hasil submission quest."""
    success: bool
    quest_id: str
    xp_earned: int
    message: str
    completed_at: str
