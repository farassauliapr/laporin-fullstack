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