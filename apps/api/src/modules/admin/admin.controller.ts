import { Body, Controller, Get, Param, Patch, Query, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { AdminRoleGuard } from './guards/admin-role.guard';
import { AdminService } from './admin.service';
import { UpdateUserStatusDto } from './dtos/update-user-status.dto';
import { ToggleFeatureFlagDto } from './dtos/feature-flag.dto';
import { AdminAnalyticsResponseDto } from './dtos/admin-analytics-response.dto';

@ApiTags('Admin Panel (RBAC Restricted)')
@Controller('api/v1/admin')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, AdminRoleGuard)
export class AdminController {
  constructor(private readonly adminService: AdminService) {}

  @Get('analytics')
  @ApiOperation({ summary: 'Retrieve system-wide analytics overview (Users, Revenue, Usage)' })
  @ApiResponse({ status: 200, type: AdminAnalyticsResponseDto })
  async getAnalytics(): Promise<AdminAnalyticsResponseDto> {
    return this.adminService.getAnalyticsOverview();
  }

  @Get('users')
  @ApiOperation({ summary: 'List all registered system users (Paginated)' })
  @ApiResponse({ status: 200, description: 'Paginated user list' })
  async getUsers(
    @Query('page') page: number = 1,
    @Query('limit') limit: number = 20,
  ) {
    return this.adminService.getUsersList(Number(page), Number(limit));
  }

  @Patch('users/:id')
  @ApiOperation({ summary: 'Update user active status or assign ADMIN role' })
  @ApiResponse({ status: 200, description: 'User updated successfully' })
  async updateUser(
    @Param('id') userId: string,
    @Body() dto: UpdateUserStatusDto,
  ) {
    return this.adminService.updateUserStatus(userId, dto);
  }

  @Get('subscriptions')
  @ApiOperation({ summary: 'List system subscription records' })
  @ApiResponse({ status: 200, description: 'Subscriptions list' })
  async getSubscriptions() {
    return this.adminService.getSubscriptionsList();
  }

  @Get('revenue')
  @ApiOperation({ summary: 'Retrieve revenue report and paid invoice history' })
  @ApiResponse({ status: 200, description: 'Revenue report' })
  async getRevenue() {
    return this.adminService.getRevenueReport();
  }

  @Get('reminders/logs')
  @ApiOperation({ summary: 'Retrieve BullMQ reminder queue execution logs' })
  @ApiResponse({ status: 200, description: 'Reminder logs summary' })
  async getReminderLogs() {
    return this.adminService.getReminderLogs();
  }

  @Get('ai/usage')
  @ApiOperation({ summary: 'Retrieve OpenAI LLM token usage and rule engine cost-saving metrics' })
  @ApiResponse({ status: 200, description: 'AI token usage metrics' })
  async getAiUsage() {
    return this.adminService.getAiUsageMetrics();
  }

  @Get('whatsapp/logs')
  @ApiOperation({ summary: 'Retrieve WhatsApp message delivery & status logs' })
  @ApiResponse({ status: 200, description: 'WhatsApp delivery logs' })
  async getWhatsAppLogs() {
    return this.adminService.getWhatsAppLogs();
  }

  @Get('feature-flags')
  @ApiOperation({ summary: 'List system feature flags' })
  @ApiResponse({ status: 200, description: 'Feature flags list' })
  async getFeatureFlags() {
    return this.adminService.getFeatureFlags();
  }

  @Patch('feature-flags/:key')
  @ApiOperation({ summary: 'Toggle feature flag state' })
  @ApiResponse({ status: 200, description: 'Feature flag updated successfully' })
  async toggleFeatureFlag(
    @Param('key') key: string,
    @Body() dto: ToggleFeatureFlagDto,
  ) {
    return this.adminService.toggleFeatureFlag(key, dto.isEnabled);
  }
}
