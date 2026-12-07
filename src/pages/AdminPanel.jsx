// src/pages/AdminPanel.jsx
import React, { useState, useMemo } from "react";
import { Navigate } from "react-router-dom";

const DEFAULT_FALLBACK_IMG =
  "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80";

const QUICK_SAMPLE_IMAGES = [
  {
    label: "Sement",
    url: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80"
  },
  {
    label: "G'isht",
    url: "https://images.unsplash.com/photo-1590079015089-875baa76cc8d?auto=format&fit=crop&w=800&q=80"
  },
  {
    label: "Perforator",
    url: "https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&w=800&q=80"
  },
  {
    label: "Armatura",
    url: "https://images.unsplash.com/photo-1513467535987-fd81bc7d62f8?auto=format&fit=crop&w=800&q=80"
  }
];

const AdminPanel = ({
  theme,
  t,
  lang,
  products,
  onAddProduct,
  onUpdateProduct,
  onDeleteProduct,
  onResetProducts,
  isAuthenticated
}) => {
  // Himoya: Tizimga kirmagan foydalanuvchiga admin panel umuman ko'rsatilmaydi
  if (!isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  const [editingId, setEditingId] = useState(null);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("Quruq aralashmalar");
  const [image, setImage] = useState("");
  const [description, setDescription] = useState("");
  const [isNewYearSale, setIsNewYearSale] = useState(true);
  const [discount, setDiscount] = useState(10);

  const [adminSearch, setAdminSearch] = useState("");
  const [adminCatFilter, setAdminCatFilter] = useState("ALL");
  const [pendingDeleteId, setPendingDeleteId] = useState(null);
  const [statusBanner, setStatusBanner] = useState("");

  const copy = {
    UZ: {
      festiveTag: "🎄 YANGI YIL MAXSUS ADMIN REJIMI • LOCALHOST CRUD",
      subtitle:
        "Ibrohim_777 omboridagi barcha qurilish mollarini qo'shing, narxlarini yangilang yoki tahrirlang. Barcha o'zgarishlar avtomatik saqlanadi.",
      statTotal: "Jami mahsulotlar",
      statSale: "Yangi yil chegirmada",
      statAvg: "O'rtacha narx",
      statStatus: "Localhost Holati",
      statOnline: "Faol (Saqlangan)",
      previewTitle: "✨ Jonli 4D Karta Ko'rinishi",
      previewHint: "Formani to'ldirganingizda mahsulot kartasi shu yerda jonli yangilanadi",
      imgLabel: "Mahsulot rasmi (URL havola yoki fayl tanlang)",
      imgPlaceholder: "https://images.unsplash.com/...",
      uploadLocalBtn: "📁 Kompyuterdan rasm yuklash",
      quickSamples: "Tezkor rasm:",
      namePlaceholder: "Masalan: Sement M-500 (50 kg)",
      pricePlaceholder: "Masalan: 48000",
      descPlaceholder: "Mahsulotning texnik xususiyatlari va afzalliklari haqida yozing...",
      saleToggle: "🎄 Yangi yil chegirmasini yoqish",
      discountLabel: "Chegirma foizi (%)",
      addSubmitBtn: "➕ Mahsulotni bazaga qo'shish",
      updateSubmitBtn: "💾 O'zgarishlarni saqlash",
      inventoryTitle: "📦 Ombordagi Mahsulotlar Ro'yxati",
      searchAdminPlaceholder: "Admin bazasidan qidirish...",
      editBtn: "Tahrirlash",
      deleteBtn: "O'chirish",
      confirmDelText: "O'chirishni tasdiqlaysizmi?",
      yesDel: "Ha, o'chirish",
      noDel: "Yo'q",
      resetDbBtn: "🔄 Boshlang'ich bazani tiklash",
      msgAdded: "✅ Yangi mahsulot muvaffaqiyatli qo'shildi!",
      msgUpdated: "✅ Mahsulot ma'lumotlari yangilandi!",
      msgDeleted: "🗑️ Mahsulot bazadan o'chirildi!",
      msgReset: "🔄 Boshlang'ich mahsulotlar bazasi qayta tiklandi!",
      noItems: "Ushbu filtr bo'yicha mahsulot topilmadi."
    },
    RU: {
      festiveTag: "🎄 НОВОГОДНИЙ АДМИН-РЕЖИМ • LOCALHOST CRUD",
      subtitle:
        "Добавляйте, редактируйте и удаляйте строительные материалы склада Ibrohim_777. Все изменения мгновенно сохраняются.",
      statTotal: "Всего товаров",
      statSale: "По новогодней скидке",
      statAvg: "Средняя цена",
      statStatus: "Статус Localhost",
      statOnline: "Активен (Сохранено)",
      previewTitle: "✨ Живой 4D Предпросмотр Карточки",
      previewHint: "Карточка товара обновляется в реальном времени при заполнении формы",
      imgLabel: "Фото товара (URL ссылка или выбор файла)",
      imgPlaceholder: "https://images.unsplash.com/...",
      uploadLocalBtn: "📁 Загрузить фото с ПК",
      quickSamples: "Быстрые фото:",
      namePlaceholder: "Например: Цемент М-500 (50 кг)",
      pricePlaceholder: "Например: 48000",
      descPlaceholder: "Опишите технические характеристики и преимущества товара...",
      saleToggle: "🎄 Включить новогоднюю скидку",
      discountLabel: "Процент скидки (%)",
      addSubmitBtn: "➕ Добавить товар в базу",
      updateSubmitBtn: "💾 Сохранить изменения",
      inventoryTitle: "📦 Список Товаров на Складе",
      searchAdminPlaceholder: "Поиск по базе админа...",
      editBtn: "Изменить",
      deleteBtn: "Удалить",
      confirmDelText: "Подтвердить удаление?",
      yesDel: "Да, удалить",
      noDel: "Нет",
      resetDbBtn: "🔄 Восстановить базовый каталог",
      msgAdded: "✅ Новый товар успешно добавлен!",
      msgUpdated: "✅ Данные товара обновлены!",
      msgDeleted: "🗑️ Товар удален из базы!",
      msgReset: "🔄 Базовый каталог успешно восстановлен!",
      noItems: "По данному фильтру товары не найдены."
    },
    EN: {
      festiveTag: "🎄 NEW YEAR ADMIN MODE • LOCALHOST CRUD",
      subtitle:
        "Add, edit, or remove construction materials in Ibrohim_777 inventory. All changes persist automatically.",
      statTotal: "Total Products",
      statSale: "On New Year Sale",
      statAvg: "Average Price",
      statStatus: "Localhost Status",
      statOnline: "Active (Saved)",
      previewTitle: "✨ Live 4D Card Preview",
      previewHint: "The product card updates live as you fill out the form",
      imgLabel: "Product Image (URL link or local file)",
      imgPlaceholder: "https://images.unsplash.com/...",
      uploadLocalBtn: "📁 Upload Local Image",
      quickSamples: "Sample photos:",
      namePlaceholder: "e.g., Cement M-500 (50 kg)",
      pricePlaceholder: "e.g., 48000",
      descPlaceholder: "Write technical specs and key benefits of the product...",
      saleToggle: "🎄 Enable New Year Sale Badge",
      discountLabel: "Discount Percentage (%)",
      addSubmitBtn: "➕ Add Product to Inventory",
      updateSubmitBtn: "💾 Save Product Changes",
      inventoryTitle: "📦 Warehouse Product Inventory",
      searchAdminPlaceholder: "Search admin inventory...",
      editBtn: "Edit",
      deleteBtn: "Delete",
      confirmDelText: "Confirm delete?",
      yesDel: "Yes, Delete",
      noDel: "No",
      resetDbBtn: "🔄 Restore Default Catalog",
      msgAdded: "✅ New product successfully added!",
      msgUpdated: "✅ Product details updated!",
      msgDeleted: "🗑️ Product removed from inventory!",
      msgReset: "🔄 Default product catalog restored!",
      noItems: "No products match this filter."
    }
  }[lang];

  const categoryOptions = [
    "Quruq aralashmalar",
    "G'isht va bloklar",
    "Elektr asboblar",
    "Metall prokat",
    "Bo'yoq va laklar",
    "Tom yopish",
    "Santexnika va quvurlar"
  ];

  const showToast = (msg) => {
    setStatusBanner(msg);
    setTimeout(() => {
      setStatusBanner((prev) => (prev === msg ? "" : prev));
    }, 3000);
  };

  const resetForm = () => {
    setEditingId(null);
    setName("");
    setPrice("");
    setCategory("Quruq aralashmalar");
    setImage("");
    setDescription("");
    setIsNewYearSale(true);
    setDiscount(10);
  };

  const handleLocalFileUpload = (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setImage(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    const numericPrice = Math.max(0, Number(price) || 0);
    if (!name.trim() || numericPrice <= 0) return;

    const payload = {
      name: name.trim(),
      price: numericPrice,
      category: category || "Quruq aralashmalar",
      image: image.trim() || DEFAULT_FALLBACK_IMG,
      description:
        description.trim() ||
        "Ibrohim_777 omboridan sertifikatlangan sifatli qurilish mahsuloti.",
      isNewYearSale: Boolean(isNewYearSale),
      discount: isNewYearSale ? Math.min(90, Math.max(1, Number(discount) || 10)) : 0
    };

    if (editingId) {
      onUpdateProduct({ ...payload, id: editingId });
      showToast(copy.msgUpdated);
    } else {
      onAddProduct({
        ...payload,
        id: `prod-${Date.now()}`
      });
      showToast(copy.msgAdded);
    }

    resetForm();
  };

  const handleStartEdit = (prod) => {
    setEditingId(prod.id);
    setName(prod.name || "");
    setPrice(String(prod.price || ""));
    setCategory(prod.category || "Quruq aralashmalar");
    setImage(prod.image || "");
    setDescription(prod.description || "");
    setIsNewYearSale(Boolean(prod.isNewYearSale));
    setDiscount(Number(prod.discount) || 10);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const confirmDelete = (id) => {
    onDeleteProduct(id);
    setPendingDeleteId(null);
    if (editingId === id) {
      resetForm();
    }
    showToast(copy.msgDeleted);
  };

  const saleCount = useMemo(
    () => products.filter((p) => p.isNewYearSale).length,
    [products]
  );

  const avgPrice = useMemo(() => {
    if (!products.length) return 0;
    const sum = products.reduce((acc, p) => acc + Number(p.price || 0), 0);
    return Math.round(sum / products.length);
  }, [products]);

  const filteredAdminProducts = useMemo(() => {
    const q = adminSearch.trim().toLowerCase();
    return products.filter((item) => {
      const catOk = adminCatFilter === "ALL" || item.category === adminCatFilter;
      const searchOk =
        !q ||
        item.name.toLowerCase().includes(q) ||
        (item.category && item.category.toLowerCase().includes(q));
      return catOk && searchOk;
    });
  }, [products, adminSearch, adminCatFilter]);

  const styles = {
    wrapper: {
      padding: "42px 0 84px"
    },
    container: {
      maxWidth: "1340px",
      margin: "0 auto",
      padding: "0 20px"
    },
    festiveBanner: {
      padding: "28px 30px",
      borderRadius: "24px",
      background:
        "linear-gradient(135deg, rgba(220, 38, 38, 0.18) 0%, rgba(16, 185, 129, 0.16) 50%, rgba(245, 158, 11, 0.18) 100%)",
      border: "1px solid rgba(245, 158, 11, 0.45)",
      boxShadow: theme.shadow4D,
      marginBottom: "28px",
      position: "relative",
      overflow: "hidden"
    },
    statsRow: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))",
      gap: "16px",
      marginBottom: "30px"
    },
    statCard: {
      padding: "18px 20px",
      borderRadius: "18px",
      backgroundColor: theme.bgCard,
      border: `1px solid ${theme.borderSubtle}`,
      boxShadow: theme.shadow4D
    },
    editorGrid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
      gap: "26px",
      marginBottom: "42px",
      alignItems: "start"
    },
    panelBox: {
      padding: "26px",
      borderRadius: "24px",
      backgroundColor: theme.bgCard,
      border: `1px solid ${theme.borderSubtle}`,
      boxShadow: theme.shadow4D
    },
    inputStyle: {
      width: "100%",
      padding: "12px 15px",
      borderRadius: "12px",
      border: `1px solid ${theme.borderSubtle}`,
      backgroundColor: theme.inputBg,
      color: theme.textPrimary,
      fontSize: "0.94rem",
      outline: "none"
    },
    label: {
      display: "block",
      fontSize: "0.84rem",
      fontWeight: 700,
      color: theme.textSecondary,
      marginBottom: "6px"
    },
    productGrid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fill, minmax(290px, 1fr))",
      gap: "20px",
      marginTop: "22px"
    }
  };

  return (
    <div style={styles.wrapper} className="page-enter-4d">
      <div style={styles.container}>
        {/* YANGI YIL BAYRAMONA ADMIN HEADER */}
        <div style={styles.festiveBanner}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "16px" }}>
            <div>
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                  padding: "6px 14px",
                  borderRadius: "999px",
                  backgroundColor: "rgba(220, 38, 38, 0.2)",
                  border: "1px solid rgba(245, 158, 11, 0.45)",
                  color: "#f59e0b",
                  fontSize: "0.8rem",
                  fontWeight: 800,
                  marginBottom: "10px"
                }}
              >
                {copy.festiveTag}
              </div>

              <h1
                style={{
                  fontSize: "clamp(1.65rem, 3.2vw, 2.45rem)",
                  fontWeight: 900,
                  color: theme.textPrimary,
                  marginBottom: "6px"
                }}
              >
                {t.adminHeader}
              </h1>

              <p style={{ color: theme.textSecondary, fontSize: "0.96rem", maxWidth: "760px" }}>
                {copy.subtitle}
              </p>
            </div>

            <div style={{ fontSize: "2.8rem", userSelect: "none" }}>🎄🎁❄️</div>
          </div>
        </div>

        {/* Status Notification Toast */}
        {statusBanner && (
          <div
            style={{
              padding: "14px 18px",
              borderRadius: "14px",
              backgroundColor: "rgba(16, 185, 129, 0.16)",
              border: "1px solid #10b981",
              color: "#10b981",
              fontWeight: 800,
              fontSize: "0.94rem",
              marginBottom: "22px"
            }}
          >
            {statusBanner}
          </div>
        )}

        {/* KPI METRICS ROW */}
        <div style={styles.statsRow}>
          <div style={styles.statCard}>
            <div style={{ fontSize: "0.82rem", color: theme.textSecondary, fontWeight: 700 }}>
              📦 {copy.statTotal}
            </div>
            <div style={{ fontSize: "1.65rem", fontWeight: 900, color: "#f59e0b", marginTop: "4px" }}>
              {products.length}
            </div>
          </div>

          <div style={styles.statCard}>
            <div style={{ fontSize: "0.82rem", color: theme.textSecondary, fontWeight: 700 }}>
              🎄 {copy.statSale}
            </div>
            <div style={{ fontSize: "1.65rem", fontWeight: 900, color: "#ef4444", marginTop: "4px" }}>
              {saleCount}
            </div>
          </div>

          <div style={styles.statCard}>
            <div style={{ fontSize: "0.82rem", color: theme.textSecondary, fontWeight: 700 }}>
              💰 {copy.statAvg}
            </div>
            <div style={{ fontSize: "1.5rem", fontWeight: 900, color: theme.textPrimary, marginTop: "4px" }}>
              {avgPrice.toLocaleString()} {t.currency}
            </div>
          </div>

          <div style={styles.statCard}>
            <div style={{ fontSize: "0.82rem", color: theme.textSecondary, fontWeight: 700 }}>
              ⚡ {copy.statStatus}
            </div>
            <div style={{ fontSize: "1.15rem", fontWeight: 900, color: "#10b981", marginTop: "8px" }}>
              ● {copy.statOnline}
            </div>
          </div>
        </div>

        {/* CRUD FORM + LIVE 4D PREVIEW */}
        <div style={styles.editorGrid}>
          {/* Left: Add / Edit Form */}
          <div style={styles.panelBox}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "18px", gap: "10px" }}>
              <h2 style={{ fontSize: "1.3rem", fontWeight: 900, color: theme.textPrimary }}>
                {editingId ? `✏️ ${t.editProduct}` : `🎅 ${t.addProduct}`}
              </h2>
              {editingId && (
                <button
                  type="button"
                  onClick={resetForm}
                  style={{
                    padding: "6px 12px",
                    borderRadius: "8px",
                    border: "1px solid #ef4444",
                    background: "rgba(239, 68, 68, 0.14)",
                    color: "#ef4444",
                    fontWeight: 700,
                    fontSize: "0.8rem",
                    cursor: "pointer"
                  }}
                >
                  ✕ {t.cancelEdit}
                </button>
              )}
            </div>

            <form onSubmit={handleFormSubmit} style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
              <div>
                <label style={styles.label}>{t.prodName} *</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={copy.namePlaceholder}
                  style={styles.inputStyle}
                />
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(170px, 1fr))", gap: "12px" }}>
                <div>
                  <label style={styles.label}>{t.prodPrice} *</label>
                  <input
                    type="number"
                    required
                    min="1"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    placeholder={copy.pricePlaceholder}
                    style={styles.inputStyle}
                  />
                </div>

                <div>
                  <label style={styles.label}>{t.prodCat}</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    style={{ ...styles.inputStyle, cursor: "pointer", fontWeight: 600 }}
                  >
                    {categoryOptions.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Image URL + Local File Upload */}
              <div>
                <label style={styles.label}>{copy.imgLabel}</label>
                <input
                  type="text"
                  value={image}
                  onChange={(e) => setImage(e.target.value)}
                  placeholder={copy.imgPlaceholder}
                  style={styles.inputStyle}
                />

                <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap", marginTop: "8px" }}>
                  <label
                    style={{
                      padding: "7px 12px",
                      borderRadius: "9px",
                      backgroundColor: "rgba(16, 185, 129, 0.16)",
                      border: "1px solid rgba(16, 185, 129, 0.4)",
                      color: "#10b981",
                      fontSize: "0.78rem",
                      fontWeight: 800,
                      cursor: "pointer"
                    }}
                  >
                    {copy.uploadLocalBtn}
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleLocalFileUpload}
                      style={{ display: "none" }}
                    />
                  </label>

                  <span style={{ fontSize: "0.76rem", color: theme.textSecondary, fontWeight: 700 }}>
                    {copy.quickSamples}
                  </span>
                  {QUICK_SAMPLE_IMAGES.map((sample) => (
                    <button
                      key={sample.label}
                      type="button"
                      onClick={() => setImage(sample.url)}
                      style={{
                        padding: "5px 9px",
                        borderRadius: "7px",
                        border: `1px solid ${theme.borderSubtle}`,
                        backgroundColor: theme.inputBg,
                        color: theme.textPrimary,
                        fontSize: "0.74rem",
                        fontWeight: 700,
                        cursor: "pointer"
                      }}
                    >
                      {sample.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* New Year Sale Controls */}
              <div
                style={{
                  padding: "12px 14px",
                  borderRadius: "12px",
                  backgroundColor: theme.inputBg,
                  border: `1px solid ${theme.borderSubtle}`,
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  flexWrap: "wrap",
                  gap: "10px"
                }}
              >
                <label style={{ display: "flex", alignItems: "center", gap: "8px", cursor: "pointer", fontWeight: 700, fontSize: "0.88rem" }}>
                  <input
                    type="checkbox"
                    checked={isNewYearSale}
                    onChange={(e) => setIsNewYearSale(e.target.checked)}
                    style={{ width: "17px", height: "17px", accentColor: "#dc2626" }}
                  />
                  <span>{copy.saleToggle}</span>
                </label>

                {isNewYearSale && (
                  <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                    <span style={{ fontSize: "0.8rem", color: theme.textSecondary, fontWeight: 700 }}>
                      {copy.discountLabel}:
                    </span>
                    <input
                      type="number"
                      min="1"
                      max="90"
                      value={discount}
                      onChange={(e) => setDiscount(e.target.value)}
                      style={{
                        width: "68px",
                        padding: "6px 8px",
                        borderRadius: "8px",
                        border: `1px solid ${theme.borderSubtle}`,
                        backgroundColor: theme.bgSecondary,
                        color: theme.textPrimary,
                        fontWeight: 800,
                        textAlign: "center"
                      }}
                    />
                  </div>
                )}
              </div>

              <div>
                <label style={styles.label}>{t.prodDesc}</label>
                <textarea
                  rows="3"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder={copy.descPlaceholder}
                  style={{ ...styles.inputStyle, resize: "vertical", fontFamily: "inherit" }}
                />
              </div>

              <button
                type="submit"
                className="btn-4d"
                style={{
                  marginTop: "6px",
                  padding: "14px",
                  borderRadius: "13px",
                  border: "none",
                  background: editingId
                    ? "linear-gradient(135deg, #10b981, #059669)"
                    : "linear-gradient(135deg, #f59e0b, #dc2626)",
                  color: "#ffffff",
                  fontWeight: 800,
                  fontSize: "0.98rem",
                  boxShadow: "0 10px 24px -6px rgba(220, 38, 38, 0.45)"
                }}
              >
                {editingId ? copy.updateSubmitBtn : copy.addSubmitBtn}
              </button>
            </form>
          </div>

          {/* Right: Live 4D Preview Card */}
          <div style={styles.panelBox}>
            <h3 style={{ fontSize: "1.2rem", fontWeight: 900, marginBottom: "4px", color: theme.textPrimary }}>
              {copy.previewTitle}
            </h3>
            <p style={{ fontSize: "0.84rem", color: theme.textSecondary, marginBottom: "18px" }}>
              {copy.previewHint}
            </p>

            <div
              className="card-4d"
              style={{
                maxWidth: "360px",
                margin: "0 auto",
                borderRadius: "20px",
                backgroundColor: theme.bgSecondary,
                border: "1px solid rgba(245, 158, 11, 0.45)",
                boxShadow: theme.shadow4D,
                overflow: "hidden"
              }}
            >
              <div style={{ position: "relative", height: "205px", backgroundColor: theme.inputBg }}>
                <img
                  src={image.trim() || DEFAULT_FALLBACK_IMG}
                  alt="Preview"
                  onError={(e) => {
                    e.currentTarget.src = DEFAULT_FALLBACK_IMG;
                  }}
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />

                <span
                  style={{
                    position: "absolute",
                    top: "12px",
                    left: "12px",
                    padding: "5px 11px",
                    borderRadius: "999px",
                    backgroundColor: "rgba(15, 23, 42, 0.78)",
                    color: "#fff",
                    fontSize: "0.74rem",
                    fontWeight: 700
                  }}
                >
                  {category}
                </span>

                {isNewYearSale && Number(discount) > 0 && (
                  <span
                    style={{
                      position: "absolute",
                      bottom: "12px",
                      left: "12px",
                      padding: "4px 10px",
                      borderRadius: "8px",
                      background: "linear-gradient(135deg, #dc2626, #f59e0b)",
                      color: "#fff",
                      fontSize: "0.75rem",
                      fontWeight: 800
                    }}
                  >
                    🎄 -{discount}%
                  </span>
                )}
              </div>

              <div style={{ padding: "18px" }}>
                <h4 style={{ fontSize: "1.06rem", fontWeight: 800, marginBottom: "8px", color: theme.textPrimary }}>
                  {name.trim() || t.prodName}
                </h4>
                <p style={{ fontSize: "0.85rem", color: theme.textSecondary, lineHeight: 1.5, marginBottom: "14px" }}>
                  {description.trim() || copy.descPlaceholder}
                </p>
                <div
                  style={{
                    paddingTop: "12px",
                    borderTop: `1px solid ${theme.borderSubtle}`,
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center"
                  }}
                >
                  <span style={{ fontSize: "1.14rem", fontWeight: 900, color: "#f59e0b" }}>
                    {(Number(price) || 0).toLocaleString()} {t.currency}
                  </span>
                  <span
                    style={{
                      padding: "7px 14px",
                      borderRadius: "10px",
                      background: "linear-gradient(135deg, #f59e0b, #dc2626)",
                      color: "#fff",
                      fontSize: "0.8rem",
                      fontWeight: 800
                    }}
                  >
                    🛒 {t.addToCart}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* EXISTING PRODUCTS MANAGEMENT LIST */}
        <div style={styles.panelBox}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: "14px",
              marginBottom: "18px"
            }}
          >
            <h2 style={{ fontSize: "1.38rem", fontWeight: 900, color: theme.textPrimary }}>
              {copy.inventoryTitle} ({filteredAdminProducts.length})
            </h2>

            <button
              type="button"
              onClick={() => {
                onResetProducts();
                resetForm();
                showToast(copy.msgReset);
              }}
              className="btn-4d"
              style={{
                padding: "9px 15px",
                borderRadius: "10px",
                border: `1px solid ${theme.borderSubtle}`,
                backgroundColor: theme.inputBg,
                color: theme.textSecondary,
                fontWeight: 700,
                fontSize: "0.82rem"
              }}
            >
              {copy.resetDbBtn}
            </button>
          </div>

          {/* Search & Category Filter inside Admin */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
              gap: "12px"
            }}
          >
            <input
              type="text"
              value={adminSearch}
              onChange={(e) => setAdminSearch(e.target.value)}
              placeholder={`🔍 ${copy.searchAdminPlaceholder}`}
              style={styles.inputStyle}
            />

            <select
              value={adminCatFilter}
              onChange={(e) => setAdminCatFilter(e.target.value)}
              style={{ ...styles.inputStyle, cursor: "pointer", fontWeight: 600 }}
            >
              <option value="ALL">{t.allCategories}</option>
              {categoryOptions.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          {filteredAdminProducts.length === 0 ? (
            <p style={{ textAlign: "center", color: theme.textSecondary, padding: "36px 0" }}>
              {copy.noItems}
            </p>
          ) : (
            <div style={styles.productGrid}>
              {filteredAdminProducts.map((item) => {
                const isConfirmingDel = pendingDeleteId === item.id;
                return (
                  <div
                    key={item.id}
                    style={{
                      borderRadius: "18px",
                      backgroundColor: theme.bgSecondary,
                      border:
                        editingId === item.id
                          ? "2px solid #10b981"
                          : `1px solid ${theme.borderSubtle}`,
                      overflow: "hidden",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between"
                    }}
                  >
                    <div>
                      <div style={{ position: "relative", height: "165px", backgroundColor: theme.inputBg }}>
                        <img
                          src={item.image || DEFAULT_FALLBACK_IMG}
                          alt={item.name}
                          onError={(e) => {
                            e.currentTarget.src = DEFAULT_FALLBACK_IMG;
                          }}
                          style={{ width: "100%", height: "100%", objectFit: "cover" }}
                        />
                        <span
                          style={{
                            position: "absolute",
                            top: "10px",
                            left: "10px",
                            padding: "4px 10px",
                            borderRadius: "999px",
                            backgroundColor: "rgba(15, 23, 42, 0.78)",
                            color: "#fff",
                            fontSize: "0.72rem",
                            fontWeight: 700
                          }}
                        >
                          {item.category}
                        </span>
                      </div>

                      <div style={{ padding: "14px" }}>
                        <h4 style={{ fontSize: "1rem", fontWeight: 800, marginBottom: "6px", color: theme.textPrimary }}>
                          {item.name}
                        </h4>
                        <div style={{ fontSize: "1.05rem", fontWeight: 900, color: "#f59e0b", marginBottom: "6px" }}>
                          {Number(item.price).toLocaleString()} {t.currency}
                        </div>
                        <p
                          style={{
                            fontSize: "0.82rem",
                            color: theme.textSecondary,
                            lineHeight: 1.45,
                            display: "-webkit-box",
                            WebkitLineClamp: 2,
                            WebkitBoxOrient: "vertical",
                            overflow: "hidden"
                          }}
                        >
                          {item.description}
                        </p>
                      </div>
                    </div>

                    <div
                      style={{
                        padding: "12px 14px",
                        borderTop: `1px solid ${theme.borderSubtle}`,
                        backgroundColor: theme.inputBg
                      }}
                    >
                      {!isConfirmingDel ? (
                        <div style={{ display: "flex", gap: "8px" }}>
                          <button
                            type="button"
                            onClick={() => handleStartEdit(item)}
                            className="btn-4d"
                            style={{
                              flex: 1,
                              padding: "9px 10px",
                              borderRadius: "10px",
                              border: "none",
                              backgroundColor: "#f59e0b",
                              color: "#ffffff",
                              fontWeight: 800,
                              fontSize: "0.82rem"
                            }}
                          >
                            ✏️ {copy.editBtn}
                          </button>

                          <button
                            type="button"
                            onClick={() => setPendingDeleteId(item.id)}
                            className="btn-4d"
                            style={{
                              flex: 1,
                              padding: "9px 10px",
                              borderRadius: "10px",
                              border: "none",
                              backgroundColor: "#dc2626",
                              color: "#ffffff",
                              fontWeight: 800,
                              fontSize: "0.82rem"
                            }}
                          >
                            🗑️ {copy.deleteBtn}
                          </button>
                        </div>
                      ) : (
                        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "6px" }}>
                          <span style={{ fontSize: "0.78rem", fontWeight: 800, color: "#ef4444" }}>
                            {copy.confirmDelText}
                          </span>
                          <div style={{ display: "flex", gap: "6px" }}>
                            <button
                              type="button"
                              onClick={() => confirmDelete(item.id)}
                              style={{
                                padding: "6px 10px",
                                borderRadius: "8px",
                                border: "none",
                                backgroundColor: "#dc2626",
                                color: "#fff",
                                fontWeight: 800,
                                fontSize: "0.76rem",
                                cursor: "pointer"
                              }}
                            >
                              {copy.yesDel}
                            </button>
                            <button
                              type="button"
                              onClick={() => setPendingDeleteId(null)}
                              style={{
                                padding: "6px 10px",
                                borderRadius: "8px",
                                border: `1px solid ${theme.borderSubtle}`,
                                backgroundColor: theme.bgSecondary,
                                color: theme.textPrimary,
                                fontWeight: 700,
                                fontSize: "0.76rem",
                                cursor: "pointer"
                              }}
                            >
                              {copy.noDel}
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminPanel;