"use strict";

/**
 * EXPANDED 48-ITEM HARDWARE CATALOGUE WITH REAL RESPECTIVE PRODUCT IMAGES
 * - Every price is stored as a pure number.
 * - Includes automatic 5% discount rule when subtotal > ₹2,700.
 */
const products = [
  // KEYBOARDS (6)
  {
    id: 1,
    sku: "AF-KB01",
    name: "Keychron Q1 Pro CNC Mechanical Keyboard",
    price: 8999,
    category: "Keyboards",
    specs: "75% Gasket • QMK/VIA • Bluetooth 5.1",
    image: "https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&w=640&q=80",
    description: "Full CNC aluminum body with double-gasket design and tactile switches."
  },
  {
    id: 2,
    sku: "AF-KB02",
    name: "GMK Cyber-Terminal PBT Keycap Set",
    price: 2499,
    category: "Keyboards",
    specs: "135 Keys • Cherry Profile • 1.5mm PBT",
    image: "https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?auto=format&fit=crop&w=640&q=80",
    description: "Dye-sublimated dark legends engineered to resist shine under heavy coding."
  },
  {
    id: 3,
    sku: "AF-KB03",
    name: "Nuphy Air75 V2 Ultra-Slim Mechanical",
    price: 9499,
    category: "Keyboards",
    specs: "Low-Profile • 2.4GHz + BT • 4000mAh",
    image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=640&q=80",
    description: "Anodized aluminum frame built to sit seamlessly over MacBook & laptop keyboards."
  },
  {
    id: 4,
    sku: "AF-KB04",
    name: "Boba U4T Silent Tactile Switch Pack (90x)",
    price: 3199,
    category: "Keyboards",
    specs: "62g Bottom-Out • Factory Lubed • 5-Pin",
    image: "https://images.unsplash.com/photo-1563191911-e65f8655ebf9?auto=format&fit=crop&w=640&q=80",
    description: "Deep thocky tactile switches with minimal stem wobble for custom builds."
  },
  {
    id: 5,
    sku: "AF-KB05",
    name: "Programmable 9-Key Macro & Rotary Pad",
    price: 2150,
    category: "Keyboards",
    specs: "Hot-Swap • Dual CNC Knobs • RGB",
    image: "https://images.unsplash.com/photo-1629429408209-1f912961dbd8?auto=format&fit=crop&w=640&q=80",
    description: "Dedicated shortcut controller for Git commits, timeline scrubbing & volume."
  },
  {
    id: 6,
    sku: "AF-KB06",
    name: "Walnut & Resin Ergonomic Wrist Rest",
    price: 1199,
    category: "Keyboards",
    specs: "325mm × 80mm • Non-Slip Silicone Feet",
    image: "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?auto=format&fit=crop&w=640&q=80",
    description: "Solid American walnut palm support angled for neutral typing posture."
  },

  // PERIPHERALS (5)
  {
    id: 7,
    sku: "AF-MS07",
    name: "MX Master 3S Precision Studio Mouse",
    price: 7495,
    category: "Peripherals",
    specs: "8K DPI Sensor • MagSpeed Electromagnetic",
    image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=640&q=80",
    description: "Ultra-quiet clicks with hyper-fast 1,000-lines-per-second scroll wheel."
  },
  {
    id: 8,
    sku: "AF-MS08",
    name: "Ergonomic Vertical Sculpt Wireless Mouse",
    price: 1650,
    category: "Peripherals",
    specs: "57° Natural Grip • 2400 DPI • USB-C",
    image: "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?auto=format&fit=crop&w=640&q=80",
    description: "Eliminates forearm pronation during marathon debugging sessions."
  },
  {
    id: 9,
    sku: "AF-MS09",
    name: "Multi-Touch Glass Precision Trackpad",
    price: 5899,
    category: "Peripherals",
    specs: "Force Sensors • Edge-to-Edge Glass • BT",
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=640&q=80",
    description: "Full multi-finger gesture navigation for canvas zooming and workspace switching."
  },
  {
    id: 10,
    sku: "AF-MS10",
    name: "4K Ultra-HD Autofocus HDR Webcam",
    price: 4799,
    category: "Peripherals",
    specs: "Sony STARVIS Sensor • Dual AI Mics",
    image: "https://images.unsplash.com/photo-1587826080692-f439cd0b70da?auto=format&fit=crop&w=640&q=80",
    description: "Crisp low-light video clarity with magnetic privacy shutter."
  },
  {
    id: 11,
    sku: "AF-MS11",
    name: "A5 Graphic Pen Tablet for Architecture",
    price: 3899,
    category: "Peripherals",
    specs: "8192 Pressure Levels • Battery-Free Stylus",
    image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=640&q=80",
    description: "Sketch system architecture diagrams, wireframes, and whiteboards naturally."
  },

  // DISPLAYS (4)
  {
    id: 12,
    sku: "AF-MN12",
    name: "27-Inch 4K UHD IPS Designer Monitor",
    price: 24999,
    category: "Displays",
    specs: "3840×2160 • 99% sRGB • 65W USB-C PD",
    image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=640&q=80",
    description: "Factory-calibrated color accuracy with single-cable laptop docking."
  },
  {
    id: 13,
    sku: "AF-MN13",
    name: "15.6-Inch Portable Dual-Screen OLED Panel",
    price: 11499,
    category: "Displays",
    specs: "1080P OLED • 1ms • Mini-HDMI + USB-C",
    image: "https://images.unsplash.com/photo-1593640408182-31c70c8268f5?auto=format&fit=crop&w=640&q=80",
    description: "Ultra-slim secondary terminal display for mobile workstation setups."
  },
  {
    id: 14,
    sku: "AF-MN14",
    name: "34-Inch WQHD Curved Ultrawide Monitor",
    price: 31999,
    category: "Displays",
    specs: "3440×1440 • 144Hz • 1500R Curvature",
    image: "https://images.unsplash.com/photo-1547119957-637f8679db1e?auto=format&fit=crop&w=640&q=80",
    description: "Side-by-side IDE, browser preview, and terminal panes without bezel gaps."
  },
  {
    id: 15,
    sku: "AF-MN15",
    name: "Hardware Display Colorimeter Calibrator",
    price: 6299,
    category: "Displays",
    specs: "OLED/IPS Support • Ambient Light Sensor",
    image: "https://images.unsplash.com/photo-1551650975-87deedd944c3?auto=format&fit=crop&w=640&q=80",
    description: "Generates custom ICC color profiles for accurate UI/UX design work."
  },

  // CONNECTIVITY (6)
  {
    id: 16,
    sku: "AF-DK16",
    name: "Thunderbolt 4 12-in-1 Docking Station",
    price: 6899,
    category: "Connectivity",
    specs: "40Gbps • Dual 4K@60Hz • 96W Charging",
    image: "https://images.unsplash.com/photo-1625842268584-8f3296236761?auto=format&fit=crop&w=640&q=80",
    description: "Expands one port into dual displays, 2.5Gb Ethernet, SD UHS-II & USB-A."
  },
  {
    id: 17,
    sku: "AF-DK17",
    name: "7-in-1 Anodized Aluminum USB-C Hub",
    price: 1899,
    category: "Connectivity",
    specs: "4K HDMI • 100W PD • 3× USB 3.2 Gen 1",
    image: "https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?auto=format&fit=crop&w=640&q=80",
    description: "Pocket-sized aluminum adapter with braided stress-relief cable."
  },
  {
    id: 18,
    sku: "AF-CB18",
    name: "Braided 240W USB-C Magnetic Fast Cable",
    price: 449,
    category: "Connectivity",
    specs: "2 Meter • 480Mbps • Kevlar Core",
    image: "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=640&q=80",
    description: "Tangle-free nylon weave built to survive 30,000+ bend cycles."
  },
  {
    id: 19,
    sku: "AF-DK19",
    name: "140W GaN III 4-Port Desktop Fast Charger",
    price: 3699,
    category: "Connectivity",
    specs: "3× USB-C PD 3.1 + 1× USB-A • OLED Wattage",
    image: "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?auto=format&fit=crop&w=640&q=80",
    description: "Powers laptop, tablet, and phone simultaneously with real-time watt readout."
  },
  {
    id: 20,
    sku: "AF-DK20",
    name: "2-PC Dual-Monitor HDMI + USB 3.0 KVM Switch",
    price: 3299,
    category: "Connectivity",
    specs: "4K@60Hz • Wired Remote • EDID Emulation",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=640&q=80",
    description: "Toggle keyboard, mouse, and dual monitors between work & personal rigs."
  },
  {
    id: 21,
    sku: "AF-CB21",
    name: "USB-C to 2.5Gbps Ethernet Aluminum Adapter",
    price: 1149,
    category: "Connectivity",
    specs: "RTL8156B Chipset • Driverless • Braided",
    image: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=640&q=80",
    description: "Zero-drop wired Gigabit+ throughput for large container pulls & deployments."
  },

  // STORAGE (5)
  {
    id: 22,
    sku: "AF-ST22",
    name: "NVMe M.2 USB 3.2 Gen 2x2 SSD Enclosure",
    price: 1799,
    category: "Storage",
    specs: "20Gbps • Tool-Free • Thermal Heatsink",
    image: "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?auto=format&fit=crop&w=640&q=80",
    description: "Turn any M.2 NVMe drive into a blazing-fast external project vault."
  },
  {
    id: 23,
    sku: "AF-ST23",
    name: "1TB Rugged Portable NVMe SSD Drive",
    price: 6499,
    category: "Storage",
    specs: "1050MB/s Read • IP55 Drop Resistant",
    image: "https://images.unsplash.com/photo-1531492746076-161ca9bcad58?auto=format&fit=crop&w=640&q=80",
    description: "Hardware-encrypted pocket storage for Docker images & datasets."
  },
  {
    id: 24,
    sku: "AF-ST24",
    name: "2TB PCIe Gen4 Internal NVMe M.2 SSD",
    price: 10999,
    category: "Storage",
    specs: "7300MB/s Read • DRAM Cache • 1200 TBW",
    image: "https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?auto=format&fit=crop&w=640&q=80",
    description: "Instant local database indexing, VM booting, and compilation speeds."
  },
  {
    id: 25,
    sku: "AF-ST25",
    name: "UHS-II Dual-Slot SD & MicroSD Card Reader",
    price: 949,
    category: "Storage",
    specs: "312MB/s Transfer • USB-C + USB-A Dual Plug",
    image: "https://images.unsplash.com/photo-1562408590-e32931084e23?auto=format&fit=crop&w=640&q=80",
    description: "Simultaneous high-speed media offload for Raspberry Pi & camera cards."
  },
  {
    id: 26,
    sku: "AF-ST26",
    name: "2-Bay Desktop RAID NAS Storage Enclosure",
    price: 14499,
    category: "Storage",
    specs: "Dual 2.5GbE • Docker Ready • Btrfs Snapshots",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=640&q=80",
    description: "Private self-hosted Git server, automated backups, and media cloud."
  },

  // DESK SETUP (6)
  {
    id: 27,
    sku: "AF-DS27",
    name: "Heavy-Duty Gas-Spring Monitor Arm",
    price: 3299,
    category: "Desk Setup",
    specs: "Supports 17-34 in • VESA 75/100 • Cable Tray",
    image: "https://images.unsplash.com/photo-1593062096033-9a26b09da705?auto=format&fit=crop&w=640&q=80",
    description: "Reclaims desk space with effortless height, tilt, and portrait rotation."
  },
  {
    id: 28,
    sku: "AF-DS28",
    name: "CNC Aluminum Ventilated Laptop Riser",
    price: 1299,
    category: "Desk Setup",
    specs: "18° Ergonomic Tilt • Silicone Pads",
    image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=640&q=80",
    description: "Elevates webcam to eye level while improving thermal airflow."
  },
  {
    id: 29,
    sku: "AF-DS29",
    name: "900×400mm Micro-Weave Topo Desk Mat",
    price: 490,
    category: "Desk Setup",
    specs: "4mm Cushion • Stitched Edge • Spill-Proof",
    image: "https://images.unsplash.com/photo-1616628188859-7a11abb6fcc9?auto=format&fit=crop&w=640&q=80",
    description: "Precision tracking surface with anti-slip natural rubber base."
  },
  {
    id: 30,
    sku: "AF-DS30",
    name: "Under-Desk Steel Cable Management Spine",
    price: 899,
    category: "Desk Setup",
    specs: "Powder-Coated Steel • No-Drill Clamp",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=640&q=80",
    description: "Conceals power strips, brick adapters, and slack wires cleanly."
  },
  {
    id: 31,
    sku: "AF-DS31",
    name: "Dual-Slot Vertical Aluminum Laptop Dock",
    price: 1599,
    category: "Desk Setup",
    specs: "Adjustable Width • Weighted Base • Felt Lined",
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=640&q=80",
    description: "Stores two laptops upright in clamshell mode to free surface area."
  },
  {
    id: 32,
    sku: "AF-DS32",
    name: "Clamp-On Aluminum Headphone & Controller Hook",
    price: 449,
    category: "Desk Setup",
    specs: "360° Swivel • Magnetic Cable Clip • Soft Pad",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=640&q=80",
    description: "Keeps studio headphones accessible under the desk edge."
  },

  // LIGHTING (4)
  {
    id: 33,
    sku: "AF-LT33",
    name: "Asymmetric Screen-Bar LED Task Lamp",
    price: 2299,
    category: "Lighting",
    specs: "CRI >95 • Touch Dimmer • 2700K–6500K",
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=640&q=80",
    description: "Illuminates your keyboard without casting glare onto your monitor."
  },
  {
    id: 34,
    sku: "AF-LT34",
    name: "Addressable RGBIC Monitor Bias Light Strip",
    price: 1199,
    category: "Lighting",
    specs: "USB Powered • App & Shortcut Sync • 2m",
    image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=640&q=80",
    description: "Reduces eye fatigue during late-night sprints with soft ambient backlighting."
  },
  {
    id: 35,
    sku: "AF-LT35",
    name: "Bi-Color Key Light Desk Panel with Clamp",
    price: 3499,
    category: "Lighting",
    specs: "Edge-Lit Soft Diffuser • 2800 Lumens",
    image: "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=640&q=80",
    description: "Flattering shadow-free illumination for video calls and demo recordings."
  },
  {
    id: 36,
    sku: "AF-LT36",
    name: "Smart Wi-Fi Pixel Matrix Status Display",
    price: 2799,
    category: "Lighting",
    specs: "32×8 RGB LEDs • REST API • Pomodoro Timer",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=640&q=80",
    description: "Displays live GitHub build status, sprint countdowns, and system metrics."
  },

  // AUDIO (4)
  {
    id: 37,
    sku: "AF-AU37",
    name: "Studio Cardioid USB-C Condenser Mic",
    price: 3499,
    category: "Audio",
    specs: "24-bit/96kHz • Zero-Latency Monitoring",
    image: "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=640&q=80",
    description: "Broadcast-grade clarity for standups, demos, and technical screencasts."
  },
  {
    id: 38,
    sku: "AF-AU38",
    name: "Open-Back Reference Studio Headphones",
    price: 6999,
    category: "Audio",
    specs: "45mm Neodymium • Velour Pads • Detachable",
    image: "https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=640&q=80",
    description: "Breathable acoustic earcups engineered for all-day focus without ear heat."
  },
  {
    id: 39,
    sku: "AF-AU39",
    name: "Low-Profile Articulated Metal Mic Boom Arm",
    price: 1899,
    category: "Audio",
    specs: "Hidden Cable Channels • 3/8 & 5/8 Thread",
    image: "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&w=640&q=80",
    description: "Tucks underneath your monitor line of sight while positioning mic cleanly."
  },
  {
    id: 40,
    sku: "AF-AU40",
    name: "High-Density Acoustic Monitor Isolation Pads",
    price: 699,
    category: "Audio",
    specs: "2-Piece Wedge • 5 Tilt Angles • 50kg/m³ Foam",
    image: "https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&w=640&q=80",
    description: "Eliminates desk resonance for tight, accurate near-field speaker playback."
  },

  // TOOLS & DEV KITS (4)
  {
    id: 41,
    sku: "AF-TL41",
    name: "64-Bit Precision Electronics Repair Kit",
    price: 699,
    category: "Tools",
    specs: "S2 Steel Bits • Magnetic Driver • Spudgers",
    image: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=640&q=80",
    description: "Complete toolkit for laptop upgrades, keyboard mods, and PC builds."
  },
  {
    id: 42,
    sku: "AF-TL42",
    name: "Cordless Brushless Compressed Air Duster",
    price: 1799,
    category: "Tools",
    specs: "100,000 RPM • 3 Speeds • USB-C Rechargeable",
    image: "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&w=640&q=80",
    description: "Eco-friendly high-velocity blower for clearing dust from fans and switches."
  },
  {
    id: 43,
    sku: "AF-TL43",
    name: "Raspberry Pi 5 8GB Embedded Starter Kit",
    price: 8499,
    category: "Tools",
    specs: "Quad-Core 2.4GHz • Active Cooler • 27W PSU",
    image: "https://images.unsplash.com/photo-1553406830-ef2513450d76?auto=format&fit=crop&w=640&q=80",
    description: "Complete edge-computing board for Linux labs, Docker, and IoT prototypes."
  },
  {
    id: 44,
    sku: "AF-TL44",
    name: "ESD-Safe Silicone Soldering & Repair Mat",
    price: 549,
    category: "Tools",
    specs: "450×300mm • 500°C Heatproof • Magnetic Grid",
    image: "https://images.unsplash.com/photo-1581092334651-ddf26d9a09d0?auto=format&fit=crop&w=640&q=80",
    description: "Organizes micro-screws and protects work surfaces during hardware tinkering."
  },

  // STATIONERY (4)
  {
    id: 45,
    sku: "AF-NB45",
    name: "Dot-Grid Architecture Hardcover Notebook",
    price: 240,
    category: "Stationery",
    specs: "120 GSM Paper • 192 Pages • Lay-Flat",
    image: "https://images.unsplash.com/photo-1531346878377-a5be20888e57?auto=format&fit=crop&w=640&q=80",
    description: "Structured dot matrix for wireframing UI layouts and system diagrams."
  },
  {
    id: 46,
    sku: "AF-NB46",
    name: "Tempered Glass Desktop Dry-Erase Memo Pad",
    price: 899,
    category: "Stationery",
    specs: "Angled Ergonomic Wedge • Hidden Drawer",
    image: "https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&w=640&q=80",
    description: "Sits between keyboard and monitor for zero-waste daily sprint tasks."
  },
  {
    id: 47,
    sku: "AF-NB47",
    name: "Machined Brass Hex Drafting Mechanical Pencil",
    price: 499,
    category: "Stationery",
    specs: "0.5mm Lead • Knurled Grip • Weighted Balance",
    image: "https://images.unsplash.com/photo-1585336261022-680e295ce3fe?auto=format&fit=crop&w=640&q=80",
    description: "Solid weighted metal drafting instrument built for crisp schematics."
  },
  {
    id: 48,
    sku: "AF-NB48",
    name: "UI/UX Wireframe & Flowchart Stencil Kit",
    price: 349,
    category: "Stationery",
    specs: "Stainless Steel • Mobile, Web & UML Shapes",
    image: "https://images.unsplash.com/photo-1507925921958-8a62f3d1a50d?auto=format&fit=crop&w=640&q=80",
    description: "Pocket-sized metal template for rapid paper prototyping."
  }
];

// Storage & Business Constants
const CART_STORAGE_KEY = "aether_forge_cart_v5";
const ORDERS_STORAGE_KEY = "aether_forge_orders_v5";
const FREE_DELIVERY_THRESHOLD = 500;
const DELIVERY_FEE = 40;
const DISCOUNT_THRESHOLD = 2700;
const DISCOUNT_RATE = 0.05; // 5% discount when subtotal > 2700

// Application State
let cart = JSON.parse(localStorage.getItem(CART_STORAGE_KEY) || "{}");
let orderHistory = JSON.parse(localStorage.getItem(ORDERS_STORAGE_KEY) || "[]");
let activeCategory = "All";
let searchQuery = "";
let sortBy = "featured";
let latestReceiptData = null;

// Guaranteed Offline-Safe SVG Fallback
function getFallbackDataUri(sku, category) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="360" viewBox="0 0 640 360">
    <defs>
      <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#0f172a"/>
        <stop offset="100%" stop-color="#0284c7"/>
      </linearGradient>
    </defs>
    <rect width="640" height="360" fill="url(#g)"/>
    <text x="320" y="175" fill="#38bdf8" font-family="monospace" font-size="38" font-weight="bold" text-anchor="middle">${sku}</text>
    <text x="320" y="215" fill="#e2e8f0" font-family="sans-serif" font-size="18" text-anchor="middle">${category.toUpperCase()}</text>
  </svg>`;
  return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
}

// INR Currency Formatter
function formatINR(value) {
  return value.toLocaleString("en-IN", {
    style: "currency",
    currency: "INR"
  });
}

// DOM Elements
const productGridEl = document.getElementById("productGrid");
const categoryFiltersEl = document.getElementById("categoryFilters");
const resultCounterEl = document.getElementById("resultCounter");
const searchInputEl = document.getElementById("searchInput");
const sortSelectEl = document.getElementById("sortSelect");
const cartContainerEl = document.getElementById("cartContainer");
const navCartCountEl = document.getElementById("navCartCount");
const cartItemCountEl = document.getElementById("cartItemCount");
const subtotalAmountEl = document.getElementById("subtotalAmount");
const discountRowEl = document.getElementById("discountRow");
const discountAmountEl = document.getElementById("discountAmount");
const deliveryAmountEl = document.getElementById("deliveryAmount");
const totalAmountEl = document.getElementById("totalAmount");
const shippingMessageEl = document.getElementById("shippingMessage");
const shippingPercentTextEl = document.getElementById("shippingPercentText");
const shippingProgressEl = document.getElementById("shippingProgress");
const clearCartBtn = document.getElementById("clearCartBtn");
const openCheckoutBtn = document.getElementById("openCheckoutBtn");
const checkoutDialog = document.getElementById("checkoutDialog");
const checkoutStagePreview = document.getElementById("checkoutStagePreview");
const checkoutStageReceipt = document.getElementById("checkoutStageReceipt");
const closeModalBtn = document.getElementById("closeModalBtn");
const closeReceiptBtn = document.getElementById("closeReceiptBtn");
const continueShoppingBtn = document.getElementById("continueShoppingBtn");
const confirmDemoOrderBtn = document.getElementById("confirmDemoOrderBtn");
const printReceiptBtn = document.getElementById("printReceiptBtn");
const downloadReceiptBtn = document.getElementById("downloadReceiptBtn");
const newOrderBtn = document.getElementById("newOrderBtn");
const openHistoryBtn = document.getElementById("openHistoryBtn");
const orderHistoryCountEl = document.getElementById("orderHistoryCount");
const historyDialog = document.getElementById("historyDialog");
const closeHistoryBtn = document.getElementById("closeHistoryBtn");
const closeHistoryFooterBtn = document.getElementById("closeHistoryFooterBtn");
const historyListContainerEl = document.getElementById("historyListContainer");
const toastEl = document.getElementById("toast");

/**
 * Cart Operations (Keyed by product ID)
 */
function addToCart(id) {
  const productId = Number(id);
  const product = products.find((p) => p.id === productId);
  if (!product) return;

  cart[productId] = (cart[productId] || 0) + 1;
  persistCart();
  renderCatalogue();
  showToast(`Added "${product.name}" to cart`);
}

function changeQuantity(id, delta) {
  const productId = Number(id);
  if (!cart[productId]) return;

  cart[productId] += delta;
  if (cart[productId] <= 0) {
    delete cart[productId];
  }

  persistCart();
  renderCatalogue();
}

function removeItem(id) {
  const productId = Number(id);
  if (cart[productId]) {
    delete cart[productId];
    persistCart();
    renderCatalogue();
    showToast("Item removed from cart");
  }
}

function clearCart(silent = false) {
  cart = {};
  persistCart();
  renderCatalogue();
  if (!silent) showToast("Cart reset");
}

/**
 * Totals Calculation using Array.reduce()
 * - Applies 5% discount when subtotal > ₹2,700
 * - Applies ₹40 delivery fee when 0 < subtotal < ₹500
 */
function calculateTotals() {
  const subtotal = Object.keys(cart).reduce((sum, id) => {
    const product = products.find((p) => p.id === Number(id));
    return product ? sum + product.price * cart[id] : sum;
  }, 0);

  const totalItems = Object.keys(cart).reduce((count, id) => count + cart[id], 0);
  const discount = subtotal > DISCOUNT_THRESHOLD ? Math.round(subtotal * DISCOUNT_RATE * 100) / 100 : 0;
  const delivery = subtotal > 0 && subtotal < FREE_DELIVERY_THRESHOLD ? DELIVERY_FEE : 0;
  const total = Math.max(0, subtotal - discount + delivery);

  return { subtotal, discount, delivery, total, totalItems };
}

function persistCart() {
  localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
  renderCart();
}

function persistOrderHistory() {
  localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orderHistory));
  orderHistoryCountEl.textContent = orderHistory.length;
}

/**
 * Render Category Pills with Counts
 */
function renderCategoryFilters() {
  const categories = ["All", ...new Set(products.map((p) => p.category))];

  categoryFiltersEl.innerHTML = categories
    .map((cat) => {
      const count =
        cat === "All"
          ? products.length
          : products.filter((p) => p.category === cat).length;

      return `
        <button
          type="button"
          class="cat-pill ${cat === activeCategory ? "active" : ""}"
          data-category="${cat}"
        >
          ${cat} (${count})
        </button>
      `;
    })
    .join("");
}

/**
 * Dynamically Render Product Catalogue
 */
function renderCatalogue() {
  let list = products.filter((product) => {
    const matchesCat = activeCategory === "All" || product.category === activeCategory;
    const q = searchQuery.toLowerCase();
    const matchesSearch =
      product.name.toLowerCase().includes(q) ||
      product.category.toLowerCase().includes(q) ||
      product.specs.toLowerCase().includes(q) ||
      product.sku.toLowerCase().includes(q);
    return matchesCat && matchesSearch;
  });

  if (sortBy === "price-asc") {
    list = [...list].sort((a, b) => a.price - b.price);
  } else if (sortBy === "price-desc") {
    list = [...list].sort((a, b) => b.price - a.price);
  } else if (sortBy === "name-asc") {
    list = [...list].sort((a, b) => a.name.localeCompare(b.name));
  }

  resultCounterEl.textContent = `Showing ${list.length} of ${products.length} items`;

  if (list.length === 0) {
    productGridEl.innerHTML = `
      <div class="empty-state" style="grid-column: 1 / -1; background: var(--bg-card); border: 1px solid var(--border-subtle); border-radius: 14px;">
        <div class="empty-glyph">[ ∅ ]</div>
        <h3>No hardware matched your filter</h3>
        <p>Reset your search query or select "All" categories.</p>
      </div>
    `;
    return;
  }

  productGridEl.innerHTML = list
    .map((product) => {
      const qtyInCart = cart[product.id] || 0;
      const btnLabel = qtyInCart > 0 ? `IN CART (${qtyInCart}) +` : `+ ADD TO CART`;
      const btnClass = qtyInCart > 0 ? "btn-add in-cart" : "btn-add";
      const fallbackUrl = getFallbackDataUri(product.sku, product.category);

      return `
        <article class="product-card">
          <div class="card-media">
            <img
              src="${product.image}"
              alt="${product.name}"
              class="card-product-img"
              loading="lazy"
              onerror="this.onerror=null;this.src='${fallbackUrl}';"
            />
            <div class="card-media-overlay"></div>
            <div class="card-top-meta">
              <span class="card-cat-badge">${product.category}</span>
              <span class="card-sku">${product.sku}</span>
            </div>
          </div>
          <div class="card-body">
            <h3 class="card-title">${product.name}</h3>
            <p class="card-specs">${product.specs}</p>
            <p class="card-desc">${product.description}</p>
            <div class="card-footer">
              <span class="card-price">${formatINR(product.price)}</span>
              <button type="button" class="${btnClass}" data-id="${product.id}">
                ${btnLabel}
              </button>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

/**
 * Render Shopping Cart Table & Summary (with 5% Discount Tier > ₹2,700)
 */
function renderCart() {
  const { subtotal, discount, delivery, total, totalItems } = calculateTotals();
  const cartIds = Object.keys(cart).filter((id) => cart[id] > 0);

  navCartCountEl.textContent = totalItems;
  cartItemCountEl.textContent = totalItems;
  subtotalAmountEl.textContent = formatINR(subtotal);

  // Show or hide 5% discount row
  if (discount > 0) {
    discountRowEl.hidden = false;
    discountAmountEl.textContent = `-${formatINR(discount)}`;
  } else {
    discountRowEl.hidden = true;
    discountAmountEl.textContent = `-${formatINR(0)}`;
  }

  deliveryAmountEl.textContent =
    subtotal === 0 ? formatINR(0) : delivery === 0 ? "FREE" : formatINR(delivery);
  totalAmountEl.textContent = formatINR(total);

  // Two-stage progress meter: ₹500 Free Shipping -> > ₹2,700 5% Discount
  if (subtotal === 0) {
    shippingProgressEl.style.width = "0%";
    shippingPercentTextEl.textContent = "0%";
    shippingMessageEl.textContent = `Add ${formatINR(FREE_DELIVERY_THRESHOLD)} for FREE shipping`;
  } else if (subtotal < FREE_DELIVERY_THRESHOLD) {
    const pct = Math.round((subtotal / FREE_DELIVERY_THRESHOLD) * 100);
    shippingProgressEl.style.width = `${pct}%`;
    shippingPercentTextEl.textContent = `${pct}%`;
    shippingMessageEl.textContent = `Add ${formatINR(FREE_DELIVERY_THRESHOLD - subtotal)} more for FREE shipping`;
  } else if (subtotal <= DISCOUNT_THRESHOLD) {
    const pct = Math.min(Math.round((subtotal / DISCOUNT_THRESHOLD) * 100), 99);
    shippingProgressEl.style.width = `${pct}%`;
    shippingPercentTextEl.textContent = `${pct}%`;
    const needed = DISCOUNT_THRESHOLD - subtotal + 1;
    shippingMessageEl.textContent = `✓ FREE Delivery! Add ${formatINR(needed)} for 5% OFF`;
  } else {
    shippingProgressEl.style.width = "100%";
    shippingPercentTextEl.textContent = "MAX";
    shippingMessageEl.textContent = "✓ FREE Delivery + 5% Tier Discount Unlocked!";
  }

  const hasItems = cartIds.length > 0;
  clearCartBtn.hidden = !hasItems;
  openCheckoutBtn.disabled = !hasItems;

  if (!hasItems) {
    cartContainerEl.innerHTML = `
      <div class="empty-state">
        <div class="empty-glyph">[ 00 ]</div>
        <h3>Your cart is empty</h3>
        <p>Select hardware modules from the catalogue to configure your order.</p>
      </div>
    `;
    return;
  }

  const rowsHTML = cartIds
    .map((id) => {
      const product = products.find((p) => p.id === Number(id));
      if (!product) return "";
      const qty = cart[id];
      const lineTotal = product.price * qty;
      const fallbackUrl = getFallbackDataUri(product.sku, product.category);

      return `
        <tr>
          <td>
            <div class="cart-item-cell">
              <img
                src="${product.image}"
                alt="${product.name}"
                class="cart-thumb"
                onerror="this.onerror=null;this.src='${fallbackUrl}';"
              />
              <div>
                <span class="c-item-title">${product.name}</span>
                <span class="c-item-unit">${formatINR(product.price)} / unit</span>
              </div>
            </div>
          </td>
          <td>
            <div class="qty-stepper">
              <button type="button" class="qty-step-btn" data-action="decrease" data-id="${product.id}" aria-label="Decrease quantity">−</button>
              <span class="qty-num">${qty}</span>
              <button type="button" class="qty-step-btn" data-action="increase" data-id="${product.id}" aria-label="Increase quantity">+</button>
            </div>
          </td>
          <td class="c-line-total">${formatINR(lineTotal)}</td>
          <td>
            <button type="button" class="btn-del-row" data-action="remove" data-id="${product.id}" title="Remove item" aria-label="Remove item">✕</button>
          </td>
        </tr>
      `;
    })
    .join("");

  cartContainerEl.innerHTML = `
    <table class="cart-table">
      <thead>
        <tr>
          <th>Item</th>
          <th>Qty</th>
          <th class="text-right">Total</th>
          <th></th>
        </tr>
      </thead>
      <tbody>${rowsHTML}</tbody>
    </table>
  `;
}

/**
 * Checkout Stage 1: Open Preview Modal
 */
function openCheckoutPreview() {
  const { subtotal, discount, delivery, total } = calculateTotals();
  const cartIds = Object.keys(cart).filter((id) => cart[id] > 0);
  if (cartIds.length === 0) return;

  checkoutStagePreview.hidden = false;
  checkoutStageReceipt.hidden = true;

  const modalItemsEl = document.getElementById("modalOrderItems");
  modalItemsEl.innerHTML = cartIds
    .map((id) => {
      const product = products.find((p) => p.id === Number(id));
      const qty = cart[id];
      return `
        <tr>
          <td>${product.name}</td>
          <td>× ${qty}</td>
          <td class="text-right">${formatINR(product.price)}</td>
          <td class="text-right">${formatINR(product.price * qty)}</td>
        </tr>
      `;
    })
    .join("");

  document.getElementById("modalSubtotal").textContent = formatINR(subtotal);

  const modalDiscountRowEl = document.getElementById("modalDiscountRow");
  if (discount > 0) {
    modalDiscountRowEl.hidden = false;
    document.getElementById("modalDiscount").textContent = `-${formatINR(discount)}`;
  } else {
    modalDiscountRowEl.hidden = true;
  }

  document.getElementById("modalDelivery").textContent =
    delivery === 0 ? "FREE (₹0.00)" : formatINR(delivery);
  document.getElementById("modalGrandTotal").textContent = formatINR(total);

  checkoutDialog.showModal();
}

/**
 * Checkout Stage 2: Confirm Demo Order -> Generate Official Printable Receipt & Save to History
 */
function simulateOrderPlacement() {
  const { subtotal, discount, delivery, total, totalItems } = calculateTotals();
  const cartIds = Object.keys(cart).filter((id) => cart[id] > 0);
  if (cartIds.length === 0) return;

  const customerLabel =
    document.getElementById("customerNameInput").value.trim() || "Developer Workstation";
  const orderId = `#AF-${Math.floor(10000 + Math.random() * 90000)}`;
  const now = new Date();
  const formattedDate = now.toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  });

  const itemsSnapshot = cartIds.map((id) => {
    const product = products.find((p) => p.id === Number(id));
    const qty = cart[id];
    return {
      sku: product.sku,
      name: product.name,
      qty,
      price: product.price,
      lineTotal: product.price * qty
    };
  });

  const receiptRecord = {
    orderId,
    date: formattedDate,
    customer: customerLabel,
    items: itemsSnapshot,
    totalItems,
    subtotal,
    discount,
    delivery,
    total
  };

  orderHistory.unshift(receiptRecord);
  persistOrderHistory();

  clearCart(true);
  document.getElementById("customerNameInput").value = "";

  renderPrintableReceipt(receiptRecord);
  checkoutStagePreview.hidden = true;
  checkoutStageReceipt.hidden = false;
  showToast(`Order ${orderId} confirmed! Receipt ready to print.`);
}

function renderPrintableReceipt(receipt) {
  latestReceiptData = receipt;

  document.getElementById("receiptOrderId").textContent = receipt.orderId;
  document.getElementById("receiptDate").textContent = receipt.date;
  document.getElementById("receiptCustomerName").textContent = receipt.customer;

  document.getElementById("receiptItemsBody").innerHTML = receipt.items
    .map(
      (item) => `
      <tr>
        <td>${item.sku}</td>
        <td>${item.name}</td>
        <td>${item.qty}</td>
        <td class="text-right">${formatINR(item.price)}</td>
        <td class="text-right">${formatINR(item.lineTotal)}</td>
      </tr>
    `
    )
    .join("");

  document.getElementById("receiptSubtotal").textContent = formatINR(receipt.subtotal);

  const receiptDiscountRowEl = document.getElementById("receiptDiscountRow");
  const disc = receipt.discount || 0;
  if (disc > 0) {
    receiptDiscountRowEl.hidden = false;
    document.getElementById("receiptDiscount").textContent = `-${formatINR(disc)}`;
  } else {
    receiptDiscountRowEl.hidden = true;
  }

  document.getElementById("receiptDelivery").textContent =
    receipt.delivery === 0 ? "FREE (₹0.00)" : formatINR(receipt.delivery);
  document.getElementById("receiptGrandTotal").textContent = formatINR(receipt.total);
}

/**
 * Download Plain-Text Receipt File
 */
function downloadReceiptAsText() {
  if (!latestReceiptData) return;
  const r = latestReceiptData;
  const disc = r.discount || 0;
  const divider = "============================================================";
  const lines = [
    divider,
    "AETHER // FORGE — OFFICIAL DEMONSTRATION RECEIPT",
    divider,
    `Order ID   : ${r.orderId}`,
    `Date       : ${r.date}`,
    `Recipient  : ${r.customer}`,
    `Status     : CONFIRMED (SIMULATION - NO PAYMENT COLLECTED)`,
    divider,
    "ITEMS:",
    ...r.items.map(
      (i) => ` - [${i.sku}] ${i.name} (x${i.qty}) @ ${formatINR(i.price)} = ${formatINR(i.lineTotal)}`
    ),
    divider,
    `Subtotal   : ${formatINR(r.subtotal)}`,
    ...(disc > 0 ? [`Discount   : -${formatINR(disc)} (5% off > ₹2,700)`] : []),
    `Delivery   : ${r.delivery === 0 ? "FREE (₹0.00)" : formatINR(r.delivery)}`,
    `GRAND TOTAL: ${formatINR(r.total)}`,
    divider,
    "Thank you for using AETHER // FORGE!"
  ];

  const blob = new Blob([lines.join("\n")], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `Receipt-${r.orderId.replace("#", "")}.txt`;
  link.click();
  URL.revokeObjectURL(url);
}

/**
 * Render Order History Modal
 */
function openOrderHistoryModal() {
  if (orderHistory.length === 0) {
    historyListContainerEl.innerHTML = `
      <div class="empty-state">
        <div class="empty-glyph">[ EMPTY ]</div>
        <h3>No simulated orders yet</h3>
        <p>Complete a demo checkout to archive printable receipts here.</p>
      </div>
    `;
  } else {
    historyListContainerEl.innerHTML = orderHistory
      .map(
        (ord, index) => `
        <div class="history-card">
          <div class="history-card-top">
            <strong style="color: var(--accent-cyan);">${ord.orderId}</strong>
            <span>${ord.date}</span>
          </div>
          <div class="history-items-list">
            <strong>${ord.customer}</strong> • ${ord.totalItems} item(s):
            ${ord.items.map((i) => `${i.name} (×${i.qty})`).join(", ")}
          </div>
          <div class="history-actions">
            <strong style="font-family: var(--font-mono);">${formatINR(ord.total)}</strong>
            <button type="button" class="btn-outline" data-reprint-index="${index}">
              🖨 View / Print Receipt
            </button>
          </div>
        </div>
      `
      )
      .join("");
  }

  historyDialog.showModal();
}

// Toast Notification
let toastTimeout;
function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add("show");
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => toastEl.classList.remove("show"), 2400);
}

/**
 * Event Listeners
 */
productGridEl.addEventListener("click", (e) => {
  const btn = e.target.closest(".btn-add");
  if (btn) addToCart(btn.dataset.id);
});

cartContainerEl.addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-action]");
  if (!btn) return;
  const { action, id } = btn.dataset;
  if (action === "increase") changeQuantity(id, 1);
  if (action === "decrease") changeQuantity(id, -1);
  if (action === "remove") removeItem(id);
});

categoryFiltersEl.addEventListener("click", (e) => {
  const pill = e.target.closest(".cat-pill");
  if (!pill) return;
  activeCategory = pill.dataset.category;
  renderCategoryFilters();
  renderCatalogue();
});

searchInputEl.addEventListener("input", (e) => {
  searchQuery = e.target.value.trim();
  renderCatalogue();
});

sortSelectEl.addEventListener("change", (e) => {
  sortBy = e.target.value;
  renderCatalogue();
});

clearCartBtn.addEventListener("click", () => clearCart(false));
openCheckoutBtn.addEventListener("click", openCheckoutPreview);
closeModalBtn.addEventListener("click", () => checkoutDialog.close());
closeReceiptBtn.addEventListener("click", () => checkoutDialog.close());
continueShoppingBtn.addEventListener("click", () => checkoutDialog.close());
newOrderBtn.addEventListener("click", () => checkoutDialog.close());
confirmDemoOrderBtn.addEventListener("click", simulateOrderPlacement);
printReceiptBtn.addEventListener("click", () => window.print());
downloadReceiptBtn.addEventListener("click", downloadReceiptAsText);

openHistoryBtn.addEventListener("click", openOrderHistoryModal);
closeHistoryBtn.addEventListener("click", () => historyDialog.close());
closeHistoryFooterBtn.addEventListener("click", () => historyDialog.close());

historyListContainerEl.addEventListener("click", (e) => {
  const reprintBtn = e.target.closest("button[data-reprint-index]");
  if (!reprintBtn) return;
  const record = orderHistory[Number(reprintBtn.dataset.reprintIndex)];
  if (!record) return;

  historyDialog.close();
  renderPrintableReceipt(record);
  checkoutStagePreview.hidden = true;
  checkoutStageReceipt.hidden = false;
  checkoutDialog.showModal();
});

// Close modals on backdrop click
[checkoutDialog, historyDialog].forEach((dialog) => {
  dialog.addEventListener("click", (e) => {
    if (e.target === dialog) dialog.close();
  });
});

// Initialize Application
persistOrderHistory();
renderCategoryFilters();
renderCatalogue();
renderCart();