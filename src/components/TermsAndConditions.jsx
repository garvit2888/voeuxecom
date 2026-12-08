import React from 'react';
import { RefreshCw, AlertCircle, ShieldCheck } from 'lucide-react';

export const TermsAndConditions = () => {
  return (
    <div className="bg-white min-h-screen">
      <div className="container mx-auto px-4 py-12 sm:py-16 max-w-3xl space-y-10 text-gray-900 text-left">
        
        {/* Document Header */}
        <div className="border-b border-gray-200 pb-6 space-y-2">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 tracking-tight">
            TERMS & CONDITIONS
          </h1>
          <p className="text-gray-500 text-xs font-medium">
            VOEUX® Electronics • Official Terms of Service & Store Policies
          </p>
        </div>

        {/* 7-DAY REPLACEMENT POLICY & TRANSIT DAMAGE HIGHLIGHT BOX */}
        <section id="replacement-policy" className="p-5 bg-emerald-50/80 border border-emerald-200 rounded-2xl space-y-3 text-xs">
          <div className="flex items-center gap-2 text-emerald-900 font-black text-sm uppercase tracking-wide">
            <RefreshCw className="w-5 h-5 text-emerald-600 shrink-0" />
            <span>7-Day Replacement Policy & Transit Damage Terms</span>
          </div>
          <p className="text-emerald-950 font-semibold leading-relaxed">
            Replacement within 7 days is applicable ONLY if the product is physically damaged during transit or has a major manufacturing defect upon delivery.
          </p>
          <ul className="space-y-1.5 text-emerald-900 list-disc list-inside pl-1 leading-relaxed">
            <li>
              <strong>Unboxing Video Mandatory:</strong> Prior to dispatch, our team records a video of your product being packed. To claim a replacement for transit damage, the customer MUST record a clear, continuous unboxing video upon receiving the package.
            </li>
            <li>
              <strong>Scope of Coverage:</strong> This 7-day policy covers physical damage caused during transit or major out-of-the-box hardware manufacturing defects.
            </li>
            <li>
              <strong>Warranty Seal & Tampering:</strong> Warranty and replacement are strictly VOID if the warranty seal is broken, modified, or if tampering is detected.
            </li>
            <li>
              <strong>Post 7-Day Window:</strong> After 7 days from delivery, requests fall under standard 1-Year Official Warranty repair or equivalent replacement guidelines.
            </li>
          </ul>
        </section>

        {/* WARRANTY REGISTRATION ACCURACY & VALIDITY NOTICE */}
        <section id="warranty-registration-terms" className="p-5 bg-amber-50/80 border border-amber-200 rounded-2xl space-y-2.5 text-xs">
          <div className="flex items-center gap-2 text-amber-950 font-black text-sm uppercase tracking-wide">
            <AlertCircle className="w-5 h-5 text-amber-600 shrink-0" />
            <span>Warranty Registration Accuracy &amp; Invalidity Terms</span>
          </div>
          <p className="text-amber-950 font-semibold leading-relaxed">
            Customers must fill out the VOEUX® Warranty Registration Portal form carefully and accurately. Any information typed incorrectly — including customer name, email address, phone number, date of purchase, product model, invoice/order details, or store outlet — can lead to complete invalidity of the VOEUX® warranty.
          </p>
          <p className="text-amber-900 leading-relaxed">
            Warranty claims are verified strictly against the original purchase invoice and registered portal records. Mismatched, incomplete, or inaccurate registration details may result in rejection or voiding of warranty coverage.
          </p>
        </section>

        {/* Overview */}
        <section className="space-y-3">
          <h2 className="text-sm font-bold text-gray-900 uppercase tracking-wide">
            OVERVIEW
          </h2>
          <div className="space-y-3 text-xs text-gray-700 leading-relaxed font-normal">
            <p>
              This website is operated by VOEUX® Electronics. Throughout the site, the terms “we”, “us” and “our” refer to VOEUX®. VOEUX® offers this website, including all information, tools, and services available from this site to you, the user, conditioned upon your acceptance of all terms, conditions, policies, and notices stated here.
            </p>
            <p>
              By visiting our site and/ or purchasing something from us, you engage in our “Service” and agree to be bound by the following terms and conditions (“Terms of Service”, “Terms”), including those additional terms and conditions and policies referenced herein and/or available by hyperlink.
            </p>
            <p>
              Please read these Terms of Service carefully before accessing or using our website. By accessing or using any part of the site, you agree to be bound by these Terms of Service.
            </p>
          </div>
        </section>

        {/* Standard Sections 1 - 19 */}
        <section className="space-y-8 text-xs text-gray-700 leading-relaxed font-normal pt-2">
          
          <div className="space-y-1.5">
            <h3 className="font-bold text-gray-900 text-xs uppercase tracking-wide">SECTION 1 - ONLINE STORE TERMS</h3>
            <p>By agreeing to these Terms of Service, you represent that you are at least the age of majority in your state or province of residence. You may not use our products for any illegal or unauthorized purpose.</p>
          </div>

          <div className="space-y-1.5">
            <h3 className="font-bold text-gray-900 text-xs uppercase tracking-wide">SECTION 2 - GENERAL CONDITIONS</h3>
            <p>We reserve the right to refuse service to anyone for any reason at any time. You agree not to reproduce, duplicate, copy, sell, resell, or exploit any part of the Service without express written permission by us.</p>
          </div>

          <div className="space-y-1.5">
            <h3 className="font-bold text-gray-900 text-xs uppercase tracking-wide">SECTION 3 - ACCURACY, COMPLETENESS AND TIMELINESS OF INFORMATION</h3>
            <p>We are not responsible if information made available on this site is not accurate, complete or current. The material on this site is provided for general information only.</p>
          </div>

          <div className="space-y-1.5">
            <h3 className="font-bold text-gray-900 text-xs uppercase tracking-wide">SECTION 4 - MODIFICATIONS TO THE SERVICE AND PRICES</h3>
            <p>Prices for our products are subject to change without notice. We reserve the right at any time to modify or discontinue the Service without notice.</p>
          </div>

          <div className="space-y-1.5">
            <h3 className="font-bold text-gray-900 text-xs uppercase tracking-wide">SECTION 5 - PRODUCTS OR SERVICES</h3>
            <p>Certain products or services may be available exclusively online through the website. We reserve the right to limit the sales or quantities of our products or services to any person or region.</p>
          </div>

          <div className="space-y-1.5">
            <h3 className="font-bold text-gray-900 text-xs uppercase tracking-wide">SECTION 6 - ACCURACY OF BILLING AND ACCOUNT INFORMATION</h3>
            <p>We reserve the right to refuse any order you place with us. You agree to provide current, complete, and accurate purchase and account information for all purchases made at our store.</p>
          </div>

          <div className="space-y-1.5">
            <h3 className="font-bold text-gray-900 text-xs uppercase tracking-wide">SECTION 7 - OPTIONAL TOOLS</h3>
            <p>We may provide you with access to third-party tools over which we neither monitor nor have any control nor input.</p>
          </div>

          <div className="space-y-1.5">
            <h3 className="font-bold text-gray-900 text-xs uppercase tracking-wide">SECTION 8 - THIRD-PARTY LINKS</h3>
            <p>Third-party links on this site may direct you to third-party websites that are not affiliated with us. We are not responsible for examining or evaluating content accuracy.</p>
          </div>

          <div className="space-y-1.5">
            <h3 className="font-bold text-gray-900 text-xs uppercase tracking-wide">SECTION 9 - USER COMMENTS, FEEDBACK AND SUBMISSIONS</h3>
            <p>You agree that your comments will not violate any right of any third-party, including copyright, trademark, privacy, or proprietary rights.</p>
          </div>

          <div className="space-y-1.5">
            <h3 className="font-bold text-gray-900 text-xs uppercase tracking-wide">SECTION 10 - PERSONAL INFORMATION</h3>
            <p>Your submission of personal information through the store is governed by our Privacy Policy.</p>
          </div>

          <div className="space-y-1.5">
            <h3 className="font-bold text-gray-900 text-xs uppercase tracking-wide">SECTION 11 - ERRORS, INACCURACIES AND OMISSIONS</h3>
            <p>Occasionally there may be information on our site that contains typographical errors or inaccuracies. We reserve the right to correct any errors and cancel orders if any information is inaccurate.</p>
          </div>

          <div className="space-y-1.5">
            <h3 className="font-bold text-gray-900 text-xs uppercase tracking-wide">SECTION 12 - PROHIBITED USES</h3>
            <p>You are prohibited from using the site or its content for any unlawful purpose, to transmit viruses, to scrape data, or to circumvent security features.</p>
          </div>

          <div className="space-y-1.5">
            <h3 className="font-bold text-gray-900 text-xs uppercase tracking-wide">SECTION 13 - DISCLAIMER OF WARRANTIES; WARRANTY VALIDITY &amp; LIMITATION OF LIABILITY</h3>
            <p>In no case shall VOEUX®, our directors, officers, employees, or affiliates be liable for any direct, indirect, or consequential damages arising from your use of the service or products. All VOEUX® warranty registrations require accurate customer and purchase details; any information entered incorrectly on the VOEUX® Warranty Registration Portal can lead to invalidity of the warranty.</p>
          </div>

          <div className="space-y-1.5">
            <h3 className="font-bold text-gray-900 text-xs uppercase tracking-wide">SECTION 14 - INDEMNIFICATION</h3>
            <p>You agree to indemnify and hold harmless VOEUX® and our affiliates from any claim or demand due to your breach of these Terms of Service.</p>
          </div>

          <div className="space-y-1.5">
            <h3 className="font-bold text-gray-900 text-xs uppercase tracking-wide">SECTION 15 - SEVERABILITY</h3>
            <p>If any provision of these Terms of Service is determined to be unlawful or unenforceable, such provision shall be deemed severed without affecting remaining provisions.</p>
          </div>

          <div className="space-y-1.5">
            <h3 className="font-bold text-gray-900 text-xs uppercase tracking-wide">SECTION 16 - TERMINATION</h3>
            <p>These Terms of Service are effective unless and until terminated by either you or us.</p>
          </div>

          <div className="space-y-1.5">
            <h3 className="font-bold text-gray-900 text-xs uppercase tracking-wide">SECTION 17 - ENTIRE AGREEMENT</h3>
            <p>These Terms of Service and any policies posted by us constitute the entire agreement and understanding between you and us.</p>
          </div>

          <div className="space-y-1.5">
            <h3 className="font-bold text-gray-900 text-xs uppercase tracking-wide">SECTION 18 - GOVERNING LAW</h3>
            <p>These Terms of Service and any separate agreements shall be governed by and construed in accordance with the laws of India.</p>
          </div>

          <div className="space-y-1.5">
            <h3 className="font-bold text-gray-900 text-xs uppercase tracking-wide">SECTION 19 - CHANGES TO TERMS OF SERVICE</h3>
            <p>You can review the most current version of the Terms of Service at any time on this page. We reserve the right to update or replace any part of these Terms of Service.</p>
          </div>

        </section>

      </div>
    </div>
  );
};
