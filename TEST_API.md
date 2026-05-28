# 🧪 API Testing Guide

## Quick API Testing dengan cURL atau Postman

### 1. Health Check
```bash
curl http://localhost:8000/api/health
```

Expected response:
```json
{
  "status": "healthy",
  "dss_engine": "loaded",
  "students_in_dataset": 1044
}
```

### 2. Analyze Sample Student A (Problem Student)
```bash
curl -X POST http://localhost:8000/api/analyze \
  -H "Content-Type: application/json" \
  -d '{
    "studytime": 1,
    "absences": 18,
    "dalc": 3,
    "walc": 4,
    "famsup": 0,
    "activities": 0
  }'
```

Expected: Low Engagement profile, many recommendations

### 3. Analyze Sample Student B (Average)
```bash
curl -X POST http://localhost:8000/api/analyze \
  -H "Content-Type: application/json" \
  -d '{
    "studytime": 2,
    "absences": 4,
    "dalc": 1,
    "walc": 2,
    "famsup": 1,
    "activities": 0
  }'
```

Expected: Passive Average profile, few recommendations

### 4. Analyze Sample Student C (High Performer)
```bash
curl -X POST http://localhost:8000/api/analyze \
  -H "Content-Type: application/json" \
  -d '{
    "studytime": 3,
    "absences": 1,
    "dalc": 1,
    "walc": 1,
    "famsup": 1,
    "activities": 1
  }'
```

Expected: High Performer profile, no recommendations needed

### 5. Get Sample Students Info
```bash
curl http://localhost:8000/api/sample-students
```

### 6. Get Available Profiles
```bash
curl http://localhost:8000/api/profiles
```

### 7. Get Recommendations Catalog
```bash
curl http://localhost:8000/api/recommendations
```

## Frontend Testing

Once both backend and frontend are running:
- Open `http://localhost:3000` in browser
- Fill the form with various student profiles
- Click "Analyze My Profile"
- Check results display

## Example Test Scenarios

### Scenario 1: Struggling Student Needs Help
```
studytime: 1 (very low)
absences: 15 (high)
dalc: 4 (high)
walc: 5 (very high)
famsup: 0 (no)
activities: 0 (no)
```
**Expected:** Low Engagement, multiple recommendations

### Scenario 2: Diligent but Struggling
```
studytime: 2 (medium)
absences: 8 (moderate)
dalc: 1 (low)
walc: 2 (low)
famsup: 1 (yes)
activities: 1 (yes)
```
**Expected:** Struggling but Diligent, 1-2 recommendations

### Scenario 3: Star Student
```
studytime: 4 (very high)
absences: 0 (none)
dalc: 1 (very low)
walc: 1 (very low)
famsup: 1 (yes)
activities: 1 (yes)
```
**Expected:** High Performer, no recommendations

## CORS Testing

Frontend should be able to call backend API. If CORS error:
1. Check backend is running on `:8000`
2. Frontend is on `:3000`
3. Backend CORS is set to `["*"]` (or specific frontend origin)

## Performance Metrics

- TOPSIS Score Range: 0.0 - 1.0
  - < 0.3: Poor condition
  - 0.3 - 0.6: Moderate
  - > 0.6: Good condition

- Recommendation Count: 0-6
  - 0: All indicators optimal
  - 1-2: Minor improvements needed
  - 3-4: Multiple areas to improve
  - 5-6: Significant intervention needed
