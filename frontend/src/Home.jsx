export default function Home() {
  return (
    <>
      <section className="font-barlow bg-[#0D0D0D] min-h-screen bg-[url('bg.png')] bg-bottom bg-no-repeat flex flex-col border-b-[2px] border-[#999]">
        {/* Text Section */}
        <div className="flex flex-1 flex-col items-center justify-center py-24 sm:py-40 px-6">
          <h1 className="text-[36px] sm:text-[60px] text-white font-semibold font-barlow text-center">
            A Digital Product Studio
            <br />
            <span className="block text-center">that will Work</span>
          </h1>

          {/* Desktop Content Box */}
          <div className="hidden sm:flex mt-[36px] w-full max-w-2xl mx-auto px-4 sm:px-8 py-3 bg-[#242424] rounded-sm flex-wrap items-center gap-3">
            <p className="text-[#999] font-barlow text-[18px] shrink-0">For</p>

            <div className="flex flex-wrap items-center gap-3">
              <div className="bg-[#1a1a1a] py-[10px] px-[12px] rounded-lg text-white shrink-0">
                StartUp
              </div>

              <div className="bg-[#1a1a1a] py-[10px] px-[12px] rounded-lg text-white shrink-0">
                Enterprise leader
              </div>

              <div className="bg-[#1a1a1a] py-[10px] px-[12px] rounded-lg text-white shrink-0">
                Media and publisher
              </div>

              <p className="text-[#999] text-[18px]">and</p>

              <div className="bg-[#1a1a1a] py-[10px] px-[12px] rounded-lg text-white shrink-0">
                Social good
              </div>
            </div>
          </div>

          {/* Mobile Content Box */}
          <div className="sm:hidden mt-[36px] w-full max-w-md px-6 py-6 bg-[#262626] rounded-sm">
            <p className="text-[#999] text-[16px] leading-7 text-center">
              For startups, enterprise leaders, media & publishers, and social
              good.
            </p>
          </div>

          {/* Buttons */}
          <div className="mt-[55px] flex flex-col sm:flex-row gap-3 items-center w-full sm:w-auto">
            <button className="w-full sm:w-auto py-[16px] px-[28px] bg-[#333] text-white rounded-lg">
              Our Works
            </button>

            <button className="w-full sm:w-auto py-[16px] px-[28px] bg-[#9EFF00] text-black rounded-lg">
              <div className="flex items-center justify-center">
                <p>Contact</p>
                <p className="ml-0.5">us</p>
              </div>
            </button>
          </div>
        </div>

        {/* Trusted Box */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-[50%] bg-[#1A1A1A] px-12 py-2 w-full max-w-[400px] text-center rounded-full border border-[1px] border-[#999]">
          <p className="text-white">Trusted by 250+ companies</p>
        </div>
      </section>
    </>
  );
}
