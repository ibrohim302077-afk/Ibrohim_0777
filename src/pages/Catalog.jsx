// src/pages/Catalog.jsx
import React, { useState, useMemo } from "react";

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80";

const Catalog = ({
  theme,
  t,
  lang,
  products,
  favorites,
  onToggleFavorite,
  onAddToCart
}) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("ALL");
  const [sortBy, setSortBy] = useState("default");
  const [onlyNewYearSale, setOnlyNewYearSale] = useState(false);
  const [addedId, setAddedId] = useState(null);
  const [detailProduct, setDetailProduct] = useState(null);

  const copy = {
    UZ: {
      badge: "❄️ Ibrohim_777 To'liq Assortiment",
      title: "Qurilish Mollari 4D Katalogi",
      subtitle: "Barcha turdagi qurilish va ta'mirlash materiallarini qulay filtrlar yordamida toping",
      sortDefault: "Saralash: Standart",
      sortPriceAsc: "Arzonroqdan qimmatroqqa",
      sortPriceDesc: "Qimmatroqdan arzonroqqa",
      sortName: "Nomi bo'yicha (A-Z)",
      saleFilter: "🎄 Faqat Yangi Yil chegirmalari",
      foundCount: "Topilgan mahsulotlar:",
      resetFilters: "Filtrlarni tozalash",
      emptyTitle: "Hech qanday mahsulot topilmadi",
      emptyDesc: "Qidiruv so'zini o'zgartirib ko'ring yoki barcha kategoriyalarni tanlang.",
      quickView: "Batafsil",
      inStock: "Omborda mavjud",
      closeBtn: "Yopish"
    },
    RU: {
      badge: "❄️ Полный Ассортимент Ibrohim_777",
      title: "4D Каталог Стройматериалов",
      subtitle: "Находите любые строительные и отделочные материалы с помощью удобных фильтров",
      sortDefault: "Сортировка: По умолчанию",
      sortPriceAsc: "Сначала дешевле",
      sortPriceDesc: "Сначала дороже",
      sortName: "По названию (А-Я)",
      saleFilter: "🎄 Только Новогодние скидки",
      foundCount: "Найдено товаров:",
      resetFilters: "Сбросить фильтры",
      emptyTitle: "Товары не найдены",
      emptyDesc: "Попробуйте изменить запрос или выберите все категории.",
      quickView: "Подробнее",
      inStock: "В наличии на складе",
      closeBtn: "Закрыть"
    },
    EN: {
      badge: "❄️ Full Ibrohim_777 Inventory",
      title: "4D Construction Materials Catalog",
      subtitle: "Find all construction and renovation supplies using smart filters and instant search",
      sortDefault: "Sort: Default",
      sortPriceAsc: "Price: Low to High",
      sortPriceDesc: "Price: High to Low",
      sortName: "Name: A to Z",
      saleFilter: "🎄 New Year Deals Only",
      foundCount: "Products found:",
      resetFilters: "Reset Filters",
      emptyTitle: "No products found",
      emptyDesc: "Try adjusting your search query or selecting all categories.",
      quickView: "Details",
      inStock: "In Stock",
      closeBtn: "Close"
    }
  }[lang];

  // Mavjud kategoriyalarni dinamik yig'ish
  const categories = useMemo(() => {
    const uniqueCats = Array.from(
      new Set(products.map((item) => item.category).filter(Boolean))
    );
    return ["ALL", ...uniqueCats];
  }, [products]);

  // Filtrlash va saralash
  const filteredProducts = useMemo(() => {
    return products
      .filter((item) => {
        const matchesCat =
          selectedCategory === "ALL" || item.category === selectedCategory;
        const matchesSale = !onlyNewYearSale || Boolean(item.isNewYearSale);
        const q = searchQuery.trim().toLowerCase();
        const matchesSearch =
          !q ||
          item.name.toLowerCase().includes(q) ||
          (item.description && item.description.toLowerCase().includes(q)) ||
          (item.category && item.category.toLowerCase().includes(q));
        return matchesCat && matchesSale && matchesSearch;
      })
      .sort((a, b) => {
        if (sortBy === "price-asc") return Number(a.price) - Number(b.price);
        if (sortBy === "price-desc") return Number(b.price) - Number(a.price);
        if (sortBy === "name") return a.name.localeCompare(b.name);
        return 0;
      });
  }, [products, selectedCategory, onlyNewYearSale, searchQuery, sortBy]);

  const handleAdd = (product) => {
    onAddToCart(product);
    setAddedId(product.id);
    setTimeout(() => {
      setAddedId((prev) => (prev === product.id ? null : prev));
    }, 1100);
  };

  const isFav = (id) => favorites.some((f) => f.id === id);

  const resetAll = () => {
    setSearchQuery("");
    setSelectedCategory("ALL");
    setSortBy("default");
    setOnlyNewYearSale(false);
  };

  const styles = {
    pageWrapper: {
      padding: "46px 0 80px"
    },
    container: {
      maxWidth: "1320px",
      margin: "0 auto",
      padding: "0 20px"
    },
    headerBox: {
      marginBottom: "30px"
    },
    filterPanel: {
      padding: "22px",
      borderRadius: "22px",
      backgroundColor: theme.bgCard,
      border: `1px solid ${theme.borderSubtle}`,
      boxShadow: theme.shadow4D,
      marginBottom: "28px",
      display: "flex",
      flexDirection: "column",
      gap: "18px"
    },
    topControls: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))",
      gap: "14px",
      alignItems: "center"
    },
    inputStyle: {
      width: "100%",
      padding: "12px 16px",
      borderRadius: "12px",
      border: `1px solid ${theme.borderSubtle}`,
      backgroundColor: theme.inputBg,
      color: theme.textPrimary,
      fontSize: "0.94rem",
      outline: "none"
    },
    categoryRow: {
      display: "flex",
      alignItems: "center",
      gap: "8px",
      flexWrap: "wrap"
    },
    grid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fill, minmax(290px, 1fr))",
      gap: "24px"
    },
    card: {
      borderRadius: "20px",
      backgroundColor: theme.bgCard,
      border: `1px solid ${theme.borderSubtle}`,
      boxShadow: theme.shadow4D,
      overflow: "hidden",
      display: "flex",
      flexDirection: "column",
      justifyContent: "space-between"
    },
    modalOverlay: {
      position: "fixed",
      inset: 0,
      backgroundColor: "rgba(2, 6, 23, 0.75)",
      backdropFilter: "blur(6px)",
      zIndex: 2200,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: "16px"
    },
    modalBox: {
      width: "100%",
      maxWidth: "620px",
      borderRadius: "24px",
      backgroundColor: theme.bgSecondary,
      border: `1px solid ${theme.borderSubtle}`,
      boxShadow: theme.shadow4D,
      overflow: "hidden",
      animation: "modalPop4D 0.3s cubic-bezier(0.22, 1, 0.36, 1) forwards"
    }
  };

  return (
    <div style={styles.pageWrapper} className="page-enter-4d">
      <div style={styles.container}>
        {/* Sahifa sarlavhasi */}
        <div style={styles.headerBox}>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              padding: "6px 14px",
              borderRadius: "999px",
              background: "rgba(245, 158, 11, 0.14)",
              border: "1px solid rgba(245, 158, 11, 0.38)",
              color: "#f59e0b",
              fontSize: "0.84rem",
              fontWeight: 800,
              marginBottom: "12px"
            }}
          >
            {copy.badge}
          </div>

          <h1
            style={{
              fontSize: "clamp(1.85rem, 3.5vw, 2.75rem)",
              fontWeight: 900,
              background: "linear-gradient(135deg, #f59e0b 0%, #ef4444 55%, #10b981 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              marginBottom: "8px"
            }}
          >
            {copy.title}
          </h1>
          <p style={{ color: theme.textSecondary, fontSize: "1rem" }}>{copy.subtitle}</p>
        </div>

        {/* Qidiruv va Filtrlar Paneli */}
        <div style={styles.filterPanel}>
          <div style={styles.topControls}>
            {/* Qidiruv */}
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={`🔍 ${t.searchPlaceholder}`}
              style={styles.inputStyle}
            />

            {/* Saralash */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              style={{ ...styles.inputStyle, cursor: "pointer", fontWeight: 600 }}
            >
              <option value="default">{copy.sortDefault}</option>
              <option value="price-asc">{copy.sortPriceAsc}</option>
              <option value="price-desc">{copy.sortPriceDesc}</option>
              <option value="name">{copy.sortName}</option>
            </select>

            {/* Yangi Yil chegirmasi tugmasi */}
            <button
              type="button"
              onClick={() => setOnlyNewYearSale(!onlyNewYearSale)}
              className="btn-4d"
              style={{
                padding: "12px 16px",
                borderRadius: "12px",
                border: onlyNewYearSale
                  ? "1px solid #dc2626"
                  : `1px solid ${theme.borderSubtle}`,
                background: onlyNewYearSale
                  ? "linear-gradient(135deg, rgba(220, 38, 38, 0.2), rgba(245, 158, 11, 0.2))"
                  : theme.inputBg,
                color: onlyNewYearSale ? "#ef4444" : theme.textPrimary,
                fontWeight: 800,
                fontSize: "0.88rem"
              }}
            >
              {copy.saleFilter}
            </button>
          </div>

          {/* Kategoriya tugmalari */}
          <div style={styles.categoryRow}>
            {categories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className="btn-4d"
                  style={{
                    padding: "8px 16px",
                    borderRadius: "999px",
                    border: active ? "none" : `1px solid ${theme.borderSubtle}`,
                    background: active
                      ? "linear-gradient(135deg, #f59e0b, #dc2626)"
                      : theme.inputBg,
                    color: active ? "#ffffff" : theme.textPrimary,
                    fontWeight: 700,
                    fontSize: "0.84rem"
                  }}
                >
                  {cat === "ALL" ? t.allCategories : cat}
                </button>
              );
            })}
          </div>

          {/* Topilganlar soni va tozalash */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: "10px",
              paddingTop: "10px",
              borderTop: `1px solid ${theme.borderSubtle}`,
              fontSize: "0.88rem",
              color: theme.textSecondary
            }}
          >
            <span>
              {copy.foundCount}{" "}
              <strong style={{ color: "#f59e0b" }}>{filteredProducts.length}</strong>
            </span>

            {(searchQuery || selectedCategory !== "ALL" || onlyNewYearSale || sortBy !== "default") && (
              <button
                type="button"
                onClick={resetAll}
                style={{
                  background: "transparent",
                  border: "none",
                  color: "#ef4444",
                  fontWeight: 700,
                  cursor: "pointer",
                  fontSize: "0.86rem"
                }}
              >
                ✕ {copy.resetFilters}
              </button>
            )}
          </div>
        </div>

        {/* Mahsulotlar ro'yxati */}
        {filteredProducts.length === 0 ? (
          <div
            style={{
              padding: "56px 24px",
              borderRadius: "22px",
              backgroundColor: theme.bgCard,
              border: `1px solid ${theme.borderSubtle}`,
              textAlign: "center"
            }}
          >
            <div style={{ fontSize: "2.8rem", marginBottom: "12px" }}>📦</div>
            <h3 style={{ fontSize: "1.25rem", fontWeight: 800, marginBottom: "8px" }}>
              {copy.emptyTitle}
            </h3>
            <p style={{ color: theme.textSecondary, marginBottom: "18px" }}>{copy.emptyDesc}</p>
            <button
              type="button"
              onClick={resetAll}
              className="btn-4d"
              style={{
                padding: "11px 22px",
                borderRadius: "12px",
                border: "none",
                background: "linear-gradient(135deg, #f59e0b, #dc2626)",
                color: "#fff",
                fontWeight: 800
              }}
            >
              {copy.resetFilters}
            </button>
          </div>
        ) : (
          <div style={styles.grid}>
            {filteredProducts.map((product) => {
              const fav = isFav(product.id);
              const isAdded = addedId === product.id;

              return (
                <article key={product.id} style={styles.card} className="card-4d">
                  <div>
                    <div style={{ position: "relative", height: "210px", backgroundColor: theme.inputBg, overflow: "hidden" }}>
                      <img
                        src={product.image || FALLBACK_IMAGE}
                        alt={product.name}
                        onError={(e) => {
                          e.currentTarget.src = FALLBACK_IMAGE;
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
                        {product.category}
                      </span>

                      {product.isNewYearSale && Number(product.discount) > 0 && (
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
                          🎄 -{product.discount}%
                        </span>
                      )}

                      <button
                        type="button"
                        onClick={() => onToggleFavorite(product)}
                        style={{
                          position: "absolute",
                          top: "12px",
                          right: "12px",
                          width: "36px",
                          height: "36px",
                          borderRadius: "50%",
                          border: "none",
                          backgroundColor: fav ? "#ef4444" : "rgba(15, 23, 42, 0.72)",
                          color: "#fff",
                          fontSize: "1rem",
                          cursor: "pointer",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center"
                        }}
                      >
                        {fav ? "❤️" : "🤍"}
                      </button>
                    </div>

                    <div style={{ padding: "18px 18px 10px" }}>
                      <h3 style={{ fontSize: "1.06rem", fontWeight: 800, marginBottom: "8px", color: theme.textPrimary }}>
                        {product.name}
                      </h3>
                      <p
                        style={{
                          fontSize: "0.86rem",
                          color: theme.textSecondary,
                          lineHeight: 1.52,
                          display: "-webkit-box",
                          WebkitLineClamp: 2,
                          WebkitBoxOrient: "vertical",
                          overflow: "hidden"
                        }}
                      >
                        {product.description}
                      </p>
                    </div>
                  </div>

                  <div style={{ padding: "14px 18px 18px", borderTop: `1px solid ${theme.borderSubtle}`, marginTop: "10px" }}>
                    <div style={{ fontSize: "1.14rem", fontWeight: 900, color: "#f59e0b", marginBottom: "12px" }}>
                      {Number(product.price).toLocaleString()} {t.currency}
                    </div>

                    <div style={{ display: "flex", gap: "8px" }}>
                      <button
                        type="button"
                        onClick={() => setDetailProduct(product)}
                        className="btn-4d"
                        style={{
                          flex: 1,
                          padding: "10px 12px",
                          borderRadius: "11px",
                          border: `1px solid ${theme.borderSubtle}`,
                          backgroundColor: theme.inputBg,
                          color: theme.textPrimary,
                          fontWeight: 700,
                          fontSize: "0.84rem"
                        }}
                      >
                        👁️ {copy.quickView}
                      </button>

                      <button
                        type="button"
                        onClick={() => handleAdd(product)}
                        className="btn-4d"
                        style={{
                          flex: 1.4,
                          padding: "10px 12px",
                          borderRadius: "11px",
                          border: "none",
                          background: isAdded
                            ? "linear-gradient(135deg, #10b981, #059669)"
                            : "linear-gradient(135deg, #f59e0b, #dc2626)",
                          color: "#fff",
                          fontWeight: 800,
                          fontSize: "0.84rem"
                        }}
                      >
                        {isAdded ? `✓ ${t.added}` : `🛒 ${t.addToCart}`}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      {/* MAHSULOT TAFSILOTLARI MODALI */}
      {detailProduct && (
        <div style={styles.modalOverlay} onClick={() => setDetailProduct(null)}>
          <div style={styles.modalBox} onClick={(e) => e.stopPropagation()}>
            <div style={{ position: "relative", height: "260px", backgroundColor: theme.inputBg }}>
              <img
                src={detailProduct.image || FALLBACK_IMAGE}
                alt={detailProduct.name}
                onError={(e) => {
                  e.currentTarget.src = FALLBACK_IMAGE;
                }}
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
              <button
                type="button"
                onClick={() => setDetailProduct(null)}
                style={{
                  position: "absolute",
                  top: "14px",
                  right: "14px",
                  width: "38px",
                  height: "38px",
                  borderRadius: "50%",
                  border: "none",
                  backgroundColor: "rgba(15, 23, 42, 0.82)",
                  color: "#fff",
                  fontSize: "1.1rem",
                  cursor: "pointer"
                }}
              >
                ✕
              </button>
            </div>

            <div style={{ padding: "24px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "10px", marginBottom: "10px", flexWrap: "wrap" }}>
                <span
                  style={{
                    padding: "5px 12px",
                    borderRadius: "999px",
                    backgroundColor: "rgba(245, 158, 11, 0.16)",
                    color: "#f59e0b",
                    fontSize: "0.8rem",
                    fontWeight: 800
                  }}
                >
                  {detailProduct.category}
                </span>

                <span style={{ color: "#10b981", fontSize: "0.84rem", fontWeight: 700 }}>
                  ✓ {copy.inStock}
                </span>
              </div>

              <h2 style={{ fontSize: "1.45rem", fontWeight: 900, marginBottom: "10px", color: theme.textPrimary }}>
                {detailProduct.name}
              </h2>

              <p style={{ color: theme.textSecondary, lineHeight: 1.62, fontSize: "0.95rem", marginBottom: "20px" }}>
                {detailProduct.description}
              </p>

              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  flexWrap: "wrap",
                  gap: "14px",
                  paddingTop: "16px",
                  borderTop: `1px solid ${theme.borderSubtle}`
                }}
              >
                <div style={{ fontSize: "1.35rem", fontWeight: 900, color: "#f59e0b" }}>
                  {Number(detailProduct.price).toLocaleString()} {t.currency}
                </div>

                <div style={{ display: "flex", gap: "10px" }}>
                  <button
                    type="button"
                    onClick={() => onToggleFavorite(detailProduct)}
                    className="btn-4d"
                    style={{
                      padding: "11px 16px",
                      borderRadius: "12px",
                      border: `1px solid ${theme.borderSubtle}`,
                      backgroundColor: theme.inputBg,
                      color: theme.textPrimary,
                      fontWeight: 700
                    }}
                  >
                    {isFav(detailProduct.id) ? "❤️" : "🤍"}
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      handleAdd(detailProduct);
                      setDetailProduct(null);
                    }}
                    className="btn-4d"
                    style={{
                      padding: "11px 22px",
                      borderRadius: "12px",
                      border: "none",
                      background: "linear-gradient(135deg, #f59e0b, #dc2626)",
                      color: "#fff",
                      fontWeight: 800
                    }}
                  >
                    🛒 {t.addToCart}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Catalog;