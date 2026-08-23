const pillars = [
  {
    number: "01",
    title: "LEARN",
    quote: `"Knowledge creates possibility."`,
    description:
      "Help people access practical knowledge and relevant skills.",
    numberStyle: "bg-[#dce7ff] text-[#71809a]",
  },
  {
    number: "02",
    title: "BUILD",
    quote: `"Skills create confidence."`,
    description:
      "Turn learning into real-world projects and experience.",
    numberStyle: "bg-[#dce7ff] text-[#102d63]",
  },
  {
    number: "03",
    title: "SERVE",
    quote: `"Expertise creates value."`,
    description:
      "Use skills and technology to solve meaningful problems.",
    numberStyle: "bg-[#dce7ff] text-[#102d63]",
  },
  {
    number: "04",
    title: "GROW",
    quote: `"Opportunity creates impact."`,
    description:
      "Help people and businesses achieve sustainable growth.",
    numberStyle: "bg-[#c8d4ed] text-[#465571]",
  },
];

const FourPillars = () => {
  return (
    <section className="w-full bg-white">
      <div className="mx-auto w-full max-w-[1240px] px-5 py-[108px]">

        <div className="grid grid-cols-1 gap-[22px] sm:grid-cols-2 lg:grid-cols-4">

          {pillars.map((pillar) => (
            <article
              key={pillar.number}
              className="
                relative
                h-[312px]
                w-full
                overflow-hidden
                rounded-[11px]
                border
                border-[#c9c9d0]
                bg-[#faf9fb]
                px-[32px]
                pt-[32px]
                shadow-[0_0_20px_rgba(255,255,255,0.04)]
              "
            >

              {/* Number */}
              <div
                className={`
                  flex
                  h-[48px]
                  w-[48px]
                  items-center
                  justify-center
                  rounded-full
                  text-[24px]
                  font-normal
                  leading-none
                  ${pillar.numberStyle}
                `}
              >
                {pillar.number}
              </div>

              {/* Title */}
              <h3
                className="
                  mt-[29px]
                  text-[25px]
                  font-medium
                  uppercase
                  leading-none
                  tracking-[-0.7px]
                  text-[#050505]
                "
              >
                {pillar.title}
              </h3>

              {/* Quote */}
              <p
                className="
                  mt-[18px]
                  max-w-[220px]
                  text-[15.5px]
                  font-medium
                  italic
                  leading-[1.35]
                  tracking-[-0.1px]
                  text-[#1e5bc6]
                "
              >
                {pillar.quote}
              </p>

              {/* Description */}
              <p
                className="
                  mt-[18px]
                  max-w-[225px]
                  text-[16px]
                  font-normal
                  leading-[1.45]
                  tracking-[-0.15px]
                  text-[#555861]
                "
              >
                {pillar.description}
              </p>

            </article>
          ))}

        </div>
      </div>
    </section>
  );
}

export default FourPillars