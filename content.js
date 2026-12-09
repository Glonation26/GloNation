// =====================================================================
//  ✏️  GLONATION CONTENT FILE — edit products, memberships and links here
// =====================================================================
//  RULES (so nothing breaks):
//   • Only change words inside "quote marks" and the numbers.
//   • Keep every comma , and bracket { } [ ] exactly where it is.
//   • Prices are plain numbers: 29.99 (no $ sign, no quote marks).
//   • Every English line has a Spanish twin (es:). Update both!
//   • Lines starting with // are notes for you. The website ignores them.
//   • Made a mistake? Open this file on GitHub → History → copy an older version.
//  Full guide: see EDITING.md in the repository.
// =====================================================================

window.GLONATION = {

  // ---------- 🔗 CONTACT & LINKS ----------
  site: {
    email: "GloNation.tx1@gmail.com",
    instagram: { name: "@glonation.co", link: "https://www.instagram.com/glonation.co/" },
    tiktok:    { name: "@glonation.co", link: "https://www.tiktok.com/@glonation.co" },
    facebook:  { name: "Glo Nation",    link: "https://www.facebook.com/search/top?q=Glo%20Nation" },
    veStore: "https://www.veinternational.org/",           // used by "Visit Virtual Enterprise"
    personalTrainerLink: "https://portal.veinternational.org/buybuttons/us0110774/btn/glonation-personal-trainer-907224518/",
  },

  // ---------- 🛍️ PRODUCTS (shown in the Shop, in this order) ----------
  //  category must be one of: "clothing", "fitness", "merch", "pets"
  //  photos: file names inside the photos folder. The first one shows first.
  //  badge: optional little label on the photo. Delete the whole badge line to remove it.
  //  sizes: one line per size. "photo" (optional) = which photo to show for that size (1 = first).
  //  buyLink: "" (empty) hides the Buy on VE button for that product.
  products: [
    {
      category: "clothing",
      name:        { en: "GloNation Running T-Shirt", es: "Camiseta para Correr GloNation" },
      description: { en: "Our signature running tee, made for miles and everyday wear.", es: "Nuestra camiseta para correr, hecha para kilómetros y uso diario." },
      buyLink: "https://portal.veinternational.org/buybuttons/us0110774/btn/glonation-running-t-shirt-671782933/",
      photos: ["shirt-front.webp", "shirt-front-2.webp"],
      sizes: [
        { size: "XS", code: "RS-XS-GL-011", price: 39.99 },
        { size: "M", code: "RS-MD-GL-010", price: 39.99 },
        { size: "XL", code: "RS-XL-GL-009", price: 39.99 },
        { size: "2XL", code: "RS-DXL-GL-008", price: 39.99 },
      ],
    },
    {
      category: "clothing",
      name:        { en: "GloNation Hat", es: "Gorra GloNation" },
      description: { en: "Our everyday cap, available in four fits.", es: "Nuestra gorra de diario, en cuatro ajustes." },
      buyLink: "https://portal.veinternational.org/buybuttons/us0110774/btn/glonation-hat-145890238/",
      photos: ["hat.webp", "hat-2.webp"],
      sizes: [
        { size: { en: "Adjustable", es: "Ajustable" }, code: "HT-AD-GL-004", price: 29.99 },
        { size: { en: "Big", es: "Grande" }, code: "HT-BG-GL-001", price: 29.99 },
        { size: { en: "Tall", es: "Alta" }, code: "HT-TL-GL-002", price: 29.99 },
        { size: { en: "Oversize", es: "Extragrande" }, code: "HT-OS-GL-003", price: 29.99 },
      ],
    },
    {
      category: "clothing",
      name:        { en: "GloNation Cooling Hat", es: "Gorra Refrescante GloNation" },
      description: { en: "Breathable mesh-back cap that keeps you cool on hot runs.", es: "Gorra con malla transpirable que te mantiene fresco en carreras con calor." },
      buyLink: "",   // 👈 paste the VE buy link here (leave "" to hide the Buy on VE button)
      photos: ["cooling-hat.webp"],
      sizes: [
        { size: { en: "Adjustable", es: "Ajustable" }, code: "CH-AD-GL-020", price: 34.99 },
      ],
    },
    {
      category: "fitness",
      name:        { en: "GloNation Intelligent Water Bottle", es: "Botella Inteligente GloNation" },
      description: { en: "A smart bottle that helps you keep up with your water.", es: "Una botella inteligente que te ayuda a hidratarte." },
      badge:       { en: "Smart", es: "Inteligente" },
      buyLink: "https://portal.veinternational.org/buybuttons/us0110774/btn/glonaion-intelligent-water-bottle-861792863/",
      photos: ["bottle-16oz.webp", "bottle-32oz.webp", "bottle-3.webp"],
      sizes: [
        { size: "16 oz", code: "IW-16-GL-012", price: 29.99, photo: 1 },
        { size: "32 oz", code: "IW-32-GL-013", price: 39.99, photo: 2 },
      ],
    },
    {
      category: "fitness",
      name:        { en: "GloNation Running Tracker Watch", es: "Reloj Rastreador GloNation" },
      description: { en: "Track your runs and your daily movement.", es: "Registra tus carreras y tu movimiento diario." },
      buyLink: "https://portal.veinternational.org/buybuttons/us0110774/btn/glonation-running-tracker-watch-826829126/",
      photos: ["watch-black.webp", "watch-blue.webp", "watch-band.webp"],
      sizes: [
        { size: { en: "One size", es: "Talla única" }, code: "TW-FE-GL-014", price: 44.99 },
      ],
    },
    {
      category: "fitness",
      name:        { en: "GloNation Weighted Belt", es: "Cinturón con Peso GloNation" },
      description: { en: "Add resistance to walks, runs and workouts.", es: "Agrega resistencia a caminatas, carreras y rutinas." },
      buyLink: "https://portal.veinternational.org/buybuttons/us0110774/btn/glonation-weighed-belt-782928675/",
      photos: ["weighted-belt.webp"],
      sizes: [
        { size: "XS", code: "WB-XS-GL-019", price: 24.99 },
        { size: "S", code: "WB-SM-GL-018", price: 24.99 },
        { size: "M", code: "WB-MD-GL-017", price: 24.99 },
        { size: "XL", code: "WB-XL-GL-016", price: 24.99 },
        { size: "2XL", code: "WB-DXL-GL-015", price: 24.99 },
      ],
    },
    {
      category: "pets",
      name:        { en: "GloNation Running Vest for Dogs", es: "Chaleco para Correr para Perros GloNation" },
      description: { en: "So your running buddy can glow too.", es: "Para que tu compañero de carrera también brille." },
      buyLink: "https://portal.veinternational.org/buybuttons/us0110774/btn/glonation-running-vest-for-dogs-872901765/",
      photos: ["dog-vest.webp"],
      sizes: [
        { size: "S", code: "RV-GL-SM-007", price: 39.99 },
        { size: "M", code: "RV-GL-MD-006", price: 39.99 },
        { size: "L", code: "RV-GL-LG-005", price: 39.99 },
      ],
    },
    {
      category: "merch",
      name:        { en: "GloNation Collectible Fitness Figurine", es: "Figura Coleccionable GloNation" },
      description: { en: "A limited-time collectible for true GloNation fans.", es: "Un coleccionable por tiempo limitado para fans de GloNation." },
      badge:       { en: "Limited time", es: "Tiempo limitado" },
      buyLink: "https://portal.veinternational.org/buybuttons/us0110774/btn/glonation-limited-time-collectable-510092763/",
      photos: ["figurine.webp"],
      sizes: [
        { size: { en: "One size", es: "Talla única" }, code: "CF-LM-GL-021", price: 59.99 },
      ],
    },
    {
      category: "merch",
      name:        { en: "GloNation Keychain", es: "Llavero GloNation" },
      description: { en: "Take the glow everywhere you go.", es: "Lleva el brillo a donde vayas." },
      buyLink: "https://portal.veinternational.org/buybuttons/us0110774/btn/glonation-keychain-927263829/",
      photos: ["keychain.webp"],
      sizes: [
        { size: { en: "One size", es: "Talla única" }, code: "KC-MC-GL-022", price: 10.00 },
      ],
    },
  ],

  // ---------- 🎁 BUNDLE DEALS (shown above the Shop) ----------
  //  price: the bundle price (a plain number).
  //  photos: one photo per item, from the photos folder. Two look best.
  //  buyLink: "" (empty) hides the Buy on VE button until you paste the link in.
  bundles: [
    {
      name:     { en: "Runners Bundle", es: "Paquete para Corredores" },
      includes: { en: "Hydration + Running Shirt: Intelligent Water Bottle + Running T-Shirt", es: "Hidratación + Camiseta para Correr: Botella Inteligente + Camiseta para Correr" },
      price: 53.98,
      buyLink: "https://portal.veinternational.org/buybuttons/us0110774/btn/hydration-running-shirt-8181/",
      photos: ["bottle-16oz.webp", "shirt-front.webp"],
    },
    {
      name:     { en: "Summer Bundle", es: "Paquete de Verano" },
      includes: { en: "Running Watch + Cooling Hat: Running Tracker Watch + Cooling Hat", es: "Reloj para Correr + Gorra Refrescante: Reloj Rastreador + Gorra Refrescante" },
      price: 79.98,
      buyLink: "https://portal.veinternational.org/buybuttons/us0110774/btn/runningwatch-8282/",
      photos: ["watch-black.webp", "cooling-hat.webp"],
    },
    {
      name:     { en: "Gym Bundle", es: "Paquete de Gimnasio" },
      includes: { en: "Training Belt + Collectible: Weighted Belt + Collectible Fitness Figurine", es: "Cinturón de Entrenamiento + Coleccionable: Cinturón con Peso + Figura Coleccionable" },
      price: 84.98,
      buyLink: "https://portal.veinternational.org/buybuttons/us0110774/btn/training-belt-collectible-8383/",
      photos: ["weighted-belt.webp", "figurine.webp"],
    },
  ],

  // ---------- ⭐ MEMBERSHIPS (shown left to right) ----------
  //  featured: true  →  this card is highlighted in navy (use it on one tier only)
  memberships: [
    {
      name: "Free Flow",
      tier: { en: "Tier one", es: "Nivel uno" },
      code: "GM-FT-GL-024",
      price: 275.00,
      featured: false,
      buyLink: "https://portal.veinternational.org/buybuttons/us0110774/btn/glonation-membership1st-tier-54352365436/",
      description: { en: "Start your routine with expert support.", es: "Empieza tu rutina con apoyo experto." },
      perks: {
        en: [
          "1 free personal trainer session",
          "5% off any $50+ purchase",
          "Nutrition tracking",
        ],
        es: [
          "1 sesión gratis con entrenador personal",
          "5% de descuento en compras de $50+",
          "Seguimiento de nutrición",
        ],
      },
    },
    {
      name: "Radical Radiance",
      tier: { en: "Tier two", es: "Nivel dos" },
      code: "GM-ST-GL-025",
      price: 350.00,
      featured: true,
      buyLink: "https://portal.veinternational.org/buybuttons/us0110774/btn/glonation-membership2nd-tier-3245636546546/",
      description: { en: "Level up with personal health tracking and recipes.", es: "Sube de nivel con seguimiento de salud y recetas." },
      perks: {
        en: [
          "2 free personal trainer sessions",
          "10% off any $50+ purchase",
          "Personal health tracking",
          "Nutrition tracking + budgeted recipes",
        ],
        es: [
          "2 sesiones gratis con entrenador personal",
          "10% de descuento en compras de $50+",
          "Seguimiento personal de salud",
          "Seguimiento de nutrición + recetas económicas",
        ],
      },
    },
    {
      name: "Glo Elite",
      tier: { en: "Tier three", es: "Nivel tres" },
      code: "GM-TT-GL-026",
      price: 460.00,
      featured: false,
      buyLink: "https://portal.veinternational.org/buybuttons/us0110774/btn/glonation-membership3rd-tier-34152345346356/",
      description: { en: "Everything we offer, for members who go all in.", es: "Todo lo que ofrecemos, para quienes van con todo." },
      perks: {
        en: [
          "3 free personal trainer sessions",
          "15% off any $50+ purchase",
          "Personal health tracking",
          "Nutrition tracking + budgeted recipes",
          "Monthly gym planner",
          "Habit trackers",
          "Free cookbook with purchase",
        ],
        es: [
          "3 sesiones gratis con entrenador personal",
          "15% de descuento en compras de $50+",
          "Seguimiento personal de salud",
          "Seguimiento de nutrición + recetas económicas",
          "Planificador mensual de gimnasio",
          "Registros de hábitos",
          "Recetario gratis con tu compra",
        ],
      },
    },
  ],

};
