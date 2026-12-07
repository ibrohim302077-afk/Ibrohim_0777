// src/components/NavbarAndModals.jsx
import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";

const NavbarAndModals = ({
  theme,
  isDark,
  setIsDark,
  lang,
  setLang,
  t,
  isAuthenticated,
  onLoginSuccess,
  onLogout,
  cart,
  onUpdateCartQty,
  onRemoveFromCart,
  onClearCart,
  favorites,
  onToggleFavorite,
  onAddToCart,
  isLoginOpen,
  setIsLoginOpen
}) => {
  const navigate = useNavigate();
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isFavOpen, setIsFavOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Login form state
  const [usernameInput, setUsernameInput] = useState("");
  const [passwordInput, setPasswordInput] = useState("");
  const [loginError, setLoginError] = useState("");
  const [orderSuccessMsg, setOrderSuccessMsg] = useState("");

  const totalCartItems = cart.reduce((acc, item) => acc + item.qty, 0);
  const totalCartPrice = cart.reduce((acc, item) => acc + item.price * item.qty, 0);

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    if (usernameInput.trim() === "1234" && passwordInput.trim() === "11223344") {
      setLoginError("");
      setUsernameInput("");
      setPasswordInput("");
      setIsLoginOpen(false);
      onLoginSuccess();
      navigate("/admin");
    } else {
      setLoginError(t.loginError);
    }
  };

  const handleCheckout = () => {
    if (cart.length === 0) return;
    onClearCart();
    setOrderSuccessMsg(
      lang === "UZ"
        ? "✅ Buyurtmangiz qabul qilindi! Tez orada operator bog'lanadi."
        : lang === "RU"
        ? "✅ Ваш заказ принят! Оператор скоро свяжется с вами."
        : "✅ Your order has been received! An operator will contact you shortly."
    );
    setTimeout(() => {
      setOrderSuccessMsg("");
      setIsCartOpen(false);
    }, 2600);
  };

  const styles = {
    headerWrapper: {
      position: "sticky",
      top: 0,
      zIndex: 1000,
      backgroundColor: theme.bgGlass,
      backdropFilter: "blur(16px)",
      WebkitBackdropFilter: "blur(16px)",
      borderBottom: `1px solid ${theme.borderSubtle}`,
      transition: "all 0.3s ease"
    },
    garlandBar: {
      display: "flex",
      justifyContent: "space-around",
      alignItems: "center",
      height: "8px",
      background: "linear-gradient(90deg, #064e3b, #7f1d1d, #064e3b)",
      overflow: "hidden"
    },
    navContainer: {
      maxWidth: "1320px",
      margin: "0 auto",
      padding: "14px 20px",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      gap: "14px",
      flexWrap: "wrap"
    },
    brandBox: {
      display: "flex",
      alignItems: "center",
      gap: "10px",
      textDecoration: "none",
      cursor: "pointer"
    },
    brandIcon: {
      width: "42px",
      height: "42px",
      borderRadius: "12px",
      background: "linear-gradient(135deg, #f59e0b, #dc2626)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: "1.35rem",
      boxShadow: "0 8px 20px rgba(245, 158, 11, 0.35)"
    },
    brandText: {
      fontSize: "1.35rem",
      fontWeight: 900,
      letterSpacing: "-0.02em",
      background: "linear-gradient(135deg, #f59e0b 0%, #ef4444 100%)",
      WebkitBackgroundClip: "text",
      WebkitTextFillColor: "transparent"
    },
    navLinks: {
      display: "flex",
      alignItems: "center",
      gap: "6px",
      flexWrap: "wrap"
    },
    controlsGroup: {
      display: "flex",
      alignItems: "center",
      gap: "8px",
      flexWrap: "wrap"
    },
    iconBtn: {
      position: "relative",
      width: "40px",
      height: "40px",
      borderRadius: "11px",
      border: `1px solid ${theme.borderSubtle}`,
      backgroundColor: theme.bgSecondary,
      color: theme.textPrimary,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: "1.05rem",
      cursor: "pointer"
    },
    badgeCount: {
      position: "absolute",
      top: "-6px",
      right: "-6px",
      minWidth: "19px",
      height: "19px",
      padding: "0 5px",
      borderRadius: "999px",
      backgroundColor: "#dc2626",
      color: "#fff",
      fontSize: "0.7rem",
      fontWeight: 800,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      animation: "badgeBounce 2s infinite"
    },
    langSelect: {
      padding: "8px 10px",
      borderRadius: "11px",
      border: `1px solid ${theme.borderSubtle}`,
      backgroundColor: theme.bgSecondary,
      color: theme.textPrimary,
      fontWeight: 700,
      fontSize: "0.82rem",
      cursor: "pointer",
      outline: "none"
    },
    overlay: {
      position: "fixed",
      inset: 0,
      backgroundColor: "rgba(2, 6, 23, 0.72)",
      backdropFilter: "blur(6px)",
      zIndex: 2000,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: "16px"
    },
    modalCard: {
      width: "100%",
      maxWidth: "430px",
      borderRadius: "22px",
      backgroundColor: theme.bgSecondary,
      border: `1px solid ${theme.borderSubtle}`,
      boxShadow: theme.shadow4D,
      padding: "28px",
      animation: "modalPop4D 0.32s cubic-bezier(0.22, 1, 0.36, 1) forwards",
      position: "relative"
    },
    drawerOverlay: {
      position: "fixed",
      inset: 0,
      backgroundColor: "rgba(2, 6, 23, 0.65)",
      backdropFilter: "blur(5px)",
      zIndex: 2100,
      display: "flex",
      justifyContent: "flex-end"
    },
    drawerPanel: {
      width: "100%",
      maxWidth: "420px",
      height: "100%",
      backgroundColor: theme.bgSecondary,
      borderLeft: `1px solid ${theme.borderSubtle}`,
      padding: "24px",
      display: "flex",
      flexDirection: "column",
      justifyContent: "space-between",
      overflowY: "auto",
      animation: "pageReveal4D 0.3s ease forwards"
    }
  };

  const getNavLinkStyle = ({ isActive }) => ({
    padding: "8px 14px",
    borderRadius: "10px",
    textDecoration: "none",
    fontSize: "0.9rem",
    fontWeight: isActive ? 800 : 600,
    color: isActive ? "#ffffff" : theme.textPrimary,
    background: isActive ? "linear-gradient(135deg, #f59e0b, #dc2626)" : "transparent",
    transition: "all 0.22s ease"
  });

  const garlandColors = ["#ef4444", "#f59e0b", "#10b981", "#3b82f6", "#ec4899"];

  return (
    <>
      <header style={styles.headerWrapper}>
        {/* Yangi yil chiroqlari */}
        <div style={styles.garlandBar}>
          {Array.from({ length: 24 }).map((_, idx) => (
            <span
              key={idx}
              style={{
                width: "7px",
                height: "7px",
                borderRadius: "50%",
                backgroundColor: garlandColors[idx % garlandColors.length],
                boxShadow: `0 0 8px ${garlandColors[idx % garlandColors.length]}`,
                animation: `garlandTwinkle ${1.2 + (idx % 4) * 0.35}s infinite ease-in-out`
              }}
            />
          ))}
        </div>

        <div style={styles.navContainer}>
          {/* Brand Logo */}
          <div style={styles.brandBox} onClick={() => navigate("/")}>
            <div style={styles.brandIcon}>🏗️</div>
            <div>
              <div style={styles.brandText}>{t.brand}</div>
              <div style={{ fontSize: "0.7rem", color: theme.textSecondary, fontWeight: 600 }}>
                🎄 QURILISH MOLLARI 4D
              </div>
            </div>
          </div>

          {/* 5 ta Landing Page + Admin link */}
          <nav style={styles.navLinks}>
            <NavLink to="/" style={getNavLinkStyle} end>
              {t.navHome}
            </NavLink>
            <NavLink to="/catalog" style={getNavLinkStyle}>
              {t.navCatalog}
            </NavLink>
            <NavLink to="/calculator" style={getNavLinkStyle}>
              {t.navCalc}
            </NavLink>
            <NavLink to="/wholesale" style={getNavLinkStyle}>
              {t.navWholesale}
            </NavLink>
            <NavLink to="/contact" style={getNavLinkStyle}>
              {t.navContact}
            </NavLink>
            {isAuthenticated && (
              <NavLink
                to="/admin"
                style={({ isActive }) => ({
                  ...getNavLinkStyle({ isActive }),
                  border: "1px solid #10b981",
                  background: isActive
                    ? "linear-gradient(135deg, #059669, #dc2626)"
                    : "rgba(16, 185, 129, 0.14)"
                })}
              >
                🎅 {t.navAdmin}
              </NavLink>
            )}
          </nav>

          {/* O'ng taraf boshqaruv tugmalari */}
          <div style={styles.controlsGroup}>
            {/* Til tanlash UZ / RU / EN */}
            <select
              value={lang}
              onChange={(e) => setLang(e.target.value)}
              style={styles.langSelect}
              aria-label="Language"
            >
              <option value="UZ">🇺🇿 UZ</option>
              <option value="RU">🇷🇺 RU</option>
              <option value="EN">🇬🇧 EN</option>
            </select>

            {/* Dark / Light rejim */}
            <button
              type="button"
              onClick={() => setIsDark(!isDark)}
              style={styles.iconBtn}
              className="btn-4d"
              title={isDark ? "Light Mode" : "Dark Mode"}
            >
              {isDark ? "☀️" : "🌙"}
            </button>

            {/* Sevimlilar (Izbrannoe) */}
            <button
              type="button"
              onClick={() => setIsFavOpen(true)}
              style={styles.iconBtn}
              className="btn-4d"
              title={t.favTitle}
            >
              ❤️
              {favorites.length > 0 && (
                <span style={styles.badgeCount}>{favorites.length}</span>
              )}
            </button>

            {/* Savatcha */}
            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              style={styles.iconBtn}
              className="btn-4d"
              title={t.cartTitle}
            >
              🛒
              {totalCartItems > 0 && (
                <span style={styles.badgeCount}>{totalCartItems}</span>
              )}
            </button>

            {/* Login / Logout tugmasi */}
            {!isAuthenticated ? (
              <button
                type="button"
                onClick={() => {
                  setLoginError("");
                  setIsLoginOpen(true);
                }}
                className="btn-4d"
                style={{
                  padding: "9px 16px",
                  borderRadius: "11px",
                  border: "none",
                  background: "linear-gradient(135deg, #f59e0b, #dc2626)",
                  color: "#fff",
                  fontWeight: 700,
                  fontSize: "0.86rem"
                }}
              >
                🔐 {t.loginBtn}
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  onLogout();
                  navigate("/");
                }}
                className="btn-4d"
                style={{
                  padding: "9px 14px",
                  borderRadius: "11px",
                  border: "1px solid #ef4444",
                  background: "rgba(239, 68, 68, 0.14)",
                  color: "#ef4444",
                  fontWeight: 700,
                  fontSize: "0.84rem"
                }}
              >
                🚪 {t.logoutBtn}
              </button>
            )}
          </div>
        </div>
      </header>

      {/* LOGIN MODAL */}
      {isLoginOpen && (
        <div style={styles.overlay} onClick={() => setIsLoginOpen(false)}>
          <div style={styles.modalCard} onClick={(e) => e.stopPropagation()}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "18px" }}>
              <h3 style={{ fontSize: "1.3rem", fontWeight: 800, color: theme.textPrimary }}>
                🎄 {t.loginTitle}
              </h3>
              <button
                type="button"
                onClick={() => setIsLoginOpen(false)}
                style={{
                  background: "transparent",
                  border: "none",
                  color: theme.textSecondary,
                  fontSize: "1.3rem",
                  cursor: "pointer"
                }}
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleLoginSubmit} style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
              <div>
                <label style={{ display: "block", fontSize: "0.85rem", fontWeight: 600, marginBottom: "6px", color: theme.textSecondary }}>
                  {t.loginUser}
                </label>
                <input
                  type="text"
                  required
                  value={usernameInput}
                  onChange={(e) => setUsernameInput(e.target.value)}
                  placeholder="••••"
                  style={{
                    width: "100%",
                    padding: "12px 14px",
                    borderRadius: "12px",
                    border: `1px solid ${theme.borderSubtle}`,
                    backgroundColor: theme.inputBg,
                    color: theme.textPrimary,
                    fontSize: "0.95rem",
                    outline: "none"
                  }}
                />
              </div>

              <div>
                <label style={{ display: "block", fontSize: "0.85rem", fontWeight: 600, marginBottom: "6px", color: theme.textSecondary }}>
                  {t.loginPass}
                </label>
                <input
                  type="password"
                  required
                  value={passwordInput}
                  onChange={(e) => setPasswordInput(e.target.value)}
                  placeholder="••••••••"
                  style={{
                    width: "100%",
                    padding: "12px 14px",
                    borderRadius: "12px",
                    border: `1px solid ${theme.borderSubtle}`,
                    backgroundColor: theme.inputBg,
                    color: theme.textPrimary,
                    fontSize: "0.95rem",
                    outline: "none"
                  }}
                />
              </div>

              {loginError && (
                <div
                  style={{
                    padding: "10px 12px",
                    borderRadius: "10px",
                    backgroundColor: "rgba(239, 68, 68, 0.14)",
                    border: "1px solid rgba(239, 68, 68, 0.4)",
                    color: "#ef4444",
                    fontSize: "0.85rem",
                    fontWeight: 600
                  }}
                >
                  ⚠️ {loginError}
                </div>
              )}

              <button
                type="submit"
                className="btn-4d"
                style={{
                  marginTop: "6px",
                  padding: "13px",
                  borderRadius: "12px",
                  border: "none",
                  background: "linear-gradient(135deg, #f59e0b, #dc2626)",
                  color: "#fff",
                  fontWeight: 800,
                  fontSize: "1rem"
                }}
              >
                {t.loginSubmit} →
              </button>
            </form>
          </div>
        </div>
      )}

      {/* SEVIMLILAR DRAWER */}
      {isFavOpen && (
        <div style={styles.drawerOverlay} onClick={() => setIsFavOpen(false)}>
          <div style={styles.drawerPanel} onClick={(e) => e.stopPropagation()}>
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
                <h3 style={{ fontSize: "1.25rem", fontWeight: 800 }}>❤️ {t.favTitle}</h3>
                <button
                  type="button"
                  onClick={() => setIsFavOpen(false)}
                  style={{ background: "transparent", border: "none", color: theme.textSecondary, fontSize: "1.3rem", cursor: "pointer" }}
                >
                  ✕
                </button>
              </div>

              {favorites.length === 0 ? (
                <p style={{ color: theme.textSecondary, textAlign: "center", marginTop: "40px" }}>
                  {t.emptyFav}
                </p>
              ) : (
                <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                  {favorites.map((item) => (
                    <div
                      key={item.id}
                      style={{
                        display: "flex",
                        gap: "12px",
                        padding: "12px",
                        borderRadius: "14px",
                        backgroundColor: theme.inputBg,
                        alignItems: "center"
                      }}
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        style={{ width: "58px", height: "58px", borderRadius: "10px", objectFit: "cover" }}
                      />
                      <div style={{ flex: 1 }}>
                        <div style={{ fontWeight: 700, fontSize: "0.9rem" }}>{item.name}</div>
                        <div style={{ color: "#f59e0b", fontWeight: 800, fontSize: "0.85rem" }}>
                          {Number(item.price).toLocaleString()} {t.currency}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => onAddToCart(item)}
                        style={{
                          padding: "7px 10px",
                          borderRadius: "8px",
                          border: "none",
                          background: "#10b981",
                          color: "#fff",
                          fontWeight: 700,
                          fontSize: "0.78rem",
                          cursor: "pointer"
                        }}
                      >
                        +🛒
                      </button>
                      <button
                        type="button"
                        onClick={() => onToggleFavorite(item)}
                        style={{
                          padding: "7px 9px",
                          borderRadius: "8px",
                          border: "none",
                          background: "rgba(239,68,68,0.18)",
                          color: "#ef4444",
                          cursor: "pointer"
                        }}
                      >
                        🗑️
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* SAVATCHA DRAWER */}
      {isCartOpen && (
        <div style={styles.drawerOverlay} onClick={() => setIsCartOpen(false)}>
          <div style={styles.drawerPanel} onClick={(e) => e.stopPropagation()}>
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
                <h3 style={{ fontSize: "1.25rem", fontWeight: 800 }}>🛒 {t.cartTitle}</h3>
                <button
                  type="button"
                  onClick={() => setIsCartOpen(false)}
                  style={{ background: "transparent", border: "none", color: theme.textSecondary, fontSize: "1.3rem", cursor: "pointer" }}
                >
                  ✕
                </button>
              </div>

              {orderSuccessMsg && (
                <div
                  style={{
                    padding: "14px",
                    borderRadius: "12px",
                    backgroundColor: "rgba(16, 185, 129, 0.16)",
                    border: "1px solid #10b981",
                    color: "#10b981",
                    fontWeight: 700,
                    marginBottom: "16px"
                  }}
                >
                  {orderSuccessMsg}
                </div>
              )}

              {cart.length === 0 ? (
                <p style={{ color: theme.textSecondary, textAlign: "center", marginTop: "40px" }}>
                  {t.emptyCart}
                </p>
              ) : (
                <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                  {cart.map((item) => (
                    <div
                      key={item.id}
                      style={{
                        display: "flex",
                        gap: "12px",
                        padding: "12px",
                        borderRadius: "14px",
                        backgroundColor: theme.inputBg,
                        alignItems: "center"
                      }}
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        style={{ width: "58px", height: "58px", borderRadius: "10px", objectFit: "cover" }}
                      />
                      <div style={{ flex: 1 }}>
                        <div style={{ fontWeight: 700, fontSize: "0.88rem" }}>{item.name}</div>
                        <div style={{ color: "#f59e0b", fontWeight: 800, fontSize: "0.84rem" }}>
                          {(item.price * item.qty).toLocaleString()} {t.currency}
                        </div>
                        <div style={{ display: "flex", alignItems: "center", gap: "8px", marginTop: "6px" }}>
                          <button
                            type="button"
                            onClick={() => onUpdateCartQty(item.id, item.qty - 1)}
                            style={{
                              width: "26px",
                              height: "26px",
                              borderRadius: "7px",
                              border: `1px solid ${theme.borderSubtle}`,
                              background: theme.bgSecondary,
                              color: theme.textPrimary,
                              cursor: "pointer",
                              fontWeight: 800
                            }}
                          >
                            -
                          </button>
                          <span style={{ fontWeight: 800, fontSize: "0.88rem" }}>{item.qty}</span>
                          <button
                            type="button"
                            onClick={() => onUpdateCartQty(item.id, item.qty + 1)}
                            style={{
                              width: "26px",
                              height: "26px",
                              borderRadius: "7px",
                              border: `1px solid ${theme.borderSubtle}`,
                              background: theme.bgSecondary,
                              color: theme.textPrimary,
                              cursor: "pointer",
                              fontWeight: 800
                            }}
                          >
                            +
                          </button>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemoveFromCart(item.id)}
                        style={{
                          padding: "7px 9px",
                          borderRadius: "8px",
                          border: "none",
                          background: "rgba(239,68,68,0.18)",
                          color: "#ef4444",
                          cursor: "pointer"
                        }}
                      >
                        🗑️
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {cart.length > 0 && (
              <div style={{ borderTop: `1px solid ${theme.borderSubtle}`, paddingTop: "16px", marginTop: "16px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "14px", fontWeight: 800, fontSize: "1.1rem" }}>
                  <span>{t.total}</span>
                  <span style={{ color: "#f59e0b" }}>
                    {totalCartPrice.toLocaleString()} {t.currency}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleCheckout}
                  className="btn-4d"
                  style={{
                    width: "100%",
                    padding: "14px",
                    borderRadius: "12px",
                    border: "none",
                    background: "linear-gradient(135deg, #10b981, #059669)",
                    color: "#fff",
                    fontWeight: 800,
                    fontSize: "1rem"
                  }}
                >
                  🎄 {t.checkout}
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
};

export default NavbarAndModals;