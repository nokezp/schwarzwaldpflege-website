type Weekday = 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday' | 'Sunday';

interface OpeningPeriod {
  readonly day: Weekday;
  readonly opens: string;
  readonly closes: string;
}

const officePeriod = { opens: '09:00', closes: '15:00' } as const;

export const openingHours: readonly OpeningPeriod[] = [
  { day: 'Monday', ...officePeriod },
  { day: 'Tuesday', ...officePeriod },
  { day: 'Wednesday', ...officePeriod },
  { day: 'Thursday', ...officePeriod },
  { day: 'Friday', ...officePeriod },
];
