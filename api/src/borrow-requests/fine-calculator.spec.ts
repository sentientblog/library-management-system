import { calculateFine } from './fine-calculator.js';

describe('calculateFine', () => {
  const dueDate = new Date('2026-12-10T00:00:00');

  it('returns zero for an on-time return', () => {
    const returnDate = new Date('2026-12-10T00:00:00');

    expect(calculateFine(dueDate, returnDate, 20)).toBe(0);
  });

  it('calculates fines for a late return', () => {
    const returnDate = new Date('2026-12-13T00:00:00');

    expect(calculateFine(dueDate, returnDate, 20)).toBe(60);
  });
});