import { Module } from '@nestjs/common';
import { HealthLogController } from './health-log.controller';
import { HealthLogService } from './health-log.service';
import { HealthLogRepository } from './health-log.repository';

@Module({
  controllers: [HealthLogController],
  providers: [HealthLogService, HealthLogRepository],
  exports: [HealthLogService, HealthLogRepository],
})
export class HealthLogModule {}
