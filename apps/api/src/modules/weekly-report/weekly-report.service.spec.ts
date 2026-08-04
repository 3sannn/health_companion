import { NotFoundException } from '@nestjs/common';
import { WeeklyReportService } from './weekly-report.service';
import { WeeklyReportRepository } from './weekly-report.repository';
import { LlmGatewayService } from '../ai/services/llm-gateway.service';
import { PromptBuilderService } from '../ai/services/prompt-builder.service';
import { WhatsAppService } from '../whatsapp/whatsapp.service';
import { MetricType } from '@health-companion/database';

describe('WeeklyReportService Unit Tests', () => {
  let service: WeeklyReportService;
  let mockRepository: jest.Mocked<Partial<WeeklyReportRepository>>;
  let mockLlmGateway: jest.Mocked<Partial<LlmGatewayService>>;
  let promptBuilder: PromptBuilderService;
  let mockWhatsAppService: jest.Mocked<Partial<WhatsAppService>>;

  const mockUser = {
    id: 'user-123',
    phoneNumber: '+14155552671',
    fullName: 'Arthur Dent',
    habitStreak: { currentStreak: 7 },
  };

  const mockLogs = [
    { metricType: MetricType.BLOOD_PRESSURE, numericVal: 120 as any, secondaryVal: 80 as any },
    { metricType: MetricType.BLOOD_SUGAR, numericVal: 95 as any },
    { metricType: MetricType.HYDRATION, numericVal: 2200 as any },
    { metricType: MetricType.SLEEP, numericVal: 7.5 as any },
    { metricType: MetricType.EXERCISE, numericVal: 30 as any },
  ];

  beforeEach(() => {
    promptBuilder = new PromptBuilderService();

    mockRepository = {
      findUserWithWeeklyLogs: jest.fn(),
      storeWeeklyDigest: jest.fn(),
      getLatestWeeklyDigest: jest.fn(),
    };

    mockLlmGateway = {
      generateResponse: jest.fn(),
    };

    mockWhatsAppService = {
      sendTextMessage: jest.fn(),
    };

    service = new WeeklyReportService(
      mockRepository as WeeklyReportRepository,
      mockLlmGateway as LlmGatewayService,
      promptBuilder,
      mockWhatsAppService as WhatsAppService,
    );
  });

  it('should generate weekly report, compute metrics, store summary, and send WhatsApp message', async () => {
    mockRepository.findUserWithWeeklyLogs!.mockResolvedValue({
      user: mockUser as any,
      logs: mockLogs as any,
      currentStreak: 7,
    });

    mockLlmGateway.generateResponse!.mockResolvedValue({
      text: 'Great adherence this week! Your blood pressure and hydration stayed optimal.',
      tokensUsed: 120,
      model: 'gpt-4o-mini',
    });

    mockRepository.storeWeeklyDigest!.mockResolvedValue({
      id: 'digest-123',
      userId: 'user-123',
      weekStartDate: new Date(),
      digestSummary: 'Great adherence this week!',
      disclaimerAppended: true,
      createdAt: new Date('2026-08-04T10:00:00.000Z'),
    } as any);

    mockWhatsAppService.sendTextMessage!.mockResolvedValue({
      wmid: 'wmid.report.123',
      status: 'sent',
    });

    const report = await service.generateAndSendWeeklyReport('user-123');

    expect(report.weeklyHealthScore).toBeGreaterThanOrEqual(80);
    expect(report.metrics.avgSystolicBp).toEqual(120);
    expect(report.metrics.avgDiastolicBp).toEqual(80);
    expect(report.metrics.avgGlucoseMgDl).toEqual(95);
    expect(report.achievements.length).toBeGreaterThan(0);
    expect(report.whatsappSent).toBe(true);
    expect(mockWhatsAppService.sendTextMessage).toHaveBeenCalledWith(
      expect.objectContaining({ to: '+14155552671' }),
    );
  });

  it('should throw NotFoundException if user is not found', async () => {
    mockRepository.findUserWithWeeklyLogs!.mockResolvedValue({
      user: null,
      logs: [],
      currentStreak: 0,
    });

    await expect(service.generateAndSendWeeklyReport('missing-user')).rejects.toThrow(
      NotFoundException,
    );
  });
});
