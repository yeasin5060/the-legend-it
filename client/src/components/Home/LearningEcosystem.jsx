import React from "react";
import { ArrowRight, Check, GraduationCap } from "lucide-react";
import { Link } from "react-router-dom";
import { assets } from "../../assets/assets";

const LearningEcosystem = () => {
  const features = [
    {
      title: "Skills & Practice",
      description:
        "Hands-on learning with modern tech stacks.",
    },
    {
      title: "Projects & Mentorship",
      description:
        "Build real portfolio projects guided by industry experts.",
    },
    {
      title: "Career Pathways",
      description:
        "Direct connections to employment opportunities.",
    },
  ];

  return (
    <section
      id="ecosystem"
      className="bg-white px-5 py-10 lg:px-8 lg:py-24"
    >
      <div className="mx-auto max-w-[1280px]">

        <div className="grid items-center gap-14 lg:grid-cols-[1fr_1fr] lg:gap-16">

          {/* ================= LEFT IMAGE ================= */}
          <div className="relative">
            <div className="group relative h-[360px] w-full overflow-hidden rounded-[18px] shadow-[0_18px_35px_rgba(13,28,50,0.12)] sm:h-[420px] lg:h-[305px]">

              <img
                src={assets.home_sikhai_img}
                alt="Sikhy learning ecosystem"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />

              {/* Dark overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#07162c]/90 via-[#07162c]/20 to-transparent" />

              {/* Bottom content */}
              <div className="absolute bottom-6 left-6 right-6">

                <div className="inline-flex bg-[#2559bd] px-3 py-1.5">
                  <span className="text-[12px] font-bold tracking-wide text-white">
                    SIKHY ECOSYSTEM
                  </span>
                </div>

                <p className="mt-3 text-[16px] font-medium text-white">
                  "Learning designed for real-world impact."
                </p>

              </div>
            </div>
          </div>

          {/* ================= RIGHT CONTENT ================= */}
          <div>

            {/* Badge */}
            <div className="mb-7 inline-flex items-center gap-2 rounded-full bg-[#eaf0ff] px-4 py-1.5">
              <GraduationCap
                size={14}
                className="text-[#2559bd]"
              />

              <span className="text-[12px] font-semibold tracking-[0.08em] text-[#2559bd]">
                LEARNING ECOSYSTEM
              </span>
            </div>

            {/* Heading */}
            <h2 className="max-w-[600px] text-[42px] font-bold leading-[1.1] tracking-[-1.5px] text-[#0d1c32] sm:text-[48px]">
              Introducing Sikhy:
              <br />
              Where Learning Meets
              <br />
              Opportunity.
            </h2>

            {/* Description */}
            <p className="mt-6 max-w-[600px] text-[17px] leading-[1.7] text-[#505158]">
              Sikhy is more than just courses; it's a comprehensive ecosystem
              designed to take you from novice to professional. We focus on
              practical, industry-relevant skills.
            </p>

            {/* Features */}
            <div className="mt-7 space-y-4">

              {features.map((feature) => (
                <div
                  key={feature.title}
                  className="flex items-start gap-4"
                >

                  {/* Check Icon */}
                  <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#dce7ff]">
                    <Check
                      size={16}
                      strokeWidth={2}
                      className="text-[#2559bd]"
                    />
                  </div>

                  {/* Text */}
                  <div>
                    <h3 className="text-[15px] font-bold leading-5 text-[#0d1c32]">
                      {feature.title}
                    </h3>

                    <p className="mt-0.5 text-[16px] leading-6 text-[#555861]">
                      {feature.description}
                    </p>
                  </div>

                </div>
              ))}

            </div>

            {/* Explore Link */}
            <Link
              to="/ecosystem"
              className="group mt-8 inline-flex items-center gap-2 text-[15px] font-semibold text-[#2559bd]"
            >
              Explore Sikhy

              <ArrowRight
                size={20}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>

          </div>
        </div>
      </div>
    </section>
  );
};

export default LearningEcosystem;