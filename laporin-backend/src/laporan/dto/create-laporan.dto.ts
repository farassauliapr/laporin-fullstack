import { IsString, IsNotEmpty, MinLength, IsIn, IsOptional, IsBoolean } from 'class-validator';

export class CreateLaporanDto {
  @IsString({ message: 'Nama pelapor harus berupa teks' })
  @IsNotEmpty({ message: 'Nama pelapor tidak boleh kosong' })
  @MinLength(3, { message: 'Nama pelapor minimal 3 karakter' })
  nama: string;

  @IsString()
  @IsNotEmpty({ message: 'Lokasi ruangan wajib diisi' })
  lokasi: string;

  @IsString()
  @IsIn(
    [
      'Elektronik (AC, Proyektor, Lampu)',
      'Mebel (Meja, Kursi, Papan Tulis)',
      'Sanitasi (Toilet, Wastafel)',
      'Lainnya',
    ],
    { message: 'Kategori fasilitas tidak valid' },
  )
  kategori: string;

  @IsString()
  @MinLength(5, { message: 'Deskripsi kerusakan minimal 5 karakter' })
  deskripsi: string;

  @IsOptional()
  @IsString()
  foto?: string | null;

  @IsOptional()
  @IsBoolean({ message: 'Status urgensi harus bernilai boolean (true/false)' })
  isUrgent?: boolean;
}