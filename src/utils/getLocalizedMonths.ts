const persianMonthLabels: Record<string, string> = {
  Jan: "فروردین",
  Feb: "اردیبهشت",
  Mar: "خرداد",
  Apr: "تیر",
  May: "مرداد",
  Jun: "شهریور",
  Jul: "مهر",
  Aug: "آبان",
  Sep: "آذر",
  Oct: "دی",
  Nov: "بهمن",
  Dec: "اسفند",
};

export const getLocalizedMonth = (month: string, language: string) => {
  return language === "fa" ? persianMonthLabels[month] : month;
};
