import React from 'react';
import { useShop } from '../context/ShopContext';
import { PRODUCTS } from '../data/products';
import { PcbQualitySection } from './PcbQualitySection';
import { ArrowRight, Sparkles, ShieldCheck } from 'lucide-react';

const PCB_COMPONENTS = [
  {
    num: '01',
    title: 'Automotive Quad-Core SoC',
    desc: 'High-performance 4-core processing architecture tuned for fast boot times and smooth multitasking across navigation, calls, and media.',
  },
  {
    num: '02',
    title: 'High-Speed LPDDR RAM & Storage',
    desc: 'Low-latency memory paired with high-reliability internal storage for quick app switching, responsive touch input, and ample space for maps and apps.',
  },
  {
    num: '03',
    title: 'Dedicated DSP Audio Chip',
    desc: 'Studio-grade Digital Signal Processor with multi-band equalizer tuning for richer bass, clearer vocals, and balanced in-cabin sound staging.',
  },
  {
    num: '04',
    title: 'Advanced Power Management IC (PMIC)',
    desc: 'Stable voltage regulation with built-in surge and overheat protection engineered to handle 12V automotive ignition spikes and hot Indian summers.',
  },
  {
    num: '05',
    title: 'Low-ESR Solid Capacitors & Inductors',
    desc: 'Automotive-grade power filtering components chosen for clean electrical stability and long service life under continuous cabin heat.',
  },
  {
    num: '06',
    title: 'AHD Video Decoder IC',
    desc: 'Dedicated real-time rear-view camera processing for sharp, zero-latency reverse parking visibility day and night.',
  },
  {
    num: '07',
    title: 'Dual-Band Wi-Fi & Bluetooth Module',
    desc: 'Shielded wireless connectivity hardware engineered for stable Wireless Apple CarPlay, Android Auto, and hands-free calling.',
  },
];

export const WhyChooseVoeuxPage = () => {
  const { setActivePage, setSelectedProductModal, openVirtualFit, productsList } = useShop();
  const catalog = productsList || PRODUCTS;
  const openProductById = (id) => {
    const found = catalog.find((p) => p.id === id);
    if (found) setSelectedProductModal(found);
    else setActivePage('car-speakers');
  };

  return (
    <div className="min-h-screen bg-black text-white">
      {/* ==================== HERO MASTHEAD ==================== */}
      <header className="max-w-6xl mx-auto px-5 sm:px-8 pt-14 sm:pt-20 pb-14 border-b border-white/10 text-center">
        <div className="inline-flex items-center gap-3 text-[10px] sm:text-[11px] uppercase tracking-[0.32em] text-[#7c85ff] mb-5">
          <span className="w-6 h-[1px] bg-[#3B429F]" />
          <span>VOEUX® ENGINEERING &amp; R&amp;D</span>
          <span className="w-6 h-[1px] bg-[#3B429F]" />
        </div>

        <h1 className="text-3xl sm:text-5xl md:text-6xl font-light uppercase tracking-[0.12em] text-white leading-tight">
          WHY CHOOSE VOEUX®
        </h1>

        <p className="mt-5 text-sm sm:text-base font-clean text-white/65 max-w-2xl mx-auto leading-relaxed">
          We believe real automotive quality is proven inside the hardware — not just on the box. Before choosing any product for our customers, our team carefully analyzes internal PCB architecture, component grade, thermal durability, and real-world performance.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => setActivePage('android-players')}
            className="px-8 py-3.5 border border-white bg-white text-black hover:bg-[#3B429F] hover:border-[#3B429F] hover:text-white text-[11px] uppercase tracking-[0.22em] font-medium transition-all cursor-pointer inline-flex items-center gap-2"
          >
            <span>Explore Android Players</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => openVirtualFit()}
            className="px-8 py-3.5 border border-white/35 hover:border-[#3B429F] text-white text-[11px] uppercase tracking-[0.22em] font-light transition-all cursor-pointer inline-flex items-center gap-2"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#7c85ff]" />
            <span>Try VOEUX® Virtual Fit</span>
          </button>
        </div>
      </header>

      {/* ==================== SECTION 1: PCB COMPARISON (VOEUX vs GENERIC) ==================== */}
      <PcbQualitySection />

      {/* ==================== SECTION 2: HIGH-SPEC PREMIUM PCB COMPONENTS DIAGRAM ==================== */}
      <section className="w-full bg-black text-white py-16 sm:py-24 px-4 sm:px-8 border-b border-white/10">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-3xl mx-auto text-center mb-10 sm:mb-14">
            <div className="inline-flex items-center gap-3 text-[10px] sm:text-[11px] uppercase tracking-[0.3em] text-[#7c85ff] mb-4">
              <span className="w-6 h-[1px] bg-[#3B429F]" />
              <span>INSIDE THE BOARD</span>
              <span className="w-6 h-[1px] bg-[#3B429F]" />
            </div>

            <h2 className="text-2xl sm:text-4xl md:text-5xl font-light uppercase tracking-[0.12em] text-white leading-tight">
              HIGH-SPEC PREMIUM PCB COMPONENTS
            </h2>

            <p className="mt-4 text-xs sm:text-base font-clean text-white/65 leading-relaxed">
              Every major subsystem on a VOEUX® motherboard — from the Quad-Core SoC and LPDDR memory to the dedicated DSP audio chip, AHD video decoder, and power management IC — is engineered to work together smoothly under demanding Indian driving conditions.
            </p>
          </div>

          {/* Full-Width High-Resolution PCB Component Breakdown Diagram */}
          <div className="w-full overflow-hidden border border-white/15 bg-black">
            <img
              src="/images/voeux_pcb_components_diagram.jpg"
              alt="VOEUX High-Spec Premium PCB Components Architecture Diagram"
              className="w-full h-auto block object-contain mx-auto"
              loading="lazy"
              decoding="async"
            />
          </div>

          {/* Unboxed Clean Editorial Component Breakdown */}
          <div className="mt-12 pt-8 border-t border-white/15 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-8 text-left">
            {PCB_COMPONENTS.map((comp) => (
              <div key={comp.num} className="space-y-2">
                <p className="text-[10px] font-mono uppercase tracking-[0.24em] text-[#7c85ff]">
                  {comp.num} / COMPONENT
                </p>
                <h3 className="text-base font-medium text-white tracking-wide">
                  {comp.title}
                </h3>
                <p className="text-xs sm:text-sm font-clean text-white/60 leading-relaxed">
                  {comp.desc}
                </p>
              </div>
            ))}
          </div>

          <p className="mt-10 pt-6 border-t border-white/10 text-center text-[11px] sm:text-xs font-clean text-white/50 max-w-3xl mx-auto leading-relaxed">
            <strong className="text-white/80 font-medium">Note:</strong> Component layout illustrated is based on our 9-inch Android player PCB reference. Exact PCB design may vary by model and screen size, while maintaining VOEUX®&apos;s strict R&amp;D and quality benchmarks.
          </p>
        </div>
      </section>

      {/* ==================== SECTION 3: ACOUSTIC ENGINEERING — 6" & 6.5" COAXIAL CAR SPEAKERS ==================== */}
      <section className="w-full bg-black text-white py-16 sm:py-24 px-4 sm:px-8 border-b border-white/10">
        <div className="max-w-6xl mx-auto space-y-20">
          {/* Header */}
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-3 text-[10px] sm:text-[11px] uppercase tracking-[0.3em] text-[#7c85ff] mb-4">
              <span className="w-6 h-[1px] bg-[#3B429F]" />
              <span>ACOUSTIC ENGINEERING</span>
              <span className="w-6 h-[1px] bg-[#3B429F]" />
            </div>
            <h2 className="text-2xl sm:text-4xl md:text-5xl font-light uppercase tracking-[0.12em] text-white leading-tight">
              COAXIAL CAR SPEAKER ARCHITECTURE
            </h2>
            <p className="mt-4 text-xs sm:text-base font-clean text-white/65 leading-relaxed">
              The same engineering discipline powers our car speakers — pairing Dual Voice Coil motors, high-compliance rubber surrounds, polypropylene cones, and heavy-duty ferrite magnets for distortion-free highs and punchy door bass.
            </p>
          </div>

          {/* 6-Inch VE-CS606 */}
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-white/15 pb-4">
              <div className="text-left">
                <p className="text-[10px] uppercase tracking-[0.26em] text-[#7c85ff] font-semibold">
                  01 / 6-INCH (16 CM) COAXIAL · 380W PEAK · 91 dB
                </p>
                <h3 className="mt-1 text-xl sm:text-2xl font-light uppercase tracking-[0.1em] text-white">
                  VOEUX® VE-CS606 — 6&quot; 2-Way Coaxial Car Speakers
                </h3>
              </div>
              <button
                type="button"
                onClick={() => openProductById('voeux-svx001-6inch-speakers')}
                className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-white/80 hover:text-[#7c85ff] transition-colors cursor-pointer shrink-0"
              >
                <span>View 6&quot; Speakers</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="w-full overflow-hidden border border-white/15 bg-black">
              <img
                src="/images/voeux_speaker_6inch_diagram.jpg"
                alt="VOEUX VE-CS606 6-Inch 2-Way Coaxial Car Speakers Engineering Diagram"
                className="w-full h-auto block object-contain mx-auto"
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>

          {/* 6.5-Inch VE-CS606PT2 */}
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-white/15 pb-4">
              <div className="text-left">
                <p className="text-[10px] uppercase tracking-[0.26em] text-[#7c85ff] font-semibold">
                  02 / 6.5-INCH (16.51 CM) COAXIAL · 460W PEAK / 75W RMS · 93 dB
                </p>
                <h3 className="mt-1 text-xl sm:text-2xl font-light uppercase tracking-[0.1em] text-white">
                  VOEUX® VE-CS606PT2 — 6.5&quot; 2-Way Coaxial Car Speakers
                </h3>
              </div>
              <button
                type="button"
                onClick={() => openProductById('voeux-svx005-6-5inch-speakers')}
                className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-white/80 hover:text-[#7c85ff] transition-colors cursor-pointer shrink-0"
              >
                <span>View 6.5&quot; Speakers</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="w-full overflow-hidden border border-white/15 bg-black">
              <img
                src="/images/voeux_speaker_6_5inch_diagram.jpg"
                alt="VOEUX VE-CS606PT2 6.5-Inch 2-Way Coaxial Car Speakers Engineering Diagram"
                className="w-full h-auto block object-contain mx-auto"
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ==================== SECTION 3: THE VOEUX PROMISE (CLEAN EDITORIAL FOOTER CTA) ==================== */}
      <section className="max-w-5xl mx-auto px-5 sm:px-8 py-16 sm:py-20 text-center">
        <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-emerald-400 mb-4">
          <ShieldCheck className="w-4 h-4" />
          <span>1-Year Domestic Warranty • Direct Brand Support</span>
        </div>

        <h2 className="text-2xl sm:text-4xl font-light uppercase tracking-[0.1em] text-white">
          READY TO UPGRADE YOUR DRIVE?
        </h2>
        <p className="mt-3 text-xs sm:text-sm font-clean text-white/60 max-w-xl mx-auto leading-relaxed">
          Preview how a VOEUX® 9-inch or 10.1-inch Android Player looks inside your own car with Virtual Fit, or explore our full official lineup.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => setActivePage('android-players')}
            className="px-9 py-4 border border-white bg-white text-black hover:bg-[#3B429F] hover:border-[#3B429F] hover:text-white text-[11px] uppercase tracking-[0.24em] font-medium transition-all cursor-pointer"
          >
            SHOP ANDROID PLAYERS
          </button>
          <button
            type="button"
            onClick={() => setActivePage('warranty')}
            className="px-8 py-4 border border-white/30 hover:border-white text-white/80 hover:text-white text-[11px] uppercase tracking-[0.22em] font-light transition-all cursor-pointer"
          >
            WARRANTY PORTAL
          </button>
        </div>
      </section>
    </div>
  );
};

