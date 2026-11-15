import { Module } from '@nestjs/common';
import { LaporanService } from './laporan.service.js';
import { LaporanController } from './laporan.controller.js';

@Module({
  controllers: [LaporanController],
  providers: [LaporanService],
})
export class LaporanModule {}
