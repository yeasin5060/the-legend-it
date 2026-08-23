import { assets } from "../../assets/assets";

const PurposeSection =() => {
  return (
    <section className="w-full bg-white px-5 py-16 md:px-8 lg:px-5">
      <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-12">

        {/* ================= LEFT CONTENT ================= */}
        <div className="flex min-h-[500px] flex-col">

          {/* Label */}
          <p className="text-[15px] font-semibold uppercase tracking-[0.8px] text-[#2559BD]">
            Our Purpose
          </p>

          {/* Spacer */}
            <h1 className=" w-[568px] my-3 text-5xl text-black font-extrabold ">
                Empowerment Is at
                the Heart of
                Everything We Do.
            </h1>
            {/* Description */}
            <p className="max-w-[570px] text-[18px] font-normal leading-[1.45] tracking-[-0.2px] text-[#62656d] md:text-[19px]">
                We believe people grow when they have access to knowledge,
                skills, technology, guidance, and meaningful opportunities.
            </p>

            {/* Statement Card */}
            <div className="mt-5 rounded-[12px] border border-[#c9c9d0] bg-[#F5F3F5] px-6 py-11 shadow-[0_0_25px_rgba(255,255,255,0.04)] md:px-7 md:py-12">
                <h2 className="text-[30px] font-medium leading-[1.25] tracking-[-0.9px] text-[#6694ff] md:text-[31px]">
                Unlock Potential.
                <br />
                Create Opportunity.
                <br />
                Build Impact.
                </h2>
            </div>
            </div>

        {/* ================= RIGHT IMAGE ================= */}
        <div className="relative min-h-[500px] overflow-hidden rounded-[12px]">
          <img
            src={assets.em_hero_img}
            alt="People collaborating and learning together"
            className="h-full min-h-[500px] w-full object-cover"
          />
        </div>

      </div>
    </section>
  );
}

export default PurposeSection;