 
 
 
 
 
 import React from "react";
import { Link } from "react-router-dom";
import { assets } from "../../assets/assets";

const Hero = () => {
  return (
    <section className="flex min-h-screen items-center overflow-hidden bg-white text-black">
      <div className="mx-auto w-full max-w-7xl px-6 py-16 lg:px-10">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">

          {/* ================= LEFT CONTENT ================= */}
          <div className="max-w-xl">
            <h1 className="text-[48px] font-extrabold leading-[0.95] tracking-[-2px] text-black sm:text-[60px] lg:text-[64px]">
              Power &gt;
              <br />
              Technology.
            </h1>
            <h1 className="text-[48px] font-extrabold leading-[0.95] tracking-[-2px] text-[#2164c7] sm:text-[60px] lg:text-[64px]">
              Empowerment &gt;
              <br />
              Software.
            </h1>

            <p className="mt-8 max-w-[500px] text-[17px] font-medium leading-7 text-[#666666]">
              We believe true advancement starts with human potential.
              <br />
              We are an ecosystem that empowers people and
              <br className="hidden sm:block" />
              businesses to learn, build, serve, grow, and create impact.
            </p>

            <Link
              to="#impact"
              className="group mt-12 inline-flex items-center gap-2 text-[14px] font-semibold text-white py-2 px-8 rounded-xl bg-black transition-all duration-300 hover:text-[#2164c7]"
            >
              <span>See Our Impact</span>

              <span className="text-[18px] transition-transform duration-300 group-hover:translate-y-1">
                ↓
              </span>
            </Link>
          </div>

          {/* ================= RIGHT IMAGE ================= */}
          <div className="relative flex items-center justify-center lg:justify-end">

            {/* Blue Glow */}
            <div className="absolute -bottom-16 right-0 h-[300px] w-[300px] rounded-full bg-[#c7d8ff] opacity-80 blur-[70px] sm:h-[380px] sm:w-[380px]" />

            {/* Image */}
            <div className="relative z-10 w-full max-w-[580px] rotate-[-2deg] rounded-[14px] border-[8px] border-white bg-white shadow-[0_15px_35px_rgba(0,0,0,0.15)]">
              <img
                src={assets.about_hero_img}
                alt="Power Technology"
                className="block h-auto w-full rounded-[5px] object-cover"
              />
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
 
 
 