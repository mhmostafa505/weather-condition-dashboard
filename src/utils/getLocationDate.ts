interface GetLocationDatePropsType {
  timezoneOffset: number;
  language: string;
}

export const getLocationDate = ({
  timezoneOffset,
  language,
}: GetLocationDatePropsType) => {
  // Convert UTC time to the location's local time. Adding the offset and then
  // formatting with `timeZone: "UTC"` keeps the shift independent of the
  // browser's own timezone.
  const localDate = new Date(Date.now() + timezoneOffset * 1000);

  const locale = language === "fa" ? "fa-IR-u-ca-persian-nu-latn" : "en-US";

  const isPersian = language === "fa";

  const dateOptions: Intl.DateTimeFormatOptions = {
    timeZone: "UTC",
  };

  const day = new Intl.DateTimeFormat(locale, {
    ...dateOptions,
    weekday: "long",
  }).format(localDate);

  const dateParts = new Intl.DateTimeFormat(locale, {
    ...dateOptions,
    day: "numeric",
    month: isPersian ? "long" : "short",
    year: "numeric",
  }).formatToParts(localDate);

  const getPart = (type: Intl.DateTimeFormatPartTypes) =>
    dateParts.find((part) => part.type === type)?.value ?? "";

  // Local time
  const hour = localDate.getUTCHours();
  const minute = String(localDate.getUTCMinutes()).padStart(2, "0");

  const hour12 = hour % 12 || 12;

  let time12: string;

  if (isPersian) {
    let period: string;

    if (hour >= 5 && hour < 11) {
      period = "صبح";
    } else if (hour >= 11 && hour < 15) {
      period = "ظهر";
    } else if (hour >= 15 && hour < 19) {
      period = "عصر";
    } else {
      period = "شب";
    }

    time12 = `${hour12}:${minute} ${period}`;
  } else {
    time12 = new Intl.DateTimeFormat("en-US", {
      ...dateOptions,
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    }).format(localDate);
  }

  return {
    day,
    dateDay: getPart("day"),
    dateMonth: getPart("month"),
    dateYear: getPart("year"),
    time12,
  };
};
