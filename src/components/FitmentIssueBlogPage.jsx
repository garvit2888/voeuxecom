import React from 'react';
import { useShop } from '../context/ShopContext';
import { PRODUCTS } from '../data/products';
import { CAR_FITMENT_GUIDES } from '../data/carGuides';
import { FITMENT_ISSUE_BLOGS, getFitmentIssueBlogBySlug } from '../data/fitmentIssueBlogs';
import { DiwaliPriceDisplay } from './DiwaliPriceDisplay';
import { UnboxingVideosCarousel } from './UnboxingVideosCarousel';
import { isProductOutOfStock, isProductLowStockUrgent } from '../utils/eoySale';
import {
  ArrowLeft,
  ArrowRight,
  Sparkles,
  ShoppingCart,
  ShieldCheck,
} from 'lucide-react';

export const FitmentIssueBlogPage = ({ slug }) => {
  const {
    setActivePage,
    setSelectedProductModal,
    openVirtualFit,
    addToCart,
    setIsCartOpen,
    productsList,
  } = useShop();

  const article = getFitmentIssueBlogBySlug(slug) || FITMENT_ISSUE_BLOGS[0];
  const catalog = productsList || PRODUCTS;
  const recommendedProducts = (article.recommendedProductIds || [])
    .map((id) => catalog.find((p) => p.id === id))
    .filter(Boolean);

  const otherTroubleshootingBlogs = FITMENT_ISSUE_BLOGS.filter(
    (b) => b.slug !== article.slug
  );
  const totalBlogCount = CAR_FITMENT_GUIDES.length + FITMENT_ISSUE_BLOGS.length;

  return (
    <article className="min-h-screen bg-white text-gray-900 pb-24">
      {/* ==================== VOEUX.BLOG EDITORIAL MASTHEAD ==================== */}
      <div className="w-full bg-black text-white border-b border-white/10">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 py-5 flex items-center justify-between">
          <button
            type="button"
            onClick={() => setActivePage('blog')}
            className="inline-flex items-baseline gap-0.5 text-xl sm:text-2xl font-extrabold tracking-tight text-white hover:opacity-90 transition-opacity cursor-pointer"
          >
            <span>Voeux</span>
            <span className="text-[#7c85ff]">.</span>
            <span className="font-light tracking-wide text-white/90">Blog</span>
          </button>

          <div className="flex items-center gap-5 text-[11px] uppercase tracking-[0.2em] text-white/60">
            <button
              type="button"
              onClick={() => setActivePage('blog')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              All {totalBlogCount} Articles
            </button>
            <button
              type="button"
              onClick={() => setActivePage('why-choose-voeux')}
              className="hidden sm:inline-block hover:text-white transition-colors cursor-pointer"
            >
              Why Choose VOEUX
            </button>
          </div>
        </div>
      </div>

      {/* ==================== EDITORIAL ARTICLE HEADER ==================== */}
      <header className="max-w-5xl mx-auto px-5 sm:px-8 pt-10 sm:pt-14 pb-10 border-b border-gray-200">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-gray-500 mb-6">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              setActivePage('home');
            }}
            className="hover:text-black transition-colors"
          >
            Home
          </a>
          <span>/</span>
          <a
            href="/blog"
            onClick={(e) => {
              e.preventDefault();
              setActivePage('blog');
            }}
            className="hover:text-black transition-colors"
          >
            Voeux.Blog
          </a>
          <span>/</span>
          <span className="text-gray-900 font-medium">{article.topicTag}</span>
        </nav>

        <p className="text-[11px] uppercase tracking-[0.26em] text-[#3B429F] font-semibold mb-3">
          VOEUX.BLOG · FITMENT &amp; TROUBLESHOOTING · {article.topicTag.toUpperCase()}
        </p>

        <h1 className="text-3xl sm:text-5xl font-extrabold text-gray-950 tracking-tight leading-[1.12] max-w-4xl">
          {article.title}
        </h1>

        <p className="mt-5 text-base sm:text-lg text-gray-600 leading-relaxed max-w-3xl font-normal">
          {article.heroSummary}
        </p>

        {/* Clean Hairline Diagnostic Strip (Unboxed) */}
        <div className="mt-8 pt-6 border-t border-gray-200 grid grid-cols-1 sm:grid-cols-3 gap-6 text-xs">
          <div>
            <p className="uppercase tracking-[0.18em] text-gray-400 mb-1">Affected System</p>
            <p className="text-sm font-semibold text-gray-900">{article.affectedSystem}</p>
          </div>
          <div>
            <p className="uppercase tracking-[0.18em] text-gray-400 mb-1">Most Common Cause</p>
            <p className="text-sm font-semibold text-gray-900">{article.primaryCause}</p>
          </div>
          <div>
            <p className="uppercase tracking-[0.18em] text-gray-400 mb-1">Recommended Fix</p>
            <p className="text-sm font-semibold text-gray-900">{article.recommendedFix}</p>
          </div>
        </div>
      </header>

      {/* ==================== MAIN EDITORIAL CONTENT ==================== */}
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        {/* Section 1: Why This Issue Happens */}
        <section className="py-12 border-b border-gray-200">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            <div className="lg:col-span-4">
              <p className="text-[11px] uppercase tracking-[0.24em] text-[#3B429F] font-semibold">
                01 / THE ROOT CAUSE
              </p>
              <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold text-gray-950 tracking-tight leading-snug">
                Why This Problem Happens in Real Installations
              </h2>
            </div>

            <div className="lg:col-span-8 space-y-5 text-sm sm:text-base text-gray-700 leading-relaxed">
              {article.rootCauseParagraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>
          </div>
        </section>

        {/* Section 2: Step-by-Step Practical Troubleshooting & Fitment Checklist */}
        <section className="py-12 border-b border-gray-200">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            <div className="lg:col-span-4">
              <p className="text-[11px] uppercase tracking-[0.24em] text-[#3B429F] font-semibold">
                02 / STEP-BY-STEP SOLUTION
              </p>
              <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold text-gray-950 tracking-tight leading-snug">
                {article.checklistTitle}
              </h2>
            </div>

            <div className="lg:col-span-8 divide-y divide-gray-200">
              {article.checklistSteps.map((step, idx) => (
                <div key={idx} className="py-4 first:pt-0 last:pb-0 flex items-start gap-4">
                  <span className="text-xs font-mono text-[#3B429F] font-semibold pt-0.5">
                    0{idx + 1}
                  </span>
                  <p className="text-sm sm:text-base text-gray-800 leading-relaxed">{step}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section 3: How VOEUX® Engineering Helps Prevent Cheap-Hardware Failures */}
        <section className="py-12 border-b border-gray-200">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            <div className="lg:col-span-4">
              <p className="text-[11px] uppercase tracking-[0.24em] text-[#3B429F] font-semibold">
                03 / VOEUX® R&amp;D &amp; RELIABILITY
              </p>
              <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold text-gray-950 tracking-tight leading-snug">
                How VOEUX® Hardware Helps You Avoid It
              </h2>
              <p className="mt-3 text-xs text-gray-500 leading-relaxed inline-flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#3B429F]" />
                <span>1-Year Domestic Warranty on Manufacturing Defects</span>
              </p>
            </div>

            <div className="lg:col-span-8 space-y-4">
              <ul className="space-y-3.5">
                {article.voeuxEngineeringPoints.map((pt, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm sm:text-base text-gray-700 leading-relaxed">
                    <span className="text-[#3B429F] font-bold mt-0.5">—</span>
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-3">
                <button
                  type="button"
                  onClick={() => setActivePage('why-choose-voeux')}
                  className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.2em] text-[#3B429F] hover:underline font-semibold cursor-pointer"
                >
                  <span>Inspect Our Internal PCB &amp; Speaker Engineering</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Section 4: Unboxed Recommended VOEUX Products */}
        {recommendedProducts.length > 0 && (
          <section className="py-14 border-b border-gray-200">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <p className="text-[11px] uppercase tracking-[0.24em] text-[#3B429F] font-semibold">
                  04 / VERIFIED VOEUX® HARDWARE
                </p>
                <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold text-gray-950 tracking-tight">
                  Reliable VOEUX® Upgrades Built for Indian Cars
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setActivePage('android-players')}
                className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.2em] text-gray-600 hover:text-[#3B429F] font-semibold cursor-pointer"
              >
                <span>View Full Catalog</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
              {recommendedProducts.map((product) => {
                const outOfStock = isProductOutOfStock(product);
                const lowStockUrgent = isProductLowStockUrgent(product);
                return (
                  <div key={product.id} className="group flex flex-col justify-between">
                    <div>
                      <div
                        onClick={() => setSelectedProductModal(product)}
                        className="relative w-full h-56 flex items-center justify-center overflow-hidden mb-5 cursor-pointer"
                      >
                        {outOfStock && (
                          <span className="absolute top-2 left-2 z-10 bg-black text-white text-[9px] font-bold uppercase tracking-[0.18em] px-2.5 py-1">
                            OUT OF STOCK
                          </span>
                        )}
                        <img
                          src={product.image}
                          alt={product.name}
                          className={`max-h-full max-w-full object-contain transition-transform duration-500 ${
                            outOfStock ? 'grayscale contrast-105 opacity-75' : 'transform group-hover:scale-105'
                          }`}
                        />
                      </div>

                      <h3
                        onClick={() => setSelectedProductModal(product)}
                        className={`text-base font-bold transition-colors cursor-pointer leading-snug ${
                          outOfStock ? 'text-gray-500' : 'text-gray-950 group-hover:text-[#3B429F]'
                        }`}
                      >
                        {product.name}
                      </h3>

                      <div className="mt-2">
                        <DiwaliPriceDisplay product={product} size="sm" showBadge={!outOfStock} />
                        {lowStockUrgent && !outOfStock && (
                          <p className="text-[11px] text-red-700/85 font-normal tracking-wide mt-1">
                            Only a few pieces left — hurry up
                          </p>
                        )}
                      </div>

                      <ul className="mt-4 pt-4 border-t border-gray-100 space-y-1.5 text-xs text-gray-600">
                        {(product.shortSpecs || []).slice(0, 4).map((spec, i) => (
                          <li key={i}>• {spec}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6 pt-4 border-t border-gray-200 flex flex-col gap-2.5">
                      {outOfStock ? (
                        <div className="w-full py-3 bg-gray-200 text-gray-500 text-[11px] uppercase tracking-[0.2em] font-semibold text-center select-none cursor-not-allowed">
                          Out of Stock
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => {
                            if (product.isBundle) {
                              setSelectedProductModal(product);
                              return;
                            }
                            const added = addToCart(product);
                            if (added) setIsCartOpen(true);
                          }}
                          className="w-full py-3 bg-black hover:bg-[#3B429F] text-white text-[11px] uppercase tracking-[0.22em] font-medium transition-colors cursor-pointer inline-flex items-center justify-center gap-2"
                        >
                          <ShoppingCart className="w-3.5 h-3.5" />
                          <span>Add to Cart</span>
                        </button>
                      )}

                      <div className="flex items-center justify-between pt-1 text-[11px] uppercase tracking-[0.18em]">
                        <button
                          type="button"
                          onClick={() => setSelectedProductModal(product)}
                          className="text-gray-600 hover:text-black font-medium cursor-pointer"
                        >
                          View Details
                        </button>
                        <button
                          type="button"
                          onClick={() => openVirtualFit()}
                          className="text-[#3B429F] hover:underline font-semibold cursor-pointer"
                        >
                          Try Virtual Fit →
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* Signature Black Editorial Virtual Fit Band */}
        <section className="my-14 bg-black text-white px-6 sm:px-12 py-10 sm:py-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-[10px] uppercase tracking-[0.3em] text-[#7c85ff] mb-2">
              VOEUX® VIRTUAL FIT
            </p>
            <h2 className="text-xl sm:text-3xl font-light uppercase tracking-[0.1em] text-white leading-snug">
              Check 9&quot; vs 10.1&quot; Dashboard Proportions Before Fitting
            </h2>
            <p className="mt-2.5 text-xs sm:text-sm text-white/65 leading-relaxed">
              Avoid overhanging AC vents or ill-sized screens. Upload a straight front-view photo of your car dashboard and preview VOEUX® 9-inch and 10.1-inch players to real physical scale — in English, Hindi, Telugu &amp; Marathi.
            </p>
          </div>
          <button
            type="button"
            onClick={() => openVirtualFit()}
            className="shrink-0 px-8 py-4 border border-white bg-white text-black hover:bg-[#3B429F] hover:border-[#3B429F] hover:text-white text-[11px] uppercase tracking-[0.24em] font-medium transition-all cursor-pointer inline-flex items-center justify-center gap-2.5"
          >
            <Sparkles className="w-4 h-4" />
            <span>Launch Virtual Fit</span>
          </button>
        </section>

        {/* Circular 3D Swipeable Unboxing Videos Showcase */}
        <UnboxingVideosCarousel key={article.slug} compact />

        {/* Section 5: Editorial FAQ (Clean Hairline Dividers, Zero Boxes) */}
        <section className="py-12 border-b border-gray-200">
          <p className="text-[11px] uppercase tracking-[0.24em] text-[#3B429F] font-semibold">
            05 / INSTALLER &amp; OWNER FAQS
          </p>
          <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold text-gray-950 tracking-tight mb-8">
            Common Questions About {article.topicTag}
          </h2>

          <div className="divide-y divide-gray-200">
            {article.faqs.map((item, idx) => (
              <div key={idx} className="py-5 first:pt-0">
                <h3 className="text-base sm:text-lg font-bold text-gray-950">{item.q}</h3>
                <p className="mt-2 text-sm text-gray-600 leading-relaxed max-w-3xl">{item.a}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Section 6: More Fitment & Troubleshooting Guides + Car Guides */}
        <section className="pt-12">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
            <h2 className="text-lg font-extrabold text-gray-950">
              More Aftermarket Fitment &amp; Troubleshooting Guides
            </h2>
            <button
              type="button"
              onClick={() => setActivePage('blog')}
              className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.2em] text-[#3B429F] hover:underline font-semibold cursor-pointer"
            >
              <span>Browse All {totalBlogCount} Voeux.Blog Articles</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="divide-y divide-gray-100 border-t border-gray-200">
            {otherTroubleshootingBlogs.map((other) => (
              <a
                key={other.slug}
                href={`/blog/${other.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  setActivePage(`blog/${other.slug}`);
                }}
                className="py-3.5 flex items-center justify-between gap-4 text-sm text-gray-700 hover:text-[#3B429F] transition-colors"
              >
                <span className="font-medium">{other.title}</span>
                <span className="text-[11px] uppercase tracking-[0.18em] text-gray-400 shrink-0">
                  {other.topicTag} →
                </span>
              </a>
            ))}
          </div>

          <div className="mt-10 pt-6 border-t border-gray-200 flex items-center justify-between">
            <button
              type="button"
              onClick={() => setActivePage('blog')}
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-gray-600 hover:text-black cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Voeux.Blog</span>
            </button>
            <button
              type="button"
              onClick={() => setActivePage('bundles')}
              className="text-xs uppercase tracking-[0.2em] text-gray-600 hover:text-[#3B429F] font-semibold cursor-pointer"
            >
              Explore Stereo + 4 Speakers Combos →
            </button>
          </div>
        </section>
      </div>
    </article>
  );
};

