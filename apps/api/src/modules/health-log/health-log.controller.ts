import {
  Body,
  Controller,
  Get,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiQuery, ApiResponse, ApiTags } from '@nestjs/swagger';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { HealthLogService } from './health-log.service';
import { CreateHealthLogDto, HealthMetricType } from './dtos/create-health-log.dto';
import { MorningCheckinDto } from './dtos/morning-checkin.dto';
import { EveningCheckinDto } from './dtos/evening-checkin.dto';
import { ProgressSummaryResponseDto } from './dtos/progress-summary-response.dto';

@ApiTags('Health Logging & Progress Engine')
@Controller('api/v1/health-logs')
export class HealthLogController {
  constructor(private readonly healthLogService: HealthLogService) {}

  @Post()
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Submit an individual health metric log (vitals, weight, hydration, mood)' })
  @ApiResponse({ status: 201, description: 'Health log recorded successfully' })
  async createLog(
    @CurrentUser('userId') userId: string,
    @Body() dto: CreateHealthLogDto,
  ) {
    return this.healthLogService.createLog(userId, dto);
  }

  @Post('morning-checkin')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Submit Morning Check-in (Sleep hours, Mood score, Weight, Notes)' })
  @ApiResponse({ status: 201, description: 'Morning check-in recorded successfully' })
  async submitMorningCheckin(
    @CurrentUser('userId') userId: string,
    @Body() dto: MorningCheckinDto,
  ) {
    return this.healthLogService.submitMorningCheckin(userId, dto);
  }

  @Post('evening-checkin')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Submit Evening Check-in (Water intake, Exercise mins, Mood, Notes)' })
  @ApiResponse({ status: 201, description: 'Evening check-in recorded successfully' })
  async submitEveningCheckin(
    @CurrentUser('userId') userId: string,
    @Body() dto: EveningCheckinDto,
  ) {
    return this.healthLogService.submitEveningCheckin(userId, dto);
  }

  @Get()
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Retrieve recent health logs for the current user' })
  @ApiQuery({ name: 'metricType', enum: HealthMetricType, required: false })
  @ApiQuery({ name: 'limit', type: Number, required: false, example: 50 })
  async getUserLogs(
    @CurrentUser('userId') userId: string,
    @Query('metricType') metricType?: HealthMetricType,
    @Query('limit') limit?: number,
  ) {
    return this.healthLogService.getUserLogs(userId, metricType, limit);
  }

  @Get('progress-summary')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Fetch today progress summary, habit streak state, and health score for dashboard' })
  @ApiResponse({ status: 200, type: ProgressSummaryResponseDto })
  async getProgressSummary(
    @CurrentUser('userId') userId: string,
  ): Promise<ProgressSummaryResponseDto> {
    return this.healthLogService.getProgressSummary(userId);
  }
}
