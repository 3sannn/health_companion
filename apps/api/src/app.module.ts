import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';

import { validateEnv } from './config/env.validation';
import { UserModule } from './modules/user/user.module';
import { BillingModule } from './modules/billing/billing.module';
import { WhatsAppModule } from './modules/whatsapp/whatsapp.module';
import { ReminderModule } from './modules/reminder/reminder.module';
import { HealthLogModule } from './modules/health-log/health-log.module';
import { AiModule } from './modules/ai/ai.module';
import { WeeklyReportModule } from './modules/weekly-report/weekly-report.module';
import { FamilyModule } from './modules/family/family.module';
import { AdminModule } from './modules/admin/admin.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      cache: true,
      expandVariables: true,
      validate: validateEnv,
    }),
    UserModule,
    BillingModule,
    WhatsAppModule,
    ReminderModule,
    HealthLogModule,
    AiModule,
    WeeklyReportModule,
    FamilyModule,
    AdminModule,
  ],
})
export class AppModule {}
