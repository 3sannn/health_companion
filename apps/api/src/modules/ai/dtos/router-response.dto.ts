import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class ExtractedVitalDataDto {
  @ApiPropertyOptional({ example: 'BLOOD_PRESSURE' })
  metricType?: string;

  @ApiPropertyOptional({ example: 120 })
  numericVal?: number;

  @ApiPropertyOptional({ example: 80 })
  secondaryVal?: number;

  @ApiPropertyOptional({ example: 'mmHg' })
  unit?: string;
}

export class RouterResponseDto {
  @ApiProperty({
    example: 'VITAL_LOG',
    description: 'Detected message intent',
  })
  intent: string;

  @ApiProperty({
    example: 'RULE_ENGINE',
    description: 'Processing path (RULE_ENGINE or OPENAI_LLM)',
  })
  handledBy: 'RULE_ENGINE' | 'OPENAI_LLM';

  @ApiPropertyOptional({ type: ExtractedVitalDataDto })
  extractedData?: ExtractedVitalDataDto;

  @ApiProperty({ example: 'Blood Pressure log of 120/80 mmHg recorded successfully! ✅' })
  responseText: string;

  @ApiProperty({ example: 0, description: 'Number of LLM tokens consumed' })
  tokensUsed: number;
}
