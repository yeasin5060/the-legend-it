import React from "react";
import { Lightbulb, BriefcaseBusiness, Globe } from "lucide-react";

const EmpowermentIntroduction = () => {
  const empowermentItems = [
    {
      icon: Lightbulb,
      title: "Unlock Potential",
      description:
        "We believe everyone has untapped potential. We provide the tools, knowledge, and environment to discover and nurture it.",
    },
    {
      icon: BriefcaseBusiness,
      title: "Create Opportunity",
      description:
        "Through rigorous training and real-world projects, we bridge the gap between learning and meaningful employment.",
    },
    {
      icon: Globe,
      title: "Build Impact",
      description:
        "Empowered individuals create ripple effects, transforming their communities, businesses, and the broader digital landscape.",
    },
  ];

  return (
    <section
      id="empowerment"
      className="bg-[#fbf9fb] px-5 py-20 lg:px-8 lg:py-24"
    >
      <div className="mx-auto max-w-[1280px]">

        {/* ================= HEADER ================= */}
        <div className="mx-auto flex max-w-[850px] flex-col items-center text-center">

          <h2 className="text-[38px] font-bold leading-[1.15] tracking-[-1.5px] text-[#0d1c32] sm:text-[46px] lg:text-[50px]">
            Empowerment Is at the Heart of
            <br className="hidden sm:block" />
            Everything We Do.
          </h2>

          <p className="mt-7 text-[22px] font-medium leading-8 text-[#2559bd] sm:text-[24px]">
            Unlock Potential. Create Opportunity. Build Impact.
          </p>

          {/* Blue Divider */}
          <div className="mt-9 h-[4px] w-24 rounded-full bg-[#2559bd]" />
        </div>

        {/* ================= CARDS ================= */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">

          {empowermentItems.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="group flex min-h-[268px] flex-col items-center rounded-2xl border border-gray-200/80 bg-white px-8 py-6 text-center shadow-[0_1px_3px_rgba(0,0,0,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-[#2559bd]/20 hover:shadow-[0_15px_35px_rgba(13,28,50,0.08)]"
              >

                {/* Icon */}
                <div className="mb-5 flex h-[66px] w-[66px] items-center justify-center rounded-full bg-[#d6e3ff] text-[#0d1c32] transition-all duration-300 group-hover:bg-[#2559bd] group-hover:text-white">
                  <Icon
                    size={32}
                    strokeWidth={2}
                  />
                </div>

                {/* Title */}
                <h3 className="text-[24px] font-semibold leading-8 tracking-[-0.5px] text-[#0d1c32]">
                  {item.title}
                </h3>

                {/* Description */}
                <p className="mt-2 max-w-[330px] text-[16px] leading-6 text-[#505158]">
                  {item.description}
                </p>

              </div>
            );
          })}

        </div>
      </div>
    </section>
  );
};

export default EmpowermentIntroduction;