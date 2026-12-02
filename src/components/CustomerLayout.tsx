import React from 'react';
import { motion } from 'framer-motion';
import {
  Grid, Heart, ClipboardList, ShoppingCart, Activity, FileText, ChevronLeft, ChevronRight,
  LogOut, User, Search, Wifi, X, Ticket, Bell, Home, Award,
} from 'lucide-react';
import { Loader } from '@geeksman/core-ui';
import { NotificationProvider, NotificationDrawer, NotificationToastContainer } from '@geeksman/notification';
import BottomNav from './BottomNav/BottomNav';
import { styles } from './CustomerLayout.styles';
import { SessionDialogs } from './SessionDialogs';
import { useMarketplaceLayoutAuth, useMarketplaceLayoutInner } from './useMarketplaceLayout';

const navLinks = [
  { path: '/home', label: 'Home', icon: Home },
  { path: '/catalog', label: 'Catalogue', icon: Grid },
  { path: '/wishlist', label: 'Wishlist', icon: Heart },
  { path: '/enquiry-cart', label: 'Enquiry Cart', icon: ClipboardList },
  { path: '/enquiries', label: 'Enquiries List', icon: FileText },
  { path: '/order-cart', label: 'Order Cart', icon: ShoppingCart },
  { path: '/orders', label: 'Orders List', icon: Activity },
  { path: '/subscriptions', label: 'Subscriptions', icon: Award },
  { path: '/invoices', label: 'Billing & Invoices', icon: FileText },
  { path: '/tickets', label: 'Support Tickets', icon: Ticket },
];

const getMobileTitle = (path: string) => {
  if (path === '/catalog') return 'Catalogue';
  if (path === '/wishlist') return 'My Wishlist';
  if (path === '/enquiry-cart') return 'Enquiry Cart';
  if (path === '/orders') return 'My Orders';
  if (path === '/order-cart') return 'Order Cart';
  if (path === '/tickets') return 'Support Center';
  if (path === '/invoices') return 'My Invoices';
  if (path === '/enquiries') return 'My Enquiries';
  if (path === '/quotations') return 'My Quotations';
  if (path === '/subscriptions' || path === '/licenses') return 'Subscriptions';
  return 'GEEKSMAN';
};

const CustomerLayoutInner: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const l = useMarketplaceLayoutInner();

  return (
    <div className="app-container" style={{ ...styles.appContainer, paddingBottom: l.currentPath.startsWith('/tickets') ? '0' : undefined }}>
      {(l.currentPath.startsWith('/tickets') || l.currentPath === '/order-cart' || l.currentPath === '/enquiry-cart') && (
        <style>{`@media (max-width: 1024px) { main { height: ${l.currentPath.startsWith('/tickets') ? '100dvh' : 'calc(100dvh - 76px)'} !important; overflow: hidden !important; } }`}</style>
      )}
      {l.isDesktop && (
        <header style={styles.header}>
          <div onClick={() => l.navigate('/home')} style={styles.logoSection}>
            <img src={localStorage.getItem('branding_logo') || '/geeksman_logo.png'} alt="Logo" style={styles.logoImg} />
            <div style={styles.logoTextContainer}>
              <span style={styles.logoTitle}>{localStorage.getItem('branding_name')?.toUpperCase() || 'GEEKSMAN'}</span>
            </div>
          </div>

          <div style={styles.searchContainer}>
            <input
              type="text"
              placeholder="Search catalog for products..."
              value={l.searchQuery}
              onChange={(e) => {
                l.setSearchQuery(e.target.value);
                if (l.currentPath === '/catalog') {
                  window.dispatchEvent(new CustomEvent('customer-catalog-search', { detail: e.target.value }));
                }
              }}
              onKeyDown={(e) => { if (e.key === 'Enter') l.handleSearchSubmit(); }}
              style={styles.searchInput}
            />
            {l.searchQuery && (
              <X
                size={18}
                onClick={() => {
                  l.setSearchQuery('');
                  l.navigate('/catalog?search=');
                  window.dispatchEvent(new CustomEvent('customer-catalog-search', { detail: '' }));
                }}
                style={styles.clearSearchIcon}
              />
            )}
            <button onClick={l.handleSearchSubmit} style={styles.searchButton}>
              <Search size={18} strokeWidth={3} />
            </button>
          </div>

          <div style={styles.headerRight}>
            <div style={styles.statusBadge}>
              <Wifi size={14} color="#10b981" />
              <span>OPTIMAL 10+ Mbps</span>
            </div>

            <motion.div
              whileHover={{ scale: 1.02, backgroundColor: 'rgba(26, 86, 219, 0.08)' }}
              whileTap={{ scale: 0.98 }}
              style={{ ...styles.profileSection, cursor: 'pointer', transition: 'background-color 0.2s' }}
              onClick={() => l.setShowProfileModal(true)}
            >
              <div style={styles.avatar}><User size={18} /></div>
              <div style={styles.profileText}>
                <span style={styles.greeting}>Hi,</span>
                <span style={styles.name}>{l.userName}</span>
              </div>
            </motion.div>

            <div style={styles.badgeRow}>
              <div id="desktop-notification-bell" onClick={() => l.setDrawerOpen(true)} style={styles.notificationBellButton} title="Notifications">
                <motion.div animate={l.unreadCount > 0 ? { rotate: [0, -10, 10, -8, 8, 0] } : {}} transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 5 }}>
                  <Bell size={20} color={l.unreadCount > 0 ? '#f43f5e' : '#64748b'} />
                </motion.div>
                {l.unreadCount > 0 && <span style={{ ...styles.badge, backgroundColor: '#f43f5e', top: '-5px', right: '-5px' }}>{l.unreadCount > 99 ? '99+' : l.unreadCount}</span>}
              </div>
              <div onClick={() => l.navigate('/wishlist')} style={styles.badgeButton} title="Wishlist">
                <Heart size={20} color="#ef4444" fill={l.wishlistCount > 0 ? '#ef4444' : 'none'} />
                {l.wishlistCount > 0 && <span style={{ ...styles.badge, backgroundColor: '#ef4444' }}>{l.wishlistCount}</span>}
              </div>
              <div onClick={() => l.navigate('/enquiry-cart')} style={styles.enquiryCartButton} title="Enquiry Cart">
                <ClipboardList size={20} color="#10b981" />
                {l.enquiryCount > 0 && <span style={{ ...styles.badge, backgroundColor: '#10b981' }}>{l.enquiryCount}</span>}
                <span style={styles.cartTotalText}>₹{l.enquiryTotal.toFixed(0)}</span>
              </div>
              <div onClick={() => l.navigate('/order-cart')} style={styles.orderCartButton} title="Order Cart">
                <ShoppingCart size={20} color="#1a56db" />
                {l.orderCount > 0 && <span style={{ ...styles.badge, backgroundColor: '#1a56db' }}>{l.orderCount}</span>}
                <span style={styles.cartTotalText}>₹{l.orderTotal.toFixed(0)}</span>
              </div>
            </div>
          </div>
        </header>
      )}

      {!l.isDesktop && l.currentPath !== '/home' && l.currentPath !== '/login' && !l.hideBottomNav && (
        <div style={styles.mobileHeader}>
          <button onClick={() => l.navigate('/home')} style={styles.mobileHomeBtn} title="Go to Home"><Home size={20} /></button>
          <span style={styles.mobileHeaderTitle}>{getMobileTitle(l.currentPath)}</span>
          <button
            onClick={() => { l.setDrawerOpen(true); l.markAllAsRead().catch((err) => console.error(err)); }}
            style={{ background: 'none', border: 'none', color: '#ffffff', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0.25rem', position: 'relative', width: '40px', height: '40px' }}
            title="Notifications"
          >
            <Bell size={22} />
            {l.unreadCount > 0 && (
              <span style={{ position: 'absolute', top: '2px', right: '2px', backgroundColor: '#ef4444', color: '#ffffff', fontSize: '0.625rem', fontWeight: 900, borderRadius: '50%', width: '18px', height: '18px', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1.5px solid #0b2240' }}>
                {l.unreadCount > 99 ? '99+' : l.unreadCount}
              </span>
            )}
          </button>
        </div>
      )}

      <div style={{ ...styles.body, marginTop: l.isDesktop ? '74px' : '0' }}>
        {l.isDesktop && (
          <motion.aside initial={false} animate={{ width: l.isCollapsed ? 76 : 240 }} style={styles.sidebar}>
            <button onClick={() => l.setIsCollapsed(!l.isCollapsed)} style={styles.toggleBtn}>
              {l.isCollapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
            </button>
            <nav style={styles.nav}>
              {navLinks.filter((link) => link.path !== '/home').map((link) => {
                const isActive = l.currentPath === link.path;
                const LinkIcon = link.icon;
                const activeColor = link.path === '/kit' ? '#f59e0b' : link.path === '/wishlist' ? '#ef4444' : '#1a56db';
                const activeBg = link.path === '/kit' ? 'rgba(245, 158, 11, 0.08)' : link.path === '/wishlist' ? 'rgba(239, 68, 68, 0.08)' : 'rgba(26, 86, 219, 0.08)';
                return (
                  <div key={link.path} onClick={() => l.navigate(link.path)} style={{ ...styles.navItem, backgroundColor: isActive ? activeBg : 'transparent', color: isActive ? activeColor : '#1f2937', fontWeight: isActive ? 700 : 500 }}>
                    <div style={styles.navIconContainer}>
                      <LinkIcon size={20} color={link.path === '/wishlist' ? '#ef4444' : isActive ? activeColor : '#64748b'} fill={isActive && (link.path === '/wishlist' || link.path === '/kit') ? activeColor : 'none'} strokeWidth={isActive ? 2.5 : 2} />
                    </div>
                    {!l.isCollapsed && <span style={styles.navLabel}>{link.label}</span>}
                  </div>
                );
              })}
            </nav>
            <div style={styles.sidebarFooter}>
              <button onClick={() => l.setShowLogoutModal(true)} style={styles.logoutBtn}>
                <div style={styles.logoutIconContainer}><LogOut size={20} style={{ transform: 'rotate(180deg)' }} /></div>
                {!l.isCollapsed && <span style={styles.logoutLabel}>Logout</span>}
              </button>
              {!l.isCollapsed && (
                <div style={styles.branding}>
                  <span style={styles.poweredBy}>Powered by</span>
                  <div style={styles.geeksmanBrand}>
                    <span style={styles.brandText}>GEEKSMAN</span>
                    <span style={styles.versionBadge}>{l.appVersion}</span>
                  </div>
                </div>
              )}
            </div>
          </motion.aside>
        )}

        <main style={{ ...styles.mainContent, marginLeft: !l.isDesktop ? '0' : l.isCollapsed ? '76px' : '240px', paddingTop: !l.isDesktop && l.currentPath !== '/home' && l.currentPath !== '/login' && !l.hideBottomNav ? '3.5rem' : '0', paddingBottom: !l.isDesktop && !l.hideBottomNav && !l.currentPath.startsWith('/tickets') && l.currentPath !== '/order-cart' && l.currentPath !== '/enquiry-cart' ? '80px' : '0' }}>
          {children}
        </main>
      </div>

      {!l.hideBottomNav && l.currentPath !== '/home' && !l.currentPath.startsWith('/tickets') && (
        <BottomNav
          currentPath={l.currentPath}
          showProfileModal={l.showProfileModal}
          setShowProfileModal={(val) => { if (val) l.setDrawerOpen(false); l.setShowProfileModal(val); }}
          navigate={(path) => { l.setDrawerOpen(false); l.navigate(path); }}
          wishlistCount={l.wishlistCount}
          enquiryCount={l.enquiryCount}
          orderCount={l.orderCount}
          notificationCount={l.unreadCount}
          onNotificationClick={() => l.setDrawerOpen(true)}
        />
      )}

      <NotificationDrawer isOpen={l.drawerOpen} onClose={() => l.setDrawerOpen(false)} onNavigate={l.handleNotificationNavigate} />
      <NotificationToastContainer onNavigate={l.handleNotificationNavigate} />
      <SessionDialogs
        showProfileModal={l.showProfileModal}
        setShowProfileModal={l.setShowProfileModal}
        showLogoutModal={l.showLogoutModal}
        setShowLogoutModal={l.setShowLogoutModal}
        userName={l.userName}
        appVersion={l.appVersion}
        cacheId={l.cacheId}
        confirmLogout={l.confirmLogout}
      />
    </div>
  );
};

export const CustomerLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { userId, tenantCode, token, baseUrl } = useMarketplaceLayoutAuth();
  if (!userId) return <Loader fullscreen />;
  return (
    <NotificationProvider baseUrl={baseUrl} userId={userId} tenantCode={tenantCode} token={token}>
      <CustomerLayoutInner>{children}</CustomerLayoutInner>
    </NotificationProvider>
  );
};
