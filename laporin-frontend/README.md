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

![](image.png)