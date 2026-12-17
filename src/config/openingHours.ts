type Weekday = 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday' | 'Sunday';

interface OpeningPeriod {
  readonly day: Weekday;
  readonly opens: string;
  readonly closes: string;
}

export const openingHours: readonly OpeningPeriod[] = [];
