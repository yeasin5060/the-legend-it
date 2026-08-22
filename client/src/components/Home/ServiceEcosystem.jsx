import React from "react";
import {
  MonitorSmartphone,
  Blocks,
  Bot,
  ArrowDownUp,
  ArrowRight,
} from "lucide-react";

const ServiceEcosystem = () => {
  const services = [
    {
      icon: MonitorSmartphone,
      title: "Build Better Digital Experiences",
      description:
        "Web and Mobile Development tailored for user engagement and performance.",
    },
    {
      icon: Blocks,
      title: "Scale with SaaS",
      description:
        "Robust, scalable Software-as-a-Service platforms designed for growth.",
    },
    {
      icon: Bot,
      title: "Innovate with AI",
      description:
        "Integrating Artificial Intelligence to automate processes and unlock insights.",
    },
    {
      icon: ArrowDownUp,
      title: "Digital Transformation",
      description:
        "End-to-end UI/UX and strategic consulting to modernize your business.",
    },
  ];

  return (
    <section
      id="services"
      className="bg-[#f5f3f5] px-5 py-10 lg:px-8 lg:py-[70px]"
    >
      <div className="mx-auto max-w-[1280px]">

        {/* ================= HEADER ================= */}
        <div className="mx-auto max-w-[850px] text-center">

          {/* Badge */}
          <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 shadow-sm">
            <MonitorSmartphone
              size={14}
              strokeWidth={2}
              className="text-[#2559bd]"
            />

            <span className="text-[12px] font-semibold tracking-[0.08em] text-[#2559bd]">
              SERVICE ECOSYSTEM
            </span>
          </div>

          {/* Heading */}
          <h2 className="text-[38px] font-bold leading-[1.15] tracking-[-1.5px] text-[#0d1c32] sm:text-[46px]">
            Empowerment Through Service
          </h2>

          {/* Description */}
          <p className="mx-auto mt-4 max-w-[700px] text-[17px] leading-6 text-[#555861] sm:text-[18px]">
            We don't just teach technology; we build it. Our service division
            delivers high-impact digital solutions that drive business outcomes.
          </p>
        </div>

        {/* ================= SERVICE CARDS ================= */}
        <div className="mt-11 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">

          {services.map((service) => {
            const Icon = service.icon;

            return (
              <div
                key={service.title}
                className="group flex min-h-[276px] flex-col rounded-2xl bg-white px-6 py-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_15px_35px_rgba(13,28,50,0.08)]"
              >

                {/* Icon */}
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-lg bg-[#e5edff] text-[#2559bd] transition-all duration-300 group-hover:bg-[#2559bd] group-hover:text-white">
                  <Icon
                    size={23}
                    strokeWidth={2}
                  />
                </div>

                {/* Title */}
                <h3 className="max-w-[220px] text-[19px] font-semibold leading-7 tracking-[-0.3px] text-[#0d1c32]">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="mt-2 text-[15px] leading-[1.45] text-[#555861]">
                  {service.description}
                </p>

                {/* Learn More */}
                <a
                  href="#contact"
                  className="group/link mt-auto inline-flex w-fit items-center gap-1.5 pt-6 text-[14px] font-medium text-[#2559bd]"
                >
                  Learn more

                  <ArrowRight
                    size={16}
                    className="transition-transform duration-300 group-hover/link:translate-x-1"
                  />
                </a>

              </div>
            );
          })}

        </div>
      </div>
    </section>
  );
};

export default ServiceEcosystem;