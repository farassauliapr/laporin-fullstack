# LaporIn — Sistem Pengaduan Fasilitas Kampus (Full-Stack)

**LaporIn** adalah aplikasi web *full-stack* yang dirancang untuk memudahkan mahasiswa maupun civitas akademika dalam melaporkan dan memantau status kerusakan fasilitas kampus (seperti perangkat elektronik, mebel kelas, hingga sanitasi). 

Proyek ini mengintegrasikan antarmuka **React + Tailwind CSS** pada sisi *frontend* dengan **NestJS (REST API berarsitektur MVC)** pada sisi *backend*.

---

## Arsitektur & Fitur Utama

### 1. Backend (`laporin-backend` — NestJS)
- **Struktur MVC & Dependency Injection:** Memisahkan lapisan *Entity* (`Laporan`), *Service* (`LaporanService`), dan *Controller* (`LaporanController`) menggunakan *dependency injection*.
- **Operasi CRUD Lengkap (`/laporan`):** Mendukung endpoint `GET` (semua data & berdasarkan ID), `POST` (tambah laporan), `PATCH` (ubah status/data laporan), dan `DELETE` (hapus laporan) dengan penyimpanan *in-memory array*.
- **Validasi Input Global (`class-validator`):** Menggunakan `ValidationPipe` secara global dan aturan DTO (`CreateLaporanDto` & `UpdateLaporanDto`) meliputi `@IsString`, `@IsNotEmpty`, `@MinLength`, `@IsIn`, `@IsBoolean`, dan `@IsOptional`.
- **Penanganan Error (*Exception Handling*):**
  - `404 NotFoundException`: Ketika ID laporan yang dicari, diubah, atau dihapus tidak ditemukan.
  - `409 ConflictException`: Ketika laporan kerusakan serupa pada lokasi yang sama sudah masuk dan masih berstatus *Diproses*.

### 2. Frontend (`laporin-frontend` — React)
- Terhubung langsung ke REST API NestJS menggunakan `fetch` API untuk melakukan alur penuh: menampilkan daftar laporan, membuat laporan baru, mengubah status penyelesaian, serta menghapus laporan.

---

## Cara Menjalankan Proyek

### 1. Menjalankan Server Backend (NestJS)
```bash
cd laporin-backend
npm install
npm run start:dev
```
## Dokumentasi Pengujian (Screenshots)

### 1. Pengujian REST Client Endpoint (`/laporan`)

#### A. GET — Mengambil Semua Data Laporan (`200 OK`)
![GET Ambil Semua Laporan](<docs/screenshoots/GET - Ambil semua laporan .png>)

#### B. GET — Mengambil 1 Data Laporan Berdasarkan ID (`200 OK`)
![GET Ambil 1 Laporan](<docs/screenshoots/GET - Ambil 1 laporan berdasarkan ID .png>)

#### C. GET — Uji Error Data Tidak Ditemukan (`404 NotFoundException`)
![GET Error 404 Not Found](<docs/screenshoots/GET - Uji Error Data Tidak Ditemukan .png>)

#### D. POST — Menambah Laporan Baru (`201 Created`)
![POST Tambah Laporan Baru](<docs/screenshoots/POST - Tambah laporan baru .png>)

#### E. POST — Uji Error Data Duplikat (`409 ConflictException`)
![POST Error 409 Duplikat](<docs/screenshoots/POST - Uji Error Duplikat .png>)

#### F. POST — Uji Error Validasi DTO (`400 Bad Request`)
![POST Error 400 Validasi DTO](<docs/screenshoots/POST - Uji Error Validasi DTO .png>)

#### G. PATCH — Mengubah Status Laporan (`200 OK`)
![PATCH Ubah Status Laporan](<docs/screenshoots/PATCH - Ubah status laporan.png>)

#### H. DELETE — Menghapus Laporan (`200 OK`)
![DELETE Hapus Laporan](<docs/screenshoots/DELETE - Hapus laporan.png>)

---

### 2. Pengujian Integrasi Full-Stack (React + NestJS)

#### A. Form Tambah Laporan Baru (`POST`)
![Frontend Create](<docs/screenshoots/Frontend create.png>)

#### B. Laporan Baru Berhasil Ditambahkan & Muncul di Daftar
![Frontend Berhasil Buat Laporan](<docs/screenshoots/Frontend Berhasil buat laporan.png>)

#### C. Proses Ubah Status Laporan (`PATCH`)
![Frontend Update Status](<docs/screenshoots/Frontend update status.png>)

#### D. Status Laporan Berhasil Diperbarui
![Frontend Update Status Berhasil](<docs/screenshoots/Frontend update status berhasil.png>)

---



```markdown
---

## Bab 10: Integrasi Database PostgreSQL & Prisma ORM

Pada tahap ini, penyimpanan data backend **LaporIn** yang sebelumnya menggunakan array sementara di memori (*in-memory*) telah dimigrasikan ke database relasional **PostgreSQL** (`laporin_db`) menggunakan **Prisma ORM**, serta disinkronkan penuh dengan frontend **React**.

### Perubahan & Fitur Utama
- **Database PostgreSQL & Prisma Schema:** Mendefinisikan model `Laporan` pada `prisma/schema.prisma` dan menerapkan skema ke database menggunakan `npx prisma migrate dev`.
- **Operasi CRUD Permanen:** Seluruh endpoint (`GET`, `POST`, `PATCH`, `DELETE` pada `/laporan`) membaca dan menulis langsung ke PostgreSQL melalui `PrismaService`.
- **Query Lanjutan (`count` & `where`):** Menambahkan endpoint `GET /laporan/statistik` untuk menghitung total laporan, laporan berstatus `Diproses`, `Selesai`, serta laporan prioritas (`isUrgent: true`).
- **Sinkronisasi Full-Stack:** Frontend React terhubung langsung ke REST API NestJS sehingga data tetap bertahan secara permanen meskipun server dimatikan atau di-*restart*.

### Cara Menjalankan Proyek

1. **Setup & Jalankan Backend (`laporin-backend`):**
   ```bash
   cd laporin-backend
   npm install
   # Pastikan file .env sudah berisi DATABASE_URL PostgreSQL yang sesuai
   npx prisma migrate dev
   npm run start:dev

```

*(Opsional) Membuka antarmuka visual database:*

```bash
npx prisma studio

```

2. **Jalankan Frontend (`laporin-frontend`):**
```bash
cd laporin-frontend
npm install
npm run dev

```



### Dokumentasi Pengujian (Bab 10)

#### 1. Migrasi Prisma & Struktur Tabel PostgreSQL
- **Hasil Migrasi (`prisma migrate dev`):**
  ![Migrasi Prisma](docs/screenshoots/WEEK10-prisma-migrate.png.png)
- **Tampilan Data Tabel `Laporan` di Prisma Studio:**
  ![Prisma Studio](docs/screenshoots/WEEK10-prisma-studio.png)

#### 2. Pengujian Endpoint CRUD & Query Statistik
- **GET Semua Laporan (`GET /laporan`):**
  ![GET All Laporan](docs/screenshoots/WEEK10get-all.png)
- **GET Statistik Laporan (`GET /laporan/statistik`):**
  ![GET Statistik Laporan](docs/screenshoots/WEEK10get-statistik.png)
- **POST Tambah Laporan Baru (`POST /laporan`):**
  ![POST Create Laporan](docs/screenshoots/WEEK10Post-create.png)
- **PATCH Ubah Status Laporan (`PATCH /laporan/:id`):**
  ![PATCH Update Laporan](docs/screenshoots/WEEK10patch-update.png)
- **DELETE Hapus Laporan (`DELETE /laporan/:id`):**
  ![DELETE Laporan](docs/screenshoots/WEEK10-delete.png)

#### 3. Bukti Persistensi Data (Setelah Restart Server)
![Persistensi Data Restart Server](docs/screenshoots/WEEK10-persistensi-restart.png)

#### 4. Tampilan Antarmuka Web (Desktop & Mobile)
- **Tampilan Desktop:**
  ![Tampilan Desktop](docs/screenshoots/WEEK10-tampilan-desktop.png)
- **Tampilan Mobile (Responsif):**
  ![Tampilan Mobile](docs/screenshoots/WEEK10-tampilan-mobile.png)