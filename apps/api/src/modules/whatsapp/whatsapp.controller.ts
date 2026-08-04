import {
  Body,
  Controller,
  Get,
  Headers,
  HttpCode,
  HttpStatus,
  Post,
  Query,
  Req,
  UseGuards,
} from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { WhatsAppService } from './whatsapp.service';
import { VerifyWebhookDto } from './dtos/verify-webhook.dto';
import { SendWhatsAppMessageDto } from './dtos/send-whatsapp-message.dto';
import { SendWhatsAppTemplateDto } from './dtos/send-whatsapp-template.dto';

@ApiTags('WhatsApp Messaging')
@Controller('api/v1/whatsapp')
export class WhatsAppController {
  constructor(private readonly whatsappService: WhatsAppService) {}

  @Get('webhook')
  @ApiOperation({ summary: 'Meta WhatsApp webhook verification handshake endpoint' })
  verifyWebhook(@Query() query: VerifyWebhookDto): string {
    return this.whatsappService.verifyWebhookChallenge(
      query['hub.mode'],
      query['hub.verify_token'],
      query['hub.challenge'],
    );
  }

  @Post('webhook')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Meta WhatsApp incoming message and delivery status webhook endpoint' })
  async handleWebhook(
    @Req() req: any,
    @Headers('x-hub-signature-256') signature: string,
  ): Promise<{ status: string; processedMessages: number; processedStatuses: number }> {
    const rawBody = req.body;
    this.whatsappService.verifyHmacSignature(rawBody, signature);

    const payload = typeof rawBody === 'string' ? JSON.parse(rawBody) : rawBody;
    const result = this.whatsappService.processIncomingWebhook(payload);

    return {
      status: 'success',
      processedMessages: result.processedMessages,
      processedStatuses: result.processedStatuses,
    };
  }

  @Post('send')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Send direct free-form WhatsApp text message (within 24-hour window)' })
  @ApiResponse({ status: 200, description: 'Message sent successfully' })
  async sendMessage(@Body() dto: SendWhatsAppMessageDto): Promise<{ wmid: string; status: string }> {
    return this.whatsappService.sendTextMessage(dto);
  }

  @Post('send-template')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Send pre-approved Meta WhatsApp template message (for alerts/reminders)' })
  @ApiResponse({ status: 200, description: 'Template message sent successfully' })
  async sendTemplate(@Body() dto: SendWhatsAppTemplateDto): Promise<{ wmid: string; status: string }> {
    return this.whatsappService.sendTemplateMessage(dto);
  }
}
