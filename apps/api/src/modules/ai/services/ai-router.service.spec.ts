import { AiRouterService } from './ai-router.service';
import { RuleEngineService } from './rule-engine.service';
import { LlmGatewayService } from './llm-gateway.service';
import { ContextManagerService } from './context-manager.service';
import { PromptBuilderService } from './prompt-builder.service';

describe('AiRouterService & RuleEngine Unit Tests', () => {
  let routerService: AiRouterService;
  let ruleEngine: RuleEngineService;
  let mockLlmGateway: jest.Mocked<Partial<LlmGatewayService>>;
  let mockContextManager: jest.Mocked<Partial<ContextManagerService>>;
  let promptBuilder: PromptBuilderService;

  beforeEach(() => {
    ruleEngine = new RuleEngineService();
    promptBuilder = new PromptBuilderService();

    mockLlmGateway = {
      generateResponse: jest.fn(),
    };

    mockContextManager = {
      buildUserContext: jest.fn(),
    };

    routerService = new AiRouterService(
      ruleEngine,
      mockLlmGateway as LlmGatewayService,
      mockContextManager as ContextManagerService,
      promptBuilder,
    );
  });

  it('should classify "BP 120/80" via Rule Engine with 0 tokens', async () => {
    const result = await routerService.processIncomingMessage('user-123', 'BP 120/80');

    expect(result.intent).toEqual('VITAL_LOG');
    expect(result.handledBy).toEqual('RULE_ENGINE');
    expect(result.tokensUsed).toEqual(0);
    expect(result.extractedData?.numericVal).toEqual(120);
    expect(result.extractedData?.secondaryVal).toEqual(80);
  });

  it('should classify "Sugar 95" via Rule Engine with 0 tokens', async () => {
    const result = await routerService.processIncomingMessage('user-123', 'Sugar 95');

    expect(result.intent).toEqual('VITAL_LOG');
    expect(result.handledBy).toEqual('RULE_ENGINE');
    expect(result.tokensUsed).toEqual(0);
    expect(result.extractedData?.numericVal).toEqual(95);
  });

  it('should classify "Water 500ml" via Rule Engine with 0 tokens', async () => {
    const result = await routerService.processIncomingMessage('user-123', 'Water 500ml');

    expect(result.intent).toEqual('VITAL_LOG');
    expect(result.handledBy).toEqual('RULE_ENGINE');
    expect(result.tokensUsed).toEqual(0);
    expect(result.extractedData?.numericVal).toEqual(500);
  });

  it('should route complex health query to LLM Gateway when Rule Engine misses', async () => {
    mockContextManager.buildUserContext!.mockResolvedValue({
      userId: 'user-123',
      fullName: 'Arthur Dent',
      timeZone: 'UTC',
      conditions: ['Hypertension'],
      allergies: [],
      activeMedications: ['Lisinopril 10mg'],
      recentVitalsSummary: 'BP: 120/80 mmHg',
    });

    mockLlmGateway.generateResponse!.mockResolvedValue({
      text: 'Eating oats can cause a mild glucose rise due to carbohydrates.',
      tokensUsed: 145,
      model: 'gpt-4o-mini',
    });

    const result = await routerService.processIncomingMessage(
      'user-123',
      'Why does my blood sugar increase after oats?',
    );

    expect(result.intent).toEqual('COMPLEX_HEALTH_QUERY');
    expect(result.handledBy).toEqual('OPENAI_LLM');
    expect(result.tokensUsed).toEqual(145);
    expect(result.responseText).toContain('Disclaimer:');
  });
});
