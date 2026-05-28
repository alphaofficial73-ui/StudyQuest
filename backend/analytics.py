"""Compute aggregate statistics from the DSS dataset for visualization."""
import pandas as pd
from pathlib import Path
from typing import Dict, List


# Load CSV once at module load
_CSV_PATH = Path(__file__).parent / "student_dss_final.csv"
_df = pd.read_csv(_CSV_PATH)


def get_overview_kpis() -> Dict:
    """Top-level KPIs for hero section."""
    total = len(_df)
    profiles = _df['Profil_Siswa'].value_counts().to_dict()
    categories = _df['Kategori_DT'].value_counts().to_dict()
    avg_topsis = float(_df['TOPSIS_Score'].mean())
    avg_g3 = float(_df['G3'].mean())
    optimal_count = int((_df['Jml_Rekomendasi'] == 0).sum())

    return {
        "total_students": total,
        "math_count": 395,
        "portuguese_count": 649,
        "profile_count": len(profiles),
        "recommendation_types": 6,
        "ahp_criteria": 6,
        "avg_topsis": round(avg_topsis, 3),
        "avg_g3": round(avg_g3, 2),
        "optimal_students": optimal_count,
        "students_needing_intervention": total - optimal_count,
        "categories": categories,
    }


def get_ahp_weights() -> List[Dict]:
    """AHP weights — from the methodology, ordered by importance."""
    return [
        {"criterion": "absences",   "weight": 0.2326, "percent": 23.26, "type": "Cost",    "rank": 1, "correlation": -0.216, "threshold": 6.5},
        {"criterion": "studytime",  "weight": 0.2174, "percent": 21.74, "type": "Benefit", "rank": 2, "correlation":  0.184, "threshold": 1.5},
        {"criterion": "Dalc",       "weight": 0.2174, "percent": 21.74, "type": "Cost",    "rank": 3, "correlation": -0.177, "threshold": 1.5},
        {"criterion": "Walc",       "weight": 0.2174, "percent": 21.74, "type": "Cost",    "rank": 4, "correlation": -0.183, "threshold": 2.5},
        {"criterion": "activities", "weight": 0.0812, "percent":  8.12, "type": "Benefit", "rank": 5, "correlation":  0.069, "threshold": 0.5},
        {"criterion": "famsup",     "weight": 0.0340, "percent":  3.40, "type": "Benefit", "rank": 6, "correlation": -0.028, "threshold": 0.5},
    ]


def get_ahp_consistency() -> Dict:
    """AHP consistency check results."""
    return {
        "lambda_max": 6.0143,
        "CI": 0.0029,
        "CR": 0.0023,
        "threshold": 0.10,
        "consistent": True,
    }


def get_correlations() -> List[Dict]:
    """Pearson correlations of each DSS variable to G3."""
    return [
        {"variable": "studytime",  "correlation":  0.184, "abs": 0.184, "interpretation": "Higher study time → better G3 (weak positive)"},
        {"variable": "activities", "correlation":  0.069, "abs": 0.069, "interpretation": "Activities slightly help (very weak)"},
        {"variable": "famsup",     "correlation": -0.028, "abs": 0.028, "interpretation": "Negligible relationship"},
        {"variable": "Dalc",       "correlation": -0.177, "abs": 0.177, "interpretation": "School-day alcohol lowers G3"},
        {"variable": "Walc",       "correlation": -0.183, "abs": 0.183, "interpretation": "Weekend alcohol lowers G3"},
        {"variable": "absences",   "correlation": -0.216, "abs": 0.216, "interpretation": "Most negative — absences hurt G3 most"},
    ]


def get_profile_distribution() -> List[Dict]:
    """Cluster distribution with characteristics."""
    profile_stats = {
        "High Performer": {
            "count": 254, "percent": 24.33,
            "avg_g3": 14.65, "avg_studytime": 2.44, "avg_absences": 3.15,
            "famsup_pct": 99.61, "activities_pct": 56.69,
            "avg_topsis": 0.897, "avg_recommendations": 1.11,
            "focus": "Maintain performance",
        },
        "Low Engagement": {
            "count": 328, "percent": 31.42,
            "avg_g3": 10.01, "avg_studytime": 1.75, "avg_absences": 5.14,
            "famsup_pct": 65.55, "activities_pct": 0.00,
            "avg_topsis": 0.847, "avg_recommendations": 2.83,
            "focus": "Increase engagement and attendance",
        },
        "Passive Average": {
            "count": 188, "percent": 18.01,
            "avg_g3": 14.29, "avg_studytime": 1.86, "avg_absences": 3.29,
            "famsup_pct": 0.00, "activities_pct": 52.13,
            "avg_topsis": 0.874, "avg_recommendations": 2.60,
            "focus": "Strengthen family support and consistency",
        },
        "Struggling but Diligent": {
            "count": 274, "percent": 26.25,
            "avg_g3": 10.16, "avg_studytime": 1.88, "avg_absences": 5.57,
            "famsup_pct": 62.77, "activities_pct": 100.00,
            "avg_topsis": 0.854, "avg_recommendations": 1.88,
            "focus": "Improve study strategy and reduce absences",
        },
    }

    # Override with live data from CSV when possible
    counts = _df['Profil_Siswa'].value_counts().to_dict()
    rows = []
    for profile, stats in profile_stats.items():
        live_count = counts.get(profile, stats["count"])
        live_pct = live_count / len(_df) * 100
        rows.append({
            "profile": profile,
            "count": int(live_count),
            "percent": round(live_pct, 2),
            **stats,
        })
    return rows


def get_category_distribution() -> List[Dict]:
    """Decision Tree classification distribution (Rendah/Sedang/Tinggi)."""
    counts = _df['Kategori_DT'].value_counts()
    total = len(_df)
    rows = []
    for category in ['Rendah', 'Sedang', 'Tinggi']:
        c = int(counts.get(category, 0))
        avg_g3 = float(_df[_df['Kategori_DT'] == category]['G3'].mean()) if c > 0 else 0
        avg_topsis = float(_df[_df['Kategori_DT'] == category]['TOPSIS_Score'].mean()) if c > 0 else 0
        rows.append({
            "category": category,
            "count": c,
            "percent": round(c / total * 100, 2),
            "avg_g3": round(avg_g3, 2),
            "avg_topsis": round(avg_topsis, 3),
        })
    return rows


def get_recommendation_distribution() -> List[Dict]:
    """Distribution of priority-1 recommendations across the dataset."""
    counts = _df['Prioritas_1'].value_counts().to_dict()
    total = len(_df)

    # Order by frequency
    rows = []
    for rec, c in sorted(counts.items(), key=lambda x: -x[1]):
        rows.append({
            "recommendation": rec,
            "count": int(c),
            "percent": round(c / total * 100, 2),
        })
    return rows


def get_recommendation_count_distribution() -> List[Dict]:
    """How many students need 0, 1, 2, ..., 6 recommendations."""
    counts = _df['Jml_Rekomendasi'].value_counts().sort_index()
    total = len(_df)
    rows = []
    for n, c in counts.items():
        rows.append({
            "count_label": int(n),
            "students": int(c),
            "percent": round(c / total * 100, 2),
        })
    return rows


def get_topsis_by_category() -> List[Dict]:
    """TOPSIS score distribution grouped by performance category."""
    rows = []
    for category in ['Rendah', 'Sedang', 'Tinggi']:
        scores = _df[_df['Kategori_DT'] == category]['TOPSIS_Score']
        if len(scores) == 0:
            continue
        rows.append({
            "category": category,
            "n": len(scores),
            "min": round(float(scores.min()), 3),
            "q1": round(float(scores.quantile(0.25)), 3),
            "median": round(float(scores.median()), 3),
            "q3": round(float(scores.quantile(0.75)), 3),
            "max": round(float(scores.max()), 3),
            "mean": round(float(scores.mean()), 3),
            "std": round(float(scores.std()), 3),
        })
    return rows


def get_g3_distribution() -> List[Dict]:
    """G3 (final grade) histogram bins."""
    bins = list(range(0, 22, 2))  # 0,2,4,...,20
    counts = pd.cut(_df['G3'], bins=bins, include_lowest=True).value_counts().sort_index()
    rows = []
    for interval, c in counts.items():
        rows.append({
            "bin": f"{int(interval.left)}–{int(interval.right)}",
            "midpoint": int((interval.left + interval.right) / 2),
            "students": int(c),
        })
    return rows


def get_dataset_table(limit: int = 100, offset: int = 0,
                      profile_filter: str = None,
                      category_filter: str = None) -> Dict:
    """Paginated dataset view."""
    df = _df.copy()

    if profile_filter and profile_filter != "All":
        df = df[df['Profil_Siswa'] == profile_filter]
    if category_filter and category_filter != "All":
        df = df[df['Kategori_DT'] == category_filter]

    total = len(df)
    page = df.iloc[offset:offset + limit].copy()

    # Convert to records
    records = []
    for idx, row in page.iterrows():
        records.append({
            "id": int(idx),
            "G1": float(row['G1']),
            "G2": float(row['G2']),
            "G3": float(row['G3']),
            "studytime": int(row['studytime']),
            "absences": int(row['absences']),
            "famsup": int(row['famsup']),
            "activities": int(row['activities']),
            "profile": row['Profil_Siswa'],
            "category": row['Kategori_DT'],
            "topsis_score": float(row['TOPSIS_Score']),
            "n_recommendations": int(row['Jml_Rekomendasi']),
            "priority_1": row['Prioritas_1'],
            "priority_2": row['Prioritas_2'],
            "priority_3": row['Prioritas_3'],
        })

    return {
        "total": total,
        "limit": limit,
        "offset": offset,
        "records": records,
    }


def get_ranking(student_data: Dict) -> Dict:
    """Calculate percentile rank for the student's input vs the 1,044 population.

    For benefit variables (higher is better), returns % of population the user OUTPERFORMS.
    For cost variables (lower is better), returns % of population the user OUTPERFORMS (has lower).
    """
    # Known statistics from the methodology MD (since Dalc/Walc not in CSV)
    DALC_STATS = {'mean': 1.49, 'median': 1, 'q1': 1, 'q3': 2, 'max': 5}
    WALC_STATS = {'mean': 2.28, 'median': 2, 'q1': 1, 'q3': 3, 'max': 5}

    def percentile_in_series(series, value, higher_is_better):
        """Returns % of population the user outperforms."""
        total = len(series)
        if higher_is_better:
            outperforming = (series < value).sum()
        else:
            outperforming = (series > value).sum()
        return round(float(outperforming) / total * 100, 1)

    def approximate_percentile_dalc_walc(value, stats, higher_is_better=False):
        """Approximate percentile from known quartiles since column missing in CSV."""
        # value 1: bottom
        # value <=q1: roughly 25th percentile range
        # value <=median: 50%
        # value <=q3: 75%
        # value >q3: 75-100%
        if higher_is_better:
            mapping = {1: 0, 2: 25, 3: 50, 4: 75, 5: 95}
        else:
            # Lower is better — invert
            mapping = {1: 95, 2: 75, 3: 50, 4: 25, 5: 5}
        return mapping.get(int(value), 50)

    result = {}

    # studytime — benefit, in CSV
    val = int(student_data.get('studytime', 2))
    pct = percentile_in_series(_df['studytime'], val, higher_is_better=True)
    result['studytime'] = {
        'value': val,
        'label': 'Jam Belajar',
        'unit': 'kategori',
        'is_benefit': True,
        'outperforms_pct': pct,
        'population_mean': round(float(_df['studytime'].mean()), 2),
        'population_median': float(_df['studytime'].median()),
        'population_max': int(_df['studytime'].max()),
        'interpretation': (
            f"Kamu belajar lebih banyak dari {pct}% mahasiswa"
            if pct > 50 else
            f"Hanya {pct}% mahasiswa yang belajar lebih sedikit dari kamu"
        ),
    }

    # absences — cost, in CSV
    val = int(student_data.get('absences', 0))
    pct = percentile_in_series(_df['absences'], val, higher_is_better=False)
    result['absences'] = {
        'value': val,
        'label': 'Hari Tidak Hadir',
        'unit': 'hari',
        'is_benefit': False,
        'outperforms_pct': pct,
        'population_mean': round(float(_df['absences'].mean()), 2),
        'population_median': float(_df['absences'].median()),
        'population_max': int(_df['absences'].max()),
        'interpretation': (
            f"Kehadiranmu lebih baik dari {pct}% mahasiswa"
            if pct > 50 else
            f"{100 - pct:.1f}% mahasiswa punya kehadiran lebih baik darimu"
        ),
    }

    # Dalc — cost, not in CSV, approximate
    val = int(student_data.get('dalc', 1))
    pct = approximate_percentile_dalc_walc(val, DALC_STATS, higher_is_better=False)
    result['dalc'] = {
        'value': val,
        'label': 'Distraksi Hari Kerja',
        'unit': 'level',
        'is_benefit': False,
        'outperforms_pct': pct,
        'population_mean': DALC_STATS['mean'],
        'population_median': DALC_STATS['median'],
        'population_max': DALC_STATS['max'],
        'interpretation': (
            f"Distraksimu lebih rendah dari {pct}% mahasiswa (lebih baik)"
            if pct > 50 else
            f"Mayoritas mahasiswa ({100 - pct:.0f}%) punya distraksi lebih rendah"
        ),
        'approximate': True,
    }

    # Walc — cost, not in CSV, approximate
    val = int(student_data.get('walc', 1))
    pct = approximate_percentile_dalc_walc(val, WALC_STATS, higher_is_better=False)
    result['walc'] = {
        'value': val,
        'label': 'Distraksi Weekend',
        'unit': 'level',
        'is_benefit': False,
        'outperforms_pct': pct,
        'population_mean': WALC_STATS['mean'],
        'population_median': WALC_STATS['median'],
        'population_max': WALC_STATS['max'],
        'interpretation': (
            f"Weekend-mu lebih sehat dari {pct}% mahasiswa"
            if pct > 50 else
            f"Mayoritas mahasiswa ({100 - pct:.0f}%) punya weekend lebih sehat"
        ),
        'approximate': True,
    }

    # famsup — benefit binary
    val = int(student_data.get('famsup', 0))
    has_support_pct = round(float((_df['famsup'] == 1).sum()) / len(_df) * 100, 1)
    if val == 1:
        outperforms = round(100 - has_support_pct, 1)
        interp = f"Kamu termasuk {has_support_pct}% mahasiswa yang punya dukungan keluarga"
    else:
        outperforms = 0
        interp = f"{has_support_pct}% mahasiswa lain punya dukungan keluarga yang aktif"
    result['famsup'] = {
        'value': val,
        'label': 'Dukungan Keluarga',
        'unit': '',
        'is_benefit': True,
        'outperforms_pct': outperforms,
        'population_with_support_pct': has_support_pct,
        'interpretation': interp,
    }

    # activities — benefit binary
    val = int(student_data.get('activities', 0))
    active_pct = round(float((_df['activities'] == 1).sum()) / len(_df) * 100, 1)
    if val == 1:
        outperforms = round(100 - active_pct, 1)
        interp = f"Kamu salah satu dari {active_pct}% mahasiswa yang aktif di kegiatan"
    else:
        outperforms = 0
        interp = f"{active_pct}% mahasiswa aktif di kegiatan ekstrakurikuler"
    result['activities'] = {
        'value': val,
        'label': 'Aktivitas Ekstrakurikuler',
        'unit': '',
        'is_benefit': True,
        'outperforms_pct': outperforms,
        'population_active_pct': active_pct,
        'interpretation': interp,
    }

    return result


def get_methodology_summary() -> Dict:
    """Methodology overview — from the Word doc analysis."""
    return {
        "title": "Sistem Pendukung Keputusan Performa Siswa",
        "subtitle": "AHP + TOPSIS + Decision Tree + K-Means Clustering",
        "objective": (
            "Memberikan rekomendasi strategi belajar personal berdasarkan performa dan "
            "profil perilaku siswa. Sistem mengidentifikasi area kelemahan dan memberikan "
            "intervensi yang ranked by impact."
        ),
        "data_source": "UCI Student Performance Dataset (Math + Portuguese, 1,044 records)",
        "methods": [
            {
                "name": "AHP",
                "full": "Analytical Hierarchy Process",
                "purpose": "Menentukan bobot kepentingan tiap kriteria DSS",
                "result": "Bobot data-driven: absences (23.26%) > studytime/Dalc/Walc (21.74%) > activities (8.12%) > famsup (3.40%). Consistency Ratio = 0.0023 ✓",
            },
            {
                "name": "TOPSIS",
                "full": "Technique for Order Preference by Similarity to Ideal Solution",
                "purpose": "Memberi skor preferensi tiap siswa berdasarkan jarak ke kondisi ideal",
                "result": "Skor 0–1; semakin tinggi semakin baik. Rata-rata kelas = 0.87.",
            },
            {
                "name": "Decision Tree",
                "full": "CART Classifier (max depth = 4)",
                "purpose": "Generate interpretable rules dan threshold rekomendasi",
                "result": "Akurasi 36.36% (test), 32.29% (CV-5). Lower karena focus pada interpretability, bukan prediksi. Feature importance: absences (51%), studytime (17%), Dalc (16%), Walc (9%), famsup (4%), activities (3%).",
            },
            {
                "name": "K-Means Clustering",
                "full": "K-Means dengan k=4",
                "purpose": "Segmentasi siswa ke 4 profil utama",
                "result": "High Performer (24.33%), Low Engagement (31.42%), Struggling but Diligent (26.25%), Passive Average (18.01%).",
            },
        ],
        "criteria": [
            {"name": "studytime",  "type": "Benefit", "description": "Jam belajar per minggu (kategori 1–4)"},
            {"name": "absences",   "type": "Cost",    "description": "Jumlah hari absen (0–75)"},
            {"name": "Dalc",       "type": "Cost",    "description": "Konsumsi alkohol hari kerja (1–5)"},
            {"name": "Walc",       "type": "Cost",    "description": "Konsumsi alkohol weekend (1–5)"},
            {"name": "famsup",     "type": "Benefit", "description": "Dukungan keluarga (0/1)"},
            {"name": "activities", "type": "Benefit", "description": "Keikutsertaan aktivitas ekstrakurikuler (0/1)"},
        ],
    }
