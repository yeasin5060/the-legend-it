const FinalCTA = () => {
  return (
    <section className="w-full px-0">
      <div className="relative min-h-[502px] overflow-hidden rounded-[28px] bg-[#0c1d35]">

        {/* Subtle Glow */}
        <div className="pointer-events-none absolute -right-[80px] bottom-[-180px] h-[430px] w-[430px] rounded-full bg-[#263c5b] opacity-70 blur-[100px]" />

        {/* Content */}
        <div className="relative z-10 flex min-h-[502px] flex-col items-center justify-center px-6 text-center">

          {/* Heading */}
          <h2 className="text-[40px] font-semibold leading-[1.15] tracking-[-1.5px] text-white md:text-[48px]">
            Ready to{" "}
            <span className="bg-gradient-to-r from-[#dce5ff] to-[#bfcfff] bg-clip-text text-transparent">
              Join the Mission?
            </span>
          </h2>

          {/* Description */}
          <p className="mt-8 max-w-[650px] text-[18px] font-normal leading-[1.5] tracking-[-0.2px] text-[#d2d6df] md:text-[19px]">
            Whether you are looking to learn, build, or partner with us to
            create impact,
            <br className="hidden md:block" />
            there is a place for you in our ecosystem.
          </p>

          {/* Buttons */}
          <div className="mt-[50px] flex flex-col items-center gap-4 sm:flex-row">

            {/* Primary */}
            <a
              href="#community"
              className="flex h-[53px] min-w-[207px] items-center justify-center rounded-full bg-[#2860c9] px-8 text-[15px] font-semibold text-white transition-all duration-300 hover:bg-[#3470df] hover:shadow-[0_8px_30px_rgba(40,96,201,0.3)]"
            >
              Join Our Community
            </a>

            {/* Secondary */}
            <a
              href="#partner"
              className="flex h-[53px] min-w-[175px] items-center justify-center rounded-full border border-[#b9c0cb] bg-transparent px-8 text-[15px] font-semibold text-white transition-all duration-300 hover:bg-white hover:text-[#0c1d35]"
            >
              Partner With Us
            </a>

          </div>
        </div>
      </div>
    </section>
  );
}

export default FinalCTA;