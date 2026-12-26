const DAY_MS = 86_400_000;

const vnDate = new Intl.DateTimeFormat("en-CA", {
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  timeZone: "Asia/Ho_Chi_Minh",
});

// "yyyy-mm-dd" -> mốc 0h UTC, để phép trừ ngày luôn chẵn
function parseDay(value: string) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!match) return null;
  return new Date(Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3])));
}

function addMonths(date: Date, months: number) {
  const year = date.getUTCFullYear();
  const month = date.getUTCMonth() + months;
  const lastDay = new Date(Date.UTC(year, month + 1, 0)).getUTCDate();
  return new Date(Date.UTC(year, month, Math.min(date.getUTCDate(), lastDay)));
}

const diffDays = (from: Date, to: Date) => Math.round((to.getTime() - from.getTime()) / DAY_MS);

export interface LoveStats {
  days: number;
  duration: string;
  message: string;
}

export function getLoveStats(loveDate: unknown, now = new Date()): LoveStats | null {
  const start = typeof loveDate === "string" ? parseDay(loveDate) : null;
  const today = parseDay(vnDate.format(now));
  if (!start || !today || start > today) return null;

  // Ngày bắt đầu yêu được tính là ngày 0
  const days = diffDays(start, today);

  let totalMonths =
    (today.getUTCFullYear() - start.getUTCFullYear()) * 12 + today.getUTCMonth() - start.getUTCMonth();
  if (addMonths(start, totalMonths) > today) totalMonths--;
  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;
  const restDays = diffDays(addMonths(start, totalMonths), today);
  const duration = [
    years && `${years} năm`,
    months && `${months} tháng`,
    restDays && `${restDays} ngày`,
  ].filter(Boolean).join(" · ");

  return { days, duration, message: getMessage(start, today, days, years, months, restDays) };
}

function getMessage(start: Date, today: Date, days: number, years: number, months: number, restDays: number) {
  if (years > 0 && months === 0 && restDays === 0) return `Chúc mừng kỷ niệm ${years} năm! 🎂`;
  if (days > 0 && days % 100 === 0) return `Hôm nay tròn ${days} ngày bên nhau! 🎉`;

  // Mốc gần nhất: tròn trăm ngày hoặc kỷ niệm năm
  const toAnniversary = diffDays(today, addMonths(start, (years + 1) * 12));
  const toHundred = 100 - (days % 100);
  return toAnniversary <= toHundred
    ? `Còn ${toAnniversary} ngày tới kỷ niệm ${years + 1} năm`
    : `Còn ${toHundred} ngày tới ${days + toHundred} ngày bên nhau`;
}
