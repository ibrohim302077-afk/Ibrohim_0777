import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { INITIAL_PRODUCTS } from '../data/initialData';

// Безопасное извлечение текста (если поле — объект { uz, ru, en } или строка)
const getText = (val, lang = 'uz') => {
  if (!val) return '';
  if (typeof val === 'string' || typeof val === 'number') return String(val);
  if (typeof val === 'object') {
    return val[lang] || val.uz || val.ru || val.en || Object.values(val)[0] || '';
  }
  return '';
};

const Icons = {
  Plus: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <line x1="12" y1="5" x2="12" y2="19"></line>
      <line x1="5" y1="12" x2="19" y2="12"></line>
    </svg>
  ),
  Grid: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="7" height="7"></rect>
      <rect x="14" y="3" width="7" height="7"></rect>
      <rect x="14" y="14" width="7" height="7"></rect>
      <rect x="3" y="14" width="7" height="7"></rect>
    </svg>
  ),
  Box: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path>
      <polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline>
      <line x1="12" y1="22.08" x2="12" y2="12"></line>
    </svg>
  ),
  Orders: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
      <line x1="3" y1="6" x2="21" y2="6"></line>
      <path d="M16 10a4 4 0 0 1-8 0"></path>
    </svg>
  ),
  Send: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="22" y1="2" x2="11" y2="13"></line>
      <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
    </svg>
  ),
  Layers: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="12 2 2 7 12 12 22 7 12 2"></polygon>
      <polyline points="2 17 12 22 22 17"></polyline>
      <polyline points="2 12 12 17 22 12"></polyline>
    </svg>
  ),
  Dollar: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="12" y1="1" x2="12" y2="23"></line>
      <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
    </svg>
  ),
  TrendUp: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#d4af7a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline>
      <polyline points="17 6 23 6 23 12"></polyline>
    </svg>
  ),
  Download: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
      <polyline points="7 10 12 15 17 10"></polyline>
      <line x1="12" y1="15" x2="12" y2="3"></line>
    </svg>
  ),
  Refresh: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="23 4 23 10 17 10"></polyline>
      <polyline points="1 20 1 14 7 14"></polyline>
      <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"></path>
    </svg>
  ),
  Shield: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#d4af7a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
    </svg>
  ),
  Edit: () => (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
      <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
    </svg>
  ),
  Trash: () => (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="3 6 5 6 21 6"></polyline>
      <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
    </svg>
  ),
  ArrowLeft: () => (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="19" y1="12" x2="5" y2="12"></line>
      <polyline points="12 19 5 12 12 5"></polyline>
    </svg>
  ),
  LogOut: () => (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
      <polyline points="16 17 21 12 16 7"></polyline>
      <line x1="21" y1="12" x2="9" y2="12"></line>
    </svg>
  )
};

export default function AdminPanel({
  products: propProducts,
  setProducts: propSetProducts,
  favorites = [],
  orders: propOrders,
  setIsAdmin,
  lang = 'uz'
}) {
  const navigate = useNavigate();

  const [localProducts, setLocalProducts] = useState(() => {
    try {
      const saved = localStorage.getItem('ibrohim_products');
      const parsed = saved ? JSON.parse(saved) : null;
      return Array.isArray(parsed) && parsed.length > 0 ? parsed : (INITIAL_PRODUCTS || []);
    } catch {
      return INITIAL_PRODUCTS || [];
    }
  });

  const products = Array.isArray(propProducts) ? propProducts : localProducts;

  const updateProducts = (newList) => {
    if (typeof propSetProducts === 'function') propSetProducts(newList);
    setLocalProducts(newList);
    localStorage.setItem('ibrohim_products', JSON.stringify(newList));
  };

  const [localOrders] = useState(() => {
    try {
      const saved = localStorage.getItem('ibrohim_orders');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const orders = Array.isArray(propOrders) ? propOrders : localOrders;

  const [tgConfig, setTgConfig] = useState(() => {
    try {
      const saved = localStorage.getItem('ibrohim_tg_config');
      return saved ? JSON.parse(saved) : { token: '', chatId: '', active: false };
    } catch {
      return { token: '', chatId: '', active: false };
    }
  });

  const [activeTab, setActiveTab] = useState('analytics');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [toast, setToast] = useState('');

  const [formData, setFormData] = useState({
    name: '',
    category: 'Sement & Quruq aralashmalar',
    price: '',
    image: '',
    description: ''
  });

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3000);
  };

  const getNumericPrice = (p) => {
    if (typeof p === 'number') return p;
    if (typeof p === 'string') return Number(p.replace(/[^0-9.-]+/g, '')) || 0;
    return 0;
  };

  const stats = useMemo(() => {
    const totalCount = products.length;
    const totalValue = products.reduce((sum, item) => sum + getNumericPrice(item.price), 0);
    const avgPrice = totalCount > 0 ? Math.round(totalValue / totalCount) : 0;
    const totalSales = orders.reduce((sum, o) => sum + (Number(o.total) || 0), 0);
    const newOrdersCount = orders.filter((o) => o.status !== 'completed').length;

    const catMap = {};
    products.forEach((item) => {
      const cat = getText(item.category, lang) || 'Qurilish mollari';
      if (!catMap[cat]) {
        catMap[cat] = { name: cat, count: 0, value: 0 };
      }
      catMap[cat].count += 1;
      catMap[cat].value += getNumericPrice(item.price);
    });

    const categories = Object.values(catMap).sort((a, b) => b.value - a.value);
    const maxCatValue = categories.length > 0 ? Math.max(...categories.map((c) => c.value), 1) : 1;

    return {
      totalCount,
      totalValue,
      avgPrice,
      totalSales,
      newOrdersCount,
      categories,
      maxCatValue
    };
  }, [products, orders, lang]);

  const openAddModal = () => {
    setEditingItem(null);
    setFormData({
      name: '',
      category: 'Sement & Quruq aralashmalar',
      price: '',
      image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=600&q=80',
      description: ''
    });
    setIsModalOpen(true);
  };

  const openEditModal = (product) => {
    setEditingItem(product);
    setFormData({
      name: getText(product.name || product.title, lang),
      category: getText(product.category, lang) || 'Qurilish mollari',
      price: getNumericPrice(product.price),
      image: product.image || product.img || '',
      description: getText(product.description || product.desc, lang)
    });
    setIsModalOpen(true);
  };

  const handleSaveProduct = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.price) {
      showToast('⚠️ Mahsulot nomi va narxini kiriting!');
      return;
    }

    if (editingItem) {
      const updated = products.map((p) =>
        p.id === editingItem.id
          ? {
              ...p,
              name: formData.name,
              title: formData.name,
              category: formData.category,
              price: Number(formData.price),
              image: formData.image,
              img: formData.image,
              description: formData.description,
              desc: formData.description
            }
          : p
      );
      updateProducts(updated);
      showToast('✅ Mahsulot yangilandi!');
    } else {
      const newProduct = {
        id: Date.now(),
        name: formData.name,
        title: formData.name,
        category: formData.category,
        price: Number(formData.price),
        image: formData.image || 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&w=600&q=80',
        img: formData.image || 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&w=600&q=80',
        description: formData.description,
        desc: formData.description
      };
      updateProducts([newProduct, ...products]);
      showToast('✅ Yangi mahsulot qo‘shildi!');
    }

    setIsModalOpen(false);
  };

  const handleDeleteProduct = (id) => {
    if (window.confirm('Bu mahsulotni o‘chirmoqchimisiz?')) {
      updateProducts(products.filter((p) => p.id !== id));
      showToast('🗑️ Mahsulot o‘chirildi');
    }
  };

  const handleDownloadJSON = () => {
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(products, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute('download', `ibrohim_777_backup_${new Date().toISOString().slice(0, 10)}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
    showToast('📥 JSON zaxira yuklandi!');
  };

  const handleRestoreDemo = () => {
    if (window.confirm('Boshlang‘ich demo baza tiklansinmi?')) {
      updateProducts(INITIAL_PRODUCTS || []);
      showToast('🔄 Demo baza tiklandi!');
    }
  };

  const handleSaveTelegram = (e) => {
    e.preventDefault();
    const updated = { ...tgConfig, active: Boolean(tgConfig.token && tgConfig.chatId) };
    setTgConfig(updated);
    localStorage.setItem('ibrohim_tg_config', JSON.stringify(updated));
    showToast('✈️ Telegram Bot saqlandi!');
  };

  const handleTestTelegram = async () => {
    if (!tgConfig.token || !tgConfig.chatId) {
      showToast('⚠️ Bot Token va Chat ID kiriting!');
      return;
    }
    try {
      const text = `🏗️ *Ibrohim_777 Admin Panel*\n✅ Telegram bot ulandi!\n📦 Omborda: ${stats.totalCount} ta mahsulot`;
      const res = await fetch(`https://api.telegram.org/bot${tgConfig.token}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ chat_id: tgConfig.chatId, text, parse_mode: 'Markdown' })
      });
      showToast(res.ok ? '✅ Test xabar yuborildi!' : '❌ Token yoki Chat ID xato');
    } catch {
      showToast('❌ Tarmoq xatosi');
    }
  };

  const handleLogout = () => {
    if (typeof setIsAdmin === 'function') setIsAdmin(false);
    localStorage.removeItem('isAdmin');
    navigate('/');
  };

  const filteredProducts = products.filter((p) => {
    const title = getText(p.name || p.title, lang).toLowerCase();
    const cat = getText(p.category, lang).toLowerCase();
    return title.includes(searchQuery.toLowerCase()) || cat.includes(searchQuery.toLowerCase());
  });

  const styles = {
    wrapper: {
      display: 'flex',
      minHeight: '100vh',
      backgroundColor: '#09090b',
      color: '#f4f4f5',
      fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
      position: 'relative',
      overflowX: 'hidden'
    },
    sidebar: {
      width: '270px',
      minWidth: '270px',
      backgroundColor: '#111114',
      borderRight: '1px solid #1f1f24',
      padding: '22px 16px',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between'
    },
    goldBtn: {
      width: '100%',
      padding: '13px 16px',
      backgroundColor: '#d4af7a',
      color: '#12100d',
      border: 'none',
      borderRadius: '12px',
      fontSize: '14px',
      fontWeight: '700',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '8px',
      cursor: 'pointer',
      marginBottom: '22px'
    },
    navItem: (active) => ({
      width: '100%',
      padding: '12px 14px',
      borderRadius: '11px',
      border: active ? '1px solid rgba(212, 175, 122, 0.35)' : '1px solid transparent',
      backgroundColor: active ? 'rgba(212, 175, 122, 0.12)' : 'transparent',
      color: active ? '#e5c391' : '#9ca3af',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      fontSize: '14px',
      fontWeight: active ? '600' : '500',
      cursor: 'pointer',
      marginBottom: '6px',
      textAlign: 'left'
    }),
    badge: {
      backgroundColor: '#232329',
      color: '#e4e4e7',
      fontSize: '12px',
      fontWeight: '600',
      padding: '2px 8px',
      borderRadius: '8px'
    },
    adminBox: {
      backgroundColor: '#16161a',
      border: '1px solid #222228',
      borderRadius: '14px',
      padding: '14px',
      marginBottom: '12px',
      display: 'flex',
      alignItems: 'center',
      gap: '12px'
    },
    shieldCircle: {
      width: '38px',
      height: '38px',
      borderRadius: '10px',
      backgroundColor: 'rgba(212, 175, 122, 0.1)',
      border: '1px solid rgba(212, 175, 122, 0.25)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    },
    bottomBtnRow: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: '8px'
    },
    storeBtn: {
      padding: '10px',
      borderRadius: '10px',
      backgroundColor: '#18181d',
      border: '1px solid #27272e',
      color: '#e4e4e7',
      fontSize: '13px',
      fontWeight: '500',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '6px',
      cursor: 'pointer'
    },
    logoutBtn: {
      padding: '10px',
      borderRadius: '10px',
      backgroundColor: 'rgba(239, 68, 68, 0.12)',
      border: '1px solid rgba(239, 68, 68, 0.25)',
      color: '#f87171',
      fontSize: '13px',
      fontWeight: '500',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '6px',
      cursor: 'pointer'
    },
    main: {
      flex: 1,
      padding: '26px 30px',
      display: 'flex',
      flexDirection: 'column',
      gap: '22px'
    },
    kpiGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(4, 1fr)',
      gap: '18px'
    },
    card: {
      backgroundColor: '#131316',
      border: '1px solid #1f1f25',
      borderRadius: '16px',
      padding: '20px 22px'
    },
    kpiHeader: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: '14px',
      color: '#a1a1aa',
      fontSize: '13px',
      fontWeight: '500'
    },
    kpiIconBox: (bg, color) => ({
      width: '34px',
      height: '34px',
      borderRadius: '10px',
      backgroundColor: bg,
      color: color,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }),
    kpiValue: {
      fontSize: '28px',
      fontWeight: '700',
      color: '#ffffff',
      marginBottom: '6px'
    },
    kpiSub: {
      fontSize: '12px',
      color: '#71717a'
    },
    contentGrid: {
      display: 'grid',
      gridTemplateColumns: '1.75fr 1fr',
      gap: '20px',
      alignItems: 'start'
    },
    progressTrack: {
      width: '100%',
      height: '8px',
      backgroundColor: '#222228',
      borderRadius: '999px',
      overflow: 'hidden',
      marginTop: '8px'
    },
    progressFill: (pct) => ({
      width: `${Math.max(pct, 6)}%`,
      height: '100%',
      backgroundColor: '#d4af7a',
      borderRadius: '999px'
    }),
    quickActionGrid: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: '10px',
      marginTop: '14px'
    },
    quickBtn: (highlight) => ({
      padding: '12px 14px',
      borderRadius: '11px',
      backgroundColor: highlight ? 'rgba(212, 175, 122, 0.14)' : '#1a1a1f',
      border: highlight ? '1px solid rgba(212, 175, 122, 0.4)' : '1px solid #26262e',
      color: highlight ? '#e5c391' : '#e4e4e7',
      fontSize: '13px',
      fontWeight: '500',
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      cursor: 'pointer'
    }),
    modalOverlay: {
      position: 'fixed',
      inset: 0,
      backgroundColor: 'rgba(0,0,0,0.75)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 1000,
      padding: '20px'
    },
    modalBox: {
      width: '100%',
      maxWidth: '480px',
      backgroundColor: '#141418',
      border: '1px solid #27272f',
      borderRadius: '18px',
      padding: '24px'
    },
    input: {
      width: '100%',
      padding: '11px 14px',
      borderRadius: '10px',
      backgroundColor: '#0d0d10',
      border: '1px solid #27272f',
      color: '#ffffff',
      fontSize: '14px',
      marginTop: '6px',
      marginBottom: '14px',
      outline: 'none',
      boxSizing: 'border-box'
    }
  };

  return (
    <div style={styles.wrapper}>
      {toast && (
        <div
          style={{
            position: 'fixed',
            top: '20px',
            right: '24px',
            backgroundColor: '#1c1c21',
            border: '1px solid #d4af7a',
            color: '#f4f4f5',
            padding: '12px 18px',
            borderRadius: '12px',
            fontSize: '13px',
            fontWeight: '600',
            zIndex: 1100
          }}
        >
          {toast}
        </div>
      )}

      <aside style={styles.sidebar}>
        <div>
          <button style={styles.goldBtn} onClick={openAddModal}>
            <Icons.Plus /> Yangi mahsulot
          </button>

          <nav>
            <button style={styles.navItem(activeTab === 'analytics')} onClick={() => setActiveTab('analytics')}>
              <span style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <Icons.Grid /> Analitika & Umumiy
              </span>
            </button>

            <button style={styles.navItem(activeTab === 'products')} onClick={() => setActiveTab('products')}>
              <span style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <Icons.Box /> Mahsulotlar (CRUD)
              </span>
              <span style={styles.badge}>{stats.totalCount}</span>
            </button>

            <button style={styles.navItem(activeTab === 'orders')} onClick={() => setActiveTab('orders')}>
              <span style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <Icons.Orders /> Buyurtmalar
              </span>
              <span style={styles.badge}>{orders.length}</span>
            </button>

            <button style={styles.navItem(activeTab === 'telegram')} onClick={() => setActiveTab('telegram')}>
              <span style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <Icons.Send /> Telegram Bot
              </span>
              <span
                style={{
                  width: '8px',
                  height: '8px',
                  borderRadius: '50%',
                  backgroundColor: tgConfig.active ? '#22c55e' : '#ef4444'
                }}
              />
            </button>
          </nav>
        </div>

        <div>
          <div style={styles.adminBox}>
            <div style={styles.shieldCircle}>
              <Icons.Shield />
            </div>
            <div>
              <div style={{ fontSize: '14px', fontWeight: '600', color: '#fff' }}>Admin (salom)</div>
              <div style={{ fontSize: '11px', color: '#8e8e98' }}>Super Administrator</div>
            </div>
          </div>

          <div style={styles.bottomBtnRow}>
            <button style={styles.storeBtn} onClick={() => navigate('/')}>
              <Icons.ArrowLeft /> Store
            </button>
            <button style={styles.logoutBtn} onClick={handleLogout}>
              <Icons.LogOut /> Chiqish
            </button>
          </div>
        </div>
      </aside>

      <main style={styles.main}>
        <div style={styles.kpiGrid}>
          <div style={styles.card}>
            <div style={styles.kpiHeader}>
              <span>Jami mahsulotlar</span>
              <div style={styles.kpiIconBox('rgba(212, 175, 122, 0.14)', '#d4af7a')}>
                <Icons.Box />
              </div>
            </div>
            <div style={styles.kpiValue}>{stats.totalCount}</div>
            <div style={styles.kpiSub}>O‘rtacha narx: ${stats.avgPrice.toLocaleString()}</div>
          </div>

          <div style={styles.card}>
            <div style={styles.kpiHeader}>
              <span>Ombor qiymati</span>
              <div style={styles.kpiIconBox('rgba(56, 189, 248, 0.14)', '#38bdf8')}>
                <Icons.Layers />
              </div>
            </div>
            <div style={styles.kpiValue}>${stats.totalValue.toLocaleString()}</div>
            <div style={styles.kpiSub}>Sevimlilarda: {Array.isArray(favorites) ? favorites.length : 0}</div>
          </div>

          <div style={styles.card}>
            <div style={styles.kpiHeader}>
              <span>Kelgan buyurtmalar</span>
              <div style={styles.kpiIconBox('rgba(168, 85, 247, 0.14)', '#c084fc')}>
                <Icons.Orders />
              </div>
            </div>
            <div style={styles.kpiValue}>{orders.length}</div>
            <div style={styles.kpiSub}>Yangi: {stats.newOrdersCount}</div>
          </div>

          <div style={styles.card}>
            <div style={styles.kpiHeader}>
              <span>Umumiy savdo</span>
              <div style={styles.kpiIconBox('rgba(34, 197, 94, 0.14)', '#4ade80')}>
                <Icons.Dollar />
              </div>
            </div>
            <div style={styles.kpiValue}>${stats.totalSales.toLocaleString()}</div>
            <div style={styles.kpiSub}>TG Bot: {tgConfig.active ? 'Online' : 'Offline'}</div>
          </div>
        </div>

        {activeTab === 'analytics' && (
          <div style={styles.contentGrid}>
            <div style={styles.card}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '22px' }}>
                <div>
                  <h2 style={{ margin: 0, fontSize: '18px', fontWeight: '700', color: '#fff' }}>
                    Kategoriyalar bo‘yicha ombor qiymati ($)
                  </h2>
                  <p style={{ margin: '4px 0 0', fontSize: '13px', color: '#71717a' }}>
                    Kategoriyalar bo‘yicha taqsimot
                  </p>
                </div>
                <Icons.TrendUp />
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
                {stats.categories.map((cat) => {
                  const percent = Math.round((cat.value / stats.maxCatValue) * 100);
                  return (
                    <div key={cat.name}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px' }}>
                        <span style={{ fontWeight: '600', color: '#e4e4e7' }}>
                          {cat.name} <span style={{ color: '#71717a', fontWeight: '400' }}>({cat.count})</span>
                        </span>
                        <span style={{ fontWeight: '700', color: '#d4af7a' }}>
                          ${cat.value.toLocaleString()}
                        </span>
                      </div>
                      <div style={styles.progressTrack}>
                        <div style={styles.progressFill(percent)} />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div style={styles.card}>
                <h3 style={{ margin: 0, fontSize: '16px', fontWeight: '700', color: '#fff' }}>Tezkor amallar</h3>
                <div style={styles.quickActionGrid}>
                  <button style={styles.quickBtn(true)} onClick={openAddModal}>
                    <Icons.Plus /> Yangi mahsulot
                  </button>
                  <button style={styles.quickBtn(false)} onClick={() => setActiveTab('telegram')}>
                    <Icons.Send /> Telegram Bot
                  </button>
                  <button style={styles.quickBtn(false)} onClick={handleDownloadJSON}>
                    <Icons.Download /> JSON Zaxira yuklash
                  </button>
                  <button style={styles.quickBtn(false)} onClick={handleRestoreDemo}>
                    <Icons.Refresh /> Demo bazani tiklash
                  </button>
                </div>
              </div>

              <div style={styles.card}>
                <h3 style={{ margin: '0 0 12px', fontSize: '16px', fontWeight: '700', color: '#fff' }}>Oxirgi buyurtmalar</h3>
                {orders.length === 0 ? (
                  <p style={{ margin: 0, fontSize: '13px', lineHeight: '1.6', color: '#71717a' }}>
                    Hozircha buyurtmalar kelib tushmagan. Do‘kondan savatchaga qo‘shib sinab ko‘ring!
                  </p>
                ) : (
                  orders.slice(0, 4).map((ord, idx) => (
                    <div
                      key={ord.id || idx}
                      style={{
                        padding: '10px 12px',
                        backgroundColor: '#1a1a1f',
                        borderRadius: '10px',
                        display: 'flex',
                        justifyContent: 'space-between',
                        fontSize: '13px',
                        marginBottom: '8px'
                      }}
                    >
                      <span>{getText(ord.customer, lang) || 'Mijoz'}</span>
                      <span style={{ color: '#d4af7a', fontWeight: '600' }}>${ord.total}</span>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'products' && (
          <div style={styles.card}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '18px', gap: '12px', flexWrap: 'wrap' }}>
              <h2 style={{ margin: 0, fontSize: '18px', fontWeight: '700' }}>Mahsulotlar (CRUD)</h2>
              <div style={{ display: 'flex', gap: '10px' }}>
                <input
                  type="text"
                  placeholder="Qidirish..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  style={{
                    padding: '10px 14px',
                    borderRadius: '10px',
                    backgroundColor: '#0d0d10',
                    border: '1px solid #27272f',
                    color: '#fff',
                    fontSize: '13px',
                    width: '240px',
                    outline: 'none'
                  }}
                />
                <button
                  onClick={openAddModal}
                  style={{
                    padding: '10px 16px',
                    borderRadius: '10px',
                    backgroundColor: '#d4af7a',
                    color: '#12100d',
                    border: 'none',
                    fontWeight: '700',
                    fontSize: '13px',
                    cursor: 'pointer'
                  }}
                >
                  + Qo‘shish
                </button>
              </div>
            </div>

            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '14px' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid #222228', color: '#71717a', fontSize: '12px' }}>
                    <th style={{ padding: '12px' }}>Rasm</th>
                    <th style={{ padding: '12px' }}>Mahsulot nomi</th>
                    <th style={{ padding: '12px' }}>Kategoriya</th>
                    <th style={{ padding: '12px' }}>Narxi</th>
                    <th style={{ padding: '12px', textAlign: 'right' }}>Amallar</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredProducts.map((item) => (
                    <tr key={item.id} style={{ borderBottom: '1px solid #1a1a20' }}>
                      <td style={{ padding: '12px' }}>
                        <img
                          src={item.image || item.img}
                          alt={getText(item.name || item.title, lang)}
                          style={{ width: '46px', height: '46px', borderRadius: '10px', objectFit: 'cover', backgroundColor: '#222' }}
                        />
                      </td>
                      <td style={{ padding: '12px', fontWeight: '600', color: '#f4f4f5' }}>
                        {getText(item.name || item.title, lang)}
                      </td>
                      <td style={{ padding: '12px', color: '#a1a1aa' }}>
                        <span style={{ backgroundColor: '#1d1d24', padding: '4px 10px', borderRadius: '8px', fontSize: '12px' }}>
                          {getText(item.category, lang) || 'Qurilish mollari'}
                        </span>
                      </td>
                      <td style={{ padding: '12px', fontWeight: '700', color: '#d4af7a' }}>
                        ${getNumericPrice(item.price).toLocaleString()}
                      </td>
                      <td style={{ padding: '12px', textAlign: 'right' }}>
                        <button
                          onClick={() => openEditModal(item)}
                          style={{
                            padding: '7px 10px',
                            borderRadius: '8px',
                            backgroundColor: '#1f1f26',
                            border: '1px solid #2e2e38',
                            color: '#e4e4e7',
                            cursor: 'pointer',
                            marginRight: '8px'
                          }}
                        >
                          <Icons.Edit />
                        </button>
                        <button
                          onClick={() => handleDeleteProduct(item.id)}
                          style={{
                            padding: '7px 10px',
                            borderRadius: '8px',
                            backgroundColor: 'rgba(239, 68, 68, 0.14)',
                            border: '1px solid rgba(239, 68, 68, 0.28)',
                            color: '#f87171',
                            cursor: 'pointer'
                          }}
                        >
                          <Icons.Trash />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'orders' && (
          <div style={styles.card}>
            <h2 style={{ margin: '0 0 12px', fontSize: '18px', fontWeight: '700' }}>Buyurtmalar ({orders.length})</h2>
            {orders.length === 0 ? (
              <p style={{ color: '#71717a', fontSize: '14px' }}>Hozircha buyurtmalar kelib tushmagan.</p>
            ) : (
              orders.map((o, i) => (
                <div key={o.id || i} style={{ padding: '14px', backgroundColor: '#19191e', borderRadius: '12px', marginBottom: '10px', display: 'flex', justifyContent: 'space-between' }}>
                  <span>{getText(o.customer, lang) || 'Buyurtmachi'}</span>
                  <span style={{ fontWeight: '700', color: '#d4af7a' }}>${o.total}</span>
                </div>
              ))
            )}
          </div>
        )}

        {activeTab === 'telegram' && (
          <div style={{ ...styles.card, maxWidth: '520px' }}>
            <h2 style={{ margin: '0 0 14px', fontSize: '18px', fontWeight: '700' }}>Telegram Bot</h2>
            <form onSubmit={handleSaveTelegram}>
              <label style={{ fontSize: '13px', color: '#a1a1aa' }}>Bot Token</label>
              <input
                type="text"
                placeholder="7123456789:AAH..."
                value={tgConfig.token}
                onChange={(e) => setTgConfig({ ...tgConfig, token: e.target.value })}
                style={styles.input}
              />
              <label style={{ fontSize: '13px', color: '#a1a1aa' }}>Chat ID</label>
              <input
                type="text"
                placeholder="123456789"
                value={tgConfig.chatId}
                onChange={(e) => setTgConfig({ ...tgConfig, chatId: e.target.value })}
                style={styles.input}
              />
              <div style={{ display: 'flex', gap: '10px' }}>
                <button
                  type="submit"
                  style={{
                    padding: '11px 18px',
                    borderRadius: '10px',
                    backgroundColor: '#d4af7a',
                    color: '#12100d',
                    border: 'none',
                    fontWeight: '700',
                    cursor: 'pointer'
                  }}
                >
                  Saqlash
                </button>
                <button
                  type="button"
                  onClick={handleTestTelegram}
                  style={{
                    padding: '11px 18px',
                    borderRadius: '10px',
                    backgroundColor: '#1f1f26',
                    border: '1px solid #2e2e38',
                    color: '#e4e4e7',
                    cursor: 'pointer'
                  }}
                >
                  Test yuborish
                </button>
              </div>
            </form>
          </div>
        )}
      </main>

      {isModalOpen && (
        <div style={styles.modalOverlay} onClick={() => setIsModalOpen(false)}>
          <div style={styles.modalBox} onClick={(e) => e.stopPropagation()}>
            <h3 style={{ margin: '0 0 16px', fontSize: '18px', fontWeight: '700', color: '#fff' }}>
              {editingItem ? 'Mahsulotni tahrirlash' : 'Yangi mahsulot'}
            </h3>
            <form onSubmit={handleSaveProduct}>
              <label style={{ fontSize: '12px', color: '#a1a1aa' }}>Mahsulot nomi *</label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                style={styles.input}
              />

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <div>
                  <label style={{ fontSize: '12px', color: '#a1a1aa' }}>Kategoriya</label>
                  <input
                    type="text"
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    style={styles.input}
                  />
                </div>
                <div>
                  <label style={{ fontSize: '12px', color: '#a1a1aa' }}>Narxi ($) *</label>
                  <input
                    type="number"
                    required
                    min="1"
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                    style={styles.input}
                  />
                </div>
              </div>

              <label style={{ fontSize: '12px', color: '#a1a1aa' }}>Rasm URL</label>
              <input
                type="text"
                value={formData.image}
                onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                style={styles.input}
              />

              <label style={{ fontSize: '12px', color: '#a1a1aa' }}>Tavsif</label>
              <textarea
                rows="3"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                style={{ ...styles.input, resize: 'none' }}
              />

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  style={{
                    padding: '10px 16px',
                    borderRadius: '10px',
                    backgroundColor: '#1f1f26',
                    border: '1px solid #2e2e38',
                    color: '#a1a1aa',
                    cursor: 'pointer'
                  }}
                >
                  Bekor qilish
                </button>
                <button
                  type="submit"
                  style={{
                    padding: '10px 20px',
                    borderRadius: '10px',
                    backgroundColor: '#d4af7a',
                    border: 'none',
                    color: '#12100d',
                    fontWeight: '700',
                    cursor: 'pointer'
                  }}
                >
                  Saqlash
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}