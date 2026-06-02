# Admin Panel Kurulum Kilavuzu

Bu proje Next.js frontend ve Python FastAPI backend kullanir. Admin paneli Clerk ile korunur ve veriler PostgreSQL'de saklanir.

## Gereksinimler

- Node.js 18+
- Python 3.10+
- PostgreSQL 14+
- Clerk hesabi (https://clerk.com)

## 1. PostgreSQL Kurulumu

### Database olustur
```bash
createdb portfolio_db
```

### Schema'yi yukle
```bash
cd python-backend
psql portfolio_db < schema.sql
```

### Seed data yukle (opsiyonel)
```bash
psql portfolio_db < seed.sql
```

## 2. Clerk Kurulumu

1. https://clerk.com adresinden hesap olustur
2. Yeni uygulama olustur
3. API Keys sayfasindan su bilgileri al:
   - Publishable Key
   - Secret Key
   - PEM Public Key (JWT verification icin)

### Clerk'te ayarlar
- Sign-in URL: `/admin/sign-in`
- After sign-in URL: `/admin`
- Sadece email/password authentication yeterli

## 3. Python Backend Kurulumu

```bash
cd python-backend

# Virtual environment olustur
python -m venv venv

# Aktive et
# Linux/Mac:
source venv/bin/activate
# Windows:
venv\Scripts\activate

# Bagimliliklari yukle
pip install -r requirements.txt
```

### Environment variables (.env dosyasi olustur)
```bash
cp .env.example .env
```

`.env` dosyasini duzenle:
```env
DATABASE_URL=postgresql://postgres:YOUR_PASSWORD@localhost:5432/portfolio_db

CLERK_PEM_PUBLIC_KEY="-----BEGIN PUBLIC KEY-----
YOUR_CLERK_PUBLIC_KEY_HERE
-----END PUBLIC KEY-----"

CLERK_ISSUER=https://YOUR_CLERK_INSTANCE.clerk.accounts.dev

NEXTJS_PUBLIC_PATH=../public

CORS_ORIGINS=http://localhost:3000
```

### Backend'i baslat
```bash
uvicorn main:app --reload --port 8000
```

Backend http://localhost:8000 adresinde calisacak.

## 4. Next.js Kurulumu

### Environment variables (.env.local dosyasi olustur)
```env
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_YOUR_KEY
CLERK_SECRET_KEY=sk_test_YOUR_KEY
NEXT_PUBLIC_CLERK_SIGN_IN_URL=/admin/sign-in
NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL=/admin
NEXT_PUBLIC_PYTHON_BACKEND_URL=http://localhost:8000
```

### Frontend'i baslat
```bash
pnpm dev
```

Frontend http://localhost:3000 adresinde calisacak.

## 5. Admin Paneline Erisim

1. http://localhost:3000/admin adresine git
2. Clerk sign-in sayfasina yonlendirileceksin
3. Clerk'te olusturdugum kullaniciyla giris yap
4. Admin paneline erisim saglanacak

## Dosya Yapisi

```
/
├── app/
│   ├── admin/           # Admin panel sayfalari
│   │   ├── layout.tsx   # Admin layout (sidebar)
│   │   ├── page.tsx     # Dashboard
│   │   ├── projects/    # Proje yonetimi
│   │   ├── contact/     # Iletisim ayarlari
│   │   ├── about/       # Hakkimda ayarlari
│   │   └── profile/     # Profil ayarlari
│   └── project/[id]/    # Proje detay sayfasi
├── components/
│   └── admin/           # Admin componentleri
├── lib/
│   └── api.ts          # API client
├── middleware.ts        # Clerk auth middleware
└── python-backend/      # Python FastAPI backend
    ├── main.py          # Ana uygulama
    ├── config.py        # Yapilandirma
    ├── database.py      # Veritabani baglantisi
    ├── schema.sql       # Database schema
    ├── seed.sql         # Ornek veriler
    ├── routes/          # API endpointleri
    ├── middleware/      # Auth middleware
    └── utils/           # Yardimci fonksiyonlar
```

## API Endpointleri

### Public (auth gerektirmez)
- `GET /api/site-data` - Tum site verilerini getirir
- `GET /api/projects` - Aktif projeleri getirir
- `GET /api/projects/{id}` - Tek proje getirir

### Admin (Clerk auth gerektirir)
- `GET /api/projects/all` - Tum projeleri getirir (pasif dahil)
- `POST /api/projects` - Yeni proje olusturur
- `PUT /api/projects/{id}` - Proje gunceller
- `DELETE /api/projects/{id}` - Proje siler
- `PUT /api/profile` - Profil gunceller
- `PUT /api/contact` - Iletisim bilgileri gunceller
- `PUT /api/about` - Hakkimda bilgileri gunceller
- `POST /api/upload` - Gorsel yukler

## Production Deployment

### Python Backend
- Ayri bir VPS veya cloud service (Railway, Render, DigitalOcean) kullanabilirsiniz
- Gunicorn ile production'da calistirin:
  ```bash
  gunicorn main:app -w 4 -k uvicorn.workers.UvicornWorker -b 0.0.0.0:8000
  ```

### Next.js Frontend
- Vercel'e deploy edebilirsiniz
- Environment variable'lari Vercel dashboard'dan ayarlayin
- `NEXT_PUBLIC_PYTHON_BACKEND_URL` production backend URL'ini gostermeli

### CORS Ayarlari
Production'da `CORS_ORIGINS` environment variable'ini frontend domain'inizi icermeli:
```env
CORS_ORIGINS=https://yourdomain.com,https://www.yourdomain.com
```

## Sorun Giderme

### Backend baglanti hatasi
- PostgreSQL servisinin calistigindan emin olun
- DATABASE_URL'in dogru oldugundan emin olun
- Python virtual environment'in aktif oldugundan emin olun

### Clerk auth hatasi
- CLERK_PEM_PUBLIC_KEY'in dogru formatda oldugundan emin olun
- CLERK_ISSUER URL'inin dogru oldugundan emin olun
- Next.js ve Python backend'deki Clerk ayarlarinin eslestigindn emin olun

### Gorsel yukleme hatasi
- NEXTJS_PUBLIC_PATH'in dogru oldugundan emin olun
- public/uploads klasorunun yazilabilir oldugundan emin olun
