const now = new Date();

const hours = now.getHours();
const minutes = now.getMinutes();
const time12 = now.toLocaleTimeString("en-US", {
  hour: "numeric",
  minute: "2-digit",
  hour12: true,
});

const day = now.toLocaleDateString("en-US", { weekday: "long" });
const dateDay = now.getDate();
const dateMonth = now.toLocaleDateString("en-US", { month: "long" });
const dateYear = now.getFullYear();

export const todayDate = {
  hours,
  time12,
  minutes,
  day,
  dateDay,
  dateMonth,
  dateYear,
};
