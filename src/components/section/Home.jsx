import React from "react";
import { RevealOnScroll } from "../RevealOnScroll";
import Typewriter from "typewriter-effect";

function Home() {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center relative"
    >
      <RevealOnScroll>
        <div className=" text-center z-10 px-4 ">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-blue-500 to-cyne-400 bg-clip-text text-transparent leadin-text ">
            Hi, I'm Manoj Kumar
          </h1>
          <h2 className="text-3xl md:text-4xl font-bold  mb-6 bg-gradient-to-r from-green-500 to-cyne-400 bg-clip-text text-transparent leadin-text">
             <Typewriter
              onInit={(Typewriter) => {
                Typewriter.typeString("Frontend Developer!")
                  .pauseFor(2000)
                  .deleteAll()
                  .typeString("Backend developer!")
                  .deleteAll()
                  .typeString("Full Stack Developer!")

                  .start();
                  stop();

              }}
            />
          </h2>

          <p className="tex-gray-400 text-lg mb-8 max-w-lg mx-auto">
            I’m a passionate Mern Stack Developer who loves crafting clean, scalable web applications. My goal is to
            build solutions that offer both exceptional performance and a
            delightful user experience.
          </p>
          <div className="flex justify-center space-x-4 ">
            <a
              href="#projects"
              className="bg-blue-500 text-white py-3 px-6 rounded font-medium transition relative  overflow-hidden hover:translate-y-0.5 hover:shadow-[0_0_15px_rgba(59,130,246,0.4)] active:scale-95 "
            >
              {" "}
              View Project
            </a>
            <a
              href="/Resume.pdf"
              download="Manoj_Kumar_Resume.pdf"
              className="border border-green-500/50 text-white py-3 px-6 rounded font-medium transition-all duration-200 
             hover:-translate-y-0.5 hover:shadow-[0_0_15px_rgba(59, 130, 246, 0.2)] hover:bg-green-500/10 active:scale-95"
            >
              Dowload Resume
            </a>
          </div>
        </div>
      </RevealOnScroll>
    </section>
  );
}

export default Home;