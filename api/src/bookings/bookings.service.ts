
import {
  Injectable,
  NotFoundException,
  ConflictException,
  BadRequestException,
} from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service.js';
import { CreateBookingDto } from './dto/create-booking.dto.js';
import { BookingStatus } from '../generated/prisma/client.js';

@Injectable()
export class BookingsService {
  constructor(private prisma: PrismaService) {}

  async create(userId: number, dto: CreateBookingDto) {
    const space = await this.prisma.space.findUnique({
      where: { id: dto.spaceId },
    });

    if (!space) {
      throw new NotFoundException('Space not found');
    }

    const date = new Date(`${dto.date}T00:00:00.000Z`);
    const startTime = new Date(`${dto.date}T${dto.startTime}:00.000Z`);
    const endTime = new Date(`${dto.date}T${dto.endTime}:00.000Z`);

    if (endTime <= startTime) {
      throw new BadRequestException(
        'End time must be later than start time',
      );
    }

    const conflictingBooking = await this.prisma.booking.findFirst({
      where: {
        spaceId: dto.spaceId,
        date,
        status: {
          not: BookingStatus.CANCELLED,
        },
        startTime: {
          lt: endTime,
        },
        endTime: {
          gt: startTime,
        },
      },
    });

    if (conflictingBooking) {
      throw new ConflictException(
        'This space is already booked during that time',
      );
    }

    return this.prisma.booking.create({
      data: {
        userId,
        spaceId: dto.spaceId,
        date,
        startTime,
        endTime,
      },
      include: {
        space: true,
      },
    });
  }

  async findAll() {
    return this.prisma.booking.findMany({
      include: {
        user: true,
        space: true,
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }
}
