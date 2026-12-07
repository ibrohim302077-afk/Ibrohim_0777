// src/pages/AboutContact.jsx
import React, { useState } from "react";

const AboutContact = ({ theme, t, lang }) => {
  const [selectedBranch, setSelectedBranch] = useState(0);
  const [openFaqIndex, setOpenFaqIndex] = useState(0);
  const [senderName, setSenderName] = useState("");
  const [senderPhone, setSenderPhone] = useState("");
  const [senderSubject, setSenderSubject] = useState("order");
  const [senderMessage, setSenderMessage] = useState("");
  const [msgSent, setMsgSent] = useState(false);

  const copy = {
    UZ: {
      badge: "🏢 Ibrohim_777 • Ishonch va Sifat",
      title: "Kompaniya Haqida va Biz Bilan Aloqa",
      subtitle:
        "2018-yildan buyon O'zbekiston qurilish bozorida xizmat ko'rsatib kelayotgan Ibrohim_777 — zamonaviy logistika, zavod kafolati va bayramona xizmat madaniyati.",
      storyTitle: "Bizning Missiyamiz va Qadriyatlarimiz",
      storyP1:
        "Ibrohim_777 qurilish mollari markazi har bir mijozga — xoh u xonadon ta'mirlayotgan usta bo'lsin, xoh yirik turar-joy majmuasi qurayotgan kompaniya — eng sifatli qurilish materiallarini halol narxlarda yetkazib berishni maqsad qilgan.",
      storyP2:
        "Barcha mahsulotlarimiz (M-500 sement, A500C armatura, pishgan g'isht, gazoblok, bo'yoq va elektr asboblar) maxsus yopiq omborlarda namlik va harorat nazorati ostida saqlanadi.",
      val1Title: "100% Sertifikatlangan",
      val1Desc: "Har bir partiya laboratoriya tekshiruvidan o'tgan va muvofiqlik sertifikatiga ega.",
      val2Title: "Aniq Vazn va O'lcham",
      val2Desc: "Qoplar vazni va armatura diametri zavod standartlariga to'liq mos keladi.",
      val3Title: "24/7 Tezkor Aloqa",
      val3Desc: "Yangi yil bayrami kunlarida ham navbatchi ombor va yetkazib berish xizmati ishlaydi.",
      branchesTitle: "📍 Toshkentdagi Markaziy Ombor va Filiallarimiz",
      branches: [
        {
          name: "1-Filial: Shayxontohur Markaziy Ombori",
          address: "Toshkent sh., Shayxontohur tumani, Quruvchilar ko'chasi, 777-uy",
          phone: "+998 (90) 777-00-77",
          hours: "08:00 — 21:00 (Har kuni)",
          specialty: "Barcha turdagi sement, armatura, g'isht, gazoblok va elektr asboblar"
        },
        {
          name: "2-Filial: Sergeli Ulgurji Terminali",
          address: "Toshkent sh., Sergeli tumani, Yangi Sergeli yo'li, 45-blok",
          phone: "+998 (90) 777-11-77",
          hours: "07:30 — 20:30 (Har kuni)",
          specialty: "Yirik tonnajli yuklar, kran-manipulyator va tom yopish materiallari"
        },
        {
          name: "3-Filial: Mirzo Ulug'bek Show-Room",
          address: "Toshkent sh., Mirzo Ulug'bek tumani, Buyuk Ipak Yo'li, 112",
          phone: "+998 (90) 777-22-77",
          hours: "09:00 — 21:00 (Har kuni)",
          specialty: "Interyer bo'yoqlari, dekorativ suvoqlar va professional asboblar"
        }
      ],
      faqTitle: "❓ Ko'p Beriladigan Savollar (FAQ)",
      faqs: [
        {
          q: "Yetkazib berish xizmati qancha vaqt oladi va narxi qanday?",
          a: "Toshkent shahri ichida buyurtma tasdiqlangandan so'ng 2 soat ichida yetkazib beriladi. 5 000 000 so'mdan yuqori xaridlar uchun yetkazib berish mutlaqo bepul!"
        },
        {
          q: "To'lovni qanday usullarda amalga oshirish mumkin?",
          a: "Naqd pul, Uzcard / Humo kartalari, Click / Payme hamda yuridik shaxslar uchun pul o'tkazish (bank hisob raqami va Didox elektron hisob-faktura) orqali to'lov qabul qilinadi."
        },
        {
          q: "Ortiqcha qolgan qurilish materiallarini qaytarish mumkinmi?",
          a: "Ha, qadoqlanishi buzilmagan va namlik tegmagan mahsulotlarni xarid cheki bilan 14 kun ichida omborimizga qaytarishingiz yoki boshqa mahsulotga almashtirishingiz mumkin."
        },
        {
          q: "Yangi yil chegirmalari qachongacha amal qiladi?",
          a: "Bayramona Yangi yil aksiyasi va bonus sovg'alar barcha mijozlarimiz uchun yanvar oyi oxirigacha amal qiladi."
        }
      ],
      formTitle: "✉️ Bizga Xabar Yozing",
      formSub: "Savolingiz yoki maxsus buyurtmangiz bormi? Menejerlarimiz tez orada javob berishadi.",
      nameLabel: "Ismingiz",
      namePlaceholder: "Ismingizni kiriting",
      phoneLabel: "Telefon raqamingiz",
      phonePlaceholder: "+998 (90) 000-00-00",
      subjectLabel: "Murojaat mavzusi",
      subjOrder: "Mahsulot buyurtmasi",
      subjDelivery: "Yetkazib berish xizmati",
      subjPartner: "Hamkorlik va takliflar",
      msgLabel: "Xabar matni",
      msgPlaceholder: "Savolingiz yoki izohingizni yozing...",
      sendBtn: "Xabarni yuborish",
      sentSuccess: "✅ Xabaringiz yuborildi! Operatorimiz 10 daqiqa ichida siz bilan bog'lanadi."
    },
    RU: {
      badge: "🏢 Ibrohim_777 • Надежность и Качество",
      title: "О Компании и Наши Контакты",
      subtitle:
        "Работая на строительном рынке Узбекистана с 2018 года, Ibrohim_777 объединяет современную логистику, заводскую гарантию и праздничный сервис.",
      storyTitle: "Наша Миссия и Ценности",
      storyP1:
        "Центр строительных материалов Ibrohim_777 стремится обеспечить каждого клиента — от частного мастера до крупного застройщика — качественными материалами по честным ценам.",
      storyP2:
        "Вся продукция (цемент М-500, арматура А500С, кирпич, газоблоки, краски и электроинструменты) хранится на крытых складах с контролем влажности и температуры.",
      val1Title: "100% Сертификация",
      val1Desc: "Каждая партия проходит лабораторный контроль и имеет сертификат соответствия.",
      val2Title: "Точный Вес и Размеры",
      val2Desc: "Вес мешков и диаметр арматуры строго соответствуют заводским ГОСТ стандартам.",
      val3Title: "Поддержка 24/7",
      val3Desc: "Даже в новогодние праздники работают дежурный склад и служба доставки.",
      branchesTitle: "📍 Центральный Склад и Филиалы в Ташкенте",
      branches: [
        {
          name: "Филиал 1: Центральный Склад Шайхантахур",
          address: "г. Ташкент, Шайхантахурский р-н, ул. Строителей, 777",
          phone: "+998 (90) 777-00-77",
          hours: "08:00 — 21:00 (Ежедневно)",
          specialty: "Весь ассортимент цемента, арматуры, кирпича, газоблоков и инструмента"
        },
        {
          name: "Филиал 2: Оптовый Терминал Сергели",
          address: "г. Ташкент, Сергелийский р-н, ул. Янги Сергели, блок 45",
          phone: "+998 (90) 777-11-77",
          hours: "07:30 — 20:30 (Ежедневно)",
          specialty: "Крупнотоннажные грузы, краны-манипуляторы и кровельные материалы"
        },
        {
          name: "Филиал 3: Шоу-Рум Мирзо-Улугбек",
          address: "г. Ташкент, Мирзо-Улугбекский р-н, ул. Буюк Ипак Йули, 112",
          phone: "+998 (90) 777-22-77",
          hours: "09:00 — 21:00 (Ежедневно)",
          specialty: "Интерьерные краски, декоративные штукатурки и профинструмент"
        }
      ],
      faqTitle: "❓ Часто Задаваемые Вопросы (FAQ)",
      faqs: [
        {
          q: "Сколько времени занимает доставка и какова ее стоимость?",
          a: "По Ташкенту доставка выполняется в течение 2 часов после подтверждения заказа. При покупке от 5 000 000 сум доставка абсолютно бесплатна!"
        },
        {
          q: "Какие способы оплаты вы принимаете?",
          a: "Мы принимаем наличные, карты Uzcard / Humo, Click / Payme, а также безналичный расчет с предоставлением ЭСФ для юридических лиц."
        },
        {
          q: "Можно ли вернуть неиспользованные остатки материалов?",
          a: "Да, при сохранении целостности упаковки и товарного вида вы можете вернуть или обменять товар в течение 14 дней."
        },
        {
          q: "Как долго действуют новогодние скидки?",
          a: "Новогодняя акция и подарочные бонусы действуют для всех покупателей до конца января."
        }
      ],
      formTitle: "✉️ Напишите Нам",
      formSub: "Есть вопрос или индивидуальный заказ? Наши менеджеры оперативно ответят вам.",
      nameLabel: "Ваше имя",
      namePlaceholder: "Введите ваше имя",
      phoneLabel: "Номер телефона",
      phonePlaceholder: "+998 (90) 000-00-00",
      subjectLabel: "Тема обращения",
      subjOrder: "Заказ материалов",
      subjDelivery: "Вопросы доставки",
      subjPartner: "Сотрудничество и предложения",
      msgLabel: "Текст сообщения",
      msgPlaceholder: "Опишите ваш вопрос или пожелание...",
      sendBtn: "Отправить сообщение",
      sentSuccess: "✅ Сообщение отправлено! Наш оператор свяжется с вами в течение 10 минут."
    },
    EN: {
      badge: "🏢 Ibrohim_777 • Trust & Quality",
      title: "About Us & Contact Information",
      subtitle:
        "Serving Uzbekistan's construction sector since 2018, Ibrohim_777 combines modern logistics, factory-certified quality, and festive customer service.",
      storyTitle: "Our Mission & Core Values",
      storyP1:
        "Ibrohim_777 Building Materials Center is dedicated to supplying every customer — from home renovators to major residential developers — with certified materials at honest prices.",
      storyP2:
        "All inventory (M-500 cement, A500C rebar, red bricks, aerated blocks, paints, and power tools) is stored in climate-monitored indoor warehouses.",
      val1Title: "100% Certified",
      val1Desc: "Every batch passes laboratory inspection and includes full compliance certification.",
      val2Title: "Verified Weight & Specs",
      val2Desc: "Bag weights and rebar diameters strictly match official factory standards.",
      val3Title: "24/7 Rapid Support",
      val3Desc: "Even during New Year holidays, our on-duty warehouse and delivery fleet stay active.",
      branchesTitle: "📍 Central Warehouse & Branches in Tashkent",
      branches: [
        {
          name: "Branch 1: Shaykhontohur Central Hub",
          address: "777 Builders Street, Shaykhontohur District, Tashkent",
          phone: "+998 (90) 777-00-77",
          hours: "08:00 — 21:00 (Daily)",
          specialty: "Full lineup of cement, rebar, bricks, aerated blocks, and power tools"
        },
        {
          name: "Branch 2: Sergeli Wholesale Terminal",
          address: "Block 45, Yangi Sergeli Road, Sergeli District, Tashkent",
          phone: "+998 (90) 777-11-77",
          hours: "07:30 — 20:30 (Daily)",
          specialty: "Heavy bulk cargo, crane-manipulator trucks, and roofing systems"
        },
        {
          name: "Branch 3: Mirzo Ulugbek Showroom",
          address: "112 Buyuk Ipak Yuli Street, Mirzo Ulugbek District, Tashkent",
          phone: "+998 (90) 777-22-77",
          hours: "09:00 — 21:00 (Daily)",
          specialty: "Interior paints, decorative plasters, and professional tools"
        }
      ],
      faqTitle: "❓ Frequently Asked Questions (FAQ)",
      faqs: [
        {
          q: "How fast is delivery and what does it cost?",
          a: "Within Tashkent, orders are delivered within 2 hours of confirmation. Delivery is completely free on orders over 5,000,000 UZS!"
        },
        {
          q: "What payment methods do you accept?",
          a: "We accept cash, Uzcard / Humo cards, Click / Payme, and corporate bank transfers with full electronic tax invoices."
        },
        {
          q: "Can I return unused leftover materials?",
          a: "Yes, unopened and dry materials in original condition can be returned or exchanged within 14 days with your receipt."
        },
        {
          q: "How long do the New Year discounts last?",
          a: "Our New Year holiday discounts and bonus gifts remain active for all customers through the end of January."
        }
      ],
      formTitle: "✉️ Send Us a Message",
      formSub: "Have a question or custom project request? Our specialists will reply shortly.",
      nameLabel: "Your Name",
      namePlaceholder: "Enter your name",
      phoneLabel: "Phone Number",
      phonePlaceholder: "+998 (90) 000-00-00",
      subjectLabel: "Inquiry Topic",
      subjOrder: "Product Order",
      subjDelivery: "Delivery & Logistics",
      subjPartner: "Partnership & Feedback",
      msgLabel: "Message",
      msgPlaceholder: "Write your question or details here...",
      sendBtn: "Send Message",
      sentSuccess: "✅ Message sent! Our operator will reach out within 10 minutes."
    }
  }[lang];

  const handleContactSubmit = (e) => {
    e.preventDefault();
    if (!senderName.trim() || !senderPhone.trim()) return;
    setMsgSent(true);
    setSenderName("");
    setSenderPhone("");
    setSenderMessage("");
    setTimeout(() => setMsgSent(false), 4500);
  };

  const activeBranch = copy.branches[selectedBranch] || copy.branches[0];

  const styles = {
    wrapper: {
      padding: "48px 0 80px"
    },
    container: {
      maxWidth: "1320px",
      margin: "0 auto",
      padding: "0 20px"
    },
    twoColGrid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
      gap: "28px",
      alignItems: "stretch"
    },
    card: {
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
        {/* Header */}
        <div style={{ maxWidth: "820px", marginBottom: "40px" }}>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              padding: "6px 15px",
              borderRadius: "999px",
              background: "rgba(245, 158, 11, 0.15)",
              border: "1px solid rgba(245, 158, 11, 0.4)",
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

        {/* 1. Company Story & 3 Core Values */}
        <div style={{ ...styles.card, marginBottom: "36px" }} className="card-4d">
          <div style={styles.twoColGrid}>
            <div>
              <h2 style={{ fontSize: "1.45rem", fontWeight: 900, marginBottom: "14px", color: theme.textPrimary }}>
                🏗️ {copy.storyTitle}
              </h2>
              <p style={{ color: theme.textSecondary, lineHeight: 1.68, fontSize: "0.96rem", marginBottom: "12px" }}>
                {copy.storyP1}
              </p>
              <p style={{ color: theme.textSecondary, lineHeight: 1.68, fontSize: "0.96rem" }}>
                {copy.storyP2}
              </p>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "12px", justifyContent: "center" }}>
              {[
                { icon: "🛡️", title: copy.val1Title, desc: copy.val1Desc },
                { icon: "⚖️", title: copy.val2Title, desc: copy.val2Desc },
                { icon: "🎄", title: copy.val3Title, desc: copy.val3Desc }
              ].map((val, idx) => (
                <div
                  key={idx}
                  style={{
                    padding: "16px",
                    borderRadius: "16px",
                    backgroundColor: theme.inputBg,
                    border: `1px solid ${theme.borderSubtle}`,
                    display: "flex",
                    gap: "12px",
                    alignItems: "flex-start"
                  }}
                >
                  <span style={{ fontSize: "1.45rem" }}>{val.icon}</span>
                  <div>
                    <div style={{ fontWeight: 800, fontSize: "0.96rem", color: theme.textPrimary, marginBottom: "3px" }}>
                      {val.title}
                    </div>
                    <div style={{ fontSize: "0.86rem", color: theme.textSecondary, lineHeight: 1.48 }}>
                      {val.desc}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 2. Interactive Branches + Contact Form */}
        <div style={styles.twoColGrid}>
          {/* Left: Branches & FAQ */}
          <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
            <div style={styles.card} className="card-4d">
              <h3 style={{ fontSize: "1.3rem", fontWeight: 900, marginBottom: "16px", color: theme.textPrimary }}>
                {copy.branchesTitle}
              </h3>

              {/* Branch Selector Pills */}
              <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginBottom: "16px" }}>
                {copy.branches.map((br, index) => {
                  const active = selectedBranch === index;
                  return (
                    <button
                      key={index}
                      type="button"
                      onClick={() => setSelectedBranch(index)}
                      className="btn-4d"
                      style={{
                        padding: "8px 14px",
                        borderRadius: "999px",
                        border: active ? "none" : `1px solid ${theme.borderSubtle}`,
                        background: active
                          ? "linear-gradient(135deg, #f59e0b, #dc2626)"
                          : theme.inputBg,
                        color: active ? "#fff" : theme.textPrimary,
                        fontWeight: 700,
                        fontSize: "0.82rem"
                      }}
                    >
                      #{index + 1}
                    </button>
                  );
                })}
              </div>

              {/* Active Branch Card */}
              <div
                style={{
                  padding: "18px",
                  borderRadius: "16px",
                  background: "linear-gradient(135deg, rgba(245, 158, 11, 0.12), rgba(16, 185, 129, 0.12))",
                  border: "1px solid rgba(245, 158, 11, 0.35)"
                }}
              >
                <div style={{ fontWeight: 900, fontSize: "1.05rem", color: "#f59e0b", marginBottom: "10px" }}>
                  {activeBranch.name}
                </div>
                <div style={{ fontSize: "0.9rem", color: theme.textPrimary, marginBottom: "6px" }}>
                  📍 {activeBranch.address}
                </div>
                <div style={{ fontSize: "0.9rem", color: theme.textPrimary, fontWeight: 700, marginBottom: "6px" }}>
                  📞 {activeBranch.phone}
                </div>
                <div style={{ fontSize: "0.88rem", color: theme.textSecondary, marginBottom: "6px" }}>
                  ⏰ {activeBranch.hours}
                </div>
                <div style={{ fontSize: "0.84rem", color: "#10b981", fontWeight: 700 }}>
                  🧱 {activeBranch.specialty}
                </div>
              </div>
            </div>

            {/* FAQ Accordion */}
            <div style={styles.card} className="card-4d">
              <h3 style={{ fontSize: "1.3rem", fontWeight: 900, marginBottom: "16px", color: theme.textPrimary }}>
                {copy.faqTitle}
              </h3>

              <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                {copy.faqs.map((faq, idx) => {
                  const isOpen = openFaqIndex === idx;
                  return (
                    <div
                      key={idx}
                      style={{
                        borderRadius: "14px",
                        backgroundColor: theme.inputBg,
                        border: `1px solid ${theme.borderSubtle}`,
                        overflow: "hidden"
                      }}
                    >
                      <button
                        type="button"
                        onClick={() => setOpenFaqIndex(isOpen ? -1 : idx)}
                        style={{
                          width: "100%",
                          padding: "14px 16px",
                          background: "transparent",
                          border: "none",
                          color: theme.textPrimary,
                          fontWeight: 800,
                          fontSize: "0.92rem",
                          textAlign: "left",
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                          gap: "10px",
                          cursor: "pointer"
                        }}
                      >
                        <span>{faq.q}</span>
                        <span style={{ color: "#f59e0b", fontSize: "1.1rem" }}>
                          {isOpen ? "−" : "+"}
                        </span>
                      </button>

                      {isOpen && (
                        <div
                          style={{
                            padding: "0 16px 14px",
                            fontSize: "0.88rem",
                            color: theme.textSecondary,
                            lineHeight: 1.55
                          }}
                        >
                          {faq.a}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right: Contact Form */}
          <div style={styles.card} className="card-4d">
            <h3 style={{ fontSize: "1.35rem", fontWeight: 900, marginBottom: "6px", color: theme.textPrimary }}>
              {copy.formTitle}
            </h3>
            <p style={{ fontSize: "0.9rem", color: theme.textSecondary, marginBottom: "18px" }}>
              {copy.formSub}
            </p>

            {msgSent && (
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
                {copy.sentSuccess}
              </div>
            )}

            <form onSubmit={handleContactSubmit} style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
              <div>
                <label style={{ display: "block", fontSize: "0.84rem", fontWeight: 700, marginBottom: "6px", color: theme.textSecondary }}>
                  {copy.nameLabel} *
                </label>
                <input
                  type="text"
                  required
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  placeholder={copy.namePlaceholder}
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
                  value={senderPhone}
                  onChange={(e) => setSenderPhone(e.target.value)}
                  placeholder={copy.phonePlaceholder}
                  style={styles.inputStyle}
                />
              </div>

              <div>
                <label style={{ display: "block", fontSize: "0.84rem", fontWeight: 700, marginBottom: "6px", color: theme.textSecondary }}>
                  {copy.subjectLabel}
                </label>
                <select
                  value={senderSubject}
                  onChange={(e) => setSenderSubject(e.target.value)}
                  style={{ ...styles.inputStyle, cursor: "pointer", fontWeight: 600 }}
                >
                  <option value="order">{copy.subjOrder}</option>
                  <option value="delivery">{copy.subjDelivery}</option>
                  <option value="partner">{copy.subjPartner}</option>
                </select>
              </div>

              <div>
                <label style={{ display: "block", fontSize: "0.84rem", fontWeight: 700, marginBottom: "6px", color: theme.textSecondary }}>
                  {copy.msgLabel}
                </label>
                <textarea
                  rows="5"
                  value={senderMessage}
                  onChange={(e) => setSenderMessage(e.target.value)}
                  placeholder={copy.msgPlaceholder}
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
                🎄 {copy.sendBtn}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutContact;