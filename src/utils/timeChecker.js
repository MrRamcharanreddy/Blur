import dayjs from 'dayjs';
import isBetween from 'dayjs/plugin/isBetween';

dayjs.extend(isBetween);

export const isMidnightMode = () => {
  const now = dayjs();
  const start = dayjs().hour(22).minute(0).second(0);
  const end = dayjs().add(1, 'day').hour(1).minute(0).second(0);

  // Handle the wrap-around for 1 AM (if now is 00:30, start was yesterday 22:00)
  if (now.hour() < 2) {
    const startYesterday = dayjs().subtract(1, 'day').hour(22).minute(0).second(0);
    const endToday = dayjs().hour(1).minute(0).second(0);
    return now.isBetween(startYesterday, endToday, null, '[]');
  }

  return now.isBetween(start, end, null, '[]');
};

export const getNextMidnightStart = () => {
  const now = dayjs();
  if (now.hour() >= 22) return now.add(1, 'day').hour(22).minute(0).second(0);
  if (now.hour() < 1) return now.hour(22).minute(0).second(0); // Should be yesterday? No, if it's 00:30, next start is today 22:00
  return dayjs().hour(22).minute(0).second(0);
};
