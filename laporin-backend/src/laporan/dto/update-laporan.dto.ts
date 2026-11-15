import { PartialType } from '@nestjs/mapped-types';
import { IsOptional, IsIn } from 'class-validator';
import { CreateLaporanDto } from './create-laporan.dto';

export class UpdateLaporanDto extends PartialType(CreateLaporanDto) {
  @IsOptional()
  @IsIn(['Diproses', 'Telah Selesai'], {
    message: 'Status hanya boleh Diproses atau Telah Selesai',
  })
  status?: string;
}