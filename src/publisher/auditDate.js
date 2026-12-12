const dayFormat = new Intl.DateTimeFormat("en-CA", {
  timeZone: "Asia/Kolkata", year: "numeric", month: "2-digit", day: "2-digit",
});

export function auditDate(date = new Date()) {
  return dayFormat.format(date);
}
