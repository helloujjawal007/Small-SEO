export interface AgeResult {
  years: number;
  months: number;
  days: number;
  totalDays: number;
  totalWeeks: number;
  daysUntilNextBirthday: number;
}

export function calculateAge(
  birthDateStr: string,
  asOfDateStr: string
): { result?: AgeResult; error?: string } {
  if (!birthDateStr || !asOfDateStr) {
    return { error: "Please select both dates." };
  }

  const birth = new Date(`${birthDateStr}T00:00:00Z`);
  const asOf = new Date(`${asOfDateStr}T00:00:00Z`);

  if (Number.isNaN(birth.getTime()) || Number.isNaN(asOf.getTime())) {
    return { error: "Invalid date format." };
  }

  if (asOf < birth) {
    return { error: "As-of date must be on or after the birth date." };
  }

  let years = asOf.getUTCFullYear() - birth.getUTCFullYear();
  let months = asOf.getUTCMonth() - birth.getUTCMonth();
  let days = asOf.getUTCDate() - birth.getUTCDate();

  if (days < 0) {
    const prevMonthLastDay = new Date(
      Date.UTC(asOf.getUTCFullYear(), asOf.getUTCMonth(), 0)
    ).getUTCDate();
    days += prevMonthLastDay;
    months -= 1;
  }

  if (months < 0) {
    months += 12;
    years -= 1;
  }

  const msPerDay = 86_400_000;
  const totalDays = Math.floor((asOf.getTime() - birth.getTime()) / msPerDay);
  const totalWeeks = Math.floor(totalDays / 7);

  let nextBirthday = new Date(
    Date.UTC(asOf.getUTCFullYear(), birth.getUTCMonth(), birth.getUTCDate())
  );
  if (nextBirthday <= asOf) {
    nextBirthday = new Date(
      Date.UTC(
        asOf.getUTCFullYear() + 1,
        birth.getUTCMonth(),
        birth.getUTCDate()
      )
    );
  }
  const daysUntilNextBirthday = Math.round(
    (nextBirthday.getTime() - asOf.getTime()) / msPerDay
  );

  return {
    result: {
      years,
      months,
      days,
      totalDays,
      totalWeeks,
      daysUntilNextBirthday,
    },
  };
}

export interface HoursResult {
  hours: number;
  minutes: number;
  totalMinutes: number;
  decimalHours: number;
  crossedMidnight: boolean;
}

export function calculateWorkHours(
  startTime: string,
  endTime: string,
  breakMinutes = 0
): { result?: HoursResult; error?: string } {
  const startMatch = /^(\d{2}):(\d{2})$/.exec(startTime);
  const endMatch = /^(\d{2}):(\d{2})$/.exec(endTime);

  if (!startMatch || !endMatch) {
    return { error: "Please enter valid HH:MM times." };
  }

  const startMins = Number(startMatch[1]) * 60 + Number(startMatch[2]);
  let endMins = Number(endMatch[1]) * 60 + Number(endMatch[2]);
  let crossedMidnight = false;

  if (endMins < startMins) {
    endMins += 24 * 60;
    crossedMidnight = true;
  }

  const netMinutes = Math.max(0, endMins - startMins - Math.max(0, breakMinutes));
  const hours = Math.floor(netMinutes / 60);
  const minutes = netMinutes % 60;

  return {
    result: {
      hours,
      minutes,
      totalMinutes: netMinutes,
      decimalHours: Number((netMinutes / 60).toFixed(2)),
      crossedMidnight,
    },
  };
}
