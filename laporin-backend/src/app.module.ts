import { Module } from '@nestjs/common';
import { LaporanModule } from './laporan/laporan.module';

@Module({
  imports: [LaporanModule],
})
export class AppModule {}