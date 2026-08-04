import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

export interface LlmCompletionResult {
  text: string;
  tokensUsed: number;
  model: string;
}

@Injectable()
export class LlmGatewayService {
  private readonly logger = new Logger(LlmGatewayService.name);
  private readonly apiKey: string;
  private readonly modelName = 'gpt-4o-mini';

  constructor(private readonly configService: ConfigService) {
    this.apiKey = this.configService.get<string>('OPENAI_API_KEY') || '';
  }

  async generateResponse(systemPrompt: string, userMessage: string): Promise<LlmCompletionResult> {
    if (!this.apiKey) {
      this.logger.warn('OPENAI_API_KEY missing. Returning simulated intelligent LLM response.');
      return {
        text: `Thank you for your question. Maintaining balanced blood sugar involves eating high-fiber meals, staying hydrated, and doing light 15-minute post-meal walks.\n\nDisclaimer: This information is for general guidance only and not medical advice.`,
        tokensUsed: 120,
        model: `${this.modelName}-simulated`,
      };
    }

    try {
      const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: this.modelName,
          messages: [
            { role: 'system', content: systemPrompt },
            { role: 'user', content: userMessage },
          ],
          temperature: 0.5,
          max_tokens: 300,
        }),
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`OpenAI API returned HTTP ${response.status}: ${errorText}`);
      }

      const data = await response.json();
      const content = data?.choices?.[0]?.message?.content || 'Thank you for your health update.';
      const tokensUsed = data?.usage?.total_tokens || 150;

      return {
        text: content,
        tokensUsed,
        model: this.modelName,
      };
    } catch (err: any) {
      this.logger.error(`OpenAI Gateway error: ${err?.message || err}`);
      return {
        text: `Thank you for reaching out. Please continue monitoring your daily vitals and consult your healthcare provider if you experience persistent symptoms.\n\nDisclaimer: This info is for educational purposes only.`,
        tokensUsed: 0,
        model: `${this.modelName}-fallback`,
      };
    }
  }
}
