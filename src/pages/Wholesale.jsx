// src/pages/Wholesale.jsx
import React, { useState } from "react";

const Wholesale = ({ theme, t, lang, products }) => {
  const [companyName, setCompanyName] = useState("");
  const [contactPerson, setContactPerson] = useState("");
  const [phone, setPhone] = useState("");
  const [selectedTier, setSelectedTier] = useState("PRO");
  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const copy = {
    UZ: {
      badge: "🤝 B2B & Ulgurji Hamkorlik 2027",
      title: "Qurilish Kompaniyalari va Ustalar Uchun Ulgurji Narxlar",
      subtitle:
        "Ibrohim_777 bilan to'g'ridan-to'g'ri zavod narxlarida ishlang: 22% gacha ulgurji chegirmalar, shaxsiy menejer va obyektga uzluksiz yetkazib berish.",
      tiersTitle: "🎄 Yangi Yil Ulgurji Chegirma Paketlari",
      tier1Name: "START BRIGADA",
      tier1Volume: "10 000 000 so'mdan",
      tier1Discount: "-8% chegirma",
      tier1Features: [
        "Barcha qurilish mollariga 8% doimiy chegirma",
        "Toshkent bo'ylab 3 soat ichida tezkor yetkazish",
        "Elektron hisob-faktura (Didox / Soliq) hujjatlari",
        "Yangi yil sovg'a to'plami"
      ],
      tier2Name: "PRO PUDRATCHI",
      tier2Volume: "50 000 000 so'mdan",
      tier2Discount: "-15% chegirma",
      tier2Tag: "ENG OMMABOP",
      tier2Features: [
        "Sement, armatura va g'ishtga 15% gacha chegirma",
        "Shaxsiy B2B menejer va ustuvor yuklash",
        "Kran-manipulyator xizmatiga 50% chegirma",
        "Omborda mahsulotni 14 kungacha bron qilish"
      ],
      tier3Name: "VIP DEVELOPER",
      tier3Volume: "150 000 000 so'mdan",
      tier3Discount: "-22% chegirma",
      tier3Features: [
        "Maksimal zavod narxlari (22% gacha tejamkorlik)",
        "Bepul yuk tashish va tushirib berish (24/7)",
        "Bo'lib to'lash va shartnoma asosida kredit liniyasi",
        "Obyektga bepul muhandis-maslahatchi chiqishi"
      ],
      selectPlanBtn: "Paketni tanlash",
      selectedPlanBtn: "✓ Tanlangan paket",
      fleetTitle: "🚛 Shaxsiy Avtopark va Logistika",
      fleet1: "Gazel Next (2 tonnagacha) — Tezkor kichik buyurtmalar",
      fleet2: "ISUZU / KamAZ (15 tonnagacha) — G'isht, sement va qum",
      fleet3: "Kran-Manipulyator (10 tonna) — Gazoblok va armatura tushirish",
      fleet4: "Shalanda / Fura (22 tonna) — Viloyatlarga ulgurji reyslar",
      formTitle: "📋 Ulgurji Prayst-List va Shartnoma So'rovi",
      formSub: "Ma'lumotlaringizni qoldiring — 15 daqiqa ichida shaxsiy chegirmali tijorat taklifini yuboramiz.",
      companyLabel: "Kompaniya yoki brigada nomi",
      companyPlaceholder: "Masalan: Bunyodkor Stroy MCHJ",
      personLabel: "Mas'ul shaxs ismi",
      personPlaceholder: "Ismingizni kiriting",
      phoneLabel: "Telefon raqamingiz",
      phonePlaceholder: "+998 (90) 123-45-67",
      tierSelectLabel: "Hamkorlik darajasi",
      notesLabel: "Kerakli mahsulotlar ro'yxati (ixtiyoriy)",
      notesPlaceholder: "Masalan: 200 qop M-500 sement, 3 tonna 12mm armatura...",
      submitBtn: "Tijorat taklifi olish",
      successMsg:
        "🎉 Arizangiz qabul qilindi! Ibrohim_777 B2B bo'limi mutaxassisi 15 daqiqa ichida siz bilan bog'lanadi."
    },
    RU: {
      badge: "🤝 B2B и Оптовое Сотрудничество 2027",
      title: "Оптовые Цены для Застройщиков и Строительных Бригад",
      subtitle:
        "Работайте с Ibrohim_777 напрямую по заводским ценам: оптовые скидки до 22%, персональный менеджер и бесперебойная доставка на объект.",
      tiersTitle: "🎄 Новогодние Оптовые Пакеты Скидок",
      tier1Name: "СТАРТ БРИГАДА",
      tier1Volume: "От 10 000 000 сум",
      tier1Discount: "Скидка -8%",
      tier1Features: [
        "Постоянная скидка 8% на весь ассортимент",
        "Оперативная доставка по Ташкенту за 3 часа",
        "Полный пакет ЭСФ и закрывающих документов",
        "Фирменный новогодний подарок"
      ],
      tier2Name: "ПРО ПОДРЯДЧИК",
      tier2Volume: "От 50 000 000 сум",
      tier2Discount: "Скидка -15%",
      tier2Tag: "ПОПУЛЯРНЫЙ",
      tier2Features: [
        "Скидка до 15% на цемент, арматуру и кирпич",
        "Персональный B2B менеджер и приоритетная отгрузка",
        "Скидка 50% на услуги крана-манипулятора",
        "Бесплатная бронь товара на складе до 14 дней"
      ],
      tier3Name: "VIP ДЕВЕЛОПЕР",
      tier3Volume: "От 150 000 000 сум",
      tier3Discount: "Скидка -22%",
      tier3Features: [
        "Максимальные заводские цены (экономия до 22%)",
        "Бесплатная доставка и разгрузка спецтехникой 24/7",
        "Гибкая отсрочка платежа по договору",
        "Бесплатный выезд инженера-сметчика на объект"
      ],
      selectPlanBtn: "Выбрать пакет",
      selectedPlanBtn: "✓ Выбранный пакет",
      fleetTitle: "🚛 Собственный Автопарк и Логистика",
      fleet1: "Газель Next (до 2 тонн) — Срочные малотоннажные заказы",
      fleet2: "ISUZU / КамАЗ (до 15 тонн) — Кирпич, цемент и сыпучие грузы",
      fleet3: "Кран-Манипулятор (10 тонн) — Разгрузка газоблоков и арматуры",
      fleet4: "Фура / Длинномер (22 тонны) — Оптовые рейсы по регионам",
      formTitle: "📋 Запрос Оптового Прайс-Листа и Договора",
      formSub: "Оставьте контакты — мы подготовим персональное коммерческое предложение за 15 минут.",
      companyLabel: "Название компании или бригады",
      companyPlaceholder: "Например: ООО СтройИнвест",
      personLabel: "Контактное лицо",
      personPlaceholder: "Введите ваше имя",
      phoneLabel: "Номер телефона",
      phonePlaceholder: "+998 (90) 123-45-67",
      tierSelectLabel: "Уровень сотрудничества",
      notesLabel: "Список нужных материалов (необязательно)",
      notesPlaceholder: "Например: 200 мешков цемента М-500, 3 тонны арматуры...",
      submitBtn: "Получить коммерческое предложение",
      successMsg:
        "🎉 Заявка принята! Специалист B2B отдела Ibrohim_777 свяжется с вами в течение 15 минут."
    },
    EN: {
      badge: "🤝 B2B & Wholesale Partnership 2027",
      title: "Wholesale Factory Pricing for Contractors & Developers",
      subtitle:
        "Partner directly with Ibrohim_777 for factory-gate rates: up to 22% bulk discounts, a dedicated account manager, and uninterrupted site delivery.",
      tiersTitle: "🎄 New Year Wholesale Discount Tiers",
      tier1Name: "STARTER CREW",
      tier1Volume: "From 10,000,000 UZS",
      tier1Discount: "-8% Discount",
      tier1Features: [
        "Flat 8% discount across all building materials",
        "Fast 3-hour delivery across Tashkent",
        "Full electronic tax & invoice documentation",
        "Complimentary New Year gift box"
      ],
      tier2Name: "PRO CONTRACTOR",
      tier2Volume: "From 50,000,000 UZS",
      tier2Discount: "-15% Discount",
      tier2Tag: "MOST POPULAR",
      tier2Features: [
        "Up to 15% off cement, rebar, and bricks",
        "Dedicated B2B manager & priority dispatch",
        "50% discount on crane-manipulator unloading",
        "Free warehouse stock reservation up to 14 days"
      ],
      tier3Name: "VIP DEVELOPER",
      tier3Volume: "From 150,000,000 UZS",
      tier3Discount: "-22% Discount",
      tier3Features: [
        "Lowest factory-direct pricing (save up to 22%)",
        "Free 24/7 heavy fleet delivery & site unloading",
        "Flexible contract credit & deferred payment terms",
        "Complimentary on-site engineering consultation"
      ],
      selectPlanBtn: "Select Tier",
      selectedPlanBtn: "✓ Selected Tier",
      fleetTitle: "🚛 Dedicated Heavy Logistics Fleet",
      fleet1: "Gazelle Next (up to 2 tons) — Express light deliveries",
      fleet2: "ISUZU / KamAZ (up to 15 tons) — Bricks, cement & bulk loads",
      fleet3: "Crane-Manipulator (10 tons) — Aerated blocks & rebar unloading",
      fleet4: "Long-Haul Semi-Truck (22 tons) — Regional wholesale routes",
      formTitle: "📋 Request Wholesale Price List & Contract",
      formSub: "Leave your details and receive a tailored commercial quote within 15 minutes.",
      companyLabel: "Company or Crew Name",
      companyPlaceholder: "e.g., Horizon Builders LLC",
      personLabel: "Contact Person",
      personPlaceholder: "Enter your full name",
      phoneLabel: "Phone Number",
      phonePlaceholder: "+998 (90) 123-45-67",
      tierSelectLabel: "Partnership Tier",
      notesLabel: "Required Materials List (Optional)",
      notesPlaceholder: "e.g., 200 bags M-500 cement, 3 tons 12mm rebar...",
      submitBtn: "Request Commercial Quote",
      successMsg:
        "🎉 Request received! An Ibrohim_777 B2B specialist will reach out within 15 minutes."
    }
  }[lang];

  const tiers = [
    {
      id: "START",
      name: copy.tier1Name,
      volume: copy.tier1Volume,
      discount: copy.tier1Discount,
      features: copy.tier1Features,
      highlight: false
    },
    {
      id: "PRO",
      name: copy.tier2Name,
      volume: copy.tier2Volume,
      discount: copy.tier2Discount,
      tag: copy.tier2Tag,
      features: copy.tier2Features,
      highlight: true
    },
    {
      id: "VIP",
      name: copy.tier3Name,
      volume: copy.tier3Volume,
      discount: copy.tier3Discount,
      features: copy.tier3Features,
      highlight: false
    }
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!companyName.trim() || !phone.trim()) return;
    setSubmitted(true);
    setCompanyName("");
    setContactPerson("");
    setPhone("");
    setNotes("");
    setTimeout(() => setSubmitted(false), 4500);
  };

  const styles = {
    wrapper: {
      padding: "48px 0 80px"
    },
    container: {
      maxWidth: "1320px",
      margin: "0 auto",
      padding: "0 20px"
    },
    tiersGrid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(295px, 1fr))",
      gap: "24px",
      marginTop: "28px"
    },
    bottomSplit: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
      gap: "28px",
      marginTop: "52px",
      alignItems: "stretch"
    },
    cardBox: {
      padding: "28px",
      borderRadius: "24px",
      backgroundColor: theme.bgCard,
      border: `1px solid ${theme.borderSubtle}`,
      boxShadow: theme.shadow4D
    },
    inputStyle: {
      width: "100%",
      padding: "13px 16px",
      borderRadius: "12px",
      border: `1px solid ${theme.borderSubtle}`,
      backgroundColor: theme.inputBg,
      color: theme.textPrimary,
      fontSize: "0.95rem",
      outline: "none"
    }
  };

  return (
    <div style={styles.wrapper} className="page-enter-4d">
      <div style={styles.container}>
        {/* Hero Header */}
        <div style={{ maxWidth: "820px", marginBottom: "40px" }}>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              padding: "6px 15px",
              borderRadius: "999px",
              background: "linear-gradient(135deg, rgba(245, 158, 11, 0.16), rgba(220, 38, 38, 0.16))",
              border: "1px solid rgba(245, 158, 11, 0.42)",
              color: "#f59e0b",
              fontSize: "0.85rem",
              fontWeight: 800,
              marginBottom: "14px"
            }}
          >
            {copy.badge}
          </div>

          <h1
            style={{
              fontSize: "clamp(1.85rem, 3.6vw, 2.8rem)",
              fontWeight: 900,
              lineHeight: 1.15,
              background: "linear-gradient(135deg, #f59e0b 0%, #ef4444 55%, #10b981 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              marginBottom: "12px"
            }}
          >
            {copy.title}
          </h1>

          <p style={{ color: theme.textSecondary, fontSize: "1.04rem", lineHeight: 1.65 }}>
            {copy.subtitle}
          </p>
        </div>

        {/* Discount Tiers */}
        <h2 style={{ fontSize: "1.5rem", fontWeight: 900, color: theme.textPrimary }}>
          {copy.tiersTitle}
        </h2>

        <div style={styles.tiersGrid}>
          {tiers.map((tier) => {
            const isSelected = selectedTier === tier.id;
            return (
              <div
                key={tier.id}
                className="card-4d"
                style={{
                  padding: "28px",
                  borderRadius: "24px",
                  backgroundColor: theme.bgCard,
                  border: tier.highlight
                    ? "2px solid #f59e0b"
                    : `1px solid ${theme.borderSubtle}`,
                  boxShadow: theme.shadow4D,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  position: "relative"
                }}
              >
                <div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px" }}>
                    <span style={{ fontSize: "0.86rem", fontWeight: 900, letterSpacing: "0.05em", color: "#f59e0b" }}>
                      {tier.name}
                    </span>
                    {tier.tag && (
                      <span
                        style={{
                          padding: "4px 10px",
                          borderRadius: "999px",
                          background: "linear-gradient(135deg, #dc2626, #f59e0b)",
                          color: "#fff",
                          fontSize: "0.72rem",
                          fontWeight: 800
                        }}
                      >
                        {tier.tag}
                      </span>
                    )}
                  </div>

                  <div style={{ fontSize: "1.8rem", fontWeight: 900, color: theme.textPrimary, marginBottom: "4px" }}>
                    {tier.discount}
                  </div>
                  <div style={{ fontSize: "0.9rem", color: theme.textSecondary, fontWeight: 600, marginBottom: "20px" }}>
                    {tier.volume}
                  </div>

                  <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "11px", marginBottom: "24px" }}>
                    {tier.features.map((feat, idx) => (
                      <li
                        key={idx}
                        style={{
                          display: "flex",
                          alignItems: "flex-start",
                          gap: "9px",
                          fontSize: "0.9rem",
                          color: theme.textSecondary,
                          lineHeight: 1.45
                        }}
                      >
                        <span style={{ color: "#10b981", fontWeight: 900 }}>✓</span>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedTier(tier.id)}
                  className="btn-4d"
                  style={{
                    width: "100%",
                    padding: "13px",
                    borderRadius: "12px",
                    border: "none",
                    background: isSelected
                      ? "linear-gradient(135deg, #10b981, #059669)"
                      : "linear-gradient(135deg, #f59e0b, #dc2626)",
                    color: "#ffffff",
                    fontWeight: 800,
                    fontSize: "0.92rem"
                  }}
                >
                  {isSelected ? copy.selectedPlanBtn : copy.selectPlanBtn}
                </button>
              </div>
            );
          })}
        </div>

        {/* Fleet & B2B Form */}
        <div style={styles.bottomSplit}>
          {/* Left: Fleet & Sample Wholesale SKUs */}
          <div style={styles.cardBox} className="card-4d">
            <h3 style={{ fontSize: "1.35rem", fontWeight: 900, marginBottom: "18px", color: theme.textPrimary }}>
              {copy.fleetTitle}
            </h3>

            <div style={{ display: "flex", flexDirection: "column", gap: "12px", marginBottom: "24px" }}>
              {[copy.fleet1, copy.fleet2, copy.fleet3, copy.fleet4].map((item, i) => (
                <div
                  key={i}
                  style={{
                    padding: "14px 16px",
                    borderRadius: "14px",
                    backgroundColor: theme.inputBg,
                    border: `1px solid ${theme.borderSubtle}`,
                    fontSize: "0.92rem",
                    fontWeight: 600,
                    color: theme.textPrimary
                  }}
                >
                  🚚 {item}
                </div>
              ))}
            </div>

            {/* Live Warehouse Stock Count */}
            <div
              style={{
                padding: "18px",
                borderRadius: "16px",
                background: "linear-gradient(135deg, rgba(16, 185, 129, 0.14), rgba(245, 158, 11, 0.14))",
                border: "1px solid rgba(16, 185, 129, 0.35)"
              }}
            >
              <div style={{ fontWeight: 800, fontSize: "0.95rem", color: "#10b981", marginBottom: "4px" }}>
                📦 {t.brand} Live Inventory
              </div>
              <div style={{ fontSize: "0.86rem", color: theme.textSecondary }}>
                {lang === "UZ"
                  ? `Hozirda katalogda ${products.length} ta asosiy pozitsiya ulgurji jo'natishga tayyor.`
                  : lang === "RU"
                  ? `Сейчас в каталоге ${products.length} основных позиций готовы к оптовой отгрузке.`
                  : `Currently ${products.length} primary product lines are ready for immediate bulk dispatch.`}
              </div>
            </div>
          </div>

          {/* Right: B2B Inquiry Form */}
          <div style={styles.cardBox} className="card-4d">
            <h3 style={{ fontSize: "1.35rem", fontWeight: 900, marginBottom: "6px", color: theme.textPrimary }}>
              {copy.formTitle}
            </h3>
            <p style={{ fontSize: "0.9rem", color: theme.textSecondary, marginBottom: "18px" }}>
              {copy.formSub}
            </p>

            {submitted && (
              <div
                style={{
                  padding: "14px",
                  borderRadius: "12px",
                  backgroundColor: "rgba(16, 185, 129, 0.16)",
                  border: "1px solid #10b981",
                  color: "#10b981",
                  fontWeight: 700,
                  fontSize: "0.9rem",
                  marginBottom: "16px"
                }}
              >
                {copy.successMsg}
              </div>
            )}

            <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
              <div>
                <label style={{ display: "block", fontSize: "0.84rem", fontWeight: 700, marginBottom: "6px", color: theme.textSecondary }}>
                  {copy.companyLabel} *
                </label>
                <input
                  type="text"
                  required
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  placeholder={copy.companyPlaceholder}
                  style={styles.inputStyle}
                />
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "12px" }}>
                <div>
                  <label style={{ display: "block", fontSize: "0.84rem", fontWeight: 700, marginBottom: "6px", color: theme.textSecondary }}>
                    {copy.personLabel}
                  </label>
                  <input
                    type="text"
                    value={contactPerson}
                    onChange={(e) => setContactPerson(e.target.value)}
                    placeholder={copy.personPlaceholder}
                    style={styles.inputStyle}
                  />
                </div>

                <div>
                  <label style={{ display: "block", fontSize: "0.84rem", fontWeight: 700, marginBottom: "6px", color: theme.textSecondary }}>
                    {copy.phoneLabel} *
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder={copy.phonePlaceholder}
                    style={styles.inputStyle}
                  />
                </div>
              </div>

              <div>
                <label style={{ display: "block", fontSize: "0.84rem", fontWeight: 700, marginBottom: "6px", color: theme.textSecondary }}>
                  {copy.tierSelectLabel}
                </label>
                <select
                  value={selectedTier}
                  onChange={(e) => setSelectedTier(e.target.value)}
                  style={{ ...styles.inputStyle, cursor: "pointer", fontWeight: 700 }}
                >
                  <option value="START">{copy.tier1Name} ({copy.tier1Discount})</option>
                  <option value="PRO">{copy.tier2Name} ({copy.tier2Discount})</option>
                  <option value="VIP">{copy.tier3Name} ({copy.tier3Discount})</option>
                </select>
              </div>

              <div>
                <label style={{ display: "block", fontSize: "0.84rem", fontWeight: 700, marginBottom: "6px", color: theme.textSecondary }}>
                  {copy.notesLabel}
                </label>
                <textarea
                  rows="3"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder={copy.notesPlaceholder}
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
                  background: "linear-gradient(135deg, #f59e0b, #dc2626)",
                  color: "#ffffff",
                  fontWeight: 800,
                  fontSize: "0.98rem",
                  boxShadow: "0 10px 24px -6px rgba(220, 38, 38, 0.45)"
                }}
              >
                📨 {copy.submitBtn}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Wholesale;