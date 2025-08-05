import { Link } from "react-router-dom";
import HeaderSearchInput from "../components/module/HeaderSearchInput";

const Header = () => {
  return (
    <header className="  w-full h-16 shadow-md px-4 flex justify-center items-center">
      <div className="container  flex items-center justify-between">
        <div className="  flex gap-3  items-center">
          <Link to="/">
            <img className="w-12" src="/divarLogo.svg" alt="" />
          </Link>
          <span className="flex bg-gray-300 h-[32px] w-[2px] rounded-full"></span>
          <a
            href="#"
            className="flex items-center gap-1  px-4 py-2 rounded-lg cursor-pointer hover:bg-gray-100 transition-colors"
          >
            <i className="bx  bx-location-alt"></i>

            <span>تهران</span>
          </a>
        </div>
        <HeaderSearchInput />

        <Link
          to="/auth-page"
          className="bg-primary py-2 px-8 rounded-xl text-white  hover:bg-red-700 transition-colors cursor-pointer"
        >
          ثبت آگهی
        </Link>
      </div>
    </header>
  );
};

export default Header;
