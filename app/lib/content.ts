export const NAV_LINKS = [
  { label: "About", href: "/about" },
  { label: "Why Choose Us", href: "/#why-choose-us" },
  { label: "Products", href: "/products" },
  { label: "Accreditations", href: "/accreditations" },
  { label: "Contact", href: "/contact" },
];

export const CONTACT_CHANNELS = [
  {
    title: "Sourcing & Procurement",
    description: "New supply inquiries, pricing, and product specifications.",
    subject: "Sourcing Inquiry",
  },
  {
    title: "Logistics & Shipping",
    description: "Shipment tracking, documentation, and customs support.",
    subject: "Logistics Inquiry",
  },
  {
    title: "Quality & Compliance",
    description: "Certifications, lab reports, and regulatory documentation.",
    subject: "Quality & Compliance Inquiry",
  },
  {
    title: "Partnerships & Media",
    description: "Distribution partnerships, press, and collaboration.",
    subject: "Partnership Inquiry",
  },
];

export const VALUE_CHAIN = [
  {
    title: "Farm Sourcing",
    description:
      "Direct partnerships with curated contract farmers ensuring Good Agricultural Practices (GAP) and traceability.",
    image:
      "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "Sorting & Grading",
    description:
      "Multi-step optical sorting and size grading to screen out contaminants for precise export classification.",
    image:
      "https://images.unsplash.com/photo-1500651230702-0e2d8a49d4ad?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "Processing & Packing",
    description:
      "Handled in HACCP & USFDA-compliant facilities. Customizable packaging from retail to industrial bulk.",
    image:
      "https://images.unsplash.com/photo-1587293852726-70cdb56c2866?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "Global Logistics",
    description:
      "End-to-end management including customs clearance, export documentation, and real-time shipment tracking.",
    image:
      "https://images.unsplash.com/photo-1494412651409-8963ce7935a7?q=80&w=1200&auto=format&fit=crop",
  },
];

export const PRODUCT_CATEGORIES = [
  {
    title: "Spices",
    slug: "spices",
    image:
      "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "Shrimps & Prawns",
    slug: "shrimps-prawns",
    image:
      "https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "Fruits and Vegetables",
    slug: "fruits-and-vegetables",
    image:
      "https://images.unsplash.com/photo-1610832958506-aa56368176cf?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "Chemicals",
    slug: "chemicals",
    image:
      "https://images.unsplash.com/photo-1518152006812-edab29b069ac?q=80&w=1200&auto=format&fit=crop",
  },
];

export const PRODUCT_DETAILS: Record<
  string,
  {
    title: string;
    intro: string;
    image: string;
    items: { name: string; description: string; image: string }[];
  }
> = {
  spices: {
    title: "Spices",
    intro:
      "India is the world's largest producer, consumer, and exporter of spices — and Mavio Global brings you the finest directly from source. Our spice range focuses on high-demand, high-value varieties that dominate global trade, with an emphasis on traceability, color intensity, purity, and compliance with international food safety standards.",
    image:
      "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?q=80&w=1400&auto=format&fit=crop",
    items: [
      {
        name: "Red Chilli (General)",
        description:
          "Premium dried red chillies sourced from select farms in Andhra Pradesh and Telangana; available in whole, crushed, and powder forms with customizable heat levels (SHU 20,000–100,000+).",
        image:
          "https://images.unsplash.com/photo-1583119022894-919a68a3d0e3?q=80&w=800&auto=format&fit=crop",
      },
      {
        name: "Teja S17 Chilli",
        description:
          "India's most sought-after export-grade variety grown exclusively in Guntur region; known for its vibrant deep-red color (ASTA 80–120), pungent aroma, and high capsaicin content. Ideal for spice blends and food processing industries worldwide.",
        image:
          "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?q=80&w=800&auto=format&fit=crop",
      },
      {
        name: "Byadagi Chilli",
        description:
          "Low-heat, high-color variety from Karnataka with exceptional ASTA color value; widely used for natural food coloring and paprika extraction.",
        image:
          "https://images.unsplash.com/photo-1615485500704-8e990f9900f7?q=80&w=800&auto=format&fit=crop",
      },
      {
        name: "Kashmiri Chilli",
        description:
          "Deep-red, mildly pungent chilli renowned for its brilliant color and sweet undertones; a premium culinary ingredient for global markets.",
        image:
          "https://images.unsplash.com/photo-1583119022894-919a68a3d0e3?q=80&w=800&auto=format&fit=crop",
      },
      {
        name: "Chilli Powder",
        description:
          "Processed from Teja S17 and other select varieties; available in multiple mesh sizes and heat grades to meet client specifications.",
        image:
          "https://images.unsplash.com/photo-1509358271058-acd22cc93898?q=80&w=800&auto=format&fit=crop",
      },
    ],
  },
  "shrimps-prawns": {
    title: "Shrimps & Prawns",
    intro:
      "India is the world's leading shrimp exporter, and Mavio Global connects international buyers with the highest-quality Indian seafood processed at state-of-the-art, internationally certified facilities. Our marine exports comply with the stringent norms of MPEDA (Marine Products Export Development Authority) and all importing-country regulatory bodies.",
    image:
      "https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?q=80&w=1400&auto=format&fit=crop",
    items: [
      {
        name: "Vannamei Shrimp (White Leg)",
        description:
          "Farm-raised Pacific white shrimp (Litopenaeus vannamei); available HOSO, HLSO, PD, and IQF-frozen in a range of counts (10/20, 16/20, 21/25, 26/30, 31/40, 41/50); sourced from antibiotic-free, ASC-certified farms.",
        image:
          "https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?q=80&w=800&auto=format&fit=crop",
      },
      {
        name: "Black Tiger Prawn",
        description:
          "Premium wild-caught and aquaculture-raised Penaeus monodon; renowned for robust flavor and firm texture; available in HOSO, HLSO, PUD, and butterfly-cut forms.",
        image:
          "https://images.unsplash.com/photo-1633504581786-316c8002b1b9?q=80&w=800&auto=format&fit=crop",
      },
      {
        name: "Scampi / Freshwater Prawn",
        description:
          "Macrobrachium rosenbergii sourced from freshwater aquaculture; large-sized, succulent, and popular in European markets; exported IQF and block-frozen.",
        image:
          "https://images.unsplash.com/photo-1615141982883-c7ad0e69fd62?q=80&w=800&auto=format&fit=crop",
      },
      {
        name: "Baby Shrimp",
        description:
          "Small-count shrimp (71/90, 91/110) used in food processing, pasta, and salad applications; exported cooked or raw, peeled and deveined.",
        image:
          "https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?q=80&w=800&auto=format&fit=crop",
      },
    ],
  },
  "fruits-and-vegetables": {
    title: "Fruits and Vegetables",
    intro:
      "Detailed catalogue for this category is being finalized. Get in touch with our team for current availability, specifications, and seasonal sourcing plans.",
    image:
      "https://images.unsplash.com/photo-1610832958506-aa56368176cf?q=80&w=1400&auto=format&fit=crop",
    items: [],
  },
  chemicals: {
    title: "Chemicals",
    intro:
      "Mavio Global's chemicals division facilitates the export of a carefully vetted range of specialty and industrial chemicals from India's leading REACH-compliant and ISO-certified manufacturers. All chemical exports are handled in strict accordance with international transport regulations (IMDG Code, IATA DGR) and destination-country import requirements.",
    image:
      "https://images.unsplash.com/photo-1518152006812-edab29b069ac?q=80&w=1400&auto=format&fit=crop",
    items: [
      {
        name: "Castor Oil & Derivatives",
        description:
          "Cold-pressed and solvent-extracted castor oil, hydrogenated castor oil (HCO), and dehydrated castor oil (DCO) for industrial, pharmaceutical, and cosmetics applications.",
        image:
          "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?q=80&w=800&auto=format&fit=crop",
      },
      {
        name: "Dyes & Pigments",
        description:
          "Reactive, acid, and direct dyes manufactured to ISO 9001 standards; supplied to textile and leather industries globally.",
        image:
          "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?q=80&w=800&auto=format&fit=crop",
      },
      {
        name: "Agrochemicals",
        description:
          "Registered crop-protection inputs including herbicides, fungicides, and insecticides compliant with FAO/WHO specifications; exported with full SDS and technical data sheets.",
        image:
          "https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?q=80&w=800&auto=format&fit=crop",
      },
      {
        name: "Industrial Solvents",
        description:
          "High-purity solvents including toluene, xylene, acetone, and methanol for pharmaceutical, paint, and manufacturing sectors.",
        image:
          "https://images.unsplash.com/photo-1516937941344-00b4e0337589?q=80&w=800&auto=format&fit=crop",
      },
      {
        name: "Specialty Chemicals",
        description:
          "Custom chemical blends and intermediates sourced from REACH-compliant manufacturers; offered with COA, MSDS, and regulatory support for destination-country registration.",
        image:
          "https://images.unsplash.com/photo-1518152006812-edab29b069ac?q=80&w=800&auto=format&fit=crop",
      },
    ],
  },
};

export const TRUST_POINTS = [
  {
    title: "Trust every step",
    description:
      "From fields to production & finishing, we control our vertically integrated supply chain that reliably delivers the highest quality natural ingredients.",
  },
  {
    title: "Be fully supported",
    description:
      "From your first contact with customer service to direct access to our industry experts, our highly responsive team provides a personalized customer experience.",
  },
  {
    title: "Find your path",
    description:
      "Work hand-in-hand with our scientists, growers, procurement team & regulatory experts to tackle your unique challenges.",
  },
];

export const ACCREDITATIONS = [
  "APEDA Registered",
  "MPEDA Registered",
  "Spice Board of India",
  "FSSAI Licensed",
  "IEC (Importer Exporter Code) — DGFT",
  "GST & RCMC (Registration, Membership)",
];

export const ACCREDITATION_STATS = [
  { value: 6, suffix: "", label: "Active Certifications" },
  { value: 42, suffix: "+", label: "Export Markets" },
  { value: 100, suffix: "%", label: "Compliance Rate" },
];

export const ACCREDITATION_DETAILS = [
  {
    code: "SBI",
    title: "Spice Board of India",
    subtitle: "Spice Board of India — Registered Exporter",
    description:
      "The Spice Board of India is the statutory body regulating the export of spices from India. As a registered exporter, Mavio Global is authorized to export all major spice categories including chilli, turmeric, pepper, and cardamom, with quality backed by Spice Board certification.",
    issuingBody: "Ministry of Commerce & Industry, Government of India",
    scope: "Red Chilli · Turmeric · Black Pepper · Cardamom · All Major Spices",
  },
  {
    code: "FSSAI",
    title: "FSSAI Licensed",
    subtitle: "Food Safety and Standards Authority of India",
    description:
      "FSSAI licensing is the foundational food safety authorization for all food businesses in India. It ensures that every product handled, processed, and exported by Mavio Global meets India's domestic food safety standards, which are aligned with Codex Alimentarius principles.",
    issuingBody: "Ministry of Health & Family Welfare, Government of India",
    scope: "All Food & Agricultural Products",
  },
  {
    code: "IEC",
    title: "IEC — DGFT",
    subtitle: "Importer Exporter Code",
    description:
      "The Importer Exporter Code (IEC) is the primary business identification number required for any entity conducting international trade from India. Issued by DGFT, it is mandatory for all export shipments, customs clearance, and foreign exchange transactions. Mavio Global holds an active IEC enabling seamless cross-border trade.",
    issuingBody: "Directorate General of Foreign Trade, Ministry of Commerce",
    scope: "All Import & Export Transactions",
  },
  {
    code: "GST",
    title: "GST",
    subtitle: "GST Registration & Registration Cum Membership Certificate",
    description:
      "GST registration ensures Mavio Global is fully compliant with India's Goods and Services Tax framework, enabling smooth domestic procurement and input tax credit on exports. The RCMC (Registration Cum Membership Certificate) from the relevant Export Promotion Council authorizes us to avail export incentives and schemes under India's Foreign Trade Policy.",
    issuingBody: "GSTN / Export Promotion Councils, Government of India",
    scope: "Tax Compliance · Export Incentives · FTP Benefits",
  },
  {
    code: "APEDA",
    title: "APEDA Registered",
    subtitle:
      "Agricultural & Processed Food Products Export Development Authority",
    description:
      "APEDA registration is mandatory for exporters of scheduled agricultural and processed food products from India. It authorizes Mavio Global to export commodities including fresh fruits, vegetables, cereals, and processed foods to global markets, and enables access to APEDA's quality development and market promotion schemes.",
    issuingBody: "Ministry of Commerce & Industry, Government of India",
    scope: "Fresh Produce · Spices · Cereals · Processed Foods",
  },
  {
    code: "MPEDA",
    title: "MPEDA Registered",
    subtitle: "Marine Products Export Development Authority",
    description:
      "MPEDA registration is the primary authorization required for any Indian entity exporting marine products. It ensures our shrimp and seafood exports meet the hygiene, traceability, and species-compliance requirements of importing countries including the EU, USA, and Japan.",
    issuingBody: "Ministry of Commerce & Industry, Government of India",
    scope: "Shrimps · Prawns · Seafood",
  },
];

export const ABOUT_IMPACT_STATS = [
  { index: "01", value: 50, suffix: "+", label: "Direct Farm Partnership" },
  { index: "02", value: 100, suffix: "%", label: "Traceable Supply Chain" },
  { index: "03", value: 6, suffix: "+", label: "Global Certifications" },
  { index: "04", value: 1000, suffix: "+", label: "Tonnes / Year" },
];

export const ABOUT_PARAGRAPHS = [
  "With our headquarters in Hyderabad, Telangana, and a strategic procurement network spanning India's most premium agricultural hubs, Mavio Global is a trusted international leader in the export of agricultural commodities, seafood, and specialty chemicals. Because we source directly from curated farming communities and state-of-the-art processing facilities, we help you secure the highest quality products that meet the rigorous regulatory expectations of today's global markets.",
  "We are a premier export house that takes immense pride in providing our international buyers with industry-renowned quality, deep logistical expertise, and superior service. Our commitment to excellence extends far beyond our vast portfolio of products. Mavio Global's fully integrated supply chain—from ethical farm procurement and precision lab testing to doorstep logistics—ensures unparalleled quality control, traceability, and year-round reliability.",
  "Backed by globally recognized accreditations including ISO 9001:2015, FSSC 22000, and BRC, we meet the highest international standards for food safety and operational integrity. This represents our unwavering commitment to Good Agricultural Practices (GAP) and ethical sourcing decisions that empower local farmers, protect the environment, and serve our international customers.",
  "At Mavio Global, we are more than just commodity exporters — we partner with you to solve your toughest procurement challenges and deliver quality you can trust.",
];

export const SOCIAL_LINKS = [
  { label: "YouTube", href: "#" },
  { label: "Facebook", href: "#" },
  { label: "Instagram", href: "#" },
  { label: "LinkedIn", href: "#" },
  { label: "Twitter", href: "#" },
];
