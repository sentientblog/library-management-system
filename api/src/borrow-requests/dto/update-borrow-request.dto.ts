import { IsEnum, IsOptional, IsDateString } from 'class-validator';
import { BorrowStatus } from '../../generated/prisma/client.js';

export class UpdateBorrowRequestDto {
  @IsEnum(BorrowStatus)
  status: BorrowStatus;

  @IsOptional()
  @IsDateString()
  dueDate?: string;
}