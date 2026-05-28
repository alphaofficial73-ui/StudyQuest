import pandas as pd
import numpy as np
from pathlib import Path
from typing import Dict, List, Tuple

class DSSEngine:
    """Decision Support System Engine untuk rekomendasi strategi belajar siswa."""

    def __init__(self, csv_path: str):
        self.df = pd.read_csv(csv_path)

        # DSS Variables
        self.dss_features = ['studytime', 'absences', 'Dalc', 'Walc', 'famsup', 'activities']
        self.benefit_vars = ['studytime', 'famsup', 'activities']
        self.cost_vars = ['absences', 'Dalc', 'Walc']

        # AHP Weights (dari Python colab)
        self.weights = {
            'absences': 0.2326,
            'studytime': 0.2174,
            'Dalc': 0.2174,
            'Walc': 0.2174,
            'activities': 0.0812,
            'famsup': 0.0340
        }

        # Decision Tree Thresholds
        self.thresholds = {
            'absences': 6.5,
            'studytime': 1.5,
            'Walc': 2.5,
            'Dalc': 1.5,
            'activities': 0.5,
            'famsup': 0.5
        }

        # Recommendation Catalog
        self.recommendations = {
            'absences': {
                'label': '🏫 Kurangi Absensi',
                'short': 'Kurangi Absensi',
                'type': 'cost'
            },
            'studytime': {
                'label': '📚 Tambah Jam Belajar',
                'short': 'Tambah Jam Belajar',
                'type': 'benefit'
            },
            'Walc': {
                'label': '🚫 Kurangi Alkohol Weekend',
                'short': 'Kurangi Alkohol Weekend',
                'type': 'cost'
            },
            'Dalc': {
                'label': '🚫 Kurangi Alkohol Hari Kerja',
                'short': 'Kurangi Alkohol Hari Kerja',
                'type': 'cost'
            },
            'activities': {
                'label': '🏃 Ikut Aktivitas Positif',
                'short': 'Ikut Aktivitas Positif',
                'type': 'benefit'
            },
            'famsup': {
                'label': '👨‍👩‍👧 Tingkatkan Dukungan Keluarga',
                'short': 'Tingkatkan Dukungan Keluarga',
                'type': 'benefit'
            }
        }

    # Theoretical ranges for each variable (used when historical data lacks Dalc/Walc)
    VARIABLE_RANGES = {
        'studytime':  {'min': 1, 'max': 4},
        'absences':   {'min': 0, 'max': 75},
        'Dalc':       {'min': 1, 'max': 5},
        'Walc':       {'min': 1, 'max': 5},
        'famsup':     {'min': 0, 'max': 1},
        'activities': {'min': 0, 'max': 1},
    }

    def compute_topsis_score(self, student_data: Dict[str, float]) -> float:
        """Compute TOPSIS score using min-max normalization against theoretical ranges.

        Falls back to theoretical bounds for Dalc/Walc since the output CSV
        only persists studytime/absences/famsup/activities.
        """
        # Normalize each value to 0-1 against theoretical range
        normalized = {}
        for col in self.dss_features:
            rng = self.VARIABLE_RANGES[col]
            val = float(student_data[col])
            span = rng['max'] - rng['min']
            normalized[col] = (val - rng['min']) / span if span > 0 else 0.0

        # Apply AHP weights
        weighted = {col: normalized[col] * self.weights[col] for col in self.dss_features}

        # Ideal solutions in normalized weighted space
        # Benefit: ideal positive = weight (max), ideal negative = 0
        # Cost: ideal positive = 0, ideal negative = weight (max)
        ideal_pos = {}
        ideal_neg = {}
        for col in self.dss_features:
            w = self.weights[col]
            if col in self.benefit_vars:
                ideal_pos[col] = w
                ideal_neg[col] = 0.0
            else:
                ideal_pos[col] = 0.0
                ideal_neg[col] = w

        d_plus = np.sqrt(sum(
            (weighted[col] - ideal_pos[col]) ** 2
            for col in self.dss_features
        ))
        d_minus = np.sqrt(sum(
            (weighted[col] - ideal_neg[col]) ** 2
            for col in self.dss_features
        ))

        topsis_score = d_minus / (d_plus + d_minus) if (d_plus + d_minus) > 0 else 0.5
        return round(float(topsis_score), 4)

    def classify_performance(self, student_data: Dict[str, float]) -> str:
        """Classify student performance berdasarkan Decision Tree rules (simplified)."""

        absences = float(student_data.get('absences', 0))
        studytime = float(student_data.get('studytime', 2))

        # Simplified DT rules
        if absences > 6.5:
            return 'Rendah'
        elif absences > 4 and studytime < 2:
            return 'Sedang'
        else:
            return 'Tinggi'

    def get_recommendations(self, student_data: Dict[str, float]) -> Dict:
        """Generate personalized recommendations untuk siswa."""

        # Classify performance
        performance = self.classify_performance(student_data)

        # Compute TOPSIS score
        topsis = self.compute_topsis_score(student_data)

        # Gap analysis untuk rekomendasi
        recommendations = []

        for feat in self.dss_features:
            rule = self.recommendations[feat]
            val = float(student_data.get(feat, 0))
            thr = self.thresholds[feat]

            # Check if recommendation needed
            needs_rec = (
                (rule['type'] == 'benefit' and val <= thr) or
                (rule['type'] == 'cost' and val >= thr)
            )

            if needs_rec:
                gap = abs(val - thr)
                rng = self.VARIABLE_RANGES[feat]
                feat_range = float(rng['max'] - rng['min']) or 1
                norm_gap = gap / feat_range

                # Priority score: gap * weight
                priority = norm_gap * self.weights[feat]

                recommendations.append({
                    'label': rule['label'],
                    'short': rule['short'],
                    'feature': feat,
                    'gap': round(gap, 2),
                    'priority_score': round(priority, 4)
                })

        # Sort by priority
        recommendations = sorted(
            recommendations,
            key=lambda x: x['priority_score'],
            reverse=True
        )

        # Take top 3
        top_recommendations = recommendations[:3]

        return {
            'performance_category': performance,
            'topsis_score': topsis,
            'total_recommendations': len(recommendations),
            'top_recommendations': [
                {
                    'priority': i + 1,
                    'label': rec['label'],
                    'short': rec['short']
                }
                for i, rec in enumerate(top_recommendations)
            ]
        }

    def get_student_profile(self, student_data: Dict[str, float]) -> Dict:
        """Get complete student profile berdasarkan DSS."""

        result = self.get_recommendations(student_data)

        # Determine student archetype untuk gamification
        perf = result['performance_category']
        topsis = result['topsis_score']

        if perf == 'Tinggi':
            profile = 'High Performer'
            description = 'Performa akademik cemerlang! Pertahankan konsistensi.'
        elif perf == 'Sedang' and topsis > 0.5:
            profile = 'Struggling but Diligent'
            description = 'Aktif tapi perlu optimasi strategi belajar.'
        elif perf == 'Sedang':
            profile = 'Passive Average'
            description = 'Cukup stabil, tingkatkan engagement.'
        else:
            profile = 'Low Engagement'
            description = 'Butuh perhatian lebih, mari tingkatkan engagement!'

        return {
            'profile': profile,
            'description': description,
            'performance_category': perf,
            'topsis_score': topsis,
            'total_recommendations': result['total_recommendations'],
            'recommendations': result['top_recommendations']
        }
