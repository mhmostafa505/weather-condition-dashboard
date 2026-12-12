interface GetLocationDatePropsType {
  timezoneOffset: number;
}

export const getLocationDate = ({
  timezoneOffset,
}: GetLocationDatePropsType) => {
  // Adjust current time based on the selected location's timezone
  const locationDate = new Date(Date.now() + timezoneOffset * 1000);

  const day = locationDate.toLocaleString("en-US", {
    weekday: "long",
    timeZone: "UTC",
  });

  const dateDay = locationDate.getUTCDate();

  const dateMonth = locationDate.toLocaleString("en-US", {
    month: "short",
    timeZone: "UTC",
  });

  const dateYear = locationDate.getUTCFullYear();

  const time12 = locationDate.toLocaleString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
    timeZone: "UTC",
  });

  return {
    day,
    dateDay,
    dateMonth,
    dateYear,
    time12,
  };
};
