import { completionPercent, calculateEndDate, workloadStatus } from './rules';

test('مثال الوثيقة الفقرة 4.7 : (4+6) ÷ 20 = 50%', () => {
  const tasks = [
    { expectedHours: 4, status: 'done' },
    { expectedHours: 6, status: 'done' },
    { expectedHours: 10, status: 'new' },
  ];
  expect(completionPercent(tasks)).toBe(50);
});

test('مثال الوثيقة الفقرة 4.5: 20 ساعة تبدأ الخميس وتنتهي السبت', () => {
  expect(calculateEndDate('2026-12-03', 20)).toBe('2026-12-05');
});

test('مثال الوثيقة الفقرة 4.5: ساعتان تنتهيان بنفس يوم البداية', () => {
  expect(calculateEndDate('2026-12-03', 2)).toBe('2026-12-03');
});

test('4.10: 80 ساعة متبقية من 160 = 50% → متاح', () => {
  expect(workloadStatus(80)).toEqual({ percent: 50, label: 'متاح' });
});

test('4.10: 112 ساعة = 70% بالضبط → مشغول', () => {
  expect(workloadStatus(112)).toEqual({ percent: 70, label: 'مشغول' });
});

test('4.10: 160 ساعة = 100% بالضبط → مشغول', () => {
  expect(workloadStatus(160)).toEqual({ percent: 100, label: 'مشغول' });
});

test('4.10: 200 ساعة = 125% → محمّل فوق طاقته', () => {
  expect(workloadStatus(200)).toEqual({ percent: 125, label: 'محمّل فوق طاقته' });
});


test('4.7: المهام الملغاة لا تدخل بالحساب (4 منجزة من  اصل10 فعالة = 40%)', () => {
  const tasks = [
    { expectedHours: 4, status: 'done' },
    { expectedHours: 6, status: 'new' },
    { expectedHours: 50, status: 'cancelled' },
  ];
  expect(completionPercent(tasks)).toBeCloseTo(40);
});

test('4.7: مستوى بلا مهام فعّالة يعيد 0 بدون خطأ قسمة على صفر', () => {
  expect(completionPercent([])).toBe(0);
  expect(completionPercent([{ expectedHours: 5, status: 'cancelled' }])).toBe(0);
});

test('4.5: 8 ساعات بالضبط = يوم واحد', () => {
  expect(calculateEndDate('2026-12-03', 8)).toBe('2026-12-03');
});

test('4.5: 9 ساعات = يومان (التقريب لفوق)', () => {
  expect(calculateEndDate('2026-12-03', 9)).toBe('2026-12-04');
});

test('4.5: العبور بين الشهور والسنوات', () => {
  expect(calculateEndDate('2026-12-31', 16)).toBe('2027-01-01');
});