// Votre numéro WhatsApp Business (ex: "2449XXXXXXXX")
const WHATSAPP_NUMBER = "244951239085";

const UI_TEXT = {
  pt: {
    pageTitle: "FMBusiness — Telemóveis, Acessórios ",
    brandTag: "Loja Tech",
    navCatalog: "Catálogo",
    navBenefits: "Vantagens",
    heroBadge: "Angola • Preços em Kwanza (Kz) & Dólares (USD $)",
    heroTitle: "Telemóveis, acessórios e energia. Peça direto no <span>WhatsApp</span>.",
    heroSubtitle:
      "iPhone, Android, tablets, carregadores rápidos, capas/boîtiers, cabos USB Type-C e iOS, AirPods, auscultadores, leitores/colunas portáteis, smartwatches e powerbanks.",
    heroCtaCatalog: "Ver produtos",
    heroCtaWa: "Falar no WhatsApp Business",
    stepsTitle: "Como encomendar?",
    stepsHtml:
      "<li><strong>Escolha</strong> o produto e veja o preço em Kz / USD.</li><li><strong>Clique</strong> em « Pedir no WhatsApp ».</li><li><strong>Confirme</strong> stock e entrega com a FMBusiness.</li>",
    catalogTitle: "Catálogo de Produtos",
    catalogSubtitle: "Preços em Kwanzas (Kz) e equivalência em Dólares (USD $). Clique para abrir o WhatsApp.",
    searchPlaceholder: "Pesquisar produto ou marca...",
    inStock: "Em stock",
    limitedStock: "Stock limitado",
    orderBtn: "Pedir no WhatsApp",
    noResults: "Nenhum produto encontrado para este filtro.",
    benefitsTitle: "Por que escolher a FMBusiness?",
    ben1Title: "Atendimento Rápido",
    ben1Desc: "Resposta direta no WhatsApp Business para tirar dúvidas e reservar o seu artigo.",
    ben2Title: "Variedade Completa",
    ben2Desc: "Telefones, tablets, cabos USB-C e iOS, áudio, relógios inteligentes e powerbanks.",
    ben3Title: "Preços em Kz & USD",
    ben3Desc: "Transparência nos preços em Kwanza com equivalência em dólar americano (USD).",
    footerDesc: "Vitrine oficial de telemóveis e acessórios — Atendimento WhatsApp Business.",
    generalWaMsg: "Olá FMBusiness, gostaria de mais informações sobre os produtos disponíveis.",
    productWaMsg: (p, priceKzStr, priceUsdStr) =>
      `Olá FMBusiness, tenho interesse neste produto:\n• Produto: ${p.name[currentLang]} (${p.id})\n• Preço: ${priceKzStr} / ${priceUsdStr}\nAinda está disponível?`
  },
  fr: {
    pageTitle: "FMBusiness — Téléphones, Accessoires ",
    brandTag: "Boutique Tech & Commande ",
    navCatalog: "Catalogue",
    navBenefits: "Avantages",
    heroBadge: "Angola • Prix en Kwanza (Kz) & Dollars (USD $)",
    heroTitle: "Téléphones, accessoires et énergie. Commandez sur <span>WhatsApp</span>.",
    heroSubtitle:
      "iPhone, Android, tablettes, chargeurs rapides, coques/boîtiers, câbles USB Type-C et iOS, AirPods, casques, baladeurs/enceintes, montres intelligentes et powerbanks.",
    heroCtaCatalog: "Voir les produits",
    heroCtaWa: "Contacter sur WhatsApp Business",
    stepsTitle: "Comment commander ?",
    stepsHtml:
      "<li><strong>Choisissez</strong> votre article et consultez le prix en Kz / USD.</li><li><strong>Cliquez</strong> sur « Commander WhatsApp ».</li><li><strong>Confirmez</strong> la disponibilité et la livraison avec FMBusiness.</li>",
    catalogTitle: "Catalogue Produits",
    catalogSubtitle: "Prix en Kwanzas (Kz) et équivalence en Dollars (USD $). Cliquez pour ouvrir WhatsApp.",
    searchPlaceholder: "Rechercher un produit ou une marque...",
    inStock: "En stock",
    limitedStock: "Stock limité",
    orderBtn: "Commander WhatsApp",
    noResults: "Aucun produit ne correspond à votre recherche.",
    benefitsTitle: "Pourquoi choisir FMBusiness ?",
    ben1Title: "Réponse Rapide",
    ben1Desc: "Échange direct sur WhatsApp Business pour poser vos questions et réserver.",
    ben2Title: "Large Sélection",
    ben2Desc: "Téléphones, tablettes, câbles USB-C et iOS, audio, montres connectées et powerbanks.",
    ben3Title: "Tarifs Kz & USD",
    ben3Desc: "Transparence des prix en Kwanzas avec équivalence en dollars américains (USD).",
    footerDesc: "Vitrine officielle téléphones & accessoires — Service WhatsApp Business.",
    generalWaMsg: "Bonjour FMBusiness, je souhaite obtenir des informations sur vos produits.",
    productWaMsg: (p, priceKzStr, priceUsdStr) =>
      `Bonjour FMBusiness, je suis intéressé par ce produit :\n• Produit : ${p.name[currentLang]} (${p.id})\n• Prix : ${priceKzStr} / ${priceUsdStr}\nEst-il toujours disponible ?`
  },
  en: {
    pageTitle: "FMBusiness — Phones, Accessories",
    brandTag: "Tech Store",
    navCatalog: "Catalog",
    navBenefits: "Benefits",
    heroBadge: "Angola • Prices in Kwanza (Kz) & US Dollars (USD $)",
    heroTitle: "Phones, accessories & power. Order directly on <span>WhatsApp</span>.",
    heroSubtitle:
      "iPhone, Android, tablets, fast chargers, phone cases, USB Type-C & iOS cables, AirPods, headphones, portable players/speakers, smartwatches and powerbanks.",
    heroCtaCatalog: "Browse products",
    heroCtaWa: "Chat on WhatsApp Business",
    stepsTitle: "How to order?",
    stepsHtml:
      "<li><strong>Pick</strong> a product and check the price in Kz / USD.</li><li><strong>Click</strong> « Order on WhatsApp ».</li><li><strong>Confirm</strong> stock and delivery with FMBusiness.</li>",
    catalogTitle: "Product Catalog",
    catalogSubtitle: "Prices in Angolan Kwanza (Kz) with US Dollar (USD $) equivalent. Click to open WhatsApp.",
    searchPlaceholder: "Search product or brand...",
    inStock: "In stock",
    limitedStock: "Low stock",
    orderBtn: "Order on WhatsApp",
    noResults: "No products match your search.",
    benefitsTitle: "Why choose FMBusiness?",
    ben1Title: "Fast Response",
    ben1Desc: "Direct chat on WhatsApp Business to ask questions and reserve your item.",
    ben2Title: "Complete Range",
    ben2Desc: "Phones, tablets, USB-C & iOS cables, audio, smartwatches and powerbanks.",
    ben3Title: "Dual Currency",
    ben3Desc: "Transparent pricing shown in Angolan Kwanza (Kz) and US Dollars (USD $).",
    footerDesc: "Official phones & accessories showcase — WhatsApp Business desk.",
    generalWaMsg: "Hello FMBusiness, I would like more information about your products.",
    productWaMsg: (p, priceKzStr, priceUsdStr) =>
      `Hello FMBusiness, I am interested in this product:\n• Product: ${p.name[currentLang]} (${p.id})\n• Price: ${priceKzStr} / ${priceUsdStr}\nIs it still available?`
  }
};

const CATEGORIES = [
  { id: "all", label: { pt: "Todos", fr: "Tous", en: "All" } },
  { id: "phones", label: { pt: "iPhone & Android", fr: "iPhone & Android", en: "iPhone & Android" } },
  { id: "tablets", label: { pt: "Tablets", fr: "Tablettes", en: "Tablets" } },
  { id: "power", label: { pt: "Carregadores & Powerbanks", fr: "Chargeurs & Powerbanks", en: "Chargers & Powerbanks" } },
  { id: "cables_cases", label: { pt: "Cabos & Capas", fr: "Câbles & Coques", en: "Cables & Cases" } },
  { id: "audio_wearables", label: { pt: "Áudio & Smartwatches", fr: "Audio & Montres", en: "Audio & Smartwatches" } }
];

const PRODUCTS = [
  {
    id: "FMB-IP14",
    category: "phones",
    priceKz: 580000,
    priceUsd: 630,
    stockType: "inStock",
    image: "tabletteettelephone.jpg",
    name: {
      pt: "iPhone 14 128GB (Desbloqueado)",
      fr: "iPhone 14 128 Go (Débloqué)",
      en: "iPhone 14 128GB (Unlocked)"
    },
    desc: {
      pt: "Ecrã Super Retina XDR, câmara dupla avançada, Face ID e excelente autonomia.",
      fr: "Écran Super Retina XDR, double capteur photo avancé, Face ID et autonomie fiable.",
      en: "Super Retina XDR display, advanced dual camera, Face ID and reliable battery life."
    }
  },
  {
    id: "FMB-AND55",
    category: "phones",
    priceKz: 245000,
    priceUsd: 265,
    stockType: "inStock",
    image: "tabletteettelephone.jpg",
    name: {
      pt: "Smartphone Android 5G 256GB",
      fr: "Smartphone Android 5G 256 Go",
      en: "Android 5G Smartphone 256GB"
    },
    desc: {
      pt: "Dual SIM, grande armazenamento, ecrã fluido e carregamento rápido para o dia a dia.",
      fr: "Double SIM, grand stockage, écran fluide et charge rapide pour un usage quotidien.",
      en: "Dual SIM, generous storage, smooth display and fast charging for daily use."
    }
  },
  {
    id: "FMB-TAB11",
    category: "tablets",
    priceKz: 310000,
    priceUsd: 335,
    stockType: "limitedStock",
    image: "tabletteettelephone.jpg",
    name: {
      pt: "Tablet Multimédia 11\" Wi-Fi / LTE",
      fr: "Tablette Multimédia 11\" Wi-Fi / LTE",
      en: "11\" Multimedia Tablet Wi-Fi / LTE"
    },
    desc: {
      pt: "Ideal para estudos, trabalho móvel, vídeos e produtividade com bateria de longa duração.",
      fr: "Idéale pour études, mobilité, vidéos et productivité avec batterie longue durée.",
      en: "Great for study, mobile work, video streaming and productivity with long battery life."
    }
  },
  {
    id: "FMB-AIRP",
    category: "audio_wearables",
    priceKz: 68000,
    priceUsd: 75,
    stockType: "inStock",
    image: "baladeuretaiprods.jpg",
    name: {
      pt: "AirPods / Auriculares Sem Fios Pro",
      fr: "AirPods / Écouteurs Sans Fil Pro",
      en: "Wireless Earbuds / AirPods Pro"
    },
    desc: {
      pt: "Som nítido, estojo de carregamento compacto, emparelhamento rápido e chamadas claras.",
      fr: "Son clair, boîtier de charge compact, appairage rapide et appels nets.",
      en: "Crisp sound, compact charging case, quick pairing and clear voice calls."
    }
  },
  {
    id: "FMB-CASQ",
    category: "audio_wearables",
    priceKz: 49000,
    priceUsd: 53,
    stockType: "inStock",
    image: "baladeuretaiprods.jpg",
    name: {
      pt: "Auscultadores Bluetooth & Leitor Portátil",
      fr: "Casque Bluetooth & Baladeur Audio",
      en: "Bluetooth Headphones & Portable Player"
    },
    desc: {
      pt: "Conforto prolongado, graves equilibrados, modo sem fios e suporte de reprodução portátil.",
      fr: "Confort durable, basses équilibrées, mode sans fil et lecture audio portable.",
      en: "All-day comfort, balanced bass, wireless mode and portable audio playback."
    }
  },
  {
    id: "FMB-WATC",
    category: "audio_wearables",
    priceKz: 55000,
    priceUsd: 60,
    stockType: "inStock",
    image: "baladeuretaiprods.jpg",
    name: {
      pt: "Smartwatch Inteligente Fitness & Chamadas",
      fr: "Montre Intelligente Sport & Appels",
      en: "Smartwatch Fitness & Calls"
    },
    desc: {
      pt: "Notificações no pulso, monitorização diária de atividade e bracelete intercambiável.",
      fr: "Notifications au poignet, suivi quotidien d'activité et bracelet interchangeable.",
      en: "Wrist notifications, daily activity tracking and interchangeable strap."
    }
  },
  {
    id: "FMB-PWR20",
    category: "power",
    priceKz: 42000,
    priceUsd: 45,
    stockType: "inStock",
    image: "powerbank.jpg",
    name: {
      pt: "Powerbank Carga Rápida 20 000 mAh",
      fr: "Powerbank Charge Rapide 20 000 mAh",
      en: "20,000 mAh Fast Charge Powerbank"
    },
    desc: {
      pt: "Alta capacidade com múltiplas portas para recarregar telemóveis e acessórios em viagem.",
      fr: "Haute capacité multi-ports pour recharger téléphones et accessoires en déplacement.",
      en: "High-capacity multi-port battery to charge phones and accessories on the go."
    }
  },
  {
    id: "FMB-CHRG",
    category: "power",
    priceKz: 18500,
    priceUsd: 20,
    stockType: "inStock",
    image: "powerbank.jpg",
    name: {
      pt: "Carregador Rápido USB-C PD 30W/45W",
      fr: "Chargeur Rapide USB-C PD 30W/45W",
      en: "USB-C PD 30W/45W Fast Wall Charger"
    },
    desc: {
      pt: "Carregamento rápido e seguro com proteção contra sobretensão e sobreaquecimento.",
      fr: "Charge rapide et sécurisée avec protection contre les surtensions et la surchauffe.",
      en: "Safe rapid charging with built-in surge and overheat protection."
    }
  },
  {
    id: "FMB-CABL",
    category: "cables_cases",
    priceKz: 9500,
    priceUsd: 10,
    stockType: "inStock",
    image: "powerbank.jpg",
    name: {
      pt: "Cabo Reforçado USB Type-C / iOS Lightning",
      fr: "Câble Renforcé USB Type-C / iOS Lightning",
      en: "Reinforced USB Type-C / iOS Lightning Cable"
    },
    desc: {
      pt: "Revestimento trançado resistente para carga rápida e transferência estável de dados.",
      fr: "Gaine tressée résistante pour charge rapide et transfert de données fiable.",
      en: "Durable braided jacket for fast charging and reliable data transfer."
    }
  },
  {
    id: "FMB-CASE",
    category: "cables_cases",
    priceKz: 11000,
    priceUsd: 12,
    stockType: "inStock",
    image: "powerbank.jpg",
    name: {
      pt: "Capa / Boîtier Protetor Antigolpes",
      fr: "Coque / Boîtier de Protection Antichoc",
      en: "Shockproof Protective Phone Case"
    },
    desc: {
      pt: "Proteção reforçada nas bordas contra quedas e riscos para modelos iPhone e Android.",
      fr: "Protection renforcée des bords contre les chocs et rayures pour iPhone et Android.",
      en: "Reinforced corner protection against drops and scratches for iPhone & Android."
    }
  }
];

let currentLang = "pt";
let selectedCategory = "all";
let searchQuery = "";

function formatKz(amount) {
  return `${amount.toLocaleString("pt-AO")} Kz`;
}

function formatUsd(amount) {
  return `$${amount.toLocaleString("en-US")} USD`;
}

function buildWhatsAppUrl(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

function applyLanguage(lang) {
  currentLang = lang;
  const t = UI_TEXT[lang];

  document.documentElement.lang = lang;
  document.title = t.pageTitle;

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.lang === lang);
  });

  document.getElementById("brand-tagline").textContent = t.brandTag;
  document.getElementById("nav-catalog").textContent = t.navCatalog;
  document.getElementById("nav-benefits").textContent = t.navBenefits;
  document.getElementById("hero-badge").textContent = t.heroBadge;
  document.getElementById("hero-title").innerHTML = t.heroTitle;
  document.getElementById("hero-subtitle").textContent = t.heroSubtitle;
  document.getElementById("hero-cta-catalog").textContent = t.heroCtaCatalog;
  document.getElementById("hero-cta-wa").textContent = t.heroCtaWa;
  document.getElementById("steps-title").textContent = t.stepsTitle;
  document.getElementById("steps-list").innerHTML = t.stepsHtml;
  document.getElementById("catalog-title").textContent = t.catalogTitle;
  document.getElementById("catalog-subtitle").textContent = t.catalogSubtitle;
  document.getElementById("search-input").placeholder = t.searchPlaceholder;
  document.getElementById("benefits-title").textContent = t.benefitsTitle;
  document.getElementById("ben-1-title").textContent = t.ben1Title;
  document.getElementById("ben-1-desc").textContent = t.ben1Desc;
  document.getElementById("ben-2-title").textContent = t.ben2Title;
  document.getElementById("ben-2-desc").textContent = t.ben2Desc;
  document.getElementById("ben-3-title").textContent = t.ben3Title;
  document.getElementById("ben-3-desc").textContent = t.ben3Desc;
  document.getElementById("footer-desc").textContent = t.footerDesc;

  const generalUrl = buildWhatsAppUrl(t.generalWaMsg);
  document.getElementById("nav-whatsapp").href = generalUrl;
  document.getElementById("hero-cta-wa").href = generalUrl;
  document.getElementById("floating-whatsapp").href = generalUrl;

  renderCategoryFilters();
  renderProducts();
}

function renderCategoryFilters() {
  const container = document.getElementById("category-filters");
  container.innerHTML = CATEGORIES.map(
    (cat) => `
      <button
        type="button"
        class="filter-btn ${cat.id === selectedCategory ? "active" : ""}"
        data-category="${cat.id}"
      >
        ${cat.label[currentLang]}
      </button>
    `
  ).join("");

  container.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      selectedCategory = btn.dataset.category;
      renderCategoryFilters();
      renderProducts();
    });
  });
}

function renderProducts() {
  const t = UI_TEXT[currentLang];
  const grid = document.getElementById("products-grid");

  const filtered = PRODUCTS.filter((p) => {
    const matchesCat = selectedCategory === "all" || p.category === selectedCategory;
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      p.name[currentLang].toLowerCase().includes(q) ||
      p.desc[currentLang].toLowerCase().includes(q) ||
      p.id.toLowerCase().includes(q);
    return matchesCat && matchesSearch;
  });

  if (filtered.length === 0) {
    grid.innerHTML = `<p>${t.noResults}</p>`;
    return;
  }

  const categoryMap = Object.fromEntries(
    CATEGORIES.map((c) => [c.id, c.label[currentLang]])
  );

  grid.innerHTML = filtered
    .map((p) => {
      const priceKzStr = formatKz(p.priceKz);
      const priceUsdStr = formatUsd(p.priceUsd);
      const stockLabel = p.stockType === "inStock" ? t.inStock : t.limitedStock;
      const waLink = buildWhatsAppUrl(t.productWaMsg(p, priceKzStr, priceUsdStr));

      return `
        <article class="product-card">
          <img src="${p.image}" alt="${p.name[currentLang]}" class="product-img" loading="lazy" />
          <div class="product-body">
            <div class="product-meta">
              <span>${categoryMap[p.category]}</span>
              <span class="stock-ok">${stockLabel}</span>
            </div>
            <h3 class="product-title">${p.name[currentLang]}</h3>
            <p class="product-desc">${p.desc[currentLang]}</p>
            <div class="product-footer">
              <div class="price-box">
                <span class="price-kz">${priceKzStr}</span>
                <span class="price-usd">${priceUsdStr}</span>
              </div>
              <a href="${waLink}" target="_blank" rel="noopener noreferrer" class="btn-wa">
                ${t.orderBtn}
              </a>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

document.querySelectorAll(".lang-btn").forEach((btn) => {
  btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
});

document.getElementById("search-input").addEventListener("input", (e) => {
  searchQuery = e.target.value;
  renderProducts();
});

document.getElementById("year").textContent = new Date().getFullYear();
applyLanguage("pt");

/* =========================================
   Menu Hamburger Mobile
   ========================================= */
(function () {
  const hamburger = document.getElementById("hamburger-btn");
  const navLinks  = document.getElementById("nav-links");
  const overlay   = document.getElementById("mobile-overlay");

  function openMenu() {
    navLinks.classList.add("open");
    overlay.classList.add("open");
    hamburger.setAttribute("aria-expanded", "true");
    hamburger.setAttribute("aria-label", "Fermer le menu");
    document.body.style.overflow = "hidden";
  }

  function closeMenu() {
    navLinks.classList.remove("open");
    overlay.classList.remove("open");
    hamburger.setAttribute("aria-expanded", "false");
    hamburger.setAttribute("aria-label", "Ouvrir le menu");
    document.body.style.overflow = "";
  }

  hamburger.addEventListener("click", () => {
    const isOpen = hamburger.getAttribute("aria-expanded") === "true";
    isOpen ? closeMenu() : openMenu();
  });

  // Fermer si on clique sur l'overlay
  overlay.addEventListener("click", closeMenu);

  // Fermer si on clique sur un lien nav
  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  // Fermer si on redimensionne ≥ 768px
  window.addEventListener("resize", () => {
    if (window.innerWidth >= 768) closeMenu();
  });
})();