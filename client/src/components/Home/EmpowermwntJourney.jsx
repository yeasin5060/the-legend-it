import React from "react";
import {
  Brain,
  BookOpen,
  Wrench,
  ClipboardList,
  Compass,
  TrendingUp,
  Gem,
} from "lucide-react";

const EmpowermentJourney = () => {
  const journeySteps = [
    {
      title: "POTENTIAL",
      icon: Brain,
      active: false,
    },
    {
      title: "LEARNING",
      icon: BookOpen,
      active: false,
    },
    {
      title: "SKILLS",
      icon: Wrench,
      active: false,
    },
    {
      title: "EXPERIENCE",
      icon: ClipboardList,
      active: false,
    },
    {
      title: "OPPORTUNITY",
      icon: Compass,
      active: true,
    },
    {
      title: "GROWTH",
      icon: TrendingUp,
      active: true,
    },
    {
      title: "IMPACT",
      icon: Gem,
      active: "dark",
    },
  ];

  return (
    <section className="bg-[#f7f5f7] px-5 py-10 lg:px-8 lg:py-[70px]">
      <div className="mx-auto max-w-[1280px]">

        {/* ================= HEADER ================= */}
        <div className="text-center">
          <h2 className="text-[32px] font-semibold leading-tight tracking-[-1px] text-[#0d1c32] sm:text-[36px]">
            From Potential to Impact
          </h2>

          <p className="mt-2 text-[16px] leading-6 text-[#555861]">
            The signature journey of transformation at THE LEGEND IT.
          </p>
        </div>

        {/* ================= JOURNEY ================= */}
        <div className="relative mt-11">

          {/* Connecting Line */}
          <div className="absolute left-[7%] right-[7%] top-[32px] hidden h-[2px] bg-[#cfd2d9] md:block" />

          <div className="relative grid grid-cols-2 gap-y-8 sm:grid-cols-4 md:grid-cols-7 md:gap-4">

            {journeySteps.map((step) => {
              const Icon = step.icon;

              return (
                <div
                  key={step.title}
                  className="relative z-10 flex flex-col items-center"
                >

                  {/* Circle */}
                  <div
                    className={`
                      flex h-[64px] w-[64px] items-center justify-center
                      rounded-full border-2 transition-all duration-300
                      
                      ${
                        step.active === "dark"
                          ? "border-[#0d1c32] bg-[#0d1c32] text-white shadow-[0_6px_15px_rgba(13,28,50,0.18)]"
                          : step.active
                          ? "border-[#2b5fc4] bg-[#2b5fc4] text-white shadow-[0_6px_15px_rgba(43,95,196,0.18)]"
                          : "border-[#2b5fc4] bg-[#dce7ff] text-[#2559bd]"
                      }

                      ${
                        step.title === "POTENTIAL"
                          ? "border-[#c9cbd1] bg-transparent text-[#555861]"
                          : ""
                      }
                    `}
                  >
                    <Icon size={24} strokeWidth={2} />
                  </div>

                  {/* Label */}
                  <p
                    className={`
                      mt-3 text-center text-[14px] font-bold tracking-[-0.1px]
                      ${
                        step.active === "dark"
                          ? "text-[#0d1c32]"
                          : step.active
                          ? "text-[#2559bd]"
                          : "text-[#0d1c32]"
                      }
                    `}
                  >
                    {step.title}
                  </p>
                </div>
              );
            })}

          </div>
        </div>
      </div>
    </section>
  );
};

export default EmpowermentJourney;