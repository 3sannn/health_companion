import { Injectable, Logger } from '@nestjs/common';

export interface RuleMatchResult {
  intent: 'VITAL_LOG' | 'MEDICATION_CONFIRM' | 'COMMAND_HELP' | 'UNKNOWN';
  extractedData?: {
    metricType: 'BLOOD_PRESSURE' | 'BLOOD_SUGAR' | 'WEIGHT' | 'HYDRATION' | 'SLEEP' | 'EXERCISE';
    numericVal?: number;
    secondaryVal?: number;
    unit: string;
  };
  confirmationText?: string;
}

@Injectable()
export class RuleEngineService {
  private readonly logger = new Logger(RuleEngineService.name);

  evaluateMessage(message: string): RuleMatchResult | null {
    const text = message.trim();

    // 1. Blood Pressure Regex (e.g., "BP 120/80" or "120/80")
    const bpMatch = text.match(/^(?:bp|blood\s*pressure)?\s*:?\s*(\d{2,3})[\/\s]+(\d{2,3})\s*(?:mmhg)?$/i);
    if (bpMatch) {
      const sys = parseFloat(bpMatch[1]);
      const dia = parseFloat(bpMatch[2]);
      return {
        intent: 'VITAL_LOG',
        extractedData: {
          metricType: 'BLOOD_PRESSURE',
          numericVal: sys,
          secondaryVal: dia,
          unit: 'mmHg',
        },
        confirmationText: `Blood Pressure log of ${sys}/${dia} mmHg recorded successfully! ✅`,
      };
    }

    // 2. Blood Sugar Regex (e.g., "Sugar 95" or "glucose 110")
    const sugarMatch = text.match(/^(?:sugar|glucose|bs)\s*:?\s*(\d{2,3})\s*(?:mg\/dl)?$/i);
    if (sugarMatch) {
      const val = parseFloat(sugarMatch[1]);
      return {
        intent: 'VITAL_LOG',
        extractedData: {
          metricType: 'BLOOD_SUGAR',
          numericVal: val,
          unit: 'mg/dL',
        },
        confirmationText: `Fasting Blood Glucose log of ${val} mg/dL recorded successfully! 🩸`,
      };
    }

    // 3. Hydration Regex (e.g., "water 500ml" or "drank 250ml")
    const waterMatch = text.match(/^(?:water|hydration|drank)\s*:?\s*(\d{3,4})\s*(?:ml|l)?$/i);
    if (waterMatch) {
      const val = parseFloat(waterMatch[1]);
      return {
        intent: 'VITAL_LOG',
        extractedData: {
          metricType: 'HYDRATION',
          numericVal: val,
          unit: 'mL',
        },
        confirmationText: `Hydration log of ${val} mL recorded successfully! 💧`,
      };
    }

    // 4. Weight Regex (e.g., "weight 74.5" or "wt 74")
    const weightMatch = text.match(/^(?:weight|wt)\s*:?\s*(\d{2,3}(?:\.\d)?)\s*(?:kg|lbs)?$/i);
    if (weightMatch) {
      const val = parseFloat(weightMatch[1]);
      return {
        intent: 'VITAL_LOG',
        extractedData: {
          metricType: 'WEIGHT',
          numericVal: val,
          unit: 'kg',
        },
        confirmationText: `Body weight log of ${val} kg recorded successfully! ⚖️`,
      };
    }

    // 5. Sleep Regex (e.g., "sleep 7.5h" or "slept 8 hrs")
    const sleepMatch = text.match(/^(?:sleep|slept)\s*:?\s*(\d{1,2}(?:\.\d)?)\s*(?:h|hrs|hours)?$/i);
    if (sleepMatch) {
      const val = parseFloat(sleepMatch[1]);
      return {
        intent: 'VITAL_LOG',
        extractedData: {
          metricType: 'SLEEP',
          numericVal: val,
          unit: 'hours',
        },
        confirmationText: `Sleep log of ${val} hours recorded successfully! 😴`,
      };
    }

    // 6. Medication Confirm Regex (e.g., "taken", "done", "meds taken")
    if (/^(?:taken|done|meds\s*taken|confirm)$/i.test(text)) {
      return {
        intent: 'MEDICATION_CONFIRM',
        confirmationText: `Medication marked as taken! Great job keeping up with your schedule! 💊`,
      };
    }

    // 7. Command Help / Greetings (e.g., "hi", "hello", "help", "commands")
    if (/^(?:hi|hello|help|menu|commands|\?)$/i.test(text)) {
      return {
        intent: 'COMMAND_HELP',
        confirmationText: `Hi there! I am your WhatsApp Health Companion. 🤖\n\nYou can send me quick vitals like:\n- "BP 120/80"\n- "Sugar 95"\n- "Water 500ml"\n- "Weight 74.5"\n- "Sleep 7.5h"\n\nOr ask any health question!`,
      };
    }

    return null; // Return null if message requires LLM evaluation
  }
}
