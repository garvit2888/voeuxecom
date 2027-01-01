import React, { useState, useMemo } from 'react';
import { useShop } from '../context/ShopContext';
import { CAR_FITMENT_GUIDES } from '../data/carGuides';
import { FITMENT_ISSUE_BLOGS } from '../data/fitmentIssueBlogs';
import { UnboxingVideosCarousel } from './UnboxingVideosCarousel';
import { Search, ArrowRight, Sparkles } from 'lucide-react';

export const VoeuxBlogIndexPage = () => {
  const { setActivePage, openVirtualFit } = useShop();
  const [query, setQuery] = useState('');
  const [activeSection, setActiveSection] = useState('all'); // 'all' | 'cars' | 'upcoming' | 'issues'
  const [selectedMake, setSelectedMake] = useState('All');

  const existingCarGuides = useMemo(
    () => CAR_FITMENT_GUIDES.filter((g) => !g.isUpcoming),
    []
  );
  const upcomingCarGuides = useMemo(
    () => CAR_FITMENT_GUIDES.filter((g) => Boolean(g.isUpcoming)),
    []
  );

  // Unified editorial stream (Troubleshooting + Upcoming Cars + Popular Indian Cars)
  const allEntries = useMemo(() => {
    const issueEntries = FITMENT_ISSUE_BLOGS.map((b) => ({
      type: 'issue',
      key: `blog/${b.slug}`,
      href: `/blog/${b.slug}`,
      route: `blog/${b.slug}`,
      eyebrow: `FITMENT & TROUBLESHOOTING · ${b.topicTag}`,
      title: b.title,
      summary: b.heroSummary,
      make: 'Troubleshooting',
      cta: 'Read Fix Guide',
      searchBlob: `${b.title} ${b.topicTag} ${b.affectedSystem} ${b.primaryCause} ${b.heroSummary} ${b.keywords}`.toLowerCase(),
    }));

    const upcomingEntries = upcomingCarGuides.map((g) => ({
      type: 'upcoming',
      key: `car/${g.slug}`,
      href: `/car/${g.slug}`,
      route: `car/${g.slug}`,
      eyebrow: `UPCOMING INDIA LAUNCH · ${g.make} · ${g.segment}`,
      title: `Upcoming ${g.carName}: Base Variant Android Player & Audio Upgrade Guide`,
      summary: g.heroSummary,
      make: g.make,
      cta: 'Read Planning Guide',
      searchBlob: `${g.carName} ${g.make} ${g.segment} upcoming ${g.recommendedSize} ${g.heroSummary}`.toLowerCase(),
    }));

    const carEntries = existingCarGuides.map((g) => ({
      type: 'car',
      key: `car/${g.slug}`,
      href: `/car/${g.slug}`,
      route: `car/${g.slug}`,
      eyebrow: `${g.make} · ${g.segment} · ${g.recommendedSize}`,
      title: `Best Android Player for ${g.carName}`,
      summary: g.heroSummary,
      make: g.make,
      cta: 'Read Guide',
      searchBlob: `${g.carName} ${g.make} ${g.segment} ${g.modelYears} ${g.recommendedSize} ${g.heroSummary}`.toLowerCase(),
    }));

    return [...issueEntries, ...upcomingEntries, ...carEntries];
  }, [existingCarGuides, upcomingCarGuides]);

  const makes = useMemo(() => {
    const source =
      activeSection === 'upcoming'
        ? upcomingCarGuides
        : activeSection === 'cars'
        ? existingCarGuides
        : CAR_FITMENT_GUIDES;
    const unique = Array.from(new Set(source.map((g) => g.make)));
    return ['All', ...unique];
  }, [activeSection, existingCarGuides, upcomingCarGuides]);

  const filteredEntries = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allEntries.filter((entry) => {
      if (activeSection === 'cars' && entry.type !== 'car') return false;
      if (activeSection === 'upcoming' && entry.type !== 'upcoming') return false;
      if (activeSection === 'issues' && entry.type !== 'issue') return false;

      if (
        activeSection !== 'issues' &&
        selectedMake !== 'All' &&
        entry.make !== selectedMake
      ) {
        return false;
      }

      if (!q) return true;
      return entry.searchBlob.includes(q);
    });
  }, [allEntries, activeSection, selectedMake, query]);

  const sectionTabs = [
    { id: 'all', label: `All Articles (${allEntries.length})` },
    { id: 'issues', label: `Fitment & Troubleshooting (${FITMENT_ISSUE_BLOGS.length})` },
    { id: 'upcoming', label: `Upcoming Cars in India (${upcomingCarGuides.length})` },
    { id: 'cars', label: `Indian Car Guides (${existingCarGuides.length})` },
  ];

  return (
    <div className="min-h-screen bg-white text-gray-900 pb-24">
      {/* Voeux.Blog Editorial Masthead */}
      <header className="w-full bg-black text-white border-b border-white/10">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-12 sm:py-16">
          <div className="inline-flex items-baseline gap-0.5 text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
            <span>Voeux</span>
            <span className="text-[#7c85ff]">.</span>
            <span className="font-light tracking-wide text-white/90">Blog</span>
          </div>
          <p className="mt-4 text-sm sm:text-base text-white/65 max-w-2xl leading-relaxed">
            Car-specific Android Player fitment guides across {existingCarGuides.length} Indian vehicles, upgrade planning for {upcomingCarGuides.length} upcoming Indian car launches, and {FITMENT_ISSUE_BLOGS.length} real-world aftermarket stereo &amp; speaker troubleshooting guides.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => openVirtualFit()}
              className="px-6 py-3 bg-white text-black hover:bg-[#3B429F] hover:text-white text-[11px] uppercase tracking-[0.22em] font-medium transition-all cursor-pointer inline-flex items-center gap-2"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Try VOEUX® Virtual Fit</span>
            </button>
            <button
              type="button"
              onClick={() => setActivePage('android-players')}
              className="px-6 py-3 border border-white/30 hover:border-white text-white text-[11px] uppercase tracking-[0.22em] font-light transition-all cursor-pointer"
            >
              Shop Android Players
            </button>
          </div>
        </div>
      </header>

      {/* Circular 3D Swipeable Unboxing Videos Showcase on Voeux.Blog Index */}
      <UnboxingVideosCarousel compact />

      {/* Editorial Category Tabs + Search & Brand Filter Strip (Unboxed Editorial Style) */}
      <div className="max-w-6xl mx-auto px-5 sm:px-8 pt-10">
        {/* Hairline Section Tabs */}
        <div className="flex flex-wrap items-center gap-x-7 gap-y-3 border-b border-gray-200 pb-4 mb-7">
          {sectionTabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                setActiveSection(tab.id);
                setSelectedMake('All');
              }}
              className={`text-xs sm:text-sm uppercase tracking-[0.16em] pb-1.5 border-b-2 transition-colors cursor-pointer ${
                activeSection === tab.id
                  ? 'border-black text-black font-bold'
                  : 'border-transparent text-gray-500 hover:text-black font-medium'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-gray-200">
          <div className="relative w-full md:max-w-md">
            <Search className="w-4 h-4 text-gray-400 absolute left-0 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search car model, upcoming launch, or issue (e.g. Thar ROXX, Sierra, Battery Drain, Reverse Camera)..."
              className="w-full pl-7 pr-3 py-2 border-b border-gray-300 focus:border-black focus:outline-none text-sm text-gray-900 bg-transparent"
            />
          </div>

          {activeSection !== 'issues' && (
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs">
              {makes.map((make) => (
                <button
                  key={make}
                  type="button"
                  onClick={() => setSelectedMake(make)}
                  className={`pb-1 border-b-2 transition-colors cursor-pointer ${
                    selectedMake === make
                      ? 'border-[#3B429F] text-black font-semibold'
                      : 'border-transparent text-gray-500 hover:text-black'
                  }`}
                >
                  {make}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Clean Hairline Editorial Article List (Zero Boxy Cards) */}
        <div className="divide-y divide-gray-200">
          {filteredEntries.map((entry) => (
            <a
              key={entry.key}
              href={entry.href}
              onClick={(e) => {
                e.preventDefault();
                setActivePage(entry.route);
              }}
              className="group py-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-gray-50/70 -mx-3 px-3 transition-colors"
            >
              <div className="max-w-3xl">
                <p className="text-[10px] uppercase tracking-[0.24em] text-[#3B429F] font-semibold">
                  {entry.eyebrow}
                </p>
                <h2 className="mt-1.5 text-lg sm:text-xl font-bold text-gray-950 group-hover:text-[#3B429F] transition-colors">
                  {entry.title}
                </h2>
                <p className="mt-1.5 text-xs sm:text-sm text-gray-600 line-clamp-2 leading-relaxed">
                  {entry.summary}
                </p>
              </div>
              <span className="shrink-0 inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.2em] text-gray-500 group-hover:text-black font-medium">
                <span>{entry.cta}</span>
                <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform" />
              </span>
            </a>
          ))}
        </div>

        {filteredEntries.length === 0 && (
          <p className="py-16 text-center text-sm text-gray-500">
            No articles matched &ldquo;{query}&rdquo;. Every VOEUX® Android Player uses universal Double-DIN sizing and fits nearly all cars with a model-specific fascia frame.
          </p>
        )}
      </div>
    </div>
  );
};
