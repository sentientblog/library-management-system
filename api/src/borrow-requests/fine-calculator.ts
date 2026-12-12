export function calculateFine(
  dueDate: Date,
  returnDate: Date,
  ratePerDay: number,
): number {
  const millisecondsPerDay = 1000 * 60 * 60 * 24;

  const due = new Date(dueDate);
  const returned = new Date(returnDate);

  due.setHours(0, 0, 0, 0);
  returned.setHours(0, 0, 0, 0);

  const daysLate = Math.max(
    0,
    Math.ceil((returned.getTime() - due.getTime()) / millisecondsPerDay),
  );

  return Number((daysLate * ratePerDay).toFixed(2));
}