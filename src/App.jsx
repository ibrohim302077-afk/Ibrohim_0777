// src/App.jsx
import React, { useState, useEffect, useMemo } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useLocation,
  useInRouterContext
} from "react-router-dom";

import { INITIAL_PRODUCTS, TRANSLATIONS } from "./data/initialData";
import {
  getThemeTokens,
  GLOBAL_KEYFRAMES_CSS,
  createCommonStyles
} from "./styles/globalStyles";

import NavbarAndModals from "./components/NavbarAndModals";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Catalog from "./pages/Catalog";
import Calculator from "./pages/Calculator";
import Wholesale from "./pages/Wholesale";
import AboutContact from "./pages/AboutContact";
import AdminPanel from "./pages/AdminPanel";

const STORAGE_KEYS = {
  PRODUCTS: "ibrohim_777_products_v1",
  CART: "ibrohim_777_cart_v1",
  FAVORITES: "ibrohim_777_favorites_v1",
  THEME: "ibrohim_777_dark_mode_v1",
  LANG: "ibrohim_777_lang_v1",
  AUTH: "ibrohim_777_admin_session_v1"
};

// Sahifa almashganda yuqoriga silliq qaytarish
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [pathname]);
  return null;
};

// Titrashsiz (GPU-accelerated) Yangi Yil qor parchalari qatlami
const NewYearSnowOverlay = () => {
  const flakes = useMemo(
    () =>
      Array.from({ length: 22 }).map((_, idx) => ({
        id: idx,
        left: `${(idx * 4.7) % 100}%`,
        size: 10 + (idx % 4) * 4,
        duration: 11 + (idx % 6) * 2.4,
        delay: -(idx * 1.1),
        opacity: 0.25 + (idx % 4) * 0.12
      })),
    []
  );

  return (
    <div
      aria-hidden="true"
      style={{
        position: "fixed",
        inset: 0,
        pointerEvents: "none",
        zIndex: 900,
        overflow: "hidden"
      }}
    >
      {flakes.map((flake) => (
        <span
          key={flake.id}
          style={{
            position: "absolute",
            top: "-24px",
            left: flake.left,
            fontSize: `${flake.size}px`,
            opacity: flake.opacity,
            color: "#ffffff",
            textShadow: "0 0 8px rgba(245, 158, 11, 0.45)",
            animation: `snowFall ${flake.duration}s linear ${flake.delay}s infinite`,
            willChange: "transform"
          }}
        >
          ❄
        </span>
      ))}
    </div>
  );
};

const MainAppShell = () => {
  // 1. Dark / Light rejim holati
  const [isDark, setIsDark] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.THEME);
      return saved !== null ? JSON.parse(saved) : true;
    } catch {
      return true;
    }
  });

  // 2. Til holati (UZ / RU / EN)
  const [lang, setLang] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.LANG);
      return saved && TRANSLATIONS[saved] ? saved : "UZ";
    } catch {
      return "UZ";
    }
  });

  // 3. Mahsulotlar bazasi (localStorage bilan sinxron)
  const [products, setProducts] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.PRODUCTS);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // Fallback to initial data
    }
    return INITIAL_PRODUCTS;
  });

  // 4. Savatcha holati
  const [cart, setCart] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.CART);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // 5. Sevimlilar (Izbrannoe) holati
  const [favorites, setFavorites] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.FAVORITES);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // 6. Admin autentifikatsiya holati
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    try {
      return sessionStorage.getItem(STORAGE_KEYS.AUTH) === "true";
    } catch {
      return false;
    }
  });

  const [isLoginOpen, setIsLoginOpen] = useState(false);

  // LocalStorage va SessionStorage sinxronizatsiyasi
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.THEME, JSON.stringify(isDark));
    } catch {}
  }, [isDark]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.LANG, lang);
    } catch {}
  }, [lang]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(products));
    } catch {}
  }, [products]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(cart));
    } catch {}
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.FAVORITES, JSON.stringify(favorites));
    } catch {}
  }, [favorites]);

  const handleLoginSuccess = () => {
    setIsAuthenticated(true);
    try {
      sessionStorage.setItem(STORAGE_KEYS.AUTH, "true");
    } catch {}
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    try {
      sessionStorage.removeItem(STORAGE_KEYS.AUTH);
    } catch {}
  };

  // ADMIN CRUD FUNKSIYALARI
  const handleAddProduct = (newProduct) => {
    setProducts((prev) => [newProduct, ...prev]);
  };

  const handleUpdateProduct = (updatedProduct) => {
    setProducts((prev) =>
      prev.map((item) => (item.id === updatedProduct.id ? updatedProduct : item))
    );
    setCart((prev) =>
      prev.map((item) =>
        item.id === updatedProduct.id
          ? {
              ...item,
              name: updatedProduct.name,
              price: updatedProduct.price,
              image: updatedProduct.image,
              category: updatedProduct.category
            }
          : item
      )
    );
    setFavorites((prev) =>
      prev.map((item) => (item.id === updatedProduct.id ? updatedProduct : item))
    );
  };

  const handleDeleteProduct = (productId) => {
    setProducts((prev) => prev.filter((item) => item.id !== productId));
    setCart((prev) => prev.filter((item) => item.id !== productId));
    setFavorites((prev) => prev.filter((item) => item.id !== productId));
  };

  const handleResetProducts = () => {
    setProducts(INITIAL_PRODUCTS);
  };

  // SAVATCHA VA SEVIMLILAR FUNKSIYALARI
  const handleAddToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const handleUpdateCartQty = (productId, nextQty) => {
    if (nextQty <= 0) {
      setCart((prev) => prev.filter((item) => item.id !== productId));
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.id === productId ? { ...item, qty: nextQty } : item
      )
    );
  };

  const handleRemoveFromCart = (productId) => {
    setCart((prev) => prev.filter((item) => item.id !== productId));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  const handleToggleFavorite = (product) => {
    setFavorites((prev) => {
      const exists = prev.some((item) => item.id === product.id);
      if (exists) {
        return prev.filter((item) => item.id !== product.id);
      }
      return [...prev, product];
    });
  };

  const theme = useMemo(() => getThemeTokens(isDark), [isDark]);
  const commonStyles = useMemo(() => createCommonStyles(theme), [theme]);
  const t = TRANSLATIONS[lang] || TRANSLATIONS.UZ;

  return (
    <div style={commonStyles.appWrapper}>
      <style>{GLOBAL_KEYFRAMES_CSS}</style>
      <ScrollToTop />
      <NewYearSnowOverlay />

      {/* Yuqori menyu, Login modal, Sevimlilar va Savatcha */}
      <NavbarAndModals
        theme={theme}
        isDark={isDark}
        setIsDark={setIsDark}
        lang={lang}
        setLang={setLang}
        t={t}
        isAuthenticated={isAuthenticated}
        onLoginSuccess={handleLoginSuccess}
        onLogout={handleLogout}
        cart={cart}
        onUpdateCartQty={handleUpdateCartQty}
        onRemoveFromCart={handleRemoveFromCart}
        onClearCart={handleClearCart}
        favorites={favorites}
        onToggleFavorite={handleToggleFavorite}
        onAddToCart={handleAddToCart}
        isLoginOpen={isLoginOpen}
        setIsLoginOpen={setIsLoginOpen}
      />

      {/* Asosiy 5 ta Landing Page + 1 ta Himoyalangan Admin Page */}
      <main style={{ flex: 1, position: "relative", zIndex: 2 }}>
        <Routes>
          <Route
            path="/"
            element={
              <Home
                theme={theme}
                t={t}
                lang={lang}
                products={products}
                favorites={favorites}
                onToggleFavorite={handleToggleFavorite}
                onAddToCart={handleAddToCart}
              />
            }
          />
          <Route
            path="/catalog"
            element={
              <Catalog
                theme={theme}
                t={t}
                lang={lang}
                products={products}
                favorites={favorites}
                onToggleFavorite={handleToggleFavorite}
                onAddToCart={handleAddToCart}
              />
            }
          />
          <Route
            path="/calculator"
            element={
              <Calculator
                theme={theme}
                t={t}
                lang={lang}
                products={products}
                onAddToCart={handleAddToCart}
              />
            }
          />
          <Route
            path="/wholesale"
            element={
              <Wholesale
                theme={theme}
                t={t}
                lang={lang}
                products={products}
              />
            }
          />
          <Route
            path="/contact"
            element={<AboutContact theme={theme} t={t} lang={lang} />}
          />
          <Route
            path="/admin"
            element={
              <AdminPanel
                theme={theme}
                t={t}
                lang={lang}
                products={products}
                onAddProduct={handleAddProduct}
                onUpdateProduct={handleUpdateProduct}
                onDeleteProduct={handleDeleteProduct}
                onResetProducts={handleResetProducts}
                isAuthenticated={isAuthenticated}
              />
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      <Footer theme={theme} t={t} lang={lang} />
    </div>
  );
};

// main.jsx da BrowserRouter bor-yo'qligidan qat'i nazar xatosiz ishlovchi wrapper
const App = () => {
  const alreadyInRouter = useInRouterContext();
  if (alreadyInRouter) {
    return <MainAppShell />;
  }
  return (
    <BrowserRouter>
      <MainAppShell />
    </BrowserRouter>
  );
};

export default App;