import { Injectable, Logger } from '@nestjs/common';
import { RuleEngineService } from './rule-engine.service';
import { LlmGatewayService } from './llm-gateway.service';
import { ContextManagerService } from './context-manager.service';
import { PromptBuilderService } from './prompt-builder.service';
import { RouterResponseDto } from '../dtos/router-response.dto';

@Injectable()
export class AiRouterService {
  private readonly logger = new Logger(AiRouterService.name);

  constructor(
    private readonly ruleEngine: RuleEngineService,
    private readonly llmGateway: LlmGatewayService,
    private readonly contextManager: ContextManagerService,
    private readonly promptBuilder: PromptBuilderService,
  ) {}

  async processIncomingMessage(userId: string, message: string): Promise<RouterResponseDto> {
    this.logger.log(`AI Router processing incoming message for user ${userId}: "${message}"`);

    // 1. Evaluate Deterministic Rule Engine (0 Tokens)
    const ruleMatch = this.ruleEngine.evaluateMessage(message);
    if (ruleMatch) {
      this.logger.log(`[Rule Engine Match] Intent: ${ruleMatch.intent}. 0 tokens consumed.`);
      return {
        intent: ruleMatch.intent,
        handledBy: 'RULE_ENGINE',
        extractedData: ruleMatch.extractedData,
        responseText: ruleMatch.confirmationText || 'Log recorded successfully! ✅',
        tokensUsed: 0,
      };
    }

    // 2. Fallback to OpenAI LLM Gateway for complex inquiries
    this.logger.log(`[LLM Gateway Fallback] Routing message to OpenAI...`);
    const userContext = await this.contextManager.buildUserContext(userId);
    const systemPrompt = this.promptBuilder.buildSystemPrompt(userContext);

    const completion = await this.llmGateway.generateResponse(systemPrompt, message);
    const finalResponse = this.promptBuilder.appendClinicalDisclaimer(completion.text);

    return {
      intent: 'COMPLEX_HEALTH_QUERY',
      handledBy: 'OPENAI_LLM',
      responseText: finalResponse,
      tokensUsed: completion.tokensUsed,
    };
  }
}
