import { useState, useEffect, useRef } from "react";
import { ShoppingBag, X, Plus, Minus, ChevronRight, MapPin, Phone, Mail, Instagram, Facebook, Twitter, Menu, Clock, Users, Star } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

// ─── Types ────────────────────────────────────────────────────────────────────
interface MenuItem {
  id: number;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  badge?: string;
}

interface CartItem extends MenuItem {
  qty: number;
}

// ─── Data ─────────────────────────────────────────────────────────────────────
const CATEGORIES = ["All", "Deals", "Starters", "Turkish Kebab", "Arabic", "Continental", "Desi", "Desserts", "Beverages"];

const MENU_ITEMS: MenuItem[] = [
  {
    id: 1, name: "Royal Adana Kebab", category: "Turkish Kebab",
    description: "Hand-minced lamb mixed with red chili and sumac, grilled over charcoal on a royal skewer.",
    price: 1850, image: "https://images.unsplash.com/photo-1734987052573-0fbe611842ae?w=600&h=400&fit=crop&auto=format",
    badge: "Bestseller",
  },
  {
    id: 2, name: "Sultan's Mixed Grill", category: "Turkish Kebab",
    description: "A regal platter of three kebab varieties — adana, urfa, and shish — served with saffron rice.",
    price: 2800, image: "https://images.unsplash.com/photo-1766589152283-560b6d0d0fb6?w=600&h=400&fit=crop&auto=format",
    badge: "Chef's Pick",
  },
  {
    id: 3, name: "Mezze Royale", category: "Starters",
    description: "A curated spread of hummus, mutabbal, labneh, and warm pita from the stone oven.",
    price: 950, image: "https://images.unsplash.com/photo-1697126248475-a537cc5cce28?w=600&h=400&fit=crop&auto=format",
  },
  {
    id: 4, name: "Bosphorus Lamb Chops", category: "Continental",
    description: "French-trimmed lamb chops marinated 24 hours in Ottoman spices, served with roasted vegetables.",
    price: 3200, image: "https://images.unsplash.com/photo-1761983723667-99c7fd98af53?w=600&h=400&fit=crop&auto=format",
    badge: "Premium",
  },
  {
    id: 5, name: "Baklava Imperiale", category: "Desserts",
    description: "Forty layers of hand-rolled filo, Antep pistachios, and rose-water syrup. Served warm.",
    price: 650, image: "https://images.unsplash.com/photo-1749549028905-1504337cf3fb?w=600&h=400&fit=crop&auto=format",
  },
  {
    id: 6, name: "Ottoman Platter Deal", category: "Deals",
    description: "Mixed kebab platter for two with mezze, bread, dessert, and two beverages of your choice.",
    price: 3999, image: "https://images.unsplash.com/photo-1561651823-34feb02250e4?w=600&h=400&fit=crop&auto=format",
    badge: "Best Value",
  },
  {
    id: 7, name: "Mediterranean Platter", category: "Arabic",
    description: "Slow-cooked lamb ouzi on fragrant rice with caramelised onions and toasted pine nuts.",
    price: 2400, image: "https://images.unsplash.com/photo-1743674453093-592bed88018e?w=600&h=400&fit=crop&auto=format",
  },
  {
    id: 8, name: "Nihari Royale", category: "Desi",
    description: "12-hour slow-braised beef shank in an aromatic gravy of 28 spices. Served with ghee naan.",
    price: 1600, image: "https://images.unsplash.com/photo-1730900737776-5fc9dc334563?w=600&h=400&fit=crop&auto=format",
  },
  {
    id: 9, name: "Turkish Çay Set", category: "Beverages",
    description: "A pot of authentic red Turkish tea served in tulip glasses with lokum on the side.",
    price: 350, image: "https://images.unsplash.com/photo-1749549028898-2f0c64458eeb?w=600&h=400&fit=crop&auto=format",
  },
];

const GALLERY_IMAGES = [
  { url: "https://images.unsplash.com/photo-1703793578040-07e1778b6b2c?w=800&h=600&fit=crop&auto=format", alt: "Dimly lit restaurant interior with warm candlelight", tall: true },
  { url: "https://images.unsplash.com/photo-1748551204300-f227d5af350f?w=800&h=500&fit=crop&auto=format", alt: "Elegant dark dining room with long table", tall: false },
  { url: "https://images.unsplash.com/photo-1749549028905-1504337cf3fb?w=800&h=600&fit=crop&auto=format", alt: "Baklava and Turkish tea service", tall: false },
  { url: "https://images.unsplash.com/photo-1683250446695-c19b7aa80c3d?w=800&h=700&fit=crop&auto=format", alt: "Restaurant with large windows and warm lighting", tall: true },
  { url: "https://images.unsplash.com/photo-1590660541081-dbb5f10c5344?w=800&h=500&fit=crop&auto=format", alt: "Premium coffee bar interior", tall: false },
  { url: "https://images.unsplash.com/photo-1754638498994-a1a7bca32ecd?w=800&h=600&fit=crop&auto=format", alt: "Elegant dining room with ornate chandelier", tall: false },
];

// ─── Logo SVG ─────────────────────────────────────────────────────────────────
function IstanbulLogo({ size = 48 }: { size?: number }) {
  return (
    <svg width={size} height={size * 0.75} viewBox="0 0 120 90" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Bridge cables */}
      <line x1="20" y1="18" x2="60" y2="48" stroke="#c9a227" strokeWidth="0.8" opacity="0.7" />
      <line x1="35" y1="14" x2="60" y2="48" stroke="#c9a227" strokeWidth="0.8" opacity="0.7" />
      <line x1="50" y1="11" x2="60" y2="48" stroke="#c9a227" strokeWidth="0.8" opacity="0.7" />
      <line x1="100" y1="18" x2="60" y2="48" stroke="#c9a227" strokeWidth="0.8" opacity="0.7" />
      <line x1="85" y1="14" x2="60" y2="48" stroke="#c9a227" strokeWidth="0.8" opacity="0.7" />
      <line x1="70" y1="11" x2="60" y2="48" stroke="#c9a227" strokeWidth="0.8" opacity="0.7" />
      {/* Bridge towers */}
      <rect x="17" y="4" width="5" height="44" fill="#c9a227" />
      <rect x="98" y="4" width="5" height="44" fill="#c9a227" />
      {/* Bridge deck curve */}
      <path d="M10 48 Q60 38 110 48" stroke="#c9a227" strokeWidth="2.5" fill="none" />
      {/* Waterline */}
      <line x1="10" y1="52" x2="110" y2="52" stroke="#c9a227" strokeWidth="0.6" opacity="0.5" />
    </svg>
  );
}

// ─── Decorative Pattern ────────────────────────────────────────────────────────
function GeometricPattern({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
      {[0, 50, 100, 150].map(x =>
        [0, 50, 100, 150].map(y => (
          <g key={`${x}-${y}`} transform={`translate(${x},${y})`}>
            <polygon points="25,0 50,25 25,50 0,25" stroke="#c9a227" strokeWidth="0.5" fill="none" opacity="0.15" />
            <circle cx="25" cy="25" r="8" stroke="#c9a227" strokeWidth="0.5" fill="none" opacity="0.1" />
          </g>
        ))
      )}
    </svg>
  );
}

// ─── Gold Divider ──────────────────────────────────────────────────────────────
function GoldDivider() {
  return (
    <div className="flex items-center gap-3 justify-center my-4">
      <div className="h-px flex-1 max-w-[60px]" style={{ background: "linear-gradient(to right, transparent, #c9a227)" }} />
      <div className="w-1.5 h-1.5 rotate-45" style={{ background: "#c9a227" }} />
      <div className="w-1.5 h-1.5 rotate-45 border border-[#c9a227]" />
      <div className="w-1.5 h-1.5 rotate-45" style={{ background: "#c9a227" }} />
      <div className="h-px flex-1 max-w-[60px]" style={{ background: "linear-gradient(to left, transparent, #c9a227)" }} />
    </div>
  );
}

// ─── Cart Drawer ───────────────────────────────────────────────────────────────
function CartDrawer({ cart, onClose, onUpdateQty }: {
  cart: CartItem[];
  onClose: () => void;
  onUpdateQty: (id: number, delta: number) => void;
}) {
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  return (
    <>
      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/70 backdrop-blur-sm z-40"
        onClick={onClose}
      />
      <motion.div
        initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }}
        transition={{ type: "spring", damping: 28, stiffness: 260 }}
        className="fixed right-0 top-0 h-full w-full max-w-md z-50 flex flex-col"
        style={{ background: "#1e1810", borderLeft: "1px solid rgba(201,162,39,0.25)" }}
      >
        <div className="flex items-center justify-between p-6" style={{ borderBottom: "1px solid rgba(201,162,39,0.15)" }}>
          <div>
            <h2 className="font-['Cinzel'] text-lg tracking-widest text-[#f5f0e8]">Your Order</h2>
            <p className="text-[#9e8f72] text-xs mt-0.5 font-['Montserrat']">{cart.length} item{cart.length !== 1 ? "s" : ""}</p>
          </div>
          <button onClick={onClose} className="w-9 h-9 flex items-center justify-center rounded-full transition-colors hover:bg-[#2a2218]">
            <X size={18} className="text-[#9e8f72]" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {cart.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full gap-4 text-center">
              <ShoppingBag size={40} className="text-[#4a3f2e]" />
              <p className="font-['Cinzel'] text-[#9e8f72] tracking-wider text-sm">Your cart is empty</p>
              <p className="text-[#4a3f2e] text-xs font-['Montserrat']">Add something from our royal menu</p>
            </div>
          ) : (
            cart.map(item => (
              <div key={item.id} className="flex gap-4 p-3 rounded-lg" style={{ background: "#231e18" }}>
                <img src={item.image} alt={item.name} className="w-16 h-16 rounded object-cover flex-shrink-0 bg-[#2a2218]" />
                <div className="flex-1 min-w-0">
                  <p className="font-['Cinzel'] text-[#f5f0e8] text-sm leading-tight truncate">{item.name}</p>
                  <p className="text-[#c9a227] text-sm mt-1 font-['Montserrat']">PKR {item.price.toLocaleString()}</p>
                  <div className="flex items-center gap-3 mt-2">
                    <button onClick={() => onUpdateQty(item.id, -1)} className="w-6 h-6 rounded-full border border-[#c9a227]/40 flex items-center justify-center text-[#c9a227] hover:bg-[#c9a227]/10 transition-colors">
                      <Minus size={10} />
                    </button>
                    <span className="text-[#f5f0e8] text-sm font-['Montserrat'] w-4 text-center">{item.qty}</span>
                    <button onClick={() => onUpdateQty(item.id, 1)} className="w-6 h-6 rounded-full border border-[#c9a227]/40 flex items-center justify-center text-[#c9a227] hover:bg-[#c9a227]/10 transition-colors">
                      <Plus size={10} />
                    </button>
                  </div>
                </div>
                <p className="text-[#f5f0e8] text-sm font-['Montserrat'] font-medium whitespace-nowrap self-start pt-0.5">
                  PKR {(item.price * item.qty).toLocaleString()}
                </p>
              </div>
            ))
          )}
        </div>

        {cart.length > 0 && (
          <div className="p-6" style={{ borderTop: "1px solid rgba(201,162,39,0.15)" }}>
            <div className="flex justify-between mb-4">
              <span className="font-['Montserrat'] text-[#9e8f72] text-sm">Total</span>
              <span className="font-['Cinzel'] text-[#c9a227] text-lg">PKR {total.toLocaleString()}</span>
            </div>
            <button className="w-full py-3.5 font-['Cinzel'] text-sm tracking-[0.15em] uppercase transition-all duration-300 hover:brightness-110 active:scale-[0.98]"
              style={{ background: "linear-gradient(135deg, #c9a227, #e8c84a)", color: "#1a1410", borderRadius: "4px" }}>
              Confirm Order
            </button>
            <p className="text-center text-[#4a3f2e] text-xs mt-3 font-['Montserrat']">Free delivery within 5 km</p>
          </div>
        )}
      </motion.div>
    </>
  );
}

// ─── Menu Card ─────────────────────────────────────────────────────────────────
function MenuCard({ item, onAdd }: { item: MenuItem; onAdd: (item: MenuItem) => void }) {
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    onAdd(item);
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
      className="group flex flex-col rounded overflow-hidden"
      style={{ background: "#231e18", border: "1px solid rgba(201,162,39,0.12)" }}
    >
      <div className="relative overflow-hidden h-52 bg-[#2a2218]">
        <img src={item.image} alt={item.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        {item.badge && (
          <span className="absolute top-3 right-3 px-2.5 py-1 text-[10px] font-['Montserrat'] tracking-[0.12em] uppercase"
            style={{ background: "linear-gradient(135deg, #c9a227, #e8c84a)", color: "#1a1410", borderRadius: "2px" }}>
            {item.badge}
          </span>
        )}
      </div>
      <div className="flex flex-col flex-1 p-5">
        <h3 className="font-['Cinzel'] text-[#f5f0e8] text-base leading-tight mb-2">{item.name}</h3>
        <p className="font-['Montserrat'] text-[#9e8f72] text-xs leading-relaxed flex-1">{item.description}</p>
        <div className="flex items-center justify-between mt-5 pt-4" style={{ borderTop: "1px solid rgba(201,162,39,0.1)" }}>
          <span className="font-['Cinzel'] text-[#c9a227] text-lg">PKR {item.price.toLocaleString()}</span>
          <button
            onClick={handleAdd}
            className="flex items-center gap-2 px-4 py-2 text-xs font-['Montserrat'] tracking-[0.1em] uppercase transition-all duration-200 active:scale-95"
            style={{
              background: added ? "rgba(201,162,39,0.15)" : "transparent",
              border: "1px solid rgba(201,162,39,0.5)",
              color: "#c9a227",
              borderRadius: "3px",
            }}
          >
            <Plus size={12} />
            {added ? "Added" : "Add to Cart"}
          </button>
        </div>
      </div>
    </motion.div>
  );
}

// ─── Main App ──────────────────────────────────────────────────────────────────
export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [activeCategory, setActiveCategory] = useState("All");
  const [reservationForm, setReservationForm] = useState({
    name: "", phone: "", email: "", date: "", time: "", persons: "2", area: "",
  });
  const [reservationSubmitted, setReservationSubmitted] = useState(false);

  const menuRef = useRef<HTMLDivElement>(null);
  const reservationRef = useRef<HTMLDivElement>(null);
  const galleryRef = useRef<HTMLDivElement>(null);
  const categoryBarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const cartCount = cart.reduce((s, i) => s + i.qty, 0);

  const addToCart = (item: MenuItem) => {
    setCart(prev => {
      const existing = prev.find(c => c.id === item.id);
      if (existing) return prev.map(c => c.id === item.id ? { ...c, qty: c.qty + 1 } : c);
      return [...prev, { ...item, qty: 1 }];
    });
  };

  const updateQty = (id: number, delta: number) => {
    setCart(prev => {
      const updated = prev.map(c => c.id === id ? { ...c, qty: c.qty + delta } : c);
      return updated.filter(c => c.qty > 0);
    });
  };

  const filteredMenu = activeCategory === "All"
    ? MENU_ITEMS
    : MENU_ITEMS.filter(i => i.category === activeCategory);

  const scrollTo = (ref: React.RefObject<HTMLDivElement | null>) => {
    ref.current?.scrollIntoView({ behavior: "smooth" });
    setMobileMenuOpen(false);
  };

  const handleReservationSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setReservationSubmitted(true);
  };

  const navLinks = [
    { label: "Home", action: () => window.scrollTo({ top: 0, behavior: "smooth" }) },
    { label: "Menu", action: () => scrollTo(menuRef) },
    { label: "Reservations", action: () => scrollTo(reservationRef) },
    { label: "Turkish Ambiance", action: () => scrollTo(galleryRef) },
    { label: "Contact Us", action: () => scrollTo(reservationRef) },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground" style={{ fontFamily: "'Montserrat', sans-serif" }}>

      {/* ─── Navbar ─────────────────────────────────────────────────────────── */}
      <header
        className="fixed top-0 inset-x-0 z-30 transition-all duration-500"
        style={{
          background: scrolled ? "rgba(22,17,12,0.96)" : "transparent",
          backdropFilter: scrolled ? "blur(20px)" : "none",
          borderBottom: scrolled ? "1px solid rgba(201,162,39,0.12)" : "none",
        }}
      >
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="flex items-center gap-3">
            <IstanbulLogo size={40} />
            <div className="hidden sm:block">
              <p className="font-['Cinzel_Decorative'] text-[#c9a227] text-base leading-none tracking-wider">Istanbul</p>
              <p className="font-['Montserrat'] text-[#9e8f72] text-[10px] tracking-[0.25em] uppercase mt-0.5">Taste of Turkey</p>
            </div>
          </button>

          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map(link => (
              <button
                key={link.label}
                onClick={link.action}
                className="font-['Montserrat'] text-xs tracking-[0.12em] uppercase text-[#f5f0e8]/70 hover:text-[#c9a227] transition-colors duration-200"
              >
                {link.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setCartOpen(true)}
              className="relative flex items-center gap-2 px-4 py-2.5 text-xs font-['Montserrat'] tracking-[0.1em] uppercase transition-all duration-200 hover:brightness-110"
              style={{ background: "rgba(201,162,39,0.1)", border: "1px solid rgba(201,162,39,0.35)", color: "#c9a227", borderRadius: "3px" }}
            >
              <ShoppingBag size={14} />
              <span className="hidden sm:inline">Cart</span>
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 w-5 h-5 rounded-full text-[10px] font-bold flex items-center justify-center"
                  style={{ background: "#c9a227", color: "#1a1410" }}>
                  {cartCount}
                </span>
              )}
            </button>
            <button onClick={() => setMobileMenuOpen(v => !v)} className="lg:hidden text-[#f5f0e8]/70 hover:text-[#c9a227] transition-colors p-1">
              {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}
              className="lg:hidden overflow-hidden"
              style={{ background: "rgba(22,17,12,0.98)", borderTop: "1px solid rgba(201,162,39,0.12)" }}
            >
              <div className="px-6 py-4 space-y-1">
                {navLinks.map(link => (
                  <button
                    key={link.label}
                    onClick={link.action}
                    className="block w-full text-left py-3 font-['Montserrat'] text-sm tracking-wider text-[#f5f0e8]/70 hover:text-[#c9a227] transition-colors border-b border-[#c9a227]/5"
                  >
                    {link.label}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* ─── Hero ───────────────────────────────────────────────────────────── */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-[#0e0c08]">
          <img
            src="https://images.unsplash.com/photo-1748551204300-f227d5af350f?w=1920&h=1080&fit=crop&auto=format"
            alt="Elegant dark Istanbul restaurant dining room"
            className="w-full h-full object-cover opacity-35"
          />
          <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, rgba(10,8,5,0.3) 0%, rgba(10,8,5,0.1) 40%, rgba(26,20,16,0.95) 100%)" }} />
        </div>
        <GeometricPattern className="absolute inset-0 w-full h-full opacity-30 pointer-events-none" />

        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.2 }}>
            <div className="flex justify-center mb-8">
              <IstanbulLogo size={72} />
            </div>
            <p className="font-['Montserrat'] text-[#c9a227] text-xs tracking-[0.4em] uppercase mb-6">Karachi · Est. Since 2018</p>
            <h1 className="font-['Cinzel_Decorative'] text-[#f5f0e8] text-4xl sm:text-6xl lg:text-7xl leading-[1.1] mb-4">
              Taste the
            </h1>
            <h1 className="font-['Cinzel_Decorative'] text-transparent text-4xl sm:text-6xl lg:text-7xl leading-[1.1] mb-8"
              style={{ WebkitTextStroke: "0.5px #c9a227", textShadow: "0 0 60px rgba(201,162,39,0.25)" }}>
              Royalty of Turkey
            </h1>
            <GoldDivider />
            <p className="font-['Montserrat'] text-[#9e8f72] text-sm sm:text-base tracking-wide max-w-lg mx-auto mt-6 mb-10 leading-relaxed font-light">
              An imperial journey through Ottoman cuisine — where centuries of culinary heritage meet the art of fine dining.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => scrollTo(menuRef)}
                className="px-10 py-4 font-['Cinzel'] text-sm tracking-[0.2em] uppercase transition-all duration-300 hover:brightness-110 hover:-translate-y-0.5 active:scale-[0.98]"
                style={{ background: "linear-gradient(135deg, #c9a227, #e8c84a)", color: "#1a1410", borderRadius: "3px" }}
              >
                Explore Menu
              </button>
              <button
                onClick={() => scrollTo(reservationRef)}
                className="px-10 py-4 font-['Cinzel'] text-sm tracking-[0.2em] uppercase transition-all duration-300 hover:bg-[#c9a227]/10"
                style={{ border: "1px solid rgba(201,162,39,0.5)", color: "#c9a227", borderRadius: "3px" }}
              >
                Reserve a Table
              </button>
            </div>
          </motion.div>
        </div>

        {/* Scroll cue */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40">
          <p className="font-['Montserrat'] text-[#9e8f72] text-[10px] tracking-[0.3em] uppercase">Scroll</p>
          <div className="w-px h-12 bg-gradient-to-b from-[#c9a227] to-transparent" />
        </div>
      </section>

      {/* ─── Feature Strip ──────────────────────────────────────────────────── */}
      <section className="py-10" style={{ background: "#141009", borderTop: "1px solid rgba(201,162,39,0.08)", borderBottom: "1px solid rgba(201,162,39,0.08)" }}>
        <div className="max-w-5xl mx-auto px-6 grid grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { icon: <Star size={20} />, label: "Royal Quality", sub: "Premium ingredients" },
            { icon: <Clock size={20} />, label: "Open Daily", sub: "12 PM – 1 AM" },
            { icon: <Users size={20} />, label: "Private Dining", sub: "Groups up to 50" },
            { icon: <MapPin size={20} />, label: "North Nazimabad", sub: "Karachi, Pakistan" },
          ].map(f => (
            <div key={f.label} className="flex items-center gap-3">
              <div className="text-[#c9a227] opacity-70">{f.icon}</div>
              <div>
                <p className="font-['Cinzel'] text-[#f5f0e8] text-xs leading-tight">{f.label}</p>
                <p className="font-['Montserrat'] text-[#4a3f2e] text-[11px] mt-0.5">{f.sub}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ─── Menu Section ───────────────────────────────────────────────────── */}
      <section ref={menuRef} className="py-24" style={{ background: "#1a1410" }}>
        <div className="max-w-7xl mx-auto px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-14">
            <p className="font-['Montserrat'] text-[#c9a227] text-[10px] tracking-[0.4em] uppercase mb-3">Our Royal Selection</p>
            <h2 className="font-['Cinzel_Decorative'] text-[#f5f0e8] text-3xl sm:text-4xl mb-2">The Imperial Menu</h2>
            <GoldDivider />
          </motion.div>

          {/* Category bar */}
          <div ref={categoryBarRef} className="sticky top-20 z-20 mb-10 -mx-6 px-6 py-3 overflow-x-auto scrollbar-hide"
            style={{ background: "rgba(26,20,16,0.95)", backdropFilter: "blur(10px)", borderBottom: "1px solid rgba(201,162,39,0.08)" }}>
            <div className="flex gap-2 min-w-max">
              {CATEGORIES.map(cat => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className="px-4 py-2 text-xs font-['Montserrat'] tracking-[0.1em] uppercase whitespace-nowrap transition-all duration-200"
                  style={{
                    background: activeCategory === cat ? "linear-gradient(135deg, #c9a227, #e8c84a)" : "rgba(201,162,39,0.06)",
                    color: activeCategory === cat ? "#1a1410" : "#9e8f72",
                    border: activeCategory === cat ? "none" : "1px solid rgba(201,162,39,0.12)",
                    borderRadius: "3px",
                  }}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredMenu.map(item => (
              <MenuCard key={item.id} item={item} onAdd={addToCart} />
            ))}
          </div>
        </div>
      </section>

      {/* ─── Gallery ────────────────────────────────────────────────────────── */}
      <section ref={galleryRef} style={{ background: "#141009" }} className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-14">
            <p className="font-['Montserrat'] text-[#c9a227] text-[10px] tracking-[0.4em] uppercase mb-3">The Experience</p>
            <h2 className="font-['Cinzel_Decorative'] text-[#f5f0e8] text-3xl sm:text-4xl mb-2">Turkish Ambiance</h2>
            <GoldDivider />
            <p className="font-['Montserrat'] text-[#9e8f72] text-sm max-w-md mx-auto mt-4 font-light leading-relaxed">
              Step into a world where Ottoman grandeur meets modern elegance.
            </p>
          </motion.div>

          <div className="columns-2 lg:columns-3 gap-4 space-y-4">
            {GALLERY_IMAGES.map((img, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.97 }} whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }} transition={{ delay: i * 0.07 }}
                className="group relative overflow-hidden break-inside-avoid rounded bg-[#2a2218]"
                style={{ border: "1px solid rgba(201,162,39,0.08)" }}
              >
                <img
                  src={img.url} alt={img.alt}
                  className="w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  style={{ height: img.tall ? "380px" : "240px" }}
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Reservation Section ────────────────────────────────────────────── */}
      <section ref={reservationRef} className="py-24 relative overflow-hidden" style={{ background: "#1a1410" }}>
        <GeometricPattern className="absolute inset-0 w-full h-full opacity-20 pointer-events-none" />
        <div className="max-w-2xl mx-auto px-6 relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
            <p className="font-['Montserrat'] text-[#c9a227] text-[10px] tracking-[0.4em] uppercase mb-3">Secure Your Seat</p>
            <h2 className="font-['Cinzel_Decorative'] text-[#f5f0e8] text-3xl sm:text-4xl mb-2">Royal Reservation</h2>
            <GoldDivider />
          </motion.div>

          {reservationSubmitted ? (
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
              className="text-center py-16 px-8 rounded" style={{ background: "#231e18", border: "1px solid rgba(201,162,39,0.2)" }}>
              <div className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-6" style={{ background: "rgba(201,162,39,0.1)", border: "1px solid #c9a227" }}>
                <Star size={24} className="text-[#c9a227]" />
              </div>
              <h3 className="font-['Cinzel'] text-[#f5f0e8] text-xl mb-3">Reservation Confirmed</h3>
              <p className="font-['Montserrat'] text-[#9e8f72] text-sm leading-relaxed">
                Your royal table has been reserved. We will contact you within 30 minutes to confirm the details.
              </p>
              <button onClick={() => setReservationSubmitted(false)} className="mt-8 text-[#c9a227] text-xs font-['Montserrat'] tracking-wider underline underline-offset-4">
                Make another reservation
              </button>
            </motion.div>
          ) : (
            <form onSubmit={handleReservationSubmit} className="space-y-5 p-8 rounded" style={{ background: "#231e18", border: "1px solid rgba(201,162,39,0.15)" }}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {[
                  { label: "Full Name", key: "name", type: "text", placeholder: "Your name" },
                  { label: "Phone Number", key: "phone", type: "tel", placeholder: "033-xxxxxxxx" },
                ].map(field => (
                  <div key={field.key}>
                    <label className="block font-['Montserrat'] text-[#9e8f72] text-xs tracking-[0.12em] uppercase mb-2">{field.label}</label>
                    <input
                      type={field.type} placeholder={field.placeholder} required
                      value={reservationForm[field.key as keyof typeof reservationForm]}
                      onChange={e => setReservationForm(prev => ({ ...prev, [field.key]: e.target.value }))}
                      className="w-full bg-[#2a2218] text-[#f5f0e8] text-sm px-4 py-3 outline-none transition-colors placeholder:text-[#4a3f2e] font-['Montserrat']"
                      style={{ border: "1px solid rgba(201,162,39,0.18)", borderRadius: "3px" }}
                      onFocus={e => e.target.style.borderColor = "rgba(201,162,39,0.5)"}
                      onBlur={e => e.target.style.borderColor = "rgba(201,162,39,0.18)"}
                    />
                  </div>
                ))}
              </div>

              <div>
                <label className="block font-['Montserrat'] text-[#9e8f72] text-xs tracking-[0.12em] uppercase mb-2">Email Address</label>
                <input
                  type="email" placeholder="your@email.com" required
                  value={reservationForm.email}
                  onChange={e => setReservationForm(prev => ({ ...prev, email: e.target.value }))}
                  className="w-full bg-[#2a2218] text-[#f5f0e8] text-sm px-4 py-3 outline-none transition-colors placeholder:text-[#4a3f2e] font-['Montserrat']"
                  style={{ border: "1px solid rgba(201,162,39,0.18)", borderRadius: "3px" }}
                  onFocus={e => e.target.style.borderColor = "rgba(201,162,39,0.5)"}
                  onBlur={e => e.target.style.borderColor = "rgba(201,162,39,0.18)"}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block font-['Montserrat'] text-[#9e8f72] text-xs tracking-[0.12em] uppercase mb-2">Date</label>
                  <input
                    type="date" required
                    value={reservationForm.date}
                    onChange={e => setReservationForm(prev => ({ ...prev, date: e.target.value }))}
                    className="w-full bg-[#2a2218] text-[#f5f0e8] text-sm px-4 py-3 outline-none transition-colors font-['Montserrat']"
                    style={{ border: "1px solid rgba(201,162,39,0.18)", borderRadius: "3px", colorScheme: "dark" }}
                    onFocus={e => e.target.style.borderColor = "rgba(201,162,39,0.5)"}
                    onBlur={e => e.target.style.borderColor = "rgba(201,162,39,0.18)"}
                  />
                </div>
                <div>
                  <label className="block font-['Montserrat'] text-[#9e8f72] text-xs tracking-[0.12em] uppercase mb-2">Time</label>
                  <input
                    type="time" required
                    value={reservationForm.time}
                    onChange={e => setReservationForm(prev => ({ ...prev, time: e.target.value }))}
                    className="w-full bg-[#2a2218] text-[#f5f0e8] text-sm px-4 py-3 outline-none transition-colors font-['Montserrat']"
                    style={{ border: "1px solid rgba(201,162,39,0.18)", borderRadius: "3px", colorScheme: "dark" }}
                    onFocus={e => e.target.style.borderColor = "rgba(201,162,39,0.5)"}
                    onBlur={e => e.target.style.borderColor = "rgba(201,162,39,0.18)"}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block font-['Montserrat'] text-[#9e8f72] text-xs tracking-[0.12em] uppercase mb-2">Number of Persons</label>
                  <select
                    value={reservationForm.persons}
                    onChange={e => setReservationForm(prev => ({ ...prev, persons: e.target.value }))}
                    className="w-full bg-[#2a2218] text-[#f5f0e8] text-sm px-4 py-3 outline-none transition-colors font-['Montserrat'] cursor-pointer"
                    style={{ border: "1px solid rgba(201,162,39,0.18)", borderRadius: "3px" }}
                  >
                    {[1,2,3,4,5,6,7,8,"9+"].map(n => <option key={n} value={n}>{n} {n === 1 ? "Person" : "Persons"}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block font-['Montserrat'] text-[#9e8f72] text-xs tracking-[0.12em] uppercase mb-2">Preferred Area <span className="normal-case">(optional)</span></label>
                  <select
                    value={reservationForm.area}
                    onChange={e => setReservationForm(prev => ({ ...prev, area: e.target.value }))}
                    className="w-full bg-[#2a2218] text-[#f5f0e8] text-sm px-4 py-3 outline-none transition-colors font-['Montserrat'] cursor-pointer"
                    style={{ border: "1px solid rgba(201,162,39,0.18)", borderRadius: "3px" }}
                  >
                    <option value="">No preference</option>
                    <option value="main">Main Hall</option>
                    <option value="private">Private Room</option>
                    <option value="outdoor">Outdoor Terrace</option>
                    <option value="vip">VIP Lounge</option>
                  </select>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-4 font-['Cinzel'] text-sm tracking-[0.18em] uppercase mt-2 transition-all duration-300 hover:brightness-110 hover:-translate-y-0.5 active:scale-[0.98]"
                style={{ background: "linear-gradient(135deg, #c9a227, #e8c84a)", color: "#1a1410", borderRadius: "3px" }}
              >
                Confirm Royal Reservation
              </button>
            </form>
          )}
        </div>
      </section>

      {/* ─── Footer ─────────────────────────────────────────────────────────── */}
      <footer style={{ background: "#0e0c08", borderTop: "1px solid rgba(201,162,39,0.12)" }}>
        <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand */}
          <div className="flex flex-col gap-5">
            <div className="flex items-center gap-3">
              <IstanbulLogo size={44} />
              <div>
                <p className="font-['Cinzel_Decorative'] text-[#c9a227] text-base">Istanbul</p>
                <p className="font-['Montserrat'] text-[#4a3f2e] text-[10px] tracking-[0.25em] uppercase mt-0.5">Taste of Turkey</p>
              </div>
            </div>
            <p className="font-['Montserrat'] text-[#4a3f2e] text-xs leading-relaxed font-light max-w-xs">
              An Ottoman culinary institution in the heart of Karachi, crafting timeless flavours with royal heritage since 2018.
            </p>
            <div className="flex gap-3 mt-2">
              {[Instagram, Facebook, Twitter].map((Icon, i) => (
                <button key={i} className="w-8 h-8 rounded-full border border-[#c9a227]/20 flex items-center justify-center text-[#4a3f2e] hover:text-[#c9a227] hover:border-[#c9a227]/50 transition-colors">
                  <Icon size={13} />
                </button>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <p className="font-['Cinzel'] text-[#f5f0e8] text-sm tracking-widest mb-6">Contact</p>
            <div className="space-y-4">
              <div className="flex gap-3">
                <MapPin size={14} className="text-[#c9a227] flex-shrink-0 mt-0.5" />
                <p className="font-['Montserrat'] text-[#4a3f2e] text-xs leading-relaxed">B 73, Block L North Nazimabad Town, Karachi, Pakistan</p>
              </div>
              <div className="flex gap-3">
                <Phone size={14} className="text-[#c9a227] flex-shrink-0" />
                <p className="font-['Montserrat'] text-[#4a3f2e] text-xs">0332-2777788</p>
              </div>
              <div className="flex gap-3">
                <Mail size={14} className="text-[#c9a227] flex-shrink-0" />
                <p className="font-['Montserrat'] text-[#4a3f2e] text-xs">istanbul.com.pk@gmail.com</p>
              </div>
              <div className="flex gap-3">
                <Clock size={14} className="text-[#c9a227] flex-shrink-0" />
                <p className="font-['Montserrat'] text-[#4a3f2e] text-xs">Daily · 12:00 PM – 1:00 AM</p>
              </div>
            </div>
          </div>

          {/* Map */}
          <div>
            <p className="font-['Cinzel'] text-[#f5f0e8] text-sm tracking-widest mb-6">Find Us</p>
            <div className="rounded overflow-hidden" style={{ border: "1px solid rgba(201,162,39,0.15)" }}>
              <iframe
                title="Istanbul Restaurant Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3618.5!2d67.0429!3d24.9344!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjTCsDU2JzA0LjEiTiA2N8KwMDInMzQuNCJF!5e0!3m2!1sen!2s!4v1234567890!5m2!1sen!2s&style=element:geometry%7Ccolor:0x1a1410&style=element:labels.text.fill%7Ccolor:0x9e8f72"
                width="100%" height="180" style={{ border: 0, filter: "grayscale(1) invert(1) brightness(0.4) sepia(0.4)" }}
                allowFullScreen loading="lazy"
              />
            </div>
          </div>
        </div>

        <div style={{ borderTop: "1px solid rgba(201,162,39,0.08)" }} className="py-6 px-6">
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="font-['Montserrat'] text-[#2e2720] text-[10px] tracking-wider">© 2024 Istanbul Restaurant · All rights reserved</p>
            <div className="flex gap-6">
              {["Privacy Policy", "FAQs", "Terms of Service"].map(link => (
                <button key={link} className="font-['Montserrat'] text-[#2e2720] text-[10px] tracking-wider hover:text-[#4a3f2e] transition-colors">
                  {link}
                </button>
              ))}
            </div>
          </div>
        </div>
      </footer>

      {/* ─── Floating Cart Button ────────────────────────────────────────────── */}
      <AnimatePresence>
        {cartCount > 0 && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0, opacity: 0 }}
            onClick={() => setCartOpen(true)}
            className="fixed bottom-8 right-6 w-14 h-14 rounded-full flex items-center justify-center z-20 transition-transform hover:scale-110 active:scale-95"
            style={{ background: "linear-gradient(135deg, #c9a227, #e8c84a)", boxShadow: "0 8px 32px rgba(201,162,39,0.4)" }}
          >
            <ShoppingBag size={20} style={{ color: "#1a1410" }} />
            <span className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full text-[10px] font-bold flex items-center justify-center bg-[#1a1410] text-[#c9a227]">
              {cartCount}
            </span>
          </motion.button>
        )}
      </AnimatePresence>

      {/* ─── Cart Drawer ─────────────────────────────────────────────────────── */}
      <AnimatePresence>
        {cartOpen && (
          <CartDrawer cart={cart} onClose={() => setCartOpen(false)} onUpdateQty={updateQty} />
        )}
      </AnimatePresence>
    </div>
  );
}
