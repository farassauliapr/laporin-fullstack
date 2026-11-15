import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { CreateLaporanDto } from './dto/create-laporan.dto';
import { UpdateLaporanDto } from './dto/update-laporan.dto';
import { Laporan } from './entities/laporan.entity';

@Injectable()
export class LaporanService {
  private daftarLaporan: Laporan[] = [
    {
      id: 1,
      nama: 'Ahmad Rizky',
      lokasi: 'Gedung A - Ruang 201',
      kategori: 'Elektronik (AC, Proyektor, Lampu)',
      deskripsi: 'AC tidak dingin dan mengeluarkan suara bising.',
      foto: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?q=80&w=200&auto=format&fit=crop',
      status: 'Diproses',
      isUrgent: true,
      tanggalLapor: '2026-11-15',
    },
    {
      id: 2,
      nama: 'Siti Nurhaliza',
      lokasi: 'Gedung B - Laboratorium Komputer',
      kategori: 'Mebel (Meja, Kursi, Papan Tulis)',
      deskripsi: 'Kursi lab patah pada bagian kaki kanan.',
      foto: 'https://images.unsplash.com/photo-1580481072645-022f9a6d1270?q=80&w=200&auto=format&fit=crop',
      status: 'Telah Selesai',
      isUrgent: false,
      tanggalLapor: '2026-11-14',
    },
  ];

  create(createLaporanDto: CreateLaporanDto): Laporan {
    //  ConflictException jika laporan di lokasi & deskripsi sama masih Diproses
    const isDuplicate = this.daftarLaporan.some(
      (item) =>
        item.lokasi.toLowerCase() === createLaporanDto.lokasi.toLowerCase() &&
        item.deskripsi.toLowerCase() === createLaporanDto.deskripsi.toLowerCase() &&
        item.status === 'Diproses',
    );

    if (isDuplicate) {
      throw new ConflictException(
        `Laporan kerusakan serupa di "${createLaporanDto.lokasi}" sudah masuk dan sedang diproses.`,
      );
    }

    const laporanBaru: Laporan = {
      id: Date.now(),
      nama: createLaporanDto.nama,
      lokasi: createLaporanDto.lokasi,
      kategori: createLaporanDto.kategori,
      deskripsi: createLaporanDto.deskripsi,
      foto: createLaporanDto.foto || null,
      status: 'Diproses',
      isUrgent: createLaporanDto.isUrgent ?? false,
      tanggalLapor: new Date().toISOString().split('T')[0],
    };

    this.daftarLaporan.unshift(laporanBaru);
    return laporanBaru;
  }

  findAll(): Laporan[] {
    return this.daftarLaporan;
  }

  findOne(id: number): Laporan {
    const laporan = this.daftarLaporan.find((item) => item.id === id);
    // Skenario Error 2: NotFoundException jika ID tidak ditemukan
    if (!laporan) {
      throw new NotFoundException(`Laporan dengan ID ${id} tidak ditemukan.`);
    }
    return laporan;
  }

  update(id: number, updateLaporanDto: UpdateLaporanDto): Laporan {
    const laporan = this.findOne(id); // Otomatis melempar NotFoundException jika tidak ada
    Object.assign(laporan, updateLaporanDto);
    return laporan;
  }

  remove(id: number): { message: string } {
    const index = this.daftarLaporan.findIndex((item) => item.id === id);
    if (index === -1) {
      throw new NotFoundException(`Gagal menghapus: Laporan dengan ID ${id} tidak ditemukan.`);
    }
    this.daftarLaporan.splice(index, 1);
    return { message: `Laporan dengan ID ${id} berhasil dihapus.` };
  }
}