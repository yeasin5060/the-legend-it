import React from "react";
import {
  Users,
  MessageSquare,
  Handshake,
} from "lucide-react";
import { assets } from "../../assets/assets";

const CommunitySection = () => {
  const features = [
    {
      icon: Users,
      title: "Vibrant Student Network",
    },
    {
      icon: MessageSquare,
      title: "Professional Forums",
    },
    {
      icon: Handshake,
      title: "Mentorship Programs",
    },
  ];

  return (
    <section className="bg-[#fcfafc] px-6 py-16 sm:px-8 lg:px-12 xl:px-[48px]">
      <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-12 lg:gap-16">
        {/* ================= LEFT CONTENT ================= */}
        <div className="w-full lg:w-[48%]">
          {/* Heading */}
          <h2 className="text-[42px] font-bold leading-[1.1] tracking-[-1.8px] text-[#10213b] sm:text-[48px] lg:text-[50px]">
            Grow Together
          </h2>

          {/* Description */}
          <p className="mt-6 max-w-[560px] text-[17px] leading-[1.65] text-[#4b4d56] sm:text-[18px]">
            Join a thriving community of students, professionals, and mentors.
            We believe that learning and building are better when done
            collaboratively. Connect, share knowledge, and support each
            other's journeys.
          </p>

          {/* Features */}
          <div className="mt-6 space-y-4">
            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <div
                  key={feature.title}
                  className="flex items-center gap-4"
                >
                  {/* Icon Circle */}
                  <div className="flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-full bg-[#f0f0f2]">
                    <Icon
                      size={21}
                      strokeWidth={2}
                      className="text-[#1559d6]"
                    />
                  </div>

                  {/* Text */}
                  <span className="text-[16px] font-semibold text-[#22242a] sm:text-[17px]">
                    {feature.title}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Button */}
          <button
            type="button"
            className="mt-10 rounded-full border-2 border-[#2563d8] px-6 py-3.5 text-[16px] font-medium text-[#2563d8] transition-all duration-200 hover:bg-[#2563d8] hover:text-white"
          >
            Join the Community
          </button>
        </div>

        {/* ================= RIGHT IMAGE ================= */}
        <div className="relative hidden w-full lg:block lg:w-[52%]">
          {/* Top decorative circle */}
          <div className="absolute -right-6 -top-6 h-[128px] w-[128px] rounded-full bg-[#e9edff]" />

          {/* Bottom decorative circle */}
          <div className="absolute -bottom-6 -left-6 h-[92px] w-[92px] rounded-full bg-[#e9edff]" />

          {/* Image */}
          <div className="relative z-10 ml-auto w-full max-w-[560px] overflow-hidden rounded-[17px]">
            <img
              src={assets.home_grow_img}
              alt="Community collaboration"
              className="h-[305px] w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default CommunitySection;