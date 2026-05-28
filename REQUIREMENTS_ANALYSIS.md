# 📋 DSS Gamification Prototype - Requirements Analysis

**Date:** May 29, 2026  
**Project:** Decision Support System (DSS) with Gamification for Personalized Learning Strategy  
**Requirement Level:** Prototype MVP (Phase 1)

---

## 🎯 Project Vision (From Discussion)

> **"Prototype Decision Support System yang memberikan rekomendasi strategi belajar personal berdasarkan performa dan profil perilaku siswa, dengan UI seperti games yang terdapat karakter yang bisa di-upgrade, quest yang bisa dilakukan, achievement, dan UI yang berevolusi seiring level naik."**

---

## 📊 CORE DSS REQUIREMENTS (Non-Negotiable)

### ✅ 1. Student Performance Analysis
- **Input Variables:** 6 behavioral/academic factors
  - Study time (jam belajar/minggu)
  - Absences (hari absen)
  - Alcohol consumption (school day & weekend)
  - Family support (dukungan keluarga)
  - Extracurricular activities (kegiatan ekstrakurikuler)
  
- **Output:** Personalized learning strategy recommendations
  - Must be based on DSS algorithm (TOPSIS + Decision Tree)
  - Prioritized recommendations (top 3-6)
  - Context-aware (why each recommendation matters)

- **Student Profiling:** 4 behavioral archetypes
  - High Performer (prestasi tinggi, konsisten)
  - Low Engagement (minim engagement, butuh dukungan)
  - Passive Average (cukup stabil, pasif)
  - Struggling but Diligent (aktif tapi nilai rendah)

### ✅ 2. Recommendation Types (6 Built-in)
Each recommendation should map to actionable strategies:

| # | Recommendation | Context | Action Example |
|---|---|---|---|
| 1 | Kurangi Absensi | High absences affect grades | "Attend 7 consecutive days" |
| 2 | Tambah Jam Belajar | Low study time | "Study 2-5 hours this week" |
| 3 | Kurangi Alkohol Hari Kerja | School day alcohol consumption | "Avoid on school days" |
| 4 | Kurangi Alkohol Weekend | Weekend alcohol consumption | "Reduce weekend activity" |
| 5 | Ikut Aktivitas Positif | No extracurricular engagement | "Join 1 activity" |
| 6 | Tingkatkan Dukungan Keluarga | Lack of family support | "Talk to family about goals" |

### ✅ 3. Scoring & Metrics
- **TOPSIS Score:** 0-1 (condition proximity to ideal state)
- **Performance Category:** Rendah/Sedang/Tinggi
- **Recommendation Count:** 0-6 (how many areas need improvement)
- **Priority Ranking:** Based on AHP weights (impact on performance)

---

## 🎮 GAMIFICATION ELEMENTS (Phase 1 MVP)

### 1. Character System (UI Component)
**What:** Visual representation of student's learning journey
- **Display:** Character card/avatar showing student profile
- **Stats:**
  - Level (1-10 for MVP, based on profile improvement)
  - Experience Points (earned from completing recommendations)
  - Current Profile Type (visual indicator)
  - Study Streak (consecutive days)
  
**Integration with DSS:**
- Character appearance reflects current student profile
- Level increases as recommendations are completed
- Stats updated based on DSS output

**MVP Scope:**
- Static character display (Phase 1)
- Dynamic appearance (Phase 2: unlockable skins)
- Animation/leveling (Phase 2: celebration effects)

### 2. Quest System (Core Gamification)
**What:** Recommendations become actionable quests
- **Mapping:** Each DSS recommendation → 1 quest
  
| Recommendation | Quest Type | Evidence Type | Duration |
|---|---|---|---|
| Kurangi Absensi | Attendance | Check-in logs | 7 days |
| Tambah Jam Belajar | Study Session | Screenshot/photo | Weekly |
| Kurangi Alkohol | Behavior | Self-report | Weekly |
| Ikut Aktivitas | Engagement | Photo/certificate | 1 month |
| Dukungan Keluarga | Communication | Screenshot | 1 week |

**Quest Features:**
- Quest appears after analysis (based on recommendations)
- Clear objective & deadline
- Evidence submission (photo, screenshot, log)
- Progress tracking
- Completion status

**MVP Scope:**
- Simple quest display & submission (Phase 1)
- Smart validation system (Phase 2)
- Quest chains/campaigns (Phase 2)

### 3. Achievement System (Motivation)
**What:** Badges/milestones for progress
- **Achievement Types:**
  - Learning Milestones (completed 3 study quests → "Study Buddy")
  - Profile Evolution (improved from Low Engagement → "Rising Star")
  - Consistency (7-day streak → "Persistent Learner")
  - Category Unlock (reached High Performer → "Excellence")

**MVP Scope:**
- 6-8 basic achievements (Phase 1)
- Visual badges in profile (Phase 1)
- Analytics dashboard (Phase 2)

### 4. Character Progression & UI Evolution (Visual Feedback)
**What:** UI changes as student improves
- **Level Thresholds:**
  - Level 1-3: Basic UI (purple/blue theme)
  - Level 4-6: Enhanced UI (gold accents, animations)
  - Level 7-10: Premium UI (custom colors per profile type)

- **What Changes:**
  - UI color scheme
  - Character appearance
  - Background/theme
  - UI complexity/details

**MVP Scope:**
- Basic theme variation (Phase 1: 2-3 themes)
- Full dynamic theming (Phase 2)

---

## 🏗️ ARCHITECTURE MAPPING

### Current State (What We Have)
```
Backend (FastAPI)
├── DSS Engine ✅
│   ├── TOPSIS Scoring ✅
│   ├── Decision Tree Classification ✅
│   ├── Recommendation Generation ✅
│   └── Profile Mapping ✅
└── API Endpoints ✅

Frontend (React)
├── Student Input Form ✅
├── Results Display ✅
└── Basic UI ✅

Database
└── (Not yet - CSV file only)
```

### MVP Requirements (Phase 1)

#### Backend Needs:
- [x] DSS analysis (existing)
- [ ] Quest generation logic (convert recommendations → quests)
- [ ] Quest submission endpoints
- [ ] Simple validation (mark complete)
- [ ] User session management (optional for MVP)

#### Frontend Needs:
- [x] Input form (existing)
- [x] Results display (existing)
- [ ] **Character Profile Card**
  - Profile type display
  - Current level
  - Stats summary
  - XP/progress bar
  
- [ ] **Quest Board**
  - Quest list (from recommendations)
  - Quest details modal
  - Submit evidence form
  
- [ ] **Achievement Gallery**
  - Earned badges
  - Progress to next achievement
  
- [ ] **UI Theme System**
  - Dynamic theming based on level
  - Color variables per profile type

#### Database/Storage Needs:
- [ ] User profile storage
- [ ] Quest history
- [ ] Achievement tracking
- [ ] Character stats
- **MVP:** LocalStorage (browser) / Simple SQLite

---

## 📐 USER FLOW (MVP)

### Primary Flow:
```
1. User arrives → Home page
2. User fills form → Student data input
3. User clicks "Analyze" → DSS analysis
4. System shows:
   - Student profile & character
   - Current level & stats
   - Top 3 recommendations
   - Available quests
5. User clicks quest → Quest details modal
6. User submits evidence → Completion
7. System updates:
   - XP gained
   - Level up (if threshold reached)
   - Achievement unlocked (if earned)
   - UI theme refreshed (if level changed)
8. User sees updated character & profile
```

### Alternative Flows:
- View character profile separately
- View achievement gallery
- Check quest history
- Change input data & re-analyze

---

## ✨ FEATURES BREAKDOWN (MVP vs Phase 2)

### ✅ MUST HAVE (Phase 1 - MVP)
1. **DSS Core:**
   - [x] Student form input (6 variables)
   - [x] Performance analysis
   - [x] Profile classification
   - [x] Recommendation generation
   
2. **Gamification Base:**
   - [ ] Character display (basic)
   - [ ] Quest generation from recommendations
   - [ ] Simple quest submission
   - [ ] Basic level system (1-5 for MVP)
   - [ ] 3-5 basic achievements
   
3. **UI/UX:**
   - [ ] Character card component
   - [ ] Quest board/list
   - [ ] Achievement showcase
   - [ ] Basic theme variation (2 themes)
   - [ ] Profile-based color coding

### 🚀 NICE TO HAVE (Phase 2)
1. **Database:**
   - [ ] Persistent user data
   - [ ] Full quest history
   - [ ] Analytics dashboard
   
2. **Advanced Gamification:**
   - [ ] Character customization (skins, colors)
   - [ ] Dynamic appearance updates
   - [ ] Achievement chains
   - [ ] Leaderboard/comparison
   - [ ] Social sharing
   
3. **Enhanced Features:**
   - [ ] Smart quest validation (AI-based)
   - [ ] Video submission support
   - [ ] Community quests
   - [ ] Mentor/coach role
   - [ ] Advanced analytics

### 📅 DEFER TO PHASE 3+
- Authentication/login system
- Multi-user platform
- Mobile app
- Email notifications
- Advanced AI recommendations

---

## 🎯 SUCCESS CRITERIA (MVP)

### Functional:
- [x] DSS analysis completes in <1 second
- [ ] Form to character profile in 2 clicks
- [ ] Quest submission in 1 click
- [ ] Level up visible immediately
- [ ] All 6 recommendations have corresponding quests

### UX:
- [ ] Intuitive character progression
- [ ] Clear quest objectives
- [ ] Visual feedback on every action
- [ ] Responsive on mobile (375px+)
- [ ] <3 second page load

### Business:
- [ ] User completes at least 1 quest per analysis
- [ ] 80% of users understand their profile
- [ ] Visual progression motivates continued engagement
- [ ] Easy to extend to Phase 2 features

---

## 🔄 INTEGRATION POINTS

### DSS → Gamification:
```
DSS Analysis Output
├── Profile Type → Character appearance
├── Performance Category → Level assignment
├── Recommendations (6) → Quest generation
├── TOPSIS Score → XP/progress calculation
└── Improvement status → Achievement check
```

### User Interaction:
```
User Action
├── Submit quest → Update progress
├── Earn 100 XP → Level up
├── Complete achievement set → Unlock new theme
└── New analysis → Character refresh
```

---

## 📝 IMPLEMENTATION NOTES

### Backend Changes Needed:
```python
# New endpoints needed:
POST /api/quest/submit              # Submit quest evidence
GET /api/user/{id}/quests          # Get quest history
GET /api/user/{id}/achievements    # Get achievements
POST /api/user/{id}/analyze        # Store analysis history
PUT /api/user/{id}/character       # Update character stats
```

### Frontend Components Needed:
```
components/
├── Character/
│   ├── CharacterCard.jsx           # Display character
│   ├── LevelUpNotification.jsx     # Level up animation
│   └── StatsDisplay.jsx            # Show stats
├── Quest/
│   ├── QuestBoard.jsx              # Quest list
│   ├── QuestCard.jsx               # Individual quest
│   ├── QuestModal.jsx              # Quest details
│   └── SubmissionForm.jsx          # Evidence submission
├── Achievement/
│   ├── AchievementGallery.jsx      # Badges display
│   └── AchievementCard.jsx         # Individual badge
└── Theme/
    ├── useTheme.js                 # Theme context
    └── themeConfig.js              # Theme definitions
```

---

## 🎨 DESIGN PRINCIPLES

### Keep DSS Central:
- Recommendations are PRIMARY
- Gamification is SECONDARY (engagement wrapper)
- Every game element ties to learning strategy

### Relevance:
- Quests align with actual recommendations
- Achievements reflect real progress
- Levels show genuine improvement

### Motivation:
- Visual feedback on every action
- Clear path to next milestone
- Celebrate small wins
- Progress always visible

### Simplicity:
- MVP has 1 flow: analyze → see character → do quests
- No unnecessary complexity
- Clear progression path
- Easy to understand

---

## 📊 COMPARISON: Current vs Target

| Aspect | Current (After Phase 1 Setup) | Target MVP | Gap |
|--------|---|---|---|
| DSS Analysis | ✅ Complete | ✅ Complete | None |
| Character Display | Basic card | Interactive component | Need UI |
| Quests | Recommendation text | Full quest system | Need backend & UI |
| Achievements | Mentioned | 3-5 badges | Need design & logic |
| Theme Evolution | None | 2-3 theme variants | Need CSS system |
| Data Persistence | CSV only | LocalStorage | Need storage |
| User Flow | Analysis only | Full gamification loop | Need integration |

---

## ⏱️ ESTIMATED EFFORT (Phase 1 MVP)

| Component | Hours | Priority |
|---|---|---|
| Quest system (backend) | 4-6 | 🔴 High |
| Quest UI (frontend) | 4-6 | 🔴 High |
| Character display & progression | 3-4 | 🔴 High |
| Achievement system | 2-3 | 🟡 Medium |
| Theme system | 2-3 | 🟡 Medium |
| Data persistence (LocalStorage) | 2-3 | 🟡 Medium |
| Testing & refinement | 4-5 | 🔴 High |
| **Total** | **20-30 hours** | - |

---

## ✅ CHECKLIST FOR MVP COMPLETION

- [ ] DSS analysis returns recommendations ✅ (Done)
- [ ] Character card displays student profile
- [ ] Quest system converts recommendations to actionable tasks
- [ ] Quest submission with evidence (photo/screenshot)
- [ ] Level system (1-5 for MVP, based on quest completion)
- [ ] 3-5 basic achievements unlockable
- [ ] Theme variation (2-3 distinct UI themes per level)
- [ ] LocalStorage persistence (between sessions)
- [ ] Mobile responsive (375px+)
- [ ] All 6 recommendations have corresponding quests
- [ ] Clear user flow (analyze → character → quests → achievements)
- [ ] Performance: <1s analysis, <2s UI updates
- [ ] Documentation complete
- [ ] Tested with sample data

---

## 💡 KEY DECISIONS

1. **Keep DSS as center:** Gamification wraps DSS, not replaces
2. **Recommendations = Quests:** Direct mapping for clarity
3. **Local data first:** No backend DB needed for MVP
4. **Simple level system:** 1-5 levels (not 1-50) for MVP
5. **Theme, not character:** UI evolution (not detailed avatar)
6. **Evidence-based:** Real submissions (photos/screenshots)

---

## 🚀 Next Phase (Phase 2) Preview

Once MVP is complete & validated:
- Database integration (user persistence)
- Character customization (skins, colors)
- Advanced quest types (group challenges, campaigns)
- Analytics dashboard
- Admin panel for tracking
- Social features (if applicable)

---

**This document ensures MVP remains a DSS prototype with meaningful gamification that drives engagement without losing the core learning strategy focus.**

