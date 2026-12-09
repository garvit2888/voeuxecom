import React from 'react';

export const PcbQualitySection = ({ onImageClick }) => {
  return (
    <section className="w-full bg-black text-white py-16 sm:py-24 px-4 sm:px-8 border-y border-white/10">
      <div className="max-w-6xl mx-auto">
        {/* Editorial Header */}
        <div className="max-w-3xl mx-auto text-center mb-10 sm:mb-14">
          <div className="inline-flex items-center gap-3 text-[10px] sm:text-[11px] uppercase tracking-[0.3em] text-[#7c85ff] mb-4">
            <span className="w-6 h-[1px] bg-[#3B429F]" />
            <span>WHAT&apos;S INSIDE MATTERS TO VOEUX®</span>
            <span className="w-6 h-[1px] bg-[#3B429F]" />
          </div>

          <h2 className="text-2xl sm:text-4xl md:text-5xl font-light uppercase tracking-[0.12em] text-white leading-tight">
            ENGINEERED FROM THE CIRCUIT UP
          </h2>

          <p className="mt-4 text-xs sm:text-base font-clean text-white/65 leading-relaxed">
            Two car Android players can look identical from the outside — the real difference lives inside the chassis. At VOEUX®, we carefully analyze internal circuit boards, test thermal stability, and conduct thorough R&amp;D before choosing any product for our customers.
          </p>
        </div>

        {/* Large Full-Width PCB Quality Comparison Visual */}
        <div
          onClick={() => onImageClick && onImageClick('/images/voeux_pcb_quality_comparison.jpg')}
          className={`w-full overflow-hidden border border-white/15 bg-black ${
            onImageClick ? 'cursor-zoom-in' : ''
          }`}
        >
          <img
            src="/images/voeux_pcb_quality_comparison.jpg"
            alt="VOEUX Premium Automotive-Grade PCB vs Cheap Generic PCB Quality Comparison"
            className="w-full h-auto block object-contain mx-auto"
            loading="lazy"
            decoding="async"
          />
        </div>

        {/* 3 Clean Editorial Pillars (Unboxed, Hairline Rules) */}
        <div className="mt-10 sm:mt-14 pt-8 border-t border-white/15 grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
          <div>
            <p className="text-[10px] uppercase tracking-[0.26em] text-[#7c85ff] font-semibold">
              01 / CAREFUL R&amp;D SELECTION
            </p>
            <h3 className="mt-2 text-base sm:text-lg font-medium text-white tracking-wide">
              Tested Before It Reaches Your Car
            </h3>
            <p className="mt-2 text-xs sm:text-sm font-clean text-white/60 leading-relaxed">
              Before any VOEUX® Android player enters our lineup, we inspect its motherboard architecture, solder quality, power regulation, and real-world cabin heat endurance.
            </p>
          </div>

          <div>
            <p className="text-[10px] uppercase tracking-[0.26em] text-[#7c85ff] font-semibold">
              02 / CLEAN POWER &amp; SHIELDING
            </p>
            <h3 className="mt-2 text-base sm:text-lg font-medium text-white tracking-wide">
              Built for Indian Cabin Heat &amp; Voltage
            </h3>
            <p className="mt-2 text-xs sm:text-sm font-clean text-white/60 leading-relaxed">
              High-density multi-layer PCB construction, solid-state components, and surge &amp; overheat protection prevent the lag, reboot loops, and premature failure common in cheap generic boards.
            </p>
          </div>

          <div>
            <p className="text-[10px] uppercase tracking-[0.26em] text-[#7c85ff] font-semibold">
              03 / TRUE AUDIO &amp; WIRELESS STABILITY
            </p>
            <h3 className="mt-2 text-base sm:text-lg font-medium text-white tracking-wide">
              Crisp Sound &amp; Reliable Connectivity
            </h3>
            <p className="mt-2 text-xs sm:text-sm font-clean text-white/60 leading-relaxed">
              Dedicated audio processing, shielded wireless modules, and reinforced multi-pin connectors keep Bluetooth, Wi-Fi, CarPlay, and Android Auto smooth mile after mile.
            </p>
          </div>
        </div>

        {/* Transparent Model Reference Disclaimer */}
        <p className="mt-8 pt-6 border-t border-white/10 text-center text-[11px] sm:text-xs font-clean text-white/50 max-w-3xl mx-auto leading-relaxed">
          <strong className="text-white/80 font-medium">Note:</strong> The board shown above is a 9-inch Android player PCB reference. Exact PCB layout and design may differ across models, but what&apos;s inside matters to VOEUX® — we carefully analyze and conduct thorough R&amp;D before choosing products for our customers.
        </p>
      </div>
    </section>
  );
};
