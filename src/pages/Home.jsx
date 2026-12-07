// src/pages/Home.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Home = ({
  theme,
  t,
  lang,
  products,
  favorites,
  onToggleFavorite,
  onAddToCart
}) => {
  const navigate = useNavigate();
  const [addedFeedbackId, setAddedFeedbackId] = useState(null);

  const handleQuickAdd = (product) => {
    onAddToCart(product);
    setAddedFeedbackId(product.id);
    setTimeout(() => {
      setAddedFeedbackId((prev) => (prev === product.id ? null : prev));
    }, 1100);
  };

  const isFavorite = (id) => favorites.some((item) => item.id === id);

  const featuredProducts = products.slice(0, 6);

  const copy = {
    UZ: {
      stat1Num: "12,000+",
      stat1Label: "Qurilish mollari turi",
      stat2Num: "2 soatda",
      stat2Label: "Toshkent bo'ylab yetkazish",
      stat3Num: "100%",
      stat3Label: "Sertifikatlangan sifat",
      stat4Num: "850+",
      stat4Label: "Doimiy pudratchilar",
      topTitle: "🔥 Yangi Yil Chegirmalari va Top Mahsulotlar",
      topSub: "Eng ko'p xarid qilinayotgan sifatli qurilish materiallari maxsus bayram narxlarida",
      viewAll: "Barcha mahsulotlarni ko'rish →",
      whyTitle: "Nega ustalar va quruvchilar Ibrohim_777 ni tanlaydi?",
      adv1Title: "To'g'ridan-to'g'ri zavod narxlari",
      adv1Desc: "Vositachilarsiz hamkorlik tufayli sement, armatura va g'ishtlarni eng hamyonbop narxda olasiz.",
      adv2Title: "Aniq 4D Kalkulyator",
      adv2Desc: "Xonadon yoki obyekt o'lchamini kiriting — kerakli material miqdorini soniyalar ichida hisoblang.",
      adv3Title: "Maxsus yuk texnikasi",
      adv3Desc: "Gazel, KamAZ va kran-manipulyatorlar orqali og'ir yuklarni obyekt eshigigacha tushirib beramiz.",
      adv4Title: "Yangi yil sovg'alari",
      adv4Desc: "Har bir yirik buyurtma uchun bonus ballar va professional qurilish asboblari sovg'a qilinadi.",
      ctaBannerTitle: "Qancha material ketishini bilmayapsizmi?",
      ctaBannerDesc: "Ibrohim_777 aqlli qurilish kalkulyatori yordamida xarajatlarni oldindan aniq rejalashtiring!",
      card4dTag: "4D SIFAT KAFOLATI",
      card4dHeading: "Ibrohim_777 Premium Ombor",
      card4dNote: "M-500 Sement • A500C Armatura • Gazoblok • Elektr Asboblar"
    },
    RU: {
      stat1Num: "12,000+",
      stat1Label: "Видов стройматериалов",
      stat2Num: "За 2 часа",
      stat2Label: "Доставка по Ташкенту",
      stat3Num: "100%",
      stat3Label: "Сертифицированное качество",
      stat4Num: "850+",
      stat4Label: "Постоянных подрядчиков",
      topTitle: "🔥 Новогодние Скидки и Топ Товары",
      topSub: "Самые востребованные строительные материалы по праздничным ценам",
      viewAll: "Смотреть весь каталог →",
      whyTitle: "Почему мастера и застройщики выбирают Ibrohim_777?",
      adv1Title: "Прямые заводские цены",
      adv1Desc: "Работаем без посредников — цемент, арматура и кирпич по максимально выгодным ценам.",
      adv2Title: "Точный 4D Калькулятор",
      adv2Desc: "Укажите размеры объекта и мгновенно рассчитайте точный объем необходимых материалов.",
      adv3Title: "Собственный спецтранспорт",
      adv3Desc: "Доставим и разгрузим тяжелые грузы манипуляторами прямо на вашу строительную площадку.",
      adv4Title: "Новогодние подарки",
      adv4Desc: "Бонусные баллы и фирменные инструменты в подарок при каждом крупном заказе.",
      ctaBannerTitle: "Не знаете, сколько материалов потребуется?",
      ctaBannerDesc: "Спланируйте бюджет заранее с помощью умного строительного калькулятора Ibrohim_777!",
      card4dTag: "4D ГАРАНТИЯ КАЧЕСТВА",
      card4dHeading: "Премиум Склад Ibrohim_777",
      card4dNote: "Цемент М-500 • Арматура А500С • Газоблоки • Электроинструмент"
    },
    EN: {
      stat1Num: "12,000+",
      stat1Label: "Construction SKUs",
      stat2Num: "In 2 Hours",
      stat2Label: "Fast Tashkent Delivery",
      stat3Num: "100%",
      stat3Label: "Certified Quality",
      stat4Num: "850+",
      stat4Label: "Partner Contractors",
      topTitle: "🔥 New Year Deals & Top Products",
      topSub: "Best-selling certified construction supplies at special holiday rates",
      viewAll: "View Full Catalog →",
      whyTitle: "Why Builders & Contractors Choose Ibrohim_777",
      adv1Title: "Direct Factory Pricing",
      adv1Desc: "Direct partnerships ensure the most competitive prices on cement, rebar, and bricks.",
      adv2Title: "Smart 4D Calculator",
      adv2Desc: "Enter your room or site dimensions to calculate exact material quantities in seconds.",
      adv3Title: "Heavy Fleet Delivery",
      adv3Desc: "Dedicated trucks and crane-manipulators unload heavy orders directly at your site.",
      adv4Title: "New Year Rewards",
      adv4Desc: "Earn bonus points and complimentary professional tools on every bulk order.",
      ctaBannerTitle: "Not sure how much material you need?",
      ctaBannerDesc: "Estimate your project budget accurately in seconds with the Ibrohim_777 Calculator!",
      card4dTag: "4D QUALITY ASSURANCE",
      card4dHeading: "Ibrohim_777 Central Hub",
      card4dNote: "M-500 Cement • A500C Rebar • Aerated Blocks • Power Tools"
    }
  }[lang];

  const styles = {
    heroSection: {
      position: "relative",
      padding: "68px 0 54px",
      overflow: "hidden"
    },
    heroGrid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
      gap: "44px",
      alignItems: "center"
    },
    heroTitle: {
      fontSize: "clamp(2.1rem, 4.4vw, 3.45rem)",
      fontWeight: 900,
      lineHeight: 1.12,
      letterSpacing: "-0.03em",
      margin: "18px 0 18px",
      color: theme.textPrimary
    },
    heroHighlight: {
      background: "linear-gradient(135deg, #f59e0b 0%, #ef4444 60%, #10b981 100%)",
      WebkitBackgroundClip: "text",
      WebkitTextFillColor: "transparent"
    },
    heroSub: {
      fontSize: "1.06rem",
      lineHeight: 1.68,
      color: theme.textSecondary,
      marginBottom: "30px",
      maxWidth: "560px"
    },
    visualStage4D: {
      position: "relative",
      minHeight: "370px",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      perspective: "1200px"
    },
    orbitRing: {
      position: "absolute",
      width: "330px",
      height: "330px",
      borderRadius: "50%",
      border: "2px dashed rgba(245, 158, 11, 0.45)",
      animation: "orbitSpin4D 18s linear infinite",
      pointerEvents: "none"
    },
    floatingShowcase4D: {
      position: "relative",
      width: "100%",
      maxWidth: "430px",
      borderRadius: "26px",
      padding: "24px",
      background: "linear-gradient(145deg, rgba(245, 158, 11, 0.14), rgba(220, 38, 38, 0.14), rgba(16, 185, 129, 0.14))",
      backdropFilter: "blur(18px)",
      border: "1px solid rgba(245, 158, 11, 0.42)",
      boxShadow: theme.shadow4D,
      animation: "float4D 5.5s ease-in-out infinite",
      zIndex: 2
    },
    statsGrid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))",
      gap: "18px",
      marginTop: "48px"
    },
    statCard: {
      padding: "22px",
      borderRadius: "18px",
      backgroundColor: theme.bgCard,
      border: `1px solid ${theme.borderSubtle}`,
      boxShadow: theme.shadow4D,
      textAlign: "center"
    },
    productsGrid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fill, minmax(290px, 1fr))",
      gap: "24px",
      marginTop: "32px"
    },
    productCard: {
      borderRadius: "20px",
      backgroundColor: theme.bgCard,
      border: `1px solid ${theme.borderSubtle}`,
      boxShadow: theme.shadow4D,
      overflow: "hidden",
      display: "flex",
      flexDirection: "column",
      justifyContent: "space-between",
      position: "relative"
    },
    imgBox: {
      position: "relative",
      height: "205px",
      overflow: "hidden",
      backgroundColor: theme.inputBg
    },
    advGrid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
      gap: "22px",
      marginTop: "30px"
    }
  };

  const advantages = [
    { icon: "🏭", title: copy.adv1Title, desc: copy.adv1Desc },
    { icon: "📐", title: copy.adv2Title, desc: copy.adv2Desc },
    { icon: "🚛", title: copy.adv3Title, desc: copy.adv3Desc },
    { icon: "🎁", title: copy.adv4Title, desc: copy.adv4Desc }
  ];

  return (
    <div className="page-enter-4d">
      {/* 1. HERO SECTION */}
      <section style={styles.heroSection}>
        <div style={{ maxWidth: "1320px", margin: "0 auto", padding: "0 20px" }}>
          <div style={styles.heroGrid}>
            <div>
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                  padding: "8px 16px",
                  borderRadius: "999px",
                  fontSize: "0.86rem",
                  fontWeight: 800,
                  background: "linear-gradient(135deg, rgba(220, 38, 38, 0.16), rgba(16, 185, 129, 0.16))",
                  border: "1px solid rgba(245, 158, 11, 0.45)",
                  color: "#f59e0b",
                  animation: "festivePulse 3.5s infinite ease-in-out"
                }}
              >
                {t.heroBadge}
              </div>

              <h1 style={styles.heroTitle}>
                {t.heroTitle.split(" ").slice(0, 3).join(" ")}{" "}
                <span style={styles.heroHighlight}>
                  {t.heroTitle.split(" ").slice(3).join(" ")}
                </span>
              </h1>

              <p style={styles.heroSub}>{t.heroSub}</p>

              <div style={{ display: "flex", gap: "14px", flexWrap: "wrap" }}>
                <button
                  type="button"
                  onClick={() => navigate("/catalog")}
                  className="btn-4d"
                  style={{
                    padding: "14px 28px",
                    borderRadius: "14px",
                    border: "none",
                    background: "linear-gradient(135deg, #f59e0b 0%, #dc2626 100%)",
                    color: "#ffffff",
                    fontWeight: 800,
                    fontSize: "0.98rem",
                    boxShadow: "0 12px 26px -6px rgba(220, 38, 38, 0.48)"
                  }}
                >
                  🧱 {t.exploreBtn}
                </button>

                <button
                  type="button"
                  onClick={() => navigate("/calculator")}
                  className="btn-4d"
                  style={{
                    padding: "14px 26px",
                    borderRadius: "14px",
                    border: `1px solid ${theme.borderSubtle}`,
                    backgroundColor: theme.bgGlass,
                    color: theme.textPrimary,
                    fontWeight: 800,
                    fontSize: "0.98rem",
                    backdropFilter: "blur(10px)"
                  }}
                >
                  🧮 {t.calcBtn}
                </button>
              </div>
            </div>

            {/* 4D Interactive Showcase Card */}
            <div style={styles.visualStage4D}>
              <div style={styles.orbitRing} />
              <div style={styles.floatingShowcase4D}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "14px" }}>
                  <span
                    style={{
                      padding: "5px 12px",
                      borderRadius: "999px",
                      backgroundColor: "rgba(16, 185, 129, 0.2)",
                      color: "#10b981",
                      fontSize: "0.75rem",
                      fontWeight: 800
                    }}
                  >
                    ✨ {copy.card4dTag}
                  </span>
                  <span style={{ fontSize: "1.4rem" }}>🎄</span>
                </div>

                <img
                  src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=900&q=80"
                  alt="Ibrohim_777 Architecture"
                  style={{
                    width: "100%",
                    height: "200px",
                    objectFit: "cover",
                    borderRadius: "16px",
                    marginBottom: "16px",
                    border: "1px solid rgba(255,255,255,0.18)"
                  }}
                />

                <h3 style={{ fontSize: "1.22rem", fontWeight: 800, marginBottom: "6px", color: theme.textPrimary }}>
                  {copy.card4dHeading}
                </h3>
                <p style={{ fontSize: "0.86rem", color: theme.textSecondary, lineHeight: 1.5 }}>
                  {copy.card4dNote}
                </p>
              </div>
            </div>
          </div>

          {/* 2. STATS ROW */}
          <div style={styles.statsGrid}>
            {[
              { num: copy.stat1Num, label: copy.stat1Label, icon: "📦" },
              { num: copy.stat2Num, label: copy.stat2Label, icon: "⚡" },
              { num: copy.stat3Num, label: copy.stat3Label, icon: "🛡️" },
              { num: copy.stat4Num, label: copy.stat4Label, icon: "🤝" }
            ].map((st, index) => (
              <div key={index} style={styles.statCard} className="card-4d">
                <div style={{ fontSize: "1.7rem", marginBottom: "6px" }}>{st.icon}</div>
                <div
                  style={{
                    fontSize: "1.55rem",
                    fontWeight: 900,
                    background: "linear-gradient(135deg, #f59e0b, #ef4444)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent"
                  }}
                >
                  {st.num}
                </div>
                <div style={{ fontSize: "0.88rem", color: theme.textSecondary, fontWeight: 600, marginTop: "4px" }}>
                  {st.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. FEATURED / NEW YEAR SALE PRODUCTS */}
      <section style={{ padding: "54px 0" }}>
        <div style={{ maxWidth: "1320px", margin: "0 auto", padding: "0 20px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: "16px" }}>
            <div>
              <h2
                style={{
                  fontSize: "clamp(1.6rem, 3vw, 2.35rem)",
                  fontWeight: 900,
                  background: "linear-gradient(135deg, #f59e0b 0%, #ef4444 55%, #10b981 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  marginBottom: "8px"
                }}
              >
                {copy.topTitle}
              </h2>
              <p style={{ color: theme.textSecondary, fontSize: "0.98rem" }}>{copy.topSub}</p>
            </div>

            <button
              type="button"
              onClick={() => navigate("/catalog")}
              className="btn-4d"
              style={{
                padding: "11px 20px",
                borderRadius: "12px",
                border: "1px solid rgba(245, 158, 11, 0.45)",
                backgroundColor: "rgba(245, 158, 11, 0.12)",
                color: "#f59e0b",
                fontWeight: 800,
                fontSize: "0.9rem"
              }}
            >
              {copy.viewAll}
            </button>
          </div>

          <div style={styles.productsGrid}>
            {featuredProducts.map((product) => {
              const favActive = isFavorite(product.id);
              const justAdded = addedFeedbackId === product.id;

              return (
                <article key={product.id} style={styles.productCard} className="card-4d">
                  <div>
                    <div style={styles.imgBox}>
                      <img
                        src={product.image}
                        alt={product.name}
                        style={{ width: "100%", height: "100%", objectFit: "cover" }}
                      />

                      {/* Kategoriya badge */}
                      <span
                        style={{
                          position: "absolute",
                          top: "12px",
                          left: "12px",
                          padding: "5px 11px",
                          borderRadius: "999px",
                          backgroundColor: "rgba(15, 23, 42, 0.78)",
                          color: "#f8fafc",
                          fontSize: "0.74rem",
                          fontWeight: 700,
                          backdropFilter: "blur(6px)"
                        }}
                      >
                        {product.category}
                      </span>

                      {/* Yangi yil chegirma badge */}
                      {product.isNewYearSale && product.discount > 0 && (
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

                      {/* Sevimli (Izbrannoe) tugmasi */}
                      <button
                        type="button"
                        onClick={() => onToggleFavorite(product)}
                        aria-label="Favorite"
                        style={{
                          position: "absolute",
                          top: "12px",
                          right: "12px",
                          width: "36px",
                          height: "36px",
                          borderRadius: "50%",
                          border: "none",
                          backgroundColor: favActive ? "#ef4444" : "rgba(15, 23, 42, 0.72)",
                          color: "#ffffff",
                          fontSize: "1rem",
                          cursor: "pointer",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          transition: "transform 0.2s ease"
                        }}
                      >
                        {favActive ? "❤️" : "🤍"}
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
                          lineHeight: 1.5,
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

                  <div
                    style={{
                      padding: "14px 18px 18px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: "10px",
                      borderTop: `1px solid ${theme.borderSubtle}`,
                      marginTop: "10px"
                    }}
                  >
                    <div>
                      <div style={{ fontSize: "1.12rem", fontWeight: 900, color: "#f59e0b" }}>
                        {Number(product.price).toLocaleString()} {t.currency}
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleQuickAdd(product)}
                      className="btn-4d"
                      style={{
                        padding: "10px 16px",
                        borderRadius: "11px",
                        border: "none",
                        background: justAdded
                          ? "linear-gradient(135deg, #10b981, #059669)"
                          : "linear-gradient(135deg, #f59e0b, #dc2626)",
                        color: "#ffffff",
                        fontWeight: 800,
                        fontSize: "0.84rem"
                      }}
                    >
                      {justAdded ? `✓ ${t.added}` : `🛒 ${t.addToCart}`}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. ADVANTAGES & CALCULATOR CTA */}
      <section style={{ padding: "44px 0 74px" }}>
        <div style={{ maxWidth: "1320px", margin: "0 auto", padding: "0 20px" }}>
          <h2
            style={{
              fontSize: "clamp(1.5rem, 2.8vw, 2.1rem)",
              fontWeight: 900,
              color: theme.textPrimary,
              textAlign: "center"
            }}
          >
            {copy.whyTitle}
          </h2>

          <div style={styles.advGrid}>
            {advantages.map((adv, idx) => (
              <div
                key={idx}
                className="card-4d"
                style={{
                  padding: "24px",
                  borderRadius: "20px",
                  backgroundColor: theme.bgCard,
                  border: `1px solid ${theme.borderSubtle}`,
                  boxShadow: theme.shadow4D
                }}
              >
                <div
                  style={{
                    width: "48px",
                    height: "48px",
                    borderRadius: "14px",
                    background: "linear-gradient(135deg, rgba(245,158,11,0.18), rgba(220,38,38,0.18))",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "1.5rem",
                    marginBottom: "14px"
                  }}
                >
                  {adv.icon}
                </div>
                <h3 style={{ fontSize: "1.08rem", fontWeight: 800, marginBottom: "8px", color: theme.textPrimary }}>
                  {adv.title}
                </h3>
                <p style={{ fontSize: "0.9rem", color: theme.textSecondary, lineHeight: 1.58 }}>
                  {adv.desc}
                </p>
              </div>
            ))}
          </div>

          {/* CTA Banner */}
          <div
            className="card-4d"
            style={{
              marginTop: "48px",
              padding: "34px 28px",
              borderRadius: "24px",
              background: "linear-gradient(135deg, rgba(220, 38, 38, 0.16), rgba(245, 158, 11, 0.16), rgba(16, 185, 129, 0.16))",
              border: "1px solid rgba(245, 158, 11, 0.42)",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: "20px"
            }}
          >
            <div style={{ maxWidth: "680px" }}>
              <h3 style={{ fontSize: "1.45rem", fontWeight: 900, marginBottom: "8px", color: theme.textPrimary }}>
                🎄 {copy.ctaBannerTitle}
              </h3>
              <p style={{ color: theme.textSecondary, fontSize: "0.98rem" }}>{copy.ctaBannerDesc}</p>
            </div>
            <button
              type="button"
              onClick={() => navigate("/calculator")}
              className="btn-4d"
              style={{
                padding: "14px 28px",
                borderRadius: "14px",
                border: "none",
                background: "linear-gradient(135deg, #10b981, #059669)",
                color: "#fff",
                fontWeight: 800,
                fontSize: "0.96rem"
              }}
            >
              📐 {t.calcBtn} →
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;