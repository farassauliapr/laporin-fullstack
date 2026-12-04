export const KATEGORI_VALID = [
  'Elektronik (AC, Proyektor, Lampu)',
  'Mebel (Meja, Kursi, Papan Tulis)',
  'Sanitasi (Toilet, Wastafel)',
  'Lainnya',
];

/**
 * Memvalidasi input formulir laporan kerusakan fasilitas.
 *
 * Kontrak Fungsi:
 * - Seharusnya terjadi:
 *   1. Melakukan trim spasi pada nama, lokasi, dan deskripsi.
 *   2. Mengembalikan `{ valid: true, errors: {} }` jika nama >= 3 karakter,
 *      lokasi tidak kosong, kategori termasuk dalam `KATEGORI_VALID`,
 *      dan deskripsi >= 5 karakter.
 *   3. Mengembalikan `{ valid: false, errors: { ... } }` berisi pesan per field
 *      yang gagal validasi.
 * - Tidak seharusnya terjadi:
 *   1. Melempar exception jika argumen `input` bernilai `null`, `undefined`, atau bukan objek.
 *   2. Meloloskan input yang hanya berisi spasi (whitespace-only).
 *   3. Meloloskan kategori di luar daftar `KATEGORI_VALID`.
 */
export function validateReportInput(input) {
  const errors = {};

  if (!input || typeof input !== 'object') {
    return {
      valid: false,
      errors: { form: 'Data formulir laporan tidak valid.' },
    };
  }

  const nama = typeof input.nama === 'string' ? input.nama.trim() : '';
  const lokasi = typeof input.lokasi === 'string' ? input.lokasi.trim() : '';
  const kategori = typeof input.kategori === 'string' ? input.kategori : '';
  const deskripsi = typeof input.deskripsi === 'string' ? input.deskripsi.trim() : '';

  if (nama.length < 3) {
    errors.nama = 'Nama pelapor minimal 3 karakter.';
  }

  if (lokasi.length === 0) {
    errors.lokasi = 'Lokasi ruangan wajib diisi.';
  }

  if (!KATEGORI_VALID.includes(kategori)) {
    errors.kategori = 'Kategori fasilitas tidak valid.';
  }

  if (deskripsi.length < 5) {
    errors.deskripsi = 'Deskripsi kerusakan minimal 5 karakter.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

/**
 * Menghitung ringkasan jumlah laporan berdasarkan status dan urgensi.
 *
 * Kontrak Fungsi:
 * - Seharusnya terjadi:
 *   1. Menghitung `total` seluruh item valid pada array `reports`.
 *   2. Menghitung `diproses` untuk status `'Diproses'`, dan `selesai` untuk
 *      status `'Selesai'` atau `'Telah Selesai'`.
 *   3. Menghitung `urgent` untuk item dengan `isUrgent === true`.
 * - Tidak seharusnya terjadi:
 *   1. Memutasi array `reports` asli maupun elemen di dalamnya.
 *   2. Melempar error jika `reports` kosong, `null`, `undefined`, atau bukan array.
 *   3. Memasukkan status di luar daftar yang dikenal ke dalam `diproses` atau `selesai`.
 */
export function calculateReportSummary(reports) {
  if (!Array.isArray(reports) || reports.length === 0) {
    return { total: 0, diproses: 0, selesai: 0, urgent: 0 };
  }

  let diproses = 0;
  let selesai = 0;
  let urgent = 0;

  for (const item of reports) {
    if (!item || typeof item !== 'object') continue;
    if (item.status === 'Diproses') {
      diproses += 1;
    } else if (item.status === 'Selesai' || item.status === 'Telah Selesai') {
      selesai += 1;
    }
    if (item.isUrgent === true) {
      urgent += 1;
    }
  }

  return {
    total: reports.length,
    diproses,
    selesai,
    urgent,
  };
}

/**
 * Menyaring daftar laporan berdasarkan kata kunci pencarian dan filter status.
 *
 * Kontrak Fungsi:
 * - Seharusnya terjadi:
 *   1. Mencocokkan `query` (setelah trim, case-insensitive) pada field
 *      `nama`, `lokasi`, `kategori`, atau `deskripsi`.
 *   2. Menyaring berdasarkan `status` (`'Semua'`, `'Diproses'`, atau `'Selesai'`
 *      yang juga mencakup `'Telah Selesai'`).
 *   3. Mengembalikan array baru berisi laporan yang memenuhi kriteria.
 * - Tidak seharusnya terjadi:
 *   1. Memutasi array `reports` asli.
 *   2. Sensitif terhadap huruf kapital/kecil atau spasi di tepi `query`.
 *   3. Melempar error jika `reports` bukan array atau bernilai `null`/`undefined`.
 */
export function filterReports(reports, { query = '', status = 'Semua' } = {}) {
  if (!Array.isArray(reports) || reports.length === 0) {
    return [];
  }

  const normalizedQuery = typeof query === 'string' ? query.trim().toLowerCase() : '';

  return reports.filter((item) => {
    if (!item || typeof item !== 'object') return false;

    const matchesStatus =
      status === 'Semua' ||
      (status === 'Diproses' && item.status === 'Diproses') ||
      (status === 'Selesai' &&
        (item.status === 'Selesai' || item.status === 'Telah Selesai'));

    if (!matchesStatus) return false;

    if (!normalizedQuery) return true;

    const haystack = [item.nama, item.lokasi, item.kategori, item.deskripsi]
      .filter((v) => typeof v === 'string')
      .join(' ')
      .toLowerCase();

    return haystack.includes(normalizedQuery);
  });
}

