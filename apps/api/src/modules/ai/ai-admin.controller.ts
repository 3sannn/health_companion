import { Body, Controller, Post, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { AiRouterService } from './services/ai-router.service';
import { WeeklyDigestService } from './services/weekly-digest.service';
import { ClassifyMessageDto } from './dtos/classify-message.dto';
import { RouterResponseDto } from './dtos/router-response.dto';
import { GenerateDigestDto } from './dtos/generate-digest.dto';

@ApiTags('AI Router & Hybrid Engine')
@Controller('api/v1/ai')
export class AiAdminController {
  constructor(
    private readonly aiRouterService: AiRouterService,
    private readonly weeklyDigestService: WeeklyDigestService,
  ) {}

  @Post('classify')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Test AI Router intent classification and execution (Rule Engine vs LLM Gateway)' })
  @ApiResponse({ status: 200, type: RouterResponseDto })
  async classifyMessage(
    @CurrentUser('userId') userId: string,
    @Body() dto: ClassifyMessageDto,
  ): Promise<RouterResponseDto> {
    return this.aiRouterService.processIncomingMessage(userId, dto.message);
  }

  @Post('generate-weekly-digest')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Generate weekly AI summary and health digest for user' })
  @ApiResponse({ status: 201, description: 'Weekly digest generated successfully' })
  async generateWeeklyDigest(
    @Body() dto: GenerateDigestDto,
  ) {
    return this.weeklyDigestService.generateWeeklyDigest(dto.userId);
  }
}
