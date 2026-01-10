import React from "react";
import { assets } from "../assets/assets";
import { FaInstagram, FaLinkedin , FaGithub  } from "react-icons/fa";

//mx-sm:hidden
// min-w-[200px]
//bg-[#3295a7]
function Footer() {
  //#3295a7
  return (
    <div className="flex items-center justify-between gap-4 py-3 mt-20 bg-grey-900 border-t border-gray-300  shadow-2xl">
      <div className="flex flex-col md:flex-row items-center md:justify-between gap-3 px-4 w-full">
        <img src={assets.logo} alt="" width={150} />
        <p className="flex-1  border-l  border-white pl-2 md:border-l-0 md:pl-6  text-lg text-gray-700 md:text-left  ">
          Copyrigth @manojsain.dev | All rigth reserved.
        </p>
        <div className="flex  cursor-pointer md:flex md:justify-between  gap-4 ">
          <a  className=" transform hover:scale-85 transition-transform duration-300"
            href="https://www.instagram.com/_ms_2704/"
            target="_blank"
            rel="noopener noreferrer"
          >
           <FaInstagram className="text-xl" />
          </a>
          <a  className=" transform hover:scale-85 transition-transform duration-300"
            href="https://www.linkedin.com/in/manoj-kumar-950916304/"
            target="_blank"
            rel="noopener noreferrer"
          >
           <FaLinkedin  className="text-xl" />
          </a>
          <a  className=" transform hover:scale-85 transition-transform duration-300"
            href="https://github.com/manojsen1"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaGithub className="text-xl" />

          </a>
        </div>
      </div>
    </div>
  );
}

export default Footer;
