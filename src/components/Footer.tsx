import { useTranslation } from "react-i18next";
import MailOutlinedIcon from "@mui/icons-material/MailOutlined";
import CalendarMonthOutlinedIcon from "@mui/icons-material/CalendarMonthOutlined";
import { getTodayDate } from "../utils/date";
import footerLogo from "../assets/img/footer-logo.svg";

const Footer = () => {
  const { t, i18n } = useTranslation();

  const isRTL = i18n.resolvedLanguage === "fa";
  const todayDate = getTodayDate(i18n.resolvedLanguage ?? "en");

  const dateParts = isRTL
    ? [
        todayDate.day,
        todayDate.dateDay,
        todayDate.dateMonth,
        todayDate.dateYear,
      ]
    : [
        todayDate.day,
        todayDate.dateDay,
        todayDate.dateMonth,
        todayDate.dateYear,
      ];

  return (
    <footer className="flex flex-col md:flex-row justify-between items-center gap-5 md:gap-4 px-4 sm:px-6 py-4 md:py-7 bg-[linear-gradient(to_right,#F3FAFE,#CCDDDD9E,#F3FAFE)] dark:bg-[linear-gradient(to_right,#292F45,#3F4861,#151D32)] shadow-[0px_4px_10px_0px_rgba(0,0,0,0.15)] dark:shadow-none">
      {/* Logo and Company */}
      <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-3 text-center sm:text-left">
        <div className="rounded-full w-14 h-14 shrink-0">
          <img src={footerLogo} alt="Footer-Logo" className="w-full" />
        </div>

        <h5 className="font-normal text-sm text-primary-text-light dark:text-primary-text-dark">
          {t("footer.main_text")}
        </h5>
      </div>

      {/* Contact and Date */}
      <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-6 lg:gap-10">
        <a
          href="/"
          className="font-normal text-sm text-primary-text-light dark:text-primary-text-dark cursor-pointer hover:underline text-center"
        >
          <MailOutlinedIcon /> {t("footer.contact")}
        </a>

        <h5
          dir="ltr"
          className={`flex items-center gap-1 font-normal text-sm text-primary-text-light dark:text-primary-text-dark text-center ${
            isRTL ? "flex-row-reverse" : "flex-row"
          }`}
        >
          <CalendarMonthOutlinedIcon />{" "}
          <span dir="ltr">
            {todayDate.hours}:{todayDate.minutes}
          </span>
          <span>.</span>
          <span dir={isRTL ? "rtl" : "ltr"}>{dateParts.join(" ")}</span>
        </h5>
      </div>
    </footer>
  );
};

export default Footer;
