import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  ParseIntPipe,
} from '@nestjs/common';
import { LaporanService } from './laporan.service';
import { CreateLaporanDto } from './dto/create-laporan.dto';
import { UpdateLaporanDto } from './dto/update-laporan.dto';
import { UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@UseGuards(JwtAuthGuard)

@Controller('laporan')
export class LaporanController {
  // Dependency Injection melalui constructor (Instruksi Poin 4)
  constructor(private readonly laporanService: LaporanService) {}

  @Post()
  create(@Body() createLaporanDto: CreateLaporanDto) {
    return this.laporanService.create(createLaporanDto);
  }

  @Get()
  findAll() {
    return this.laporanService.findAll();
  }

  @Get('statistik')
  getStatistik() {
    return this.laporanService.getStatistik();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.laporanService.findOne(id);
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateLaporanDto: UpdateLaporanDto,
  ) {
    return this.laporanService.update(id, updateLaporanDto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.laporanService.remove(id);
  }
}