import { Module } from '@nestjs/common';
import { WeeklyReportController } from './weekly-report.controller';
import { WeeklyReportService } from './weekly-report.service';
import { WeeklyReportRepository } from './weekly-report.repository';
import { AiModule } from '../ai/ai.module';
import { WhatsAppModule } from '../whatsapp/whatsapp.module';

@Module({
  imports: [AiModule, WhatsAppModule],
  controllers: [WeeklyReportController],
  providers: [WeeklyReportService, WeeklyReportRepository],
  exports: [WeeklyReportService, WeeklyReportRepository],
})
export class WeeklyReportModule {}
