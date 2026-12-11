import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const AdminPanel = ({ products = [], setProducts, isAdmin, lang = 'uz', darkMode = true }) => {
  const navigate = useNavigate();

  // Matn string yoki { uz, ru, en } obyekt bo'lishidan qat'i nazar xavfsiz o'qish
  const getText = (field) => {
    if (!field) return '';
    if (typeof field === 'object') return field[lang] || field.uz || field.ru || field.en || '';
    return String(field);
  };

  // Mahalliy state (agar App.jsx dan prop kelmasa ham ishlashi uchun)
  const [localProducts, setLocalProducts] = useState(() => {
    if (products && products.length > 0) return products;
    try {
      const saved = localStorage.getItem('ibrohim_777_products') || localStorage.getItem('products');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    if (products && products.length > 0) {
      setLocalProducts(products);
    }
  }, [products]);

  const [editingId, setEditingId] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [notification, setNotification] = useState('');

  const [formData, setFormData] = useState({
    name: '',
    category: "G'isht va bloklar",
    price: '',
    image: '',
    description: '',
    badge: 'Yangi'
  });

  const showToast = (msg) => {
    setNotification(msg);
    setTimeout(() => setNotification(''), 3000);
  };

  // Barcha joyda (State + App.jsx + localStorage) bir vaqtda saqlash
  const syncProducts = (updatedList) => {
    setLocalProducts(updatedList);
    if (typeof setProducts === 'function') {
      setProducts(updatedList);
    }
    localStorage.setItem('ibrohim_777_products', JSON.stringify(updatedList));
    localStorage.setItem('products', JSON.stringify(updatedList));
  };

  // Kompyuter/telefondan rasm tanlaganda Base64 ga o'girish
  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      showToast("⚠️ Rasm hajmi 2MB dan kichik bo'lsin!");
      return;
    }
    const reader = new FileReader();
    reader.onloadend = () => {
      setFormData((prev) => ({ ...prev, image: reader.result }));
      showToast("✅ Rasm yuklandi!");
    };
    reader.readAsDataURL(file);
  };

  // Tahrirlash tugmasini bosganda formani to'ldirish
  const handleEditClick = (product) => {
    setEditingId(product.id);
    setFormData({
      name: getText(product.name),
      category: getText(product.category) || "G'isht va bloklar",
      price: product.price || '',
      image: product.image || product.img || '',
      description: getText(product.description),
      badge: getText(product.badge) || 'Top'
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const resetForm = () => {
    setEditingId(null);
    setFormData({
      name: '',
      category: "G'isht va bloklar",
      price: '',
      image: '',
      description: '',
      badge: 'Yangi'
    });
  };

  // Yangi qo'shish yoki Tahrirlanganni saqlash
  const handleSaveProduct = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.price) {
      showToast("⚠️ Mahsulot nomi va narxini kiriting!");
      return;
    }

    const cleanImage =
      formData.image.trim() ||
      'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&w=800&q=80';

    if (editingId !== null) {
      // MAVJUD MAHSULOTNI YANGILASH
      const updated = localProducts.map((item) => {
        if (String(item.id) === String(editingId)) {
          const updatedName =
            typeof item.name === 'object'
              ? { ...item.name, uz: formData.name, ru: formData.name, en: formData.name }
              : formData.name;

          const updatedDesc =
            typeof item.description === 'object'
              ? {
                  ...item.description,
                  uz: formData.description,
                  ru: formData.description,
                  en: formData.description
                }
              : formData.description;

          const updatedCat =
            typeof item.category === 'object'
              ? {
                  ...item.category,
                  uz: formData.category,
                  ru: formData.category,
                  en: formData.category
                }
              : formData.category;

          return {
            ...item,
            name: updatedName,
            category: updatedCat,
            price: Number(formData.price),
            image: cleanImage,
            img: cleanImage,
            description: updatedDesc,
            badge: formData.badge
          };
        }
        return item;
      });

      syncProducts(updated);
      showToast("✅ Mahsulot muvaffaqiyatli yangilandi!");
      resetForm();
    } else {
      // YANGI MAHSULOT QO'SHISH
      const newProduct = {
        id: Date.now(),
        name: { uz: formData.name, ru: formData.name, en: formData.name },
        category: { uz: formData.category, ru: formData.category, en: formData.category },
        price: Number(formData.price),
        image: cleanImage,
        img: cleanImage,
        description: {
          uz: formData.description || "Sifatli qurilish mahsuloti.",
          ru: formData.description || "Качественный строительный материал.",
          en: formData.description || "High quality construction material."
        },
        badge: formData.badge
      };

      syncProducts([newProduct, ...localProducts]);
      showToast("🎄 Yangi mahsulot qo'shildi!");
      resetForm();
    }
  };

  const handleDelete = (id) => {
    if (!window.confirm("Rostdan ham bu mahsulotni o'chirmoqchimisiz?")) return;
    const filtered = localProducts.filter((item) => String(item.id) !== String(id));
    syncProducts(filtered);
    if (String(editingId) === String(id)) resetForm();
    showToast("🗑️ Mahsulot o'chirildi!");
  };

  const filteredProducts = localProducts.filter((p) =>
    getText(p.name).toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Inline stillar
  const styles = {
    page: {
      minHeight: '100vh',
      padding: '30px 5%',
      background: darkMode
        ? 'radial-gradient(circle at top right, #1e1b4b, #090d16 65%)'
        : 'linear-gradient(135deg, #f8fafc, #e2e8f0)',
      color: darkMode ? '#f8fafc' : '#0f172a',
      fontFamily: "'Inter', sans-serif"
    },
    header: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      flexWrap: 'wrap',
      gap: '16px',
      marginBottom: '28px',
      padding: '20px 24px',
      borderRadius: '20px',
      background: darkMode ? 'rgba(15, 23, 42, 0.75)' : '#ffffff',
      border: '1px solid rgba(251, 191, 36, 0.35)',
      boxShadow: '0 15px 35px rgba(0,0,0,0.25)'
    },
    grid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
      gap: '24px',
      marginBottom: '40px'
    },
    card: {
      background: darkMode ? 'rgba(15, 23, 42, 0.85)' : '#ffffff',
      borderRadius: '22px',
      padding: '24px',
      border: editingId
        ? '2px solid #22c55e'
        : '1px solid rgba(148, 163, 184, 0.2)',
      boxShadow: '0 20px 40px rgba(0,0,0,0.3)'
    },
    input: {
      width: '100%',
      padding: '12px 14px',
      borderRadius: '12px',
      border: '1px solid rgba(148, 163, 184, 0.3)',
      background: darkMode ? '#0f172a' : '#f1f5f9',
      color: darkMode ? '#fff' : '#0f172a',
      fontSize: '14px',
      marginTop: '6px',
      marginBottom: '14px',
      boxSizing: 'border-box'
    },
    btnPrimary: {
      flex: 1,
      padding: '13px 20px',
      borderRadius: '12px',
      border: 'none',
      background: editingId
        ? 'linear-gradient(135deg, #16a34a, #22c55e)'
        : 'linear-gradient(135deg, #f59e0b, #ea580c)',
      color: '#fff',
      fontWeight: '700',
      fontSize: '15px',
      cursor: 'pointer'
    },
    toast: {
      position: 'fixed',
      bottom: '24px',
      right: '24px',
      background: '#16a34a',
      color: '#fff',
      padding: '14px 22px',
      borderRadius: '14px',
      fontWeight: '600',
      boxShadow: '0 10px 30px rgba(0,0,0,0.4)',
      zIndex: 9999
    }
  };

  return (
    <div style={styles.page}>
      {notification && <div style={styles.toast}>{notification}</div>}

      {/* Tepasi */}
      <div style={styles.header}>
        <div>
          <h1 style={{ margin: 0, fontSize: '24px', color: '#fbbf24' }}>
            🎄 Ibrohim_777 — Boshqaruv Paneli
          </h1>
          <p style={{ margin: '6px 0 0', opacity: 0.75, fontSize: '14px' }}>
            Jami mahsulotlar: <b>{localProducts.length} ta</b>
          </p>
        </div>
        <button
          onClick={() => navigate('/')}
          style={{
            padding: '10px 18px',
            borderRadius: '12px',
            border: '1px solid rgba(251,191,36,0.5)',
            background: 'transparent',
            color: '#fbbf24',
            fontWeight: '600',
            cursor: 'pointer'
          }}
        >
          ← Do'konga qaytish
        </button>
      </div>

      {/* Forma va Jonli Ko'rinish */}
      <div style={styles.grid}>
        {/* Tahrirlash / Qo'shish Formasi */}
        <form onSubmit={handleSaveProduct} style={styles.card}>
          <h2 style={{ marginTop: 0, fontSize: '19px', color: editingId ? '#4ade80' : '#fbbf24' }}>
            {editingId ? '✏️ Mahsulotni tahrirlash' : "➕ Yangi mahsulot qo'shish"}
          </h2>

          <label style={{ fontSize: '13px', fontWeight: '600' }}>Mahsulot nomi *</label>
          <input
            type="text"
            placeholder="Masalan: Pishgan G'isht (M-150)"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            style={styles.input}
            required
          />

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            <div>
              <label style={{ fontSize: '13px', fontWeight: '600' }}>Narxi (so'm) *</label>
              <input
                type="number"
                placeholder="1650"
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                style={styles.input}
                required
              />
            </div>
            <div>
              <label style={{ fontSize: '13px', fontWeight: '600' }}>Kategoriya</label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                style={styles.input}
              >
                <option value="G'isht va bloklar">G'isht va bloklar</option>
                <option value="Sement va qorishmalar">Sement va qorishmalar</option>
                <option value="Armatura va metall">Armatura va metall</option>
                <option value="Bo'yoq va laklar">Bo'yoq va laklar</option>
                <option value="Elektr jihozlari">Elektr jihozlari</option>
              </select>
            </div>
          </div>

          <label style={{ fontSize: '13px', fontWeight: '600' }}>
            Rasm havolasi (URL) yoki kompyuterdan tanlang
          </label>
          <input
            type="text"
            placeholder="https://... rasm manzilini qo'ying"
            value={formData.image}
            onChange={(e) => setFormData({ ...formData, image: e.target.value })}
            style={styles.input}
          />

          <input
            type="file"
            accept="image/*"
            onChange={handleFileUpload}
            style={{ marginBottom: '14px', fontSize: '13px' }}
          />

          <label style={{ fontSize: '13px', fontWeight: '600', display: 'block' }}>
            Qisqacha tavsif
          </label>
          <textarea
            rows="3"
            placeholder="Mahsulot haqida ma'lumot..."
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            style={styles.input}
          />

          <div style={{ display: 'flex', gap: '10px', marginTop: '6px' }}>
            <button type="submit" style={styles.btnPrimary}>
              {editingId ? "💾 O'zgarishlarni saqlash" : "➕ Ro'yxatga qo'shish"}
            </button>
            {editingId && (
              <button
                type="button"
                onClick={resetForm}
                style={{
                  padding: '13px 16px',
                  borderRadius: '12px',
                  border: '1px solid #ef4444',
                  background: 'transparent',
                  color: '#ef4444',
                  fontWeight: '600',
                  cursor: 'pointer'
                }}
              >
                Bekor qilish
              </button>
            )}
          </div>
        </form>

        {/* Jonli Karta Ko'rinishi (Live Preview) */}
        <div style={styles.card}>
          <h3 style={{ marginTop: 0, fontSize: '16px', opacity: 0.8 }}>
            👁️ Jonli ko'rinish (Do'konda qanday chiqishi)
          </h3>
          <div
            style={{
              maxWidth: '320px',
              margin: '16px auto 0',
              borderRadius: '18px',
              overflow: 'hidden',
              background: '#131c31',
              border: '1px solid rgba(251, 191, 36, 0.4)',
              boxShadow: '0 12px 30px rgba(0,0,0,0.4)'
            }}
          >
            <div style={{ position: 'relative', height: '190px', background: '#0f172a' }}>
              <img
                src={
                  formData.image ||
                  'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&w=800&q=80'
                }
                alt="Preview"
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                onError={(e) => {
                  e.target.src =
                    'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&w=800&q=80';
                }}
              />
              <span
                style={{
                  position: 'absolute',
                  top: '12px',
                  left: '12px',
                  background: 'rgba(15,23,42,0.85)',
                  color: '#fff',
                  padding: '5px 12px',
                  borderRadius: '20px',
                  fontSize: '12px',
                  fontWeight: '600'
                }}
              >
                {formData.category}
              </span>
            </div>
            <div style={{ padding: '18px', color: '#fff' }}>
              <h4 style={{ margin: '0 0 8px', fontSize: '18px' }}>
                {formData.name || 'Mahsulot nomi'}
              </h4>
              <p style={{ margin: '0 0 16px', fontSize: '13px', color: '#94a3b8' }}>
                {formData.description || "Sifatli qurilish mahsuloti tavsifi..."}
              </p>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ color: '#fbbf24', fontWeight: '800', fontSize: '18px' }}>
                  {Number(formData.price || 0).toLocaleString()} so'm
                </span>
                <span
                  style={{
                    background: 'linear-gradient(135deg, #f59e0b, #ea580c)',
                    padding: '8px 14px',
                    borderRadius: '10px',
                    fontSize: '13px',
                    fontWeight: '700'
                  }}
                >
                  🛒 Savatchaga
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mavjud mahsulotlar ro'yxati */}
      <div style={styles.card}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '12px',
            marginBottom: '20px'
          }}
        >
          <h2 style={{ margin: 0, fontSize: '19px' }}>📦 Barcha mahsulotlar</h2>
          <input
            type="text"
            placeholder="🔍 Nomi bo'yicha qidirish..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{ ...styles.input, maxWidth: '280px', margin: 0 }}
          />
        </div>

        <div style={{ display: 'grid', gap: '12px' }}>
          {filteredProducts.map((item) => (
            <div
              key={item.id}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '14px',
                padding: '12px 16px',
                borderRadius: '14px',
                background: darkMode ? 'rgba(30, 41, 59, 0.7)' : '#f8fafc',
                border:
                  String(editingId) === String(item.id)
                    ? '1px solid #22c55e'
                    : '1px solid rgba(148,163,184,0.15)'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                <img
                  src={item.image || item.img}
                  alt={getText(item.name)}
                  style={{ width: '58px', height: '58px', borderRadius: '10px', objectFit: 'cover' }}
                />
                <div>
                  <div style={{ fontWeight: '700', fontSize: '15px' }}>{getText(item.name)}</div>
                  <div style={{ fontSize: '13px', color: '#fbbf24', fontWeight: '600' }}>
                    {Number(item.price || 0).toLocaleString()} so'm • {getText(item.category)}
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '8px' }}>
                <button
                  onClick={() => handleEditClick(item)}
                  style={{
                    padding: '8px 14px',
                    borderRadius: '10px',
                    border: 'none',
                    background: '#3b82f6',
                    color: '#fff',
                    fontWeight: '600',
                    cursor: 'pointer'
                  }}
                >
                  ✏️ Tahrirlash
                </button>
                <button
                  onClick={() => handleDelete(item.id)}
                  style={{
                    padding: '8px 14px',
                    borderRadius: '10px',
                    border: 'none',
                    background: '#ef4444',
                    color: '#fff',
                    fontWeight: '600',
                    cursor: 'pointer'
                  }}
                >
                  🗑️ O'chirish
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AdminPanel;