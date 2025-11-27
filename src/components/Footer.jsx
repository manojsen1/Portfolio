import React from "react";
import { assets } from "../assets/assets";

function Footer() {
  //#3295a7
  return (
    <div className="flex items-center justify-between gap-4 py-3 mt-20 bg-grey-900 border-t border-gray-300  bg-[#3295a7]">
      <img src={assets.logo} alt="" width={150} />
      <p className="flex-1  border-l-1  border-white pl-6  text-sm text-white mx-sm:hidden">
        Copyrigth @manojsain.dev | All rigth reserved.
      </p>
      <div className="flex gap-3 cursor-pointer mr-1 ">
        <a
          href="https://facebook.com/your-page"
          target="_blank"
          rel="noopener noreferrer"
        >
          <img src={assets.facebook_icon} alt="Facebook" width={35} />
        </a>
        <a
          href="https://www.instagram.com/_ms_2704/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <img src={assets.instagram_icon} alt="Instagram" width={35} />
        </a>
        <a
          href="https://twitter.com/your-username"
          target="_blank"
          rel="noopener noreferrer"
        >
          <img src={assets.twitter_icon} alt="Twitter" width={35} />
        </a>
         <a
          href="https://github.com/manojsen1"
          target="_blank"
          rel="noopener noreferrer"
        >
          <img src={assets.github} alt="GitHub" width={28} />
        </a>
      </div>
    </div>
  );
}

export default Footer;
