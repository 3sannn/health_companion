import { Module } from '@nestjs/common';
import { AiAdminController } from './ai-admin.controller';
import { AiRouterService } from './services/ai-router.service';
import { RuleEngineService } from './services/rule-engine.service';
import { LlmGatewayService } from './services/llm-gateway.service';
import { ContextManagerService } from './services/context-manager.service';
import { PromptBuilderService } from './services/prompt-builder.service';
import { WeeklyDigestService } from './services/weekly-digest.service';

@Module({
  controllers: [AiAdminController],
  providers: [
    AiRouterService,
    RuleEngineService,
    LlmGatewayService,
    ContextManagerService,
    PromptBuilderService,
    WeeklyDigestService,
  ],
  exports: [
    AiRouterService,
    RuleEngineService,
    LlmGatewayService,
    ContextManagerService,
    PromptBuilderService,
    WeeklyDigestService,
  ],
})
export class AiModule {}
