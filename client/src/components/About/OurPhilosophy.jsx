const philosophyData = [
  {
    phase: "Phase 01",
    title: "Learn",
    highlight: "Knowledge creates possibility.",
    description:
      "We break down complex concepts into accessible wisdom, ensuring everyone has the foundation to start.",
    offset: "md:translate-y-0",
    badge: "bg-[#dbe5ff] text-[#17376f]",
  },
  {
    phase: "Phase 02",
    title: "Build",
    highlight: "Skills create confidence.",
    description:
      "Theory meets practice. We provide the environments and mentorship needed to turn ideas into reality.",
    offset: "md:translate-y-8",
    badge: "bg-[#dbe5ff] text-[#17376f]",
  },
  {
    phase: "Phase 03",
    title: "Serve",
    highlight: "Expertise creates value.",
    description:
      "Applying skills to solve real problems. True mastery is achieved when we use our abilities to help others.",
    offset: "md:translate-y-16",
    badge: "bg-[#dbe5ff] text-[#17376f]",
  },
  {
    phase: "Phase 04",
    title: "Grow",
    highlight: "Opportunity creates impact.",
    description:
      "The cycle expands. Empowered individuals become mentors and leaders, elevating the entire ecosystem.",
    offset: "md:translate-y-24",
    badge: "bg-[#ffd9d6] text-[#a51414]",
  },
];

const OurPhilosophy = () => {
  return (
    <section className="min-h-screen w-full bg-[#f8f7f8] px-6 pt-10 pb-40 md:px-10 lg:px-12">
      <div className="mx-auto max-w-[1280px]">

        {/* Subtitle */}
        <div className="mb-[66px] text-center">
            <h1 className="text-5xl text-black font-bold capitalize mb-2">Our Philosophy</h1>
            <p className="text-[18px] font-normal tracking-[-0.2px] text-[#656873]">
                The four pillars of the empowerment lifecycle.
            </p>
        </div>

        {/* Philosophy Cards */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-4 md:items-start md:gap-6">
          {philosophyData.map((item) => (
            <div
              key={item.phase}
              className={`min-h-[443px] rounded-[11px] border border-[#c9c9d0] bg-[#faf9fb] p-8 ${item.offset}`}
            >
              {/* Phase Badge */}
              <div
                className={`inline-flex items-center rounded-full px-3 py-[5px] text-[12px] font-medium leading-none ${item.badge}`}
              >
                {item.phase}
              </div>

              {/* Title */}
              <h3 className="mt-[30px] text-[30px] font-medium leading-[1.15] tracking-[-0.9px] text-black">
                {item.title}
              </h3>

              {/* Highlight */}
              <p className="mt-5 text-[17px] font-normal leading-[1.4] text-[#245ac7]">
                {item.highlight}
              </p>

              {/* Description */}
              <p className="mt-2 text-[17px] font-normal leading-[1.42] tracking-[-0.1px] text-[#707078]">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default OurPhilosophy