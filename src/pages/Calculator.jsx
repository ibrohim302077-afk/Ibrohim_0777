// src/pages/Calculator.jsx
import React, { useState, useMemo } from "react";

const Calculator = ({ theme, t, lang, products, onAddToCart }) => {
  const [activeTab, setActiveTab] = useState("brick"); // "brick" | "concrete" | "plaster" | "paint"
  const [lengthM, setLengthM] = useState(10);
  const [heightOrWidthM, setHeightOrWidthM] = useState(3);
  const [thicknessM, setThicknessM] = useState(0.25);
  const [layersCount, setLayersCount] = useState(2);
  const [includeReserve, setIncludeReserve] = useState(true);
  const [addedToCartDone, setAddedToCartDone] = useState(false);

  const copy = {
    UZ: {
      badge: "📐 4D Muhandislik Hisob-Kitobi",
      title: "Qurilish Materiallari Kalkulyatori",
      subtitle: "Xona yoki obyekt o'lchamlarini kiriting — kerakli material miqdori va taxminiy xarajatni soniyalar ichida aniqlang",
      tabBrick: "🧱 Pishgan G'isht",
      tabConcrete: "🏗️ Sement (Beton)",
      tabPlaster: "🪣 Gipsli Suvoq",
      tabPaint: "🎨 Ichki Bo'yoq",
      lengthLabel: "Uzunlik (metr)",
      heightLabel: "Balandlik (metr)",
      widthLabel: "Kenglik (metr)",
      thicknessWallLabel: "Devor qalinligi",
      thicknessSlabLabel: "Beton qalinligi (metr)",
      plasterThicknessLabel: "Suvoq qatlami (mm)",
      paintLayersLabel: "Bo'yoq qatlamlari soni",
      wallSingle: "1 g'isht (25 sm) — ~102 dona/m²",
      wallOneHalf: "1.5 g'isht (38 sm) — ~153 dona/m²",
      wallDouble: "2 g'isht (51 sm) — ~204 dona/m²",
      reserveLabel: "+5% zaxira (kesish va chiqindilar uchun)",
      resultHeading: "Hisob-kitob natijasi",
      areaOrVol: "Hisoblangan maydon / hajm:",
      neededQty: "Kerakli material miqdori:",
      unitPriceLabel: "Joriy narx (1 birlik):",
      estimatedCost: "Taxminiy umumiy summa:",
      addCalculatedBtn: "Hisoblangan miqdorni savatchaga qo'shish",
      addedSuccess: "✓ Savatchaga muvaffaqiyatli qo'shildi!",
      formulaNote: "Eslatma: Narxlar Ibrohim_777 omboridagi joriy narxlar asosida avtomatik yangilanadi."
    },
    RU: {
      badge: "📐 4D Инженерный Расчет",
      title: "Калькулятор Строительных Материалов",
      subtitle: "Введите параметры помещения или объекта — мгновенно рассчитайте точный объем материалов и бюджет",
      tabBrick: "🧱 Красный Кирпич",
      tabConcrete: "🏗️ Цемент (Бетон)",
      tabPlaster: "🪣 Гипсовая Штукатурка",
      tabPaint: "🎨 Интерьерная Краска",
      lengthLabel: "Длина (метры)",
      heightLabel: "Высота (метры)",
      widthLabel: "Ширина (метры)",
      thicknessWallLabel: "Толщина кладки",
      thicknessSlabLabel: "Толщина бетона (метры)",
      plasterThicknessLabel: "Слой штукатурки (мм)",
      paintLayersLabel: "Количество слоев краски",
      wallSingle: "В 1 кирпич (25 см) — ~102 шт/м²",
      wallOneHalf: "В 1.5 кирпича (38 см) — ~153 шт/м²",
      wallDouble: "В 2 кирпича (51 см) — ~204 шт/м²",
      reserveLabel: "+5% запас (на подрезку и бой)",
      resultHeading: "Результат расчета",
      areaOrVol: "Расчетная площадь / объем:",
      neededQty: "Необходимое количество:",
      unitPriceLabel: "Текущая цена (за ед.):",
      estimatedCost: "Ориентировочная стоимость:",
      addCalculatedBtn: "Добавить рассчитанный объем в корзину",
      addedSuccess: "✓ Успешно добавлено в корзину!",
      formulaNote: "Примечание: Цены автоматически синхронизируются с актуальным прайсом склада Ibrohim_777."
    },
    EN: {
      badge: "📐 4D Engineering Estimator",
      title: "Construction Materials Calculator",
      subtitle: "Enter your wall or slab dimensions to compute exact material quantities and project costs in seconds",
      tabBrick: "🧱 Red Bricks",
      tabConcrete: "🏗️ Cement (Concrete)",
      tabPlaster: "🪣 Gypsum Plaster",
      tabPaint: "🎨 Interior Paint",
      lengthLabel: "Length (meters)",
      heightLabel: "Height (meters)",
      widthLabel: "Width (meters)",
      thicknessWallLabel: "Wall Thickness",
      thicknessSlabLabel: "Slab Thickness (meters)",
      plasterThicknessLabel: "Plaster Layer (mm)",
      paintLayersLabel: "Number of Coats",
      wallSingle: "Single Brick (25 cm) — ~102 pcs/m²",
      wallOneHalf: "1.5 Bricks (38 cm) — ~153 pcs/m²",
      wallDouble: "Double Brick (51 cm) — ~204 pcs/m²",
      reserveLabel: "+5% safety reserve (cuts & wastage)",
      resultHeading: "Calculation Summary",
      areaOrVol: "Computed Area / Volume:",
      neededQty: "Required Material Quantity:",
      unitPriceLabel: "Current Unit Price:",
      estimatedCost: "Estimated Total Cost:",
      addCalculatedBtn: "Add Calculated Quantity to Cart",
      addedSuccess: "✓ Added to your shopping cart!",
      formulaNote: "Note: Prices automatically sync with live inventory prices in Ibrohim_777."
    }
  }[lang];

  // Ombordagi mos mahsulotni topish (Admin panelda narx o'zgarsa bu yerda ham yangilanadi)
  const matchedProduct = useMemo(() => {
    if (!products || products.length === 0) return null;
    if (activeTab === "brick") {
      return (
        products.find((p) => p.id === "prod-2") ||
        products.find((p) => p.name.toLowerCase().includes("g'isht") || p.name.toLowerCase().includes("кирпич")) ||
        products[0]
      );
    }
    if (activeTab === "concrete") {
      return (
        products.find((p) => p.id === "prod-1") ||
        products.find((p) => p.name.toLowerCase().includes("sement") || p.name.toLowerCase().includes("цемент")) ||
        products[0]
      );
    }
    if (activeTab === "plaster") {
      return (
        products.find((p) => p.id === "prod-4") ||
        products.find((p) => p.name.toLowerCase().includes("suvoq") || p.name.toLowerCase().includes("knauf")) ||
        products[0]
      );
    }
    return (
      products.find((p) => p.id === "prod-6") ||
      products.find((p) => p.name.toLowerCase().includes("bo'yoq") || p.name.toLowerCase().includes("крас")) ||
      products[0]
    );
  }, [activeTab, products]);

  // Asosiy matematik hisob-kitob
  const calculation = useMemo(() => {
    const L = Math.max(0.1, Number(lengthM) || 0);
    const H = Math.max(0.1, Number(heightOrWidthM) || 0);
    const reserveMultiplier = includeReserve ? 1.05 : 1.0;

    if (activeTab === "brick") {
      const area = L * H;
      const perSqm = thicknessM === 0.51 ? 204 : thicknessM === 0.38 ? 153 : 102;
      const qty = Math.ceil(area * perSqm * reserveMultiplier);
      return {
        dimensionText: `${area.toFixed(2)} m²`,
        quantity: qty,
        unitLabel: lang === "UZ" ? "dona g'isht" : lang === "RU" ? "шт. кирпича" : "bricks"
      };
    }

    if (activeTab === "concrete") {
      const thick = Math.max(0.05, Number(thicknessM) || 0.2);
      const volume = L * H * thick;
      // M-300 beton uchun ~7 qop (50 kg) sement / m³
      const bags = Math.ceil(volume * 7 * reserveMultiplier);
      return {
        dimensionText: `${volume.toFixed(2)} m³`,
        quantity: bags,
        unitLabel: lang === "UZ" ? "qop (50 kg)" : lang === "RU" ? "мешков (50 кг)" : "bags (50 kg)"
      };
    }

    if (activeTab === "plaster") {
      const area = L * H;
      const layerMm = Math.max(5, Number(layersCount) || 15);
      // 1 m² uchun 10 mm qalinlikda ~8.5 kg quruq aralashma (1 qop = 30 kg)
      const totalKg = area * (layerMm / 10) * 8.5 * reserveMultiplier;
      const bags = Math.max(1, Math.ceil(totalKg / 30));
      return {
        dimensionText: `${area.toFixed(2)} m² (${layerMm} mm)`,
        quantity: bags,
        unitLabel: lang === "UZ" ? "qop (30 kg)" : lang === "RU" ? "мешков (30 кг)" : "bags (30 kg)"
      };
    }

    // paint
    const area = L * H;
    const coats = Math.max(1, Math.min(5, Number(layersCount) || 2));
    // 9 litrlik chelak ~ 65 m² (1 qatlam)
    const buckets = Math.max(1, Math.ceil(((area * coats) / 65) * reserveMultiplier));
    return {
      dimensionText: `${area.toFixed(2)} m² (${coats}x)`,
      quantity: buckets,
      unitLabel: lang === "UZ" ? "chelak (9 L)" : lang === "RU" ? "ведер (9 л)" : "buckets (9 L)"
    };
  }, [activeTab, lengthM, heightOrWidthM, thicknessM, layersCount, includeReserve, lang]);

  const unitPrice = matchedProduct ? Number(matchedProduct.price) : 0;
  const totalCost = calculation.quantity * unitPrice;

  const handleAddCalculated = () => {
    if (!matchedProduct || calculation.quantity <= 0) return;
    for (let i = 0; i < Math.min(calculation.quantity, 500); i += 1) {
      onAddToCart(matchedProduct);
    }
    setAddedToCartDone(true);
    setTimeout(() => setAddedToCartDone(false), 1800);
  };

  const handleTabSwitch = (tab) => {
    setActiveTab(tab);
    setAddedToCartDone(false);
    if (tab === "brick") {
      setLengthM(10);
      setHeightOrWidthM(3);
      setThicknessM(0.25);
    } else if (tab === "concrete") {
      setLengthM(8);
      setHeightOrWidthM(6);
      setThicknessM(0.2);
    } else if (tab === "plaster") {
      setLengthM(12);
      setHeightOrWidthM(3);
      setLayersCount(15);
    } else {
      setLengthM(14);
      setHeightOrWidthM(3);
      setLayersCount(2);
    }
  };

  const styles = {
    wrapper: {
      padding: "48px 0 80px"
    },
    container: {
      maxWidth: "1260px",
      margin: "0 auto",
      padding: "0 20px"
    },
    tabsRow: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
      gap: "12px",
      marginBottom: "28px"
    },
    mainGrid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
      gap: "28px",
      alignItems: "stretch"
    },
    panelCard: {
      padding: "28px",
      borderRadius: "24px",
      backgroundColor: theme.bgCard,
      border: `1px solid ${theme.borderSubtle}`,
      boxShadow: theme.shadow4D,
      display: "flex",
      flexDirection: "column",
      justifyContent: "space-between"
    },
    inputBox: {
      width: "100%",
      padding: "13px 16px",
      borderRadius: "12px",
      border: `1px solid ${theme.borderSubtle}`,
      backgroundColor: theme.inputBg,
      color: theme.textPrimary,
      fontSize: "1rem",
      fontWeight: 700,
      outline: "none"
    },
    label: {
      display: "block",
      fontSize: "0.88rem",
      fontWeight: 700,
      color: theme.textSecondary,
      marginBottom: "8px"
    },
    summaryRow: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "14px 0",
      borderBottom: `1px solid ${theme.borderSubtle}`,
      gap: "12px"
    }
  };

  const tabs = [
    { id: "brick", label: copy.tabBrick },
    { id: "concrete", label: copy.tabConcrete },
    { id: "plaster", label: copy.tabPlaster },
    { id: "paint", label: copy.tabPaint }
  ];

  return (
    <div style={styles.wrapper} className="page-enter-4d">
      <div style={styles.container}>
        {/* Header */}
        <div style={{ marginBottom: "32px" }}>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              padding: "6px 14px",
              borderRadius: "999px",
              background: "rgba(16, 185, 129, 0.14)",
              border: "1px solid rgba(16, 185, 129, 0.38)",
              color: "#10b981",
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
          <p style={{ color: theme.textSecondary, fontSize: "1rem", maxWidth: "740px" }}>
            {copy.subtitle}
          </p>
        </div>

        {/* Material Tabs */}
        <div style={styles.tabsRow}>
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => handleTabSwitch(tab.id)}
                className="btn-4d"
                style={{
                  padding: "14px 18px",
                  borderRadius: "16px",
                  border: isActive ? "none" : `1px solid ${theme.borderSubtle}`,
                  background: isActive
                    ? "linear-gradient(135deg, #f59e0b, #dc2626)"
                    : theme.bgCard,
                  color: isActive ? "#ffffff" : theme.textPrimary,
                  fontWeight: 800,
                  fontSize: "0.95rem",
                  boxShadow: isActive ? "0 10px 24px rgba(220, 38, 38, 0.35)" : "none"
                }}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Inputs & Live Result */}
        <div style={styles.mainGrid}>
          {/* Left: Parameters */}
          <div style={styles.panelCard} className="card-4d">
            <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
              <div>
                <label style={styles.label}>{copy.lengthLabel}</label>
                <input
                  type="number"
                  min="0.5"
                  step="0.5"
                  value={lengthM}
                  onChange={(e) => setLengthM(e.target.value)}
                  style={styles.inputBox}
                />
              </div>

              <div>
                <label style={styles.label}>
                  {activeTab === "concrete" ? copy.widthLabel : copy.heightLabel}
                </label>
                <input
                  type="number"
                  min="0.5"
                  step="0.5"
                  value={heightOrWidthM}
                  onChange={(e) => setHeightOrWidthM(e.target.value)}
                  style={styles.inputBox}
                />
              </div>

              {activeTab === "brick" && (
                <div>
                  <label style={styles.label}>{copy.thicknessWallLabel}</label>
                  <select
                    value={thicknessM}
                    onChange={(e) => setThicknessM(Number(e.target.value))}
                    style={{ ...styles.inputBox, cursor: "pointer" }}
                  >
                    <option value={0.25}>{copy.wallSingle}</option>
                    <option value={0.38}>{copy.wallOneHalf}</option>
                    <option value={0.51}>{copy.wallDouble}</option>
                  </select>
                </div>
              )}

              {activeTab === "concrete" && (
                <div>
                  <label style={styles.label}>{copy.thicknessSlabLabel}</label>
                  <input
                    type="number"
                    min="0.05"
                    max="2"
                    step="0.05"
                    value={thicknessM}
                    onChange={(e) => setThicknessM(e.target.value)}
                    style={styles.inputBox}
                  />
                </div>
              )}

              {activeTab === "plaster" && (
                <div>
                  <label style={styles.label}>{copy.plasterThicknessLabel}</label>
                  <input
                    type="number"
                    min="5"
                    max="60"
                    step="5"
                    value={layersCount}
                    onChange={(e) => setLayersCount(e.target.value)}
                    style={styles.inputBox}
                  />
                </div>
              )}

              {activeTab === "paint" && (
                <div>
                  <label style={styles.label}>{copy.paintLayersLabel}</label>
                  <input
                    type="number"
                    min="1"
                    max="4"
                    step="1"
                    value={layersCount}
                    onChange={(e) => setLayersCount(e.target.value)}
                    style={styles.inputBox}
                  />
                </div>
              )}

              <label
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  cursor: "pointer",
                  padding: "12px 14px",
                  borderRadius: "12px",
                  backgroundColor: theme.inputBg,
                  fontWeight: 700,
                  fontSize: "0.9rem"
                }}
              >
                <input
                  type="checkbox"
                  checked={includeReserve}
                  onChange={(e) => setIncludeReserve(e.target.checked)}
                  style={{ width: "18px", height: "18px", accentColor: "#f59e0b" }}
                />
                <span>{copy.reserveLabel}</span>
              </label>
            </div>
          </div>

          {/* Right: 4D Result Card */}
          <div
            style={{
              ...styles.panelCard,
              background:
                "linear-gradient(145deg, rgba(245, 158, 11, 0.1), rgba(220, 38, 38, 0.1), rgba(16, 185, 129, 0.1))"
            }}
            className="card-4d"
          >
            <div>
              <h3 style={{ fontSize: "1.35rem", fontWeight: 900, marginBottom: "14px", color: theme.textPrimary }}>
                🎄 {copy.resultHeading}
              </h3>

              {matchedProduct && (
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "12px",
                    padding: "12px",
                    borderRadius: "14px",
                    backgroundColor: theme.bgSecondary,
                    border: `1px solid ${theme.borderSubtle}`,
                    marginBottom: "16px"
                  }}
                >
                  <img
                    src={matchedProduct.image}
                    alt={matchedProduct.name}
                    style={{ width: "54px", height: "54px", borderRadius: "10px", objectFit: "cover" }}
                  />
                  <div>
                    <div style={{ fontWeight: 800, fontSize: "0.94rem" }}>{matchedProduct.name}</div>
                    <div style={{ fontSize: "0.8rem", color: theme.textSecondary }}>{matchedProduct.category}</div>
                  </div>
                </div>
              )}

              <div style={styles.summaryRow}>
                <span style={{ color: theme.textSecondary, fontWeight: 600 }}>{copy.areaOrVol}</span>
                <strong style={{ fontSize: "1.05rem" }}>{calculation.dimensionText}</strong>
              </div>

              <div style={styles.summaryRow}>
                <span style={{ color: theme.textSecondary, fontWeight: 600 }}>{copy.neededQty}</span>
                <strong style={{ fontSize: "1.2rem", color: "#10b981" }}>
                  {calculation.quantity.toLocaleString()} {calculation.unitLabel}
                </strong>
              </div>

              <div style={styles.summaryRow}>
                <span style={{ color: theme.textSecondary, fontWeight: 600 }}>{copy.unitPriceLabel}</span>
                <strong>
                  {unitPrice.toLocaleString()} {t.currency}
                </strong>
              </div>

              <div style={{ ...styles.summaryRow, borderBottom: "none", paddingTop: "18px" }}>
                <span style={{ fontSize: "1.05rem", fontWeight: 800 }}>{copy.estimatedCost}</span>
                <span
                  style={{
                    fontSize: "1.45rem",
                    fontWeight: 900,
                    color: "#f59e0b"
                  }}
                >
                  {totalCost.toLocaleString()} {t.currency}
                </span>
              </div>
            </div>

            <div style={{ marginTop: "20px" }}>
              <button
                type="button"
                onClick={handleAddCalculated}
                className="btn-4d"
                style={{
                  width: "100%",
                  padding: "15px",
                  borderRadius: "14px",
                  border: "none",
                  background: addedToCartDone
                    ? "linear-gradient(135deg, #10b981, #059669)"
                    : "linear-gradient(135deg, #f59e0b, #dc2626)",
                  color: "#ffffff",
                  fontWeight: 800,
                  fontSize: "0.98rem",
                  boxShadow: "0 12px 26px -6px rgba(220, 38, 38, 0.45)"
                }}
              >
                {addedToCartDone ? copy.addedSuccess : `🛒 ${copy.addCalculatedBtn}`}
              </button>

              <p style={{ fontSize: "0.8rem", color: theme.textSecondary, marginTop: "12px", textAlign: "center" }}>
                {copy.formulaNote}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Calculator;