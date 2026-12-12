
import {
  IsInt,
  IsPositive,
  IsDateString,
  Matches,
} from 'class-validator';

export class CreateBookingDto {
  @IsInt()
  @IsPositive()
  spaceId: number;

  @IsDateString()
  date: string;

  @Matches(/^([01]\d|2[0-3]):[0-5]\d$/)
  startTime: string;

  @Matches(/^([01]\d|2[0-3]):[0-5]\d$/)
  endTime: string;
}
