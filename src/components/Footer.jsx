// src/components/Footer.jsx
import React from "react";
import { Link } from "react-router-dom";

const Footer = ({ theme, t, lang }) => {
  const styles = {
    footer: {
      marginTop: "auto",
      backgroundColor: theme.bgSecondary,
      borderTop: `1px solid ${theme.borderSubtle}`,
      position: "relative",
      overflow: "hidden",
      zIndex: 5
    },
    festiveRibbon: {
      height: "4px",
      width: "100%",
      background: "linear-gradient(90deg, #dc2626, #f59e0b, #10b981, #f59e0b, #dc2626)"
    },
    container: {
      maxWidth: "1320px",
      margin: "0 auto",
      padding: "56px 20px 28px"
    },
    grid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
      gap: "36px",
      marginBottom: "42px"
    },
    brandTitle: {
      fontSize: "1.5rem",
      fontWeight: 900,
      background: "linear-gradient(135deg, #f59e0b 0%, #ef4444 100%)",
      WebkitBackgroundClip: "text",
      WebkitTextFillColor: "transparent",
      marginBottom: "12px",
      display: "inline-block"
    },
    colTitle: {
      fontSize: "1.05rem",
      fontWeight: 800,
      color: theme.textPrimary,
      marginBottom: "16px",
      display: "flex",
      alignItems: "center",
      gap: "8px"
    },
    linkList: {
      listStyle: "none",
      display: "flex",
      flexDirection: "column",
      gap: "10px"
    },
    navLink: {
      color: theme.textSecondary,
      textDecoration: "none",
      fontSize: "0.92rem",
      fontWeight: 500,
      transition: "color 0.2s ease, transform 0.2s ease",
      display: "inline-block"
    },
    infoItem: {
      color: theme.textSecondary,
      fontSize: "0.92rem",
      lineHeight: 1.6,
      marginBottom: "10px",
      display: "flex",
      alignItems: "flex-start",
      gap: "10px"
    },
    promoCard: {
      padding: "20px",
      borderRadius: "18px",
      background: "linear-gradient(135deg, rgba(220, 38, 38, 0.12), rgba(16, 185, 129, 0.12))",
      border: "1px solid rgba(245, 158, 11, 0.35)",
      boxShadow: theme.shadow4D
    },
    bottomBar: {
      borderTop: `1px solid ${theme.borderSubtle}`,
      paddingTop: "22px",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      flexWrap: "wrap",
      gap: "12px",
      color: theme.textSecondary,
      fontSize: "0.85rem"
    }
  };

  const labels = {
    UZ: {
      pages: "Sahifalar",
      categories: "Yo'nalishlar",
      contact: "Markaziy Ombor",
      cat1: "Sement va quruq aralashmalar",
      cat2: "Pishgan g'isht va gazoblok",
      cat3: "Armatura va metall prokat",
      cat4: "Elektr asboblar va bo'yoqlar",
      address: "Toshkent sh., Shayxontohur tumani, Quruvchilar ko'chasi, 777-uy",
      hours: "Har kuni: 08:00 — 21:00 (Dam olish kunlarisiz)",
      promoTitle: "🎄 Yangi Yil Aksiyasi 2027",
      promoText: "5 000 000 so'mdan ortiq xaridlarga Toshkent bo'ylab bepul yetkazib berish va sovg'a sertifikati!",
      rights: "Barcha huquqlar himoyalangan."
    },
    RU: {
      pages: "Страницы",
      categories: "Направления",
      contact: "Центральный Склад",
      cat1: "Цемент и сухие смеси",
      cat2: "Кирпич и газоблоки",
      cat3: "Арматура и металлопрокат",
      cat4: "Электроинструменты и краски",
      address: "г. Ташкент, Шайхантахурский р-н, ул. Строителей, 777",
      hours: "Ежедневно: 08:00 — 21:00 (Без выходных)",
      promoTitle: "🎄 Новогодняя Акция 2027",
      promoText: "Бесплатная доставка по Ташкенту и подарочный сертификат при заказе от 5 000 000 сум!",
      rights: "Все права защищены."
    },
    EN: {
      pages: "Pages",
      categories: "Categories",
      contact: "Central Warehouse",
      cat1: "Cement & Dry Mixes",
      cat2: "Bricks & Aerated Blocks",
      cat3: "Rebar & Rolled Metal",
      cat4: "Power Tools & Paints",
      address: "777 Builders Street, Shaykhontohur District, Tashkent",
      hours: "Daily: 08:00 — 21:00 (Open 7 days a week)",
      promoTitle: "🎄 New Year Offer 2027",
      promoText: "Free delivery across Tashkent and a festive gift voucher on orders over 5,000,000 UZS!",
      rights: "All rights reserved."
    }
  }[lang];

  return (
    <footer style={styles.footer}>
      <div style={styles.festiveRibbon} />

      <div style={styles.container}>
        <div style={styles.grid}>
          {/* 1-ustun: Brend haqida */}
          <div>
            <div style={styles.brandTitle}>🏗️ {t.brand}</div>
            <p style={{ color: theme.textSecondary, fontSize: "0.92rem", lineHeight: 1.65, marginBottom: "18px" }}>
              {t.footerDesc}
            </p>
            <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
              <span
                style={{
                  padding: "6px 12px",
                  borderRadius: "999px",
                  backgroundColor: theme.inputBg,
                  fontSize: "0.8rem",
                  fontWeight: 700,
                  color: "#10b981"
                }}
              >
                ✓ 100% Original
              </span>
              <span
                style={{
                  padding: "6px 12px",
                  borderRadius: "999px",
                  backgroundColor: theme.inputBg,
                  fontSize: "0.8rem",
                  fontWeight: 700,
                  color: "#f59e0b"
                }}
              >
                🚚 24/7 Yetkazish
              </span>
            </div>
          </div>

          {/* 2-ustun: 5 ta asosiy sahifa */}
          <div>
            <h4 style={styles.colTitle}>🧭 {labels.pages}</h4>
            <ul style={styles.linkList}>
              <li>
                <Link to="/" style={styles.navLink}>
                  → {t.navHome}
                </Link>
              </li>
              <li>
                <Link to="/catalog" style={styles.navLink}>
                  → {t.navCatalog}
                </Link>
              </li>
              <li>
                <Link to="/calculator" style={styles.navLink}>
                  → {t.navCalc}
                </Link>
              </li>
              <li>
                <Link to="/wholesale" style={styles.navLink}>
                  → {t.navWholesale}
                </Link>
              </li>
              <li>
                <Link to="/contact" style={styles.navLink}>
                  → {t.navContact}
                </Link>
              </li>
            </ul>
          </div>

          {/* 3-ustun: Mahsulot turlari */}
          <div>
            <h4 style={styles.colTitle}>🧱 {labels.categories}</h4>
            <ul style={styles.linkList}>
              <li style={{ color: theme.textSecondary, fontSize: "0.9rem" }}>• {labels.cat1}</li>
              <li style={{ color: theme.textSecondary, fontSize: "0.9rem" }}>• {labels.cat2}</li>
              <li style={{ color: theme.textSecondary, fontSize: "0.9rem" }}>• {labels.cat3}</li>
              <li style={{ color: theme.textSecondary, fontSize: "0.9rem" }}>• {labels.cat4}</li>
            </ul>
          </div>

          {/* 4-ustun: Aloqa va Yangi yil aksiya kartasi */}
          <div>
            <h4 style={styles.colTitle}>📍 {labels.contact}</h4>
            <div style={styles.infoItem}>
              <span>🏢</span>
              <span>{labels.address}</span>
            </div>
            <div style={styles.infoItem}>
              <span>📞</span>
              <span style={{ fontWeight: 700, color: theme.textPrimary }}>+998 (90) 777-00-77</span>
            </div>
            <div style={styles.infoItem}>
              <span>⏰</span>
              <span>{labels.hours}</span>
            </div>

            <div style={styles.promoCard} className="card-4d">
              <div style={{ fontWeight: 800, fontSize: "0.95rem", color: "#f59e0b", marginBottom: "6px" }}>
                {labels.promoTitle}
              </div>
              <p style={{ fontSize: "0.82rem", color: theme.textSecondary, lineHeight: 1.5 }}>
                {labels.promoText}
              </p>
            </div>
          </div>
        </div>

        {/* Pastki mualliflik qatori */}
        <div style={styles.bottomBar}>
          <div>
            © {new Date().getFullYear()} <strong>{t.brand}</strong>. {labels.rights}
          </div>
          <div style={{ display: "flex", gap: "16px", fontWeight: 600 }}>
            <span>❄️ 4D Architecture Edition</span>
            <span>UZ • RU • EN</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;