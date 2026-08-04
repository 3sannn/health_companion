import { ApiProperty } from '@nestjs/swagger';

export class ScheduleResponseDto {
  @ApiProperty({ example: 'sched-uuid-123' })
  id: string;

  @ApiProperty({ example: 'user-uuid-123' })
  userId: string;

  @ApiProperty({ example: 'Metformin' })
  medicationName: string;

  @ApiProperty({ example: '500 mg after breakfast' })
  dosage: string;

  @ApiProperty({ example: '0 8 * * *' })
  cronExpression: string;

  @ApiProperty({ example: true })
  isEnabled: boolean;

  @ApiProperty({ example: '2026-08-04T10:00:00.000Z' })
  createdAt: Date;

  @ApiProperty({ example: '2026-08-04T10:00:00.000Z' })
  updatedAt: Date;
}
