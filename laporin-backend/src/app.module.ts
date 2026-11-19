import { Module } from '@nestjs/common';
import { LaporanModule } from './laporan/laporan.module';
import { PrismaModule } from './prisma/prisma.module';

@Module({
  imports: [PrismaModule, LaporanModule],
})
export class AppModule {}