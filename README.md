# 🎮 DSS Gamification - Learning Strategy Recommendation System

A gamified Decision Support System that provides personalized learning strategy recommendations based on student behavioral profiles and academic performance using AHP, TOPSIS, and Decision Tree algorithms.

## 📊 Project Structure

```
dss-gamification/
├── backend/              # FastAPI DSS Engine
│   ├── main.py          # FastAPI application
│   ├── dss_engine.py    # Core DSS logic (TOPSIS, Decision Tree, Recommendations)
│   ├── requirements.txt  # Python dependencies
│   └── student_dss_final.csv  # Historical dataset (1,044 students)
│
└── frontend/            # Next.js React UI
    ├── app/
    │   ├── page.jsx                    # Homepage
    │   ├── layout.jsx                  # Root layout
    │   ├── globals.css                 # Global styles
    │   └── components/
    │       ├── StudentForm.jsx         # Input form
    │       └── ResultCard.jsx          # Result display
    ├── package.json
    ├── next.config.js
    └── tailwind.config.js
```

## 🚀 Quick Start

### Prerequisites
- Python 3.9+
- Node.js 18+
- npm or yarn

### 1. Backend Setup

```bash
cd backend

# Create virtual environment
python -m venv venv

# Activate venv
# Windows:
venv\Scripts\activate
# macOS/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Run FastAPI server
python main.py
```

Backend akan jalan di `http://localhost:8000`

**Check health:** `http://localhost:8000/api/health`

### 2. Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Run development server
npm run dev
```

Frontend akan jalan di `http://localhost:3000`

## 🎯 Features

### Core DSS Algorithms
- **AHP (Analytical Hierarchy Process)**: Weighted criteria importance
- **TOPSIS (Technique for Order Preference by Similarity to Ideal Solution)**: Multi-criteria decision making
- **Decision Tree**: Performance classification & recommendation thresholds

### Input Variables (6 features)
- **studytime**: Study hours/week (1-4 category)
- **absences**: Days absent (0-75)
- **Dalc**: School day alcohol consumption (1-5)
- **Walc**: Weekend alcohol consumption (1-5)
- **famsup**: Family support (0/1 binary)
- **activities**: Extracurricular participation (0/1 binary)

### Output
- **Student Profile**: 4 types (High Performer, Low Engagement, Passive Average, Struggling but Diligent)
- **TOPSIS Score**: 0-1 condition indicator
- **Recommendations**: Up to 6 personalized strategies

### Recommendation Types
1. 🏫 Kurangi Absensi (Reduce Absences)
2. 📚 Tambah Jam Belajar (Increase Study Time)
3. 🚫 Kurangi Alkohol Hari Kerja (Reduce School Day Alcohol)
4. 🚫 Kurangi Alkohol Weekend (Reduce Weekend Alcohol)
5. 🏃 Ikut Aktivitas Positif (Join Activities)
6. 👨‍👩‍👧 Tingkatkan Dukungan Keluarga (Increase Family Support)

## 📚 Dataset

- **Source**: UCI Student Performance Dataset (Math + Portuguese)
- **Students**: 1,044 total (395 Math + 649 Portuguese)
- **Variables**: 34 demographic, academic, and behavioral features
- **Target**: G3 (final grade)

## 🎮 Gamification (Planned Phase 2)

### Character System
- Level-based progression
- Appearance upgrades
- Stats reflecting DSS profile

### Quest System
- Recommendations → Quests
- Photo/evidence submission
- Progress tracking

### Achievement System
- Milestone badges
- Profile evolution
- Reward system

## 📡 API Endpoints

### Health Check
```bash
GET /api/health
```

### Analyze Student
```bash
POST /api/analyze
Content-Type: application/json

{
  "studytime": 2,
  "absences": 4,
  "dalc": 1,
  "walc": 2,
  "famsup": 1,
  "activities": 0
}
```

Response:
```json
{
  "profile": "High Performer",
  "description": "Performa akademik cemerlang! Pertahankan konsistensi.",
  "performance_category": "Tinggi",
  "topsis_score": 0.8921,
  "total_recommendations": 0,
  "recommendations": []
}
```

### Get Sample Students
```bash
GET /api/sample-students
```

### Get Profiles
```bash
GET /api/profiles
```

### Get Recommendations Info
```bash
GET /api/recommendations
```

## 🛠️ Tech Stack

### Backend
- **FastAPI** - Modern Python web framework
- **Pandas/NumPy** - Data processing & TOPSIS computation
- **Scikit-learn** - Decision Tree classifier
- **Uvicorn** - ASGI server

### Frontend
- **Next.js 14** - React framework with App Router
- **Tailwind CSS** - Utility-first styling
- **Axios** - HTTP client
- **Zustand** - State management (optional)

## 📝 Development Notes

### Current Status
- ✅ Backend DSS engine complete
- ✅ FastAPI API endpoints ready
- ✅ Frontend MVP with form input & results
- ✅ Gamification UI placeholders
- 🚧 Quest system (Phase 2)
- 🚧 Achievement system (Phase 2)
- 🚧 Database integration (Phase 2)

### Next Steps
1. Connect database for user profiles
2. Implement quest submission system
3. Build character avatar with leveling
4. Add achievement tracking
5. Create admin dashboard

## 🐛 Troubleshooting

### Backend won't start
- Check Python version: `python --version` (need 3.9+)
- Ensure venv is activated
- Check port 8000 not in use: `lsof -i :8000` (macOS/Linux)

### Frontend CORS error
- Backend CORS is set to `["*"]` for development
- Change to specific origins in production

### CSV file not found
- Ensure `student_dss_final.csv` is in `backend/` folder
- Check file has correct columns

## 📞 Support

For questions about DSS methodology:
- AHP: Data-driven weights from historical student correlations
- TOPSIS: Multi-criteria scoring based on ideal positive/negative solutions
- Decision Tree: Interpretable rules for thresholds and classifications

## 📄 License

Academic project - Free to use and modify

---

**Built with 🎮 for learning optimization**
