import { Injectable, Logger, NotFoundException } from '@nestjs/common';
import { WeeklyReportRepository } from './weekly-report.repository';
import { LlmGatewayService } from '../ai/services/llm-gateway.service';
import { PromptBuilderService } from '../ai/services/prompt-builder.service';
import { WhatsAppService } from '../whatsapp/whatsapp.service';
import { WeeklyReportResponseDto } from './dtos/weekly-report-response.dto';
import { MetricType } from '@health-companion/database';

@Injectable()
export class WeeklyReportService {
  private readonly logger = new Logger(WeeklyReportService.name);

  constructor(
    private readonly repository: WeeklyReportRepository,
    private readonly llmGateway: LlmGatewayService,
    private readonly promptBuilder: PromptBuilderService,
    private readonly whatsappService: WhatsAppService,
  ) {}

  async generateAndSendWeeklyReport(userId: string): Promise<WeeklyReportResponseDto> {
    this.logger.log(`Starting weekly report generation for user ${userId}`);

    // 1. Collect Weekly Data
    const { user, logs, currentStreak } = await this.repository.findUserWithWeeklyLogs(userId);
    if (!user) {
      throw new NotFoundException(`User with ID ${userId} not found`);
    }

    // 2. Progress Summary Metrics
    let bpSysSum = 0, bpSysCount = 0;
    let bpDiaSum = 0, bpDiaCount = 0;
    let glucoseSum = 0, glucoseCount = 0;
    let hydrationSum = 0, hydrationCount = 0;
    let sleepSum = 0, sleepCount = 0;
    let totalExerciseMins = 0;

    for (const log of logs) {
      const num = log.numericVal ? Number(log.numericVal) : 0;
      const sec = log.secondaryVal ? Number(log.secondaryVal) : 0;

      if (log.metricType === MetricType.BLOOD_PRESSURE) {
        if (num > 0) { bpSysSum += num; bpSysCount += 1; }
        if (sec > 0) { bpDiaSum += sec; bpDiaCount += 1; }
      } else if (log.metricType === MetricType.BLOOD_SUGAR) {
        if (num > 0) { glucoseSum += num; glucoseCount += 1; }
      } else if (log.metricType === MetricType.HYDRATION) {
        hydrationSum += num; hydrationCount += 1;
      } else if (log.metricType === MetricType.SLEEP) {
        sleepSum += num; sleepCount += 1;
      } else if (log.metricType === MetricType.EXERCISE) {
        totalExerciseMins += num;
      }
    }

    const avgSystolicBp = bpSysCount > 0 ? Math.round(bpSysSum / bpSysCount) : 120;
    const avgDiastolicBp = bpDiaCount > 0 ? Math.round(bpDiaSum / bpDiaCount) : 80;
    const avgGlucoseMgDl = glucoseCount > 0 ? Math.round(glucoseSum / glucoseCount) : 95;
    const avgHydrationMl = hydrationCount > 0 ? Math.round(hydrationSum / hydrationCount) : 2100;
    const avgSleepHours = sleepCount > 0 ? Number((sleepSum / sleepCount).toFixed(1)) : 7.0;

    // 3. Calculate Health Score Index (0 - 100)
    let weeklyHealthScore = 75;
    if (logs.length >= 7) weeklyHealthScore += 10;
    if (currentStreak >= 7) weeklyHealthScore += 5;
    if (avgHydrationMl >= 2000) weeklyHealthScore += 5;
    if (avgSleepHours >= 7.0) weeklyHealthScore += 5;
    weeklyHealthScore = Math.min(100, weeklyHealthScore);

    // 4. Achievements Engine
    const achievements: string[] = [];
    if (currentStreak > 0) achievements.push(`${currentStreak}-Day Active Logging Streak maintained! 🔥`);
    if (logs.length >= 5) achievements.push('High Consistency: Logged health data 5+ days this week! 📊');
    if (avgHydrationMl >= 2000) achievements.push('Hydration Goal Achieved: Averaged 2,000+ mL daily! 💧');

    // 5. Suggestions Engine
    const suggestions: string[] = [];
    if (avgSleepHours < 7.0) suggestions.push('Aim for 7-8 hours of sleep per night for optimal metabolic recovery.');
    if (totalExerciseMins < 150) suggestions.push('Try adding a 15-minute post-dinner brisk walk to reach 150 mins weekly exercise.');

    // 6. Generate AI Summary Narrative
    const systemPrompt = `You are a clinical health companion writing a weekly summary report for ${user.fullName || 'User'}.
Weekly Stats:
- Health Score: ${weeklyHealthScore}/100
- Total Logs: ${logs.length}
- Avg BP: ${avgSystolicBp}/${avgDiastolicBp} mmHg
- Avg Fasting Glucose: ${avgGlucoseMgDl} mg/dL
- Avg Hydration: ${avgHydrationMl} mL
- Avg Sleep: ${avgSleepHours} hrs
- Total Exercise: ${totalExerciseMins} mins
- Achievements: ${achievements.join('; ')}

Write a warm, 3-bullet point weekly narrative summarizing their adherence.`;

    const userPrompt = 'Please summarize my weekly health report and highlight key trends.';
    const completion = await this.llmGateway.generateResponse(systemPrompt, userPrompt);
    const aiSummaryText = this.promptBuilder.appendClinicalDisclaimer(completion.text);

    // 7. Store Summary in Database
    const startOfWeek = new Date();
    startOfWeek.setDate(startOfWeek.getDate() - 7);

    const savedRecord = await this.repository.storeWeeklyDigest({
      userId,
      weekStartDate: startOfWeek,
      digestSummary: aiSummaryText,
    });

    // 8. Send WhatsApp Message
    let whatsappSent = false;
    try {
      await this.whatsappService.sendTextMessage({
        to: user.phoneNumber,
        body: `📊 *Your Weekly Health Companion Digest*\n\nHi ${user.fullName || 'there'}! Here is your summary for this week:\n\n*Health Score:* ${weeklyHealthScore}/100\n\n*Summary:* ${aiSummaryText}`,
      });
      whatsappSent = true;
      this.logger.log(`Weekly report sent via WhatsApp to ${user.phoneNumber}`);
    } catch (err: any) {
      this.logger.error(`Failed to dispatch WhatsApp weekly report: ${err?.message || err}`);
    }

    return {
      id: savedRecord.id,
      userId,
      weeklyHealthScore,
      metrics: {
        totalLogsCount: logs.length,
        avgSystolicBp,
        avgDiastolicBp,
        avgGlucoseMgDl,
        avgHydrationMl,
        avgSleepHours,
        totalExerciseMins,
      },
      achievements,
      suggestions,
      aiSummaryText,
      whatsappSent,
      createdAt: savedRecord.createdAt,
    };
  }

  async getLatestWeeklyReport(userId: string) {
    const digest = await this.repository.getLatestWeeklyDigest(userId);
    if (!digest) {
      throw new NotFoundException('No weekly reports found for user');
    }
    return digest;
  }
}
