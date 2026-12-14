import { useTranslation } from "react-i18next";
import NavbarSelectBox from "./NavbarSelectBox";
import NavbarSetting from "./NavbarSetting";
import type { LocationType } from "../types/locationsType";
import logo from "../assets/img/logo.svg";

interface NavbarPropsType {
  location: string;
  locations: LocationType[];
  loading: boolean;
  onLocationChange: (value: string) => void;
}

const Navbar = ({
  location,
  locations,
  loading,
  onLocationChange,
}: NavbarPropsType) => {
  const { t } = useTranslation();

  return (
    <nav className="flex flex-wrap justify-between items-center gap-y-3 px-6 py-3 bg-primary-bg-light dark:bg-primary-bg-dark shadow-[0px_4px_10px_0px_rgba(0,0,0,0.15)] dark:shadow-[0px_4px_10px_0px_rgba(166,165,165,0.15)]">
      {/* Logo */}
      <div className="flex items-center justify-center gap-2 shrink-0 w-full sm:w-auto mb-3 sm:mb-0">
        <div className="rounded-full w-14 h-14">
          <img src={logo} alt="Logo" className="w-full" />
        </div>

        <h5 className="font-normal text-xs text-primary-text-light dark:text-primary-text-dark">
          {t("navbar.title")}
        </h5>
      </div>

      {/* Navbar Controls */}
      <div className="flex items-center justify-center gap-5 max-w-full mx-auto sm:ml-auto sm:rtl:mr-auto sm:mr-0 sm:rtl:ml-0">
        <NavbarSelectBox
          location={location}
          locations={locations}
          loading={loading}
          onLocationChange={onLocationChange}
        />
        <NavbarSetting />
      </div>
    </nav>
  );
};

export default Navbar;
