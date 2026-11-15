export class Laporan {
  id: number;            // Tipe 1: number
  nama: string;          // Tipe 2: string
  lokasi: string;
  kategori: string;
  deskripsi: string;
  foto: string | null;
  status: string;
  isUrgent: boolean;     // Tipe 3: boolean
  tanggalLapor: string;  // Tipe 4: ISO Date string
}