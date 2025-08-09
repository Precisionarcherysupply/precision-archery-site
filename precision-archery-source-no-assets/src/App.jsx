'use client';
import React from "react";
import { motion } from "framer-motion";
import {
  Target,
  ShieldCheck,
  Wrench,
  Truck,
  Trees,
  Star,
  Menu,
  X,
  Mail,
  Phone,
  Instagram,
  Store,
} from "lucide-react";

// ---------------- UI PRIMITIVES (no external UI lib) ----------------
const Button = ({ variant = "solid", className = "", children, ...props }) => (
  <button
    className={
      `inline-flex items-center justify-center rounded-xl px-4 py-2 text-sm font-medium transition ${
        variant === 'outline'
          ? 'border border-zinc-300 bg-white hover:bg-zinc-50'
          : variant === 'ghost'
          ? 'bg-transparent hover:bg-zinc-100'
          : 'bg-amber-600 text-white hover:bg-amber-700'
      } ` + className
    }
    {...props}
  >
    {children}
  </button>
);
const Card = ({ className = "", ...props }) => (
  <div className={`rounded-2xl border bg-white ${className}`} {...props} />
);
const CardHeader = ({ className = "", ...props }) => (
  <div className={`px-6 pt-6 ${className}`} {...props} />
);
const CardTitle = ({ className = "", ...props }) => (
  <h3 className={`text-lg font-semibold leading-tight ${className}`} {...props} />
);
const CardContent = ({ className = "", ...props }) => (
  <div className={`px-6 pb-6 ${className}`} {...props} />
);
const CardFooter = ({ className = "", ...props }) => (
  <div className={`px-6 pb-6 pt-0 ${className}`} {...props} />
);
const Badge = ({ className = "", children }) => (
  <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium ${className}`}>{children}</span>
);
const Input = ({ className = "", ...props }) => (
  <input className={`h-10 w-full rounded-xl border px-3 outline-none focus:ring-2 focus:ring-amber-500 ${className}`} {...props} />
);

// ---------------- HELPERS ----------------
function useToggle(initial = false) {
  const [open, setOpen] = React.useState(initial);
  const toggle = React.useCallback(() => setOpen((o) => !o), []);
  const close = React.useCallback(() => setOpen(false), []);
  return { open, toggle, close };
}

// Display images with a graceful fallback (for preview CSP)
function ImageWithFallback({ src, alt, className = "" }) {
  const [ok, setOk] = React.useState(true);
  const placeholder = `data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='800' height='600'><rect width='100%' height='100%' fill='%23f4f4f5'/><text x='50%' y='50%' dominant-baseline='middle' text-anchor='middle' fill='%2371717a' font-size='18'>Image blocked by preview CSP</text></svg>`;
  return (
    <div className="relative h-full w-full">
      <img src={ok ? src : placeholder} alt={alt} className={className} onError={() => setOk(false)} />
      {!ok && (
        <div className="absolute inset-0 grid place-items-center text-xs text-amber-800">
          <div className="rounded bg-amber-50/90 px-2 py-1">Preview cannot open this file here.</div>
        </div>
      )}
    </div>
  );
}

function ImageHelpers() {
  return (
    <div className="mb-4 rounded-xl border bg-amber-50 px-4 py-3 text-xs text-amber-900">
      If a photo doesn’t appear in this preview, it will still work after publishing. We use a safe inline fallback here.
    </div>
  );
}

// ---------------- DATA ----------------
const products = [
  {
    id: "bow-stand",
    name: "Universal Bow Stand",
    blurb:
      "Height‑adjustable, field‑ready stand with dual folding arms. Holds compound bows—even long target bows—with rock‑solid stability.",
    highlights: [
      "Telescoping body",
      "Shepherd’s‑hook foot",
      "Powder‑coated American steel rod",
      "PETG 3D‑printed components",
    ],
    price: "$50",
    img: "/assets/bow-stand.jpg",
  },
  {
    id: "bow-holder",
    name: "Bow Holder (Top Rest)",
    blurb: "Secure, low‑profile top rest to cradle your bow while you glass or load.",
    highlights: ["Quiet contact surfaces", "Snag‑free geometry", "Swaps on/off in seconds"],
    price: "$20",
    img: "/assets/bow-holder.jpg",
  },
  {
    id: "tri-hook",
    name: "Tri‑Hook Accessory Strap",
    blurb: "Three‑hook tree strap keeps your pack, quiver, and layers organized in the stand.",
    highlights: ["Low‑noise polymer hooks", "Includes cinch strap", "Tree‑friendly"],
    price: "$30",
    img: "/assets/tri-hook.jpg",
  },
  {
    id: "hat",
    name: "Weatherproof Logo Hat",
    blurb: "Rugged cap with laser‑etched leather patch—built for range days and camp.",
    highlights: ["Water‑resistant finish", "Adjustable fit", "Signature PAS patch"],
    price: "$25",
    img: "/assets/hat.jpg",
  },
  {
    id: "coupling",
    name: "Rod Coupling Connector",
    blurb: "Precision coupling that locks sections together under load for a zero‑wobble setup.",
    highlights: ["Anti‑twist geometry", "Corrosion‑resistant", "Serviceable design"],
    price: "$15",
    img: "/assets/coupling.jpg",
  },
  {
    id: "bow-ring",
    name: "Arrow Basket (Ring)",
    blurb: "Durable replacement ring engineered to outlast the original and fit like OEM.",
    highlights: ["Impact‑resistant PETG", "Weatherproof", "Snap‑fit install"],
    price: "$15",
    img: "/assets/bow-ring.jpg",
  },
];

const stats = [
  { label: "Retailers", value: "12+" },
  { label: "Units Sold", value: "2,000+" },
  { label: "Avg Rating", value: "4.9/5" },
];

// Pure helper for tests
function priceNum(p) {
  return parseFloat(p.price.replace(/[^0-9.]/g, ""));
}
function computeTotal(items) {
  return items.reduce((sum, i) => sum + priceNum(i) * i.qty, 0);
}

// ---------------- MAIN ----------------
export default function PrecisionArcheryHome() {
  const nav = useToggle(false);

  // Store + UI state
  const [selectedProduct, setSelectedProduct] = React.useState(null);
  const [cartOpen, setCartOpen] = React.useState(false);
  const [cart, setCart] = React.useState([]);

  const addToCart = (p) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === p.id);
      if (existing) return prev.map((i) => (i.id === p.id ? { ...i, qty: i.qty + 1 } : i));
      return [...prev, { ...p, qty: 1 }];
    });
    setCartOpen(true);
  };
  const updateQty = (id, delta) =>
    setCart((prev) => prev.map((i) => (i.id === id ? { ...i, qty: Math.max(1, i.qty + delta) } : i)));
  const removeFromCart = (id) => setCart((prev) => prev.filter((i) => i.id !== id));
  const cartTotal = computeTotal(cart);

  // --------- DEV SELF-TESTS (open console) ---------
  React.useEffect(() => {
    try {
      console.assert(Array.isArray(products) && products.length > 0, "products: exists");
      console.assert(products.every((p) => p.id && p.name && p.img && !Number.isNaN(priceNum(p))), "products: essential fields ok");
      console.assert(products.every((p) => /^\/(assets|images)\//.test(p.img) || p.img.startsWith("data:")), "images: use public or data URIs");
      const mock = [
        { price: "$10", qty: 2 },
        { price: "$5.50", qty: 3 },
      ];
      console.assert(computeTotal(mock) === 10 * 2 + 5.5 * 3, "cart: total math ok");
    } catch (_) {}
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b bg-white/80 backdrop-blur supports-[backdrop-filter]:bg-white/60">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:py-4">
          {/* Brand */}
          <a href="#" className="flex items-center gap-3">
            <img src="/assets/logo.png" alt="Precision Archery Supply logo" className="h-10 w-auto" />
            <div className="leading-tight">
              <div className="text-base font-bold tracking-tight">Precision Archery Supply</div>
              <div className="text-xs text-muted-foreground">Built for the shot that matters</div>
            </div>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden items-center gap-6 md:flex">
            <a href="#products" className="text-sm text-muted-foreground hover:text-foreground">Products</a>
            <a href="#use-cases" className="text-sm text-muted-foreground hover:text-foreground">Use Cases</a>
            <a href="#why" className="text-sm text-muted-foreground hover:text-foreground">Why Us</a>
            <a href="#dealers" className="text-sm text-muted-foreground hover:text-foreground">Dealers</a>
            <a href="#faq" className="text-sm text-muted-foreground hover:text-foreground">FAQ</a>
          </nav>

          {/* Actions */}
          <div className="hidden items-center gap-2 md:flex">
            <a href="#contact" className="inline-flex items-center rounded-xl px-4 py-2 text-sm font-medium hover:bg-zinc-100">Contact</a>
            <a href="#products" className="inline-flex items-center rounded-xl bg-amber-600 px-4 py-2 text-sm font-medium text-white hover:bg-amber-700">Shop now</a>
          </div>

          {/* Mobile toggle */}
          <button aria-label="Open menu" className="md:hidden" onClick={nav.toggle}>
            {nav.open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile menu */}
        {nav.open && (
          <div className="border-t bg-white md:hidden">
            <div className="mx-auto max-w-7xl px-4 py-3">
              <div className="grid gap-2">
                {[
                  ["Products", "#products"],
                  ["Use Cases", "#use-cases"],
                  ["Why Us", "#why"],
                  ["Dealers", "#dealers"],
                  ["FAQ", "#faq"],
                  ["Contact", "#contact"],
                ].map(([label, href]) => (
                  <a key={label} href={href} className="rounded-xl px-2 py-2 text-sm hover:bg-muted" onClick={nav.close}>
                    {label}
                  </a>
                ))}
              </div>
              <div className="mt-3 flex gap-2">
                <a href="#products" onClick={nav.close} className="inline-flex items-center rounded-xl bg-amber-600 px-4 py-2 text-sm font-medium text-white hover:bg-amber-700">Shop now</a>
                <a href="#dealers" onClick={nav.close} className="inline-flex items-center rounded-xl border border-zinc-300 bg-white px-4 py-2 text-sm font-medium hover:bg-zinc-50">Become a dealer</a>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-amber-800 via-amber-900 to-zinc-900" />
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-16 sm:py-20 md:grid-cols-2">
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-white">
            <Badge className="mb-4 bg-white/15 text-white hover:bg-white/20">PETG 3D‑printed + powder‑coated American steel</Badge>
            <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">Rugged gear for serious archers</h1>
            <p className="mt-4 max-w-prose text-white/85">
              Designed in Michigan and field‑tested in harsh conditions. Our stands and accessories are built to be the last ones you’ll ever need.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="#products" className="inline-flex items-center rounded-xl bg-white px-5 py-3 text-sm font-semibold text-amber-700 hover:bg-white/90">Shop the lineup</a>
              <a href="#dealers" className="inline-flex items-center rounded-xl border border-white/60 bg-transparent px-5 py-3 text-sm font-semibold text-white hover:bg-white/10">Wholesale & dealers</a>
            </div>
            {/* Trust bar */}
            <div className="mt-8 grid grid-cols-3 gap-4 text-white/85">
              {stats.map((s) => (
                <div key={s.label} className="rounded-2xl border border-white/15 bg-white/5 p-4 text-center">
                  <div className="text-2xl font-bold">{s.value}</div>
                  <div className="text-xs uppercase tracking-wide">{s.label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Hero visual */}
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="relative">
            <div className="relative h-80 w-full overflow-hidden rounded-3xl border border-white/20 bg-gradient-to-br from-zinc-900 to-zinc-800 shadow-2xl md:h-[28rem]">
              <div className="absolute inset-0 grid place-items-center">
                <div className="h-48 w-48 rotate-6 rounded-full border-4 border-amber-500/50" />
                <div className="absolute h-56 w-1.5 -rotate-6 rounded bg-amber-400/70" />
                <div className="absolute -bottom-6 h-1.5 w-56 -rotate-6 rounded bg-amber-400/70" />
              </div>
              <div className="absolute bottom-4 right-4 rounded-full bg-white/10 px-3 py-1 text-xs text-white/80 backdrop-blur">Product render placeholder</div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Key features */}
      <section id="why" className="mx-auto max-w-7xl px-4 py-16">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Built for the shot that matters</h2>
          <p className="mt-3 text-muted-foreground">Durable materials, field‑smart design, and zero‑nonsense reliability.</p>
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: <ShieldCheck className="h-6 w-6" />, title: "Field‑tough", desc: "Powder‑coated metal, corrosion‑resistant hardware, and overbuilt joints." },
            { icon: <Wrench className="h-6 w-6" />, title: "Serviceable", desc: "Modular parts you can maintain, upgrade, and repair in minutes." },
            { icon: <Truck className="h-6 w-6" />, title: "Fast shipping", desc: "Ships quickly from the Midwest with sturdy, protective packaging." },
            { icon: <Trees className="h-6 w-6" />, title: "Purpose‑built", desc: "Dialed for range days, ground blinds, and tree stands alike." },
          ].map((f, i) => (
            <Card key={i} className="rounded-2xl">
              <CardHeader>
                <div className="mb-2 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-amber-700">{f.icon}</div>
                <CardTitle className="text-lg">{f.title}</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">{f.desc}</CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Products */}
      <section id="products" className="mx-auto max-w-7xl px-4 py-16">
        <ImageHelpers />
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Shop the lineup</h2>
            <p className="mt-2 text-muted-foreground">Modular parts that play well together—mix, match, and upgrade.</p>
          </div>
          <a href="#dealers" className="hidden sm:inline-flex items-center rounded-xl border border-zinc-300 bg-white px-4 py-2 text-sm font-medium hover:bg-zinc-50"><Store className="mr-2 h-4 w-4" />Find a dealer</a>
        </div>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((p) => (
            <Card key={p.id} className="group rounded-2xl">
              <CardHeader>
                <button type="button" onClick={() => setSelectedProduct(p)} className="group block">
                  <div className="aspect-[4/3] w-full overflow-hidden rounded-xl border bg-white">
                    <ImageWithFallback src={p.img} alt={p.name} className="h-full w-full object-cover" />
                  </div>
                </button>
                <CardTitle className="mt-4 text-xl">{p.name}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">{p.blurb}</p>
                <ul className="mt-3 space-y-1 text-sm text-muted-foreground">
                  {p.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2">
                      <span className="mt-1 inline-block h-1.5 w-1.5 rounded-full bg-amber-600" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter className="flex items-center justify-between">
                <div className="text-lg font-semibold">{p.price}</div>
                <div className="flex gap-2">
                  <Button variant="outline" onClick={() => setSelectedProduct(p)}>Details</Button>
                  <Button className="bg-amber-600 hover:bg-amber-700" onClick={() => addToCart(p)}>Add to cart</Button>
                </div>
              </CardFooter>
            </Card>
          ))}
        </div>
      </section>

      {/* Use cases */}
      <section id="use-cases" className="mx-auto max-w-7xl px-4 py-16">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Dialed for where you shoot</h2>
          <p className="mt-3 text-muted-foreground">One system—multiple environments.</p>
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { title: "Archery Range", desc: "Keep setups clean and bows off the ground between ends." },
            { title: "Tree Stand", desc: "Low‑movement access to your bow when seconds count." },
            { title: "Ground Blind", desc: "Organized, quiet, and ready while you wait for the shot." },
          ].map((u) => (
            <Card key={u.title} className="rounded-2xl">
              <CardHeader>
                <CardTitle>{u.title}</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">{u.desc}</CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Social proof */}
      <section className="mx-auto max-w-7xl px-4 pb-8">
        <div className="grid gap-6 rounded-3xl border bg-white p-6 sm:grid-cols-3">
          {[
            { icon: <Star className="h-5 w-5" />, title: "Field‑tested reviews", body: "Archers praise the stability and ease of setup—especially in cold weather." },
            { icon: <ShieldCheck className="h-5 w-5" />, title: "1‑year warranty", body: "If something isn’t right, we’ll make it right. Simple as that." },
            { icon: <Truck className="h-5 w-5" />, title: "Fast, secure shipping", body: "Your gear arrives ready for the season—no wasted time." },
          ].map((i) => (
            <div key={i.title} className="flex items-start gap-3">
              <div className="mt-0.5 text-amber-700">{i.icon}</div>
              <div>
                <div className="font-semibold">{i.title}</div>
                <div className="text-sm text-muted-foreground">{i.body}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Dealers CTA */}
      <section id="dealers" className="mx-auto max-w-7xl px-4 py-16">
        <div className="grid items-center gap-8 rounded-3xl border bg-gradient-to-br from-amber-50 to-white p-8 md:grid-cols-2">
          <div>
            <Badge className="bg-amber-600 text-white hover:bg-amber-700"><Store className="mr-1 h-3.5 w-3.5" /> Wholesale</Badge>
            <h3 className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">Stock Precision Archery Supply</h3>
            <p className="mt-2 text-muted-foreground">Join our growing network of retailers. Competitive margins, responsive support, and steady inventory.</p>
            <div className="mt-4 flex gap-3">
              <a href="#contact" className="inline-flex items-center rounded-xl bg-amber-600 px-4 py-2 text-sm font-medium text-white hover:bg-amber-700">Request line sheet</a>
              <a href="#contact" className="inline-flex items-center rounded-xl border border-zinc-300 bg-white px-4 py-2 text-sm font-medium hover:bg-zinc-50">Become a dealer</a>
            </div>
          </div>
          <div className="rounded-2xl border bg-white p-6">
            <div className="grid grid-cols-3 gap-4 text-center">
              {[
                ["Lead time", "3–5 days"],
                ["MOQ", "Low"],
                ["Support", "Direct"],
              ].map(([k, v]) => (
                <div key={k} className="rounded-xl border p-4">
                  <div className="text-xs uppercase tracking-wide text-muted-foreground">{k}</div>
                  <div className="text-lg font-semibold">{v}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="mx-auto max-w-7xl px-4 py-16">
        <h3 className="text-3xl font-bold tracking-tight sm:text-4xl">FAQ</h3>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {[{ q: "Will the stand fit my bow?", a: "Yes—our universal stand is engineered for most compound bows, including long target bows." }, { q: "Is hardware weather‑resistant?", a: "All metal parts are treated for corrosion resistance and field durability." }, { q: "Can I replace parts later?", a: "Absolutely. The modular system lets you swap components without replacing the whole unit." }, { q: "Where do you ship from?", a: "Orders ship from the Midwest, USA with tracking." }].map((item) => (
            <Card key={item.q} className="rounded-2xl">
              <CardHeader>
                <CardTitle className="text-base">{item.q}</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">{item.a}</CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Newsletter / Contact */}
      <section id="contact" className="mx-auto max-w-7xl px-4 pb-20">
        <div className="grid gap-8 md:grid-cols-2">
          <Card className="rounded-2xl">
            <CardHeader>
              <CardTitle>Stay in the loop</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">Get product drops, tips, and dealer updates.</p>
              <form className="mt-4 flex gap-2" onSubmit={(e) => e.preventDefault()}>
                <Input type="email" placeholder="you@example.com" className="h-11" />
                <Button className="h-11 bg-amber-600 hover:bg-amber-700">Subscribe</Button>
              </form>
              <p className="mt-2 text-xs text-muted-foreground">We’ll never share your email.</p>
            </CardContent>
          </Card>

          <Card className="rounded-2xl">
            <CardHeader>
              <CardTitle>Talk to us</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-3 text-sm">
              <a href="mailto:robertgrz2006@gmail.com" className="flex items-center gap-2 text-muted-foreground hover:text-foreground"><Mail className="h-4 w-4" /> robertgrz2006@gmail.com</a>
              <div className="flex items-center gap-2 text-muted-foreground"><Phone className="h-4 w-4" /> (add your number)</div>
              <a href="#" className="flex items-center gap-2 text-muted-foreground hover:text-foreground"><Instagram className="h-4 w-4" /> @precisionarcherysupply</a>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Product Details Modal */}
      {selectedProduct && (
        <div className="fixed inset-0 z-50">
          <div className="absolute inset-0 bg-black/50" onClick={() => setSelectedProduct(null)} />
          <div className="absolute left-1/2 top-1/2 w-[min(95vw,42rem)] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-2xl bg-white shadow-xl">
            <div className="flex items-center justify-between border-b p-4">
              <div className="text-lg font-semibold">{selectedProduct.name}</div>
              <button className="rounded p-2 hover:bg-muted" onClick={() => setSelectedProduct(null)}><X className="h-5 w-5" /></button>
            </div>
            <div className="grid gap-4 p-4 sm:grid-cols-2">
              <ImageWithFallback src={selectedProduct.img} alt={selectedProduct.name} className="h-56 w-full rounded border object-cover sm:h-full" />
              <div>
                <div className="text-sm text-muted-foreground">{selectedProduct.blurb}</div>
                <ul className="mt-3 space-y-1 text-sm text-muted-foreground">
                  {selectedProduct.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2"><span className="mt-1 inline-block h-1.5 w-1.5 rounded-full bg-amber-600" /><span>{h}</span></li>
                  ))}
                </ul>
                <div className="mt-4 flex items-center justify-between">
                  <div className="text-lg font-semibold">{selectedProduct.price}</div>
                  <Button className="bg-amber-600 hover:bg-amber-700" onClick={() => { addToCart(selectedProduct); setSelectedProduct(null); }}>Add to cart</Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Cart Drawer */}
      <div className={`fixed inset-0 z-40 ${cartOpen ? '' : 'pointer-events-none'}`} aria-hidden={!cartOpen}>
        <div className={`absolute inset-0 transition-opacity ${cartOpen ? 'opacity-100' : 'opacity-0'} bg-black/50`} onClick={() => setCartOpen(false)} />
        <div className={`absolute right-0 top-0 h	full w-full sm:w-[28rem] bg-white shadow-2xl transition-transform ${cartOpen ? 'translate-x-0' : 'translate-x-full'}`}>
          <div className="flex items-center justify-between border-b p-4">
            <div className="text-lg font-semibold">Cart</div>
            <button className="rounded p-2 hover:bg-muted" onClick={() => setCartOpen(false)}><X className="h-5 w-5" /></button>
          </div>
          <div className="max-h-[calc(100vh-9rem)] overflow-auto p-4">
            {cart.length === 0 ? (
              <div className="text-sm text-muted-foreground">Your cart is empty.</div>
            ) : (
              <ul className="space-y-4">
                {cart.map((item) => (
                  <li key={item.id} className="flex gap-3">
                    <img src={item.img} alt={item.name} className="h-16 w-16 rounded border object-cover" />
                    <div className="flex-1">
                      <div className="font-medium">{item.name}</div>
                      <div className="text-sm text-muted-foreground">{item.price}</div>
                      <div className="mt-1 flex items-center gap-2">
                        <button className="rounded border px-2" onClick={() => updateQty(item.id, -1)}>-</button>
                        <div className="w-6 text-center">{item.qty}</div>
                        <button className="rounded border px-2" onClick={() => updateQty(item.id, 1)}>+</button>
                        <button className="ml-3 text-xs text-red-600 hover:underline" onClick={() => removeFromCart(item.id)}>Remove</button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
          <div className="border-t p-4">
            <div className="flex items-center justify-between"><div className="text-sm text-muted-foreground">Subtotal</div><div className="font-semibold">${cartTotal.toFixed(2)}</div></div>
            <Button className="mt-3 w-full bg-amber-600 hover:bg-amber-700">Checkout (placeholder)</Button>
          </div>
        </div>
      </div>

      {/* Floating cart button */}
      <div className="fixed bottom-6 right-6 z-30">
        <Button className="bg-amber-600 shadow-lg hover:bg-amber-700" onClick={() => setCartOpen(true)}>
          Cart ({cart.reduce((n, i) => n + i.qty, 0)})
        </Button>
      </div>

      {/* Footer */}
      <footer className="border-t bg-white">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 py-10 sm:grid-cols-2 md:grid-cols-4">
          <div>
            <div className="flex items-center gap-2">
              <div className="grid h-8 w-8 place-items-center rounded-xl bg-amber-600 text-white"><Target className="h-4 w-4" /></div>
              <div className="font-semibold">Precision Archery Supply</div>
            </div>
            <p className="mt-3 text-sm text-muted-foreground">Rugged gear for serious archers.</p>
          </div>
          <div>
            <div className="font-semibold">Shop</div>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              <li><a href="#products" className="hover:text-foreground">All products</a></li>
              <li><a href="#products" className="hover:text-foreground">Bow stand</a></li>
              <li><a href="#products" className="hover:text-foreground">Bow holder</a></li>
              <li><a href="#products" className="hover:text-foreground">Accessories</a></li>
            </ul>
          </div>
          <div>
            <div className="font-semibold">Company</div>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              <li><a href="#why" className="hover:text-foreground">Why us</a></li>
              <li><a href="#dealers" className="hover:text-foreground">Wholesale</a></li>
              <li><a href="#faq" className="hover:text-foreground">FAQ</a></li>
            </ul>
          </div>
          <div>
            <div className="font-semibold">Get updates</div>
            <form className="mt-3 flex gap-2" onSubmit={(e) => e.preventDefault()}>
              <Input type="email" placeholder="you@example.com" />
              <Button className="bg-amber-600 hover:bg-amber-700">Join</Button>
            </form>
          </div>
        </div>
        <div className="border-t py-6 text-center text-xs text-muted-foreground">© {new Date().getFullYear()} Precision Archery Supply. All rights reserved.</div>
      </footer>
    </div>
  );
}
