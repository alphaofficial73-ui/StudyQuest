"""Quest Engine — converts DSS recommendations into actionable gamified quests."""
import uuid
from datetime import datetime
from typing import List, Dict


# Quest catalog: 1:1 mapping from DSS recommendation types to quest definitions
QUEST_CATALOG = {
    'absences': {
        'title': '🏫 Attendance Champion',
        'short': 'Kurangi Absensi',
        'objective': 'Attend 7 consecutive school days',
        'description': (
            'Absensimu melebihi batas aman. Lengkapi quest ini dengan menghadiri '
            'sekolah selama 7 hari berturut-turut tanpa absen. Upload bukti '
            'kehadiran (foto presensi atau screenshot daftar hadir).'
        ),
        'evidence_type': 'photo',
        'deadline_days': 7,
        'xp_reward': 25,
    },
    'studytime': {
        'title': '📚 Study Session Master',
        'short': 'Tambah Jam Belajar',
        'objective': 'Complete 2-5 hour focused study session',
        'description': (
            'Tingkatkan waktu belajar terstruktur. Lakukan sesi belajar fokus '
            'selama 2-5 jam dalam seminggu menggunakan teknik Pomodoro. '
            'Upload screenshot timer atau foto catatan belajar sebagai bukti.'
        ),
        'evidence_type': 'screenshot',
        'deadline_days': 7,
        'xp_reward': 25,
    },
    'Dalc': {
        'title': '🚫 Healthy School Days',
        'short': 'Kurangi Alkohol Hari Kerja',
        'objective': 'Avoid alcohol on school days for 1 week',
        'description': (
            'Konsumsi alkohol pada hari sekolah berdampak pada performa akademik. '
            'Hindari konsumsi alkohol selama 7 hari sekolah berturut-turut. '
            'Submit self-report dengan deskripsi pengalamanmu.'
        ),
        'evidence_type': 'self_report',
        'deadline_days': 7,
        'xp_reward': 30,
    },
    'Walc': {
        'title': '🚫 Weekend Wellness',
        'short': 'Kurangi Alkohol Weekend',
        'objective': 'Reduce weekend alcohol consumption',
        'description': (
            'Ganti aktivitas weekend dengan kegiatan positif seperti olahraga, '
            'komunitas, atau review pelajaran. Lakukan selama 2 weekend berturut-turut. '
            'Submit foto/screenshot aktivitas positif sebagai bukti.'
        ),
        'evidence_type': 'photo',
        'deadline_days': 14,
        'xp_reward': 30,
    },
    'activities': {
        'title': '🏃 Join the Movement',
        'short': 'Ikut Aktivitas Positif',
        'objective': 'Join 1 extracurricular activity',
        'description': (
            'Bergabunglah dengan minimal 1 kegiatan ekstrakurikuler atau komunitas '
            'positif yang sesuai minatmu. Upload foto saat mengikuti kegiatan atau '
            'sertifikat keanggotaan sebagai bukti.'
        ),
        'evidence_type': 'photo',
        'deadline_days': 14,
        'xp_reward': 20,
    },
    'famsup': {
        'title': '👨‍👩‍👧 Family Connect',
        'short': 'Tingkatkan Dukungan Keluarga',
        'objective': 'Discuss learning goals with family',
        'description': (
            'Komunikasi dengan keluarga membantu konsistensi belajar. Diskusikan '
            'target belajarmu dengan orang tua/wali dan minta dukungan monitoring. '
            'Submit screenshot chat atau catatan diskusi sebagai bukti.'
        ),
        'evidence_type': 'screenshot',
        'deadline_days': 7,
        'xp_reward': 20,
    },
}


# Mapping dari recommendation 'short' name → quest catalog key
RECOMMENDATION_TO_QUEST_KEY = {
    'Kurangi Absensi': 'absences',
    'Tambah Jam Belajar': 'studytime',
    'Kurangi Alkohol Hari Kerja': 'Dalc',
    'Kurangi Alkohol Weekend': 'Walc',
    'Ikut Aktivitas Positif': 'activities',
    'Tingkatkan Dukungan Keluarga': 'famsup',
}


# In-memory quest storage (Phase 1 MVP, will move to DB in Phase 2)
_quest_store: Dict[str, Dict] = {}


def generate_quests_from_recommendations(recommendations: List[Dict]) -> List[Dict]:
    """Generate quests dari DSS recommendation output.

    Args:
        recommendations: List of recommendation dicts from DSS engine,
                        each containing 'priority', 'label', 'short'

    Returns:
        List of quest dicts ready untuk consumption oleh frontend
    """
    quests = []
    now_iso = datetime.utcnow().isoformat()

    for rec in recommendations[:3]:  # Top 3 only
        short_name = rec.get('short', '')
        quest_key = RECOMMENDATION_TO_QUEST_KEY.get(short_name)

        if not quest_key or quest_key not in QUEST_CATALOG:
            continue

        catalog = QUEST_CATALOG[quest_key]
        quest_id = str(uuid.uuid4())

        quest = {
            'id': quest_id,
            'feature': quest_key,
            'title': catalog['title'],
            'short': catalog['short'],
            'objective': catalog['objective'],
            'description': catalog['description'],
            'evidence_type': catalog['evidence_type'],
            'deadline_days': catalog['deadline_days'],
            'xp_reward': catalog['xp_reward'],
            'status': 'available',
            'priority': rec.get('priority', 1),
            'created_at': now_iso,
        }

        _quest_store[quest_id] = quest
        quests.append(quest)

    return quests


def get_quest_by_id(quest_id: str) -> Dict:
    """Retrieve a single quest by ID."""
    return _quest_store.get(quest_id)


def submit_quest_evidence(quest_id: str, description: str = "",
                           evidence_filename: str = None) -> Dict:
    """Mark quest as completed and return XP earned.

    Args:
        quest_id: UUID of the quest
        description: User's evidence description
        evidence_filename: Optional uploaded file name

    Returns:
        Result dict with success status, XP earned, and message
    """
    quest = _quest_store.get(quest_id)

    if not quest:
        return {
            'success': False,
            'quest_id': quest_id,
            'xp_earned': 0,
            'message': 'Quest not found',
            'completed_at': datetime.utcnow().isoformat(),
        }

    if quest['status'] == 'completed':
        return {
            'success': False,
            'quest_id': quest_id,
            'xp_earned': 0,
            'message': 'Quest already completed',
            'completed_at': quest.get('completed_at', ''),
        }

    completed_at = datetime.utcnow().isoformat()
    quest['status'] = 'completed'
    quest['completed_at'] = completed_at
    quest['evidence_description'] = description
    quest['evidence_filename'] = evidence_filename

    return {
        'success': True,
        'quest_id': quest_id,
        'xp_earned': quest['xp_reward'],
        'message': f"Quest completed! +{quest['xp_reward']} XP earned",
        'completed_at': completed_at,
    }


def get_all_quests() -> List[Dict]:
    """Return semua quests (history)."""
    return list(_quest_store.values())


def get_quest_catalog() -> Dict:
    """Return quest catalog untuk reference."""
    return QUEST_CATALOG


def reset_quests():
    """Clear quest store (testing only)."""
    _quest_store.clear()
