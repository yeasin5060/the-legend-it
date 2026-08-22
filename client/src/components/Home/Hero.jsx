import React from "react";
import { ArrowRight, GraduationCap, TrendingUp } from "lucide-react";
import { assets } from "../../assets/assets";

const Hero = () => {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-white"
    >
      <div className="mx-auto flex min-h-[calc(100vh-70px)] max-w-[1280px] items-center px-5 py-16 lg:px-8 lg:py-20">

        <div className="grid w-full grid-cols-1 items-center gap-12 lg:grid-cols-[1fr_1fr] lg:gap-16">

          {/* ================= LEFT CONTENT ================= */}
          <div className="flex flex-col items-start">

            {/* Badge */}
            <div className="mb-8 inline-flex items-center rounded-full border border-gray-200 bg-[#f3f2f4] px-4 py-1.5">
              <span className="text-[12px] font-medium tracking-[0.08em] text-[#2559bd]">
                THE LEGEND IT • EMPOWERMENT • ECOSYSTEM
              </span>
            </div>

            {/* Heading */}
            <h1 className="max-w-[600px] text-[52px] font-extrabold leading-[1.08] tracking-[-2px] text-[#0d1c32] sm:text-[60px] lg:text-[62px]">
              EMPOWERING
              <br />
              PEOPLE.
              <br />
              <span className="bg-gradient-to-r from-[#0d1c32] to-[#2559bd] bg-clip-text text-transparent">
                ENABLING
              </span>
              <br />
              <span className="bg-gradient-to-r from-[#0d1c32] to-[#2559bd] bg-clip-text text-transparent">
                GROWTH.
              </span>
            </h1>

            {/* Tagline */}
            <p className="mt-7 text-[23px] font-medium tracking-[-0.3px] text-[#2559bd] sm:text-[25px]">
              LEARN. BUILD. SERVE. GROW.
            </p>

            {/* Description */}
            <p className="mt-6 max-w-[570px] text-[17px] leading-[1.7] text-[#505158]">
              We create opportunities through learning, technology, and
              meaningful services — helping people and businesses learn,
              build, grow, and create lasting impact.
            </p>

            {/* Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-4">

              {/* Primary Button */}
              <a
                href="#get-started"
                className="group inline-flex items-center gap-2 rounded-full bg-[#2b5fc4] px-10 py-4 text-[14px] font-semibold text-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:bg-[#2455b2] hover:shadow-lg"
              >
                Start Your Journey

                <ArrowRight
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </a>

              {/* Secondary Button */}
              <a
                href="#opportunities"
                className="rounded-full border border-[#c9c9ce] bg-[#f3f2f4] px-10 py-4 text-[14px] font-semibold text-[#242428] transition-all duration-300 hover:-translate-y-1 hover:border-[#2559bd] hover:bg-white hover:text-[#2559bd]"
              >
                Explore Opportunities
              </a>

            </div>
          </div>

          {/* ================= RIGHT IMAGE ================= */}
          <div className="relative">

            {/* Decorative Circle */}
            <div className="absolute -left-8 top-[48%] z-0 h-14 w-14 rounded-full bg-[#e5edff] blur-[1px]" />

            {/* Image Wrapper */}
            <div className="group relative z-10 ml-auto h-[500px] w-full max-w-[560px] overflow-hidden rounded-[18px] shadow-[0_25px_50px_rgba(13,28,50,0.16)] sm:h-[560px] lg:h-[600px]">

              <img
                src={assets.hero_image}
                alt="People collaborating and learning together"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />

              {/* Image Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0d1c32]/10 via-transparent to-transparent" />

              {/* ================= TOP FLOATING CARD ================= */}
              <div className="absolute right-5 top-6 flex items-center gap-3 rounded-2xl border border-white/50 bg-white/85 px-4 py-3 shadow-[0_10px_30px_rgba(0,0,0,0.12)] backdrop-blur-xl sm:right-6">

                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#eaf0ff] text-[#2559bd]">
                  <TrendingUp size={20} />
                </div>

                <div>
                  <p className="text-[12px] text-[#555861]">
                    Growth
                  </p>

                  <p className="text-[14px] font-semibold text-[#14233a]">
                    Career Opportunity
                  </p>
                </div>
              </div>

              {/* ================= BOTTOM FLOATING CARD ================= */}
              <div className="absolute bottom-6 left-5 flex items-center gap-3 rounded-2xl border border-white/50 bg-white/85 px-4 py-3 shadow-[0_10px_30px_rgba(0,0,0,0.12)] backdrop-blur-xl sm:left-6">

                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#eaf0ff] text-[#2559bd]">
                  <GraduationCap size={20} />
                </div>

                <div>
                  <p className="text-[12px] text-[#555861]">
                    Potential
                  </p>

                  <p className="text-[14px] font-semibold text-[#14233a]">
                    Learning Path
                  </p>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;