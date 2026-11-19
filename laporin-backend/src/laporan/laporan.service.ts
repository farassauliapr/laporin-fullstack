import {
  ConflictException,
  Injectable,
  NotFoundException,
  OnModuleInit,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateLaporanDto } from './dto/create-laporan.dto';
import { UpdateLaporanDto } from './dto/update-laporan.dto';

@Injectable()
export class LaporanService implements OnModuleInit {
  constructor(private readonly prisma: PrismaService) {}
  async getStatistik() {
  const [total, diproses, selesai, urgent] = await Promise.all([
    this.prisma.laporan.count(),
    this.prisma.laporan.count({ where: { status: 'Diproses' } }),
    this.prisma.laporan.count({ where: { status: 'Selesai' } }),
    this.prisma.laporan.count({ where: { isUrgent: true } }),
  ]);

  return {
    totalLaporan: total,
    sedangDiproses: diproses,
    selesai,
    laporanUrgent: urgent,
  };
}

  // Isi data awal otomatis hanya jika tabel Laporan masih kosong
  async onModuleInit() {
    const jumlahData = await this.prisma.laporan.count();
    if (jumlahData === 0) {
      await this.prisma.laporan.createMany({
        data: [
          {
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
            nama: 'Siti Nurhaliza',
            lokasi: 'Gedung B - Laboratorium Komputer',
            kategori: 'Mebel (Meja, Kursi, Papan Tulis)',
            deskripsi: 'Kursi lab patah pada bagian kaki kanan.',
            foto: 'https://images.unsplash.com/photo-1580480055273-228ff5388ef8?q=80&w=200&auto=format&fit=crop',
            status: 'Selesai',
            isUrgent: false,
            tanggalLapor: '2026-11-16',
          },
        ],
      });
    }
  }

  async findAll() {
    return this.prisma.laporan.findMany({
      orderBy: { id: 'asc' },
    });
  }

  async findOne(id: number) {
    const laporan = await this.prisma.laporan.findUnique({
      where: { id },
    });

    if (!laporan) {
      throw new NotFoundException(`Laporan dengan ID ${id} tidak ditemukan.`);
    }

    return laporan;
  }

  async create(createLaporanDto: CreateLaporanDto) {
    // Cek duplikasi laporan aktif pada lokasi & kategori yang sama
    const duplikat = await this.prisma.laporan.findFirst({
      where: {
        lokasi: {
          equals: createLaporanDto.lokasi,
          mode: 'insensitive',
        },
        kategori: createLaporanDto.kategori,
        status: 'Diproses',
      },
    });

    if (duplikat) {
      throw new ConflictException(
        `Laporan kerusakan ${createLaporanDto.kategori} di ${createLaporanDto.lokasi} sudah masuk dan sedang diproses.`,
      );
    }

    const today = new Date().toISOString().split('T')[0];

    return this.prisma.laporan.create({
      data: {
        nama: createLaporanDto.nama,
        lokasi: createLaporanDto.lokasi,
        kategori: createLaporanDto.kategori,
        deskripsi: createLaporanDto.deskripsi,
        foto: createLaporanDto.foto ?? null,
        status: 'Diproses',
        isUrgent: createLaporanDto.isUrgent ?? false,
        tanggalLapor:today,
      },
    });
  }

  async update(id: number, updateLaporanDto: UpdateLaporanDto) {
    await this.findOne(id); // Pastikan ID ada (melempar 404 jika tidak ditemukan)

    return this.prisma.laporan.update({
      where: { id },
      data: updateLaporanDto,
    });
  }

  async remove(id: number) {
    await this.findOne(id); // Pastikan ID ada (melempar 404 jika tidak ditemukan)

    const deleted = await this.prisma.laporan.delete({
      where: { id },
    });

    return {
      message: `Laporan dengan ID ${id} berhasil dihapus.`,
      data: deleted,
    };
  }
}