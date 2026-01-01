import React from "react";
import { assets } from "../assets/assets";

//mx-sm:hidden
// min-w-[200px]
function Footer() {
  //#3295a7
  return (
    <div className="flex items-center justify-between gap-4 py-3 mt-20 bg-grey-900 border-t border-gray-300 bg-[#3295a7] shadow-2xl">
      <div className="flex flex-col md:flex-row items-center md:justify-between gap-3 px-4 w-full">
        <img src={assets.logo} alt="" width={150} />
        <p className="flex-1  border-l-1  border-white pl-2 md:border-l-0 md:pl-6  text-sm text-white md:text-left  ">
          Copyrigth @manojsain.dev | All rigth reserved.
        </p>
        <div className="flex gap-3 cursor-pointer md:flex md:justify-between  gap-4 ">
          <a className=" transform hover:scale-85 transition-transform duration-300"
            href="https://facebook.com/your-page"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img src={assets.facebook_icon} alt="Facebook"    width={32} />
          </a>
          <a  className=" transform hover:scale-85 transition-transform duration-300"
            href="https://www.instagram.com/_ms_2704/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img src={assets.instagram_icon} alt="Instagram" width={32} />
          </a>
          <a  className=" transform hover:scale-85 transition-transform duration-300"
            href="https://twitter.com/your-username"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img src={assets.twitter_icon} alt="Twitter" width={32} />
          </a>
          <a  className=" transform hover:scale-85 transition-transform duration-300"
            href="https://github.com/manojsen1"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img src={assets.github} alt="GitHub" width={26} />
          </a>
        </div>
      </div>
    </div>
  );
}

export default Footer;
