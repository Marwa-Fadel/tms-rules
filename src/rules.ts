export function completionPercent(
  tasks: { expectedHours: number; status: string }[],
): number {
  const active = tasks.filter(t => t.status !== 'cancelled');
  const done = active.filter(t => t.status === 'done');

  const totalHours = active.reduce((sum, t) => sum + t.expectedHours, 0);
  const doneHours = done.reduce((sum, t) => sum + t.expectedHours, 0);

  if (totalHours === 0) return 0;
  return (doneHours / totalHours) * 100;
}

export function calculateEndDate(
  startDate: string,
  expectedHours: number,
  dailyHours = 8,
): string {
  const days = Math.ceil(expectedHours / dailyHours);
  const end = new Date(startDate + 'T00:00:00Z');
  end.setUTCDate(end.getUTCDate() + (days - 1));
  return end.toISOString().slice(0, 10);
}


export function workloadStatus(
  remainingHours: number,
  weeks = 4,
): { percent: number; label: string } {
  const capacity = 40 * weeks;
  const percent = (remainingHours / capacity) * 100;

  let label: string;
  if (percent < 70) label = 'متاح';
  else if (percent <= 100) label = 'مشغول';
  else label = 'محمّل فوق طاقته';

  return { percent, label };
}