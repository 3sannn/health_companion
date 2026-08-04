import { Injectable, Logger } from '@nestjs/common';
import { prisma } from '@health-companion/database';
import { ContextManagerService } from './context-manager.service';
import { PromptBuilderService } from './prompt-builder.service';
import { LlmGatewayService } from './llm-gateway.service';

@Injectable()
export class WeeklyDigestService {
  private readonly logger = new Logger(WeeklyDigestService.name);

  constructor(
    private readonly contextManager: ContextManagerService,
    private readonly promptBuilder: PromptBuilderService,
    private readonly llmGateway: LlmGatewayService,
  ) {}

  async generateWeeklyDigest(userId: string): Promise<{ id: string; digestSummary: string; tokensUsed: number }> {
    this.logger.log(`Generating weekly AI health digest for user ${userId}`);

    const context = await this.contextManager.buildUserContext(userId);
    const startOfWeek = new Date();
    startOfWeek.setDate(startOfWeek.getDate() - 7);

    const logCount = await prisma.healthLog.count({
      where: {
        userId,
        recordedAt: { gte: startOfWeek },
      },
    });

    const systemPrompt = this.promptBuilder.buildWeeklyDigestPrompt(context, logCount);
    const userPrompt = 'Summarize my health adherence and vital consistency for this past week.';

    const completion = await this.llmGateway.generateResponse(systemPrompt, userPrompt);
    const finalDigestText = this.promptBuilder.appendClinicalDisclaimer(completion.text);

    const digestRecord = await prisma.aiWeeklyDigest.create({
      data: {
        userId,
        weekStartDate: startOfWeek,
        digestSummary: finalDigestText,
        disclaimerAppended: true,
      },
    });

    return {
      id: digestRecord.id,
      digestSummary: digestRecord.digestSummary,
      tokensUsed: completion.tokensUsed,
    };
  }
}
