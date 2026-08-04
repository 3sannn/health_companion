import { Module } from '@nestjs/common';
import { WhatsAppController } from './whatsapp.controller';
import { WhatsAppService } from './whatsapp.service';
import { WhatsAppClientService } from './services/whatsapp-client.service';
import { WhatsAppQueueService } from './services/whatsapp-queue.service';

@Module({
  controllers: [WhatsAppController],
  providers: [WhatsAppService, WhatsAppClientService, WhatsAppQueueService],
  exports: [WhatsAppService, WhatsAppClientService, WhatsAppQueueService],
})
export class WhatsAppModule {}
