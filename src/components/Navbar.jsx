import React, { useEffect } from "react";

function Navbar({ menuOpen, setMenuOpen }) {
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
  }, [menuOpen]);

  return (
    <>
      <nav className="w-full p-4 bg-[rgba(10,10 ,10, 0.8)] shadow-lg fixed top-0 left-0 z-40 border-b border-white/10 backdrop-blur-lg">
        <div className="max-w-5xl mx-auto px-4 ">
          <div className="flex justify-between items-center h-16 ">
            <a href="#home" className="font-mono text-xl font-bold text-white">
              {" "}
              Manoj<span className="text-blue-500">.Kumar</span>{" "}
            </a>
            <div
              className="w-7 h-5 relative cursor-pointer z-40 md:hidden"
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              &#9776;
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <a 
                href="#home"
                className="text-gray-300 hove:text-white transition-colors hover:border-b-1 border-blue-500"
              >
                {" "}
                Home
              </a>
              <a
                href="#about"
                className="text-gray-300 hove:text-white transition-colors  hover:border-b-1 border-blue-500"
              >
                {" "}
                About{" "}
              </a>
              <a
                href="#projects"
                className="text-gray-300 hove:text-white transition-colors hover:border-b-1 border-blue-500"
              >
                {" "}
                Projects{" "}
              </a>
              <a
                href="#contact"
                className="text-gray-300 hove:text-white transition-colors hover:border-b-1 border-blue-500"
              >
                {" "}
                Contact{" "}
              </a>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
}

export default Navbar;
