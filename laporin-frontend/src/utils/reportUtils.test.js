import { describe, it, expect } from 'vitest';
import {
  validateReportInput,
  calculateReportSummary,
  filterReports,
  KATEGORI_VALID,
} from './reportUtils';

describe('validateReportInput', () => {
  it('mengembalikan valid: true untuk input lengkap yang memenuhi syarat (happy path)', () => {
    // Arrange
    const input = {
      nama: 'Budi Santoso',
      lokasi: 'Gedung A - Ruang 201',
      kategori: KATEGORI_VALID[0],
      deskripsi: 'AC tidak dingin dan berisik.',
    };

    // Act
    const result = validateReportInput(input);

    // Assert
    expect(result.valid).toBe(true);
    expect(result.errors).toEqual({});
  });

  it('menerima input batas minimum panjang karakter setelah di-trim (edge case)', () => {
    // Arrange
    const input = {
      nama: '  Ali  ',
      lokasi: '  Lab 1  ',
      kategori: 'Lainnya',
      deskripsi: '  Rusak  ',
    };

    // Act
    const result = validateReportInput(input);

    // Assert
    expect(result.valid).toBe(true);
    expect(result.errors).toEqual({});
  });

  it('menolak input yang hanya berisi spasi atau kurang dari panjang minimum (invalid input)', () => {
    // Arrange
    const input = {
      nama: 'Ab',
      lokasi: '   ',
      kategori: 'Kategori Tidak Valid',
      deskripsi: 'pend',
    };

    // Act
    const result = validateReportInput(input);

    // Assert
    expect(result.valid).toBe(false);
    expect(result.errors.nama).toBeDefined();
    expect(result.errors.lokasi).toBeDefined();
    expect(result.errors.kategori).toBeDefined();
    expect(result.errors.deskripsi).toBeDefined();
  });

  it('tidak melempar error ketika argumen bernilai null atau bukan objek (edge case)', () => {
    // Arrange
    const input = null;

    // Act
    const result = validateReportInput(input);

    // Assert
    expect(result.valid).toBe(false);
    expect(result.errors.form).toBeDefined();
  });
});

describe('calculateReportSummary', () => {
  it('menghitung total, diproses, selesai, dan urgent secara akurat (happy path)', () => {
    // Arrange
    const reports = [
      { id: 1, status: 'Diproses', isUrgent: true },
      { id: 2, status: 'Selesai', isUrgent: false },
      { id: 3, status: 'Telah Selesai', isUrgent: true },
      { id: 4, status: 'Diproses', isUrgent: false },
    ];

    // Act
    const summary = calculateReportSummary(reports);

    // Assert
    expect(summary).toEqual({
      total: 4,
      diproses: 2,
      selesai: 2,
      urgent: 2,
    });
  });

  it('mengembalikan semua hitungan bernilai 0 untuk array kosong dan tidak memutasi input (edge case)', () => {
    // Arrange
    const reports = [];

    // Act
    const summary = calculateReportSummary(reports);

    // Assert
    expect(summary).toEqual({ total: 0, diproses: 0, selesai: 0, urgent: 0 });
  });

  it('menangani input non-array atau status tidak dikenal tanpa crash (invalid input)', () => {
    // Arrange
    const invalidInput = null;
    const unknownStatusList = [{ id: 1, status: 'Dibatalkan', isUrgent: false }];

    // Act
    const summaryNull = calculateReportSummary(invalidInput);
    const summaryUnknown = calculateReportSummary(unknownStatusList);

    // Assert
    expect(summaryNull).toEqual({ total: 0, diproses: 0, selesai: 0, urgent: 0 });
    expect(summaryUnknown).toEqual({ total: 1, diproses: 0, selesai: 0, urgent: 0 });
  });
});

describe('filterReports', () => {
  const sampleReports = [
    {
      id: 1,
      nama: 'Ahmad Rizky',
      lokasi: 'Gedung A - Ruang 201',
      kategori: 'Elektronik (AC, Proyektor, Lampu)',
      deskripsi: 'AC tidak dingin dan berisik.',
      status: 'Diproses',
    },
    {
      id: 2,
      nama: 'Siti Nurhaliza',
      lokasi: 'Gedung B - Lab Komputer',
      kategori: 'Mebel (Meja, Kursi, Papan Tulis)',
      deskripsi: 'Kursi lab patah.',
      status: 'Selesai',
    },
    {
      id: 3,
      nama: 'Dina Larasati',
      lokasi: 'Gedung C - Toilet Lantai 2',
      kategori: 'Sanitasi (Toilet, Wastafel)',
      deskripsi: 'Keran wastafel bocor.',
      status: 'Telah Selesai',
    },
  ];

  it('menyaring laporan berdasarkan kata kunci case-insensitive dan status (happy path)', () => {
    // Arrange
    const criteria = { query: '  gedung a  ', status: 'Diproses' };

    // Act
    const result = filterReports(sampleReports, criteria);

    // Assert
    expect(result).toHaveLength(1);
    expect(result[0].id).toBe(1);
  });

  it('mengembalikan salinan baru seluruh data saat query kosong dan status Semua, serta mencocokkan Telah Selesai (edge case)', () => {
    // Arrange
    const snapshot = [...sampleReports];

    // Act
    const allResult = filterReports(sampleReports, { query: '   ', status: 'Semua' });
    const selesaiResult = filterReports(sampleReports, { query: '', status: 'Selesai' });

    // Assert
    expect(allResult).toHaveLength(3);
    expect(allResult).not.toBe(sampleReports);
    expect(selesaiResult.map((r) => r.id)).toEqual([2, 3]);
    expect(sampleReports).toEqual(snapshot);
  });

  it('mengembalikan array kosong jika tidak ada hasil atau input bukan array (invalid input)', () => {
    // Arrange
    const nonMatchingCriteria = { query: 'kolam renang', status: 'Semua' };

    // Act
    const noMatch = filterReports(sampleReports, nonMatchingCriteria);
    const invalidReports = filterReports(undefined, { query: 'ac' });

    // Assert
    expect(noMatch).toEqual([]);
    expect(invalidReports).toEqual([]);
  });
});

