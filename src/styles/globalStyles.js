// src/styles/globalStyles.js

export const getThemeTokens = (isDark) => ({
  bgPrimary: isDark ? "#090d16" : "#f4f7fb",
  bgSecondary: isDark ? "#111827" : "#ffffff",
  bgCard: isDark ? "rgba(22, 30, 46, 0.88)" : "rgba(255, 255, 255, 0.94)",
  bgGlass: isDark ? "rgba(15, 23, 42, 0.78)" : "rgba(255, 255, 255, 0.82)",
  textPrimary: isDark ? "#f8fafc" : "#0f172a",
  textSecondary: isDark ? "#94a3b8" : "#475569",
  accentPrimary: "#f59e0b", // Qurilish oltin-sariq
  accentSecondary: "#dc2626", // Yangi yil qizil
  accentEmerald: "#10b981", // Yangi yil archa yashil
  borderSubtle: isDark ? "rgba(255, 255, 255, 0.1)" : "rgba(15, 23, 42, 0.09)",
  shadow4D: isDark
    ? "0 22px 45px -12px rgba(0, 0, 0, 0.75), 0 0 24px rgba(245, 158, 11, 0.12)"
    : "0 20px 40px -15px rgba(15, 23, 42, 0.15), 0 0 20px rgba(245, 158, 11, 0.08)",
  inputBg: isDark ? "#1e293b" : "#f1f5f9"
});

export const GLOBAL_KEYFRAMES_CSS = `
  * {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  html, body {
    font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    scroll-behavior: smooth;
    overflow-x: hidden;
    -webkit-font-smoothing: antialiased;
  }

  /* 1. 4D Suzuvchi (Levitatsiya) animatsiyasi - titrashsiz GPU */
  @keyframes float4D {
    0%, 100% {
      transform: translate3d(0, 0px, 0) rotateX(0deg) rotateY(0deg);
    }
    50% {
      transform: translate3d(0, -10px, 18px) rotateX(2deg) rotateY(-2deg);
    }
  }

  /* 2. Yangi yil qor yog'ishi */
  @keyframes snowFall {
    0% {
      transform: translate3d(0, -10vh, 0) rotate(0deg);
      opacity: 0;
    }
    15% {
      opacity: 0.85;
    }
    85% {
      opacity: 0.85;
    }
    100% {
      transform: translate3d(25px, 105vh, 0) rotate(360deg);
      opacity: 0;
    }
  }

  /* 3. Yangi yil oltin-qizil yaltirash (Shimmer) */
  @keyframes festivePulse {
    0%, 100% {
      box-shadow: 0 0 12px rgba(220, 38, 38, 0.35), 0 0 24px rgba(245, 158, 11, 0.2);
    }
    50% {
      box-shadow: 0 0 22px rgba(16, 185, 129, 0.45), 0 0 34px rgba(245, 158, 11, 0.35);
    }
  }

  /* 4. Sahifa kirish animatsiyasi */
  @keyframes pageReveal4D {
    from {
      opacity: 0;
      transform: perspective(1000px) translate3d(0, 18px, -25px) rotateX(2deg);
    }
    to {
      opacity: 1;
      transform: perspective(1000px) translate3d(0, 0, 0) rotateX(0deg);
    }
  }

  /* 5. Modal ochilish animatsiyasi */
  @keyframes modalPop4D {
    from {
      opacity: 0;
      transform: perspective(900px) scale3d(0.92, 0.92, 0.92) translate3d(0, 14px, 0);
    }
    to {
      opacity: 1;
      transform: perspective(900px) scale3d(1, 1, 1) translate3d(0, 0, 0);
    }
  }

  /* 6. Aylanuvchi 4D halqa (Hero dekor) */
  @keyframes orbitSpin4D {
    0% {
      transform: rotateX(65deg) rotateZ(0deg);
    }
    100% {
      transform: rotateX(65deg) rotateZ(360deg);
    }
  }

  /* 7. Yurakcha va savatcha impuls */
  @keyframes badgeBounce {
    0%, 100% { transform: scale3d(1, 1, 1); }
    50% { transform: scale3d(1.18, 1.18, 1); }
  }

  /* 8. Nur o'tishi (Shine sweep) */
  @keyframes shineSweep {
    0% { transform: translateX(-120%) skewX(-20deg); }
    100% { transform: translateX(220%) skewX(-20deg); }
  }

  /* 9. Archa chiroqlari miltillashi */
  @keyframes garlandTwinkle {
    0%, 100% { opacity: 1; transform: scale(1); }
    50% { opacity: 0.45; transform: scale(0.85); }
  }

  /* 10. Karta hover 4D chuqurlik klassi (titrashsiz barqaror) */
  .card-4d {
    transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.35s ease, border-color 0.35s ease;
    transform-style: preserve-3d;
    will-change: transform;
  }

  .card-4d:hover {
    transform: perspective(1100px) translateY(-8px) rotateX(2.5deg) rotateY(-2deg);
    border-color: rgba(245, 158, 11, 0.55) !important;
  }

  .btn-4d {
    transition: transform 0.22s cubic-bezier(0.22, 1, 0.36, 1), filter 0.22s ease, box-shadow 0.22s ease;
    cursor: pointer;
    user-select: none;
  }

  .btn-4d:hover {
    transform: translateY(-2px) scale(1.02);
    filter: brightness(1.07);
  }

  .btn-4d:active {
    transform: translateY(1px) scale(0.98);
  }

  .page-enter-4d {
    animation: pageReveal4D 0.48s cubic-bezier(0.22, 1, 0.36, 1) forwards;
  }

  /* Maxsus skrollbar */
  ::-webkit-scrollbar {
    width: 8px;
    height: 8px;
  }
  ::-webkit-scrollbar-track {
    background: rgba(15, 23, 42, 0.15);
  }
  ::-webkit-scrollbar-thumb {
    background: linear-gradient(180deg, #f59e0b, #dc2626);
    border-radius: 999px;
  }
`;

export const createCommonStyles = (theme) => ({
  appWrapper: {
    minHeight: "100vh",
    backgroundColor: theme.bgPrimary,
    color: theme.textPrimary,
    transition: "background-color 0.3s ease, color 0.3s ease",
    position: "relative",
    display: "flex",
    flexDirection: "column"
  },
  container: {
    width: "100%",
    maxWidth: "1320px",
    margin: "0 auto",
    padding: "0 20px"
  },
  section: {
    padding: "64px 0",
    position: "relative",
    zIndex: 2
  },
  sectionTitle: {
    fontSize: "clamp(1.75rem, 3vw, 2.5rem)",
    fontWeight: 800,
    letterSpacing: "-0.02em",
    marginBottom: "12px",
    background: "linear-gradient(135deg, #f59e0b 0%, #ef4444 55%, #10b981 100%)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent"
  },
  badgeFestive: {
    display: "inline-flex",
    alignItems: "center",
    gap: "8px",
    padding: "7px 16px",
    borderRadius: "999px",
    fontSize: "0.85rem",
    fontWeight: 700,
    background: "linear-gradient(135deg, rgba(220, 38, 38, 0.16), rgba(16, 185, 129, 0.16))",
    border: "1px solid rgba(245, 158, 11, 0.4)",
    color: "#f59e0b",
    animation: "festivePulse 3.5s infinite ease-in-out"
  },
  primaryBtn: {
    padding: "12px 24px",
    borderRadius: "12px",
    border: "none",
    fontWeight: 700,
    fontSize: "0.95rem",
    color: "#ffffff",
    background: "linear-gradient(135deg, #f59e0b 0%, #dc2626 100%)",
    boxShadow: "0 10px 24px -6px rgba(220, 38, 38, 0.45)",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "8px"
  },
  secondaryBtn: {
    padding: "12px 24px",
    borderRadius: "12px",
    border: `1px solid ${theme.borderSubtle}`,
    fontWeight: 700,
    fontSize: "0.95rem",
    color: theme.textPrimary,
    backgroundColor: theme.bgGlass,
    backdropFilter: "blur(10px)",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "8px"
  },
  inputField: {
    width: "100%",
    padding: "12px 16px",
    borderRadius: "12px",
    border: `1px solid ${theme.borderSubtle}`,
    backgroundColor: theme.inputBg,
    color: theme.textPrimary,
    fontSize: "0.95rem",
    outline: "none",
    transition: "border-color 0.2s ease"
  }
});