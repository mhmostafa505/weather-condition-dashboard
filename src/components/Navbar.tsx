import NavbarSelectBox from "./NavbarSelectBox";
import NavbarSetting from "./NavbarSetting";
import logo from "../assets/img/logo.svg";

const Navbar = () => {
  return (
    <nav className="flex justify-between items-center px-6 py-3 bg-[#F3FAFE] shadow-[0px_4px_10px_0px_rgba(0,0,0,0.15)]">
      <div className="flex items-center gap-2">
        <div className="rounded-full w-14 h-14">
          <img src={logo} alt="Logo" className="w-full" />
        </div>
        <h5 className="font-normal text-[12px] text-[#003464]">
          Weather Dashboard
        </h5>
      </div>
      <div className="flex items-center gap-5">
        <NavbarSelectBox />
        <NavbarSetting />
      </div>
    </nav>
  );
};

export default Navbar;
