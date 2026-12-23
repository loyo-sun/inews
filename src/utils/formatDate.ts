const defaultOptions: Intl.DateTimeFormatOptions = {
  timeZone: "Asia/Shanghai",
  year: "numeric",
  month: "long",
  day: "numeric",
};

export function formatDate(
  date: Date,
  options: Intl.DateTimeFormatOptions = defaultOptions,
  locale = "zh-CN",
): string {
  return date.toLocaleDateString(locale, options);
}
