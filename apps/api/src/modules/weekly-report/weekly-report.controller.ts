import { Controller, Get, Post, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { WeeklyReportService } from './weekly-report.service';
import { WeeklyReportResponseDto } from './dtos/weekly-report-response.dto';

@ApiTags('Weekly Health Reports')
@Controller('api/v1/weekly-reports')
export class WeeklyReportController {
  constructor(private readonly weeklyReportService: WeeklyReportService) {}

  @Post('generate')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Generate weekly progress report, store AI summary, and dispatch to WhatsApp' })
  @ApiResponse({ status: 201, type: WeeklyReportResponseDto })
  async generateWeeklyReport(
    @CurrentUser('userId') userId: string,
  ): Promise<WeeklyReportResponseDto> {
    return this.weeklyReportService.generateAndSendWeeklyReport(userId);
  }

  @Get('latest')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Retrieve the latest stored weekly report digest for the current user' })
  @ApiResponse({ status: 200, description: 'Latest weekly report' })
  async getLatestReport(@CurrentUser('userId') userId: string) {
    return this.weeklyReportService.getLatestWeeklyReport(userId);
  }
}
