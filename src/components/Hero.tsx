import { Navigation } from "./Navigation";
// import { MetroMap } from "./MetroMap";
// import { Map } from "./Map";
import MatrixCard from "./smoothui/matrix-card";
import heroVideo from "../assets/hero9.mp4";

export const Hero = () => {
  return (
    <section
      id="home"
      className="relative min-h-[100vh] flex items-center justify-center overflow-hidden to-muted bg-[#cfebfb] border-b-4 border-black"
    >
      <Navigation />

      {/* Matrix Card Overlay
      <div className="absolute inset-0 pointer-events-none bg-white">
        <MatrixCard
          className="!h-full !max-w-none !w-full !rounded-none !border-0 !bg-transparent"
          fontSize={24}
          chars="01{}<>[]();,.DEVS"
        />
      </div> */}

      {/* Video background */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover pointer-events-none"
      >
        <source src={heroVideo} type="video/mp4" />
      </video>

      {/* Metro Map background - commented out */}
      {/* <div className="absolute inset-0 flex items-start justify-center pointer-events-none overflow-hidden opacity-80">
        <div className="w-full h-full flex items-center opacity-70">
          <MetroMap />
        </div>
        x
      </div> */}

      {/* Metro Station Signs */}
      {/* <div className="w-full max-w-full mx-auto space-y-8">
        <div className="metro-line-red w-full py-8 md:py-6 flex flex-col justify-center border-y-8 border-black relative shadow-2xl">
          <h1 className="font-display text-4xl md:text-6xl lg:text-8xl text-white uppercase leading-none relative z-10 px-4 text-center">
            INFORMATICI DI QUARTIERE
          </h1>
          <h2 className="font-display text-2xl md:text-4xl text-white uppercase leading-none relative z-10 px-4 text-center">
            DIVULGAZIONE TECH SUL TERRITORIO
          </h2>
        </div>
 */}

      {/* badges */}
      <div className="">
        <h1 className="font-pixel text-balance text-2xl md:text-3xl lg:text-4xl text-black leading-none relative z-10 px-4 text-center tracking-tight">
          {" "}
          INFORMATICI DI QUARTIERE
        </h1>
        <p className="mt-2 text-balance md:mt-4 text-lg md:text-3xl  text-black  leading-none relative z-10 px-4 text-center pb-8 uppercase">
          Divulgazione tech sul territorio
        </p>
        <div className="hidden w-full py-2 md:py-4x flex justify-center items-center gap-4 md:gap-16  relative">
          <h2 className="font-display text-lg md:text-4xl  text-black uppercase leading-none relative z-10 px-2 md:px-6 text-center metro-line-red py-2 rounded-full border-4 border-white ">
            WORKSHOP
          </h2>

          <h2 className="font-display text-lg md:text-4xl  text-black uppercase leading-none relative z-10 px-2 md:px-6 text-center metro-line-yellow py-2 rounded-full border-4 border-white ">
            CODING & AI
          </h2>

          <h2 className="font-display text-lg md:text-4xl  text-black uppercase leading-none relative z-10 px-2 md:px-6 text-center metro-line-green py-2 rounded-full border-4 border-white ">
            NO PROFIT
          </h2>
        </div>

        {/* Animated Pixel Arrow */}
        <a
          href="#chi-siamo"
          className="flex justify-center mt-8 md:mt-8 animate-bounce "
        >
          <div className="relative w-16 h-16 md:w-24 md:h-24 p-8">
            {/* Pixel Arrow Down */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="flex flex-col items-center gap-0">
                {/* Arrow shaft */}
                <div className="w-2 h-4 md:w-3  bg-white"></div>
                {/* Arrow head - pixel style */}
                <div className="flex flex-col items-center">
                  <div className="w-6 h-2 md:w-7 md:h-2 bg-white"></div>
                  <div className="w-4 h-2 md:w-5 md:h-2 bg-white"></div>
                  <div className="w-2 h-2 md:w-3 md:h-2 bg-white"></div>
                </div>
              </div>
            </div>
          </div>
        </a>
      </div>
    </section>
  );
};
