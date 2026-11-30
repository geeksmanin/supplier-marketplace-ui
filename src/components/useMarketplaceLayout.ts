import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useMediaQuery, useToast, useAppVersion, registerNotificationConsumer } from '@geeksman/core-ui';
import { useCatalogue } from '@geeksman/catalogue';
import { useNotification } from '@geeksman/notification';
import { useAppConfig } from '../config';

const playNotificationSound = () => {
  try {
    const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
    if (audioCtx.state === 'suspended') audioCtx.resume();
    const now = audioCtx.currentTime;

    const osc1 = audioCtx.createOscillator();
    const gain1 = audioCtx.createGain();
    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(880, now);
    osc1.frequency.exponentialRampToValueAtTime(1200, now + 0.1);
    gain1.gain.setValueAtTime(0.15, now);
    gain1.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
    osc1.connect(gain1);
    gain1.connect(audioCtx.destination);
    osc1.start(now);
    osc1.stop(now + 0.25);

    const osc2 = audioCtx.createOscillator();
    const gain2 = audioCtx.createGain();
    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(1200, now + 0.08);
    gain2.gain.setValueAtTime(0.1, now + 0.08);
    gain2.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
    osc2.connect(gain2);
    gain2.connect(audioCtx.destination);
    osc2.start(now + 0.08);
    osc2.stop(now + 0.3);
  } catch (e) {
    console.error('Failed to play synthesized notification sound:', e);
  }
};

export function useMarketplaceLayoutAuth() {
  const { config, tenantCode: activeTenantCode } = useAppConfig();
  const [userId, setUserId] = useState('');
  const [tenantCode, setTenantCode] = useState(activeTenantCode);
  const [token, setToken] = useState<string | undefined>(undefined);

  useEffect(() => {
    const raw = localStorage.getItem('token');
    if (raw) {
      setToken(raw);
      try {
        const payload = JSON.parse(atob(raw.split('.')[1]));
        const uid = payload.user_id || payload.sub || payload.username || '';
        setUserId(String(uid));
        if (payload.tenant_code) setTenantCode(payload.tenant_code);
      } catch (e) {
        console.error('Failed to decode JWT for NotificationProvider:', e);
      }
    }
  }, []);

  const getNotificationBaseUrl = () => {
    if (typeof window !== 'undefined' && (window as any).runtimeConfig) {
      const rtConfig = (window as any).runtimeConfig;
      if (rtConfig.notificationApiBaseUrl) return `${rtConfig.notificationApiBaseUrl.replace(/\/$/, '')}/api/v1`;
      if (rtConfig.apiBaseUrl) return rtConfig.apiBaseUrl;
    }
    return config.notificationApiBaseUrl
      ? `${config.notificationApiBaseUrl.replace(/\/$/, '')}/api/v1`
      : config.apiBaseUrl;
  };

  return { userId, tenantCode, token, baseUrl: getNotificationBaseUrl() };
}

export function useMarketplaceLayoutInner() {
  const navigate = useNavigate();
  const location = useLocation();
  const currentPath = location.pathname;
  const { showToast } = useToast();
  const { fetchProducts } = useCatalogue({ limit: 1 });

  const isDesktop = useMediaQuery('(min-width: 1025px)');
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [userName, setUserName] = useState('MR. YUVARAJAN');
  const [searchQuery, setSearchQuery] = useState('');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [wishlistCount, setWishlistCount] = useState(0);
  const [enquiryCount, setEnquiryCount] = useState(0);
  const [enquiryTotal, setEnquiryTotal] = useState(0);
  const [orderCount, setOrderCount] = useState(0);
  const [orderTotal, setOrderTotal] = useState(0);
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [hideBottomNav, setHideBottomNav] = useState(() => {
    const hash = window.location.hash;
    return hash.startsWith('#/tickets') && (hash.includes('id=') || hash.includes('ticketId='));
  });
  const { uiVersion: appVersion, cacheId } = useAppVersion();
  const { unreadCount, markAllAsRead, unsubscribePush } = useNotification();

  useEffect(() => { setDrawerOpen(false); }, [location.pathname]);

  useEffect(() => {
    const handleHideNav = (e: Event) => setHideBottomNav((e as CustomEvent).detail);
    const handleOpenProfile = () => setShowProfileModal(true);
    const handleOpenNotifications = () => setDrawerOpen(true);
    window.addEventListener('customer-hide-bottom-nav', handleHideNav);
    window.addEventListener('customer-open-profile', handleOpenProfile);
    window.addEventListener('customer-open-notifications', handleOpenNotifications);
    return () => {
      window.removeEventListener('customer-hide-bottom-nav', handleHideNav);
      window.removeEventListener('customer-open-profile', handleOpenProfile);
      window.removeEventListener('customer-open-notifications', handleOpenNotifications);
    };
  }, []);

  useEffect(() => {
    return registerNotificationConsumer('*', (notif: any) => {
      if (notif?.type === 'silent_sync') return;
      playNotificationSound();
    });
  }, []);

  useEffect(() => {
    const updateCounts = () => {
      try {
        const wishlist = JSON.parse(localStorage.getItem('customer_wishlist') || '[]');
        setWishlistCount(wishlist.length);
        const enquiryCart = JSON.parse(localStorage.getItem('customer_enquiry_cart') || '[]');
        setEnquiryCount(enquiryCart.reduce((sum: number, item: any) => sum + (item.quantity || 0), 0));
        setEnquiryTotal(enquiryCart.reduce((sum: number, item: any) => sum + ((item.quantity || 0) * (item.price || 0)), 0));
        const orderCart = JSON.parse(localStorage.getItem('customer_order_cart') || '[]');
        setOrderCount(orderCart.reduce((sum: number, item: any) => sum + (item.quantity || 0), 0));
        setOrderTotal(orderCart.reduce((sum: number, item: any) => sum + ((item.quantity || 0) * (item.price || 0)), 0));
      } catch (e) {
        console.error('Failed to parse storage counts:', e);
      }
    };
    updateCounts();
    window.addEventListener('customer-cart-update', updateCounts);
    return () => window.removeEventListener('customer-cart-update', updateCounts);
  }, []);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      try {
        const payload = JSON.parse(atob(token.split('.')[1]));
        if (payload.user_alias) setUserName(payload.user_alias);
        else if (payload.username) setUserName(payload.username);
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  const handleSearchSubmit = async () => {
    if (currentPath === '/catalog') {
      navigate(`/catalog?search=${encodeURIComponent(searchQuery)}`);
      window.dispatchEvent(new CustomEvent('customer-catalog-search', { detail: searchQuery }));
      return;
    }
    if (!searchQuery.trim()) {
      navigate('/catalog?search=');
      window.dispatchEvent(new CustomEvent('customer-catalog-search', { detail: '' }));
      return;
    }
    try {
      const products = await fetchProducts(searchQuery, 1);
      if (products.length > 0) {
        navigate(`/catalog?search=${encodeURIComponent(searchQuery)}`);
        window.dispatchEvent(new CustomEvent('customer-catalog-search', { detail: searchQuery }));
      } else {
        showToast('No products found matching your search.', 'error');
      }
    } catch (err) {
      console.error(err);
      showToast('Error searching catalogue.', 'error');
    }
  };

  const handleNotificationNavigate = (link: string) => {
    setDrawerOpen(false);
    let path = link;
    if (link.startsWith('http://') || link.startsWith('https://')) {
      try {
        const url = new URL(link);
        path = url.pathname + url.search + url.hash;
      } catch (e) {
        console.error(e);
      }
    }
    if (path.startsWith('/#')) path = path.substring(2);
    else if (path.startsWith('#')) path = path.substring(1);
    if (!path.startsWith('/')) path = '/' + path;

    if (path.includes('/tickets/')) path = '/tickets?ticketId=' + path.split('/tickets/').pop();
    else if (path.includes('/orders/')) path = '/orders?orderId=' + path.split('/orders/').pop();
    else if (path.includes('/enquiries/')) path = '/enquiries?enquiryId=' + path.split('/enquiries/').pop();

    window.location.href = window.location.origin + '/#' + path;
  };

  const confirmLogout = async () => {
    try { await unsubscribePush(); } catch (err) { console.error(err); }
    localStorage.removeItem('token');
    localStorage.removeItem('user_email');
    navigate('/login');
  };

  return {
    navigate,
    currentPath,
    isDesktop,
    isCollapsed,
    setIsCollapsed,
    userName,
    searchQuery,
    setSearchQuery,
    drawerOpen,
    setDrawerOpen,
    wishlistCount,
    enquiryCount,
    enquiryTotal,
    orderCount,
    orderTotal,
    showProfileModal,
    setShowProfileModal,
    showLogoutModal,
    setShowLogoutModal,
    hideBottomNav,
    appVersion,
    cacheId,
    unreadCount,
    markAllAsRead,
    handleSearchSubmit,
    handleNotificationNavigate,
    confirmLogout,
  };
}
