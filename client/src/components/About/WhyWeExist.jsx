import {
  BrainCircuit,
  Users,
  Accessibility,
  Globe2,
} from "lucide-react";

const WhyWeExist =() => {
  return (
    <section className="w-full bg-[#f8f7f8] px-6 py-20 md:px-10 lg:px-12">
      <div className="mx-auto max-w-[1280px]">

        {/* Heading */}
        <div className="mb-[66px] text-center">
          <h2 className="text-[36px] font-semibold leading-[1.15] tracking-[-1.2px] text-black md:text-[38px]">
            Why We Exist
          </h2>

          <p className="mx-auto mt-4 max-w-[720px] text-[18px] font-normal leading-[1.5] tracking-[-0.2px] text-[#4d4d55]">
            An ecosystem that empowers people and businesses to learn, build,
            serve, grow, and create impact.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-12">

          {/* The Potential Catalyst */}
          <div className="relative min-h-[264px] overflow-hidden rounded-[12px] border border-[#c9c9d0] bg-[#fbfafb] p-8 md:col-span-8">
            
            {/* Icon */}
            <div className="mb-7 flex h-12 w-12 items-center justify-center rounded-full bg-[#6794ff]">
              <BrainCircuit
                size={23}
                strokeWidth={2}
                className="text-[#06398f]"
              />
            </div>

            <h3 className="text-[30px] font-semibold leading-[1.15] tracking-[-0.8px] text-black">
              The Potential Catalyst
            </h3>

            <p className="mt-5 max-w-[650px] text-[17px] leading-[1.45] text-[#55555e]">
              We see capability where others see barriers. Our ecosystem is
              designed to be the catalyst that accelerates learning and
              nurtures raw talent into seasoned expertise.
            </p>

            {/* Decorative Triangle */}
            <div className="absolute -bottom-5 right-8 h-10 w-10 rotate-45 bg-[#e9eef8]" />
          </div>

          {/* Community Driven */}
          <div className="min-h-[264px] rounded-[12px] border border-[#c9c9d0] bg-[#fbfafb] p-8 md:col-span-4">
            
            <div className="mb-7 flex h-12 w-12 items-center justify-center rounded-full bg-[#dbe5ff]">
              <Users
                size={23}
                strokeWidth={2}
                className="text-[#052e73]"
              />
            </div>

            <h3 className="text-[28px] font-semibold leading-[1.15] tracking-[-0.8px] text-black">
              Community Driven
            </h3>

            <p className="mt-5 text-[17px] leading-[1.45] text-[#55555e]">
              Growth happens in community, not isolation. We build networks of
              support centered around human connection.
            </p>
          </div>

          {/* Accessible Tools */}
          <div className="min-h-[250px] rounded-[12px] border border-[#c9c9d0] bg-[#fbfafb] p-8 md:col-span-4">
            
            <div className="mb-7 flex h-12 w-12 items-center justify-center rounded-full bg-[#dbe5ff]">
              <Accessibility
                size={23}
                strokeWidth={2}
                className="text-[#052e73]"
              />
            </div>

            <h3 className="text-[28px] font-semibold leading-[1.15] tracking-[-0.8px] text-black">
              Accessible Tools
            </h3>

            <p className="mt-5 text-[17px] leading-[1.45] text-[#55555e]">
              Providing the right tools at the right time to remove friction
              from the journey, making technology serve the people.
            </p>
          </div>

          {/* Moving Towards Impact */}
          <div className="relative min-h-[250px] overflow-hidden rounded-[12px] bg-gradient-to-r from-[#2d61c5] to-[#18356d] p-8 md:col-span-8">
            
            <div className="flex h-full items-center justify-between">
              <div className="max-w-[650px]">
                <h3 className="text-[30px] font-medium leading-[1.15] tracking-[-0.8px] text-white">
                  Moving Towards Impact
                </h3>

                <p className="mt-4 text-[17px] leading-[1.45] text-[#e2eaff]">
                  Every skill learned and project built is a step towards
                  creating tangible, positive change in the world.
                </p>
              </div>

              {/* Globe Icon */}
              <div className="ml-6 hidden shrink-0 md:block">
                <Globe2
                  size={55}
                  strokeWidth={2.5}
                  className="text-[#9aa9c7]"
                />
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default WhyWeExist;