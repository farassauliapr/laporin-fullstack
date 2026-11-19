import { PartialType } from '@nestjs/mapped-types';
import { IsIn, IsOptional, IsString } from 'class-validator';
import { CreateLaporanDto } from './create-laporan.dto';

export class UpdateLaporanDto extends PartialType(CreateLaporanDto) {
  @IsOptional()
  @IsString()
  @IsIn(['Diproses', 'Selesai'])
  status?: string;
}