import { format, parseISO } from 'date-fns';

export const formatDate = (date: Date, dateFormat: string = 'yyyy-MM-dd HH:mm:ss'): string => {
  return format(date, dateFormat);
};

export const parseDate = (dateString: string): Date => {
  try {
    return parseISO(dateString);
  } catch (error) {
    console.error('Error parsing date:', error);
    return new Date();
  }
};