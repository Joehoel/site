/** Formats a calendar day ("YYYY-MM-DD") in UTC, so it never shifts with the visitor's timezone. */
export const useDayFormat = () => {
  const { locale, options } = useAppConfig().date;
  const format = new Intl.DateTimeFormat(locale, { ...options, timeZone: "UTC" });
  return (date: string) => format.format(new Date(date));
};
