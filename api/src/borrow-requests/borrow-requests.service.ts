
import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service.js';
import { CreateBorrowRequestDto } from './dto/create-borrow-request.dto.js';
import { UpdateBorrowRequestDto } from './dto/update-borrow-request.dto.js';
import { BorrowStatus } from '../generated/prisma/client.js';
import { calculateFine } from './fine-calculator.js';

@Injectable()
export class BorrowRequestsService {
  constructor(private prisma: PrismaService) {}

  async create(userId: number, dto: CreateBorrowRequestDto) {
    const book = await this.prisma.book.findUnique({
      where: { id: dto.bookId },
    });

    if (!book) {
      throw new NotFoundException(`Book ${dto.bookId} not found`);
    }

    const existingRequest = await this.prisma.borrowRequest.findFirst({
      where: {
        userId,
        bookId: dto.bookId,
        status: {
          in: [
            BorrowStatus.PENDING,
            BorrowStatus.APPROVED,
            BorrowStatus.BORROWED,
          ],
        },
      },
    });

    if (existingRequest) {
      throw new ConflictException(
        'You already have an active request for this book',
      );
    }

    const activeRequests = await this.prisma.borrowRequest.count({
      where: {
        bookId: dto.bookId,
        status: {
          in: [BorrowStatus.APPROVED, BorrowStatus.BORROWED],
        },
      },
    });

    const legacyLoans = await this.prisma.loan.count({
      where: {
        bookId: dto.bookId,
        returnedAt: null,
      },
    });

    const availableCopies =
      book.totalCopies - activeRequests - legacyLoans;

    if (availableCopies <= 0) {
      throw new ConflictException('No copies of this book are available');
    }

    return this.prisma.borrowRequest.create({
      data: {
        userId,
        bookId: dto.bookId,
      },
      include: {
        book: true,
      },
    });
  }

  async findAll() {
    return this.prisma.borrowRequest.findMany({
      include: {
        book: true,
        user: true,
      },
      orderBy: {
        requestedAt: 'desc',
      },
    });
  }

  async update(id: number, dto: UpdateBorrowRequestDto) {
    const request = await this.prisma.borrowRequest.findUnique({
      where: { id },
    });

    if (!request) {
      throw new NotFoundException('Borrow request not found');
    }

    const data: {
      status: BorrowStatus;
      dueDate?: Date;
      returnedAt?: Date;
      fineAmount?: number;
    } = {
      status: dto.status,
    };

    if (dto.dueDate) {
      data.dueDate = new Date(dto.dueDate);
    }

    if (dto.status === BorrowStatus.RETURNED) {
      const returnDate = new Date();

      data.returnedAt = returnDate;

      if (request.dueDate) {
        data.fineAmount = calculateFine(
          request.dueDate,
          returnDate,
          20,
        );
      }
    }

    return this.prisma.borrowRequest.update({
      where: { id },
      data,
      include: {
        book: true,
        user: true,
      },
    });
  }
}
