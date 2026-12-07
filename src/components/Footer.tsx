import footerLogo from "../assets/img/footer-logo.svg";
import MailOutlinedIcon from "@mui/icons-material/MailOutlined";
import CalendarMonthOutlinedIcon from "@mui/icons-material/CalendarMonthOutlined";

const Footer = () => {
  const now = new Date();

  const hours = now.getHours();
  const minutes = now.getMinutes();

  const day = now.toLocaleDateString("en-US", { weekday: "long" });
  const dateDay = now.getDate();
  const dateMonth = now.toLocaleDateString("en-US", { month: "long" });
  const dateYear = now.getFullYear();

  const fullDate = `${hours}:${minutes} . ${day} ${dateDay} ${dateMonth} ${dateYear}`;

  return (
    <footer className="flex justify-between items-center px-6 py-3 bg-[linear-gradient(to_right,#F3FAFE,#CCDDDD9E,#F3FAFE)] shadow-[0px_4px_10px_0px_rgba(0,0,0,0.15)]">
      <div className="flex items-center gap-3">
        <div className="rounded-full w-14 h-14">
          <img src={footerLogo} alt="Footer-Logo" className="w-full" />
        </div>
        <h5 className="font-normal text-[14px] text-[#003464]">
          All rights of this site are reserved for Nadin Sadr Aria Engineering
          Company.
        </h5>
      </div>
      <div className="flex items-center gap-10">
        <a
          href="/"
          className="font-normal text-[14px] text-[#003464] cursor-pointer hover:underline"
        >
          <MailOutlinedIcon /> contact us : info@nadin.ir
        </a>
        <h5 className="font-normal text-[14px] text-[#003464]">
          <CalendarMonthOutlinedIcon /> {fullDate}
        </h5>
      </div>
    </footer>
  );
};

export default Footer;
