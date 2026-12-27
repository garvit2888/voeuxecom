import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import { PRODUCTS } from '../data/products';
import { fetchLiveFlipkartPrice } from '../utils/flipkartPriceScraper';
import { isEoySaleActive, isEoyEligibleProduct, isProductOutOfStock, getEoySalePhase } from '../utils/eoySale';

const ShopContext = createContext();

// Helper to construct isolated cart storage keys per authenticated user account or guest session
const getUserCartKey = (u) => {
  if (u && (u.email || u.phone)) {
    const id = (u.email || u.phone).toLowerCase().trim().replace(/[^a-z0-9_@.-]/g, '_');
    return `voeux_cart_${id}`;
  }
  return 'voeux_guest_cart';
};

export const ShopProvider = ({ children }) => {
  // User state declared first to prevent TDZ ReferenceError in dependent hooks and effects
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem('voeux_user') || sessionStorage.getItem('voeux_user');
      if (!saved || saved === 'undefined' || saved === 'null') return null;
      return JSON.parse(saved);
    } catch(e) { return null; }
  });

  // Always keep user state in sync with both localStorage and sessionStorage
  useEffect(() => {
    if (user) {
      try {
        localStorage.setItem('voeux_user', JSON.stringify(user));
        sessionStorage.setItem('voeux_user', JSON.stringify(user));
      } catch (e) {}
    }
  }, [user]);

  // Helper to parse page name & product ID from clean SEO pathname OR legacy URL hash
  const parseRouteFromLocation = () => {
    const searchParams = new URLSearchParams(window.location.search);
    if (searchParams.has('shelfId') || searchParams.get('page') === 'inventory-qr') {
      return { page: 'inventory-qr', productId: null };
    }

    const hash = (window.location.hash || '').replace('#', '').trim();
    if (hash) {
      if (hash.startsWith('product-detail')) {
        const pid = new URLSearchParams(hash.split('?')[1] || '').get('id');
        return { page: 'product-detail', productId: pid };
      }
      if (hash.startsWith('virtual-fit')) {
        const pid = new URLSearchParams(hash.split('?')[1] || '').get('id');
        return { page: 'virtual-fit', productId: pid };
      }
      if (hash.startsWith('inventory-qr') || hash.startsWith('warehouse-qr') || hash.startsWith('qr-inventory')) {
        return { page: 'inventory-qr', productId: null };
      }
      return { page: hash, productId: null };
    }

    const path = (window.location.pathname || '/').replace(/^\/+|\/+$/g, '').trim();
    if (!path) return { page: 'home', productId: null };

    if (path.startsWith('product/')) {
      const pid = decodeURIComponent(path.slice('product/'.length).split('/')[0]);
      return { page: 'product-detail', productId: pid };
    }
    if (path === 'virtual-fit') {
      return { page: 'virtual-fit', productId: searchParams.get('id') };
    }
    return { page: path, productId: null };
  };

  const getPageFromHash = () => parseRouteFromLocation().page;

  const [virtualFitProduct, setVirtualFitProduct] = useState(() => {
    try {
      const route = parseRouteFromLocation();
      if (route.page === 'virtual-fit' && route.productId) {
        const found = PRODUCTS.find(p => p.id === route.productId);
        if (found) return found;
      }
    } catch (e) {}
    return PRODUCTS.find(p => p.id === 'voeux-x80-dual-knob') || PRODUCTS[0];
  });

  const [selectedProductModal, _setSelectedProductModal] = useState(() => {
    // Restore product page on reload from clean /product/<id> URL or legacy #product-detail?id=...
    try {
      const route = parseRouteFromLocation();
      if (route.page === 'product-detail' && route.productId) {
        const found = PRODUCTS.find(p => p.id === route.productId);
        if (found) return found;
      }
    } catch(e) {}
    return null;
  });
  const [productsList, setProductsList] = useState(PRODUCTS);

  useEffect(() => {
    try {
      (PRODUCTS || []).forEach(async (p) => {
        if (p && p.flipkartUrl) {
          try {
            const live = await fetchLiveFlipkartPrice(p.flipkartUrl);
            if (live && live.price) {
              setProductsList(prev => (prev || []).map(item =>
                item && item.id === p.id ? { ...item, price: live.price, originalPrice: live.originalPrice || item.originalPrice } : item
              ));
            }
          } catch (err) {}
        }
      });
    } catch (e) {}
  }, []);

  const [activePage, _setActivePageState] = useState(() => getPageFromHash());
  const [pageTransitionKey, setPageTransitionKey] = useState(0);

  const setActivePage = (page, skipHistory = false) => {
    _setActivePageState(page);
    if (page !== 'product-detail') {
      _setSelectedProductModal(null);
    }
    setPageTransitionKey(prev => prev + 1);
    if (!skipHistory) {
      if (page === 'home') {
        window.history.pushState({ page }, '', '/');
      } else {
        window.history.pushState({ page }, '', `/${page}`);
      }
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openVirtualFit = (product) => {
    if (product) {
      setVirtualFitProduct(product);
    }
    _setSelectedProductModal(null);
    _setActivePageState('virtual-fit');
    setPageTransitionKey(prev => prev + 1);
    const pid = product?.id || virtualFitProduct?.id || 'voeux-x80-dual-knob';
    window.history.pushState({ page: 'virtual-fit', productId: pid }, '', `/virtual-fit?id=${pid}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Sync state when user presses browser Back or Forward buttons
  useEffect(() => {
    const handlePopState = (event) => {
      const route = parseRouteFromLocation();
      let targetPage = event.state?.page || route.page || 'home';
      if (targetPage.startsWith('product-detail')) {
        targetPage = 'product-detail';
        const pid = route.productId || event.state?.productId;
        if (pid) {
          const found = PRODUCTS.find(p => p.id === pid);
          if (found) _setSelectedProductModal(found);
        }
      } else {
        _setSelectedProductModal(null);
      }

      if (targetPage === 'virtual-fit') {
        const pid = route.productId || event.state?.productId;
        if (pid) {
          const found = PRODUCTS.find(p => p.id === pid);
          if (found) setVirtualFitProduct(found);
        }
      }

      _setActivePageState(targetPage);
      setPageTransitionKey(prev => prev + 1);
      window.scrollTo(0, 0);
    };

    window.addEventListener('popstate', handlePopState);
    window.addEventListener('hashchange', handlePopState);

    return () => {
      window.removeEventListener('popstate', handlePopState);
      window.removeEventListener('hashchange', handlePopState);
    };
  }, []);

  // Guarantee window scroll resets to top (0, 0) whenever activePage changes
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [activePage]);

  const [recentlyViewed, setRecentlyViewed] = useState(() => {
    try {
      const saved = localStorage.getItem('voeux_recently_viewed');
      return saved ? JSON.parse(saved) : [];
    } catch (e) { return []; }
  });

  const setSelectedProductModal = (product) => {
    const current = productsList.find(p => p.id === product?.id) || product;
    _setSelectedProductModal(current);
    if (product) {
      _setActivePageState('product-detail');
      setPageTransitionKey(prev => prev + 1);
      window.history.pushState({ page: 'product-detail', productId: product.id }, '', `/product/${product.id}`);
      window.scrollTo({ top: 0, behavior: 'smooth' });

      // Add to recently viewed list
      setRecentlyViewed(prev => {
        const filtered = (prev || []).filter(p => p && p.id !== product.id);
        const updated = [current, ...filtered].slice(0, 6);
        try { localStorage.setItem('voeux_recently_viewed', JSON.stringify(updated)); } catch(e){}
        return updated;
      });
    }
  };
  // Cart: persisted to localStorage so it survives page reloads per account
  const [cart, setCart] = useState(() => {
    try {
      const key = getUserCartKey(user);
      const saved = localStorage.getItem(key);
      if (saved && saved !== 'undefined') {
        const parsed = JSON.parse(saved);
        return Array.isArray(parsed) ? parsed : [];
      }
      return [];
    } catch(e) { return []; }
  });
  const [wishlist, setWishlist] = useState([]);
  const [compareList, setCompareList] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  // cartStep: controls which step the CartDrawer starts on ('cart' | 'checkout')
  // Used by buyNowCheckout to jump straight to checkout
  const [cartStep, setCartStep] = useState('cart');
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isCompareOpen, setIsCompareOpen] = useState(false);
  const [isCarSelectorOpen, setIsCarSelectorOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [toasts, setToasts] = useState([]);
  const [selectedCar, setSelectedCar] = useState({ make: 'Hyundai', model: 'Creta', year: '2022' });
  // Cart celebration — flipped true briefly when any item is added to cart
  const [cartAnimating, setCartAnimating] = useState(false);
  const [lastAddedProduct, setLastAddedProduct] = useState(null);

  // Persist cart to user-scoped localStorage key whenever cart or user changes
  useEffect(() => {
    const key = getUserCartKey(user);
    try { localStorage.setItem(key, JSON.stringify(cart)); } catch(e) {}
  }, [cart, user]);

  // Sync cart state when user session changes (login / register / logout)
  useEffect(() => {
    const key = getUserCartKey(user);
    try {
      const saved = localStorage.getItem(key);
      if (saved && saved !== 'undefined') {
        const parsed = JSON.parse(saved);
        setCart(Array.isArray(parsed) ? parsed : []);
      } else {
        setCart([]);
      }
    } catch(e) {
      setCart([]);
    }
  }, [user?.email, user?.phone]);



  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const addToast = (message, type = 'info') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 3000);
  };

  const addToCart = (product, quantity = 1) => {
    if (isProductOutOfStock(product)) {
      addToast('This item is currently out of stock.', 'warning');
      return false;
    }
    if (!user) {
      addToast('Please sign in or create an account to add items to your cart.', 'warning');
      setIsAuthModalOpen(true);
      return false;
    }
    setCart(prev => {
      const existing = prev.find(item => item.product.id === product.id);
      if (existing) {
        return prev.map(item =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { product, quantity, car: selectedCar }];
    });
    // Trigger celebration animation
    setLastAddedProduct(product);
    setCartAnimating(true);
    setTimeout(() => { setCartAnimating(false); }, 900);
    setTimeout(() => { setLastAddedProduct(null); }, 4000);
    return true;
  };

  const removeFromCart = (productId) => {
    setCart(prev => prev.filter(item => item.product.id !== productId));
    addToast('Item removed from cart', 'info');
  };

  const updateCartQuantity = (productId, delta) => {
    setCart(prev =>
      prev
        .map(item => {
          if (item.product.id === productId) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean)
    );
  };

  const toggleWishlist = (product) => {
    setWishlist(prev => {
      const exists = prev.some(item => item.id === product.id);
      if (exists) {
        addToast(`Removed from Wishlist`, 'info');
        return prev.filter(item => item.id !== product.id);
      } else {
        addToast(`Added "${product.name}" to Wishlist!`, 'success');
        return [...prev, product];
      }
    });
  };

  const toggleCompare = (product) => {
    setCompareList(prev => {
      const exists = prev.some(item => item.id === product.id);
      if (exists) {
        addToast(`Removed from Compare`, 'info');
        return prev.filter(item => item.id !== product.id);
      } else {
        if (prev.length >= 4) {
          addToast(`You can compare up to 4 products maximum`, 'warning');
          return prev;
        }
        addToast(`Added "${product.name}" to Compare list!`, 'success');
        return [...prev, product];
      }
    });
  };

  const navigateTo = (page, product = null) => {
    setActivePage(page);
    if (product) {
      setSelectedProductModal(product);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Buy Now: adds product to cart (persisted) AND opens checkout directly.
  // Item stays in cart even if user abandons the checkout.
  const buyNowCheckout = (product) => {
    if (isProductOutOfStock(product)) {
      addToast('This item is currently out of stock.', 'warning');
      return false;
    }
    if (!user) {
      addToast('Please sign in or create an account to proceed with checkout.', 'warning');
      setIsAuthModalOpen(true);
      return false;
    }
    setCart(prev => {
      const existing = prev.find(item => item.product.id === product.id);
      if (existing) return prev; // already in cart, don't duplicate
      return [...prev, { product, quantity: 1, car: selectedCar }];
    });
    addToast(`Added to cart — proceeding to checkout`, 'success');
    setCartStep('checkout');
    setIsCartOpen(true);
    return true;
  };

  const cartTotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);



  const [orders, setOrders] = useState(() => {
    try {
      const saved = localStorage.getItem('voeux_orders');
      if (!saved || saved === 'undefined') return [];
      const parsed = JSON.parse(saved);
      return Array.isArray(parsed) ? parsed : [];
    } catch(e) { return []; }
  });

  // Fetch Live Orders from Firebase RTDB for the logged-in user
  const fetchLiveUserOrders = async (currentUser) => {
    if (!currentUser || (!currentUser.email && !currentUser.phone)) return;
    try {
      const res = await fetch('https://voeux-warehouse-default-rtdb.firebaseio.com/orders.json');
      if (res.ok) {
        const data = await res.json();
        if (data) {
          const allOrders = Object.values(data);
          const userEmailClean = (currentUser.email || '').toLowerCase().trim();
          const userPhoneClean = (currentUser.phone || '').replace(/\D/g, '');

          const matchedOrders = allOrders.filter(ord => {
            if (!ord) return false;
            const ordEmail = (ord.userEmail || ord.shippingAddress?.email || '').toLowerCase().trim();
            const ordPhone = (ord.userPhone || ord.shippingAddress?.phone || ord.shippingAddress?.mobile || '').replace(/\D/g, '');
            const emailMatch = userEmailClean && ordEmail === userEmailClean;
            const phoneMatch = userPhoneClean && userPhoneClean.length >= 10 && ordPhone === userPhoneClean;
            return emailMatch || phoneMatch;
          });

          matchedOrders.sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0));

          const map = new Map();
          matchedOrders.forEach(o => { if (o && o.id) map.set(o.id, o); });
          orders.forEach(o => { if (o && o.id) map.set(o.id, o); });
          const combined = Array.from(map.values());
          combined.sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0));

          setOrders(combined);
          try { localStorage.setItem('voeux_orders', JSON.stringify(combined)); } catch(e){}
        }
      }
    } catch (err) {
      console.error('Failed to fetch live user orders:', err);
    }
  };

  // Sync user orders from Firebase whenever user mounts/logs in
  useEffect(() => {
    if (user) {
      fetchLiveUserOrders(user);
    }
  }, [user?.email, user?.phone]);

  // Helper to isolate VOEUX Cash per user account
  const getUserCashKey = (u) => {
    if (u && (u.email || u.phone)) {
      const id = (u.email || u.phone).toLowerCase().trim().replace(/[^a-z0-9_@.-]/g, '_');
      return `voeux_cash_${id}`;
    }
    return null;
  };

  // VOEUX Cash State & Redemption System (1 Point = ₹1)
  const [isVoeuxCashApplied, setIsVoeuxCashApplied] = useState(false);

  const voeuxCashBalance = useMemo(() => {
    if (!user) return 0;

    // 1. Check account-specific localStorage key
    const cashKey = getUserCashKey(user);
    if (cashKey) {
      try {
        const savedCash = localStorage.getItem(cashKey);
        if (savedCash !== null && savedCash !== undefined && !isNaN(Number(savedCash))) {
          return Number(savedCash);
        }
      } catch(e) {}
    }

    // 2. Check user object voeuxCash
    if (typeof user.voeuxCash === 'number' && !isNaN(user.voeuxCash)) {
      return user.voeuxCash;
    }

    // 3. Registered user initial balance
    return 0;
  }, [user, user?.email, user?.phone, user?.voeuxCash]);

  // Auto-reset applied VOEUX cash state whenever user logs out or switches accounts
  useEffect(() => {
    setIsVoeuxCashApplied(false);
  }, [user?.email, user?.phone]);

  const toggleVoeuxCash = () => {
    if (!user) {
      addToast('Please sign in to redeem your VOEUX Cash points.', 'warning');
      setIsAuthModalOpen(true);
      return;
    }
    if (voeuxCashBalance < 150) {
      addToast(`Minimum 150 VOEUX Cash points required to redeem at checkout. (Current Balance: ${voeuxCashBalance} points)`, 'warning');
      return;
    }
    setIsVoeuxCashApplied(prev => !prev);
    if (!isVoeuxCashApplied) {
      addToast(`VOEUX Cash applied! ₹${voeuxCashBalance} discount added to checkout.`, 'success');
    } else {
      addToast('VOEUX Cash removed.', 'info');
    }
  };

  const APPS_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbxJ8McdwGLCM2q9-lcSoDA22F7U0leONZ8ryBYKZ8kCPGYxbb-KqL7jVzYhC2IHiF-nmw/exec';

  // 1. Auto Restore Abandoned Cart & Auto Sign-In from Deep Link (#restore-cart=<token>)
  useEffect(() => {
    const restoreCartFromHash = async () => {
      try {
        const fullUrl = window.location.href;
        if (fullUrl.includes('restore-cart=') || fullUrl.includes('restore=')) {
          let token = '';
          if (fullUrl.includes('restore-cart=')) {
            token = fullUrl.split('restore-cart=')[1].split('&')[0];
          } else if (fullUrl.includes('restore=')) {
            token = fullUrl.split('restore=')[1].split('&')[0];
          }
          token = decodeURIComponent(token).trim();

          if (token) {
            const res = await fetch(`https://voeux-warehouse-default-rtdb.firebaseio.com/abandoned_carts/${token}.json`);
            if (res.ok) {
              const sessionData = await res.json();
              if (sessionData && sessionData.cart && Array.isArray(sessionData.cart) && sessionData.cart.length > 0) {
                setCart(sessionData.cart);
                let restoredUser = null;
                if (sessionData.userEmail) {
                  restoredUser = {
                    name: sessionData.userName || sessionData.userEmail.split('@')[0],
                    email: sessionData.userEmail,
                    phone: sessionData.userPhone || '9999999999'
                  };
                  setUser(restoredUser);
                  try { localStorage.setItem('voeux_user', JSON.stringify(restoredUser)); } catch(e){}
                }
                const cartKey = getUserCartKey(restoredUser || user);
                try { localStorage.setItem(cartKey, JSON.stringify(sessionData.cart)); } catch(e){}

                setCartStep('checkout');
                setIsCartOpen(true);
                addToast('🎉 Welcome back! Your saved items and account have been restored.', 'success');
              }
            }
          }
        }
      } catch (err) {}
    };
    restoreCartFromHash();
  }, []);

  // 2. Track & Sync Abandoned Cart Session to Firebase
  useEffect(() => {
    if (!cart || cart.length === 0) return;
    const userEmail = user?.email || localStorage.getItem('voeux_checkout_email');
    if (!userEmail) return;
    const userName = user?.name || userEmail.split('@')[0];
    const userPhone = user?.phone || '';
    let sessionId = localStorage.getItem('voeux_current_abandoned_cart_id');
    if (!sessionId) {
      sessionId = `AC-${Date.now()}-${Math.floor(1000 + Math.random() * 9000)}`;
      localStorage.setItem('voeux_current_abandoned_cart_id', sessionId);
    }
    const recoveryUrl = `${window.location.origin}/#restore-cart=${sessionId}`;
    const cartSession = {
      id: sessionId, userEmail, userName, userPhone, cart,
      timestamp: Date.now(), status: 'PENDING', emailSent: false, recoveryUrl
    };
    localStorage.setItem('voeux_current_abandoned_cart_data', JSON.stringify(cartSession));
    try {
      fetch(`https://voeux-warehouse-default-rtdb.firebaseio.com/abandoned_carts/${sessionId}.json`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(cartSession)
      });
    } catch (e) {}
  }, [cart, user]);

  // 3. 1-Hour Timer Check — Sends Automated Email if cart abandoned > 1 hour
  useEffect(() => {
    const checkAndDispatch = async () => {
      try {
        const raw = localStorage.getItem('voeux_current_abandoned_cart_data');
        if (!raw) return;
        const session = JSON.parse(raw);
        if (!session || session.status !== 'PENDING' || session.emailSent) return;
        const ageMs = Date.now() - (session.timestamp || 0);
        if (ageMs >= 3600000 && session.userEmail) {
          try {
            fetch(APPS_SCRIPT_URL, {
              method: 'POST',
              headers: { 'Content-Type': 'text/plain' },
              body: JSON.stringify({ action: 'abandoned_cart_email', cartSession: session })
            });
            fetch(`https://voeux-warehouse-default-rtdb.firebaseio.com/abandoned_carts/${session.id}/emailSent.json`, {
              method: 'PUT',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify(true)
            });
          } catch(e){}
          session.emailSent = true;
          localStorage.setItem('voeux_current_abandoned_cart_data', JSON.stringify(session));
        }
      } catch (e) {}
    };
    const interval = setInterval(checkAndDispatch, 60000);
    return () => clearInterval(interval);
  }, []);

  const [usedVouchers, setUsedVouchers] = useState(() => {
    try {
      const saved = localStorage.getItem('voeux_used_vouchers');
      if (!saved || saved === 'undefined') return [];
      const parsed = JSON.parse(saved);
      return Array.isArray(parsed) ? parsed : [];
    } catch(e) { return []; }
  });

  // Helper to isolate used promo codes per user account
  const getUserUsedPromosKey = (u, email, phone) => {
    const id = (u?.email || u?.phone || email || phone || 'guest').toLowerCase().trim().replace(/[^a-z0-9_@.-]/g, '_');
    return `voeux_used_promos_${id}`;
  };

  const verifyAndApplyVoucher = async (inputCode) => {
    const code = (inputCode || '').trim().toUpperCase();

    if (!code) {
      throw new Error('Please enter a coupon or referral voucher code.');
    }

    const currentEmail = (user?.email || '').toLowerCase().trim();
    const currentPhone = (user?.phone || '').replace(/\D/g, '');
    const accountId = currentEmail || currentPhone || '';

    // 1. Account-specific check: Ensure code has not been used by this account
    if (accountId) {
      const userPromosKey = getUserUsedPromosKey(user, currentEmail, currentPhone);
      let localUsed = [];
      try {
        const saved = localStorage.getItem(userPromosKey);
        if (saved) localUsed = JSON.parse(saved);
      } catch(e) {}

      if (localUsed.includes(code)) {
        throw new Error(`Coupon code "${code}" has already been used on your account.`);
      }

      // Check Firebase cloud DB for account-specific used promo codes
      if (currentEmail) {
        const userKey = currentEmail.replace(/[.#$\[\]]/g, '_');
        try {
          const promoRes = await fetch(`https://voeux-warehouse-default-rtdb.firebaseio.com/user_used_promos/${userKey}/${code}.json`);
          const cloudPromoRecord = await promoRes.json();
          if (cloudPromoRecord) {
            if (!localUsed.includes(code)) {
              localUsed.push(code);
              try { localStorage.setItem(userPromosKey, JSON.stringify(localUsed)); } catch(e){}
            }
            throw new Error(`Coupon code "${code}" has already been used on your account.`);
          }
        } catch(err) {
          if (err.message && err.message.includes('already been used')) throw err;
        }
      }

      // Check past orders of this account
      const hasUsedInOrders = (orders || []).some(ord => {
        const emailMatch = currentEmail && (ord.userEmail || ord.shippingAddress?.email || '').toLowerCase().trim() === currentEmail;
        const phoneMatch = currentPhone && (ord.userPhone || ord.shippingAddress?.phone || '').replace(/\D/g, '') === currentPhone;
        const codeMatch = (ord.appliedVoucherCode || ord.referral?.rewardVoucherCode) === code;
        return (emailMatch || phoneMatch) && codeMatch;
      });

      if (hasUsedInOrders) {
        throw new Error(`Coupon code "${code}" has already been used on a previous order with your account.`);
      }
    }

    // 2. End of Year Sale Promo Code (10% OFF on Android Players, Underseat Subwoofer, Soundbar & 6"/6.5" Car Speakers)
    if (code === 'VOEUXEOY10') {
      const phase = getEoySalePhase();
      if (phase !== 'eoy10') {
        if (phase === 'eoy15') {
          throw new Error('Code "VOEUXEOY10" ended at midnight — use code "VOEUXEOY15" today (28th Dec) for 15% OFF!');
        }
        throw new Error('The VOEUX End of Year Sale (code "VOEUXEOY10") has ended.');
      }
      const eligibleSubtotal = (cart || []).reduce((sum, item) => {
        if (item && item.product && isEoyEligibleProduct(item.product)) {
          return sum + Number(item.product.price || 0) * Number(item.quantity || 1);
        }
        return sum;
      }, 0);
      if (eligibleSubtotal <= 0) {
        throw new Error('Code "VOEUXEOY10" is valid on Car Android Players, Soundbars, Underseat Subwoofers, Car Speakers, and Combo Bundles.');
      }
      return { valid: true, type: 'PROMO', discountAmount: Math.round(eligibleSubtotal * 0.10), code };
    }

    if (code === 'VOEUXEOY15') {
      const phase = getEoySalePhase();
      if (phase !== 'eoy15') {
        if (phase === 'eoy10') {
          throw new Error('Code "VOEUXEOY15" (15% OFF) starts tonight at 12:00 AM Midnight (28th Dec). Till midnight, use code "VOEUXEOY10" for 10% OFF!');
        }
        throw new Error('The VOEUX 28th December Sale (code "VOEUXEOY15") has ended.');
      }
      const eligibleSubtotal = (cart || []).reduce((sum, item) => {
        if (item && item.product && isEoyEligibleProduct(item.product)) {
          return sum + Number(item.product.price || 0) * Number(item.quantity || 1);
        }
        return sum;
      }, 0);
      if (eligibleSubtotal <= 0) {
        throw new Error('Code "VOEUXEOY15" is valid on Car Android Players, Soundbars, Underseat Subwoofers, Car Speakers, and Combo Bundles.');
      }
      return { valid: true, type: 'PROMO', discountAmount: Math.round(eligibleSubtotal * 0.15), code };
    }

    // 3. Standard Static Promo Codes (Universal — 1 use per account)
    if (code === 'VOEUX5') {
      return { valid: true, type: 'PROMO', discountAmount: Math.round(cartTotal * 0.05), code };
    }
    if (code === 'VOEUX500' || code === 'GARVIT500') {
      return { valid: true, type: 'PROMO', discountAmount: 500, code };
    }

    // 3. Dynamic Single-Use Referral Vouchers Check
    if (usedVouchers.includes(code)) {
      throw new Error(`Referral voucher "${code}" has already been redeemed and cannot be used again.`);
    }

    // 3. Specific Referral Voucher Lookup & Account Verification
    let voucherRecord = null;

    // A. Check Firebase /valid_vouchers/${code}.json
    try {
      const vRes = await fetch(`https://voeux-warehouse-default-rtdb.firebaseio.com/valid_vouchers/${code}.json`);
      if (vRes.ok) {
        const vData = await vRes.json();
        if (vData) voucherRecord = vData;
      }
    } catch(e) {}

    // B. Check Firebase /orders.json to see if this reward voucher code was issued for a previous order
    if (!voucherRecord) {
      try {
        const oRes = await fetch('https://voeux-warehouse-default-rtdb.firebaseio.com/orders.json');
        if (oRes.ok) {
          const oData = await oRes.json();
          if (oData) {
            const allOrders = Object.values(oData);
            const foundOrder = allOrders.find(ord => ord?.referral?.rewardVoucherCode === code);
            if (foundOrder) {
              voucherRecord = {
                code: code,
                discountAmount: 500,
                assignedToEmail: foundOrder.userEmail || foundOrder.shippingAddress?.email,
                assignedToPhone: foundOrder.userPhone || foundOrder.shippingAddress?.phone,
                status: 'ACTIVE'
              };
            }
          }
        }
      } catch(e) {}
    }

    // C. Check local orders state
    if (!voucherRecord && orders && orders.length > 0) {
      const foundLocal = orders.find(ord => ord?.referral?.rewardVoucherCode === code);
      if (foundLocal) {
        voucherRecord = {
          code: code,
          discountAmount: 500,
          assignedToEmail: foundLocal.userEmail || foundLocal.shippingAddress?.email,
          assignedToPhone: foundLocal.userPhone || foundLocal.shippingAddress?.phone,
          status: 'ACTIVE'
        };
      }
    }

    // If code is not found anywhere
    if (!voucherRecord) {
      throw new Error(`Invalid voucher code "${code}". Please check your email or account for your official referral code.`);
    }

    // Status check
    if (voucherRecord.status === 'REDEEMED') {
      throw new Error(`Referral voucher "${code}" has already been redeemed.`);
    }

    // Account Scoping Enforcement: Check if this specific voucher belongs to the logged in account
    const assignedEmail = (voucherRecord.assignedToEmail || '').toLowerCase().trim();
    const assignedPhone = (voucherRecord.assignedToPhone || '').replace(/\D/g, '');

    if (assignedEmail || (assignedPhone && assignedPhone.length >= 10)) {
      if (!user) {
        throw new Error(`This referral voucher (${code}) is assigned to ${assignedEmail || assignedPhone}. Please sign in to your account to redeem it.`);
      }

      const emailMatches = assignedEmail && currentEmail && assignedEmail === currentEmail;
      const phoneMatches = assignedPhone && assignedPhone.length >= 10 && currentPhone && currentPhone.length >= 10 && assignedPhone === currentPhone;

      if (!emailMatches && !phoneMatches) {
        throw new Error(`This referral voucher (${code}) belongs to another account (${assignedEmail || assignedPhone}) and cannot be used on this account.`);
      }
    }

    return {
      valid: true,
      type: 'REFERRAL_VOUCHER',
      discountAmount: voucherRecord.discountAmount || 500,
      code: code
    };
  };

  const loginUser = async (identifier, password) => {
    const inputClean = (identifier || '').trim().toLowerCase();
    const phoneClean = (identifier || '').replace(/\D/g, '');

    const usersRaw = localStorage.getItem('voeux_users_db') || '[]';
    let users = [];
    try { users = JSON.parse(usersRaw); } catch(e){}

    let found = users.find(u => {
      const emailMatches = u.email && u.email.trim().toLowerCase() === inputClean;
      const phoneMatches = phoneClean && phoneClean.length >= 10 && u.phone && u.phone.replace(/\D/g, '') === phoneClean;
      const passMatches = u.password === password;
      return (emailMatches || phoneMatches) && passMatches;
    });

    // Check remote Firebase registered database if not found locally
    if (!found) {
      try {
        const res = await fetch('https://voeux-warehouse-default-rtdb.firebaseio.com/users.json');
        if (res.ok) {
          const data = await res.json();
          if (data) {
            const firebaseUsers = Object.values(data);
            found = firebaseUsers.find(u => {
              const emailMatches = u.email && u.email.trim().toLowerCase() === inputClean;
              const phoneMatches = phoneClean && phoneClean.length >= 10 && u.phone && u.phone.replace(/\D/g, '') === phoneClean;
              const passMatches = u.password === password;
              return (emailMatches || phoneMatches) && passMatches;
            });
            if (found) {
              const existsLocally = users.some(u => u.email?.toLowerCase() === found.email?.toLowerCase());
              if (!existsLocally) {
                users.push(found);
                localStorage.setItem('voeux_users_db', JSON.stringify(users));
              }
            }
          }
        }
      } catch (err) {}
    }

    if (!found) {
      throw new Error('No registered account found with these credentials. Please check your details or create a new account.');
    }

    setUser(found);
    setIsVoeuxCashApplied(false);
    localStorage.setItem('voeux_user', JSON.stringify(found));
    try { sessionStorage.setItem('voeux_user', JSON.stringify(found)); } catch(e){}

    // Fetch user's live VOEUX Cash from account-specific key or Firebase
    const cashKey = getUserCashKey(found);
    if (cashKey && found.email) {
      try {
        const userKey = found.email.replace(/[.#$\[\]]/g, '_');
        fetch(`https://voeux-warehouse-default-rtdb.firebaseio.com/users_cash/${userKey}.json`)
          .then(res => res.json())
          .then(data => {
            if (data && typeof data.voeuxCash === 'number') {
              localStorage.setItem(cashKey, data.voeuxCash.toString());
              setUser(prev => prev ? { ...prev, voeuxCash: data.voeuxCash } : prev);
            }
          })
          .catch(() => {});
      } catch(e) {}
    }

    // Load the user's specific cart or set to empty array if none exists
    const userCartKey = getUserCartKey(found);
    try {
      const savedCart = localStorage.getItem(userCartKey);
      if (savedCart && savedCart !== 'undefined') {
        const parsed = JSON.parse(savedCart);
        setCart(Array.isArray(parsed) ? parsed : []);
      } else {
        setCart([]);
      }
    } catch(e) {
      setCart([]);
    }

    addToast(`Welcome back, ${found.name}!`, 'success');
    return found;
  };

  const registerUser = async (userData) => {
    const usersRaw = localStorage.getItem('voeux_users_db') || '[]';
    let users = [];
    try { users = JSON.parse(usersRaw); } catch(e){}

    const emailExists = users.some(u => u.email.toLowerCase() === userData.email.toLowerCase());
    if (emailExists) {
      throw new Error('An account with this email address already exists. Please sign in.');
    }

    const phoneExists = users.some(u => u.phone && u.phone.replace(/\D/g, '') === userData.phone.replace(/\D/g, ''));
    if (phoneExists) {
      throw new Error('This mobile number is already linked to another account. Please sign in.');
    }

    const starterCash = 0;
    const newUserData = { ...userData, voeuxCash: starterCash };

    users.push(newUserData);
    localStorage.setItem('voeux_users_db', JSON.stringify(users));
    setUser(newUserData);
    setIsVoeuxCashApplied(false);
    localStorage.setItem('voeux_user', JSON.stringify(newUserData));
    try { sessionStorage.setItem('voeux_user', JSON.stringify(newUserData)); } catch(e){}

    const newCashKey = getUserCashKey(newUserData);
    if (newCashKey) {
      try { localStorage.setItem(newCashKey, starterCash.toString()); } catch(e){}
    }

    // Brand new registered account ALWAYS starts with an empty cart
    const newCartKey = getUserCartKey(newUserData);
    setCart([]);
    try {
      localStorage.setItem(newCartKey, JSON.stringify([]));
    } catch(e) {}

    // Firebase Sync
    try {
      fetch('https://voeux-warehouse-default-rtdb.firebaseio.com/users.json', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newUserData)
      });
    } catch(e){}

    addToast(`Account created! Welcome ${newUserData.name}`, 'success');
    return newUserData;
  };

  const logoutUser = () => {
    setUser(null);
    setIsVoeuxCashApplied(false);
    setCart([]);
    try {
      localStorage.removeItem('voeux_user');
      sessionStorage.removeItem('voeux_user');
      localStorage.removeItem('voeux_cart');
      localStorage.removeItem('voeux_guest_cart');
    } catch(e) {}
    addToast('Signed out of account', 'info');
  };

  const resetUserPassword = async (identifier, newPassword) => {
    const inputClean = (identifier || '').trim().toLowerCase();
    const phoneClean = (identifier || '').replace(/\D/g, '');

    const usersRaw = localStorage.getItem('voeux_users_db') || '[]';
    let users = [];
    try { users = JSON.parse(usersRaw); } catch(e){}

    let userIdx = users.findIndex(u => {
      const emailMatches = u.email && u.email.trim().toLowerCase() === inputClean;
      const phoneMatches = phoneClean && phoneClean.length >= 10 && u.phone && u.phone.replace(/\D/g, '') === phoneClean;
      return emailMatches || phoneMatches;
    });

    let targetUser = userIdx > -1 ? users[userIdx] : null;
    let firebaseKey = null;

    try {
      const res = await fetch('https://voeux-warehouse-default-rtdb.firebaseio.com/users.json');
      if (res.ok) {
        const data = await res.json();
        if (data) {
          Object.entries(data).forEach(([key, u]) => {
            const emailMatches = u.email && u.email.trim().toLowerCase() === inputClean;
            const phoneMatches = phoneClean && phoneClean.length >= 10 && u.phone && u.phone.replace(/\D/g, '') === phoneClean;
            if (emailMatches || phoneMatches) {
              targetUser = u;
              firebaseKey = key;
            }
          });
        }
      }
    } catch(err) {}

    if (!targetUser) {
      throw new Error('No registered account found with this email address or mobile number.');
    }

    targetUser.password = newPassword;

    if (userIdx > -1) {
      users[userIdx].password = newPassword;
    } else {
      users.push(targetUser);
    }
    localStorage.setItem('voeux_users_db', JSON.stringify(users));

    const activeUserRaw = localStorage.getItem('voeux_user');
    if (activeUserRaw) {
      try {
        const activeUser = JSON.parse(activeUserRaw);
        if (activeUser.email?.toLowerCase() === targetUser.email?.toLowerCase()) {
          activeUser.password = newPassword;
          localStorage.setItem('voeux_user', JSON.stringify(activeUser));
          setUser(activeUser);
        }
      } catch(e) {}
    }

    try {
      if (firebaseKey) {
        fetch(`https://voeux-warehouse-default-rtdb.firebaseio.com/users/${firebaseKey}/password.json`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(newPassword)
        });
      } else {
        fetch('https://voeux-warehouse-default-rtdb.firebaseio.com/users.json', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(targetUser)
        });
      }
    } catch(e) {}

    if (targetUser.email) {
      try {
        fetch(APPS_SCRIPT_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'text/plain' },
          body: JSON.stringify({
            action: 'password_reset_email',
            userEmail: targetUser.email,
            userName: targetUser.name || 'Valued Customer'
          })
        });
      } catch(e) {}
    }

    addToast('Password updated successfully! Please sign in with your new password.', 'success');
    return targetUser;
  };


  const placeOrder = async (orderData) => {
    // Referral reward voucher is ONLY generated if user came via a referral link (?ref=...) or used a referral voucher
    const activeReferrer = sessionStorage.getItem('voeux_active_referrer');
    const isReferralOrder = Boolean(
      activeReferrer ||
      (orderData.appliedVoucherCode && orderData.appliedVoucherCode.trim().toUpperCase().startsWith('REF'))
    );
    const rewardVoucherCode = isReferralOrder ? ('REF500-' + Math.floor(100000 + Math.random() * 900000)) : null;

    const newOrder = {
      id: 'VX-' + Math.floor(100000 + Math.random() * 900000),
      createdAt: new Date().toISOString(),
      status: 'ORDER PLACED',
      items: cart.map(i => ({
        id: i.product.id,
        name: i.product.name,
        price: i.product.price,
        quantity: i.quantity,
        image: i.product.image,
        carMake: i.product.carMake,
        carModel: i.product.carModel,
        carYear: i.product.carYear,
        selectedVariant: i.product.selectedVariant
      })),
      totalAmount: orderData.totalAmount || cartTotal,
      shippingFee: orderData.shippingFee || 0,
      appliedVoucherCode: orderData.appliedVoucherCode || null,
      shippingAddress: orderData.shippingAddress,
      paymentMethod: orderData.paymentMethod || 'COD',
      paymentId: orderData.paymentId || 'N/A',
      userEmail: user?.email || orderData.shippingAddress?.email || 'guest@voeuxtechnologies.in',
      userPhone: user?.phone || orderData.shippingAddress?.phone || 'N/A',
      referral: {
        code: activeReferrer || orderData.appliedVoucherCode || null,
        discountApplied: orderData.discountAmount || 0,
        rewardVoucherCode: rewardVoucherCode
      }
    };

    // If a one-time voucher was used, mark it as REDEEMED permanently!
    if (orderData.appliedVoucherCode) {
      const codeUpper = orderData.appliedVoucherCode.trim().toUpperCase();
      const updatedUsed = Array.from(new Set([...usedVouchers, codeUpper]));
      setUsedVouchers(updatedUsed);
      try { localStorage.setItem('voeux_used_vouchers', JSON.stringify(updatedUsed)); } catch(e){}

      // Sync REDEEMED status to Firebase used_vouchers & valid_vouchers
      try {
        fetch(`https://voeux-warehouse-default-rtdb.firebaseio.com/used_vouchers/${codeUpper}.json`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            redeemedBy: newOrder.userEmail,
            orderId: newOrder.id,
            redeemedAt: new Date().toISOString()
          })
        });
        fetch(`https://voeux-warehouse-default-rtdb.firebaseio.com/valid_vouchers/${codeUpper}/status.json`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify('REDEEMED')
        });
      } catch(e){}
    }

    // Register newly generated reward voucher in Firebase valid_vouchers database
    if (rewardVoucherCode) {
      try {
        fetch(`https://voeux-warehouse-default-rtdb.firebaseio.com/valid_vouchers/${rewardVoucherCode}.json`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            code: rewardVoucherCode,
            discountAmount: 500,
            assignedToEmail: newOrder.userEmail,
            assignedToPhone: newOrder.userPhone,
            status: 'ACTIVE',
            createdAt: new Date().toISOString(),
            generatedByOrderId: newOrder.id
          })
        });
      } catch(e){}
    }

    const updatedOrders = [newOrder, ...orders];
    setOrders(updatedOrders);
    try { localStorage.setItem('voeux_orders', JSON.stringify(updatedOrders)); } catch(e){}

    // Firebase Orders Sync
    try {
      fetch('https://voeux-warehouse-default-rtdb.firebaseio.com/orders.json', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newOrder)
      });
    } catch(e){}

    // Apps Script Order Notification & Voucher Email & Google Sheet Sync
    try {
      fetch(APPS_SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'text/plain' },
        body: JSON.stringify({ action: 'new_order', order: newOrder })
      });
    } catch(e){}

    // Clear abandoned cart tracking session once order is placed
    const currentAbandonedId = localStorage.getItem('voeux_current_abandoned_cart_id');
    if (currentAbandonedId) {
      try {
        fetch(`https://voeux-warehouse-default-rtdb.firebaseio.com/abandoned_carts/${currentAbandonedId}/status.json`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify('COMPLETED')
        });
      } catch (e) {}
      localStorage.removeItem('voeux_current_abandoned_cart_id');
      localStorage.removeItem('voeux_current_abandoned_cart_data');
    }

    // Earn 5% cashback as VOEUX Cash points on every order placed
    const earnedCash = Math.max(10, Math.floor((newOrder.totalAmount || cartTotal) * 0.05));
    const redeemedCash = (isVoeuxCashApplied && user && voeuxCashBalance >= 150) ? Math.min(voeuxCashBalance, orderData.totalAmount || cartTotal) : 0;

    if (user) {
      const updatedCash = Math.max(0, voeuxCashBalance - redeemedCash + earnedCash);
      const updatedUser = { ...user, voeuxCash: updatedCash };
      setUser(updatedUser);
      try {
        localStorage.setItem('voeux_user', JSON.stringify(updatedUser));
        sessionStorage.setItem('voeux_user', JSON.stringify(updatedUser));
      } catch(e){}

      // Save to account-specific cash key
      const cashKey = getUserCashKey(updatedUser);
      if (cashKey) {
        try { localStorage.setItem(cashKey, updatedCash.toString()); } catch(e){}
      }

      // Update local voeux_users_db
      try {
        const usersRaw = localStorage.getItem('voeux_users_db') || '[]';
        let users = JSON.parse(usersRaw);
        if (Array.isArray(users)) {
          const idx = users.findIndex(u => 
            (u.email && updatedUser.email && u.email.toLowerCase() === updatedUser.email.toLowerCase()) ||
            (u.phone && updatedUser.phone && u.phone.replace(/\D/g, '') === updatedUser.phone.replace(/\D/g, ''))
          );
          if (idx > -1) {
            users[idx].voeuxCash = updatedCash;
            localStorage.setItem('voeux_users_db', JSON.stringify(users));
          }
        }
      } catch(e){}

      // Sync user VOEUX Cash to Firebase DB
      try {
        if (updatedUser.email) {
          const userKey = updatedUser.email.replace(/[.#$\[\]]/g, '_');
          fetch(`https://voeux-warehouse-default-rtdb.firebaseio.com/users_cash/${userKey}.json`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ voeuxCash: updatedCash, updatedAt: new Date().toISOString() })
          });
        }
      } catch(e){}
    }

    // Record applied promo code as used for this account
    if (newOrder.appliedVoucherCode) {
      const usedCode = newOrder.appliedVoucherCode.trim().toUpperCase();
      const userEmail = (user?.email || newOrder.shippingAddress?.email || '').toLowerCase().trim();
      const userPhone = (user?.phone || newOrder.shippingAddress?.phone || '').replace(/\D/g, '');

      // 1. Account local storage key
      const userPromosKey = getUserUsedPromosKey(user, userEmail, userPhone);
      try {
        const existing = JSON.parse(localStorage.getItem(userPromosKey) || '[]');
        if (!existing.includes(usedCode)) {
          existing.push(usedCode);
          localStorage.setItem(userPromosKey, JSON.stringify(existing));
        }
      } catch(e) {}

      // 2. Account Firebase DB
      if (userEmail) {
        try {
          const userKey = userEmail.replace(/[.#$\[\]]/g, '_');
          fetch(`https://voeux-warehouse-default-rtdb.firebaseio.com/user_used_promos/${userKey}/${usedCode}.json`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ code: usedCode, usedAt: new Date().toISOString(), orderId: newOrder.id })
          });
        } catch(e) {}
      }

      // 3. Global used vouchers list
      const updatedVouchers = Array.from(new Set([...usedVouchers, usedCode]));
      setUsedVouchers(updatedVouchers);
      try { localStorage.setItem('voeux_used_vouchers', JSON.stringify(updatedVouchers)); } catch(e){}

      try {
        fetch(`https://voeux-warehouse-default-rtdb.firebaseio.com/used_vouchers/${usedCode}.json`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ redeemedAt: new Date().toISOString(), orderId: newOrder.id })
        });
      } catch(e){}
    }

    setIsVoeuxCashApplied(false);

    setCart([]);
    try {
      const userCartKey = getUserCartKey(user);
      localStorage.setItem(userCartKey, JSON.stringify([]));
      localStorage.removeItem('voeux_cart');
      localStorage.removeItem('voeux_guest_cart');
    } catch(e) {}
    addToast(`Order #${newOrder.id} placed successfully! ${user ? `(+${earnedCash} VOEUX Cash earned)` : ''}`, 'success');
    return newOrder;
  };

  return (
    <ShopContext.Provider
      value={{
        activePage,
        setActivePage,
        selectedProductModal,
        setSelectedProductModal,
        recentlyViewed,
        productsList,
        cart,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        cartTotal,
        cartCount,
        wishlist,
        toggleWishlist,
        compareList,
        toggleCompare,
        isCartOpen,
        setIsCartOpen,
        isWishlistOpen,
        setIsWishlistOpen,
        isCompareOpen,
        setIsCompareOpen,
        isCarSelectorOpen,
        setIsCarSelectorOpen,
        selectedCar,
        setSelectedCar,
        isDarkMode,
        setIsDarkMode,
        searchQuery,
        setSearchQuery,
        toasts,
        addToast,
        user,
        loginUser,
        registerUser,
        logoutUser,
        resetUserPassword,
        orders,
        fetchLiveUserOrders,
        voeuxCashBalance,
        isVoeuxCashApplied,
        setIsVoeuxCashApplied,
        toggleVoeuxCash,
        placeOrder,
        isAuthModalOpen,
        setIsAuthModalOpen,
        verifyAndApplyVoucher,
        cartStep,
        setCartStep,
        buyNowCheckout,
        cartAnimating,
        lastAddedProduct,
        pageTransitionKey,
        virtualFitProduct,
        setVirtualFitProduct,
        openVirtualFit
      }}
    >
      {children}
    </ShopContext.Provider>
  );
};

export const useShop = () => useContext(ShopContext);
