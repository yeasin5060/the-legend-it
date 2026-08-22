import React from "react";

const ImpactMetrics = () => {
  const metrics = [
    {
      value: "5k+",
      label: "PEOPLE EMPOWERED",
    },
    {
      value: "12k",
      label: "LEARNERS REACHED",
    },
    {
      value: "250+",
      label: "BUSINESSES SUPPORTED",
    },
    {
      value: "800+",
      label: "PROJECTS BUILT",
    },
    {
      value: "3k+",
      label: "OPPORTUNITIES CREATED",
    },
  ];

  return (
    <section
      id="impact"
      className="bg-[#0d1c32] px-5 py-16 sm:py-18 lg:px-8 lg:py-[68px]"
    >
      <div className="mx-auto max-w-[1280px]">

        {/* Heading */}
        <div className="text-center">
          <h2 className="text-[38px] font-bold leading-[1.15] tracking-[-1.5px] text-white sm:text-[46px] lg:text-[48px]">
            When People Grow, Communities Grow.
          </h2>

          <p className="mt-2 text-[17px] leading-6 text-[#d6e3ff] sm:text-[18px]">
            Measuring our success not just in code deployed, but in lives changed.
          </p>
        </div>

        {/* Metrics */}
        <div className="mt-10 grid grid-cols-2 md:grid-cols-5">
          {metrics.map((metric, index) => (
            <div
              key={metric.label}
              className={`
                flex flex-col items-center justify-center px-4 text-center
                md:min-h-[96px]
                ${
                  index !== 0
                    ? "border-l border-[#52627a]"
                    : ""
                }
                ${
                  index === 2
                    ? "max-md:border-l"
                    : ""
                }
              `}
            >
              {/* Number */}
              <h3 className="text-[48px] font-extrabold leading-none tracking-[-1px] text-[#d6e3ff] sm:text-[56px]">
                {metric.value}
              </h3>

              {/* Label */}
              <p className="mt-2 text-[13px] font-medium tracking-[0.04em] text-[#c3cee3]">
                {metric.label}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default ImpactMetrics;