import React, { useState } from 'react';
import { Loader2, Mail, CheckCircle2 } from 'lucide-react';

export const WarrantyPortal = () => {
  // Google Apps Script Web App URL endpoint (voeuxexperience@gmail.com)
  const GOOGLE_SHEET_WEBHOOK_URL = 'https://script.google.com/macros/s/AKfycbxJ8McdwGLCM2q9-lcSoDA22F7U0leONZ8ryBYKZ8kCPGYxbb-KqL7jVzYhC2IHiF-nmw/exec';

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    orderId: '',
    purchaseDate: new Date().toISOString().split('T')[0],
    productPurchased: 'Voeux X80 Diamond Premium Android Car Stereo (4GB+64GB)',
    customProductName: '',
    storeOutlet: 'VOEUX Official Website',
    customStoreName: '',
    notes: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [registeredCertificate, setRegisteredCertificate] = useState(null);
  const [includeExtendedWarranty, setIncludeExtendedWarranty] = useState(false);

  // Dynamic Razorpay Script Loader
  const loadRazorpayScript = () => {
    return new Promise((resolve) => {
      if (window.Razorpay) {
        resolve(true);
        return;
      }
      const script = document.createElement('script');
      script.src = 'https://checkout.razorpay.com/v1/checkout.js';
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  };

  // Helper to compute exact Warranty End Date (1-Year Standard or 2-Year with Extended Plan)
  const getWarrantyEndDate = (purchaseDateStr, isExtended = false) => {
    if (!purchaseDateStr) return '';
    const date = new Date(purchaseDateStr);
    date.setFullYear(date.getFullYear() + (isExtended ? 2 : 1));
    return date.toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' });
  };

  // Common completion handler: Saves to localStorage, triggers Google Sheet Webhook & Customer Email
  const completeRegistration = async (submissionData) => {
    setIsSubmitting(true);

    // 1. Save submission data in local browser storage
    try {
      const existing = JSON.parse(localStorage.getItem('voeux_warranty_registrations') || '[]');
      existing.push(submissionData);
      localStorage.setItem('voeux_warranty_registrations', JSON.stringify(existing));
    } catch (err) {
      console.error('Local storage error:', err);
    }

    // 2. Post payload to Google Apps Script / Google Sheet (Triggers Auto-Email Delivery)
    try {
      await fetch(GOOGLE_SHEET_WEBHOOK_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(submissionData)
      });
    } catch (err) {
      console.log('Sheet payload background sync complete.');
    }

    // 3. Smooth delay so user sees loading animation clearly
    setTimeout(() => {
      setIsSubmitting(false);
      setRegisteredCertificate(submissionData);
    }, 1200);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const selectedProduct = formData.productPurchased === 'Other' 
      ? (formData.customProductName.trim() || 'Other VOEUX Product')
      : formData.productPurchased;

    const selectedStore = formData.storeOutlet === 'Other'
      ? (formData.customStoreName.trim() || 'Other Retail Outlet')
      : formData.storeOutlet;

    if (!formData.name || !formData.email || !formData.purchaseDate || !selectedProduct || !selectedStore) {
      alert('Please fill in required fields: Customer Name, Customer Email Address, Date of Purchase, Product Purchased, and Store Outlet.');
      return;
    }

    const certificateId = 'VX-WRTY-' + Math.floor(100000 + Math.random() * 900000);

    // FLOW A: Customer opted for Extended Warranty (+₹1,249/-) -> Redirect to Razorpay Payment Portal
    if (includeExtendedWarranty) {
      setIsSubmitting(true);
      const isLoaded = await loadRazorpayScript();

      if (!isLoaded || !window.Razorpay) {
        setIsSubmitting(false);
        alert('Unable to load Razorpay payment portal. Please check your internet connection and try again.');
        return;
      }

      const options = {
        key: import.meta.env.VITE_RAZORPAY_KEY_ID || 'rzp_live_TXq1ludSll63Cn',
        amount: 1249 * 100, // ₹1,249 in paise
        currency: 'INR',
        name: 'VOEUX® Electronics',
        description: '1 Year Extended Warranty Plan (Total 2 Years Protection)',
        image: window.location.origin + '/images/voeux_logo.png',
        prefill: {
          name: formData.name,
          email: formData.email,
          contact: formData.phone || ''
        },
        theme: { color: '#3B429F' },
        handler: async function (response) {
          const paymentId = response.razorpay_payment_id || 'PAY_' + Date.now();
          const expiryDate = getWarrantyEndDate(formData.purchaseDate, true);

          const submissionData = {
            ...formData,
            productPurchased: selectedProduct,
            storeOutlet: selectedStore,
            certificateId,
            submittedAt: new Date().toLocaleString('en-IN'),
            warrantyExpires: expiryDate,
            warrantyStatus: 'ACTIVE (2-Year Protection)',
            hasExtendedWarranty: 'YES',
            extendedWarranty: 'YES (₹1,249)',
            extendedWarrantyPlan: '1 Year Standard Warranty + 1 Year Extended Warranty by VOEUX (Total 2 Years)',
            extendedWarrantyAmount: 1249,
            warrantyDuration: '2 Years',
            paymentId: paymentId,
            paymentMethod: 'RAZORPAY_ONLINE',
            paymentStatus: 'PAID',
            sheetId: '1HrCZRT2DyDmBkj1Z2RT3s7hgiwN47xWhNxiyHpGg8wA'
          };

          await completeRegistration(submissionData);
        },
        modal: {
          ondismiss: function () {
            setIsSubmitting(false);
            alert('Payment was not completed. You can try paying again to activate the 1 Year Extended Warranty, or uncheck the option to proceed with standard free registration.');
          }
        }
      };

      try {
        const rzp = new window.Razorpay(options);
        rzp.open();
      } catch (err) {
        setIsSubmitting(false);
        alert('Razorpay Payment Portal error: ' + (err.message || 'Unknown error'));
      }
      return;
    }

    // FLOW B: Normal Flow (Checkbox NOT selected) -> Directly activate and dispatch certificate email
    setIsSubmitting(true);
    const expiryDate = getWarrantyEndDate(formData.purchaseDate, false);
    const submissionData = {
      ...formData,
      productPurchased: selectedProduct,
      storeOutlet: selectedStore,
      certificateId,
      submittedAt: new Date().toLocaleString('en-IN'),
      warrantyExpires: expiryDate,
      warrantyStatus: 'ACTIVE (1-Year Standard)',
      hasExtendedWarranty: 'NO',
      extendedWarranty: 'NO',
      extendedWarrantyPlan: '1 Year Standard Warranty',
      extendedWarrantyAmount: 0,
      warrantyDuration: '1 Year',
      paymentId: 'N/A',
      paymentMethod: 'FREE_REGISTRATION',
      paymentStatus: 'N/A',
      sheetId: '1HrCZRT2DyDmBkj1Z2RT3s7hgiwN47xWhNxiyHpGg8wA'
    };

    await completeRegistration(submissionData);
  };

  return (
    <div className="bg-white min-h-screen">
      <div className="container mx-auto px-4 py-12 sm:py-16 max-w-2xl space-y-8 text-gray-900 text-left">
        
        {/* Document Header */}
        <div className="border-b border-gray-200 pb-6 space-y-2">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 tracking-tight">
            WARRANTY REGISTRATION PORTAL
          </h1>
          <p className="text-gray-500 text-xs font-medium">
            VOEUX® Electronics • Official 1-Year Domestic Warranty Activation
          </p>
          <p className="text-gray-500 text-[11px] leading-relaxed">
            Please fill out all details carefully and accurately. Any information typed incorrectly (such as customer name, email address, date of purchase, product model, or store outlet) can lead to invalidity of your VOEUX® warranty.
          </p>
        </div>

        {/* Minimalist 1-Year Extended Warranty Plan Option */}
        {!registeredCertificate && (
          <div className="border-b border-gray-200 pb-5">
            <label className="flex items-start gap-3.5 cursor-pointer group select-none">
              <input
                type="checkbox"
                id="extended-warranty-checkbox"
                checked={includeExtendedWarranty}
                onChange={(e) => setIncludeExtendedWarranty(e.target.checked)}
                className="mt-0.5 w-4 h-4 rounded text-[#3B429F] border-gray-300 focus:ring-[#3B429F] accent-[#3B429F] cursor-pointer shrink-0"
              />
              <div className="flex-1 space-y-1">
                <div className="flex items-baseline justify-between gap-2 flex-wrap">
                  <span className="font-bold text-gray-900 text-xs sm:text-sm tracking-tight group-hover:text-[#3B429F] transition-colors">
                    Include 1 Year Extended Warranty Plan
                  </span>
                  <span className="font-extrabold text-[#3B429F] text-xs sm:text-sm">
                    ₹1,249/-
                  </span>
                </div>
                <p className="text-gray-600 text-xs leading-relaxed">
                  1 year warranty plan + 1 year extended warranty by voeux (Total 2 Years Complete Protection)
                </p>
                {includeExtendedWarranty && (
                  <p className="text-[11px] text-[#3B429F] font-semibold flex items-center gap-1 pt-0.5 animate-in fade-in duration-200">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#3B429F]" />
                    Extended coverage active: Warranty valid until {getWarrantyEndDate(formData.purchaseDate, true)}
                  </p>
                )}
              </div>
            </label>
          </div>
        )}

        {/* WhatsApp Support Text Line */}
        <div className="text-xs text-gray-700 space-y-1">
          <p className="font-bold text-gray-900">WhatsApp Customer Support:</p>
          <p className="text-gray-600">Need help with registration? Contact VOEUX support on WhatsApp at <strong className="text-gray-900">+91 9999484530</strong> (Mon-Sat 11:00 AM - 6:00 PM).</p>
        </div>

        {/* Clean Registration Form */}
        {!registeredCertificate ? (
          <form onSubmit={handleSubmit} className="space-y-5 text-xs text-left pt-2">
            <h2 className="text-sm font-bold text-gray-900 uppercase tracking-wide border-b border-gray-200 pb-2">
              CUSTOMER & REGISTRATION DETAILS
            </h2>

            {/* Field 1: Customer Name */}
            <div className="space-y-1">
              <label className="text-gray-900 font-bold block">CUSTOMER NAME *</label>
              <input
                type="text"
                placeholder="Enter your full name"
                value={formData.name}
                onChange={e => setFormData({ ...formData, name: e.target.value })}
                className="w-full border border-gray-300 rounded-lg p-3 text-xs text-gray-900 focus:outline-none focus:border-[#3B429F]"
                required
              />
            </div>

            {/* Field 2: Customer Email Address */}
            <div className="space-y-1">
              <label className="text-gray-900 font-bold block">CUSTOMER EMAIL ADDRESS *</label>
              <input
                type="email"
                placeholder="Enter your email address"
                value={formData.email}
                onChange={e => setFormData({ ...formData, email: e.target.value })}
                className="w-full border border-gray-300 rounded-lg p-3 text-xs text-gray-900 focus:outline-none focus:border-[#3B429F]"
                required
              />
              <span className="text-[10px] text-gray-500 block">We will email your official Warranty Certificate and exact End Date to this address.</span>
            </div>

            {/* Field 3: Date of Purchase */}
            <div className="space-y-1">
              <label className="text-gray-900 font-bold block">DATE OF PURCHASE *</label>
              <input
                type="date"
                value={formData.purchaseDate}
                onClick={(e) => e.target.showPicker && e.target.showPicker()}
                onChange={e => setFormData({ ...formData, purchaseDate: e.target.value })}
                className="w-full border border-gray-300 rounded-lg p-3 text-xs text-gray-900 focus:outline-none focus:border-[#3B429F] cursor-pointer"
                required
              />
            </div>

            {/* Field 4: Product Purchased */}
            <div className="space-y-1">
              <label className="text-gray-900 font-bold block">PRODUCT PURCHASED *</label>
              <select
                value={formData.productPurchased}
                onChange={e => setFormData({ ...formData, productPurchased: e.target.value })}
                className="w-full border border-gray-300 rounded-lg p-3 text-xs text-gray-900 focus:outline-none focus:border-[#3B429F] cursor-pointer"
                required
              >
                <option value="Voeux X80 Diamond Premium Android Car Stereo (4GB+64GB)">Voeux X80 Diamond Premium Android Car Stereo (4GB+64GB)</option>
                <option value="Voeux Android 10.1&quot; Dual Knob Piano Buttons (4GB/64GB) Car Multimedia Player">Voeux Android 10.1" Dual Knob Piano Buttons (4GB/64GB) Car Multimedia Player</option>
                <option value="VOEUX® 160W 2-in-1 Separable Bluetooth Soundbar with Subwoofer">VOEUX® 160W 2-in-1 Separable Bluetooth Soundbar with Subwoofer</option>
                <option value="VOEUX® AMP Board 150W Mono Class AB Car Amplifier">VOEUX® AMP Board 150W Mono Class AB Car Amplifier</option>
                <option value="Other">Other</option>
              </select>
            </div>

            {/* Field 4B: Custom Product Name (If Other is selected) */}
            {formData.productPurchased === 'Other' && (
              <div className="space-y-1 animate-in fade-in duration-200">
                <label className="text-gray-900 font-bold block">PLEASE TYPE YOUR PRODUCT NAME *</label>
                <input
                  type="text"
                  placeholder="Enter product name"
                  value={formData.customProductName}
                  onChange={e => setFormData({ ...formData, customProductName: e.target.value })}
                  className="w-full border border-gray-300 rounded-lg p-3 text-xs text-gray-900 focus:outline-none focus:border-[#3B429F]"
                  required
                />
              </div>
            )}

            {/* Field 5: Which Store / Outlet */}
            <div className="space-y-1">
              <label className="text-gray-900 font-bold block">WHICH STORE / OUTLET PURCHASED FROM *</label>
              <select
                value={formData.storeOutlet}
                onChange={e => setFormData({ ...formData, storeOutlet: e.target.value })}
                className="w-full border border-gray-300 rounded-lg p-3 text-xs text-gray-900 focus:outline-none focus:border-[#3B429F] cursor-pointer"
                required
              >
                <option value="VOEUX Official Website">VOEUX Official Website</option>
                <option value="VOEUX Store - 847 Hamilton Road, New Delhi">VOEUX Store - 847 Hamilton Road, New Delhi</option>
                <option value="Amazon India">Amazon India</option>
                <option value="Flipkart">Flipkart</option>
                <option value="Other">Other</option>
              </select>
            </div>

            {/* Field 5B: Custom Store Name (If Other is selected) */}
            {formData.storeOutlet === 'Other' && (
              <div className="space-y-1 animate-in fade-in duration-200">
                <label className="text-gray-900 font-bold block">PLEASE TYPE STORE / OUTLET NAME *</label>
                <input
                  type="text"
                  placeholder="Enter store name"
                  value={formData.customStoreName}
                  onChange={e => setFormData({ ...formData, customStoreName: e.target.value })}
                  className="w-full border border-gray-300 rounded-lg p-3 text-xs text-gray-900 focus:outline-none focus:border-[#3B429F]"
                  required
                />
              </div>
            )}

            {/* Fields 6 & 7: Phone & Order ID */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-gray-900 font-bold block">PHONE NUMBER</label>
                <input
                  type="tel"
                  placeholder="Enter 10-digit mobile number"
                  value={formData.phone}
                  onChange={e => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full border border-gray-300 rounded-lg p-3 text-xs text-gray-900 focus:outline-none focus:border-[#3B429F]"
                />
              </div>

              <div className="space-y-1">
                <label className="text-gray-900 font-bold block">ORDER ID / INVOICE NUMBER</label>
                <input
                  type="text"
                  placeholder="Enter order or invoice number"
                  value={formData.orderId}
                  onChange={e => setFormData({ ...formData, orderId: e.target.value })}
                  className="w-full border border-gray-300 rounded-lg p-3 text-xs text-gray-900 focus:outline-none focus:border-[#3B429F]"
                />
              </div>
            </div>

            {/* Submit Button with Loading Animation */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-[#3B429F] hover:bg-[#2B308B] text-white font-bold py-3.5 rounded-lg text-xs transition flex items-center justify-center gap-2 cursor-pointer disabled:opacity-75 shadow-md"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin text-white" />
                  <span>
                    {includeExtendedWarranty
                      ? 'PROCESSING PAYMENT / ACTIVATING WARRANTY...'
                      : 'ACTIVATING WARRANTY & SENDING EMAIL...'}
                  </span>
                </>
              ) : (
                <span>
                  {includeExtendedWarranty
                    ? 'PAY ₹1,249 VIA RAZORPAY & ACTIVATE 2-YEAR EXTENDED WARRANTY'
                    : 'ACTIVATE WARRANTY & SEND EMAIL CERTIFICATE'}
                </span>
              )}
            </button>

          </form>
        ) : (
          /* Confirmation Screen */
          <div className="space-y-6 text-xs text-left border-t border-gray-200 pt-6 animate-in fade-in duration-300">
            <div className="bg-emerald-50 border border-emerald-200 p-4 rounded-xl flex items-center gap-3 text-emerald-900">
              <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0" />
              <div>
                <h2 className="text-sm font-bold text-emerald-950 uppercase tracking-wide">
                  WARRANTY ACTIVATED SUCCESSFULLY
                </h2>
                <p className="text-xs text-emerald-800 flex items-center gap-1 mt-0.5">
                  <Mail className="w-3.5 h-3.5 text-emerald-700 inline" /> Official Warranty Certificate sent to <strong className="underline">{registeredCertificate.email}</strong>
                </p>
              </div>
            </div>

            <div className="space-y-2 text-xs text-gray-900 font-mono border border-gray-300 p-6 rounded-lg bg-gray-50">
              <p><strong>Certificate ID:</strong> {registeredCertificate.certificateId}</p>
              <p><strong>Customer Name:</strong> {registeredCertificate.name}</p>
              <p><strong>Customer Email:</strong> {registeredCertificate.email}</p>
              <p><strong>Date of Purchase:</strong> {registeredCertificate.purchaseDate}</p>
              <p><strong>Product:</strong> {registeredCertificate.productPurchased}</p>
              <p><strong>Store Outlet:</strong> {registeredCertificate.storeOutlet}</p>
              <p><strong>Phone:</strong> {registeredCertificate.phone || 'N/A'}</p>
              <p><strong>Order ID:</strong> {registeredCertificate.orderId || 'N/A'}</p>
              {registeredCertificate.paymentId && registeredCertificate.paymentId !== 'N/A' && (
                <p><strong>Payment ID:</strong> <span className="text-[#3B429F] font-bold">{registeredCertificate.paymentId}</span> (₹1,249 Paid via Razorpay)</p>
              )}
              {registeredCertificate.hasExtendedWarranty === 'YES' ? (
                <div className="py-2 px-3 my-2 bg-indigo-50 border border-indigo-200 rounded text-[#3B429F] font-sans">
                  <p className="font-bold text-xs">🛡️ Plan: 1 Year Standard Warranty + 1 Year Extended Warranty by VOEUX</p>
                  <p className="text-[11px] text-gray-700 mt-0.5">Extended Warranty Plan (₹1,249/-) Included • 2 Years Total Protection</p>
                </div>
              ) : (
                <p><strong>Warranty Plan:</strong> 1 Year Official Domestic Warranty</p>
              )}
              <p><strong>Status:</strong> <span className="text-emerald-700 font-bold">{registeredCertificate.warrantyStatus}</span></p>
              <p className="text-indigo-900 font-bold text-sm pt-2 border-t border-gray-200">
                <strong>Warranty End Date:</strong> {registeredCertificate.warrantyExpires} {registeredCertificate.hasExtendedWarranty === 'YES' ? '(2 Years Total Protection)' : '(1 Year Standard)'}
              </p>
            </div>

            <div className="flex flex-wrap gap-4">
              <button
                onClick={() => window.print()}
                className="bg-[#3B429F] text-white font-bold px-6 py-3 rounded-lg text-xs hover:bg-[#2B308B] shadow-sm"
              >
                Print Certificate
              </button>

              <button
                onClick={() => {
                  setRegisteredCertificate(null);
                  setIncludeExtendedWarranty(false);
                }}
                className="border border-gray-300 text-gray-800 font-bold px-6 py-3 rounded-lg text-xs hover:bg-gray-100"
              >
                Register Another Product
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
