export const getTodayDate = (language: string) => {
  const now = new Date();
  const isPersian = language === "fa";
  const locale = isPersian ? "fa-IR-u-ca-persian-nu-latn" : "en-US";

  const dateFormatter = new Intl.DateTimeFormat(locale, {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const dateParts = dateFormatter.formatToParts(now);

  const getPart = (type: Intl.DateTimeFormatPartTypes) =>
    dateParts.find((part) => part.type === type)?.value ?? "";

  return {
    hours: now.getHours(),
    minutes: String(now.getMinutes()).padStart(2, "0"),
    day: getPart("weekday"),
    dateDay: getPart("day"),
    dateMonth: getPart("month"),
    dateYear: getPart("year"),
  };
};
