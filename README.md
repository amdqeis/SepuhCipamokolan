<div align="center">
  <img src="frontend/public/sepuh-icon.jpg" alt="Logo Sepuh Cipamokolan" width="84" />
  <h1>【 Sepuh Cipamokolan 】</h1>
  <p>Platform pendataan lansia dan pemantauan kesejahteraan di tingkat RW Kelurahan Cipamokolan.</p>
</div>

<div align="center">

![Last Commit](https://img.shields.io/github/last-commit/amdqeis/SepuhCipamokolan?style=for-the-badge&color=1d4ed8&logo=git&logoColor=ffffff&labelColor=0f172a)
![License](https://img.shields.io/badge/LICENSE-MIT-2563eb?style=for-the-badge&logo=open-source-initiative&logoColor=ffffff&labelColor=0f172a)
![Repo Size](https://img.shields.io/github/repo-size/amdqeis/SepuhCipamokolan?style=for-the-badge&color=3b82f6&logo=files&logoColor=ffffff&label=SIZE&labelColor=0f172a)

</div>

<div align="center">
  <h2>• overview •</h2>
</div>

<details>
  <summary>Features</summary>

  - **Dashboard Pemantauan 4 Tab**: ringkasan **Profil Demografi** (total lansia, jenis kelamin, kelompok usia, peta sebaran lokasi), **Kondisi Kesehatan** (status umum, prevalensi penyakit kronis, status gizi), **Kesejahteraan Sosial** (kondisi tempat tinggal, dukungan keluarga, kebutuhan mendesak), serta **Kebutuhan &amp; Potensi** (partisipasi BKL dan hobi/minat).
  - **Tabel Data &amp; Filter Wilayah**: daftar warga lansia lengkap dengan pencarian nama/NIK/alamat, filter tanggal acuan, filter jenis kelamin/kelompok usia/RW, kategori nilai ADL (Activity of Daily Living), serta aksi detail, ubah, hapus, dan hapus massal.
  - **Input Manual &amp; Skor ADL**: formulir multi-bagian mencakup data pribadi, kesehatan, kesejahteraan sosial, keluarga pendamping, serta perhitungan skor kemandirian Barthel/ADL otomatis (`Ketergantungan Total` hingga `Mandiri`).
  - **Templat, Impor &amp; Rekap Excel**: unduh templat `.xlsm`, unggah data massal Excel, serta ekspor rekapitulasi terstruktur.
  - **Autentikasi &amp; Pemulihan Sandi**: sesi `HttpOnly` berbasis cookie untuk akun `admin` dan `kader`, serta alur lupa/reset kata sandi melalui email SMTP.

</details>

<details>
  <summary>Tech stack</summary>

  | Layer | Technology | Purpose |
  | --- | --- | --- |
  | Frontend | Next.js 16, React 19, TypeScript, Tailwind CSS 4, Radix UI | Antarmuka dashboard, tabel data, peta, dan formulir pendataan |
  | Visualization &amp; Maps | Recharts 3, Mapbox GL | Grafik demografi/kesehatan dan peta sebaran titik lokasi lansia |
  | Backend | Python, Flask, Flask-SQLAlchemy, Flask-Migrate, Gunicorn | REST API `/api/*`, kalkulasi ADL, dan pemrosesan data |
  | Data Processing | Pandas, GeoPandas, OpenPyXL, Shapely | Parsing/ekspor workbook Excel dan agregasi analitik wilayah |
  | Database | PostgreSQL | Penyimpanan data lansia, kesehatan, kesejahteraan, pendamping, dan ADL |
  | Security &amp; Email | Flask-Bcrypt, Flask-CORS, Flask-Mail | Hashing kata sandi, sesi cookie `HttpOnly`, dan email reset kata sandi |

</details>

<details>
  <summary>Quick start (prerequisites &amp; installation)</summary>

  Prasyarat:
  - Python 3.12 dan `pip` atau `uv`
  - Node.js `>= 20` dan npm
  - PostgreSQL

  Langkah menjalankan backend (Flask di `http://127.0.0.1:8000`):

  ```bash
  git clone https://github.com/amdqeis/SepuhCipamokolan.git
  cd SepuhCipamokolan/backend

  python3 -m venv .venv
  source .venv/bin/activate
  pip install -r requirements.txt
  ```

  Buat file `backend/.env` dengan variabel `DATABASE_URL`, `SECRET_KEY`, dan `FRONTEND_URL` (gunakan skema `postgresql+psycopg2://...` bila menggunakan SQLAlchemy 2.1+), lalu jalankan server:

  ```bash
  flask --app app run --host 127.0.0.1 --port 8000
  ```

  Untuk menjalankan server produksi WSGI:

  ```bash
  gunicorn wsgi:app
  ```

  Langkah menjalankan frontend (Next.js di `http://127.0.0.1:3000`):

  ```bash
  cd ../frontend
  npm install
  NEXT_PUBLIC_API_URL=http://127.0.0.1:8000 npm run dev
  ```

  Catatan: nilai `NEXT_PUBLIC_API_URL` diisi tanpa akhiran `/api` karena klien frontend otomatis menambahkan prefix `/api`.

</details>

<details>
  <summary>Repository structure &amp; architecture overview</summary>

  ```text
  .
  ├── backend/
  │   ├── app.py                   # Factory &amp; inisialisasi ekstensi Flask
  │   ├── config.py                # Konfigurasi database, sesi, SMTP, dan CORS
  │   ├── models.py                # Model SQLAlchemy (User, Lansia, Kesehatan, Kesejahteraan, Keluarga, ADL)
  │   ├── api.py                   # Blueprint REST API /api/*
  │   ├── adlForm.py               # Logika pemrosesan formulir ADL
  │   ├── error.py                 # Penanganan error API
  │   ├── requirements.txt         # Dependensi Python backend
  │   ├── static/file/             # Templat Excel pendataan (LansiaTemplate.xlsm)
  │   └── wsgi.py                  # Entrypoint Gunicorn WSGI
  ├── docs/                        # Aset preview aplikasi
  └── frontend/
      ├── app/                     # Halaman login, dashboard, data-table, input-data, forgot-password
      ├── components/              # Komponen navbar, grafik, peta, tabel, dan formulir
      ├── hooks/                   # Context autentikasi (use-auth)
      ├── lib/                     # Helper fetch REST API (api.ts)
      └── public/                  # Ikon dan aset statis
  ```

  Alur arsitektur sistem:

  ```text
  [Browser: Next.js 16 + Recharts + Mapbox GL]
                  |
                  v  /api/* (cookie session HttpOnly + credentials: include)
        [Flask Backend (api.py)]
          |-- Validasi, kalkulasi usia/ADL, ekspor/impor Excel
                  |
                  v
            [PostgreSQL]
  (users, lansia, kesehatan_lansia,
   kesejahteraan_sosial, keluarga_pendamping, daily_living)
  ```

</details>

<div align="center">
  <h2>• preview •</h2>
</div>

| Dashboard Demografi, Kesehatan &amp; Sosial | Tabel Data, Input Manual &amp; Impor Excel |
| :---: | :---: |
| <img src="docs/demo-dashboard-lansia.gif" alt="Preview Dashboard Sepuh Cipamokolan" /> | <img src="docs/demo-data-input-lansia.gif" alt="Preview Data dan Input Sepuh Cipamokolan" /> |

<div align="center">
  <h2>• api, authentication &amp; configuration •</h2>
</div>

<details>
  <summary>Authentication &amp; session management</summary>

  - Login melalui `POST /api/login` memverifikasi hash kata sandi `Flask-Bcrypt` dan menyimpan `user_id`, `username`, serta `role` (`admin`/`kader`) pada cookie sesi `HttpOnly` berdurasi 24 jam (`SESSION_COOKIE_SECURE=True` pada konfigurasi produksi).
  - Seluruh request frontend menggunakan `credentials: "include"` dengan CORS terbatas pada origin `FRONTEND_URL`.
  - Pemulihan kata sandi mengirim tautan token satu kali pakai dari tabel `password_reset_tokens` melalui Gmail SMTP (`Flask-Mail`).

</details>

<details>
  <summary>API endpoints &amp; examples</summary>

  Seluruh endpoint terdaftar pada blueprint `/api` di [backend/api.py](backend/api.py).

  | Method | Endpoint | Description |
  | --- | --- | --- |
  | `POST` | `/api/login`, `/api/logout` | Masuk dan keluar sesi pengguna |
  | `GET` | `/api/check-auth` | Cek status autentikasi sesi aktif |
  | `POST/PUT` | `/api/forgot-password`, `/api/reset-password` | Permintaan token dan reset kata sandi via email |
  | `GET/POST` | `/api/lansia` | Daftar berpaginasi/filter dan tambah data lansia |
  | `GET/PUT/DELETE` | `/api/lansia/<id>` | Detail, perbarui, dan hapus satu catatan lansia |
  | `POST` | `/api/lansia/bulk-delete` | Hapus massal berdasarkan daftar ID |
  | `GET` | `/api/dashboard/demographics`, `/health`, `/social-welfare`, `/needs-potential` | Data agregasi empat tab dashboard |
  | `GET` | `/api/dashboard/urgent-need-details/<need_type>` | Daftar lansia berdasarkan kebutuhan mendesak |
  | `GET` | `/api/lansia-locations`, `/api/filter-options` | Titik koordinat peta dan opsi filter tabel |
  | `GET` | `/api/export-template`, `/api/export-recap` | Unduh templat `.xlsm` dan rekapitulasi Excel |
  | `POST` | `/api/upload-excel`, `/api/rekapan-excel` | Impor massal Excel dan pengolahan rekap |

  Contoh `POST /api/login`:

  ```json
  {
    "username": "admin",
    "password": "your-password"
  }
  ```

  Contoh respons `200 OK`:

  ```json
  {
    "message": "Login successful",
    "user": {
      "id": 1,
      "username": "admin",
      "email": "admin@sepuh.local",
      "role": "admin"
    }
  }
  ```

</details>

<details>
  <summary>Environment variables</summary>

  Variabel berikut mengacu pada [backend/config.py](backend/config.py) dan `frontend/lib/api.ts`.

  | Variable | Scope | Required | Description |
  | --- | --- | --- | --- |
  | `DATABASE_URL` | Backend | Yes | DSN koneksi PostgreSQL (gunakan `postgresql+psycopg2://` pada SQLAlchemy 2.1+) |
  | `SECRET_KEY` | Backend | Yes | Kunci penandatanganan sesi Flask |
  | `FRONTEND_URL` | Backend | Yes | Origin frontend untuk CORS dan tautan reset kata sandi |
  | `MAIL_USERNAME`, `MAIL_PASSWORD`, `MAIL_DEFAULT_SENDER` | Backend | No | Kredensial Gmail SMTP untuk fitur lupa kata sandi |
  | `NEXT_PUBLIC_API_URL` | Frontend | Yes | URL dasar backend Flask tanpa akhiran `/api` |

</details>

<div align="center">
  <h2>• testing, ci &amp; deployment •</h2>
</div>

<details>
  <summary>Verification &amp; deployment</summary>

  Pemeriksaan build frontend lokal:

  ```bash
  cd frontend
  NEXT_PUBLIC_API_URL=http://127.0.0.1:8000 npm run build
  ```

  Repositori ini belum menyertakan suite pengujian otomatis maupun workflow CI. Untuk deployment server, jalankan backend menggunakan WSGI `gunicorn wsgi:app` di belakang reverse proxy HTTPS bersama build produksi Next.js (`npm run build && npm run start`).

</details>

<div align="center">
  <h2>• versioning, contributing &amp; license •</h2>
</div>

<details>
  <summary>Versioning &amp; changelog</summary>

  Proyek ini mengikuti **Semantic Versioning** (`MAJOR.MINOR.PATCH`) dengan rilis resmi dicatat di GitHub Releases.

  | Version | Summary |
  | --- | --- |
  | `v1.0.0` | Rilis perdana Sepuh Cipamokolan dengan dashboard 4 tab, peta sebaran, tabel data berfilter, formulir ADL, impor/ekspor Excel, dan autentikasi sesi |

</details>

<details>
  <summary>Contributing &amp; code of conduct</summary>

  1. **Fork** repositori `amdqeis/SepuhCipamokolan` dan buat **feature branch** dari `master`.
  2. Siapkan PostgreSQL lokal, `backend/.env`, dan jalankan `npm install` di `frontend/`.
  3. Pastikan `npm run build` di `frontend/` lulus sebelum membuka Pull Request.
  4. Gunakan gaya **Conventional Commits** (`feat:`, `fix:`, `docs:`, `refactor:`, `chore:`).
  5. Buka **Pull Request** lengkap dengan nomor isu terkait dan tangkapan layar bila mengubah antarmuka.

  **Code of Conduct**: jaga diskusi teknis tetap profesional dan saling menghargai. Jangan mengunggah data pribadi warga asli, file `.env`, atau kredensial ke repositori publik.

</details>

<details>
  <summary>License</summary>

  Proyek ini dilisensikan di bawah [MIT License](LICENSE).

</details>
