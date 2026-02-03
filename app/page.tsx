"use client";

import { useState, useEffect } from "react";

export default function Home() {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });
  const [isLaunched, setIsLaunched] = useState(false);

  useEffect(() => {
    const launchDate = new Date("February 9, 2026 00:00:00").getTime();

    const updateCountdown = () => {
      const now = new Date().getTime();
      const distance = launchDate - now;

      if (distance < 0) {
        setIsLaunched(true);
        return;
      }

      setTimeLeft({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((distance % (1000 * 60)) / 1000),
      });
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);

    return () => clearInterval(interval);
  }, []);

  if (isLaunched) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center relative overflow-hidden px-4">
        <div className="absolute inset-0 bg-gradient-to-b from-[#dcdcf7]/30 to-white"></div>
        <div className="text-center z-10 space-y-4 sm:space-y-6 animate-scale-in max-w-2xl mx-auto">
          <h2 className="font-bebas text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-[#151da6] tracking-wider">
            WE&apos;RE BACK
          </h2>
          <div className="w-12 sm:w-16 h-1 bg-[#3838d1] mx-auto"></div>
          <p className="text-gray-600 text-base sm:text-lg md:text-xl px-4">Big Daddy Nutrition is back online</p>
          <a
            href="#"
            className="inline-block font-bebas text-base sm:text-lg px-6 sm:px-8 py-2.5 sm:py-3 bg-[#3838d1] text-white rounded-md hover:bg-[#151da6] transition-colors mt-4 sm:mt-6"
          >
            VISIT WEBSITE
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white text-gray-900 relative overflow-hidden">
      {/* Subtle Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#dcdcf7]/30 via-white to-white"></div>

      <div className="relative z-10 flex flex-col min-h-screen">
        {/* Header */}
        <header className="text-center pt-8 md:pt-12 pb-6 md:pb-8 px-4 animate-fade-in-down">
          <div className="font-bebas text-4xl sm:text-5xl md:text-6xl lg:text-7xl tracking-[0.3em] text-gray-900">
            BIG DADDY
          </div>
          <div className="font-bebas text-xl sm:text-2xl md:text-3xl tracking-[0.5em] text-[#3838d1] mt-1">
            NUTRITION
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 flex items-center justify-center px-4 sm:px-6 lg:px-8 py-8 md:py-12">
          <div className="max-w-7xl mx-auto w-full">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-10 lg:gap-16 items-center">
              
              {/* Left Half - Content */}
              <div className="space-y-6 sm:space-y-8 md:space-y-10 animate-fade-in order-2 lg:order-1 max-w-2xl mx-auto lg:mx-0 text-center lg:text-left">
                
                {/* Title & Message */}
                <div className="space-y-4">
                  <h1 className="font-bebas text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl tracking-wider text-[#151da6] leading-tight">
                    UNDER<br />MAINTENANCE
                  </h1>
                  <p className="text-gray-600 text-sm sm:text-base md:text-lg leading-relaxed">
                    Sorry for the inconvenience.<br />
                    We&apos;ll be back online from Monday.
                  </p>
                </div>

                {/* Countdown Timer */}
                <div className="space-y-4 md:space-y-6">
                  <div className="grid grid-cols-4 gap-2 sm:gap-3 md:gap-4 max-w-lg mx-auto lg:mx-0">
                    <div className="bg-[#dcdcf7]/30 backdrop-blur-sm rounded-lg md:rounded-xl p-3 sm:p-4 md:p-5 lg:p-6 border border-[#3838d1]/20 hover:border-[#3838d1] transition-colors shadow-sm">
                      <div className="font-bebas text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-[#151da6] tabular-nums leading-none">
                        {String(timeLeft.days).padStart(2, "0")}
                      </div>
                      <div className="text-[9px] sm:text-[10px] md:text-xs text-gray-600 font-medium tracking-widest mt-1 md:mt-2">DAYS</div>
                    </div>
                    
                    <div className="bg-[#dcdcf7]/30 backdrop-blur-sm rounded-lg md:rounded-xl p-3 sm:p-4 md:p-5 lg:p-6 border border-[#3838d1]/20 hover:border-[#3838d1] transition-colors shadow-sm">
                      <div className="font-bebas text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-[#151da6] tabular-nums leading-none">
                        {String(timeLeft.hours).padStart(2, "0")}
                      </div>
                      <div className="text-[9px] sm:text-[10px] md:text-xs text-gray-600 font-medium tracking-widest mt-1 md:mt-2">HRS</div>
                    </div>
                    
                    <div className="bg-[#dcdcf7]/30 backdrop-blur-sm rounded-lg md:rounded-xl p-3 sm:p-4 md:p-5 lg:p-6 border border-[#3838d1]/20 hover:border-[#3838d1] transition-colors shadow-sm">
                      <div className="font-bebas text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-[#151da6] tabular-nums leading-none">
                        {String(timeLeft.minutes).padStart(2, "0")}
                      </div>
                      <div className="text-[9px] sm:text-[10px] md:text-xs text-gray-600 font-medium tracking-widest mt-1 md:mt-2">MINS</div>
                    </div>
                    
                    <div className="bg-[#dcdcf7]/30 backdrop-blur-sm rounded-lg md:rounded-xl p-3 sm:p-4 md:p-5 lg:p-6 border border-[#3838d1]/20 hover:border-[#3838d1] transition-colors shadow-sm">
                      <div className="font-bebas text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-[#151da6] tabular-nums leading-none">
                        {String(timeLeft.seconds).padStart(2, "0")}
                      </div>
                      <div className="text-[9px] sm:text-[10px] md:text-xs text-gray-600 font-medium tracking-widest mt-1 md:mt-2">SECS</div>
                    </div>
                  </div>

                  <div className="inline-flex items-center gap-2 text-xs sm:text-sm text-gray-600 border-b border-[#3838d1]/30 pb-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#3838d1]"></span>
                    <span className="whitespace-nowrap">Returning Monday, February 9, 2026</span>
                  </div>
                </div>

              </div>

              {/* Right Half - Lottie Animation */}
              <div className="flex justify-center items-center order-1 lg:order-2">
                <div className="w-full max-w-sm sm:max-w-md md:max-w-lg lg:max-w-xl aspect-square">
                  <iframe
                    src="https://lottie.host/embed/0f10203e-3a8e-4c08-bbc6-2d9cdad4b563/NxUTGoxpPT.lottie"
                    style={{ width: "100%", height: "100%", border: "none" }}
                    title="Maintenance Animation"
                  />
                </div>
              </div>

            </div>
          </div>
        </main>

        {/* Footer */}
        <footer className="text-center py-6 md:py-8 border-t border-[#3838d1]/10 px-4">
          <p className="text-[10px] sm:text-xs text-gray-500">© 2026 Big Daddy Nutrition. All rights reserved.</p>
        </footer>
      </div>
    </div>
  );
}
