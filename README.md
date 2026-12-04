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

---

## Bab 12: Testing & Optimisasi Performa (Frontend)

Pada tahap ini, aplikasi **LaporIn** ditingkatkan pada sisi *frontend* (`laporin-frontend` — React + Vite + Tailwind CSS) dengan menambahkan *automated unit test* menggunakan **Vitest** (pola *Arrange–Act–Assert*) serta menerapkan optimisasi performa yang diukur dengan **Google Lighthouse**.

### 1. Fungsi JavaScript Murni & Kontrak Fungsi (`src/utils/reportUtils.js`)

1. **`validateReportInput(input)`**
   - **Seharusnya terjadi:** Melakukan *trim* spasi pada `nama`, `lokasi`, dan `deskripsi`; mengembalikan `{ valid: true, errors: {} }` jika `nama` minimal 3 karakter, `lokasi` tidak kosong, `kategori` termasuk dalam `KATEGORI_VALID`, dan `deskripsi` minimal 5 karakter; mengembalikan `{ valid: false, errors }` berisi pesan spesifik per field jika tidak valid.
   - **Tidak seharusnya terjadi:** Melempar *exception* jika `input` bernilai `null`/`undefined`/bukan objek, meloloskan input yang hanya berisi spasi, atau menerima kategori di luar `KATEGORI_VALID`.

2. **`calculateReportSummary(reports)`**
   - **Seharusnya terjadi:** Menghitung `total` laporan, `diproses` (`status === 'Diproses'`), `selesai` (`status === 'Selesai'` atau `'Telah Selesai'`), dan `urgent` (`isUrgent === true`).
   - **Tidak seharusnya terjadi:** Memutasi array `reports` asli, *crash* saat `reports` kosong/`null`/bukan array (mengembalikan semua `0`), atau memasukkan status tidak dikenal ke dalam `diproses`/`selesai`.

3. **`filterReports(reports, { query, status })`**
   - **Seharusnya terjadi:** Menyaring laporan berdasarkan `query` (*case-insensitive*, *trimmed*) pada field `nama`, `lokasi`, `kategori`, atau `deskripsi`, serta berdasarkan `status` (`'Semua'`, `'Diproses'`, atau `'Selesai'` yang mencakup `'Telah Selesai'`), lalu mengembalikan array baru.
   - **Tidak seharusnya terjadi:** Memutasi array `reports` asli, sensitif huruf besar/kecil atau spasi tepi pada `query`, atau melempar error bila `reports` bukan array/`null`.

### 2. Automated Unit Testing (`Vitest` — Pola Arrange–Act–Assert)
Pengujian ditulis di `laporin-frontend/src/utils/reportUtils.test.js` (total **10 test case**, minimal 3 per fungsi yang mencakup *happy path*, *edge case*, dan *invalid input*).

Menjalankan test:
```bash
cd laporin-frontend
npm test
```

![Hasil Unit Test Vitest](docs/screenshots/BAB12-unit-test.png)

### 3. Audit Performa Awal (Lighthouse Sebelum Optimisasi)
Audit Lighthouse pada halaman utama Dashboard (`http://localhost:4173`) sebelum optimisasi menghasilkan:
- **Performance:** `95` | **Accessibility:** `100` | **Best Practices:** `100` | **SEO:** `83`
- **Core Metrics:** FCP `0.8 s`, **LCP `2.9 s`**, TBT `0 ms`, **CLS `0.004`**, Speed Index `0.8 s`.
- **3 Rekomendasi Teratas:**
  1. **LCP request discovery (`lcp-discovery-insight`):** Gambar latar `Navbar` memakai CSS `background-image` (`w=1920`) sehingga tidak ditemukan langsung di DOM dan tidak memakai `fetchpriority="high"`.
  2. **Improve image delivery (`image-delivery-insight`):** Gambar bukti di tabel (`ReportCard`) berukuran lebih besar dari ukuran render `64×64` dan belum dikompresi ke format WebP.
  3. **Render-blocking requests (`render-blocking-insight`):** Stylesheet CSS memblokir *initial render* (~`150 ms`).

![Lighthouse Sebelum Optimisasi](docs/screenshots/BAB12-lighthouse-before.png)

### 4. Optimisasi Performa yang Diterapkan
1. **Optimisasi Gambar (`Navbar.jsx`, `ReportCard.jsx`, `ReportDetail.jsx`, `src/utils/imageUtils.js`):**
   - Mengganti CSS `background-image` pada `Navbar` menjadi tag `<img>` berdimensi eksplisit (`width="960" height="64"`), format WebP (`w=960&h=128&q=60&fm=webp`), `fetchPriority="high"`, serta `<link rel="preconnect" href="https://images.unsplash.com" crossorigin />` di `index.html`.
   - Menambahkan `width="64" height="64"`, `loading="lazy"`, `decoding="async"`, kompresi WebP melalui `getOptimizedPhotoUrl`, serta *fallback* placeholder SVG saat `foto` kosong.
2. **Menghindari Render Ulang Berlebihan & Code Splitting (`App.jsx`, `Navbar.jsx`, `SummaryCards.jsx`, `TechnicianList.jsx`, `ReportCard.jsx`, `ReportList.jsx`, `ReportDetail.jsx`):**
   - Membungkus komponen dengan `React.memo`, menstabilkan handler dengan `useCallback`, dan menyimpan hasil komputasi `calculateReportSummary` serta `filterReports` dengan `useMemo`.
   - Menerapkan `React.lazy()` + `<Suspense>` pada `AuthPage`, `ReportForm`, dan `ReportDetail` agar *bundle* awal lebih ringan.
3. **Debouncing Input Pencarian (`src/hooks/useDebounce.js`, `ReportList.jsx`):**
   - Menambahkan input pencarian dan filter status dengan `useDebounce(searchInput, 300)` sehingga proses penyaringan tidak dijalankan pada setiap ketikan tombol.
4. **Pagination Daftar Laporan (`ReportList.jsx`):**
   - Membatasi tampilan maksimal `5` laporan per halaman dengan kontrol navigasi *Sebelumnya* / *Berikutnya*, alih-alih merender seluruh baris sekaligus.

### 5. Perbandingan Skor Lighthouse Sebelum vs Sesudah

| Metrik / Kategori | Sebelum | Sesudah | Perubahan |
| :--- | :---: | :---: | :--- |
| **Performance** | `95` | **`100`** | **+5 poin** |
| **Accessibility** | `100` | **`100`** | Tetap optimal |
| **Best Practices** | `100` | **`100`** | Tetap optimal |
| **SEO** | `83` | **`92`** | **+9 poin** |
| **Largest Contentful Paint (LCP)** | `2.9 s` | **`1.8 s`** | **1.1 s lebih cepat (-37.9%)** |
| **Cumulative Layout Shift (CLS)** | `0.004` | **`0`** | **Stabil sempurna (0 shift)** |
| **Improve Image Delivery** | Score `0.5` | **Score `1` (Pass)** | Payload gambar optimal |

**Penjelasan Dampak:**
Mengubah gambar *hero/navbar* menjadi `<img>` WebP berukuran sesuai kebutuhan (`960×128`) dengan `fetchPriority="high"` dan `preconnect` mempercepat penemuan serta pengunduhan elemen LCP secara signifikan (`2.9 s` $\to$ `1.8 s`). Penambahan atribut `width`/`height` dan `loading="lazy"` menghilangkan *layout shift* (`CLS: 0`) dan mencegah pemborosan bandwidth gambar *below-the-fold*. Sementara itu, kombinasi `React.memo`, `useMemo`, `useCallback`, `useDebounce`, *code splitting*, dan *pagination* menjaga *main thread* tetap ringan saat daftar laporan dan interaksi pencarian bertumbuh.

![Lighthouse Sesudah Optimisasi](docs/screenshots/BAB12-lighthouse-after.png)

### 6. Tampilan Antarmuka Web (Desktop & Mobile)
- **Tampilan Desktop:**
  ![Tampilan Desktop Bab 12](docs/screenshots/BAB12-tampilan-desktop.png)
- **Tampilan Mobile (Responsif):**
  ![Tampilan Mobile Bab 12](docs/screenshots/BAB12-tampilan-mobile.png)