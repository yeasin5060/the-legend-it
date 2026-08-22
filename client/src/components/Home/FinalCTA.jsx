import React from "react";

const FinalCTA = () => {
  return (
    <section className="bg-[#2d2d2f] px-5 py-[70px] sm:px-8 sm:py-[76px] lg:py-[74px]">
      <div className="mx-auto max-w-[1000px] text-center">
        {/* Heading */}
        <h2 className="mx-auto max-w-[800px] text-[42px] font-bold leading-[1.12] tracking-[-1.8px] text-[#f7f5f7] sm:text-[52px] lg:text-[62px]">
          Your Potential Deserves an
          <br className="hidden sm:block" />
          Opportunity
        </h2>

        {/* Description */}
        <p className="mx-auto mt-7 max-w-[680px] text-[16px] leading-[1.7] text-[#c7c5cb] sm:text-[18px]">
          Whether you are looking to learn new skills, build your career, or
          transform your business, THE LEGEND IT is here to empower you.
        </p>

        {/* Buttons */}
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          {/* Primary Button */}
          <button
            type="button"
            className="h-[54px] min-w-[208px] rounded-full bg-[#2d63c9] px-8 text-[15px] font-semibold text-white shadow-[0_8px_20px_rgba(0,0,0,0.18)] transition-all duration-200 hover:bg-[#3870db]"
          >
            Get Started Today
          </button>

          {/* Secondary Button */}
          <button
            type="button"
            className="h-[54px] min-w-[209px] rounded-full border border-[#c4c4c8] bg-transparent px-8 text-[15px] font-semibold text-[#f4f3f5] transition-all duration-200 hover:bg-white hover:text-[#2d2d2f]"
          >
            Contact Our Team
          </button>
        </div>
      </div>
    </section>
  );
};

export default FinalCTA;