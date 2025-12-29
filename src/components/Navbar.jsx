import React, { useEffect, useState } from "react";

function Navbar({ menuOpen, setMenuOpen }) {
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
  }, [menuOpen]);

  const sections = ["home", "about", "projects", "contact"];
  const [active, setActive] = useState("home");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      {
        threshold: 0.6,
      }
    );

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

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
                onClick={() => setActive("home")}
                className={`
               text-gray-300
               transition-all
               duration-200
               border-b-2
                ${
                active === "home"
              ? "    text-white border-blue-500 bg-linear-to-r from-blue-300 to-gray-600 rounded"
              : "    border-transparent hover:text-white hover:border-blue-500"
                }
                active:scale-95
              `}
              >
                Home
              </a>

               <a
                href="#about"
                onClick={() => setActive("about")}
                className={`
               text-gray-300
               transition-all
               duration-200
               border-b-2
                ${
                active === "about"
              ? "    text-white border-blue-500 bg-linear-to-r from-blue-300 to-gray-600 rounded"
              : "    border-transparent hover:text-white hover:border-blue-500"
                }
                active:scale-95
              `}
              >
                About
              </a>
              <a
                href="#projects"
                onClick={() => setActive("projects")}
                className={`
               text-gray-300
               transition-all
               duration-200
               border-b-2
                ${
                active === "projects"
              ? "    text-white border-blue-500 bg-linear-to-r from-blue-300 to-gray-600 rounded"
              : "    border-transparent hover:text-white hover:border-blue-500"
                }
                active:scale-95
              `}
              >
                Projects
              </a>
              <a
                href="#contact"
                onClick={() => setActive("contact")}
                className={`
               text-gray-300
               transition-all
               duration-200
               border-b-2
                ${
                active === "contact"
              ? "    text-white border-blue-500 bg-linear-to-r from-blue-300 to-gray-600 rounded"
              : "    border-transparent hover:text-white hover:border-blue-500"
                }
                active:scale-95
              `}
              >
                Contact
              </a>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
}

export default Navbar;
