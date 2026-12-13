import { todayDate } from "../contents/date";
import footerLogo from "../assets/img/footer-logo.svg";
import MailOutlinedIcon from "@mui/icons-material/MailOutlined";
import CalendarMonthOutlinedIcon from "@mui/icons-material/CalendarMonthOutlined";

const Footer = () => {
  const fullDate = `${todayDate.hours}:${todayDate.minutes} . ${todayDate.day} ${todayDate.dateDay} ${todayDate.dateMonth} ${todayDate.dateYear}`;

  return (
    <footer className="flex flex-col md:flex-row justify-between items-center gap-5 md:gap-4 px-4 sm:px-6 py-4 md:py-7 bg-[linear-gradient(to_right,#F3FAFE,#CCDDDD9E,#F3FAFE)] dark:bg-[linear-gradient(to_right,#292F45,#3F4861,#151D32)] shadow-[0px_4px_10px_0px_rgba(0,0,0,0.15)] dark:shadow-none">
      {/* Logo and Company */}
      <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-3 text-center sm:text-left">
        <div className="rounded-full w-14 h-14 shrink-0">
          <img src={footerLogo} alt="Footer-Logo" className="w-full" />
        </div>

        <h5 className="font-normal text-sm text-primary-text-light dark:text-primary-text-dark">
          All rights of this site are reserved for Nadin Sadr Aria Engineering
          Company.
        </h5>
      </div>

      {/* Contact and Date */}
      <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-6 lg:gap-10">
        <a
          href="/"
          className="font-normal text-sm text-primary-text-light dark:text-primary-text-dark cursor-pointer hover:underline text-center"
        >
          <MailOutlinedIcon /> contact us : info@nadin.ir
        </a>
        <h5 className="font-normal text-sm text-primary-text-light dark:text-primary-text-dark text-center">
          <CalendarMonthOutlinedIcon /> {fullDate}
        </h5>
      </div>
    </footer>
  );
};

export default Footer;
