import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { FamilyService } from './family.service';
import { CreateFamilyDto } from './dtos/create-family.dto';
import { InviteMemberDto } from './dtos/invite-member.dto';
import { AcceptInviteDto } from './dtos/accept-invite.dto';
import { CreateChallengeDto } from './dtos/create-challenge.dto';
import { FamilyDashboardResponseDto } from './dtos/family-dashboard-response.dto';

@ApiTags('Family Plan & Shared Dashboard')
@Controller('api/v1/family')
export class FamilyController {
  constructor(private readonly familyService: FamilyService) {}

  @Post()
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Create a new Family Group' })
  @ApiResponse({ status: 201, type: FamilyDashboardResponseDto })
  async createFamily(
    @CurrentUser('userId') userId: string,
    @Body() dto: CreateFamilyDto,
  ): Promise<FamilyDashboardResponseDto> {
    return this.familyService.createFamily(userId, dto);
  }

  @Post('invite')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Invite a family member via phone number & dispatch WhatsApp invite' })
  @ApiResponse({ status: 201, description: 'Invite generated and sent via WhatsApp' })
  async inviteMember(
    @CurrentUser('userId') userId: string,
    @Body() dto: InviteMemberDto,
  ) {
    return this.familyService.inviteMember(userId, dto);
  }

  @Post('accept-invite')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Accept a family group invitation using invite token' })
  @ApiResponse({ status: 200, type: FamilyDashboardResponseDto })
  async acceptInvite(
    @CurrentUser('userId') userId: string,
    @Body() dto: AcceptInviteDto,
  ): Promise<FamilyDashboardResponseDto> {
    return this.familyService.acceptInvite(userId, dto);
  }

  @Get('dashboard')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Retrieve Shared Family Dashboard, Combined Streaks, and Active Challenges' })
  @ApiResponse({ status: 200, type: FamilyDashboardResponseDto })
  async getDashboard(
    @CurrentUser('userId') userId: string,
  ): Promise<FamilyDashboardResponseDto> {
    return this.familyService.getFamilyDashboard(userId);
  }

  @Post('challenges')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Create a new Family Health Challenge' })
  @ApiResponse({ status: 201, type: FamilyDashboardResponseDto })
  async createChallenge(
    @CurrentUser('userId') userId: string,
    @Body() dto: CreateChallengeDto,
  ): Promise<FamilyDashboardResponseDto> {
    return this.familyService.createChallenge(userId, dto);
  }
}
