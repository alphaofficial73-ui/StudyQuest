# 🚀 StudyQuest — Deployment Guide

Deploy ke production gratis pakai:
- **Vercel** untuk frontend (Next.js)
- **Hugging Face Spaces** untuk backend (FastAPI dengan Docker)

Total waktu: ~20-30 menit. Semuanya gratis selamanya.

---

## ✅ Pre-Flight Check

Sebelum mulai, pastikan kamu punya:
- [x] Akun **GitHub** (sudah)
- [ ] Akun **Vercel** — https://vercel.com (sign in dengan GitHub)
- [ ] Akun **Hugging Face** — https://huggingface.co/join
- [x] Git terinstall di komputer

---

## 📦 STEP 1: Push Project ke GitHub

Dari folder `dss-gamification/`:

```bash
git init
git add .
git commit -m "Initial commit: StudyQuest DSS prototype"

# Di GitHub, buat repo baru kosong (nama bebas, misal: "studyquest")
# Lalu link & push:
git remote add origin https://github.com/USERNAME/studyquest.git
git branch -M main
git push -u origin main
```

Verifikasi: buka `https://github.com/USERNAME/studyquest` — folder `backend/` dan `frontend/` harus muncul.

---

## 🤗 STEP 2: Deploy Backend ke Hugging Face Spaces

### 2a. Create Space

1. Buka https://huggingface.co/new-space
2. Isi:
   - **Owner:** akun kamu
   - **Space name:** `studyquest-backend` (bebas, tapi catat namanya)
   - **License:** MIT (atau pilih lain)
   - **SDK:** **Docker** (penting! pilih Docker, bukan Streamlit/Gradio)
   - **Visibility:** Public
3. Klik **Create Space**

### 2b. Push backend code ke Space

HF Spaces adalah git repo terpisah. Clone Space-mu lalu copy backend:

```bash
# Clone Space-mu (URL ada di tab "Files" Space)
git clone https://huggingface.co/spaces/USERNAME/studyquest-backend
cd studyquest-backend

# Copy semua isi backend/ dari project utama
cp -r ../path/ke/dss-gamification/backend/* .

# Pastikan file ini ada:
# - Dockerfile
# - README.md (dengan frontmatter YAML)
# - main.py, dss_engine.py, quest_engine.py, analytics.py
# - requirements.txt
# - student_dss_final.csv

git add .
git commit -m "Deploy backend"
git push
```

> 💡 **Tips Windows:** Pakai `xcopy` atau Explorer drag-drop kalau `cp -r` tidak available.

### 2c. Tunggu build

HF Spaces akan auto-build Docker image (~3-5 menit). Lihat tab **"Logs"**. Setelah selesai, status berubah jadi **"Running"**.

Catat URL Space-mu — format-nya:
```
https://USERNAME-studyquest-backend.hf.space
```

### 2d. Test backend

```bash
curl https://USERNAME-studyquest-backend.hf.space/api/health
```
Harus return: `{"status":"healthy","dss_engine":"loaded","students_in_dataset":1044}`

---

## 🚀 STEP 3: Deploy Frontend ke Vercel

### 3a. Import project

1. Buka https://vercel.com/new
2. Pilih repo GitHub `studyquest` yang barusan dibuat
3. Klik **Import**

### 3b. Konfigurasi project

Di halaman config:

| Setting | Value |
|---|---|
| **Framework Preset** | Next.js (auto-detected) |
| **Root Directory** | `frontend` ← klik "Edit" lalu pilih `frontend` |
| **Build Command** | (biarkan default: `next build`) |
| **Output Directory** | (biarkan default) |

### 3c. Set Environment Variable

Klik **Environment Variables**, tambahkan:

| Key | Value |
|---|---|
| `NEXT_PUBLIC_API_URL` | `https://USERNAME-studyquest-backend.hf.space` |

⚠️ **TANPA trailing slash** di akhir URL. Pakai URL Space dari Step 2c.

### 3d. Deploy

Klik **Deploy**. Tunggu ~2 menit. Akan dapat URL: `https://studyquest-xyz.vercel.app`.

### 3e. Test

Buka URL Vercel-mu. Verifikasi:
- ✅ Tidak ada banner merah "Backend offline"
- ✅ Tab Insights menampilkan charts (artinya backend terhubung)
- ✅ Form Daily Log bisa submit dan dapat analysis

---

## 🎉 DONE! Share URL Vercel-mu

URL Vercel adalah link yang kamu share ke teman-teman:
```
https://studyquest-xyz.vercel.app
```

---

## 🔧 Troubleshooting

### "Backend offline" banner di Vercel
- **Penyebab:** `NEXT_PUBLIC_API_URL` salah atau Space mati
- **Fix:** Cek URL Space di HuggingFace masih `Running` (bukan `Sleeping` — Spaces tidak sleep di free tier Docker, harusnya selalu hidup). Lalu di Vercel: Settings → Environment Variables → pastikan URL benar tanpa slash di akhir → Redeploy.

### Charts di Insights menampilkan "Failed to load"
- Sama seperti di atas — masalah konektivitas backend.

### Build Vercel error: "Module not found"
- Pastikan Root Directory di Vercel di-set ke `frontend`, bukan root project.

### HF Spaces build error
- Cek tab **Logs** di Space. Biasanya:
  - `requirements.txt` ada error → cek file
  - File missing → pastikan `student_dss_final.csv` ke-push (cek dengan `git ls-files` lokal)

### CORS error di browser console
- Backend CORS sekarang `["*"]` (open). Kalau mau lebih aman, edit `backend/main.py`:
  ```python
  allow_origins=["https://studyquest-xyz.vercel.app"]
  ```
  Lalu push ulang ke HF Space.

---

## 🔄 Update Code

Setelah deploy pertama, untuk update code:

```bash
# Frontend changes:
git add . && git commit -m "Update frontend" && git push
# → Vercel auto-deploy

# Backend changes:
cd /path/ke/studyquest-backend  # HF Space clone
# Copy file backend yang berubah
git add . && git commit -m "Update backend" && git push
# → HF Space auto-rebuild
```

---

## 💸 Costs

| Service | Cost | Notes |
|---|---|---|
| Vercel | **$0** | Free tier: unlimited deploys for personal/hobby |
| Hugging Face Spaces | **$0** | Free tier untuk Docker Space: 2 vCPU, 16GB RAM, always-on |
| GitHub | **$0** | Public repo unlimited |

**Total: $0/bulan, permanen.**

---

## 📋 Checklist Setelah Deploy

- [ ] URL Vercel bisa diakses dari HP teman
- [ ] Coba submit form Daily Log dari device lain
- [ ] Insights tab menampilkan semua charts
- [ ] Ranking tab compute percentile dengan benar
- [ ] Mini-game Tic-Tac-Toe bisa dimainkan
- [ ] LocalStorage persist (refresh page → data masih ada)

Selamat, project DSS-mu sekarang public! 🎮
