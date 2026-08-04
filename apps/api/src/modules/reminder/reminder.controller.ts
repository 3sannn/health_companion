import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  UseGuards,
} from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { ReminderService } from './reminder.service';
import { CreateScheduleDto } from './dtos/create-schedule.dto';
import { UpdateScheduleDto } from './dtos/update-schedule.dto';
import { ScheduleResponseDto } from './dtos/schedule-response.dto';

@ApiTags('Reminder Engine & Schedules')
@Controller('api/v1')
export class ReminderController {
  constructor(private readonly reminderService: ReminderService) {}

  @Post('schedules')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Create a new medication or health reminder schedule' })
  @ApiResponse({ status: 201, type: ScheduleResponseDto })
  async createSchedule(
    @CurrentUser('userId') userId: string,
    @Body() dto: CreateScheduleDto,
  ): Promise<ScheduleResponseDto> {
    return this.reminderService.createSchedule(userId, dto);
  }

  @Get('schedules')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'List all medication schedules for the current user' })
  @ApiResponse({ status: 200, type: [ScheduleResponseDto] })
  async getUserSchedules(@CurrentUser('userId') userId: string): Promise<ScheduleResponseDto[]> {
    return this.reminderService.getUserSchedules(userId);
  }

  @Patch('schedules/:id')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Update an existing medication schedule' })
  @ApiResponse({ status: 200, type: ScheduleResponseDto })
  async updateSchedule(
    @CurrentUser('userId') userId: string,
    @Param('id') scheduleId: string,
    @Body() dto: UpdateScheduleDto,
  ): Promise<ScheduleResponseDto> {
    return this.reminderService.updateSchedule(userId, scheduleId, dto);
  }

  @Delete('schedules/:id')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Soft delete a medication schedule' })
  @ApiResponse({ status: 200, description: 'Schedule soft-deleted successfully' })
  async deleteSchedule(
    @CurrentUser('userId') userId: string,
    @Param('id') scheduleId: string,
  ): Promise<{ success: boolean }> {
    return this.reminderService.deleteSchedule(userId, scheduleId);
  }

  @Get('reminders/admin/stats')
  @ApiOperation({ summary: 'Fetch BullMQ reminder queue, retry queue, and DLQ statistics' })
  getQueueStats() {
    return this.reminderService.getQueueStats();
  }

  @Post('reminders/admin/trigger-tick')
  @ApiOperation({ summary: 'Manually trigger scheduler tick and process pending reminders' })
  async triggerTick() {
    return this.reminderService.triggerSchedulerTick();
  }
}
