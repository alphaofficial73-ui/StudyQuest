# ⚡ Quick Start Guide - DSS Gamification

## 🎯 Status: Ready to Test!

✅ Backend FastAPI setup complete  
✅ Frontend Next.js setup complete  
✅ Dataset loaded (1,044 students)  
⏳ Installing dependencies...

---

## 🚀 Start Development (After Installation)

### Step 1: Open 2 Terminals

#### Terminal 1 - Backend API
```bash
cd dss-gamification/backend
python main.py
```
**Expected output:**
```
INFO:     Uvicorn running on http://0.0.0.0:8000
```

#### Terminal 2 - Frontend App
```bash
cd dss-gamification/frontend
npm run dev
```
**Expected output:**
```
▲ Next.js 14.0.0
- Local: http://localhost:3000
```

---

## 🌐 Access Application

**Open browser:** `http://localhost:3000`

You should see:
- Purple gradient background
- "🎮 Learning Quest" title
- Left: Student form (6 inputs)
- Right: Profile result panel

---

## 📊 Test It Out

### Option A: Use Web Form (Easy)
1. Keep form defaults or modify values
2. Click "🎯 Analyze My Profile"
3. See results on right panel

### Option B: Use cURL (Manual Testing)
See `TEST_API.md` for detailed cURL commands

**Quick test:**
```bash
curl -X POST http://localhost:8000/api/analyze \
  -H "Content-Type: application/json" \
  -d '{"studytime":2,"absences":4,"dalc":1,"walc":2,"famsup":1,"activities":0}'
```

---

## 🎮 What You're Testing

### Form Inputs (6 variables)
| Field | Range | Example |
|-------|-------|---------|
| Study Time | 1-4 (category) | 2 = 2-5 hours/week |
| Absences | 0-75 days | 4 = 4 days |
| School Alcohol | 1-5 scale | 1 = very low |
| Weekend Alcohol | 1-5 scale | 2 = low |
| Family Support | 0/1 binary | 1 = yes |
| Activities | 0/1 binary | 0 = no |

### Expected Results
- **Profile:** One of 4 archetypes with emoji
- **Performance:** Category (Rendah/Sedang/Tinggi)
- **Score:** TOPSIS (0.0-1.0 with progress bar)
- **Recommendations:** Up to 6 personalized strategies

---

## 🧪 Test Scenarios

### Struggling Student (Many Problems)
```
studytime: 1, absences: 15, dalc: 4, walc: 5
famsup: 0, activities: 0
```
**Expect:** ⚠️ Low Engagement, 4+ recommendations

### Average Student (Balanced)
```
studytime: 2, absences: 4, dalc: 1, walc: 2
famsup: 1, activities: 0
```
**Expect:** ⚖️ Passive Average, 2-3 recommendations

### Star Student (Excellent)
```
studytime: 3, absences: 1, dalc: 1, walc: 1
famsup: 1, activities: 1
```
**Expect:** 🏆 High Performer, 0 recommendations

---

## 📂 Project Structure at a Glance

```
dss-gamification/
├── backend/
│   ├── main.py              ← FastAPI server
│   ├── dss_engine.py        ← Core DSS logic
│   ├── student_dss_final.csv ← Dataset
│   └── requirements.txt
│
├── frontend/
│   ├── app/
│   │   ├── page.jsx         ← Homepage
│   │   ├── layout.jsx
│   │   ├── globals.css
│   │   └── components/
│   │       ├── StudentForm.jsx
│   │       └── ResultCard.jsx
│   ├── package.json
│   └── tailwind.config.js
│
├── README.md                ← Full documentation
├── TEST_API.md             ← API testing guide
├── DEVELOPMENT_STATUS.md   ← Progress tracking
└── QUICK_START.md          ← This file
```

---

## ⚙️ API Endpoints (For Reference)

| Endpoint | Method | Purpose |
|----------|--------|---------|
| `/` | GET | Root check |
| `/api/health` | GET | Health status |
| `/api/analyze` | POST | **Analyze student (main)** |
| `/api/sample-students` | GET | Demo data |
| `/api/profiles` | GET | Profile info |
| `/api/recommendations` | GET | Recommendation types |

---

## 🔧 Troubleshooting

### "Connection refused" on frontend
- ❌ Backend not running on :8000
- ✅ Start backend first (Terminal 1)

### "Port already in use" 
- Backend: `lsof -i :8000` (macOS/Linux) or Task Manager (Windows)
- Frontend: `lsof -i :3000`

### Form not submitting
- Check browser console (F12)
- Ensure backend is running
- Check CORS is enabled in main.py

### "CSV not found"
- Verify `student_dss_final.csv` is in `backend/` folder
- Check file has correct columns

---

## 📚 Learn More

- **DSS Algorithm Details:** See markdown documentation file
- **API Documentation:** OpenAPI at `http://localhost:8000/docs`
- **Frontend Components:** Check `/frontend/app/components/`
- **Backend Logic:** Check `/backend/dss_engine.py`

---

## 🎯 Next: Phase 2 Goals

After Phase 1 testing works smoothly:

- [ ] Database setup (users, characters, quests)
- [ ] Quest system (link recommendations to tasks)
- [ ] Character with stats & levels
- [ ] Achievement/badge system
- [ ] Admin dashboard

See `DEVELOPMENT_STATUS.md` for detailed Phase 2 roadmap.

---

## ✨ Quick Feature Summary

### Core Features (Ready Now ✅)
- Student profile analysis form
- DSS recommendations (6 types)
- Performance classification
- TOPSIS scoring

### Coming Soon 🚀
- Character leveling system
- Quest/mission system
- Achievement badges
- UI theme evolution
- Progress analytics

---

**🎮 Happy testing! Fill the form and see your learning profile!**

For questions, check the documentation files or review the code comments.

---

*Last Updated: May 29, 2026*
