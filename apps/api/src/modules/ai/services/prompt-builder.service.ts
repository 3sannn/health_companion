import { Injectable } from '@nestjs/common';
import { UserHealthContext } from './context-manager.service';

@Injectable()
export class PromptBuilderService {
  private readonly clinicalDisclaimer =
    '\n\n*Disclaimer: This information is for general health tracking and educational purposes only and does not constitute medical diagnosis or clinical advice. Always consult your healthcare provider.*';

  buildSystemPrompt(context: UserHealthContext): string {
    return `You are the WhatsApp Health Companion Assistant. You provide empathetic, concise, and clinically safe health information.

USER CONTEXT:
- Name: ${context.fullName}
- Timezone: ${context.timeZone}
- Known Health Conditions: ${context.conditions.join(', ')}
- Known Allergies: ${context.allergies.length > 0 ? context.allergies.join(', ') : 'None reported'}
- Active Medications: ${context.activeMedications.length > 0 ? context.activeMedications.join(', ') : 'None active'}
- Recent 7-Day Vitals Summary: ${context.recentVitalsSummary}

INSTRUCTIONS:
1. Keep your response under 100 words (ideal for WhatsApp reading).
2. Address the user warmly by name.
3. Offer 2-3 practical, actionable health suggestions based on their context.
4. Do NOT alter medication dosages or give definitive medical diagnoses.`;
  }

  buildWeeklyDigestPrompt(context: UserHealthContext, logCount: number): string {
    return `Generate a brief, 3-bullet point weekly health progress digest for ${context.fullName}.
Total health logs recorded this week: ${logCount}.
Recent Vitals Summary: ${context.recentVitalsSummary}.
Active Medications: ${context.activeMedications.join(', ')}.

Highlight achievements in hydration, medication adherence, or vital consistency in an encouraging tone.`;
  }

  appendClinicalDisclaimer(text: string): string {
    if (text.includes('Disclaimer:')) {
      return text;
    }
    return `${text}${this.clinicalDisclaimer}`;
  }
}
